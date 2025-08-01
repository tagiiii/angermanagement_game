# Requirements Document

## Introduction

This document outlines the requirements for an anger management web application designed specifically for children with developmental disabilities. The application serves as an interactive, Zoom-integrated tool where a game master facilitates sessions with 2-5 children participants. The app presents anger-inducing scenarios and coping strategies, with participants responding via Zoom chat. The application will be deployed on GitHub Pages for easy access and sharing.

## Requirements

### Requirement 1

**User Story:** As a game master (support staff), I want to operate a web application that displays anger scenarios and coping options, so that I can facilitate anger management sessions for children with developmental disabilities through Zoom screen sharing.

#### Acceptance Criteria

1. WHEN the game master opens the application THEN the system SHALL display the first anger scenario with accompanying image and description
2. WHEN the game master clicks the "Next" button THEN the system SHALL progress to the coping strategies screen for the current scenario
3. WHEN the game master clicks "Next" on the coping strategies screen THEN the system SHALL advance to the next anger scenario
4. IF all scenarios are completed THEN the system SHALL display a completion message or restart option

### Requirement 2

**User Story:** As a child participant, I want to respond to anger scenarios and coping strategies through Zoom chat, so that I can practice anger management techniques in a structured way.

#### Acceptance Criteria

1. WHEN an anger scenario is displayed THEN the system SHALL show instructions for participants to rate their anger level (0-5) in Zoom chat
2. WHEN coping strategies are displayed THEN the system SHALL show three specific options plus "Other" (numbered 1-4) for participants to choose from in Zoom chat
3. WHEN participants send responses in Zoom chat THEN the system SHALL NOT record or store these responses within the application
4. WHEN the game master advances screens THEN participants SHALL have sufficient time to read and respond to each prompt

### Requirement 3

**User Story:** As a system administrator, I want the application to load scenario data from a JSON file, so that content can be easily updated and customized without code changes.

#### Acceptance Criteria

1. WHEN the application starts THEN the system SHALL load scenario data from data/questions.json
2. WHEN the JSON file contains scenario objects THEN each SHALL include id, title, image path, description, and exactly three coping options
3. IF the JSON file is replaced THEN the system SHALL use the new content on next application load
4. WHEN displaying coping options THEN the system SHALL automatically add "その他 (Other)" as the fourth option

### Requirement 4

**User Story:** As a game master, I want the application to have a clean, calming visual design optimized for desktop screen sharing, so that children can easily focus on the content during Zoom sessions.

#### Acceptance Criteria

1. WHEN the application loads THEN the system SHALL display content using Noto Sans font from Google Fonts
2. WHEN displaying the interface THEN the system SHALL use a flat, simple, modern design with calming colors that promote feelings of safety and calm
3. WHEN viewed on desktop browsers THEN the system SHALL display properly without requiring responsive design
4. WHEN icons are needed THEN the system SHALL use Material Design Icons or equivalent simple iconography

### Requirement 5

**User Story:** As a deployment manager, I want the application to be compatible with GitHub Pages hosting, so that it can be easily deployed and accessed without complex server setup.

#### Acceptance Criteria

1. WHEN the application is built THEN it SHALL consist only of static HTML, CSS, and JavaScript files
2. WHEN deployed to GitHub Pages THEN the system SHALL function correctly without server-side processing
3. WHEN accessing the application THEN it SHALL work properly in the latest versions of Chrome on Windows and macOS
4. WHEN the repository is named "angermanagement-game" THEN the application SHALL be accessible via GitHub Pages URL

### Requirement 6

**User Story:** As a content creator, I want to easily add or modify anger scenarios, so that the application can be adapted for different groups or updated with new content.

#### Acceptance Criteria

1. WHEN creating new scenarios THEN each SHALL follow the JSON format with id, title, image, description, and options fields
2. WHEN adding images THEN they SHALL be placed in the images/ directory and referenced correctly in the JSON
3. WHEN scenarios include coping options THEN exactly three SHALL be provided in the JSON, with "その他" automatically added as the fourth option
4. WHEN the JSON file is updated THEN no code changes SHALL be required for the new content to appear