import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import CommentForm from "../components/CommentForm";

export default function IndividualPostPage() {
  const { id } = useParams();

  const [post, setPost] = useState(null);
  const [user, setUser] = useState(null);
  const [comments, setComments] = useState([]);

  // Fetch post
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPost(data);

        // Fetch user AFTER post loads
        return fetch(`https://jsonplaceholder.typicode.com/users/${data.userId}`);
      })
      .then((res) => res.json())
      .then((userData) => setUser(userData))
      .catch((err) => console.error(err));
  }, [id]);

  // Fetch comments
  useEffect(() => {
    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`)
      .then((res) => res.json())
      .then((data) => setComments(data))
      .catch((err) => console.error(err));
  }, [id]);

  // Add comment (POST)
  const addComment = (newComment) => {
    if (!newComment.name || !newComment.comment) {
      alert("All fields required!");
      return;
    }

    fetch(`https://jsonplaceholder.typicode.com/posts/${id}/comments`, {
      method: "POST",
      body: JSON.stringify({
        name: newComment.name,
        body: newComment.comment
      }),
      headers: {
        "Content-Type": "application/json"
      }
    })
      .then((res) => res.json())
      .then((data) => {
        setComments([...comments, data]);
      })
      .catch((err) => console.error(err));
  };

  if (!post) return <p>Loading...</p>;

  return (
    <div>
      <h1>{post.title}</h1>
      <p>{post.body}</p>

      {user && (
        <div>
          <h3>Author: {user.name}</h3>
          <p>Email: {user.email}</p>
        </div>
      )}

      <h2>Comments</h2>

      {comments.length === 0 ? (
        <p>No comments yet. Be the first to comment!</p>
      ) : (
        comments.map((c) => (
          <div key={c.id}>
            <strong>{c.name}</strong>
            <p>{c.body}</p>
          </div>
        ))
      )}

      <CommentForm addComment={addComment} />
    </div>
  );
}