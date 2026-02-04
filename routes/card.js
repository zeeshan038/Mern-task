import express from 'express';
import { createList, updateList, deleteList, getList, getAllLists } from '../controllers/list.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Public routes
router.post("/create", createList);
router.put("/update/:id", updateList);
router.delete("/delete/:id", deleteList);
router.get("/get/:id", getList);
router.get("/getall", getAllLists);

export default router;