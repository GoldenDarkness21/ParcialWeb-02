import React, { useState } from 'react';
import type { Comment } from '../types';

interface EditCommentProps {
  comment: Comment;
  onEdit: (comment: Comment) => void;
}

const EditComment: React.FC<EditCommentProps> = ({ comment, onEdit }) => {
  const [editedText, setEditedText] = useState(comment.text);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onEdit({ ...comment, text: editedText });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={editedText}
        onChange={(e) => setEditedText(e.target.value)}
      />
      <button type="submit">Editar</button>
    </form>
  );
};

export default EditComment