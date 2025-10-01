import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Calendar, Clock, MapPin, Users, User, X, Check, Heart } from 'lucide-react';
import { mockUsers } from '../data/mockData';
import type { Event } from '../data/mockData';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import InviteModal from '../components/InviteModal';
import { useTheme } from '../contexts/ThemeContext';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
// eslint-disable-next-line @typescript-eslint/no-explicit-any
delete (Icon.Default.prototype as any)._getIconUrl;
Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
    iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
    shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface Chat {
    id: string;
    name: string;
    type: 'group' | 'individual';
    participants: string[];
    lastMessage: {
        text: string;
        sender: string;
        timestamp: string;
    };
    unreadCount: number;
}

interface EventsPageProps {
    events: Event[];
    onEventsUpdate: (events: Event[]) => void;
    onChatCreated?: (chat: Chat) => void;
}

const EventsPage: React.FC<EventsPageProps> = ({ events, onEventsUpdate, onChatCreated }) => {
    const { theme } = useTheme();
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [filterCategory, setFilterCategory] = useState<string>('all');
    const [rsvpStatus, setRsvpStatus] = useState<Record<string, boolean>>({});
    const [showInviteModal, setShowInviteModal] = useState(false);
    const [inviteEvent, setInviteEvent] = useState<Event | null>(null);

    // Update selected event when events change
    useEffect(() => {
        if (selectedEvent) {
            const updatedEvent = events.find(e => e.id === selectedEvent.id);
            if (updatedEvent) {
                setSelectedEvent(updatedEvent);
            }
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [events]);

    const categories = [
        { value: 'all', label: 'All Events' },
        { value: 'social', label: 'Social' },
        { value: 'professional', label: 'Professional' },
        { value: 'sports', label: 'Sports' },
        { value: 'music', label: 'Music' },
        { value: 'food', label: 'Food' }
    ];

    const filteredEvents = filterCategory === 'all'
        ? events
        : events.filter(event => event.category === filterCategory);


    const handleFavorite = (eventId: string) => {
        const updatedEvents = events.map(event => {
            if (event.id === eventId) {
                return { ...event, favorited: !event.favorited };
            }
            return event;
        });
        onEventsUpdate(updatedEvents);
    };

    const handleRSVP = async (eventId: string) => {
        const isCurrentlyRSVPed = rsvpStatus[eventId];

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));

            const updatedEvents = events.map(event => {
                if (event.id === eventId) {
                    const newAttendees = isCurrentlyRSVPed
                        ? event.attendees.filter(id => id !== 'current-user')
                        : [...event.attendees, 'current-user'];

                    return { ...event, attendees: newAttendees };
                }
                return event;
            });
            onEventsUpdate(updatedEvents);

            setRsvpStatus(prev => ({
                ...prev,
                [eventId]: !isCurrentlyRSVPed
            }));

            // Show feedback
            const message = isCurrentlyRSVPed
                ? 'You have cancelled your RSVP'
                : 'You have successfully RSVP\'d to this event!';
            alert(message);

            // Simulate email notification
            if (!isCurrentlyRSVPed) {
                console.log('Email sent: RSVP confirmation for event');
            }

        } catch (error) {
            console.error('Error updating RSVP:', error);
            alert('Failed to update RSVP. Please try again.');
        }
    };

    const handleInvite = (event: Event) => {
        setInviteEvent(event);
        setShowInviteModal(true);
    };

    const handleSendInvites = async (invitedUserIds: string[]) => {
        if (!inviteEvent) return;

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 500));

            // Update event attendees
            const updatedEvents = events.map(event => {
                if (event.id === inviteEvent.id) {
                    const newAttendees = [...new Set([...event.attendees, ...invitedUserIds])];
                    return { ...event, attendees: newAttendees };
                }
                return event;
            });
            onEventsUpdate(updatedEvents);

            // Create group chat for event
            const groupChatId = `event-${inviteEvent.id}`;
            const groupChat = {
                id: groupChatId,
                name: `${inviteEvent.title} - Event Chat`,
                type: 'group' as const,
                participants: ['current-user', ...invitedUserIds],
                lastMessage: {
                    text: `Welcome to the ${inviteEvent.title} event chat!`,
                    sender: 'current-user',
                    timestamp: new Date().toISOString()
                },
                unreadCount: 0
            };

            // Add the group chat to the messaging system
            if (onChatCreated) {
                onChatCreated(groupChat);
            }

            console.log('Created group chat:', groupChat);

            alert(`Invitations sent! A group chat has been created for ${inviteEvent.title}`);
            setShowInviteModal(false);
            setInviteEvent(null);

        } catch (error) {
            console.error('Error sending invitations:', error);
            alert('Failed to send invitations. Please try again.');
        }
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

    const getHostName = (hostId: string) => {
        const host = mockUsers.find(user => user.id === hostId);
        return host ? host.name : 'Unknown Host';
    };

    return (
        <div className="h-screen w-screen relative overflow-hidden">
            {/* Fullscreen Map */}
            <div className="absolute inset-0 z-0">
                <MapContainer
                    center={[40.7589, -73.9851]}
                    zoom={12}
                    style={{ height: '100%', width: '100%' }}
                    className="z-0"
                >
                    <TileLayer
                        url={theme === 'dark'
                            ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                            : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                        }
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    />

                    {filteredEvents.map((event) => (
                        <Marker
                            key={event.id}
                            position={[event.location.lat, event.location.lng]}
                            eventHandlers={{
                                click: () => setSelectedEvent(event)
                            }}
                        >
                            <Popup>
                                <div className="p-2 min-w-[150px]">
                                    <div className="flex items-center mb-2">
                                        <div className={`w-3 h-3 rounded-full mr-2 ${getCategoryColor(event.category)}`}></div>
                                        <h3 className="font-semibold text-gray-900 text-sm">{event.title}</h3>
                                    </div>
                                    <p className="text-xs text-gray-600 mb-2">{event.description}</p>
                                    <div className="flex items-center text-xs text-gray-500 mb-1">
                                        <Calendar className="w-3 h-3 mr-1" />
                                        {new Date(event.date).toLocaleDateString()}
                                    </div>
                                    <div className="flex items-center text-xs text-gray-500 mb-1">
                                        <Clock className="w-3 h-3 mr-1" />
                                        {event.time}
                                    </div>
                                    <div className="flex items-center text-xs text-gray-500 mb-2">
                                        <Users className="w-3 h-3 mr-1" />
                                        {event.attendees.length}/{event.maxAttendees}
                                    </div>
                                    <Button
                                        size="sm"
                                        onClick={() => setSelectedEvent(event)}
                                        className="w-full text-xs"
                                    >
                                        View Details
                                    </Button>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
            </div>

            {/* Floating Controls */}
            <div className="absolute top-20 left-4 z-10">
                <Card className="w-64">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-lg">Events</CardTitle>
                        <CardDescription>Discover events around you</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        {categories.map((category) => (
                            <Button
                                key={category.value}
                                variant={filterCategory === category.value ? "default" : "outline"}
                                size="sm"
                                onClick={() => setFilterCategory(category.value)}
                                className="w-full justify-start"
                            >
                                {category.label}
                            </Button>
                        ))}
                    </CardContent>
                </Card>
            </div>

            {/* Floating Event Card */}
            {selectedEvent && (
                <div className="absolute top-20 right-4 z-10">
                    <Card className="w-80 max-h-[calc(80vh-5rem)] overflow-y-auto">
                        <CardHeader className="pb-3">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center flex-1 min-w-0">
                                    <div className={`w-4 h-4 rounded-full mr-3 flex-shrink-0 ${getCategoryColor(selectedEvent.category)}`}></div>
                                    <CardTitle className="text-lg truncate">{selectedEvent.title}</CardTitle>
                                </div>
                                <div className="flex gap-1 ml-2">
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleFavorite(selectedEvent.id)}
                                        className="flex-shrink-0"
                                    >
                                        <Heart
                                            className={`w-4 h-4 ${selectedEvent.favorited ? 'fill-red-500 text-red-500' : ''}`}
                                        />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setSelectedEvent(null)}
                                        className="flex-shrink-0"
                                    >
                                        <X className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                            <CardDescription>{selectedEvent.description}</CardDescription>
                        </CardHeader>

                        <CardContent className="space-y-4">
                            {/* Event Image Placeholder */}
                            <div className="w-full h-32 bg-muted rounded-lg flex items-center justify-center">
                                <div className="text-muted-foreground text-center">
                                    <div className="text-2xl mb-1">📅</div>
                                    <p className="text-sm">Event Image</p>
                                </div>
                            </div>

                            {/* Event Details */}
                            <div className="space-y-3">
                                <div className="flex items-center text-sm">
                                    <Calendar className="w-4 h-4 mr-3 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">Date</p>
                                        <p className="text-muted-foreground">
                                            {new Date(selectedEvent.date).toLocaleDateString('en-US', {
                                                weekday: 'long',
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric'
                                            })}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center text-sm">
                                    <Clock className="w-4 h-4 mr-3 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">Time</p>
                                        <p className="text-muted-foreground">{selectedEvent.time}</p>
                                    </div>
                                </div>

                                <div className="flex items-center text-sm">
                                    <MapPin className="w-4 h-4 mr-3 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">Location</p>
                                        <p className="text-muted-foreground">{selectedEvent.location.name}</p>
                                    </div>
                                </div>

                                <div className="flex items-center text-sm">
                                    <User className="w-4 h-4 mr-3 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">Host</p>
                                        <p className="text-muted-foreground">{getHostName(selectedEvent.host)}</p>
                                    </div>
                                </div>

                                <div className="flex items-center text-sm">
                                    <Users className="w-4 h-4 mr-3 text-muted-foreground" />
                                    <div>
                                        <p className="font-medium">Attendees</p>
                                        <p className="text-muted-foreground">
                                            {selectedEvent.attendees.length}/{selectedEvent.maxAttendees}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-2 pt-4">
                                <Button
                                    className="flex-1"
                                    onClick={() => handleRSVP(selectedEvent.id)}
                                >
                                    {rsvpStatus[selectedEvent.id] ? (
                                        <>
                                            <Check className="w-4 h-4 mr-2" />
                                            RSVP'd
                                        </>
                                    ) : (
                                        <>
                                            <Users className="w-4 h-4 mr-2" />
                                            RSVP
                                        </>
                                    )}
                                </Button>
                                <Button
                                    variant="outline"
                                    className="flex-1"
                                    onClick={() => handleInvite(selectedEvent)}
                                >
                                    <User className="w-4 h-4 mr-2" />
                                    Invite
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            )}

            {/* Invite Modal */}
            {showInviteModal && inviteEvent && (
                <InviteModal
                    eventTitle={inviteEvent.title}
                    onClose={() => {
                        setShowInviteModal(false);
                        setInviteEvent(null);
                    }}
                    onSendInvites={handleSendInvites}
                />
            )}
        </div>
    );
};

export default EventsPage;
