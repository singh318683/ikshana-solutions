import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';
import { APPS_CATALOG } from './appsData';
import { buildCaseStudies } from './caseStudies';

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

test('aligns shipped-app copy with the catalog count', () => {
  render(<App />);
  const count = String(APPS_CATALOG.length);
  expect(screen.getByText(new RegExp(`${count} apps we have already shipped`))).toBeInTheDocument();
  expect(screen.getByText(new RegExp(`${count} apps shipped on the App Store and Google Play`))).toBeInTheDocument();
  expect(screen.getByText(`${count} shipped, and we keep building`)).toBeInTheDocument();
  expect(screen.getByText(new RegExp(`${count} apps already on the stores are the proof`))).toBeInTheDocument();
  expect(screen.queryByText(/fourteen shipped/i)).not.toBeInTheDocument();
});

test('lists a case study for every catalog app, including Desh Dash', () => {
  render(<App />);
  const studies = buildCaseStudies(APPS_CATALOG);
  expect(studies).toHaveLength(APPS_CATALOG.length);
  const section = document.getElementById('case-studies');
  expect(section).toBeInTheDocument();
  studies.forEach((study) => {
    expect(section).toHaveTextContent(study.name);
  });
  expect(section).toHaveTextContent('Desh Dash');
  expect(screen.getAllByRole('link', { name: 'Case studies' }).length).toBeGreaterThan(0);
});

test('shows Google Play links for Gujarati and Bengali Shikho case studies', () => {
  render(<App />);

  fireEvent.click(screen.getByRole('button', { name: /Learn Gujarati: Shikho/i }));
  const gujaratiCard = document.getElementById('case-gujarati-shikho');
  const gujaratiPlay = gujaratiCard.querySelector('a[href="https://play.google.com/store/apps/details?id=com.ikshana.gujaratishikho"]');
  expect(gujaratiPlay).not.toBeNull();
  expect(gujaratiCard).toHaveTextContent('iOS, Android');

  fireEvent.click(screen.getByRole('button', { name: /Learn Bengali: Shikho/i }));
  const bengaliCard = document.getElementById('case-bengali-shikho');
  const bengaliPlay = bengaliCard.querySelector('a[href="https://play.google.com/store/apps/details?id=com.ikshana.bengalishikho"]');
  expect(bengaliPlay).not.toBeNull();
  expect(bengaliCard).toHaveTextContent('iOS, Android');
});
