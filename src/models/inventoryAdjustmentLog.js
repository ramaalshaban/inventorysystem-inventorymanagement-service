const { mongoose } = require("common");
const { Schema } = mongoose;
const inventoryadjustmentlogSchema = new mongoose.Schema(
  {
    inventoryId: {
      type: String,
      required: true,
    },
    shopId: {
      type: String,
      required: true,
    },
    bookId: {
      type: String,
      required: true,
    },
    quantityBefore: {
      type: Number,
      required: true,
      defaultValue: 0,
    },
    quantityAfter: {
      type: Number,
      required: true,
      defaultValue: 0,
    },
    changeAmount: {
      type: Number,
      required: true,
      defaultValue: 0,
    },
    reason: {
      type: String,
      required: true,
      defaultValue: "manual",
    },
    actionType: {
      type: String,
      required: true,
      defaultValue: "correction",
    },
    note: {
      type: String,
      required: false,
    },
    isActive: {
      // isActive property will be set to false when deleted
      // so that the document will be archived
      type: Boolean,
      default: true,
      required: false,
    },
  },
  {
    toJSON: {
      transform(doc, ret) {
        ret.id = ret._id.toString();
        delete ret._id;
      },
    },
  },
);

inventoryadjustmentlogSchema.set("versionKey", "recordVersion");
inventoryadjustmentlogSchema.set("timestamps", true);

inventoryadjustmentlogSchema.set("toObject", { virtuals: true });
inventoryadjustmentlogSchema.set("toJSON", { virtuals: true });

module.exports = inventoryadjustmentlogSchema;
