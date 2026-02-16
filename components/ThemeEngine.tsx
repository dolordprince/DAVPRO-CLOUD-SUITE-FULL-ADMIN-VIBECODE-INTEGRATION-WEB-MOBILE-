
import React, { useEffect } from 'react';

interface ThemeEngineProps {
  themeColor: string;
  animationsEnabled: boolean;
}

const ThemeEngine: React.FC<ThemeEngineProps> = ({ themeColor, animationsEnabled }) => {
  useEffect(() => {
    // Inject global styles for the theme
    const styleId = 'davpro-theme-styles';
    let styleTag = document.getElementById(styleId) as HTMLStyleElement;
    
    if (!styleTag) {
      styleTag = document.createElement('style');
      styleTag.id = styleId;
      document.head.appendChild(styleTag);
    }

    styleTag.innerHTML = `
      :root {
        --primary-accent: ${themeColor};
        --primary-accent-rgb: ${hexToRgb(themeColor)};
      }
      .theme-accent-bg { background-color: ${themeColor} !important; }
      .theme-accent-text { color: ${themeColor} !important; }
      .theme-accent-border { border-color: ${themeColor} !important; }
      
      ${!animationsEnabled ? `
        * {
          transition: none !important;
          animation: none !important;
        }
      ` : ''}
    `;

    return () => {
      // styles persist globally in a real SaaS
    };
  }, [themeColor, animationsEnabled]);

  return null;
};

function hexToRgb(hex: string) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `${r}, ${g}, ${b}`;
}

export default ThemeEngine;
