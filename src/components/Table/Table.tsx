import React from 'react';
import styled from 'styled-components';
import { TableProps } from './Table.types';

const ResponsiveWrapper = styled.div`
  overflow-x: auto;
  width: 100%;
`;

const StyledTable = styled.table<TableProps>`
  width: 100%;
  border-collapse: collapse;
  background-color: ${(props: TableProps) => (props.disabled ? '#cccccc' : props.backgroundColor || 'transparent')};
  cursor: ${(props: TableProps) => (props.disabled ? 'not-allowed' : 'default')};
  transition: all 0.3s ease;
`;

const Table: React.FC<TableProps> = ({ children, ...props }) => {
    return (
        <ResponsiveWrapper>
            <StyledTable {...props} disabled={props.disabled}>
                {children}
            </StyledTable>
        </ResponsiveWrapper>
    );
};

export default Table;