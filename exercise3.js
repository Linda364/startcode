const book = {
  title: "JavaScript Mastery",
  author: "John Doe",
  publishedYear: 2021
};

// TODO: Destructure and rename properties
const getBookInfo = ({title: bookTitle ,publishedYear: year}) => {
  // your code here
   return `book: ${bookTitle} (${year})`;
  
};

console.log(getBookInfo(book));
// Output: "Book: JavaScript Mastery (2021)"
