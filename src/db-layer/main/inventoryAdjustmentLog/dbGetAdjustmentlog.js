const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { InventoryAdjustmentLog } = require("models");
const { ObjectId } = require("mongoose").Types;

const { DBGetMongooseCommand } = require("dbCommand");

class DbGetAdjustmentlogCommand extends DBGetMongooseCommand {
  constructor(input) {
    super(input, InventoryAdjustmentLog);
    this.commandName = "dbGetAdjustmentlog";
    this.nullResult = false;
    this.objectName = "inventoryAdjustmentLog";
    this.serviceLabel = "inventorysystem-inventorymanagement-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (InventoryAdjustmentLog.getCqrsJoins) {
      await InventoryAdjustmentLog.getCqrsJoins(data);
    }
  }

  // populateQuery(query) {
  //  if (!this.input.getJoins) return query;
  //
  //  return query;
  //}

  initOwnership(input) {
    super.initOwnership(input);
  }

  async checkEntityOwnership(entity) {
    return true;
  }

  // ask about this should i rename the whereClause to dataClause???

  async transposeResult() {
    // transpose dbData
  }
}

const dbGetAdjustmentlog = (input) => {
  input.id = input.inventoryAdjustmentLogId;
  const dbGetCommand = new DbGetAdjustmentlogCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetAdjustmentlog;
