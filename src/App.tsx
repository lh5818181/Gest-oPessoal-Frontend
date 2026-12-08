import { useEffect, useState } from 'react';
import { ThemeProvider } from 'styled-components';
import { GlobalStyles, theme } from './styles/GlobalStyles';
import { AuthSection } from './sections/Auth';
import { Dashboard } from './sections/Dashboard';
import { api, type AuthUser } from './services/api';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  // Restaura a sessão se houver um token salvo (validado em GET /auth/me).
  useEffect(() => {
    if (!api.getToken()) {
      setCheckingSession(false);
      return;
    }
    api
      .getCurrentUser()
      .then((currentUser) => {
        setUser(currentUser);
        setIsAuthenticated(true);
      })
      .catch(() => {
        api.logout();
      })
      .finally(() => {
        setCheckingSession(false);
      });
  }, []);

  // Função para lidar com login bem-sucedido
  const handleLoginSuccess = (userData: AuthUser) => {
    setUser(userData);
    setIsAuthenticated(true);
  };

  // Função para logout
  const handleLogout = () => {
    api.logout();
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <ThemeProvider theme={theme}>
      <GlobalStyles />
      {checkingSession ? (
        <p style={{ color: '#fff', textAlign: 'center', marginTop: '40vh' }}>
          Carregando...
        </p>
      ) : isAuthenticated ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : (
        <AuthSection onLoginSuccess={handleLoginSuccess} />
      )}
    </ThemeProvider>
  );
}

export default App;
