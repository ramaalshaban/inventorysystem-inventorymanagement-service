const express = require("express");

// Inventory Db Object Rest Api Router
const inventoryRouter = express.Router();

// add Inventory controllers

// getInventory controller
inventoryRouter.get("/inventories/:inventoryId", require("./get-inventory"));
// createInventory controller
inventoryRouter.post("/inventories", require("./create-inventory"));
// updateInventory controller
inventoryRouter.patch(
  "/inventories/:inventoryId",
  require("./update-inventory"),
);
// deleteInventory controller
inventoryRouter.delete(
  "/inventories/:inventoryId",
  require("./delete-inventory"),
);
// listInventory controller
inventoryRouter.get("/inventory", require("./list-inventory"));

module.exports = inventoryRouter;
