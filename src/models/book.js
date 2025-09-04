const { mongoose } = require("common");
const { Schema } = mongoose;
const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    isbn: {
      type: String,
      required: false,
      unique: true,
    },
    publisher: {
      type: String,
      required: false,
    },
    publicationYear: {
      type: Number,
      required: false,
      defaultValue: 2000,
    },
    categories: {
      type: [String],
      required: false,
    },
    notes: {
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

bookSchema.set("versionKey", "recordVersion");
bookSchema.set("timestamps", true);

bookSchema.set("toObject", { virtuals: true });
bookSchema.set("toJSON", { virtuals: true });

module.exports = bookSchema;
