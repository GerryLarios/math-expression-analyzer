import React from 'react';
import { afterEach, expect, test } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import App from './App';

afterEach(cleanup);

const press = (...keys) => keys.forEach(name => fireEvent.click(screen.getByRole('button', { name })));

test('previews, evaluates and records an expression', () => {
    const { container } = render(<App />);
    const [main, preview] = screen.getAllByRole('textbox');

    press('2', '+', '3', '×', '4');
    expect(preview.value).toBe('14');

    press('=');
    expect(main.value).toBe('14');
    expect(container.querySelector('.record').textContent).toBe('2+3*414');
});

test('deletes the last character', () => {
    render(<App />);
    press('8', '÷', '2', 'C');
    expect(screen.getAllByRole('textbox')[0].value).toBe('8/');
});
