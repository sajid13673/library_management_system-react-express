import React from "react";
import {
  Box,
  Typography,
  Stack,
  Button,
} from "@mui/material";

import ErrorOutlineIcon from "@mui/icons-material/ErrorOutline";
import RefreshIcon from "@mui/icons-material/Refresh";
import CloseIcon from "@mui/icons-material/Close";

export default function SemanticSearchError({
  message,
  onRetry,
  onClose,
}) {
  return (
    <Box
      sx={{
        minHeight: 280,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 2,
        textAlign: "center",
        px: 2,
      }}
    >
      {/* Error Icon */}
      <Box
        sx={{
          width: 85,
          height: 85,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: "linear-gradient(135deg, #ffebee, #fff3e0)",
        }}
      >
        <ErrorOutlineIcon
          sx={{
            fontSize: 48,
            color: "#e57373",
          }}
        />
      </Box>

      {/* Error Message */}
      <Stack spacing={0.8} alignItems="center">
        <Typography variant="h6" fontWeight={600}>
          Something went wrong with AI search
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{ maxWidth: 400 }}
        >
          {message ||
            "We couldn't complete your search. Please try again."}
        </Typography>
      </Stack>

      {/* Actions */}
      <Stack direction="row" spacing={1.5} sx={{ mt: 1 }}>
        <Button
          variant="contained"
          startIcon={<RefreshIcon />}
          onClick={onRetry}
        >
          Try Again
        </Button>

        <Button
          variant="outlined"
          startIcon={<CloseIcon />}
          onClick={onClose}
        >
          Close
        </Button>
      </Stack>
    </Box>
  );
}