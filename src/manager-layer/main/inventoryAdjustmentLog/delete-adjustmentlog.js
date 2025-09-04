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
const { dbDeleteAdjustmentlog } = require("dbLayer");

class DeleteAdjustmentLogManager extends InventoryAdjustmentLogManager {
  constructor(request, controllerType) {
    super(request, {
      name: "deleteAdjustmentLog",
      controllerType: controllerType,
      pagination: false,
      crudType: "delete",
      loginRequired: false,
      hasShareToken: false,
    });

    this.dataName = "inventoryAdjustmentLog";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.inventoryAdjustmentLogId = this.inventoryAdjustmentLogId;
  }

  readRestParameters(request) {
    this.inventoryAdjustmentLogId = request.params?.inventoryAdjustmentLogId;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.inventoryAdjustmentLogId = request.mcpParams.inventoryAdjustmentLogId;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getInventoryAdjustmentLogById } = require("dbLayer");
    this.inventoryAdjustmentLog = await getInventoryAdjustmentLogById(
      this.inventoryAdjustmentLogId,
    );
    if (!this.inventoryAdjustmentLog) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.inventoryAdjustmentLogId == null) {
      throw new BadRequestError("errMsg_inventoryAdjustmentLogIdisRequired");
    }

    // ID
    if (
      this.inventoryAdjustmentLogId &&
      !isValidObjectId(this.inventoryAdjustmentLogId) &&
      !isValidUUID(this.inventoryAdjustmentLogId)
    ) {
      throw new BadRequestError("errMsg_inventoryAdjustmentLogIdisNotAValidID");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.inventoryAdjustmentLog?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbDeleteAdjustmentlog function to delete the adjustmentlog and return the result to the controller
    const adjustmentlog = await dbDeleteAdjustmentlog(this);

    return adjustmentlog;
  }

  async getRouteQuery() {
    return {
      $and: [{ id: this.inventoryAdjustmentLogId }, { isActive: true }],
    };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToMongoDbQuery } = require("common");

    const routeQuery = await this.getRouteQuery();
    return convertUserQueryToMongoDbQuery(routeQuery);
  }
}

module.exports = DeleteAdjustmentLogManager;
