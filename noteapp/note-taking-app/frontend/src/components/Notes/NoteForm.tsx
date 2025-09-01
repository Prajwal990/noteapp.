import React, { useState } from 'react';

const NoteForm: React.FC<{ onSubmit: (note: string) => void; initialNote?: string }> = ({ onSubmit, initialNote }) => {
    const [note, setNote] = useState(initialNote || '');
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (note.trim() === '') {
            setError('Note cannot be empty');
            return;
        }
        setError('');
        onSubmit(note);
        setNote('');
    };

    return (
        <form onSubmit={handleSubmit}>
            <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Write your note here..."
                rows={4}
                required
            />
            {error && <p className="error">{error}</p>}
            <button type="submit">Save Note</button>
        </form>
    );
};

export default NoteForm;