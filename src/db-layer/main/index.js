const bookFunctions = require("./book");
const inventoryFunctions = require("./inventory");
const inventoryAdjustmentLogFunctions = require("./inventoryAdjustmentLog");
const inventoryManagementShareTokenFunctions = require("./inventoryManagementShareToken");

module.exports = {
  // main Database
  // Book Db Object
  dbGetBook: bookFunctions.dbGetBook,
  dbCreateBook: bookFunctions.dbCreateBook,
  dbUpdateBook: bookFunctions.dbUpdateBook,
  dbDeleteBook: bookFunctions.dbDeleteBook,
  dbListBooks: bookFunctions.dbListBooks,
  createBook: bookFunctions.createBook,
  getIdListOfBookByField: bookFunctions.getIdListOfBookByField,
  getBookById: bookFunctions.getBookById,
  getBookAggById: bookFunctions.getBookAggById,
  getBookListByQuery: bookFunctions.getBookListByQuery,
  getBookStatsByQuery: bookFunctions.getBookStatsByQuery,
  getBookByQuery: bookFunctions.getBookByQuery,
  updateBookById: bookFunctions.updateBookById,
  updateBookByIdList: bookFunctions.updateBookByIdList,
  updateBookByQuery: bookFunctions.updateBookByQuery,
  deleteBookById: bookFunctions.deleteBookById,
  deleteBookByQuery: bookFunctions.deleteBookByQuery,
  getBookByIsbn: bookFunctions.getBookByIsbn,

  // Inventory Db Object
  dbGetInventory: inventoryFunctions.dbGetInventory,
  dbCreateInventory: inventoryFunctions.dbCreateInventory,
  dbUpdateInventory: inventoryFunctions.dbUpdateInventory,
  dbDeleteInventory: inventoryFunctions.dbDeleteInventory,
  dbListInventory: inventoryFunctions.dbListInventory,
  createInventory: inventoryFunctions.createInventory,
  getIdListOfInventoryByField: inventoryFunctions.getIdListOfInventoryByField,
  getInventoryById: inventoryFunctions.getInventoryById,
  getInventoryAggById: inventoryFunctions.getInventoryAggById,
  getInventoryListByQuery: inventoryFunctions.getInventoryListByQuery,
  getInventoryStatsByQuery: inventoryFunctions.getInventoryStatsByQuery,
  getInventoryByQuery: inventoryFunctions.getInventoryByQuery,
  updateInventoryById: inventoryFunctions.updateInventoryById,
  updateInventoryByIdList: inventoryFunctions.updateInventoryByIdList,
  updateInventoryByQuery: inventoryFunctions.updateInventoryByQuery,
  deleteInventoryById: inventoryFunctions.deleteInventoryById,
  deleteInventoryByQuery: inventoryFunctions.deleteInventoryByQuery,

  // InventoryAdjustmentLog Db Object
  dbGetAdjustmentlog: inventoryAdjustmentLogFunctions.dbGetAdjustmentlog,
  dbCreateAdjustmentlog: inventoryAdjustmentLogFunctions.dbCreateAdjustmentlog,
  dbDeleteAdjustmentlog: inventoryAdjustmentLogFunctions.dbDeleteAdjustmentlog,
  dbListAdjustmentlogs: inventoryAdjustmentLogFunctions.dbListAdjustmentlogs,
  createInventoryAdjustmentLog:
    inventoryAdjustmentLogFunctions.createInventoryAdjustmentLog,
  getIdListOfInventoryAdjustmentLogByField:
    inventoryAdjustmentLogFunctions.getIdListOfInventoryAdjustmentLogByField,
  getInventoryAdjustmentLogById:
    inventoryAdjustmentLogFunctions.getInventoryAdjustmentLogById,
  getInventoryAdjustmentLogAggById:
    inventoryAdjustmentLogFunctions.getInventoryAdjustmentLogAggById,
  getInventoryAdjustmentLogListByQuery:
    inventoryAdjustmentLogFunctions.getInventoryAdjustmentLogListByQuery,
  getInventoryAdjustmentLogStatsByQuery:
    inventoryAdjustmentLogFunctions.getInventoryAdjustmentLogStatsByQuery,
  getInventoryAdjustmentLogByQuery:
    inventoryAdjustmentLogFunctions.getInventoryAdjustmentLogByQuery,
  updateInventoryAdjustmentLogById:
    inventoryAdjustmentLogFunctions.updateInventoryAdjustmentLogById,
  updateInventoryAdjustmentLogByIdList:
    inventoryAdjustmentLogFunctions.updateInventoryAdjustmentLogByIdList,
  updateInventoryAdjustmentLogByQuery:
    inventoryAdjustmentLogFunctions.updateInventoryAdjustmentLogByQuery,
  deleteInventoryAdjustmentLogById:
    inventoryAdjustmentLogFunctions.deleteInventoryAdjustmentLogById,
  deleteInventoryAdjustmentLogByQuery:
    inventoryAdjustmentLogFunctions.deleteInventoryAdjustmentLogByQuery,

  // InventoryManagementShareToken Db Object
  createInventoryManagementShareToken:
    inventoryManagementShareTokenFunctions.createInventoryManagementShareToken,
  getIdListOfInventoryManagementShareTokenByField:
    inventoryManagementShareTokenFunctions.getIdListOfInventoryManagementShareTokenByField,
  getInventoryManagementShareTokenById:
    inventoryManagementShareTokenFunctions.getInventoryManagementShareTokenById,
  getInventoryManagementShareTokenAggById:
    inventoryManagementShareTokenFunctions.getInventoryManagementShareTokenAggById,
  getInventoryManagementShareTokenListByQuery:
    inventoryManagementShareTokenFunctions.getInventoryManagementShareTokenListByQuery,
  getInventoryManagementShareTokenStatsByQuery:
    inventoryManagementShareTokenFunctions.getInventoryManagementShareTokenStatsByQuery,
  getInventoryManagementShareTokenByQuery:
    inventoryManagementShareTokenFunctions.getInventoryManagementShareTokenByQuery,
  updateInventoryManagementShareTokenById:
    inventoryManagementShareTokenFunctions.updateInventoryManagementShareTokenById,
  updateInventoryManagementShareTokenByIdList:
    inventoryManagementShareTokenFunctions.updateInventoryManagementShareTokenByIdList,
  updateInventoryManagementShareTokenByQuery:
    inventoryManagementShareTokenFunctions.updateInventoryManagementShareTokenByQuery,
  deleteInventoryManagementShareTokenById:
    inventoryManagementShareTokenFunctions.deleteInventoryManagementShareTokenById,
  deleteInventoryManagementShareTokenByQuery:
    inventoryManagementShareTokenFunctions.deleteInventoryManagementShareTokenByQuery,
};
