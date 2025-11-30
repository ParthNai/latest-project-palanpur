# Design Guidelines: Post Hub by Latest (Shradhanjali Card Maker)

## Architecture Decisions

### Authentication
**No authentication required** - This is a utility app for creating memorial cards locally.
- Include Settings screen with:
  - Language preference (Gujarati/English toggle)
  - App version display
  - Contact & Support information
  - Terms & Privacy links (placeholder URLs)

### Navigation
**Tab Navigation** (3 tabs):
1. **Home** - Category browsing and template discovery
2. **Create** (center tab with floating action button) - Quick access to card creation
3. **History** - Saved cards management

### Screen Specifications

#### 1. Splash Screen
- **Purpose**: Brand introduction and app loading
- **Layout**: 
  - Full-screen logo centered
  - App name "Post Hub by Latest" below logo
  - Calm color theme (grey, white, black, gold accents)
- **Duration**: 2-3 seconds
- **Safe Area**: Full bleed, no insets needed

#### 2. Home Screen (Tab 1)
- **Purpose**: Browse categories and start card creation
- **Header**: 
  - Transparent background
  - Title: "Post Hub by Latest"
  - Right button: Language toggle (EN/ગુજરાતી icon)
- **Layout**:
  - Scrollable content
  - Category tiles grid (2 columns):
    - Shradhanjali
    - Tribute
    - Besnu
    - Death Anniversary
    - Memorial Posts
  - Large "Create New Card" primary button at bottom (fixed)
- **Components**: Category cards with icons, prominent CTA button
- **Safe Area**: 
  - Top: headerHeight + Spacing.xl
  - Bottom: tabBarHeight + Spacing.xl (for fixed button)

#### 3. Template Gallery Screen
- **Purpose**: Browse and select memorial card templates
- **Header**: 
  - Default navigation with back button
  - Title: Category name
  - Right button: Filter icon (language/category filters)
- **Layout**:
  - Grid view (2 columns)
  - 15-25 templates displayed
  - Each card shows: preview thumbnail, category tag, language badge
- **Components**: Template cards with preview images, filter chips
- **Safe Area**: 
  - Top: Spacing.xl
  - Bottom: tabBarHeight + Spacing.xl

#### 4. Photo Upload & Edit Screen
- **Purpose**: Add and customize memorial photo
- **Header**:
  - Left: Cancel button
  - Title: "Add Photo"
  - Right: Done button
- **Layout**:
  - Main canvas area showing photo with editing controls
  - Bottom toolbar with editing options:
    - Crop (Portrait/Square presets)
    - Rotate
    - Zoom slider
    - Mask toggle (Oval/Round)
    - Filter toggle (B&W/Grayscale)
- **Components**: Image canvas, control buttons, sliders
- **Safe Area**: 
  - Top: Spacing.xl
  - Bottom: insets.bottom + Spacing.xl

#### 5. User Input Form Screen
- **Purpose**: Collect memorial card details
- **Header**:
  - Left: Back button
  - Title: "Card Details"
  - Right: None
- **Layout**:
  - Scrollable form with fields:
    - Full Name (required, marked with *)
    - Age (optional)
    - Father/Husband of (optional)
    - Date of Death (date picker)
    - Message/Prayer line (multiline)
    - Address/Village (optional)
    - Contact number (optional)
  - Submit button: "Preview Card" (below form)
- **Components**: Text inputs, date picker, multiline text area
- **Safe Area**: 
  - Top: Spacing.xl
  - Bottom: insets.bottom + Spacing.xl

#### 6. Live Preview Screen
- **Purpose**: Review and customize final card before export
- **Header**:
  - Left: Back button
  - Title: "Preview"
  - Right: Share icon button
- **Layout**:
  - Main preview area (1080×1920 aspect ratio)
  - Bottom sheet with editing tools:
    - Text size slider
    - Text alignment buttons (left/center/right)
    - Decorative elements toggles (diya, garland, flowers, candle, ribbon)
  - Floating action buttons:
    - Save to Gallery (bottom right)
    - Share (bottom center)
- **Components**: Card preview, bottom sheet, FABs
- **Safe Area**:
  - Top: Spacing.xl
  - Bottom FABs: insets.bottom + Spacing.xl with shadow

#### 7. Share Modal
- **Purpose**: Export and share card to social platforms
- **Layout**: Native modal sheet
- **Options**:
  - Save to Gallery (PNG, 1080×1920)
  - WhatsApp
  - Facebook
  - Instagram
  - Messenger
  - More... (system share sheet)
