import { Box } from "@mui/material";
import Header from "./Header";
import Sidebar, { drawerWidth } from "./Sidebar";
import { useState } from "react";

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => setMobileOpen((prev) => !prev);

  return (
    <Box>
      <Header onMenuClick={handleDrawerToggle} />
      <Sidebar mobileOpen={mobileOpen} onClose={handleDrawerToggle} />

      <Box
        component="main"
        sx={{
          minHeight: "100vh",
          ml: { xs: 0, md: `${drawerWidth}px` },
          pt: 8,
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
