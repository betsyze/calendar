import { useState } from "react";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"
];

const SAMPLE_EVENTS = {
  "2026-3-5":  [{ id: 1, title: "Team Sync", time: "9:00 AM", color: "#6366f1" }],
  "2026-3-10": [{ id: 2, title: "Design Review", time: "2:00 PM", color: "#ec4899" }],
  "2026-3-15": [{ id: 3, title: "Sprint Planning", time: "10:00 AM", color: "#6366f1" }, { id: 4, title: "Lunch w/ Sarah", time: "12:30 PM", color: "#f59e0b" }],
  "2026-3-18": [{ id: 5, title: "Doctor Appointment", time: "3:00 PM", color: "#10b981" }],
  "2026-3-22": [{ id: 6, title: "Today - Stand-up", time: "9:15 AM", color: "#6366f1" }],
  "2026-3-27": [{ id: 7, title: "Quarterly Review", time: "11:00 AM", color: "#ec4899" }],
};

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  return new Date(year, month, 1).getDay();
}

function eventKey(year, month, day) {
  return `${year}-${month + 1}-${day}`;
}

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600&family=DM+Serif+Display:ital@0;1&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #f7f6f3;
    --surface: #ffffff;
    --surface-2: #f0ede8;
    --border: #e5e0d8;
    --text-primary: #1a1714;
    --text-secondary: #7c756e;
    --text-muted: #b0a99f;
    --accent: #6366f1;
    --accent-light: #eef2ff;
    --today-bg: #1a1714;
    --today-text: #ffffff;
    --shadow-sm: 0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04);
    --shadow-md: 0 4px 16px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.05);
    --radius: 12px;
    --radius-sm: 8px;
  }

  .cal-root {
    font-family: 'DM Sans', sans-serif;
    background: var(--bg);
    min-height: 100vh;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    padding: 40px 24px;
  }

  .cal-container {
    width: 100%;
    max-width: 900px;
    display: grid;
    grid-template-columns: 1fr 280px;
    gap: 20px;
    align-items: start;
  }

  /* ── MAIN CALENDAR ── */
  .cal-main {
    background: var(--surface);
    border-radius: 20px;
    border: 1px solid var(--border);
    box-shadow: var(--shadow-md);
    overflow: hidden;
  }

  .cal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 28px 32px 20px;
    border-bottom: 1px solid var(--border);
  }

  .cal-month-year {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }

  .cal-month {
    font-family: 'DM Serif Display', serif;
    font-size: 28px;
    font-style: italic;
    color: var(--text-primary);
    line-height: 1;
  }

  .cal-year {
    font-size: 13px;
    font-weight: 400;
    color: var(--text-muted);
    letter-spacing: 0.05em;
  }

  .cal-nav {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .cal-nav-btn {
    width: 36px;
    height: 36px;
    border: 1px solid var(--border);
    background: var(--surface);
    border-radius: var(--radius-sm);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--text-secondary);
    font-size: 16px;
    transition: all 0.15s ease;
    outline: none;
  }

  .cal-nav-btn:hover {
    background: var(--surface-2);
    border-color: var(--text-muted);
    color: var(--text-primary);
  }

  .cal-today-btn {
    padding: 0 14px;
    height: 36px;
    border: 1px solid var(--border);
    background: var(--surface);
    border-radius: var(--radius-sm);
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-secondary);
    transition: all 0.15s ease;
    outline: none;
    margin-right: 8px;
  }

  .cal-today-btn:hover {
    background: var(--surface-2);
    color: var(--text-primary);
  }

  /* ── GRID ── */
  .cal-grid {
    padding: 20px 24px 24px;
  }

  .cal-weekdays {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    margin-bottom: 8px;
  }

  .cal-weekday {
    text-align: center;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--text-muted);
    padding: 6px 0;
  }

  .cal-days {
    display: grid;
    grid-template-columns: repeat(7, 1fr);
    gap: 3px;
  }

  .cal-day {
    aspect-ratio: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: flex-start;
    padding: 6px 4px;
    border-radius: var(--radius-sm);
    cursor: pointer;
    transition: background 0.12s ease;
    position: relative;
    min-height: 56px;
  }

  .cal-day:hover:not(.cal-day--empty) {
    background: var(--surface-2);
  }

  .cal-day--empty {
    cursor: default;
    opacity: 0.3;
  }

  .cal-day--selected:not(.cal-day--today) {
    background: var(--accent-light);
  }

  .cal-day-num {
    width: 28px;
    height: 28px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 13px;
    font-weight: 500;
    color: var(--text-secondary);
    border-radius: 50%;
    flex-shrink: 0;
  }

  .cal-day--today .cal-day-num {
    background: var(--today-bg);
    color: var(--today-text);
    font-weight: 600;
  }

  .cal-day--selected:not(.cal-day--today) .cal-day-num {
    color: var(--accent);
    font-weight: 600;
  }

  .cal-day--other-month .cal-day-num {
    color: var(--text-muted);
  }

  .cal-event-dots {
    display: flex;
    gap: 3px;
    margin-top: 4px;
    flex-wrap: wrap;
    justify-content: center;
  }

  .cal-event-dot {
    width: 5px;
    height: 5px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  /* ── SIDEBAR ── */
  .cal-sidebar {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .cal-sidebar-card {
    background: var(--surface);
    border-radius: 16px;
    border: 1px solid var(--border);
    box-shadow: var(--shadow-sm);
    padding: 24px;
  }

  .cal-sidebar-title {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--text-muted);
    margin-bottom: 16px;
  }

  .cal-selected-date {
    font-family: 'DM Serif Display', serif;
    font-size: 42px;
    line-height: 1;
    color: var(--text-primary);
    margin-bottom: 4px;
  }

  .cal-selected-weekday {
    font-size: 14px;
    color: var(--text-secondary);
    font-weight: 400;
  }

  .cal-events-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 20px;
  }

  .cal-event-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px 14px;
    border-radius: var(--radius-sm);
    background: var(--surface-2);
    border: 1px solid var(--border);
    cursor: pointer;
    transition: all 0.12s ease;
  }

  .cal-event-item:hover {
    border-color: var(--text-muted);
    transform: translateY(-1px);
    box-shadow: var(--shadow-sm);
  }

  .cal-event-stripe {
    width: 3px;
    border-radius: 3px;
    min-height: 36px;
    align-self: stretch;
    flex-shrink: 0;
  }

  .cal-event-info {
    flex: 1;
    min-width: 0;
  }

  .cal-event-title {
    font-size: 13px;
    font-weight: 600;
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cal-event-time {
    font-size: 12px;
    color: var(--text-muted);
    margin-top: 2px;
  }

  .cal-no-events {
    font-size: 13px;
    color: var(--text-muted);
    text-align: center;
    padding: 20px 0;
    font-style: italic;
  }

  .cal-add-btn {
    width: 100%;
    padding: 11px;
    background: var(--text-primary);
    color: #fff;
    border: none;
    border-radius: var(--radius-sm);
    font-family: 'DM Sans', sans-serif;
    font-size: 13px;
    font-weight: 500;
    cursor: pointer;
    transition: opacity 0.15s;
    letter-spacing: 0.01em;
  }

  .cal-add-btn:hover { opacity: 0.85; }

  /* ── MINI UPCOMING ── */
  .cal-upcoming-item {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 8px 0;
    border-bottom: 1px solid var(--border);
  }

  .cal-upcoming-item:last-child { border-bottom: none; }

  .cal-upcoming-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .cal-upcoming-info { flex: 1; min-width: 0; }

  .cal-upcoming-title {
    font-size: 13px;
    font-weight: 500;
    color: var(--text-primary);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .cal-upcoming-date {
    font-size: 11px;
    color: var(--text-muted);
    margin-top: 1px;
  }

  @media (max-width: 700px) {
    .cal-container { grid-template-columns: 1fr; }
    .cal-root { padding: 16px; }
    .cal-header { padding: 20px 20px 16px; }
    .cal-grid { padding: 12px 12px 16px; }
  }
`;

export default function CalendarApp() {
  const today = new Date(2026, 2, 22); // March 22, 2026
  const [current, setCurrent] = useState({ year: 2026, month: 2 });
  const [selected, setSelected] = useState({ year: 2026, month: 2, day: 22 });
  const [events, setEvents] = useState(SAMPLE_EVENTS);

  const { year, month } = current;
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  const daysInPrev = getDaysInMonth(year, month - 1 < 0 ? 11 : month - 1);

  const prevMonth = () => {
    setCurrent(c => c.month === 0 ? { year: c.year - 1, month: 11 } : { ...c, month: c.month - 1 });
  };
  const nextMonth = () => {
    setCurrent(c => c.month === 11 ? { year: c.year + 1, month: 0 } : { ...c, month: c.month + 1 });
  };
  const goToday = () => {
    setCurrent({ year: today.getFullYear(), month: today.getMonth() });
    setSelected({ year: today.getFullYear(), month: today.getMonth(), day: today.getDate() });
  };

  // Build grid cells
  const cells = [];
  // prev month trailing days
  for (let i = firstDay - 1; i >= 0; i--) {
    cells.push({ day: daysInPrev - i, type: "prev" });
  }
  // current month
  for (let d = 1; d <= daysInMonth; d++) {
    cells.push({ day: d, type: "current" });
  }
  // next month leading days
  const remaining = 42 - cells.length;
  for (let d = 1; d <= remaining; d++) {
    cells.push({ day: d, type: "next" });
  }

  const selectedKey = eventKey(selected.year, selected.month, selected.day);
  const selectedEvents = events[selectedKey] || [];

  const selectedDate = new Date(selected.year, selected.month, selected.day);
  const selectedWeekday = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"][selectedDate.getDay()];

  // Upcoming events (all future from today in current dataset)
  const allEvents = Object.entries(events).flatMap(([key, evs]) => {
    const [y, m, d] = key.split("-").map(Number);
    const date = new Date(y, m - 1, d);
    return evs.map(e => ({ ...e, date, dateStr: `${MONTHS[m-1]} ${d}` }));
  }).filter(e => e.date >= today).sort((a, b) => a.date - b.date).slice(0, 4);

  return (
    <>
      <style>{styles}</style>
      <div className="cal-root">
        <div className="cal-container">
          {/* ── MAIN ── */}
          <div className="cal-main">
            <div className="cal-header">
              <div className="cal-month-year">
                <span className="cal-month">{MONTHS[month]}</span>
                <span className="cal-year">{year}</span>
              </div>
              <div className="cal-nav">
                <button className="cal-today-btn" onClick={goToday}>Today</button>
                <button className="cal-nav-btn" onClick={prevMonth}>‹</button>
                <button className="cal-nav-btn" onClick={nextMonth}>›</button>
              </div>
            </div>

            <div className="cal-grid">
              <div className="cal-weekdays">
                {DAYS.map(d => <div key={d} className="cal-weekday">{d}</div>)}
              </div>
              <div className="cal-days">
                {cells.map((cell, i) => {
                  const isCurrentMonth = cell.type === "current";
                  const cellYear = cell.type === "prev" ? (month === 0 ? year - 1 : year) : cell.type === "next" ? (month === 11 ? year + 1 : year) : year;
                  const cellMonth = cell.type === "prev" ? (month === 0 ? 11 : month - 1) : cell.type === "next" ? (month === 11 ? 0 : month + 1) : month;
                  const isToday = cell.type === "current" && cell.day === today.getDate() && month === today.getMonth() && year === today.getFullYear();
                  const isSelected = cell.day === selected.day && cellMonth === selected.month && cellYear === selected.year;
                  const key = eventKey(cellYear, cellMonth, cell.day);
                  const dayEvents = events[key] || [];

                  let cls = "cal-day";
                  if (!isCurrentMonth) cls += " cal-day--other-month";
                  if (isToday) cls += " cal-day--today";
                  if (isSelected) cls += " cal-day--selected";

                  return (
                    <div
                      key={i}
                      className={cls}
                      onClick={() => isCurrentMonth && setSelected({ year: cellYear, month: cellMonth, day: cell.day })}
                    >
                      <div className="cal-day-num">{cell.day}</div>
                      {dayEvents.length > 0 && (
                        <div className="cal-event-dots">
                          {dayEvents.slice(0, 3).map(ev => (
                            <div key={ev.id} className="cal-event-dot" style={{ background: ev.color }} />
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* ── SIDEBAR ── */}
          <div className="cal-sidebar">
            {/* Selected day detail */}
            <div className="cal-sidebar-card">
              <div className="cal-sidebar-title">Selected Day</div>
              <div className="cal-selected-date">{selected.day}</div>
              <div className="cal-selected-weekday">{selectedWeekday}, {MONTHS[selected.month]} {selected.year}</div>

              <div className="cal-events-list">
                {selectedEvents.length === 0
                  ? <div className="cal-no-events">No events</div>
                  : selectedEvents.map(ev => (
                    <div key={ev.id} className="cal-event-item">
                      <div className="cal-event-stripe" style={{ background: ev.color }} />
                      <div className="cal-event-info">
                        <div className="cal-event-title">{ev.title}</div>
                        <div className="cal-event-time">{ev.time}</div>
                      </div>
                    </div>
                  ))
                }
              </div>

              <button
                className="cal-add-btn"
                style={{ marginTop: selectedEvents.length ? 14 : 0 }}
                onClick={() => {
                  const title = prompt("Event title?");
                  if (!title) return;
                  const time = prompt("Time? (e.g. 3:00 PM)") || "All day";
                  const colors = ["#6366f1","#ec4899","#f59e0b","#10b981"];
                  const color = colors[Math.floor(Math.random() * colors.length)];
                  const newEvent = { id: Date.now(), title, time, color };
                  setEvents(prev => ({
                    ...prev,
                    [selectedKey]: [...(prev[selectedKey] || []), newEvent]
                  }));
                }}
              >
                + Add Event
              </button>
            </div>

            {/* Upcoming */}
            <div className="cal-sidebar-card">
              <div className="cal-sidebar-title">Upcoming</div>
              {allEvents.map(ev => (
                <div key={ev.id} className="cal-upcoming-item">
                  <div className="cal-upcoming-dot" style={{ background: ev.color }} />
                  <div className="cal-upcoming-info">
                    <div className="cal-upcoming-title">{ev.title}</div>
                    <div className="cal-upcoming-date">{ev.dateStr} · {ev.time}</div>
                  </div>
                </div>
              ))}
              {allEvents.length === 0 && <div className="cal-no-events">Nothing coming up</div>}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
