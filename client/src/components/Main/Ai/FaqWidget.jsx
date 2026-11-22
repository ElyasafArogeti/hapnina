import { useState, useRef, useEffect } from "react";
import {
  Box,
  Paper,
  TextField,
  IconButton,
  Typography,
  Chip,
  Zoom,
  Grow,
  Tooltip,
  Fade,
} from "@mui/material";
import SmartToyIcon from "@mui/icons-material/SmartToyRounded";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesomeRounded";
import CloseIcon from "@mui/icons-material/CloseRounded";
import SendIcon from "@mui/icons-material/SendRounded";
import PhoneIcon from "@mui/icons-material/PhoneInTalkRounded";
import ErrorOutlineIcon from "@mui/icons-material/ErrorOutlineRounded";
import VerifiedIcon from "@mui/icons-material/VerifiedUserRounded";
import ScheduleIcon from "@mui/icons-material/ScheduleRounded";
import InventoryIcon from "@mui/icons-material/CategoryRounded";
import LocalShippingIcon from "@mui/icons-material/LocalShippingRounded";
import EditNoteIcon from "@mui/icons-material/EditRounded";
import EventAvailableIcon from "@mui/icons-material/EventAvailableRounded";
import EcoIcon from "@mui/icons-material/LocalFloristRounded";
import SellIcon from "@mui/icons-material/LocalOfferRounded";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenuRounded";
import ShoppingBasketIcon from "@mui/icons-material/ShoppingBasketRounded";
import GroupsIcon from "@mui/icons-material/PeopleRounded";
import DiamondIcon from "@mui/icons-material/StarRounded";
import { faqs, greeting, PHONE } from "./faqData";
import { respond, thinkingTime, THINKING_STEPS } from "./faqBrain";

/* ---------- עיצוב: שחור + זהב ---------- */
const GOLD = "#d4af37";
const GOLD_LIGHT = "#f1d98a";
const GOLD_DARK = "#a67c00";
const BLACK = "#0b0b0c";
const PANEL = "#1b1812";
const TEXT = "#f4ebd0";
const MUTED = "#a99c78";
const GOLD_GRADIENT = `linear-gradient(135deg, ${GOLD_LIGHT} 0%, ${GOLD} 45%, ${GOLD_DARK} 100%)`;
const GOLD_BORDER = "rgba(212,175,55,0.35)";

/* כדי שהפונט יראה יוקרתי, הוסף ב-index.html:
   <link href="https://fonts.googleapis.com/css2?family=Heebo:wght@300;400;500;700&family=Frank+Ruhl+Libre:wght@500;700&display=swap" rel="stylesheet">
   אם לא תוסיף – יוצג פונט ברירת מחדל יפה ולא תהיה שום תקלה. */
const BODY_FONT = '"Heebo", "Assistant", "Segoe UI", Arial, sans-serif';
const TITLE_FONT = '"Frank Ruhl Libre", "Heebo", Georgia, serif';

/* ---------- מרווחים בטלפון (אפשר לשחק עם המספרים) ---------- */
const MOBILE_BOTTOM = 84; // מרווח מהקצה התחתון, בשביל כפתורי הנגישות
const MOBILE_SIDE = 16; // מרווח מהצד שמאל
const MOBILE_RIGHT_GAP = 64; // כמה מקום להשאיר מימין (לכפתורי נגישות)

const CHIP_ICONS = {
  "1": ErrorOutlineIcon,
  "2": VerifiedIcon,
  "3": ScheduleIcon,
  "4": InventoryIcon,
  "5": LocalShippingIcon,
  "6": EditNoteIcon,
  "7": EventAvailableIcon,
  "8": EcoIcon,
  "9": SellIcon,
  "10": RestaurantMenuIcon,
  "11": ShoppingBasketIcon,
  "12": GroupsIcon,
  "13": DiamondIcon,
};

