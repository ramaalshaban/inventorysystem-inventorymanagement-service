const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
// do i need to add the referring part or does the mongodb use the things differently
// is there specific approch to handle the referential integrity or it done interrenly
const { Inventory } = require("models");
const { ObjectId } = require("mongoose").Types;

const {
  getIdListOfInventoryAdjustmentLogByField,
  updateInventoryAdjustmentLogById,
  deleteInventoryAdjustmentLogById,
} = require("../inventoryAdjustmentLog");

const { InventoryQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteMongooseCommand } = require("dbCommand");

class DbDeleteInventoryCommand extends DBSoftDeleteMongooseCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, Inventory, instanceMode);
    this.commandName = "dbDeleteInventory";
    this.nullResult = false;
    this.objectName = "inventory";
    this.serviceLabel = "inventorysystem-inventorymanagement-service";
    this.dbEvent =
      "inventorysystem-inventorymanagement-service" +
      "-dbevent-" +
      "inventory-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async createQueryCacheInvalidator() {
    this.queryCacheInvalidator = new InventoryQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "inventory",
      this.session,
      this.requestId,
    );
    await elasticIndexer.deleteData(this.dbData.id);
  }

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }

  async syncJoins() {
    const promises = [];
    const dataId = this.dbData.id;
    // relationTargetKey should be used instead of id
    try {
      // delete refrring objects

      // update referring objects

      // delete childs
      const idList_InventoryAdjustmentLog_inventoryId_inventoryRef =
        await getIdListOfInventoryAdjustmentLogByField(
          "inventoryId",
          this.dbData.id,
          false,
        );
      for (const itemId of idList_InventoryAdjustmentLog_inventoryId_inventoryRef) {
        promises.push(deleteInventoryAdjustmentLogById(itemId));
      }

      // update childs

      // delete & update parents ???

      // delete and update referred parents

      const results = await Promise.allSettled(promises);
      for (const result of results) {
        if (result instanceof Error) {
          console.log(
            "Single Error when synching delete of Inventory on joined and parent objects:",
            dataId,
            result,
          );
          hexaLogger.insertError(
            "SyncJoinError",
            { function: "syncJoins", dataId: dataId },
            "->syncJoins",
            result,
          );
        }
      }
    } catch (err) {
      console.log(
        "Total Error when synching delete of Inventory on joined and parent objects:",
        dataId,
        err,
      );
      hexaLogger.insertError(
        "SyncJoinsTotalError",
        { function: "syncJoins", dataId: dataId },
        "->syncJoins",
        err,
      );
    }
  }
}

const dbDeleteInventory = async (input) => {
  input.id = input.inventoryId;
  const dbDeleteCommand = new DbDeleteInventoryCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteInventory;
