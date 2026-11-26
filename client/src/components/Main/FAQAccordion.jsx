import * as React from 'react';
import { Helmet } from "react-helmet-async";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Container,
  Box
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import { motion } from 'framer-motion';
import NavbarHome from './NavbarHome';
import Footer from './Footer';
import TextMove from './textMove';

//  דף שאלות ותשובות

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


const faqs = [
  {
    id: '1',
    question: 'רכשתי באתר ומשהו לא תקין בהזמנה, מה עושים?',
    answer: 'פנה לשירות הלקוחות שלנו עם פרטי ההזמנה ונשמח לעזור! ניתן ליצור קשר בטלפון: 054-8520195',
  },
  {
    id: '2',
    question: 'מה הכשרות שלכם?',
    answer: 'האוכל בכשרות בד"ץ "יורה דעה" של הרב מחפוד שליט"א.',
  },
  {
    id: '3',
    question: 'כמה זמן מראש צריך לתאם הזמנה?',
    answer: 'יש לתאם את ההזמנה עד שלושה ימים מראש (72- שעות לפני מועד האירוע).',
  },
  {
    id: '4',
    question: 'מה קורה אם חסר מוצר ממה שהזמנתי?',
    answer: 'השליח עובר על ההזמנה עם הלקוח. במקרה של חוסר – עליו לדאוג ולטפל במקום בפתרון הבעיה מול הלקוח.',
  },
  {
    id: '5',
    question: 'לאילו אזורים אתם עושים משלוחים ומה העלות?',
    answer: 'אנחנו עושים משלוחים מאזור הדרום (באר שבע) ועד אזור הרצליה, כפר סבא, צפון רמת השרון. עלות המשלוח תיקבע בהתאם לאזור.',
  },
  {
    id: '6',
    question: 'האם ניתן לבצע שינויים בהזמנה אחרי שבוצעה?',
    answer: 'בוודאי. ניתן ליצור קשר עם הנציג שלנו במספר: 054-8520195 ולקבל שירות אישי לביצוע שינויים, הוספות, מחיקות או עריכה של התפריט – כל עוד זה לא מאוחר מ-3 ימים לפני ההזמנה.',
  },
  {
    id: '7',
    question: 'מה צריך לעשות לקראת האירוע?',
    answer: 'שום דבר! אנו ניצור איתכם קשר מבעוד מועד כדי לוודא שהכול מוכן ושתקבלו אירוע או קייטרינג ברמה הגבוהה ביותר.',
  },
  {
    id: '8',
    question: 'האם יש לכם גם מנות צמחוניות?',
    answer: 'בהחלט. ניתן להזמין מנות צמחוניות בתיאום מראש עם שירות הלקוחות שלנו.',
  },
];

/* אורבים זהובים צפים בכותרת */
const orbs = [
  { size: 220, top: "-8%", left: "8%", delay: "0s", dur: "9s" },
  { size: 140, top: "55%", left: "78%", delay: "1.5s", dur: "11s" },
  { size: 90, top: "20%", left: "62%", delay: "3s", dur: "8s" },
  { size: 170, top: "62%", left: "20%", delay: "2s", dur: "12s" },
];

