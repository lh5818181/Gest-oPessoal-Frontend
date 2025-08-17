import styled from 'styled-components';

export const CardContainer = styled.div`
  background: rgba(255, 255, 255, 0.95);
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  padding: 20px;
  margin-bottom: 20px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 15px 40px rgba(0, 0, 0, 0.15);
  }
`;

export const CardHeader = styled.div`
  margin-bottom: 15px;
`;

export const CardTitle = styled.h3`
  color: ${({ theme }) => theme.colors.textDark};
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 5px;
`;

export const CardContent = styled.div`
  color: ${({ theme }) => theme.colors.textDark};
  line-height: 1.6;
`;

