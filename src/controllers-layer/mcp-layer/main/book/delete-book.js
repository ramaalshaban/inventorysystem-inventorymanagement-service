const { DeleteBookManager } = require("managers");
const { z } = require("zod");

const InventoryManagementMcpController = require("../../InventoryManagementServiceMcpController");

class DeleteBookMcpController extends InventoryManagementMcpController {
  constructor(params) {
    super("deleteBook", "deletebook", params);
    this.dataName = "book";
    this.crudType = "delete";
  }

  createApiManager() {
    return new DeleteBookManager(this.request, "mcp");
  }

  static getOutputSchema() {
    return z
      .object({
        status: z.string(),
        book: z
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
          ),
      })
      .describe("The response object of the crud route");
  }

  static getInputScheme() {
    return {
      bookId: z
        .string()
        .uuid()
        .describe(
          "This id paremeter is used to select the required data object that will be deleted",
        ),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "deleteBook",
    description:
      "Delete book metadata. (Soft delete, retained by useSoftDelete)",
    parameters: DeleteBookMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const deleteBookMcpController = new DeleteBookMcpController(mcpParams);
      try {
        const result = await deleteBookMcpController.processRequest();
        //return DeleteBookMcpController.getOutputSchema().parse(result);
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
