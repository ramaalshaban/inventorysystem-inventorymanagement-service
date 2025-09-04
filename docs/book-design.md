# Service Design Specification - Object Design for book

**inventorysystem-inventorymanagement-service** documentation

## Document Overview

This document outlines the object design for the `book` model in our application. It includes details about the model's attributes, relationships, and any specific validation or business logic that applies.

## book Data Object

### Object Overview

**Description:** Represents a unique book with its metadata (title, author, ISBN, etc).

This object represents a core data structure within the service and acts as the blueprint for database interaction, API generation, and business logic enforcement.
It is defined using the `ObjectSettings` pattern, which governs its behavior, access control, caching strategy, and integration points with other systems such as Stripe and Redis.

### Core Configuration

- **Soft Delete:** Enabled — Determines whether records are marked inactive (`isActive = false`) instead of being physically deleted.
- **Public Access:** Yes — If enabled, anonymous users may access this object’s data depending on API-level rules.

### Properties Schema

| Property          | Type    | Required | Description                                 |
| ----------------- | ------- | -------- | ------------------------------------------- |
| `title`           | String  | Yes      | Book title.                                 |
| `author`          | String  | Yes      | Author(s) of the book.                      |
| `isbn`            | String  | No       | ISBN of the book, if available.             |
| `publisher`       | String  | No       | Publisher of the book.                      |
| `publicationYear` | Integer | No       | Year the book was published.                |
| `categories`      | String  | No       | List of genres or tags for the book.        |
| `notes`           | Text    | No       | Additional notes about the book (optional). |

- Required properties are mandatory for creating objects and must be provided in the request body if no default value is set.

### Array Properties

`categories`

Array properties can hold multiple values and are indicated by the `[]` suffix in their type. Avoid using arrays in properties that are used for relations, as they will not work correctly.
Note that using connection objects instead of arrays is recommended for relations, as they provide better performance and flexibility.

### Default Values

Default values are automatically assigned to properties when a new object is created, if no value is provided in the request body.
Since default values are applied on db level, they should be literal values, not expressions.If you want to use expressions, you can use transposed parameters in any crud route to set default values dynamically.

- **publicationYear**: 2000

### Auto Update Properties

`title` `author` `isbn` `publisher` `publicationYear` `categories` `notes`

An update crud API created with the option `Auto Params` enabled will automatically update these properties with the provided values in the request body.
If you want to update any property in your own business logic not by user input, you can set the `Allow Auto Update` option to false.
These properties will be added to the update API's body parameters and can be updated by the user if any value is provided in the request body.

### Elastic Search Indexing

`title` `author` `isbn` `publisher` `publicationYear` `categories`

Properties that are indexed in Elastic Search will be searchable via the Elastic Search API.
While all properties are stored in the elastic search index of the data object, only those marked for Elastic Search indexing will be available for search queries.

### Database Indexing

`title` `isbn`

Properties that are indexed in the database will be optimized for query performance, allowing for faster data retrieval.
Make a property indexed in the database if you want to use it frequently in query filters or sorting.

### Unique Properties

`isbn`

Unique properties are enforced to have distinct values across all instances of the data object, preventing duplicate entries.
Note that a unique property is automatically indexed in the database so you will not need to set the `Indexed in DB` option.

### Secondary Key Properties

`isbn`

Secondary key properties are used to create an additional indexed identifiers for the data object, allowing for alternative access patterns.
Different than normal indexed properties, secondary keys will act as primary keys and Mindbricks will provide automatic secondary key db utility functions to access the data object by the secondary key.

### Filter Properties

`title` `author` `isbn` `publisher` `publicationYear` `categories`

Filter properties are used to define parameters that can be used in query filters, allowing for dynamic data retrieval based on user input or predefined criteria.
These properties are automatically mapped as API parameters in the listing API's that have "Auto Params" enabled.

- **title**: String has a filter named `title`

- **author**: String has a filter named `author`

- **isbn**: String has a filter named `isbn`

- **publisher**: String has a filter named `publisher`

- **publicationYear**: Integer has a filter named `publicationYear`

- **categories**: String has a filter named `categories`
