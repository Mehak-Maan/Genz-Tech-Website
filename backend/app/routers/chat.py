from fastapi import APIRouter, HTTPException, Request, status
from app.schemas import ChatRequest, ChatResponse
from app.services.llm import generate_chat_reply
from app.services.ratelimit import RateLimiter

router = APIRouter(prefix="/api", tags=["chat"])
chat_limiter = RateLimiter(max_requests=20, window_seconds=60)


@router.post("/chat", response_model=ChatResponse)
def chat(payload: ChatRequest, request: Request) -> ChatResponse:
    client_ip = request.client.host if request.client else "unknown"
    if not chat_limiter.allow(client_ip):
        raise HTTPException(
            status_code=status.HTTP_429_TOO_MANY_REQUESTS,
            detail="Too many messages. Slow down a sec!",
        )

    reply = generate_chat_reply(payload.message.strip(), payload.history)
    return ChatResponse(reply=reply)
