import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import 'jest-styled-components';
import HeroImage from './HeroImage';

describe('HeroImage Component', () => {
    it('is visible', () => {
        render(<HeroImage title="Test Hero Title" />);
        const titleElement = screen.getByText(/Test Hero Title/i);
        // @ts-ignore
        expect(titleElement).toBeVisible();
    });

    it('changes background color when disabled', () => {
        render(<HeroImage title="Disabled Hero" disabled />);
        const titleElement = screen.getByText(/Disabled Hero/i);
        // Testing the parent container's style
        // @ts-ignore
        expect(titleElement.parentElement).toHaveStyleRule('background-color', '#cccccc');
    });
});