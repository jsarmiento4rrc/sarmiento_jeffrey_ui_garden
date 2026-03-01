import React from 'react';
import styled from 'styled-components';
import { TableHeaderProps } from './TableHeader.types';

const StyledThead = styled.thead<TableHeaderProps>`
  background-color: ${(props: TableHeaderProps) => (props.disabled ? '#cccccc' : props.backgroundColor || '#f4f4f4')};
  color: ${(props: TableHeaderProps) => (props.disabled ? '#666666' : '#333333')};
  cursor: ${(props: TableHeaderProps) => (props.disabled ? 'not-allowed' : 'default')};
  transition: all 0.3s ease;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const TableHeader: React.FC<TableHeaderProps> = ({ children, ...props }) => {
    return (
        <StyledThead {...props} disabled={props.disabled}>
            {children}
        </StyledThead>
    );
};

export default TableHeader;