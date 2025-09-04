const { HttpServerError } = require("common");

const { Inventory } = require("models");

const getInventoryById = async (inventoryId) => {
  try {
    let inventory;

    if (Array.isArray(inventoryId)) {
      inventory = await Inventory.find({
        _id: { $in: inventoryId },
        isActive: true,
      });
    } else {
      inventory = await Inventory.findOne({
        _id: inventoryId,
        isActive: true,
      });
    }

    if (!inventory) {
      return null;
    }

    return Array.isArray(inventoryId)
      ? inventory.map((item) => item.getData())
      : inventory.getData();
  } catch (err) {
    throw new HttpServerError("errMsg_dbErrorWhenRequestingInventoryById", err);
  }
};

module.exports = getInventoryById;
