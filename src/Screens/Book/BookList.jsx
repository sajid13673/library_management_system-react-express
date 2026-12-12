import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import BookCard from "../../Components/Book/BookCard";
import {
  Box,
  Pagination,
  Stack,
  Container,
  Grid,
  Typography,
} from "@mui/material";
import Loading from "../../Components/Loading";
import useBooks from "../../Hooks/useBook";
import useApi from "../../Hooks/useApi";
import { API_CONFIG } from "../../config/api";
import CustomSelect from "../../Components/CustomSelect";
import SearchBar from "../../Components/SearchBar";
import SemanticSearchBar from "../../Components/SemanticSearch/SemanticSearchBar";
import SemanticSearchResults from "../../Components/SemanticSearch/SemanticSearchResults";
import SemanticSearchLoader from "../../Components/SemanticSearch/SemanticSearchLoader";
import SemanticSearchError from "../../Components/SemanticSearch/SemanticSearchError";

export default function BookList() {
  const {
    fetchData: deleteBook,
    error: deleteError,
    loading: deleteLoading,
    data: deleteData,
  } = useApi([]);
  const {
    fetchData: semanticSearch,
    error: semanticSearchError,
    loading: semanticSearchLoading,
    data: semanticSearchData,
  } = useApi([]);
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(12);
  const [orderBy, setOrderBy] = useState("createdAt-desc");
  const [searchTerm, setSearchTerm] = useState("");
  const { books, error, getBooks, loading } = useBooks(
    page,
    perPage,
    orderBy,
    searchTerm,
  );
  const data = Array.from(books?.data || []);
  const totalPages = books?.totalPages || 1;

  const [isSemanticSearchActive, setIsSemanticSearchActive] = useState(false);
  const [query, setQuery] = useState("");

  const navigate = useNavigate();
  const baseUrl = API_CONFIG.baseUrl;

  function handleBookEdit(id) {
    navigate("/edit-book", { state: { id: id } });
  }
  async function handleBookDelete(id) {
    deleteBook({
      method: "DELETE",
      endPoint: `/books/${id}`,
    });
  }
  function handleAddBrowing(bookId) {
    navigate("/add-borrowing", { state: { bookId: bookId } });
  }
  function handleChange(e, value) {
    setPage(value);
  }
  const handleOrderByChange = (event) => {
    setOrderBy(event.target.value);
  };
  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };
  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsSemanticSearchActive(false);
    setPage(1);
    getBooks();
  };
  const handleSemanticSearch = async () => {
    setIsSemanticSearchActive(true);
    await semanticSearch({
      method: "POST",
      endPoint: "/semantic-search/search",
      data: { query },
    });
  };

  const handleCloseSemanticSearch = () => {
    setIsSemanticSearchActive(false);
    setSemanticResults([]);
  };

  useEffect(() => {
    if (deleteData && deleteData.status) {
      getBooks();
    }
    if (deleteError) {
      console.error(deleteError);
    }
  }, [deleteData, deleteError]);
  useEffect(() => {
    if (totalPages < page) {
      setPage(totalPages);
    }
  }, [totalPages]);

  return (
    <Box p={3} flex={1} display="flex" flexDirection="column" gap={2}>
      {!loading && !semanticSearchLoading && (
        <Box display="flex" flexDirection="column" gap={2}>
          <Box display="flex" alignItems="center">
            {data.length > 0 && (
              <CustomSelect
                value={orderBy}
                onChange={(val) => setOrderBy(val)}
                options={[
                  { value: "createdAt-desc", label: "New to old" },
                  { value: "createdAt-asc", label: "Old to new" },
                  { value: "title-asc", label: "Title ascending" },
                  { value: "title-desc", label: "Title descending" },
                  { value: "year-desc", label: "Year descending" },
                  { value: "year-asc", label: "Year ascending" },
                ]}
                lablel="Sort By"
              />
            )}

            <SearchBar
              value={searchTerm}
              onChange={handleSearchChange}
              onSubmit={handleSearchSubmit}
              placeholder="Search books..."
              sx={{ ml: "auto", mr: 3 }}
            />
          </Box>

          <SemanticSearchBar
            onSearch={handleSemanticSearch}
            loading={semanticSearchLoading}
            query={query}
            setQuery={setQuery}
          />
        </Box>
      )}

      {!isSemanticSearchActive &&
        (data.length > 0 ? (
          <>
            <Grid container spacing={2}>
              {data.map((row) => (
                <BookCard
                  key={row.id}
                  id={row.id}
                  title={row.title}
                  author={row.author}
                  publisher={row.publisher}
                  year={row.year}
                  image={
                    row.images[0]?.url ? baseUrl + row.images[0]?.url : null
                  }
                  status={row.status}
                  activeBorrowings={row.activeBorrowings}
                  handleBookEdit={(id) => handleBookEdit(id)}
                  handleBookDelete={(id) => handleBookDelete(id)}
                  handleAddBrowing={(bookId) => handleAddBrowing(bookId)}
                />
              ))}
            </Grid>
            <Stack spacing={2} sx={{ mt: "auto" }}>
              <Pagination
                count={totalPages}
                page={page}
                color="primary"
                onChange={handleChange}
              />
            </Stack>
          </>
        ) : (
          <Container className="keyMessage">
            {!loading ? (
              <Typography variant="h3">Nothing to show</Typography>
            ) : (
              <Loading />
            )}
          </Container>
        ))}
      {isSemanticSearchActive &&
        (semanticSearchLoading ? (
          <SemanticSearchLoader />
        ) : !semanticSearchError ? (
          <SemanticSearchResults
            results={semanticSearchData}
            baseUrl={baseUrl}
            onClose={handleCloseSemanticSearch}
            handleBookEdit={handleBookEdit}
            handleBookDelete={handleBookDelete}
            handleAddBrowing={handleAddBrowing}
          />
        ) : (
          <SemanticSearchError
            onRetry={handleSemanticSearch}
            onClose={handleCloseSemanticSearch}
          />
        ))}
    </Box>
  );
}
