const { HttpServerError, BadRequestError, NotFoundError } = require("common");
const { InventoryAdjustmentLog } = require("models");

const getInventoryAdjustmentLogListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const inventoryAdjustmentLog = await InventoryAdjustmentLog.find(query);

    if (!inventoryAdjustmentLog || inventoryAdjustmentLog.length === 0)
      return [];

    //should i add not found error or only return empty array?
    //      if (!inventoryAdjustmentLog || inventoryAdjustmentLog.length === 0) {
    //      throw new NotFoundError(
    //      `InventoryAdjustmentLog with the specified criteria not found`
    //  );
    //}

    return inventoryAdjustmentLog.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryAdjustmentLogListByQuery",
      err,
    );
  }
};

module.exports = getInventoryAdjustmentLogListByQuery;
