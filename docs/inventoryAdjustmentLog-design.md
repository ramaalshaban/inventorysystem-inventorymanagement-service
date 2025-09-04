# Service Design Specification - Object Design for inventoryAdjustmentLog

**inventorysystem-inventorymanagement-service** documentation

## Document Overview

This document outlines the object design for the `inventoryAdjustmentLog` model in our application. It includes details about the model's attributes, relationships, and any specific validation or business logic that applies.

## inventoryAdjustmentLog Data Object

### Object Overview

**Description:** Audit trail of every inventory quantity change per book at each shop. Records adjustment amount, before/after quantity, reason, action type, and timestamp.

This object represents a core data structure within the service and acts as the blueprint for database interaction, API generation, and business logic enforcement.
It is defined using the `ObjectSettings` pattern, which governs its behavior, access control, caching strategy, and integration points with other systems such as Stripe and Redis.

### Core Configuration

- **Soft Delete:** Enabled — Determines whether records are marked inactive (`isActive = false`) instead of being physically deleted.
- **Public Access:** Yes — If enabled, anonymous users may access this object’s data depending on API-level rules.

### Properties Schema

| Property         | Type    | Required | Description                                                                                                 |
| ---------------- | ------- | -------- | ----------------------------------------------------------------------------------------------------------- |
| `inventoryId`    | ID      | Yes      | FK to inventory record for this adjustment.                                                                 |
| `shopId`         | ID      | Yes      | Shop where the adjustment occurred.                                                                         |
| `bookId`         | ID      | Yes      | Book for which the inventory was adjusted.                                                                  |
| `quantityBefore` | Integer | Yes      | Inventory quantity before this adjustment.                                                                  |
| `quantityAfter`  | Integer | Yes      | Inventory quantity after the adjustment.                                                                    |
| `changeAmount`   | Integer | Yes      | Amount inventory changed: quantityAfter - quantityBefore.                                                   |
| `reason`         | String  | Yes      | Free text or short type code (e.g. &#39;restock&#39;, &#39;loss&#39;, &#39;manual correction&#39;).         |
| `actionType`     | String  | Yes      | Adjustment action code: &#39;addition&#39;, &#39;removal&#39;, &#39;correction&#39;, or &#39;transfer&#39;. |
| `note`           | Text    | No       | Optional extra note about the adjustment.                                                                   |

- Required properties are mandatory for creating objects and must be provided in the request body if no default value is set.

### Default Values

Default values are automatically assigned to properties when a new object is created, if no value is provided in the request body.
Since default values are applied on db level, they should be literal values, not expressions.If you want to use expressions, you can use transposed parameters in any crud route to set default values dynamically.

- **reason**: manual
- **actionType**: correction

### Constant Properties

`inventoryId` `shopId` `bookId` `quantityBefore` `quantityAfter` `changeAmount` `reason` `actionType` `note`

Constant properties are defined to be immutable after creation, meaning they cannot be updated or changed once set. They are typically used for properties that should remain constant throughout the object's lifecycle.
A property is set to be constant if the `Allow Update` option is set to `false`.

### Elastic Search Indexing

`inventoryId` `shopId` `bookId` `reason` `actionType`

Properties that are indexed in Elastic Search will be searchable via the Elastic Search API.
While all properties are stored in the elastic search index of the data object, only those marked for Elastic Search indexing will be available for search queries.

### Database Indexing

`inventoryId`

Properties that are indexed in the database will be optimized for query performance, allowing for faster data retrieval.
Make a property indexed in the database if you want to use it frequently in query filters or sorting.

### Relation Properties

`inventoryId` `shopId` `bookId`

Mindbricks supports relations between data objects, allowing you to define how objects are linked together.
You can define relations in the data object properties, which will be used to create foreign key constraints in the database.
For complex joins operations, Mindbricks supportsa BFF pattern, where you can view dynamic and static views based on Elastic Search Indexes.
Use db level relations for simple one-to-one or one-to-many relationships, and use BFF views for complex joins that require multiple data objects to be joined together.

- **inventoryId**: ID
  Relation to `inventory`.id

The target object is a parent object, meaning that the relation is a one-to-many relationship from target to this object.

On Delete: Set Null
Required: Yes

- **shopId**: ID
  Relation to `shop`.id

The target object is a parent object, meaning that the relation is a one-to-many relationship from target to this object.

On Delete: Set Null
Required: No

- **bookId**: ID
  Relation to `book`.id

The target object is a parent object, meaning that the relation is a one-to-many relationship from target to this object.

On Delete: Set Null
Required: No

### Filter Properties

`inventoryId` `shopId` `bookId` `reason` `actionType`

Filter properties are used to define parameters that can be used in query filters, allowing for dynamic data retrieval based on user input or predefined criteria.
These properties are automatically mapped as API parameters in the listing API's that have "Auto Params" enabled.

- **inventoryId**: ID has a filter named `inventoryId`

- **shopId**: ID has a filter named `shopId`

- **bookId**: ID has a filter named `bookId`

- **reason**: String has a filter named `reason`

- **actionType**: String has a filter named `actionType`
