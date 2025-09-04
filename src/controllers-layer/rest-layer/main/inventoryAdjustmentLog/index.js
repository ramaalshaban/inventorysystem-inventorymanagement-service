const express = require("express");

// InventoryAdjustmentLog Db Object Rest Api Router
const inventoryAdjustmentLogRouter = express.Router();

// add InventoryAdjustmentLog controllers

// getAdjustmentLog controller
inventoryAdjustmentLogRouter.get(
  "/adjustmentlog/:inventoryAdjustmentLogId",
  require("./get-adjustmentlog"),
);
// createAdjustmentLog controller
inventoryAdjustmentLogRouter.post(
  "/adjustmentlog",
  require("./create-adjustmentlog"),
);
// deleteAdjustmentLog controller
inventoryAdjustmentLogRouter.delete(
  "/adjustmentlog/:inventoryAdjustmentLogId",
  require("./delete-adjustmentlog"),
);
// listAdjustmentLogs controller
inventoryAdjustmentLogRouter.get(
  "/adjustmentlogs",
  require("./list-adjustmentlogs"),
);

module.exports = inventoryAdjustmentLogRouter;
