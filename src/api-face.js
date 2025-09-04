const { inject } = require("mindbricks-api-face");

module.exports = (app) => {
  const authUrl = (process.env.SERVICE_URL ?? "mindbricks.com").replace(
    process.env.SERVICE_SHORT_NAME,
    "auth",
  );

  const config = {
    name: "inventorysystem - inventoryManagement",
    brand: {
      name: "inventorysystem",
      image: "https://mindbricks.com/favicon.ico",
      moduleName: "inventoryManagement",
      version: process.env.SERVICE_VERSION || "1.0.0",
    },
    auth: {
      url: authUrl,
      loginPath: "/login",
      logoutPath: "/logout",
      currentUserPath: "/currentuser",
      authStrategy: "external",
      initialAuth: true,
    },
    dataObjects: [
      {
        name: "Book",
        description:
          "Represents a unique book with its metadata (title, author, ISBN, etc).",
        reference: {
          tableName: "book",
          properties: [
            {
              name: "title",
              type: "String",
            },

            {
              name: "author",
              type: "String",
            },

            {
              name: "isbn",
              type: "String",
            },

            {
              name: "publisher",
              type: "String",
            },

            {
              name: "publicationYear",
              type: "Integer",
            },

            {
              name: "categories",
              type: "[String]",
            },

            {
              name: "notes",
              type: "Text",
            },
          ],
        },
        endpoints: [
          {
            isAuth: false,
            method: "GET",
            url: "/books/{bookId}",
            title: "getBook",
            query: [
              {
                key: "isbn",
                value: "",
                description:
                  "ISBN of the book, if available.. The parameter is used to query data.",
                active: true,
              },
            ],

            parameters: [
              {
                key: "bookId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "POST",
            url: "/books",
            title: "createBook",
            query: [],

            body: {
              type: "json",
              content: {
                title: "String",
                author: "String",
                isbn: "String",
                publisher: "String",
                publicationYear: "Integer",
                categories: "String",
                notes: "Text",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: false,
            method: "PATCH",
            url: "/books/{bookId}",
            title: "updateBook",
            query: [],

            body: {
              type: "json",
              content: {
                title: "String",
                author: "String",
                isbn: "String",
                publisher: "String",
                publicationYear: "Integer",
                categories: "String",
                notes: "Text",
              },
            },

            parameters: [
              {
                key: "bookId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "DELETE",
            url: "/books/{bookId}",
            title: "deleteBook",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "bookId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "GET",
            url: "/books",
            title: "listBooks",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "Inventory",
        description:
          "Reflects the real-time inventory of a specific book at a specific shop, with current quantity. Each record is unique for (shopId, bookId) pair.",
        reference: {
          tableName: "inventory",
          properties: [
            {
              name: "shopId",
              type: "ID",
            },

            {
              name: "bookId",
              type: "ID",
            },

            {
              name: "quantity",
              type: "Integer",
            },
          ],
        },
        endpoints: [
          {
            isAuth: false,
            method: "GET",
            url: "/inventories/{inventoryId}",
            title: "getInventory",
            query: [
              {
                key: "shopId",
                value: "",
                description:
                  "Bookshop location where this inventory is held (FK to shop:shopManagement).. The parameter is used to query data.",
                active: true,
              },
              {
                key: "bookId",
                value: "",
                description:
                  "The book whose inventory is represented (FK to book:inventoryManagement).. The parameter is used to query data.",
                active: true,
              },
            ],

            parameters: [
              {
                key: "inventoryId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "POST",
            url: "/inventories",
            title: "createInventory",
            query: [],

            body: {
              type: "json",
              content: {
                shopId: "ID",
                bookId: "ID",
                quantity: "Integer",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: false,
            method: "PATCH",
            url: "/inventories/{inventoryId}",
            title: "updateInventory",
            query: [],

            body: {
              type: "json",
              content: {
                quantity: "Integer",
              },
            },

            parameters: [
              {
                key: "inventoryId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "DELETE",
            url: "/inventories/{inventoryId}",
            title: "deleteInventory",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "inventoryId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "GET",
            url: "/inventory",
            title: "listInventory",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "InventoryAdjustmentLog",
        description:
          "Audit trail of every inventory quantity change per book at each shop. Records adjustment amount, before/after quantity, reason, action type, and timestamp.",
        reference: {
          tableName: "inventoryAdjustmentLog",
          properties: [
            {
              name: "inventoryId",
              type: "ID",
            },

            {
              name: "shopId",
              type: "ID",
            },

            {
              name: "bookId",
              type: "ID",
            },

            {
              name: "quantityBefore",
              type: "Integer",
            },

            {
              name: "quantityAfter",
              type: "Integer",
            },

            {
              name: "changeAmount",
              type: "Integer",
            },

            {
              name: "reason",
              type: "String",
            },

            {
              name: "actionType",
              type: "String",
            },

            {
              name: "note",
              type: "Text",
            },
          ],
        },
        endpoints: [
          {
            isAuth: false,
            method: "GET",
            url: "/adjustmentlog/{inventoryAdjustmentLogId}",
            title: "getAdjustmentLog",
            query: [],

            parameters: [
              {
                key: "inventoryAdjustmentLogId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "POST",
            url: "/adjustmentlog",
            title: "createAdjustmentLog",
            query: [],

            body: {
              type: "json",
              content: {
                inventoryId: "ID",
                shopId: "ID",
                bookId: "ID",
                quantityBefore: "Integer",
                quantityAfter: "Integer",
                changeAmount: "Integer",
                reason: "String",
                actionType: "String",
                note: "Text",
              },
            },

            parameters: [],
            headers: [],
          },

          {
            isAuth: false,
            method: "DELETE",
            url: "/adjustmentlog/{inventoryAdjustmentLogId}",
            title: "deleteAdjustmentLog",
            query: [],

            body: {
              type: "json",
              content: {},
            },

            parameters: [
              {
                key: "inventoryAdjustmentLogId",
                value: "",
                description: "",
              },
            ],
            headers: [],
          },

          {
            isAuth: false,
            method: "GET",
            url: "/adjustmentlogs",
            title: "listAdjustmentLogs",
            query: [],

            parameters: [],
            headers: [],
          },
        ],
      },

      {
        name: "InventoryManagementShareToken",
        description:
          "A data object that stores the share tokens for tokenized access to shared objects.",
        reference: {
          tableName: "inventoryManagementShareToken",
          properties: [
            {
              name: "configName",
              type: "String",
            },

            {
              name: "objectName",
              type: "String",
            },

            {
              name: "objectId",
              type: "ID",
            },

            {
              name: "ownerId",
              type: "ID",
            },

            {
              name: "peopleOption",
              type: "String",
            },

            {
              name: "tokenPermissions",
              type: "",
            },

            {
              name: "allowedEmails",
              type: "",
            },

            {
              name: "expireDate",
              type: "Date",
            },
          ],
        },
        endpoints: [],
      },
    ],
  };

  inject(app, config);
};
