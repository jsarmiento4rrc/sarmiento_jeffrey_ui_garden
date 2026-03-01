import React from 'react';
import styled from 'styled-components';
import { LabelProps } from './Label.types';

const StyledLabel = styled.label<LabelProps>`
  background-color: ${(props) => (props.disabled ? '#cccccc' : props.backgroundColor || 'transparent')};
  color: ${(props) => (props.disabled ? '#666666' : '#333333')};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'default')};
  padding: 5px 10px;
  border-radius: 4px;
  font-size: 14px;
  font-weight: bold;
  display: inline-block;
  transition: all 0.3s ease;

  /* Responsive Requirement */
  @media (max-width: 768px) {
    font-size: 16px; /* Larger text for mobile readability */
    display: block;
    margin-bottom: 8px;
  }
`;

const Label: React.FC<LabelProps> = ({ text = 'Default Label', ...props }) => {
    return (
        <StyledLabel {...props} disabled={props.disabled}>
            {text}
        </StyledLabel>
    );
};

export default Label;