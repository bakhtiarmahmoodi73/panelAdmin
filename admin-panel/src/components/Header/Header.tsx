"use client";

import React, { FC } from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import Stack from "@mui/material/Stack";

const Header: FC = () => {
  return (
    <AppBar
      position="static"
      elevation={0}
      sx={{
        maxWidth:"1140px",
        margin:"auto",
        backgroundColor: "transparent",
        boxShadow: "none",
        background: "inherit",
        border: "none",
      }}
    >
      <Toolbar
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          maxWidth: "1400px",
          width: "100%",
          margin: "0 auto",
        }}
      >
        {/* ---- Logo ---- */}
        <Box
          component="img"
          src="/logo.png"
          alt="Logo"
          sx={{
            width: 60,
            height: "auto",
            cursor: "pointer",
          }}
        />

        {/* ---- Navigation Menu ---- */}
        <Stack
          direction="row"
          spacing={4}
          sx={{
            display: { xs: "none", md: "flex" },
          }}
        >
          {["Home", "About Us", "Contact Us", "Blog", "FAQ"].map((item) => (
            <Typography
              key={item}
              sx={{
                color: "#fff",
                fontSize: "16px",
                fontWeight: 500,
                cursor: "pointer",
                "&:hover": { color: "#1976d2" },
              }}
            >
              {item}
            </Typography>
          ))}
        </Stack>

        {/* ---- Right Section (User + Login/Register) ---- */}
        <Stack direction="row" spacing={3} alignItems="center">
          <Stack direction="row" spacing={2}>
            <Button
              sx={{
                color: "#fff",
                fontSize: "15px",
                textTransform: "none",
              }}
            >
              Login
            </Button>

            <Button
              sx={{
                color: "#fff",
                background: "#1976d2",
                paddingX: 2,
                textTransform: "none",
                borderRadius: 2,
                "&:hover": { background: "#145a9e" },
              }}
            >
              Register
            </Button>
          </Stack>

          <Avatar
            src="/user.png"
            sx={{
              width: 40,
              height: 40,
              cursor: "pointer",
              border: "2px solid #1976d2",
            }}
          />
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
