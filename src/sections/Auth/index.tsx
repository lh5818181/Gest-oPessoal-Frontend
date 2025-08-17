import React, { useState } from 'react';
import { Input } from '../../components/Input';
import { Button } from '../../components/Button';
import {
  AuthContainer,
  AuthCard,
  AuthTitle,
  AuthForm,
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
  onLoginSuccess: (userData: { name?: string; email: string }) => void;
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

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Login data:', loginData);
    
    // Simulação de validação de login (em produção, seria uma chamada à API)
    if (loginData.email && loginData.password) {
      // Simular sucesso do login
      onLoginSuccess({
        email: loginData.email
      });
    } else {
      alert('Por favor, preencha todos os campos!');
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (registerData.password !== registerData.confirmPassword) {
      alert('As senhas não coincidem!');
      return;
    }
    
    console.log('Register data:', registerData);
    
    // Simulação de registro bem-sucedido (em produção, seria uma chamada à API)
    if (registerData.name && registerData.email && registerData.password) {
      // Simular sucesso do registro e fazer login automático
      onLoginSuccess({
        name: registerData.name,
        email: registerData.email
      });
    } else {
      alert('Por favor, preencha todos os campos!');
    }
  };

  const switchToRegister = () => setIsLoginMode(false);
  const switchToLogin = () => setIsLoginMode(true);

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
              <Button type="submit" variant="primary">
                Entrar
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
              <Button type="submit" variant="primary">
                Cadastrar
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

