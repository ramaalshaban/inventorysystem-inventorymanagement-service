const { CreateAdjustmentLogManager } = require("managers");

const InventoryManagementRestController = require("../../InventoryManagementServiceRestController");

class CreateAdjustmentLogRestController extends InventoryManagementRestController {
  constructor(req, res) {
    super("createAdjustmentLog", "createadjustmentlog", req, res);
    this.dataName = "inventoryAdjustmentLog";
    this.crudType = "create";
    this.status = 201;
    this.httpMethod = "POST";
  }

  createApiManager() {
    return new CreateAdjustmentLogManager(this._req, "rest");
  }
}

const createAdjustmentLog = async (req, res, next) => {
  const createAdjustmentLogRestController =
    new CreateAdjustmentLogRestController(req, res);
  try {
    await createAdjustmentLogRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = createAdjustmentLog;
