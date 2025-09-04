const { ElasticIndexer } = require("serviceCommon");
const { hexaLogger } = require("common");

const bookMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  title: { type: "keyword", index: true },
  author: { type: "keyword", index: true },
  isbn: { type: "keyword", index: true },
  publisher: { type: "keyword", index: true },
  publicationYear: { type: "integer", index: true },
  categories: { type: "keyword", index: true },
  notes: { type: "text", index: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const inventoryMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  shopId: { type: "keyword", index: true },
  bookId: { type: "keyword", index: true },
  quantity: { type: "integer", index: true },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const inventoryAdjustmentLogMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  inventoryId: { type: "keyword", index: true },
  shopId: { type: "keyword", index: true },
  bookId: { type: "keyword", index: true },
  quantityBefore: { type: "integer", index: false },
  quantityAfter: { type: "integer", index: false },
  changeAmount: { type: "integer", index: false },
  reason: { type: "keyword", index: true },
  actionType: { type: "keyword", index: true },
  note: { type: "text", index: false },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};
const inventoryManagementShareTokenMapping = {
  id: { type: "keyword" },
  _owner: { type: "keyword" },
  configName: { type: "keyword", index: true },
  objectName: { type: "keyword", index: true },
  objectId: { type: "keyword", index: true },
  ownerId: { type: "keyword", index: true },
  peopleOption: { type: "keyword", index: true },
  tokenPermissions: { type: "keyword", index: true },
  allowedEmails: { type: "keyword", index: true },
  expireDate: { type: "date", index: true },
  isActive: { type: "boolean" },
  recordVersion: { type: "integer" },
  createdAt: { type: "date" },
  updatedAt: { type: "date" },
};

const updateElasticIndexMappings = async () => {
  try {
    ElasticIndexer.addMapping("book", bookMapping);
    await new ElasticIndexer("book").updateMapping(bookMapping);
    ElasticIndexer.addMapping("inventory", inventoryMapping);
    await new ElasticIndexer("inventory").updateMapping(inventoryMapping);
    ElasticIndexer.addMapping(
      "inventoryAdjustmentLog",
      inventoryAdjustmentLogMapping,
    );
    await new ElasticIndexer("inventoryAdjustmentLog").updateMapping(
      inventoryAdjustmentLogMapping,
    );
    ElasticIndexer.addMapping(
      "inventoryManagementShareToken",
      inventoryManagementShareTokenMapping,
    );
    await new ElasticIndexer("inventoryManagementShareToken").updateMapping(
      inventoryManagementShareTokenMapping,
    );
  } catch (err) {
    hexaLogger.insertError(
      "UpdateElasticIndexMappingsError",
      { function: "updateElasticIndexMappings" },
      "elastic-index.js->updateElasticIndexMappings",
      err,
    );
  }
};

module.exports = updateElasticIndexMappings;
