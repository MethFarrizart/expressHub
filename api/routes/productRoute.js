import express from "express";

import {
  get,
  store,
  update,
  destroy,
  findPrice,
} from "../controllers/ProductController.js";

const router = express.Router();

// defining route
router.post("/store", store);
router.post("/update", update);
router.post("/delete", destroy);
router.post("/findPrice", findPrice);
router.post("/get", get);

export default router;
