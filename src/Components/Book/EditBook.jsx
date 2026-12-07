import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import BookForm from "./BookForm";
import { Box } from "@mui/material";
import useBooks from "../../Hooks/useBook";
import useApi from "../../Hooks/useApi";

function EditBook() {
  const { fetchData } = useApi([]);
  const { getBooks } = useBooks();
  const navigate = useNavigate();
  const location = useLocation();
  const id = location.state.id;
  const [book, setBook] = React.useState({});
  const getBookById = async (id) => {
    fetchData({
      method: "GET",
      endPoint: `/books/${id}`,
    }).then((res) => {
      console.log(res.data);
      if (res.data.status) {
        setBook(res.data.data);
      }
    });
  };
  const handleSubmit = async (values) => {
    const formData = new FormData();
    Object.keys(values).map((key) => formData.append(key, values[key]));
    fetchData({
      method: "PUT",
      endPoint: `/books/${id}`,
      data: formData,
    })
      .then((res) => {
        if (res.data.status) {
          navigate("/book-list");
          getBooks();
        }
      })
      .catch((err) => console.log(err));
  };
  React.useEffect(() => {
    getBookById(id);
  }, []);
  return (
    <Box
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexGrow={1}
      minHeight="calc(100vh - 69px)"
    >
      <BookForm
        handleSubmit={(values) => handleSubmit(values)}
        book={book}
        title="update book"
      />
    </Box>
  );
}
export default EditBook;