export default function FAQAccordion() {
  const [expandedId, setExpandedId] = React.useState(null);
  React.useEffect(() => {
    const hash = window.location.hash?.replace('#', '');
    if (hash) {
      setExpandedId(hash);
      const el = document.getElementById(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100); // טיפה לחכות ל-render
      }
    }
  }, []);

  return (
    <Box
      sx={{
        backgroundColor: '#050505',
        backgroundImage:
          "radial-gradient(70% 35% at 50% 0%, rgba(212,175,55,0.08), transparent 70%)",
        width: '100%',
        direction: 'rtl',
        color: IVORY,
      }}
    >
      <Helmet>
      <title>שאלות ותשובות | קייטרינג הפנינה</title>
  <meta
    name="description"
    content="תשובות לשאלות נפוצות על קייטרינג הפנינה: כשרות, הזמנות, משלוחים, מחירים ותפריטים לאירועים ולשבת."
  />
  <link rel="canonical" href="https://cateringhapnina.co.il/FAQAccordion" />
      </Helmet>
      
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Frank+Ruhl+Libre:wght@400;500;700;900&display=swap');

          @keyframes faqFadeInUp {
            0%   { opacity: 0; transform: translateY(30%); }
            100% { opacity: 1; transform: translateY(0); }
          }
          @keyframes faqShimmer {
            0%   { background-position: 0% 50%; }
            100% { background-position: 200% 50%; }
          }
          @keyframes faqFloat {
            0%, 100% { transform: translateY(0) scale(1); }
            50%      { transform: translateY(-26px) scale(1.06); }
          }
          @keyframes faqLineGrow {
            0%   { transform: scaleX(0); opacity: 0; }
            100% { transform: scaleX(1); opacity: 1; }
          }
          @keyframes faqPulse {
            0%, 100% { box-shadow: 0 0 0 0 rgba(212,175,55,0.35); }
            50%      { box-shadow: 0 0 0 10px rgba(212,175,55,0); }
          }
          @media (prefers-reduced-motion: reduce) {
            .faq-anim { animation: none !important; opacity: 1 !important; transform: none !important; }
          }
        `}
      </style>

      <NavbarHome sx={{ padding: 0, margin: 0 }} />
      <br /> <br /> <br /><br />
      <TextMove />

      {/* תמונה עם כותרת */}
      <Box
        sx={{
          height: { xs: 300, md: 420 },
          backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url("https://res.cloudinary.com/dhkegagjk/image/upload/v1757592341/%D7%A9%D7%90%D7%9C%D7%95%D7%AA_%D7%95%D7%AA%D7%A9%D7%95%D7%91%D7%95%D7%AA_hsdur3.jpg")`,
          backgroundSize: 'cover',
          backgroundPosition: 'top center',
          backgroundRepeat: 'no-repeat',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          borderBottom: "1px solid rgba(212,175,55,0.5)",
        }}
      >
        {/* הדרגה לשחור בתחתית */}
        <Box
          sx={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0) 45%, #050505 100%)",
          }}
        />

        {/* אורבים זהובים צפים */}
        {orbs.map((o, i) => (
          <Box
            key={i}
            className="faq-anim"
            sx={{
              position: 'absolute',
              top: o.top,
              left: o.left,
              width: o.size,
              height: o.size,
              borderRadius: '50%',
              zIndex: 1,
              background:
                "radial-gradient(circle, rgba(212,175,55,0.22) 0%, rgba(212,175,55,0) 70%)",
              animation: `faqFloat ${o.dur} ease-in-out ${o.delay} infinite`,
              pointerEvents: 'none',
            }}
          />
        ))}

        {/* סימן שאלה גדול כסימן מים */}
        <Typography
          aria-hidden
          className="faq-anim"
          sx={{
            position: 'absolute',
            fontFamily: SERIF,
            fontWeight: 900,
            fontSize: { xs: '14rem', md: '22rem' },
            lineHeight: 1,
            color: 'rgba(212,175,55,0.07)',
            zIndex: 1,
            userSelect: 'none',
            animation: 'faqFloat 10s ease-in-out infinite',
          }}
        >
          ?
        </Typography>

        <Box sx={{ position: 'relative', zIndex: 2, textAlign: 'center', px: 2 }}>
          <Box
            className="faq-anim"
            sx={{
              width: 100,
              height: '2px',
              mx: 'auto',
              mb: 2.5,
              background: GOLD_LINE,
              transformOrigin: 'center',
              opacity: 0,
              animation: 'faqLineGrow 1.2s ease-out 0.3s forwards',
            }}
          />
          <Typography
            variant="h3"
            className="faq-anim"
            sx={{
              fontFamily: SERIF,
              fontWeight: 900,
              fontSize: { xs: '2.6rem', md: '4.2rem' },
              letterSpacing: '0.5px',
              opacity: 0, // מתחיל מוסתר
              // כניסה + ברק זהב נע
              animation:
                'faqFadeInUp 1.8s ease-out forwards, faqShimmer 5s linear 1.8s infinite',
              background: `linear-gradient(110deg, ${GOLD_DEEP} 0%, ${GOLD_LIGHT} 25%, ${GOLD} 50%, ${GOLD_LIGHT} 75%, ${GOLD_DEEP} 100%)`,
              backgroundSize: '200% 100%',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: 'drop-shadow(0 4px 18px rgba(0,0,0,0.8))',
            }}
          >
            שאלות ותשובות
          </Typography>
          <Box
            className="faq-anim"
            sx={{
              width: 100,
              height: '2px',
              mx: 'auto',
              mt: 2.5,
              background: GOLD_LINE,
              transformOrigin: 'center',
              opacity: 0,
              animation: 'faqLineGrow 1.2s ease-out 0.6s forwards',
            }}
          />
        </Box>
      </Box>

      <Container maxWidth="md" sx={{ mt: { xs: 5, md: 7 }, mb: 8, px: { xs: 2, md: 3 } }}>
        {faqs.map((faq, index) => {
          const isOpen = expandedId === faq.id;
          return (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: (index % 4) * 0.08, ease: 'easeOut' }}
            >
              <Accordion
                id={faq.id}
                expanded={isOpen}
                onChange={() => setExpandedId(isOpen ? null : faq.id)}
                disableGutters
                square
                sx={{
                  scrollMarginTop: '120px',
                  mb: 2,
                  color: IVORY,
                  borderRadius: '18px !important',
                  overflow: 'hidden',
                  position: 'relative',
                  background: isOpen
                    ? 'linear-gradient(135deg, rgba(212,175,55,0.16), rgba(20,17,10,0.97) 55%)'
                    : 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(255,255,255,0.012))',
                  border: isOpen
                    ? '1px solid rgba(212,175,55,0.75)'
                    : '1px solid rgba(212,175,55,0.2)',
                  boxShadow: isOpen
                    ? '0 14px 40px rgba(0,0,0,0.6), 0 0 28px rgba(212,175,55,0.16)'
                    : '0 6px 20px rgba(0,0,0,0.45)',
                  transition: 'all 0.4s ease',
                  '&::before': { display: 'none' },
                  // פס זהב צדדי שנדלק בפתיחה
                  '&::after': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    right: 0,
                    width: '4px',
                    height: '100%',
                    background: GOLD_GRADIENT,
                    opacity: isOpen ? 1 : 0,
                    transform: isOpen ? 'scaleY(1)' : 'scaleY(0.2)',
                    transformOrigin: 'center',
                    transition: 'opacity 0.4s ease, transform 0.4s ease',
                  },
                  '&:hover': {
                    borderColor: 'rgba(212,175,55,0.55)',
                    transform: 'translateY(-2px)',
                  },
                  '&:hover .faq-badge': {
                    background: GOLD_GRADIENT,
                    color: '#000',
                  },
                }}
              >
                <AccordionSummary
                  expandIcon={
                    <ExpandMoreIcon sx={{ color: GOLD, fontSize: 26 }} />
                  }
                  sx={{
                    px: { xs: 2, md: 3 },
                    py: 0.8,
                    gap: 1.5,
                    '& .MuiAccordionSummary-content': {
                      alignItems: 'center',
                      gap: 2,
                      my: 1.6,
                    },
                    '& .MuiAccordionSummary-expandIconWrapper': {
                      width: 38,
                      height: 38,
                      borderRadius: '50%',
                      alignItems: 'center',
                      justifyContent: 'center',
                      border: '1px solid rgba(212,175,55,0.45)',
                      background: isOpen ? 'rgba(212,175,55,0.15)' : 'transparent',
                      transition: 'transform 0.45s cubic-bezier(.2,.8,.2,1), background 0.3s ease',
                    },
                  }}
                >
                  <Box
                    className="faq-badge"
                    sx={{
                      width: 40,
                      height: 40,
                      minWidth: 40,
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: GOLD,
                      border: '1px solid rgba(212,175,55,0.45)',
                      background: isOpen
                        ? GOLD_GRADIENT
                        : 'radial-gradient(circle at 30% 25%, rgba(243,226,160,0.22), rgba(212,175,55,0.05) 70%)',
                      ...(isOpen && { color: '#000' }),
                      animation: isOpen ? 'faqPulse 2s ease-out infinite' : 'none',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    <HelpOutlineIcon sx={{ fontSize: 22 }} />
                  </Box>
                  <Typography
                    sx={{
                      flexGrow: 1,
                      fontWeight: 600,
                      textAlign: 'right',
                      fontSize: { xs: '1rem', md: '1.1rem' },
                      color: isOpen ? GOLD_LIGHT : IVORY,
                      transition: 'color 0.3s ease',
                    }}
                  >
                    {faq.question}
                  </Typography>
                </AccordionSummary>

                <AccordionDetails sx={{ px: { xs: 2.5, md: 4 }, pb: 3, pt: 0 }}>
                  <Box
                    sx={{
                      height: '1px',
                      mb: 2.2,
                      background: GOLD_LINE,
                      transformOrigin: 'center',
                      animation: isOpen ? 'faqLineGrow 0.7s ease-out' : 'none',
                    }}
                  />
                  <Typography
                    sx={{
                      textAlign: 'center',
                      color: SOFT_TEXT,
                      lineHeight: 1.9,
                      fontSize: { xs: '0.97rem', md: '1.03rem' },
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            </motion.div>
          );
        })}
      </Container>

      <Footer />
    </Box>
  );
}