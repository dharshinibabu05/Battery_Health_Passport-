import * as React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  AppBar, Box, Toolbar, Typography, Button, IconButton,
  Drawer, List, ListItem, ListItemButton, ListItemText, Divider,
  Avatar, Menu, MenuItem
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useTheme } from "@mui/material/styles";
import useMediaQuery from "@mui/material/useMediaQuery";

export default function ButtonAppBar({ user, setUser }) {
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [anchorEl, setAnchorEl] = React.useState(null);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();

  const menuItems = ["Dashboard", "History", "Passport", "Alerts", "Settings"];

  const toggleDrawer = (open) => (event) => {
    if (event.type === "keydown" && (event.key === "Tab" || event.key === "Shift")) return;
    setDrawerOpen(open);
  };

  const handleMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/login");
  };

  const drawerList = (
    <Box sx={{ width: 250 }} role="presentation"
         onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
      <Typography variant="h6" sx={{ p: 2 }}>Menu</Typography>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item} disablePadding>
            <ListItemButton
              component={NavLink}
              to={`/${item.toLowerCase()}`}
              sx={{ "&.active .MuiListItemText-primary": { fontWeight: "bold", color: "green" } }}
            >
              <ListItemText primary={item} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Box>
  );

  return (
    <>
      <AppBar position="fixed" sx={{ backgroundColor: "#14532d" }}>
        <Toolbar>
          {isMobile && (
            <IconButton size="large" edge="start" color="inherit" sx={{ mr: 2 }} onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
          )}

          <Typography variant="h6" sx={{ flexGrow: 1, textAlign: "left" }}>
            Battery Health Passport
          </Typography>

          {!isMobile && (
            <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
              {menuItems.map((item) => (
                <Button
                  key={item}
                  component={NavLink}
                  to={`/${item.toLowerCase()}`}
                  color="inherit"
                  sx={{ "&.active": { borderBottom: "2px solid white" } }}
                >
                  {item}
                </Button>
              ))}
            </Box>
          )}

          {/* Profile menu or Login/Register */}
          {user ? (
            <>
              <IconButton onClick={handleMenuOpen} sx={{ ml: 2 }}>
                <Avatar alt={user.firstName || "User"} />
              </IconButton>
              <Menu
                anchorEl={anchorEl} open={Boolean(anchorEl)}
                onClose={handleMenuClose}
                anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
                transformOrigin={{ vertical: "top", horizontal: "right" }}
              >
                <MenuItem component={NavLink} to="/profile" onClick={handleMenuClose}>
                  Profile
                </MenuItem>
                <MenuItem component={NavLink} to="/settings" onClick={handleMenuClose}>
                  Settings
                </MenuItem>
                <MenuItem onClick={() => { handleLogout(); handleMenuClose(); }}>
                  Logout
                </MenuItem>
              </Menu>
            </>
          ) : (
            <>
              <Button component={NavLink} to="/login" variant="contained"
                      sx={{ ml: 2, backgroundColor: "white", color: "success.main", "&:hover": { backgroundColor: "#f0f0f0" } }}>
                Login
              </Button>
              <Button component={NavLink} to="/register" variant="contained"
                      sx={{ ml: 2, backgroundColor: "white", color: "success.main", "&:hover": { backgroundColor: "#f0f0f0" } }}>
                Register
              </Button>
            </>
          )}
        </Toolbar>
      </AppBar>

      <Drawer anchor="left" open={drawerOpen} onClose={toggleDrawer(false)}>
        {drawerList}
      </Drawer>
    </>
  );
}
