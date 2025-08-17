import styled, { css } from 'styled-components';

interface StyledButtonProps {
  $variant?: 'primary' | 'secondary' | 'outline';
  $size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
}

const buttonSizes = {
  small: css`
    height: 35px;
    font-size: 14px;
    padding: 0 20px;
  `,
  medium: css`
    height: 45px;
    font-size: 16px;
    padding: 0 30px;
  `,
  large: css`
    height: 55px;
    font-size: 18px;
    padding: 0 40px;
  `,
};

const buttonVariants = {
  primary: css`
    background: transparent;
    border: 2px solid #0ef;
    color: #ffffff;
    
    &::before {
      background: linear-gradient(#081b29, #0f686e, #081b29, #0f686e);
    }
    
    &:hover:not(:disabled)::before {
      top: 0;
    }
  `,
  secondary: css`
    background: #0f686e;
    border: 2px solid #0f686e;
    color: #ffffff;
    
    &:hover:not(:disabled) {
      background: #0ef;
      border-color: #0ef;
    }
  `,
  outline: css`
    background: transparent;
    border: 2px solid #ffffff;
    color: #ffffff;
    
    &:hover:not(:disabled) {
      background: #ffffff;
      color: #333333;
    }
  `,
};

export const StyledButton = styled.button<StyledButtonProps>`
  position: relative;
  width: 100%;
  border-radius: 40px;
  cursor: pointer;
  font-weight: 600;
  z-index: 1;
  overflow: hidden;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 1px;
  
  ${({ $size = 'medium' }) => buttonSizes[$size]}
  ${({ $variant = 'primary' }) => buttonVariants[$variant]}
  
  &::before {
    content: '';
    position: absolute;
    top: -100%;
    left: 0;
    width: 100%;
    height: 300%;
    z-index: -1;
    transition: all 0.5s ease;
  }
  
  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
  
  &:active:not(:disabled) {
    transform: translateY(1px);
  }
`;

export const ButtonContent = styled.span`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
`;

