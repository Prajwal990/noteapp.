import { Request, Response } from 'express';
import Note from '../models/noteModel';

// Create a new note
export const createNote = async (req: Request, res: Response) => {
    const { title, content } = req.body;
    try {
        const newNote = await Note.create({
            title,
            content,
            userId: req.user.id // Assuming user ID is stored in req.user
        });
        res.status(201).json(newNote);
    } catch (error) {
        res.status(500).json({ message: 'Error creating note', error });
    }
};

// Get all notes for a user
export const getNotes = async (req: Request, res: Response) => {
    try {
        const notes = await Note.findAll({ where: { userId: req.user.id } });
        res.status(200).json(notes);
    } catch (error) {
        res.status(500).json({ message: 'Error retrieving notes', error });
    }
};

// Delete a note
export const deleteNote = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
        const deletedNote = await Note.destroy({ where: { id, userId: req.user.id } });
        if (deletedNote) {
            res.status(204).send();
        } else {
            res.status(404).json({ message: 'Note not found' });
        }
    } catch (error) {
        res.status(500).json({ message: 'Error deleting note', error });
    }
};