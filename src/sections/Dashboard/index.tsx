import React from 'react';
import {
  DashboardContainer,
  DashboardHeader,
  WelcomeText,
  WelcomeTitle,
  WelcomeDate,
  HeaderActions,
  NotificationIcon,
  DashboardGrid,
  FinanceCard,
  CardTitle,
  CardValue,
  CardDescription,
  QuickActionsSection,
  SectionTitle,
  QuickActionsGrid,
  QuickActionButton,
  ActionIcon,
} from './styles';

interface DashboardProps {
  user: { name: string; email: string } | null;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const handleQuickAction = (action: string) => {
    alert(`Ação "${action}" será implementada em breve!`);
  };

  return (
    <DashboardContainer>
      <DashboardHeader>
        <WelcomeText>
          <WelcomeTitle>Olá, {user?.name || 'Usuário'}!</WelcomeTitle>
          <WelcomeDate>{currentDate}</WelcomeDate>
        </WelcomeText>
        <HeaderActions>
          <NotificationIcon>
            🔔
          </NotificationIcon>
          <NotificationIcon>
            ⚙️
          </NotificationIcon>
          <NotificationIcon onClick={onLogout} title="Sair">
            🚪
          </NotificationIcon>
        </HeaderActions>
      </DashboardHeader>

      <DashboardGrid>
        <FinanceCard>
          <CardTitle>
            💰 Receitas do Mês
          </CardTitle>
          <CardValue $type="positive">R$ 5.250,00</CardValue>
          <CardDescription>+12% em relação ao mês anterior</CardDescription>
        </FinanceCard>

        <FinanceCard>
          <CardTitle>
            💸 Despesas do Mês
          </CardTitle>
          <CardValue $type="negative">R$ 3.180,00</CardValue>
          <CardDescription>-5% em relação ao mês anterior</CardDescription>
        </FinanceCard>

        <FinanceCard>
          <CardTitle>
            💳 Saldo Atual
          </CardTitle>
          <CardValue $type="positive">R$ 2.070,00</CardValue>
          <CardDescription>Saldo disponível em todas as contas</CardDescription>
        </FinanceCard>

        <FinanceCard>
          <CardTitle>
            📅 Próximos Pagamentos
          </CardTitle>
          <CardValue $type="neutral">R$ 850,00</CardValue>
          <CardDescription>Vencimentos nos próximos 7 dias</CardDescription>
        </FinanceCard>
      </DashboardGrid>

      <QuickActionsSection>
        <SectionTitle>Ações Rápidas</SectionTitle>
        <QuickActionsGrid>
          <QuickActionButton onClick={() => handleQuickAction('Adicionar Receita')}>
            <ActionIcon>💰</ActionIcon>
            Adicionar Receita
          </QuickActionButton>
          
          <QuickActionButton onClick={() => handleQuickAction('Adicionar Despesa')}>
            <ActionIcon>💸</ActionIcon>
            Adicionar Despesa
          </QuickActionButton>
          
          <QuickActionButton onClick={() => handleQuickAction('Nova Tarefa')}>
            <ActionIcon>✅</ActionIcon>
            Nova Tarefa
          </QuickActionButton>
          
          <QuickActionButton onClick={() => handleQuickAction('Nova Meta')}>
            <ActionIcon>🎯</ActionIcon>
            Nova Meta
          </QuickActionButton>
        </QuickActionsGrid>
      </QuickActionsSection>
    </DashboardContainer>
  );
};

export default Dashboard;

