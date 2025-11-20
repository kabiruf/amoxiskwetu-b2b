# Project Blueprint

## Project Overview

This project is a web application built with React and Firebase. It provides user authentication (login and registration) and a dashboard for authenticated users. The dashboard includes sections for Profile, Settings, and Billing. The application is designed to be a single-page application (SPA) with client-side routing.

## Project Outline

### Technology Stack

*   **Frontend Framework:** React (using Vite)
*   **Routing:** `react-router-dom`
*   **Authentication:** Firebase Authentication with `react-firebase-hooks/auth`
*   **UI Component Library:** Mantine (`@mantine/core`)
*   **Styling:** Mantine's styling system and inline CSS.

### Features

*   **User Authentication:**
    *   User registration with email and password.
    *   User login with email and password.
    *   Protected routes that require authentication.
*   **Dashboard:**
    *   A main dashboard layout using Mantine's `AppShell`.
    *   A persistent sidebar for navigation.
    *   A header with the application title.
*   **Dashboard Sections:**
    *   **Profile:** A dedicated page for user profile information and logging out.
    *   **Settings:** A page for application or user settings.
    *   **Billing:** A page for billing and subscription information.

### Project Structure

*   `src/App.jsx`: The main application component that sets up routing.
*   `src/main.jsx`: The entry point of the React application.
*   `src/firebase.js`: Firebase configuration and initialization.
*   `src/pages/`: A directory containing all the application's components and pages:
    *   `LandingPage.jsx`: The application's home page.
    *   `LoginPage.jsx`: The user login page.
    *   `RegisterPage.jsx`: The user registration page.
    *   `DashboardPage.jsx`: The main container for the authenticated part of the app.
    *   `Sidebar.jsx`: The navigation sidebar for the dashboard.
    *   `Profile.jsx`, `Settings.jsx`, `Billing.jsx`: The different pages within the dashboard.
    *   `PrivateRoute.jsx`: A component to handle protected routes.

## Development History

**Date:** 2024-07-25

**Change:** Project Refactoring and Profile Page

**Summary:**

The project structure was refactored, and the Profile page was built. All React components were consolidated into the `src/pages` directory. The `Profile.jsx` component was updated to display user information and a "Log Out" button. All ESLint errors were resolved.

**Steps Taken:**

1.  Moved all components from `src/components` to `src/pages`.
2.  Updated all import paths in the affected files.
3.  Deleted the now-empty `src/components` directory.
4.  Updated `Profile.jsx` with logout functionality.
5.  Fixed ESLint configuration and all linting errors.

**Date:** 2024-07-25

**Change:** Build Settings Page

**Summary:**

The Settings page was built out with several placeholder settings. This included notification toggles and theme/language selection.

**Steps Taken:**

1.  Updated `Settings.jsx` to include `Switch` and `Select` components for various settings.
2.  Added descriptive text and dividers for better organization.
3.  Verified the page for linting errors.

**Date:** 2024-07-25

**Change:** Enhance Billing Page

**Summary:**

The Billing page was enhanced with a "Current Plan" section and a more detailed billing history table.

**Steps Taken:**

1.  Improved `Billing.jsx` by adding a `Card` component for the current plan.
2.  Used `Badge` to highlight the plan status.
3.  Added "Change Plan" and "Cancel Subscription" buttons.
4.  Verified the page for linting errors.

## Current Plan: Add Support Page

**Objective:** To create a new Support page with a contact form and FAQ section.

**Steps:**

1.  **Create `Support.jsx`:**
    *   Create a new file at `src/pages/Support.jsx`.
    *   Build a layout with a contact form and an FAQ section using Mantine components.
2.  **Update Routing:** Add a new route for the Support page in `src/App.jsx`.
3.  **Update Sidebar:** Add a new navigation link for "Support" in `src/pages/Sidebar.jsx`.
4.  **Verify:** Check for errors and ensure the new page and link appear correctly.
