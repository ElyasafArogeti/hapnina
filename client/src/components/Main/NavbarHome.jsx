import React, { useEffect, useState } from "react";
import {
  Box,
  Link,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  Typography,
  ListItemText,
} from "@mui/material";
import { BsPersonCircle } from "react-icons/bs";
import {
  FaHome,
  FaUtensils,
  FaQuestionCircle,
  FaInfoCircle,
  FaPhoneAlt,
  FaShoppingBasket,
  FaWineGlassAlt,
  FaTorah,
  FaBaby,
  FaDove,
  FaChevronDown,
  FaTimes,
} from "react-icons/fa";
import MenuIcon from "@mui/icons-material/Menu";
import logo from "../../assets/imgs/logo444.png";
import logokoshr from "../../assets/imgs/logokoshr.png";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

/* ============ טוקני עיצוב - שחור וזהב ============ */
const GOLD = "#D4AF37";
const GOLD_LIGHT = "#F3E2A0";
const GOLD_DEEP = "#9C7A1F";
const GOLD_GRADIENT = `linear-gradient(135deg, ${GOLD_LIGHT} 0%, ${GOLD} 48%, ${GOLD_DEEP} 100%)`;
const GOLD_LINE =
  "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.15) 15%, #D4AF37 50%, rgba(212,175,55,0.15) 85%, transparent 100%)";
const IVORY = "#F6F1E4";

