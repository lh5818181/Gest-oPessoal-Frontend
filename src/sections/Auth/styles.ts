import styled from 'styled-components';

export const AuthContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: 20px;
  position: relative;
  overflow: hidden;
`;

export const AuthCard = styled.div`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(15px);
  border-radius: 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 40px;
  width: 100%;
  max-width: 400px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  position: relative;
  z-index: 2;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 30px 20px;
    margin: 20px;
  }
`;

export const AuthTitle = styled.h2`
  color: #ffffff;
  text-align: center;
  margin-bottom: 30px;
  font-size: 28px;
  font-weight: 700;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

export const AuthForm = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const ErrorMessage = styled.p<{ $type?: 'error' | 'info' }>`
  color: ${({ $type }) => ($type === 'info' ? '#4caf50' : '#ff6b6b')};
  background: rgba(0, 0, 0, 0.25);
  border: 1px solid
    ${({ $type }) => ($type === 'info' ? 'rgba(76, 175, 80, 0.5)' : 'rgba(255, 107, 107, 0.5)')};
  border-radius: 8px;
  padding: 10px 12px;
  font-size: 14px;
  text-align: center;
  margin: 0;
`;

export const SwitchText = styled.p`
  color: #ffffff;
  text-align: center;
  margin-top: 20px;
  font-size: 14px;
`;

export const SwitchLink = styled.button`
  background: none;
  border: none;
  color: #0ef;
  font-weight: bold;
  cursor: pointer;
  font-size: 14px;
  text-decoration: underline;
  margin-left: 5px;

  &:hover {
    color: #ffffff;
  }
`;

export const AnimatedBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 1;
  overflow: hidden;
`;

export const FloatingShape = styled.div<{
  $size: number;
  $left: number;
  $top: number;
  $delay: number;
  $duration: number;
}>`
  position: absolute;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  left: ${({ $left }) => $left}%;
  top: ${({ $top }) => $top}%;
  background: linear-gradient(45deg, 
    rgba(14, 255, 255, 0.1), 
    rgba(8, 27, 41, 0.1)
  );
  border-radius: 50%;
  animation: float ${({ $duration }) => $duration}s ease-in-out infinite;
  animation-delay: ${({ $delay }) => $delay}s;
  backdrop-filter: blur(2px);

  @keyframes float {
    0%, 100% {
      transform: translateY(0px) rotate(0deg);
    }
    50% {
      transform: translateY(-20px) rotate(180deg);
    }
  }
`;

