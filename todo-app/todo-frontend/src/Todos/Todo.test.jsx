import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Todo from "./Todo";

test("renders content", () => {
  const todo = {
    text: "Test todo for testing purposes",
    done: false
  }

  render(<Todo todo={todo} />)
  const todoText = screen.getByText("Test todo for testing purposes")
  expect(todoText).toBeDefined()
  const doneText = screen.getByText("This todo is not done")
  expect(doneText).toBeDefined()
})

test('clickin the set as done button calls event handler once', async () => {
  const todo = {
    text: "Test todo for testing purposes",
    done: false
  }
  
  const mockHandler = vi.fn()
  render(
    <Todo todo={todo} completeTodo={mockHandler} />  )

  const user = userEvent.setup()  
  const button = screen.getByText('Set as done')  
  await user.click(button)
  expect(mockHandler.mock.calls).toHaveLength(1)
})