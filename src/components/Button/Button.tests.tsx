import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import 'jest-styled-components';
import Button from './Button';

describe('Button Component', () => {
    it('is visible', () => {
        render(<Button text="Test Button" />);
        const buttonElement = screen.getByRole('button', { name: /Test Button/i });
        // @ts-ignore
        expect(buttonElement).toBeVisible();
    });

    it('changes background color when disabled', () => {
        render(<Button text="Disabled Button" disabled />);
        const buttonElement = screen.getByRole('button', { name: /Disabled Button/i });
        // @ts-ignore
        expect(buttonElement).toHaveStyleRule('background-color', '#cccccc');
    });
});