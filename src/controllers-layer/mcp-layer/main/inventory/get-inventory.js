const { GetInventoryManager } = require("managers");
const { z } = require("zod");

const InventoryManagementMcpController = require("../../InventoryManagementServiceMcpController");

class GetInventoryMcpController extends InventoryManagementMcpController {
  constructor(params) {
    super("getInventory", "getinventory", params);
    this.dataName = "inventory";
    this.crudType = "get";
  }

  createApiManager() {
    return new GetInventoryManager(this.request, "mcp");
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
      inventoryId: z
        .string()
        .uuid()
        .describe(
          "This id paremeter is used to select the required data object that is queried",
        ),

      shopId: z
        .string()
        .uuid()
        .describe(
          "Bookshop location where this inventory is held (FK to shop:shopManagement).. The parameter is used to query data.",
        ),

      bookId: z
        .string()
        .uuid()
        .describe(
          "The book whose inventory is represented (FK to book:inventoryManagement).. The parameter is used to query data.",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "getInventory",
    description:
      "Get inventory record for book at a shop by ID (or by shopId &amp; bookId pair).",
    parameters: GetInventoryMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const getInventoryMcpController = new GetInventoryMcpController(
        mcpParams,
      );
      try {
        const result = await getInventoryMcpController.processRequest();
        //return GetInventoryMcpController.getOutputSchema().parse(result);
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
