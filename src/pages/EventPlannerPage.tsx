import { useState, useRef, useEffect } from 'react';
import { Plus, MapPin } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import type { Event } from '../data/mockData';

interface EventPlannerPageProps {
    onEventCreated: (event: Event) => void;
}

interface LocationOption {
    display_name: string;
    lat: string;
    lon: string;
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
    const [locationOptions, setLocationOptions] = useState<LocationOption[]>([]);
    const [showLocationDropdown, setShowLocationDropdown] = useState(false);
    const [isSearchingLocation, setIsSearchingLocation] = useState(false);
    const [selectedCoordinates, setSelectedCoordinates] = useState<{ lat: number; lng: number } | null>(null);
    const locationTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const categories = [
        { value: 'social', label: 'Social' },
        { value: 'professional', label: 'Professional' },
        { value: 'sports', label: 'Sports' },
        { value: 'music', label: 'Music' },
        { value: 'food', label: 'Food' }
    ];

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setShowLocationDropdown(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleLocationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setFormData(prev => ({ ...prev, location: value }));
        setSelectedCoordinates(null);

        // Clear existing timeout
        if (locationTimeoutRef.current) {
            clearTimeout(locationTimeoutRef.current);
        }

        // Search after user stops typing for 500ms
        if (value.length > 2) {
            setIsSearchingLocation(true);
            locationTimeoutRef.current = setTimeout(async () => {
                await searchLocations(value);
            }, 500);
        } else {
            setLocationOptions([]);
            setShowLocationDropdown(false);
            setIsSearchingLocation(false);
        }
    };

    const searchLocations = async (query: string) => {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query + ', New York')}&limit=5`
            );
            const data = await response.json();

            if (data && data.length > 0) {
                setLocationOptions(data);
                setShowLocationDropdown(true);
            } else {
                setLocationOptions([]);
                setShowLocationDropdown(false);
            }
        } catch (error) {
            console.error('Location search error:', error);
            setLocationOptions([]);
        } finally {
            setIsSearchingLocation(false);
        }
    };

    const selectLocation = (option: LocationOption) => {
        setFormData(prev => ({ ...prev, location: option.display_name }));
        setSelectedCoordinates({
            lat: parseFloat(option.lat),
            lng: parseFloat(option.lon)
        });
        setShowLocationDropdown(false);
        setLocationOptions([]);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Use selected coordinates or geocode if not selected
            let coordinates = selectedCoordinates;

            if (!coordinates) {
                // Fallback geocoding if user didn't select from dropdown
                const response = await fetch(
                    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(formData.location)}&limit=1`
                );
                const data = await response.json();

                if (!data || data.length === 0) {
                    alert('Could not find coordinates for this address. Please select from the dropdown options.');
                    return;
                }

                coordinates = {
                    lat: parseFloat(data[0].lat),
                    lng: parseFloat(data[0].lon)
                };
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
                host: 'current-user',
                favorited: false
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
            setSelectedCoordinates(null);

            alert('Event created successfully!');
        } catch (error) {
            console.error('Error creating event:', error);
            alert('Failed to create event. Please try again.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="px-4 sm:px-0">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Event Planner</h1>
                <p className="mt-2 text-lg text-gray-600 dark:text-gray-400">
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
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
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
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                                    Description *
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleInputChange}
                                    placeholder="Describe your event"
                                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
                                    rows={4}
                                    required
                                />
                            </div>

                            {/* Date and Time */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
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
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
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

                            {/* Location with Autocomplete */}
                            <div className="relative" ref={dropdownRef}>
                                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                                    Location Address *
                                </label>
                                <div className="relative">
                                    <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                                    <Input
                                        name="location"
                                        value={formData.location}
                                        onChange={handleLocationChange}
                                        placeholder="e.g., Central Park, Brooklyn Steel, Times Square"
                                        className="pl-10"
                                        required
                                        autoComplete="off"
                                    />
                                    {selectedCoordinates && (
                                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                                            <span className="text-green-500 text-sm">✓</span>
                                        </div>
                                    )}
                                </div>

                                {isSearchingLocation && (
                                    <p className="text-blue-500 text-sm mt-1">Searching locations...</p>
                                )}

                                {/* Dropdown with location options */}
                                {showLocationDropdown && locationOptions.length > 0 && (
                                    <div className="absolute z-50 w-full mt-1 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg shadow-lg max-h-60 overflow-y-auto">
                                        {locationOptions.map((option, index) => (
                                            <button
                                                key={index}
                                                type="button"
                                                onClick={() => selectLocation(option)}
                                                className="w-full text-left px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-700 border-b border-gray-200 dark:border-gray-700 last:border-b-0 transition-colors"
                                            >
                                                <div className="flex items-start">
                                                    <MapPin className="w-4 h-4 mr-2 mt-0.5 flex-shrink-0 text-gray-500" />
                                                    <span className="text-sm text-gray-900 dark:text-white">
                                                        {option.display_name}
                                                    </span>
                                                </div>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Max Attendees and Category */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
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
                                    <label className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 block">
                                        Category
                                    </label>
                                    <select
                                        name="category"
                                        value={formData.category}
                                        onChange={handleInputChange}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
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
                                    disabled={isSubmitting}
                                >
                                    {isSubmitting ? 'Creating Event...' : 'Create Event'}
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
