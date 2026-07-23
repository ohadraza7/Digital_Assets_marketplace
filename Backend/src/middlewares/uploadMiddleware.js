import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "../config/cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "digital-assets",
    resource_type: "auto",
    allowed_formats: [
      "jpg", "jpeg", "png", "webp", "gif",
      "mp4", "mov", "mp3", "wav",
      "pdf", "zip", "psd", "ai", "svg",
    ],
  },
});

const upload = multer({ storage });

export default upload;
