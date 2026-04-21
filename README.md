# NutriFlow - Smart Health Assistant

NutriFlow is a high-fidelity, AI-powered health and nutrition assistant built for the Google Antigravity Hackathon. It leverages Gemini 2.5 Flash to provide personalized, context-aware meal recommendations and health insights.

## Chosen Vertical
**Health & Wellness Persona:** NutriGuide AI
A professional, empathetic, and scientifically-grounded nutrition assistant that helps users make better food choices based on their real-time context (mood, budget, hunger, activity level).

## Approach and Logic
1.  **Dynamic Decision Engine**: Uses Gemini 2.5 Flash to analyze multiple user data points simultaneously (Time of Day, Hunger, Mood, Activity, Goal, Budget, Diet).
2.  **Contextual Awareness**: Unlike static meal plans, NutriFlow adapts to how the user feels *right now*.
3.  **Real-world Usability**: Integrated recipe search and health benefit explanations for every recommendation.
4.  **Premium UI**: Built with React, Tailwind CSS, and Vite for a smooth, high-performance experience.

## How it Works
1.  **Onboarding**: User provides their current state via an intuitive sci-fi themed dashboard.
2.  **Analysis**: The data is sent to the Gemini 2.5 Flash model with a specialized prompt to generate structured JSON recommendations.
3.  **Insights**: Users receive a "NutriScore", a detailed explanation, and relevant recipes.
4.  **Analytics**: Tracks nutritional trends and goals over time (stored in Firebase).

## Google Services Integrated
- **Gemini 2.5 Flash**: Core AI logic for recommendation generation and recipe searching.
- **Firebase Firestore**: Persistent storage for user profiles and health history.
- **Firebase Auth**: Secure user authentication.
- **Google Cloud Run**: Scalable deployment for the web application.

## Assumptions Made
- Users have a basic understanding of their activity levels and nutritional goals.
- The Gemini 2.5 Flash model is accessible via the provided API key in the `.env` file.
- The application is intended for mobile and desktop use (fully responsive).

## Deployment
Deployed on Google Cloud Run: [Insert URL here]
GitHub Repository: [Insert URL here]
