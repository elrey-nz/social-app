import { Link } from 'react-router-dom';
import { MapPin, MessageCircle, Network, Users, Calendar, TrendingUp } from 'lucide-react';

const HomePage: React.FC = () => {
    return (
        <div className="px-4 sm:px-0">
            {/* Hero Section */}
            <div className="text-center py-12">
                <h1 className="text-4xl font-bold text-gray-900 sm:text-5xl md:text-6xl">
                    Welcome to <span className="text-blue-600">People</span>
                </h1>
                <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                    Connect with friends, discover events, and build your social network
                </p>
                <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
                    <div className="rounded-md shadow">
                        <Link
                            to="/events"
                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 md:py-4 md:text-lg md:px-10"
                        >
                            Explore Events
                        </Link>
                    </div>
                    <div className="mt-3 rounded-md shadow sm:mt-0 sm:ml-3">
                        <Link
                            to="/messaging"
                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10"
                        >
                            Start Chatting
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <div className="py-12">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                            Everything you need to stay connected
                        </h2>
                        <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
                            Discover events, chat with friends, and visualize your social network
                        </p>
                    </div>

                    <div className="mt-12">
                        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                            {/* Events Feature */}
                            <div className="pt-6">
                                <div className="flow-root bg-white rounded-lg px-6 pb-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
                                    <div className="-mt-6">
                                        <div>
                                            <span className="inline-flex items-center justify-center p-3 bg-blue-500 rounded-md shadow-lg">
                                                <MapPin className="h-6 w-6 text-white" />
                                            </span>
                                        </div>
                                        <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">
                                            Discover Events
                                        </h3>
                                        <p className="mt-5 text-base text-gray-500">
                                            Find and join events happening around you. RSVP and invite friends to make every event memorable.
                                        </p>
                                        <div className="mt-6">
                                            <Link
                                                to="/events"
                                                className="text-base font-medium text-blue-600 hover:text-blue-500"
                                            >
                                                Explore Events →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Messaging Feature */}
                            <div className="pt-6">
                                <div className="flow-root bg-white rounded-lg px-6 pb-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
                                    <div className="-mt-6">
                                        <div>
                                            <span className="inline-flex items-center justify-center p-3 bg-green-500 rounded-md shadow-lg">
                                                <MessageCircle className="h-6 w-6 text-white" />
                                            </span>
                                        </div>
                                        <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">
                                            Stay Connected
                                        </h3>
                                        <p className="mt-5 text-base text-gray-500">
                                            Chat with friends individually or in groups. Find new connections through friends of friends.
                                        </p>
                                        <div className="mt-6">
                                            <Link
                                                to="/messaging"
                                                className="text-base font-medium text-blue-600 hover:text-blue-500"
                                            >
                                                Start Messaging →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Network Feature */}
                            <div className="pt-6">
                                <div className="flow-root bg-white rounded-lg px-6 pb-8 shadow-lg hover:shadow-xl transition-shadow duration-200">
                                    <div className="-mt-6">
                                        <div>
                                            <span className="inline-flex items-center justify-center p-3 bg-purple-500 rounded-md shadow-lg">
                                                <Network className="h-6 w-6 text-white" />
                                            </span>
                                        </div>
                                        <h3 className="mt-8 text-lg font-medium text-gray-900 tracking-tight">
                                            Visualize Network
                                        </h3>
                                        <p className="mt-5 text-base text-gray-500">
                                            See your social network in an interactive visualization. Discover connections and expand your circle.
                                        </p>
                                        <div className="mt-6">
                                            <Link
                                                to="/network"
                                                className="text-base font-medium text-blue-600 hover:text-blue-500"
                                            >
                                                View Network →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-white py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                        <div className="text-center">
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white mx-auto">
                                <Users className="h-6 w-6" />
                            </div>
                            <p className="mt-2 text-3xl font-extrabold text-gray-900">1,200+</p>
                            <p className="mt-1 text-base text-gray-500">Active Users</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-green-500 text-white mx-auto">
                                <Calendar className="h-6 w-6" />
                            </div>
                            <p className="mt-2 text-3xl font-extrabold text-gray-900">50+</p>
                            <p className="mt-1 text-base text-gray-500">Events This Month</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-purple-500 text-white mx-auto">
                                <MessageCircle className="h-6 w-6" />
                            </div>
                            <p className="mt-2 text-3xl font-extrabold text-gray-900">5,000+</p>
                            <p className="mt-1 text-base text-gray-500">Messages Sent</p>
                        </div>
                        <div className="text-center">
                            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-orange-500 text-white mx-auto">
                                <TrendingUp className="h-6 w-6" />
                            </div>
                            <p className="mt-2 text-3xl font-extrabold text-gray-900">95%</p>
                            <p className="mt-1 text-base text-gray-500">User Satisfaction</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
