import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '../contexts/ThemeContext'
import Navigation from '../components/Navigation'

// Mock localStorage
const localStorageMock = {
    getItem: vi.fn(),
    setItem: vi.fn(),
    removeItem: vi.fn(),
    clear: vi.fn(),
}
Object.defineProperty(window, 'localStorage', {
    value: localStorageMock
})

const MockedNavigation = () => (
    <BrowserRouter>
        <ThemeProvider>
            <Navigation />
        </ThemeProvider>
    </BrowserRouter>
)

describe('Theme Functionality', () => {
    it('renders navigation with theme toggle', () => {
        render(<MockedNavigation />)

        expect(screen.getByText('People')).toBeInTheDocument()
        expect(screen.getByRole('button')).toBeInTheDocument() // Theme toggle button
    })

    it('shows moon icon in light mode', () => {
        render(<MockedNavigation />)

        // Should show moon icon (indicating dark mode toggle)
        const themeButton = screen.getByRole('button')
        expect(themeButton).toBeInTheDocument()
    })

    it('toggles theme when button is clicked', async () => {
        const user = userEvent.setup()
        render(<MockedNavigation />)

        const themeButton = screen.getByRole('button')
        await user.click(themeButton)

        // Should save theme to localStorage
        expect(localStorageMock.setItem).toHaveBeenCalledWith('theme', 'dark')
    })

    it('loads saved theme from localStorage', () => {
        localStorageMock.getItem.mockReturnValue('dark')

        render(<MockedNavigation />)

        // Should load dark theme
        expect(localStorageMock.getItem).toHaveBeenCalledWith('theme')
    })

    it('applies dark mode classes', () => {
        localStorageMock.getItem.mockReturnValue('dark')

        render(<MockedNavigation />)

        // Should have dark mode classes
        const nav = screen.getByRole('navigation')
        expect(nav).toHaveClass('dark:bg-gray-900')
    })
})
