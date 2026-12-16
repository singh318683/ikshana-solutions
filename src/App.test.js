import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the software company headline', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/software that moves your business forward/i);
});

test('lists the skills on the homepage', () => {
  render(<App />);
  const skills = [
    'Android App Development',
    'WordPress',
    'Mobile App Development',
    'iOS Development',
    'React Native',
    'Landing Page',
    'App Store Optimization',
    'Web Development',
    'Expo.io',
    'TypeScript',
    'Supabase',
  ];
  const section = document.getElementById('skills');
  expect(section).toBeInTheDocument();
  skills.forEach((skill) => {
    expect(section).toHaveTextContent(skill);
  });
  const skillLinks = screen.getAllByRole('link', { name: 'Skills' });
  expect(skillLinks.length).toBeGreaterThan(0);
  skillLinks.forEach((link) => {
    expect(link).toHaveAttribute('href', '#skills');
  });
});
