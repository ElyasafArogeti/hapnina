import React, { useEffect, useMemo, useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Dialog,
  IconButton,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  useMediaQuery,
} from '@mui/material';
import { keyframes } from '@mui/system';
import {
  CloseRounded,
  WhatsApp,
  PhoneInTalk,
  FileDownloadOutlined,
  VisibilityOutlined,
  LogoutRounded,
} from '@mui/icons-material';
import { format } from 'date-fns';
import html2pdf from 'html2pdf.js';
import { useLocation, useNavigate } from 'react-router-dom';
import NavbarHome from './NavbarHome';
import logo from '../../assets/imgs/logo444.png'; 

// דף אזור אישי ללקוח

const LOGIN_PATH = '/PersonalAreaLogin'; // התאם לנתיב דף ההתחברות שלך
const DEV_PHONE_DISPLAY = '054-852-0195';
const DEV_PHONE_TEL = '0548520195';
const DEV_PHONE_WA = '972548520195';

const GOLD = '#c9a227';
const GOLD_LIGHT = '#e8cf7a';
const BG = '#0a0a0a';
const SURFACE = '#151515';
const LINE = 'rgba(201,162,39,0.28)';

const CATEGORY_TITLES = {
  salads: 'סלטים',
  first_courses: 'מנות ראשונות',
  main_courses: 'מנות עיקריות',
};
const categoryTitle = (cat) => CATEGORY_TITLES[cat] || 'תוספות';

