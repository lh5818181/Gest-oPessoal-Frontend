import React from 'react';
import { InputContainer, InputWrapper, StyledInput, InputLabel, IconWrapper } from './styles';

interface InputProps {
  type: string;
  label: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export const Input: React.FC<InputProps> = ({
  type,
  label,
  placeholder = "",
  value,
  onChange,
  required = false,
  icon,
  className,
}) => {
  // Determinar o autocomplete baseado no tipo e label
  const getAutocomplete = () => {
    if (type === 'email') return 'email';
    if (type === 'password') {
      if (label.toLowerCase().includes('confirmar')) return 'new-password';
      if (label.toLowerCase().includes('senha')) return 'current-password';
    }
    if (label.toLowerCase().includes('nome')) return 'name';
    return 'off';
  };

  return (
    <InputContainer className={className}>
      <InputWrapper>
        <StyledInput
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          placeholder={placeholder || ' '}
          autoComplete={getAutocomplete()}
        />
        <InputLabel>{label}</InputLabel>
        {icon && <IconWrapper>{icon}</IconWrapper>}
      </InputWrapper>
    </InputContainer>
  );
};

export default Input;

