const { HttpServerError } = require("common");

const { InventoryManagementShareToken } = require("models");

const getInventoryManagementShareTokenById = async (
  inventoryManagementShareTokenId,
) => {
  try {
    let inventoryManagementShareToken;

    if (Array.isArray(inventoryManagementShareTokenId)) {
      inventoryManagementShareToken = await InventoryManagementShareToken.find({
        _id: { $in: inventoryManagementShareTokenId },
        isActive: true,
      });
    } else {
      inventoryManagementShareToken =
        await InventoryManagementShareToken.findOne({
          _id: inventoryManagementShareTokenId,
          isActive: true,
        });
    }

    if (!inventoryManagementShareToken) {
      return null;
    }

    return Array.isArray(inventoryManagementShareTokenId)
      ? inventoryManagementShareToken.map((item) => item.getData())
      : inventoryManagementShareToken.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryManagementShareTokenById",
      err,
    );
  }
};

module.exports = getInventoryManagementShareTokenById;
