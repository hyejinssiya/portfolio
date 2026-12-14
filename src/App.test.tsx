import { render, screen } from '@testing-library/react';
import App from './App';

test('renders portfolio main visual', () => {
  render(<App />);
  const yearElement = screen.getByText(/2027/i);
  expect(yearElement).toBeInTheDocument();
});
