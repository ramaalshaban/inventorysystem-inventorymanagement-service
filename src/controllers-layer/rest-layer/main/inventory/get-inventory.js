const { GetInventoryManager } = require("managers");

const InventoryManagementRestController = require("../../InventoryManagementServiceRestController");

class GetInventoryRestController extends InventoryManagementRestController {
  constructor(req, res) {
    super("getInventory", "getinventory", req, res);
    this.dataName = "inventory";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetInventoryManager(this._req, "rest");
  }
}

const getInventory = async (req, res, next) => {
  const getInventoryRestController = new GetInventoryRestController(req, res);
  try {
    await getInventoryRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getInventory;
