const { QueryCache, QueryCacheInvalidator } = require("common");

class InventoryAdjustmentLogQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("inventoryAdjustmentLog", [], "$and", "$eq", input, wClause);
  }
}
class InventoryAdjustmentLogQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("inventoryAdjustmentLog", []);
  }
}

module.exports = {
  InventoryAdjustmentLogQueryCache,
  InventoryAdjustmentLogQueryCacheInvalidator,
};
