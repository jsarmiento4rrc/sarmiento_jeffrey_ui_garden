import React from 'react';
import styled from 'styled-components';
import { ImgProps } from './Img.types';

const StyledImg = styled.img<ImgProps>`
  background-color: ${(props) => (props.disabled ? '#cccccc' : props.backgroundColor || 'transparent')};
  cursor: ${(props) => (props.disabled ? 'not-allowed' : 'default')};
  padding: 4px; /* Padding allows the background color to be visible */
  border-radius: 4px;
  max-width: 100%;
  height: auto;
  display: block;
  opacity: ${(props) => (props.disabled ? 0.5 : 1)};
  transition: all 0.3s ease;

  /* Responsive Requirement */
  @media (max-width: 768px) {
    width: 100%;
  }
`;

const Img: React.FC<ImgProps> = ({
    src = 'https://via.placeholder.com/150',
    alt = 'Placeholder image',
    ...props
}) => {
    return (
        <StyledImg src={src} alt={alt} {...props} disabled={props.disabled} />
    );
};

export default Img;