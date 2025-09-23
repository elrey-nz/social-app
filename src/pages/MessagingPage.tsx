import { useState } from 'react';
import { Search, Plus, MessageCircle, Users } from 'lucide-react';
import { mockChats, mockUsers, additionalUsers } from '../data/mockData';
import type { Chat } from '../data/mockData';
import ChatWindow from '../components/ChatWindow';
import CreateChatModal from '../components/CreateChatModal';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';

const MessagingPage: React.FC = () => {
    const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [showCreateChat, setShowCreateChat] = useState(false);
    const [showSearchResults, setShowSearchResults] = useState(false);
    const [chats, setChats] = useState<Chat[]>(mockChats);

    // Filter chats based on search query
    const filteredChats = chats.filter(chat =>
        chat.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    // Search for friends of friends
    const searchResults = [...mockUsers, ...additionalUsers].filter(user =>
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        user.id !== 'current-user'
    );

    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const query = e.target.value;
        setSearchQuery(query);
        setShowSearchResults(query.length > 0);
    };

    const handleChatSelect = (chat: Chat) => {
        setSelectedChat(chat);
        // Mark chat as read
        setChats(prev => prev.map(c =>
            c.id === chat.id ? { ...c, unreadCount: 0 } : c
        ));
    };

    const handleCreateChat = (userIds: string[], isGroup: boolean, groupName?: string) => {
        const newChatId = Date.now().toString();
        const participants = ['current-user', ...userIds];

        let chatName: string;
        if (isGroup && groupName) {
            chatName = groupName;
        } else if (isGroup) {
            chatName = 'Group Chat';
        } else {
            const user = mockUsers.find(u => u.id === userIds[0]);
            chatName = user ? user.name : 'New Chat';
        }

        const newChat: Chat = {
            id: newChatId,
            name: chatName,
            type: isGroup ? 'group' : 'individual',
            participants,
            lastMessage: {
                text: 'Chat created',
                sender: 'current-user',
                timestamp: new Date().toISOString()
            },
            unreadCount: 0
        };

        setChats(prev => [newChat, ...prev]);
        setSelectedChat(newChat);
        setShowCreateChat(false);
    };

    const formatTime = (timestamp: string) => {
        const date = new Date(timestamp);
        const now = new Date();
        const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);

        if (diffInHours < 24) {
            return date.toLocaleTimeString('en-US', {
                hour: 'numeric',
                minute: '2-digit',
                hour12: true
            });
        } else if (diffInHours < 168) { // 7 days
            return date.toLocaleDateString('en-US', { weekday: 'short' });
        } else {
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric'
            });
        }
    };

    const getUserName = (userId: string) => {
        const user = mockUsers.find(u => u.id === userId);
        return user ? user.name : 'Unknown User';
    };

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900">Messages</h1>
                <p className="mt-2 text-lg text-gray-600">
                    Stay connected with your friends and discover new conversations
                </p>
            </div>

            <div className="flex-1 flex bg-white rounded-lg shadow-lg overflow-hidden">
                {/* Chat List Sidebar */}
                <div className="w-80 border-r border-gray-200 flex flex-col">
                    {/* Search and Create Chat */}
                    <div className="p-4 border-b border-gray-200">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                            <Input
                                type="text"
                                placeholder="Search conversations..."
                                value={searchQuery}
                                onChange={handleSearchChange}
                                className="pl-10"
                            />
                        </div>

                        <Button
                            onClick={() => setShowCreateChat(true)}
                            className="w-full mt-3"
                        >
                            <Plus className="w-4 h-4 mr-2" />
                            New Chat
                        </Button>
                    </div>

                    {/* Search Results */}
                    {showSearchResults && (
                        <div className="border-b border-gray-200">
                            <div className="p-4">
                                <h3 className="text-sm font-medium text-gray-500 mb-3">People</h3>
                                <div className="space-y-2 max-h-40 overflow-y-auto">
                                    {searchResults.map(user => (
                                        <div
                                            key={user.id}
                                            className="flex items-center p-2 hover:bg-gray-50 rounded-lg cursor-pointer"
                                            onClick={() => {
                                                // In a real app, this would start a new conversation
                                                console.log('Starting chat with:', user.name);
                                                setSearchQuery('');
                                                setShowSearchResults(false);
                                            }}
                                        >
                                            <div className="w-8 h-8 bg-blue-500 rounded-full mr-3 flex items-center justify-center text-white text-sm font-medium">
                                                {user.name.charAt(0)}
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-medium text-gray-900">{user.name}</p>
                                                <p className="text-sm text-gray-500">{user.mutualFriends} mutual friends</p>
                                            </div>
                                            <div className={`w-2 h-2 rounded-full ${user.isOnline ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Chat List */}
                    <div className="flex-1 overflow-y-auto">
                        {filteredChats.map(chat => (
                            <div
                                key={chat.id}
                                onClick={() => handleChatSelect(chat)}
                                className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer transition-colors duration-200 ${selectedChat?.id === chat.id ? 'bg-blue-50 border-l-4 border-l-blue-500' : ''
                                    }`}
                            >
                                <div className="flex items-start">
                                    <div className="flex-shrink-0 mr-3">
                                        {chat.type === 'group' ? (
                                            <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-medium">
                                                <Users className="w-5 h-5" />
                                            </div>
                                        ) : (
                                            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                                                {chat.name.charAt(0)}
                                            </div>
                                        )}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-sm font-medium text-gray-900 truncate">
                                                {chat.name}
                                            </h3>
                                            <span className="text-xs text-gray-500">
                                                {formatTime(chat.lastMessage.timestamp)}
                                            </span>
                                        </div>

                                        <div className="flex items-center justify-between mt-1">
                                            <p className="text-sm text-gray-600 truncate">
                                                {chat.lastMessage.sender === 'current-user'
                                                    ? 'You: '
                                                    : `${getUserName(chat.lastMessage.sender)}: `
                                                }
                                                {chat.lastMessage.text}
                                            </p>
                                            {chat.unreadCount > 0 && (
                                                <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center min-w-[20px]">
                                                    {chat.unreadCount}
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Chat Window */}
                <div className="flex-1 flex flex-col">
                    {selectedChat ? (
                        <ChatWindow chat={selectedChat} />
                    ) : (
                        <div className="flex-1 flex items-center justify-center bg-gray-50">
                            <div className="text-center">
                                <MessageCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                <h3 className="text-lg font-medium text-gray-900 mb-2">Select a conversation</h3>
                                <p className="text-gray-500">Choose a chat from the sidebar to start messaging</p>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Create Chat Modal */}
            {showCreateChat && (
                <CreateChatModal
                    onClose={() => setShowCreateChat(false)}
                    onCreateChat={handleCreateChat}
                />
            )}
        </div>
    );
};

export default MessagingPage;
