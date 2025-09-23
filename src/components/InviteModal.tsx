import { useState } from 'react';
import { X, Users } from 'lucide-react';
import { mockUsers, additionalUsers } from '../data/mockData';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';

interface InviteModalProps {
    eventTitle: string;
    onClose: () => void;
    onSendInvites: (userIds: string[]) => void;
}

const InviteModal: React.FC<InviteModalProps> = ({ eventTitle, onClose, onSendInvites }) => {
    const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
    const [searchQuery, setSearchQuery] = useState('');

    const allUsers = [...mockUsers, ...additionalUsers];
    const availableUsers = allUsers.filter(user =>
        user.id !== 'current-user' &&
        user.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleUserSelect = (userId: string) => {
        setSelectedUsers(prev =>
            prev.includes(userId)
                ? prev.filter(id => id !== userId)
                : [...prev, userId]
        );
    };

    const handleSendInvites = () => {
        onSendInvites(selectedUsers);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <Card className="max-w-md w-full max-h-[80vh] overflow-hidden">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <div>
                            <CardTitle className="text-lg">Invite to {eventTitle}</CardTitle>
                            <CardDescription>Select friends to invite to this event</CardDescription>
                        </div>
                        <Button variant="ghost" size="sm" onClick={onClose}>
                            <X className="w-4 h-4" />
                        </Button>
                    </div>
                </CardHeader>

                <CardContent className="space-y-4">
                    {/* Search */}
                    <div>
                        <Input
                            placeholder="Search friends..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* User List */}
                    <div className="max-h-60 overflow-y-auto space-y-2">
                        {availableUsers.map(user => (
                            <label
                                key={user.id}
                                className="flex items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
                            >
                                <input
                                    type="checkbox"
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

                    {/* Selected Users */}
                    {selectedUsers.length > 0 && (
                        <div>
                            <h4 className="text-sm font-medium text-gray-700 mb-2">
                                Selected ({selectedUsers.length})
                            </h4>
                            <div className="flex flex-wrap gap-2">
                                {selectedUsers.map(userId => {
                                    const user = allUsers.find(u => u.id === userId);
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
                    <div className="flex gap-3 pt-4">
                        <Button
                            onClick={onClose}
                            variant="outline"
                            className="flex-1"
                        >
                            Cancel
                        </Button>
                        <Button
                            onClick={handleSendInvites}
                            disabled={selectedUsers.length === 0}
                            className="flex-1"
                        >
                            <Users className="w-4 h-4 mr-2" />
                            Send Invites ({selectedUsers.length})
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default InviteModal;
