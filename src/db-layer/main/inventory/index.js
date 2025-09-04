const utils = require("./utils");
const dbApiScripts = require("./dbApiScripts");

module.exports = {
  dbGetInventory: require("./dbGetInventory"),
  dbCreateInventory: require("./dbCreateInventory"),
  dbUpdateInventory: require("./dbUpdateInventory"),
  dbDeleteInventory: require("./dbDeleteInventory"),
  dbListInventory: require("./dbListInventory"),
  createInventory: utils.createInventory,
  getIdListOfInventoryByField: utils.getIdListOfInventoryByField,
  getInventoryById: utils.getInventoryById,
  getInventoryAggById: utils.getInventoryAggById,
  getInventoryListByQuery: utils.getInventoryListByQuery,
  getInventoryStatsByQuery: utils.getInventoryStatsByQuery,
  getInventoryByQuery: utils.getInventoryByQuery,
  updateInventoryById: utils.updateInventoryById,
  updateInventoryByIdList: utils.updateInventoryByIdList,
  updateInventoryByQuery: utils.updateInventoryByQuery,
  deleteInventoryById: utils.deleteInventoryById,
  deleteInventoryByQuery: utils.deleteInventoryByQuery,
};
