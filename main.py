import os
import anthropic
from dotenv import load_dotenv

load_dotenv()


def generate_kdp_brief(
    title: str,
    genre: str,
    synopsis: str,
) -> dict:
    """Generate a KDP book brief using Claude."""
    client = anthropic.Anthropic(api_key=os.environ.get("ANTHROPIC_API_KEY"))

    prompt = f"""You are a KDP publishing expert. Generate a complete book brief for Kindle Direct Publishing.

Book Title: {title}
Genre: {genre}
Synopsis: {synopsis}

Please provide:
1. A compelling book description (400-600 words) optimized for Amazon KDP
2. 7 relevant keywords/phrases for KDP metadata
3. 2 recommended KDP categories
4. A short tagline (under 20 words)
5. Back cover copy (150-200 words)

Format your response as structured sections with clear headings."""

    message = client.messages.create(
        model="claude-opus-4-6",
        max_tokens=2048,
        messages=[{"role": "user", "content": prompt}],
    )

    return {
        "title": title,
        "genre": genre,
        "brief": message.content[0].text,
    }


def main():
    print("KDPBrief-AI - Kindle Direct Publishing Brief Generator")
    print("=" * 55)

    title = input("Enter book title: ").strip()
    genre = input("Enter book genre: ").strip()
    synopsis = input("Enter a brief synopsis: ").strip()

    if not title or not genre or not synopsis:
        print("Error: All fields are required.")
        return

    print("\nGenerating your KDP brief...\n")
    result = generate_kdp_brief(title, genre, synopsis)

    print(f"Brief for: {result['title']}")
    print("-" * 40)
    print(result["brief"])


if __name__ == "__main__":
    main()
