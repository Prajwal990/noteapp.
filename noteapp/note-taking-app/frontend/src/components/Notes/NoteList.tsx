import React, { useEffect, useState } from 'react';
import { Note } from '../../types/note';
import { getNotes, deleteNote } from '../../services/api';
import NoteItem from './NoteItem';

const NoteList: React.FC = () => {
    const [notes, setNotes] = useState<Note[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchNotes = async () => {
            try {
                const fetchedNotes = await getNotes();
                setNotes(fetchedNotes);
            } catch (err) {
                setError('Failed to fetch notes.');
            } finally {
                setLoading(false);
            }
        };

        fetchNotes();
    }, []);

    const handleDelete = async (noteId: string) => {
        try {
            await deleteNote(noteId);
            setNotes(notes.filter(note => note.id !== noteId));
        } catch (err) {
            setError('Failed to delete note.');
        }
    };

    if (loading) {
        return <div>Loading...</div>;
    }

    if (error) {
        return <div>{error}</div>;
    }

    return (
        <div>
            <h2>Your Notes</h2>
            {notes.length === 0 ? (
                <p>No notes available. Create a new note!</p>
            ) : (
                <ul>
                    {notes.map(note => (
                        <NoteItem key={note.id} note={note} onDelete={handleDelete} />
                    ))}
                </ul>
            )}
        </div>
    );
};

export default NoteList;