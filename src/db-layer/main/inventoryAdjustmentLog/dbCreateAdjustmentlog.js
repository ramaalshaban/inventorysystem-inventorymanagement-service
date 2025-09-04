// exsik olan :
//if exits update and if not exits create
//if index.onDuplicate == "throwError" throw error
//

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { InventoryAdjustmentLog } = require("models");

const { DBCreateMongooseCommand } = require("dbCommand");

const {
  InventoryAdjustmentLogQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getInventoryAdjustmentLogById = require("./utils/getInventoryAdjustmentLogById");

class DbCreateAdjustmentlogCommand extends DBCreateMongooseCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateAdjustmentlog";
    this.objectName = "inventoryAdjustmentLog";
    this.serviceLabel = "inventorysystem-inventorymanagement-service";
    this.dbEvent =
      "inventorysystem-inventorymanagement-service-dbevent-inventoryadjustmentlog-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async createQueryCacheInvalidator() {
    this.queryCacheInvalidator =
      new InventoryAdjustmentLogQueryCacheInvalidator();
  }

  async indexDataToElastic() {
    const elasticIndexer = new ElasticIndexer(
      "inventoryAdjustmentLog",
      this.session,
      this.requestId,
    );
    const dbData = await getInventoryAdjustmentLogById(this.dbData.id);
    await elasticIndexer.indexData(dbData);
  }

  // ask about this should i rename the whereClause to dataClause???

  async create_childs() {}

  async transposeResult() {
    // transpose dbData
  }

  async runDbCommand() {
    await super.runDbCommand();

    let inventoryAdjustmentLog = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      if (!updated && this.dataClause.id && !exists) {
        inventoryAdjustmentLog =
          inventoryAdjustmentLog ||
          (await InventoryAdjustmentLog.findById(this.dataClause.id));
        if (inventoryAdjustmentLog) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await inventoryAdjustmentLog.update(this.dataClause);
          updated = true;
        }
      }
    } catch (error) {
      const eDetail = {
        dataClause: this.dataClause,
        errorStack: error.stack,
        checkoutResult: this.input.checkoutResult,
      };
      throw new HttpServerError(
        "Error in checking unique index when creating InventoryAdjustmentLog",
        eDetail,
      );
    }

    if (!updated && !exists) {
      inventoryAdjustmentLog = await InventoryAdjustmentLog.create(
        this.dataClause,
      );
    }

    this.dbData = inventoryAdjustmentLog.getData();
    this.input.inventoryAdjustmentLog = this.dbData;
    await this.create_childs();
  }
}

const dbCreateAdjustmentlog = async (input) => {
  const dbCreateCommand = new DbCreateAdjustmentlogCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateAdjustmentlog;
