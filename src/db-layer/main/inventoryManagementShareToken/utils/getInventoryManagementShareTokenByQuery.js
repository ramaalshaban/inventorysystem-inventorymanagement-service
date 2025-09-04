const { HttpServerError, BadRequestError } = require("common");

const { InventoryManagementShareToken } = require("models");

const getInventoryManagementShareTokenByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const inventoryManagementShareToken =
      await InventoryManagementShareToken.findOne({
        ...query,
        isActive: true,
      });

    if (!inventoryManagementShareToken) return null;

    return inventoryManagementShareToken.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryManagementShareTokenByQuery",
      err,
    );
  }
};

module.exports = getInventoryManagementShareTokenByQuery;
