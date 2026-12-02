import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the apps studio headline', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/culture, astrology, languages and learning/i);
});
