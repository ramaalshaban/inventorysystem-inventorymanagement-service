const { CreateAdjustmentLogManager } = require("managers");
const { z } = require("zod");

const InventoryManagementMcpController = require("../../InventoryManagementServiceMcpController");

class CreateAdjustmentLogMcpController extends InventoryManagementMcpController {
  constructor(params) {
    super("createAdjustmentLog", "createadjustmentlog", params);
    this.dataName = "inventoryAdjustmentLog";
    this.crudType = "create";
  }

  createApiManager() {
    return new CreateAdjustmentLogManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        inventoryAdjustmentLog: z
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
          ),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {
      inventoryId: z
        .string()
        .uuid()
        .describe("FK to inventory record for this adjustment."),

      shopId: z.string().uuid().describe("Shop where the adjustment occurred."),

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
        .describe("Amount inventory changed: quantityAfter - quantityBefore."),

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
        .describe("Optional extra note about the adjustment."),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "createAdjustmentLog",
    description:
      "Create a new inventory adjustment log entry for a stock change, with before/after, action, and reason.",
    parameters: CreateAdjustmentLogMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const createAdjustmentLogMcpController =
        new CreateAdjustmentLogMcpController(mcpParams);
      try {
        const result = await createAdjustmentLogMcpController.processRequest();
        //return CreateAdjustmentLogMcpController.getOutputSchema().parse(result);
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
