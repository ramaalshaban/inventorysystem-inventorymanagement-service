const InventoryManager = require("./InventoryManager");
const { isValidObjectId, isValidUUID, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const {
  HttpServerError,
  BadRequestError,
  NotAuthenticatedError,
  ForbiddenError,
  NotFoundError,
} = require("common");
const { dbUpdateInventory } = require("dbLayer");

class UpdateInventoryManager extends InventoryManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateInventory",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: false,
      hasShareToken: false,
    });

    this.dataName = "inventory";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.inventoryId = this.inventoryId;
    jsonObj.quantity = this.quantity;
  }

  readRestParameters(request) {
    this.inventoryId = request.params?.inventoryId;
    this.quantity = request.body?.quantity;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.inventoryId = request.mcpParams.inventoryId;
    this.quantity = request.mcpParams.quantity;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getInventoryById } = require("dbLayer");
    this.inventory = await getInventoryById(this.inventoryId);
    if (!this.inventory) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.inventoryId == null) {
      throw new BadRequestError("errMsg_inventoryIdisRequired");
    }

    if (this.quantity == null) {
      throw new BadRequestError("errMsg_quantityisRequired");
    }

    // ID
    if (
      this.inventoryId &&
      !isValidObjectId(this.inventoryId) &&
      !isValidUUID(this.inventoryId)
    ) {
      throw new BadRequestError("errMsg_inventoryIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.inventory?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbUpdateInventory function to update the inventory and return the result to the controller
    const inventory = await dbUpdateInventory(this);

    return inventory;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.inventoryId }, { isActive: true }] };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToMongoDbQuery } = require("common");

    const routeQuery = await this.getRouteQuery();
    return convertUserQueryToMongoDbQuery(routeQuery);
  }

  async getDataClause() {
    const { hashString } = require("common");

    const dataClause = {
      quantity: this.quantity,
    };

    return dataClause;
  }
}

module.exports = UpdateInventoryManager;
