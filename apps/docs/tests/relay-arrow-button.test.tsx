import { createRef } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import RelayArrowButton from '@/registry/tweenui/relay-arrow-button';

describe('Relay Arrow Button', () => {
  it('renders a button with its label as the accessible name', () => {
    render(<RelayArrowButton>Get started</RelayArrowButton>);
    expect(screen.getByRole('button', { name: 'Get started' })).toBeInTheDocument();
  });

  it('defaults to type="button"', () => {
    render(<RelayArrowButton>Go</RelayArrowButton>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('fires onClick and forwards native props', () => {
    const onClick = vi.fn();
    render(
      <RelayArrowButton onClick={onClick} data-testid="relay">
        Go
      </RelayArrowButton>
    );
    fireEvent.click(screen.getByTestId('relay'));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it('forwards a ref to the button element', () => {
    const ref = createRef<HTMLButtonElement>();
    render(<RelayArrowButton ref={ref}>Go</RelayArrowButton>);
    expect(ref.current).toBeInstanceOf(HTMLButtonElement);
  });
});

describe('Relay Arrow Button arrows', () => {
  it('hides both arrows from assistive tech', () => {
    const { container } = render(<RelayArrowButton>Go</RelayArrowButton>);
    const arrows = container.querySelectorAll('svg');
    expect(arrows).toHaveLength(2);
    arrows.forEach((arrow) => expect(arrow).toHaveAttribute('aria-hidden', 'true'));
  });

  it('respects the disabled attribute', () => {
    render(<RelayArrowButton disabled>Go</RelayArrowButton>);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
