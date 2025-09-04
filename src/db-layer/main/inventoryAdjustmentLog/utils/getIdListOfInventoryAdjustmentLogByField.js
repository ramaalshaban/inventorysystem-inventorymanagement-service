const { HttpServerError, BadRequestError, NotFoundError } = require("common");

const { InventoryAdjustmentLog } = require("models");

const getIdListOfInventoryAdjustmentLogByField = async (
  fieldName,
  fieldValue,
  isArray,
) => {
  try {
    const inventoryAdjustmentLogProperties = [
      "id",
      "inventoryId",
      "shopId",
      "bookId",
      "quantityBefore",
      "quantityAfter",
      "changeAmount",
      "reason",
      "actionType",
      "note",
    ];

    if (!inventoryAdjustmentLogProperties.includes(fieldName)) {
      throw new BadRequestError(`Invalid field name: ${fieldName}.`);
    }

    // type validation different from sequelize for mongodb
    const schemaPath = InventoryAdjustmentLog.schema.paths[fieldName];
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

    let inventoryAdjustmentLogIdList = await InventoryAdjustmentLog.find(
      query,
      { _id: 1 },
    )
      .lean()
      .exec();

    if (
      !inventoryAdjustmentLogIdList ||
      inventoryAdjustmentLogIdList.length === 0
    ) {
      throw new NotFoundError(
        `InventoryAdjustmentLog with the specified criteria not found`,
      );
    }

    inventoryAdjustmentLogIdList = inventoryAdjustmentLogIdList.map((item) =>
      item._id.toString(),
    );

    return inventoryAdjustmentLogIdList;
  } catch (err) {
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryAdjustmentLogIdListByField",
      err,
    );
  }
};

module.exports = getIdListOfInventoryAdjustmentLogByField;
