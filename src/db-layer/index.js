const mainFunctions = require("./main");

module.exports = {
  // main Database
  // Book Db Object
  dbGetBook: mainFunctions.dbGetBook,
  dbCreateBook: mainFunctions.dbCreateBook,
  dbUpdateBook: mainFunctions.dbUpdateBook,
  dbDeleteBook: mainFunctions.dbDeleteBook,
  dbListBooks: mainFunctions.dbListBooks,
  createBook: mainFunctions.createBook,
  getIdListOfBookByField: mainFunctions.getIdListOfBookByField,
  getBookById: mainFunctions.getBookById,
  getBookAggById: mainFunctions.getBookAggById,
  getBookListByQuery: mainFunctions.getBookListByQuery,
  getBookStatsByQuery: mainFunctions.getBookStatsByQuery,
  getBookByQuery: mainFunctions.getBookByQuery,
  updateBookById: mainFunctions.updateBookById,
  updateBookByIdList: mainFunctions.updateBookByIdList,
  updateBookByQuery: mainFunctions.updateBookByQuery,
  deleteBookById: mainFunctions.deleteBookById,
  deleteBookByQuery: mainFunctions.deleteBookByQuery,
  getBookByIsbn: mainFunctions.getBookByIsbn,

  // Inventory Db Object
  dbGetInventory: mainFunctions.dbGetInventory,
  dbCreateInventory: mainFunctions.dbCreateInventory,
  dbUpdateInventory: mainFunctions.dbUpdateInventory,
  dbDeleteInventory: mainFunctions.dbDeleteInventory,
  dbListInventory: mainFunctions.dbListInventory,
  createInventory: mainFunctions.createInventory,
  getIdListOfInventoryByField: mainFunctions.getIdListOfInventoryByField,
  getInventoryById: mainFunctions.getInventoryById,
  getInventoryAggById: mainFunctions.getInventoryAggById,
  getInventoryListByQuery: mainFunctions.getInventoryListByQuery,
  getInventoryStatsByQuery: mainFunctions.getInventoryStatsByQuery,
  getInventoryByQuery: mainFunctions.getInventoryByQuery,
  updateInventoryById: mainFunctions.updateInventoryById,
  updateInventoryByIdList: mainFunctions.updateInventoryByIdList,
  updateInventoryByQuery: mainFunctions.updateInventoryByQuery,
  deleteInventoryById: mainFunctions.deleteInventoryById,
  deleteInventoryByQuery: mainFunctions.deleteInventoryByQuery,

  // InventoryAdjustmentLog Db Object
  dbGetAdjustmentlog: mainFunctions.dbGetAdjustmentlog,
  dbCreateAdjustmentlog: mainFunctions.dbCreateAdjustmentlog,
  dbDeleteAdjustmentlog: mainFunctions.dbDeleteAdjustmentlog,
  dbListAdjustmentlogs: mainFunctions.dbListAdjustmentlogs,
  createInventoryAdjustmentLog: mainFunctions.createInventoryAdjustmentLog,
  getIdListOfInventoryAdjustmentLogByField:
    mainFunctions.getIdListOfInventoryAdjustmentLogByField,
  getInventoryAdjustmentLogById: mainFunctions.getInventoryAdjustmentLogById,
  getInventoryAdjustmentLogAggById:
    mainFunctions.getInventoryAdjustmentLogAggById,
  getInventoryAdjustmentLogListByQuery:
    mainFunctions.getInventoryAdjustmentLogListByQuery,
  getInventoryAdjustmentLogStatsByQuery:
    mainFunctions.getInventoryAdjustmentLogStatsByQuery,
  getInventoryAdjustmentLogByQuery:
    mainFunctions.getInventoryAdjustmentLogByQuery,
  updateInventoryAdjustmentLogById:
    mainFunctions.updateInventoryAdjustmentLogById,
  updateInventoryAdjustmentLogByIdList:
    mainFunctions.updateInventoryAdjustmentLogByIdList,
  updateInventoryAdjustmentLogByQuery:
    mainFunctions.updateInventoryAdjustmentLogByQuery,
  deleteInventoryAdjustmentLogById:
    mainFunctions.deleteInventoryAdjustmentLogById,
  deleteInventoryAdjustmentLogByQuery:
    mainFunctions.deleteInventoryAdjustmentLogByQuery,

  // InventoryManagementShareToken Db Object
  createInventoryManagementShareToken:
    mainFunctions.createInventoryManagementShareToken,
  getIdListOfInventoryManagementShareTokenByField:
    mainFunctions.getIdListOfInventoryManagementShareTokenByField,
  getInventoryManagementShareTokenById:
    mainFunctions.getInventoryManagementShareTokenById,
  getInventoryManagementShareTokenAggById:
    mainFunctions.getInventoryManagementShareTokenAggById,
  getInventoryManagementShareTokenListByQuery:
    mainFunctions.getInventoryManagementShareTokenListByQuery,
  getInventoryManagementShareTokenStatsByQuery:
    mainFunctions.getInventoryManagementShareTokenStatsByQuery,
  getInventoryManagementShareTokenByQuery:
    mainFunctions.getInventoryManagementShareTokenByQuery,
  updateInventoryManagementShareTokenById:
    mainFunctions.updateInventoryManagementShareTokenById,
  updateInventoryManagementShareTokenByIdList:
    mainFunctions.updateInventoryManagementShareTokenByIdList,
  updateInventoryManagementShareTokenByQuery:
    mainFunctions.updateInventoryManagementShareTokenByQuery,
  deleteInventoryManagementShareTokenById:
    mainFunctions.deleteInventoryManagementShareTokenById,
  deleteInventoryManagementShareTokenByQuery:
    mainFunctions.deleteInventoryManagementShareTokenByQuery,
};
