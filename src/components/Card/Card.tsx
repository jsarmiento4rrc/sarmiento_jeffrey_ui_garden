import React from 'react';
import styled from 'styled-components';
import { CardProps } from './Card.types';

const CardContainer = styled.div<CardProps>`
  background-color: ${(props: CardProps) => (props.disabled ? '#cccccc' : props.backgroundColor || '#ffffff')};
  color: ${(props: CardProps) => (props.disabled ? '#666666' : '#333333')};
  cursor: ${(props: CardProps) => (props.disabled ? 'not-allowed' : 'default')};
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  padding: 20px;
  box-shadow: ${(props: CardProps) => (props.disabled ? 'none' : '0 4px 6px rgba(0,0,0,0.1)')};
  width: 100%;
  max-width: 400px;
  transition: all 0.3s ease;

  /* Responsive Requirement */
  @media (max-width: 768px) {
    max-width: 100%;
    padding: 15px;
  }
`;

const CardTitle = styled.h2`
  margin-top: 0;
  font-size: 20px;
`;

const CardContent = styled.p`
  margin-bottom: 0;
  line-height: 1.5;
`;

const Card: React.FC<CardProps> = ({
    title = 'Card Title',
    content = 'This is the card content area.',
    ...props
}) => {
    return (
        <CardContainer {...props} disabled={props.disabled}>
            <CardTitle>{title}</CardTitle>
            <CardContent>{content}</CardContent>
        </CardContainer>
    );
};

export default Card;