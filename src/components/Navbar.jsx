import { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Avatar,
  Menu,
  MenuItem,
  IconButton,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Box,
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { useQueryClient } from "@tanstack/react-query";

import { useCurrentUser } from "../hooks/auth/useCurrentUser";

export default function Navbar() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();

  const { data: user } =
    useCurrentUser();

  const token =
    localStorage.getItem("token");

  const [anchorEl, setAnchorEl] =
    useState(null);

  const [mobileOpen, setMobileOpen] =
    useState(false);

  const open = Boolean(anchorEl);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleDrawerToggle = () => {
    setMobileOpen((prev) => !prev);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");

    queryClient.clear();

    handleMenuClose();
    setMobileOpen(false);

    navigate("/");
  };

  const navItems = [
    {
      label: "Dashboard",
      path: "/dashboard",
    },
    {
      label: "Courses",
      path: "/courses",
    },
    // {
    //   label: "Mentor",
    //   path: "/mentor",
    // },
  ];

  const navButtonStyle = (path) => ({
    color: "white",
    borderBottom:
      location.pathname === path
        ? "3px solid white"
        : "3px solid transparent",
    borderRadius: 0,
    fontWeight:
      location.pathname === path
        ? 700
        : 500,
    transition:
      "all 0.2s ease-in-out",

    "&:hover": {
      borderBottom:
        "3px solid rgba(255,255,255,0.7)",
    },
  });

  const drawer = (
    <Box
      sx={{ width: 250 }}
      role="presentation"
      onClick={handleDrawerToggle}
    >
      <List>
        {navItems.map((item) => (
          <ListItemButton
            key={item.path}
            component={Link}
            to={item.path}
            selected={
              location.pathname ===
              item.path
            }
            sx={{
              "&.Mui-selected": {
                backgroundColor:
                  "primary.main",
                color: "white",

                "& .MuiListItemText-primary":
                  {
                    fontWeight: 600,
                  },
              },
            }}
          >
            <ListItemText
              primary={item.label}
            />
          </ListItemButton>
        ))}

        <ListItemButton
          onClick={handleLogout}
        >
          <ListItemText primary="Logout" />
        </ListItemButton>
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="sticky">
        <Toolbar>
          <Typography
            variant="h6"
            sx={{
              flexGrow: 1,
              fontWeight: 700,
            }}
          >
            LearnTrack
          </Typography>

          {token && (
            <>
              {/* Desktop Navigation */}
              <Box
                sx={{
                  display: {
                    xs: "none",
                    md: "flex",
                  },
                  gap: 1,
                  mr: 2,
                }}
              >
                {navItems.map((item) => (
                  <Button
                    key={item.path}
                    component={Link}
                    to={item.path}
                    sx={navButtonStyle(
                      item.path
                    )}
                  >
                    {item.label}
                  </Button>
                ))}
              </Box>

              {/* Mobile Menu */}
              <IconButton
                color="inherit"
                onClick={
                  handleDrawerToggle
                }
                sx={{
                  display: {
                    xs: "flex",
                    md: "none",
                  },
                  mr: 1,
                }}
              >
                <MenuIcon />
              </IconButton>
            </>
          )}

          {user && (
            <>
              <IconButton
                color="inherit"
                onClick={
                  handleMenuOpen
                }
              >
                <Avatar>
                  {user.name
                    ?.charAt(0)
                    .toUpperCase()}
                </Avatar>
              </IconButton>

              <Menu
                anchorEl={anchorEl}
                open={open}
                onClose={
                  handleMenuClose
                }
              >
                <MenuItem disabled>
                  {user.name}
                </MenuItem>

                <MenuItem disabled>
                  {user.email}
                </MenuItem>

                <MenuItem
                  onClick={
                    handleLogout
                  }
                >
                  Logout
                </MenuItem>
              </Menu>
            </>
          )}

          {!token && (
            <Button
              color="inherit"
              component={Link}
              to="/"
            >
              Login
            </Button>
          )}
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={mobileOpen}
        onClose={handleDrawerToggle}
      >
        {drawer}
      </Drawer>
    </>
  );
}