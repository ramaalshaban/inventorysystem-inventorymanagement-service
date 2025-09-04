const { ListBooksManager } = require("managers");
const { z } = require("zod");

const InventoryManagementMcpController = require("../../InventoryManagementServiceMcpController");

class ListBooksMcpController extends InventoryManagementMcpController {
  constructor(params) {
    super("listBooks", "listbooks", params);
    this.dataName = "books";
    this.crudType = "getList";
  }

  createApiManager() {
    return new ListBooksManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        books: z
          .object({
            id: z
              .string()
              .uuid()
              .describe("The unique primary key of the data object as UUID"),
            title: z.string().max(255).describe("Book title."),
            author: z.string().max(255).describe("Author(s) of the book."),
            isbn: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe("ISBN of the book, if available."),
            publisher: z
              .string()
              .max(255)
              .optional()
              .nullable()
              .describe("Publisher of the book."),
            publicationYear: z
              .number()
              .int()
              .optional()
              .nullable()
              .describe("Year the book was published."),
            categories: z.array(
              z
                .string()
                .max(255)
                .optional()
                .nullable()
                .describe("List of genres or tags for the book."),
            ),
            notes: z
              .string()
              .optional()
              .nullable()
              .describe("Additional notes about the book (optional)."),
            isActive: z
              .boolean()
              .describe(
                "The active status of the data object to manage soft delete. False when deleted.",
              ),
          })
          .describe(
            "Represents a unique book with its metadata (title, author, ISBN, etc).",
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
    name: "listBooks",
    description: "List/search books present in metadata registry.",
    parameters: ListBooksMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const listBooksMcpController = new ListBooksMcpController(mcpParams);
      try {
        const result = await listBooksMcpController.processRequest();
        //return ListBooksMcpController.getOutputSchema().parse(result);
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
