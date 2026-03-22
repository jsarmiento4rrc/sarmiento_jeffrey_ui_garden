import React from "react";
import styled from "styled-components";
import { RadioButtonProps } from "./RadioButton.types";

const RadioWrapper = styled.label<RadioButtonProps>`
  display: flex;
  align-items: center;
  background-color: ${(props: RadioButtonProps) =>
    props.disabled ? "#cccccc" : props.backgroundColor || "transparent"};
  color: ${(props: RadioButtonProps) =>
    props.disabled ? "#666666" : "#333333"};
  cursor: ${(props: RadioButtonProps) =>
    props.disabled ? "not-allowed" : "pointer"};
  padding: 8px;
  border-radius: 4px;
  font-size: 16px;
  transition: all 0.3s ease;
  width: fit-content;

  /* Responsive Requirement */
  @media (max-width: 768px) {
    font-size: 18px; /* Larger tap target for mobile */
    padding: 12px;
  }
`;

const HiddenRadio = styled.input.attrs({ type: "radio" })`
  margin-right: 10px;
  cursor: inherit;
`;

const RadioButton: React.FC<RadioButtonProps> = ({
  label = "Default Radio",
  ...props
}) => {
  return (
    <RadioWrapper {...props} disabled={props.disabled}>
      <HiddenRadio
        name={props.name}
        value={props.value}
        disabled={props.disabled}
      />
      {label}
    </RadioWrapper>
  );
};

export default RadioButton;
