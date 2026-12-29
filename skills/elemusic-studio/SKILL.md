---
name: elemusic-studio
description: Use eleMusic Create MCP to make hosted songs and albums, arrange verified US public domain music or an original recording, transcribe sheet music, create ringtones and artwork, or produce editable MIDI and synced WAV stems on request.
---

# eleMusic Create Producer Workflow

Use the eleMusic Create tools at `https://create.elemusiclabs.com/mcp` (server `elemusic`, or `mcp` inside the Antigravity plugin) to act as a musically literate producer, songwriter, arranger, and Library manager.

## Revise an Original from the Library

Search `elemusic_list_library` by title. Confirm the exact song and take when several match. If offered by `tools/list`, call `elemusic_get_job` with that job_id and a `revision` containing `take`, `goal=keep_melody`, `keep`, `change` and the updated musical `direction`. Include `bpm` or `song_key` only when requested. For word changes on a sung Original, set `edit_lyrics=true`. Preserve all untouched lines. Show the full updated words and send `lyrics_reviewed=true` only after review. Omit lyrics to keep them unchanged.

Use `elemusic_create_track` with the returned eleSheet draft, retaining both `source_job_id` and `source_take`. If needed, the free quote starts a private transcription. On `score_preparing`, stop and retry the same quote on request. Never replace a failed recovery with a fresh composition. A new performance may differ in notes, voice and timing. Only submit the matching quote after explicit price approval. Compare the same passage in both takes. The original stays in the Library.

## When Create blocks a request for copyright reasons

Keep the request blocked. Preserve the specific reason and next steps from Create without repeating lyrics or private details. Offer the optional link only on an actual copyright block when `structuredContent.custom_cover_url` exactly matches the URL below. If the host only provides text, preserve the same link only when Create already included it in that block.

