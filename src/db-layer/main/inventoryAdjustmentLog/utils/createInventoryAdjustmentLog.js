const { HttpServerError, BadRequestError, newUUID } = require("common");
//should i add the elastic for mongodb?
const { ElasticIndexer } = require("serviceCommon");

const { InventoryAdjustmentLog } = require("models");

const indexDataToElastic = async (data) => {
  const elasticIndexer = new ElasticIndexer("inventoryAdjustmentLog");
  await elasticIndexer.indexData(data);
};

const validateData = (data) => {
  const requiredFields = [
    "inventoryId",
    "shopId",
    "bookId",
    "quantityBefore",
    "quantityAfter",
    "changeAmount",
    "reason",
    "actionType",
    "isActive",
  ];

  requiredFields.forEach((field) => {
    if (data[field] === null || data[field] === undefined) {
      throw new BadRequestError(
        `Field "${field}" is required and cannot be null or undefined.`,
      );
    }
  });

  if (!data._id && !data.id) {
    data._id = newUUID();
  }
};

const createInventoryAdjustmentLog = async (data) => {
  try {
    if (!data || Object.keys(data).length === 0) {
      throw new BadRequestError(
        `errMsg_invalidInputDataForInventoryAdjustmentLog`,
      );
    }

    validateData(data);

    const newinventoryAdjustmentLog = new InventoryAdjustmentLog(data);
    const createdinventoryAdjustmentLog =
      await newinventoryAdjustmentLog.save();

    //shoul i use model's getData method for consistency with Sequelize
    const _data = createdinventoryAdjustmentLog.getData();

    await indexDataToElastic(_data);

    return _data;
  } catch (err) {
    throw new HttpServerError(
      `errMsg_dbErrorWhenCreatingInventoryAdjustmentLog`,
      err,
    );
  }
};

module.exports = createInventoryAdjustmentLog;
