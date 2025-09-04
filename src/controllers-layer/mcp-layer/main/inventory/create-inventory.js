const { CreateInventoryManager } = require("managers");
const { z } = require("zod");

const InventoryManagementMcpController = require("../../InventoryManagementServiceMcpController");

class CreateInventoryMcpController extends InventoryManagementMcpController {
  constructor(params) {
    super("createInventory", "createinventory", params);
    this.dataName = "inventory";
    this.crudType = "create";
  }

  createApiManager() {
    return new CreateInventoryManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        inventory: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            shopId: z
              .string()
              .uuid()
              .describe(
                "Bookshop location where this inventory is held (FK to shop:shopManagement).",
              ),
            bookId: z
              .string()
              .uuid()
              .describe(
                "The book whose inventory is represented (FK to book:inventoryManagement).",
              ),
            quantity: z
              .number()
              .int()
              .describe("Current inventory quantity of the book at the shop."),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Reflects the real-time inventory of a specific book at a specific shop, with current quantity. Each record is unique for (shopId, bookId) pair.",
          ),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {
      shopId: z
        .string()
        .uuid()
        .describe(
          "Bookshop location where this inventory is held (FK to shop:shopManagement).",
        ),

      bookId: z
        .string()
        .uuid()
        .describe(
          "The book whose inventory is represented (FK to book:inventoryManagement).",
        ),

      quantity: z
        .number()
        .int()
        .describe("Current inventory quantity of the book at the shop."),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "createInventory",
    description:
      "Create initial inventory entry for book at a shop (when adding new book to shop&#39;s stock).",
    parameters: CreateInventoryMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const createInventoryMcpController = new CreateInventoryMcpController(
        mcpParams,
      );
      try {
        const result = await createInventoryMcpController.processRequest();
        //return CreateInventoryMcpController.getOutputSchema().parse(result);
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(result),
            },
          ],
        };
      } catch (err) {
        return {
          isError: true,
          content: [
            {
              type: "text",
              text: `Error: ${err.message}`,
            },
          ],
        };
      }
    },
  };
};
