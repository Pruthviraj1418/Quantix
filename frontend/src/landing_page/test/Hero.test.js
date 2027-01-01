import react from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Hero from '../home/Hero';

jest.mock('react-router-dom', () => ({
    Link: ({ children, to, ...props }) => <a href={to}{...props}>{children}</a>,
}))

describe('Hero', () => {
    test('renders the Hero image', () => {
        render(<Hero />);
        const heroImage = screen.getByAltText('Home Hero');
        expect(heroImage).toBeInTheDocument();
        expect(heroImage).toHaveAttribute('src', "media/images/homehero.png");
    });
});