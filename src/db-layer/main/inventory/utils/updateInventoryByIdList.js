const { HttpServerError } = require("common");

const { Inventory } = require("models");

const updateInventoryByIdList = async (idList, dataClause) => {
  try {
    await Inventory.updateMany(
      { _id: { $in: idList }, isActive: true },
      dataClause,
    );

    const updatedDocs = await Inventory.find(
      { _id: { $in: idList }, isActive: true },
      { _id: 1 },
    );

    const inventoryIdList = updatedDocs.map((doc) => doc._id);

    return inventoryIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingInventoryByIdList",
      err,
    );
  }
};

module.exports = updateInventoryByIdList;
