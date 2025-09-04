# REST API GUIDE

## inventorysystem-inventorymanagement-service

Handles book inventory management per shop: CRUD for book metadata, book inventory records at shops, real-time quantity adjustment with reason, and an audit log for inventory changes.

## Architectural Design Credit and Contact Information

The architectural design of this microservice is credited to .
For inquiries, feedback, or further information regarding the architecture, please direct your communication to:

Email:

We encourage open communication and welcome any questions or discussions related to the architectural aspects of this microservice.

## Documentation Scope

Welcome to the official documentation for the InventoryManagement Service's REST API. This document is designed to provide a comprehensive guide to interfacing with our InventoryManagement Service exclusively through RESTful API endpoints.

**Intended Audience**

This documentation is intended for developers and integrators who are looking to interact with the InventoryManagement Service via HTTP requests for purposes such as creating, updating, deleting and querying InventoryManagement objects.

**Overview**

Within these pages, you will find detailed information on how to effectively utilize the REST API, including authentication methods, request and response formats, endpoint descriptions, and examples of common use cases.

Beyond REST
It's important to note that the InventoryManagement Service also supports alternative methods of interaction, such as gRPC and messaging via a Message Broker. These communication methods are beyond the scope of this document. For information regarding these protocols, please refer to their respective documentation.

## Authentication And Authorization

To ensure secure access to the InventoryManagement service's protected endpoints, a project-wide access token is required. This token serves as the primary method for authenticating requests to our service. However, it's important to note that access control varies across different routes:

**Protected API**:
Certain API (routes) require specific authorization levels. Access to these routes is contingent upon the possession of a valid access token that meets the route-specific authorization criteria. Unauthorized requests to these routes will be rejected.

**Public API **:
The service also includes public API (routes) that are accessible without authentication. These public endpoints are designed for open access and do not require an access token.

### Token Locations

When including your access token in a request, ensure it is placed in one of the following specified locations. The service will sequentially search these locations for the token, utilizing the first one it encounters.

| Location             | Token Name / Param Name      |
| -------------------- | ---------------------------- |
| Query                | access_token                 |
| Authorization Header | Bearer                       |
| Header               | inventorysystem-access-token |
| Cookie               | inventorysystem-access-token |

Please ensure the token is correctly placed in one of these locations, using the appropriate label as indicated. The service prioritizes these locations in the order listed, processing the first token it successfully identifies.

## Api Definitions

This section outlines the API endpoints available within the InventoryManagement service. Each endpoint can receive parameters through various methods, meticulously described in the following definitions. It's important to understand the flexibility in how parameters can be included in requests to effectively interact with the InventoryManagement service.

This service is configured to listen for HTTP requests on port `3001`,
serving both the main API interface and default administrative endpoints.

The following routes are available by default:

- **API Test Interface (API Face):** `/`
- **Swagger Documentation:** `/swagger`
- **Postman Collection Download:** `/getPostmanCollection`
- **Health Checks:** `/health` and `/admin/health`
- **Current Session Info:** `/currentuser`
- **Favicon:** `/favicon.ico`

This service is accessible via the following environment-specific URLs:

- **Preview:** `https://inventorysystem.prw.mindbricks.com/inventoryManagement-api`
- **Staging:** `https://inventoryManagement-api.inventorysystem.staging.mindbricks.com`
- **Production:** `https://inventoryManagement-api.inventorysystem.prod.mindbricks.com`

**Parameter Inclusion Methods:**
Parameters can be incorporated into API requests in several ways, each with its designated location. Understanding these methods is crucial for correctly constructing your requests:

**Query Parameters:** Included directly in the URL's query string.

**Path Parameters:** Embedded within the URL's path.

**Body Parameters:** Sent within the JSON body of the request.

**Session Parameters:** Automatically read from the session object. This method is used for parameters that are intrinsic to the user's session, such as userId. When using an API that involves session parameters, you can omit these from your request. The service will automatically bind them to the API layer, provided that a session is associated with your request.

