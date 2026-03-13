import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react-native';
import { CharmButton } from '../components/CharmButton';

describe('CharmButton', () => {
  it('renders the button', () => {
    render(<CharmButton onPress={() => {}} disabled={false} />);
    expect(screen.getByTestId('charm-button')).toBeTruthy();
  });

  it('renders the label text', () => {
    render(<CharmButton onPress={() => {}} disabled={false} />);
    expect(screen.getByText('Reveal Your Charm')).toBeTruthy();
  });

  it('calls onPress when pressed and enabled', () => {
    const onPress = jest.fn();
    render(<CharmButton onPress={onPress} disabled={false} />);
    fireEvent.press(screen.getByTestId('charm-button'));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not call onPress when disabled', () => {
    const onPress = jest.fn();
    render(<CharmButton onPress={onPress} disabled={true} />);
    fireEvent.press(screen.getByTestId('charm-button'));
    expect(onPress).not.toHaveBeenCalled();
  });
});
