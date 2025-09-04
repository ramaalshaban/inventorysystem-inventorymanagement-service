const { ListAdjustmentLogsManager } = require("managers");
const { z } = require("zod");

const InventoryManagementMcpController = require("../../InventoryManagementServiceMcpController");

class ListAdjustmentLogsMcpController extends InventoryManagementMcpController {
  constructor(params) {
    super("listAdjustmentLogs", "listadjustmentlogs", params);
    this.dataName = "inventoryAdjustmentLogs";
    this.crudType = "getList";
  }

  createApiManager() {
    return new ListAdjustmentLogsManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        inventoryAdjustmentLogs: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            inventoryId: z
              .string()
              .uuid()
              .describe("FK to inventory record for this adjustment."),
            shopId: z
              .string()
              .uuid()
              .describe("Shop where the adjustment occurred."),
            bookId: z
              .string()
              .uuid()
              .describe("Book for which the inventory was adjusted."),
            quantityBefore: z
              .number()
              .int()
              .describe("Inventory quantity before this adjustment."),
            quantityAfter: z
              .number()
              .int()
              .describe("Inventory quantity after the adjustment."),
            changeAmount: z
              .number()
              .int()
              .describe(
                "Amount inventory changed: quantityAfter - quantityBefore.",
              ),
            reason: z
              .string()
              .max(255)
              .describe(
                "Free text or short type code (e.g. 'restock', 'loss', 'manual correction').",
              ),
            actionType: z
              .string()
              .max(255)
              .describe(
                "Adjustment action code: 'addition', 'removal', 'correction', or 'transfer'.",
              ),
            note: z
              .string()
              .optional()
              .nullable()
              .describe("Optional extra note about the adjustment."),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Audit trail of every inventory quantity change per book at each shop. Records adjustment amount, before/after quantity, reason, action type, and timestamp.",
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
    name: "listAdjustmentLogs",
    description:
      "List/query all inventory adjustment log entries. Filter by shop, book, reason, actionType, etc. (audit logs).",
    parameters: ListAdjustmentLogsMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const listAdjustmentLogsMcpController =
        new ListAdjustmentLogsMcpController(mcpParams);
      try {
        const result = await listAdjustmentLogsMcpController.processRequest();
        //return ListAdjustmentLogsMcpController.getOutputSchema().parse(result);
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
