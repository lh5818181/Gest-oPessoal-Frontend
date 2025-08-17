import React, { useState } from 'react';
import { ThemeProvider } from 'styled-components';
import { GlobalStyles, theme } from './styles/GlobalStyles';
import { AuthSection } from './sections/Auth';
import { Dashboard } from './sections/Dashboard';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  // Função para lidar com login bem-sucedido
  const handleLoginSuccess = (userData: { name?: string; email: string }) => {
    setUser({
      name: userData.name || 'Usuário',
      email: userData.email
    });
    setIsAuthenticated(true);
  };

  // Função para logout
  const handleLogout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      {isAuthenticated ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <AuthSection onLoginSuccess={handleLoginSuccess} />
      )}
    </ThemeProvider>
  );
}

export default App;

