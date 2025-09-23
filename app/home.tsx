// app/home.tsx
import React, { useState } from 'react';
import { 
  StyleSheet, 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Image,
  SafeAreaView,
  ScrollView,
  StatusBar,
  Alert,
  Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

interface PlantSearchItem {
  id: number;
  name: string;
  description: string;
 
  image: any;
  isFavorite: boolean;
  isBookmarked: boolean;
}

export default function HomePage() {
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const categories = ['All', 'Outdoors', 'Indoors', 'Garden'];
  
  // Sample recent searches data with plant store style
  const recentSearches: PlantSearchItem[] = [
    {
      id: 1,
      name: 'Monstera',
      description: 'Monstera is a genus of flowering plants in the arum family.',
    
      image: require('@/assets/images/monstera.png'),
      isFavorite: false,
      isBookmarked: false,
    },
    {
      id: 2,
      name: 'Aloe Vera',
      description: 'Aloe vera is a succulent plant species of the genus Aloe.',
      
      image: require('@/assets/images/aloe-vera.png'),
      isFavorite: false,
      isBookmarked: false,
    }
  ];

  const [searches, setSearches] = useState<PlantSearchItem[]>(recentSearches);

  const handleSearch = () => {
    if (searchText.trim()) {
      console.log('Searching for:', searchText);
    }
  };

  const toggleFavorite = (id: number) => {
    setSearches(prevSearches => 
      prevSearches.map(item => 
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    );
  };

  const handleAddToCart = (id: number) => {
    console.log('Adding to cart item:', id);
  };

  // Function to request permissions (simplified)
  const requestPermissions = async () => {
    try {
      // Request media library permissions
      const { status: mediaStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      
      // Request camera permissions  
      const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
      
      if (mediaStatus !== 'granted') {
        Alert.alert('Permission needed', 'Please grant gallery permission to upload images');
        return false;
      }
      
      if (cameraStatus !== 'granted') {
        Alert.alert('Permission needed', 'Please grant camera permission to take photos');
        return false;
      }
      
      return true;
    } catch (error) {
      console.error('Permission error:', error);
      return false;
    }
  };

  // Function to upload image from gallery
  const handleUploadImage = async () => {
    try {
      console.log('Upload image button pressed');
      
      // Request permissions
      const hasPermission = await requestPermissions();
      if (!hasPermission) {
        console.log('Permissions not granted');
        return;
      }

      // Show action sheet
      Alert.alert(
        'Select Image',
        'Choose how you want to add your plant image',
        [
          {
            text: 'Photo Library',
            onPress: async () => {
              console.log('Opening photo library...');
              await openImagePicker();
            },
          },
          {
            text: 'Take Photo',
            onPress: async () => {
              console.log('Opening camera...');
              await openCamera();
            },
          },
          {
            text: 'Cancel',
            style: 'cancel',
          },
        ]
      );
    } catch (error) {
      console.error('Error in handleUploadImage:', error);
      Alert.alert('Error', 'Something went wrong. Please try again.');
    }
  };

  // Function to open image picker
  const openImagePicker = async () => {
    try {
      console.log('Launching image library...');
      
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      console.log('Image picker result:', result);

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const imageUri = result.assets[0].uri;
        console.log('Selected image URI:', imageUri);
        
        setSelectedImage(imageUri);
        Alert.alert('Success', 'Image selected successfully!');
      } else {
        console.log('Image selection was canceled');
      }
    } catch (error) {
      console.error('Error opening image picker:', error);
      Alert.alert('Error', 'Could not open photo library. Please try again.');
    }
  };

  // Function to open camera
  const openCamera = async () => {
    try {
      console.log('Launching camera...');
      
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      console.log('Camera result:', result);

      if (!result.canceled && result.assets && result.assets.length > 0) {
        const imageUri = result.assets[0].uri;
        console.log('Captured image URI:', imageUri);
        
        setSelectedImage(imageUri);
        Alert.alert('Success', 'Photo captured successfully!');
      } else {
        console.log('Photo capture was canceled');
      }
    } catch (error) {
      console.error('Error opening camera:', error);
      Alert.alert('Error', 'Could not open camera. Please try again.');
    }
  };

  // Function to handle scanner
  const handleScanner = async () => {
    try {
      console.log('Scanner button pressed');
      
      // For scanner, we'll directly open camera
      const hasPermission = await requestPermissions();
      if (!hasPermission) {
        return;
      }

      Alert.alert(
        'Plant Scanner',
        'Take a photo of the plant to scan and identify it',
        [
          {
            text: 'Open Camera',
            onPress: async () => {
              await openCamera();
            },
          },
          {
            text: 'Cancel',
            style: 'cancel',
          },
        ]
      );
    } catch (error) {
      console.error('Error in handleScanner:', error);
      Alert.alert('Error', 'Could not access scanner. Please try again.');
    }
  };

  // Function to identify plant
  const identifyPlant = (imageUri: string) => {
    console.log('Identifying plant from image:', imageUri);
    
    Alert.alert(
      'Plant Identification',
      'Plant identification feature will be implemented here. This would connect to a plant identification API service.',
      [
        {
          text: 'OK',
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F0F9FF" />
      
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.searchContainer}>
          <View style={styles.searchBar}>
            <Ionicons name="search-outline" size={20} color="#9CA3AF" style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search"
              value={searchText}
              onChangeText={setSearchText}
              onSubmitEditing={handleSearch}
              placeholderTextColor="#9CA3AF"
            />
          </View>
          <TouchableOpacity style={styles.notificationButton}>
            <Ionicons name="notifications-outline" size={20} color="#EF4444" />
          </TouchableOpacity>
        </View>

        {/* Category Pills */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryContainer}
          contentContainerStyle={styles.categoryContent}
        >
          {categories.map((category, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.categoryPill,
                selectedCategory === category && styles.categoryPillActive
              ]}
              onPress={() => setSelectedCategory(category)}
            >
              <Text style={[
                styles.categoryText,
                selectedCategory === category && styles.categoryTextActive
              ]}>
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Recent Search Heading */}
        <Text style={styles.recentSearchHeading}>Recent Search</Text>
        
        {/* Plants Grid */}
        <View style={styles.plantsGrid}>
          <View style={styles.gridContainer}>
            {searches.map((item, index) => (
              <View key={item.id} style={styles.plantCard}>
                <View style={styles.cardImageContainer}>
                  <Image source={item.image} style={styles.plantImage} />
                  <TouchableOpacity 
                    style={styles.favoriteButton}
                    onPress={() => toggleFavorite(item.id)}
                  >
                    <Ionicons 
                      name={item.isFavorite ? "heart" : "heart-outline"} 
                      size={18} 
                      color={item.isFavorite ? "#EF4444" : "#9CA3AF"} 
                    />
                  </TouchableOpacity>
                </View>
                
                <View style={styles.cardContent}>
                  <Text style={styles.plantName}>{item.name}</Text>
                  <Text style={styles.plantDescription} numberOfLines={2}>
                    {item.description}
                  </Text>
                  
                  <View style={styles.priceRow}>
                    
                    <TouchableOpacity 
                      style={styles.addButton}
                      onPress={() => handleAddToCart(item.id)}
                    >
                      <Ionicons name="add" size={16} color="#FFFFFF" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Action Tiles */}
        <View style={styles.actionTilesContainer}>
          <TouchableOpacity style={styles.actionTile} onPress={handleUploadImage}>
            <View style={styles.actionTileIconContainer}>
              <Ionicons name="cloud-upload-outline" size={32} color="#059669" />
            </View>
            <Text style={styles.actionTileTitle}>Upload Image</Text>
            <Text style={styles.actionTileDescription}>Upload plant photo to identify</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionTile} onPress={handleScanner}>
            <View style={styles.actionTileIconContainer}>
              <Ionicons name="scan-outline" size={32} color="#059669" />
            </View>
            <Text style={styles.actionTileTitle}>Scanner</Text>
            <Text style={styles.actionTileDescription}>Scan plant with camera</Text>
          </TouchableOpacity>
        </View>

        {/* Selected Image Preview */}
        {selectedImage && (
          <View style={styles.imagePreviewContainer}>
            <Text style={styles.imagePreviewTitle}>Selected Image:</Text>
            <Image source={{ uri: selectedImage }} style={styles.imagePreview} />
            <TouchableOpacity 
              style={styles.identifyButton}
              onPress={() => identifyPlant(selectedImage)}
            >
              <Text style={styles.identifyButtonText}>Identify This Plant</Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNavigation}>
        <TouchableOpacity style={styles.navButton}>
          <Ionicons name="home" size={24} color="#059669" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navButton}>
          <Ionicons name="heart-outline" size={24} color="#9CA3AF" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navButton}>
          <Ionicons name="bag-outline" size={24} color="#9CA3AF" />
        </TouchableOpacity>
        
        <TouchableOpacity style={styles.navButton}>
          <Ionicons name="person-outline" size={24} color="#9CA3AF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F9FF',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40, // Increased top padding for status bar
    paddingBottom: 8,
    backgroundColor: '#F0F9FF',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    paddingHorizontal: 16,
    paddingVertical: 1,
    marginTop:8,
    marginRight: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: '#374151',
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
     marginTop:8,
  },
  categoryContainer: {
    marginBottom: 8,
  },
  categoryContent: {
    paddingRight: 20,
  },
  categoryPill: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#E5E7EB',
    marginRight: 12,
  },
  categoryPillActive: {
    backgroundColor: '#059669',
  },
  categoryText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  recentSearchHeading: {
    fontSize: 20,
    fontWeight: '600',
    color: '#111827',
    marginTop: 8,
    marginBottom: 16,
  },
  plantsGrid: {
    marginBottom: 10,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  plantCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    overflow: 'hidden',
  },
  cardImageContainer: {
    position: 'relative',
    height: 140,
    backgroundColor: '#F9FAFB',
  },
  plantImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'cover',
  },
  favoriteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  cardContent: {
    padding: 12,
  },
  plantName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  plantDescription: {
    fontSize: 12,
    color: '#6B7280',
    lineHeight: 16,
    marginBottom: 12,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  plantPrice: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#059669',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionTilesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 120,
    gap: 12,
  },
  actionTile: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  actionTileIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#F0FDF4',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  actionTileTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
    textAlign: 'center',
  },
  actionTileDescription: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    lineHeight: 16,
  },
  imagePreviewContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 120,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
  },
  imagePreviewTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  imagePreview: {
    width: 200,
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
    backgroundColor: '#F9FAFB',
  },
  identifyButton: {
    paddingHorizontal: 24,
    paddingVertical: 5,
    backgroundColor: '#059669',
    borderRadius: 25,
    alignItems: 'center',
  },
  identifyButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  bottomNavigation: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 20 : 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingVertical: 12,
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === 'ios' ? 12 : 20,
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 8,
  },
  navButton: {
    padding: 8,
  },
});