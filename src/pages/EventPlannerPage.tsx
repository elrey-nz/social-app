import { useState } from 'react';
import { Plus, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import type { Event } from '../data/mockData';

interface EventPlannerPageProps {
    onEventCreated: (event: Event) => void;
}

const EventPlannerPage: React.FC<EventPlannerPageProps> = ({ onEventCreated }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        date: '',
        time: '',
        location: '',
        maxAttendees: '',
        category: 'social' as const
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isGeocoding, setIsGeocoding] = useState(false);
    const [locationError, setLocationError] = useState('');

    const categories = [
        { value: 'social', label: 'Social' },
        { value: 'professional', label: 'Professional' },
        { value: 'sports', label: 'Sports' },
        { value: 'music', label: 'Music' },
        { value: 'food', label: 'Food' }
    ];

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const geocodeAddress = async (address: string): Promise<{ lat: number; lng: number } | null> => {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}&limit=1`
            );
            const data = await response.json();

            if (data && data.length > 0) {
                return {
                    lat: parseFloat(data[0].lat),
                    lng: parseFloat(data[0].lon)
                };
            }
            return null;
        } catch (error) {
            console.error('Geocoding error:', error);
            return null;
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setLocationError('');

        try {
            // Geocode the address
            setIsGeocoding(true);
            const coordinates = await geocodeAddress(formData.location);

            if (!coordinates) {
                setLocationError('Could not find coordinates for this address. Please try a more specific location.');
                return;
            }

            const newEvent: Event = {
                id: Date.now().toString(),
                title: formData.title,
                description: formData.description,
                date: formData.date,
                time: formData.time,
                location: {
                    name: formData.location,
                    lat: coordinates.lat,
                    lng: coordinates.lng
                },
                attendees: ['current-user'],
                maxAttendees: parseInt(formData.maxAttendees) || 50,
                category: formData.category,
                host: 'current-user'
            };

            onEventCreated(newEvent);

            // Reset form
            setFormData({
                title: '',
                description: '',
                date: '',
                time: '',
                location: '',
                maxAttendees: '',
                category: 'social'
            });

            alert('Event created successfully!');
        } catch (error) {
            console.error('Error creating event:', error);
            alert('Failed to create event. Please try again.');
        } finally {
            setIsSubmitting(false);
            setIsGeocoding(false);
        }
    };

    return (
        <div className="px-4 sm:px-0">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Event Planner</h1>
                <p className="mt-2 text-lg text-gray-600">
                    Create and manage your own events
                </p>
            </div>

            <div className="max-w-2xl mx-auto">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <Plus className="w-6 h-6 mr-2" />
                            Create New Event
                        </CardTitle>
                        <CardDescription>
                            Fill out the form below to create your event
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Event Title */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-2 block">
                                    Event Title *
                                </label>
                                <Input
                                    name="title"
                                    value={formData.title}
                                    onChange={handleInputChange}
                                    placeholder="Enter event title"
                                    required
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-2 block">
                                    Description *
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="Describe your event"
                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                                    rows={4}
                                    required
                                />
                            </div>

                            {/* Date and Time */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                                        Date *
                                    </label>
                                    <Input
                                        name="date"
                                        type="date"
                                        value={formData.date}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                                        Time *
                                    </label>
                                    <Input
                                        name="time"
                                        type="time"
                                        value={formData.time}
                                        onChange={handleInputChange}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Location */}
                            <div>
                                <label className="text-sm font-medium text-gray-700 mb-2 block">
                                    Location Address *
                                </label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    <Input
                                        name="location"
                                        value={formData.location}
                                        onChange={handleInputChange}
                                        placeholder="e.g., Central Park, New York, NY"
                                        className="pl-10"
                                        required
                                    />
                                </div>
                                {locationError && (
                                    <p className="text-red-500 text-sm mt-1">{locationError}</p>
                                )}
                                {isGeocoding && (
                                    <p className="text-blue-500 text-sm mt-1">Finding coordinates...</p>
                                )}
                            </div>

                            {/* Max Attendees and Category */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                                        Max Attendees
                                    </label>
                                    <Input
                                        name="maxAttendees"
                                        type="number"
                                        value={formData.maxAttendees}
                                        onChange={handleInputChange}
                                        placeholder="50"
                                        min="1"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm font-medium text-gray-700 mb-2 block">
                                        Category
                                    </label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    >
                                        {categories.map(category => (
                                            <option key={category.value} value={category.value}>
                                                {category.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Submit Button */}
                            <div className="pt-4">
                                <Button
                                    type="submit"
                                    className="w-full"
                                    disabled={isSubmitting || isGeocoding}
                                >
                                    {isGeocoding ? 'Finding Location...' : isSubmitting ? 'Creating Event...' : 'Create Event'}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
};

export default EventPlannerPage;
