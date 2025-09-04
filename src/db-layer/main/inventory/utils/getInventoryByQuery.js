const { HttpServerError, BadRequestError } = require("common");

const { Inventory } = require("models");

const getInventoryByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const inventory = await Inventory.findOne({
      ...query,
      isActive: true,
    });

    if (!inventory) return null;

    return inventory.getData();
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryByQuery",
      err,
    );
  }
};

module.exports = getInventoryByQuery;
