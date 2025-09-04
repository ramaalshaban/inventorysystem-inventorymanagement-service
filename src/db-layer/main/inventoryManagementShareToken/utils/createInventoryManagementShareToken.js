const { HttpServerError, BadRequestError, newUUID } = require("common");
//should i add the elastic for mongodb?
const { ElasticIndexer } = require("serviceCommon");

const { InventoryManagementShareToken } = require("models");

const indexDataToElastic = async (data) => {
  const elasticIndexer = new ElasticIndexer("inventoryManagementShareToken");
  await elasticIndexer.indexData(data);
};

const validateData = (data) => {
  const requiredFields = [
    "configName",
    "objectName",
    "objectId",
    "ownerId",
    "peopleOption",
    "tokenPermissions",
    "allowedEmails",
    "expireDate",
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

const createInventoryManagementShareToken = async (data) => {
  try {
    if (!data || Object.keys(data).length === 0) {
      throw new BadRequestError(
        `errMsg_invalidInputDataForInventoryManagementShareToken`,
      );
    }

    validateData(data);

    const newinventoryManagementShareToken = new InventoryManagementShareToken(
      data,
    );
    const createdinventoryManagementShareToken =
      await newinventoryManagementShareToken.save();

    //shoul i use model's getData method for consistency with Sequelize
    const _data = createdinventoryManagementShareToken.getData();

    await indexDataToElastic(_data);

    return _data;
  } catch (err) {
    throw new HttpServerError(
      `errMsg_dbErrorWhenCreatingInventoryManagementShareToken`,
      err,
    );
  }
};

module.exports = createInventoryManagementShareToken;