- **Components**: List of share options with platform icons

#### 8. History Screen (Tab 3)
- **Purpose**: View, re-edit, or delete saved cards
- **Header**:
  - Transparent background
  - Title: "Saved Cards"
  - Right button: Trash icon (edit mode toggle)
- **Layout**:
  - Grid view (2 columns) or list view
  - Shows last 20 cards
  - Each card: thumbnail, name, date created
  - Empty state when no cards
- **Components**: Card grid/list, delete mode, empty state illustration
- **Safe Area**:
  - Top: headerHeight + Spacing.xl
  - Bottom: tabBarHeight + Spacing.xl

#### 9. Settings Screen
- **Purpose**: App preferences and information
- **Header**: Default with back button, title "Settings"
- **Layout**:
  - Scrollable list of options:
    - Language (Gujarati/English with radio buttons)
    - Contact & Support (opens email/link)
    - Terms & Privacy (links)
    - App Version (read-only)
- **Components**: Settings list items with disclosure indicators
- **Safe Area**: Standard screen insets

## Design System

### Color Palette
- **Primary**: Gold/Amber (#D4AF37) - for accents, CTAs
- **Secondary**: Deep Grey (#424242) - for text, headers
- **Background**: 
  - Light mode: Off-white (#F5F5F5)
  - Card backgrounds: White (#FFFFFF)
- **Surface**: White with subtle elevation
- **Text**:
  - Primary: Dark Grey (#212121)
  - Secondary: Medium Grey (#757575)
  - Disabled: Light Grey (#BDBDBD)
- **Calm Accent**: Muted Gold (#C4A860) for decorative elements
- **Error/Alert**: Muted Red (#D32F2F) for delete actions

### Typography
- **Font Family**: System default (San Francisco for iOS, Roboto for Android)
- **Headers**: 
  - H1: 28pt, Bold
  - H2: 22pt, Semibold
  - H3: 18pt, Medium
- **Body**: 16pt, Regular
- **Caption**: 14pt, Regular
- **Labels**: 12pt, Medium
- **Language Support**: Ensure Gujarati font rendering (Noto Sans Gujarati fallback)

### Visual Design
- **Icons**: Use Feather icons from @expo/vector-icons for UI actions
- **Category Icons**: Simple, meaningful icons for each memorial type
- **Touchable Feedback**: Opacity 0.7 on press for all interactive elements
- **Floating Buttons**: 
  - Shadow specifications:
    - shadowOffset: {width: 0, height: 2}
    - shadowOpacity: 0.10
    - shadowRadius: 2
  - Background: Primary color (Gold)
  - Size: 56×56pt (Material FAB standard)
- **Cards**: 
  - Border radius: 12pt
  - Subtle elevation (shadowOpacity: 0.08)
  - No heavy drop shadows
- **Template Previews**: High-quality images with 3:4 aspect ratio
- **Decorative Elements**: Culturally appropriate symbols (diya, flowers, candle) as vector icons or simple graphics

### Critical Assets
1. **App Logo**: Simple, respectful design suitable for memorial context
2. **Category Icons**: 5 unique icons for Shradhanjali, Tribute, Besnu, Death Anniversary, Memorial Posts
3. **Template Backgrounds**: 15-25 pre-designed memorial card templates with:
   - Calm color schemes (blacks, greys, golds)
   - Photo placeholder areas clearly marked
   - Text placement coordinates defined
   - Cultural motifs (lotus, diya, garland) tastefully integrated
4. **Decorative Elements**: Toggleable graphics (diya lamp, garland, flowers, candle, ribbon) as separate assets
5. **Empty State Illustration**: Calm, simple graphic for "No saved cards yet"

### Interaction Design
- **Category Selection**: Scale animation (0.95) on press
- **Template Selection**: Highlight selected template with gold border
- **Photo Editing**: Pinch-to-zoom gesture support, rotation gesture
- **Form Validation**: Inline error messages for required fields
- **Share Actions**: Native share sheet integration
- **Delete Confirmation**: Alert dialog with "Cancel" and "Delete" options
- **Language Switch**: Immediate UI update without app restart

### Accessibility
- **Minimum Touch Target**: 44×44pt for all interactive elements
- **Color Contrast**: WCAG AA compliant (4.5:1 for normal text)
- **Screen Reader Support**: Meaningful labels for all UI elements
- **Dynamic Type**: Support iOS/Android system font scaling
- **Gesture Alternatives**: Buttons for all gesture-based actions (zoom, rotate)
- **Cultural Sensitivity**: Respectful tone, appropriate imagery for memorial context