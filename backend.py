from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

from groq import Groq
import os
from dotenv import load_dotenv

load_dotenv()

client = Groq(api_key=os.getenv("GROQ_API_KEY"))

app = FastAPI()

# allow your HTML/JS to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

movie_data = {
    "title": "The Matrix",
    "genre": "Science Fiction",
    "pages": 136,
    "release_date": "2026-03-31",
    "director": "Lana Wachowski, Lilly Wachowski",
    "cast": [
        "Keanu Reeves",
        "Laurence Fishburne",
        "Carrie-Anne Moss"
    ],
    "rating": 8.7
}


messages = [
    {
        "role": "system",
        "content": f"""
You are a movie assistant.

Movie information:

{movie_data}

Only answer using this information and if asked in another topic , politely decline to answer and say you only know about movie data .
"""
    }
]


def generatemultipleinputs(messages,
                           max_tokens=100,
                           MODEL="llama-3.3-70b-versatile"):

    response = client.chat.completions.create(
        model=MODEL,
        messages=messages,
        max_tokens=max_tokens
    )

    return response.choices[0].message.content


class ChatRequest(BaseModel):
    message: str


@app.post("/chat")
def chat(request: ChatRequest):

    # Save user message
    messages.append({
        "role": "user",
        "content": request.message
    })

    # Ask Groq
    answer = generatemultipleinputs(messages)

    # Save assistant reply
    messages.append({
        "role": "assistant",
        "content": answer
    })

    return {
        "reply": answer
    }