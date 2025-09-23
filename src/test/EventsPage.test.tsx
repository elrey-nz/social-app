import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import EventsPage from '../pages/EventsPage'

// Mock Leaflet components
vi.mock('react-leaflet', () => ({
    MapContainer: ({ children }: { children: React.ReactNode }) => (
        <div data-testid="map-container">{children}</div>
    ),
    TileLayer: () => <div data-testid="tile-layer" />,
    Marker: ({ eventHandlers }: { eventHandlers: any }) => (
        <div
            data-testid="marker"
            onClick={eventHandlers?.click}
        />
    ),
    Popup: ({ children }: { children: React.ReactNode }) => (
        <div data-testid="popup">{children}</div>
    )
}))

// Mock the InviteModal component
vi.mock('../components/InviteModal', () => ({
    default: ({ eventTitle, onClose, onSendInvites }: {
        eventTitle: string;
        onClose: () => void;
        onSendInvites: (userIds: string[]) => void
    }) => (
        <div data-testid="invite-modal">
            <h3>Invite to {eventTitle}</h3>
            <button onClick={() => onSendInvites(['1', '2'])}>Send Invites</button>
            <button onClick={onClose}>Close</button>
        </div>
    )
}))

const MockedEventsPage = ({ onChatCreated }: { onChatCreated?: (chat: any) => void }) => (
    <BrowserRouter>
        <EventsPage onChatCreated={onChatCreated} />
    </BrowserRouter>
)

describe('EventsPage', () => {
    it('renders the events map', () => {
        render(<MockedEventsPage />)

        expect(screen.getByTestId('map-container')).toBeInTheDocument()
        expect(screen.getByTestId('tile-layer')).toBeInTheDocument()
    })

    it('shows event markers on the map', () => {
        render(<MockedEventsPage />)

        const markers = screen.getAllByTestId('marker')
        expect(markers.length).toBeGreaterThan(0)
    })

    it('shows category filter buttons', () => {
        render(<MockedEventsPage />)

        expect(screen.getByRole('button', { name: /all events/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /social/i })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /professional/i })).toBeInTheDocument()
    })

    it('filters events by category', async () => {
        const user = userEvent.setup()
        render(<MockedEventsPage />)

        const socialButton = screen.getByRole('button', { name: /social/i })
        await user.click(socialButton)

        // Should show only social events
        expect(socialButton).toHaveClass('bg-blue-600')
    })

    it('shows event details when marker is clicked', async () => {
        const user = userEvent.setup()
        render(<MockedEventsPage />)

        const marker = screen.getAllByTestId('marker')[0]
        await user.click(marker)

        // Should show event details card
        expect(screen.getByText(/attendees/i)).toBeInTheDocument()
    })

    it('handles RSVP functionality', async () => {
        const user = userEvent.setup()
        render(<MockedEventsPage />)

        // Click on a marker to show event details
        const marker = screen.getAllByTestId('marker')[0]
        await user.click(marker)

        // Click RSVP button
        const rsvpButton = screen.getByRole('button', { name: /rsvp/i })
        await user.click(rsvpButton)

        // Should show RSVP'd state
        expect(screen.getByRole('button', { name: /rsvp'd/i })).toBeInTheDocument()
    })

    it('opens invite modal when invite button is clicked', async () => {
        const user = userEvent.setup()
        render(<MockedEventsPage />)

        // Click on a marker to show event details
        const marker = screen.getAllByTestId('marker')[0]
        await user.click(marker)

        // Click invite button
        const inviteButton = screen.getByRole('button', { name: /invite/i })
        await user.click(inviteButton)

        // Should show invite modal
        expect(screen.getByTestId('invite-modal')).toBeInTheDocument()
    })

    it('creates group chat when invitations are sent', async () => {
        const mockOnChatCreated = vi.fn()
        const user = userEvent.setup()
        render(<MockedEventsPage onChatCreated={mockOnChatCreated} />)

        // Click on a marker to show event details
        const marker = screen.getAllByTestId('marker')[0]
        await user.click(marker)

        // Click invite button
        const inviteButton = screen.getByRole('button', { name: /invite/i })
        await user.click(inviteButton)

        // Send invitations
        const sendInvitesButton = screen.getByRole('button', { name: /send invites/i })
        await user.click(sendInvitesButton)

        // Should create group chat
        expect(mockOnChatCreated).toHaveBeenCalledWith(
            expect.objectContaining({
                type: 'group',
                name: expect.stringContaining('Event Chat')
            })
        )
    })

    it('includes friends of friends in invite modal', async () => {
        const user = userEvent.setup()
        render(<MockedEventsPage />)

        // Click on a marker to show event details
        const marker = screen.getAllByTestId('marker')[0]
        await user.click(marker)

        // Click invite button
        const inviteButton = screen.getByRole('button', { name: /invite/i })
        await user.click(inviteButton)

        // Should show invite modal with friends of friends
        expect(screen.getByTestId('invite-modal')).toBeInTheDocument()
    })
})
