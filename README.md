# 📱 User Authentication App

A simple React Native authentication app built using **React Context API** to manage global authentication state.  
This project demonstrates login & signup flows, form validation, navigation, and persistent state handling.

## 🚀 Tech Stack

- React Native (Expo)
- TypeScript
- React Navigation
- Context API (State Management)
- AsyncStorage (Persistence)
- Expo Vector Icons
- Expo Google Fonts (Inter)

## ✨ Features

### 🔐 Authentication

- Login with existing users
- Signup new users
- Logout functionality
- Persistent login state (AsyncStorage)

### 👤 User Handling

- Preloaded mock users (JSON)
- Dynamic users stored locally
- Authentication checks across multiple data sources

### ✅ Form Validation

- Name: minimum 2 characters
- Email: valid format
- Password rules:
  - Minimum 6 characters
  - Must include uppercase, lowercase, number, and special character (!@#$%^&\*)
- Confirm password validation

### 🎨 UI & UX

- Clean and modern UI
- Gradient background
- Custom reusable components (Input, Button, Container)
- Loading states for async actions
- Password visibility toggle
- Friendly and intuitive copywriting

## 📂 Project Structure

```
src/
  components/    # Reusable UI components
  context/       # Global state (AuthContext)
  navigation/    # App navigation setup
  screens/       # App screens (Login, Signup, Home)
  theme/         # Colors & spacing system
  utils/         # Validation & helper functions
  data/          # Mock data (users)
```

## 📸 Screenshots

### Login Screen

<img width="353" height="723" alt="image" src="https://github.com/user-attachments/assets/34308ad8-482f-4a6d-a9fd-372dab7ed193" />

### Signup Screen

<img width="353" height="723" alt="image" src="https://github.com/user-attachments/assets/a9b087e4-b17c-4d15-a6e3-9f5e69d666bb" />

### Home Screen

<img width="353" height="723" alt="image" src="https://github.com/user-attachments/assets/5d1f42c0-a4d6-4750-9246-a666e7ce9cbc" />

## ▶️ How to Run

```bash
npm install
npx expo start
```

## 🎯 What I Focused On

- Clean and maintainable code structure
- Reusable components
- Proper form validation
- User experience (UX) improvements
- Simulating real-world authentication flow

## 🧠 Notes

- This app uses AsyncStorage for persistence and mock authentication.
- Passwords are stored locally for demonstration purposes only.

```
In real-world applications, authentication should be handled securely via backend services with proper encryption and hashing.
```
