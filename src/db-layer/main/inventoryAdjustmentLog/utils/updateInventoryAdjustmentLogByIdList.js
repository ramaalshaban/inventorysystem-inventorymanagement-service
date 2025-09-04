const { HttpServerError } = require("common");

const { InventoryAdjustmentLog } = require("models");

const updateInventoryAdjustmentLogByIdList = async (idList, dataClause) => {
  try {
    await InventoryAdjustmentLog.updateMany(
      { _id: { $in: idList }, isActive: true },
      dataClause,
    );

    const updatedDocs = await InventoryAdjustmentLog.find(
      { _id: { $in: idList }, isActive: true },
      { _id: 1 },
    );

    const inventoryAdjustmentLogIdList = updatedDocs.map((doc) => doc._id);

    return inventoryAdjustmentLogIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingInventoryAdjustmentLogByIdList",
      err,
    );
  }
};

module.exports = updateInventoryAdjustmentLogByIdList;
