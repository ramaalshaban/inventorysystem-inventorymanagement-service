module.exports = {
  // main Database Crud Object Routes Manager Layer Classes
  // Book Db Object
  GetBookManager: require("./book/get-book"),
  CreateBookManager: require("./book/create-book"),
  UpdateBookManager: require("./book/update-book"),
  DeleteBookManager: require("./book/delete-book"),
  ListBooksManager: require("./book/list-books"),
  // Inventory Db Object
  GetInventoryManager: require("./inventory/get-inventory"),
  CreateInventoryManager: require("./inventory/create-inventory"),
  UpdateInventoryManager: require("./inventory/update-inventory"),
  DeleteInventoryManager: require("./inventory/delete-inventory"),
  ListInventoryManager: require("./inventory/list-inventory"),
  // InventoryAdjustmentLog Db Object
  GetAdjustmentLogManager: require("./inventoryAdjustmentLog/get-adjustmentlog"),
  CreateAdjustmentLogManager: require("./inventoryAdjustmentLog/create-adjustmentlog"),
  DeleteAdjustmentLogManager: require("./inventoryAdjustmentLog/delete-adjustmentlog"),
  ListAdjustmentLogsManager: require("./inventoryAdjustmentLog/list-adjustmentlogs"),
  // InventoryManagementShareToken Db Object
};
