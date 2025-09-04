module.exports = (headers) => {
  // main Database Crud Object Mcp Api Routers
  return {
    bookMcpRouter: require("./book")(headers),
    inventoryMcpRouter: require("./inventory")(headers),
    inventoryAdjustmentLogMcpRouter: require("./inventoryAdjustmentLog")(
      headers,
    ),
    inventoryManagementShareTokenMcpRouter:
      require("./inventoryManagementShareToken")(headers),
  };
};