/* ---------- כפתור צף: רובוט מרחף ---------- */
function RobotLauncher({ onClick }) {
  const [hint, setHint] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setHint(true), 3000);
    const t2 = setTimeout(() => setHint(false), 12000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <Box
      sx={{
        position: "fixed",
        bottom: { xs: MOBILE_BOTTOM, sm: 20 },
        left: { xs: MOBILE_SIDE, sm: 20 },
        zIndex: 1300,
        display: "flex",
        alignItems: "center",
        gap: 1,
        direction: "rtl",
        fontFamily: BODY_FONT,
      }}
    >
      <Box
        component="button"
        onClick={onClick}
        aria-label="פתח את עוזרת ה-AI"
        sx={{
          position: "relative",
          width: 68,
          height: 68,
          borderRadius: "50%",
          cursor: "pointer",
          color: GOLD_LIGHT,
          background: `radial-gradient(circle at 30% 25%, #2a2518, ${BLACK} 70%)`,
          border: `2px solid ${GOLD}`,
          boxShadow: `0 8px 28px rgba(0,0,0,0.55), 0 0 18px rgba(212,175,55,0.45)`,
          animation: "floaty 3s ease-in-out infinite",
          display: "grid",
          placeItems: "center",
          "&::before": {
            content: '""',
            position: "absolute",
            inset: -2,
            borderRadius: "50%",
            border: `2px solid ${GOLD}`,
            animation: "pulse 2.4s ease-out infinite",
          },
          "&:hover": { transform: "scale(1.07)" },
          "@keyframes floaty": {
            "0%, 100%": { transform: "translateY(0)" },
            "50%": { transform: "translateY(-8px)" },
          },
          "@keyframes pulse": {
            "0%": { transform: "scale(1)", opacity: 0.7 },
            "100%": { transform: "scale(1.5)", opacity: 0 },
          },
        }}
      >
        <SmartToyIcon sx={{ fontSize: 38 }} />
        <Box
          sx={{
            position: "absolute",
            top: -5,
            right: -5,
            background: GOLD_GRADIENT,
            color: BLACK,
            borderRadius: "50%",
            width: 24,
            height: 24,
            display: "grid",
            placeItems: "center",
            boxShadow: "0 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          <AutoAwesomeIcon sx={{ fontSize: 15 }} />
        </Box>
      </Box>

      <Fade in={hint}>
        <Paper
          elevation={6}
          onClick={onClick}
          sx={{
            px: 2,
            py: 1,
            borderRadius: 3,
            cursor: "pointer",
            fontSize: 14,
            fontWeight: 500,
            fontFamily: BODY_FONT,
            color: GOLD_LIGHT,
            bgcolor: BLACK,
            border: `1px solid ${GOLD_BORDER}`,
            display: { xs: "none", sm: "block" },
          }}
        >
          שלום! אפשר לעזור? ✨
        </Paper>
      </Fade>
    </Box>
  );
}

/* ---------- אנימציית "חושבת" עם שלבים ---------- */
function Thinking({ step }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.2, px: 1.8, py: 1.2 }}>
      <Box sx={{ display: "flex", gap: 0.5 }}>
        {[0, 1, 2].map((i) => (
          <Box
            key={i}
            sx={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              bgcolor: GOLD,
              animation: "blink 1.2s infinite",
              animationDelay: `${i * 0.2}s`,
              "@keyframes blink": {
                "0%, 80%, 100%": { opacity: 0.3, transform: "scale(0.8)" },
                "40%": { opacity: 1, transform: "scale(1)" },
              },
            }}
          />
        ))}
      </Box>
      <Typography variant="caption" sx={{ color: MUTED, fontFamily: BODY_FONT }}>
        {THINKING_STEPS[step]}
      </Typography>
    </Box>
  );
}

