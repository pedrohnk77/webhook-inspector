import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import App from './App';

describe('App Component', () => {
  it('should render "Testing Fixbot!" message', () => {
    render(<App />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('Testing Fixbot!');
  });

  it('should not render the old "Hello" message (regression test)', () => {
    render(<App />);
    
    // Query by text - should not find "Hello" as standalone text
    const helloText = screen.queryByText(/^Hello$/);
    expect(helloText).toBeNull();
  });

  it('should render the correct heading structure', () => {
    render(<App />);
    
    const heading = screen.getByRole('heading', { level: 1 });
    expect(heading).toBeInTheDocument();
    expect(heading.textContent).toBe('Testing Fixbot!');
  });

  it('should match snapshot', () => {
    const { container } = render(<App />);
    expect(container).toMatchSnapshot();
  });

  it('should render within a div container', () => {
    const { container } = render(<App />);
    
    const divElement = container.querySelector('div');
    expect(divElement).toBeInTheDocument();
    
    const heading = divElement?.querySelector('h1');
    expect(heading).toBeInTheDocument();
    expect(heading?.textContent).toBe('Testing Fixbot!');
  });
});
