const { UpdateInventoryManager } = require("managers");

const InventoryManagementRestController = require("../../InventoryManagementServiceRestController");

class UpdateInventoryRestController extends InventoryManagementRestController {
  constructor(req, res) {
    super("updateInventory", "updateinventory", req, res);
    this.dataName = "inventory";
    this.crudType = "update";
    this.status = 200;
    this.httpMethod = "PATCH";
  }

  createApiManager() {
    return new UpdateInventoryManager(this._req, "rest");
  }
}

const updateInventory = async (req, res, next) => {
  const updateInventoryRestController = new UpdateInventoryRestController(
    req,
    res,
  );
  try {
    await updateInventoryRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = updateInventory;
