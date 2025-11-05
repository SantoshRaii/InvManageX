import express from "express";
import multer from "multer";
import { auth } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";
import { createProduct, getProducts, updateProduct, deleteProduct, bulkUploadProducts , exportProductsCSV, exportProductsXLSX } from "../controllers/product.controller.js";

const csvUpload = multer({ dest: "uploads/" });

const router = express.Router();
router.post("/", auth, upload.single("image"), createProduct);
router.get("/", auth, getProducts);
router.put("/:id", auth, upload.single("image"), updateProduct);
router.delete("/:id", auth, deleteProduct);
router.post("/bulk-upload", csvUpload.single("file"), bulkUploadProducts);
router.get("/export-csv", auth, exportProductsCSV);
router.get("/export-xlsx", auth, exportProductsXLSX);


export default router;
