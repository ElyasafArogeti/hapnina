import React, { useState, useEffect } from "react";
import axiosInstance from "../axiosInstance";
import {
  Box,
  Button,
  Typography,
  TextField,
  InputAdornment,
  Alert,
  CircularProgress,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import NavbarHome from "./NavbarHome";
import {
  PersonOutline,
  LockOutlined,
  PhoneOutlined,
  DiamondOutlined,
} from "@mui/icons-material";

const PersonalAreaLogin = () => {
  const navigate = useNavigate();

  const [userName, setUserName] = useState("");
  const [secret, setSecret] = useState(""); // טלפון ללקוח / סיסמה למנהל
  const [managerMode, setManagerMode] = useState(false);
  const [errors, setErrors] = useState({ userName: "", secret: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const gold = "#D6B56D";
  const darkGold = "#B18A42";

  // אם יש טוקן מנהל תקף - ממשיכים ישר למערכת
  useEffect(() => {
    const checkToken = async () => {
      const token = localStorage.getItem("authToken");
      if (token && token.split(".").length === 3) {
        try {
          const response = await axiosInstance.post(
            "/api/verifyToken",
            {},
            { headers: { Authorization: `Bearer ${token}` } }
          );
          if (response.data.user.role === "manager") navigate("/SystemManagerHome");
        } catch (err) {
          console.error("שגיאה באימות טוקן:", err.message);
          localStorage.removeItem("authToken");
        }
      } else {
        localStorage.removeItem("authToken");
      }
    };
    checkToken();
  }, [navigate]);

  const handleLogin = async () => {
    setError("");
    const e = { userName: "", secret: "" };

    if (!userName.trim()) e.userName = "נא להזין שם";

    const phoneDigits = secret.replace(/\D/g, "");
    if (managerMode) {
      if (!secret) e.secret = "הסיסמה לא יכולה להיות ריקה";
    } else if (phoneDigits.length < 9 || phoneDigits.length > 10) {
      e.secret = "נא להזין מספר טלפון תקין";
    }

    setErrors(e);
    if (e.userName || e.secret) return;

    setLoading(true);
    try {
      const payload = managerMode
        ? { userName: userName.trim(), password: secret }
        : { userName: userName.trim(), phone: phoneDigits };

      const response = await axiosInstance.post("/api/login", payload);
      const { token, role } = response.data;
      localStorage.setItem("authToken", token);

      if (role === "manager") {
        navigate("/SystemManagerHome");
      } else {
        const ordersResponse = await axiosInstance.get("/api/OrderPersonalArea", {
          headers: { Authorization: `Bearer ${token}` },
        });
        navigate("/PersonalArea", {
          state: { orders: ordersResponse.data, userName },
        });
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
          "לא נמצאה הזמנה עבור הפרטים שהוזנו."
      );
      console.error("Login error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      borderRadius: "12px",
      backgroundColor: "#FAFAFA",
      "& fieldset": { borderColor: "#D6D6D6" },
      "&:hover fieldset": { borderColor: darkGold },
      "&.Mui-focused fieldset": { borderColor: darkGold, borderWidth: "2px" },
    },
    "& .MuiInputLabel-root.Mui-focused": { color: darkGold },
  };

  const goldButtonStyle = {
    background: `linear-gradient(135deg, ${gold}, ${darkGold})`,
    color: "#17130B",
    fontWeight: "bold",
    fontSize: "16px",
    borderRadius: "12px",
    py: 1.7,
    letterSpacing: 0.4,
    boxShadow: "0 5px 15px rgba(214,181,109,0.2)",
    "&:hover": {
      background: "linear-gradient(135deg, #E7C984, #C49A4C)",
      boxShadow: "0 7px 20px rgba(214,181,109,0.35)",
    },
    "&:disabled": { background: "#A8956E", color: "#555" },
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#090909",
        overflowX: "hidden",
        position: "relative",
        "&::before": {
          content: '""',
          position: "fixed",
          width: "600px",
          height: "600px",
          borderRadius: "50%",
          background: "rgba(214,181,109,0.07)",
          filter: "blur(130px)",
          top: "-250px",
          right: "-150px",
          pointerEvents: "none",
        },
        "&::after": {
          content: '""',
          position: "fixed",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "rgba(214,181,109,0.05)",
          filter: "blur(120px)",
          bottom: "-250px",
          left: "-150px",
          pointerEvents: "none",
        },
      }}
    >
      <NavbarHome />
      <br /> <br /> <br /> <br />

      <Box
        dir="rtl"
        sx={{
          minHeight: { xs: "auto", md: "calc(100vh - 80px)" },
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
          zIndex: 1,
          px: { xs: 2, sm: 4 },
          py: { xs: 4, md: 6 },
        }}
      >
        <Box sx={{ width: "100%", maxWidth: 530 }}>
          <Paper
            elevation={0}
            sx={{
              overflow: "hidden",
              borderRadius: { xs: "20px", md: "27px" },
              background: "#FDFCF9",
              border: "1px solid rgba(214,181,109,0.7)",
              boxShadow:
                "0 25px 90px rgba(0,0,0,0.55), 0 0 40px rgba(214,181,109,0.07)",
            }}
          >
            {/* כותרת הכרטיס */}
            <Box
              sx={{
                background: "linear-gradient(135deg, #171717 0%, #29251D 100%)",
                py: { xs: 3, md: 4 },
                px: 3,
                textAlign: "center",
                borderBottom: `2px solid ${gold}`,
              }}
            >
              <Box
                sx={{
                  width: 58,
                  height: 58,
                  borderRadius: "18px",
                  border: "1px solid rgba(214,181,109,0.5)",
                  background: "rgba(214,181,109,0.1)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  mx: "auto",
                  mb: 2,
                }}
              >
                <DiamondOutlined sx={{ color: gold, fontSize: 34 }} />
              </Box>
              <Typography sx={{ color: "#fff", fontSize: { xs: 25, md: 29 }, fontWeight: 800, mb: 1 }}>
                האזור האישי שלי
              </Typography>
              <Typography sx={{ color: gold, fontSize: 13, letterSpacing: 0.5 }}>
                ברוכים הבאים למרחב האישי שלכם
              </Typography>
            </Box>

            <Box sx={{ p: { xs: 2.5, sm: 3.5, md: 4 } }}>
              <Typography variant="h5" fontWeight={800} textAlign="center" color="#202020" mb={1}>
                {managerMode ? "כניסת מנהל" : "כניסה לחשבון"}
              </Typography>
              <Typography textAlign="center" color="#888" fontSize={13} mb={3}>
                {managerMode
                  ? "הזינו שם משתמש וסיסמה"
                  : "הזינו את שמכם ואת מספר הטלפון שאיתו ביצעתם את ההזמנה"}
              </Typography>

              <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5, mb: 2.5 }}>
                <TextField
                  label={managerMode ? "שם משתמש" : "שם"}
                  fullWidth
                  value={userName}
                  error={Boolean(errors.userName)}
                  helperText={errors.userName}
                  onChange={(e) => setUserName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  sx={inputStyle}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PersonOutline sx={{ color: darkGold }} />
                      </InputAdornment>
                    ),
                  }}
                />

                <TextField
                  label={managerMode ? "סיסמה" : "מספר טלפון"}
                  type={managerMode ? "password" : "tel"}
                  fullWidth
                  value={secret}
                  error={Boolean(errors.secret)}
                  helperText={errors.secret}
                  onChange={(e) => setSecret(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleLogin()}
                  sx={inputStyle}
                  inputProps={managerMode ? {} : { inputMode: "tel" }}
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        {managerMode ? (
                          <LockOutlined sx={{ color: darkGold }} />
                        ) : (
                          <PhoneOutlined sx={{ color: darkGold }} />
                        )}
                      </InputAdornment>
                    ),
                  }}
                />
              </Box>

              {error && (
                <Alert severity="error" sx={{ mb: 2 }}>
                  {error}
                </Alert>
              )}

              <Button
                variant="contained"
                fullWidth
                onClick={handleLogin}
                disabled={loading}
                sx={goldButtonStyle}
              >
                כניסה לאזור האישי
              </Button>

              <Box sx={{ textAlign: "center", mt: 2.5 }}>
                <Typography
                  onClick={() => {
                    setManagerMode(!managerMode);
                    setSecret("");
                    setError("");
                    setErrors({ userName: "", secret: "" });
                  }}
                  sx={{
                    cursor: "pointer",
                    display: "inline-block",
                    color: "#999",
                    fontSize: 12,
                    "&:hover": { color: darkGold, textDecoration: "underline" },
                  }}
                >
                  {managerMode ? "חזרה לכניסת לקוחות" : "כניסת מנהל"}
                </Typography>
              </Box>
            </Box>

            {/* FOOTER */}
            <Box sx={{ background: "#171717", borderTop: `1px solid ${gold}`, py: 2, textAlign: "center" }}>
              <Typography sx={{ color: gold, fontSize: 12, letterSpacing: 0.5 }}>
                PREMIUM PERSONAL AREA
              </Typography>
              <Typography sx={{ color: "#888", fontSize: 11, mt: 0.5 }}>
                שירות אישי | חוויית משתמש יוקרתית
              </Typography>
            </Box>
          </Paper>
        </Box>
      </Box>

      {/* LOADING */}
      {loading && (
        <Box
          sx={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            backgroundColor: "rgba(0,0,0,0.68)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            backdropFilter: "blur(4px)",
          }}
        >
          <Box sx={{ background: "#191919", border: `1px solid ${gold}`, borderRadius: 4, p: 4, textAlign: "center" }}>
            <CircularProgress sx={{ color: gold }} size={48} />
            <Typography sx={{ color: gold, mt: 2, fontSize: 13 }}>אנא המתינו...</Typography>
          </Box>
        </Box>
      )}
    </Box>
  );
};

export default PersonalAreaLogin;