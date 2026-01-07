import {
  Box,
  Paper,
  Stack,
  Typography,
  Button,
  Avatar,
  Chip,
  alpha,
} from "@mui/material";
import {
  TrendingUp as TrendingUpIcon,
  PeopleAltOutlined as PeopleIcon,
  ShoppingBagOutlined as ShoppingCartIcon,
  ArrowUpward as ArrowUpIcon,
  ArrowDownward as ArrowDownIcon,
  Receipt as ReceiptIcon,
  CreditCard as CreditCardIcon,
  ErrorOutline as ErrorIcon,
} from "@mui/icons-material";

const StatCard = ({ icon, label, value, trend, isLoss = false }: { icon: React.ReactNode; label: string; value: string; trend: string; isLoss?: boolean }) => {
  const color = isLoss ? "#ef4444" : "#10b981";

  return (
    <Paper
      elevation={0}
      sx={{
        p: 2.5,
        borderRadius: 3,
        background: "linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)",
        position: "relative",
        overflow: "hidden",
        border: "1px solid rgba(99, 102, 241, 0.08)",
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
        boxShadow: "0 2px 8px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(0, 0, 0, 0.05)",
        "&:hover": { 
          transform: "translateY(-4px)",
          boxShadow: "0 12px 24px rgba(99, 102, 241, 0.15), 0 4px 8px rgba(0, 0, 0, 0.08)",
          border: "1px solid rgba(99, 102, 241, 0.15)",
          background: "linear-gradient(135deg, #ffffff 0%, #f0f4ff 100%)",
        },
      }}
    >
      <Stack direction="row" justifyContent="space-between" alignItems="flex-start" mb={2}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 48,
            height: 48,
            borderRadius: 2.5,
            background: `linear-gradient(135deg, ${alpha("#6366f1", 0.25)} 0%, ${alpha("#6366f1", 0.1)} 100%)`,
            color: "#6366f1",
            boxShadow: "0 4px 12px rgba(99, 102, 241, 0.12)",
            fontSize: 24,
          }}
        >
          {icon}
        </Box>
      </Stack>

      <Box>
        <Typography variant="caption" fontWeight={600} color="text.secondary" gutterBottom sx={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 0.8, color: "#6b7280", display: "block", mb: 1 }}>
          {label}
        </Typography>
        <Stack direction="row" spacing={1.2} alignItems="baseline" mt={0.8}>
          <Typography variant="h5" fontWeight={900} sx={{ letterSpacing: -0.8, fontSize: 28, color: "#0f172a" }}>
            {value}
          </Typography>
          <Chip
            size="small"
            icon={isLoss ? <ArrowDownIcon sx={{ fontSize: 14 }} /> : <ArrowUpIcon sx={{ fontSize: 14 }} />}
            label={`${trend}%`}
            sx={{
              bgcolor: alpha(color, 0.12),
              color: color,
              fontWeight: 700,
              height: 24,
              fontSize: "0.75rem",
              border: `1px solid ${alpha(color, 0.2)}`,
              "& .MuiChip-icon": { color: "inherit", fontSize: 14, ml: 0.2 },
            }}
          />
        </Stack>
      </Box>
    </Paper>
  );
};

