# Magyar Mester 🇭🇺

Welcome to **Magyar Mester** (Hungarian Master). This is a professional-grade mobile application focused on mastering advanced Hungarian grammar, specifically suffix mechanics and spaced repetition (SRS).

## Mission Brief
This project serves a dual purpose:
1. Provide a zero-friction, highly polished mobile app to learn the most difficult aspects of Hungarian.
2. Serve as a technical "Proof of Work" (PoW) for advanced Mobile CI/CD pipelines, specifically tailored for demonstration at Bitrise.

## Architecture
- **Framework:** React Native (Expo)
- **Language:** TypeScript
- **Platforms:** iOS & Android
- **CI/CD:** Bitrise

## Project Structure
- `docs/` - Contains architectural and CI/CD planning documents.
- `app/` - Expo Router file-based routing.
- `components/` - Reusable UI components.
- `constants/` - Theme, Colors, and Global constants.
- `assets/` - Images, Fonts, and localized assets.

## Getting Started

### Prerequisites
1. Node.js (v18+)
2. Yarn or NPM
3. Expo Go App on your iOS/Android device (for zero-friction testing).

### Running Locally
```bash
# Install dependencies
npm install

# Start the Expo development server
npm start
```
Scan the QR code generated in the terminal using the Expo Go app on your phone, or press `i` to open an iOS simulator, or `a` for Android emulator.

## CI/CD Strategy
Our Bitrise CI/CD pipeline ensures this project maintains enterprise standards:
- **PR Checks:** Linter, Unit Tests.
- **Deployments:** Automated build and distribution to TestFlight and Firebase App Distribution upon merge to `main`.
