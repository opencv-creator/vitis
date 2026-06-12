import { describe, expect, test } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import App from '../App'

describe('App h1 text', () => {
  test('renders', () => {
    render(<App />)
    const headingElement = screen.getByRole('heading', {
      level: 1,
      name: 'Vite + React',
    })
    expect(headingElement).toBeInTheDocument()
  })
})

describe('App button', () => {
  test('increase count by 1', () => {
    render(<App />)
    const buttonElement = screen.getByRole('button', { name: 'count is 0' })
    fireEvent.click(buttonElement)
    expect(buttonElement).toHaveTextContent('count is 1')
  })
})

// Terminalで「vitest」コマンドを実行してみてください。
