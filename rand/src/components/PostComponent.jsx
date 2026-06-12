import React from "react";
import "./postComponent.css";

export default function PostComponent({ item, setPosts, posts }) {
  const handleDelete = () => {
    const updatedPosts = posts.filter((post) => post.id !== item.id);
    setPosts([...updatedPosts]);
  };
  return (
    <div>
      <div key={item.id} className="book-card">
        <h2 className="book-title">{item.title}</h2>
        <p className="book-author">{item.author}</p>
        <p className="book-content">{item.content}</p>
        <button className="delete-btn" onClick={handleDelete}>
          Delete
        </button>
      </div>
    </div>
  );
}
