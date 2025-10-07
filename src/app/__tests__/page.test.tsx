import { render, screen, fireEvent } from '@testing-library/react';
import Home from '../page';

describe('Home Page', () => {
  it('renders the heading', () => {
    render(<Home />);
    const heading = screen.getByRole('heading', { name: /todo app/i });
    expect(heading).toBeInTheDocument();
  });

  it('adds a new todo', () => {
    render(<Home />);
    const input = screen.getByPlaceholderText(/add a new todo/i);
    const addButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(input, { target: { value: 'Test Todo' } });
    fireEvent.click(addButton);

    const todoItem = screen.getByText(/test todo/i);
    expect(todoItem).toBeInTheDocument();
    expect(input).toHaveValue('');
  });

  it('toggles a todo completion status', () => {
    render(<Home />);
    const input = screen.getByPlaceholderText(/add a new todo/i);
    const addButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(input, { target: { value: 'Test Todo' } });
    fireEvent.click(addButton);

    const todoItem = screen.getByText(/test todo/i);
    fireEvent.click(todoItem);

    expect(todoItem).toHaveClass('line-through');

    fireEvent.click(todoItem);
    expect(todoItem).not.toHaveClass('line-through');
  });

  it('deletes a todo', () => {
    render(<Home />);
    const input = screen.getByPlaceholderText(/add a new todo/i);
    const addButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(input, { target: { value: 'Test Todo' } });
    fireEvent.click(addButton);

    const todoItem = screen.getByText(/test todo/i);
    expect(todoItem).toBeInTheDocument();

    const deleteButton = screen.getByRole('button', { name: /delete/i });
    fireEvent.click(deleteButton);

    expect(todoItem).not.toBeInTheDocument();
  });
});
