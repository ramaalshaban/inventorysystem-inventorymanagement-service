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
const { dbListAdjustmentlogs } = require("dbLayer");

class ListAdjustmentLogsManager extends InventoryAdjustmentLogManager {
  constructor(request, controllerType) {
    super(request, {
      name: "listAdjustmentLogs",
      controllerType: controllerType,
      pagination: true,
      defaultPageRowCount: 25,
      crudType: "getList",
      loginRequired: false,
      hasShareToken: false,
    });

    this.dataName = "inventoryAdjustmentLogs";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
  }

  readRestParameters(request) {
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async getDataFromElasticIndexShop(query) {
    const elasticIndex = new ElasticIndexer("shop");
    return await elasticIndex.getOne(query);
  }

  async getForeignObjectShop() {
    const { convertUserQueryToElasticQuery } = require("common");
    const userQuery = {
      $and: [
        {
          id: this.inventoryAdjustmentLog.shopId,
          isActive: true,
        },
        { isActive: true },
      ],
    };
    const scriptQuery = convertUserQueryToElasticQuery(userQuery);
    this.shop = await this.getDataFromElasticIndexShop(scriptQuery);

    this.shop = this.shop
      ? {
          name: this.shop["name"],
          shopCode: this.shop["shopCode"],
        }
      : null;
  }
  async getForeignObjectBook() {
    const { getBookByQuery } = require("dbLayer");
    const userQuery = {
      $and: [
        {
          id: this.inventoryAdjustmentLog.bookId,
          isActive: true,
        },
        { isActive: true },
      ],
    };
    const { convertUserQueryToSequelizeQuery } = require("common");
    const scriptQuery = convertUserQueryToSequelizeQuery(userQuery);
    this.book = await getBookByQuery(scriptQuery);

    this.book = this.book
      ? {
          title: this.book["title"],
          author: this.book["author"],
        }
      : null;
  }
  async getForeignObjectInventory() {
    const { getInventoryByQuery } = require("dbLayer");
    const userQuery = {
      $and: [
        {
          id: this.inventoryAdjustmentLog.inventoryId,
          isActive: true,
        },
        { isActive: true },
      ],
    };
    const { convertUserQueryToSequelizeQuery } = require("common");
    const scriptQuery = convertUserQueryToSequelizeQuery(userQuery);
    this.inventory = await getInventoryByQuery(scriptQuery);

    this.inventory = this.inventory
      ? {
          quantity: this.inventory["quantity"],
        }
      : null;
  }

  async fetchForeignObjectsAfterInstance() {
    await this.getForeignObjectShop();
    await this.getForeignObjectBook();
    await this.getForeignObjectInventory();
  }

  checkParameters() {}

  async fetchAfter() {
    await this.fetchForeignObjectsAfterInstance();
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.inventoryAdjustmentLogs?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbListAdjustmentlogs function to getList the adjustmentlogs and return the result to the controller
    const adjustmentlogs = await dbListAdjustmentlogs(this);

    return adjustmentlogs;
  }

  async getRouteQuery() {
    return { $and: [{ isActive: true }] };

    // handle permission filter later
  }

  async getWhereClause() {
    const { convertUserQueryToMongoDbQuery } = require("common");

    const routeQuery = await this.getRouteQuery();
    return convertUserQueryToMongoDbQuery(routeQuery);
  }

  async addToOutput() {
    this.output.shop = this.shop;
    this.output.book = this.book;
    this.output.inventory = this.inventory;
  }
}

module.exports = ListAdjustmentLogsManager;
