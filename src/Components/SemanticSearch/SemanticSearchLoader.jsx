import React from "react";
import { Box, Typography, Stack, CircularProgress } from "@mui/material";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import PsychologyAltIcon from "@mui/icons-material/PsychologyAlt";

export default function SemanticSearchLoader() {
  return (
    <Box
      sx={{
        minHeight: 280,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column",
        gap: 2,
      }}
    >
      {/* Animated AI Icon */}
      <Box
        sx={{
          position: "relative",
          width: 85,
          height: 85,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background:
            "linear-gradient(135deg, #e8eaff 0%, #f3e8ff 100%)",
          animation: "pulse 2s infinite ease-in-out",

          "@keyframes pulse": {
            "0%, 100%": {
              transform: "scale(1)",
              boxShadow: "0 0 0 0 rgba(124, 77, 255, 0.2)",
            },
            "50%": {
              transform: "scale(1.08)",
              boxShadow: "0 0 25px 8px rgba(124, 77, 255, 0.12)",
            },
          },
        }}
      >
        <PsychologyAltIcon
          sx={{
            fontSize: 45,
            color: "#7952d9",
          }}
        />

        <AutoAwesomeIcon
          sx={{
            position: "absolute",
            top: 2,
            right: 2,
            fontSize: 22,
            color: "#f5a623",
            animation: "sparkle 1.5s infinite",

            "@keyframes sparkle": {
              "0%, 100%": {
                opacity: 0.4,
                transform: "scale(0.7) rotate(0deg)",
              },
              "50%": {
                opacity: 1,
                transform: "scale(1.2) rotate(30deg)",
              },
            },
          }}
        />
      </Box>

      {/* Loading Text */}
      <Stack spacing={0.8} alignItems="center">
        <Typography variant="h6" fontWeight={600}>
          Finding your perfect match
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          textAlign="center"
        >
          AI is understanding your query and exploring the library...
        </Typography>
      </Stack>

      {/* Progress Indicator */}
      <Stack direction="row" spacing={1} alignItems="center">
        <CircularProgress
          size={16}
          thickness={5}
          sx={{ color: "#7952d9" }}
        />

        <Typography
          variant="caption"
          color="text.secondary"
        >
          Searching intelligently
        </Typography>
      </Stack>
    </Box>
  );
}