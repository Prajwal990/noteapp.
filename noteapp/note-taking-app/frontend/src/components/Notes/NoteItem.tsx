import React from 'react';

interface NoteItemProps {
    note: {
        id: string;
        title: string;
        content: string;
    };
    onDelete: (id: string) => void;
}

const NoteItem: React.FC<NoteItemProps> = ({ note, onDelete }) => {
    const handleDelete = () => {
        onDelete(note.id);
    };

    return (
        <div className="note-item">
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <button onClick={handleDelete}>Delete</button>
        </div>
    );
};

export default NoteItem;