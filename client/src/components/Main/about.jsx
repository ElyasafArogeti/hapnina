import React from 'react';
import { Helmet } from "react-helmet-async";
import { Box, Typography, Container, Button, IconButton } from '@mui/material';
import NavbarHome from './NavbarHome';
import TextMove from './textMove';
import Grid from '@mui/material/Grid2';
import Footer from './Footer';
import ContactSection from "./ContactSection";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import { BsWhatsapp, BsTelephoneOutbound } from 'react-icons/bs';
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PhoneIcon from "@mui/icons-material/Phone";



// אודות

/* ============ טוקני עיצוב - שחור וזהב ============ */
const GOLD = "#D4AF37";
const GOLD_LIGHT = "#F3E2A0";
const GOLD_DEEP = "#9C7A1F";
const GOLD_GRADIENT = `linear-gradient(135deg, ${GOLD_LIGHT} 0%, ${GOLD} 48%, ${GOLD_DEEP} 100%)`;
const GOLD_LINE =
  "linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.2) 15%, #D4AF37 50%, rgba(212,175,55,0.2) 85%, transparent 100%)";
const IVORY = "#F6F1E4";
const SOFT_TEXT = "#CFC8B4";
const SERIF = "'Frank Ruhl Libre', 'David Libre', Georgia, serif";

const goldText = {
  background: GOLD_GRADIENT,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
};

/* מסגרת זהב מוזזת סביב תמונה */
const imageFrameSx = (side) => ({
  position: "relative",
  width: "92%",
  mx: "auto",
  "&::before": {
    content: '""',
    position: "absolute",
    top: 16,
    [side]: -16,
    width: "100%",
    height: "100%",
    border: `1px solid ${GOLD}`,
    borderRadius: "14px",
    opacity: 0.7,
    zIndex: 0,
  },
  "& img": {
    position: "relative",
    zIndex: 1,
    display: "block",
    width: "100%",
    borderRadius: "14px",
    boxShadow: "0 20px 50px rgba(0,0,0,0.7)",
    border: "1px solid rgba(212,175,55,0.35)",
  },
});

const sectionTitleSx = {
  fontFamily: SERIF,
  fontSize: { xs: "2rem", md: "2.6rem" },
  fontWeight: 700,
  textAlign: "right",
  paddingRight: "1.5rem",
  lineHeight: 1.2,
  ...goldText,
};

/* מפריד זהב עם יהלום באמצע */
const GoldDivider = () => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 2,
      maxWidth: 420,
      mx: "auto",
      my: { xs: 5, md: 7 },
      px: 3,
    }}
  >
    <Box sx={{ flex: 1, height: "1px", background: GOLD_LINE }} />
    <Box
      sx={{
        width: 10,
        height: 10,
        transform: "rotate(45deg)",
        background: GOLD_GRADIENT,
      }}
    />
    <Box sx={{ flex: 1, height: "1px", background: GOLD_LINE }} />
  </Box>
);

