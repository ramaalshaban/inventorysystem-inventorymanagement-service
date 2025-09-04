const { QueryCache, QueryCacheInvalidator } = require("common");

class InventoryQueryCache extends QueryCache {
  constructor(input, wClause) {
    super("inventory", [], "$and", "$eq", input, wClause);
  }
}
class InventoryQueryCacheInvalidator extends QueryCacheInvalidator {
  constructor() {
    super("inventory", []);
  }
}

module.exports = {
  InventoryQueryCache,
  InventoryQueryCacheInvalidator,
};
