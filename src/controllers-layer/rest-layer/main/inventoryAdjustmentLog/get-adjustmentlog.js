const { GetAdjustmentLogManager } = require("managers");

const InventoryManagementRestController = require("../../InventoryManagementServiceRestController");

class GetAdjustmentLogRestController extends InventoryManagementRestController {
  constructor(req, res) {
    super("getAdjustmentLog", "getadjustmentlog", req, res);
    this.dataName = "inventoryAdjustmentLog";
    this.crudType = "get";
    this.status = 200;
    this.httpMethod = "GET";
  }

  createApiManager() {
    return new GetAdjustmentLogManager(this._req, "rest");
  }
}

const getAdjustmentLog = async (req, res, next) => {
  const getAdjustmentLogRestController = new GetAdjustmentLogRestController(
    req,
    res,
  );
  try {
    await getAdjustmentLogRestController.processRequest();
  } catch (err) {
    return next(err);
  }
};

module.exports = getAdjustmentLog;
