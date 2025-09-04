const { ListInventoryManager } = require("managers");

const InventoryManagementRestController = require("../../InventoryManagementServiceRestController");

class ListInventoryRestController extends InventoryManagementRestController {
  constructor(req, res) {
    super("listInventory", "listinventory", req, res);
    this.dataName = "inventories";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListInventoryManager(this._req, "rest");
  }
}

const listInventory = async (req, res, next) => {
  const listInventoryRestController = new ListInventoryRestController(req, res);
  try {
    await listInventoryRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listInventory;
