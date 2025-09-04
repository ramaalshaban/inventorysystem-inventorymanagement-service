const { HttpServerError } = require("common");

const { InventoryManagementShareToken } = require("models");

const updateInventoryManagementShareTokenByIdList = async (
  idList,
  dataClause,
) => {
  try {
    await InventoryManagementShareToken.updateMany(
      { _id: { $in: idList }, isActive: true },
      dataClause,
    );

    const updatedDocs = await InventoryManagementShareToken.find(
      { _id: { $in: idList }, isActive: true },
      { _id: 1 },
    );

    const inventoryManagementShareTokenIdList = updatedDocs.map(
      (doc) => doc._id,
    );

    return inventoryManagementShareTokenIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingInventoryManagementShareTokenByIdList",
      err,
    );
  }
};

module.exports = updateInventoryManagementShareTokenByIdList;
