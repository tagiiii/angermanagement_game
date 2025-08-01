# Implementation Plan

- [ ] 1. Set up project structure and core files
  - Create directory structure following the specified layout (styles/, scripts/, data/, images/)
  - Create basic HTML structure with semantic elements and meta tags
  - Set up CSS file with Google Fonts import and CSS reset
  - Create JavaScript file with basic application class structure
  - _Requirements: 5.1, 5.2_

- [ ] 2. Implement JSON data loading and validation
  - Create data manager class to fetch and parse questions.json
  - Implement error handling for missing or malformed JSON data
  - Add validation for required fields (id, title, image, description, options)
  - Create sample JSON file with 3-5 test scenarios
  - _Requirements: 3.1, 3.2, 3.3_

- [ ] 3. Build core application state management
  - Implement application state class with scenario tracking
  - Create methods for state transitions (scenario → options → next scenario)
  - Add current index tracking and completion state handling
  - Implement state validation and error recovery
  - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [ ] 4. Create scenario display functionality
  - Implement DOM manipulation for scenario content updates
  - Create image loading with error handling and placeholder support
  - Add scenario title and description rendering
  - Include Zoom chat instructions for anger rating (0-5)
  - _Requirements: 1.1, 2.1_

- [ ] 5. Implement coping options display
  - Create coping options list rendering with proper numbering (1-3)
  - Automatically add "4. その他 (Other)" option to all scenarios
  - Add clear instructions for participants to respond via Zoom chat
  - Implement proper visual hierarchy for option display
  - _Requirements: 1.2, 2.2, 3.4_

- [ ] 6. Build navigation and user interaction
  - Create "次へ (Next)" button with proper event handling
  - Implement button state management (enabled/disabled during loading)
  - Add smooth transitions between scenario and options screens
  - Handle completion state and restart functionality
  - _Requirements: 1.1, 1.2, 1.3, 1.4_

- [ ] 7. Implement visual design and styling
  - Apply calming color palette (soft blues, greens, neutral backgrounds)
  - Implement Noto Sans font loading from Google Fonts
  - Create responsive layout optimized for desktop screen sharing
  - Add proper spacing, typography, and visual hierarchy
  - _Requirements: 4.1, 4.2, 4.3_

- [ ] 8. Add error handling and user feedback
  - Implement loading states with visual feedback
  - Create error messages for data loading failures
  - Add graceful degradation for missing images
  - Implement retry mechanisms for network errors
  - _Requirements: 3.1, 3.3, 5.3_

- [ ] 9. Create sample content and assets
  - Generate 10 sample anger scenarios in Japanese
  - Create sample JSON file with realistic scenario data
  - Add placeholder image (sample.jpg) for testing
  - Ensure all content is appropriate for children with developmental disabilities
  - _Requirements: 3.2, 3.3, 6.2_

- [ ] 10. Optimize for GitHub Pages deployment
  - Ensure all file paths are relative and work with GitHub Pages
  - Test static file serving without server-side processing
  - Verify compatibility with latest Chrome on Windows/macOS
  - Create README with deployment instructions
  - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [ ] 11. Implement comprehensive testing
  - Create unit tests for data loading and state management
  - Test scenario progression and UI updates
  - Verify error handling with various failure scenarios
  - Test complete user workflow from start to finish
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 2.1, 2.2_

- [ ] 12. Final integration and polish
  - Integrate all components and test complete application flow
  - Optimize performance for smooth Zoom screen sharing
  - Add final visual polish and animations
  - Verify all requirements are met and functioning correctly
  - _Requirements: 4.2, 4.3, 5.3_