const { HttpServerError } = require("common");

const { InventoryAdjustmentLog } = require("models");

const getInventoryAdjustmentLogAggById = async (inventoryAdjustmentLogId) => {
  try {
    let inventoryAdjustmentLogQuery;

    if (Array.isArray(inventoryAdjustmentLogId)) {
      inventoryAdjustmentLogQuery = InventoryAdjustmentLog.find({
        _id: { $in: inventoryAdjustmentLogId },
        isActive: true,
      });
    } else {
      inventoryAdjustmentLogQuery = InventoryAdjustmentLog.findOne({
        _id: inventoryAdjustmentLogId,
        isActive: true,
      });
    }

    // Populate associations as needed

    const inventoryAdjustmentLog = await inventoryAdjustmentLogQuery.exec();

    if (!inventoryAdjustmentLog) {
      return null;
    }
    const inventoryAdjustmentLogData =
      Array.isArray(inventoryAdjustmentLogId) &&
      inventoryAdjustmentLogId.length > 0
        ? inventoryAdjustmentLog.map((item) => item.getData())
        : inventoryAdjustmentLog.getData();

    // should i add this here?
    await InventoryAdjustmentLog.getCqrsJoins(inventoryAdjustmentLogData);

    return inventoryAdjustmentLogData;
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryAdjustmentLogAggById",
      err,
    );
  }
};

// "__PropertyEnumSettings.doc": "Enum configuration for the data property, applicable when the property type is set to Enum. While enum values are stored as integers in the database, defining the enum options here allows Mindbricks to enrich API responses with human-readable labels, easing interpretation and UI integration. If not defined, only the numeric value will be returned.",
// "PropertyEnumSettings": {
//   "__hasEnumOptions.doc": "Enables support for named enum values when the property type is Enum. Though values are stored as integers, enabling this adds the symbolic name to API responses for clarity.",
//   "__config.doc": "The configuration object for enum options. Leave it null if hasEnumOptions is false.",
//   "__activation": "hasEnumOptions",
//  "__lines": "\
//  a-hasEnumOptions\
//  g-config",
//  "hasEnumOptions": "Boolean",
//  "config": "PropertyEnumSettingsConfig"
//},

module.exports = getInventoryAdjustmentLogAggById;
