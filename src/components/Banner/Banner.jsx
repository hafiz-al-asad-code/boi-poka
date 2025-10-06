import React from 'react';
import bookimage from '../../assets/books.jpg';

const Banner = () => {
  return (
    <div className='flex justify-between items-center py-[80px] px-[120px] bg-[#1313130d] rounded-3xl mt-12'>
      <div>
        <h1 className='text-[56px] font-bold mb-12'>Books to freshen up<br /> your bookshelf</h1>
        <button className='btn btn-primary text-[20px] font-bold py-[21px] px-[28px]'>View The List</button>
      </div>
      <div>
        <img className='w-[318px] h-[394px]' src={bookimage} alt="" />
      </div>
    </div>
  );
};

export default Banner;