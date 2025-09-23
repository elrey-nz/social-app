import { useEffect, useRef, useState } from 'react';
import { QrCode, Share, Download, Copy, User } from 'lucide-react';
import QRCode from 'qrcode';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';

const ConnectPage: React.FC = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [qrDataUrl, setQrDataUrl] = useState<string>('');
    const [userProfile] = useState({
        id: 'current-user',
        name: 'John Doe',
        username: '@johndoe',
        email: 'john@example.com',
        bio: 'Software developer passionate about building amazing apps',
        profileUrl: 'https://people.app/connect/johndoe'
    });

    useEffect(() => {
        generateQRCode();
    }, []);

    const generateQRCode = async () => {
        try {
            const canvas = canvasRef.current;
            if (!canvas) return;

            const qrData = JSON.stringify({
                type: 'profile',
                id: userProfile.id,
                username: userProfile.username,
                name: userProfile.name,
                profileUrl: userProfile.profileUrl,
                timestamp: new Date().toISOString()
            });

            const dataUrl = await QRCode.toDataURL(qrData, {
                width: 256,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#FFFFFF'
                }
            });

            setQrDataUrl(dataUrl);
        } catch (error) {
            console.error('Error generating QR code:', error);
        }
    };

    const handleDownload = () => {
        if (qrDataUrl) {
            const link = document.createElement('a');
            link.download = `${userProfile.username}-qr-code.png`;
            link.href = qrDataUrl;
            link.click();
        }
    };

    const handleCopyProfile = () => {
        navigator.clipboard.writeText(userProfile.profileUrl);
        // In a real app, you'd show a toast notification
        alert('Profile URL copied to clipboard!');
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `Connect with ${userProfile.name}`,
                    text: `Check out ${userProfile.name}'s profile on People`,
                    url: userProfile.profileUrl
                });
            } catch (error) {
                console.log('Error sharing:', error);
            }
        } else {
            handleCopyProfile();
        }
    };

    return (
        <div className="px-4 sm:px-0">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Connect</h1>
                <p className="mt-2 text-lg text-gray-600">
                    Share your profile and connect with others
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* QR Code Section */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <QrCode className="w-6 h-6 mr-2" />
                            Your QR Code
                        </CardTitle>
                        <CardDescription>
                            Let others scan this code to connect with you instantly
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {/* QR Code Display */}
                        <div className="flex justify-center">
                            <div className="bg-white p-4 rounded-lg border-2 border-gray-200">
                                {qrDataUrl ? (
                                    <img
                                        src={qrDataUrl}
                                        alt="QR Code"
                                        className="w-64 h-64"
                                    />
                                ) : (
                                    <div className="w-64 h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                                        <div className="text-center">
                                            <QrCode className="w-16 h-16 text-gray-400 mx-auto mb-2" />
                                            <p className="text-gray-500">Generating QR Code...</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* QR Code Actions */}
                        <div className="flex gap-3">
                            <Button onClick={handleDownload} className="flex-1">
                                <Download className="w-4 h-4 mr-2" />
                                Download
                            </Button>
                            <Button variant="outline" onClick={handleShare} className="flex-1">
                                <Share className="w-4 h-4 mr-2" />
                                Share
                            </Button>
                        </div>

                        {/* Profile URL */}
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">
                                Profile URL
                            </label>
                            <div className="flex gap-2">
                                <Input
                                    value={userProfile.profileUrl}
                                    readOnly
                                    className="flex-1"
                                />
                                <Button variant="outline" onClick={handleCopyProfile}>
                                    <Copy className="w-4 h-4" />
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Profile Information */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center">
                            <User className="w-6 h-6 mr-2" />
                            Profile Information
                        </CardTitle>
                        <CardDescription>
                            This information will be shared when someone scans your QR code
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {/* Profile Picture */}
                        <div className="flex items-center space-x-4">
                            <div className="w-16 h-16 bg-blue-500 rounded-full flex items-center justify-center text-white text-xl font-medium">
                                {userProfile.name.charAt(0)}
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold">{userProfile.name}</h3>
                                <p className="text-gray-600">{userProfile.username}</p>
                                <p className="text-sm text-gray-500">{userProfile.email}</p>
                            </div>
                        </div>

                        {/* Bio */}
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">
                                Bio
                            </label>
                            <p className="text-gray-600 bg-gray-50 p-3 rounded-lg">
                                {userProfile.bio}
                            </p>
                        </div>

                        {/* Connection Stats */}
                        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-blue-600">127</div>
                                <div className="text-sm text-gray-500">Connections</div>
                            </div>
                            <div className="text-center">
                                <div className="text-2xl font-bold text-green-600">23</div>
                                <div className="text-sm text-gray-500">Events Joined</div>
                            </div>
                        </div>

                        {/* Privacy Settings */}
                        <div className="pt-4 border-t">
                            <h4 className="font-medium mb-3">Privacy Settings</h4>
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Show email in QR code</span>
                                    <Button variant="outline" size="sm">Toggle</Button>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Allow profile discovery</span>
                                    <Button variant="outline" size="sm">Toggle</Button>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-sm">Show connection count</span>
                                    <Button variant="outline" size="sm">Toggle</Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Instructions */}
            <Card className="mt-8">
                <CardHeader>
                    <CardTitle>How to Connect</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center">
                            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                <QrCode className="w-6 h-6 text-blue-600" />
                            </div>
                            <h3 className="font-medium mb-2">1. Show Your QR Code</h3>
                            <p className="text-sm text-gray-600">
                                Display your QR code for others to scan
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                <User className="w-6 h-6 text-green-600" />
                            </div>
                            <h3 className="font-medium mb-2">2. Scan Their Code</h3>
                            <p className="text-sm text-gray-600">
                                Use your camera to scan other people's QR codes
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
                                <Share className="w-6 h-6 text-purple-600" />
                            </div>
                            <h3 className="font-medium mb-2">3. Start Connecting</h3>
                            <p className="text-sm text-gray-600">
                                Send connection requests and start chatting
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
};

export default ConnectPage;
