import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import 'jest-styled-components';
import Label from './Label';

describe('Label Component', () => {
    it('is visible', () => {
        render(<Label text="Test Label" />);
        const labelElement = screen.getByText(/Test Label/i);
        // @ts-ignore
        expect(labelElement).toBeVisible();
    });

    it('changes background color when disabled', () => {
        render(<Label text="Disabled Label" disabled />);
        const labelElement = screen.getByText(/Disabled Label/i);
        // @ts-ignore
        expect(labelElement).toHaveStyleRule('background-color', '#cccccc');
    });
});