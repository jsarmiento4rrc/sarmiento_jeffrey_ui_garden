import React from 'react';
import styled from 'styled-components';
import { TextProps } from './Text.types';

const StyledText = styled.p<TextProps>`
  background-color: ${(props) => (props.disabled ? '#cccccc' : props.backgroundColor || 'transparent')};
  color: ${(props) => (props.disabled ? '#666666' : '#333333')};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'text')};
  padding: 8px;
  border-radius: 4px;
  font-size: 16px;
  line-height: 1.5;
  margin: 0;
  transition: all 0.3s ease;

  /* Responsive Requirement */
  @media (max-width: 768px) {
    font-size: 18px; /* Slightly larger for easier reading on mobile */
  }
`;

const Text: React.FC<TextProps> = ({ content = 'Default Text Content', ...props }) => {
    return (
        <StyledText {...props} disabled={props.disabled}>
            {content}
        </StyledText>
    );
};

export default Text;