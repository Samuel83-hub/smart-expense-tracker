import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Box, Button } from "@mui/material";
import { motion } from "framer-motion";

const Navbar = () => {
  const location = useLocation();

  const menu = [
    { name: "Dashboard", path: "/dashboard" },
    { name: "Analytics", path: "/analytics" },
    { name: "Income", path: "/income" },
    { name: "Expense", path: "/expense" },
    { name: "Budget", path: "/budget" },
  ];

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        gap: 2,
        background: "linear-gradient(135deg, #1976d2, #512da8)",
        py: 1.5,
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      {menu.map((item) => (
        <motion.div
          key={item.name}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <Button
            component={Link}
            to={item.path}
            variant={location.pathname === item.path ? "contained" : "outlined"}
            sx={{
              color: "white",
              borderColor: "white",
              background:
                location.pathname === item.path
                  ? "rgba(255,255,255,0.2)"
                  : "transparent",
              "&:hover": {
                background: "rgba(255,255,255,0.3)",
              },
            }}
          >
            {item.name}
          </Button>
        </motion.div>
      ))}
    </Box>
  );
};

export default Navbar;
