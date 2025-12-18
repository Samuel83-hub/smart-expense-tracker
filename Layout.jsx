import React, { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  IconButton,
  Box,
  Tooltip,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  AttachMoney,
  PieChart,
  ListAlt,
  Logout,
  Menu,
} from "@mui/icons-material";
import { AnimatePresence, motion } from "framer-motion"; // For page transitions
import { MonetizationOn } from "@mui/icons-material";


const Layout = () => {
  const [open, setOpen] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  // Sidebar menu items
  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, path: "/dashboard" },
    { text: "Analytics", icon: <PieChart />, path: "/analytics" },
    { text: "Income", icon: <AttachMoney />, path: "/income" },
    { text: "Budgets", icon: <MonetizationOn />, path: "/budgets" },
    { text: "Expenses", icon: <ListAlt />, path: "/expenses" },
  ];

  return (
    <Box sx={{ display: "flex" }}>
      {/* Sidebar Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: open ? 220 : 70,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: open ? 220 : 70,
            boxSizing: "border-box",
            backgroundColor: "#0A1929",
            color: "white",
            transition: "width 0.3s ease",
          },
        }}
      >
        {/* Header Section with Toggle Button */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            p: 2,
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <IconButton onClick={() => setOpen(!open)} sx={{ color: "white" }}>
            <Menu />
          </IconButton>
          {open && (
            <Typography variant="h6" ml={1} sx={{ fontWeight: 600 }}>
              Smart Expense
            </Typography>
          )}
        </Box>

        {/* Menu List */}
        <List>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;

            return (
              <Tooltip
                key={item.text}
                title={!open ? item.text : ""}
                placement="right"
                arrow
              >
                <ListItemButton
                  onClick={() => navigate(item.path)}
                  sx={{
                    backgroundColor: isActive
                      ? "rgba(255,255,255,0.15)"
                      : "transparent",
                    "&:hover": {
                      backgroundColor: "rgba(255,255,255,0.25)",
                    },
                    transition: "all 0.2s ease",
                  }}
                >
                  <ListItemIcon sx={{ color: "white", minWidth: 40 }}>
                    {item.icon}
                  </ListItemIcon>
                  {open && <ListItemText primary={item.text} />}
                </ListItemButton>
              </Tooltip>
            );
          })}
        </List>

        {/* Logout Button at Bottom */}
        <Box sx={{ position: "absolute", bottom: 0, width: "100%" }}>
          <ListItemButton
            onClick={() => navigate("/login")}
            sx={{
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.2)",
              },
            }}
          >
            <ListItemIcon sx={{ color: "white" }}>
              <Logout />
            </ListItemIcon>
            {open && <ListItemText primary="Logout" />}
          </ListItemButton>
        </Box>
      </Drawer>

      {/* Main Content with Page Transition */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          backgroundColor: "#F9FAFB",
          minHeight: "100vh",
          transition: "margin 0.3s ease",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
          >
            <Outlet /> {/* Render child pages (Dashboard, Income, etc.) */}
          </motion.div>
        </AnimatePresence>
      </Box>
    </Box>
  );
};

export default Layout;
