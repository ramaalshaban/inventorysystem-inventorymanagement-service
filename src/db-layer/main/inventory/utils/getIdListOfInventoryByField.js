const { HttpServerError, BadRequestError, NotFoundError } = require("common");

const { Inventory } = require("models");

const getIdListOfInventoryByField = async (fieldName, fieldValue, isArray) => {
  try {
    const inventoryProperties = ["id", "shopId", "bookId", "quantity"];

    if (!inventoryProperties.includes(fieldName)) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    // type validation different from sequelize for mongodb
    const schemaPath = Inventory.schema.paths[fieldName];
    if (schemaPath && fieldValue !== undefined && fieldValue !== null) {
      const expectedType = schemaPath.instance.toLowerCase();
      const actualType = typeof fieldValue;

      const typeMapping = {
        string: "string",
        number: "number",
        boolean: "boolean",
        objectid: "string", // ObjectIds are typically passed as strings
      };

      const expectedJSType = typeMapping[expectedType];
      if (expectedJSType && actualType !== expectedJSType) {
        throw new BadRequestError(
          `Invalid field value type for ${fieldName}. Expected ${expectedJSType}, got ${actualType}.`,
        );
      }
    }

    let query = isArray
      ? {
          [fieldName]: {
            $in: Array.isArray(fieldValue) ? fieldValue : [fieldValue],
          },
        }
      : { [fieldName]: fieldValue };

    query.isActive = true;

    let inventoryIdList = await Inventory.find(query, { _id: 1 }).lean().exec();

    if (!inventoryIdList || inventoryIdList.length === 0) {
      throw new NotFoundError(
        `Inventory with the specified criteria not found`,
      );
    }

    inventoryIdList = inventoryIdList.map((item) => item._id.toString());

    return inventoryIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfInventoryByField;
