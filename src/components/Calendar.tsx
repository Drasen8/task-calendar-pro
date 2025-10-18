import React from 'react';

interface CalendarProps {
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export const Calendar: React.FC<CalendarProps> = ({ selectedDate, onDateChange }) => {
  const today = new Date();
  const [month, setMonth] = React.useState(today.getMonth());
  const [year, setYear] = React.useState(today.getFullYear());

  // Generate days for the current month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const handleDayClick = (day: number) => {
    const date = new Date(year, month, day);
    if (date > today) return; // No seleccionar días futuros
    onDateChange(date);
  };

  return (
    <div style={{ width: '100%', maxWidth: 320 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <button onClick={() => setMonth(m => m === 0 ? 11 : m - 1)} style={{ fontSize: 20, background: '#f0f4f8', border: 'none', borderRadius: 8, padding: '4px 12px', cursor: 'pointer' }}>{'<'}</button>
        <span style={{ fontWeight: 600, fontSize: 20, color: '#2d3a4a' }}>{year} - {month + 1}</span>
        <button onClick={() => setMonth(m => m === 11 ? 0 : m + 1)} style={{ fontSize: 20, background: '#f0f4f8', border: 'none', borderRadius: 8, padding: '4px 12px', cursor: 'pointer' }}>{'>'}</button>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 6 }}>
        {days.map(day => {
          const date = new Date(year, month, day);
          const isSelected = selectedDate.toDateString() === date.toDateString();
          const isFuture = date > today;
          return (
            <button
              key={day}
              disabled={isFuture}
              style={{
                background: isSelected ? 'linear-gradient(90deg,#0070f3,#00c6ff)' : isFuture ? '#f0f4f8' : '#fff',
                color: isSelected ? '#fff' : isFuture ? '#bbb' : '#2d3a4a',
                border: isSelected ? '2px solid #0070f3' : '1px solid #e1e8ed',
                borderRadius: 8,
                padding: '10px 0',
                fontWeight: isSelected ? 700 : 500,
                fontSize: 16,
                boxShadow: isSelected ? '0 2px 8px rgba(0,112,243,0.12)' : 'none',
                cursor: isFuture ? 'not-allowed' : 'pointer',
                transition: 'all 0.2s',
              }}
              onClick={() => handleDayClick(day)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
};
