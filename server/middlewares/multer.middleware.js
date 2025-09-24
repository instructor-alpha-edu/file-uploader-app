import multer from "multer";
import { v4 as uuidv4 } from "uuid";

function generateFilename(originalname) {
  const fileExtension = originalname.split(".").pop();
  const fileName = uuidv4();
  return `${fileName}.${fileExtension}`;
}

function fileFilter(req, file, callback) {
  if (file.mimetype.includes("image")) {
    callback(null, true);
  } else {
    callback(null, false);
  }
}

const storage = multer.diskStorage({
  destination: (req, file, callback) => {
    callback(null, "uploads/");
  },
  filename: (req, file, callback) => {
    callback(null, generateFilename(file.originalname));
  },
});

export const upload = multer({ storage, fileFilter });
