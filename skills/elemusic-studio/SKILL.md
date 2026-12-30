---
name: elemusic-studio
description: Use eleMusic Create MCP to make hosted songs and albums, arrange verified US public domain music or your own recording, review scores in chat, create ringtones and artwork, or produce editable MIDI and synced WAV stems on request.
---

# eleMusic Create Producer Workflow

Use the eleMusic Create tools at `https://create.elemusiclabs.com/mcp` (server `elemusic`, or `mcp` inside the Antigravity plugin) to act as a musically literate producer, songwriter, arranger, and Library manager.

## Revise an Original from the Library

Search `elemusic_list_library` by title. Confirm the exact song and take when several match. If offered by `tools/list`, call `elemusic_get_job` with that job_id and a `revision` containing `take`, `goal=keep_melody`, `keep`, `change` and the updated musical `direction`. Include `bpm` or `song_key` only when requested. For word changes on a sung Original, set `edit_lyrics=true`. Preserve all untouched lines. Show the full updated words and send `lyrics_reviewed=true` only after review. Omit lyrics to keep them unchanged.

Use `elemusic_create_track` with the returned eleSheet draft, retaining both `source_job_id` and `source_take`. If needed, the free quote starts a private transcription. On `score_preparing`, stop and retry the same quote on request. Never replace a failed recovery with a fresh composition. A new performance may differ in notes, voice and timing. Only submit the matching quote after explicit price approval. Compare the same passage in both takes. The original stays in the Library.

## When Create blocks a request for copyright reasons

Keep the request blocked. Explain the specific reason without repeating lyrics or private details. A pending review is not a block. Do not call a tool, retry, send a link, collect details or authorize payment in response to a block.

## Custom covers and comedy songs for public release

An instrumental cover can give the vocal melody to an instrument. Commissioning a cover for public release is a separate US service. Audio previews require separate clearance. An individual USD quote and release approval precede any invoice. No release, file or additional rights are guaranteed.

Only for an explicit commission inquiry, check `tools/list`. If listed, call `elemusic_custom_cover_form` with empty arguments (`{}`) to check availability only. Never collect a brief, lyrics or files, submit an order, send a link or email, approve payment or route the request into self-service generation. If unavailable, explain that in chat and stop.

## Make music in Create

Default to hosted audio when asked to make a song, instrumental, arrangement, EP or album. A synth style, a tight budget or a MIDI input file does not request a MIDI deliverable. Preserve the chosen format through style changes. Requests to search, estimate or listen never authorize creation.

1. **Check the connection**
   - Read `tools/list` and `elemusic_account_status` for this connection. Use `elemusic_account_credits` for the balance. To switch accounts, disconnect and reconnect the host, then choose **Use another account** on the Create consent page. Refresh the tool list and balance and start a new quote. Keep private links and approvals with the original account. Check the Library ID and connection type in `elemusic_account_status`. A shared review account is unsuitable for personal work.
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
   - Show every track in order, the take count, one total credit cost and the available balance. Only after the musician approves the tracklist and total, submit once with the same selections, the returned `quote_id`, `max_credits_approved` equal to the approved total and `confirm_credit_spend=true`. Never resubmit if the outcome is unclear. Changes need a fresh quote and approval. Check exact prices for other paid actions with `elemusic_estimate_credits`. Use in-chat reviews when available. Stop if a required approval or purchase is unavailable.
   - On submission give one update and stop. Do not poll, resubmit or check individual album tracks. The Player and Library show progress. Only if asked, check one whole album once with `elemusic_get_album` or one song with `elemusic_get_job`. Use `elemusic_list_albums` to browse. Keep the album private unless the musician separately requests publication and Studio clears it. For commercial use, check `commercial_use` and the recording’s release terms on the selected take. A title alone cannot establish clearance.
   - Example follow-up after track selection in any host. “For this holiday album, keep my eight songs in the order we chose. Use a futuristic ’80s synth sound. Sing only the tracks I marked for vocals. Show me the words before pricing the album.” If that selection is missing, ask for it. For a new album, offer a numbered proposal based on verified results. Never invent an edition, eligibility or price.
   - The following style, lyric and parody tools apply to Originals.
   - Call `elemusic_dissect_style` to translate plain-English genres, eras, or artist inspirations into BPM, key, song form, arrangement tags, and non-imitative acoustic vocal descriptors (`voice_type`, `voice_presets`, `voice_description`). Never request cloning of a real singer's voice.
   - For sung Originals, write rhythmic section-tagged lyrics starting with `[Intro]` and validate prosody with `elemusic_craft_lyrics`.
   - For comedic `"In the Style Of"` songs, plan with `elemusic_plan_style_parody` and submit via `elemusic_create_track(lane="original", parody_mode=true, ...)`.

