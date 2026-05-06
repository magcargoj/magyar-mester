# Magyar Mester - Architecture & Engineering Plan

## 1. Project Overview
**Magyar Mester** is a professional-grade mobile application designed for advanced Hungarian language acquisition. It bridges the gap left by standard platforms (e.g., Duolingo) by focusing heavily on suffix mechanics, cases, and spaced repetition (SRS).

Simultaneously, this project serves as a **"Proof of Work" (PoW)** for demonstrating advanced Mobile CI/CD capabilities on Bitrise, targeting a Solutions Architect or Senior Developer role.

## 2. Technology Stack
- **Framework:** React Native with Expo (Platform-agnostic for iOS and Android).
- **Language:** TypeScript.
- **Routing:** Expo Router (File-based navigation).
- **Styling:** NativeWind (Tailwind CSS for React Native) or StyleSheet API.
- **State Management:** React Context / Zustand (If needed for SRS state).
- **CI/CD:** Bitrise.

## 3. Core Features
1. **The Suffix Sandbox:** Interactive UI to test root words and observe suffix transformations (e.g., vowel harmony).
2. **SRS "Strikes":** Daily targeted drills for vocabulary and grammar rules based on spaced repetition.
3. **Cross-Platform Delivery:** Capable of running natively on iOS (via Expo Go / TestFlight) and Android (APK/AAB).

## 4. Bitrise CI/CD Pipeline ("Forensic Sentinel")
### A. Pull Request Workflow (Quality Gates)
- Triggers on PR creation/update against `main`.
- **Steps:**
  1. Git Clone.
  2. Install Node/Yarn/NPM dependencies.
  3. Run Linter (ESLint) and Prettier.
  4. Run Unit Tests (Jest).
  5. Report status back to GitHub.

### B. Release Workflow (Deployment)
- Triggers on push to `main`.
- **Steps:**
  1. Git Clone.
  2. Install dependencies.
  3. Version bump (Patch).
  4. Build Android (EAS / Bitrise build step for Android).
  5. Build iOS (EAS / Bitrise build step for iOS).
  6. Deploy to Firebase App Distribution / Apple TestFlight.
  7. Slack/Discord Notification with install links.

## 5. Development Phases
- **Phase 1: Foundation (Current)** - Scaffolding, architecture documentation, directory structure.
- **Phase 2: Core Engineering** - Expo setup, UI design system, navigation (Tabs).
- **Phase 3: Feature Implementation** - SRS Logic, Suffix Sandbox, Data models.
- **Phase 4: CI/CD Integration** - Writing `bitrise.yml`, setting up Bitrise workflows, secrets, and deployment.