// ---------- עזרים ----------
const esc = (v) =>
  String(v ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const parseMenu = (order) => {
  try {
    const m = typeof order?.order_menu === 'string' ? JSON.parse(order.order_menu) : order?.order_menu;
    return m && typeof m === 'object' ? m : {};
  } catch {
    return {};
  }
};

const toDate = (v) => {
  const d = v ? new Date(v) : null;
  return d && !isNaN(d) ? d : null;
};
const fmtDate = (v) => {
  const d = toDate(v);
  return d ? format(d, 'dd/MM/yyyy') : 'לא זמין';
};
const daysUntil = (v) => {
  const d = toDate(v);
  if (!d) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(d);
  target.setHours(0, 0, 0, 0);
  return Math.round((target - today) / 86400000);
};

// ---------- אנימציות ----------
const rise = keyframes`
  from { opacity: 0; transform: translateY(18px); }
  to   { opacity: 1; transform: translateY(0); }
`;
const drawLine = keyframes`
  from { transform: scaleX(0); }
  to   { transform: scaleX(1); }
`;
const sheen = keyframes`
  0%   { background-position: 200% 0; }
  100% { background-position: -200% 0; }
`;
const enter = (delay) => ({
  opacity: 0,
  animation: `${rise} 0.7s cubic-bezier(.2,.7,.2,1) ${delay}s forwards`,
  '@media (prefers-reduced-motion: reduce)': { animation: 'none', opacity: 1 },
});

// ---------- סגנונות כפתורים ----------
const goldBtn = {
  background: `linear-gradient(135deg, ${GOLD}, ${GOLD_LIGHT})`,
  color: '#111',
  fontWeight: 700,
  borderRadius: '10px',
  px: 2.2,
  transition: 'transform .2s, box-shadow .2s',
  '&:hover': { transform: 'translateY(-2px)', boxShadow: `0 8px 20px rgba(201,162,39,.35)` },
};
const ghostBtn = {
  color: GOLD_LIGHT,
  border: `1px solid ${LINE}`,
  borderRadius: '10px',
  fontWeight: 600,
  px: 2,
  transition: 'background .2s, border-color .2s',
  '&:hover': { background: 'rgba(201,162,39,.12)', borderColor: GOLD },
};

const PersonalArea = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};
  const isMobile = useMediaQuery('(max-width:768px)');

  const userName = state.userName || '';
  const rawOrders = Array.isArray(state.orders) ? state.orders : state.orders?.orders;
  const [selectedOrder, setSelectedOrder] = useState(null);

  // אם נכנסו לעמוד ישירות בלי להתחבר – חוזרים להתחברות
  useEffect(() => {
    if (!rawOrders) navigate(LOGIN_PATH, { replace: true });
  }, [rawOrders, navigate]);

  const orders = useMemo(
    () =>
      [...(rawOrders || [])].sort(
        (a, b) => (toDate(b.event_date)?.getTime() || 0) - (toDate(a.event_date)?.getTime() || 0)
      ),
    [rawOrders]
  );

  // האירוע הקרוב ביותר
  const nextOrder = useMemo(() => {
    const upcoming = orders.filter((o) => {
      const d = daysUntil(o.event_date);
      return d !== null && d >= 0;
    });
    return upcoming.length ? upcoming[upcoming.length - 1] : null;
  }, [orders]);

  if (!rawOrders) return null;

  // ---------- הורדת PDF (עברית תקינה) ----------
  const buildPdfHtml = (order) => {
    const menu = parseMenu(order);
    const tables = Object.entries(menu)
      .filter(([, items]) => Array.isArray(items) && items.length)
      .map(
        ([cat, items]) => `
        <div style="margin-top:10px;">
          <h4 style="text-align:center;font-size:14px;color:#111;background:#f1e4b3;border:1px solid #c9a227;border-radius:3px;padding:5px;margin:0 0 4px;">${categoryTitle(cat)}</h4>
          <table dir="rtl" style="width:100%;border-collapse:collapse;font-size:12px;">
            <thead><tr style="background:#f5f5f5;">
              <th style="border:1px solid #ccc;padding:5px;">שם המנה</th>
              <th style="border:1px solid #ccc;padding:5px;">כמות / משקל</th>
              <th style="border:1px solid #ccc;padding:5px;">מחיר</th>
            </tr></thead>
            <tbody>
              ${items
                .map(
                  (it, i) => `<tr style="background:${i % 2 ? '#fafafa' : '#fff'};">
                    <td style="border:1px solid #ddd;padding:5px;text-align:center;">${esc(it.dish_name)}</td>
                    <td style="border:1px solid #ddd;padding:5px;text-align:center;">${esc(it.totalWeight)}</td>
                    <td style="border:1px solid #ddd;padding:5px;text-align:center;">${it.totalPrice != null ? esc(it.totalPrice) + ' ₪' : ''}</td>
                  </tr>`
                )
                .join('')}
            </tbody>
          </table>
        </div>`
      )
      .join('');

    return `
      <div dir="rtl" style="font-family:Arial,sans-serif;color:#222;background:#fff;padding:6px;">
        <div style="text-align:center;border-bottom:2px solid #c9a227;padding-bottom:8px;margin-bottom:10px;">
          <img src="${logo}" style="height:70px;object-fit:contain;" />
          <h2 style="margin:4px 0 0;font-size:20px;">קייטרינג הפנינה</h2>
          <div style="font-size:12px;color:#666;">סיכום הזמנה</div>
        </div>
        <table style="width:100%;font-size:13px;margin-bottom:6px;"><tr>
          <td><strong>שם:</strong> ${esc(userName)}</td>
          <td><strong>תאריך האירוע:</strong> ${fmtDate(order.event_date)}</td>
          <td><strong>מספר אורחים:</strong> ${esc(order.guest_count)}</td>
        </tr></table>
        ${tables}
        <div style="margin-top:12px;text-align:left;font-size:15px;font-weight:bold;">סה"כ: ${esc(order.totalPrice)} ₪</div>
        <div style="margin-top:14px;text-align:center;font-size:10px;color:#888;border-top:1px solid #e3e3e3;padding-top:5px;">
          לשינויים בהזמנה ניתן לפנות: ${DEV_PHONE_DISPLAY}
        </div>
      </div>`;
  };

  const handleDownloadOrder = (order) =>
    html2pdf()
      .from(buildPdfHtml(order))
      .set({
        margin: 10,
        filename: `הזמנה - ${(userName || 'לקוח').replace(/[\\/:*?"<>|]/g, '')} - ${fmtDate(order.event_date).replace(/\//g, '-')}.pdf`,
        html2canvas: { scale: 3, useCORS: true },
        jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
        pagebreak: { mode: ['css', 'legacy'], avoid: 'tr' },
      })
      .save();

  // ---------- חלקים חוזרים ----------
  const StatusChip = ({ order }) => {
    const d = daysUntil(order.event_date);
    const upcoming = d !== null && d >= 0;
    return (
      <Chip
        size="small"
        label={upcoming ? 'אירוע קרוב' : 'האירוע התקיים'}
        sx={{
          fontWeight: 600,
          color: upcoming ? '#111' : GOLD_LIGHT,
          background: upcoming ? GOLD : 'transparent',
          border: upcoming ? 'none' : `1px solid ${LINE}`,
        }}
      />
    );
  };

  const Actions = ({ order }) => (
    <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
      <Button size="small" startIcon={<VisibilityOutlined />} sx={goldBtn} onClick={() => setSelectedOrder(order)}>
        צפייה בהזמנה
      </Button>
      <Button size="small" startIcon={<FileDownloadOutlined />} sx={ghostBtn} onClick={() => handleDownloadOrder(order)}>
        הורדה
      </Button>
    </Box>
  );

  const nextDays = nextOrder ? daysUntil(nextOrder.event_date) : null;

  return (
    <>
      <NavbarHome />
      <Box
        dir="rtl"
        sx={{
          minHeight: '100vh',
          background: `radial-gradient(1200px 500px at 50% -10%, rgba(201,162,39,.14), transparent 60%), ${BG}`,
          color: '#fff',
          pt: { xs: 12, md: 14 },
          pb: 8,
          px: 2,
        }}
      >
        <Box sx={{ maxWidth: 980, mx: 'auto' }}>
          {/* לוגו וברכה */}
          <Box sx={{ textAlign: 'center', mb: 4, ...enter(0.05) }}>
            <Box component="img" src={logo} alt="קייטרינג הפנינה" sx={{ height: { xs: 84, md: 104 }, objectFit: 'contain' }} />
            <Box
              sx={{
                height: '2px',
                width: 140,
                mx: 'auto',
                my: 1.5,
                background: `linear-gradient(90deg, transparent, ${GOLD}, transparent)`,
                transformOrigin: 'center',
                animation: `${drawLine} 1s ease .4s both`,
                '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
              }}
            />
            <Typography
              sx={{
                fontSize: { xs: '1.6rem', md: '2.1rem' },
                fontWeight: 700,
                background: `linear-gradient(90deg, ${GOLD_LIGHT}, #fff, ${GOLD_LIGHT})`,
                backgroundSize: '200% auto',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                animation: `${sheen} 6s linear infinite`,
                '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
              }}
            >
              {userName ? `שלום, ${userName}` : 'האזור האישי שלך'}
            </Typography>
            <Typography sx={{ color: 'rgba(255,255,255,.6)', mt: 0.5 }}>
              כאן תוכל לצפות בהזמנות שלך ולהוריד אותן
            </Typography>
          </Box>

          {/* האירוע הקרוב */}
          {nextOrder && (
            <Box
              sx={{
                ...enter(0.25),
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 2,
                flexWrap: 'wrap',
                p: { xs: 2.5, md: 3 },
                mb: 3,
                borderRadius: '18px',
                border: `1px solid ${GOLD}`,
                background: `linear-gradient(135deg, rgba(201,162,39,.18), rgba(201,162,39,.04))`,
              }}
            >
              <Box>
                <Typography sx={{ color: GOLD_LIGHT, fontWeight: 600 }}>האירוע הקרוב שלך</Typography>
                <Typography sx={{ fontSize: { xs: '1.3rem', md: '1.6rem' }, fontWeight: 700 }}>
                  {fmtDate(nextOrder.event_date)}
                </Typography>
                {nextOrder.guest_count != null && (
                  <Typography sx={{ color: 'rgba(255,255,255,.7)' }}>{nextOrder.guest_count} אורחים</Typography>
                )}
              </Box>
              <Box sx={{ textAlign: 'center', minWidth: 110 }}>
                <Typography sx={{ fontSize: '2.6rem', fontWeight: 800, lineHeight: 1, color: GOLD_LIGHT }}>
                  {nextDays}
                </Typography>
                <Typography sx={{ color: 'rgba(255,255,255,.7)' }}>
                  {nextDays === 0 ? 'האירוע היום!' : nextDays === 1 ? 'יום עד האירוע' : 'ימים עד האירוע'}
                </Typography>
              </Box>
            </Box>
          )}

          {/* ההזמנות */}
          <Box sx={{ ...enter(0.4), mb: 3 }}>
            <Typography sx={{ fontSize: '1.2rem', fontWeight: 700, mb: 1.5 }}>
              ההזמנות שלי <Box component="span" sx={{ color: GOLD_LIGHT }}>({orders.length})</Box>
            </Typography>

            {isMobile ? (
              <Box sx={{ display: 'grid', gap: 1.5 }}>
                {orders.map((o) => (
                  <Box key={o.id} sx={{ p: 2, borderRadius: '16px', background: SURFACE, border: `1px solid ${LINE}` }}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.2 }}>
                      <Typography sx={{ fontWeight: 700, fontSize: '1.1rem' }}>{fmtDate(o.event_date)}</Typography>
                      <StatusChip order={o} />
                    </Box>
                    <Typography sx={{ color: 'rgba(255,255,255,.7)', fontSize: '.95rem' }}>
                      {o.guest_count} אורחים · <Box component="span" sx={{ color: GOLD_LIGHT, fontWeight: 700 }}>{o.totalPrice} ₪</Box>
                    </Typography>
                    <Box sx={{ mt: 1.8 }}>
                      <Actions order={o} />
                    </Box>
                  </Box>
                ))}
              </Box>
            ) : (
              <Box sx={{ borderRadius: '18px', overflow: 'hidden', border: `1px solid ${LINE}`, background: SURFACE }}>
                <Table dir="rtl">
                  <TableHead>
                    <TableRow sx={{ background: 'rgba(201,162,39,.12)' }}>
                      {['תאריך האירוע', 'אורחים', 'מחיר כולל', 'סטטוס', 'פעולות'].map((h) => (
                        <TableCell key={h} sx={{ color: GOLD_LIGHT, fontWeight: 700, borderBottom: `1px solid ${LINE}` }}>
                          {h}
                        </TableCell>
                      ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {orders.map((o) => (
                      <TableRow key={o.id} sx={{ transition: 'background .2s', '&:hover': { background: 'rgba(201,162,39,.07)' } }}>
                        <TableCell sx={{ color: '#fff', fontWeight: 600, borderBottom: `1px solid rgba(255,255,255,.06)` }}>
                          {fmtDate(o.event_date)}
                        </TableCell>
                        <TableCell sx={{ color: '#fff', borderBottom: `1px solid rgba(255,255,255,.06)` }}>{o.guest_count}</TableCell>
                        <TableCell sx={{ color: GOLD_LIGHT, fontWeight: 700, borderBottom: `1px solid rgba(255,255,255,.06)` }}>
                          {o.totalPrice} ₪
                        </TableCell>
                        <TableCell sx={{ borderBottom: `1px solid rgba(255,255,255,.06)` }}>
                          <StatusChip order={o} />
                        </TableCell>
                        <TableCell sx={{ borderBottom: `1px solid rgba(255,255,255,.06)` }}>
                          <Actions order={o} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </Box>
            )}
          </Box>

          {/* הודעה על שינויים */}
          <Box
            sx={{
              ...enter(0.55),
              p: { xs: 2.5, md: 3 },
              borderRadius: '18px',
              background: SURFACE,
              border: `1px solid ${LINE}`,
              textAlign: 'center',
            }}
          >
            <Typography sx={{ fontWeight: 700, fontSize: '1.1rem', mb: 0.5 }}>צריך לשנות משהו בהזמנה?</Typography>
            <Typography sx={{ color: 'rgba(255,255,255,.7)', mb: 2, lineHeight: 1.7 }}>
              על כל שינוי בהזמנה או במוצר ניתן לפנות למספר{' '}
              <Box component="span" dir="ltr" sx={{ color: GOLD_LIGHT, fontWeight: 700 }}>{DEV_PHONE_DISPLAY}</Box>
              {' '}ואנחנו נעדכן את פרטי ההזמנה.
            </Typography>
            <Box sx={{ display: 'flex', gap: 1.5, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button component="a" href={`https://wa.me/${DEV_PHONE_WA}`} target="_blank" rel="noopener noreferrer" startIcon={<WhatsApp />} sx={goldBtn}>
                וואטסאפ
              </Button>
              <Button component="a" href={`tel:${DEV_PHONE_TEL}`} startIcon={<PhoneInTalk />} sx={ghostBtn}>
                חיוג
              </Button>
            </Box>
          </Box>

          <Box sx={{ ...enter(0.7), textAlign: 'center', mt: 3 }}>
            <Button startIcon={<LogoutRounded />} onClick={() => navigate(LOGIN_PATH, { replace: true })} sx={{ color: 'rgba(255,255,255,.55)', '&:hover': { color: GOLD_LIGHT } }}>
              התנתקות
            </Button>
          </Box>
        </Box>
      </Box>

      {/* דיאלוג פרטי הזמנה (צפייה בלבד) */}
      <Dialog
        open={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
        fullWidth
        maxWidth="md"
        fullScreen={isMobile}
        PaperProps={{ sx: { background: BG, color: '#fff', border: `1px solid ${LINE}`, borderRadius: isMobile ? 0 : '20px' } }}
      >
        {selectedOrder && (
          <Box dir="rtl" sx={{ p: { xs: 2, md: 3 } }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography sx={{ fontWeight: 700, fontSize: '1.25rem', color: GOLD_LIGHT }}>
                פרטי הזמנה · {fmtDate(selectedOrder.event_date)}
              </Typography>
              <IconButton aria-label="סגירה" onClick={() => setSelectedOrder(null)} sx={{ color: GOLD_LIGHT }}>
                <CloseRounded />
              </IconButton>
            </Box>

            <Box sx={{ maxHeight: isMobile ? 'none' : '60vh', overflowY: 'auto', pr: 0.5 }}>
              {Object.entries(parseMenu(selectedOrder))
                .filter(([, items]) => Array.isArray(items) && items.length > 0)
                .map(([cat, items]) => (
                <Box key={cat} sx={{ mb: 2.5 }}>
                  <Typography sx={{ fontWeight: 700, color: GOLD_LIGHT, pb: 0.8, mb: 0.8, borderBottom: `1px solid ${LINE}` }}>
                    {categoryTitle(cat)}
                  </Typography>
                  {items.map((dish, i) => (
                    <Box key={i} sx={{ py: 0.9, borderBottom: '1px solid rgba(255,255,255,.06)' }}>
                      <Typography>{dish.dish_name}</Typography>
                    </Box>
                  ))}
                </Box>
              ))}
            </Box>

            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1.5, mt: 2 }}>
              <Typography sx={{ fontWeight: 700, fontSize: '1.15rem' }}>
                סה"כ: <Box component="span" sx={{ color: GOLD_LIGHT }}>{selectedOrder.totalPrice} ₪</Box>
              </Typography>
              <Button startIcon={<FileDownloadOutlined />} sx={goldBtn} onClick={() => handleDownloadOrder(selectedOrder)}>
                הורדת PDF
              </Button>
            </Box>
            <Typography sx={{ color: 'rgba(255,255,255,.55)', fontSize: '.85rem', mt: 2 }}>
              לשינויים בהזמנה ניתן לפנות: <Box component="span" dir="ltr">{DEV_PHONE_DISPLAY}</Box>
            </Typography>
          </Box>
        )}
      </Dialog>
    </>
  );
};

export default PersonalArea;