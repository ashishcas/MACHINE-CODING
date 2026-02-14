// RouteLauncher.jsx
import React from 'react';

const routes = [
  { path: "/analog", label: "Analog Clock" },
  { path: "/nested-folder", label: "Nested Folder" },
  { path: "/button-shrink", label: "Button Shrink" },
  { path: "/basic-captcha", label: "Basic Captcha" },
  { path: "/link-preview", label: "Link Previewer" },
  { path: "/operations", label: "Operations" },
  { path: "/nested-folder-adv", label: "Nested Folder Advanced" },
  { path: "/parent", label: "UseEffect Parent" },
  { path: "/timer", label: "Timer" },
  { path: "/stepper", label: "Stepper" },
  { path: "/datatable", label: "Data Table" },
  { path: "/hungerbox", label: "Hunger Box" },
  { path: "/nested-checkboxes", label: "Nested Checkboxes" },

];

const RouteLauncher = () => {
    const openInNewTab = (path) => {
      const url = `${window.location.origin}${path}`;
      window.open(url, '_blank');
    };
  
    const buttonStyle = {
      padding: '10px 20px',
      margin: '10px',
      backgroundColor: '#007BFF',
      color: '#fff',
      border: 'none',
      borderRadius: '8px',
      cursor: 'pointer',
      fontSize: '16px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      transition: 'all 0.3s ease',
    };
  
    const containerStyle = {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      padding: '20px',
      gap: '10px',
    };
  
    const hoverStyle = {
      backgroundColor: '#0056b3',
      transform: 'scale(1.05)',
    };
  
    return (
      <div>
        <h2 style={{ textAlign: 'center', marginTop: '20px' }}>🚀 Route Launcher</h2>
        <div style={containerStyle}>
          {routes.map((route, index) => (
            <button
              key={index}
              style={buttonStyle}
              onClick={(e) => {
                e.target.style.backgroundColor = hoverStyle.backgroundColor;
                e.target.style.transform = hoverStyle.transform;
                openInNewTab(route.path);
                setTimeout(() => {
                  e.target.style.backgroundColor = buttonStyle.backgroundColor;
                  e.target.style.transform = 'scale(1)';
                }, 200);
              }}
            >
              {route.label}
            </button>
          ))}
        </div>
      </div>
    );
  };
  
  export default RouteLauncher;
