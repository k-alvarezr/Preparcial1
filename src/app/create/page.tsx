'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { Author } from '../hooks/useAuthors';

const CreateAuthor: React.FC = () => {
  const router = useRouter();

  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('');
  
  const [prizeName, setPrizeName] = useState('');
  const [prizeDate, setPrizeDate] = useState('');
  const [prizeDescription, setPrizeDescription] = useState('');
  
  const [orgName, setOrgName] = useState('');
  const [orgTipo, setOrgTipo] = useState('');

  const [bookName, setBookName] = useState('');
  const [bookIsbn, setBookIsbn] = useState('');
  const [bookDescription, setBookDescription] = useState('');
  const [bookPublishingDate, setBookPublishingDate] = useState('');
  const [bookEditorial, setBookEditorial] = useState('');

  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log(bookName, bookIsbn, bookDescription, bookDescription, bookPublishingDate, bookEditorial)
    const newAuthor: Omit<Author, 'id'> = {
      name,
      birthDate,
      description,
      image,
      books: bookName && bookIsbn && bookDescription && bookPublishingDate && bookEditorial ? [{
        id: Math.random(),
        name: bookName,
        isbn: bookIsbn,
        description: bookDescription,
        publishingDate: bookPublishingDate,
        editorial: { name: bookEditorial }, 
      }] : [],
      prizes: prizeName && prizeDate && prizeDescription && orgName && orgTipo ? [{
        id: Math.random(),
        name: prizeName,
        premiationDate: prizeDate,
        description: prizeDescription,
        organization: {
          name: orgName,
          tipo: orgTipo,
          id: Math.random(), 
        },
      }] : [],  
    };

    try {
      await axios.post('http://127.0.0.1:8080/api/authors', newAuthor);

      router.push('/authors');
    } catch (error) {
      setError('Error al crear el autor');
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Crear Autor</h1>
      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">Nombre:</label>
          <input
            type="text"
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="birthDate">Fecha de nacimiento:</label>
          <input
            type="date"
            id="birthDate"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="description">Descripción:</label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <div>
          <label htmlFor="image">Imagen (URL):</label>
          <input
            type="text"
            id="image"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            required
          />
        </div>

        <div>
          <h3>Premios:</h3>
          <label htmlFor="prizeName">Nombre del premio:</label>
          <input
            type="text"
            id="prizeName"
            value={prizeName}
            onChange={(e) => setPrizeName(e.target.value)}
          />

          <label htmlFor="prizeDate">Fecha de premiación:</label>
          <input
            type="date"
            id="prizeDate"
            value={prizeDate}
            onChange={(e) => setPrizeDate(e.target.value)}
          />

          <label htmlFor="prizeDescription">Descripción del premio:</label>
          <textarea
            id="prizeDescription"
            value={prizeDescription}
            onChange={(e) => setPrizeDescription(e.target.value)}
          />
          
          <label htmlFor="orgName">Nombre de la organización:</label>
          <input
            type="text"
            id="orgName"
            value={orgName}
            onChange={(e) => setOrgName(e.target.value)}
          />
          
          <label htmlFor="orgTipo">Tipo de organización:</label>
          <input
            type="text"
            id="orgTipo"
            value={orgTipo}
            onChange={(e) => setOrgTipo(e.target.value)}
          />
        </div>

        <div>
          <h3>Libros:</h3>
          <label htmlFor="bookName">Nombre del libro:</label>
          <input
            type="text"
            id="bookName"
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
          />

          <label htmlFor="bookIsbn">ISBN del libro:</label>
          <input
            type="text"
            id="bookIsbn"
            value={bookIsbn}
            onChange={(e) => setBookIsbn(e.target.value)}
          />

          <label htmlFor="bookDescription">Descripción del libro:</label>
          <textarea
            id="bookDescription"
            value={bookDescription}
            onChange={(e) => setBookDescription(e.target.value)}
          />

          <label htmlFor="bookPublishingDate">Fecha de publicación del libro:</label>
          <input
            type="date"
            id="bookPublishingDate"
            value={bookPublishingDate}
            onChange={(e) => setBookPublishingDate(e.target.value)}
          />

          <label htmlFor="bookEditorial">Editorial del libro:</label>
          <input
            type="text"
            id="bookEditorial"
            value={bookEditorial}
            onChange={(e) => setBookEditorial(e.target.value)}
          />
        </div>

        <button type="submit">Agregar Autor</button>
      </form>
    </div>
  );
};

export default CreateAuthor;

