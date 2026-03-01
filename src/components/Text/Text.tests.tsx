import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import 'jest-styled-components';
import Text from './Text';

describe('Text Component', () => {
    it('is visible', () => {
        render(<Text content="Visible Text" />);
        const textElement = screen.getByText(/Visible Text/i);
        // @ts-ignore
        expect(textElement).toBeVisible();
    });

    it('changes background color when disabled', () => {
        render(<Text content="Disabled Text" disabled />);
        const textElement = screen.getByText(/Disabled Text/i);
        (// @ts-ignore
            expect(textElement) as any).toHaveStyleRule('background-color', '#cccccc');
    });
});