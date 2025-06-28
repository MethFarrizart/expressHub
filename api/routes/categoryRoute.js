import express from "express";

import { get } from "../controllers/CategoryController.js";
import { store } from "../controllers/CategoryController.js";
import { update } from "../controllers/CategoryController.js";
import { destroy } from "../controllers/CategoryController.js";

const router = express.Router();

// define routes
router.post("/store", store);
router.post("/update", update);
router.post("/delete", destroy);
router.post("/get", get);

export default router;
