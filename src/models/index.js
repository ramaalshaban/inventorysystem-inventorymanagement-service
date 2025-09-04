const { mongoose } = require("common");
const { getEnumValue } = require("serviceCommon");
const { ElasticIndexer } = require("serviceCommon");
const updateElasticIndexMappings = require("./elastic-index");

const bookSchema = require("./book");

const inventorySchema = require("./inventory");

const inventoryadjustmentlogSchema = require("./inventoryAdjustmentLog");

const inventorymanagementsharetokenSchema = require("./inventoryManagementShareToken");

bookSchema.methods.getCqrsJoins = async function (data) {};

bookSchema.methods.getData = function () {
  let ret = {};
  ret.id = this._doc._id.toString();
  const docProps = Object.keys(this._doc).filter((key) => key != "_id");
  // copy all props from doc
  docProps.forEach((propName) => (ret[propName] = this._doc[propName]));

  return ret;
};

inventorySchema.methods.getCqrsJoins = async function (data) {};

inventorySchema.methods.getData = function () {
  let ret = {};
  ret.id = this._doc._id.toString();
  const docProps = Object.keys(this._doc).filter((key) => key != "_id");
  // copy all props from doc
  docProps.forEach((propName) => (ret[propName] = this._doc[propName]));

  return ret;
};

inventoryadjustmentlogSchema.methods.getCqrsJoins = async function (data) {};

inventoryadjustmentlogSchema.methods.getData = function () {
  let ret = {};
  ret.id = this._doc._id.toString();
  const docProps = Object.keys(this._doc).filter((key) => key != "_id");
  // copy all props from doc
  docProps.forEach((propName) => (ret[propName] = this._doc[propName]));

  return ret;
};

inventorymanagementsharetokenSchema.methods.getCqrsJoins = async function (
  data,
) {};

inventorymanagementsharetokenSchema.methods.getData = function () {
  let ret = {};
  ret.id = this._doc._id.toString();
  const docProps = Object.keys(this._doc).filter((key) => key != "_id");
  // copy all props from doc
  docProps.forEach((propName) => (ret[propName] = this._doc[propName]));

  ret._owner = ret.ownerId ?? undefined;

  return ret;
};

const Book = mongoose.model("Book", bookSchema);
const Inventory = mongoose.model("Inventory", inventorySchema);
const InventoryAdjustmentLog = mongoose.model(
  "InventoryAdjustmentLog",
  inventoryadjustmentlogSchema,
);
const InventoryManagementShareToken = mongoose.model(
  "InventoryManagementShareToken",
  inventorymanagementsharetokenSchema,
);

module.exports = {
  Book,
  Inventory,
  InventoryAdjustmentLog,
  InventoryManagementShareToken,
  updateElasticIndexMappings,
};
