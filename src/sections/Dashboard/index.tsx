import React from 'react';
import type { AuthUser } from '../../services/api';
import {
  DashboardContainer,
  DashboardHeader,
  WelcomeText,
  WelcomeTitle,
  WelcomeDate,
  HeaderActions,
  NotificationIcon,
  DemoBadge,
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
  user: AuthUser | null;
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const currentDate = new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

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

      {/*
        Os valores abaixo são dados de demonstração (mock): o back-end ainda
        não expõe endpoints de finanças, metas ou tarefas. Eles servem apenas
        para visualizar o layout e NÃO representam dados reais do usuário.
      */}
      <DemoBadge>
        ⚠️ Dados de demonstração — os valores abaixo são fictícios. O back-end
        ainda não possui endpoints de finanças, metas e tarefas.
      </DemoBadge>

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
          <QuickActionButton disabled title="Módulo financeiro ainda não implementado">
            <ActionIcon>💰</ActionIcon>
            Adicionar Receita (em breve)
          </QuickActionButton>

          <QuickActionButton disabled title="Módulo financeiro ainda não implementado">
            <ActionIcon>💸</ActionIcon>
            Adicionar Despesa (em breve)
          </QuickActionButton>

          <QuickActionButton disabled title="Módulo de tarefas ainda não implementado">
            <ActionIcon>✅</ActionIcon>
            Nova Tarefa (em breve)
          </QuickActionButton>

          <QuickActionButton disabled title="Módulo de metas ainda não implementado">
            <ActionIcon>🎯</ActionIcon>
            Nova Meta (em breve)
          </QuickActionButton>
        </QuickActionsGrid>
      </QuickActionsSection>
    </DashboardContainer>
  );
};

export default Dashboard;
