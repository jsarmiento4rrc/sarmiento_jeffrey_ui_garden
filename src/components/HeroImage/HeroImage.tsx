import React from "react";
import styled from "styled-components";
import { HeroImageProps } from "./HeroImage.types";

const HeroContainer = styled.div<HeroImageProps>`
  background-image: url(${(props) => props.backgroundImage || ""});
  background-color: ${(props) =>
    props.disabled ? "#cccccc" : props.backgroundColor || "#eeeeee"};
  background-size: cover;
  background-position: center;
  height: 300px;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: ${(props) => (props.disabled ? "not-allowed" : "default")};
  filter: ${(props) =>
    props.disabled ? "grayscale(100%) opacity(0.7)" : "none"};
  transition: all 0.3s ease;

  /* Responsive Requirement */
  @media (max-width: 768px) {
    height: 200px;
    padding: 0 20px;
  }
`;

const HeroTitle = styled.h1<{ disabled?: boolean }>`
  color: ${(props) => (props.disabled ? "#666666" : "#ffffff")};
  text-shadow: ${(props) =>
    props.disabled ? "none" : "2px 2px 4px rgba(0,0,0,0.6)"};
  font-size: 36px;
  text-align: center;
  margin: 0;

  @media (max-width: 768px) {
    font-size: 24px;
  }
`;

const HeroImage: React.FC<HeroImageProps> = ({
  title = "Hero Title",
  backgroundImage = "https://via.placeholder.com/1200x300",
  ...props
}) => {
  return (
    <HeroContainer
      backgroundImage={backgroundImage}
      {...props}
      disabled={props.disabled}
    >
      <HeroTitle disabled={props.disabled}>{title}</HeroTitle>
    </HeroContainer>
  );
};

export default HeroImage;
