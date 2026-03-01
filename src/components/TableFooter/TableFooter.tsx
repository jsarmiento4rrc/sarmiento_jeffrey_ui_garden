import React from 'react';
import styled from 'styled-components';
import { TableFooterProps } from './TableFooter.types';

const StyledTfoot = styled.tfoot<TableFooterProps>`
  background-color: ${(props: TableFooterProps) => (props.disabled ? '#cccccc' : props.backgroundColor || '#f4f4f4')};
  color: ${(props: TableFooterProps) => (props.disabled ? '#666666' : '#333333')};
  cursor: ${(props: TableFooterProps) => (props.disabled ? 'not-allowed' : 'default')};
  font-weight: bold;
  transition: all 0.3s ease;
`;

const TableFooter: React.FC<TableFooterProps> = ({ children, ...props }) => {
    return (
        <StyledTfoot {...props} disabled={props.disabled}>
            {children}
        </StyledTfoot>
    );
};

export default TableFooter;