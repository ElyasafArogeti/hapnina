import { useEffect, useState } from "react";
import { apiFetch } from "../../api";
import { Box, Typography, Container, Button, Snackbar, Alert, LinearProgress, TextField, Dialog, IconButton, useMediaQuery } from "@mui/material";
import NavbarHome from "../NavbarHome";
import Footer from "../Footer";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { PACKAGES } from "../Offers/Packages";
import Confetti from "react-confetti";
import defaultDishImage from "../../../assets/imgs/imgdifolt.png"; // <-- בדוק שהנתיב נכון לפי מיקום הקובץ אצלך
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";
import ZoomInIcon from "@mui/icons-material/ZoomIn";
import RoomServiceOutlinedIcon from "@mui/icons-material/RoomServiceOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import RestaurantOutlinedIcon from "@mui/icons-material/RestaurantOutlined";
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import GroupsOutlinedIcon from "@mui/icons-material/GroupsOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PhoneIcon from "@mui/icons-material/Phone";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";


import { dishes as DISH_IMAGE_LIST } from "../MainCourse";


// ============================================================
// דף גנרי לתצוגת תפריטי חבילות (בר מצווה, ברית, אזכרה ועוד)
// פתיח עם תמונה ← שלבים (קטגוריה בכל שלב) ← סיכום הזמנה ושליחה
// ============================================================

// ===== הגדרות כלליות =====
const DEFAULT_MIN_GUESTS = 60;                      // מינימום מנות / מוזמנים כברירת מחדל (כרטיס חבילה יכול לשנות עם minGuests)
const FISH_EVENTS = ["אזכר", "הזכר"];               // אירועים שבהם מוסיפים גם דגים (מכסה: אזכרה, אזכרות, הזכרה)
const isFishName = (n) => /דג|מושט|סלמון|לברק|פורל|אמנון|טונה/.test(n || ""); // זיהוי מנת דג לפי השם

// true = חובה למלא את מלוא הכמות של כל קטגוריה (למשל 8 סלטים) לפני שמתקדמים/שולחים.
// false = מספיק לבחור לפחות מנה אחת בכל קטגוריה (ההתנהגות הישנה).
const REQUIRE_FULL_SELECTION = true;


const STEP_IMAGES = {
  intro: "",
  salads: "https://res.cloudinary.com/dhkegagjk/image/upload/v1795350539/%D7%9E%D7%96%D7%A0%D7%95%D7%9F_%D7%A1%D7%9C%D7%98%D7%99%D7%9D_%D7%99%D7%9D_%D7%AA%D7%99%D7%9B%D7%95%D7%A0%D7%99_%D7%A2%D7%A9%D7%99%D7%A8_r6ds54.png", // תמונת סלטים
  first: "https://res.cloudinary.com/dhkegagjk/image/upload/v1795463936/%D7%9E%D7%96%D7%A0%D7%95%D7%9F_%D7%A4%D7%99%D7%A8%D7%95%D7%AA_%D7%99%D7%9D_%D7%A2%D7%A9%D7%99%D7%A8_%D7%95%D7%9E%D7%A8%D7%94%D7%99%D7%91_nbjsev.png",  // תמונת מנות ראשונות
  main: "https://res.cloudinary.com/dhkegagjk/image/upload/v1795351155/%D7%9E%D7%96%D7%A0%D7%95%D7%9F_%D7%97%D7%92%D7%99%D7%92%D7%99_%D7%A9%D7%9C_%D7%91%D7%A9%D7%A8%D7%99%D7%9D_%D7%95%D7%AA%D7%95%D7%A1%D7%A4%D7%95%D7%AA_txhpuo.png",   // תמונת מנות עיקריות
  sides: "https://res.cloudinary.com/dhkegagjk/image/upload/v1795351158/%D7%9E%D7%96%D7%A0%D7%95%D7%9F_%D7%99%D7%9D_%D7%AA%D7%99%D7%9B%D7%95%D7%A0%D7%99_%D7%A2%D7%A9%D7%99%D7%A8_%D7%95%D7%97%D7%92%D7%99%D7%92%D7%99_kz5utj.png",  // תמונת תוספות
};

// ---- עיצוב (אותה פלטה כמו בעמוד שבת) ----
const C = {
  night: "#2e2a10",
  nightSoft: "#1A2A45",
  pearl: "#F7F8FA",
  gold: "#B8975A",
  goldLight: "#E3CFA3",
  wine: "#6B1E2E",
  ink: "#1B2433",
  mute: "#6C7587",
  line: "#E3E6EC",
};
const GOLD = C.gold, GOLD_DARK = "#8c6a25", INK = C.night, CREAM = C.pearl;
const SERIF = `"Frank Ruhl Libre", "David Libre", Georgia, serif`;
const SANS = `"Heebo", "Assistant", Arial, sans-serif`;
const darkBg = `linear-gradient(135deg, ${C.night} 0%, ${C.nightSoft} 100%)`;

const normName = (n) => String(n || "").replace(/\s+/g, " ").trim();
const DISH_IMAGES = Object.fromEntries(DISH_IMAGE_LIST.map((d) => [normName(d.name), d.image]));
const getDishImage = (name) => DISH_IMAGES[normName(name)] || "";

const SECTION_HERO_TITLE = { salads: "בחירת הסלטים", first: "המנות הראשונות", main: "המנות העיקריות", sides: "התוספות" };

// ===== סגנונות משותפים =====
const fieldSx = { mb: 2, "& .MuiOutlinedInput-root": { borderRadius: "12px", bgcolor: "#fff", "&:hover fieldset": { borderColor: GOLD }, "&.Mui-focused fieldset": { borderColor: GOLD_DARK } }, "& .MuiInputLabel-root.Mui-focused": { color: GOLD_DARK } };

// ============================================================
// רכיבי תצוגה
// ============================================================

