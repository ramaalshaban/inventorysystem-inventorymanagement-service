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
const { dbCreateInventory } = require("dbLayer");

class CreateInventoryManager extends InventoryManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createInventory",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: false,
      hasShareToken: false,
    });

    this.dataName = "inventory";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.shopId = this.shopId;
    jsonObj.bookId = this.bookId;
    jsonObj.quantity = this.quantity;
  }

  readRestParameters(request) {
    this.shopId = request.body?.shopId;
    this.bookId = request.body?.bookId;
    this.quantity = request.body?.quantity;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.shopId = request.mcpParams.shopId;
    this.bookId = request.mcpParams.bookId;
    this.quantity = request.mcpParams.quantity;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.shopId == null) {
      throw new BadRequestError("errMsg_shopIdisRequired");
    }

    if (this.bookId == null) {
      throw new BadRequestError("errMsg_bookIdisRequired");
    }

    if (this.quantity == null) {
      throw new BadRequestError("errMsg_quantityisRequired");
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
    // make an awaited call to the dbCreateInventory function to create the inventory and return the result to the controller
    const inventory = await dbCreateInventory(this);

    return inventory;
  }

  async getDataClause() {
    const { newObjectId } = require("common");

    const { hashString } = require("common");

    if (this.id) this.inventoryId = this.id;
    if (!this.inventoryId) this.inventoryId = newObjectId();

    const dataClause = {
      _id: this.inventoryId,
      shopId: this.shopId,
      bookId: this.bookId,
      quantity: this.quantity,
    };

    return dataClause;
  }
}

module.exports = CreateInventoryManager;
