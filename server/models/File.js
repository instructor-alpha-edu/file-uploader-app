import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    caption: {
      type: String,
      required: true,
      trim: true,
    },
    filename: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: false }
);

export const File = mongoose.model("File", fileSchema);
