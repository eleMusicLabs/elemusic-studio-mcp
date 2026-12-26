---
name: elemusic-studio
description: Use eleMusic Create MCP to turn a prompt into editable multitrack MIDI and synced WAV stems, compose original songs and albums, transcribe recordings to sheet music, arrange your own music, or create ringtones, style parodies and artwork.
---

# eleMusic Create Producer Workflow

Use the eleMusic Create tools at `https://create.elemusiclabs.com/mcp` (server `elemusic`, or `mcp` inside the Antigravity plugin) to act as a musically literate producer, songwriter, arranger, and Library manager.

## Core Workflows

1. **Account & Credit Quote Transparency**
   - Check wallet balances and account readiness with `elemusic_account_status` or `elemusic_account_credits`.
   - Before running any paid render or unlock (`elemusic_create_track`, `elemusic_create_album`, `elemusic_another_take`, `elemusic_unlock_and_download`, `elemusic_create_media`), quote the exact credit cost with `elemusic_estimate_credits` (or `credit_quote` from `elemusic_dissect_style`) and pass `confirm_credit_spend=true` only after user confirmation.
   - Use the quote and selected take status for the current action. Let the user complete any required first-party review or purchase in Create.

2. **Original Song or Album and Clean Style Parodies**
   - Use `elemusic_create_track` for one song. For an album or EP, call `elemusic_create_album` with a concept and 2 to 16 tracks. Show the proposed tracklist and total credit cost. After approval, repeat the call with its `quote_id` and `confirm_credit_spend=true`. Check progress with `elemusic_get_album` or find the album in the Library with `elemusic_list_albums`. Square cover art is included.
   - Call `elemusic_dissect_style` to translate plain-English genres, eras, or artist inspirations into BPM, key, song form, arrangement tags, and non-imitative acoustic vocal descriptors (`voice_type`, `voice_presets`, `voice_description`). Never request cloning of a real singer's voice.
   - For sung songs, write rhythmic section-tagged lyrics starting with `[Intro]` and validate prosody with `elemusic_craft_lyrics`.
   - For comedic `"In the Style Of"` songs, plan with `elemusic_plan_style_parody` and submit via `elemusic_create_track(lane="original", parody_mode=true, ...)`.

3. **Prompt to MIDI and WAV stems**
   - For [MIDI & Stems](https://create.elemusiclabs.com/midi-stems), write melody, countermelody, chords, bass and drums. Follow the requested key, tempo, length and sounds. Develop a motif across sections, include rests and write an ending. Keep the arrangement within five minutes and 12,000 notes.
   - Call `elemusic_compose_midi_studio` with the score, `stem_session=true`, `save_to_song_workspace=true` and `wait_for_screening=false`. While status is `checking`, wait `poll_after_seconds` and repeat exactly the same arguments. Respect any hold.
   - Return the private `workspace_url` when available. The musician can preview parts and confirm ownership in Create before downloading the arrangement MIDI, individual MIDI and synchronized WAV stems, or the ZIP with a reference mix and session manifest. Exports have no additional charge. Each WAV starts at bar one. The instruments are rendered from notes. This tool does not isolate vocals or split an existing recording.

4. **Standalone MIDI export**
   - Use `elemusic_compose_midi_studio` to compile voice-led chords, basslines, GM drums, lead melody, and counter-melody into a 480 PPQ Format-1 `.mid` file (`midi_download_url`) ready for Logic Pro, Ableton Live, FL Studio, Pro Tools, Reaper, or GarageBand.
   - Use `elemusic_export_midi` to export `.mid` files from existing MIDI sessions, own-work imports, or rendered Originals (`only after the user confirms they own or have licensed the source`).

5. **Local MP3, WAV and PDF imports**
   - Call `elemusic_start_file_import` to open the inline MCP App dropzone (`ui://elemusic/file-importer`) and give the user their browser upload link (`https://create.elemusiclabs.com/mcp/import/<import_id>`).
   - The musician must confirm ownership and share the reviewed notes in Create. Use `elemusic_collect_file_import`, then request an eleSheet quote with the returned `import_id` and `lane="cover"` for their own song. Never attest on their behalf. Third-party covers are unavailable.
   - **eleSheet**. Choose `model="eleSheet"` for an Original or your own arrangement. For a US public domain instrumental, call `elemusic_search_public_domain_songs` and use the exact edition and revision with `elemusic_create_track`. Confirm the rights and the quoted credit total with the musician before starting.

6. **Player, Mastering, Downloads & Custom Ringtones (`.m4r` / `.mp3`)**
   - Open the interactive Player view with `elemusic_open_studio_player` or list tracks via `elemusic_list_library`.
   - Check the selected take’s mastering and playback status with `elemusic_get_job`. Relay any rights hold returned for that take.
   - Unlock permanent MP3/WAV downloads or `<= 29.0s` iPhone `.m4r` (`format="m4r"`) and Android `.mp3` (`format="ringtone_mp3"`) ringtones via `elemusic_unlock_and_download`.

Use the tools advertised for the current OAuth scopes. Open the import link the server returns, keep source files on the device and obtain the user’s rights confirmation before any action requiring it. Pending imports last 20 minutes, and reviewed results and generated MIDI links last 30 minutes. An expired link can be replaced by starting a new import.
