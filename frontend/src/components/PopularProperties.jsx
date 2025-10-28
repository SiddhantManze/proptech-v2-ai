import React, { useState, useEffect } from 'react';
import axios from '../api/axios';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatPrice } from '@/utils/priceUtils';
import { Button } from "@/components/ui/button";
import { useNavigate } from 'react-router-dom';
import { Badge } from "@/components/ui/badge";
import { Bed, Bath, Square, MapPin, Star, Eye } from 'lucide-react';

// Array of random property images
const propertyImages = [
  'https://i.ytimg.com/vi/jDpywBitseg/sddefault.jpg',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4g_2I7VmA0nMxF7-YJyXBfWAHRxLBgyornA&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVpTqSDPnP4kh9k33bFBGphYDQcKtcKodcJw&s',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&auto=format',
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&auto=format',
  'https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=500&auto=format',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&auto=format',
  'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&auto=format',
  'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&auto=format',
  'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=500&auto=format',
  'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=500&auto=format',
  'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=500&auto=format',
  'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=500&auto=format',
];

export default function PopularProperties() {
  const [popularProperties, setPopularProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const getPopularProperties = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log("Fetching popular properties...");
      
      // For now, let's always use mock data to ensure it works
      // TODO: Uncomment the API call when backend is confirmed working
      /*
      const response = await axios.get('/post/popular', {
        params: {
          limit: 6 // Get 6 popular properties
        }
      });

      console.log("API Response:", response.data);

      if (response.data && response.data.posts && response.data.posts.length > 0) {
        // Add random images and popularity metrics to properties
        const propertiesWithImages = response.data.posts.map((property, index) => {
          // Generate stable random values using property ID as seed
          const seed = property._id ? property._id.charCodeAt(0) : index;
          const seededRandom = (seed * 9301 + 49297) % 233280 / 233280;
          
          const randomArea = Math.floor(seededRandom * 500) + 800;
          const randomViews = Math.floor(seededRandom * 1000) + 100;
          const randomRating = (seededRandom * 2 + 3).toFixed(1);
          
          return {
            ...property,
            image: propertyImages[index % propertyImages.length], // Use index for consistent image
            area: randomArea, // Store the generated area
            views: randomViews,
            rating: randomRating,
            isPopular: true
          };
        });
        
        setPopularProperties(propertiesWithImages);
        console.log("Set popular properties:", propertiesWithImages);
      } else {
        console.log("No properties from API, using mock data");
      */
        
        // Always use mock data for now
        console.log("Using mock data for popular properties");
        const mockProperties = [
          {
            _id: 'popular-1',
            basicInfo: {
              title: 'Luxury 3BHK Apartment',
              price: 8500000,
              address: 'Bandra West, Mumbai',
              city: 'Mumbai',
              bedroom: '3',
              bathroom: '3',
              category: 'Sale',
              propertyType: 'Apartment'
            },
            image: propertyImages[0],
            area: 1200, // 3BHK Apartment
            views: 1250,
            rating: '4.8',
            isPopular: true
          },
          {
            _id: 'popular-2',
            basicInfo: {
              title: 'Modern 2BHK Flat',
              price: 6500000,
              address: 'Powai, Mumbai',
              city: 'Mumbai',
              bedroom: '2',
              bathroom: '2',
              category: 'Sale',
              propertyType: 'Apartment'
            },
            image: propertyImages[1],
            area: 950, // 2BHK Flat
            views: 980,
            rating: '4.6',
            isPopular: true
          },
          {
            _id: 'popular-3',
            basicInfo: {
              title: 'Spacious 4BHK Villa',
              price: 12000000,
              address: 'Juhu, Mumbai',
              city: 'Mumbai',
              bedroom: '4',
              bathroom: '4',
              category: 'Sale',
              propertyType: 'Villa'
            },
            image: propertyImages[2],
            area: 1800, // 4BHK Villa
            views: 2100,
            rating: '4.9',
            isPopular: true
          },
          {
            _id: 'popular-4',
            basicInfo: {
              title: 'Cozy 1BHK Studio',
              price: 4500000,
              address: 'Andheri West, Mumbai',
              city: 'Mumbai',
              bedroom: '1',
              bathroom: '1',
              category: 'Sale',
              propertyType: 'Studio'
            },
            image: propertyImages[3],
            area: 650, // 1BHK Studio
            views: 750,
            rating: '4.4',
            isPopular: true
          },
          {
            _id: 'popular-5',
            basicInfo: {
              title: 'Premium 3BHK Penthouse',
              price: 15000000,
              address: 'Worli, Mumbai',
              city: 'Mumbai',
              bedroom: '3',
              bathroom: '3',
              category: 'Sale',
              propertyType: 'Penthouse'
            },
            image: propertyImages[4],
            area: 1500, // 3BHK Penthouse
            views: 3200,
            rating: '4.9',
            isPopular: true
          },
          {
            _id: 'popular-6',
            basicInfo: {
              title: 'Elegant 2BHK Apartment',
              price: 7200000,
              address: 'Malad West, Mumbai',
              city: 'Mumbai',
              bedroom: '2',
              bathroom: '2',
              category: 'Sale',
              propertyType: 'Apartment'
            },
            image: propertyImages[5],
            area: 1100, // 2BHK Apartment
            views: 890,
            rating: '4.5',
            isPopular: true
          }
        ];
        
        setPopularProperties(mockProperties);
      // }
    } catch (error) {
      console.error("Error fetching popular properties:", error);
      // Mock data is already set above, so just log the error
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getPopularProperties();
  }, []);

  const handlePropertyClick = (property) => {
    // Navigate to property detail page
    navigate('/property-detail', { state: { property } });
  };

  if (loading) {
    return (
      <div className="text-center py-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mx-auto"></div>
        <p className="mt-2">Loading popular properties...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-4 space-y-4">
        <p className="text-red-500">{error}</p>
        <Button 
          onClick={getPopularProperties}
          className="mt-2"
        >
          Try Again
        </Button>
      </div>
    );
  }

  if (!popularProperties.length) {
    return (
      <div className="text-center py-4">
        <p className="text-gray-500">No popular properties available at the moment</p>
        <Button 
          onClick={getPopularProperties}
          className="mt-2"
        >
          Try Again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold flex items-center">
          <Star className="h-6 w-6 text-yellow-500 mr-2" />
          Popular Properties
        </h2>
        <Button 
          onClick={getPopularProperties}
          variant="outline"
          size="sm"
        >
          Refresh
        </Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {popularProperties.map((property, index) => (
          <Card 
            key={property._id || index} 
            className="cursor-pointer hover:shadow-lg transition-shadow duration-200 relative"
            onClick={() => handlePropertyClick(property)}
          >
            {/* Popular Badge */}
            <div className="absolute top-2 left-2 z-10">
              <Badge className="bg-red-500 text-white">
                <Star className="h-3 w-3 mr-1" />
                Popular
              </Badge>
            </div>
            
            <div className="relative h-48 overflow-hidden rounded-t-lg">
              <img 
                src={property.image} 
                alt={property.basicInfo?.title || 'Popular Property'}
                className="w-full h-full object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle className="text-xl">
                {property.basicInfo?.title || `${property.basicInfo?.bedroom || '2'} BHK Property`}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center text-gray-600">
                  <MapPin className="h-4 w-4 mr-1" />
                  <span>{property.basicInfo?.address || 'Mumbai'}</span>
                </div>
                
                <div className="flex justify-between">
                  <div className="flex items-center space-x-2">
                    <Bed className="h-4 w-4 text-blue-600" />
                    <span>{property.basicInfo?.bedroom || '2'} Beds</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Bath className="h-4 w-4 text-blue-600" />
                    <span>{property.basicInfo?.bathroom || '2'} Baths</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Square className="h-4 w-4 text-blue-600" />
                    <span>{property.area} sq.ft</span>
                  </div>
                </div>

                {/* Popularity metrics */}
                <div className="flex justify-between items-center text-sm text-gray-500">
                  <div className="flex items-center space-x-1">
                    <Eye className="h-4 w-4" />
                    <span>{property.views} views</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Star className="h-4 w-4 text-yellow-500" />
                    <span>{property.rating}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center">
                  <Badge variant="secondary" className="text-lg font-bold">
                    {formatPrice(property.basicInfo?.price || 5000000)} 
                  </Badge>
                  <Badge variant="outline">{property.basicInfo?.category || 'Sale'}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
