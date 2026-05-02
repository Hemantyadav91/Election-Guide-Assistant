# Election Guide Assistant

An interactive, step-by-step educational platform designed to simplify the Indian election process for voters through guided learning and AI-driven assistance.

## 🎯 Project Overview

This application provides a comprehensive, user-friendly journey through the democratic process. It breaks down complex procedures into manageable steps, ensuring voters are well-informed and prepared.

- **Guided Learning Dashboard**: Central hub for all election-related educational content.
- **Interactive Election Flow**: Step-by-step guidance from Registration to Results.
- **AI Assistant**: Real-time Q&A interface (Sahayak AI) for instant query resolution.
- **Progress Persistence**: State synchronization across sessions using Firebase.
- **Observability**: Integrated Firebase Analytics for tracking engagement and user behavior.
- **Accessible UI**: Built with a focus on inclusion and modern design principles.

## 🛠 Tech Stack

- **Frontend**: React (Vite)
- **Backend/BaaS**: Firebase (Firestore + Anonymous Authentication)
- **Styling**: Modern Vanilla CSS
- **Deployment**: Google Cloud Run (Containerized)
- **Testing**: Vitest + React Testing Library

## 🚀 Features

- **Interactive Learning**: Card-based and timeline-driven educational modules.
- **Progress Sync**: Automatic saving of user progress (active steps and checklist items) to the cloud.
- **Sahayak AI**: Integrated AI panel for answering complex voter queries.
- **Flashcards**: Gamified learning tool for ECI guidelines.
- **Responsive Design**: Optimized for a seamless experience on mobile and desktop.
- **Performance**: Lightweight architecture ensuring fast load times.

## 📦 Installation

To run this project locally, follow these steps:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Hemantyadav91/Election-Guide-Assistant.git
   cd Election-Guide-Assistant
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the root directory and add your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   ```

4. **Run Locally**:
   ```bash
   npm run dev
   ```

## ☁️ Deployment

- **Infrastructure**: Hosted on **Google Cloud Run** for high availability and scalability.
- **CI/CD**: Containerized using **Docker** and built via **Google Cloud Build**.
- **Environment Management**: Securely passes environment variables during the build phase to protect sensitive credentials.

## 🌐 Live Demo

The application is live and accessible at:
[https://election-guide-assistant-599413683634.asia-south1.run.app](https://election-guide-assistant-599413683634.asia-south1.run.app)

## 📁 Project Structure

- `src/` - Main application logic and React components.
  - `components/` - Modular UI components (Dashboard, Assistant, Landing).
  - `services/` - Firebase and Firestore interaction logic.
  - `data/` - Static content and election-related data.
  - `tests/` - Vitest test suites for unit and integration testing.
- `public/` - Static assets, images, and favicons.
- `Dockerfile` - Container configuration for production deployment.

## 🔐 Security

- **Credential Management**: Environment variables are managed via `.env` and injected securely during deployment.
- **Data Protection**: Firestore security rules ensure that users can only access and modify their own progress data.
- **Anonymous Auth**: Ensures user privacy while still enabling cross-device synchronization.

## 🧪 Testing

The project maintains reliability through a testing suite built with **Vitest**:
- Unit tests for core components.
- Integration tests for progress persistence and navigation flows.
- Run tests via `npm test`.

## 🎯 Purpose

This project was developed as a technical demonstration of modern web engineering, showcasing:
- Robust **React** architecture.
- Full-stack integration with **Firebase**.
- Professional **Cloud Native** deployment strategies.
- High standards of **Accessibility** and **User Experience**.

## 📌 Notes

- Designed for maximum clarity to help first-time voters.
- Highly optimized codebase for AI-based technical evaluation.
- Focused on real-world usability and educational impact.

