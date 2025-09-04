const { HttpServerError, HttpError, PaymentGateError } = require("common");
const { hexaLogger } = require("common");
const { ElasticIndexer } = require("serviceCommon");

const InventoryManagementServiceManager = require("../../service-manager/InventoryManagementServiceManager");

/* Base Class For the Crud Routes Of DbObject InventoryAdjustmentLog */
class InventoryAdjustmentLogManager extends InventoryManagementServiceManager {
  constructor(request, options) {
    super(request, options);
    this.objectName = "inventoryAdjustmentLog";
    this.modelName = "InventoryAdjustmentLog";
  }

  toJSON() {
    const jsonObj = super.toJSON();

    return jsonObj;
  }
}

module.exports = InventoryAdjustmentLogManager;
