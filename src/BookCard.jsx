import { Link } from "react-router-dom";

export default function BookCard({ title, author, genre, availability, url }) {
  const id = url.split("/").pop();

  return (
    <article className="row" aria-label={title}>
      <span data-label="Book ID">{id}</span>
      <span data-label="Title">{title}</span>
      <span data-label="Author">{author}</span>
      <span data-label="Genre">{genre}</span>
      <span data-label="Availability">{availability}</span>
      <Link to={url} aria-label={`View book: ${title}`}>View book</Link>
    </article>
  );
}
