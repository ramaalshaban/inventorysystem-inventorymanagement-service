const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
// do i need to add the referring part or does the mongodb use the things differently
// is there specific approch to handle the referential integrity or it done interrenly
const { InventoryAdjustmentLog } = require("models");
const { ObjectId } = require("mongoose").Types;

const {
  InventoryAdjustmentLogQueryCacheInvalidator,
} = require("./query-cache-classes");

const { ElasticIndexer } = require("serviceCommon");

const { DBSoftDeleteMongooseCommand } = require("dbCommand");

class DbDeleteAdjustmentlogCommand extends DBSoftDeleteMongooseCommand {
  constructor(input) {
    const instanceMode = true;
    super(input, InventoryAdjustmentLog, instanceMode);
    this.commandName = "dbDeleteAdjustmentlog";
    this.nullResult = false;
    this.objectName = "inventoryAdjustmentLog";
    this.serviceLabel = "inventorysystem-inventorymanagement-service";
    this.dbEvent =
      "inventorysystem-inventorymanagement-service" +
      "-dbevent-" +
      "inventoryadjustmentlog-deleted";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  initOwnership(input) {
    super.initOwnership(input);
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
    await elasticIndexer.deleteData(this.dbData.id);
  }

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbDeleteAdjustmentlog = async (input) => {
  input.id = input.inventoryAdjustmentLogId;
  const dbDeleteCommand = new DbDeleteAdjustmentlogCommand(input);
  return dbDeleteCommand.execute();
};

module.exports = dbDeleteAdjustmentlog;
