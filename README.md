# KDPBrief-AI

An AI-powered tool for generating Kindle Direct Publishing (KDP) book briefs.

## Overview

KDPBrief-AI helps authors and publishers create detailed book briefs for Kindle Direct Publishing by leveraging AI to generate compelling descriptions, metadata, keywords, and marketing copy.

## Features

- Generate KDP book descriptions
- Suggest relevant keywords and categories
- Create compelling book titles and subtitles
- Generate back cover copy
- Produce author bios

## Getting Started

### Prerequisites

- Python 3.10+
- An Anthropic API key

### Installation

```bash
git clone https://github.com/ElJeffe94/KDPBrief-AI.git
cd KDPBrief-AI
pip install -r requirements.txt
```

### Configuration

Copy the example environment file and add your API key:

```bash
cp .env.example .env
```

Edit `.env` and set your `ANTHROPIC_API_KEY`.

### Usage

```bash
python main.py
```

## Project Structure

```
KDPBrief-AI/
├── main.py          # Entry point
├── requirements.txt # Python dependencies
├── .env.example     # Example environment variables
└── README.md        # This file
```

## License

MIT
