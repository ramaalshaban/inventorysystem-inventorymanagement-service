const { ListInventoryManager } = require("managers");
const { z } = require("zod");

const InventoryManagementMcpController = require("../../InventoryManagementServiceMcpController");

class ListInventoryMcpController extends InventoryManagementMcpController {
  constructor(params) {
    super("listInventory", "listinventory", params);
    this.dataName = "inventories";
    this.crudType = "getList";
  }

  createApiManager() {
    return new ListInventoryManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        inventories: z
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
          )
          .array(),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {};
  }
}

module.exports = (headers) => {
  return {
    name: "listInventory",
    description:
      "List/query book inventories at shops. Filter by shop, book, title, author, etc.",
    parameters: ListInventoryMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const listInventoryMcpController = new ListInventoryMcpController(
        mcpParams,
      );
      try {
        const result = await listInventoryMcpController.processRequest();
        //return ListInventoryMcpController.getOutputSchema().parse(result);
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
