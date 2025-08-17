import styled, { createGlobalStyle } from 'styled-components';

export const GlobalStyles = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
  }

  body {
    background: linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%);
    min-height: 100vh;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    overflow-x: hidden;
  }

  #root {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
  }

  button {
    cursor: pointer;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  ul, ol {
    list-style: none;
  }

  img {
    max-width: 100%;
    height: auto;
  }
`;

export const theme = {
  colors: {
    primary: '#0ef',
    primaryDark: '#0f686e',
    secondary: '#081b29',
    background: '#0f2027',
    cardBackground: 'rgba(255, 255, 255, 0.95)',
    white: '#ffffff',
    textLight: '#ffffff',
    textDark: '#333333',
    gray: '#f5f5f5',
    dark: '#333333',
    success: '#4caf50',
    error: '#f44336',
    warning: '#ff9800',
    info: '#2196f3',
  },
  gradients: {
    primary: 'linear-gradient(45deg, #081b29, #0f686e)',
    secondary: 'linear-gradient(135deg, #0f2027 0%, #203a43 50%, #2c5364 100%)',
    button: 'linear-gradient(#081b29, #0f686e, #081b29, #0f686e)',
  },
  breakpoints: {
    mobile: '768px',
    tablet: '1024px',
    desktop: '1200px',
  },
  animations: {
    slideIn: 'slideIn 0.7s ease',
    fadeIn: 'fadeIn 0.5s ease',
    bounce: 'bounce 0.6s ease',
  },
};

