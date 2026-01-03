import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

function App() {
  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleDateSelect = (date) => {
    setSelectedDate(date);
    console.log('Selected date:', date);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Flight Schedule</h1>
        <img src={logo} className="App-logo" alt="logo" />
      </header>

      <main>
        <h2>Pick a Date</h2>
        <Calendar
          onChange={handleDateSelect}
          value={selectedDate}
        />

        {selectedDate && (
          <p style={{ marginTop: '1rem' }}>
            Selected Date: {selectedDate.toDateString()}
          </p>
        )}
        {/* Continue Button */}
        <button style={{ marginTop: '1rem', padding: '0.5rem 1rem', fontSize: '1rem' }}>
          Continue
          </button>
      </main>
    </div>
  );
}

export default App;
