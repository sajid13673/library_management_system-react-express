import React from "react";
import {
  Box,
  Grid,
  Typography,
  Stack,
  Chip,
  IconButton,
  Tooltip,
} from "@mui/material";

import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import CloseIcon from "@mui/icons-material/Close";

import BookCard from "../Book/BookCard";

export default function SemanticSearchResults({
  results = [],
  baseUrl,
  onClose,
  handleBookEdit,
  handleBookDelete,
  handleAddBrowing,
}) {
  return (
    <Box>
      <Stack
        direction="row"
        alignItems="center"
        justifyContent="space-between"
        sx={{ mb: 2 }}
      >
        <Stack direction="row" spacing={1} alignItems="center">
          <AutoAwesomeIcon color="primary" />

          <Typography variant="h6" fontWeight={600}>
            AI Search Results
          </Typography>

          <Chip
            label={`${results.length} results`}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Stack>

        <Tooltip title="Back to all books">
          <IconButton
            onClick={onClose}
            size="small"
            aria-label="Close AI search results"
          >
            <CloseIcon />
          </IconButton>
        </Tooltip>
      </Stack>

      {results.length > 0 ? (
        <Grid container spacing={2}>
          {results?.map((row) => (
            <BookCard
              key={row.id}
              id={row.id}
              title={row.title}
              author={row.author}
              publisher={row.publisher}
              year={row.year}
              image={
                row.images?.[0]?.url
                  ? baseUrl + row.images[0].url
                  : null
              }
              status={row.status}
              activeBorrowings={row.activeBorrowings}
              handleBookEdit={handleBookEdit}
              handleBookDelete={handleBookDelete}
              handleAddBrowing={handleAddBrowing}
            />
          ))}
        </Grid>
      ) : (
        <Box sx={{ py: 6, textAlign: "center" }}>
          <Typography variant="h6">
            No matching books found
          </Typography>

          <Typography variant="body2" color="text.secondary">
            Try describing what you're looking for differently.
          </Typography>
        </Box>
      )}
    </Box>
  );
}