**Note on Session Parameters:**
Session parameters represent a unique method of parameter inclusion, relying on the context of the user's session. A common example of a session parameter is userId, which the service automatically associates with your request when a session exists. This feature ensures seamless integration of user-specific data without manual input for each request.

By adhering to the specified parameter inclusion methods, you can effectively utilize the InventoryManagement service's API endpoints. For detailed information on each endpoint, including required parameters and their accepted locations, refer to the individual API definitions below.

### Common Parameters

The `InventoryManagement` service's business API support several common parameters designed to modify and enhance the behavior of API requests. These parameters are not individually listed in the API route definitions to avoid repetition. Instead, refer to this section to understand how to leverage these common behaviors across different routes. Note that all common parameters should be included in the query part of the URL.

### Supported Common Parameters:

- **getJoins (BOOLEAN)**: Controls whether to retrieve associated objects along with the main object. By default, `getJoins` is assumed to be `true`. Set it to `false` if you prefer to receive only the main fields of an object, excluding its associations.

- **excludeCQRS (BOOLEAN)**: Applicable only when `getJoins` is `true`. By default, `excludeCQRS` is set to `false`. Enabling this parameter (`true`) omits non-local associations, which are typically more resource-intensive as they require querying external services like ElasticSearch for additional information. Use this to optimize response times and resource usage.

- **requestId (String)**: Identifies a request to enable tracking through the service's log chain. A random hex string of 32 characters is assigned by default. If you wish to use a custom `requestId`, simply include it in your query parameters.

- **caching (BOOLEAN)**: Determines the use of caching for query API. By default, caching is enabled (`true`). To ensure the freshest data directly from the database, set this parameter to `false`, bypassing the cache.

- **cacheTTL (Integer)**: Specifies the Time-To-Live (TTL) for query caching, in seconds. This is particularly useful for adjusting the default caching duration (5 minutes) for `get list` queries. Setting a custom `cacheTTL` allows you to fine-tune the cache lifespan to meet your needs.

- **pageNumber (Integer)**: For paginated `get list` API's, this parameter selects which page of results to retrieve. The default is `1`, indicating the first page. To disable pagination and retrieve all results, set `pageNumber` to `0`.

- **pageRowCount (Integer)**: In conjunction with paginated API's, this parameter defines the number of records per page. The default value is `25`. Adjusting `pageRowCount` allows you to control the volume of data returned in a single request.

By utilizing these common parameters, you can tailor the behavior of API requests to suit your specific requirements, ensuring optimal performance and usability of the `InventoryManagement` service.

### Error Response

If a request encounters an issue, whether due to a logical fault or a technical problem, the service responds with a standardized JSON error structure. The HTTP status code within this response indicates the nature of the error, utilizing commonly recognized codes for clarity:

- **400 Bad Request**: The request was improperly formatted or contained invalid parameters, preventing the server from processing it.
- **401 Unauthorized**: The request lacked valid authentication credentials or the credentials provided do not grant access to the requested resource.
- **404 Not Found**: The requested resource was not found on the server.
- **500 Internal Server Error**: The server encountered an unexpected condition that prevented it from fulfilling the request.

Each error response is structured to provide meaningful insight into the problem, assisting in diagnosing and resolving issues efficiently.

```js
{
  "result": "ERR",
  "status": 400,
  "message": "errMsg_organizationIdisNotAValidID",
  "errCode": 400,
  "date": "2024-03-19T12:13:54.124Z",
  "detail": "String"
}
```

### Object Structure of a Successfull Response

When the `InventoryManagement` service processes requests successfully, it wraps the requested resource(s) within a JSON envelope. This envelope not only contains the data but also includes essential metadata, such as configuration details and pagination information, to enrich the response and provide context to the client.

**Key Characteristics of the Response Envelope:**

- **Data Presentation**: Depending on the nature of the request, the service returns either a single data object or an array of objects encapsulated within the JSON envelope.
  - **Creation and Update API**: These API routes return the unmodified (pure) form of the data object(s), without any associations to other data objects.
  - **Delete API**: Even though the data is removed from the database, the last known state of the data object(s) is returned in its pure form.
  - **Get Requests**: A single data object is returned in JSON format.
  - **Get List Requests**: An array of data objects is provided, reflecting a collection of resources.

