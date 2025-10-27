import React from 'react';
import { createRoot } from 'react-dom/client';

function Popup() {
  const handleFilter = (threshold: number) => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0].id) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'filter',
          threshold,
        });
      }
    });
  };

  const handleReset = () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0].id) {
        chrome.tabs.sendMessage(tabs[0].id, {
          action: 'reset',
        });
      }
    });
  };

  return (
    <div style={{ 
      width: 280, 
      padding: 16, 
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" 
    }}>
      <h3 style={{ 
        margin: '0 0 12px 0', 
        fontSize: 16, 
        fontWeight: 600 
      }}>
        Filter Outlier Videos
      </h3>
      
      <button
        onClick={() => handleFilter(2)}
        style={{
          width: '100%',
          padding: '10px',
          margin: '6px 0',
          border: 'none',
          borderRadius: 6,
          background: '#065fd4',
          color: 'white',
          fontSize: 14,
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'background 0.2s',
        }}
        onMouseOver={(e) => e.currentTarget.style.background = '#0851c3'}
        onMouseOut={(e) => e.currentTarget.style.background = '#065fd4'}
      >
        Show videos &gt;2x median
      </button>
      
      <button
        onClick={() => handleFilter(5)}
        style={{
          width: '100%',
          padding: '10px',
          margin: '6px 0',
          border: 'none',
          borderRadius: 6,
          background: '#065fd4',
          color: 'white',
          fontSize: 14,
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'background 0.2s',
        }}
        onMouseOver={(e) => e.currentTarget.style.background = '#0851c3'}
        onMouseOut={(e) => e.currentTarget.style.background = '#065fd4'}
      >
        Show videos &gt;5x median
      </button>
      
      <button
        onClick={() => handleFilter(10)}
        style={{
          width: '100%',
          padding: '10px',
          margin: '6px 0',
          border: 'none',
          borderRadius: 6,
          background: '#065fd4',
          color: 'white',
          fontSize: 14,
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'background 0.2s',
        }}
        onMouseOver={(e) => e.currentTarget.style.background = '#0851c3'}
        onMouseOut={(e) => e.currentTarget.style.background = '#065fd4'}
      >
        Show videos &gt;10x median
      </button>
      
      <button
        onClick={handleReset}
        style={{
          width: '100%',
          padding: '10px',
          margin: '12px 0 0 0',
          border: 'none',
          borderRadius: 6,
          background: '#f44336',
          color: 'white',
          fontSize: 14,
          fontWeight: 500,
          cursor: 'pointer',
          transition: 'background 0.2s',
        }}
        onMouseOver={(e) => e.currentTarget.style.background = '#e53935'}
        onMouseOut={(e) => e.currentTarget.style.background = '#f44336'}
      >
        Reset Filter
      </button>
    </div>
  );
}

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(<Popup />);
}
