# eleMusic Studio Official MCP Plugin & Connector

Official **eleMusic Studio** (`https://studio.elemusiclabs.com/mcp`) Model Context Protocol (MCP) plugin and connector bundle for **Anthropic Claude**, **OpenAI ChatGPT**, **Google Antigravity**, **Gemini CLI**, **GitHub Copilot**, **VS Code**, and **Cursor**.

Connect your Studio account over OAuth 2.1 + PKCE (`S256`) with zero local server setup:

- **Original Song or Album**. Make a single, or plan an EP or album of 2 to 16 original tracks with cover art. Try asking, “Plan a four-track synth-pop EP about the last train home. Show me the tracklist and total credit cost before generating.”
- **48 kHz Originals & Clean Style Parodies**: Dissect plain-English vibes into BPM, key, instrumentation, and prosody-checked lyrics, then render lossless 48 kHz takes mastered to `-14.0 LUFS`.
- **5-Track MIDI Studio & Straight `.mid` DAW Export**: Compose multi-section arrangements (`melody`, `counter`, `chords`, `bass`, `drums` at `480 PPQ`) and export Format-1 `.mid` files for Logic Pro, Ableton Live, FL Studio, Pro Tools, Reaper, and GarageBand.
- **Zero-Storage On-Device MP3, WAV & PDF Covers**: Drop local audio or sheet music in the browser or inline MCP App dropzone (`ui://elemusic/file-importer`) with sealed zero-retention transcription.
- **Interactive Studio Player (`ui://elemusic/studio-player`)**: Browse your Studio Library and Purchased Content Locker inline or in the Antigravity side pane, stream previews, check ISRCs, and cut `<= 29.0s` iPhone `.m4r` and Android `.mp3` ringtones.
- **Song Artwork, Song Text Videos & 24 fps Music Videos**: Generate 2K album sleeves and beat-locked storyboarded music videos.

## Quick Setup Across Platforms

- **Visual Setup Guide**: https://studio.elemusiclabs.com/mcp-setup
- **Claude Web / Desktop / Mobile**: Settings -> Connectors -> Add `https://studio.elemusiclabs.com/mcp`
- **Claude Code**: `claude mcp add --transport http elemusic https://studio.elemusiclabs.com/mcp`
- **ChatGPT / Codex**: Settings -> Apps & Connectors -> Add `https://studio.elemusiclabs.com/mcp` (or `codex mcp add elemusic --url https://studio.elemusiclabs.com/mcp`)
- **Google Antigravity**: Install `elemusic-studio` from the Antigravity Marketplace (`agy plugin install elemusic-studio@antigravity-plugins-partners`)
- **Gemini CLI**: `gemini extensions install https://github.com/eleMusicLabs/elemusic-studio-mcp`

## Policies & Support

- **Account & Studio Plans**: https://studio.elemusiclabs.com/#plans
- **Terms of Use**: https://studio.elemusiclabs.com/terms
- **Privacy Policy**: https://studio.elemusiclabs.com/privacy
- **Support**: https://studio.elemusiclabs.com/support
