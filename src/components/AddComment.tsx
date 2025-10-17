import React, { useState } from 'react';

const CommentForm: React.FC = () => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="text" value={text} onChange={(e) => setText(e.target.value)} />
//revisar si falta otros botones cuando aparezca
    </form>
  );
};

export default CommentForm;