const { ListAdjustmentLogsManager } = require("managers");

const InventoryManagementRestController = require("../../InventoryManagementServiceRestController");

class ListAdjustmentLogsRestController extends InventoryManagementRestController {
  constructor(req, res) {
    super("listAdjustmentLogs", "listadjustmentlogs", req, res);
    this.dataName = "inventoryAdjustmentLogs";
    this.crudType = "getList";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new ListAdjustmentLogsManager(this._req, "rest");
  }
}

const listAdjustmentLogs = async (req, res, next) => {
  const listAdjustmentLogsRestController = new ListAdjustmentLogsRestController(
    req,
    res,
  );
  try {
    await listAdjustmentLogsRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = listAdjustmentLogs;
