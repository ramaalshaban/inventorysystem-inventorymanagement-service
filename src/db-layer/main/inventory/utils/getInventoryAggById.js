const { HttpServerError } = require("common");

const { Inventory } = require("models");

const getInventoryAggById = async (inventoryId) => {
  try {
    let inventoryQuery;

    if (Array.isArray(inventoryId)) {
      inventoryQuery = Inventory.find({
        _id: { $in: inventoryId },
        isActive: true,
      });
    } else {
      inventoryQuery = Inventory.findOne({
        _id: inventoryId,
        isActive: true,
      });
    }

    // Populate associations as needed

    const inventory = await inventoryQuery.exec();

    if (!inventory) {
      return null;
    }
    const inventoryData =
      Array.isArray(inventoryId) && inventoryId.length > 0
        ? inventory.map((item) => item.getData())
        : inventory.getData();

    // should i add this here?
    await Inventory.getCqrsJoins(inventoryData);

    return inventoryData;
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryAggById",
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

module.exports = getInventoryAggById;
