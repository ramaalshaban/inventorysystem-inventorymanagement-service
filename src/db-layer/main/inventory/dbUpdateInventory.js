const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { Inventory } = require("models");

const { DBUpdateMongooseCommand } = require("dbCommand");

const { InventoryQueryCacheInvalidator } = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");
const getInventoryById = require("./utils/getInventoryById");

class DbUpdateInventoryCommand extends DBUpdateMongooseCommand {
  constructor(input) {
    const instanceMode = true;
    input.isBulk = false;
    input.updateEach = false;
    super(input, Inventory, instanceMode);
    this.commandName = "dbUpdateInventory";
    this.nullResult = false;
    this.objectName = "inventory";
    this.serviceLabel = "inventorysystem-inventorymanagement-service";
    this.joinedCriteria = false;
    this.dbEvent =
      "inventorysystem-inventorymanagement-service-dbevent-inventory-updated";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
  }

  async transposeResult() {
    // transpose dbData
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

  async setCalculatedFieldsAfterInstance(data) {
    const input = this.input;
  }
}

const dbUpdateInventory = async (input) => {
  input.id = input.inventoryId;
  const dbUpdateCommand = new DbUpdateInventoryCommand(input);
  return await dbUpdateCommand.execute();
};

module.exports = dbUpdateInventory;
