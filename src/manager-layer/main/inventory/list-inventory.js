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
const { dbListInventory } = require("dbLayer");

class ListInventoryManager extends InventoryManager {
  constructor(request, controllerType) {
    super(request, {
      name: "listInventory",
      controllerType: controllerType,
      pagination: true,
      defaultPageRowCount: 25,
      crudType: "getList",
      loginRequired: false,
      hasShareToken: false,
    });

    this.dataName = "inventories";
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
          id: this.inventory.shopId,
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
          city: this.shop["city"],
        }
      : null;
  }
  async getForeignObjectBook() {
    const { getBookByQuery } = require("dbLayer");
    const userQuery = {
      $and: [
        {
          id: this.inventory.bookId,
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
          isbn: this.book["isbn"],
        }
      : null;
  }

  async fetchForeignObjectsAfterInstance() {
    await this.getForeignObjectShop();
    await this.getForeignObjectBook();
  }

  checkParameters() {}

  async fetchAfter() {
    await this.fetchForeignObjectsAfterInstance();
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.inventories?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbListInventory function to getList the inventory and return the result to the controller
    const inventory = await dbListInventory(this);

    return inventory;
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
  }
}

module.exports = ListInventoryManager;
