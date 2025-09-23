import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import EventPlannerPage from '../pages/EventPlannerPage'

// Mock the geocoding API
global.fetch = vi.fn()

describe('EventPlannerPage', () => {
    const mockOnEventCreated = vi.fn()

    it('renders the event planner form', () => {
        render(<EventPlannerPage onEventCreated={mockOnEventCreated} />)

        expect(screen.getByText('Event Planner')).toBeInTheDocument()
        expect(screen.getByText('Create New Event')).toBeInTheDocument()
        expect(screen.getByLabelText('Event Title *')).toBeInTheDocument()
        expect(screen.getByLabelText('Description *')).toBeInTheDocument()
        expect(screen.getByLabelText('Date *')).toBeInTheDocument()
        expect(screen.getByLabelText('Time *')).toBeInTheDocument()
        expect(screen.getByLabelText('Location Address *')).toBeInTheDocument()
    })

    it('validates required fields', async () => {
        const user = userEvent.setup()
        render(<EventPlannerPage onEventCreated={mockOnEventCreated} />)

        const submitButton = screen.getByRole('button', { name: /create event/i })
        await user.click(submitButton)

        // Form should not submit without required fields
        expect(mockOnEventCreated).not.toHaveBeenCalled()
    })

    it('successfully creates an event with geocoding', async () => {
        const user = userEvent.setup()

        // Mock successful geocoding response
        const mockGeocodingResponse = [{
            lat: '40.7589',
            lon: '-73.9851',
            display_name: 'Central Park, New York'
        }]

        vi.mocked(fetch).mockResolvedValueOnce({
            json: () => Promise.resolve(mockGeocodingResponse)
        } as Response)

        render(<EventPlannerPage onEventCreated={mockOnEventCreated} />)

        // Fill out the form
        await user.type(screen.getByLabelText('Event Title *'), 'Test Event')
        await user.type(screen.getByLabelText('Description *'), 'A test event description')
        await user.type(screen.getByLabelText('Date *'), '2024-12-31')
        await user.type(screen.getByLabelText('Time *'), '18:00')
        await user.type(screen.getByLabelText('Location Address *'), 'Central Park, New York')
        await user.type(screen.getByLabelText('Max Attendees'), '50')

        const submitButton = screen.getByRole('button', { name: /create event/i })
        await user.click(submitButton)

        await waitFor(() => {
            expect(mockOnEventCreated).toHaveBeenCalledWith(
                expect.objectContaining({
                    title: 'Test Event',
                    description: 'A test event description',
                    location: expect.objectContaining({
                        name: 'Central Park, New York',
                        lat: 40.7589,
                        lng: -73.9851
                    })
                })
            )
        })
    })

    it('handles geocoding errors gracefully', async () => {
        const user = userEvent.setup()

        // Mock failed geocoding response
        vi.mocked(fetch).mockResolvedValueOnce({
            json: () => Promise.resolve([])
        } as Response)

        render(<EventPlannerPage onEventCreated={mockOnEventCreated} />)

        // Fill out the form
        await user.type(screen.getByLabelText('Event Title *'), 'Test Event')
        await user.type(screen.getByLabelText('Description *'), 'A test event description')
        await user.type(screen.getByLabelText('Date *'), '2024-12-31')
        await user.type(screen.getByLabelText('Time *'), '18:00')
        await user.type(screen.getByLabelText('Location Address *'), 'Invalid Location')

        const submitButton = screen.getByRole('button', { name: /create event/i })
        await user.click(submitButton)

        await waitFor(() => {
            expect(screen.getByText(/could not find coordinates/i)).toBeInTheDocument()
        })

        expect(mockOnEventCreated).not.toHaveBeenCalled()
    })

    it('shows loading state during geocoding', async () => {
        const user = userEvent.setup()

        // Mock slow geocoding response
        vi.mocked(fetch).mockImplementationOnce(() =>
            new Promise(resolve =>
                setTimeout(() => resolve({
                    json: () => Promise.resolve([{
                        lat: '40.7589',
                        lon: '-73.9851'
                    }])
                } as Response), 100)
            )
        )

        render(<EventPlannerPage onEventCreated={mockOnEventCreated} />)

        // Fill out the form
        await user.type(screen.getByLabelText('Event Title *'), 'Test Event')
        await user.type(screen.getByLabelText('Description *'), 'A test event description')
        await user.type(screen.getByLabelText('Date *'), '2024-12-31')
        await user.type(screen.getByLabelText('Time *'), '18:00')
        await user.type(screen.getByLabelText('Location Address *'), 'Central Park, New York')

        const submitButton = screen.getByRole('button', { name: /create event/i })
        await user.click(submitButton)

        // Should show loading state
        expect(screen.getByText(/finding location/i)).toBeInTheDocument()
        expect(submitButton).toBeDisabled()
    })
})
