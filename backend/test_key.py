import os
import sys
from dotenv import load_dotenv
import google.generativeai as genai

# Redirect stdout and stderr to a file
log_file = open("test_key.log", "w", encoding="utf-8")
sys.stdout = log_file
sys.stderr = log_file

print(f"google-generativeai version: {genai.__version__}")

load_dotenv()
api_key = os.getenv("GEMINI_API_KEY")

print(f"Current Working Directory: {os.getcwd()}")

if not api_key:
    print("❌ UNABLE TO LOAD API KEY")
else:
    # Print first/last 4 chars to verify key loading without exposing full key
    print(f"✅ LOADED API KEY: {api_key[:4]}...{api_key[-4:]}")

try:
    genai.configure(api_key=api_key)
    print("Listing available models...")
    for m in genai.list_models():
        if 'generateContent' in m.supported_generation_methods:
            print(f"- {m.name}")
    
    # Use a well-known model name
    model = genai.GenerativeModel("gemini-1.5-flash")
    response = model.generate_content("Hello")
    print("✅ API TEST SUCCESSFUL")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"❌ API TEST FAILED: {str(e)}")

log_file.close()
