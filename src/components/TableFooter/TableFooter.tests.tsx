import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import 'jest-styled-components';
import TableFooter from './TableFooter';

describe('TableFooter Component', () => {
    it('is visible', () => {
        render(
            <table>
                <TableFooter>
                    <tr><td>Footer Test</td></tr>
                </TableFooter>
            </table>
        );
        // thead, tbody, and tfoot are classified as 'rowgroup' roles
        const footerElements = screen.getAllByRole('rowgroup');
        // @ts-ignore
        expect(footerElements[0]).toBeVisible();
    });

    it('changes background color when disabled', () => {
        render(
            <table>
                <TableFooter disabled>
                    <tr><td>Disabled Footer</td></tr>
                </TableFooter>
            </table>
        );
        const footerElements = screen.getAllByRole('rowgroup');
        // @ts-ignore
        expect(footerElements[0]).toHaveStyleRule('background-color', '#cccccc');
    });
});