const About = () => {
  return (
    <Box
      sx={{
        backgroundColor: '#050505',
        backgroundImage:
          "radial-gradient(70% 40% at 50% 0%, rgba(212,175,55,0.08), transparent 70%)",
        width: '100%',
        direction: 'rtl',
        color: IVORY,
      }}
    >
        <Helmet>
        <title>אודות | קייטרינג הפנינה</title>
        <meta
          name="description"
          content="הסיפור של קייטרינג הפנינה: למעלה מ-15 שנה של קייטרינג כשר למהדרין לאירועים, אזכרות, בר מצווה ואירועי חברה."
        />
        <link rel="canonical" href="https://cateringhapnina.co.il/about" />
      </Helmet>

      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700;900&display=swap');`}
      </style>

      <NavbarHome sx={{ padding: 0, margin: 0 }} />
      <br /> <br /> <br /><br />
      <TextMove />
      <Container disableGutters={true} maxWidth={false} sx={{ padding: 0 }}>
        {/* כותרת על תמונה */}
        <Box
          sx={{
            position: "relative",
            width: "100%",
            height: { xs: "300px", md: "440px" },
            overflow: "hidden",
            borderBottom: "1px solid rgba(212,175,55,0.5)",
          }}
        >
          {/* תמונת רקע */}
          <Box
            component="img"
            src="https://res.cloudinary.com/dhkegagjk/image/upload/v1755207429/%D7%94%D7%A1%D7%99%D7%A4%D7%95%D7%A8_m6vugz.webp"
            alt="אולם האירועים הפנינה"
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              filter: "brightness(38%)",
              backgroundPosition: "center",
              zIndex: 1,
            }}
          />

          {/* שכבת כהות והדרגה לשחור */}
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              zIndex: 2,
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0) 40%, #050505 100%)",
            }}
          />

          {/* טקסט עם אנימציה */}
          <Box
            sx={{
              position: "absolute",
              top: "50%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              zIndex: 3,
              textAlign: "center",
              width: "90%",
              opacity: 0,
              animation: "fadeInUp 1.8s ease-out forwards",
            }}
          >
            <Box
              sx={{
                width: 90,
                height: "2px",
                mx: "auto",
                mb: 2.5,
                background: GOLD_LINE,
              }}
            />
            <Typography
              variant="h3"
              sx={{
                fontFamily: SERIF,
                fontWeight: 900,
                fontSize: { xs: "2.6rem", md: "4.2rem" },
                letterSpacing: "1px",
                textShadow: "0px 4px 20px rgba(0,0,0,0.8)",
                ...goldText,
              }}
            >
              הסיפור שלנו
            </Typography>
            <Box
              sx={{
                width: 90,
                height: "2px",
                mx: "auto",
                mt: 2.5,
                background: GOLD_LINE,
              }}
            />
          </Box>

          {/* אנימציית fadeInUp */}
          <style>
            {`
      @keyframes fadeInUp {
        0% {
          opacity: 0;
          transform: translate(-50%, 30%);
        }
        100% {
          opacity: 1;
          transform: translate(-50%, -50%);
        }
      }
    `}
          </style>
        </Box>

        {/* חלק אודות ------------------------------------------------------------------*/}
        <Grid
          container
          spacing={{ xs: 4, md: 6 }}
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            maxWidth: '1200px',
            margin: '0 auto', // ממרכז את התוכן
            paddingTop: { xs: '3rem', md: '4.5rem' },
            px: { xs: 1, md: 2 },
          }}
        >
          {/* טקסט בצד ימין */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <p
              style={{
                fontSize: '15px',
                textAlign: 'right',
                paddingRight: '1.5rem',
                color: GOLD,
                margin: '0 0 6px',
                letterSpacing: '0.5px',
              }}
            >
              {' '}
              הסיפור שלנו ❕{' '}
            </p>
            <Typography
              variant="h1"
              sx={{
                ...sectionTitleSx,
                marginBottom: '1rem',
              }}
            >
              אז מי אנחנו ?
            </Typography>
            <Box
              sx={{
                mr: '1.5rem',
                width: 70,
                height: "2px",
                background: GOLD_GRADIENT,
                borderRadius: 2,
                mb: 1,
              }}
            />
            <Typography
              variant="body1"
              sx={{
                textAlign: 'right',
                paddingRight: '1.5rem',
                fontFamily: 'Arial, sans-serif',
                margin: '20px 0',
                fontSize: {
                  xs: '15px',
                  sm: '16px',
                },
                lineHeight: 2,
                color: SOFT_TEXT,
                "& strong": { color: GOLD_LIGHT },
              }}
            >
              ברוכים הבאים לקייטרינג <strong>"הפנינה"</strong> 🌟<br />
              קייטרינג הפנינה נולד מתוך חזון להעניק חוויית אירוח יוקרתית, מרגשת ובלתי נשכחת.<br />
              עם שנים של ניסיון, מקצועיות ואהבה אמיתית לאוכל – הפכנו את ההגשה לאמנות, ואת הטעם לחוויה. <br />
              אנו מתמחים ביצירת תפריטים עשירים, טריים וכשרים למהדרין, בהתאמה אישית לאירועים מכל סוג וגודל.<br />
              צוות השפים, המלצרים והמפיקים שלנו כאן כדי ללוות אתכם – מהרגע הראשון ועד הקינוח האחרון.<br />
              נשמח לקחת חלק ברגעים החשובים שלכם, ולהפוך כל אירוע לחגיגה של טעמים, יופי וסטייל.
            </Typography>
          </Grid>

          {/* תמונה בצד שמאל */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={imageFrameSx("left")}>
              <img
                src="https://res.cloudinary.com/dhkegagjk/image/upload/v1752411435/IMG-20250713-WA0115_jsponj.jpg"
                alt="logo"
              />
            </Box>
          </Grid>
        </Grid>

        {/* רווח בין החלקים */}
        <GoldDivider />

        <ContactSection />

        <GoldDivider />

        {/* חלק היסטוריה */}
        <Grid
          container
          spacing={{ xs: 4, md: 6 }}
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            maxWidth: '1200px',
            margin: '0 auto', // ממרכז את התוכן
            paddingTop: { xs: '1rem', md: '2rem' },
            pb: { xs: 6, md: 9 },
            px: { xs: 1, md: 2 },
          }}
        >
          {/* טקסט בצד ימין */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Typography
              variant="h1"
              sx={{ ...sectionTitleSx, mb: 1.5 }}
            >
              ההיסטורייה שלנו !!
            </Typography>
            <Box
              sx={{
                mr: '1.5rem',
                width: 70,
                height: "2px",
                background: GOLD_GRADIENT,
                borderRadius: 2,
                mb: 2,
              }}
            />
            <Typography
              variant="body1"
              sx={{
                textAlign: 'right',
                paddingRight: '1.5rem',
                paddingLeft: '1.5rem',
                fontFamily: 'Arial, sans-serif',
                fontSize: { xs: '16px', md: '17px' },
                lineHeight: 1.9,
                color: SOFT_TEXT,
              }}
            >
              קייטרינג הפנינה קיים למעלה מ-15 שנה, הבישול הביתי באיכות מרבית והמטבח הנקי
              חומרי הגלם האיכותיים והטריים הביאו את שמם הטוב למרחוק<br /><br /> בקייטרינג לא מתפשרים על
              כשרות ולכן הכשרות שלנו היא למהדרין בדץ יורד דעה הרב מחפוד <br /><br /> המשגיח נמצא כל יום
              מפתיחה ועד סגירה והוא אחראי שכל חומרי הגלם יהיו כשרים למהדרין,וכן שהבישול
              יהיה בישול יהודי ואופן ההכנה יהיה לפי כל כללי ההלכה<br /><br />
              הניסיון של 15 שנה באירועים גדולים וקטנים מקנה לכם שקט נפשי שהאירוע שלכם יהיה
              ברמה הגבוהה ביותר <br /><br />
              בכל אירוע אנו מספקים מנהל אירועים
              מקצועי, שירות מלצרים אדיב ואיכותי , אנשי מטבח מהמומחים בתחום
              <br /><br />
              המוטו שלנו הוא שהאירוע שלכם זה האירוע שלנו<br /><br /> על אף
              כל היתרונות שלנו, המחירים שלנו הינם מהזולים בשוק וזה לא בא על חשבון האיכות
              <br /><br />
              צלצלו עכשיו וקבלו הצעת מחיר משתלמת לאירוע הבא שלכם
            </Typography>
            <Box sx={{ pr: '1.5rem' }}>
              <Button
                variant="contained"
                endIcon={<ArrowBackIcon />}
                sx={{
                  marginTop: 3,
                  paddingX: 4,
                  paddingY: 1.5,
                  fontSize: "1rem",
                  fontWeight: "bold",
                  borderRadius: 8,
                  color: "#14110a",
                  background: GOLD_GRADIENT,
                  boxShadow: "0 8px 24px rgba(212,175,55,0.28)",
                  transition: "all 0.3s ease",
                  "&:hover": {
                    background: `linear-gradient(135deg, #fff1bd 0%, ${GOLD_LIGHT} 50%, ${GOLD} 100%)`,
                    boxShadow: "0 10px 30px rgba(212,175,55,0.45)",
                    transform: "translateY(-2px)",
                  },
                }}
                href="/contact"
              >
                <Typography variant="button">צורו איתנו קשר</Typography>
              </Button>
              <Box display="flex" justifyContent="flex-start" alignItems="center" gap={2} mt={2.5}>
                <IconButton
                  href="tel:0795152820"
                  target="_blank"
                  aria-label="התקשרו אלינו"
                  sx={{
                    width: 48,
                    height: 48,
                    color: GOLD,
                    border: "1px solid rgba(212,175,55,0.6)",
                    background: "rgba(212,175,55,0.08)",
                    transition: "all 0.3s ease",
                    '&:hover': {
                      background: GOLD_GRADIENT,
                      color: "#000",
                    },
                  }}
                >
                  <BsTelephoneOutbound size={20} />
                </IconButton>
                <IconButton
                  href="https://wa.me/+972548520195"
                  target="_blank"
                  aria-label="וואטסאפ"
                  sx={{
                    width: 48,
                    height: 48,
                    color: "#25D366",
                    border: "1px solid rgba(37,211,102,0.6)",
                    background: "rgba(37,211,102,0.08)",
                    transition: "all 0.3s ease",
                    '&:hover': { backgroundColor: '#25D366', color: "#fff" },
                  }}
                >
                  <BsWhatsapp size={20} />
                </IconButton>
              </Box>
            </Box>
          </Grid>

          {/* תמונה בצד ימין */}
          <Grid size={{ xs: 12, sm: 6 }}>
            <Box sx={imageFrameSx("right")}>
              <img
                src="https://res.cloudinary.com/dhkegagjk/image/upload/v1752410371/IMG-20250713-WA0106_oenesp.jpg"
                alt="logo"
              />
            </Box>
          </Grid>
        </Grid>
        <Box></Box>
      </Container>
      <Footer />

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
            boxShadow: "0 5px 18px rgba(0,0,0,0.5)",
            border: "2px solid #0b0b0b",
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
            background: GOLD_GRADIENT,
            boxShadow: "0 5px 18px rgba(0,0,0,0.5)",
            border: "2px solid #0b0b0b",
            transition: "transform .25s ease, box-shadow .25s ease",
            "&:hover": {
              background: "linear-gradient(135deg, #ffe9a8, #d4b45f)",
              transform: "scale(1.08)",
              boxShadow: "0 8px 22px rgba(198,162,75,0.4)",
            },
          }}
        >
          <PhoneIcon sx={{ fontSize: { xs: 26, md: 30 } }} />
        </IconButton>
      </Box>
    </Box>
  );
};

export default About;