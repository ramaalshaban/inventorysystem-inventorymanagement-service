const { HttpServerError, BadRequestError, NotFoundError } = require("common");
const { InventoryManagementShareToken } = require("models");

const getInventoryManagementShareTokenListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const inventoryManagementShareToken =
      await InventoryManagementShareToken.find(query);

    if (
      !inventoryManagementShareToken ||
      inventoryManagementShareToken.length === 0
    )
      return [];

    //should i add not found error or only return empty array?
    //      if (!inventoryManagementShareToken || inventoryManagementShareToken.length === 0) {
    //      throw new NotFoundError(
    //      `InventoryManagementShareToken with the specified criteria not found`
    //  );
    //}

    return inventoryManagementShareToken.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryManagementShareTokenListByQuery",
      err,
    );
  }
};

module.exports = getInventoryManagementShareTokenListByQuery;
