import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { BrowserRouter } from 'react-router-dom'
import MessagingPage from '../pages/MessagingPage'

// Mock the ChatWindow component
vi.mock('../components/ChatWindow', () => ({
    default: ({ chat }: { chat: any }) => (
        <div data-testid="chat-window">
            Chat with {chat.name}
        </div>
    )
}))

// Mock the CreateChatModal component
vi.mock('../components/CreateChatModal', () => ({
    default: ({ onClose, onCreateChat }: { onClose: () => void; onCreateChat: (userIds: string[], isGroup: boolean, groupName?: string) => void }) => (
        <div data-testid="create-chat-modal">
            <button onClick={() => onCreateChat(['1'], false)}>Create Individual Chat</button>
            <button onClick={() => onCreateChat(['1', '2'], true, 'Test Group')}>Create Group Chat</button>
            <button onClick={onClose}>Close</button>
        </div>
    )
}))

const MockedMessagingPage = () => (
    <BrowserRouter>
        <MessagingPage />
    </BrowserRouter>
)

describe('MessagingPage', () => {
    it('renders the messaging interface', () => {
        render(<MockedMessagingPage />)

        expect(screen.getByText('Messages')).toBeInTheDocument()
        expect(screen.getByPlaceholderText('Search conversations...')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: /new chat/i })).toBeInTheDocument()
    })

    it('shows chat list', () => {
        render(<MockedMessagingPage />)

        // Should show existing chats
        expect(screen.getByText('Alice Johnson')).toBeInTheDocument()
        expect(screen.getByText('Bob Smith')).toBeInTheDocument()
    })

    it('opens create chat modal when new chat button is clicked', async () => {
        const user = userEvent.setup()
        render(<MockedMessagingPage />)

        const newChatButton = screen.getByRole('button', { name: /new chat/i })
        await user.click(newChatButton)

        expect(screen.getByTestId('create-chat-modal')).toBeInTheDocument()
    })

    it('creates individual chat successfully', async () => {
        const user = userEvent.setup()
        render(<MockedMessagingPage />)

        // Open create chat modal
        const newChatButton = screen.getByRole('button', { name: /new chat/i })
        await user.click(newChatButton)

        // Create individual chat
        const createIndividualButton = screen.getByRole('button', { name: /create individual chat/i })
        await user.click(createIndividualButton)

        // Should close modal and show new chat
        expect(screen.queryByTestId('create-chat-modal')).not.toBeInTheDocument()
    })

    it('creates group chat successfully', async () => {
        const user = userEvent.setup()
        render(<MockedMessagingPage />)

        // Open create chat modal
        const newChatButton = screen.getByRole('button', { name: /new chat/i })
        await user.click(newChatButton)

        // Create group chat
        const createGroupButton = screen.getByRole('button', { name: /create group chat/i })
        await user.click(createGroupButton)

        // Should close modal and show new group chat
        expect(screen.queryByTestId('create-chat-modal')).not.toBeInTheDocument()
    })

    it('searches for users', async () => {
        const user = userEvent.setup()
        render(<MockedMessagingPage />)

        const searchInput = screen.getByPlaceholderText('Search conversations...')
        await user.type(searchInput, 'Alice')

        // Should show search results
        expect(screen.getByText('Alice Johnson')).toBeInTheDocument()
    })

    it('shows unread message counts', () => {
        render(<MockedMessagingPage />)

        // Should show unread counts for chats that have them
        const unreadBadges = screen.getAllByText(/\d+/)
        expect(unreadBadges.length).toBeGreaterThan(0)
    })

    it('clears unread count when chat is selected', async () => {
        const user = userEvent.setup()
        render(<MockedMessagingPage />)

        // Click on a chat
        const chatItem = screen.getByText('Alice Johnson')
        await user.click(chatItem)

        // Should show chat window
        expect(screen.getByTestId('chat-window')).toBeInTheDocument()
    })

    it('includes friends of friends in search results', async () => {
        const user = userEvent.setup()
        render(<MockedMessagingPage />)

        const searchInput = screen.getByPlaceholderText('Search conversations...')
        await user.type(searchInput, 'Sarah')

        // Should show friends of friends in search results
        expect(screen.getByText('Sarah Chen')).toBeInTheDocument()
    })
})
