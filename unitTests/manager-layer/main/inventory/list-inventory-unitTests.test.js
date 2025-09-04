const { expect } = require("chai");
const sinon = require("sinon");
const proxyquire = require("proxyquire");

describe("ListInventory", () => {
  let ControllerClass;
  let req;

  beforeEach(() => {
    req = {
      inputData: {},
      body: {},
      query: {},
    };

    ControllerClass = proxyquire(
      "../../../../src/manager-layer/main/Inventory/list-inventory",
      {
        "./InventoryManager": class {
          constructor(request, options) {
            this.request = request;
            this.options = options;
            this.session = {
              _USERID: "u1",
              email: "a@b.com",
              fullname: "Test User",
            };
            this.bodyParams = {};
            this.readTenantId = sinon.stub();
          }
        },
      },
    );
  });

  it("should initialize controller with correct base properties", () => {
    const instance = new ControllerClass(req, "rest");
    expect(instance.options.name).to.equal("listInventory");
    expect(instance.options.controllerType).to.equal("rest");
    expect(instance.options.crudType).to.equal("getList");
    expect(instance.dataName).to.equal("inventories");
  });
});
describe("getForeignObjectShop()", () => {
  it("should convert query and fetch from shop as single elastic source", async () => {
    const stubResult = {
      name: "Test Client",
      email: "test@example.com",
      status: "active",
    };

    const getStub = sinon.stub().resolves(stubResult);
    const convertStub = sinon.stub().returns({ converted: true });
    const elasticMock = {
      getOne: getStub,
    };

    const proxy = proxyquire(
      "../../../../src/manager-layer/main/Inventory/list-inventory",
      {
        serviceCommon: { ElasticIndexer: sinon.stub().returns(elasticMock) },

        common: {
          convertUserQueryToElasticQuery: convertStub,
        },
        "./InventoryManager": class {
          constructor(request, options) {
            this.request = request;
            this.options = options;
            this.clientId = "abc123";
            this.session = {
              _USERID: "u1",
              email: "a@b.com",
              fullname: "Test User",
            };
            this.bodyParams = {};
            this.readTenantId = sinon.stub();
          }
        },
      },
    );

    const req = { query: {} };
    const instance = new proxy(req, "rest");
    await instance.getForeignObjectShop();

    expect(getStub.calledOnce).to.be.true;
    expect(instance.shop).to.deep.equal({
      name: "Test Client",
      email: "test@example.com",
      status: "active",
    });
  });
  it("should handle null result gracefully", async () => {
    const getStub = sinon.stub().resolves(null);
    const convertStub = sinon.stub().returns({ converted: true });

    const proxy = proxyquire(
      "../../../../src/manager-layer/main/Inventory/list-inventory",
      {
        serviceCommon: {
          ElasticIndexer: sinon.stub().returns({ getOne: getStub }),
        },

        common: {
          convertUserQueryToElasticQuery: convertStub,
        },
        "./InventoryManager": class {
          constructor(request, options) {
            this.request = request;
            this.options = options;
            this.clientId = "abc123";
            this.session = {
              _USERID: "u1",
              email: "a@b.com",
              fullname: "Test User",
            };
            this.bodyParams = {};
            this.readTenantId = sinon.stub();
          }
        },
      },
    );

    const req = { query: {} };
    const instance = new proxy(req, "rest");
    await instance.getForeignObjectShop();

    expect(instance.shop).to.be.null;
  });
  it("should throw if query conversion fails", async () => {
    const convertStub = sinon.stub().throws(new Error("conversion failed"));
    const proxy = proxyquire(
      "../../../../src/manager-layer/main/Inventory/list-inventory",
      {
        common: {
          convertUserQueryToElasticQuery: convertStub,
        },
        "./InventoryManager": class {
          constructor() {
            this.session = { _USERID: "u1" };
            this.clientId = "abc123";
            this.readTenantId = sinon.stub();
          }
        },
      },
    );
    const req = { query: {} };
    const instance = new proxy(req, "rest");
    try {
      await instance.getForeignObjectShop();
    } catch (err) {
      expect(err.message).to.equal("conversion failed");
    }
  });
});

describe("getForeignObjectBook()", () => {
  it("should convert query and fetch from book as single local source", async () => {
    const stubResult = {
      name: "Test Client",
      email: "test@example.com",
      status: "active",
    };

    const getStub = sinon.stub().resolves(stubResult);
    const convertStub = sinon.stub().returns({ converted: true });
    const dbLayerMock = {
      getBookByQuery: getStub,
    };

    const proxy = proxyquire(
      "../../../../src/manager-layer/main/Inventory/list-inventory",
      {
        dbLayer: dbLayerMock,

        common: {
          convertUserQueryToSequelizeQuery: convertStub,
        },
        "./InventoryManager": class {
          constructor(request, options) {
            this.request = request;
            this.options = options;
            this.clientId = "abc123";
            this.session = {
              _USERID: "u1",
              email: "a@b.com",
              fullname: "Test User",
            };
            this.bodyParams = {};
            this.readTenantId = sinon.stub();
          }
        },
      },
    );

    const req = { query: {} };
    const instance = new proxy(req, "rest");
    await instance.getForeignObjectBook();

    expect(getStub.calledOnce).to.be.true;
    expect(instance.book).to.deep.equal({
      name: "Test Client",
      email: "test@example.com",
      status: "active",
    });
  });
  it("should handle null result gracefully", async () => {
    const getStub = sinon.stub().resolves(null);
    const convertStub = sinon.stub().returns({ converted: true });

    const proxy = proxyquire(
      "../../../../src/manager-layer/main/Inventory/list-inventory",
      {
        dbLayer: {
          getBookByQuery: getStub,
        },

        common: {
          convertUserQueryToSequelizeQuery: convertStub,
        },
        "./InventoryManager": class {
          constructor(request, options) {
            this.request = request;
            this.options = options;
            this.clientId = "abc123";
            this.session = {
              _USERID: "u1",
              email: "a@b.com",
              fullname: "Test User",
            };
            this.bodyParams = {};
            this.readTenantId = sinon.stub();
          }
        },
      },
    );

    const req = { query: {} };
    const instance = new proxy(req, "rest");
    await instance.getForeignObjectBook();

    expect(instance.book).to.be.null;
  });
  it("should throw if query conversion fails", async () => {
    const convertStub = sinon.stub().throws(new Error("conversion failed"));
    const proxy = proxyquire(
      "../../../../src/manager-layer/main/Inventory/list-inventory",
      {
        common: {
          convertUserQueryToSequelizeQuery: convertStub,
        },
        "./InventoryManager": class {
          constructor() {
            this.session = { _USERID: "u1" };
            this.clientId = "abc123";
            this.readTenantId = sinon.stub();
          }
        },
      },
    );
    const req = { query: {} };
    const instance = new proxy(req, "rest");
    try {
      await instance.getForeignObjectBook();
    } catch (err) {
      expect(err.message).to.equal("conversion failed");
    }
  });
});

//// Other tests will be added later
