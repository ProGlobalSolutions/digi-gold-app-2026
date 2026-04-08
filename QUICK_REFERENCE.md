# 🚀 Quick Reference - Key Code Snippets

## Navigation Setup

### App.js - Root Setup
```javascript
import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar } from 'expo-status-bar';
import RootNavigator from './navigation/RootNavigator';

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <RootNavigator />
    </NavigationContainer>
  );
}
```

### RootNavigator.js - Drawer Setup
```javascript
import { createDrawerNavigator } from '@react-navigation/drawer';
const Drawer = createDrawerNavigator();

const RootNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: false,
        drawerType: 'slide',
        drawerStyle: { backgroundColor: '#000', width: 280 },
      }}
    >
      <Drawer.Screen name="Main" component={BottomTabNavigator} />
    </Drawer.Navigator>
  );
};
```

### BottomTabNavigator.js - Tabs Setup
```javascript
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
const Tab = createBottomTabNavigator();

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: '#FFD700',
        tabBarInactiveTintColor: '#666',
        tabBarStyle: {
          backgroundColor: '#000',
          height: 60,
        },
      }}
    >
      <Tab.Screen name="Savings" component={HomeScreen} />
      <Tab.Screen name="Notifications" component={NotificationsScreen} />
      <Tab.Screen name="Rewards" component={RewardsScreen} />
      <Tab.Screen name="Support" component={SupportScreen} />
    </Tab.Navigator>
  );
};
```

---

## Opening Drawer Programmatically

### From Any Screen
```javascript
// In your screen component
const YourScreen = ({ navigation }) => {
  return (
    <TouchableOpacity onPress={() => navigation.openDrawer()}>
      <Ionicons name="menu" size={28} color="#FFD700" />
    </TouchableOpacity>
  );
};
```

### Drawer Actions
```javascript
navigation.openDrawer();    // Open
navigation.closeDrawer();   // Close
navigation.toggleDrawer();  // Toggle
```

---

## Tab Navigation

### Switching Tabs
```javascript
// From any screen
navigation.navigate('Savings');
navigation.navigate('Notifications');
navigation.navigate('Rewards');
navigation.navigate('Support');
```

### Getting Current Tab
```javascript
import { useRoute } from '@react-navigation/native';

const YourComponent = () => {
  const route = useRoute();
  console.log(route.name); // Current tab name
};
```

---

## Common UI Patterns

### Dark Theme Card
```javascript
<View style={{
  backgroundColor: '#1A1A1A',
  borderRadius: 16,
  padding: 20,
  marginHorizontal: 20,
  borderWidth: 1,
  borderColor: '#2A2A2A',
}}>
  <Text style={{ color: '#FFF' }}>Your Content</Text>
</View>
```

### Gold Button
```javascript
<TouchableOpacity style={{
  backgroundColor: '#FFD700',
  paddingVertical: 14,
  borderRadius: 10,
  alignItems: 'center',
}}>
  <Text style={{ 
    fontSize: 16, 
    fontWeight: 'bold', 
    color: '#000' 
  }}>
    Button Text
  </Text>
</TouchableOpacity>
```

### Icon with Text Row
```javascript
<View style={{ flexDirection: 'row', alignItems: 'center' }}>
  <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
  <Text style={{ marginLeft: 8, color: '#FFF' }}>
    Success Message
  </Text>
</View>
```

---

## SafeAreaView Usage

### Proper Implementation
```javascript
import { SafeAreaView } from 'react-native-safe-area-context';

const YourScreen = () => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Your content */}
    </SafeAreaView>
  );
};
```

---

## ScrollView with Content

### Standard Pattern
```javascript
<ScrollView 
  style={styles.scrollView} 
  showsVerticalScrollIndicator={false}
>
  <View style={styles.content}>
    {/* Your scrollable content */}
  </View>
</ScrollView>
```

---

## Adding New Screens

### Step 1: Create Screen File
```javascript
// screens/NewScreen.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Header from '../components/Header';

const NewScreen = ({ navigation }) => {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Header navigation={navigation} />
      <View style={styles.content}>
        <Text style={styles.text}>New Screen Content</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  content: { flex: 1, padding: 20 },
  text: { color: '#FFF', fontSize: 18 },
});

export default NewScreen;
```

### Step 2: Add to Navigation
```javascript
// In BottomTabNavigator.js
import NewScreen from '../screens/NewScreen';

<Tab.Screen 
  name="NewTab" 
  component={NewScreen}
  options={{
    tabBarIcon: ({ color, size }) => (
      <Ionicons name="star-outline" size={size} color={color} />
    ),
  }}
/>
```

