import {
  AppBar,
  IconButton,
  Toolbar,
  Typography,
  Box,
  Stack,
  Badge,
  Avatar,
  InputBase,
  alpha,
  Tooltip,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Search as SearchIcon,
  NotificationsNoneOutlined as NotificationsIcon,
  HelpOutlineOutlined as HelpIcon,
  SettingsOutlined as SettingsIcon,
  Logout as LogoutIcon,
  Person as PersonIcon,
  KeyboardArrowDown as ArrowDownIcon,
} from "@mui/icons-material";
import { useState } from "react";

// Assuming drawerWidth is defined elsewhere, e.g., 280
const drawerWidth = 280;

type HeaderProps = {
  onMenuClick: () => void;
};

const Header = ({ onMenuClick }: HeaderProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleProfileMenuClose();
    // Add logout logic here
  };
  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: "#ffffff",
        color: "#1f2937",
        borderBottom: "1px solid #e5e7eb",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.08)",
        ml: { md: `${drawerWidth}px` },
        width: { md: `calc(100% - ${drawerWidth}px)` },
        transition: (theme) => theme.transitions.create(["width", "margin"], {
          easing: theme.transitions.easing.sharp,
          duration: theme.transitions.duration.leavingScreen,
        }),
      }}
    >
      <Toolbar sx={{ justifyContent: "space-between", minHeight: { xs: 64, md: 72 }, px: { xs: 2, md: 3 } }}>
        <Stack direction="row" alignItems="center" spacing={2}>
          {/* Mobile Menu Toggle */}
          <IconButton
            color="inherit"
            edge="start"
            onClick={onMenuClick}
            sx={{ 
                mr: 1, 
                display: { md: "none" },
                bgcolor: alpha("#6366f1", 0.1),
                color: "#6366f1",
                "&:hover": {
                  bgcolor: alpha("#6366f1", 0.15),
                }
            }}
          >
            <MenuIcon />
          </IconButton>

          {/* Search Bar (Hidden on mobile, visible on desktop) */}
          <Box
            sx={{
              display: { xs: "none", sm: "flex" },
              alignItems: "center",
              bgcolor: "#f9fafb",
              px: 2,
              py: 0.8,
              borderRadius: 2.5,
              border: "1px solid #e5e7eb",
              width: 320,
              transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
              "&:focus-within": {
                width: 360,
                borderColor: "#6366f1",
                bgcolor: "#ffffff",
                boxShadow: "0 4px 12px rgba(99, 102, 241, 0.15)",
              },
            }}
          >
            <SearchIcon sx={{ fontSize: 18, color: "#9ca3af", mr: 1.5 }} />
            <InputBase
              placeholder="Search..."
              sx={{ fontSize: 13, flex: 1, color: "#1f2937" }}
            />
            <Typography
              variant="caption"
              sx={{
                px: 1.2,
                py: 0.3,
                bgcolor: "#e5e7eb",
                borderRadius: 1,
                fontWeight: 700,
                color: "#6b7280",
                fontSize: 11,
              }}
            >
              ⌘K
            </Typography>
          </Box>
        </Stack>

        {/* Action Icons */}
        <Stack direction="row" alignItems="center" spacing={0.5}>
          <Tooltip title="Support">
            <IconButton size="small" sx={{ color: "#6b7280", display: { xs: "none", sm: "inline-flex" }, "&:hover": { color: "#6366f1", bgcolor: alpha("#6366f1", 0.08) } }}>
              <HelpIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="Settings">
            <IconButton size="small" sx={{ color: "#6b7280", "&:hover": { color: "#6366f1", bgcolor: alpha("#6366f1", 0.08) } }}>
              <SettingsIcon fontSize="small" />
            </IconButton>
          </Tooltip>

          <Tooltip title="Notifications">
            <IconButton size="small" sx={{ color: "#6b7280", "&:hover": { color: "#6366f1", bgcolor: alpha("#6366f1", 0.08) } }}>
              <Badge badgeContent={4} color="error" variant="dot">
                <NotificationsIcon fontSize="small" />
              </Badge>
            </IconButton>
          </Tooltip>

          <Box sx={{ height: 28, width: "1px", bgcolor: "#e5e7eb", mx: 1.5 }} />

          <Stack 
            direction="row" 
            alignItems="center" 
            spacing={0.6} 
            onClick={handleProfileMenuOpen}
            sx={{ 
              cursor: "pointer", 
              ml: 1, 
              px: 1.5, 
              py: 0.5, 
              borderRadius: 2,
              background: `linear-gradient(135deg, ${alpha("#6366f1", 0.08)} 0%, ${alpha("#6366f1", 0.03)} 100%)`,
              border: `1.5px solid ${alpha("#6366f1", 0.15)}`,
              transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
              "&:hover": { 
                background: `linear-gradient(135deg, ${alpha("#6366f1", 0.12)} 0%, ${alpha("#6366f1", 0.05)} 100%)`,
                border: `1.5px solid ${alpha("#6366f1", 0.25)}`,
                transform: "translateY(-2px)",
                boxShadow: `0 4px 12px ${alpha("#6366f1", 0.12)}`,
              } 
            }}
          >
            <Box sx={{ display: { xs: "none", sm: "block" }, textAlign: "right" }}>
              <Typography variant="subtitle2" sx={{ fontWeight: 700, lineHeight: 1.1, fontSize: 12, color: "#0f172a" }}>
                User's names
              </Typography>
              <Typography variant="caption" sx={{ display: "block", fontSize: 10, color: "#6b7280", fontWeight: 500, mt: 0.1 }}>
               Role
              </Typography>
            </Box>
            <Avatar
              src="https://i.pravatar.cc/150?u=alex"
              sx={{
                width: 32,
                height: 32,
                border: "2px solid",
                borderColor: "#6366f1",
                bgcolor: "background.paper",
                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                boxShadow: `0 2px 8px ${alpha("#6366f1", 0.15)}`,
              }}
            />
            <ArrowDownIcon sx={{ fontSize: 18, color: "#6366f1", transition: "transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)", transform: Boolean(anchorEl) ? "rotate(180deg)" : "rotate(0deg)" }} />
          </Stack>

          {/* Profile Dropdown Menu */}
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleProfileMenuClose}
            PaperProps={{
              sx: {
                boxShadow: "0 16px 40px rgba(0, 0, 0, 0.12)",
                borderRadius: 3,
                border: `1px solid ${alpha("#6366f1", 0.1)}`,
                background: `linear-gradient(135deg, #ffffff 0%, ${alpha("#6366f1", 0.02)} 100%)`,
                mt: 1.5,
                minWidth: 220,
                overflow: "visible",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: -8,
                  right: 24,
                  width: 12,
                  height: 12,
                  bgcolor: "#ffffff",
                  border: `1px solid ${alpha("#6366f1", 0.1)}`,
                  borderBottom: "none",
                  borderLeft: "none",
                  transform: "rotate(45deg)",
                  zIndex: 1,
                  boxShadow: "-2px -2px 4px rgba(0, 0, 0, 0.05)",
                }
              }
            }}
            anchorOrigin={{
              vertical: "bottom",
              horizontal: "right",
            }}
            transformOrigin={{
              vertical: "top",
              horizontal: "right",
            }}
          >
            <Box sx={{ px: 2, py: 1.2, background: `linear-gradient(90deg, ${alpha("#6366f1", 0.08)} 0%, transparent 100%)`, borderBottom: `1px solid ${alpha("#6366f1", 0.1)}` }}>
              <Typography variant="caption" sx={{ fontSize: 10.5, fontWeight: 800, color: "#6366f1", textTransform: "uppercase", letterSpacing: 0.8, display: "block" }}>
                My Account
              </Typography>
            </Box>
            <MenuItem 
              onClick={handleProfileMenuClose}
              sx={{ 
                fontSize: 13.5, 
                py: 1.2,
                px: 2.5,
                color: "#0f172a",
                fontWeight: 500,
                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                "&:hover": { 
                  background: `linear-gradient(90deg, ${alpha("#6366f1", 0.1)} 0%, transparent 100%)`,
                  color: "#6366f1",
                  paddingLeft: 3,
                }
              }}
            >
              <PersonIcon sx={{ fontSize: 19, mr: 2.5, color: "inherit" }} />
              Profile
            </MenuItem>
            <MenuItem 
              onClick={handleProfileMenuClose}
              sx={{ 
                fontSize: 13.5, 
                py: 1.2,
                px: 2.5,
                color: "#0f172a",
                fontWeight: 500,
                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                "&:hover": { 
                  background: `linear-gradient(90deg, ${alpha("#6366f1", 0.1)} 0%, transparent 100%)`,
                  color: "#6366f1",
                  paddingLeft: 3,
                }
              }}
            >
              <SettingsIcon sx={{ fontSize: 19, mr: 2.5, color: "inherit" }} />
              Settings
            </MenuItem>
            <Box sx={{ borderTop: `1px solid ${alpha("#6366f1", 0.08)}`, my: 0.5 }} />
            <MenuItem 
              onClick={handleLogout}
              sx={{ 
                fontSize: 13.5, 
                py: 1.2,
                px: 2.5,
                color: "#ef4444",
                fontWeight: 500,
                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                "&:hover": { 
                  background: `linear-gradient(90deg, ${alpha("#ef4444", 0.08)} 0%, transparent 100%)`,
                  color: "#ef4444",
                  paddingLeft: 3,
                }
              }}
            >
              <LogoutIcon sx={{ fontSize: 19, mr: 2.5, color: "inherit" }} />
              Logout
            </MenuItem>
          </Menu>
        </Stack>
      </Toolbar>
    </AppBar>
  );
};

export default Header;