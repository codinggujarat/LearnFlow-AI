import os
import asyncio
import random
import google.generativeai as genai
from dotenv import load_dotenv
from pathlib import Path

# Robustly load .env from backend root
env_path = Path(__file__).resolve().parent.parent / '.env'
load_dotenv(dotenv_path=env_path)

api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    # Try loading from default location if specific path failed
    load_dotenv()
    api_key = os.getenv("GEMINI_API_KEY")

if not api_key:
    print("❌ CRITICAL ERROR: GEMINI_API_KEY not found. AI features will fail.")
else:
    print(f"✅ AI Service: API Key loaded ({api_key[:4]}...)")

genai.configure(api_key=api_key)

class AIService:
    @staticmethod
    async def _retry_with_backoff(func, *args, max_retries=3, initial_delay=1, **kwargs):
        """Helper to retry async functions with exponential backoff."""
        delay = initial_delay
        last_exception = None
        
        for attempt in range(max_retries):
            try:
                return await func(*args, **kwargs)
            except Exception as e:
                last_exception = e
                # Check for rate limit or quota strings in the error
                error_str = str(e).lower()
                if "429" in error_str or "quota" in error_str or "resource exhausted" in error_str:
                    print(f"⚠️ Gemini Rate Limit hit. Retrying in {delay}s... (Attempt {attempt + 1}/{max_retries})")
                    await asyncio.sleep(delay)
                    delay *= 2  # Exponential backoff
                    delay += random.uniform(0, 1) # Add jitter
                else:
                    # If it's not a rate limit, maybe standard connection error, retry once or twice?
                    # For now, let's retry all exceptions for robustness in this demo
                    print(f"⚠️ Gemini API Error: {e}. Retrying in {delay}s...")
                    await asyncio.sleep(delay)
                    delay *= 1.5
        
        raise last_exception

    @staticmethod
    async def get_explanation(text: str, context: str = ""):
        try:
            model = genai.GenerativeModel("gemini-2.0-flash")
            
            prompt = f"""
            You are LearnFlow AI, an expert technical assistant.
            Provide a clear, concise, and structured explanation for the following technical concept or question.
            Use Markdown formatting for better readability.
            
            Question/Concept: {text}
            Additional Context: {context}
            """
            
            # Wrap the generation call
            async def call_api():
                response = await model.generate_content_async(prompt)
                return response.text

            return await AIService._retry_with_backoff(call_api)
            
        except Exception as e:
            print(f"❌ AI Service Failed after retries: {e}")
            return "I'm currently experiencing high traffic. Please try again in moments."

    @staticmethod
    async def generate_code_documentation(code: str):
        try:
            model = genai.GenerativeModel("gemini-2.0-flash")
            
            prompt = f"""
            Analyze the following code and generate comprehensive documentation.
            Include:
            1. Brief overview of what the code does.
            2. Explanation of key functions and parameters.
            3. Usage examples if applicable.
            4. Potential improvements or security considerations.

            Code:
            ```{code}```
            """
            
            async def call_api():
                response = await model.generate_content_async(prompt)
                return response.text

            return await AIService._retry_with_backoff(call_api)
            
        except Exception as e:
            print(f"❌ AI Service Docs Failed: {e}")
            return "Documentation generation failed due to high load. Please try again."

    @staticmethod
    async def get_recommendations(user_profile: str):
        try:
            model = genai.GenerativeModel("gemini-2.0-flash-lite-001")
            
            prompt = f"""
            Based on the following user profile, suggest 3 highly relevant technical learning tracks.
            Each track should have a title, short description, and estimated number of lessons.
            
            User Profile:
            {user_profile}

            Return your response as a valid JSON array of objects with the following keys:
            - title (string)
            - desc (string)
            - lessons (integer)

            Return ONLY the raw JSON array. Do not include any markdown formatting or explanations.
            """
            
            response = await model.generate_content_async(prompt)
            text = response.text.strip()
            
            # Robust JSON extraction
            import re
            json_match = re.search(r'\[.*\]', text, re.DOTALL)
            if json_match:
                return json_match.group(0)
            
            return text if text.startswith("[") else "[]"
        except Exception as e:
            print(f"Error getting recommendations: {str(e)}")
            # Fallback mock data
            import random
            import json
            
            mock_options = [
                {"title": "Python for Data Science", "desc": "Master Python libraries like Pandas and NumPy for data analysis.", "lessons": 12},
                {"title": "Advanced React Patterns", "desc": "Deep dive into hooks, context, and performance optimization.", "lessons": 8},
                {"title": "System Design Fundamentals", "desc": "Learn how to design scalable and distributed systems.", "lessons": 15},
                {"title": "Docker & Kubernetes", "desc": "Containerize your apps and orchestrate them for production.", "lessons": 10},
                {"title": "Machine Learning Basics", "desc": "Understand algorithms, models, and training data fundamentals.", "lessons": 14},
                {"title": "GraphQL API Development", "desc": "Build flexible and efficient APIs with GraphQL and Apollo.", "lessons": 9},
                {"title": "Cybersecurity Essentials", "desc": "Protect your applications from common web vulnerabilities.", "lessons": 11},
                {"title": "Next.js Mastery", "desc": "Build server-side rendered React applications with Next.js.", "lessons": 13}
            ]
            
            # Select 3 random tracks
            fallback_recs = random.sample(mock_options, 3)
            return json.dumps(fallback_recs)
