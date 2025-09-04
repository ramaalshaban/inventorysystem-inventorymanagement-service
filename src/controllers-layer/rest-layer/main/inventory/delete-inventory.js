const { DeleteInventoryManager } = require("managers");

const InventoryManagementRestController = require("../../InventoryManagementServiceRestController");

class DeleteInventoryRestController extends InventoryManagementRestController {
  constructor(req, res) {
    super("deleteInventory", "deleteinventory", req, res);
    this.dataName = "inventory";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteInventoryManager(this._req, "rest");
  }
}

const deleteInventory = async (req, res, next) => {
  const deleteInventoryRestController = new DeleteInventoryRestController(
    req,
    res,
  );
  try {
    await deleteInventoryRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteInventory;
