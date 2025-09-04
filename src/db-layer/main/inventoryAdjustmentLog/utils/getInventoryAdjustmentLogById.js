const { HttpServerError } = require("common");

const { InventoryAdjustmentLog } = require("models");

const getInventoryAdjustmentLogById = async (inventoryAdjustmentLogId) => {
  try {
    let inventoryAdjustmentLog;

    if (Array.isArray(inventoryAdjustmentLogId)) {
      inventoryAdjustmentLog = await InventoryAdjustmentLog.find({
        _id: { $in: inventoryAdjustmentLogId },
        isActive: true,
      });
    } else {
      inventoryAdjustmentLog = await InventoryAdjustmentLog.findOne({
        _id: inventoryAdjustmentLogId,
        isActive: true,
      });
    }

    if (!inventoryAdjustmentLog) {
      return null;
    }

    return Array.isArray(inventoryAdjustmentLogId)
      ? inventoryAdjustmentLog.map((item) => item.getData())
      : inventoryAdjustmentLog.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryAdjustmentLogById",
      err,
    );
  }
};

module.exports = getInventoryAdjustmentLogById;