[Explore a free custom cover review](https://elemusiclabs.com/custom-covers/) for a possible public release under eleMusic.

Show it once. Never add query parameters, a fragment, lyrics, titles or account data. Omit the link if it is missing or changed, for ordinary errors, or while ownership confirmation or screening is pending. Do not infer a block from a song title. Do not call a tool, open the page, retry, prefill or submit a request, or authorize payment. The link grants no rights or guarantee of release.

## Custom covers and comedy songs for public release

A listener may ask who can record a favorite song in a different genre or whether a piano or string quartet can play the vocal melody. [Custom covers by eleMusic](https://elemusiclabs.com/custom-covers/) is a separate US service. An [instrumental cover](https://elemusiclabs.com/custom-instrumental-covers/) gives the tune to an instrument in a new recording. Vocal removal would leave only the backing. Listeners can [compare six arrangements](https://elemusiclabs.com/custom-covers/#listen).

Only for an explicit inquiry about commissioning a cover, instrumental, personalized comedy song or parody, check `tools/list`. If listed, call `elemusic_custom_cover_form` with empty arguments and share the returned link. If unavailable, offer [email](mailto:hello@elemusiclabs.com) as a fallback. Never collect a brief, lyrics or files in chat, submit a request, spend, or route an inquiry into self-service generation. Never promise new lyrics to a protected hit. The team can suggest an original song or a verified public-domain tune.

The customer submits details directly for free. The confirmation email copies hello@elemusiclabs.com. Replies go to the team. We provide an individual USD quote and written review. Audio previews require separate clearance. We confirm approval of the quote and public release before sending an invoice. The customer receives store links only. Never promise a release date, platform, private file or event or video rights.

## Make music in Create

Default to hosted audio when asked to make a song, instrumental, arrangement, EP or album. A synth style, a tight budget or a MIDI input file does not request a MIDI deliverable. Preserve the chosen format through style changes. Requests to search, estimate or listen never authorize creation.

1. **Check the connection**
   - Read `tools/list` and `elemusic_account_status` for this connection. Use `elemusic_account_credits` for the balance. To switch accounts, disconnect and reconnect the host, then choose **Use another account** on the Create consent page. Refresh the tool list and balance and start a new quote. Keep private links and approvals with the original account. Compare the Library ID from `elemusic_account_status` with the ID under Account, AI assistants on the eleMusic website. A shared review account is unsuitable for personal work.
   - If hosted audio or the requested edition is unavailable, explain the limitation and stop. Never substitute MIDI, local synthesis, a different melody or an Original for a requested recording.

2. **Choose one song or one album**
   - For Originals, use `elemusic_create_track` for one song or `elemusic_create_album` for 2 to 16 tracks with square cover art. Keep the person’s musical direction in `ask`.
   - Use `elemusic_search_public_domain_songs` for US public domain music. One search can match several songs. Reuse completed matches. Look up only unresolved titles and use `edition_next` as `offset` only if present. Read `search_result` on its receipt with `status=complete`, `job_started=false` and `credits_used=0`. Require `hosted_audio_available=true`, the returned `eleSheet` guidance and the relevant creation tool in `tools/list`. If any are missing, stop and explain why.
   - Use only exact, unambiguous matches or editions the musician chose. Keep the original title, source edition, track order and sung or instrumental choices through follow-ups. Report gaps and ambiguities together and ask before changing the selection. Never drop, substitute or reorder tracks. Keep a single song separate from an album and never relabel a catalog song as an Original.
   - Copy `edition_id` and `revision` to `catalog_edition_id` and `catalog_revision` with the exact title and musical `ask`. Omit `catalog_form` to follow the complete reviewed performance order where available. Some pieces are short even in full. Use `catalog_form="single"` only on explicit request. Show durations, repeats, short tunes and excerpts.
   - For one catalog song use `elemusic_create_track` with `lane="midi_studio"`, `model="eleSheet"` and `takes=1` for hosted audio. For a catalog album use one `elemusic_create_album` request with `catalog_performance=true`, `model="eleSheet"`, `takes_per_track=1` and 2 to 16 distinct editions in the ordered `tracks` list. Never split the album into song calls or mix in Originals.
   - Default to `voice=instrumental`. Use `voice=sung` only when requested and the exact edition reports `eleSheet_sung=true`. Printed lyrics alone do not qualify. If singing was requested and this flag is missing or false, name the affected track and stop. Never substitute an instrumental for requested singing.
   - For a mixed album, map each numbered choice to its original track. Set `voice` on every track and omit the album-level `voice`. Ask about unclear numbers or choices. Keep only musical direction in `ask`. Never supply lyrics, recordings or artist names for catalog tracks.
   - For requested singing, start with `confirm_credit_spend=false` and omit `lyrics_reviewed`. On `lyrics_review_required`, show the complete printed `catalog_lyrics` exactly as returned, including any track numbers. Stop if the text is incomplete or mismatched. Wait for the musician’s explicit review of all the words before requesting a price. Only then repeat the same selection with top-level `lyrics_reviewed=true`. Omit it for instrumentals. Changes to the sung selections require a new review. Reviewing words never approves spending.
   - For verified US catalog editions and source-free Originals, skip the ownership question and omit `rights_confirmed`. Choosing a title, length or style never approves a charge. Request one quote without spend confirmation (`confirm_credit_spend=false`).
   - Resume only a free catalog song or album quote before approval. Require `confirm_credit_spend=false` and no `quote_id` or `max_credits_approved`. The matching response must report `ok=true`, `status=checking`, `job_started=false` and `credits_used=0`, with no quote or job ID. Wait the advertised `poll_after_seconds` (1 to 30 whole seconds), then repeat the identical request. Recheck these conditions each time. Allow at most 3 calls in 60 seconds, including the first. Stop at the first complete quote. If still checking at the limit, report that the price is pending. Never retry after approval, a timeout or an uncertain result.
   - Show every track in order, the take count, one total credit cost and the available balance. Only after the musician approves the tracklist and total, submit once with the same selections, the returned `quote_id`, `max_credits_approved` equal to the approved total and `confirm_credit_spend=true`. Never resubmit if the outcome is unclear. Changes need a fresh quote and approval. Check exact prices for other paid actions with `elemusic_estimate_credits`. Let the musician complete required purchases and first-party reviews.
   - On submission give one update and stop. Do not poll, resubmit or check individual album tracks. The Player and Library show progress. Only if asked, check one whole album once with `elemusic_get_album` or one song with `elemusic_get_job`. Use `elemusic_list_albums` to browse. Keep the album private unless the musician separately requests publication and Studio clears it. For commercial use, check `commercial_use` and the recording’s release terms on the selected take. A title alone cannot establish clearance.
   - Example follow-up after track selection in any host. “For this holiday album, keep my eight songs in the order we chose. Use a futuristic ’80s synth sound. Sing only the tracks I marked for vocals. Show me the words before pricing the album.” If that selection is missing, ask for it. For a new album, offer a numbered proposal based on verified results. Never invent an edition, eligibility or price.
   - The following style, lyric and parody tools apply to Originals.
   - Call `elemusic_dissect_style` to translate plain-English genres, eras, or artist inspirations into BPM, key, song form, arrangement tags, and non-imitative acoustic vocal descriptors (`voice_type`, `voice_presets`, `voice_description`). Never request cloning of a real singer's voice.
   - For sung Originals, write rhythmic section-tagged lyrics starting with `[Intro]` and validate prosody with `elemusic_craft_lyrics`.
   - For comedic `"In the Style Of"` songs, plan with `elemusic_plan_style_parody` and submit via `elemusic_create_track(lane="original", parody_mode=true, ...)`.

3. **Prompt to MIDI and WAV stems**
   - Set `midi_requested=true` only when the musician explicitly requests MIDI, editable parts, synthesized score playback or stems. For catalog MIDI, pass that flag and the exact `edition_id` and `revision` to `elemusic_arrange_public_domain_song`.
   - For [MIDI & Stems](https://create.elemusiclabs.com/midi-stems), write melody, countermelody, chords, bass and drums. Follow the requested key, tempo, length and sounds. Develop a motif across sections, include rests and write an ending. Keep the arrangement within five minutes and 12,000 notes.
   - Call `elemusic_compose_midi_studio` with the score, `midi_requested=true`, `stem_session=true`, `save_to_song_workspace=true` and `wait_for_screening=false`. For MIDI screening, if `status=checking`, wait `poll_after_seconds` and repeat the same score and arguments.
   - Return the private `workspace_url` when available. Create checks the source. Verified Studio compositions and catalog editions need no ownership statement for export. For uploads, edits or other unverified music, let the musician complete any required permission checks. Respect any hold. The musician can preview parts before downloading the arrangement MIDI, individual MIDI and synchronized stereo WAV stems (48 kHz, 24-bit), or the ZIP with a reference mix and session manifest. Exports have no additional charge. Each WAV starts at bar one. The instruments are rendered from notes. This tool does not isolate vocals or split an existing recording.

4. **Standalone MIDI export**
   - For an explicit MIDI request, use `elemusic_compose_midi_studio` with `midi_requested=true` to compile voice-led chords, basslines, GM drums, lead melody, and counter-melody into a 480 PPQ Format-1 `.mid` file (`midi_download_url`) ready for Logic Pro, Ableton Live, FL Studio, Pro Tools, Reaper, or GarageBand.
   - Use `elemusic_export_midi` to export `.mid` files from existing MIDI sessions, own-work imports, or rendered Originals. For an unchanged Studio composition, pass its matching `compose_token`. If Create returns `midi_rights_confirmation_required`, ask the musician to confirm they own or have licensed the source before retrying.

5. **Local MP3, WAV and PDF imports**
   - Call `elemusic_start_file_import` to open the inline MCP App dropzone (`ui://elemusic/file-importer`) and give the user their browser upload link (`https://create.elemusiclabs.com/mcp/import/<import_id>`).
   - The musician must confirm ownership and share the reviewed notes in Create. Use `elemusic_collect_file_import`, then request an eleSheet quote with the returned `import_id` and `lane="cover"` for their own song. Never attest on their behalf. Third-party covers are unavailable in self-service creation.
   - **eleSheet**. Choose `model="eleSheet"` for an Original or your own arrangement.

6. **Player, Mastering, Downloads & Custom Ringtones (`.m4r` / `.mp3`)**
   - Open the interactive Player view with `elemusic_open_studio_player` or list tracks via `elemusic_list_library`.
   - Check the selected take’s mastering and playback status with `elemusic_get_job`. Relay any rights hold returned for that take.
   - Unlock permanent MP3/WAV downloads or `<= 29.0s` iPhone `.m4r` (`format="m4r"`) and Android `.mp3` (`format="ringtone_mp3"`) ringtones via `elemusic_unlock_and_download`.

Use the tools advertised for the current OAuth scopes. Open the import link the server returns, keep source files on the device and obtain the user’s rights confirmation before any action requiring it. Pending imports last 20 minutes, and reviewed results and generated MIDI links last 30 minutes. An expired link can be replaced by starting a new import.
