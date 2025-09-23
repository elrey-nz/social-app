import { useState } from 'react';
import { X, Users, User } from 'lucide-react';
import { mockUsers, additionalUsers } from '../data/mockData';

interface CreateChatModalProps {
    onClose: () => void;
    onCreateChat: (userIds: string[], isGroup: boolean, groupName?: string) => void;
}

const CreateChatModal: React.FC<CreateChatModalProps> = ({ onClose, onCreateChat }) => {
    const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
    const [isGroup, setIsGroup] = useState(false);
    const [groupName, setGroupName] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const availableUsers = [...mockUsers, ...additionalUsers].filter(user =>
        user.id !== 'current-user' &&
        user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleUserSelect = (userId: string) => {
        if (isGroup) {
            setSelectedUsers(prev =>
                prev.includes(userId)
                    ? prev.filter(id => id !== userId)
                    : [...prev, userId]
            );
        } else {
            // For individual chats, only allow one person
            setSelectedUsers([userId]);
        }
    };

    const handleCreateChat = () => {
        if (selectedUsers.length === 0) return;

        if (isGroup && selectedUsers.length > 1) {
            onCreateChat(selectedUsers, true, groupName || undefined);
        } else {
            onCreateChat(selectedUsers, false);
        }
    };

    const handleGroupToggle = () => {
        setIsGroup(!isGroup);
        if (!isGroup) {
            setGroupName('');
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full max-h-[80vh] overflow-hidden">
                {/* Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-200">
                    <h2 className="text-xl font-semibold text-gray-900">Start New Chat</h2>
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6">
                    {/* Group Chat Toggle */}
                    <div className="mb-6">
                        <label className="flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                checked={isGroup}
                                onChange={handleGroupToggle}
                                className="sr-only"
                            />
                            <div className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 ${isGroup ? 'bg-blue-600' : 'bg-gray-200'
                                }`}>
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-200 ${isGroup ? 'translate-x-6' : 'translate-x-1'
                                    }`} />
                            </div>
                            <span className="ml-3 text-sm font-medium text-gray-700">
                                Group Chat
                            </span>
                        </label>
                    </div>

                    {/* Group Name Input */}
                    {isGroup && (
                        <div className="mb-6">
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Group Name
                            </label>
                            <input
                                type="text"
                                value={groupName}
                                onChange={(e) => setGroupName(e.target.value)}
                                placeholder="Enter group name..."
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                        </div>
                    )}

                    {/* Search */}
                    <div className="mb-4">
                        <input
                            type="text"
                            placeholder="Search friends..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                    </div>

                    {/* User List */}
                    <div className="max-h-60 overflow-y-auto mb-6">
                        <div className="space-y-2">
                            {availableUsers.map(user => (
                                <label
                                    key={user.id}
                                    className="flex items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                                >
                                    <input
                                        type={isGroup ? "checkbox" : "radio"}
                                        name={isGroup ? undefined : "selectedUser"}
                                        checked={selectedUsers.includes(user.id)}
                                        onChange={() => handleUserSelect(user.id)}
                                        className="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                    />
                                    <div className="w-8 h-8 bg-blue-500 rounded-full mr-3 flex items-center justify-center text-white text-sm font-medium">
                                        {user.name.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <p className="font-medium text-gray-900">{user.name}</p>
                                        <p className="text-sm text-gray-500">{user.mutualFriends} mutual friends</p>
                                    </div>
                                    <div className={`w-2 h-2 rounded-full ${user.isOnline ? 'bg-green-500' : 'bg-gray-300'}`}></div>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Selected Users */}
                    {selectedUsers.length > 0 && (
                        <div className="mb-6">
                            <h3 className="text-sm font-medium text-gray-700 mb-2">
                                Selected ({selectedUsers.length})
                            </h3>
                            <div className="flex flex-wrap gap-2">
                                {selectedUsers.map(userId => {
                                    const user = mockUsers.find(u => u.id === userId);
                                    return user ? (
                                        <div key={userId} className="flex items-center bg-blue-100 rounded-full px-3 py-1">
                                            <div className="w-5 h-5 bg-blue-500 rounded-full mr-2 flex items-center justify-center text-white text-xs font-medium">
                                                {user.name.charAt(0)}
                                            </div>
                                            <span className="text-sm text-blue-800">{user.name}</span>
                                            <button
                                                onClick={() => handleUserSelect(userId)}
                                                className="ml-2 text-blue-600 hover:text-blue-800"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </div>
                                    ) : null;
                                })}
                            </div>
                        </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleCreateChat}
                            disabled={selectedUsers.length === 0 || (isGroup && selectedUsers.length < 2)}
                            className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
                        >
                            {isGroup ? (
                                <>
                                    <Users className="w-4 h-4 mr-2" />
                                    Create Group
                                </>
                            ) : (
                                <>
                                    <User className="w-4 h-4 mr-2" />
                                    Start Chat
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CreateChatModal;
