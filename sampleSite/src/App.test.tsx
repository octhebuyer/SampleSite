import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

describe('App routing', () => {
  it('renders the home page and navigates to the form page', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /hello page/i })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /go to form page/i }));

    expect(screen.getByRole('heading', { name: /form page/i })).toBeInTheDocument();
    expect(screen.getByLabelText(/enter a number/i)).toBeInTheDocument();
  });

  it('returns from the form page to the home page', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/form']}>
        <App />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: /form page/i })).toBeInTheDocument();

    await user.click(screen.getByRole('link', { name: /back to hello page/i }));

    expect(screen.getByRole('heading', { name: /hello page/i })).toBeInTheDocument();
  });
});

describe('Form validation', () => {
  it('shows the correct validation state for empty values', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/form']}>
        <App />
      </MemoryRouter>
    );

    const input = screen.getByLabelText(/enter a number/i);

    await user.clear(input);
    await user.type(input, '   ');

    expect(screen.getByText(/please enter a value\./i)).toBeInTheDocument();
  });

  it('rejects invalid non-numeric input', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/form']}>
        <App />
      </MemoryRouter>
    );

    const input = screen.getByLabelText(/enter a number/i);

    await user.type(input, 'abc');

    expect(screen.getByText(/invalid\. please enter a number\./i)).toBeInTheDocument();
  });

  it('accepts valid numeric values', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/form']}>
        <App />
      </MemoryRouter>
    );

    const input = screen.getByLabelText(/enter a number/i);

    await user.type(input, '42.5');

    expect(screen.getByText(/valid number\./i)).toBeInTheDocument();
    expect(input).toHaveValue('42.5');
  });
});
