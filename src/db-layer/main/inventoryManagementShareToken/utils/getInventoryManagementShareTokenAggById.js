const { HttpServerError } = require("common");

const { InventoryManagementShareToken } = require("models");

const getInventoryManagementShareTokenAggById = async (
  inventoryManagementShareTokenId,
) => {
  try {
    let inventoryManagementShareTokenQuery;

    if (Array.isArray(inventoryManagementShareTokenId)) {
      inventoryManagementShareTokenQuery = InventoryManagementShareToken.find({
        _id: { $in: inventoryManagementShareTokenId },
        isActive: true,
      });
    } else {
      inventoryManagementShareTokenQuery =
        InventoryManagementShareToken.findOne({
          _id: inventoryManagementShareTokenId,
          isActive: true,
        });
    }

    // Populate associations as needed

    const inventoryManagementShareToken =
      await inventoryManagementShareTokenQuery.exec();

    if (!inventoryManagementShareToken) {
      return null;
    }
    const inventoryManagementShareTokenData =
      Array.isArray(inventoryManagementShareTokenId) &&
      inventoryManagementShareTokenId.length > 0
        ? inventoryManagementShareToken.map((item) => item.getData())
        : inventoryManagementShareToken.getData();

    // should i add this here?
    await InventoryManagementShareToken.getCqrsJoins(
      inventoryManagementShareTokenData,
    );

    return inventoryManagementShareTokenData;
  } catch (err) {
    console.log(err);
    throw new HttpServerError(
      "errMsg_dbErrorWhenRequestingInventoryManagementShareTokenAggById",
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

module.exports = getInventoryManagementShareTokenAggById;
