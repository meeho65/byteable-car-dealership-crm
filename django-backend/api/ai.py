import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

def generate_vehicle_description(make: str, model: str, year: int, price) -> str:
    prompt = f"""
Write 1–2 sentences for a car sales record.
Car: {year} {make} {model}
Price: ${price}
Tone: professional, dealership CRM.
No emojis. No bullet points. Max 2 sentences.
"""

    r = client.responses.create(
        model="gpt-5.2",
        input=prompt
    )
    return (r.output_text or "").strip()
