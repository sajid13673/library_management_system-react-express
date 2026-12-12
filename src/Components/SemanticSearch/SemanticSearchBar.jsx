import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  InputAdornment,
  CircularProgress,
  Paper,
} from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import SearchIcon from "@mui/icons-material/Search";

export default function SemanticSearchBar({ onSearch, loading }) {
  const [query, setQuery] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!query.trim() || loading) return;

    onSearch(query.trim());
  };

  return (
    <Paper
      component="form"
      onSubmit={handleSubmit}
      elevation={0}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.5,
        p: 1,
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 2,
        width: "100%",
      }}
    >
      <AutoAwesomeIcon color="primary" sx={{ ml: 1 }} />

      <TextField
        fullWidth
        variant="standard"
        placeholder="Describe what kind of book you're looking for..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        slotProps={{
          input: {
            disableUnderline: true,
          },
        }}
      />

      <Button
        type="submit"
        variant="contained"
        disabled={!query.trim() || loading}
        startIcon={
          loading ? (
            <CircularProgress size={18} color="inherit" />
          ) : (
            <SearchIcon />
          )
        }
        sx={{
          whiteSpace: "nowrap",
          px: 2.5,
          borderRadius: 1.5,
        }}
      >
        {loading ? "Searching" : "AI Search"}
      </Button>
    </Paper>
  );
}