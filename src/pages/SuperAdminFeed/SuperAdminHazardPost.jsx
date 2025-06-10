import React, { useEffect, useState, useRef } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { apiGET } from '../../utils/apiHelper';

const MAPTILER_API_KEY = 'FjGOi0Gxj0MdovgtvZ1T';

const SuperAdminHazardPost = () => {
    const [postList, setPostList] = useState([]);
    const mapContainer = useRef(null);
    const map = useRef(null);
    const markers = useRef([]);
    const popups = useRef([]);

    const getSuperAdminFeed = async () => {
        try {
            const response = await apiGET(`/posts/super-admin-hazard-feed`);
            if (response.status === 200) {
                setPostList(response?.data?.data?.data || []);
            }
        } catch (error) {
            console.error("Error fetching feed:", error.message);
        }
    };

    useEffect(() => {
        getSuperAdminFeed();
    }, []);

    useEffect(() => {
        if (!postList.length || !mapContainer.current) return;

        // Initialize map only once
        if (!map.current) {
            map.current = new maplibregl.Map({
                container: mapContainer.current,
                style: `https://api.maptiler.com/maps/streets/style.json?key=${MAPTILER_API_KEY}`,
                center: [postList[0]?.location?.longitude || 0, postList[0]?.location?.latitude || 0],
                zoom: 10
            });
            
            // Wait for map to load before adding markers
            map.current.on('load', () => {
                addMarkersWithPopups();
            });
        } else {
            addMarkersWithPopups();
        }

        function addMarkersWithPopups() {
            // Clear existing markers and popups
            markers.current.forEach(marker => marker.remove());
            popups.current.forEach(popup => popup.remove());
            markers.current = [];
            popups.current = [];

            // Add markers for all posts
            postList.forEach(post => {
                if (post.location?.longitude && post.location?.latitude) {
                    // Create popup content
                    const popupContent = `
                        <div class="p-2 max-w-xs">
                            ${post.caption ? `<p class="text-sm font-medium mb-1">${post.caption}</p>` : ''}
                            ${post.range ? `<p class="text-xs text-gray-600">Range: ${post.range} km</p>` : ''}
                        </div>
                    `;

                    // Create a popup
                    const popup = new maplibregl.Popup({
                        offset: 25,
                        closeButton: false,
                        closeOnClick: false
                    }).setHTML(popupContent);

                    // Create marker with popup
                    const marker = new maplibregl.Marker()
                        .setLngLat([post.location.longitude, post.location.latitude])
                        .setPopup(popup)
                        .addTo(map.current);

                    // Show popup on hover
                    const markerElement = marker.getElement();
                    markerElement.addEventListener('mouseenter', () => popup.addTo(map.current));
                    markerElement.addEventListener('mouseleave', () => popup.remove());

                    markers.current.push(marker);
                    popups.current.push(popup);
                }
            });

            // Fit map to show all markers if there are multiple
            if (postList.length > 1) {
                const bounds = new maplibregl.LngLatBounds();
                postList.forEach(post => {
                    if (post.location?.longitude && post.location?.latitude) {
                        bounds.extend([post.location.longitude, post.location.latitude]);
                    }
                });
                map.current.fitBounds(bounds, { padding: 50 });
            }
        }

        return () => {
            // Cleanup markers and popups when component unmounts
            markers.current.forEach(marker => marker.remove());
            popups.current.forEach(popup => popup.remove());
        };
    }, [postList]);

    return (
        <div className="space-y-4 p-4 bg-gray-100 min-h-screen">
            {/* Single Map Displaying All Locations */}
            <div ref={mapContainer} className="w-full h-96 rounded-xl shadow-sm mb-4" />
        </div>
    );
};

export default SuperAdminHazardPost;