const { HttpServerError, BadRequestError, NotFoundError } = require("common");

const { InventoryManagementShareToken } = require("models");

const getIdListOfInventoryManagementShareTokenByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    const inventoryManagementShareTokenProperties = [
      "id",
      "configName",
      "objectName",
      "objectId",
      "ownerId",
      "peopleOption",
      "tokenPermissions",
      "allowedEmails",
      "expireDate",
    ];

    if (!inventoryManagementShareTokenProperties.includes(fieldName)) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    // type validation different from sequelize for mongodb
    const schemaPath = InventoryManagementShareToken.schema.paths[fieldName];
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

    let inventoryManagementShareTokenIdList =
      await InventoryManagementShareToken.find(query, { _id: 1 }).lean().exec();

    if (
      !inventoryManagementShareTokenIdList ||
      inventoryManagementShareTokenIdList.length === 0
    ) {
      throw new NotFoundError(
        `InventoryManagementShareToken with the specified criteria not found`,
      );
    }

    inventoryManagementShareTokenIdList =
      inventoryManagementShareTokenIdList.map((item) => item._id.toString());

    return inventoryManagementShareTokenIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryManagementShareTokenIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfInventoryManagementShareTokenByField;
