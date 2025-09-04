const { CreateInventoryManager } = require("managers");

const InventoryManagementRestController = require("../../InventoryManagementServiceRestController");

class CreateInventoryRestController extends InventoryManagementRestController {
  constructor(req, res) {
    super("createInventory", "createinventory", req, res);
    this.dataName = "inventory";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateInventoryManager(this._req, "rest");
  }
}

const createInventory = async (req, res, next) => {
  const createInventoryRestController = new CreateInventoryRestController(
    req,
    res,
  );
  try {
    await createInventoryRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createInventory;
