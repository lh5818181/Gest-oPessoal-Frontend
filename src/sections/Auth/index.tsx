import React, { useState } from 'react';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import { api, type AuthUser } from '../../services/api';
import {
  AuthContainer,
  AuthCard,
  AuthTitle,
  AuthForm,
  ErrorMessage,
  SwitchText,
  SwitchLink,
  AnimatedBackground,
  FloatingShape,
} from './styles';

interface LoginData {
  email: string;
  password: string;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

// Ícones simples usando Unicode
const UserIcon = () => <span>👤</span>;
const EmailIcon = () => <span>📧</span>;
const LockIcon = () => <span>🔒</span>;

interface AuthSectionProps {
  onLoginSuccess: (userData: AuthUser) => void;
}

export const AuthSection: React.FC<AuthSectionProps> = ({ onLoginSuccess }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [loginData, setLoginData] = useState<LoginData>({
    email: '',
    password: '',
  });
  const [registerData, setRegisterData] = useState<RegisterData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');

    if (!loginData.email || !loginData.password) {
      setError('Por favor, preencha todos os campos!');
      return;
    }

    setLoading(true);
    try {
      const user = await api.login(loginData.email, loginData.password);
      onLoginSuccess(user);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao fazer login.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setInfo('');

    if (!registerData.name || !registerData.email || !registerData.password) {
      setError('Por favor, preencha todos os campos!');
      return;
    }
    if (registerData.password.length < 6) {
      setError('A senha deve ter no mínimo 6 caracteres.');
      return;
    }
    if (registerData.password !== registerData.confirmPassword) {
      setError('As senhas não coincidem!');
      return;
    }

    setLoading(true);
    try {
      await api.register(registerData.name, registerData.email, registerData.password);
      // O registro não devolve token: autentica com as mesmas credenciais.
      try {
        const user = await api.login(registerData.email, registerData.password);
        onLoginSuccess(user);
      } catch {
        setInfo('Conta criada com sucesso! Faça login para continuar.');
        setIsLoginMode(true);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar a conta.');
    } finally {
      setLoading(false);
    }
  };

  const switchToRegister = () => {
    setError('');
    setInfo('');
    setIsLoginMode(false);
  };
  const switchToLogin = () => {
    setError('');
    setInfo('');
    setIsLoginMode(true);
  };

  // Gerar formas animadas aleatórias
  const shapes = Array.from({ length: 8 }, (_, index) => ({
    id: index,
    size: Math.random() * 100 + 50, // 50-150px
    left: Math.random() * 100, // 0-100%
    top: Math.random() * 100, // 0-100%
    delay: Math.random() * 2, // 0-2s
    duration: Math.random() * 3 + 4, // 4-7s
  }));

  return (
    <AuthContainer>
      <AnimatedBackground>
        {shapes.map((shape) => (
          <FloatingShape
            key={shape.id}
            $size={shape.size}
            $left={shape.left}
            $top={shape.top}
            $delay={shape.delay}
            $duration={shape.duration}
          />
        ))}
      </AnimatedBackground>

      <AuthCard>
        {isLoginMode ? (
          <>
            <AuthTitle>Login</AuthTitle>
            <AuthForm onSubmit={handleLoginSubmit}>
              <Input
                type="email"
                label="Email"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                required
                icon={<UserIcon />}
              />
              <Input
                type="password"
                label="Senha"
                value={loginData.password}
                onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                required
                icon={<LockIcon />}
              />
              {error && <ErrorMessage>{error}</ErrorMessage>}
              {info && <ErrorMessage $type="info">{info}</ErrorMessage>}
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Entrando...' : 'Entrar'}
              </Button>
              <SwitchText>
                Não tem uma conta?
                <SwitchLink type="button" onClick={switchToRegister}>
                  Cadastre-se
                </SwitchLink>
              </SwitchText>
            </AuthForm>
          </>
        ) : (
          <>
            <AuthTitle>Cadastro</AuthTitle>
            <AuthForm onSubmit={handleRegisterSubmit}>
              <Input
                type="text"
                label="Nome"
                value={registerData.name}
                onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                required
                icon={<UserIcon />}
              />
              <Input
                type="email"
                label="Email"
                value={registerData.email}
                onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                required
                icon={<EmailIcon />}
              />
              <Input
                type="password"
                label="Senha"
                value={registerData.password}
                onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                required
                icon={<LockIcon />}
              />
              <Input
                type="password"
                label="Confirmar Senha"
                value={registerData.confirmPassword}
                onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                required
                icon={<LockIcon />}
              />
              {error && <ErrorMessage>{error}</ErrorMessage>}
              <Button type="submit" variant="primary" disabled={loading}>
                {loading ? 'Cadastrando...' : 'Cadastrar'}
              </Button>
              <SwitchText>
                Já tem uma conta?
                <SwitchLink type="button" onClick={switchToLogin}>
                  Faça login
                </SwitchLink>
              </SwitchText>
            </AuthForm>
          </>
        )}
      </AuthCard>
    </AuthContainer>
  );
};

export default AuthSection;
