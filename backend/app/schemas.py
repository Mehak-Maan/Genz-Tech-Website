from pydantic import BaseModel, Field


class ContactRequest(BaseModel):
    name: str = Field(..., max_length=120)
    email: str = Field(..., max_length=254)
    types: list[str] = Field(default_factory=list, max_length=7)
    message: str = Field(..., max_length=4000)


class ContactResponse(BaseModel):
    ok: bool
    id: int | None = None
    errors: dict[str, str] | None = None


class ChatTurn(BaseModel):
    role: str = Field(..., pattern="^(user|assistant)$")
    content: str = Field(..., max_length=1000)


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=500)
    history: list[ChatTurn] = Field(default_factory=list, max_length=10)


class ChatResponse(BaseModel):
    reply: str
