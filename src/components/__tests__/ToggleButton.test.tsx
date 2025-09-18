import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import ToggleButton from '../ToggleButton';

describe('ToggleButton', () => {
  it('renders OFF initially', () => {
    const { getByText } = render(<ToggleButton />);
    expect(getByText('OFF')).toBeTruthy();
  });

  it('toggles to ON when pressed', () => {
    const { getByText, getByTestId } = render(<ToggleButton />);
    const button = getByTestId('toggle-button');

    fireEvent.press(button);
    expect(getByText('ON')).toBeTruthy();
  });

  it('toggles back to OFF on second press', () => {
    const { getByText, getByTestId } = render(<ToggleButton />);
    const button = getByTestId('toggle-button');

    fireEvent.press(button); // ON
    fireEvent.press(button); // OFF again
    expect(getByText('OFF')).toBeTruthy();
  });
});
