import React, { useState } from 'react';
import { Helmet } from "react-helmet-async";
import axiosInstance from '../axiosInstance';

import {
  Box,
  Container,
  Typography,
  TextField,
  Button,
  Snackbar,
  Alert,
  Card,
  CardContent,
  Divider,
  MenuItem,
  Stack,
  IconButton,
} from '@mui/material';

import {
  Phone,
  Email,
  LocationOn,
  AccessTime,
  WhatsApp,
  Send,
  EventAvailable,
  Favorite,
} from '@mui/icons-material';

import { motion } from 'framer-motion';

import NavbarHome from './NavbarHome';
import Footer from './Footer';
import TextMove from "./textMove";

import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PhoneIcon from "@mui/icons-material/Phone";

/* ============ טוקני עיצוב - שחור וזהב ============ */
const gold = '#D4AF37';
const goldLight = '#F3E2A0';
const goldDeep = '#9C7A1F';
const goldGradient = `linear-gradient(135deg, ${goldLight} 0%, ${gold} 48%, ${goldDeep} 100%)`;
const goldLine =
  'linear-gradient(90deg, transparent 0%, rgba(212,175,55,0.2) 15%, #D4AF37 50%, rgba(212,175,55,0.2) 85%, transparent 100%)';
const ivory = '#F6F1E4';
const softText = '#CFC8B4';
const mutedText = '#A99F86';
const serif = "'Frank Ruhl Libre', 'David Libre', Georgia, serif";

const goldText = {
  background: goldGradient,
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent',
  backgroundClip: 'text',
};

/* סגנון שדות הטופס - כהה עם פוקוס זהב */
const fieldSx = {
  '& .MuiOutlinedInput-root': {
    color: ivory,
    borderRadius: '14px',
    background: 'rgba(255,255,255,0.035)',
    transition: 'all 0.3s ease',
    '& fieldset': { borderColor: 'rgba(212,175,55,0.28)', transition: 'all 0.3s ease' },
    '&:hover fieldset': { borderColor: 'rgba(212,175,55,0.65)' },
    '&.Mui-focused fieldset': { borderColor: gold, borderWidth: 1.5 },
    '&.Mui-focused': { boxShadow: '0 0 0 4px rgba(212,175,55,0.12)' },
    '& input:-webkit-autofill': {
      WebkitBoxShadow: '0 0 0 100px #14110a inset',
      WebkitTextFillColor: ivory,
      caretColor: ivory,
      borderRadius: '14px',
    },
  },
  '& .MuiInputLabel-root': { color: mutedText },
  '& .MuiInputLabel-root.Mui-focused': { color: goldLight },
  '& .MuiSvgIcon-root': { color: gold },
};

const menuPaperSx = {
  mt: 1,
  borderRadius: '14px',
  background: 'linear-gradient(160deg, #17140c, #050505)',
  border: '1px solid rgba(212,175,55,0.35)',
  boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
  '& .MuiMenuItem-root': {
    color: ivory,
    py: 1.2,
    transition: 'all 0.2s ease',
    '&:hover': { background: 'rgba(212,175,55,0.14)', color: goldLight },
    '&.Mui-selected': { background: 'rgba(212,175,55,0.2)', color: goldLight },
  },
};

const orbs = [
  { size: 240, top: '-10%', left: '6%', delay: '0s', dur: '10s' },
  { size: 150, top: '58%', left: '80%', delay: '1.5s', dur: '12s' },
  { size: 100, top: '15%', left: '68%', delay: '3s', dur: '8s' },
  { size: 180, top: '64%', left: '22%', delay: '2s', dur: '13s' },
];

/* עטיפת כניסה בגלילה */
const Reveal = ({ children, delay = 0, y = 36, x = 0, sx, ...rest }) => (
  <motion.div
    initial={{ opacity: 0, y, x }}
    whileInView={{ opacity: 1, y: 0, x: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.65, delay, ease: 'easeOut' }}
    style={sx}
    {...rest}
  >
    {children}
  </motion.div>
);