const goldText = {
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

const NavbarHome = () => {
  const navigate = useNavigate();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  //  שליחת הנתונים לתפריט הגנרי
  const handleNavigateToBarMitzvah = () => {
    //   תפריט שבע ברכות מחליף את בר מצווה 
    
    // //בר מצווה
    // const eventImage =
    //   "https://res.cloudinary.com/dhkegagjk/image/upload/v1795002343/%D7%97%D7%92%D7%99%D7%92%D7%AA_%D7%91%D7%A8_%D7%95%D7%91%D7%AA_%D7%9E%D7%A6%D7%95%D7%95%D7%94_%D7%97%D7%92%D7%99%D7%92%D7%99%D7%AA_ypm6ct.png";

    // navigate("/GenericOrder", {
    //   state: {
    //     eventName: "בר/בת מצווה",
    //     minGuests: 60,
    //     pricePerDish: 110,
    //     selectionLimits: {
    //       salads: 8,
    //       first_courses: 2,
    //       main_courses: 2,
    //       side_dishes: 2,
    //     },
    //     eventImage,
    //     hiddenItems: {
    //       salads: [
    //         "חסה, שרי ונבטים ברוטב",
    //         "מטבוחה",
    //         "שרי בבזיליקום",
    //         "פלפל מתוק בצבעים",
    //         "סלט בטטה",
    //         "סלט ירוק",
    //       ],
    //       first_courses: [
    //         "נסיכת הנילוס מזרחי",
    //         "ארטישוק ממולא בשר",
    //         "כבדי עוף מוקפצים",
    //         "פילה סלמון ברוטב פסטו",
    //         "פילה סלמון ברוטב אדם",
    //         "מוסקה בשרית",
    //         "מאפה פילו במילוי פרגית",
    //         "קרואסון אסאדו",
    //         "דג טונה",
    //       ],
    //       main_courses: [
    //         "כרעיים עוף ממולא",
    //         "חזה עוף ממולא",
    //         "אצבעות אסאדו בסגנון השף",
    //         "צלי בקר מספר 5",
    //         "צלי בקר מספר 6",
    //         "בשר ראש עם חומוס",
    //         "פרגית ממולא",
    //       ],
    //       side_dishes: [
    //         "זיתים מרוקאים",
    //         "ארטישוק ופטריות",
    //         "קוסקוס + מרק ירקות",
    //         "טנזיה",
    //       ],
    //     },
    //   },
    // });

     //שבע ברכות 
    navigate("/GenericOrder", {
      state: {
        eventName: " שבע ברכות ",
        minGuests: 30,
        pricePerDish: 77,
        selectionLimits: {
          salads: 5,
          main_courses: 2,
          side_dishes: 2,
        },
        eventImage:
          "https://res.cloudinary.com/dhkegagjk/image/upload/v1795963455/%D7%9B%D7%A8%D7%98%D7%99%D7%A1_%D7%91%D7%A8%D7%9B%D7%95%D7%AA_%D7%A9%D7%91%D7%A2_%D7%91%D7%A8%D7%9B%D7%95%D7%AA_%D7%90%D7%9C%D7%92%D7%A0%D7%98%D7%99_u94vaz.png",
        hiddenItems: {
          salads: [
            "חסה, שרי ונבטים ברוטב",
            "סלט ירוק",
            "קינואה",
            "גזר מרוקאי מבושל",
            "תפו'א במיונז",
            "סלט בטטה",
          ],
          main_courses: [
            "כרעיים עוף ממולא",
            "חזה עוף ממולא",
            "אצבעות אסאדו בסגנון השף",
            "צלי בקר מספר 5",
            "צלי בקר מספר 6",
            "בשר ראש עם חומוס",
            "פרגית ממולא",
            "רוסטביף",
          ],
          side_dishes: ["ארטישוק ופטריות", "טנזיה", "פטוצ'יני"],
        },
      },
    });
  };


  const handleNavigateToBrit = () => {
    //ברית
    navigate("/GenericOrder", {
      state: {
        eventName: " ברית מילה  ",
        minGuests: 30,
        pricePerDish: 89,
        selectionLimits: {
          salads: 8,
          main_courses: 2,
          side_dishes: 3,
        },
        eventImage:
          "https://res.cloudinary.com/dhkegagjk/image/upload/v1752409193/%D7%91%D7%A8%D7%99%D7%AA_3_i9lfck.jpg",
        hiddenItems: {
          salads: [
            "קינואה",
            "גזר מרוקאי מבושל",
            "תפו'א במיונז",
            "חסה, שרי ונבטים ברוטב",
            "שרי בבזיליקום",
            "פלפל מתוק בצבעים",
            "סלט ירוק",
          ],
          main_courses: [
            "כרעיים עוף ממולא",
            "חזה עוף ממולא",
            "צלי בקר מספר 5",
            "בשר ראש עם חומוס",
            "פרגית ממולא",
            "רוסטביף",
          ],
          side_dishes: [
            "זיתים מרוקאים",
            "ארטישוק ופטריות",
            "טנזיה",
            "פטוצ'יני",
            "קוסקוס עם ירקות",
          ],
        },
      },
    });
  };
  const handleNavigateToRentals = () => {
    //אזכרות
    navigate("/GenericOrder", {
      state: {
        eventName: " אזכרות  ",
        minGuests: 30,
        pricePerDish: 77,
        selectionLimits: {
          salads: 5,
          main_courses: 2,
          side_dishes: 2,
        },
        eventImage:
          "https://res.cloudinary.com/dhkegagjk/image/upload/v1793523780/%D7%90%D7%95%D7%94%D7%9C_%D7%90%D7%96%D7%9B%D7%A8%D7%94_%D7%95%D7%A0%D7%A8_%D7%96%D7%99%D7%9B%D7%A8%D7%95%D7%9F_cnyrla.png",
        hiddenItems: {
          salads: [
            "חסה, שרי ונבטים ברוטב",
            "סלט ירוק",
            "קינואה",
            "גזר מרוקאי מבושל",
            "תפו'א במיונז",
            "סלט בטטה",
          ],
          main_courses: [
            "כרעיים עוף ממולא",
            "חזה עוף ממולא",
            "אצבעות אסאדו בסגנון השף",
            "צלי בקר מספר 5",
            "צלי בקר מספר 6",
            "בשר ראש עם חומוס",
            "פרגית ממולא",
            "רוסטביף",
          ],
          side_dishes: ["ארטישוק ופטריות", "טנזיה", "פטוצ'יני"],
        },
      },
    });
  };


  
  // קישורים לסוגים בתצוגת מובייל
  const dropdownItems = [
    { label: "חבילת שבת מפוארת", to: "/Sabbath", icon: FaWineGlassAlt },
    // { label: "חבילת בר/בת מצווה", onClick: handleNavigateToBarMitzvah, icon: FaTorah },
     { label: "חבילת שבע ברכות", onClick: handleNavigateToBarMitzvah, icon: FaTorah },
    { label: "חבילת ברית מילה", onClick: handleNavigateToBrit, icon: FaBaby },
    { label: "חבילת אזכרה", onClick: handleNavigateToRentals, icon: FaDove },
  ];

  // קישורים - מחשב
  const desktopLinks = [
    { label: "דף הבית", to: "/" },
    { label: "אוכל מוכן עד הבית", to: "/MainCourse" },
    { label: "שאלות ותשובות", to: "/FAQAccordion" },
    { label: "אודות", to: "/about" },
    { label: "צור קשר", to: "/contact" },
  ];

  // קישורים - מובייל
  const mobileLinks = [
    { label: "דף הבית", to: "/", icon: FaHome },
    { label: "אוכל מוכן עד הבית", to: "/MainCourse", icon: FaUtensils },
    { label: "אודות ", to: "/about", icon: FaInfoCircle },
    { label: "צור קשר", to: "/contact", icon: FaPhoneAlt },
    { label: "שאלות ותשובות", to: "/FAQAccordion", icon: FaQuestionCircle },
  ];

  /* עיגול זהב לאייקון */
  const iconBadge = (Icon, size = 38) => (
    <Box
      className="row-badge"
      sx={{
        width: size,
        height: size,
        minWidth: size,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: GOLD,
        fontSize: size * 0.42,
        background:
          "radial-gradient(circle at 30% 25%, rgba(243,226,160,0.22), rgba(212,175,55,0.06) 70%)",
        border: "1px solid rgba(212,175,55,0.4)",
        transition: "all 0.3s ease",
      }}
    >
      <Icon />
    </Box>
  );

  /* שורה בתפריט המובייל */
  const drawerRowSx = {
    gap: 1.8,
    py: 1.3,
    px: 1.6,
    my: 0.7,
    borderRadius: "16px",
    color: IVORY,
    border: "1px solid rgba(212,175,55,0.16)",
    background:
      "linear-gradient(135deg, rgba(255,255,255,0.045), rgba(255,255,255,0.01))",
    transition: "all 0.3s ease",
    "&:hover, &:active": {
      borderColor: "rgba(212,175,55,0.7)",
      background:
        "linear-gradient(135deg, rgba(212,175,55,0.18), rgba(212,175,55,0.04))",
      color: GOLD_LIGHT,
      transform: "translateX(-3px)",
    },
    "&:hover .row-badge, &:active .row-badge": {
      background: GOLD_GRADIENT,
      color: "#000",
      borderColor: "transparent",
    },
  };

  const rowAnim = (i) => ({
    initial: { opacity: 0, x: 24 },
    animate: { opacity: 1, x: 0 },
    transition: { delay: 0.08 + i * 0.05, duration: 0.35, ease: "easeOut" },
  });

  return (
    <Box
      dir="rtl"
      sx={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        height: "90px",

        // שחור עמוק בראש העמוד, זכוכית כהה בגלילה
        background: isScrolled
          ? "linear-gradient(180deg, rgba(8,8,8,0.78), rgba(0,0,0,0.6))"
          : "linear-gradient(180deg, #000000 0%, #0b0a07 100%)",
        backdropFilter: isScrolled ? "blur(16px) saturate(140%)" : "blur(0px)",
        WebkitBackdropFilter: isScrolled
          ? "blur(16px) saturate(140%)"
          : "blur(0px)",
        boxShadow: isScrolled
          ? "0 8px 30px rgba(0,0,0,0.45)"
          : "0 4px 24px rgba(0,0,0,0.7)",
        transition:
          "background 0.4s ease, backdrop-filter 0.4s ease, box-shadow 0.4s ease",

        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        boxSizing: "border-box",
        px: { xs: 1, md: 2 },

        // קו זהב עדין בתחתית
        "&::after": {
          content: '""',
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: "1px",
          background: GOLD_LINE,
          opacity: isScrolled ? 0.55 : 1,
          transition: "opacity 0.4s ease",
          pointerEvents: "none",
        },
      }}
    >
      {/* לוגו ראשי - מרכז בטלפון, צד שמאל במחשב */}
      <Box
        sx={{
          position: "absolute",
          left: { xs: "50%", md: 20 },
          top: "50%",
          transform: {
            xs: "translate(-50%, -50%)",
            md: "translateY(-35%)",
          },
          display: "flex",
          alignItems: "center",
          zIndex: 4,
        }}
      >
        <Link component={RouterLink} to="/" underline="none">
          <Box
            component="img"
            src={logo}
            alt="אולם האירועים הפנינה"
            sx={{
              width: { xs: "140px", sm: "200px", md: "200px" },
              height: { xs: "100px", sm: "200px", md: "150px" },
              position: "relative",
              maxHeight: "150px",
              borderRadius: "8px",
              marginTop: "auto",
              cursor: "pointer",
              objectFit: "cover",
              objectPosition: "left center",
              filter: "drop-shadow(0 4px 14px rgba(212,175,55,0.22))",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 0%, black 72%, rgba(0,0,0,0.85) 86%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, black 0%, black 72%, rgba(0,0,0,0.85) 86%, transparent 100%)",
            }}
          />
        </Link>
      </Box>

      {/* קישורים - מרכז הכותרת במחשב בלבד */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          position: "absolute",
          left: "50%",
          top: "50%",
          transform: "translate(-50%, -50%)",
          alignItems: "center",
          justifyContent: "center",
          gap: { md: 2, lg: 3.5 },
          whiteSpace: "nowrap",
        }}
      >
        {desktopLinks.map((link) => (
          <Link
            key={link.to}
            component={RouterLink}
            to={link.to}
            underline="none"
            sx={{
              position: "relative",
              py: 0.8,
              color: IVORY,
              fontSize: { md: "0.88rem", lg: "1rem" },
              fontWeight: 500,
              letterSpacing: "0.3px",
              transition: "color 0.3s ease",
              "&::after": {
                content: '""',
                position: "absolute",
                bottom: 0,
                left: "50%",
                width: 0,
                height: "2px",
                borderRadius: "2px",
                background: GOLD_GRADIENT,
                transform: "translateX(-50%)",
                transition: "width 0.35s ease",
              },
              "&:hover": {
                color: GOLD_LIGHT,
              },
              "&:hover::after": {
                width: "100%",
              },
            }}
          >
            {link.label}
          </Link>
        ))}

        {/* תפריט הזמנות אונליין */}
        <Box
          onMouseEnter={() => setIsDropdownOpen(true)}
          onMouseLeave={() => setIsDropdownOpen(false)}
          sx={{ position: "relative" }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 0.9,
              px: 2,
              py: 0.7,
              borderRadius: "999px",
              border: "1px solid rgba(212,175,55,0.55)",
              background: isDropdownOpen
                ? "linear-gradient(135deg, rgba(212,175,55,0.22), rgba(212,175,55,0.06))"
                : "linear-gradient(135deg, rgba(212,175,55,0.1), rgba(212,175,55,0.02))",
              boxShadow: isDropdownOpen
                ? "0 0 22px rgba(212,175,55,0.25)"
                : "none",
              transition: "all 0.3s ease",
            }}
          >
            <Link
              component={RouterLink}
              to="/OrdersOnline"
              underline="none"
              sx={{
                ...goldText,
                fontSize: { md: "0.88rem", lg: "1rem" },
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              הזמנות אונליין
            </Link>

            <Box
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                setIsDropdownOpen((prev) => !prev);
              }}
              sx={{
                display: "flex",
                alignItems: "center",
                cursor: "pointer",
                color: GOLD,
                fontSize: "0.72rem",
                transition: "transform 0.3s ease",
                transform: isDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
              }}
            >
              <FaChevronDown />
            </Box>
          </Box>

          <AnimatePresence>
            {isDropdownOpen && (
              <Box
                sx={{
                  position: "absolute",
                  top: "100%",
                  right: 0,
                  pt: 1.6,
                  zIndex: 999,
                }}
              >
                <motion.div
                  initial={{ opacity: 0, y: -10, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.97 }}
                  transition={{ duration: 0.25 }}
                  style={{
                    minWidth: 270,
                    padding: 8,
                    borderRadius: 18,
                    background:
                      "linear-gradient(160deg, rgba(20,18,12,0.97), rgba(4,4,4,0.98))",
                    border: "1px solid rgba(212,175,55,0.35)",
                    boxShadow:
                      "0 24px 60px rgba(0,0,0,0.75), 0 0 0 1px rgba(0,0,0,0.6), inset 0 1px 0 rgba(243,226,160,0.12)",
                    backdropFilter: "blur(18px)",
                    WebkitBackdropFilter: "blur(18px)",
                    overflow: "hidden",
                  }}
                >
                  {dropdownItems.map((item) => {
                    const Icon = item.icon;
                    return (
                      <Box
                        key={item.label}
                        onClick={() => {
                          if (item.onClick) {
                            item.onClick();
                          } else {
                            navigate(item.to);
                          }
                          setIsDropdownOpen(false);
                        }}
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          gap: 1.6,
                          p: "10px 12px",
                          borderRadius: "12px",
                          color: IVORY,
                          fontSize: "0.97rem",
                          cursor: "pointer",
                          transition: "all 0.25s ease",
                          "&:hover": {
                            background:
                              "linear-gradient(90deg, rgba(212,175,55,0.02), rgba(212,175,55,0.16))",
                            color: GOLD_LIGHT,
                            paddingRight: "16px",
                          },
                          "&:hover .row-badge": {
                            background: GOLD_GRADIENT,
                            color: "#000",
                            borderColor: "transparent",
                          },
                        }}
                      >
                        <Box className="row-badge" sx={{ display: "contents" }}>
                          {iconBadge(Icon, 36)}
                        </Box>
                        {item.label}
                      </Box>
                    );
                  })}
                </motion.div>
              </Box>
            )}
          </AnimatePresence>
        </Box>
      </Box>

      {/* לוגו כשרות - הכי ימינה במחשב */}
      <Box
        component="img"
        src={logokoshr}
        alt="כשר בהשגחת הרב מחפוד"
        sx={{
          display: { xs: "none", md: "block" },
          position: "absolute",
          right: { md: 8, lg: 12 },
          top: "50%",
          transform: "translateY(-50%)",
          width: 130,
          height: 140,
          objectFit: "contain",
          zIndex: 6,
        }}
      />

      {/* אייקונים - משמאל ללוגו הכשרות במחשב */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          position: "absolute",
          right: { md: 120, lg: 150 },
          top: "50%",
          transform: "translateY(-50%)",
          alignItems: "center",
          gap: 0.5,
          zIndex: 6,
        }}
      >
        <IconButton
          component={RouterLink}
          to="/PersonalAreaLogin"
          aria-label="אזור אישי"
          sx={{
            color: GOLD,
            p: 0.75,
            display: "flex",
            flexDirection: "column",
            gap: 0.3,
            transition: "all 0.3s ease",
            "&:hover": {
              color: GOLD_LIGHT,
              backgroundColor: "rgba(212,175,55,0.1)",
            },
          }}
        >
          <BsPersonCircle size={20} />

          <Typography
            sx={{
              textAlign: "center",
              color: IVORY,
              fontSize: "9px",
              lineHeight: 1,
              letterSpacing: "0px",
              whiteSpace: "nowrap",
            }}
          >
            אזור אישי
          </Typography>
        </IconButton>
      </Box>

      {/* אייקונים ולוגו כשרות - טלפון בצד שמאל */}
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          position: "absolute",
          left: 4,
          top: "50%",
          transform: "translateY(-50%)",
          alignItems: "center",
          justifyContent: "center",
          gap: 0,
          zIndex: 6,
        }}
      >
        <IconButton
          component={RouterLink}
          to="/PersonalAreaLogin"
          aria-label="אזור אישי"
          sx={{
            color: GOLD,
            p: 0.4,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 0.3,
            "&:hover": { color: GOLD_LIGHT },
          }}
        >
          <BsPersonCircle size={17} />

          <Typography
            sx={{
              textAlign: "center",
              color: IVORY,
              fontSize: "8px",
              lineHeight: 1,
              letterSpacing: "0px",
              whiteSpace: "nowrap",
            }}
          >
            אזור אישי
          </Typography>
        </IconButton>

        <Box
          component="img"
          src={logokoshr}
          alt="כשר בהשגחת הרב מחפוד"
          sx={{
            width: 70,
            height: 80,
            objectFit: "contain",
            ml: 1,
          }}
        />
      </Box>

      {/* תפריט מובייל - שלושת הפסים בצד ימין */}
      <Box
        sx={{
          display: { xs: "flex", md: "none" },
          position: "absolute",
          right: 8,
          top: "50%",
          transform: "translateY(-50%)",
          zIndex: 5,
        }}
      >
        <IconButton
          onClick={toggleDrawer(true)}
          aria-label="פתיחת תפריט"
          sx={{
            color: GOLD,
            width: 46,
            height: 46,
            border: "1px solid rgba(212,175,55,0.5)",
            background:
              "linear-gradient(135deg, rgba(212,175,55,0.14), rgba(212,175,55,0.02))",
            transition: "all 0.3s ease",
            "&:hover, &:active": {
              color: GOLD_LIGHT,
              boxShadow: "0 0 18px rgba(212,175,55,0.3)",
            },
          }}
        >
          <MenuIcon fontSize="medium" />
        </IconButton>

        <Drawer
          anchor="right"
          open={drawerOpen}
          onClose={toggleDrawer(false)}
          ModalProps={{
            BackdropProps: {
              sx: {
                backgroundColor: "rgba(0,0,0,0.7)",
                backdropFilter: "blur(4px)",
              },
            },
          }}
          PaperProps={{
            sx: {
              width: "min(86vw, 340px)",
              color: IVORY,
              background:
                "radial-gradient(120% 60% at 100% 0%, rgba(212,175,55,0.14), transparent 55%), linear-gradient(180deg, #0c0b08 0%, #000000 100%)",
              borderLeft: "1px solid rgba(212,175,55,0.45)",
              borderRadius: "28px 0 0 28px",
              boxShadow: "-20px 0 60px rgba(0,0,0,0.8)",
              overflowX: "hidden",
            },
          }}
        >
          <Box
            dir="rtl"
            sx={{
              p: 2,
              pb: 3,
              display: "flex",
              flexDirection: "column",
              minHeight: "100%",
              boxSizing: "border-box",
            }}
          >
            {/* כותרת הדיאלוג */}
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                pb: 1.5,
                position: "relative",
                "&::after": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: 0,
                  height: "1px",
                  background: GOLD_LINE,
                },
              }}
            >
              <Box
                component="img"
                src={logo}
                alt="אולם האירועים הפנינה"
                sx={{
                  height: 64,
                  maxWidth: 170,
                  objectFit: "contain",
                  objectPosition: "right center",
                }}
              />
              <IconButton
                onClick={toggleDrawer(false)}
                aria-label="סגירת תפריט"
                sx={{
                  color: GOLD,
                  width: 40,
                  height: 40,
                  border: "1px solid rgba(212,175,55,0.4)",
                  "&:hover": {
                    background: GOLD_GRADIENT,
                    color: "#000",
                  },
                }}
              >
                <FaTimes size={15} />
              </IconButton>
            </Box>

            <List sx={{ pt: 1.5 }}>
              {mobileLinks.map((link, i) => {
                const Icon = link.icon;
                return (
                  <motion.div key={link.to} {...rowAnim(i)}>
                    <ListItem disablePadding>
                      <ListItemButton
                        component={RouterLink}
                        to={link.to}
                        onClick={toggleDrawer(false)}
                        sx={drawerRowSx}
                      >
                        <Box className="row-badge" sx={{ display: "contents" }}>
                          {iconBadge(Icon)}
                        </Box>
                        <ListItemText
                          primary={link.label}
                          primaryTypographyProps={{
                            fontSize: "1.02rem",
                            fontWeight: 500,
                          }}
                          sx={{ textAlign: "right" }}
                        />
                      </ListItemButton>
                    </ListItem>
                  </motion.div>
                );
              })}

              {/* מפריד - סוגי חבילות */}
              <motion.div {...rowAnim(mobileLinks.length)}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    my: 2.5,
                  }}
                >
                  <Box
                    sx={{
                      flex: 1,
                      height: "1px",
                      background:
                        "linear-gradient(270deg, rgba(212,175,55,0.7), transparent)",
                    }}
                  />
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      fontWeight: 700,
                      fontSize: "1.05rem",
                      ...goldText,
                    }}
                  >
                    <FaShoppingBasket style={{ color: GOLD }} />
                    סוגי חבילות
                  </Box>
                  <Box
                    sx={{
                      flex: 1,
                      height: "1px",
                      background:
                        "linear-gradient(90deg, rgba(212,175,55,0.7), transparent)",
                    }}
                  />
                </Box>
              </motion.div>

              {dropdownItems.map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.label}
                    {...rowAnim(mobileLinks.length + 1 + i)}
                  >
                    <ListItem disablePadding>
                      <ListItemButton
                        component={item.to ? RouterLink : "div"}
                        to={item.to}
                        onClick={() => {
                          if (item.onClick) {
                            item.onClick();
                          }

                          toggleDrawer(false)();
                        }}
                        sx={drawerRowSx}
                      >
                        <Box className="row-badge" sx={{ display: "contents" }}>
                          {iconBadge(Icon)}
                        </Box>
                        <ListItemText
                          primary={item.label}
                          primaryTypographyProps={{
                            fontSize: "1.02rem",
                            fontWeight: 500,
                          }}
                          sx={{ textAlign: "right" }}
                        />
                      </ListItemButton>
                    </ListItem>
                  </motion.div>
                );
              })}
            </List>

            {/* לוגו כשרות בתחתית הדיאלוג */}
            <Box
              sx={{
                mt: "auto",
                pt: 2,
                display: "flex",
                justifyContent: "center",
                position: "relative",
                "&::before": {
                  content: '""',
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 0,
                  height: "1px",
                  background: GOLD_LINE,
                },
              }}
            >
              <Box
                component="img"
                src={logokoshr}
                alt="כשר בהשגחת הרב מחפוד"
                sx={{ height: 84, objectFit: "contain", opacity: 0.95 }}
              />
            </Box>
          </Box>
        </Drawer>
      </Box>
    </Box>
  );
};

export default NavbarHome;