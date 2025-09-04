const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");

const { Inventory } = require("models");
const { ObjectId } = require("mongoose").Types;

const { DBGetMongooseCommand } = require("dbCommand");

class DbGetInventoryCommand extends DBGetMongooseCommand {
  constructor(input) {
    super(input, Inventory);
    this.commandName = "dbGetInventory";
    this.nullResult = false;
    this.objectName = "inventory";
    this.serviceLabel = "inventorysystem-inventorymanagement-service";
  }

  loadHookFunctions() {
    super.loadHookFunctions({});
  }

  async getCqrsJoins(data) {
    if (Inventory.getCqrsJoins) {
      await Inventory.getCqrsJoins(data);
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

const dbGetInventory = (input) => {
  input.id = input.inventoryId;
  const dbGetCommand = new DbGetInventoryCommand(input);
  return dbGetCommand.execute();
};

module.exports = dbGetInventory;
