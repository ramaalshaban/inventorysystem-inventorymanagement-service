const BookManager = require("./BookManager");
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
const { dbUpdateBook } = require("dbLayer");

class UpdateBookManager extends BookManager {
  constructor(request, controllerType) {
    super(request, {
      name: "updateBook",
      controllerType: controllerType,
      pagination: false,
      crudType: "update",
      loginRequired: false,
      hasShareToken: false,
    });

    this.dataName = "book";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.bookId = this.bookId;
    jsonObj.title = this.title;
    jsonObj.author = this.author;
    jsonObj.isbn = this.isbn;
    jsonObj.publisher = this.publisher;
    jsonObj.publicationYear = this.publicationYear;
    jsonObj.categories = this.categories;
    jsonObj.notes = this.notes;
  }

  readRestParameters(request) {
    this.bookId = request.params?.bookId;
    this.title = request.body?.title;
    this.author = request.body?.author;
    this.isbn = request.body?.isbn;
    this.publisher = request.body?.publisher;
    this.publicationYear = request.body?.publicationYear;
    this.categories = request.body?.categories;
    this.notes = request.body?.notes;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.bookId = request.mcpParams.bookId;
    this.title = request.mcpParams.title;
    this.author = request.mcpParams.author;
    this.isbn = request.mcpParams.isbn;
    this.publisher = request.mcpParams.publisher;
    this.publicationYear = request.mcpParams.publicationYear;
    this.categories = request.mcpParams.categories;
    this.notes = request.mcpParams.notes;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  async fetchInstance() {
    const { getBookById } = require("dbLayer");
    this.book = await getBookById(this.bookId);
    if (!this.book) {
      throw new NotFoundError("errMsg_RecordNotFound");
    }
  }

  checkParameters() {
    if (this.bookId == null) {
      throw new BadRequestError("errMsg_bookIdisRequired");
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

    this.isOwner = this.book?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbUpdateBook function to update the book and return the result to the controller
    const book = await dbUpdateBook(this);

    return book;
  }

  async getRouteQuery() {
    return { $and: [{ id: this.bookId }, { isActive: true }] };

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
      title: this.title,
      author: this.author,
      isbn: this.isbn,
      publisher: this.publisher,
      publicationYear: this.publicationYear,
      categories: this.categories,
      notes: this.notes,
    };

    return dataClause;
  }
}

module.exports = UpdateBookManager;
