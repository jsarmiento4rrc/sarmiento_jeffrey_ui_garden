import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import 'jest-styled-components';
import TableRow from './TableRow';

describe('TableRow Component', () => {
    it('is visible', () => {
        render(
            <table>
                <tbody>
                    <TableRow>
                        <td>Test Row</td>
                    </TableRow>
                </tbody>
            </table>
        );
        const rowElement = screen.getByRole('row');
        // @ts-ignore
        expect(rowElement).toBeVisible();
    });

    it('changes background color when disabled', () => {
        render(
            <table>
                <tbody>
                    <TableRow disabled>
                        <td>Disabled Row</td>
                    </TableRow>
                </tbody>
            </table>
        );
        const rowElement = screen.getByRole('row');
        // Using 'as any' forces TypeScript to accept the custom styled-components matcher
        (// @ts-ignore
            expect(rowElement) as any).toHaveStyleRule('background-color', '#cccccc');
    });
});