import React from 'react';

interface Author {
  id: number;
  name: string;
  birthDate: string;
  description: string;
  image: string;
  books: Array<{
    id: number;
    name: string;
    isbn: string;
    description: string;
    publishingDate: string;
    editorial: {
      name: string;
    };
  }>;
  prizes: Array<{
    id: number;
    name: string;
    premationDate: string;
  }>;
}

const AuthorList: React.FC<{ authors: Author[] }> = ({ authors }) => {
  return (
    <div>
      {authors.map((author) => (
        <div key={author.id} className="author-card">
          <h2>{author.name}</h2>
          <p><strong>Fecha de Nacimiento:</strong> {author.birthDate}</p>
          <p><strong>Descripción:</strong> {author.description}</p>
          <img src={author.image} alt={author.name} style={{ width: '200px', height: 'auto' }} />

          <div>
            <strong>Libros:</strong>
            <ul>
              {author.books.length > 0 ? (
                author.books.map((book) => (
                  <li key={book.id}>
                    <strong>{book.name}</strong><br />
                    ISBN: {book.isbn}<br />
                    <em>{book.description}</em><br />
                    <small>Publicado en: {book.publishingDate}</small><br />
                    <small>Editorial: {book.editorial.name}</small>
                  </li>
                ))
              ) : (
                <p>No hay libros disponibles.</p>
              )}
            </ul>
          </div>

          <div>
            <strong>Premios:</strong>
            <ul>
              {author.prizes.length > 0 ? (
                author.prizes.map((prize) => (
                  <li key={prize.id}>
                    <strong>{prize.name}</strong> - Fecha: {prize.premationDate}
                  </li>
                ))
              ) : (
                <p>No hay premios disponibles.</p>
              )}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default AuthorList;