const Contact = () => {

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    eventType: '',
    message: '',
  });

  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState('success');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      // שים לב: יש לוודא שגם השרת מקבל eventType
      await axiosInstance.post('/api/contact', formData);

      setFormData({
        fullName: '',
        phone: '',
        eventType: '',
        message: '',
      });

      setSnackbarMessage('תודה שפניתם אלינו! נחזור אליכם בהקדם.');
      setSnackbarSeverity('success');

    } catch (error) {
      console.error('Contact form error:', error);

      setSnackbarMessage('אירעה שגיאה בשליחת ההודעה. אנא נסו שוב.');
      setSnackbarSeverity('error');

    } finally {
      setLoading(false);
      setOpenSnackbar(true);
    }
  };

  const contactItems = [
    {
      icon: <Phone />,
      title: 'מספר הטלפון שלנו',
      value: '079-5152820',
      link: "tel:0795152820",
    },
    {
      icon: <Email />,
      title: 'דואר אלקטרוני',
      value: 'hpnina6600200@gmail.com',
      link: 'mailto:hpnina6600200@gmail.com',
    },
    {
      icon: <LocationOn />,
      title: 'המיקום שלנו',
      value: 'גבעת שאול - ירושלים',
      link: null,
    },
    {
      icon: <AccessTime />,
      title: 'שעות פעילות',
      value: 'א-ה - 10:00 - 20:00',
      link: null,
    },
  ];

  return (
    <Box
      sx={{
        backgroundColor: '#050505',
        backgroundImage:
          'radial-gradient(70% 30% at 50% 0%, rgba(212,175,55,0.08), transparent 70%)',
        direction: 'rtl',
        minHeight: '100vh',
        color: ivory,
         width: '100%',
        overflowX: 'clip',   // <-- זה התיקון
      }}
    >
      <Helmet>
        <title>צור קשר | קייטרינג הפנינה</title>
        <meta
          name="description"
          content="צרו קשר עם קייטרינג הפנינה: התקשרו, שלחו הודעה בוואטסאפ או השאירו פרטים וקבלו הצעת מחיר לאירוע שלכם."
        />
        <link rel="canonical" href="https://cateringhapnina.co.il/contact" />
      </Helmet>
      
      <style>
        {`
          html, body { overflow-x: hidden; max-width: 100%; }
          
          @import url('https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700;900&display=swap');

          @keyframes ctFadeInUp {
            0%   { opacity: 0; transform: translateY(30px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes ctShimmer {
            0%   { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
          }
          @keyframes ctFloat {
            0%, 100% { transform: translateY(0) scale(1); }
            50%      { transform: translateY(-28px) scale(1.06); }
          }
          @keyframes ctLineGrow {
            0%   { transform: scaleX(0); opacity: 0; }
            100% { transform: scaleX(1); opacity: 1; }
          }
          @keyframes ctPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(212,175,55,0.45); }
            50%      { box-shadow: 0 0 0 14px rgba(212,175,55,0); }
          }
          @keyframes ctShine {
            0%   { transform: translateX(120%) skewX(-20deg); }
            100% { transform: translateX(-220%) skewX(-20deg); }
          }
          @media (prefers-reduced-motion: reduce) {
            .ct-anim { animation: none !important; opacity: 1 !important; transform: none !important; }
          }
        `}
      </style>

      <NavbarHome />
      <br /><br /><br /><br />
      <TextMove />

      {/* HERO */}

      <Box
        sx={{
          position: 'relative',
          minHeight: { xs: 340, md: 500 },
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          overflow: 'hidden',
          borderBottom: '1px solid rgba(212,175,55,0.5)',
          backgroundImage: `
            linear-gradient(rgba(5,5,5,0.7), rgba(5,5,5,0.7)),
            url("https://res.cloudinary.com/dhkegagjk/image/upload/v1756303986/ChatGPT_Image_Aug_27_2025_05_12_17_PM_ycjcjb.png")
          `,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* הדרגה לשחור בתחתית */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            background:
              'linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 45%, #050505 100%)',
          }}
        />

        {/* אורבים זהובים צפים */}
        {orbs.map((o, i) => (
          <Box
            key={i}
            className="ct-anim"
            sx={{
              position: 'absolute',
              top: o.top,
              left: o.left,
              width: o.size,
              height: o.size,
              borderRadius: '50%',
              zIndex: 1,
              pointerEvents: 'none',
              background:
                'radial-gradient(circle, rgba(212,175,55,0.22) 0%, rgba(212,175,55,0) 70%)',
              animation: `ctFloat ${o.dur} ease-in-out ${o.delay} infinite`,
            }}
          />
        ))}

        <Container maxWidth="md" sx={{ position: 'relative', zIndex: 2 }}>
          <Box
            className="ct-anim"
            sx={{
              width: 100,
              height: '2px',
              mx: 'auto',
              mb: 2.5,
              background: goldLine,
              opacity: 0,
              animation: 'ctLineGrow 1.2s ease-out 0.2s forwards',
            }}
          />

          <Typography
            className="ct-anim"
            sx={{
              color: goldLight,
              fontSize: 16,
              fontWeight: 500,
              mb: 2,
              opacity: 0,
              animation: 'ctFadeInUp 1s ease-out 0.3s forwards',
            }}
          >
            קייטרינג הפנינה
          </Typography>

          <Typography
            variant="h2"
            className="ct-anim"
            sx={{
              fontFamily: serif,
              fontWeight: 900,
              fontSize: { xs: '2.7rem', md: '4.8rem' },
              mb: 3,
              lineHeight: 1.15,
              opacity: 0,
              animation:
                'ctFadeInUp 1.4s ease-out 0.45s forwards, ctShimmer 5s linear 2s infinite',
              background: `linear-gradient(110deg, ${goldDeep} 0%, ${goldLight} 25%, ${gold} 50%, ${goldLight} 75%, ${goldDeep} 100%)`,
              backgroundSize: '200% 100%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.8))',
            }}
          >
            נשמח להכיר אתכם
          </Typography>

          <Typography
            className="ct-anim"
            sx={{
              color: '#f5f0e8',
              fontSize: { xs: '1rem', md: '1.3rem' },
              maxWidth: 650,
              mx: 'auto',
              lineHeight: 1.9,
              opacity: 0,
              animation: 'ctFadeInUp 1.2s ease-out 0.8s forwards',
            }}
          >
            כל אירוע מיוחד מתחיל בשיחה אחת.
            אנחנו כאן כדי להקשיב, לייעץ ולעזור לכם
            להפוך את החלום שלכם לחוויה בלתי נשכחת.
          </Typography>

          <Button
            href="#contact-form"
            variant="contained"
            className="ct-anim"
            sx={{
              mt: 5,
              px: 6,
              py: 1.7,
              color: '#14110a',
              fontWeight: 'bold',
              background: goldGradient,
              borderRadius: '30px',
              fontSize: 17,
              position: 'relative',
              overflow: 'hidden',
              opacity: 0,
              boxShadow: '0 10px 30px rgba(212,175,55,0.3)',
              animation:
                'ctFadeInUp 1.2s ease-out 1.1s forwards, ctPulse 2.6s ease-out 2.4s infinite',
              transition: 'transform 0.3s ease, box-shadow 0.3s ease',
              '&::after': {
                content: '""',
                position: 'absolute',
                top: 0,
                right: 0,
                width: '40%',
                height: '100%',
                background:
                  'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)',
                transform: 'translateX(120%) skewX(-20deg)',
              },
              '&:hover': {
                background: goldGradient,
                transform: 'translateY(-3px)',
                boxShadow: '0 14px 38px rgba(212,175,55,0.5)',
              },
              '&:hover::after': { animation: 'ctShine 0.9s ease' },
            }}
          >
            בואו נדבר
          </Button>
        </Container>
      </Box>

      {/* INTRO */}

      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 11 } }}>

        <Reveal>
          <Box textAlign="center" mb={{ xs: 6, md: 8 }}>

            <Typography
              sx={{
                color: gold,
                fontWeight: 600,
                mb: 2,
                letterSpacing: 2,
              }}
            >
              WE ARE HERE FOR YOU
            </Typography>

            <Typography
              variant="h3"
              sx={{
                fontFamily: serif,
                fontWeight: 700,
                fontSize: { xs: '1.9rem', md: '2.9rem' },
                mb: 2.5,
                lineHeight: 1.25,
                ...goldText,
              }}
            >
              בואו נתכנן יחד את האירוע שלכם
            </Typography>

            <Box
              sx={{
                width: 80,
                height: '2px',
                mx: 'auto',
                mb: 3,
                background: goldLine,
              }}
            />

            <Typography
              sx={{
                color: softText,
                maxWidth: 700,
                mx: 'auto',
                lineHeight: 2,
                fontSize: { xs: '1rem', md: '1.1rem' },
              }}
            >
              בין אם אתם מתכננים חתונה, בר מצווה, בת מצווה,
              אירוע משפחתי או חגיגה מיוחדת –
              אנחנו כאן בשבילכם לכל שאלה, התייעצות ותכנון.
              השאירו פרטים ונחזור אליכם בהקדם.
            </Typography>

          </Box>
        </Reveal>

        {/* CONTACT CARDS */}

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: {
              xs: '1fr',
              sm: 'repeat(2, 1fr)',
              md: 'repeat(4, 1fr)',
            },
            gap: { xs: 3, md: 3.5 },
            mb: { xs: 9, md: 13 },
          }}
        >

          {contactItems.map((item, index) => (

            <Reveal key={index} delay={index * 0.1} sx={{ height: '100%' }}>
              <Card
                elevation={0}
                sx={{
                  height: '100%',
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: '20px',
                  background:
                    'linear-gradient(160deg, rgba(255,255,255,0.055), rgba(255,255,255,0.012))',
                  border: '1px solid rgba(212,175,55,0.22)',
                  boxShadow: '0 8px 26px rgba(0,0,0,0.5)',
                  transition: 'all 0.4s ease',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: '2px',
                    background: goldLine,
                    transform: 'scaleX(0)',
                    transition: 'transform 0.5s ease',
                  },
                  '&:hover': {
                    transform: 'translateY(-8px)',
                    borderColor: 'rgba(212,175,55,0.65)',
                    boxShadow:
                      '0 20px 45px rgba(0,0,0,0.65), 0 0 30px rgba(212,175,55,0.14)',
                  },
                  '&:hover::before': { transform: 'scaleX(1)' },
                  '&:hover .ct-icon': {
                    background: goldGradient,
                    color: '#000',
                    transform: 'rotate(-8deg) scale(1.08)',
                  },
                }}
              >

                <CardContent
                  sx={{
                    textAlign: 'center',
                    py: 5,
                    px: 3,
                  }}
                >

                  <Box
                    className="ct-icon"
                    sx={{
                      width: 66,
                      height: 66,
                      borderRadius: '50%',
                      color: gold,
                      border: '1px solid rgba(212,175,55,0.5)',
                      background:
                        'radial-gradient(circle at 30% 25%, rgba(243,226,160,0.22), rgba(212,175,55,0.05) 70%)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2.5,
                      transition: 'all 0.4s ease',
                      '& svg': { fontSize: 30 },
                    }}
                  >
                    {item.icon}
                  </Box>

                  <Typography
                    fontWeight="bold"
                    sx={{ mb: 1.2, color: ivory, fontSize: '1.05rem' }}
                  >
                    {item.title}
                  </Typography>

                  {item.link ? (
                    <Typography
                      component="a"
                      href={item.link}
                      sx={{
                        color: softText,
                        textDecoration: 'none',
                        fontSize: 14.5,
                        overflowWrap: 'anywhere',
                        transition: 'color 0.3s ease',
                        '&:hover': { color: goldLight },
                      }}
                    >
                      {item.value}
                    </Typography>
                  ) : (
                    <Typography
                      sx={{ color: softText, fontSize: 14.5 }}
                    >
                      {item.value}
                    </Typography>
                  )}

                </CardContent>

              </Card>
            </Reveal>

          ))}

        </Box>

        {/* FORM + CONTACT DETAILS */}

        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: { xs: '1fr', md: '5fr 7fr' },
            // רווח אמיתי בין הקטעים: בטלפון בין למעלה ללמטה, במחשב בין ימין לשמאל
            gap: { xs: 5, md: 7 },
            alignItems: 'stretch',
          }}
        >

          {/* דברו איתנו */}

          <Reveal x={40} y={0} sx={{ height: '100%' }}>
            <Box
              sx={{
                height: '100%',
                boxSizing: 'border-box',
                position: 'relative',
                overflow: 'hidden',
                background:
                  'radial-gradient(120% 70% at 100% 0%, rgba(212,175,55,0.2), transparent 60%), linear-gradient(180deg, #14110a 0%, #070707 100%)',
                color: '#fff',
                borderRadius: '28px',
                border: '1px solid rgba(212,175,55,0.5)',
                boxShadow: '0 24px 60px rgba(0,0,0,0.6)',
                p: { xs: 3.5, md: 6 },
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
              }}
            >

              <Typography
                sx={{
                  color: gold,
                  mb: 2.5,
                  fontWeight: 600,
                  letterSpacing: 1.5,
                }}
              >
                THE PEARL EXPERIENCE
              </Typography>

              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{
                  fontFamily: serif,
                  mb: 3.5,
                  lineHeight: 1.5,
                  fontSize: { xs: '1.9rem', md: '2.4rem' },
                  ...goldText,
                }}
              >
                הרגעים שלכם.
                <br />
                האירוע שלנו.
              </Typography>

              <Typography
                sx={{
                  color: softText,
                  lineHeight: 2,
                  mb: 4.5,
                }}
              >
                אנחנו מאמינים שכל אירוע הוא סיפור בפני עצמו.
                לכן חשוב לנו להכיר אתכם, להבין את החלומות שלכם
                ולהעניק לכם יחס אישי לאורך הדרך.
              </Typography>

              <Divider sx={{ borderColor: 'transparent', height: '1px', background: goldLine, mb: 4 }} />

              <Stack spacing={3.2}>

                {[
                  { icon: <Favorite />, text: 'יחס אישי וליווי מקצועי' },
                  { icon: <EventAvailable />, text: 'תכנון אירוע בהתאמה אישית' },
                  { icon: <Send />, text: 'מענה לכל שאלה ובקשה' },
                ].map((row, i) => (
                  <Box
                    key={i}
                    display="flex"
                    alignItems="center"
                    gap={2}
                    sx={{
                      transition: 'transform 0.3s ease',
                      '&:hover': { transform: 'translateX(-6px)' },
                    }}
                  >
                    <Box
                      sx={{
                        width: 42,
                        height: 42,
                        minWidth: 42,
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: gold,
                        border: '1px solid rgba(212,175,55,0.45)',
                        background: 'rgba(212,175,55,0.08)',
                        '& svg': { fontSize: 20 },
                      }}
                    >
                      {row.icon}
                    </Box>
                    <Typography sx={{ color: ivory }}>{row.text}</Typography>
                  </Box>
                ))}

              </Stack>

              <Button
                component="a"
                href="https://wa.me/972548520195"
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<WhatsApp />}
                sx={{
                  mt: 6,
                  color: '#fff',
                  backgroundColor: '#25D366',
                  borderRadius: '16px',
                  py: 1.6,
                  fontWeight: 'bold',
                  boxShadow: '0 10px 28px rgba(37,211,102,0.25)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    backgroundColor: '#1da851',
                    transform: 'translateY(-3px)',
                    boxShadow: '0 14px 34px rgba(37,211,102,0.4)',
                  },
                }}
              >
                דברו איתנו בוואטסאפ
              </Button>

            </Box>
          </Reveal>

          {/* טופס שליחה  */}

          <Reveal x={-40} y={0} delay={0.1} sx={{ height: '100%' }}>
            <Box
              id="contact-form"
              component="form"
              onSubmit={handleSubmit}
              sx={{
                scrollMarginTop: '120px',
                height: '100%',
                boxSizing: 'border-box',
                background:
                  'linear-gradient(160deg, rgba(255,255,255,0.06), rgba(255,255,255,0.015))',
                borderRadius: '28px',
                p: { xs: 3.5, md: 6 },
                boxShadow: '0 24px 60px rgba(0,0,0,0.55)',
                border: '1px solid rgba(212,175,55,0.3)',
                backdropFilter: 'blur(10px)',
              }}
            >

              <Typography
                variant="h4"
                fontWeight="bold"
                sx={{
                  fontFamily: serif,
                  mb: 1.5,
                  fontSize: { xs: '1.9rem', md: '2.4rem' },
                  ...goldText,
                }}
              >
                השאירו לנו הודעה
              </Typography>

              <Box
                sx={{
                  width: 70,
                  height: '2px',
                  background: goldGradient,
                  borderRadius: 2,
                  mb: 2.5,
                }}
              />

              <Typography sx={{ color: mutedText, mb: 5 }}>
                מלאו את הפרטים ונחזור אליכם בהקדם.
              </Typography>

              <Stack spacing={3.5}>

                <TextField
                  name="fullName"
                  label="שם מלא"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                  fullWidth
                  sx={fieldSx}
                />

                <TextField
                  name="phone"
                  label="מספר טלפון לחזרה"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  fullWidth
                  sx={fieldSx}
                />

                <TextField
                  select
                  name="eventType"
                  label="איזה אירוע אתם מתכננים?"
                  value={formData.eventType}
                  onChange={handleChange}
                  fullWidth
                  sx={fieldSx}
                  SelectProps={{
                    MenuProps: { PaperProps: { sx: menuPaperSx } },
                  }}
                >
                  <MenuItem value="חתונה">חתונה</MenuItem>
                  <MenuItem value="בר מצווה">בר מצווה</MenuItem>
                  <MenuItem value="בת מצווה">בת מצווה</MenuItem>
                  <MenuItem value="ברית">ברית</MenuItem>
                  <MenuItem value="אירוע משפחתי">אירוע משפחתי</MenuItem>
                  <MenuItem value="אירוע עסקי">אירוע עסקי</MenuItem>
                  <MenuItem value="אחר">אחר</MenuItem>
                </TextField>

                <TextField
                  name="message"
                  label="ספרו לנו קצת על האירוע שלכם"
                  multiline
                  rows={5}
                  value={formData.message}
                  onChange={handleChange}
                  required
                  fullWidth
                  sx={fieldSx}
                />

                <Button
                  type="submit"
                  variant="contained"
                  disabled={loading}
                  fullWidth
                  sx={{
                    py: 1.9,
                    mt: 1,
                    color: '#14110a',
                    background: goldGradient,
                    borderRadius: '16px',
                    fontSize: 17,
                    fontWeight: 'bold',
                    position: 'relative',
                    overflow: 'hidden',
                    boxShadow: '0 12px 32px rgba(212,175,55,0.28)',
                    transition: 'all 0.3s ease',
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      width: '35%',
                      height: '100%',
                      background:
                        'linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent)',
                      transform: 'translateX(120%) skewX(-20deg)',
                    },
                    '&:hover': {
                      background: goldGradient,
                      transform: 'translateY(-3px)',
                      boxShadow: '0 16px 40px rgba(212,175,55,0.45)',
                    },
                    '&:hover::after': { animation: 'ctShine 0.9s ease' },
                    '&.Mui-disabled': {
                      color: 'rgba(20,17,10,0.6)',
                      background: 'linear-gradient(135deg, #8a7a4a, #6b5a2a)',
                    },
                  }}
                >
                  {loading ? 'שולח...' : 'שליחת הודעה'}
                </Button>

                <Typography
                  variant="caption"
                  textAlign="center"
                  sx={{ color: mutedText, lineHeight: 1.8 }}
                >
                  הפרטים שלכם ישמשו אותנו לצורך חזרה אליכם
                  בנוגע לפנייתכם.
                </Typography>

              </Stack>

            </Box>
          </Reveal>

        </Box>

      </Container>

      {/* BOTTOM MESSAGE */}

      <Box
        sx={{
          position: 'relative',
          textAlign: 'center',
          py: { xs: 8, md: 11 },
          px: 4,
          background:
            'radial-gradient(60% 120% at 50% 0%, rgba(212,175,55,0.14), transparent 70%), #070707',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: '1px',
            background: goldLine,
          },
        }}
      >
        <Reveal>
          <Typography
            variant="h4"
            sx={{
              fontFamily: serif,
              fontWeight: 'bold',
              mb: { xs: 3, md: 4 },
              fontSize: { xs: '1.8rem', md: '2.5rem' },
              ...goldText,
            }}
          >
            האירוע הבא שלכם מתחיל כאן
          </Typography>

          <Box
            sx={{
              width: 80,
              height: '2px',
              mx: 'auto',
              mb: 3,
              background: goldLine,
            }}
          />

          <Typography sx={{ color: softText, lineHeight: 2 }}>
            קייטרינג הפנינה – כי הרגעים החשובים בחיים
            ראויים למקום מיוחד.
          </Typography>
        </Reveal>
      </Box>

      {/* SNACKBAR */}

      <Footer />

      <Snackbar
        open={openSnackbar}
        autoHideDuration={6000}
        onClose={() => setOpenSnackbar(false)}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
      >
        <Alert
          onClose={() => setOpenSnackbar(false)}
          severity={snackbarSeverity}
          variant="filled"
          sx={{
            width: '100%',
            borderRadius: '14px',
            boxShadow: '0 12px 34px rgba(0,0,0,0.6)',
          }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>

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
            background: "linear-gradient(135deg, #f5df9b, #c6a24b)",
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

export default Contact;