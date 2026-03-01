import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import 'jest-styled-components';
import RadioButton from './RadioButton';

describe('RadioButton Component', () => {
    it('is visible', () => {
        render(<RadioButton label="Test Radio" />);
        // Testing library looks for the label text wrapping the input
        const radioElement = screen.getByText(/Test Radio/i);
        // @ts-ignore
        expect(radioElement).toBeVisible();
    });

    it('changes background color when disabled', () => {
        render(<RadioButton label="Disabled Radio" disabled />);
        const radioElement = screen.getByText(/Disabled Radio/i);
        // @ts-ignore
        expect(radioElement).toHaveStyleRule('background-color', '#cccccc');
    });
});