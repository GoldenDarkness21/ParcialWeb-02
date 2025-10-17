import React from 'react';
import type { Comment } from '../types';

interface CommentListProps {
  comments: Comment[];
  onLike: (commentId: number) => void;
  onMarkAsFavorite: (commentId: number) => void;
}

const CommentList: React.FC<CommentListProps> = ({ comments, }) => {
  return (
    <div>
      {comments.map((comment) => (
        <div key={comment.id}>
        //poner los botones despues de crear otros compoenntes y que se meustren en la pantall se uso el onLike y el onMarkAsFavorite como botones (tambien agregarlos al reactfc para su debido return)
        </div>
      ))}
    </div>
  );    
};

export default CommentList;