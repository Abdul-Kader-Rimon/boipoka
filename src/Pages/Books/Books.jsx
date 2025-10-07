import React, { Suspense, useEffect, useState } from 'react';
import Book from '../Book/Book';

const Books = ({ data }) => {
  const [allBooks, setAllBooks] = useState([]);

  //way 1
  // useEffect(() => {
  //     fetch('booksData.json')
  //         .then(res => res.json())
  //         .then(data => {
  //             setAllBooks(data)
  //         })
  // },[])

  //way 2
    // const bookPromise = fetch('./booksData.json').then(res => res.json());
    
    // console.log(data)

  return (
    <div>
      <h1 className="text-3xl text-center p-6"> Books</h1>
          <Suspense fallback={<span>Loading...</span>}>
              <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-2'>                 
                    {data.map((singleBook) => (
                    <Book key={singleBook.bookId} singleBook={singleBook}></Book>
                    ))}
              </div>
      </Suspense>
    </div>
  );
};

export default Books;