---

## Custom Drawer Menu Item

### Add to CustomDrawerContent.js
```javascript
const menuItems = [
  // ... existing items
  { icon: 'trophy-outline', label: 'Achievements' },
];

// The map function will automatically render it
```

---

## Updating Rates Dynamically

### Example with State
```javascript
import React, { useState, useEffect } from 'react';

const HomeScreen = ({ navigation }) => {
  const [goldRate, setGoldRate] = useState('13,885');
  const [goldChange, setGoldChange] = useState(1.2);

  // Simulate rate update
  useEffect(() => {
    const interval = setInterval(() => {
      // Update rates here (connect to API later)
      setGoldRate('13,890');
      setGoldChange(1.3);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <RateCard
      metal="Gold"
      rate={goldRate}
      change={goldChange}
      icon="diamond-outline"
    />
  );
};
```

---

## Common Icons

### Ionicons Library
```javascript
import { Ionicons } from '@expo/vector-icons';

// Popular icons for fintech apps
<Ionicons name="diamond" />          // Gold/Premium
<Ionicons name="trending-up" />      // Growth
<Ionicons name="trending-down" />    // Decline
<Ionicons name="wallet" />           // Wallet/Money
<Ionicons name="card" />             // Payment
<Ionicons name="shield-checkmark" /> // Security
<Ionicons name="notifications" />    // Alerts
<Ionicons name="gift" />             // Rewards
<Ionicons name="star" />             // Favorites
<Ionicons name="time" />             // History
<Ionicons name="settings" />         // Settings
<Ionicons name="person" />           // Profile
<Ionicons name="menu" />             // Hamburger
<Ionicons name="chevron-forward" />  // Arrow right
```

---

## Gradients (using expo-linear-gradient)

### Already Installed - BannerCard.js Example
```javascript
import { LinearGradient } from 'expo-linear-gradient';

<LinearGradient
  colors={['#FFD700', '#FFA500', '#FF8C00']}
  start={{ x: 0, y: 0 }}
  end={{ x: 1, y: 1 }}
  style={styles.gradient}
>
  {/* Your content */}
</LinearGradient>
```

---

## Responsive Spacing

### Using Dimensions
```javascript
import { Dimensions } from 'react-native';

const { width, height } = Dimensions.get('window');

const styles = StyleSheet.create({
  card: {
    width: width * 0.9,  // 90% of screen width
    height: height * 0.3, // 30% of screen height
  },
});
```

---

## Testing Navigation

### In Expo Go App
1. Tap hamburger icon → Drawer opens
2. Tap bottom tabs → Screens switch
3. Swipe from left edge → Drawer opens
4. Tap outside drawer → Drawer closes

---

## Performance Tips

### 1. Use FlatList for Long Lists
```javascript
<FlatList
  data={notifications}
  keyExtractor={(item) => item.id.toString()}
  renderItem={({ item }) => <NotificationCard item={item} />}
/>
```

### 2. Memoize Components
```javascript
import React, { memo } from 'react';

const RateCard = memo(({ metal, rate, change }) => {
  // Component code
});
```

### 3. Use useCallback for Functions
```javascript
import { useCallback } from 'react';

const handlePress = useCallback(() => {
  // Handle action
}, [dependencies]);
```

---

## Debugging

### Console Logs
```javascript
console.log('Navigation state:', navigation.getState());
console.log('Current route:', route.name);
console.log('Params:', route.params);
```

### React Native Debugger
- Shake device → "Debug"
- Chrome DevTools opens
- Console + Network tabs available

---

## Building for Production

### Generate APK (Android)
```bash
expo build:android
```

### Generate IPA (iOS)
```bash
expo build:ios
```

### Using EAS Build (Modern)
```bash
npm install -g eas-cli
eas build --platform android
eas build --platform ios
```

---

## File Size Optimization

### Reduce App Size
1. Use SVG icons when possible
2. Compress images
3. Remove unused dependencies
4. Use code splitting

---

## Environment Variables

### Using .env files
```bash
npm install react-native-dotenv
```

```javascript
// .env
API_URL=https://api.goldvault.com
API_KEY=your_key_here

// In your code
import { API_URL, API_KEY } from '@env';
```

---

**Pro Tip**: Keep this file open while coding for quick reference! 🚀
