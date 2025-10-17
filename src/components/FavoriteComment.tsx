import React from 'react';

route '/favorite'
interface FavoriteCommentsProps {
  favorites: number[];
}

const FavoriteComments: React.FC<FavoriteCommentsProps> = ({ favorites }) => {
  return (
    <div>
      <h2>Favoritos</h2>
      <ul>
        {favorites.map((commentId) => (
          <li key={commentId}>
            <p>Comentario favorito</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FavoriteComments;