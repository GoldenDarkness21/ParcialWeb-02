import { useState } from 'react'
import { useEffect } from 'react'
import AddComment from './components/AddComment'
import CommentList from './components/CommentList'
import EditComment from './components/EditComment'
import type { Comment } from './types'
import './App.css'

function App() {
  const [comments, setComments] = useState (''));

  <Router>
    <Routes>
      <Route path="/" element={<CommentList comments={comments} />}></Route>
      <Route path="/favorite" element={<FavoriteComment comments={comments} />}></Route>
  
    </Routes>
  </Router>

  useEffect(() => {
  fetch('https://jsonplaceholder.typicode.com/posts/1/comments')
  .then((res) => res.json())

  },[]

  return (
    <>
    </>