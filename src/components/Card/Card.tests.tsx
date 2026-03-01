import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import 'jest-styled-components';
import Card from './Card';

describe('Card Component', () => {
    it('is visible', () => {
        render(<Card title="Test Card Title" />);
        const cardElement = screen.getByText(/Test Card Title/i);
        // @ts-ignore
        expect(cardElement).toBeVisible();
    });

    it('changes background color when disabled', () => {
        render(<Card title="Disabled Card" disabled />);
        const cardElement = screen.getByText(/Disabled Card/i);
        // Target the parent container which holds the background color
        // @ts-ignore
        expect(cardElement.parentElement).toHaveStyleRule('background-color', '#cccccc');
    });
});