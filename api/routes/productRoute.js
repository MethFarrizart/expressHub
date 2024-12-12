import express from "express";

import { get } from "../controllers/ProductController.js";
import { store } from "../controllers/ProductController.js";
import { update } from "../controllers/ProductController.js";
import { destroy } from "../controllers/ProductController.js";

const router = express.Router();

// defining route
router.post("/store", store);
router.post("/update", update);
router.post("/delete", destroy);
router.post("/get", get);

export default router;
