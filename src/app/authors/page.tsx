'use client';

import React from 'react';
import useAuthors from '../hooks/useAuthors';
import Link from 'next/link';
import axios from 'axios';

const AuthorsPage: React.FC = () => {
  const { authors, error, setAuthors } = useAuthors(); 

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`http://127.0.0.1:8080/api/authors/${id}`);
      
      const updatedAuthors = authors.filter((author) => author.id !== id);

      setAuthors(updatedAuthors); 

      alert('Autor eliminado con éxito');
    } catch (error) {
      console.error('Error al eliminar el autor:', error);
      alert('Error al eliminar el autor');
    }
  };

  return (
    <div>
      <h1>Autores</h1>
      {error && <p>{error}</p>}

      {authors.map((author) => (
        <div key={author.id} className="author-card">
          <h2>{author.name}</h2>
          <p><strong>Fecha de Nacimiento:</strong> {author.birthDate}</p>
          <p><strong>Descripción:</strong> {author.description}</p>
          <img src={author.image} alt={author.name} style={{ width: '200px', height: 'auto' }} />
          
          <div>
            <strong>Libros:</strong>
            <ul>
              {author.books && author.books.length > 0 ? (
                author.books.map((book) => (
                  <li key={book.id}>
                    <strong>{book.name}</strong> - ISBN: {book.isbn}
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
              {author.prizes && author.prizes.length > 0 ? (
                author.prizes.map((prize) => (
                  <li key={prize.id}>
                    <strong>{prize.name}</strong> - Fecha: {prize.premiationDate}
                  </li>
                ))
              ) : (
                <p>No hay premios disponibles.</p>
              )}
            </ul>
          </div>

          <div>
            <Link href={`/authors/${author.id}`} className="text-lg text-blue-500 hover:underline">
              Editar
            </Link>
            <button
              onClick={() => handleDelete(author.id)} 
              className="ml-4 text-red-500 hover:underline"
            >
              Eliminar
            </button>
          </div>
        </div>
      ))}

      <Link href="/create" className="text-lg text-blue-500 hover:underline">
        Crear Autor
      </Link>
    </div>
  );
};

export default AuthorsPage;
