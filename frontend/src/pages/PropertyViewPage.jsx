import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from "@/components/ui/button";
import { formatPrice } from '@/utils/priceUtils';
import { ArrowLeft, Bed, Bath, Square, MapPin, Building, Calendar, Star, Eye, Phone, Mail, Share2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { useDebounce } from '../hooks/useDebounce';
import axios from '../api/axios';

// Default property images if none are provided
const DEFAULT_PROPERTY_IMAGES = [
  'https://i.ytimg.com/vi/jDpywBitseg/sddefault.jpg',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR4g_2I7VmA0nMxF7-YJyXBfWAHRxLBgyornA&s',
  'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRVpTqSDPnP4kh9k33bFBGphYDQcKtcKodcJw&s',
  'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=500&auto=format',
  'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&auto=format',
  'https://images.unsplash.com/photo-1576941089067-2de3c901e126?w=500&auto=format',
  'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=500&auto=format'
];

export default function PropertyViewPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const property = location.state?.property;
  const [activeTab, setActiveTab] = useState("overview");
  const [pricePrediction, setPricePrediction] = useState(null);
  const [priceError, setPriceError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [priceLoading, setPriceLoading] = useState(false);
  const hasCalledAPI = useRef(false);

  // Create an array of images for the property with fallbacks
  const propertyImages = React.useMemo(() => {
    if (!property) return DEFAULT_PROPERTY_IMAGES;
    
    if (Array.isArray(property.basicInfo?.images) && property.basicInfo.images.length > 0) {
      return property.basicInfo.images;
    }
    
    if (property.image) {
      return [property.image, ...DEFAULT_PROPERTY_IMAGES.slice(1)];
    }
    
    return DEFAULT_PROPERTY_IMAGES;
  }, [property]);

  // Get property details based on property type
  const getPropertyDetails = () => {
    if (!property) return null;
    
    // If it's a recommended property (from ML service)
    if (property.bhk && property.locality) {
      return {
        title: `${property.bhk} BHK Property in ${property.locality}`,
        price: property.price,
        priceUnit: property.price_unit || 'L',
        address: `${property.location}, Mumbai`,
        bedrooms: property.bhk,
        bathrooms: property.bhk + 1,
        area: property.area,
        status: property.status,
        age: property.age,
        locality: property.locality,
        location: property.location,
        category: 'Sale',
        propertyType: 'Apartment'
      };
    }
    
    // If it's a regular property from database
    if (property.basicInfo) {
      return {
        title: property.basicInfo.title || `${property.basicInfo.bedroom} BHK Property`,
        price: property.basicInfo.price,
        priceUnit: 'L',
        address: property.basicInfo.address,
        bedrooms: property.basicInfo.bedroom,
        bathrooms: property.basicInfo.bathroom,
        area: property.basicInfo?.area || 1000, // Use actual area or fixed mock value
        status: property.basicInfo.category || 'Sale',
        age: 'Standard',
        locality: property.basicInfo.city,
        location: property.basicInfo.city,
        category: property.basicInfo.category,
        propertyType: property.basicInfo.propertyType
      };
    }
    
    return null;
  };

  const propertyDetails = getPropertyDetails();
  
  // Debounce the property details to prevent excessive API calls
  const debouncedPropertyDetails = useDebounce(propertyDetails, 500);

  useEffect(() => {
    if (debouncedPropertyDetails && !pricePrediction && !priceLoading && !hasCalledAPI.current) {
      // Fetch predicted price when component mounts
      const fetchPredictedPrice = async () => {
        try {
          hasCalledAPI.current = true; // Mark API as called
          setPriceLoading(true);
          setPriceError(null);
          
          // Map city names to valid regions for the ML service
          const regionMapping = {
            'Mumbai': 'Airoli',
            'mumbai': 'Airoli',
            'Bandra': 'Airoli',
            'Powai': 'Airoli',
            'Juhu': 'Airoli',
            'Andheri': 'Airoli',
            'Worli': 'Airoli',
            'Malad': 'Airoli'
          };
          
          // Use mapped region or fallback to Airoli
          const region = regionMapping[debouncedPropertyDetails.locality] || 'Airoli';
          
          const response = await axios.post("http://127.0.0.1:5000/predict_price", {
            region: region,
            bhk: parseInt(debouncedPropertyDetails.bedrooms),
            user_price: debouncedPropertyDetails.price
          }, {
            withCredentials: false,
            headers: {
              'Content-Type': 'application/json'
            }
          });
          setPricePrediction(response.data);
        } catch (error) {
          console.error("Error fetching predicted price:", error);
          hasCalledAPI.current = false; // Reset on error so it can retry
          if (error.response?.data) {
            setPriceError(error.response.data);
          } else {
            setPriceError({ error: "Failed to fetch price prediction" });
          }
        } finally {
          setPriceLoading(false);
        }
      };

      fetchPredictedPrice();
    }
  }, [debouncedPropertyDetails?.locality, debouncedPropertyDetails?.bedrooms, debouncedPropertyDetails?.price]);

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: propertyDetails?.title,
        text: `Check out this property: ${propertyDetails?.title}`,
        url: window.location.href,
      });
    } else {
      // Fallback: copy to clipboard
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (!property || !propertyDetails) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Property Not Found</h1>
          <Button onClick={() => navigate('/')}>Go Back Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Button 
        variant="ghost" 
        className="mb-6"
        onClick={() => navigate(-1)}
      >
        <ArrowLeft className="mr-2 h-4 w-4" />
        Back
      </Button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Section */}
        <div className="space-y-4">
          <div className="relative h-96 overflow-hidden rounded-lg">
            <img 
              src={propertyImages[currentImageIndex]} 
              alt={propertyDetails.title}
              className="w-full h-full object-cover"
            />
            {/* Image navigation arrows */}
            {propertyImages.length > 1 && (
              <>
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute left-2 top-1/2 transform -translate-y-1/2"
                  onClick={() => setCurrentImageIndex(prev => prev > 0 ? prev - 1 : propertyImages.length - 1)}
                >
                  ←
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2"
                  onClick={() => setCurrentImageIndex(prev => prev < propertyImages.length - 1 ? prev + 1 : 0)}
                >
                  →
                </Button>
              </>
            )}
          </div>
          <div className="grid grid-cols-4 gap-2">
            {propertyImages.slice(0, 4).map((image, index) => (
              <div 
                key={index} 
                className={`relative h-24 overflow-hidden rounded-lg cursor-pointer border-2 ${
                  currentImageIndex === index ? 'border-blue-500' : 'border-transparent'
                }`}
                onClick={() => setCurrentImageIndex(index)}
              >
                <img 
                  src={image} 
                  alt={`View ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Details Section */}
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold mb-2">{propertyDetails.title}</h1>
            <p className="text-gray-600 flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {propertyDetails.address}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-center space-x-2">
              <Bed className="h-5 w-5 text-blue-600" />
              <span>{propertyDetails.bedrooms} Bedrooms</span>
            </div>
            <div className="flex items-center space-x-2">
              <Bath className="h-5 w-5 text-blue-600" />
              <span>{propertyDetails.bathrooms} Bathrooms</span>
            </div>
            <div className="flex items-center space-x-2">
              <Square className="h-5 w-5 text-blue-600" />
              <span>{propertyDetails.area} sq.ft</span>
            </div>
            <div className="flex items-center space-x-2">
              <Building className="h-5 w-5 text-blue-600" />
              <span>{propertyDetails.status}</span>
            </div>
          </div>

          {/* Popularity metrics for popular properties */}
          {property.isPopular && (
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
          )}

          <div className="border-t pt-6">
            <h2 className="text-2xl font-bold mb-4">Property Details</h2>
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-gray-600">Property Age</span>
                <span className="font-medium">{propertyDetails.age}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Property Status</span>
                <span className="font-medium">{propertyDetails.status}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Locality</span>
                <span className="font-medium">{propertyDetails.locality}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Property Type</span>
                <span className="font-medium">{propertyDetails.propertyType}</span>
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold text-blue-600">
                  {formatPrice(propertyDetails.price)} {propertyDetails.priceUnit}
                </h2>
                <p className="text-sm text-gray-500">Listed Price</p>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm" onClick={handleShare}>
                  <Share2 className="h-4 w-4 mr-1" />
                  Share
                </Button>
                <Button size="sm">
                  <Phone className="h-4 w-4 mr-1" />
                  Contact
                </Button>
              </div>
            </div>
          </div>

          {/* Price Prediction */}
          {priceLoading && (
            <Card className="bg-gray-50 border-gray-200">
              <CardContent className="pt-4">
                <div className="flex items-center space-x-2">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                  <p className="text-gray-700 text-sm">Loading price prediction...</p>
                </div>
              </CardContent>
            </Card>
          )}

          {pricePrediction && !priceLoading && (
            <Card className="bg-blue-50 border-blue-200">
              <CardHeader>
                <CardTitle className="text-lg text-blue-800">AI Price Prediction</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-blue-700">Predicted Price:</span>
                    <span className="font-bold text-blue-800">
                      {formatPrice(pricePrediction.predicted_price)} L
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blue-700">Confidence:</span>
                    <span className="font-medium text-blue-800">
                      {Math.round(pricePrediction.confidence * 100)}%
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {priceError && !priceLoading && (
            <Card className="bg-red-50 border-red-200">
              <CardContent className="pt-4">
                <p className="text-red-700 text-sm">
                  Price prediction unavailable: {priceError.error}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Tabs Section */}
      <div className="mt-8">
        <Tabs defaultValue="overview" className="w-full" onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="amenities">Amenities</TabsTrigger>
            <TabsTrigger value="location">Location</TabsTrigger>
          </TabsList>
          
          <TabsContent value="overview" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Property Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <p className="text-gray-700">
                    This {propertyDetails.bedrooms} bedroom property is located in the {propertyDetails.locality} area. 
                    The property has a total area of {propertyDetails.area} sq.ft and is currently {propertyDetails.status.toLowerCase()}.
                  </p>
                  <p className="text-gray-700">
                    The property is {propertyDetails.age.toLowerCase()} and offers a comfortable living space with {propertyDetails.bedrooms} bedrooms 
                    and {propertyDetails.bathrooms} bathrooms. The property is priced at {formatPrice(propertyDetails.price)} {propertyDetails.priceUnit}, 
                    which is based on current market rates for similar properties in the area.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="amenities" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Property Amenities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div className="flex items-center space-x-2">
                    <Bed className="h-5 w-5 text-blue-600" />
                    <span>{propertyDetails.bedrooms} Bedrooms</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Bath className="h-5 w-5 text-blue-600" />
                    <span>{propertyDetails.bathrooms} Bathrooms</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Square className="h-5 w-5 text-blue-600" />
                    <span>{propertyDetails.area} sq.ft</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Building className="h-5 w-5 text-blue-600" />
                    <span>{propertyDetails.status}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-5 w-5 text-blue-600" />
                    <span>{propertyDetails.age}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="location" className="mt-4">
            <Card>
              <CardHeader>
                <CardTitle>Location Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-5 w-5 text-blue-600" />
                    <span className="font-medium">{propertyDetails.address}</span>
                  </div>
                  <p className="text-gray-700">
                    This property is located in the {propertyDetails.locality} area. 
                    The location offers easy access to essential amenities and is well-connected to major parts of the city.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
