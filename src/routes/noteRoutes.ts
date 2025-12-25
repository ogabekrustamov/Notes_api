
import { Router } from 'express';
import {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote
} from '../controllers/noteController';

const router = Router();

// Define routes
router.get('/', getAllNotes);           // GET /notes
router.get('/:id', getNoteById);        // GET /notes/1
router.post('/', createNote);           // POST /notes
router.put('/:id', updateNote);         // PUT /notes/1
router.delete('/:id', deleteNote);      // DELETE /notes/1

export default router;