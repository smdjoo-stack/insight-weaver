# Insight Weaver

AI-powered note analysis and insight generation for Obsidian.

## Features

- Analyze existing notes with AI engines (OpenAI, Anthropic, Gemini, Local LLM)
- Generate insights in various styles (Executive Briefing, Concept Map, Sermon Briefing, etc.)
- Automatically save insights to your Inbox folder
- Customizable analysis styles and engine settings

## Installation via BRAT

1. Install the [BRAT plugin](https://github.com/TfTHacker/obsidian42-brat) in Obsidian
2. Open BRAT settings
3. Add the GitHub repository URL: `https://github.com/YOUR_USERNAME/insight-weaver`
4. Click "Add Plugin" and enable it

## Manual Installation

1. Download the latest release
2. Extract to `.obsidian/plugins/insight-weaver/`
3. Reload Obsidian and enable the plugin

## Setup

1. Go to Settings > Insight Weaver
2. Configure your AI engine API keys
3. Set your Inbox path (default: 'Inbox')
4. Customize analysis styles if needed

## Usage

1. Right-click on a note in the file explorer
2. Select "Generate AI Insight"
3. Choose AI engine, analysis style, and depth
4. Click "Generate"

The insight will be saved to your Inbox folder with a link back to the source note.

## Development

```bash
npm install
npm run build
```

## License

MIT