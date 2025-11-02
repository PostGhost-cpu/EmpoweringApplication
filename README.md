# Empowering the Nation — Mobile App (React Native)

This repository contains the cross-platform mobile application for Empowering the Nation. The app mirrors the website’s core flows and provides additional mobile-specific features (push notifications, touch-friendly navigation, progress tracking). It is intended as a production-ready prototype built with the React Native CLI.

## Project overview

This React Native app enables two primary user roles within one application:
+ Applicants — browse courses, get a real-time fee quote, and submit an application.

The app is designed for South African users and focuses on accessibility, low-data usage, and an intuitive mobile-first UX.

## Features
+ Cross-platform (Android & iOS) React Native app
+ Applicant flows: course catalogue, quote calculator (real-time), application submission
+ Student flows: dashboard, modules, progress bar, e-shelf (YouTube embeds + news feed links), upcoming events
+ Role-based login (Applicant / Student) and distinct UIs per role
+ Interactive UI components: course cards, rounded containers, animated toasts, slide-in menu drawer
+ Offline-friendly behavior for previously downloaded resources (where applicable)
+ Simple form validation, accessibility-ready controls, and performance optimisations

## Tech stack & requirements
+ React Native (React Native CLI)
+ React Navigation for routing/drawer/tab navigation
+ Redux or Context API (state management) — see src/store
+ Axios / fetch for HTTP requests
+ Jest for unit testing
+ Android SDK & Xcode required for native builds

### Local development — recommended environment
  + Node.js (LTS, e.g., 18.x or later)
  + npm >= 8 or yarn >= 1.22
  + Java JDK 11+ (for Android builds)
  + Android Studio (with SDK & AVDS)
  + Xcode (macOS only; for iOS simulator / builds)
  + Watchman (macOS) — recommended for stability
