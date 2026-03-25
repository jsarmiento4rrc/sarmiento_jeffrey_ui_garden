import React from "react";
import styled from "styled-components";
import { ButtonProps } from "./Button.types";

const StyledButton = styled.button<ButtonProps>`
  background-color: ${(props: ButtonProps) =>
    props.disabled ? "#cccccc" : props.backgroundColor || "#007bff"};
  color: ${(props: ButtonProps) => (props.disabled ? "#666666" : "#ffffff")};
  cursor: ${(props: ButtonProps) =>
    props.disabled ? "not-allowed" : "pointer"};
  padding: 10px 20px;
  border: none;
  border-radius: 4px;
  font-size: 16px;
  width: 100%;
  max-width: 200px;
  transition: all 0.3s ease;

  /* Responsive Requirement */
  @media (max-width: 768px) {
    max-width: 100%;
  }
`;

const Button: React.FC<ButtonProps> = ({
  text = "Default Button",
  ...props
}) => {
  return (
    <StyledButton {...props} disabled={props.disabled}>
      {text}
    </StyledButton>
  );
};

export default Button;

const x = 20;