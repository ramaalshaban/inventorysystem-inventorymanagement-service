const utils = require("./utils");
const dbApiScripts = require("./dbApiScripts");

module.exports = {
  dbGetAdjustmentlog: require("./dbGetAdjustmentlog"),
  dbCreateAdjustmentlog: require("./dbCreateAdjustmentlog"),
  dbDeleteAdjustmentlog: require("./dbDeleteAdjustmentlog"),
  dbListAdjustmentlogs: require("./dbListAdjustmentlogs"),
  createInventoryAdjustmentLog: utils.createInventoryAdjustmentLog,
  getIdListOfInventoryAdjustmentLogByField:
    utils.getIdListOfInventoryAdjustmentLogByField,
  getInventoryAdjustmentLogById: utils.getInventoryAdjustmentLogById,
  getInventoryAdjustmentLogAggById: utils.getInventoryAdjustmentLogAggById,
  getInventoryAdjustmentLogListByQuery:
    utils.getInventoryAdjustmentLogListByQuery,
  getInventoryAdjustmentLogStatsByQuery:
    utils.getInventoryAdjustmentLogStatsByQuery,
  getInventoryAdjustmentLogByQuery: utils.getInventoryAdjustmentLogByQuery,
  updateInventoryAdjustmentLogById: utils.updateInventoryAdjustmentLogById,
  updateInventoryAdjustmentLogByIdList:
    utils.updateInventoryAdjustmentLogByIdList,
  updateInventoryAdjustmentLogByQuery:
    utils.updateInventoryAdjustmentLogByQuery,
  deleteInventoryAdjustmentLogById: utils.deleteInventoryAdjustmentLogById,
  deleteInventoryAdjustmentLogByQuery:
    utils.deleteInventoryAdjustmentLogByQuery,
};
