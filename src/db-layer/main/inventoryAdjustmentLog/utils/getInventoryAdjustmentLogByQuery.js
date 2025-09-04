const { HttpServerError, BadRequestError } = require("common");

const { InventoryAdjustmentLog } = require("models");

const getInventoryAdjustmentLogByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const inventoryAdjustmentLog = await InventoryAdjustmentLog.findOne({
      ...query,
      isActive: true,
    });

    if (!inventoryAdjustmentLog) return null;

    return inventoryAdjustmentLog.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryAdjustmentLogByQuery",
      err,
    );
  }
};

module.exports = getInventoryAdjustmentLogByQuery;
