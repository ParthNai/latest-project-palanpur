# Post Hub by Latest - Shradhanjali Card Maker

## Overview
Post Hub by Latest is a mobile application for creating memorial tribute cards (Shradhanjali, Besnu, Death Anniversary, etc.) with photo editing and social sharing capabilities. Built with Expo/React Native for cross-platform support on iOS and Android.

## Project Structure
```
├── App.tsx                    # Main app entry with ErrorBoundary and LanguageProvider
├── contexts/
│   └── LanguageContext.tsx    # Multi-language support (English/Gujarati)
├── data/
│   └── templates.ts           # 25 pre-designed memorial card templates
├── utils/
│   └── storage.ts             # AsyncStorage helpers for saved cards
├── screens/
│   ├── HomeScreen.tsx         # Category tiles and main CTA
│   ├── TemplateGalleryScreen.tsx  # Template grid selection
│   ├── PhotoEditScreen.tsx    # Photo upload with crop, mask, filter
│   ├── UserInputScreen.tsx    # Form for card details
│   ├── PreviewScreen.tsx      # Live preview with customization
│   ├── HistoryScreen.tsx      # Saved cards with edit/delete
│   └── SettingsScreen.tsx     # Language toggle and app info
├── navigation/
│   ├── MainTabNavigator.tsx   # 3 tabs: Home, Create, History
│   ├── HomeStackNavigator.tsx # Main creation flow
│   └── HistoryStackNavigator.tsx  # History stack
├── components/
│   ├── Button.tsx, Card.tsx   # Reusable UI components
│   ├── ThemedText.tsx, ThemedView.tsx
│   ├── ScreenScrollView.tsx, ScreenFlatList.tsx
│   ├── ScreenKeyboardAwareScrollView.tsx
│   ├── HeaderTitle.tsx        # App header with logo
│   ├── ErrorBoundary.tsx      # Crash recovery
│   └── ErrorFallback.tsx
├── constants/
│   └── theme.ts               # Colors, spacing, typography, shadows
└── hooks/
    └── useTheme.ts, useScreenInsets.ts
```

## Key Features
- **Category Selection**: Shradhanjali, Tribute, Besnu, Death Anniversary, Memorial Posts
- **25 Templates**: Pre-designed memorial card layouts with various styles
- **Photo Editing**: Upload, crop, rotate, oval/round mask, grayscale filter
- **Form Input**: Name (required), age, relation, date of death, message, address, contact
- **Live Preview**: Text size, alignment, and decoration toggles (diya, garland, flowers, candle, ribbon)
- **Export**: Save to gallery (1080x1920 PNG) and share via native share sheet
- **Saved History**: Local storage of last 20 cards with re-edit capability
- **Dual Language**: Full English and Gujarati UI support

## Design System
- **Primary Color**: Gold (#D4AF37)
- **Background**: Light grey (#F5F5F5) / Dark (#1A1A1A)
- **Typography**: System fonts with calm, respectful styling
- **Tab Bar**: 3 tabs with floating Create button in center

## Running the App
1. The app runs automatically via `npm run dev`
2. For web preview: Open the webview in the browser
3. For mobile: Scan QR code with Expo Go app

## Adding Templates
Edit `data/templates.ts` to add new templates with:
- `id`: Unique template identifier
- `category`: One of the 5 category types
- `language`: "en", "gu", or "both"
- `backgroundColor`, `accentColor`, `textColor`
- `frameStyle`: "classic", "modern", "ornate", "minimal", "traditional"
- `hasFloral`, `hasBorder`: Boolean for decorative elements

## User Preferences
- Language preference saved in AsyncStorage
- Last 20 cards stored locally
