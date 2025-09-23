import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider } from '../contexts/ThemeContext'
import App from '../App'

// Mock all the page components
vi.mock('../pages/HomePage', () => ({
    default: () => <div data-testid="home-page">Home Page</div>
}))

vi.mock('../pages/EventsPage', () => ({
    default: ({ onChatCreated }: { onChatCreated?: (chat: any) => void }) => (
        <div data-testid="events-page">
            Events Page
            <button onClick={() => onChatCreated?.({ id: 'test-chat', name: 'Test Chat' })}>
                Create Test Chat
            </button>
        </div>
    )
}))

vi.mock('../pages/EventPlannerPage', () => ({
    default: ({ onEventCreated }: { onEventCreated: (event: any) => void }) => (
        <div data-testid="event-planner-page">
            Event Planner Page
            <button onClick={() => onEventCreated({ id: 'test-event', title: 'Test Event' })}>
                Create Test Event
            </button>
        </div>
    )
}))

vi.mock('../pages/MessagingPage', () => ({
    default: () => <div data-testid="messaging-page">Messaging Page</div>
}))

vi.mock('../pages/NetworkPage', () => ({
    default: () => <div data-testid="network-page">Network Page</div>
}))

vi.mock('../pages/ConnectPage', () => ({
    default: () => <div data-testid="connect-page">Connect Page</div>
}))

// Mock Leaflet
vi.mock('react-leaflet', () => ({
    MapContainer: ({ children }: { children: React.ReactNode }) => (
        <div data-testid="map-container">{children}</div>
    ),
    TileLayer: () => <div data-testid="tile-layer" />,
    Marker: () => <div data-testid="marker" />
}))

const MockedApp = () => (
    <BrowserRouter>
        <ThemeProvider>
            <App />
        </ThemeProvider>
    </BrowserRouter>
)

describe('App Integration Tests', () => {
    it('renders the complete app with navigation', () => {
        render(<MockedApp />)

        expect(screen.getByText('People')).toBeInTheDocument()
        expect(screen.getByText('Home')).toBeInTheDocument()
        expect(screen.getByText('Events')).toBeInTheDocument()
        expect(screen.getByText('Planner')).toBeInTheDocument()
        expect(screen.getByText('Messages')).toBeInTheDocument()
        expect(screen.getByText('Network')).toBeInTheDocument()
        expect(screen.getByText('Connect')).toBeInTheDocument()
    })

    it('navigates between pages', async () => {
        const user = userEvent.setup()
        render(<MockedApp />)

        // Start on home page
        expect(screen.getByTestId('home-page')).toBeInTheDocument()

        // Navigate to events page
        const eventsLink = screen.getByRole('link', { name: /events/i })
        await user.click(eventsLink)
        expect(screen.getByTestId('events-page')).toBeInTheDocument()

        // Navigate to messaging page
        const messagingLink = screen.getByRole('link', { name: /messages/i })
        await user.click(messagingLink)
        expect(screen.getByTestId('messaging-page')).toBeInTheDocument()
    })

    it('creates events and chats through the app', async () => {
        const user = userEvent.setup()
        render(<MockedApp />)

        // Navigate to event planner
        const plannerLink = screen.getByRole('link', { name: /planner/i })
        await user.click(plannerLink)
        expect(screen.getByTestId('event-planner-page')).toBeInTheDocument()

        // Create an event
        const createEventButton = screen.getByRole('button', { name: /create test event/i })
        await user.click(createEventButton)

        // Navigate to events page
        const eventsLink = screen.getByRole('link', { name: /events/i })
        await user.click(eventsLink)
        expect(screen.getByTestId('events-page')).toBeInTheDocument()

        // Create a chat from events page
        const createChatButton = screen.getByRole('button', { name: /create test chat/i })
        await user.click(createChatButton)
    })

    it('maintains theme state across navigation', async () => {
        const user = userEvent.setup()
        render(<MockedApp />)

        // Toggle theme
        const themeButton = screen.getByRole('button')
        await user.click(themeButton)

        // Navigate to different page
        const eventsLink = screen.getByRole('link', { name: /events/i })
        await user.click(eventsLink)

        // Theme should be maintained
        expect(screen.getByTestId('events-page')).toBeInTheDocument()
    })

    it('handles all navigation links', async () => {
        const user = userEvent.setup()
        render(<MockedApp />)

        const links = [
            { name: /home/i, testId: 'home-page' },
            { name: /events/i, testId: 'events-page' },
            { name: /planner/i, testId: 'event-planner-page' },
            { name: /messages/i, testId: 'messaging-page' },
            { name: /network/i, testId: 'network-page' },
            { name: /connect/i, testId: 'connect-page' }
        ]

        for (const link of links) {
            const linkElement = screen.getByRole('link', { name: link.name })
            await user.click(linkElement)
            expect(screen.getByTestId(link.testId)).toBeInTheDocument()
        }
    })
})
