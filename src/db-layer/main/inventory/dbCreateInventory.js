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

const { Inventory } = require("models");

const { DBCreateMongooseCommand } = require("dbCommand");

const { InventoryQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getInventoryById = require("./utils/getInventoryById");

class DbCreateInventoryCommand extends DBCreateMongooseCommand {
  constructor(input) {
    super(input);
    this.commandName = "dbCreateInventory";
    this.objectName = "inventory";
    this.serviceLabel = "inventorysystem-inventorymanagement-service";
    this.dbEvent =
      "inventorysystem-inventorymanagement-service-dbevent-inventory-created";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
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
    const dbData = await getInventoryById(this.dbData.id);
    await elasticIndexer.indexData(dbData);
  }

  // ask about this should i rename the whereClause to dataClause???

  async create_childs() {}

  async transposeResult() {
    // transpose dbData
  }

  async runDbCommand() {
    await super.runDbCommand();

    let inventory = null;
    let whereClause = {};
    let updated = false;
    let exists = false;
    try {
      whereClause = {
        shopId: this.dataClause.shopId,
        bookId: this.dataClause.bookId,
      };

      inventory = inventory || (await Inventory.findOne(whereClause));

      if (inventory) {
        throw new BadRequestError(
          "errMsg_DuplicateIndexErrorWithFields:" + "shopId-bookId",
        );
      }

      if (!updated && this.dataClause.id && !exists) {
        inventory = inventory || (await Inventory.findById(this.dataClause.id));
        if (inventory) {
          delete this.dataClause.id;
          this.dataClause.isActive = true;
          await inventory.update(this.dataClause);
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
        "Error in checking unique index when creating Inventory",
        eDetail,
      );
    }

    if (!updated && !exists) {
      inventory = await Inventory.create(this.dataClause);
    }

    this.dbData = inventory.getData();
    this.input.inventory = this.dbData;
    await this.create_childs();
  }
}

const dbCreateInventory = async (input) => {
  const dbCreateCommand = new DbCreateInventoryCommand(input);
  return await dbCreateCommand.execute();
};

module.exports = dbCreateInventory;
