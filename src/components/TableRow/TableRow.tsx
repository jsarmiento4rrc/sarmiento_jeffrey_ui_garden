import React from 'react';
import styled from 'styled-components';
import { TableRowProps } from './TableRow.types';

const StyledTr = styled.tr<TableRowProps>`
  background-color: ${(props: TableRowProps) => (props.disabled ? '#cccccc' : props.backgroundColor || 'transparent')};
  color: ${(props: TableRowProps) => (props.disabled ? '#666666' : 'inherit')};
  cursor: ${(props: TableRowProps) => (props.disabled ? 'not-allowed' : 'default')};
  transition: all 0.3s ease;

  &:hover {
    background-color: ${(props: TableRowProps) => (props.disabled ? '#cccccc' : '#f9f9f9')};
  }
`;

const TableRow: React.FC<TableRowProps> = ({ children, ...props }) => {
    return (
        <StyledTr {...props} disabled={props.disabled}>
            {children}
        </StyledTr>
    );
};

export default TableRow;