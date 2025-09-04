const InventoryAdjustmentLogManager = require("./InventoryAdjustmentLogManager");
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
const { dbCreateAdjustmentlog } = require("dbLayer");

class CreateAdjustmentLogManager extends InventoryAdjustmentLogManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createAdjustmentLog",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: false,
      hasShareToken: false,
    });

    this.dataName = "inventoryAdjustmentLog";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.inventoryId = this.inventoryId;
    jsonObj.shopId = this.shopId;
    jsonObj.bookId = this.bookId;
    jsonObj.quantityBefore = this.quantityBefore;
    jsonObj.quantityAfter = this.quantityAfter;
    jsonObj.changeAmount = this.changeAmount;
    jsonObj.reason = this.reason;
    jsonObj.actionType = this.actionType;
    jsonObj.note = this.note;
  }

  readRestParameters(request) {
    this.inventoryId = request.body?.inventoryId;
    this.shopId = request.body?.shopId;
    this.bookId = request.body?.bookId;
    this.quantityBefore = request.body?.quantityBefore;
    this.quantityAfter = request.body?.quantityAfter;
    this.changeAmount = request.body?.changeAmount;
    this.reason = request.body?.reason;
    this.actionType = request.body?.actionType;
    this.note = request.body?.note;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.inventoryId = request.mcpParams.inventoryId;
    this.shopId = request.mcpParams.shopId;
    this.bookId = request.mcpParams.bookId;
    this.quantityBefore = request.mcpParams.quantityBefore;
    this.quantityAfter = request.mcpParams.quantityAfter;
    this.changeAmount = request.mcpParams.changeAmount;
    this.reason = request.mcpParams.reason;
    this.actionType = request.mcpParams.actionType;
    this.note = request.mcpParams.note;
    this.id = request.mcpParams?.id;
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

    if (this.quantityBefore == null) {
      throw new BadRequestError("errMsg_quantityBeforeisRequired");
    }

    if (this.quantityAfter == null) {
      throw new BadRequestError("errMsg_quantityAfterisRequired");
    }

    if (this.changeAmount == null) {
      throw new BadRequestError("errMsg_changeAmountisRequired");
    }

    if (this.reason == null) {
      throw new BadRequestError("errMsg_reasonisRequired");
    }

    if (this.actionType == null) {
      throw new BadRequestError("errMsg_actionTypeisRequired");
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

    this.isOwner = this.inventoryAdjustmentLog?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateAdjustmentlog function to create the adjustmentlog and return the result to the controller
    const adjustmentlog = await dbCreateAdjustmentlog(this);

    return adjustmentlog;
  }

  async getDataClause() {
    const { newObjectId } = require("common");

    const { hashString } = require("common");

    if (this.id) this.inventoryAdjustmentLogId = this.id;
    if (!this.inventoryAdjustmentLogId)
      this.inventoryAdjustmentLogId = newObjectId();

    const dataClause = {
      _id: this.inventoryAdjustmentLogId,
      inventoryId: this.inventoryId,
      shopId: this.shopId,
      bookId: this.bookId,
      quantityBefore: this.quantityBefore,
      quantityAfter: this.quantityAfter,
      changeAmount: this.changeAmount,
      reason: this.reason,
      actionType: this.actionType,
      note: this.note,
    };

    return dataClause;
  }
}

module.exports = CreateAdjustmentLogManager;
