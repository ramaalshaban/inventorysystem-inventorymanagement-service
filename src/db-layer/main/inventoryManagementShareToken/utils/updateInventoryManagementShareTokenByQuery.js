const { HttpServerError, BadRequestError } = require("common");

const { InventoryManagementShareToken } = require("models");

const updateInventoryManagementShareTokenByQuery = async (
  query,
  dataClause,
) => {
  try {
    if (!query || typeof query !== "object") {
      throw new BadRequestError(
        "Invalid query provided. Query must be an object.",
      );
    }

    dataClause.updatedAt = new Date();

    const options = { new: true, runValidators: true };

    const result = await InventoryManagementShareToken.updateMany(
      { ...query, isActive: true },
      dataClause,
      options,
    );

    return { modifiedCount: result.modifiedCount };
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenUpdatingInventoryManagementShareTokenByQuery",
      err,
    );
  }
};

module.exports = updateInventoryManagementShareTokenByQuery;
