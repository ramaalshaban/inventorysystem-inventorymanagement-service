module.exports = {
  InventoryManagementServiceManager: require("./service-manager/InventoryManagementServiceManager"),
  // main Database Crud Object Routes Manager Layer Classes
  // Book Db Object
  GetBookManager: require("./main/book/get-book"),
  CreateBookManager: require("./main/book/create-book"),
  UpdateBookManager: require("./main/book/update-book"),
  DeleteBookManager: require("./main/book/delete-book"),
  ListBooksManager: require("./main/book/list-books"),
  // Inventory Db Object
  GetInventoryManager: require("./main/inventory/get-inventory"),
  CreateInventoryManager: require("./main/inventory/create-inventory"),
  UpdateInventoryManager: require("./main/inventory/update-inventory"),
  DeleteInventoryManager: require("./main/inventory/delete-inventory"),
  ListInventoryManager: require("./main/inventory/list-inventory"),
  // InventoryAdjustmentLog Db Object
  GetAdjustmentLogManager: require("./main/inventoryAdjustmentLog/get-adjustmentlog"),
  CreateAdjustmentLogManager: require("./main/inventoryAdjustmentLog/create-adjustmentlog"),
  DeleteAdjustmentLogManager: require("./main/inventoryAdjustmentLog/delete-adjustmentlog"),
  ListAdjustmentLogsManager: require("./main/inventoryAdjustmentLog/list-adjustmentlogs"),
  // InventoryManagementShareToken Db Object
};
