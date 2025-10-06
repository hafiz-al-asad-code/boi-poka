import React from 'react';
import { useLoaderData, useParams } from 'react-router';
import { addToStoredDB, addToStoredWishListDB } from '../../utility/AddToDB';

const BookDetails = () => {
  const { id } = useParams();
  const bookId = parseInt(id);
  const data = useLoaderData();
  const singleBook = data.find(book => book.bookId === bookId);

  const { image, bookName, author, category, review, tags, totalPages, publisher, yearOfPublishing, rating } = singleBook;

  const handleMarkAsRead = (id) => {
    addToStoredDB(id);
  }

  const handleAddToWishList = (id) => {
    addToStoredWishListDB(id);
  }

  return (
    <div className='flex items-center gap-[48px]'>

      <img className='w-[425px] h-[564px] p-[74px] bg-[#1313130d] rounded-2xl' src={image} alt="" />

      <div>
        <h1 className='text-[40px] font-bold mb-4'>{bookName}</h1>
        <p className='text-gray-400 mb-[22px]'>By: {author}</p>
        <div className='border-t border-b border-gray-300 py-4 mb-6'>
          {category}
        </div>
        <h1 className='text-gray-500 mb-6'><span className='font-bold text-black'>Review:</span> {review}</h1>
        <div className='flex items-center border-b border-gray-300 pb-[23.5px] mb-6'>
          <h1 className='mr-4 font-bold'>Tag</h1>
          <div className='flex items-center'>
            {
              tags.map(tag => <p className='py-[7px] px-4 bg-[#23be0a0d] rounded-[30px] mr-3 text-[#23be0a] font-bold'>#{tag}</p>)
            }
          </div>
        </div>
        <div className='space-y-[12px]'>
          <p><span className='text-gray-500'>Number of Pages:</span> {totalPages}</p>
          <p><span className='text-gray-500'>Publisher:</span> {publisher}</p>
          <p><span className='text-gray-500'>Year of Publishing:</span> {yearOfPublishing}</p>
          <p><span className='text-gray-500'>Rating:</span> {rating}</p>
        </div>
        <div className='mt-8'>
          <button onClick={() => handleMarkAsRead(id)} className="btn btn-accent mr-4">Mark as Read</button>
          <button onClick={() => handleAddToWishList(id)} className="btn btn-info">Mark as Wishlist</button>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;