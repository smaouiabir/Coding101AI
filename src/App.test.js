// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders Coding101AI title', () => {
    render(<App />);
    const titleElement = screen.getByText(/Coding101AI/i);
    expect(titleElement).toBeInTheDocument();
});