const Dashboard = () => {
  return (
    <Box sx={{ p: { xs: 2, sm: 2, md: 2 }, bgcolor: "#f5f7fa", minHeight: "100vh" }}>
      {/* Top Header Section */}
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        alignItems={{ xs: "flex-start", sm: "center" }}
        spacing={2}
        sx={{ mb: 3 }}
      >
        <Box>
          <Typography variant="h5" fontWeight={800} sx={{ letterSpacing: -1, fontSize: 22, color: "#0f172a" }}>
            Dashboard
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ fontSize: 13, mt: 0.5 }}>
            Welcome back! Here's your performance overview.
          </Typography>
        </Box>
      </Stack>

      {/* Stats Grid */}
      <Box
        sx={{
          display: "grid",
          gap: 2,
          gridTemplateColumns: {
            xs: "1fr",
            sm: "repeat(2, 1fr)",
            lg: "repeat(3, 1fr)",
          },
          mb: 3,
        }}
      >
        <StatCard 
          icon={<TrendingUpIcon sx={{ fontSize: 20 }} />} 
          label="Total Revenue" 
          value="$24,320" 
          trend="12.5"
          isLoss={false}
        />
        <StatCard 
          icon={<PeopleIcon sx={{ fontSize: 20 }} />} 
          label="Active Users" 
          value="1,248" 
          trend="8.2"
          isLoss={false}
        />
        <StatCard 
          icon={<ShoppingCartIcon sx={{ fontSize: 20 }} />} 
          label="New Orders" 
          value="312" 
          trend="2.4" 
          isLoss={true} 
        />
      </Box>

      {/* Activity Section */}
      <Paper
        elevation={0}
        sx={{
          p: 3,
          borderRadius: 2.5,
          border: "1px solid #e5e7eb",
          background: "#ffffff",
          transition: "all 0.2s",
          "&:hover": {
            boxShadow: "0 8px 20px rgba(0, 0, 0, 0.05)",
          }
        }}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2.5}>
          <Box>
            <Typography variant="subtitle1" fontWeight={700} sx={{ fontSize: 15, color: "#0f172a" }}>
              Recent Transactions
            </Typography>
            <Typography variant="caption" sx={{ fontSize: 11, color: "#9ca3af", mt: 0.3, display: "block" }}>
              Latest activity from your account
            </Typography>
          </Box>
          <Button size="small" sx={{ textTransform: "none", fontWeight: 600, fontSize: 12, color: "#6366f1" }}>
            View All →
          </Button>
        </Stack>

        <Stack spacing={1}>
          {[
            { name: "Draft Invoice", user: "Alex Rivera", amount: "+$450.00", status: "Completed", time: "2h ago", color: "#10b981", icon: <ReceiptIcon sx={{ fontSize: 18 }} /> },
            { name: "Pro Plan Subscription", user: "Sarah Chen", amount: "+$1,200.00", status: "Pending", time: "5h ago", color: "#f59e0b", icon: <CreditCardIcon sx={{ fontSize: 18 }} /> },
            { name: "Refund: Order #442", user: "Mike Ross", amount: "-$120.00", status: "Failed", time: "1d ago", color: "#ef4444", icon: <ErrorIcon sx={{ fontSize: 18 }} /> },
          ].map((item, i) => (
            <Box
              key={i}
              sx={{
                p: 2,
                display: "flex",
                alignItems: "center",
                borderRadius: 2,
                transition: "all 0.2s cubic-bezier(0.4, 0, 0.2, 1)",
                background: i === 0 ? "linear-gradient(135deg, #f0f9ff 0%, #f5f3ff 100%)" : "transparent",
                border: "1px solid",
                borderColor: i === 0 ? "#dbeafe" : "transparent",
                "&:hover": { 
                  bgcolor: alpha("#6366f1", 0.04),
                  borderColor: i === 0 ? "#bfdbfe" : "transparent",
                },
              }}
            >
              <Avatar sx={{ 
                bgcolor: alpha(item.color, 0.15), 
                color: item.color, 
                fontWeight: 700, 
                mr: 2.5, 
                width: 40, 
                height: 40,
                fontSize: 13,
              }}>
                <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", color: item.color }}>
                  {item.icon}
                </Box>
              </Avatar>
              <Box sx={{ flex: 1 }}>
                <Typography variant="subtitle2" fontWeight={700} sx={{ fontSize: 13, color: "#0f172a" }}>
                  {item.name}
                </Typography>
                <Typography variant="caption" sx={{ fontSize: 12, color: "#6b7280" }}>
                  {item.user} • {item.time}
                </Typography>
              </Box>
              <Box textAlign="right">
                <Typography variant="subtitle2" fontWeight={700} sx={{ fontSize: 14, color: item.amount.startsWith("-") ? "#ef4444" : "#10b981" }}>
                  {item.amount}
                </Typography>
                <Chip 
                  label={item.status}
                  size="small"
                  sx={{ 
                    height: 20, 
                    fontSize: 10,
                    fontWeight: 600,
                    marginTop: "4px",
                    bgcolor: item.status === "Completed" ? alpha("#10b981", 0.12) : item.status === "Pending" ? alpha("#f59e0b", 0.12) : alpha("#ef4444", 0.12),
                    color: item.status === "Completed" ? "#10b981" : item.status === "Pending" ? "#f59e0b" : "#ef4444",
                  }}
                />
              </Box>
            </Box>
          ))}
        </Stack>
      </Paper>
    </Box>
  );
};

export default Dashboard;