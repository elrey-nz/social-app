import { useState } from 'react';
import { X, Calendar, Clock, MapPin, Users, User, UserPlus, Check } from 'lucide-react';
import { mockUsers } from '../data/mockData';
import type { Event } from '../data/mockData';

interface EventDetailModalProps {
    event: Event;
    hostName: string;
    onClose: () => void;
}

const EventDetailModal: React.FC<EventDetailModalProps> = ({ event, hostName, onClose }) => {
    const [isRSVPed, setIsRSVPed] = useState(false);
    const [showInviteModal, setShowInviteModal] = useState(false);
    const [selectedFriends, setSelectedFriends] = useState<string[]>([]);

    const availableFriends = mockUsers.filter(user =>
        !event.attendees.includes(user.id) && user.id !== 'current-user'
    );

    const handleRSVP = () => {
        setIsRSVPed(!isRSVPed);
    };

    const handleInvite = () => {
        setShowInviteModal(true);
    };

    const handleFriendSelect = (friendId: string) => {
        setSelectedFriends(prev =>
            prev.includes(friendId)
                ? prev.filter(id => id !== friendId)
                : [...prev, friendId]
        );
    };

    const sendInvites = () => {
        // In a real app, this would send invitations
        console.log('Inviting friends:', selectedFriends);
        setShowInviteModal(false);
        setSelectedFriends([]);
    };

    const getCategoryColor = (category: string) => {
        const colors = {
            social: 'bg-blue-500',
            professional: 'bg-green-500',
            sports: 'bg-orange-500',
            music: 'bg-purple-500',
            food: 'bg-red-500'
        };
        return colors[category as keyof typeof colors] || 'bg-gray-500';
    };

    const getCategoryLabel = (category: string) => {
        const labels = {
            social: 'Social',
            professional: 'Professional',
            sports: 'Sports',
            music: 'Music',
            food: 'Food'
        };
        return labels[category as keyof typeof labels] || category;
    };

    return (
        <>
            {/* Main Modal */}
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
                <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                    {/* Header */}
                    <div className="flex items-center justify-between p-6 border-b border-gray-200">
                        <div className="flex items-center">
                            <div className={`w-4 h-4 rounded-full mr-3 ${getCategoryColor(event.category)}`}></div>
                            <h2 className="text-2xl font-bold text-gray-900">{event.title}</h2>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Content */}
                    <div className="p-6">
                        {/* Event Image Placeholder */}
                        <div className="w-full h-48 bg-gray-200 rounded-lg mb-6 flex items-center justify-center">
                            <div className="text-gray-500 text-center">
                                <div className="text-4xl mb-2">📅</div>
                                <p>Event Image</p>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                            <p className="text-gray-600">{event.description}</p>
                        </div>

                        {/* Event Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                            <div className="flex items-center text-gray-600">
                                <Calendar className="w-5 h-5 mr-3 text-gray-400" />
                                <div>
                                    <p className="font-medium">Date</p>
                                    <p>{new Date(event.date).toLocaleDateString('en-US', {
                                        weekday: 'long',
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric'
                                    })}</p>
                                </div>
                            </div>

                            <div className="flex items-center text-gray-600">
                                <Clock className="w-5 h-5 mr-3 text-gray-400" />
                                <div>
                                    <p className="font-medium">Time</p>
                                    <p>{event.time}</p>
                                </div>
                            </div>

                            <div className="flex items-center text-gray-600">
                                <MapPin className="w-5 h-5 mr-3 text-gray-400" />
                                <div>
                                    <p className="font-medium">Location</p>
                                    <p>{event.location.name}</p>
                                </div>
                            </div>

                            <div className="flex items-center text-gray-600">
                                <User className="w-5 h-5 mr-3 text-gray-400" />
                                <div>
                                    <p className="font-medium">Host</p>
                                    <p>{hostName}</p>
                                </div>
                            </div>
                        </div>

                        {/* Attendees */}
                        <div className="mb-6">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="text-lg font-semibold text-gray-900">Attendees</h3>
                                <span className="text-sm text-gray-500">
                                    {event.attendees.length}/{event.maxAttendees}
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {event.attendees.map(attendeeId => {
                                    const attendee = mockUsers.find(user => user.id === attendeeId);
                                    return attendee ? (
                                        <div key={attendeeId} className="flex items-center bg-gray-100 rounded-full px-3 py-1">
                                            <div className="w-6 h-6 bg-blue-500 rounded-full mr-2 flex items-center justify-center text-white text-xs font-medium">
                                                {attendee.name.charAt(0)}
                                            </div>
                                            <span className="text-sm text-gray-700">{attendee.name}</span>
                                        </div>
                                    ) : null;
                                })}
                            </div>
                        </div>

                        {/* Category */}
                        <div className="mb-6">
                            <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium text-white ${getCategoryColor(event.category)}`}>
                                {getCategoryLabel(event.category)}
                            </span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <button
                                onClick={handleRSVP}
                                className={`flex-1 flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-colors duration-200 ${isRSVPed
                                        ? 'bg-green-600 text-white hover:bg-green-700'
                                        : 'bg-blue-600 text-white hover:bg-blue-700'
                                    }`}
                            >
                                {isRSVPed ? (
                                    <>
                                        <Check className="w-5 h-5 mr-2" />
                                        RSVP'd
                                    </>
                                ) : (
                                    <>
                                        <Users className="w-5 h-5 mr-2" />
                                        RSVP
                                    </>
                                )}
                            </button>

                            <button
                                onClick={handleInvite}
                                className="flex-1 flex items-center justify-center px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors duration-200"
                            >
                                <UserPlus className="w-5 h-5 mr-2" />
                                Invite Friends
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Invite Friends Modal */}
            {showInviteModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-60">
                    <div className="bg-white rounded-lg max-w-md w-full">
                        <div className="flex items-center justify-between p-6 border-b border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-900">Invite Friends</h3>
                            <button
                                onClick={() => setShowInviteModal(false)}
                                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-6">
                            <div className="space-y-3 max-h-60 overflow-y-auto">
                                {availableFriends.map(friend => (
                                    <label key={friend.id} className="flex items-center p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                                        <input
                                            type="checkbox"
                                            checked={selectedFriends.includes(friend.id)}
                                            onChange={() => handleFriendSelect(friend.id)}
                                            className="mr-3 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                                        />
                                        <div className="w-8 h-8 bg-blue-500 rounded-full mr-3 flex items-center justify-center text-white text-sm font-medium">
                                            {friend.name.charAt(0)}
                                        </div>
                                        <div>
                                            <p className="font-medium text-gray-900">{friend.name}</p>
                                            <p className="text-sm text-gray-500">{friend.mutualFriends} mutual friends</p>
                                        </div>
                                    </label>
                                ))}
                            </div>

                            <div className="flex gap-3 mt-6">
                                <button
                                    onClick={() => setShowInviteModal(false)}
                                    className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors duration-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={sendInvites}
                                    disabled={selectedFriends.length === 0}
                                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200"
                                >
                                    Send Invites ({selectedFriends.length})
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default EventDetailModal;
