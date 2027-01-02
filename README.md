# eleMusic Create MCP connector for Claude, ChatGPT and other assistants

Looking for **eleMusic MCP**? **eleMusic Create is live** as a custom connector for [ChatGPT](https://create.elemusiclabs.com/mcp-setup#chatgpt) and [Claude](https://create.elemusiclabs.com/mcp-setup#claude). Built by eleMusic Labs and published by [eleMusic Inc.](https://elemusic.io/mcp), it lets you make songs, albums, editable MIDI and WAV stems in chat.

[Open the setup guide](https://create.elemusiclabs.com/mcp-setup). Enter **eleMusic Create** and verify the server URL `https://create.elemusiclabs.com/mcp`. Choose **OAuth**. Your chat can guide you. You sign in to Create and approve access in the browser. No terminal, download or API key is needed for web chat.

**Check the connection** in a new chat with eleMusic Create selected. Look for a successful tool call.

> Call only `elemusic_account_status` from eleMusic Create. Tell me only whether it worked. If the tool is missing, say so. Spend no credits.

Connected assistants share your Create account and credits. Ask for a quote before recording a song, an EP or an album. If your plan or workspace cannot add custom connections, [use Create directly](https://create.elemusiclabs.com/login).

The Model Context Protocol (MCP) registry ID is `com.elemusiclabs/mcp`.

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25079225.svg)](https://doi.org/10.5281/zenodo.25079225)
[![npm @elemusic/mcp](https://img.shields.io/npm/v/%40elemusic%2Fmcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@elemusic/mcp)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-com.elemusiclabs%2Fmcp-0f766e?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers/com.elemusiclabs%2Fmcp/versions/latest)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-elemusiclabs-elemusic-studio-mcp-0604bd2a/badge.svg)](https://www.tensorblock.co/mcp/servers/github-elemusiclabs-elemusic-studio-mcp-0604bd2a)


## Connect your assistant

[Browse the tool list](#tools) or jump to [an in-chat cover preview](#preview-a-creative-cover-in-chat), [MIDI and WAV stems](#can-i-start-with-my-own-midi-riff) or [bulk catalogs](#how-do-i-create-a-bulk-catalog-of-original-songs).

| Client | What to do |
| --- | --- |
| [Add to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=eleMusic%20Create&connectorUrl=https%3A%2F%2Fcreate.elemusiclabs.com%2Fmcp) | Check the prefilled address. Select **Continue**, keep the detected OAuth settings, then choose **Confirm and add → Connect**. |
| [ChatGPT setup](https://create.elemusiclabs.com/mcp-setup#chatgpt) | Sign in on a desktop browser. In the sidebar, open **Plugins → Add or + → Add custom MCP server**. From **Settings → Plugins**, choose **Browse directory** first. If the option is missing, try Claude or [use Create directly](https://create.elemusiclabs.com/login). |
| `npx -y @elemusic/mcp setup` | Configures detected coding tools (Claude Code, Cursor, Windsurf and Codex). Add `--workspace` for both project files, or choose `--client workspace` for `.mcp.json` or `--client vscode` for `.vscode/mcp.json`. Use `--client claude --open` to open only Claude’s prefilled form for review. Use `--client chatgpt --open` for the desktop browser guide. You still approve the connection yourself. |
| [LM Studio, Cherry Studio and Raycast](https://elemusiclabs.com/mcp/#desktop) | Open the desktop setup links or download the URL-only JSON for Raycast. Review and sign in with OAuth. |
| [Open Perplexity Plugins](https://www.perplexity.ai/plugins) | Choose **Add custom → Add MCP connector → Remote**, then OAuth and Streamable HTTP. |
| [Add to Cursor](https://cursor.com/install-mcp?name=elemusic&config=eyJ1cmwiOiJodHRwczovL2NyZWF0ZS5lbGVtdXNpY2xhYnMuY29tL21jcCJ9) | Open the desktop editor and review the server before installing. |
| [Add to VS Code](https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522elemusic%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fcreate.elemusiclabs.com%252Fmcp%2522%257D) | Review and start the server, then enable its tools in Copilot Chat. |
| [![Add to Kiro](https://kiro.dev/images/add-to-kiro.svg)](https://kiro.dev/launch/mcp/add?name=elemusic&config=%7B%22url%22%3A%22https%3A%2F%2Fcreate.elemusiclabs.com%2Fmcp%22%7D) | Check the URL before installing. Leave automatic approvals off. |

Use **eleMusic Create** and `https://create.elemusiclabs.com/mcp` for manual setup. Check that the URL matches before you confirm. Sign in to Create and review the permissions, including **Make & manage songs** for audio creation and MIDI composition. [Manual setup and command-line examples](#manual-setup-and-command-line-examples) are below. Adding a custom connector does not imply the client has reviewed it.

[![MCP Endpoint](https://img.shields.io/badge/Remote_MCP-create.elemusiclabs.com%2Fmcp-a94027?style=flat-square)](https://create.elemusiclabs.com/mcp-setup)
[![Free MIDI Studio](https://img.shields.io/badge/Free_MIDI_Studio-elemusic.studio-2563eb?style=flat-square)](https://elemusic.studio)
[![eleMusic.fm](https://img.shields.io/badge/Stream_Originals-elemusic.fm-1e2420?style=flat-square)](https://elemusic.fm)
[![License: MIT](https://img.shields.io/badge/Connector_License-MIT-16a34a?style=flat-square)](LICENSE)

## How do I make a song or an album?

Try this follow-up in any connected assistant after choosing the tracks and marking which to sing.

> For this holiday album, keep my eight songs in the order we chose. Use a futuristic ’80s synth sound. Sing only the tracks I marked for vocals. Show me the words before pricing the album.

If that selection is missing, ask for it. For a new album, offer a numbered proposal based on verified results. Never invent an edition, eligibility or price.

A request to make music defaults to **hosted audio**. “Synth” describes a sound. Searching the catalog, listening to a Library track and reviewing a quote each leave your credits untouched. If the requested song or format is unavailable, the assistant should explain what is missing and stop. It must never substitute MIDI, local synthesis, or a new Original for a selected tune.

1. **Choose the music.** For an Original, use `elemusic_create_track` for a song or `elemusic_create_album` for 2 to 16 tracks. Use `elemusic_search_public_domain_songs` for US public domain music. One search can match several songs. Reuse completed matches. Look up only unresolved titles and use `edition_next` as `offset` only if present. Read `search_result` on its receipt with `status=complete`, `job_started=false` and `credits_used=0`. Require `hosted_audio_available=true`, the returned `eleSheet` guidance and the relevant creation tool in `tools/list`. If any are missing, stop and explain why.
2. **Review the editions.** Use only exact, unambiguous matches or editions the musician chose. Keep the original title, source edition, track order and sung or instrumental choices through follow-ups. Report gaps and ambiguities together and ask before changing the selection. Never drop, substitute or reorder tracks. Keep a single song separate from an album and never relabel a catalog song as an Original. Copy each result’s `edition_id` and `revision` into `catalog_edition_id` and `catalog_revision`. Use its exact title and put the musical direction in `ask`. Omit `catalog_form` to follow the complete reviewed performance order where available. Some pieces are short even in full. Use `catalog_form="single"` only on explicit request. Show approximate lengths, including any short tunes, excerpts or repeats.
3. **Keep the album together.** For one catalog song, follow the result’s `eleSheet` guidance for `elemusic_create_track` with `lane="midi_studio"`, `model="eleSheet"` and `takes=1`. That lane carries the verified score for hosted audio. For a catalog album use one `elemusic_create_album` request with `catalog_performance=true`, `model="eleSheet"`, `takes_per_track=1` and 2 to 16 distinct editions in the ordered `tracks` list. Never split an album into individual song requests or mix in Originals.
4. **Choose the voices.** Default to `voice=instrumental`. Use `voice=sung` only when requested and the exact edition reports `eleSheet_sung=true`. Printed lyrics alone do not qualify. If singing was requested and this flag is missing or false, name the affected track and stop. Never substitute an instrumental for requested singing. For a mixed album, map each numbered choice to its original track. Set `voice` on every track and omit the album-level `voice`. Ask about unclear numbers or choices. Keep only musical direction in `ask`. Never supply lyrics, recordings or artist names for catalog tracks.
5. **Review the words.** For requested singing, start with `confirm_credit_spend=false` and omit `lyrics_reviewed`. On `lyrics_review_required`, show the complete printed `catalog_lyrics` exactly as returned, including any track numbers. Stop if the text is incomplete or mismatched. Wait for the musician’s explicit review of all the words before requesting a price. Only then repeat the same selection with top-level `lyrics_reviewed=true`. Omit it for instrumentals. Changes to the sung selections require a new review. Reviewing words never approves spending.
6. **Request one quote.** For verified US catalog editions and source-free Originals, skip the ownership question and omit `rights_confirmed`. Choosing a title, length or style never approves a charge. Request one quote without spend confirmation (`confirm_credit_spend=false`).
7. **Wait for catalog pricing.** Resume only a free catalog song or album quote before approval. Require `confirm_credit_spend=false` and no `quote_id` or `max_credits_approved`. The matching response must report `ok=true`, `status=checking`, `job_started=false` and `credits_used=0`, with no quote or job ID. Wait the advertised `poll_after_seconds` (1 to 30 whole seconds), then repeat the identical request. Recheck these conditions each time. Allow at most 3 calls in 60 seconds, including the first. Stop at the first complete quote. If still checking at the limit, report that the price is pending. Never retry after approval, a timeout or an uncertain result.
8. **Review the price.** Show every track in order, the take count, one total credit cost and the available balance. Only after the musician approves the tracklist and total, submit once with the same selections, the returned `quote_id`, `max_credits_approved` equal to the approved total and `confirm_credit_spend=true`. Never resubmit if the outcome is unclear. Changes need a fresh quote and approval.
9. **Track progress in chat.** After submission, send one update and stop. The Player and Library show progress. Do not poll or submit the request again. Only when asked, check the entire album once with `elemusic_get_album` or a single song with `elemusic_get_job`. Keep the album private unless the musician separately requests publication and Studio clears it. For commercial use, check `commercial_use` and the recording’s release terms on the selected take. A title alone cannot establish clearance.

### How do I create a bulk catalog of original songs?

> Plan 120 new songs for a shop. Make 60 instrumental and 60 with French vocals. Show the mix, usage terms and separate costs for recording and MP3 exports. Stop after the quote.

When your connection offers **Create bulk catalog**, plan 2 to 500 distinct Originals in one request. Specify the styles, language and number of instrumentals. For vocals, give your current country when asked. Review restrictions and the exact credit total before approving a recording order. Use **Check bulk catalog** for progress. Download access varies by connection.

If your assistant has **Download all**, choose one catalog or the whole Library. If unavailable, the assistant should explain that this connection cannot export a ZIP. Check which tracks qualify and approve any unlock cost separately. The ZIP contains eligible MP3s, their releases and a list of skipped tracks. Check each recording’s release before using it commercially.

### Need to switch accounts?

Check the account on the Create consent page. Choose **Use another account** before connecting if it is wrong. If already connected, disconnect eleMusic in your assistant and reconnect. Signing out in a browser alone does not switch an existing connection. Review the permissions, check `elemusic_account_status` and refresh `tools/list`. Start a new quote on that account. Never carry approvals or private links between accounts. Check the Library ID and connection type in `elemusic_account_status`. A shared review account is unsuitable for personal work.

## Revise an Original from the Library

Search `elemusic_list_library` by title. Confirm the exact song and take when several match. If offered by `tools/list`, call `elemusic_get_job` with that job_id and a `revision` containing `take`, `goal=keep_melody`, `keep`, `change` and the updated musical `direction`. Include `bpm` or `song_key` only when requested. For word changes on a sung Original, set `edit_lyrics=true`. Preserve all untouched lines. Show the full updated words and send `lyrics_reviewed=true` only after review. Omit lyrics to keep them unchanged.

Use `elemusic_create_track` with the returned eleSheet draft, retaining both `source_job_id` and `source_take`. If needed, the free quote starts a private transcription. On `score_preparing`, stop and retry the same quote on request. Never replace a failed recovery with a fresh composition. A new performance may differ in notes, voice and timing. Only submit the matching quote after explicit price approval. Compare the same passage in both takes. The original stays in the Library.

## How do I turn a prompt into MIDI and WAV stems?

In a connected chat, try this request.

> Use eleMusic Create to write an original 8-bar soul loop in D minor at 104 BPM. Give me a piano melody, flute replies, electric piano chords, bass and drums. Save it as MIDI & Stems and preview it here. Spend no credits.

Compare a second version in the same chat.

> Keep the melody, flute, chords, drums and tempo. Give just the bass a syncopated rhythm in bars 5 to 8. Save a second MIDI & Stems version and preview it here so I can compare. Spend no credits.

MIDI composition through MCP uses no Studio Credits. Your assistant’s usage limits still apply. For paid actions, review the quoted cost before approving.

Preview the mix or individual parts directly in a compatible chat. These sounds come from newly written notes. MIDI & Stems does not extract vocals or instruments from a recording.

Create checks the source. Verified Studio compositions and catalog editions need no ownership statement for export. For uploads, edits or other unverified music, let the musician complete any required permission checks. Respect any hold. MIDI and WAV exports have no extra fee. The five-part ZIP contains 13 files.

| Files | How to use them |
| --- | --- |
| `Arrangement.mid` and five individual MIDI files | Edit all five tracks or play one part with your own instrument. |
| Five stereo WAV stems (48 kHz, 24-bit) | Drop them all at bar one in your DAW. |
| `Mix.wav` and `Session.json` | Use the mix for reference and the manifest for timing. Mute the mix when playing the stems. |

**For MCP clients**, set `midi_requested=true` only for an explicit request for MIDI, editable parts, a synthesized score or stems. For a selected catalog edition use `elemusic_arrange_public_domain_song` with this flag and its exact `edition_id` and `revision`. For an Original call `elemusic_compose_midi_studio` with the five-part score, `midi_requested=true`, `stem_session=true`, `save_to_song_workspace=true` and `wait_for_screening=false`. For MIDI screening, if `status=checking`, wait `poll_after_seconds` and repeat the same score and arguments. Preview in chat and offer only the returned `midi_download_url` and cleared `stem_files` downloads. The [capability reference](reference/capabilities.json) lists the options and required permission.

### Can I start with my own MIDI riff?

Yes. If your AI assistant can read MIDI attachments, share a riff you own and ask it to arrange the other parts around your notes.

> Keep the pitch, timing and length of every note in my melody. Add a countermelody, chords, bass and drums. Save a five-part MIDI & Stems session and play the preview in this chat.

Listen to the parts in the chat player. After any required rights checks, download the editable MIDI, five synchronized 48 kHz, 24-bit stereo WAV stems and a reference mix. The assistant writes the arrangement. Create plays the notes with sampled and synthesized instruments. All five stems start together, ready to line up in your DAW.

## When Create blocks a request for copyright reasons

Keep the request blocked. Explain the specific reason without repeating lyrics or private details. A pending review is not a block. Do not call a tool, retry, send a link, collect details or authorize payment in response to a block.

## Custom covers and comedy songs for public release

An instrumental cover can give the vocal melody to an instrument. Commissioning a cover for public release is a separate US service. Audio previews require separate clearance. An individual USD quote and release approval precede any invoice. No release, file or additional rights are guaranteed.

Only for an explicit commission inquiry, check `tools/list`. If listed, call `elemusic_custom_cover_form` with empty arguments (`{}`) to check availability only. Never collect a brief, lyrics or files, submit an order, send a link or email, approve payment or route the request into self-service generation. If unavailable, explain that in chat and stop.

## Other ways to use eleMusic Create

Connect over Streamable HTTP with OAuth 2.1 and PKCE (`S256`). No local server or static API key is required.

- **Original Song or 2 to 16-Track Album**: Make a single, or plan a cohesive EP or album of 2 to 16 original tracks with included 2K square cover art (`elemusic_create_track`, `elemusic_create_album`). Try asking: *"Plan a four-track synth-pop EP about the last train home. Show me the tracklist and total credit cost before generating."*
- **48 kHz Masters, Brand Jingles & Clean Style Parodies**: Dissect plain-English briefs into exact `44-208 BPM`, key, instrumentation, and prosody-checked lyrics (`elemusic_dissect_style`, `elemusic_craft_lyrics`, `elemusic_plan_style_parody`), then render 48 kHz studio takes mastered to `-14.0 LUFS` (check the returned take status with `elemusic_get_job`).
- **5-Track 480 PPQ DAW MIDI Export (`.mid`)**: Compose multi-section symbolic arrangements (`melody`, `counter`, `chords`, `bass`, `drums` at `480 PPQ`) and export Format-1 `.mid` files (`elemusic_compose_midi_studio`, `elemusic_export_midi`) ready for Logic Pro, Ableton Live, FL Studio, Pro Tools, Reaper, and GarageBand.
- **Review your own recordings and scores**. Use the in-chat review card (`ui://elemusic/file-importer`) where supported. Confirm the estimated notes and permissions before requesting a quote.
- **eleSheet**. Choose `model="eleSheet"` for an Original or your own arrangement. For a US public domain song or album, [review the editions and one total quote](#how-do-i-make-a-song-or-an-album).
- **Interactive Player & Custom Ringtones (`.m4r` / `.mp3`)**: Browse your Library inline (`ui://elemusic/studio-player`), verify `elemusic-provenance/1` SHA-256 receipts (`elemusic_verify_provenance`), and cut `<= 29.0s` iPhone `.m4r` and Android `.mp3` ringtones (`elemusic_unlock_and_download`).
- **Song artwork**. Generate artwork for an eligible project with `elemusic_create_media`.
- **Credit approval**. Show the exact quote and wait for the user to approve the amount before sending confirmation. A quote alone does not spend credits.

---

## Manual setup and command-line examples

- **Visual Setup Guide**: [https://create.elemusiclabs.com/mcp-setup](https://create.elemusiclabs.com/mcp-setup)
- **MCP Tool Guide**: [https://elemusiclabs.com/mcp/](https://elemusiclabs.com/mcp/)
- **Hosted server manifest**: [https://create.elemusiclabs.com/.well-known/mcp.json](https://create.elemusiclabs.com/.well-known/mcp.json)

### Anthropic Claude

If the prefilled form does not open, go to [Claude Connectors](https://claude.ai/customize/connectors) under **Plugins** or **Customize**. Connect the existing entry if listed. Otherwise choose **Add custom connector** and paste the server URL.
```text
https://create.elemusiclabs.com/mcp
```

Select **Continue** and check the name **eleMusic Create**. Keep **OAuth** and **Claude’s OAuth client (CIMD)** when detected. Try **Automatic registration (DCR)** only if Claude needs another registration method. Choose **Confirm and add → Connect**, sign in to Create and review access. Enable eleMusic Create under **+ → Connectors** in chat. [Claude’s instructions](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) cover the one-connector limit on Free and managed workspace permissions.

### Claude Code CLI
```bash
claude mcp add --transport http elemusic https://create.elemusiclabs.com/mcp
```

For the optional music workflow skill, choose the [Claude Code plugin route](https://code.claude.com/docs/en/discover-plugins) instead of adding the server twice. Review the repository before running `/plugin marketplace add eleMusicLabs/elemusic-studio-mcp` followed by `/plugin install elemusic-studio@elemusic`.

### ChatGPT on the web

Open the [ChatGPT setup guide](https://create.elemusiclabs.com/mcp-setup#chatgpt) in a **desktop browser**. Type `chatgpt.com` in a separate tab and sign in. Stay in the browser if a link opens the app.

1. In the sidebar, open **Plugins → Add or + → Add custom MCP server**. From **Settings → Plugins**, choose **Browse directory** first. If the option is missing, ask your workspace admin, try Claude or [use Create directly](https://create.elemusiclabs.com/login).
2. Enter **eleMusic Create** and paste `https://create.elemusiclabs.com/mcp` as the server URL. Choose **OAuth**. Review the warning, check the trust box if you agree and choose **Create as a plugin**.
3. Select **Continue to eleMusic Create** when offered. Sign in to Create and review access. If you see **Install**, review the tools and install the plugin from **Personal plugins** or your workspace.
4. Start a new chat. If Chat and Work are separate, choose **Work**. Type **@**, choose **eleMusic Create**, then try the account check above.

**Already added the plugin?** If ChatGPT says “No tools available for this app” or your sign-in link expired, open the existing plugin’s **Settings**. Verify the URL above and choose **Connect → Continue to eleMusic Create** when offered. If Connect stays disabled after expiry, sign in to the same ChatGPT account in a new private browser window and reconnect that plugin. After approval, wait for **Connected**. [See the recovery steps](https://elemusiclabs.com/mcp/#q-find-elemusic).

### Codex CLI and plugin configuration

The repository also includes a [portable plugin manifest](plugin.json) and [MCP configuration](mcp.json). The [OpenAI submission variant](examples/openai/mcp.json) additionally declares OAuth and dynamic client registration as required by the OpenAI uploader. In Codex CLI, run:
```bash
codex mcp add elemusic --url https://create.elemusiclabs.com/mcp
```

### Perplexity, Raycast and Devin

- [Perplexity](https://www.perplexity.ai/help-center/en/articles/13915507-adding-custom-remote-connectors) supports a personal remote connector. Enter the server name and address from the table above. Use individual sign-in for private projects.
- In [Raycast](https://manual.raycast.com/ai/model-context-protocol), choose **Install MCP Server**, HTTP and Dynamic OAuth.
- In [Devin](https://app.devin.ai/customize?tab=mcps), choose **New MCP** at personal scope. Select HTTP and automatic authentication. [Devin’s guide](https://docs.devin.ai/work-with-devin/mcp) explains how to connect and test the tools.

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

If the install link does not open Kiro, merge the `mcpServers` example under Cursor into [`.kiro/settings/mcp.json`](https://kiro.dev/docs/mcp/configuration/). Review the remote server URL in Kiro, then sign in to eleMusic Create in your browser. Leave automatic approvals off. To try the connection without spending credits, ask for the estimated cost of one original instrumental take without starting a render.

### VS Code and GitHub Copilot in VS Code

Merge the [VS Code configuration](examples/vscode/mcp.json) into `.vscode/mcp.json`. Its top-level key is `servers`.

```json
{"servers":{"elemusic":{"type":"http","url":"https://create.elemusiclabs.com/mcp"}}}
```

### Cursor

For one project, run `npx -y @elemusic/mcp setup --client cursor --workspace` from its root. Add `--dry-run` to preview the change. Omit `--workspace` to use `~/.cursor/mcp.json` for this user. If another server already uses the name `elemusic`, check its address before approving access.

Merge the [Cursor configuration](examples/cursor/mcp.json) into `.cursor/mcp.json`. Its top-level key is `mcpServers`.

```json
{"mcpServers":{"elemusic":{"url":"https://create.elemusiclabs.com/mcp"}}}
```

### Grok Build

The [Grok Build Agents Window](https://cursor.com/docs/context/mcp) and Cursor share the project file `.cursor/mcp.json`. Run `npx -y @elemusic/mcp setup --client grok --workspace` in the project root, or use the Cursor configuration above. Choose one installation method. For the Terminal UI or hosted agents, follow the configuration instructions for that client. Check the server address, approve OAuth yourself, then ask for `elemusic_account_status` without spending credits.

The [Codex TOML example](examples/codex/config.toml), [Gemini extension](gemini-extension.json), [Claude plugin](.claude-plugin/plugin.json), and [Antigravity configuration](mcp_config.json) use the same remote endpoint. Existing Studio connections can continue using `https://studio.elemusiclabs.com/mcp`. Sign in on the same host your client connects to. Tokens from the two hosts have distinct audiences.

## Tools

These are the tools in the [bundled US catalog and artwork reference](https://github.com/eleMusicLabs/elemusic-studio-mcp/blob/main/reference/capabilities.json). That snapshot lists 18 read-only tools and 37 with all seven scopes. Sign in with OAuth and call `tools/list` for the current names, descriptions and input schemas. Availability depends on the account, country, client and permissions.

**Songs and albums**

- `elemusic_list_styles` - Browse musical styles, vocal options and presets before choosing a sound.
- `elemusic_dissect_style` - Turn a musical brief into style, tempo and arrangement suggestions.
- `elemusic_draft_lyrics` - Draft original lyrics with labeled sections before recording.
- `elemusic_craft_lyrics` - Check phrasing, line lengths and syllable timing against the tempo.
- `elemusic_plan_style_parody` - Plan an original musical parody with a title, style and lyrics.
- `elemusic_create_track` - Quote one vocal or instrumental recording and start it only after approval.
- `elemusic_create_album` - Quote 2 to 16 tracks together and keep the chosen order and vocal settings.
- `elemusic_another_take` - Request another performance of a finished song after approving the cost.
- `elemusic_get_job` - Check a song’s progress, finished takes and download readiness.
- `elemusic_get_album` - Check track progress, playable recordings and album artwork.

**Sheet music, MIDI and WAV stems**

- `elemusic_search_public_domain_songs` - Find verified US public domain editions and check performance options.
- `elemusic_cover_adherence_lookup` - Check song information and arrangement restrictions before proceeding.
- `elemusic_start_file_import` - Reuse an existing attachment or review a new source in the in-chat card.
- `elemusic_collect_file_import` - Check an import and collect the reviewed arrangement summary.
- `elemusic_import_score` - Read an attached MIDI, MusicXML or ABC score into an editable form.
- `elemusic_verify_score` - Check the imported notes before starting a recording or spending credits.
- `elemusic_arrange_public_domain_song` - Arrange a selected catalog edition when editable MIDI is requested.
- `elemusic_compose_midi_studio` - Write or revise a five-part arrangement for MIDI and synchronized WAV stems.
- `elemusic_open_song_workspace` - Reopen a saved MIDI song and inspect its current arrangement.
- `elemusic_export_midi` - Export an eligible multitrack MIDI file for a DAW.

**Library and playback**

- `elemusic_list_library` - Find songs and individual takes in your private Library.
- `elemusic_list_albums` - Browse saved albums and EPs with track progress and artwork.
- `elemusic_open_studio_player` - Open the Library player in a compatible client.
- `elemusic_get_stream_link` - Request a private playback link for an available take.
- `elemusic_rename_track` - Rename a selected song or one take in your Library.
- `elemusic_manage_job` - Resume a paused job, stop an active recording after confirmation, or confirm Keep or Pass on an eligible Creative cover.
- `elemusic_delete_unmastered_takes` - Preview eligible unfinished takes and confirm before permanent deletion.
- `elemusic_unlock_and_download` - Review any unlock cost before downloading eligible audio or a ringtone.
- `elemusic_get_purchase_receipt` - Read the receipt and applicable release terms for an unlocked take.
- `elemusic_verify_provenance` - Check an audio file for eleMusic provenance information.

**Artwork**

- `elemusic_media_catalog` - Check which artwork options are available to the account.
- `elemusic_format_media_prompt` - Refine a visual brief for a song or album cover.
- `elemusic_create_media` - Create artwork for a selected project after any required approval.
- `elemusic_get_media_job` - Check artwork progress and retrieve available previews.

**Account and estimates**

- `elemusic_account_status` - Check the connected account, current terms and available services.
- `elemusic_account_credits` - Read the credit balance and current rates.
- `elemusic_estimate_credits` - Estimate the cost of a proposed action and the remaining balance.

### Bulk catalogs and downloads

The [current tool inventory on GitHub](https://github.com/eleMusicLabs/elemusic-studio-mcp/blob/main/reference/capabilities.json) lists these tools separately from the snapshot above. Use each tool only if it appears in `tools/list` for your connection. You may be able to plan and check a catalog without download access.

- `elemusic_create_bulk_catalog` - Plan 2 to 500 distinct Originals for free. Start recording only after approval of the quoted total. (`studio:create`)
- `elemusic_get_bulk_catalog` - List saved catalogs or check progress once for a specific `catalog_id`. (`studio:read`)
- `elemusic_download_all` - Quote eligible Original MP3 exports. Get separate approval for any unlocks, even at zero cost. Open the returned ZIP link while signed in to Create. (`studio:download`)

For one catalog, pass its `catalog_id` on every download request. Omit it only when the musician explicitly requests the whole Library. If the download tool is missing, explain the limitation and stop.

For Auto instrumentals, use the optional `user_region` only when the musician has confirmed their current country and the tool offers the field. Use the same two-letter country code for the estimate, quote and approval. Never infer it from language or account settings.

## Review an attachment in chat

Keep tool work in the conversation after sign-in. Never send a web page, even if older instructions suggest it. Use only the direct media or file actions returned for this account and the requested take.

1. If the file is already in chat, call `elemusic_start_file_import` with `attachment_in_chat=true`. Set `own_song=true` for the musician’s own work. This identifies intent only. Never ask for another upload.
2. Use one source. Pass the current host-provided `file` with its `file_id` and temporary `download_url` when available. Never invent, display or log the URL. If an authorized local reader can access the same recording, it may instead pass the actual extracted notes as `attached_score` in `studio-local-score/1` format. Never guess notes or send raw audio, base64, paths or arbitrary URLs.
3. If supported, reuse the existing ChatGPT file from the file library. A custom Claude connection alone cannot transfer attachments. If the file or interactive card is unavailable, explain the limitation in chat and stop. Offer the inline picker only for a new file.
4. The card reads the recording locally. For MP3s, leave `extract_lyrics=false`. The reader estimates notes only. Review estimated notes, tempo and key. Singing requires separately reviewed words. The musician confirms ownership and chooses whether to share the reviewed notes or score in the card. Never attest on their behalf. Third-party covers are unavailable in self-service creation.
5. Call `elemusic_collect_file_import` with the same `import_id`. Wait for `ready=true` and respect any hold. If the review expires, use the same authorized source for a fresh review. If `key_needed=true`, ask for the key and pass `song_key` on the quote with the same `import_id`. Do not collect or upload again for this choice. When offered, quote an arrangement of the musician’s own song using `elemusic_create_track`, `import_id`, `lane="cover"` and `model="eleSheet"`. Confirming an import never approves a charge.
6. Keep the requested genre in `ask`. When eligible, offer the Creative cover preview below before requesting payment. For Faithful (default), use the returned `performance_quote` details when offered. Request one private hosted take with `confirm_credit_spend=false`. Show the exact price, style, voice and balance. After explicit approval, repeat the unchanged quote once with its `quote_id`, `confirm_credit_spend=true` and `max_credits_approved` set to the approved amount. Requote changes.
7. Let the player track progress. Do not poll or restart the recording. If asked about status, check the existing job with `elemusic_get_job`. Offer the in-chat playback or download action when ready. Offer a free instrumental from the reviewed notes only when available and explicitly requested. Explain how it differs from a full genre performance. Never promise a specific result or a copy of a voice.

For an explicitly requested Creative interpretation of an eligible written score, use `creative_review=true` only when offered. For a saved arrangement, supply the exact `song_id` and `song_version` together. Let the musician review the separate Google processing notice in the card. Audio recordings are ineligible. Only after consent, use the collected import with `model="creative"` and one take. Show the notice, reviewed words and price before asking for approval. A changed score or direction needs a new quote.

New sheet music setup, paid pack unlocks and billing changes are unavailable in chat. Offer only eligible files, unlocked scores or mixes. If a step is unavailable, explain the limit here and stop.

> Arrange the MP3 I already attached. It’s my own song. Let me review the melody here and show me the price before recording.

Pass the selected take number for playback or download. Where supported, use the in-chat player. If a recording is held, explain why. Confirm a charge only after the user approves the quoted action and amount.

### Preview a Creative cover in chat

> Use my attached MP3 for a bluegrass cover with fiddle. I’m open to changes in the melody. If a free Creative preview is available, show me the Keep price and ask before you start.

**Faithful** follows the reviewed melody closely and uses the regular recording quote. **Creative** allows more melodic variation in the requested genre. Its preview is free. The musician needs enough credits for the Keep price to start and pays only if they choose **Keep**. **Pass** is free.

Offer this choice for one take of the musician’s own reviewed import, including notes from an MP3. Singing requires reviewed words. Albums, catalog editions, Library revisions, separate backing tracks and advanced guides are ineligible. Check `tools/list` for `cover_mode`, `confirm_preview` and both decision actions. Omit unsupported fields in regular quotes. Look for `cover_mode_options` or `can_preview_cover=true` on the current import or quote. If a requested preview is unavailable, explain why in chat and stop. Never switch to a paid recording automatically.

1. Only on explicit request, quote `elemusic_create_track` with the same `import_id`, requested genre in `ask`, `lane="cover"`, `model="eleSheet"`, `takes=1`, `cover_mode="creative"` and `confirm_credit_spend=false`. On `preview_confirmation_required`, show the style, voice, preview terms, balance and exact Keep price. After preview approval, repeat the unchanged request once with that `quote_id`, `confirm_preview=true` and `max_credits_approved=0`. This never approves Keep.
2. Use the player or check the same `job_id` with `elemusic_get_job` on request. When `cover_review.status` is `ready`, share its message and play up to 20 seconds with `elemusic_get_stream_link` in chat. Label the preview. Ask whether to Keep at the stated price or Pass free.
3. Use `elemusic_manage_job` only after an explicit decision on that recording. For Keep, send the same `job_id`, `action="keep"`, the fresh `cover_review.quote_id` as `quote_id`, `confirm_credit_spend=true` and `max_credits_approved` equal to the approved `cover_review.credits`. For Pass, send only `job_id`, `action="pass"`, `confirm=true` and `review_revision` from `cover_review.revision`.
4. After `kept`, request playback again for the full take. Respect any access limits. After `passed`, stop. If a quote expires, the recording changes or a response is unclear, check the existing job. Never repeat a decision automatically. A new offer needs new approval.

---

## The eleMusic Inc. Ecosystem

| Surface | URL | Summary |
|---|---|---|
| **eleMusic Labs** | [https://elemusiclabs.com](https://elemusiclabs.com) | Research, direct Create signup and technical guides |
| **eleMusic Create & Remote MCP** | [https://create.elemusiclabs.com/login](https://create.elemusiclabs.com/login) | Hosted songs and albums of 2 to 16 tracks, [MIDI & Stems](https://create.elemusiclabs.com/midi-stems), sheet music and OAuth 2.1 MCP |
| **eleMusic Free MIDI Studio** | [https://elemusic.studio](https://elemusic.studio) | Free, open-source MIT browser MIDI workstation, VexFlow grand staff, and scanned-PDF OMR ([source](https://github.com/eleMusicLabs/eleMusic-free-midi-studio)) |
| **eleMusic.fm & Public OpenAPI** | [https://elemusic.fm](https://elemusic.fm) | Free public & commercial-venue streaming library, 24/7 genre radio, and zero-key [OpenAPI 3.1](https://elemusic.fm/developers) |

## Policies, Provenance & Official Profiles

- **Terms of Use**: [https://create.elemusiclabs.com/terms](https://create.elemusiclabs.com/terms)
- **Privacy Policy**: [https://create.elemusiclabs.com/privacy](https://create.elemusiclabs.com/privacy)
- **AI Transparency & Free Provenance Verifier**: [https://elemusiclabs.com/ai-transparency/#verify](https://elemusiclabs.com/ai-transparency/#verify)
- **Support**: [https://create.elemusiclabs.com/support](https://create.elemusiclabs.com/support)
- **Official Profiles**: [LinkedIn](https://www.linkedin.com/company/elemusic) · [GitHub (`@eleMusicLabs`)](https://github.com/eleMusicLabs) · [Hugging Face (`@elemusic`)](https://huggingface.co/elemusic) · [YouTube (`@elemusiclabs`)](https://www.youtube.com/@elemusiclabs)
