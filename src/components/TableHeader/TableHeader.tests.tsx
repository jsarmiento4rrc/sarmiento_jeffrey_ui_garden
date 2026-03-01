import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import 'jest-styled-components';
import TableHeader from './TableHeader';

describe('TableHeader Component', () => {
    it('is visible', () => {
        render(
            <table>
                <TableHeader>
                    <tr><th>Test Header</th></tr>
                </TableHeader>
            </table>
        );
        const headerElement = screen.getByRole('rowgroup');
        // @ts-ignore
        expect(headerElement).toBeVisible();
    });

    it('changes background color when disabled', () => {
        render(
            <table>
                <TableHeader disabled>
                    <tr><th>Test Header</th></tr>
                </TableHeader>
            </table>
        );
        const headerElement = screen.getByRole('rowgroup');
        // @ts-ignore
        expect(headerElement).toHaveStyleRule('background-color', '#cccccc');
    });
});