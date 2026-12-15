import React from 'react'
import Book from "./Book";
import {books} from"../data.js";

function BookList() {



  return (
    <>
      <h1>Book list are : total {books.length} found </h1>
      {books.map((item) => (
        <Hello {...item} />
      ))}
    </>
  );
}

export default BookList
