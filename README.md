# GoldVault - Gold Investment App

A React Native Expo app with dark-themed UI for gold investment, featuring drawer navigation and bottom tabs.

## Features

- 🎨 Dark Theme with Gold (#FFD700) accents
- 🧭 Drawer Navigation (slide from left)
- 📱 Bottom Tab Navigation (4 tabs)
- 💰 Real-time Gold & Silver rates display
- 🎁 Rewards & Loyalty program
- 🔔 Notifications system
- 🆘 Support & Help center

## Tech Stack

- React Native (Expo)
- React Navigation v6
  - @react-navigation/native
  - @react-navigation/drawer
  - @react-navigation/bottom-tabs
- Expo Vector Icons
- React Native Gesture Handler
- React Native Reanimated

## Folder Structure

```
GoldInvestmentApp/
├── App.js                          # Main app entry with NavigationContainer
├── components/
│   ├── Header.js                   # Top header with logo & hamburger menu
│   ├── RateCard.js                 # Gold/Silver rate display card
│   ├── BannerCard.js               # Promotional banner
│   └── CustomDrawerContent.js     # Custom drawer with profile & menu
├── screens/
│   ├── HomeScreen.js               # Main screen with rates & info
│   ├── NotificationsScreen.js     # Notifications list
│   ├── RewardsScreen.js           # Rewards & points
│   └── SupportScreen.js           # Support & FAQs
└── navigation/
    ├── RootNavigator.js            # Drawer navigator setup
    └── BottomTabNavigator.js      # Bottom tabs setup
```

## Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start the App**
   ```bash
   npm start
   ```

3. **Run on Platform**
   - Press `a` for Android
   - Press `i` for iOS (macOS only)
   - Press `w` for Web
   - Or scan QR code with Expo Go app

## Navigation Structure

### Drawer Menu (Left Slide)
- Profile Section (Avatar, Name, Phone)
- Menu Items:
  - My Profile
  - Change MPIN
  - Set Savings Target
  - Notification Settings
  - Referral Program
  - History
  - Settings
  - About
  - Support
  - Logout

### Bottom Tabs
1. **Savings (Home)** - Main screen with gold/silver rates
2. **Notifications** - Recent notifications & alerts
3. **Rewards** - Points & rewards program
4. **Support** - Help center & FAQs

## Screens Overview

### HomeScreen
- Gold rate card (₹13,885/gram)
- Silver rate card (₹265/gram)
- Promotional banner
- Investment benefits description
- Feature highlights

### NotificationsScreen
- Price alerts
- Reward notifications
- Transaction updates
- Goal achievements

### RewardsScreen
- Total points display
- Available rewards list
- Redemption options
- Achievement badges

### SupportScreen
- Live chat
- Phone support
- Email support
- FAQs section
- Quick action buttons

## Styling Theme

- **Background**: #000 (Black)
- **Primary**: #FFD700 (Gold)
- **Cards**: #1A1A1A
- **Borders**: #2A2A2A
- **Text Primary**: #FFF (White)
- **Text Secondary**: #999
- **Success**: #4CAF50
- **Error**: #FF4444

## User Profile (Drawer)

- **Name**: Aravind
- **Phone**: +91 9159385383
- **Avatar**: Circular with initial "A"

## Notes

- No backend integration
- No API calls
- No AsyncStorage
- UI only with navigation
- All functional components
- Clean, modern fintech design

## Future Enhancements

- API integration for live rates
- User authentication
- Transaction history
- Payment gateway integration
- Push notifications
- Analytics tracking

## License

MIT
