import { Router } from "express";
import * as notesService from "./notes.service.js";
import { auth } from "../../middlewares/auth.middleware.js";

export const router = Router();

router.post("/", auth, notesService.createNote);
router.patch("/:noteId", auth, notesService.updateNote);
router.put("/replace/:noteId", auth, notesService.replaceNote);
router.patch("/all", auth, notesService.updateAllTitles);
router.delete("/:noteId", auth, notesService.deleteNote);
router.get("/paginate-sort", auth, notesService.paginateNotes);
router.get("/:id", auth, notesService.getNoteById);
router.get("/note-by-content", auth, notesService.getNoteByContent);
router.get("/note-with-user", auth, notesService.notesWithUser);
router.get("/aggregate", auth, notesService.aggregateNotes);
router.delete("/", auth, notesService.deleteAllNotes);
