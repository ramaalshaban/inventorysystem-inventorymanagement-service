const { QueryCache, QueryCacheInvalidator } = require("common");

class InventoryManagementShareTokenQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("inventoryManagementShareToken", [], "$and", "$eq", input, wClause);
  }
}
class InventoryManagementShareTokenQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("inventoryManagementShareToken", []);
  }
}

module.exports = {
  InventoryManagementShareTokenQueryCache,
  InventoryManagementShareTokenQueryCacheInvalidator,
};
