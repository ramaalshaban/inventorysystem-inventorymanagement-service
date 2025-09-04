const { CreateBookManager } = require("managers");
const { z } = require("zod");

const InventoryManagementMcpController = require("../../InventoryManagementServiceMcpController");

class CreateBookMcpController extends InventoryManagementMcpController {
  constructor(params) {
    super("createBook", "createbook", params);
    this.dataName = "book";
    this.crudType = "create";
  }

  createApiManager() {
    return new CreateBookManager(this.request, "mcp");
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
      title: z.string().max(255).describe("Book title."),

      author: z.string().max(255).describe("Author(s) of the book."),

      isbn: z
        .string()
        .max(255)
        .optional()
        .describe("ISBN of the book, if available."),

      publisher: z
        .string()
        .max(255)
        .optional()
        .describe("Publisher of the book."),

      publicationYear: z
        .number()
        .int()
        .optional()
        .describe("Year the book was published."),

      categories: z
        .string()
        .max(255)
        .optional()
        .describe("List of genres or tags for the book."),

      notes: z
        .string()
        .optional()
        .describe("Additional notes about the book (optional)."),
    };
  }
}

module.exports = (headers) => {
  return {
    name: "createBook",
    description: "Add a new book to the system metadata.",
    parameters: CreateBookMcpController.getInputScheme(),
    controller: async (mcpParams) => {
      mcpParams.headers = headers;
      const createBookMcpController = new CreateBookMcpController(mcpParams);
      try {
        const result = await createBookMcpController.processRequest();
        //return CreateBookMcpController.getOutputSchema().parse(result);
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