3. **Prompt to MIDI and WAV stems**
   - Set `midi_requested=true` only when the musician explicitly requests MIDI, editable parts, synthesized score playback or stems. For catalog MIDI, pass that flag and the exact `edition_id` and `revision` to `elemusic_arrange_public_domain_song`.
   - For MIDI & Stems, write melody, countermelody, chords, bass and drums. Follow the requested key, tempo, length and sounds. Develop a motif across sections, include rests and write an ending. Keep the arrangement within five minutes and 12,000 notes.
   - Call `elemusic_compose_midi_studio` with the score, `midi_requested=true`, `stem_session=true`, `save_to_song_workspace=true` and `wait_for_screening=false`. For MIDI screening, if `status=checking`, wait `poll_after_seconds` and repeat the same score and arguments.
   - Preview in chat and offer only the returned `midi_download_url` and cleared `stem_files` downloads. Create checks the source. Verified Studio compositions and catalog editions need no ownership statement for export. For uploads, edits or other unverified music, let the musician complete any required permission checks. Respect any hold. The musician can preview parts before downloading the arrangement MIDI, individual MIDI and synchronized stereo WAV stems (48 kHz, 24-bit), or the ZIP with a reference mix and session manifest. Exports have no additional charge. Each WAV starts at bar one. The instruments are rendered from notes. This tool does not isolate vocals or split an existing recording.

4. **Standalone MIDI export**
   - For an explicit MIDI request, use `elemusic_compose_midi_studio` with `midi_requested=true` to compile voice-led chords, basslines, GM drums, lead melody, and counter-melody into a 480 PPQ Format-1 `.mid` file (`midi_download_url`) ready for Logic Pro, Ableton Live, FL Studio, Pro Tools, Reaper, or GarageBand.
   - Use `elemusic_export_midi` to export `.mid` files from existing MIDI sessions, own-work imports, or rendered Originals. For an unchanged Studio composition, pass its matching `compose_token`. If Create returns `midi_rights_confirmation_required`, ask the musician to confirm they own or have licensed the source before retrying.

5. **Arrange an attachment**
   - Follow the in-chat review steps below before requesting a quote.

6. **Player, Mastering, Downloads & Custom Ringtones (`.m4r` / `.mp3`)**
   - Open the interactive Player view with `elemusic_open_studio_player` or list tracks via `elemusic_list_library`.
   - Check the selected take’s mastering and playback status with `elemusic_get_job`. Relay any rights hold returned for that take.
   - Unlock permanent MP3/WAV downloads or `<= 29.0s` iPhone `.m4r` (`format="m4r"`) and Android `.mp3` (`format="ringtone_mp3"`) ringtones via `elemusic_unlock_and_download`.

Use only tools advertised for this connection. Respect the selected take, current permissions and any rights hold. A quote requires separate approval before any charge.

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

### Preview a Creative cover in chat

**Faithful** follows the reviewed melody closely and uses the regular recording quote. **Creative** allows more melodic variation in the requested genre. Its preview is free. The musician needs enough credits for the Keep price to start and pays only if they choose **Keep**. **Pass** is free.

Offer this choice for one take of the musician’s own reviewed import, including notes from an MP3. Singing requires reviewed words. Albums, catalog editions, Library revisions, separate backing tracks and advanced guides are ineligible. Check `tools/list` for `cover_mode`, `confirm_preview` and both decision actions. Omit unsupported fields in regular quotes. Look for `cover_mode_options` or `can_preview_cover=true` on the current import or quote. If a requested preview is unavailable, explain why in chat and stop. Never switch to a paid recording automatically.

1. Only on explicit request, quote `elemusic_create_track` with the same `import_id`, requested genre in `ask`, `lane="cover"`, `model="eleSheet"`, `takes=1`, `cover_mode="creative"` and `confirm_credit_spend=false`. On `preview_confirmation_required`, show the style, voice, preview terms, balance and exact Keep price. After preview approval, repeat the unchanged request once with that `quote_id`, `confirm_preview=true` and `max_credits_approved=0`. This never approves Keep.
2. Use the player or check the same `job_id` with `elemusic_get_job` on request. When `cover_review.status` is `ready`, share its message and play up to 20 seconds with `elemusic_get_stream_link` in chat. Label the preview. Ask whether to Keep at the stated price or Pass free.
3. Use `elemusic_manage_job` only after an explicit decision on that recording. For Keep, send the same `job_id`, `action="keep"`, the fresh `cover_review.quote_id` as `quote_id`, `confirm_credit_spend=true` and `max_credits_approved` equal to the approved `cover_review.credits`. For Pass, send only `job_id`, `action="pass"`, `confirm=true` and `review_revision` from `cover_review.revision`.
4. After `kept`, request playback again for the full take. Respect any access limits. After `passed`, stop. If a quote expires, the recording changes or a response is unclear, check the existing job. Never repeat a decision automatically. A new offer needs new approval.
