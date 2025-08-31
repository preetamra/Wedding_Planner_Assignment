# Wedding Planner App - Internship Assignment

This is a mini-prototype of a Wedding Planner mobile application built with React Native. The project was developed as a submission for a mobile app development internship, designed to evaluate skills in app development, UI/UX creativity, and problem-solving.

## App Demo

Here is a short demonstration of the app's core features, including user sign-up, checklist management, venue filtering, and the bonus budget and guest list modules.

*(**Note:** Replace the URL below with the link to your own screen recording or GIF)*

![App Demo GIF](https://storage.googleapis.com/gemini-prod/images/05112023_RN_wedding_app_demo_light.gif)

## ✨ Features

The app includes the following features as per the assignment requirements:

#### 1. User Registration / Login (Basic)
-   Users can sign up using an email and password.
-   User data is stored locally on the device using `AsyncStorage`.
-   A simple login system validates user credentials.

#### 2. Wedding Checklist Module
-   Displays a pre-populated, scrollable list of wedding-related tasks.
-   Users can **add** new tasks.
-   Users can **edit** existing tasks via a long-press action.
-   Users can **mark tasks as complete** by tapping on them, which visually strikes through the text.

#### 3. Hotel / Venue Listing
-   Shows a list of 5-10 dummy wedding venues with details (Name, Location, Price, Capacity).
-   Users can **filter** the list in real-time by:
    -   **Budget** (Maximum Price)
    -   **Capacity** (Minimum Guests)

#### 4. UI & Creativity
-   A clean, modern, and wedding-themed design.
-   Uses a soft, elegant color palette (e.g., `#d19f88`).
-   Consistent styling for components across different screens.
-   Smooth screen transitions provided by React Navigation.

#### 5. Bonus Features Implemented
-   **Budget Calculator:** Allows users to enter a total wedding budget and see a recommended percentage-based split for key categories like venue, catering, and décor.
-   **Guest List Management:** Users can add guest names and update their RSVP status ("Attending", "Not Attending", "Pending") using a modern, button-based UI.

## 🚀 Technology Stack

-   **Framework:** React Native
-   **Navigation:** React Navigation (Stack Navigator)
-   **Local Storage:** AsyncStorage
-   **Language:** JavaScript (ES6+)

## 🛠️ Setup and Installation

To run this project locally, please follow these steps:

**Prerequisites:**
-   Node.js and npm
-   React Native CLI (`npx react-native --version`)
-   Android Studio (for Android) or Xcode (for iOS)

**1. Clone the repository:**
```bash
git clone https://github.com/your-username/WeddingPlannerApp.git
cd WeddingPlannerApp
```

**2. Install dependencies:**
```bash
npm install
```

**3. Install iOS Pods (for iOS only):**
```bash
cd ios && pod install && cd ..
```

**4. Run the application:**

*   **For Android:**
    ```bash
    npx react-native run-android
    ```

*   **For iOS:**
    ```bash
    npx react-native run-ios
    ```

## 📂 Folder Structure

The project maintains a clean and organized folder structure for scalability and maintainability.

```
WeddingPlannerApp/
├── src/
│   ├── screens/         # Contains all the app screens (e.g., Login, Home)
│   ├── components/      # Reusable components (e.g., CustomButton)
│   └── data/            # Static data for the app (venues, checklist)
└── App.js               # The main entry point with navigation setup
```