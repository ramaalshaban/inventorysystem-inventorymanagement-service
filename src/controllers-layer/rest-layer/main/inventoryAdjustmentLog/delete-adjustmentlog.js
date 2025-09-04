const { DeleteAdjustmentLogManager } = require("managers");

const InventoryManagementRestController = require("../../InventoryManagementServiceRestController");

class DeleteAdjustmentLogRestController extends InventoryManagementRestController {
  constructor(req, res) {
    super("deleteAdjustmentLog", "deleteadjustmentlog", req, res);
    this.dataName = "inventoryAdjustmentLog";
    this.crudType = "delete";
    this.status = 200;
    this.httpMethod = "DELETE";
  }

  createApiManager() {
    return new DeleteAdjustmentLogManager(this._req, "rest");
  }
}

const deleteAdjustmentLog = async (req, res, next) => {
  const deleteAdjustmentLogRestController =
    new DeleteAdjustmentLogRestController(req, res);
  try {
    await deleteAdjustmentLogRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = deleteAdjustmentLog;
