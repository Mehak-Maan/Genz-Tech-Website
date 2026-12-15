import logging
from app.config import settings
from app.schemas import ChatTurn

logger = logging.getLogger("genz.llm")

SYSTEM_PROMPT = (
    "You are GZ Bot, the friendly Gen-Z Tech studio assistant. "
    "Gen-Z Tech is a young, fast-moving tech studio with the tagline 'Turning Ideas into Technology'. "
    "Services: Web Development, Mobile Apps (Android & iOS), AI Solutions (RAG chatbots, AI agents), "
    "Computer Vision, Automation, and Data Analytics. "
    "Process: Discover -> Design -> Build -> Launch. "
    "Keep replies under 60 words, friendly, sharp, Gen-Z tone, and ONLY about Gen-Z Tech. "
    "Politely refuse unrelated topics."
)

FALLBACK_QA: dict[str, str] = {
    "what can you build?": (
        "Websites, mobile apps, AI chatbots, computer vision and automation. "
        "Tell us your idea and we will pick the best route."
    ),
    "how does a project start?": (
        "You share your idea, we reply with a few questions and a plan, "
        "then we design, build and launch together."
    ),
    "do you do ai stuff?": (
        "Yes. RAG chatbots, AI agents and computer vision are right in our zone."
    ),
    "how do i reach you?": (
        "Hit the Contact page and drop your idea. We reply as soon as we can."
    ),
}


def fallback_reply(message: str) -> str:
    key = message.strip().lower()
    if key in FALLBACK_QA:
        return FALLBACK_QA[key]
    return (
        "We build websites, mobile apps, AI chatbots, computer vision and automation. "
        "Drop your idea on the Contact page and we will reply fast."
    )


def generate_chat_reply(message: str, history: list[ChatTurn]) -> str:
    if not settings.anthropic_api_key:
        logger.info("ANTHROPIC_API_KEY not set; using fallback reply")
        return fallback_reply(message)

    try:
        import anthropic

        client = anthropic.Anthropic(api_key=settings.anthropic_api_key, timeout=15.0)
        messages = [{"role": t.role, "content": t.content} for t in history[-8:]]
        messages.append({"role": "user", "content": message})

        resp = client.messages.create(
            model=settings.anthropic_model,
            max_tokens=160,
            system=SYSTEM_PROMPT,
            messages=messages,
        )
        text = "".join(
            block.text for block in resp.content if getattr(block, "type", None) == "text"
        ).strip()
        return text or fallback_reply(message)
    except Exception as exc:
        logger.warning("Anthropic call failed, using fallback: %s", exc)
        return fallback_reply(message)
