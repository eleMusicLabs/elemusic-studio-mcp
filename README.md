# eleMusic Create: Official Remote MCP Server & Connector (`com.elemusiclabs/mcp`)

[![DOI](https://zenodo.org/badge/DOI/10.5281/zenodo.25079225.svg)](https://doi.org/10.5281/zenodo.25079225)
[![npm @elemusic/mcp](https://img.shields.io/npm/v/%40elemusic%2Fmcp?style=flat-square&color=cb3837)](https://www.npmjs.com/package/@elemusic/mcp)
[![MCP Registry](https://img.shields.io/badge/MCP_Registry-com.elemusiclabs%2Fmcp-0f766e?style=flat-square)](https://registry.modelcontextprotocol.io/v0.1/servers/com.elemusiclabs%2Fmcp/versions/latest)

**eleMusic Create is live.** Start with [Claude setup](https://create.elemusiclabs.com/mcp-setup#claude) or [ChatGPT web setup](https://create.elemusiclabs.com/mcp-setup#chatgpt). Your chat can guide you. You add the connection and approve access in the browser. No terminal, download or API key is needed for web chat.

Use **eleMusic Create**, `https://create.elemusiclabs.com/mcp` and **OAuth**. Sign in to Create when your assistant prompts you. Review access before connecting. If your account doesn’t allow custom connections, you can [use Create directly](https://create.elemusiclabs.com/login). Connected assistants share your Create account and credits.

**Test in a new chat** after selecting eleMusic Create. Look for a successful tool call.

> Call eleMusic Create’s elemusic_account_status. Tell me only whether it worked. If the tool is missing, say so. Spend no credits.

Ask for a song, an EP or an album to get a quote for hosted audio. Ask for MIDI or stems when you want editable parts. **eleMusic Inc.** publishes this Model Context Protocol (MCP) connector. Custom connections depend on your client, plan and workspace policy.

## Connect your assistant

[Browse the tool list](#tools) or jump to [MIDI and WAV stems](#can-i-start-with-my-own-midi-riff) or [bulk catalogs](#how-do-i-create-a-bulk-catalog-of-original-songs).

| Client | What to do |
| --- | --- |
| [Add to Claude](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=eleMusic%20Create&connectorUrl=https%3A%2F%2Fcreate.elemusiclabs.com%2Fmcp) | Review the prefilled custom connector, add it and select **Connect**. |
| [ChatGPT setup](https://create.elemusiclabs.com/mcp-setup#chatgpt) | Use a desktop browser for setup. In ChatGPT, look for **Plugins → + → Add custom MCP server**. If that option is missing, [use Create directly](https://create.elemusiclabs.com/login). |
| `npx -y @elemusic/mcp setup` | Configures detected coding tools (Claude Code, Cursor, Windsurf and Codex). Add `--workspace` for both project files, or choose `--client workspace` for `.mcp.json` or `--client vscode` for `.vscode/mcp.json`. Use `--client claude --open` to open only Claude’s prefilled form for review. You still approve the connection yourself. |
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
9. **Open Create.** After submission, send one update and stop. The Player and Library show progress. Do not poll or submit the request again. Only when asked, check the entire album once with `elemusic_get_album` or a single song with `elemusic_get_job`. Keep the album private unless the musician separately requests publication and Studio clears it. For commercial use, check `commercial_use` and the recording’s release terms on the selected take. A title alone cannot establish clearance.

### How do I create a bulk catalog of original songs?

> Plan 120 new songs for a shop. Make 60 instrumental and 60 with French vocals. Show the mix, usage terms and separate costs for recording and MP3 exports. Stop after the quote.

When your connection offers **Create bulk catalog**, plan 2 to 500 distinct Originals in one request. Specify the styles, language and number of instrumentals. For vocals, give your current country when asked. Review restrictions and the exact credit total before approving a recording order. Use **Check bulk catalog** for progress. Download access varies by connection.

If your assistant has **Download all**, choose one catalog or the whole Library. Otherwise, sign in to the same account in [Create](https://create.elemusiclabs.com/#library). Under **Library**, open **Bulk catalogs**, choose your catalog and select **Download all**. Check which tracks qualify and approve any unlock cost separately. The ZIP contains eligible MP3s, their releases and a list of skipped tracks. Check each recording’s release before using it commercially.

### Need to switch accounts?

Check the account on the Create consent page. Choose **Use another account** before connecting if it is wrong. If already connected, disconnect eleMusic in your assistant and reconnect. Signing out in a browser alone does not switch an existing connection. Review the permissions, check `elemusic_account_status` and refresh `tools/list`. Start a new quote on that account. Never carry approvals or private links between accounts. Compare the Library ID from `elemusic_account_status` with the ID under Account, AI assistants on the eleMusic website. A shared review account is unsuitable for personal work.

## Revise an Original from the Library

Search `elemusic_list_library` by title. Confirm the exact song and take when several match. If offered by `tools/list`, call `elemusic_get_job` with that job_id and a `revision` containing `take`, `goal=keep_melody`, `keep`, `change` and the updated musical `direction`. Include `bpm` or `song_key` only when requested. For word changes on a sung Original, set `edit_lyrics=true`. Preserve all untouched lines. Show the full updated words and send `lyrics_reviewed=true` only after review. Omit lyrics to keep them unchanged.

Use `elemusic_create_track` with the returned eleSheet draft, retaining both `source_job_id` and `source_take`. If needed, the free quote starts a private transcription. On `score_preparing`, stop and retry the same quote on request. Never replace a failed recovery with a fresh composition. A new performance may differ in notes, voice and timing. Only submit the matching quote after explicit price approval. Compare the same passage in both takes. The original stays in the Library.

## How do I turn a prompt into MIDI and WAV stems?

[Listen to the five parts](https://create.elemusiclabs.com/midi-stems) or [connect your Create account](https://create.elemusiclabs.com/mcp-setup) and try this request.

> Use eleMusic Create to write an original 8-bar soul loop in D minor at 104 BPM. Give me a piano melody, flute replies, electric piano chords, bass and drums. Save it as MIDI & Stems and share the private preview link. Spend no credits.

Compare a second version in the same chat.

> Keep the melody, flute, chords, drums and tempo. Give just the bass a syncopated rhythm in bars 5 to 8. Save a second MIDI & Stems version and share its private link so I can compare. Spend no credits.

MIDI composition through MCP uses no Studio Credits. Your assistant’s usage limits still apply. For paid actions, review the quoted cost before approving.

Open the private song link to hear the mix or solo each instrument. These sounds come from newly written notes. MIDI & Stems does not extract vocals or instruments from a recording.

Create checks the source. Verified Studio compositions and catalog editions need no ownership statement for export. For uploads, edits or other unverified music, let the musician complete any required permission checks. Respect any hold. MIDI and WAV exports have no extra fee. The five-part ZIP contains 13 files.

| Files | How to use them |
| --- | --- |
| `Arrangement.mid` and five individual MIDI files | Edit all five tracks or play one part with your own instrument. |
| Five stereo WAV stems (48 kHz, 24-bit) | Drop them all at bar one in your DAW. |
| `Mix.wav` and `Session.json` | Use the mix for reference and the manifest for timing. Mute the mix when playing the stems. |

**For MCP clients**, set `midi_requested=true` only for an explicit request for MIDI, editable parts, a synthesized score or stems. For a selected catalog edition use `elemusic_arrange_public_domain_song` with this flag and its exact `edition_id` and `revision`. For an Original call `elemusic_compose_midi_studio` with the five-part score, `midi_requested=true`, `stem_session=true`, `save_to_song_workspace=true` and `wait_for_screening=false`. For MIDI screening, if `status=checking`, wait `poll_after_seconds` and repeat the same score and arguments. Return the private `workspace_url` when available. The [capability reference](reference/capabilities.json) lists the options and required permission.

### Can I start with my own MIDI riff?

Yes. If your AI assistant can read MIDI attachments, share a riff you own and ask it to arrange the other parts around your notes.

> Keep the pitch, timing and length of every note in my melody. Add a countermelody, chords, bass and drums. Save a five-part MIDI & Stems session and give me the private preview link.

Listen to each part in Create. After any required rights checks, download the editable MIDI, five synchronized 48 kHz, 24-bit stereo WAV stems and a reference mix. The assistant writes the arrangement. Create plays the notes with sampled and synthesized instruments. All five stems start together, ready to line up in your DAW.

## What if Create blocks a song for copyright reasons?

The request stays blocked. Follow the guidance in the result for that specific song. When free reviews are available, the result may also offer an optional link to [explore a free custom cover review](https://elemusiclabs.com/custom-covers/) for a possible public release under eleMusic. Nothing is sent or billed by this suggestion. A review grants no rights and does not guarantee a release.

For clients, display the link once only on a copyright block when `structuredContent.custom_cover_url` is exactly `https://elemusiclabs.com/custom-covers/`. The same link appears in the text response for clients without structured results. Keep the original reason and instructions. Never attach a prompt, lyrics, identifiers or query parameters, or open the page or call a tool automatically. Omit this option if the result has no valid link.

## Who can record my favorite song in a different genre?

[Custom covers by eleMusic](https://elemusiclabs.com/custom-covers/) is a separate U.S. service. Ask for a pop anthem played by a swing trio or a dance track with fingerpicked guitar. [Compare one melody in six arrangements](https://elemusiclabs.com/custom-covers/#listen). Our team reviews each inquiry for free and provides an individual USD quote. You receive a written review. Audio previews require separate clearance.

**Can an instrument play the vocal melody?** Yes. For an [instrumental cover](https://elemusiclabs.com/custom-instrumental-covers/), tell the team which instrument should sing the tune. A string quartet can give a rock song’s vocal line to the violin and its bass riff to the cello. Removing the voice alone would leave the backing track. You can also suggest a slower [wedding arrangement](https://elemusiclabs.com/custom-wedding-songs/).

[Personalized comedy songs & parodies](https://elemusiclabs.com/personalized-comedy-songs/) use new words with a new tune in a broad style, or a melody from an edition we verify as public domain where released. We review unusual ideas individually. We can’t promise new lyrics to a hit. Use names and personal details only with permission. You review the exact lyrics and approve what can be released publicly.

When intake is open, `tools/list` may include the optional read-only `elemusic_custom_cover_form` tool. It accepts no details and only returns a link. Send your inquiry through the [web form](https://create.elemusiclabs.com/custom-covers) or [email the team](mailto:hello@elemusiclabs.com). The form sends you a confirmation and copies hello@elemusiclabs.com. Replies go to the team.

We aim to reply within 2 business days and share a first written review within 7 business days of acceptance. You can decline at no cost. We send an invoice only after our team verifies your approval of the quote and the public release. eleMusic will release it publicly and send you links when it’s available. No release date or platform is guaranteed. This service provides store links only, without a private file, ownership, royalties or permission for DJ, event, performance or video use.

## Other ways to use eleMusic Create

Connect over Streamable HTTP with OAuth 2.1 and PKCE (`S256`). No local server or static API key is required.

- **Original Song or 2 to 16-Track Album**: Make a single, or plan a cohesive EP or album of 2 to 16 original tracks with included 2K square cover art (`elemusic_create_track`, `elemusic_create_album`). Try asking: *"Plan a four-track synth-pop EP about the last train home. Show me the tracklist and total credit cost before generating."*
- **48 kHz Masters, Brand Jingles & Clean Style Parodies**: Dissect plain-English briefs into exact `44-208 BPM`, key, instrumentation, and prosody-checked lyrics (`elemusic_dissect_style`, `elemusic_craft_lyrics`, `elemusic_plan_style_parody`), then render 48 kHz studio takes mastered to `-14.0 LUFS` (check the returned take status with `elemusic_get_job`).
- **5-Track 480 PPQ DAW MIDI Export (`.mid`)**: Compose multi-section symbolic arrangements (`melody`, `counter`, `chords`, `bass`, `drums` at `480 PPQ`) and export Format-1 `.mid` files (`elemusic_compose_midi_studio`, `elemusic_export_midi`) ready for Logic Pro, Ableton Live, FL Studio, Pro Tools, Reaper, and GarageBand.
- **On-Device Sheet Music (Scanned PDF / Photo OMR), MIDI & Audio Import**: Drop local sheet-music PDFs, photos, MusicXML, MIDI, or voice memos in the browser or inline MCP App dropzone (`ui://elemusic/file-importer`) to arrange your own composition with **eleSheet**. The musician confirms ownership in Create. Third-party covers are unavailable in self-service creation.
- **eleSheet**. Choose `model="eleSheet"` for an Original or your own arrangement. For a US public domain song or album, [review the editions and one total quote](#how-do-i-make-a-song-or-an-album).
- **Interactive Player & Custom Ringtones (`.m4r` / `.mp3`)**: Browse your Library inline (`ui://elemusic/studio-player`), verify `elemusic-provenance/1` SHA-256 receipts (`elemusic_verify_provenance`), and cut `<= 29.0s` iPhone `.m4r` and Android `.mp3` ringtones (`elemusic_unlock_and_download`).
- **MP3 to Sheet Music (93 Instruments) & 2K Song Artwork**: Arrange user-owned MP3, WAV, M4A, or FLAC recordings on-device (`elemusic_start_file_import`, `elemusic_collect_file_import`) into printable PDF, MusicXML, and MIDI scores across 93 transposing instruments ([guide](https://elemusiclabs.com/mp3-to-sheet-music/)), and generate 2K Song Artwork (`elemusic_create_media`).
- **Credit approval**. Show the exact quote and wait for the user to approve the amount before sending confirmation. A quote alone does not spend credits.

---

## Manual setup and command-line examples

- **Visual Setup Guide**: [https://create.elemusiclabs.com/mcp-setup](https://create.elemusiclabs.com/mcp-setup)
- **MCP Tool Guide**: [https://elemusiclabs.com/mcp/](https://elemusiclabs.com/mcp/)
- **Hosted server manifest**: [https://create.elemusiclabs.com/.well-known/mcp.json](https://create.elemusiclabs.com/.well-known/mcp.json)

### Anthropic Claude

In [Claude on the web](https://claude.ai/customize/connectors) or desktop, open **Customize → Connectors → Add custom connector**. Name it **eleMusic Create** and paste the following address.
```text
https://create.elemusiclabs.com/mcp
```

Choose **OAuth**, then **Automatic registration (DCR)** if prompted. Select **Add**, then **Connect**. Sign in to Create and review access. Enable eleMusic Create under **+ → Connectors** in chat. If it’s already listed, connect the existing entry. [Claude’s instructions](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) cover the one-connector limit on Free and managed workspace permissions.

### Claude Code CLI
```bash
claude mcp add --transport http elemusic https://create.elemusiclabs.com/mcp
```

For the optional music workflow skill, choose the [Claude Code plugin route](https://code.claude.com/docs/en/discover-plugins) instead of adding the server twice. Review the repository before running `/plugin marketplace add eleMusicLabs/elemusic-studio-mcp` followed by `/plugin install elemusic-studio@elemusic`.

### ChatGPT on the web

**Set up ChatGPT in a desktop browser only.** Open the [ChatGPT setup guide](https://create.elemusiclabs.com/mcp-setup#chatgpt). In a separate browser tab, type `chatgpt.com` into the address bar and sign in.

1. In **Plugins**, choose **+ → Add custom MCP server**. If **+** or **Add custom MCP server** is missing, custom setup is unavailable in that account or workspace. [Use Create directly](https://create.elemusiclabs.com/login) or ask your workspace admin about access.
2. Enter **eleMusic Create**. For the description, try “Make songs and export MIDI and WAV stems.” Paste `https://create.elemusiclabs.com/mcp` as the server URL and choose **OAuth**. Review the warning and choose **Create as a plugin** if you agree.
3. Review the tools and install the plugin from **Personal plugins** or your workspace. Sign in to Create when prompted.
4. Start a new chat. If Chat and Work are separate, choose **Work**. Type **@**, choose **eleMusic Create**, then try the account check above.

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

Merge the [Cursor configuration](examples/cursor/mcp.json) into `.cursor/mcp.json`. Its top-level key is `mcpServers`.

```json
{"mcpServers":{"elemusic":{"url":"https://create.elemusiclabs.com/mcp"}}}
```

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
- `elemusic_start_file_import` - Open a local picker for your own PDF, score image, audio or MIDI file.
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
- `elemusic_manage_job` - Resume a paused job or stop an active recording after confirmation.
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

For one catalog, pass its `catalog_id` on every download request. Omit it only when the musician explicitly requests the whole Library. If the download tool is missing, use [Bulk catalogs in the Create Library](https://create.elemusiclabs.com/#library) with the same account.

### Local imports and downloads

Compatible clients can render the file importer, MIDI Studio and player inline. Other clients can use the browser link returned by the tool.

When importing a local file, follow the link returned by `elemusic_start_file_import` and review the extracted notes before sharing them. The source file stays on the device. An unopened import lasts 20 minutes. A reviewed result or generated MIDI link lasts 30 minutes. An expired link requires a new request. Pass the selected recording’s take number when requesting playback or a download. If a recording is held, present the returned reason. Confirm a charge only after the user approves the quoted action and amount.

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
