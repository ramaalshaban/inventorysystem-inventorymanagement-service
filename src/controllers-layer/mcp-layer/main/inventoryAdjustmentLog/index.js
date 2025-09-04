module.exports = (headers) => {
  // InventoryAdjustmentLog Db Object Rest Api Router
  const inventoryAdjustmentLogMcpRouter = [];
  // getAdjustmentLog controller
  inventoryAdjustmentLogMcpRouter.push(require("./get-adjustmentlog")(headers));
  // createAdjustmentLog controller
  inventoryAdjustmentLogMcpRouter.push(
    require("./create-adjustmentlog")(headers),
  );
  // deleteAdjustmentLog controller
  inventoryAdjustmentLogMcpRouter.push(
    require("./delete-adjustmentlog")(headers),
  );
  // listAdjustmentLogs controller
  inventoryAdjustmentLogMcpRouter.push(
    require("./list-adjustmentlogs")(headers),
  );
  return inventoryAdjustmentLogMcpRouter;
};
