import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the software company headline', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/software that moves your business forward/i);
});
