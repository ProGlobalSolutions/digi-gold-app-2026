# 🏆 GoldVault App - Complete Setup Guide

## 📦 What's Included

Your React Native Expo app includes:

### ✅ Navigation System
- **Drawer Navigation** - Slides from left with custom dark-themed drawer
- **Bottom Tabs Navigation** - 4 tabs with icon highlighting
- **Integrated Navigation** - Seamless drawer + tabs combination

### 📱 Screens (4 Complete Screens)
1. **HomeScreen (Savings)** - Gold/Silver rates, banner, features
2. **NotificationsScreen** - Alerts and updates
3. **RewardsScreen** - Points and loyalty program
4. **SupportScreen** - Help center and FAQs

### 🎨 Components (4 Reusable Components)
1. **Header** - Logo centered, hamburger menu on right
2. **RateCard** - Displays metal rates with price changes
3. **BannerCard** - Promotional banner with gradient
4. **CustomDrawerContent** - Full drawer with profile & menu

### 🎯 Features
- Dark theme (#000 background)
- Gold color highlights (#FFD700)
- Modern fintech UI design
- Smooth animations
- Gesture-based drawer
- Icon-based navigation

---

## 🚀 Quick Start (3 Steps)

### Step 1: Extract & Install
```bash
# Extract the zip file
unzip GoldInvestmentApp.zip

# Navigate to directory
cd GoldInvestmentApp

# Install dependencies
npm install
```

### Step 2: Start Development Server
```bash
npm start
```

### Step 3: Run on Device/Emulator
- Press **`a`** for Android emulator
- Press **`i`** for iOS simulator (macOS only)
- Press **`w`** for web browser
- Scan QR code with **Expo Go** app (iOS/Android)

---

## 📂 Project Structure Explained

```
GoldInvestmentApp/
│
├── 📄 App.js                           # Root component with NavigationContainer
│
├── 📁 navigation/                      # Navigation configuration
│   ├── RootNavigator.js                # Drawer navigator wrapper
│   └── BottomTabNavigator.js           # 4 bottom tabs (Savings, Notifications, Rewards, Support)
│
├── 📁 components/                      # Reusable UI components
│   ├── Header.js                       # Top header with logo & hamburger icon
│   ├── RateCard.js                     # Metal rate display card (Gold/Silver)
│   ├── BannerCard.js                   # Promotional banner with gradient
│   └── CustomDrawerContent.js         # Drawer content with profile & menu items
│
├── 📁 screens/                         # Main application screens
│   ├── HomeScreen.js                   # Main screen (rates, banner, info)
│   ├── NotificationsScreen.js         # Notifications list
│   ├── RewardsScreen.js               # Rewards & points
│   └── SupportScreen.js               # Support & help center
│
├── 📁 assets/                          # App icons and images
├── 📄 package.json                     # Dependencies
├── 📄 babel.config.js                  # Babel configuration
└── 📄 README.md                        # Documentation
```

---

## 🧭 Navigation Flow

### Drawer Menu (Hamburger Icon)
Opens from **LEFT** when hamburger icon is pressed:

```
┌─────────────────────────┐
│   👤 Profile Section     │
│   ┌─────────────┐       │
│   │      A      │       │ 
│   └─────────────┘       │
│   Aravind               │
│   +91 9159385383        │
├─────────────────────────┤
│ 👤 My Profile          >│
│ 🔒 Change MPIN         >│
│ 🎯 Set Savings Target  >│
│ 🔔 Notification Settings>│
│ 🎁 Referral Program    >│
│ ⏰ History             >│
│ ⚙️  Settings           >│
│ ℹ️  About              >│
│ 🎧 Support             >│
├─────────────────────────┤
│ 🚪 Logout              │
└─────────────────────────┘
```

### Bottom Tabs (Always Visible)
```
┌─────────┬─────────┬─────────┬─────────┐
│  🏠     │   🔔    │   🎁    │   🎧    │
│ Savings │ Notifs  │ Rewards │ Support │
└─────────┴─────────┴─────────┴─────────┘
```

---

## 🎨 Design System

### Color Palette
| Color Name    | Hex Code  | Usage                          |
|---------------|-----------|--------------------------------|
| Background    | #000      | Main background                |
| Primary Gold  | #FFD700   | Accents, buttons, highlights   |
| Card Dark     | #1A1A1A   | Cards, containers              |
| Border        | #2A2A2A   | Card borders, dividers         |
| Text Primary  | #FFF      | Main text                      |
| Text Secondary| #999      | Descriptions, labels           |
| Success       | #4CAF50   | Positive trends, completed     |
| Error         | #FF4444   | Negative trends, alerts        |

### Typography
- **Headers**: Bold, 28px
- **Titles**: Bold, 18-20px
- **Body**: Regular, 14-16px
- **Labels**: Regular, 12-14px

### Spacing
- Cards: 20px horizontal margin
- Padding: 15-20px
- Border Radius: 12-16px
- Section Gaps: 15-25px

---

## 💡 Key Features Breakdown

### Home Screen Features
1. **Header**
   - Centered logo with diamond icon
   - Hamburger menu (right side)

2. **Gold Rate Card**
   - Current rate: ₹13,885/gram
   - Percentage change: +1.2%
   - Trending indicator

3. **Silver Rate Card**
   - Current rate: ₹265/gram
   - Percentage change: -0.5%
   - Trending indicator

4. **Banner**
   - Gradient background (Gold to Orange)
   - Call-to-action text
   - Purity badge (99.9%)

5. **Description Section**
   - Investment benefits
   - Feature list with bullets
   - Why invest info

6. **Feature Cards**
   - Set Goals 🎯
   - Auto-Invest 🔄
   - Track Portfolio 📊

### Notifications Screen
- Price alerts
- Reward notifications
- Transaction confirmations
- Goal achievements
- Time stamps
- Color-coded icons

### Rewards Screen
- Total points display
- Redemption button
- Available rewards list
- Completion badges
- Points breakdown

### Support Screen
- Live chat option
- Call support (toll-free)
- Email support
- FAQs expandable list
- Quick action buttons
- 24x7 availability badge

---

## 🔧 Customization Guide

### Change User Profile (Drawer)
Edit `components/CustomDrawerContent.js`:
```javascript
<Text style={styles.name}>Aravind</Text>        // Change name
<Text style={styles.phone}>+91 9159385383</Text> // Change phone
```

### Update Gold/Silver Rates
Edit `screens/HomeScreen.js`:
```javascript
<RateCard
  metal="Gold"
  rate="13,885"      // Change rate
  change={1.2}       // Change percentage
  icon="diamond-outline"
/>
```

### Modify Theme Colors
Create a theme file or update styles directly:
```javascript
const COLORS = {
  background: '#000',
  primary: '#FFD700',
  card: '#1A1A1A',
  border: '#2A2A2A',
  // ... add more
};
```

### Add New Menu Items (Drawer)
Edit `components/CustomDrawerContent.js`:
```javascript
const menuItems = [
  // ... existing items
  { icon: 'star-outline', label: 'Your New Item' },
];
```

---

## 📱 Testing on Physical Device

### Using Expo Go App

1. **Install Expo Go**
   - iOS: App Store
   - Android: Google Play Store

2. **Start Dev Server**
   ```bash
   npm start
   ```

3. **Scan QR Code**
   - iOS: Use Camera app
   - Android: Use Expo Go app scanner

4. **App Opens Automatically**

### Benefits of Expo Go
- ✅ No need for Xcode/Android Studio
- ✅ Instant updates with Fast Refresh
- ✅ Test on real device easily
- ✅ Same experience as production

---

## 🛠️ Common Commands

```bash
# Start development server
npm start

# Start with cache cleared
npm start -- --clear

# Run on Android
npm run android

# Run on iOS (macOS only)
npm run ios

# Run on Web
npm run web

# Install dependencies
npm install

# Update dependencies
npm update
```

---

## 🐛 Troubleshooting

### Issue: "Unable to resolve module"
**Solution:**
```bash
npm install
npm start -- --clear
```

### Issue: Gesture handler not working
**Solution:**
Ensure `'react-native-gesture-handler'` is imported first in App.js:
```javascript
import 'react-native-gesture-handler'; // Must be at top
```

### Issue: Drawer not opening
**Solution:**
Check if RootNavigator is properly wrapped in NavigationContainer

### Issue: Bottom tabs not showing
**Solution:**
Verify screen names match in BottomTabNavigator.js

### Issue: Styles not applying
**Solution:**
- Clear cache: `npm start -- --clear`
- Check StyleSheet imports
- Verify style object names

---

## 🚀 Next Steps (Enhancements)

### Phase 1: Backend Integration
- [ ] Connect to real gold price APIs
- [ ] User authentication (Firebase/Auth0)
- [ ] Store user data (Firebase/Supabase)
- [ ] Transaction history tracking

### Phase 2: Features
- [ ] Payment gateway (Razorpay/Stripe)
- [ ] Push notifications (Firebase Cloud Messaging)
- [ ] Biometric authentication (Face ID/Fingerprint)
- [ ] Charts for price trends (Victory Native)
- [ ] Portfolio management
- [ ] Investment calculator

### Phase 3: Polish
- [ ] Animations (Reanimated 2)
- [ ] Skeleton loaders
- [ ] Error boundaries
- [ ] Offline mode
- [ ] Analytics (Firebase Analytics)
- [ ] App Store deployment

---

## 📚 Libraries Used

| Library                      | Version | Purpose                    |
|-----------------------------|---------|----------------------------|
| @react-navigation/native    | Latest  | Navigation foundation      |
| @react-navigation/drawer    | Latest  | Drawer navigation          |
| @react-navigation/bottom-tabs| Latest | Bottom tab navigation      |
| react-native-screens        | Latest  | Native screen optimization |
| react-native-safe-area-context| Latest| Safe area handling        |
| react-native-gesture-handler| Latest  | Gesture recognition        |
| react-native-reanimated     | Latest  | Smooth animations          |
| @expo/vector-icons          | Latest  | Icon library               |

---

## 🎓 Learning Resources

- **React Navigation**: https://reactnavigation.org
- **Expo Documentation**: https://docs.expo.dev
- **React Native**: https://reactnative.dev

---

## 📄 License

MIT License - Feel free to use and modify

---

## 🙋 Support

For issues or questions:
1. Check troubleshooting section above
2. Review React Navigation docs
3. Check Expo forums
4. Review code comments in files

---

**Built with ❤️ using React Native & Expo**

Happy Coding! 🚀
