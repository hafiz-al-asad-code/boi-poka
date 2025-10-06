import Swal from 'sweetalert2'
import withReactContent from 'sweetalert2-react-content'

const MySwal = withReactContent(Swal);

const getStoredBook = () => {
  const storedBookSTR = localStorage.getItem('readList');
  if (storedBookSTR) {
    const storedBookData = JSON.parse(storedBookSTR);
    return storedBookData;
  }
  else {
    return [];
  }
}

const addToStoredDB = (id) => {
  const storedBookData = getStoredBook();

  if (storedBookData.includes(id)) {
    // alert('The book is already in read list');
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "The book is already in the read list!",
    });
  }
  else {
    storedBookData.push(id);

    const data = JSON.stringify(storedBookData);
    localStorage.setItem('readList', data);

    MySwal.fire({
      title: "Good job!",
      text: "You marked the book!",
      icon: "success"
    })
  }
}


const getStoredWishListBook = () => {
  const storedWishListBookStr = localStorage.getItem('wishList');
  if (storedWishListBookStr) {
    const storedWishListBookData = JSON.parse(storedWishListBookStr);
    return storedWishListBookData;
  }
  else {
    return [];
  }
}

const addToStoredWishListDB = (id) => {
  const storedWishListBookData = getStoredWishListBook();
  if (storedWishListBookData.includes(id)) {
    Swal.fire({
      icon: "error",
      title: "Oops...",
      text: "The book is already in the read list!",
    });
  }
  else {
    storedWishListBookData.push(id);

    const wishListData = JSON.stringify(storedWishListBookData);
    localStorage.setItem('wishList', wishListData);

    MySwal.fire({
      title: "Good job!",
      text: "You marked the book!",
      icon: "success"
    })
  }
}

export { addToStoredDB, getStoredBook, addToStoredWishListDB, getStoredWishListBook };