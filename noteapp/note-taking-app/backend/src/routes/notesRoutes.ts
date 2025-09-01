import { Router } from 'express';
import { createNote, getNotes, deleteNote } from '../controllers/notesController';
import { authenticate } from '../middleware/authMiddleware';

const router = Router();

// Route to create a new note
router.post('/', authenticate, createNote);

// Route to get all notes for the authenticated user
router.get('/', authenticate, getNotes);

// Route to delete a note by ID
router.delete('/:id', authenticate, deleteNote);

export default router;