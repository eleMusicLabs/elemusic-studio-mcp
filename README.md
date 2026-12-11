# eleMusic Create: Official Remote MCP Server & Connector (`com.elemusiclabs/mcp`)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25079226.svg)](https://doi.org/10.5281/zenodo.25079226)
[![npm @elemusic/mcp](https://img.shields.io/npm/v/%40elemusic%2Fmcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@elemusic/mcp)
[![Glama Verified MCP](https://img.shields.io/badge/Glama-Verified_Connector-0f766e?style=flat-square)](https://glama.ai/mcp/connectors/com.elemusiclabs/mcp)

Official **eleMusic Create** (`https://create.elemusiclabs.com/mcp`) Model Context Protocol (MCP) plugin and connector bundle by **eleMusic Inc.** for **Anthropic Claude**, **OpenAI ChatGPT**, **Google Antigravity**, **Google Gemini CLI**, **Microsoft Copilot**, **VS Code**, and **Cursor**.

[![MCP Endpoint](https://img.shields.io/badge/Remote_MCP-create.elemusiclabs.com%2Fmcp-a94027?style=flat-square)](https://create.elemusiclabs.com/mcp-setup)
[![Free MIDI Studio](https://img.shields.io/badge/Free_MIDI_Studio-elemusic.studio-2563eb?style=flat-square)](https://elemusic.studio)
[![eleMusic.fm](https://img.shields.io/badge/Stream_Originals-elemusic.fm-1e2420?style=flat-square)](https://elemusic.fm)
[![License: MIT](https://img.shields.io/badge/Connector_License-MIT-16a34a?style=flat-square)](LICENSE)

Connect your **eleMusic Create** account over **OAuth 2.1 + PKCE (`S256`)** Streamable HTTP with zero local server installation or static API keys:

- **Original Song or 2 to 16-Track Album**: Make a single, or plan a cohesive EP or album of 2 to 16 original tracks with included 2K square cover art (`elemusic_create_track`, `elemusic_create_album`). Try asking: *"Plan a four-track synth-pop EP about the last train home. Show me the tracklist and total credit cost before generating."*
- **48 kHz Masters, Brand Jingles & Clean Style Parodies**: Dissect plain-English briefs into exact `44-208 BPM`, key, instrumentation, and prosody-checked lyrics (`elemusic_dissect_style`, `elemusic_craft_lyrics`, `elemusic_plan_style_parody`), then render 48 kHz studio takes mastered to `-14.0 LUFS` (`elemusic_master_take` at `0` credits).
- **5-Track 480 PPQ DAW MIDI Export (`.mid`)**: Compose multi-section symbolic arrangements (`melody`, `counter`, `chords`, `bass`, `drums` at `480 PPQ`) and export Format-1 `.mid` files (`elemusic_compose_midi_studio`, `elemusic_export_midi`) ready for Logic Pro, Ableton Live, FL Studio, Pro Tools, Reaper, and GarageBand.
- **On-Device Sheet Music (Scanned PDF / Photo OMR), MIDI & Audio Import**: Drop local sheet-music PDFs, photos, MusicXML, MIDI, or voice memos in the browser or inline MCP App dropzone (`ui://elemusic/file-importer`) to arrange your own composition or screen cover songs (`elemusic_cover_adherence_lookup`).
- **Interactive Player & Custom Ringtones (`.m4r` / `.mp3`)**: Browse your Library inline (`ui://elemusic/studio-player`), verify `elemusic-provenance/1` SHA-256 receipts (`elemusic_verify_provenance`), and cut `<= 29.0s` iPhone `.m4r` and Android `.mp3` ringtones (`elemusic_unlock_and_download`).
- **2K Song Artwork & 24 fps Music Videos**: Generate release artwork and beat-locked storyboarded 24 fps music videos with single-shot re-rolls (`elemusic_plan_music_video`, `elemusic_create_media`, `elemusic_reroll_music_video_shot`).
- **Mandatory Human-in-the-Loop Spend Gate**: Every billable MCP action quotes exact Create Credits via `elemusic_estimate_credits` and refuses to spend credits unless `confirm_credit_spend=true` is explicitly approved by the user.

---

## 1-Minute Setup Across AI Assistants & IDEs

- **Visual Setup Guide**: [https://create.elemusiclabs.com/mcp-setup](https://create.elemusiclabs.com/mcp-setup)
- **Full 33-Tool Reference**: [https://elemusiclabs.com/mcp/](https://elemusiclabs.com/mcp/)
- **Registry Manifest**: [https://create.elemusiclabs.com/.well-known/mcp.json](https://create.elemusiclabs.com/.well-known/mcp.json)

### Anthropic Claude (Web, Desktop, iOS & Android)
Open **Settings -> Connectors -> Add custom connector**, name it **eleMusic Create**, and paste:
```text
https://create.elemusiclabs.com/mcp
```

### Claude Code CLI
```bash
claude mcp add --transport http elemusic https://create.elemusiclabs.com/mcp
```

### OpenAI ChatGPT & Codex CLI
Open **Settings -> Apps & Connectors -> Create** and enter `https://create.elemusiclabs.com/mcp` with `OAuth`, or via Codex CLI:
```bash
codex mcp add elemusic --url https://create.elemusiclabs.com/mcp
```

### Google Gemini CLI & Antigravity
```bash
gemini mcp add --transport http elemusic https://create.elemusiclabs.com/mcp
# Or install the full Gemini extension bundle:
gemini extensions install https://github.com/eleMusicLabs/elemusic-studio-mcp
```

### VS Code, Cursor & Standard `mcp.json`
```json
{
  "mcpServers": {
    "elemusic": {
      "type": "http",
      "url": "https://create.elemusiclabs.com/mcp"
    }
  }
}
```
*(Legacy connector URL `https://studio.elemusiclabs.com/mcp` also remains supported for existing integrations.)*

---

## The eleMusic Inc. Ecosystem

| Surface | URL | Summary |
|---|---|---|
| **eleMusic Labs & Create Waitlist** | [https://elemusiclabs.com](https://elemusiclabs.com) | Research division, Create early-access waitlist, and technical guides |
| **eleMusic Create & Remote MCP** | [https://create.elemusiclabs.com/login](https://create.elemusiclabs.com/login) | Multi-track original songs, 2 to 16-track albums, sheet-music/audio arrangements, and 33-tool OAuth 2.1 MCP |
| **eleMusic Free MIDI Studio** | [https://elemusic.studio](https://elemusic.studio) | Free, open-source MIT browser MIDI workstation, VexFlow grand staff, and scanned-PDF OMR ([source](https://github.com/eleMusicLabs/eleMusic-free-midi-studio)) |
| **eleMusic.fm & Public OpenAPI** | [https://elemusic.fm](https://elemusic.fm) | Free public & commercial-venue streaming library, 24/7 genre radio, and zero-key [OpenAPI 3.1](https://elemusic.fm/developers) |

## Policies, Provenance & Official Profiles

- **Terms of Use**: [https://create.elemusiclabs.com/terms](https://create.elemusiclabs.com/terms)
- **Privacy Policy**: [https://create.elemusiclabs.com/privacy](https://create.elemusiclabs.com/privacy)
- **AI Transparency & Free Provenance Verifier**: [https://elemusiclabs.com/ai-transparency/#verify](https://elemusiclabs.com/ai-transparency/#verify)
- **Support**: [https://create.elemusiclabs.com/support](https://create.elemusiclabs.com/support)
- **Official Profiles**: [LinkedIn](https://www.linkedin.com/company/elemusic) · [GitHub (`@eleMusicLabs`)](https://github.com/eleMusicLabs) · [Hugging Face (`@elemusic`)](https://huggingface.co/elemusic) · [YouTube (`@elemusiclabs`)](https://www.youtube.com/@elemusiclabs)
