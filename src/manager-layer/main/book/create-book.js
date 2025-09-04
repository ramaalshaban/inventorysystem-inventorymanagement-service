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
const { dbCreateBook } = require("dbLayer");

class CreateBookManager extends BookManager {
  constructor(request, controllerType) {
    super(request, {
      name: "createBook",
      controllerType: controllerType,
      pagination: false,
      crudType: "create",
      loginRequired: false,
      hasShareToken: false,
    });

    this.dataName = "book";
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
    jsonObj.title = this.title;
    jsonObj.author = this.author;
    jsonObj.isbn = this.isbn;
    jsonObj.publisher = this.publisher;
    jsonObj.publicationYear = this.publicationYear;
    jsonObj.categories = this.categories;
    jsonObj.notes = this.notes;
  }

  readRestParameters(request) {
    this.title = request.body?.title;
    this.author = request.body?.author;
    this.isbn = request.body?.isbn;
    this.publisher = request.body?.publisher;
    this.publicationYear = request.body?.publicationYear;
    this.categories = request.body?.categories;
    this.notes = request.body?.notes;
    this.id = request.body?.id ?? request.query?.id ?? request.id;
    this.requestData = request.body;
    this.queryData = request.query ?? {};
    const url = request.url;
    this.urlPath = url.slice(1).split("/").join(".");
  }

  readMcpParameters(request) {
    this.title = request.mcpParams.title;
    this.author = request.mcpParams.author;
    this.isbn = request.mcpParams.isbn;
    this.publisher = request.mcpParams.publisher;
    this.publicationYear = request.mcpParams.publicationYear;
    this.categories = request.mcpParams.categories;
    this.notes = request.mcpParams.notes;
    this.id = request.mcpParams?.id;
    this.requestData = request.mcpParams;
  }

  async transformParameters() {}

  async setVariables() {}

  checkParameters() {
    if (this.title == null) {
      throw new BadRequestError("errMsg_titleisRequired");
    }

    if (this.author == null) {
      throw new BadRequestError("errMsg_authorisRequired");
    }
  }

  setOwnership() {
    this.isOwner = false;
    if (!this.session || !this.session.userId) return;

    this.isOwner = this.book?._owner === this.session.userId;
  }

  async doBusiness() {
    // Call DbFunction
    // make an awaited call to the dbCreateBook function to create the book and return the result to the controller
    const book = await dbCreateBook(this);

    return book;
  }

  async getDataClause() {
    const { newObjectId } = require("common");

    const { hashString } = require("common");

    if (this.id) this.bookId = this.id;
    if (!this.bookId) this.bookId = newObjectId();

    const dataClause = {
      _id: this.bookId,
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

module.exports = CreateBookManager;