export default function FaqWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [step, setStep] = useState(0);
  const [messages, setMessages] = useState([{ from: "bot", text: greeting }]);
  const ctxRef = useRef({}); // זיכרון השיחה (על מה דיברנו)
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, step, open]);

  // מחליף את הודעת ה"חושבת" כל ~1 שנייה
  useEffect(() => {
    if (!typing) return;
    setStep(0);
    const id = setInterval(() => setStep((s) => Math.min(s + 1, THINKING_STEPS.length - 1)), 1000);
    return () => clearInterval(id);
  }, [typing]);

  const ask = (text) => {
    if (!text.trim() || typing) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setTyping(true);

    const result = respond(text, ctxRef.current);
    ctxRef.current = { topic: result.topic, event: result.event || ctxRef.current.event };

    setTimeout(() => {
      setMessages((m) => [
        ...m,
        { from: "bot", text: result.answer, suggestions: result.suggestions },
      ]);
      setTyping(false);
    }, thinkingTime(result.answer));
  };

  const lastIndex = messages.length - 1;

  return (
    <>
      <Zoom in={!open}>
        <Box>{!open && <RobotLauncher onClick={() => setOpen(true)} />}</Box>
      </Zoom>

      <Grow in={open} style={{ transformOrigin: "bottom left" }}>
        <Paper
          elevation={12}
          dir="rtl"
          sx={{
            position: "fixed",
            bottom: { xs: MOBILE_BOTTOM, sm: 20 },
            left: { xs: MOBILE_SIDE, sm: 20 },
            width: { xs: `calc(100vw - ${MOBILE_SIDE + MOBILE_RIGHT_GAP}px)`, sm: 380 },
            height: { xs: "min(72dvh, 560px)", sm: 580 },
            maxHeight: {
              xs: `calc(100dvh - ${MOBILE_BOTTOM + 24}px)`,
              sm: "calc(100vh - 40px)",
            },
            display: open ? "flex" : "none",
            flexDirection: "column",
            borderRadius: 4,
            overflow: "hidden",
            zIndex: 1300,
            bgcolor: BLACK,
            fontFamily: BODY_FONT,
            border: `1px solid ${GOLD_BORDER}`,
            boxShadow: "0 24px 70px rgba(0,0,0,0.65), 0 0 30px rgba(212,175,55,0.12)",
          }}
        >
          {/* כותרת */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              p: 2,
              background: `linear-gradient(135deg, ${BLACK}, #1d1910)`,
              borderBottom: `1px solid ${GOLD_BORDER}`,
            }}
          >
            <Box
              sx={{
                width: 46,
                height: 46,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
                flexShrink: 0,
                color: GOLD_LIGHT,
                background: `radial-gradient(circle at 30% 25%, #2a2518, ${BLACK} 70%)`,
                border: `1.5px solid ${GOLD}`,
                boxShadow: "0 0 14px rgba(212,175,55,0.35)",
              }}
            >
              <SmartToyIcon />
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                sx={{
                  fontFamily: TITLE_FONT,
                  fontWeight: 700,
                  fontSize: 19,
                  letterSpacing: 0.3,
                  background: GOLD_GRADIENT,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  lineHeight: 1.2,
                }}
              >
                קייטרינג הפנינה
              </Typography>
              <Box sx={{ display: "flex", alignItems: "center", gap: 0.8, mt: 0.3 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    bgcolor: "#4ade80",
                    boxShadow: "0 0 8px #4ade80",
                  }}
                />
                <Typography variant="caption" sx={{ color: MUTED, fontFamily: BODY_FONT }}>
                  העוזרת הדיגיטלית שלך · זמינה עכשיו
                </Typography>
              </Box>
            </Box>
            <Tooltip title="התקשרו אלינו">
              <IconButton
                component="a"
                href={`tel:${PHONE.trim().replace(/-/g, "")}`}
                size="small"
                sx={{
                  color: GOLD_LIGHT,
                  border: `1px solid ${GOLD_BORDER}`,
                  "&:hover": { bgcolor: "rgba(212,175,55,0.12)" },
                }}
              >
                <PhoneIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <IconButton
              onClick={() => setOpen(false)}
              size="small"
              sx={{
                color: GOLD_LIGHT,
                border: `1px solid ${GOLD_BORDER}`,
                "&:hover": { bgcolor: "rgba(212,175,55,0.12)" },
              }}
              aria-label="סגור"
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </Box>

          {/* הודעות */}
          <Box
            sx={{
              flex: 1,
              overflowY: "auto",
              p: 2,
              background: `radial-gradient(circle at 50% 0%, #1f1b11 0%, #0f0e0b 70%)`,
              display: "flex",
              flexDirection: "column",
              gap: 1.4,
              "&::-webkit-scrollbar": { width: 6 },
              "&::-webkit-scrollbar-thumb": { background: "rgba(212,175,55,0.3)", borderRadius: 3 },
            }}
          >
            {messages.map((m, i) => {
              const isUser = m.from === "user";
              return (
                <Box
                  key={i}
                  sx={{
                    alignSelf: isUser ? "flex-start" : "flex-end",
                    maxWidth: "88%",
                  }}
                >
                  <Typography
                    component="div"
                    sx={{
                      whiteSpace: "pre-line",
                      fontFamily: BODY_FONT,
                      fontSize: 15,
                      fontWeight: 400,
                      lineHeight: 1.75,
                      letterSpacing: 0.1,
                      px: 2,
                      py: 1.3,
                      borderRadius: isUser ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
                      ...(isUser
                        ? {
                            background: GOLD_GRADIENT,
                            color: "#1a1405",
                            fontWeight: 500,
                            boxShadow: "0 4px 14px rgba(212,175,55,0.25)",
                          }
                        : {
                            bgcolor: PANEL,
                            color: TEXT,
                            border: `1px solid ${GOLD_BORDER}`,
                            boxShadow: "0 4px 14px rgba(0,0,0,0.35)",
                          }),
                    }}
                  >
                    {m.text}
                  </Typography>

                  {/* הצעות המשך מהבוט */}
                  {!isUser && i === lastIndex && !typing && m.suggestions?.length > 0 && (
                    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.8, mt: 1.2 }}>
                      {m.suggestions.map((s) => (
                        <Chip
                          key={s}
                          label={s}
                          size="small"
                          onClick={() => ask(s)}
                          sx={{
                            bgcolor: "rgba(212,175,55,0.12)",
                            color: GOLD_LIGHT,
                            fontFamily: BODY_FONT,
                            fontWeight: 500,
                            border: `1px solid ${GOLD_BORDER}`,
                            "&:hover": { bgcolor: "rgba(212,175,55,0.28)" },
                          }}
                        />
                      ))}
                    </Box>
                  )}
                </Box>
              );
            })}
            {typing && (
              <Box
                sx={{
                  alignSelf: "flex-end",
                  bgcolor: PANEL,
                  border: `1px solid ${GOLD_BORDER}`,
                  borderRadius: "18px 18px 18px 4px",
                }}
              >
                <Thinking step={step} />
              </Box>
            )}
            <div ref={bottomRef} />
          </Box>

          {/* שאלות מהירות - גלילה אופקית */}
          <Box
            sx={{
              display: "flex",
              gap: 0.9,
              overflowX: "auto",
              px: 1.5,
              py: 1.1,
              bgcolor: BLACK,
              borderTop: `1px solid ${GOLD_BORDER}`,
              "&::-webkit-scrollbar": { display: "none" },
              scrollbarWidth: "none",
            }}
          >
            {faqs
              .filter((f) => f.quick !== false)
              .map((f) => {
                const Icon = CHIP_ICONS[f.id];
                return (
                  <Chip
                    key={f.id}
                    label={f.label}
                    icon={Icon ? <Icon sx={{ fontSize: 17 }} /> : undefined}
                    onClick={() => ask(f.question)}
                    variant="outlined"
                    sx={{
                      flexShrink: 0,
                      borderColor: GOLD_BORDER,
                      color: GOLD_LIGHT,
                      fontFamily: BODY_FONT,
                      fontWeight: 500,
                      "& .MuiChip-icon": { color: GOLD, marginInlineStart: "8px", marginInlineEnd: "-4px" },
                      "&:hover": { bgcolor: "rgba(212,175,55,0.15)", borderColor: GOLD },
                    }}
                  />
                );
              })}
          </Box>

          {/* שורת כתיבה */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              p: 1.5,
              bgcolor: BLACK,
              borderTop: `1px solid rgba(212,175,55,0.15)`,
            }}
          >
            <TextField
              fullWidth
              size="small"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && ask(input)}
              placeholder="כתבו שאלה..."
              InputProps={{
                sx: {
                  borderRadius: 6,
                  bgcolor: PANEL,
                  color: TEXT,
                  fontFamily: BODY_FONT,
                  border: `1px solid ${GOLD_BORDER}`,
                  "&.Mui-focused": { borderColor: GOLD, boxShadow: "0 0 0 2px rgba(212,175,55,0.18)" },
                  "& input::placeholder": { color: MUTED, opacity: 1 },
                },
              }}
              sx={{ "& fieldset": { border: "none" } }}
            />
            <IconButton
              onClick={() => ask(input)}
              disabled={typing}
              sx={{
                color: "#1a1405",
                background: GOLD_GRADIENT,
                "&:hover": { filter: "brightness(1.08)" },
                "&.Mui-disabled": { background: "#3a3320", color: "#7a6d48" },
                "& svg": { transform: "scaleX(-1)" },
              }}
              aria-label="שלח"
            >
              <SendIcon />
            </IconButton>
          </Box>
        </Paper>
      </Grow>
    </>
  );
}