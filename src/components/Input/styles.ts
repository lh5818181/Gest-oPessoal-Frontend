import styled from 'styled-components';

export const InputContainer = styled.div`
  position: relative;
  margin-bottom: 20px;
`;

export const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

export const StyledInput = styled.input`
  width: 100%;
  padding: 15px 20px;
  padding-left: 50px;
  border: 2px solid transparent;
  border-radius: 25px;
  background: rgba(255, 255, 255, 0.1);
  color: #ffffff;
  font-size: 16px;
  outline: none;
  transition: all 0.3s ease;
  backdrop-filter: blur(10px);

  &::placeholder {
    color: rgba(255, 255, 255, 0.7);
  }

  &:focus {
    border-color: #0ef;
    background: rgba(255, 255, 255, 0.15);
    box-shadow: 0 0 20px rgba(14, 255, 255, 0.3);
  }

  &:focus + label {
    transform: translateY(-35px) scale(0.8);
    color: #0ef;
  }

  &:not(:placeholder-shown) + label {
    transform: translateY(-35px) scale(0.8);
    color: #0ef;
  }
`;

export const InputLabel = styled.label`
  position: absolute;
  left: 50px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.7);
  font-size: 16px;
  pointer-events: none;
  transition: all 0.3s ease;
  background: transparent;
  padding: 0 5px;
`;

export const IconWrapper = styled.div`
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  color: rgba(255, 255, 255, 0.7);
  font-size: 18px;
  z-index: 1;
`;

