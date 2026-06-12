import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import PostComponent from "./components/PostComponent";

const post = [
  {
    id: 1,
    title: "The Great Gatsby",
    author: "F. Scott Fitzgerald",
    content:
      "A classic American novel about wealth, love, and the American Dream in 1920s New York.",
  },
  {
    id: 2,
    title: "To Kill a Mockingbird",
    author: "Harper Lee",
    content:
      "A gripping tale of racial injustice and moral growth in the American South set during the Great Depression.",
  },
  {
    id: 3,
    title: "1984",
    author: "George Orwell",
    content:
      "A dystopian novel depicting a totalitarian society and the struggle for freedom and truth.",
  },
  {
    id: 4,
    title: "Pride and Prejudice",
    author: "Jane Austen",
    content:
      "A romantic novel exploring themes of marriage, social class, and personal growth in Regency England.",
  },
];

function App() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");
  const [posts, setPosts] = useState(post);

  const handleSubmit = (event) => {
    event.preventDefault();
    setPosts([...posts, { title, author, content, id: Math.random() }]);
    setTitle("");
    setAuthor("");
    setContent("");
  };
  return (
    <div className="app-container">
      <div className="app-header">
        <h1>📚 Book Collection</h1>
        <p>Explore our selection of classic literature</p>
      </div>
      {posts.map((item) => (
        <PostComponent
          key={item.id}
          item={item}
          setPosts={setPosts}
          posts={posts}
        />
      ))}

      <form className="add-book-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Book Title</label>
          <input
            type="text"
            id="title"
            placeholder="Enter book title"
            value={title}
            onChange={(event) => {
              setTitle(event.target.value);
            }}
          />
        </div>
        <div className="form-group">
          <label htmlFor="author">Author</label>
          <input
            type="text"
            id="author"
            placeholder="Enter author name"
            value={author}
            onChange={(event) => {
              setAuthor(event.target.value);
            }}
          />
        </div>
        <div className="form-group">
          <label htmlFor="content">Content</label>
          <textarea
            id="content"
            placeholder="Enter book description"
            rows="4"
            value={content}
            onChange={(event) => {
              setContent(event.target.value);
            }}
          ></textarea>
        </div>
        <button type="submit" className="submit-btn">
          Add Book
        </button>
      </form>
    </div>
  );
}

export default App;
