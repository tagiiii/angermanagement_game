# Design Document

## Overview

The anger management web application is designed as a single-page application (SPA) that facilitates interactive anger management sessions for children with developmental disabilities. The application uses a state-based approach to manage screen transitions between anger scenarios and coping strategy displays, with all content loaded from JSON data files.

The design prioritizes simplicity, accessibility, and visual calm to create a supportive environment for children during Zoom-facilitated sessions. The application follows a linear progression model where the game master controls advancement through scenarios using a single "Next" button.

## Architecture

### Application Structure
```
Browser Application (Static Files)
├── HTML Structure (index.html)
├── CSS Styling (styles/style.css)
├── JavaScript Logic (scripts/app.js)
├── JSON Data (data/questions.json)
└── Image Assets (images/)
```

### State Management
The application uses a simple state machine with the following states:
- **Scenario Display**: Shows anger scenario with image and description
- **Coping Options Display**: Shows three predefined options plus "その他 (Other)"
- **Transition State**: Brief loading state between scenarios
- **Completion State**: End of all scenarios

### Data Flow
1. Application loads and fetches JSON data
2. State manager initializes with first scenario
3. User interactions trigger state transitions
4. UI updates reflect current state and data
5. Cycle continues until all scenarios are completed

## Components and Interfaces

### Core Components

#### 1. Application Controller (`app.js`)
**Purpose**: Main application logic and state management
**Responsibilities**:
- Load and parse JSON scenario data
- Manage current scenario index and display state
- Handle "Next" button interactions
- Coordinate UI updates

**Key Methods**:
```javascript
class AngerManagementApp {
  async loadScenarios()      // Load JSON data
  displayScenario(index)     // Show anger scenario
  displayCopingOptions(index) // Show coping strategies
  nextStep()                 // Progress to next state
  resetApp()                 // Return to first scenario
}
```

#### 2. UI Renderer
**Purpose**: Handle DOM manipulation and visual updates
**Responsibilities**:
- Update scenario content (title, image, description)
- Display coping options with proper numbering
- Manage button states and visibility
- Apply visual transitions between states

#### 3. Data Manager
**Purpose**: Handle JSON data loading and validation
**Responsibilities**:
- Fetch questions.json file
- Validate data structure
- Provide error handling for missing or malformed data

### Interface Specifications

#### JSON Data Interface
```json
{
  "id": number,
  "title": string,
  "image": string (relative path),
  "description": string,
  "options": [string, string, string] (exactly 3 items)
}
```

#### Application State Interface
```javascript
{
  scenarios: Array<Scenario>,
  currentIndex: number,
  currentState: 'scenario' | 'options' | 'complete',
  isLoading: boolean
}
```

## Data Models

### Scenario Model
```javascript
class Scenario {
  constructor(id, title, image, description, options) {
    this.id = id;
    this.title = title;
    this.image = image;
    this.description = description;
    this.options = options; // Array of 3 strings
  }
  
  validate() {
    // Ensure all required fields are present
    // Validate options array has exactly 3 items
    // Check image path exists
  }
}
```

### Application State Model
```javascript
class AppState {
  constructor() {
    this.scenarios = [];
    this.currentIndex = 0;
    this.currentState = 'scenario';
    this.isLoading = false;
  }
  
  nextScenario() {
    // Advance to next scenario or complete state
  }
  
  toggleState() {
    // Switch between 'scenario' and 'options' states
  }
}
```

## User Interface Design

### Layout Structure
```
┌─────────────────────────────────────────┐
│                Header                   │
│            (App Title)                  │
├─────────────────────────────────────────┤
│                                         │
│            Main Content Area            │
│                                         │
│  ┌─────────────┐  ┌─────────────────┐   │
│  │             │  │                 │   │
│  │    Image    │  │   Text Content  │   │
│  │             │  │                 │   │
│  └─────────────┘  └─────────────────┘   │
│                                         │
├─────────────────────────────────────────┤
│              Next Button                │
└─────────────────────────────────────────┘
```

### Visual Design Specifications

#### Color Palette
- **Primary**: Soft blue (#4A90E2) - calming and trustworthy
- **Secondary**: Warm green (#7ED321) - positive and encouraging  
- **Background**: Light gray (#F8F9FA) - neutral and clean
- **Text**: Dark gray (#2C3E50) - readable and gentle
- **Accent**: Soft orange (#F5A623) - friendly highlights

#### Typography
- **Primary Font**: Noto Sans (Google Fonts)
- **Heading Size**: 28px, weight 600
- **Body Text**: 18px, weight 400
- **Button Text**: 16px, weight 500
- **Line Height**: 1.6 for optimal readability

#### Spacing and Layout
- **Container Max Width**: 1200px
- **Content Padding**: 40px
- **Element Spacing**: 24px vertical margins
- **Button Padding**: 16px horizontal, 12px vertical
- **Border Radius**: 8px for modern, friendly appearance

### Component Specifications

#### Scenario Display Screen
- Large, centered image (400x300px)
- Scenario title as prominent heading
- Description text with clear instructions for Zoom chat response
- Emphasis on anger rating scale (0-5)

#### Coping Options Screen
- List of three numbered options (1-3)
- Automatic fourth option "4. その他 (Other)"
- Clear visual hierarchy with numbered list styling
- Instructions for participants to respond in Zoom chat

#### Navigation Button
- Single "次へ (Next)" button
- Prominent placement at bottom center
- Disabled state during loading
- Smooth hover and click animations

## Error Handling

### Data Loading Errors
- **Missing JSON file**: Display friendly error message with reload option
- **Malformed JSON**: Log error and attempt to continue with available data
- **Missing images**: Show placeholder image and continue operation
- **Network errors**: Provide retry mechanism with user feedback

### Runtime Errors
- **State management errors**: Reset to safe state (first scenario)
- **DOM manipulation errors**: Graceful degradation with basic functionality
- **Browser compatibility**: Feature detection and fallbacks

### User Experience Considerations
- Loading states with visual feedback
- Smooth transitions between screens
- Clear error messages in Japanese
- Accessibility considerations for screen readers

## Testing Strategy

### Unit Testing
- **Data loading and parsing**: Validate JSON structure and content
- **State management**: Test scenario progression and state transitions
- **UI rendering**: Verify correct content display and updates
- **Error handling**: Test various failure scenarios

### Integration Testing
- **End-to-end scenario flow**: Complete session from start to finish
- **JSON file replacement**: Verify new content loads correctly
- **Browser compatibility**: Test in Chrome on Windows and macOS
- **Performance**: Ensure smooth operation during Zoom screen sharing

### User Acceptance Testing
- **Game master workflow**: Verify ease of operation during sessions
- **Visual clarity**: Ensure content is readable when screen shared
- **Timing**: Confirm adequate time for participant responses
- **Content accuracy**: Validate scenario and option display

### Deployment Testing
- **GitHub Pages compatibility**: Verify static file deployment
- **Asset loading**: Confirm all images and fonts load correctly
- **URL structure**: Test direct access and navigation
- **Mobile fallback**: Basic functionality if accidentally accessed on mobile

## Performance Considerations

### Loading Optimization
- Minimize initial bundle size
- Lazy load images after initial render
- Cache JSON data in browser storage
- Optimize image sizes for web delivery

### Runtime Performance
- Efficient DOM updates using document fragments
- Debounced user interactions
- Minimal JavaScript execution during state transitions
- Smooth animations using CSS transforms

### Memory Management
- Clean up event listeners on state changes
- Efficient image loading and disposal
- Minimal global variable usage
- Proper garbage collection practices