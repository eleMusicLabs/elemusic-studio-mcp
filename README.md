# eleMusic Create: Official Remote MCP Server & Connector (`com.elemusiclabs/mcp`)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25079225.svg)](https://doi.org/10.5281/zenodo.25079225)
[![npm @elemusic/mcp](https://img.shields.io/npm/v/%40elemusic%2Fmcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@elemusic/mcp)
[![Glama Verified MCP](https://img.shields.io/badge/Glama-Verified_Connector-0f766e?style=flat-square)](https://glama.ai/mcp/connectors/com.elemusiclabs/mcp)

**eleMusic Create is live.** [Sign up or sign in with Google](https://create.elemusiclabs.com/login), then [connect an assistant](https://create.elemusiclabs.com/mcp-setup). You can use the hosted server directly. A connected assistant uses your Create account and the same credits as the web and mobile apps.

Turn a text prompt into editable multitrack MIDI and synchronized WAV stems with **eleMusic Create**. This official Model Context Protocol (MCP) connector from **eleMusic Inc.** works with Claude, ChatGPT, Codex, Gemini CLI, Antigravity, Microsoft Copilot, VS Code and Cursor.

[![MCP Endpoint](https://img.shields.io/badge/Remote_MCP-create.elemusiclabs.com%2Fmcp-a94027?style=flat-square)](https://create.elemusiclabs.com/mcp-setup)
[![Free MIDI Studio](https://img.shields.io/badge/Free_MIDI_Studio-elemusic.studio-2563eb?style=flat-square)](https://elemusic.studio)
[![eleMusic.fm](https://img.shields.io/badge/Stream_Originals-elemusic.fm-1e2420?style=flat-square)](https://elemusic.fm)
[![License: MIT](https://img.shields.io/badge/Connector_License-MIT-16a34a?style=flat-square)](LICENSE)

## How do I turn a prompt into MIDI and WAV stems?

[Listen to the five parts](https://create.elemusiclabs.com/midi-stems) or [connect your Create account](https://create.elemusiclabs.com/mcp-setup) and try this request.

> Write a 16-bar soul groove in D minor at 104 BPM. Let a flute answer a piano melody over electric piano chords, bass and drums. Save it as MIDI & Stems and send me the private link for the MIDI and WAV stems.

Open the private song link to hear the mix or solo each instrument. These sounds come from newly written notes. MIDI & Stems does not extract vocals or instruments from a recording.

Confirm in Create that the music is yours or in the public domain. MIDI and WAV exports have no extra fee. The five-part ZIP contains 13 files.

| Files | How to use them |
| --- | --- |
| `Arrangement.mid` and five individual MIDI files | Edit all five tracks or play one part with your own instrument. |
| Five stereo WAV stems (44.1 kHz, 16-bit) | Drop them all at bar one in your DAW. |
| `Mix.wav` and `Session.json` | Use the mix for reference and the manifest for timing. Mute the mix when playing the stems. |

**For MCP clients**, call `elemusic_compose_midi_studio` with the five-part score, `stem_session=true`, `save_to_song_workspace=true` and `wait_for_screening=false`. While status is `checking`, wait `poll_after_seconds` and repeat the same arguments. Return the private `workspace_url` when available. The [capability reference](reference/capabilities.json) lists the options and required permission.

## Other ways to use eleMusic Create

Connect over Streamable HTTP with OAuth 2.1 and PKCE (`S256`). No local server or static API key is required.

- **Original Song or 2 to 16-Track Album**: Make a single, or plan a cohesive EP or album of 2 to 16 original tracks with included 2K square cover art (`elemusic_create_track`, `elemusic_create_album`). Try asking: *"Plan a four-track synth-pop EP about the last train home. Show me the tracklist and total credit cost before generating."*
- **48 kHz Masters, Brand Jingles & Clean Style Parodies**: Dissect plain-English briefs into exact `44-208 BPM`, key, instrumentation, and prosody-checked lyrics (`elemusic_dissect_style`, `elemusic_craft_lyrics`, `elemusic_plan_style_parody`), then render 48 kHz studio takes mastered to `-14.0 LUFS` (check the returned take status with `elemusic_get_job`).
- **5-Track 480 PPQ DAW MIDI Export (`.mid`)**: Compose multi-section symbolic arrangements (`melody`, `counter`, `chords`, `bass`, `drums` at `480 PPQ`) and export Format-1 `.mid` files (`elemusic_compose_midi_studio`, `elemusic_export_midi`) ready for Logic Pro, Ableton Live, FL Studio, Pro Tools, Reaper, and GarageBand.
- **On-Device Sheet Music (Scanned PDF / Photo OMR), MIDI & Audio Import**: Drop local sheet-music PDFs, photos, MusicXML, MIDI, or voice memos in the browser or inline MCP App dropzone (`ui://elemusic/file-importer`) to arrange your own composition with **eleSheet**. The musician confirms ownership in Create. Third-party covers are unavailable.
- **eleSheet**. Choose `model="eleSheet"` for an Original or your own arrangement. For a US public domain instrumental, call `elemusic_search_public_domain_songs` and use the exact edition and revision with `elemusic_create_track`. Confirm the rights and the quoted credit total with the musician before starting.
- **Interactive Player & Custom Ringtones (`.m4r` / `.mp3`)**: Browse your Library inline (`ui://elemusic/studio-player`), verify `elemusic-provenance/1` SHA-256 receipts (`elemusic_verify_provenance`), and cut `<= 29.0s` iPhone `.m4r` and Android `.mp3` ringtones (`elemusic_unlock_and_download`).
- **MP3 to Sheet Music (93 Instruments) & 2K Song Artwork**: Arrange user-owned MP3, WAV, M4A, or FLAC recordings on-device (`elemusic_start_file_import`, `elemusic_collect_file_import`) into printable PDF, MusicXML, and MIDI scores across 93 transposing instruments ([guide](https://elemusiclabs.com/mp3-to-sheet-music/)), and generate 2K Song Artwork (`elemusic_create_media`).
- **Credit approval**. Show the exact quote and wait for the user to approve the amount before sending confirmation. A quote alone does not spend credits.

---

## 1-Minute Setup Across AI Assistants & IDEs

- **Visual Setup Guide**: [https://create.elemusiclabs.com/mcp-setup](https://create.elemusiclabs.com/mcp-setup)
- **MCP Tool Guide**: [https://elemusiclabs.com/mcp/](https://elemusiclabs.com/mcp/)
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

The optional Claude Code plugin also includes the music workflow skill. Install it with `/plugin install elemusic-studio --marketplace eleMusicLabs/elemusic-studio-mcp`.

### OpenAI ChatGPT & Codex CLI
In ChatGPT, open **Plugins**, select **+**, then **Add custom MCP server**. Enter `https://create.elemusiclabs.com/mcp`, review the permissions, sign in and select the plugin in a chat. See [OpenAI’s connection guide](https://developers.openai.com/plugins/deploy/connect-chatgpt#add-the-mcp-server). The repository also includes a [portable plugin manifest](plugin.json) and [MCP configuration](mcp.json). The [OpenAI submission variant](examples/openai/mcp.json) additionally declares OAuth and dynamic client registration as required by the OpenAI uploader. In Codex CLI, run:
```bash
codex mcp add elemusic --url https://create.elemusiclabs.com/mcp
```

### Google Gemini CLI
```bash
gemini mcp add --transport http elemusic https://create.elemusiclabs.com/mcp
# Or install the full Gemini extension bundle:
gemini extensions install https://github.com/eleMusicLabs/elemusic-studio-mcp
```

### Google Antigravity

From a local checkout of this repository, use the [Antigravity CLI](https://antigravity.google/docs/build-plugins/) to review and install the native plugin.

```bash
agy plugin validate .
agy plugin install .
agy plugin list --json
```

Open `/plugin`, expand `elemusic-studio` under Installed and sign in. The bundled server is named `mcp` inside the plugin to keep tool names within Antigravity’s 64-character limit. If you previously connected `elemusic-create`, check that only one Create server is enabled. Start with “Show me the styles in my Create catalog.”

### Kiro

[![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=elemusic&config=%7B%22url%22%3A%22https%3A%2F%2Fcreate.elemusiclabs.com%2Fmcp%22%7D)

Review the remote server URL in Kiro, then sign in to eleMusic Create in your browser. Leave automatic approvals off. To try the connection without spending credits, ask for the estimated cost of one original instrumental take without starting a render.

### VS Code and GitHub Copilot in VS Code

Add the [VS Code configuration](examples/vscode/mcp.json) to `.vscode/mcp.json`. Its top-level key is `servers`.

```json
{"servers":{"elemusic":{"type":"http","url":"https://create.elemusiclabs.com/mcp"}}}
```

### Cursor

Add the [Cursor configuration](examples/cursor/mcp.json) to `.cursor/mcp.json`. Its top-level key is `mcpServers`.

```json
{"mcpServers":{"elemusic":{"url":"https://create.elemusiclabs.com/mcp"}}}
```

The [Codex TOML example](examples/codex/config.toml), [Gemini extension](gemini-extension.json), [Claude plugin](.claude-plugin/plugin.json), and [Antigravity configuration](mcp_config.json) use the same remote endpoint. Existing Studio connections can continue using `https://studio.elemusiclabs.com/mcp`. Sign in on the same host your client connects to. Tokens from the two hosts have distinct audiences.

### Tools, local imports and downloads

The US catalog reference with artwork access lists 18 read-only tools and 37 with all seven scopes. Use `tools/list` after signing in to see what your account, location and granted permissions allow. Compatible clients can render the file importer, MIDI Studio and player inline. Other clients can use the browser link returned by the tool.

When importing a local file, follow the link returned by `elemusic_start_file_import` and review the extracted notes before sharing them. The source file stays on the device. An unopened import lasts 20 minutes. A reviewed result or generated MIDI link lasts 30 minutes. An expired link requires a new request. Pass the selected recording’s take number when requesting playback or a download. If a recording is held, present the returned reason. Confirm a charge only after the user approves the quoted action and amount.

---

## The eleMusic Inc. Ecosystem

| Surface | URL | Summary |
|---|---|---|
| **eleMusic Labs** | [https://elemusiclabs.com](https://elemusiclabs.com) | Research, direct Create signup and technical guides |
| **eleMusic Create & Remote MCP** | [https://create.elemusiclabs.com/login](https://create.elemusiclabs.com/login) | [MIDI & Stems](https://create.elemusiclabs.com/midi-stems), original songs, albums of 2 to 16 tracks, sheet music and OAuth 2.1 MCP |
| **eleMusic Free MIDI Studio** | [https://elemusic.studio](https://elemusic.studio) | Free, open-source MIT browser MIDI workstation, VexFlow grand staff, and scanned-PDF OMR ([source](https://github.com/eleMusicLabs/eleMusic-free-midi-studio)) |
| **eleMusic.fm & Public OpenAPI** | [https://elemusic.fm](https://elemusic.fm) | Free public & commercial-venue streaming library, 24/7 genre radio, and zero-key [OpenAPI 3.1](https://elemusic.fm/developers) |

## Policies, Provenance & Official Profiles

- **Terms of Use**: [https://create.elemusiclabs.com/terms](https://create.elemusiclabs.com/terms)
- **Privacy Policy**: [https://create.elemusiclabs.com/privacy](https://create.elemusiclabs.com/privacy)
- **AI Transparency & Free Provenance Verifier**: [https://elemusiclabs.com/ai-transparency/#verify](https://elemusiclabs.com/ai-transparency/#verify)
- **Support**: [https://create.elemusiclabs.com/support](https://create.elemusiclabs.com/support)
- **Official Profiles**: [LinkedIn](https://www.linkedin.com/company/elemusic) · [GitHub (`@eleMusicLabs`)](https://github.com/eleMusicLabs) · [Hugging Face (`@elemusic`)](https://huggingface.co/elemusic) · [YouTube (`@elemusiclabs`)](https://www.youtube.com/@elemusiclabs)