- **Data Structure and Joins**: The complexity of the data structure in the response can vary based on the API's architectural design and the join options specified in the request. The architecture might inherently limit join operations, or they might be dynamically controlled through query parameters.
  - **Pure Data Forms**: In some cases, the response mirrors the exact structure found in the primary data table, without extensions.
  - **Extended Data Forms**: Alternatively, responses might include data extended through joins with tables within the same service or aggregated from external sources, such as ElasticSearch indices related to other services.
  - **Join Varieties**: The extensions might involve one-to-one joins, resulting in single object associations, or one-to-many joins, leading to an array of objects. In certain instances, the data might even feature nested inclusions from other data objects.

**Design Considerations**: The structure of a API's response data is meticulously crafted during the service's architectural planning. This design ensures that responses adequately reflect the intended data relationships and service logic, providing clients with rich and meaningful information.

**Brief Data**: Certain API's return a condensed version of the object data, intentionally selecting only specific fields deemed useful for that request. In such instances, the API documentation will detail the properties included in the response, guiding developers on what to expect.

### API Response Structure

The API utilizes a standardized JSON envelope to encapsulate responses. This envelope is designed to consistently deliver both the requested data and essential metadata, ensuring that clients can efficiently interpret and utilize the response.

**HTTP Status Codes:**

- **200 OK**: This status code is returned for successful GET, GETLIST, UPDATE, or DELETE operations, indicating that the request has been processed successfully.
- **201 Created**: This status code is specific to CREATE operations, signifying that the requested resource has been successfully created.

**Success Response Format:**

For successful operations, the response includes a `"status": "OK"` property, signaling the successful execution of the request. The structure of a successful response is outlined below:

```json
{
  "status":"OK",
  "statusCode": 200,
  "elapsedMs":126,
  "ssoTime":120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName":"products",
  "method":"GET",
  "action":"getList",
  "appVersion":"Version",
  "rowCount":3
  "products":[{},{},{}],
  "paging": {
    "pageNumber":1,
    "pageRowCount":25,
    "totalRowCount":3,
    "pageCount":1
  },
  "filters": [],
  "uiPermissions": []
}
```

- **`products`**: In this example, this key contains the actual response content, which may be a single object or an array of objects depending on the operation performed.

**Handling Errors:**

For details on handling error scenarios and understanding the structure of error responses, please refer to the "Error Response" section provided earlier in this documentation. It outlines how error conditions are communicated, including the use of HTTP status codes and standardized JSON structures for error messages.

## Resources

InventoryManagement service provides the following resources which are stored in its own database as a data object. Note that a resource for an api access is a data object for the service.

### Book resource

_Resource Definition_ : Represents a unique book with its metadata (title, author, ISBN, etc).
_Book Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **title** | String | | | _Book title._ |
| **author** | String | | | _Author(s) of the book._ |
| **isbn** | String | | | _ISBN of the book, if available._ |
| **publisher** | String | | | _Publisher of the book._ |
| **publicationYear** | Integer | | | _Year the book was published._ |
| **categories** | String | | | _List of genres or tags for the book._ |
| **notes** | Text | | | _Additional notes about the book (optional)._ |

### Inventory resource

_Resource Definition_ : Reflects the real-time inventory of a specific book at a specific shop, with current quantity. Each record is unique for (shopId, bookId) pair.
_Inventory Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **shopId** | ID | | | _Bookshop location where this inventory is held (FK to shop:shopManagement)._ |
| **bookId** | ID | | | _The book whose inventory is represented (FK to book:inventoryManagement)._ |
| **quantity** | Integer | | | _Current inventory quantity of the book at the shop._ |

### InventoryAdjustmentLog resource