// תמונת רקע עליונה עם כותרת
function Hero({ image, title, subtitle, tall = false }) {
  return (
    <Box sx={{ position: "relative", width: "100%", height: { xs: tall ? 420 : 250, md: tall ? 560 : 340 }, background: image ? `url(${image}) center/cover no-repeat` : `linear-gradient(160deg, ${C.night}, ${C.nightSoft} 60%, #2a2140)`, display: "flex", alignItems: "flex-end", justifyContent: "center", overflow: "hidden" }}>
      <Box sx={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${C.night} 0%, rgba(16,27,46,0.55) 38%, rgba(16,27,46,0.05) 100%)` }} />
      <Box sx={{ position: "relative", textAlign: "center", px: 2, pb: { xs: 3, md: 5 }, maxWidth: 820 }}>
        <Typography sx={{ fontFamily: SERIF, fontWeight: 700, color: "#fff", fontSize: { xs: tall ? 54 : 30, md: tall ? 84 : 46 }, lineHeight: 1.15, textShadow: "0 2px 18px rgba(0,0,0,0.45)" }}>{title}</Typography>
        {subtitle && <Typography sx={{ mt: 1, fontFamily: SANS, color: C.goldLight, fontSize: { xs: 15, md: 20 }, lineHeight: 1.7 }}>{subtitle}</Typography>}
      </Box>
    </Box>
  );
}

// סרגל המסלול: כל השלבים, אפשר לקפוץ לכל שלב בכל רגע. ✓ = הבחירה בשלב הושלמה
function JourneyBar({ sections, step, isComplete, onJump }) {
  return (
    <Box sx={{ position: "sticky", top: 50, zIndex: 50, bgcolor: C.night, borderBottom: `1px solid ${C.nightSoft}`, px: { xs: 1, sm: 2 }, pt: 1, pb: 1 }}>
      <Box sx={{ display: "flex", maxWidth: 760, mx: "auto", gap: { xs: 0.6, sm: 1.2 } }}>
        {sections.map((s, i) => {
          const active = i === step;
          const done = isComplete(s);
          return (
            <Box key={s.key} role="button" tabIndex={0} aria-current={active ? "step" : undefined} aria-label={`מעבר לשלב ${s.title}`}
              onClick={() => onJump(i)} onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && onJump(i)}
              sx={{ flex: 1, minWidth: 0, textAlign: "center", cursor: "pointer" }}>
              <Box sx={{ height: 4, borderRadius: 99, bgcolor: active ? C.gold : done ? C.goldLight : "#33435f", transition: "background-color .3s" }} />
              <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 0.4, mt: 0.7 }}>
                {done && <CheckIcon sx={{ fontSize: 12, color: C.goldLight }} />}
                <Typography sx={{ fontFamily: SANS, fontSize: { xs: 10.5, sm: 13 }, fontWeight: active ? 800 : 500, lineHeight: 1.25, color: active ? "#fff" : done ? C.goldLight : "#8f9bb3" }}>{s.title}</Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
      <Typography sx={{ textAlign: "center", mt: 0.8, fontFamily: SANS, fontSize: { xs: 12, sm: 13 }, color: C.goldLight }}>
        שלב {step + 1} מתוך {sections.length}: {sections[step]?.title}
      </Typography>
    </Box>
  );
}

// מונה בחירה "נבחרו 3 מתוך 8"
function Counter({ label, count, limit, required }) {
  const done = count >= required;
  return (
    <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 1.5, mt: 3 }}>
      <Typography sx={{ fontFamily: SERIF, fontWeight: 700, fontSize: { xs: 22, md: 28 }, color: C.night }}>{label}</Typography>
      <Box sx={{ px: 1.6, py: 0.5, borderRadius: 99, fontFamily: SANS, fontWeight: 700, fontSize: 14, bgcolor: done ? C.night : "transparent", color: done ? C.goldLight : C.mute, border: `1px solid ${done ? C.night : C.line}`, transition: "all .2s" }}>
        {count} מתוך {limit}
      </Box>
    </Box>
  );
}

// קטע תפריט: מונה + כרטיסי מנות (שניים בשורה גם בטלפון)
const MenuSection = ({ title, note, dishes, selected, setSelected, limit, required, fishIds, onZoom }) => {
  const count = selected.length;
  const full = count >= limit;

  // בחירה / ביטול בחירה (אי אפשר לעבור את המגבלה)
  const toggle = (id) => setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : prev.length >= limit ? prev : [...prev, id]));

  return (
    <Box>
      <Counter label={title} count={count} limit={limit} required={required} />
      <Typography sx={{ fontFamily: SANS, color: C.mute, fontSize: 13.5, mb: 1.5 }}>
        {full ? "בחרתם את כל המנות. כדי להחליף, בטלו בחירה קיימת." : `בחרו ${limit} מנות`}
      </Typography>

      {note && (
        <Box sx={{ mb: 2, p: 1.5, borderRadius: "12px", bgcolor: "#faf7ef", border: "1px dashed #d9c48f", display: "flex", gap: 1, alignItems: "flex-start" }}>
          <InfoOutlinedIcon sx={{ color: GOLD_DARK, fontSize: 19, mt: 0.2 }} />
          <Typography sx={{ fontFamily: SANS, fontSize: 13.5, color: "#5b5140", lineHeight: 1.7 }}>{note}</Typography>
        </Box>
      )}

      <Box sx={{ display: "grid", gap: { xs: 1.2, sm: 2.2 }, gridTemplateColumns: { xs: "repeat(2, 1fr)", sm: "repeat(3, 1fr)", md: "repeat(4, 1fr)" } }}>
        {dishes.map((dish) => {
          const isSel = selected.includes(dish.id);
          const locked = !isSel && full; // הגענו למגבלה: המנה מוחשכת ולא ניתנת לבחירה
          const img = getDishImage(dish.dish_name);

          return (
            <Box key={dish.id} role="checkbox" aria-checked={isSel} tabIndex={0}
              onClick={() => !locked && toggle(dish.id)}
              onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!locked) toggle(dish.id); } }}
              sx={{ position: "relative", display: "flex", flexDirection: "column", bgcolor: "#fff", borderRadius: "14px", overflow: "hidden", cursor: locked ? "not-allowed" : "pointer", opacity: locked ? 0.45 : 1, border: `2px solid ${isSel ? C.gold : C.line}`, boxShadow: isSel ? `0 0 0 3px ${C.goldLight}66` : "none", transition: "border-color .2s, box-shadow .2s, opacity .2s", "&:focus-visible": { outline: `3px solid ${C.gold}`, outlineOffset: 2 } }}>
              <Box sx={{ position: "relative", bgcolor: "#fff" }}>
                <Box component="img" src={img || defaultDishImage} alt={dish.dish_name} loading="lazy"
                  onError={(e) => { if (e.currentTarget.src !== defaultDishImage) { e.currentTarget.onerror = null; e.currentTarget.src = defaultDishImage; } }}
                  sx={{ display: "block", width: "100%", height: { xs: 112, sm: 160, md: 180 }, objectFit: img ? "cover" : "contain", p: img ? 0 : 2, boxSizing: "border-box" }} />
                {isSel && (
                  <Box sx={{ position: "absolute", top: 8, left: 8, width: 28, height: 28, borderRadius: "50%", bgcolor: C.gold, color: C.night, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <CheckIcon sx={{ fontSize: 18 }} />
                  </Box>
                )}
                {img && (
                  <IconButton aria-label="הגדלת התמונה" onClick={(e) => { e.stopPropagation(); onZoom({ src: img, name: dish.dish_name }); }}
                    sx={{ position: "absolute", bottom: 6, left: 6, width: 30, height: 30, bgcolor: "rgba(0,0,0,0.62)", color: "#fff", "&:hover": { bgcolor: "rgba(0,0,0,0.85)" } }}>
                    <ZoomInIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                )}
                {fishIds?.has(dish.id) && <Box sx={{ position: "absolute", top: 8, right: 8, px: 1, py: 0.2, borderRadius: "8px", bgcolor: INK, color: GOLD, fontSize: 11, fontWeight: 800 }}>🐟 דג</Box>}
              </Box>
              <Box sx={{ p: { xs: 1, sm: 1.5 }, textAlign: "center", flexGrow: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Typography sx={{ fontFamily: SANS, fontWeight: 700, fontSize: { xs: 13.5, sm: 16 }, lineHeight: 1.35, color: C.ink, overflowWrap: "anywhere" }}>{dish.dish_name}</Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
    </Box>
  );
};


// ============================================================
// הדף הראשי
// ============================================================
const GenericOrder = () => {

  const { state } = useLocation();
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width:600px)");
  const [searchParams] = useSearchParams();

  // חבילה לפי מזהה בקישור (?package=brit), ואם אין: לפי state מהכפתור בעמוד הבית
  const pkg = PACKAGES.find((p) => p.id === searchParams.get("package") && p.order);
  const data = pkg
    ? {
        eventName: pkg.order.eventName,
        minGuests: pkg.order.minGuests,
        pricePerDish: pkg.pricePerDish,
        selectionLimits: pkg.order.selectionLimits,
        eventImage: pkg.image,
        hiddenItems: pkg.order.hiddenItems,
        stepImages: pkg.order.stepImages,
      }
    : state;

  // נתונים שמגיעים מהקישור או מכרטיס החבילה בעמוד הבית
  const { eventName, pricePerDish, selectionLimits = {}, eventImage, hiddenItems = {}, includeFish, minGuests, stepImages } = data || {};
  const MIN_GUESTS = Number(minGuests) || DEFAULT_MIN_GUESTS; // המינימום בפועל לחבילה הזו
  const IMAGES = { ...STEP_IMAGES, ...(stepImages || {}) };

  // ----- מצב -----
  const [started, setStarted] = useState(false); // false = מסך הפתיחה, true = השלבים
  const [menuData, setMenuData] = useState({});
  const [selectedSalads, setSelectedSalads] = useState([]);
  const [selectedFirstDishes, setSelectedFirstDishes] = useState([]);
  const [selectedMainDishes, setSelectedMainDishes] = useState([]);
  const [selectedSides, setSelectedSides] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const [zoomImage, setZoomImage] = useState(null); // זום על תמונת מנה: { src, name }
  const [step, setStep] = useState(0);   // השלב הנוכחי (קטגוריה אחת בכל פעם)
  // פרטי לקוח
  const [guestName, setGuestName] = useState("");
  const [guestCount, setGuestCount] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [eventLocation, setEventLocation] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [errors, setErrors] = useState({});

  // מצב שליחת ההזמנה (טעינה והצגה)
  const [sending, setSending] = useState(false);
  const [sendingToManager, setSendingToManager] = useState(false);

  // פונטים
  useEffect(() => {
    if (document.getElementById("sabbath-fonts")) return;
    const link = document.createElement("link");
    link.id = "sabbath-fonts";
    link.rel = "stylesheet";
    link.href = "https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@500;700;900&family=Heebo:wght@400;500;700&display=swap";
    document.head.appendChild(link);
  }, []);

  // גלילה לראש בכל מעבר שלב / התחלה
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }, [step, started]);

  // ----- טעינת התפריט המלא מהשרת -----
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const data = await apiFetch("/api/inventoryAll");
        setMenuData(data);
      } catch (err) {
        setErrorMessage(err.message || "אירעה שגיאה בטעינת התפריט");
      } finally {
        setLoading(false);
      }
    };
    fetchMenu();
  }, []);


useEffect(() => {
  if (!sendingToManager) return;
  try { window.gtag?.("event", "conversion", { send_to: "AW-18566920409/PeA4CKec_rYdENnxspVF" }); } catch (e) {}
  try { window.fbq?.("track", "Lead"); } catch (e) {}
}, [sendingToManager]);


  // ----- סינון: הסרת מנות נסתרות לפי כרטיס החבילה -----
  const filterVisibleDishes = (dishes, category) => {
    const hidden = hiddenItems[category] || [];
    return (dishes || []).filter((dish) => !hidden.includes(dish.dish_name.trim()));
  };

  // ----- בניית רשימות המנות לתצוגה -----
  // אפשר לקבוע מהכרטיס עם includeFish: true, ואם לא נשלח - מזהים לפי שם האירוע
  const isMemorial = includeFish ?? FISH_EVENTS.some((k) => (eventName || "").includes(k));
  const saladsList = filterVisibleDishes(menuData.salads, "salads");
  const sidesList = filterVisibleDishes(menuData.side_dishes, "side_dishes");
  const mainVisible = filterVisibleDishes(menuData.main_courses, "main_courses");
  const firstVisible = filterVisibleDishes(menuData.first_courses, "first_courses");

  // באזכרה: מוסיפים גם את כל מנות הדגים (מהמנות הראשונות והעיקריות) לבחירה בתוך המנות העיקריות
  const fishAll = isMemorial
    ? [...mainVisible, ...firstVisible].filter((d) => isFishName(d.dish_name)).filter((d, i, arr) => arr.findIndex((x) => x.id === d.id) === i)
    : [];
  const fishIds = new Set(fishAll.map((d) => d.id));
  const mainList = isMemorial ? [...mainVisible.filter((d) => !fishIds.has(d.id)), ...fishAll] : mainVisible;
  const firstList = isMemorial ? firstVisible.filter((d) => !fishIds.has(d.id)) : firstVisible;

  // ----- הגדרת הקטעים (כותרת, מגבלה, רשימה, בחירות) -----
  // קטגוריה שלא נשלחה לה מגבלה בכרטיס (למשל מנות ראשונות בברית) לא תופיע כשלב
  const sections = [
    { key: "salads", title: "סלטים", limit: selectionLimits.salads || 0, dishes: saladsList, selected: selectedSalads, set: setSelectedSalads },
    { key: "first", title: "מנות ראשונות", limit: selectionLimits.first_courses || 0, dishes: firstList, selected: selectedFirstDishes, set: setSelectedFirstDishes },
    { key: "main", title: "מנות עיקריות", limit: selectionLimits.main_courses || 0, dishes: mainList, selected: selectedMainDishes, set: setSelectedMainDishes, fish: fishIds, note: isMemorial ? "באירוע אזכרה ניתן לבחור גם מנות דגים. הן נספרות במסגרת המנות העיקריות שבחבילה." : "" },
    { key: "sides", title: "תוספות", limit: selectionLimits.side_dishes || 0, dishes: sidesList, selected: selectedSides, set: setSelectedSides },
  ].filter((s) => s.limit > 0 && s.dishes.length > 0);

  const totalSelected = sections.reduce((sum, s) => sum + s.selected.length, 0);
  const guests = Number(guestCount) || 0;
  const totalPriceToShow = (Number(pricePerDish) || 0) * guests;

  // כמה מנות חובה לבחור בקטגוריה (לא יותר ממה שבאמת קיים בתפריט)
  const requiredOf = (s) => (REQUIRE_FULL_SELECTION ? Math.min(s.limit, s.dishes.length) : 1);
  const isComplete = (s) => s.selected.length >= requiredOf(s);
  const missingMsg = (s) => `יש להשלים את הבחירה ב${s.title}: נבחרו ${s.selected.length} מתוך ${requiredOf(s)}`;

  // ----- בדיקת פרטי הלקוח -----
  const validateFinalForm = () => {
    let hasFinalError = false;
    const newErrors = {};

    // בדיקת שם מלא
    if (!guestName || guestName.trim().length < 2) { newErrors.guestName = "יש להזין שם מלא תקין"; hasFinalError = true; }

    // בדיקת מספר פלאפון
    const phoneRegex = /^0[5][0-9]{8}$/; // לדוגמה: 0501234567
    if (!phoneNumber) { newErrors.phoneNumber = "יש להזין מספר פלאפון"; hasFinalError = true; }
    else if (!phoneRegex.test(phoneNumber)) { newErrors.phoneNumber = "מספר פלאפון לא תקין"; hasFinalError = true; }

    // בדיקת מייל
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    if (!email) { newErrors.email = "יש להזין כתובת מייל"; hasFinalError = true; }
    else if (!emailRegex.test(email)) { newErrors.email = "כתובת מייל לא תקינה"; hasFinalError = true; }

    // בדיקת מספר מוזמנים
    if (!guestCount || guestCount < MIN_GUESTS) { newErrors.guestCount = `יש להזין לפחות ${MIN_GUESTS} מוזמנים`; hasFinalError = true; }

    // בדיקת תאריך
    if (!eventDate) { newErrors.eventDate = "יש לבחור תאריך אירוע"; hasFinalError = true; }

    // בדיקת מיקום
    if (!eventLocation.trim()) { newErrors.eventLocation = "יש להזין מיקום לאירוע"; hasFinalError = true; }

    setErrors(newErrors);
    return !hasFinalError;
  };

// ---- עזרים ----
const toDateString = (date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

// מקבל מחרוזת YYYY-MM-DD ובודק אם זו שבת (בלי בעיות אזור זמן)
const isShabbat = (dateStr) => {
  if (!dateStr) return false;
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).getDay() === 6; // 6 = שבת
};
  // בדיקת 3 ימי עסקים 
const minEventDate = (() => {
  const date = new Date();
  date.setDate(date.getDate() + 3);
  if (date.getDay() === 6) date.setDate(date.getDate() + 1); // אם יצא שבת, עוברים ליום ראשון
  return toDateString(date);
})();


  // ----- בדיקה לפני סיכום ההזמנה: כל הקטגוריות חייבות להיות מלאות -----
  // אם משהו חסר (למשל המשתמש דילג על הסלטים), מחזירים אותו לשלב הראשון החסר
  const validateSelectionLimits = () => {
    if (sections.length === 0) {
      setErrorMessage(loading ? "התפריט עדיין נטען, נסו שוב בעוד רגע" : "לא הצלחנו לטעון את התפריט. נסו לרענן את העמוד");
      return false;
    }
    const missingIndex = sections.findIndex((s) => !isComplete(s));
    if (missingIndex !== -1) {
      setStep(missingIndex);
      setErrorMessage(missingMsg(sections[missingIndex]));
      return false;
    }
    return true;
  };

  // פתיחת מודול סיכום הזמנה עם בדיקת מגבלות
  const handleOrderSummaryClick = () => { if (validateSelectionLimits()) setIsModalOpen(true); };

  // ----- ניווט בשלבים: כל קטגוריה בשלב נפרד -----
  const currentStep = Math.min(step, Math.max(sections.length - 1, 0));
  const currentSection = sections[currentStep];
  const isLastStep = currentStep === sections.length - 1;
  const nextTitle = !isLastStep && sections[currentStep + 1] ? sections[currentStep + 1].title : "";
  const blocked = currentSection && !isComplete(currentSection) ? missingMsg(currentSection) : "";

  // "המשך": רק אחרי שהבחירה בשלב הנוכחי הושלמה. בשלב האחרון פותח את סיכום ההזמנה
  const goNext = () => {
    if (!currentSection) return;
    if (!isComplete(currentSection)) { setErrorMessage(missingMsg(currentSection)); return; }
    if (isLastStep) { handleOrderSummaryClick(); return; }
    setStep(currentStep + 1);
  };

  // "דלג": מעבר לשלב הבא בלי לבחור, כדי לראות את התפריט. ההזמנה עדיין לא תתקדם בלי בחירה מלאה
  const skipNext = () => { if (!isLastStep) setStep(currentStep + 1); };
  const goBack = () => { if (currentStep > 0) setStep(currentStep - 1); };

  
  // ----- סגירת הזמנה: שליחה לשרת -----
  const handleFinalSubmit = async () => {
    if (!guestName || !guestCount || !eventDate || !eventLocation || !phoneNumber || !email) {
      setErrorMessage("אנא מלא את כל השדות");
      return;
    }

    const orderSummary = createOrderSummary();
    const total = pricePerDish * guestCount;

    setSending(true);

    try {
      const data = await apiFetch("/api/addOrdersOnline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userName: guestName, userPhone: phoneNumber, guestCount, eventDate,
          orderMenu: orderSummary, totalPrice: total,
          shippingDate: new Date().toISOString().slice(0, 19).replace("T", " "),
          email: email, event_location: eventLocation, address: "",
          shippingCost: 0, serviceCost: 0, toolsType: "", eventType: eventName,
        }),
      });

      if (data.message === "נשלח בהצלחה") {
        setErrorMessage(null);
        setIsModalOpen(false);
        setSending(false);
        setSendingToManager(true);
      } else {
        setErrorMessage("אירעה שגיאה בשליחת ההזמנה");
        setSending(false);
      }
    } catch (error) {
      console.error(error);
      setErrorMessage("אירעה שגיאה בשליחת ההזמנה");
      setSending(false);
    }
  };

  // ----- סיכום ההזמנה לשרת: שמות המנות שנבחרו -----
  const createOrderSummary = () => {
    const extractDishNames = (dishes, selected) =>
      dishes?.filter((dish) => selected.includes(dish.id)).map((dish) => ({ dish_name: dish.dish_name, totalPrice: "", totalWeight: "" })) || [];

    return {
      salads: extractDishNames(saladsList, selectedSalads),
      first_courses: extractDishNames(firstList, selectedFirstDishes),
      main_courses: extractDishNames(mainList, selectedMainDishes),
      side_dishes: extractDishNames(sidesList, selectedSides),
    };
  };

  // ----- התפריט שנבחר, מקובץ לפי קטגוריה (להצגה במודול הסיכום) -----
  const chosenGroups = sections
    .map((s) => ({ title: s.title, items: s.dishes.filter((d) => s.selected.includes(d.id)) }))
    .filter((g) => g.items.length > 0);

  // ----- מגן: הגעה לעמוד בלי לבחור חבילה -----
    if (!data) {
    return (
      <>
        <NavbarHome sx={{ padding: 0, margin: 0 }} />
        <Box dir="rtl" sx={{ minHeight: "70vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 2, textAlign: "center", px: 2, pt: 10 }}>
          <Typography variant="h5" fontWeight="bold">לא נבחרה חבילה</Typography>
          <Typography color="text.secondary">חזרו לעמוד הבית ובחרו את החבילה המתאימה לאירוע שלכם.</Typography>
          <Button variant="contained" onClick={() => navigate("/")} sx={{ bgcolor: INK, color: GOLD, fontWeight: 800, borderRadius: "12px", px: 4, "&:hover": { bgcolor: "#2a2418" } }}>חזרה לעמוד הבית</Button>
        </Box>
        <Footer />
      </>
    );
  }

  // ----- מלל הפתיחה: מותאם לסוג האירוע -----
  const greeting = isMemorial
    ? { title: "נעים להיות איתכם", sub: `מלווים אתכם באירוע ${eventName} בכבוד, בענווה ובאוכל ביתי טוב` }
    : { title: "מזל טוב", sub: `על ${eventName}. בואו נבנה יחד את התפריט המושלם` };

  const navBtnSx = { height: 54, borderRadius: 99, fontFamily: SANS, fontWeight: 700, fontSize: 16 };


  return (
    <Box dir="rtl" sx={{ bgcolor: CREAM, minHeight: "100vh", fontFamily: SANS }}>
      <NavbarHome sx={{ padding: 0, margin: 0 }} />
      <br /> <br /> <br />
      <br />

      <Snackbar open={!!errorMessage} autoHideDuration={6000} onClose={() => setErrorMessage(null)} anchorOrigin={{ vertical: "top", horizontal: "center" }}>
        <Alert severity="error" sx={{ whiteSpace: "pre-line" }}>{errorMessage}</Alert>
      </Snackbar>

      {/* ============================================================ */}
      {/* מסך הפתיחה: תמונה, ברכה, כפתור התחל + מידע על החבילה */}
      {/* ============================================================ */}
      {!started && (
        <>
          <Hero tall image={eventImage || IMAGES.intro} title={greeting.title} subtitle={greeting.sub} />

          <Container dir="rtl" maxWidth="lg" sx={{ mt: { xs: 3, md: 5 }, mb: 6, pb: { xs: 4, md: 6 } }}>
            {loading && <Box sx={{ width: "100%", mb: 2 }}><LinearProgress sx={{ "& .MuiLinearProgress-bar": { bgcolor: GOLD_DARK }, bgcolor: "#efe7d4" }} /></Box>}

            {/* מלל פתיחה + כפתור התחל */}
            <Box sx={{ textAlign: "center", mb: { xs: 4, md: 6 }, px: { xs: 0.5, sm: 3 } }}>
              <Typography sx={{ maxWidth: 720, mx: "auto", fontFamily: SANS, lineHeight: { xs: 1.9, md: 2 }, fontSize: { xs: "0.98rem", sm: "1.05rem", md: "1.15rem" }, color: C.ink }}>
                <strong>קייטרינג הפנינה</strong> מגיש אוכל ביתי, טרי וכשר <strong>למהדרין</strong>, בהשגחת “יורה דעה” של הרב מחפוד, מחומרי גלם איכותיים ובהגשה אסתטית שמרשימה כבר מהביס הראשון.
                <br />
                {sections.length > 0
                  ? `בונים יחד את התפריט שלכם, שלב אחר שלב: ${sections.map((s) => s.title).join(", ")}. אפשר לחזור לכל שלב בכל רגע, ובסוף נשוב אליכם בהקדם עם הצעת מחיר מסודרת.`
                  : "בחרו מהתפריט את המנות האהובות עליכם, ונשוב אליכם בהקדם עם הצעת מחיר מסודרת."}
              </Typography>

             
            </Box>

            {/* ===== מה כלול בחבילה + מחיר ===== */}
            <Box sx={{ mb: 3, borderRadius: "22px", background: darkBg, border: "1px solid #393024", boxShadow: "0 10px 30px rgba(0,0,0,0.2)", p: { xs: 2.5, md: 4 }, textAlign: "center" }}>
              <Typography sx={{ color: GOLD, fontSize: 11, letterSpacing: 3, fontWeight: 700, mb: 1 }}>PACKAGE</Typography>
              <Typography sx={{ color: "#C7BDAA", fontSize: { xs: 13, md: 15 } }}>מחיר למנה</Typography>
              <Typography sx={{ color: "#F5E3B8", fontFamily: SERIF, fontWeight: 700, fontSize: { xs: 40, md: 54 }, lineHeight: 1.1 }}>₪{pricePerDish}</Typography>
              <Typography sx={{ color: "#C7BDAA", fontSize: { xs: 12.5, md: 14 }, mb: 2.5 }}>כולל מע"מ</Typography>

              <Typography sx={{ color: "#E4CC9D", fontWeight: 700, fontSize: { xs: 14, md: 16 }, mb: 1.5 }}>מה כלול בחבילה</Typography>
              <Box sx={{ display: "grid", gap: 1.2, gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" } }}>
                {[
                  { label: "סלטים", n: selectionLimits.salads },
                  { label: "מנות ראשונות", n: selectionLimits.first_courses },
                  { label: "מנות עיקריות", n: selectionLimits.main_courses },
                  { label: "תוספות", n: selectionLimits.side_dishes },
                ].filter((x) => x.n > 0).map((x) => (
                  <Box key={x.label} sx={{ py: 1.5, borderRadius: "14px", border: "1px solid #5b4a2c", bgcolor: "rgba(201,169,110,0.07)" }}>
                    <Typography sx={{ color: GOLD, fontWeight: 800, fontSize: { xs: 26, md: 32 }, lineHeight: 1.1 }}>{x.n}</Typography>
                    <Typography sx={{ color: "#F5E9D0", fontSize: { xs: 13, md: 14.5 }, fontWeight: 600 }}>{x.label}</Typography>
                  </Box>
                ))}
              </Box>
            </Box>

            {/* ===== שימו לב: תנאים ומה לא כלול ===== */}
            <Box sx={{ mb: { xs: 4, md: 5 }, borderRadius: "18px", bgcolor: "#fff", border: `1px solid ${GOLD}`, p: { xs: 2, md: 3 }, boxShadow: "0 4px 22px rgba(23,22,20,0.06)" }}>
              <Typography sx={{ color: GOLD_DARK, fontWeight: 800, fontSize: { xs: 16, md: 18 }, mb: 1.5, display: "flex", alignItems: "center", gap: 0.8 }}>
                <InfoOutlinedIcon sx={{ fontSize: 22 }} /> שימו לב
              </Typography>

              <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-start", mb: 2 }}>
                <Box sx={{ width: 38, height: 38, borderRadius: "11px", bgcolor: INK, color: GOLD, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><GroupsOutlinedIcon /></Box>
                <Typography sx={{ fontSize: { xs: 14, md: 15.5 }, lineHeight: 1.8, textAlign: "right", color: "#3b3528" }}>
                  מינימום הזמנה הינו <strong>{MIN_GUESTS} מנות</strong>, אשר יוגשו בחלוקה שווה של <strong>שליש מכל סוג</strong> עבור כלל האורחים.
                </Typography>
              </Box>

              <Box sx={{ display: "flex", gap: 1.5, alignItems: "flex-start", mb: 2 }}>
                <Box sx={{ width: 38, height: 38, borderRadius: "11px", bgcolor: INK, color: GOLD, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><ReceiptLongOutlinedIcon /></Box>
                <Typography sx={{ fontSize: { xs: 14, md: 15.5 }, lineHeight: 1.8, color: "#3b3528" }}>
                  מחיר למנה: <strong>{pricePerDish} ₪ כולל מע'מ</strong>. <strong>המחיר כולל אוכל בלבד.</strong>
                </Typography>
              </Box>

              <Typography sx={{ fontWeight: 800, fontSize: 14, color: "#7a1f1f", mb: 1 }}>לא כלול במחיר:</Typography>
              <Box sx={{ display: "grid", gap: 1, gridTemplateColumns: { xs: "repeat(2, 1fr)", md: "repeat(4, 1fr)" } }}>
                {[
                  { icon: <AutoAwesomeOutlinedIcon />, text: "שירותי הפקה" },
                  { icon: <RoomServiceOutlinedIcon />, text: "מלצרים" },
                  { icon: <LocalShippingOutlinedIcon />, text: "משלוח" },
                  { icon: <RestaurantOutlinedIcon />, text: "כלים" },
                ].map((x) => (
                  <Box key={x.text} sx={{ display: "flex", alignItems: "center", gap: 1, px: 1.5, py: 1.1, borderRadius: "12px", bgcolor: "#fbf3f3", border: "1px solid #ecd0d0", color: "#7a1f1f", fontWeight: 700, fontSize: 14, "& svg": { fontSize: 20 } }}>
                    {x.icon} {x.text}
                  </Box>
                ))}
              </Box>
            </Box>

            {/* ===== איך זה עובד ===== */}
            <Box sx={{ display: "grid", gap: 1.5, gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" } }}>
              {[
                { n: 1, t: "בוחרים מנות", d: "מסמנים את המנות האהובות עליכם בכל קטגוריה, לפי הכמות שבחבילה." },
                { n: 2, t: "ממלאים פרטים", d: "בסיכום ההזמנה בודקים את התפריט ומשאירים פרטים ליצירת קשר." },
                { n: 3, t: "מקבלים הצעת מחיר", d: "נציגנו יחזור אליכם בהקדם עם הצעת מחיר מסודרת." },
              ].map((s) => (
                <Box key={s.n} sx={{ display: "flex", gap: 1.5, alignItems: "flex-start", bgcolor: "#fff", border: "1px solid #eee6d6", borderRadius: "16px", p: 2 }}>
                  <Box sx={{ width: 34, height: 34, borderRadius: "50%", bgcolor: GOLD, color: INK, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{s.n}</Box>
                  <Box>
                    <Typography sx={{ fontWeight: 800, fontSize: 15 }}>{s.t}</Typography>
                    <Typography sx={{ fontSize: 13.5, color: "#6b6254", lineHeight: 1.7 }}>{s.d}</Typography>
                  </Box>
                </Box>
              ))}
            </Box>
            <br/><br/>
             <Box sx={{ display: "inline-flex", flexWrap: "wrap", justifyContent: "center", gap: 3, mt: 3, px: 3, py: 1.5, border: `1px solid ${C.gold}`, borderRadius: 99, fontFamily: SANS, color: C.night, fontWeight: 700, fontSize: { xs: 14, md: 16 } }}>
                <span>₪{pricePerDish} למנה</span>
                <span>מינימום {MIN_GUESTS} מנות</span>
              </Box>

              <Box sx={{ mt: 4 }}>
                <Button onClick={() => setStarted(true)} disabled={sections.length === 0} endIcon={<ArrowBackIcon />}
                  sx={{ height: 58, px: 6, borderRadius: 99, fontFamily: SANS, fontWeight: 700, fontSize: 18, color: C.night, bgcolor: C.gold, "&:hover": { bgcolor: C.goldLight }, "&.Mui-disabled": { bgcolor: "#d9d2c1", color: "#fff" } }}>
                  {loading ? "טוען תפריט..." : "בואו נתחיל"}
                </Button>
              </Box>
          </Container>
        </>
      )}


      {/* ============================================================ */}
      {/* השלבים: סרגל מסלול + תמונת שלב + בחירת מנות */}
      {/* ============================================================ */}
      {started && sections.length > 0 && currentSection && (
        <>
          <JourneyBar sections={sections} step={currentStep} isComplete={isComplete} onJump={setStep} />

          <Hero
            image={IMAGES[currentSection.key]}
            title={SECTION_HERO_TITLE[currentSection.key] || currentSection.title}
            subtitle={`בחרו ${requiredOf(currentSection)} ${currentSection.title}`}
          />

          <Container dir="rtl" maxWidth="lg" sx={{ mt: 1, mb: 6, pb: { xs: 10, md: 8 } }}>

            {/* כפתורים קטנים לפני התפריט: חזרה / דלג לשלב הבא (להצצה בתפריט) */}
            <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1, mt: 2 }}>
              {currentStep > 0 ? (
                <Button size="small" onClick={goBack} startIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                  sx={{ height: 38, px: 1.8, borderRadius: 99, fontFamily: SANS, fontWeight: 700, fontSize: 13, color: C.night, border: `1.5px solid ${C.night}`, "&:hover": { bgcolor: `${C.night}0F` } }}>
                  חזרה ל{sections[currentStep - 1].title}
                </Button>
              ) : <Box />}

              {!isLastStep && (
                <Button size="small" onClick={skipNext} endIcon={<ArrowBackIcon sx={{ fontSize: 16 }} />}
                  sx={{ height: 38, px: 1.8, borderRadius: 99, fontFamily: SANS, fontWeight: 700, fontSize: 13, color: "#fff", bgcolor: "#6f6148", "&:hover": { bgcolor: "#7f7158" } }}>
                  דלג ל{nextTitle}
                </Button>
              )}
            </Box>

            {/* ===== הקטגוריה של השלב הנוכחי ===== */}
            <MenuSection key={currentSection.key} title={currentSection.title} note={currentSection.note} dishes={currentSection.dishes} selected={currentSection.selected} setSelected={currentSection.set} limit={currentSection.limit} required={requiredOf(currentSection)} fishIds={currentSection.fish} onZoom={setZoomImage} />

            {/* ===== חזרה / המשך ===== */}
            <Box sx={{ mt: 4 }}>
              <Box sx={{ display: "flex", flexDirection: { xs: "column-reverse", sm: "row" }, justifyContent: "space-between", gap: 1.5 }}>
                {currentStep > 0 ? (
                  <Button onClick={goBack} startIcon={<ArrowForwardIcon />}
                    sx={{ ...navBtnSx, flex: { sm: "0 1 240px" }, color: C.night, border: `1.5px solid ${C.night}`, "&:hover": { bgcolor: `${C.night}0F` } }}>
                    חזרה
                  </Button>
                ) : <Box sx={{ flex: { sm: "0 1 240px" }, display: { xs: "none", sm: "block" } }} />}

                <Button onClick={goNext} endIcon={<ArrowBackIcon />}
                  sx={{ ...navBtnSx, flex: { sm: "0 1 320px" }, color: blocked ? "#fff" : isLastStep ? C.night : "#fff", bgcolor: blocked ? "#aab0bd" : isLastStep ? C.gold : C.night, "&:hover": { bgcolor: blocked ? "#9aa1af" : isLastStep ? C.goldLight : C.nightSoft } }}>
                  {isLastStep ? "המשך להזמנה" : `המשך ל${nextTitle}`}
                </Button>
              </Box>

              {blocked && (
                <Typography sx={{ textAlign: "center", mt: 1.5, fontFamily: SANS, fontWeight: 600, fontSize: 14, color: C.wine }}>{blocked}</Typography>
              )}
            </Box>
          </Container>
        </>
      )}

 {/* כפתורי קשר צפים - וואטסאפ וטלפון */}
      <Box
        sx={{
          position: "fixed",
          right: { xs: 14, md: 24 },
          bottom: { xs: 60, md: 60 },
          zIndex: 1500,
          display: "flex",
          flexDirection: "column",
          gap: 1.5,
          alignItems: "center",
        }}
      >
        {/* WhatsApp */}
        <IconButton
          component="a"
          href="https://wa.me/972548520195"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="שלחו לנו הודעה בוואטסאפ"
          sx={{
            width: { xs: 52, md: 58 },
            height: { xs: 52, md: 58 },
            color: "#fff",
            bgcolor: "#25D366",
            boxShadow: "0 5px 18px rgba(0,0,0,0.22)",
            border: "2px solid #fff",
            transition: "transform .25s ease, box-shadow .25s ease",
            "&:hover": {
              bgcolor: "#1ebe5d",
              transform: "scale(1.08)",
              boxShadow: "0 8px 22px rgba(37,211,102,0.35)",
            },
          }}
        >
          <WhatsAppIcon sx={{ fontSize: { xs: 29, md: 33 } }} />
        </IconButton>
      
        {/* שיחת טלפון */}
        <IconButton
          component="a"
          href="tel:0795152820"
          aria-label="התקשרו אלינו"
          sx={{
            width: { xs: 52, md: 58 },
            height: { xs: 52, md: 58 },
            color: "#17130a",
            background: "linear-gradient(135deg, #f5df9b, #c6a24b)",
            boxShadow: "0 5px 18px rgba(0,0,0,0.22)",
            border: "2px solid #fff",
            transition: "transform .25s ease, box-shadow .25s ease",
            "&:hover": {
              background: "linear-gradient(135deg, #ffe9a8, #d4b45f)",
              transform: "scale(1.08)",
              boxShadow: "0 8px 22px rgba(198,162,75,0.35)",
            },
          }}
        >
          <PhoneIcon sx={{ fontSize: { xs: 26, md: 30 } }} />
        </IconButton>


      </Box>


      <Box dir="rtl"><Footer /></Box>


     {/* ===== פס תחתון קבוע: מה נבחר עד כה + המשך (רק אחרי שהתחילו) ===== */}
{started && sections.length > 0 && !isModalOpen && !sendingToManager && (
  <Box dir="rtl" sx={{ position: "fixed", left: 0, right: 0, bottom: 0, zIndex: 1100, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, px: { xs: 2, md: 4 }, py: 1.2, bgcolor: INK, borderTop: `1px solid ${GOLD}`, boxShadow: "0 -6px 20px rgba(0,0,0,0.25)" }}>
    <Box sx={{ flex: 1, minWidth: 0 }}>
      {totalSelected === 0 ? (
        <Typography sx={{ color: "#C7BDAA", fontWeight: 600, fontSize: { xs: 13.5, md: 15 } }}>
          התחילו לבחור מנות מהתפריט
        </Typography>
      ) : (
        <Box sx={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: { xs: 0.6, md: 1 } }}>
          <Typography sx={{ color: "#F1D7A5", fontWeight: 800, fontSize: { xs: 13, md: 15 }, ml: 0.5 }}>
            נבחרו:
          </Typography>
          {sections.filter((s) => s.selected.length > 0).map((s) => (
            <Box key={s.key} sx={{ px: 1.1, py: 0.3, borderRadius: "999px", border: `1px solid ${GOLD}`, bgcolor: "rgba(201,169,110,0.12)", color: "#F5E9D0", fontWeight: 700, fontSize: { xs: 12, md: 13.5 }, whiteSpace: "nowrap" }}>
              {s.title} <Box component="span" sx={{ color: GOLD, fontWeight: 800 }}>{s.selected.length}</Box>
            </Box>
          ))}
        </Box>
      )}
    </Box>
    <Button size="large" onClick={goNext}
                sx={{ px: { xs: 3, md: 6 }, minHeight: 54, borderRadius: "12px", fontWeight: 800, fontSize: { xs: 16, md: 18 }, color: "#131313", border: "1px solid #E4CC9D", background: "linear-gradient(135deg, #C9A96E 0%, #E4CC9D 50%, #C9A96E 100%)", boxShadow: "0 6px 16px rgba(201,169,110,0.35)", "&:hover": { background: "linear-gradient(135deg, #B89555 0%, #D9BD86 50%, #B89555 100%)" } }}>
                {isLastStep ? "המשך בהזמנה" : `המשך ל${nextTitle}`}
              </Button>
  </Box>
)}


      {/* ===== זום על תמונת מנה (מסך מלא) ===== */}
      <Dialog fullScreen open={!!zoomImage} onClose={() => setZoomImage(null)} PaperProps={{ sx: { bgcolor: "rgba(0,0,0,0.96)" } }}>
        <Box onClick={() => setZoomImage(null)} sx={{ position: "relative", width: "100%", height: "100dvh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", p: { xs: 1, md: 4 }, boxSizing: "border-box" }}>
          <IconButton aria-label="יציאה מהתמונה" onClick={(e) => { e.stopPropagation(); setZoomImage(null); }}
            sx={{ position: "absolute", top: 12, right: 12, zIndex: 2, color: "#fff", bgcolor: "rgba(255,255,255,0.14)", "&:hover": { bgcolor: "rgba(255,255,255,0.26)" } }}>
            <CloseIcon />
          </IconButton>
          {zoomImage && (
            <>
              <Box component="img" src={zoomImage.src} alt={zoomImage.name} onClick={(e) => e.stopPropagation()} sx={{ maxWidth: "100%", maxHeight: "85%", objectFit: "contain", borderRadius: 2 }} />
              <Typography sx={{ color: "#F5E3B8", fontWeight: 700, fontSize: 18, mt: 2, textAlign: "center" }}>{zoomImage.name}</Typography>
            </>
          )}
        </Box>
      </Dialog>


      {/* ===== מודול סיכום הזמנה: התפריט שנבחר + טופס שליחה ===== */}
      <Dialog open={isModalOpen} onClose={() => setIsModalOpen(false)} fullScreen={isMobile} fullWidth maxWidth="sm"
        PaperProps={{ dir: "rtl", sx: { borderRadius: isMobile ? 0 : "22px", bgcolor: CREAM } }}>

        {/* כותרת המודול */}
        <Box sx={{ position: "relative", px: 3, py: 3, background: darkBg, borderBottom: `3px solid ${GOLD}` }}>
          <IconButton aria-label="סגירה" onClick={() => setIsModalOpen(false)} sx={{ position: "absolute", top: 10, left: 10, color: GOLD }}><CloseIcon /></IconButton>
          <Typography sx={{ color: GOLD, fontSize: 11, letterSpacing: 3, fontWeight: 700, mb: 0.5 }}>ORDER SUMMARY</Typography>
          <Typography sx={{ color: "#F5E9D0", fontFamily: SERIF, fontWeight: 700, fontSize: { xs: 26, md: 30 } }}>סיכום ההזמנה</Typography>
          <Typography sx={{ color: "#C7BDAA", fontSize: 14, mt: 0.5 }}>חבילת {eventName}</Typography>
        </Box>

        <Box sx={{ p: { xs: 2, md: 3 }, overflowY: "auto" }}>

          {/* התפריט שנבחר */}
          <Typography sx={{ fontWeight: 800, fontSize: 18, mb: 1.5 }}>התפריט שבחרת</Typography>
          {chosenGroups.map((g) => (
            <Box key={g.title} sx={{ mb: 1.5, bgcolor: "#fff", border: "1px solid #eee6d6", borderRadius: "14px", overflow: "hidden" }}>
              <Box sx={{ px: 1.8, py: 0.9, bgcolor: INK, color: GOLD, fontWeight: 800, fontSize: 14 }}>{g.title} ({g.items.length})</Box>
              {g.items.map((d) => {
                const img = getDishImage(d.dish_name);
                return (
                  <Box key={d.id} sx={{ display: "flex", alignItems: "center", gap: 1.5, px: 1.5, py: 1, borderTop: "1px solid #f1ead9" }}>
                    <Box component="img" src={img || defaultDishImage} alt={d.dish_name} onError={(e) => { if (e.currentTarget.src !== defaultDishImage) { e.currentTarget.onerror = null; e.currentTarget.src = defaultDishImage; } }}
                      sx={{ width: 46, height: 46, borderRadius: "10px", objectFit: img ? "cover" : "contain", bgcolor: "#faf7ef", flexShrink: 0 }} />
                    <Typography sx={{ fontWeight: 600, fontSize: 15 }}>{d.dish_name}</Typography>
                  </Box>
                );
              })}
            </Box>
          ))}

          {/* מחיר */}
          <Box sx={{ mt: 2, mb: 3, p: 2, borderRadius: "14px", bgcolor: "#fff", border: `1px solid ${GOLD}` }}>
            <Box display="flex" justifyContent="space-between" gap={2} sx={{ mb: 0.8 }}>
              <Typography>מחיר למנה (כולל מע"מ)</Typography>
              <Typography fontWeight={800}>₪ {pricePerDish}</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between" gap={2} sx={{ mb: 0.8 }}>
              <Typography>מספר מוזמנים</Typography>
              <Typography fontWeight={800}>{guests > 0 ? guests : "-"}</Typography>
            </Box>
            <Box display="flex" justifyContent="space-between" alignItems="center" gap={2} sx={{ pt: 1, borderTop: "1px dashed #d9c48f" }}>
              <Typography fontWeight={800} fontSize={17}>סה"כ משוער</Typography>
              <Typography fontWeight={800} fontSize={22} color="success.main" sx={{ whiteSpace: "nowrap" }}>{guests > 0 ? `₪ ${totalPriceToShow.toFixed(2)}` : "-"}</Typography>
            </Box>
            <Typography sx={{ mt: 1, fontSize: 12.5, color: "#7a1f1f", lineHeight: 1.7 }}>המחיר כולל אוכל בלבד ואינו כולל שירותי הפקה, מלצרים, משלוח או כלים. ההצעה הסופית תישלח אליכם לאחר יצירת קשר.</Typography>
          </Box>

          {/* טופס שליחה */}
          <Typography sx={{ fontWeight: 800, fontSize: 18, mb: 0.5 }}>פרטי לקוח</Typography>
          <Typography sx={{ color: "#6b6254", fontSize: 13.5, mb: 2, lineHeight: 1.7 }}>מלאו את הפרטים ונחזור אליכם בהקדם עם הצעת המחיר.</Typography>

          <TextField fullWidth label="שם מלא" autoComplete="name" value={guestName} onChange={(e) => setGuestName(e.target.value)} sx={fieldSx} error={Boolean(errors.guestName)} helperText={errors.guestName || ""} />
          <TextField fullWidth label="מספר פלאפון" type="tel" autoComplete="tel" inputProps={{ inputMode: "tel" }} value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} sx={fieldSx} error={Boolean(errors.phoneNumber)} helperText={errors.phoneNumber || ""} />
          <TextField fullWidth label="כתובת מייל" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} sx={fieldSx} error={Boolean(errors.email)} helperText={errors.email || ""} />
          <TextField fullWidth label="מספר מוזמנים" type="number" value={guestCount === 0 ? "" : guestCount} onChange={(e) => setGuestCount(Number(e.target.value))} sx={fieldSx} error={Boolean(errors.guestCount)} helperText={errors.guestCount || `מינימום ${MIN_GUESTS} מוזמנים`} />
           <TextField
          fullWidth
          label="תאריך ביצוע ההזמנה"
          type="date"
          InputLabelProps={{ shrink: true }}
          inputProps={{ min: minEventDate }}
          value={eventDate}
          onChange={(e) => {
            const value = e.target.value;
            if (isShabbat(value)) {
              setEventDate("");
              setErrors((prev) => ({
                ...prev,
                eventDate: "לא ניתן להזמין ליום שבת, אנא בחרו יום אחר",
              }));
              return;
            }
            setErrors((prev) => ({ ...prev, eventDate: undefined }));
            setEventDate(value);
          }}
          error={Boolean(errors.eventDate)}
          helperText={errors.eventDate || "ניתן לבחור תאריך החל משלושה ימים מהיום (לא בשבת)"}
          sx={fieldSx}
         />

        <TextField
                  fullWidth
                  label="כתובת משלוח"
                  autoComplete="street-address"
                  value={eventLocation}
                  onChange={e => setEventLocation(e.target.value)}
                  error={Boolean(errors.eventLocation)}
                  helperText={errors.eventLocation}
                  sx={{ ...fieldSx, mb: 3 }}
                />
         
          <Button fullWidth disabled={sending} onClick={() => { if (validateFinalForm()) handleFinalSubmit(); }}
            sx={{ minHeight: 54, color: "#131313", border: "1px solid #E4CC9D", borderRadius: "12px", fontWeight: 800, fontSize: 18, background: "linear-gradient(135deg, #C9A96E 0%, #E4CC9D 50%, #C9A96E 100%)", boxShadow: "0 6px 16px rgba(201,169,110,0.35)", "&:hover": { background: "linear-gradient(135deg, #B89555 0%, #D9BD86 50%, #B89555 100%)" }, "&.Mui-disabled": { background: "#D8C6A5", color: "#6B6252" } }}>
            {sending ? "שולח..." : "שלח הזמנה"}
          </Button>
          <Typography sx={{ mt: 1.5, textAlign: "center", fontSize: 12.5, color: "#7a7160", lineHeight: 1.7 }}>אין חיוב בשלב זה. שליחת ההזמנה היא בקשה להצעת מחיר.</Typography>
        </Box>
      </Dialog>


      {/* ===== הודעת ברכה לאחר שליחה (ואז חזרה לעמוד הראשי) ===== */}
      {sendingToManager && (
        <Dialog open={sendingToManager} onClose={() => navigate("/")} fullScreen
          PaperProps={{ sx: { m: 0, p: 0, height: "100%", width: "100%", display: "flex", justifyContent: "center", alignItems: "center", bgcolor: "rgba(0, 0, 0, 0.6)", position: "relative", overflow: "hidden" } }}
          BackdropProps={{ sx: { backgroundColor: "rgba(0, 0, 0, 0.6)" } }}>

          {/* קונפטי ברקע */}
          <Box sx={{ position: "fixed", top: 0, left: 0, width: "100vw", height: "100vh", zIndex: 1500, pointerEvents: "none" }}>
            <Confetti width={window.innerWidth} height={window.innerHeight} colors={["#C9A96E", "#E4CC9D", "#8c6a25", "#ffffff", "#171614"]} />
          </Box>

          {/* תוכן הברכה */}
          <Box dir="rtl" sx={{ position: "relative", zIndex: 1600, bgcolor: "#fff", borderRadius: "22px", overflow: "hidden", width: { xs: "90%", sm: 440 }, maxWidth: 440, textAlign: "center", boxShadow: "0 10px 40px rgba(0,0,0,0.3)" }}>
            <Box sx={{ py: 3, background: darkBg, borderBottom: `3px solid ${GOLD}` }}>
              <Typography sx={{ color: GOLD, fontSize: 11, letterSpacing: 3, fontWeight: 700 }}>HAPNINA CATERING</Typography>
              <Typography sx={{ color: "#F5E9D0", fontWeight: 800, fontSize: 30, mt: 0.5 }}>תודה רבה!</Typography>
            </Box>
            <Box sx={{ p: 3 }}>
              <Typography sx={{ fontWeight: 800, fontSize: 19, color: "#1F8A70", mb: 1.5 }}>ההזמנה התקבלה בהצלחה</Typography>
              <Typography sx={{ mb: 3, lineHeight: 1.8, color: "#3b3528" }}>נשוב אליכם בהקדם עם הצעת המחיר. תודה שבחרתם בקייטרינג הפנינה.</Typography>
              <Button fullWidth onClick={() => navigate("/")} sx={{ minHeight: 50, borderRadius: "12px", fontWeight: 800, fontSize: 16, bgcolor: INK, color: GOLD, border: `1px solid ${GOLD}`, "&:hover": { bgcolor: "#2a2418" } }}>חזרה לעמוד הבית</Button>
            </Box>
          </Box>
        </Dialog>
      )}
    </Box>
  );
};

export default GenericOrder;