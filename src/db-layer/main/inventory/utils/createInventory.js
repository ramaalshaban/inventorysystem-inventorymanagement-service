const { HttpServerError, BadRequestError, newUUID } = require("common");
//should i add the elastic for mongodb?
const { ElasticIndexer } = require("serviceCommon");

const { Inventory } = require("models");

const indexDataToElastic = async (data) => {
  const elasticIndexer = new ElasticIndexer("inventory");
  await elasticIndexer.indexData(data);
};

const validateData = (data) => {
  const requiredFields = ["shopId", "bookId", "quantity", "isActive"];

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

const createInventory = async (data) => {
  try {
    if (!data || Object.keys(data).length === 0) {
      throw new BadRequestError(`errMsg_invalidInputDataForInventory`);
    }

    validateData(data);

    const newinventory = new Inventory(data);
    const createdinventory = await newinventory.save();

    //shoul i use model's getData method for consistency with Sequelize
    const _data = createdinventory.getData();

    await indexDataToElastic(_data);

    return _data;
  } catch (err) {
    throw new HttpServerError(`errMsg_dbErrorWhenCreatingInventory`, err);
  }
};

module.exports = createInventory;
