import "./style.css";
import { createRoot } from "react-dom/client";
import { HashRouter, Routes, Route, Link, useParams, useSearchParams, useLocation } from "react-router-dom";
import { books } from "./books";
import BookCard from "./BookCard";

function Home() {
  return (
    <main>
      <h1>Welcome to the Book Library</h1>
      <p>Browse four books in fiction and science and check their availability.</p>
      <Link className="button" to="/books">Browse catalog →</Link>
    </main>
  );
}

function Catalog() {
  const [params] = useSearchParams();
  const genre = params.get("genre");
  return <main>
    <div className="heading">
      <h1>Book catalog</h1>
      <nav aria-label="Genres">
        <Link aria-current={!genre} to="/books">All books</Link>
        <Link aria-current={genre === "fiction"} to="/books?genre=fiction">Fiction</Link>
        <Link aria-current={genre === "science"} to="/books?genre=science">Science</Link>
      </nav>
    </div>
    {genre && <p role="status">Selected genre: {genre}</p>}
    <section aria-label="Book list">
      <div className="row labels" aria-hidden="true">
        <span>Book ID</span>
        <span>Title</span>
        <span>Author</span>
        <span>Genre</span>
        <span>Availability</span>
        <span></span>
      </div>
      {books.map(book => (
        <BookCard
          key={book.id}
          title={book.title}
          author={book.author}
          genre={book.genre}
          availability={book.availability}
          url={book.url}
        />
      ))}
    </section>
  </main>;
}

function BookDetails() {
  const { id } = useParams();
  const book = books.find(item => item.id === id);
  return <main className="detail">
    <Link to="/books">← Back to catalog</Link>
    <h1>Book ID: {id}</h1>
    {book ? <section><h2>{book.title}</h2><p>{book.author}</p>
      <p>{book.genre} · {book.availability}</p></section> : <p>Book not found.</p>}
  </main>;
}

function App() {
  const home = useLocation().pathname === "/";
  return <>
    <header>
      <Link className="brand" to="/">
        <svg width="34" height="32" viewBox="0 0 34 32" fill="none" stroke="#17587c" strokeWidth="2" aria-hidden="true">
          <path d="M17 9Q11 4 2 5V24Q11 23 17 28Q23 23 32 24V5Q23 4 17 9V28M7 1Q14 2 17 5Q20 2 27 1"/>
        </svg>Book Library
      </Link>
      <nav aria-label="Main"><Link aria-current={home} to="/">Home</Link>
        <Link aria-current={!home} to="/books">Catalog</Link></nav>
    </header>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/books">
        <Route index element={<Catalog />} />
        <Route path=":id" element={<BookDetails />} />
      </Route>
      <Route path="*" element={<Link to="/">Return home</Link>} />
    </Routes>
  </>;
}

createRoot(document.getElementById("root")).render(<HashRouter><App /></HashRouter>);
