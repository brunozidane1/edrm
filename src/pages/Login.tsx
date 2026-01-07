import { useState } from "react";
import {
  Box,
  Button,
  Card,
  IconButton,
  InputAdornment,
  Link,
  TextField,
  Typography,
  Divider,
  Stack,
  alpha,
  useTheme,
} from "@mui/material";
import {
  EmailOutlined as EmailIcon,
  LockOutlined as LockIcon,
  VisibilityOutlined as Visibility,
  VisibilityOffOutlined as VisibilityOff,
  Google as GoogleIcon,
  GitHub as GitHubIcon,
  VerifiedUserOutlined as SecurityIcon,
  AutoGraphOutlined as InsightsIcon,
  RocketLaunchOutlined as SpeedIcon,
} from "@mui/icons-material";

const LoginRedesign = () => {
  const [showPassword, setShowPassword] = useState(false);
  const theme = useTheme();

  // Custom palette for this specific design
  const colors = {
    primary: "#6366f1", // Indigo
    surface: theme.palette.mode === "light" ? "#ffffff" : "#0f172a",
    textSecondary: "#64748b",
  };

  const textFieldStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "8px",
      backgroundColor: alpha(colors.primary, 0.02),
      transition: "all 0.2s ease-in-out",
      "&:hover": {
        backgroundColor: alpha(colors.primary, 0.04),
      },
      "&.Mui-focused": {
        backgroundColor: "transparent",
      },
    },
    "& .MuiInputBase-input": {
      fontSize: 14,
      py: 1.2,
    },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: { xs: 2, sm: 3 },
        background: `radial-gradient(at 0% 0%, ${alpha(colors.primary, 0.15)} 0, transparent 40%), 
                     radial-gradient(at 100% 100%, ${alpha(colors.primary, 0.1)} 0, transparent 40%),
                     ${theme.palette.mode === "light" ? "#f8fafc" : "#020617"}`,
      }}
    >
      <Card
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 1000,
          borderRadius: 6,
          display: "flex",
          overflow: "hidden",
          backdropFilter: "blur(20px)",
          backgroundColor: alpha(colors.surface, 0.8),
          border: "1px solid",
          borderColor: alpha(colors.primary, 0.1),
          boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)",
        }}
      >
        {/* Left Panel: Brand & Marketing */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            flexDirection: "column",
            width: "45%",
            p: 6,
            background: `linear-gradient(135deg, #1e293b 0%, #0f172a 100%)`,
            color: "white",
            position: "relative",
          }}
        >
          {/* Logo */}
          <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: -1, mb: 8 }}>
            EDRM<Box component="span" sx={{ color: colors.primary }}>.</Box>
          </Typography>

          <Box sx={{ my: "auto" }}>
            <Typography variant="h3" sx={{ fontWeight: 800, mb: 2, lineHeight: 1.1, letterSpacing: -1 }}>
              Scale your <br />
              <Box component="span" sx={{ color: colors.primary }}>business</Box> faster.
            </Typography>
            <Typography variant="body1" sx={{ color: "slate.400", mb: 4, opacity: 0.7 }}>
              The all-in-one platform for modern enterprise resource management.
            </Typography>

            <Stack spacing={3}>
              {[
                { icon: <SecurityIcon />, title: "Enterprise Security", desc: "Military-grade encryption" },
                { icon: <InsightsIcon />, title: "Real-time Insights", desc: "Advanced data visualization" },
                { icon: <SpeedIcon />, title: "High Performance", desc: "Optimized for speed" },
              ].map((item, i) => (
                <Stack key={i} direction="row" spacing={2} alignItems="center">
                  <Box sx={{ 
                    p: 1, borderRadius: 2, bgcolor: alpha(colors.primary, 0.2), color: colors.primary,
                    display: "flex", alignItems: "center" 
                  }}>
                    {item.icon}
                  </Box>
                  <Box>
                    <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{item.title}</Typography>
                    <Typography variant="caption" sx={{ opacity: 0.6 }}>{item.desc}</Typography>
                  </Box>
                </Stack>
              ))}
            </Stack>
          </Box>

          <Typography variant="caption" sx={{ opacity: 0.5, mt: 4 }}>
            © {new Date().getFullYear()} EDRM Global Systems.
          </Typography>
        </Box>

        {/* Right Panel: Form */}
        <Box sx={{ flex: 1, p: { xs: 3, sm: 6, md: 8 } }}>
          <Box mb={4}>
            <Typography variant="h4" sx={{ fontWeight: 800, letterSpacing: -1, mb: 1 }}>
              Sign In
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Enter your credentials to access your account.
            </Typography>
          </Box>

          {/* Social Buttons */}
          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} mb={3}>
            <Button
              fullWidth
              size="small"
              variant="outlined"
              startIcon={<GoogleIcon fontSize="small" />}
              sx={{ 
                borderRadius: "8px", py: 0.9, px: 1.5, textTransform: "none", fontWeight: 600, fontSize: 13,
                borderColor: "divider", color: "text.primary"
              }}
            >
              Google
            </Button>
            <Button
              fullWidth
              size="small"
              variant="outlined"
              startIcon={<GitHubIcon fontSize="small" />}
              sx={{ 
                borderRadius: "8px", py: 0.9, px: 1.5, textTransform: "none", fontWeight: 600, fontSize: 13,
                borderColor: "divider", color: "text.primary"
              }}
            >
              GitHub
            </Button>
          </Stack>

          <Divider sx={{ mb: 3 }}>
            <Typography variant="caption" sx={{ color: "text.secondary", px: 2, fontWeight: 600, fontSize: 11 }}>
              OR WITH EMAIL
            </Typography>
          </Divider>

          <Stack spacing={2}>
            <TextField
              fullWidth
              size="small"
              label="Email Address"
              placeholder="name@company.com"
              sx={textFieldStyle}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon sx={{ color: "text.disabled", fontSize: 18 }} />
                  </InputAdornment>
                ),
              }}
            />

            <Box>
              <TextField
                fullWidth
                size="small"
                label="Password"
                type={showPassword ? "text" : "password"}
                sx={textFieldStyle}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon sx={{ color: "text.disabled", fontSize: 18 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" size="small">
                        {showPassword ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
              />
              <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}>
                <Link href="#" underline="hover" sx={{ fontSize: 13, fontWeight: 600, color: colors.primary }}>
                  Forgot password?
                </Link>
              </Box>
            </Box>

            <Button
              fullWidth
              size="small"
              variant="contained"
              disableElevation
              sx={{
                py: 1.2,
                borderRadius: "8px",
                textTransform: "none",
                fontWeight: 700,
                fontSize: 14,
                background: "linear-gradient(135deg, #1e293b 0%, #0f172a 100%)",
                color: "#ffffff",
                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
                "&:hover": { 
                  transform: "translateY(-2px)",
                  boxShadow: "0 8px 20px rgba(15, 23, 42, 0.3)",
                },
              }}
            >
              Sign In
            </Button>

            <Typography variant="body2" align="center" color="text.secondary" sx={{ mt: 2 }}>
              Don't have an account?{" "}
              <Link href="#" underline="hover" sx={{ fontWeight: 700, color: colors.primary }}>
                Create one now
              </Link>
            </Typography>
          </Stack>
        </Box>
      </Card>
    </Box>
  );
};

export default LoginRedesign;