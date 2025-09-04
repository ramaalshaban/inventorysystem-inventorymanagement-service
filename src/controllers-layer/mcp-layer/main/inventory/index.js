module.exports = (headers) => {
  // Inventory Db Object Rest Api Router
  const inventoryMcpRouter = [];
  // getInventory controller
  inventoryMcpRouter.push(require("./get-inventory")(headers));
  // createInventory controller
  inventoryMcpRouter.push(require("./create-inventory")(headers));
  // updateInventory controller
  inventoryMcpRouter.push(require("./update-inventory")(headers));
  // deleteInventory controller
  inventoryMcpRouter.push(require("./delete-inventory")(headers));
  // listInventory controller
  inventoryMcpRouter.push(require("./list-inventory")(headers));
  return inventoryMcpRouter;
};
