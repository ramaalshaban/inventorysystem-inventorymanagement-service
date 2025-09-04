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
const { dbGetInventory } = require("dbLayer");

class GetInventoryManager extends InventoryManager {
  constructor(request, controllerType) {
    super(request, {
      name: "getInventory",
      controllerType: controllerType,
      pagination: false,
      crudType: "get",
      loginRequired: false,
      hasShareToken: false,
    });

    this.dataName = "inventory";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.inventoryId = this.inventoryId;
    jsonObj.shopId = this.shopId;
    jsonObj.bookId = this.bookId;
  }

  readRestParameters(request) {
    this.inventoryId = request.params?.inventoryId;
    this.shopId = request.query?.shopId;
    this.bookId = request.query?.bookId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.inventoryId = request.mcpParams.inventoryId;
    this.shopId = request.mcpParams.shopId;
    this.bookId = request.mcpParams.bookId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.inventoryId == null) {
      throw new BadRequestError("errMsg_inventoryIdisRequired");
    }

    if (this.shopId == null) {
      throw new BadRequestError("errMsg_shopIdisRequired");
    }

    if (this.bookId == null) {
      throw new BadRequestError("errMsg_bookIdisRequired");
    }

    // ID
    if (
      this.inventoryId &&
      !isValidObjectId(this.inventoryId) &&
      !isValidUUID(this.inventoryId)
    ) {
      throw new BadRequestError("errMsg_inventoryIdisNotAValidID");
    }

    // ID
    if (
      this.shopId &&
      !isValidObjectId(this.shopId) &&
      !isValidUUID(this.shopId)
    ) {
      throw new BadRequestError("errMsg_shopIdisNotAValidID");
    }

    // ID
    if (
      this.bookId &&
      !isValidObjectId(this.bookId) &&
      !isValidUUID(this.bookId)
    ) {
      throw new BadRequestError("errMsg_bookIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.inventory?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbGetInventory function to get the inventory and return the result to the controller
    const inventory = await dbGetInventory(this);

    return inventory;
  }

  async getRouteQuery() {
    return {
      $and: [
        {
          id: this.inventoryId,
          shopId: { $eq: this.shopId },
          bookId: { $eq: this.bookId },
        },
        { isActive: true },
      ],
    };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToMongoDbQuery } = require("common");

    const routeQuery = await this.getRouteQuery();
    return convertUserQueryToMongoDbQuery(routeQuery);
  }
}

module.exports = GetInventoryManager;
