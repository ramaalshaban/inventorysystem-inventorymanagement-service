const { HttpServerError, BadRequestError, NotFoundError } = require("common");
const { Inventory } = require("models");

const getInventoryListByQuery = async (query) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    const inventory = await Inventory.find(query);

    if (!inventory || inventory.length === 0) return [];

    //should i add not found error or only return empty array?
    //      if (!inventory || inventory.length === 0) {
    //      throw new NotFoundError(
    //      `Inventory with the specified criteria not found`
    //  );
    //}

    return inventory.map((item) => item.getData());
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryListByQuery",
      err,
    );
  }
};

module.exports = getInventoryListByQuery;
