import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook, getStoredWishListBook } from '../../utility/AddToDB';
import Book from '../Book/Book';

const ReadList = () => {
  const [sort, setSort] = useState('');
  const [readList, setReadList] = useState([]);
  const [wishList, setWishList] = useState([]);

  const data = useLoaderData();

  useEffect(() => {
    const storedBookData = getStoredBook();
    const convertedStoredBooks = storedBookData.map(id => parseInt(id));
    const myReadList = data.filter(book => convertedStoredBooks.includes(book.bookId));
    setReadList(myReadList);
  }, []);

  useEffect(() => {
    const storedWishListData = getStoredWishListBook();
    const convertedWishListData = storedWishListData.map(id => parseInt(id));
    const myWishList = data.filter(book => convertedWishListData.includes(book.bookId));
    setWishList(myWishList);
  }, []);

  const handleSort = (type) => {
    setSort(type);

    if (type === 'pages') {
      const sortByPage = [...readList].sort((a, b) => a.totalPages - b.totalPages);
      setReadList(sortByPage);
      const sortWishListByPage = [...wishList].sort((a, b) => a.totalPages - b.totalPages);
      setWishList(sortWishListByPage);
    }

    if (type === 'rating') {
      const sortByRating = [...readList].sort((a, b) => a.rating - b.rating);
      setReadList(sortByRating);
      const sortWishListByRating = [...wishList].sort((a, b) => a.rating - b.rating);
      setWishList(sortWishListByRating);
    }
  }

  return (
    <div>

      <details className="dropdown">
        <summary className="btn m-1">set by {sort ? sort : ""}</summary>
        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
          <li><a onClick={() => handleSort('pages')}>Pages</a></li>
          <li><a onClick={() => handleSort('rating')}>Ratings</a></li>
        </ul>
      </details>

      <Tabs>
        <TabList>
          <Tab>Read Book List</Tab>
          <Tab>My Wish List</Tab>
        </TabList>

        <TabPanel>
          <h2>Book I read: {readList.length}</h2>

          {
            readList.map(b => <Book key={b.bookId} singleBook={b}></Book>)
          }
        </TabPanel>
        <TabPanel>
          <h2>My Wish List: {wishList.length}</h2>

          {
            wishList.map(b => <Book key={b.bookId} singleBook={b}></Book>)
          }
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ReadList;