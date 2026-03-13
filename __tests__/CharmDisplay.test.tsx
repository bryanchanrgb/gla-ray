import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { CharmDisplay } from '../components/CharmDisplay';

describe('CharmDisplay', () => {
  const defaultProps = {
    date: 'March 13, 2026',
    message: 'The cosmos holds your path in light.',
  };

  it('renders the charm image', () => {
    render(<CharmDisplay {...defaultProps} />);
    expect(screen.getByTestId('charm-image')).toBeTruthy();
  });

  it('renders the date', () => {
    render(<CharmDisplay {...defaultProps} />);
    expect(screen.getByText('March 13, 2026')).toBeTruthy();
  });

  it('renders the message', () => {
    render(<CharmDisplay {...defaultProps} />);
    expect(screen.getByText('The cosmos holds your path in light.')).toBeTruthy();
  });

  it('renders the provided date, not a hardcoded one', () => {
    render(<CharmDisplay date="January 1, 2030" message="test" />);
    expect(screen.getByText('January 1, 2030')).toBeTruthy();
  });
});
