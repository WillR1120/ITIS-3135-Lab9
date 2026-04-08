import { useState } from "react";

export default function CommentForm({ addComment }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

const handleSubmit = (e) => {
  e.preventDefault();

  if (!name || !comment) {
    alert("Please fill in all fields");
    return;
  }

  addComment({ name, comment });
  setName("");
  setComment("");
};

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <textarea
        placeholder="Comment"
        value={comment}
        onChange={(e) => setComment(e.target.value)}
      />
      <button type="submit">Submit</button>
    </form>
  );
}