import { useEffect, useRef, useState } from 'react';
import * as d3 from 'd3';
import { Users, User, Link as LinkIcon, Eye, EyeOff } from 'lucide-react';
import { mockUsers, socialConnections, friendsOfFriends, additionalUsers } from '../data/mockData';
import { Button } from '../components/ui/button';

interface Node extends d3.SimulationNodeDatum {
    id: string;
    name: string;
    isCurrentUser: boolean;
    isOnline: boolean;
    mutualFriends: number;
    isFriendOfFriend: boolean;
    parentFriend?: string;
}

interface Link extends d3.SimulationLinkDatum<Node> {
    source: string;
    target: string;
    isSatelliteLink?: boolean;
}

const NetworkPage: React.FC = () => {
    const svgRef = useRef<SVGSVGElement>(null);
    const [selectedNode, setSelectedNode] = useState<Node | null>(null);
    const [showLabels, setShowLabels] = useState(true);
    const [zoomLevel, setZoomLevel] = useState(1);

    // Prepare data
    const nodes: Node[] = [
        {
            id: 'current-user',
            name: 'You',
            isCurrentUser: true,
            isOnline: true,
            mutualFriends: 0,
            isFriendOfFriend: false
        },
        ...mockUsers.map(user => ({
            id: user.id,
            name: user.name,
            isCurrentUser: false,
            isOnline: user.isOnline,
            mutualFriends: user.mutualFriends || 0,
            isFriendOfFriend: false
        })),
        ...additionalUsers.map(user => ({
            id: user.id,
            name: user.name,
            isCurrentUser: false,
            isOnline: user.isOnline,
            mutualFriends: user.mutualFriends || 0,
            isFriendOfFriend: true,
            parentFriend: Object.keys(friendsOfFriends).find(friendId =>
                (friendsOfFriends as Record<string, string[]>)[friendId]?.includes(user.id)
            )
        }))
    ];

    const links: Link[] = [];

    // Main social connections
    Object.entries(socialConnections).forEach(([sourceId, targets]) => {
        targets.forEach(targetId => {
            // Avoid duplicate links
            if (!links.find(link =>
                (link.source === sourceId && link.target === targetId) ||
                (link.source === targetId && link.target === sourceId)
            )) {
                links.push({ source: sourceId, target: targetId, isSatelliteLink: false });
            }
        });
    });

    // Friends of friends connections (satellite links)
    Object.entries(friendsOfFriends).forEach(([friendId, fofIds]) => {
        fofIds.forEach(fofId => {
            links.push({ source: friendId, target: fofId, isSatelliteLink: true });
        });
    });

    useEffect(() => {
        if (!svgRef.current) return;

        const svg = d3.select(svgRef.current);
        svg.selectAll("*").remove();

        const width = 800;
        const height = 600;

        // Create zoom behavior
        const zoom = d3.zoom<SVGSVGElement, unknown>()
            .scaleExtent([0.1, 4])
            .on("zoom", (event) => {
                container.attr("transform", event.transform);
                setZoomLevel(event.transform.k);
            });

        svg.call(zoom);

        // Create main container
        const container = svg.append("g");

        // Create force simulation with orbital positioning
        const simulation = d3.forceSimulation(nodes)
            .force("link", d3.forceLink(links).id((d: any) => d.id).distance((d: any) => {
                return d.isSatelliteLink ? 40 : 80; // Shorter distance for satellite links
            }))
            .force("charge", d3.forceManyBody().strength((d: any) => {
                if (d.isCurrentUser) return -2000; // Very strong repulsion for current user
                if (d.isFriendOfFriend) return -50; // Very weak repulsion for friends of friends
                return -500; // Moderate repulsion for friends
            }))
            .force("center", d3.forceCenter(width / 2, height / 2))
            .force("collision", d3.forceCollide().radius((d: any) => {
                if (d.isCurrentUser) return 50;
                if (d.isFriendOfFriend) return 15;
                return 25;
            }))
            .force("radial", d3.forceRadial((d: any) => {
                if (d.isCurrentUser) return 0; // Center
                if (d.isFriendOfFriend) return 150; // Outer ring
                return 100; // Inner ring for friends
            }, width / 2, height / 2).strength(0.8))
            .force("angular", d3.forceRadial(0, width / 2, height / 2).strength(0.1));

        // Create links
        const link = container.append("g")
            .selectAll("line")
            .data(links)
            .enter().append("line")
            .attr("stroke", (d: any) => d.isSatelliteLink ? "#94a3b8" : "#64748b")
            .attr("stroke-opacity", (d: any) => d.isSatelliteLink ? 0.4 : 0.6)
            .attr("stroke-width", (d: any) => d.isSatelliteLink ? 1 : 2)
            .attr("stroke-dasharray", (d: any) => d.isSatelliteLink ? "3,3" : "none");

        // Create nodes
        const node = container.append("g")
            .selectAll("g")
            .data(nodes)
            .enter().append("g")
            .attr("class", "node")
            .style("cursor", "pointer")
            .call(d3.drag<SVGGElement, Node>()
                .on("start", dragstarted)
                .on("drag", dragged)
                .on("end", dragended));

        // Add circles for nodes
        node.append("circle")
            .attr("r", (d) => {
                if (d.isCurrentUser) return 25;
                if (d.isFriendOfFriend) return 12;
                return 18;
            })
            .attr("fill", (d) => {
                if (d.isCurrentUser) return "#3B82F6"; // Blue for current user
                if (d.isFriendOfFriend) return d.isOnline ? "#F59E0B" : "#9CA3AF"; // Orange for friends of friends
                return d.isOnline ? "#10B981" : "#6B7280"; // Green for online friends, gray for offline
            })
            .attr("stroke", (d) => {
                if (d.isCurrentUser) return "#1D4ED8";
                if (d.isFriendOfFriend) return "#D97706";
                return "#fff";
            })
            .attr("stroke-width", (d) => {
                if (d.isCurrentUser) return 4;
                if (d.isFriendOfFriend) return 1;
                return 2;
            });

        // Add text labels
        node.append("text")
            .attr("text-anchor", "middle")
            .attr("dy", (d) => {
                if (d.isCurrentUser) return 40;
                if (d.isFriendOfFriend) return 20;
                return 30;
            })
            .attr("font-size", (d) => {
                if (d.isCurrentUser) return "14px";
                if (d.isFriendOfFriend) return "8px";
                return "10px";
            })
            .attr("font-weight", (d) => d.isCurrentUser ? "bold" : "normal")
            .attr("fill", "#374151")
            .style("opacity", showLabels ? 1 : 0)
            .text((d) => d.name);

        // Add click handlers
        node.on("click", (_, d) => {
            setSelectedNode(d);
        });

        // Update positions on simulation tick
        simulation.on("tick", () => {
            link
                .attr("x1", (d: any) => d.source.x)
                .attr("y1", (d: any) => d.source.y)
                .attr("x2", (d: any) => d.target.x)
                .attr("y2", (d: any) => d.target.y);

            node
                .attr("transform", (d: any) => `translate(${d.x},${d.y})`);
        });

        // Drag functions
        function dragstarted(event: any, d: any) {
            if (!event.active) simulation.alphaTarget(0.3).restart();
            d.fx = d.x;
            d.fy = d.y;
        }

        function dragged(event: any, d: any) {
            d.fx = event.x;
            d.fy = event.y;
        }

        function dragended(event: any, d: any) {
            if (!event.active) simulation.alphaTarget(0);
            d.fx = null;
            d.fy = null;
        }

        // Cleanup
        return () => {
            simulation.stop();
        };
    }, [showLabels]);

    const resetZoom = () => {
        if (svgRef.current) {
            const svg = d3.select(svgRef.current);
            svg.transition().duration(750).call(
                d3.zoom<SVGSVGElement, unknown>().transform,
                d3.zoomIdentity
            );
            setZoomLevel(1);
        }
    };

    const getUserById = (userId: string) => {
        if (userId === 'current-user') {
            return { name: 'You', isOnline: true, mutualFriends: 0 };
        }
        const user = mockUsers.find(user => user.id === userId);
        if (user) return user;
        return additionalUsers.find(user => user.id === userId);
    };

    return (
        <div className="px-4 sm:px-0">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Social Network</h1>
                <p className="mt-2 text-lg text-gray-600">
                    Visualize your connections and discover new relationships
                </p>
            </div>

            {/* Controls */}
            <div className="mb-6 flex flex-wrap gap-4 items-center">
                <Button
                    variant={showLabels ? "default" : "outline"}
                    size="sm"
                    onClick={() => setShowLabels(!showLabels)}
                >
                    {showLabels ? <Eye className="w-4 h-4 mr-2" /> : <EyeOff className="w-4 h-4 mr-2" />}
                    {showLabels ? 'Hide Labels' : 'Show Labels'}
                </Button>

                <Button
                    variant="outline"
                    size="sm"
                    onClick={resetZoom}
                >
                    Reset Zoom
                </Button>

                <div className="text-sm text-muted-foreground">
                    Zoom: {Math.round(zoomLevel * 100)}%
                </div>
            </div>

            {/* Network Visualization */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-4 border-b border-gray-200">
                    <div className="flex items-center justify-between">
                        <h2 className="text-lg font-semibold text-gray-900">Your Network</h2>
                        <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
                                You
                            </div>
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                                Online Friends
                            </div>
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-gray-500 rounded-full mr-2"></div>
                                Offline Friends
                            </div>
                            <div className="flex items-center">
                                <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
                                Friends of Friends
                            </div>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    <svg
                        ref={svgRef}
                        width="100%"
                        height="600"
                        className="border-0"
                        style={{ minHeight: '600px' }}
                    />

                    {/* Instructions */}
                    <div className="absolute top-4 left-4 bg-white bg-opacity-90 rounded-lg p-3 text-sm text-gray-600">
                        <p className="font-medium mb-1">Instructions:</p>
                        <p>• Click and drag nodes to move them</p>
                        <p>• Scroll to zoom in/out</p>
                        <p>• Click on nodes to view details</p>
                    </div>
                </div>
            </div>

            {/* Node Details */}
            {selectedNode && (
                <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="text-xl font-semibold text-gray-900">Node Details</h3>
                        <button
                            onClick={() => setSelectedNode(null)}
                            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
                        >
                            ×
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <div className="flex items-center mb-4">
                                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-medium mr-4 ${selectedNode.isCurrentUser ? 'bg-blue-500' :
                                    selectedNode.isOnline ? 'bg-green-500' : 'bg-gray-500'
                                    }`}>
                                    {selectedNode.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="text-lg font-medium text-gray-900">{selectedNode.name}</h4>
                                    <p className="text-sm text-gray-500">
                                        {selectedNode.isCurrentUser ? 'Current User' :
                                            selectedNode.isOnline ? 'Online' : 'Offline'}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="flex items-center text-sm text-gray-600">
                                    <Users className="w-4 h-4 mr-2" />
                                    <span>{selectedNode.mutualFriends} mutual friends</span>
                                </div>
                                <div className="flex items-center text-sm text-gray-600">
                                    <LinkIcon className="w-4 h-4 mr-2" />
                                    <span>
                                        {(socialConnections as Record<string, string[]>)[selectedNode.id]?.length || 0} connections
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div>
                            <h5 className="font-medium text-gray-900 mb-3">Connected To:</h5>
                            <div className="space-y-2 max-h-32 overflow-y-auto">
                                {(socialConnections as Record<string, string[]>)[selectedNode.id]?.map((connectionId: string) => {
                                    const connectedUser = getUserById(connectionId);
                                    return connectedUser ? (
                                        <div key={connectionId} className="flex items-center p-2 bg-gray-50 rounded-lg">
                                            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-medium mr-3 ${connectedUser.isOnline ? 'bg-green-500' : 'bg-gray-500'
                                                }`}>
                                                {connectedUser.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">{connectedUser.name}</p>
                                                <p className="text-xs text-gray-500">
                                                    {connectedUser.mutualFriends} mutual friends
                                                </p>
                                            </div>
                                        </div>
                                    ) : null;
                                })}
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Network Stats */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center">
                        <div className="p-3 bg-blue-500 rounded-lg">
                            <Users className="w-6 h-6 text-white" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-500">Total Connections</p>
                            <p className="text-2xl font-semibold text-gray-900">
                                {Object.keys(socialConnections).reduce((total, userId) =>
                                    total + ((socialConnections as Record<string, string[]>)[userId]?.length || 0), 0
                                ) / 2}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center">
                        <div className="p-3 bg-green-500 rounded-lg">
                            <User className="w-6 h-6 text-white" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-500">Online Friends</p>
                            <p className="text-2xl font-semibold text-gray-900">
                                {mockUsers.filter(user => user.isOnline).length}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="bg-white rounded-lg shadow-lg p-6">
                    <div className="flex items-center">
                        <div className="p-3 bg-purple-500 rounded-lg">
                            <LinkIcon className="w-6 h-6 text-white" />
                        </div>
                        <div className="ml-4">
                            <p className="text-sm font-medium text-gray-500">Network Density</p>
                            <p className="text-2xl font-semibold text-gray-900">
                                {Math.round((Object.keys(socialConnections).reduce((total, userId) =>
                                    total + ((socialConnections as Record<string, string[]>)[userId]?.length || 0), 0
                                ) / 2) / (mockUsers.length * (mockUsers.length - 1) / 2) * 100)}%
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NetworkPage;
