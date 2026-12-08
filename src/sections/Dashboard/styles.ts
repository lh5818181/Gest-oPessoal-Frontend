import styled from 'styled-components';

export const DashboardContainer = styled.div`
  min-height: 100vh;
  background: ${({ theme }) => theme.gradients.secondary};
  padding: 20px;
`;

export const DashboardHeader = styled.header`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(15px);
  border-radius: 15px;
  padding: 20px;
  margin-bottom: 30px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid rgba(255, 255, 255, 0.2);

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }
`;

export const WelcomeText = styled.div`
  color: ${({ theme }) => theme.colors.white};
`;

export const WelcomeTitle = styled.h1`
  font-size: 28px;
  font-weight: 700;
  margin-bottom: 5px;
`;

export const WelcomeDate = styled.p`
  font-size: 16px;
  opacity: 0.8;
`;

export const HeaderActions = styled.div`
  display: flex;
  gap: 15px;
  align-items: center;
`;

export const NotificationIcon = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.white};
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.05);
  }
`;

export const DemoBadge = styled.div`
  background: rgba(255, 193, 7, 0.15);
  border: 1px solid rgba(255, 193, 7, 0.6);
  color: #ffe082;
  border-radius: 10px;
  padding: 12px 16px;
  font-size: 14px;
  text-align: center;
  margin-bottom: 20px;
`;

export const DashboardGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 20px;
  margin-bottom: 30px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

export const FinanceCard = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  padding: 25px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  }
`;

export const CardTitle = styled.h3`
  color: ${({ theme }) => theme.colors.textDark};
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 15px;
  display: flex;
  align-items: center;
  gap: 10px;
`;

export const CardValue = styled.div<{ $type?: 'positive' | 'negative' | 'neutral' }>`
  font-size: 32px;
  font-weight: 700;
  color: ${({ $type, theme }) => {
    switch ($type) {
      case 'positive': return theme.colors.success;
      case 'negative': return theme.colors.error;
      default: return theme.colors.textDark;
    }
  }};
  margin-bottom: 10px;
`;

export const CardDescription = styled.p`
  color: ${({ theme }) => theme.colors.textDark};
  opacity: 0.7;
  font-size: 14px;
`;

export const QuickActionsSection = styled.section`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(15px);
  border-radius: 15px;
  padding: 25px;
  border: 1px solid rgba(255, 255, 255, 0.2);
`;

export const SectionTitle = styled.h2`
  color: ${({ theme }) => theme.colors.white};
  font-size: 24px;
  font-weight: 600;
  margin-bottom: 20px;
  text-align: center;
`;

export const QuickActionsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 15px;

  @media (max-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: 1fr;
  }
`;

export const QuickActionButton = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 12px;
  padding: 20px;
  color: ${({ theme }) => theme.colors.white};
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  font-size: 16px;
  font-weight: 500;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
  }

  &:disabled {
    opacity: 0.55;
    cursor: not-allowed;
    transform: none;
  }
`;

export const ActionIcon = styled.div`
  font-size: 24px;
  margin-bottom: 5px;
`;

