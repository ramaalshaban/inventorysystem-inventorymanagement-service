const { mongoose } = require("common");
const { Schema } = mongoose;
const inventorySchema = new mongoose.Schema(
  {
    shopId: {
      type: String,
      required: true,
    },
    bookId: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
      defaultValue: 0,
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

inventorySchema.set("versionKey", "recordVersion");
inventorySchema.set("timestamps", true);

inventorySchema.set("toObject", { virtuals: true });
inventorySchema.set("toJSON", { virtuals: true });

module.exports = inventorySchema;
