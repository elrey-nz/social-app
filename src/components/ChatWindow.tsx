import { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Smile, MoreVertical, Users, Phone, Video, UserPlus, UserMinus, Camera } from 'lucide-react';
import { mockUsers, mockMessages } from '../data/mockData';
import type { Chat, Message } from '../data/mockData';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';

interface ChatWindowProps {
    chat: Chat;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ chat }) => {
    const [newMessage, setNewMessage] = useState('');
    const [messages, setMessages] = useState<Message[]>(() => {
        // Get existing messages for this chat, or start with empty array for new chats
        const existingMessages = mockMessages.filter(msg => msg.chatId === chat.id);
        return existingMessages.length > 0 ? existingMessages : [];
    });
    const [showProfileMenu, setShowProfileMenu] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = () => {
        if (newMessage.trim()) {
            const message: Message = {
                id: Date.now().toString(),
                chatId: chat.id,
                sender: 'current-user',
                text: newMessage.trim(),
                timestamp: new Date().toISOString(),
                type: 'text'
            };

            setMessages(prev => [...prev, message]);
            setNewMessage('');
        }
    };

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const getUserName = (userId: string) => {
        if (userId === 'current-user') return 'You';
        const user = mockUsers.find(u => u.id === userId);
        return user ? user.name : 'Unknown User';
    };

    const getUserAvatar = (userId: string) => {
        if (userId === 'current-user') return 'U';
        const user = mockUsers.find(u => u.id === userId);
        return user ? user.name.charAt(0) : '?';
    };

    const formatMessageTime = (timestamp: string) => {
        const date = new Date(timestamp);
        return date.toLocaleTimeString('en-US', {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
        });
    };

    const getChatParticipants = () => {
        return chat.participants.map(participantId => {
            const user = mockUsers.find(u => u.id === participantId);
            return user ? user : null;
        }).filter(Boolean);
    };

    return (
        <div className="flex flex-col h-full">
            {/* Chat Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200 bg-white">
                <div className="flex items-center">
                    <button
                        onClick={() => setShowProfileMenu(!showProfileMenu)}
                        className="mr-3 hover:opacity-80 transition-opacity"
                    >
                        {chat.type === 'group' ? (
                            <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-medium">
                                <Users className="w-5 h-5" />
                            </div>
                        ) : (
                            <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                                {chat.name.charAt(0)}
                            </div>
                        )}
                    </button>

                    <div>
                        <h3 className="font-semibold text-gray-900">{chat.name}</h3>
                        {chat.type === 'group' && (
                            <p className="text-sm text-gray-500">
                                {getChatParticipants().length} members
                            </p>
                        )}
                    </div>
                </div>

                <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                        <Phone className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="sm">
                        <Video className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="sm">
                        <MoreVertical className="w-5 h-5" />
                    </Button>
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                {messages.map((message) => {
                    const isCurrentUser = message.sender === 'current-user';

                    return (
                        <div
                            key={message.id}
                            className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`flex max-w-xs lg:max-w-md ${isCurrentUser ? 'flex-row-reverse' : 'flex-row'}`}>
                                {/* Avatar */}
                                <div className={`flex-shrink-0 ${isCurrentUser ? 'ml-2' : 'mr-2'}`}>
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium ${isCurrentUser ? 'bg-green-500' : 'bg-blue-500'
                                        }`}>
                                        {getUserAvatar(message.sender)}
                                    </div>
                                </div>

                                {/* Message Content */}
                                <div className={`${isCurrentUser ? 'text-right' : 'text-left'}`}>
                                    {!isCurrentUser && (
                                        <p className="text-xs text-gray-500 mb-1">{getUserName(message.sender)}</p>
                                    )}
                                    <div
                                        className={`px-4 py-2 rounded-lg ${isCurrentUser
                                            ? 'bg-blue-600 text-white'
                                            : 'bg-white text-gray-900 border border-gray-200'
                                            }`}
                                    >
                                        <p className="text-sm">{message.text}</p>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1">
                                        {formatMessageTime(message.timestamp)}
                                    </p>
                                </div>
                            </div>
                        </div>
                    );
                })}
                <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="p-4 bg-white border-t border-gray-200">
                <div className="flex items-center space-x-2">
                    <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200">
                        <Paperclip className="w-5 h-5" />
                    </button>

                    <div className="flex-1 relative">
                        <textarea
                            value={newMessage}
                            onChange={(e) => setNewMessage(e.target.value)}
                            onKeyPress={handleKeyPress}
                            placeholder="Type a message..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                            rows={1}
                            style={{ minHeight: '40px', maxHeight: '120px' }}
                        />
                    </div>

                    <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors duration-200">
                        <Smile className="w-5 h-5" />
                    </button>

                    <button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        className="p-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
                    >
                        <Send className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Profile Menu */}
            {showProfileMenu && (
                <div className="absolute top-16 left-4 z-50">
                    <Card className="w-80">
                        <CardHeader>
                            <CardTitle className="text-lg">Chat Settings</CardTitle>
                            <CardDescription>Manage participants and chat details</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            {/* Change Profile Picture */}
                            <div className="flex items-center space-x-3">
                                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-medium">
                                    {chat.name.charAt(0)}
                                </div>
                                <div className="flex-1">
                                    <p className="font-medium">{chat.name}</p>
                                    <Button variant="outline" size="sm" className="mt-1">
                                        <Camera className="w-4 h-4 mr-2" />
                                        Change Picture
                                    </Button>
                                </div>
                            </div>

                            {/* Participants */}
                            <div>
                                <h4 className="font-medium mb-2">Participants ({getChatParticipants().length})</h4>
                                <div className="space-y-2 max-h-32 overflow-y-auto">
                                    {getChatParticipants().map(participant => {
                                        if (!participant) return null;
                                        return (
                                            <div key={participant.id} className="flex items-center justify-between p-2 bg-gray-50 rounded-lg">
                                                <div className="flex items-center">
                                                    <div className="w-6 h-6 bg-blue-500 rounded-full mr-2 flex items-center justify-center text-white text-xs font-medium">
                                                        {participant.name.charAt(0)}
                                                    </div>
                                                    <span className="text-sm font-medium">{participant.name}</span>
                                                </div>
                                                {participant.id !== 'current-user' && (
                                                    <Button variant="ghost" size="sm">
                                                        <UserMinus className="w-4 h-4" />
                                                    </Button>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Add Participants */}
                            <div>
                                <Button variant="outline" className="w-full">
                                    <UserPlus className="w-4 h-4 mr-2" />
                                    Add Participants
                                </Button>
                            </div>

                            {/* Chat Actions */}
                            <div className="pt-2 border-t">
                                <Button variant="destructive" className="w-full">
                                    Leave Chat
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}
        </div>
    );
};

export default ChatWindow;
