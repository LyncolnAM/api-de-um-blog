import express from "express";
import {
  createPost,
  getPosts,
  updatePost,
  deletePost,
} from "../controllers/postController.js";

import authenticate from "../middleware/authenticate.js";

const router = express.Router();

// Rotas de postagens
router.get("/", getPosts); // público
router.post("/", authenticate, createPost); // protegido
router.put("/:id", authenticate, updatePost); // protegido
router.delete("/:id", authenticate, deletePost); // protegido

export default router;
