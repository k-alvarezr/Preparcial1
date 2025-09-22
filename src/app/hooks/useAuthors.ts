'use client'; 

import { useState, useEffect } from 'react';
import axios from 'axios';


export interface Author {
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
  prizes?: Array<{ 
    id: number;
    premiationDate: string;
    description: string;
    name: string;
    organization: { id: number, name: string, tipo: string };
  }>;
}

const useAuthors = () => {
  const [authors, setAuthors] = useState<Author[]>([]); 
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    axios.get('http://127.0.0.1:8080/api/authors')
      .then((response) => {
        setAuthors(response.data); 
      })
      .catch((err) => {
        setError('Error al cargar los autores');
        console.error(err);
      });
  }, []);

  const addAuthor = (newAuthor: Author) => {
    setAuthors((prevAuthors) => [...prevAuthors, newAuthor]); 
  };

  return { authors, error, addAuthor, setAuthors };
};

export default useAuthors;


