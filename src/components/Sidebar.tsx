import { useNavigate } from "react-router-dom";
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  alpha,
  Chip,
} from "@mui/material";
import {
  DashboardOutlined as DashboardIcon,
  BarChartOutlined as AnalyticsIcon,
  PeopleOutlined as PeopleIcon,
  Inventory2Outlined as OrdersIcon,
  SettingsOutlined as SettingsIcon,
  HelpOutlineOutlined as SupportIcon,
} from "@mui/icons-material";

export const drawerWidth = 280; // Slightly wider for a modern feel

type SidebarProps = {
  mobileOpen: boolean;
  onClose: () => void;
};

type MenuItem = {
  text: string;
  icon: React.ReactNode;
  active?: boolean;
  badge?: string;
  path?: string;
};

const menuGroups: { subheader: string; items: MenuItem[] }[] = [
  {
    subheader: "Overview",
    items: [
      { text: "Dashboard", icon: <DashboardIcon />, active: true, path: "/dashboard" },
      { text: "Analytics", icon: <AnalyticsIcon />, badge: "New", path: "/analytics" },
    ],
  },
  {
    subheader: "Management",
    items: [
      { text: "Users", icon: <PeopleIcon />, path: "/users" },
      { text: "Orders", icon: <OrdersIcon />, path: "/orders" },
      { text: "Settings", icon: <SettingsIcon />, path: "/settings" },
    ],
  },
];

const SidebarContent = () => {
  const navigate = useNavigate();
  
  return (
  <Box sx={{ 
    height: "100vh", 
    display: "flex", 
    flexDirection: "column", 
    bgcolor: "#0f172a", // Deep slate/midnight
    color: "slate.300",
    position: "fixed",
    width: drawerWidth,
    top: 0,
    left: 0,
    overflowY: "auto",
    overflowX: "hidden",
    zIndex: 1100,
    "&::-webkit-scrollbar": {
      width: 6,
    },
    "&::-webkit-scrollbar-track": {
      bgcolor: "transparent",
    },
    "&::-webkit-scrollbar-thumb": {
      bgcolor: alpha("#fff", 0.2),
      borderRadius: 3,
      "&:hover": { bgcolor: alpha("#fff", 0.4) },
    },
  }}>
    {/* Logo Area - Sticky */}
    <Box sx={{ 
      px: 3, 
      minHeight: 72, 
      display: "flex", 
      alignItems: "center",
      position: "sticky",
      top: 0,
      bgcolor: "#0f172a",
      borderBottom: `1px solid ${alpha("#fff", 0.08)}`,
      zIndex: 10,
    }}>
      <Typography variant="h6" sx={{ fontWeight: 800, color: "white", letterSpacing: -1 }}>
        EDRM<Box component="span" sx={{ color: "#6366f1" }}>.</Box>
      </Typography>
    </Box>

    {/* Navigation Items - Scrollable */}
    <Box sx={{ flexGrow: 1, px: 2, py: 3 }}>
      {menuGroups.map((group) => (
        <Box key={group.subheader} sx={{ mb: 4 }}>
          <Typography
            variant="overline"
            sx={{
              px: 2,
              fontWeight: 700,
              color: alpha("#fff", 0.4),
              letterSpacing: 1.2,
              fontSize: 11,
              textTransform: "uppercase",
            }}
          >
            {group.subheader}
          </Typography>
          <List sx={{ mt: 1.5 }}>
            {group.items.map((item) => (
              <ListItem key={item.text} disablePadding sx={{ mb: 0.75 }}>
                <ListItemButton
                  onClick={() => item.path && navigate(item.path)}
                  sx={{
                    borderRadius: 2,
                    py: 1.3,
                    px: 2.5,
                    transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
                    bgcolor: item.active ? alpha("#6366f1", 0.2) : "transparent",
                    color: item.active ? "#fff" : alpha("#fff", 0.65),
                    "&:hover": {
                      bgcolor: alpha("#6366f1", 0.12),
                      color: "#fff",
                      "& .MuiListItemIcon-root": { 
                        color: "#6366f1",
                        transform: "scale(1.1)",
                      },
                    },
                  }}
                >
                  <ListItemIcon
                    sx={{
                      minWidth: 40,
                      color: item.active ? "#6366f1" : "inherit",
                      transition: "all 0.2s",
                      fontSize: 20,
                    }}
                  >
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText
                    primary={item.text}
                    primaryTypographyProps={{
                      fontSize: 13.5,
                      fontWeight: item.active ? 700 : 500,
                      letterSpacing: 0.3,
                    }}
                  />
                  {item.badge && (
                    <Chip
                      label={item.badge}
                      size="small"
                      sx={{
                        height: 20,
                        fontSize: 10,
                        fontWeight: 700,
                        bgcolor: "#6366f1",
                        color: "white",
                        borderRadius: 1,
                        ml: 1,
                      }}
                    />
                  )}
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      ))}
    </Box>

    {/* Help & Support - Sticky */}
    <Box sx={{ 
      p: 2.5, 
      display: "flex", 
      alignItems: "center", 
      gap: 2,
      borderTop: `1px solid ${alpha("#fff", 0.08)}`,
      cursor: "pointer",
      transition: "all 0.2s",
      "&:hover": {
        bgcolor: alpha("#6366f1", 0.08),
      }
    }}>
      <SupportIcon sx={{ fontSize: 18, color: "#6366f1" }} />
      <Typography variant="body2" sx={{ color: alpha("#fff", 0.7), fontWeight: 500, fontSize: 12 }}>
        Help & Support
      </Typography>
    </Box>
  </Box>
  );
};

const Sidebar = ({ mobileOpen, onClose }: SidebarProps) => {
  return (
    <Box component="nav" sx={{ width: { md: drawerWidth }, flexShrink: { md: 0 } }}>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            border: "none",
          },
        }}
      >
        <SidebarContent />
      </Drawer>

      {/* Desktop Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            border: "none",
            position: "fixed",
            height: "100vh",
            zIndex: 1100,
            overflowY: "auto",
            overflowX: "hidden",
            "&::-webkit-scrollbar": {
              width: 6,
            },
            "&::-webkit-scrollbar-track": {
              bgcolor: "transparent",
            },
            "&::-webkit-scrollbar-thumb": {
              bgcolor: alpha("#fff", 0.2),
              borderRadius: 3,
              "&:hover": { bgcolor: alpha("#fff", 0.4) },
            },
          },
        }}
        open
      >
        <SidebarContent />
      </Drawer>
    </Box>
  );
};

export default Sidebar;