_Resource Definition_ : Audit trail of every inventory quantity change per book at each shop. Records adjustment amount, before/after quantity, reason, action type, and timestamp.
_InventoryAdjustmentLog Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **inventoryId** | ID | | | _FK to inventory record for this adjustment._ |
| **shopId** | ID | | | _Shop where the adjustment occurred._ |
| **bookId** | ID | | | _Book for which the inventory was adjusted._ |
| **quantityBefore** | Integer | | | _Inventory quantity before this adjustment._ |
| **quantityAfter** | Integer | | | _Inventory quantity after the adjustment._ |
| **changeAmount** | Integer | | | _Amount inventory changed: quantityAfter - quantityBefore._ |
| **reason** | String | | | _Free text or short type code (e.g. &#39;restock&#39;, &#39;loss&#39;, &#39;manual correction&#39;)._ |
| **actionType** | String | | | _Adjustment action code: &#39;addition&#39;, &#39;removal&#39;, &#39;correction&#39;, or &#39;transfer&#39;._ |
| **note** | Text | | | _Optional extra note about the adjustment._ |

### InventoryManagementShareToken resource

_Resource Definition_ : A data object that stores the share tokens for tokenized access to shared objects.
_InventoryManagementShareToken Resource Properties_
| Name | Type | Required | Default | Definition |
| ---- | ---- | -------- | ------- | ---------- |
| **configName** | String | | | _A string value to represent the related configuration of the shared token._ |
| **objectName** | String | | | _A string value to represent the type name of the shared object like `report`, `document`._ |
| **objectId** | ID | | | _An ID value to represent the shared target data object instance._ |
| **ownerId** | ID | | | _An ID value to represent the user who shared the object by creating this token._ |
| **peopleOption** | String | | | _A string value to represent the access option of the share token. It can be either anyoneWithLink or specificEmails._ |
| **tokenPermissions** | | | | _A string array to store the names of permissions (or roles) by the sharing user._ |
| **allowedEmails** | | | | _A string array to store the allowed emails if the peopleOption is specificEmails._ |
| **expireDate** | Date | | | _A date value to specify the expire date of the token. Null for infinite token._ |

## Business Api

### Route: getBook

_Route Definition_ : Fetch a book by ID or ISBN.

_Route Type_ : get

_Default access route_ : _GET_ `/books/:bookId`

#### Parameters

The getBook api has got 2 parameters

| Parameter | Type   | Required | Population             |
| --------- | ------ | -------- | ---------------------- |
| bookId    | ID     | true     | request.params?.bookId |
| isbn      | String | true     | request.query?.isbn    |

To access the api you can use the **REST** controller with the path **GET /books/:bookId**

```js
axios({
  method: "GET",
  url: `/books/${bookId}`,
  data: {},
  params: {
    isbn: '"String"',
  },
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`book`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "book",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "book": { "id": "ID", "isActive": true }
}
```

### Route: createBook

_Route Definition_ : Add a new book to the system metadata.

_Route Type_ : create

_Default access route_ : _POST_ `/books`

#### Parameters

The createBook api has got 7 parameters

| Parameter       | Type    | Required | Population                    |
| --------------- | ------- | -------- | ----------------------------- |
| title           | String  | true     | request.body?.title           |
| author          | String  | true     | request.body?.author          |
| isbn            | String  | false    | request.body?.isbn            |
| publisher       | String  | false    | request.body?.publisher       |
| publicationYear | Integer | false    | request.body?.publicationYear |
| categories      | String  | false    | request.body?.categories      |
| notes           | Text    | false    | request.body?.notes           |

To access the api you can use the **REST** controller with the path **POST /books**

```js
axios({
  method: "POST",
  url: "/books",
  data: {
    title: "String",
    author: "String",
    isbn: "String",
    publisher: "String",
    publicationYear: "Integer",
    categories: "String",
    notes: "Text",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`book`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "book",
  "action": "create",
  "appVersion": "Version",
  "rowCount": 1,
  "book": { "id": "ID", "isActive": true }
}
```

### Route: updateBook

_Route Definition_ : Edit book metadata.

_Route Type_ : update

_Default access route_ : _PATCH_ `/books/:bookId`

#### Parameters

The updateBook api has got 8 parameters

| Parameter       | Type    | Required | Population                    |
| --------------- | ------- | -------- | ----------------------------- |
| bookId          | ID      | true     | request.params?.bookId        |
| title           | String  | false    | request.body?.title           |
| author          | String  | false    | request.body?.author          |
| isbn            | String  | false    | request.body?.isbn            |
| publisher       | String  | false    | request.body?.publisher       |
| publicationYear | Integer | false    | request.body?.publicationYear |
| categories      | String  | false    | request.body?.categories      |
| notes           | Text    | false    | request.body?.notes           |

To access the api you can use the **REST** controller with the path **PATCH /books/:bookId**

```js
axios({
  method: "PATCH",
  url: `/books/${bookId}`,
  data: {
    title: "String",
    author: "String",
    isbn: "String",
    publisher: "String",
    publicationYear: "Integer",
    categories: "String",
    notes: "Text",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`book`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "book",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "book": { "id": "ID", "isActive": true }
}
```

### Route: deleteBook

_Route Definition_ : Delete book metadata. (Soft delete, retained by useSoftDelete)

_Route Type_ : delete

_Default access route_ : _DELETE_ `/books/:bookId`

#### Parameters

The deleteBook api has got 1 parameter

| Parameter | Type | Required | Population             |
| --------- | ---- | -------- | ---------------------- |
| bookId    | ID   | true     | request.params?.bookId |

To access the api you can use the **REST** controller with the path **DELETE /books/:bookId**

```js
axios({
  method: "DELETE",
  url: `/books/${bookId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`book`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "book",
  "action": "delete",
  "appVersion": "Version",
  "rowCount": 1,
  "book": { "id": "ID", "isActive": false }
}
```

### Route: listBooks

_Route Definition_ : List/search books present in metadata registry.

_Route Type_ : getList

_Default access route_ : _GET_ `/books`

The listBooks api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /books**

```js
axios({
  method: "GET",
  url: "/books",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`books`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "books",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "books": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Route: getInventory

_Route Definition_ : Get inventory record for book at a shop by ID (or by shopId &amp; bookId pair).

_Route Type_ : get

_Default access route_ : _GET_ `/inventories/:inventoryId`

#### Parameters

The getInventory api has got 3 parameters

| Parameter   | Type | Required | Population                  |
| ----------- | ---- | -------- | --------------------------- |
| inventoryId | ID   | true     | request.params?.inventoryId |
| shopId      | ID   | true     | request.query?.shopId       |
| bookId      | ID   | true     | request.query?.bookId       |

To access the api you can use the **REST** controller with the path **GET /inventories/:inventoryId**

```js
axios({
  method: "GET",
  url: `/inventories/${inventoryId}`,
  data: {},
  params: {
    shopId: '"ID"',
    bookId: '"ID"',
  },
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`inventory`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "inventory",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "inventory": { "id": "ID", "isActive": true }
}
```

### Route: createInventory

_Route Definition_ : Create initial inventory entry for book at a shop (when adding new book to shop&#39;s stock).

_Route Type_ : create

_Default access route_ : _POST_ `/inventories`

#### Parameters

The createInventory api has got 3 parameters

| Parameter | Type    | Required | Population             |
| --------- | ------- | -------- | ---------------------- |
| shopId    | ID      | true     | request.body?.shopId   |
| bookId    | ID      | true     | request.body?.bookId   |
| quantity  | Integer | true     | request.body?.quantity |

To access the api you can use the **REST** controller with the path **POST /inventories**

```js
axios({
  method: "POST",
  url: "/inventories",
  data: {
    shopId: "ID",
    bookId: "ID",
    quantity: "Integer",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`inventory`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "inventory",
  "action": "create",
  "appVersion": "Version",
  "rowCount": 1,
  "inventory": { "id": "ID", "isActive": true }
}
```

### Route: updateInventory

_Route Definition_ : Set or adjust inventory quantity. (For transfer, use dedicated routes in transferManagement.)

_Route Type_ : update

_Default access route_ : _PATCH_ `/inventories/:inventoryId`

#### Parameters

The updateInventory api has got 2 parameters

| Parameter   | Type    | Required | Population                  |
| ----------- | ------- | -------- | --------------------------- |
| inventoryId | ID      | true     | request.params?.inventoryId |
| quantity    | Integer | true     | request.body?.quantity      |

To access the api you can use the **REST** controller with the path **PATCH /inventories/:inventoryId**

```js
axios({
  method: "PATCH",
  url: `/inventories/${inventoryId}`,
  data: {
    quantity: "Integer",
  },
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`inventory`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "inventory",
  "action": "update",
  "appVersion": "Version",
  "rowCount": 1,
  "inventory": { "id": "ID", "isActive": true }
}
```

### Route: deleteInventory

_Route Definition_ : Delete inventory record (if all copies lost/removed). Soft delete enabled.

_Route Type_ : delete

_Default access route_ : _DELETE_ `/inventories/:inventoryId`

#### Parameters

The deleteInventory api has got 1 parameter

| Parameter   | Type | Required | Population                  |
| ----------- | ---- | -------- | --------------------------- |
| inventoryId | ID   | true     | request.params?.inventoryId |

To access the api you can use the **REST** controller with the path **DELETE /inventories/:inventoryId**

```js
axios({
  method: "DELETE",
  url: `/inventories/${inventoryId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`inventory`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "inventory",
  "action": "delete",
  "appVersion": "Version",
  "rowCount": 1,
  "inventory": { "id": "ID", "isActive": false }
}
```

### Route: listInventory

_Route Definition_ : List/query book inventories at shops. Filter by shop, book, title, author, etc.

_Route Type_ : getList

_Default access route_ : _GET_ `/inventory`

The listInventory api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /inventory**

```js
axios({
  method: "GET",
  url: "/inventory",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`inventories`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "inventories",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "inventories": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Route: getAdjustmentLog

_Route Definition_ : Get inventory adjustment log by ID.

_Route Type_ : get

_Default access route_ : _GET_ `/adjustmentlog/:inventoryAdjustmentLogId`

#### Parameters

The getAdjustmentLog api has got 1 parameter

| Parameter                | Type | Required | Population                               |
| ------------------------ | ---- | -------- | ---------------------------------------- |
| inventoryAdjustmentLogId | ID   | true     | request.params?.inventoryAdjustmentLogId |

To access the api you can use the **REST** controller with the path **GET /adjustmentlog/:inventoryAdjustmentLogId**

```js
axios({
  method: "GET",
  url: `/adjustmentlog/${inventoryAdjustmentLogId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`inventoryAdjustmentLog`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "inventoryAdjustmentLog",
  "action": "get",
  "appVersion": "Version",
  "rowCount": 1,
  "inventoryAdjustmentLog": { "id": "ID", "isActive": true }
}
```

### Route: createAdjustmentLog

_Route Definition_ : Create a new inventory adjustment log entry for a stock change, with before/after, action, and reason.

_Route Type_ : create

_Default access route_ : _POST_ `/adjustmentlog`

#### Parameters

The createAdjustmentLog api has got 9 parameters

| Parameter      | Type    | Required | Population                   |
| -------------- | ------- | -------- | ---------------------------- |
| inventoryId    | ID      | true     | request.body?.inventoryId    |
| shopId         | ID      | true     | request.body?.shopId         |
| bookId         | ID      | true     | request.body?.bookId         |
| quantityBefore | Integer | true     | request.body?.quantityBefore |
| quantityAfter  | Integer | true     | request.body?.quantityAfter  |
| changeAmount   | Integer | true     | request.body?.changeAmount   |
| reason         | String  | true     | request.body?.reason         |
| actionType     | String  | true     | request.body?.actionType     |
| note           | Text    | false    | request.body?.note           |

To access the api you can use the **REST** controller with the path **POST /adjustmentlog**

```js
axios({
  method: "POST",
  url: "/adjustmentlog",
  data: {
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
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`inventoryAdjustmentLog`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "inventoryAdjustmentLog",
  "action": "create",
  "appVersion": "Version",
  "rowCount": 1,
  "inventoryAdjustmentLog": { "id": "ID", "isActive": true }
}
```

### Route: deleteAdjustmentLog

_Route Definition_ : Delete (soft delete) an adjustment log entry (rare, only if entered by mistake).

_Route Type_ : delete

_Default access route_ : _DELETE_ `/adjustmentlog/:inventoryAdjustmentLogId`

#### Parameters

The deleteAdjustmentLog api has got 1 parameter

| Parameter                | Type | Required | Population                               |
| ------------------------ | ---- | -------- | ---------------------------------------- |
| inventoryAdjustmentLogId | ID   | true     | request.params?.inventoryAdjustmentLogId |

To access the api you can use the **REST** controller with the path **DELETE /adjustmentlog/:inventoryAdjustmentLogId**

```js
axios({
  method: "DELETE",
  url: `/adjustmentlog/${inventoryAdjustmentLogId}`,
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`inventoryAdjustmentLog`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "inventoryAdjustmentLog",
  "action": "delete",
  "appVersion": "Version",
  "rowCount": 1,
  "inventoryAdjustmentLog": { "id": "ID", "isActive": false }
}
```

### Route: listAdjustmentLogs

_Route Definition_ : List/query all inventory adjustment log entries. Filter by shop, book, reason, actionType, etc. (audit logs).

_Route Type_ : getList

_Default access route_ : _GET_ `/adjustmentlogs`

The listAdjustmentLogs api has got no parameters.

To access the api you can use the **REST** controller with the path **GET /adjustmentlogs**

```js
axios({
  method: "GET",
  url: "/adjustmentlogs",
  data: {},
  params: {},
});
```

The API response is encapsulated within a JSON envelope. Successful operations return an HTTP status code of 200 for get, getlist, update, or delete requests, and 201 for create requests. Each successful response includes a `"status": "OK"` property. For error handling, refer to the "Error Response" section.

Following JSON represents the most comprehensive form of the **`inventoryAdjustmentLogs`** object in the respones. However, some properties may be omitted based on the object's internal logic.

```json
{
  "status": "OK",
  "statusCode": "200",
  "elapsedMs": 126,
  "ssoTime": 120,
  "source": "db",
  "cacheKey": "hexCode",
  "userId": "ID",
  "sessionId": "ID",
  "requestId": "ID",
  "dataName": "inventoryAdjustmentLogs",
  "action": "getList",
  "appVersion": "Version",
  "rowCount": "\"Number\"",
  "inventoryAdjustmentLogs": [{ "id": "ID", "isActive": true }, {}, {}],
  "paging": {
    "pageNumber": "Number",
    "pageRowCount": "NUmber",
    "totalRowCount": "Number",
    "pageCount": "Number"
  },
  "filters": [],
  "uiPermissions": []
}
```

### Authentication Specific Routes

### Common Routes

### Route: currentuser

_Route Definition_: Retrieves the currently authenticated user's session information.

_Route Type_: sessionInfo

_Access Route_: `GET /currentuser`

#### Parameters

This route does **not** require any request parameters.

#### Behavior

- Returns the authenticated session object associated with the current access token.
- If no valid session exists, responds with a 401 Unauthorized.

```js
// Sample GET /currentuser call
axios.get("/currentuser", {
  headers: {
    Authorization: "Bearer your-jwt-token",
  },
});
```

**Success Response**
Returns the session object, including user-related data and token information.

```
{
  "sessionId": "9cf23fa8-07d4-4e7c-80a6-ec6d6ac96bb9",
  "userId": "d92b9d4c-9b1e-4e95-842e-3fb9c8c1df38",
  "email": "user@example.com",
  "fullname": "John Doe",
  "roleId": "user",
  "tenantId": "abc123",
  "accessToken": "jwt-token-string",
  ...
}
```

**Error Response**
**401 Unauthorized:** No active session found.

```
{
  "status": "ERR",
  "message": "No login found"
}
```

**Notes**

- This route is typically used by frontend or mobile applications to fetch the current session state after login.
- The returned session includes key user identity fields, tenant information (if applicable), and the access token for further authenticated requests.
- Always ensure a valid access token is provided in the request to retrieve the session.

### Route: permissions

`*Route Definition*`: Retrieves all effective permission records assigned to the currently authenticated user.

`*Route Type*`: permissionFetch

_Access Route_: `GET /permissions`

#### Parameters

This route does **not** require any request parameters.

#### Behavior

- Fetches all active permission records (`givenPermissions` entries) associated with the current user session.
- Returns a full array of permission objects.
- Requires a valid session (`access token`) to be available.

```js
// Sample GET /permissions call
axios.get("/permissions", {
  headers: {
    Authorization: "Bearer your-jwt-token",
  },
});
```

**Success Response**

Returns an array of permission objects.

```json
[
  {
    "id": "perm1",
    "permissionName": "adminPanel.access",
    "roleId": "admin",
    "subjectUserId": "d92b9d4c-9b1e-4e95-842e-3fb9c8c1df38",
    "subjectUserGroupId": null,
    "objectId": null,
    "canDo": true,
    "tenantCodename": "store123"
  },
  {
    "id": "perm2",
    "permissionName": "orders.manage",
    "roleId": null,
    "subjectUserId": "d92b9d4c-9b1e-4e95-842e-3fb9c8c1df38",
    "subjectUserGroupId": null,
    "objectId": null,
    "canDo": true,
    "tenantCodename": "store123"
  }
]
```

Each object reflects a single permission grant, aligned with the givenPermissions model:

- `**permissionName**`: The permission the user has.
- `**roleId**`: If the permission was granted through a role. -` **subjectUserId**`: If directly granted to the user.
- `**subjectUserGroupId**`: If granted through a group.
- `**objectId**`: If tied to a specific object (OBAC).
- `**canDo**`: True or false flag to represent if permission is active or restricted.

**Error Responses**

- **401 Unauthorized**: No active session found.

```json
{
  "status": "ERR",
  "message": "No login found"
}
```

- **500 Internal Server Error**: Unexpected error fetching permissions.

**Notes**

- The /permissions route is available across all backend services generated by Mindbricks, not just the auth service.
- Auth service: Fetches permissions freshly from the live database (givenPermissions table).
- Other services: Typically use a cached or projected view of permissions stored in a common ElasticSearch store, optimized for faster authorization checks.

> **Tip**:
> Applications can cache permission results client-side or server-side, but should occasionally refresh by calling this endpoint, especially after login or permission-changing operations.

### Route: permissions/:permissionName

_Route Definition_: Checks whether the current user has access to a specific permission, and provides a list of scoped object exceptions or inclusions.

_Route Type_: permissionScopeCheck

_Access Route_: `GET /permissions/:permissionName`

#### Parameters

| Parameter      | Type   | Required | Population                      |
| -------------- | ------ | -------- | ------------------------------- |
| permissionName | String | Yes      | `request.params.permissionName` |

#### Behavior

- Evaluates whether the current user **has access** to the given `permissionName`.
- Returns a structured object indicating:
  - Whether the permission is generally granted (`canDo`)
  - Which object IDs are explicitly included or excluded from access (`exceptions`)
- Requires a valid session (`access token`).

```js
// Sample GET /permissions/orders.manage
axios.get("/permissions/orders.manage", {
  headers: {
    Authorization: "Bearer your-jwt-token",
  },
});
```

**Success Response**

```json
{
  "canDo": true,
  "exceptions": [
    "a1f2e3d4-xxxx-yyyy-zzzz-object1",
    "b2c3d4e5-xxxx-yyyy-zzzz-object2"
  ]
}
```

- If `canDo` is `true`, the user generally has the permission, but not for the objects listed in `exceptions` (i.e., restrictions).
- If `canDo` is `false`, the user does not have the permission by default — but only for the objects in `exceptions`, they do have permission (i.e., selective overrides).
- The exceptions array contains valid **UUID strings**, each corresponding to an object ID (typically from the data model targeted by the permission).

## Copyright

All sources, documents and other digital materials are copyright of .

## About Us

For more information please visit our website: .

.
.
