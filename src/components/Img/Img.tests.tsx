import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import 'jest-styled-components';
import Img from './Img';

describe('Img Component', () => {
    it('is visible', () => {
        render(<Img alt="Test Image" />);
        const imgElement = screen.getByAltText(/Test Image/i);
        // @ts-ignore
        expect(imgElement).toBeVisible();
    });

    it('changes background color when disabled', () => {
        render(<Img alt="Disabled Image" disabled />);
        const imgElement = screen.getByAltText(/Disabled Image/i);
        // @ts-ignore
        expect(imgElement).toHaveStyleRule('background-color', '#cccccc');
    });
});