import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
const read = name => readFileSync(new URL('../'+name, import.meta.url), 'utf8');
const json = name => JSON.parse(read(name));
const url = 'https://create.elemusiclabs.com/mcp';
const guides = ['README.md', 'GEMINI.md', 'skills/elemusic-studio/SKILL.md'];
const documentedTools = cap => [...cap.fullTools, cap.customCoverReferral.tool, ...cap.bulkCatalog.tools.map(t => t.tool)];
test('release metadata, registry identity and existing host match', () => {
  const pkg = json('package.json');
  assert.equal(pkg.name, '@elemusic/mcp');
  assert.match(pkg.version, /^\d+\.\d+\.\d+$/);
  for (const name of ['plugin.json','.claude-plugin/plugin.json','.antigravity-plugin/plugin.json','.cursor-plugin/plugin.json','gemini-extension.json']) assert.equal(json(name).version, pkg.version, name);
  // The hosted server and the connector package have independent release versions.
  assert.equal(json('server.json').version, '1.5.1');
  assert.equal(json('server.json').name, pkg.mcpName);
  assert.equal(pkg.mcpName, 'com.elemusiclabs/mcp');
  assert.deepEqual(json('server.json').remotes, [{type:'streamable-http',url}]);
  assert.equal(read('CITATION.cff').match(/^version: "([^"]+)"$/m)?.[1], pkg.version);
});
test('registry, installer listings and guides surface the saved MIDI and WAV workflow', () => {
  const server = json('server.json');
  assert.ok(server.description.length <= 100);
  assert.deepEqual(server.icons, [
    {src: 'https://create.elemusiclabs.com/apple-touch-icon.png', mimeType: 'image/png', sizes: ['180x180']},
  ]);
  assert.equal(server.description, 'eleMusic MCP connector for Claude and ChatGPT. Make songs, albums, MIDI, WAV stems and ringtones.');
  const pkg = json('package.json');
  assert.match(pkg.description, /Official eleMusic Create MCP connector for Claude and ChatGPT/);
  for (const tag of ['elemusic-create', 'music-mcp', 'mcp-connector', 'claude-connector', 'chatgpt-plugin', 'prompt-to-midi', 'multitrack-midi', 'wav-stems']) {
    assert.ok(pkg.keywords.includes(tag), tag);
  }
  const listings = [
    pkg, json('plugin.json'), json('gemini-extension.json'),
    json('.claude-plugin/marketplace.json').plugins[0],
    json('.claude-plugin/plugin.json'), json('.antigravity-plugin/plugin.json'), json('.cursor-plugin/plugin.json'),
  ];
  for (const listing of listings) {
    assert.match(listing.description, /hosted songs and albums.*MIDI.*WAV stems/i, listing.name);
    assert.match(listing.description, /eleMusic Create MCP connector/, listing.name);
  }
  const cap = json('reference/capabilities.json');
  const session = cap.midiAndStems;
  assert.equal(session.tool, 'elemusic_compose_midi_studio');
  assert.ok(cap.fullTools.includes(session.tool) && !cap.readOnlyTools.includes(session.tool));
  assert.equal(session.scope, 'studio:create');
  assert.ok(cap.fullScopes.includes(session.scope));
  assert.ok(!('guide' in session || 'workspaceField' in session));
  assert.deepEqual(session.options, {midi_requested:true, stem_session:true, save_to_song_workspace:true, wait_for_screening:false});
  assert.deepEqual(session.parts, ['melody', 'counter', 'chords', 'bass', 'drums']);
  assert.deepEqual(session.directFiles, ['midi_download_url', 'stem_files']);
  for (const file of guides) {
    const guide = read(file);
    for (const text of [session.tool, ...session.directFiles, 'poll_after_seconds', 'WAV stems']) {
      assert.ok(guide.includes(text), file+' missing '+text);
    }
    for (const [key, value] of Object.entries(session.options)) {
      assert.ok(guide.includes(key+'='+value), file+' missing '+key);
    }
  }
});
test('catalog audio keeps one ordered album and one approved total across hosts', () => {
  const cap = json('reference/capabilities.json');
  const {hostedAudio: audio, catalogAudio: catalog} = cap;
  assert.equal(audio.defaultForCreation, true);
  assert.equal(audio.automatic_polling, false);
  assert.deepEqual([audio.trackTool, audio.albumTool], ['elemusic_create_track', 'elemusic_create_album']);
  assert.deepEqual([audio.minTracks, audio.maxTracks], [2, 16]);
  assert.equal(catalog.searchTool, 'elemusic_search_public_domain_songs');
  assert.ok(cap.readOnlyTools.includes(catalog.searchTool));
  assert.deepEqual(catalog.trackOptions, {lane:'midi_studio', model:'eleSheet', takes:1, voice:'instrumental'});
  assert.deepEqual(catalog.albumOptions, {catalog_performance:true, model:'eleSheet', takes_per_track:1});
  assert.deepEqual(catalog.editionFields, {edition_id:'catalog_edition_id', revision:'catalog_revision'});
  assert.equal(catalog.availabilityField, 'hosted_audio_available');
  assert.match(catalog.albumSelection, /one elemusic_create_album.*ordered tracks.*one album quote/);
  assert.match(catalog.albumSelection, /verifies each edition, revision and requested form/);
  for (const file of guides) {
    const guide = read(file);
    const tokens = [audio.trackTool, audio.albumTool, catalog.searchTool, catalog.availabilityField,
      ...Object.values(catalog.editionFields), 'catalog_performance=true', 'model="eleSheet"', 'takes_per_track=1',
      '2 to 16', 'ordered', 'one total credit cost', 'quote_id',
      'elemusic_get_album', 'Do not poll'];
    for (const token of tokens) assert.ok(guide.includes(token), file+' missing '+token);
    assert.match(guide, /Never split (an|the) album/i, file);
  }
  for (const file of [...guides, 'reference/capabilities.json']) {
    const instructions = file.endsWith('.json') ? audio.approval : read(file).replaceAll('`', '').replaceAll('\n', ' ');
    assert.match(instructions, /verified US catalog editions and source-free Originals.*omit .?rights_confirmed/, file);
    assert.doesNotMatch(read(file), /rights_confirmed\s*=\s*true|confirm rights, then price/i, file);
    assert.match(instructions, /title, length or style never approves a charge/i, file);
    assert.match(instructions, /one quote without spend confirmation.*confirm_credit_spend=false.*every track in order.*one total credit cost.*approves the tracklist and total, submit once.*returned quote_id, max_credits_approved equal to the approved total and confirm_credit_spend=true/, file);
    assert.match(instructions, /Never resubmit if the outcome is unclear.*fresh quote and approval/, file);
  }
  for (const selection of [catalog.editionSelection, ...guides.map(read)]) {
    assert.match(selection, /instrumental/i);
    assert.match(selection.replaceAll('`', ''), /Omit catalog_form.*complete reviewed performance order where available.*short even in full.*catalog_form="single" only on explicit request/);
  }
});

test('a completed lookup and the exact edition both gate catalog singing', () => {
  const {catalogAudio: c} = json('reference/capabilities.json');
  const {vocals: v} = c;
  assert.equal(v.editionFlag, 'eleSheet_sung');
  assert.match(c.lookup, /One search can match several songs.*Reuse completed matches.*only unresolved titles.*edition_next as offset only if present/);
  assert.match(c.releaseTerms, /Keep the album private.*separately requests publication.*Studio clears it.*commercial_use/);
  assert.match(c.lookup, /search_result.*status=complete.*job_started=false.*credits_used=0/);
  assert.match(c.lookup, /hosted_audio_available=true.*eleSheet.*tools\/list.*missing, stop/);
  assert.match(v.selection, /Default to voice=instrumental.*voice=sung only when requested.*exact edition.*eleSheet_sung=true/);
  assert.match(v.selection, /Printed lyrics alone do not qualify.*missing or false.*stop.*Never substitute an instrumental/);
  for (const file of guides) {
    const guide = read(file).replaceAll('`', '');
    for (const rule of [c.lookup, v.selection, c.releaseTerms]) assert.ok(guide.includes(rule), file+' search or release guidance');
    assert.doesNotMatch(guide, /private instrumentals?|catalog audio is instrumental|wants catalog vocals, explain|request includes singing, explain the restriction/i, file);
  }
});

test('mixed albums retain the chosen order, exact editions and numbered voices across clients', () => {
  const {catalogAudio: c} = json('reference/capabilities.json');
  assert.match(c.editionSelection, /original title, source edition, track order.*Never drop, substitute or reorder tracks/);
  assert.match(c.vocals.mixedAlbum, /numbered choice to its original track.*voice on every track.*omit the album-level voice.*Ask about unclear/);
  assert.match(c.vocals.mixedAlbum, /musical direction in ask.*Never supply lyrics, recordings or artist names/);
  const {request, missingContext} = c.followupExample;
  assert.match(request, /^For this holiday album, keep my eight songs in the order we chose.*marked for vocals.*before pricing/);
  assert.match(missingContext, /selection is missing, ask.*numbered proposal based on verified results/);
  assert.doesNotMatch(request, /[0-9]{4}|edition_id|quote_id|credits|lyrics_reviewed|confirm_credit_spend/);
  for (const file of guides) {
    const guide = read(file).replaceAll('`', '');
    for (const rule of [c.vocals.mixedAlbum, request, missingContext]) assert.ok(guide.includes(rule), file+' selection guidance');
    assert.match(guide, /never relabel a catalog song as an Original/i, file);
    assert.match(guide, /elemusic_create_track.*lane="midi_studio".*takes=1.*elemusic_create_album.*catalog_performance=true/i, file);
  }
});

test('full lyric review precedes the free price and remains distinct from payment', () => {
  const {catalogAudio: c} = json('reference/capabilities.json');
  const review = c.vocals.review;
  assert.match(review, /confirm_credit_spend=false and omit lyrics_reviewed.*lyrics_review_required.*complete printed catalog_lyrics exactly as returned/);
  assert.match(review, /incomplete or mismatched.*explicit review.*before requesting a price.*top-level lyrics_reviewed=true.*Omit it for instrumentals/);
  assert.match(review, /new review.*never approves spending/);
  for (const file of guides) {
    const guide = read(file).replaceAll('`', '');
    const start = guide.indexOf(review);
    assert.ok(start > guide.indexOf(c.vocals.selection) && start < guide.indexOf('Request one quote'), file+' review order');
    assert.ok(guide.indexOf('Request one quote') < guide.indexOf('confirm_credit_spend=true'), file+' payment order');
  }
});

test('only a matching free catalog check can resume before a single price review', () => {
  const {catalogAudio: {pendingQuote}} = json('reference/capabilities.json');
  assert.match(pendingQuote, /only a free catalog song or album quote before approval.*confirm_credit_spend=false and no quote_id or max_credits_approved/);
  assert.match(pendingQuote, /matching response.*ok=true, status=checking, job_started=false and credits_used=0, with no quote or job ID/);
  assert.match(pendingQuote, /Wait the advertised poll_after_seconds \(1 to 30 whole seconds\), then repeat the identical request/);
  assert.match(pendingQuote, /Recheck these conditions each time.*at most 3 calls in 60 seconds, including the first.*Stop at the first complete quote/);
  assert.match(pendingQuote, /report that the price is pending.*Never retry after approval, a timeout or an uncertain result/);
  for (const file of guides) {
    const text = read(file).replaceAll('`', '');
    const checking = text.indexOf(pendingQuote);
    assert.ok(checking > text.indexOf('Request one quote') && checking < text.indexOf('Show every track in order'), file);
  }
});

test('the downloaded stereo WAV stems use the full export format', () => {
  const {midiAndStems} = json('reference/capabilities.json');
  for (const text of [midiAndStems.description, ...guides.map(read)]) {
    assert.ok(text.includes('stereo WAV stems (48 kHz, 24-bit)'));
    assert.doesNotMatch(text, /WAV stems \(44\.1 kHz|WAV stems \([^)]*16-bit/);
  }
});

test('verified exports bypass only the ownership question and preserve import checks', () => {
  for (const file of [...guides, 'reference/capabilities.json']) {
    const instructions = read(file);
    assert.match(instructions, /Verified Studio compositions and catalog editions need no ownership statement for export/, file);
    assert.match(instructions, /uploads, edits or other unverified music.*permission checks.*Respect any hold/, file);
    assert.doesNotMatch(instructions, /confirm in Create that the music is yours|confirm ownership in Create (?:to (?:download|export)|before downloading)/i, file);
  }
  for (const file of guides) {
    assert.match(read(file), /confirm(?:s)? ownership.*Third-party covers are unavailable/i, file);
  }
  assert.match(read('skills/elemusic-studio/SKILL.md'), /unchanged Studio composition.*compose_token.*midi_rights_confirmation_required.*before retrying/);
});

test('MIDI requires an explicit choice, including for historical arrangements', () => {
  const cap = json('reference/capabilities.json');
  assert.equal(cap.catalogMidi.tool, 'elemusic_arrange_public_domain_song');
  assert.deepEqual(cap.catalogMidi.options, {midi_requested:true});
  assert.match(cap.hostedAudio.unavailable, /Never substitute MIDI, local synthesis/);
  const screening = 'For MIDI screening, if status=checking, wait poll_after_seconds and repeat the same score and arguments.';
  assert.ok(cap.midiAndStems.description.includes(screening));
  for (const file of guides) {
    const guide = read(file);
    assert.ok(guide.indexOf('hosted audio') < guide.indexOf(cap.catalogMidi.tool), file);
    assert.match(guide, /[Nn]ever substitute MIDI, local synthesis/, file);
    assert.match(guide, /midi_requested=true` only (for an explicit|when the musician explicitly)/, file);
    assert.ok(guide.includes(cap.catalogMidi.tool), file);
    assert.ok(guide.replaceAll('`', '').includes(screening), file);
  }
});

test('account changes require reconnecting and a new quote', () => {
  const cap = json('reference/capabilities.json');
  assert.equal(cap.account.tool, 'elemusic_account_status');
  for (const guide of [...guides.map(read), cap.account.switch]) {
    for (const token of ['disconnect', 'reconnect', 'use another account', 'new quote']) {
      assert.ok(guide.toLowerCase().includes(token), 'missing '+token);
    }
  }
});

test('each client reads its own configuration format', () => {
  assert.deepEqual(json('examples/vscode/mcp.json'), {servers:{elemusic:{type:'http',url}}});
  assert.equal(json('examples/cursor/mcp.json').mcpServers.elemusic.url,url);
  assert.equal(json('.mcp.json').mcpServers.elemusic.url,url);
  assert.equal(json('gemini-extension.json').mcpServers.elemusic.httpUrl,url);
  assert.deepEqual(json('mcp_config.json').mcpServers, {mcp:{serverUrl:url}});
  assert.match(read('examples/codex/config.toml'), /\[mcp_servers\.elemusic\]/);
  assert.ok(read('examples/codex/config.toml').includes('url = "'+url+'"'));
});
test('Antigravity keeps qualified tool names within its 64-character limit', () => {
  const plugin = json('.antigravity-plugin/plugin.json');
  const [server] = Object.keys(json('mcp_config.json').mcpServers);
  const prefix = `mcp_${plugin.name}_${server}_`;
  // Extra names cover gated, app-only and compatibility tools outside the standard grant.
  const names = [...documentedTools(json('reference/capabilities.json')),
    'elemusic_app_submit_symbolic', 'elemusic_breakdown_audio', 'elemusic_export_practice_mix',
    'elemusic_master_take', 'elemusic_plan_music_video', 'elemusic_prepare_local_import_handoff',
    'elemusic_reroll_music_video_shot', 'elemusic_set_media_settings'];
  for (const name of names) {
    assert.ok((prefix + name).length <= 64, prefix + name);
  }
  assert.equal(plugin.suggestedPrompts.length, 3);
  assert.ok(plugin.suggestedPrompts.every(prompt => typeof prompt === 'string' && prompt.trim()));
});
test('documented tools and interactive resources match the standard account reference', () => {
  const cap = json('reference/capabilities.json');
  assert.equal(new Set(cap.fullTools).size,37);
  assert.equal(cap.fullTools.length,37);
  assert.ok(read('README.md').includes(cap.readOnlyTools.length+' read-only tools and '+cap.fullTools.length+' with all seven scopes'));
  assert.equal(new Set(cap.readOnlyTools).size,18);
  assert.equal(cap.readOnlyTools.length,18);
  assert.ok(!cap.fullTools.includes('elemusic_app_submit_symbolic'));
  assert.ok(cap.readOnlyTools.includes('elemusic_search_public_domain_songs'));
  assert.ok(cap.fullTools.includes('elemusic_arrange_public_domain_song'));
  assert.ok(cap.readOnlyTools.every(t => cap.fullTools.includes(t)));
  assert.equal(cap.resources.filter(r => r.startsWith('ui://')).length,3);
  const known = new Set(documentedTools(cap));
  for (const file of guides) {
    const s = read(file);
    for (const t of s.match(/\belemusic_[a-z_]+\b/g) || []) assert.ok(known.has(t),file+' names unknown tool '+t);
    for (const r of s.match(/ui:\/\/elemusic\/[\w-]+/g) || []) assert.ok(cap.resources.includes(r),file+' names unknown resource '+r);
    assert.ok(!s.includes('com.elemusiclabs.studio/mcp'));
  }
});
test('bulk tools are conditional and keep generation and download approvals separate', () => {
  const {bulkCatalog: bulk, fullTools, readOnlyTools} = json('reference/capabilities.json');
  assert.equal(bulk.requiresListing, true);
  assert.deepEqual(bulk.tools.map(({tool, scope}) => [tool, scope]), [
    ['elemusic_create_bulk_catalog', 'studio:create'],
    ['elemusic_get_bulk_catalog', 'studio:read'],
    ['elemusic_download_all', 'studio:download'],
  ]);
  const section = read('README.md').replaceAll('`', '').split(/^### /m).find(part => part.startsWith('Bulk catalogs and downloads\n'));
  assert.ok(section, 'README missing conditional Bulk tools');
  assert.ok(section.includes('https://github.com/eleMusicLabs/elemusic-studio-mcp/blob/main/reference/capabilities.json'));
  assert.match(bulk.availability, /only if it appears in tools\/list/);
  assert.match(bulk.selection, /catalog_id on every download request.*explicitly requests the whole Library/);
  for (const rule of [bulk.availability, bulk.selection]) assert.ok(section.includes(rule));
  for (const {tool, scope, description} of bulk.tools) {
    assert.ok(!fullTools.includes(tool) && !readOnlyTools.includes(tool), tool);
    assert.ok(section.includes(`- ${tool} - ${description} (${scope})`), tool);
  }
  assert.match(bulk.tools[0].description, /2 to 500.*only after approval of the quoted total/);
  assert.match(bulk.tools[2].description, /separate approval.*unlocks.*zero cost.*ZIP link.*signed in/);
});
test('portable plugin declares the same OAuth endpoints and plugin roots', () => {
 const server = json('mcp.json').mcpServers.elemusic;
 assert.equal(server.url,url); assert.equal(server.type,'streamable-http');
 const upload=json('examples/openai/mcp.json').mcpServers.elemusic; assert.equal(upload.url,server.url); assert.equal(upload.type,server.type); const auth=upload.extensions['com.openai'].auth; assert.equal(auth.type,'oauth');
 assert.deepEqual(auth.client,{mode:'dcr'});
 for (const [k,path] of Object.entries({authorizationUrl:'/oauth/authorize',registrationUrl:'/oauth/register',tokenUrl:'/oauth/token'})) assert.equal(auth[k],new URL(path,url).href);
 assert.equal(json('.claude-plugin/marketplace.json').plugins[0].source,'./');
 assert.equal(json('.agents/plugins/marketplace.json').plugins[0].source.path,'./');
});

test('connector customers can go straight to Create and discover eleSheet', () => {
  const text = read('README.md');
  assert.match(text, /eleMusic Create is live/);
  assert.match(text, /https:\/\/create\.elemusiclabs\.com\/login/);
  for (const file of [...guides, 'reference/capabilities.json']) {
    assert.match(read(file), /eleSheet/, file);
    assert.doesNotMatch(read(file), /waitlist|invite only|yue2/i, file);
  }
});

test('README install links carry only the public Create endpoint and client metadata', () => {
  const doc = read('README.md');
  const intro = doc.split('## Connect your assistant')[0];
  for (const client of ['claude', 'chatgpt']) {
    assert.ok(intro.includes(url + '-setup#' + client));
  }
  assert.ok(intro.includes('eleMusic Create MCP connector') && intro.includes('eleMusic Labs'));
  assert.ok(intro.includes('](' + url + '-setup)') && intro.includes(json('package.json').mcpName));
  assert.ok(intro.includes('elemusic_account_status') && intro.includes('Spend no credits'));
  const claude = doc.split('### Anthropic Claude')[1].split('### Claude Code CLI')[0];
  assert.match(claude, /Continue.*OAuth client \(CIMD\).*when detected.*Confirm and add → Connect/);
  const web = doc.split('### ChatGPT on the web')[1].split('### Codex CLI')[0];
  assert.match(web, /desktop browser.*sign in.*sidebar.*Plugins → Add or \+ → Add custom MCP server/s);
  assert.match(web, /Settings → Plugins.*Browse directory.*use Create directly/i);
  assert.ok(web.includes(url + '-setup#chatgpt') && web.includes('https://create.elemusiclabs.com/login'));
  assert.match(web, /OAuth.*Create as a plugin.*Continue to eleMusic Create.*Install.*Personal plugins/s);
  assert.doesNotMatch(doc, /https?:\/\/(?:www\.)?chatgpt\.com\//i);
  const links = [...doc.matchAll(/\]\((https:\/\/[^)]+)\)/g)].map(([, href]) => new URL(href));
  const params = route => {
    const matches = links.filter(link => link.origin + link.pathname === route && link.search);
    assert.equal(matches.length, 1, route);
    assert.equal(matches[0].hash, '');
    return [...matches[0].searchParams];
  };
  assert.deepEqual(params('https://claude.ai/customize/connectors'), [
    ['modal', 'add-custom-connector'], ['connectorName', 'eleMusic Create'], ['connectorUrl', url],
  ]);
  const config = JSON.stringify({ url });
  assert.deepEqual(params('https://cursor.com/install-mcp'), [
    ['name', 'elemusic'], ['config', Buffer.from(config).toString('base64')],
  ]);
  assert.deepEqual(params('https://kiro.dev/launch/mcp/add'), [['name', 'elemusic'], ['config', config]]);
  const vscode = { name: 'elemusic', type: 'http', url };
  assert.deepEqual(params('https://vscode.dev/redirect'), [
    ['url', 'vscode:mcp/install?' + encodeURIComponent(JSON.stringify(vscode))],
  ]);
  assert.ok(links.some(link => link.href === 'https://www.perplexity.ai/plugins'));
  assert.doesNotMatch(doc, /Glama.?Verified|Verified_Connector|cursor:\/\//i);
  assert.ok(doc.includes('Save a second MIDI & Stems version'));
});

test('commissions are conditional and never open intake or accept payment', () => {
  const {customCoverReferral: ref, fullTools, readOnlyTools} = json('reference/capabilities.json');
  assert.equal(ref.tool, 'elemusic_custom_cover_form');
  assert.equal(ref.scope, 'studio:read');
  assert.equal(ref.requiresListing, true);
  assert.equal(ref.returnsLink, false);
  assert.equal(ref.submitted, false);
  assert.deepEqual(ref.input, {});
  assert.ok(![...fullTools, ...readOnlyTools].includes(ref.tool));
  for (const file of guides) {
    const text = read(file).replaceAll('`', '');
    assert.match(text, /Only for an explicit commission inquiry.*tools\/list.*elemusic_custom_cover_form.*empty arguments.*availability only/, file);
    assert.match(text, /Never collect.*submit an order.*send a link or email.*approve payment/, file);
    assert.match(text, /vocal melody.*public release.*separate clearance.*individual USD quote.*invoice/i, file);
    assert.doesNotMatch(text, /quoted credits|approves any credit charge|900 credits/i);
  }
});

test('copyright blocks preserve the decision without referrals or retries', () => {
  const {copyrightBlockReview: review} = json('reference/capabilities.json');
  assert.equal(review.returnsLink, false);
  assert.match(review.description, /Keep the request blocked/);
  for (const file of guides) {
    const section = read(file).split(/^## /m).find(part => part.startsWith('When Create blocks'));
    assert.ok(section, file);
    assert.match(section, /Keep the request blocked.*specific reason.*pending review/i);
    assert.match(section, /Do not call a tool, retry, send a link, collect details or authorize payment/);
    assert.doesNotMatch(section, /https?:|mailto:|elemusic_custom_cover_form/);
  }
});

test('existing attachments stay in the conversation and only the musician approves sharing', () => {
  const cap = json('reference/capabilities.json');
  const a = cap.attachmentReview;
  assert.deepEqual(a.existing, {attachment_in_chat:true});
  assert.deepEqual(a.alternativeSources, ['file', 'attached_score']);
  assert.ok(a.inChat && a.requiresUserReview);
  for (const tool of [a.start, a.collect]) assert.ok(cap.fullTools.includes(tool));
  for (const file of guides) {
    const text = read(file).replaceAll('`', '');
    for (const token of [a.start, a.collect, 'attachment_in_chat=true', 'own_song=true', 'file_id', 'download_url',
      'attached_score', 'studio-local-score/1', 'ready=true', 'import_id', 'lane="cover"', 'model="eleSheet"']) {
      assert.ok(text.includes(token), file+' missing '+token);
    }
    assert.match(text, /Never ask for another upload/i);
    assert.match(text, /requested genre.*one private hosted take.*exact price.*approval.*quote_id.*max_credits_approved/i);
    assert.match(text, /player track progress.*Do not poll.*existing job.*elemusic_get_job/i);
    assert.match(text, /free instrumental.*explicitly requested/i);
    assert.match(text, /Never guess notes.*raw audio/i);
    assert.match(text, /custom Claude connection alone cannot transfer attachments/i);
    assert.match(text, /card is unavailable.*explain the limitation in chat and stop/i);
    assert.match(text, /musician confirms ownership.*Never attest on their behalf/i);
    assert.match(text, /Confirming an import never approves a charge/i);
  }
});

test('optional Creative covers separate preview approval from Keep and Pass in every guide', () => {
  const {creativeCover: flow, fullTools, readOnlyTools} = json('reference/capabilities.json');
  assert.equal(flow.defaultMode, 'faithful');
  assert.ok(flow.requiresListing && flow.requiresUserReview);
  assert.deepEqual(flow.quote, {
    lane:'cover', model:'eleSheet', takes:1, cover_mode:'creative', confirm_credit_spend:false,
  });
  assert.deepEqual(flow.preview, {
    requires:'preview_confirmation_required', confirm_preview:true, max_credits_approved:0, maxSeconds:20,
    statusTool:'elemusic_get_job', playTool:'elemusic_get_stream_link',
  });
  assert.deepEqual([flow.quoteTool, flow.decisionTool], ['elemusic_create_track', 'elemusic_manage_job']);
  for (const name of [flow.quoteTool, flow.decisionTool]) {
    assert.ok(fullTools.includes(name) && !readOnlyTools.includes(name));
  }
  for (const name of [flow.preview.statusTool, flow.preview.playTool]) assert.ok(readOnlyTools.includes(name));
  assert.match(flow.approval, /explicit approval.*Only Keep spends credits/);
  assert.match(flow.decision, /cover_review.quote_id.*cover_review.credits.*review_revision from cover_review.revision/);
  for (const path of guides) {
    const guide = read(path).replaceAll('`', '');
    assert.match(guide, /Faithful \(default\).*performance_quote.*confirm_credit_spend=true/, path);
    const flowText = guide.split('### Preview a Creative cover in chat')[1]?.split('\n---')[0];
    assert.ok(flowText, path);
    assert.match(flowText, /own reviewed import.*Singing requires reviewed words.*tools\/list.*Omit unsupported fields.*preview is unavailable.*stop/, path);
    assert.match(flowText, /Only on explicit request.*elemusic_create_track.*same import_id.*model="eleSheet".*takes=1.*cover_mode="creative".*confirm_credit_spend=false/, path);
    assert.match(flowText, /preview_confirmation_required.*Keep price.*preview approval.*quote_id.*confirm_preview=true.*max_credits_approved=0/, path);
    assert.match(flowText, /elemusic_get_job.*cover_review.status.*ready.*20 seconds.*elemusic_get_stream_link/, path);
    assert.match(flowText, /elemusic_manage_job.*explicit decision.*action="keep".*cover_review.quote_id.*confirm_credit_spend=true.*max_credits_approved.*cover_review.credits/, path);
    assert.match(flowText, /For Pass, send only job_id, action="pass", confirm=true and review_revision from cover_review.revision/, path);
    assert.match(flowText, /Never repeat a decision automatically/, path);
    assert.doesNotMatch(flowText, /creative_review=true|model="creative"|https?:/i, path);
    assert.match(guide, /eligible written score.*creative_review=true.*Audio recordings are ineligible.*model="creative"/, path);
  }
});

test('skills and tool workflows never fall back to a web page', () => {
  for (const file of [...guides, 'reference/capabilities.json', '.antigravity-plugin/plugin.json']) {
    const text = read(file);
    assert.doesNotMatch(text, /workspace_url|import_url|record_url|custom_cover_url|\/mcp\/import|\/custom-(instrumental-)?covers|private (?:preview )?link for the|browser upload|open the import link|follow the link returned|create\.elemusiclabs\.com\/#library/i, file);
    if (!['README.md', '.antigravity-plugin/plugin.json'].includes(file)) {
      assert.doesNotMatch(text.replaceAll(url, ''), /https?:|mailto:/, file);
    }
  }
  const doc = read('README.md');
  for (const part of doc.split(/^## /m).filter(s => /^(How do I |When Create blocks|Review an attachment|Custom covers)/.test(s))) {
    assert.doesNotMatch(part, /https?:|mailto:/, part.slice(0, 50));
  }
});

test('Library revisions preserve the source pair, lyric review and quote boundary', () => {
  const flow = json('reference/capabilities.json').libraryRevisions;
  assert.equal(flow.requiresFreshQuote, true);
  assert.equal(flow.overwritesSource, false);
  for (const path of guides) {
    const doc = read(path);
    for (const term of [...flow.tools, ...flow.source, flow.goal, flow.editLyrics, flow.pending, 'lyrics_reviewed=true']) {
      assert.ok(doc.includes(term), path+' '+term);
    }
  }
});

test('npx @elemusic/mcp CLI configures local MCP clients idempotently without clobbering existing servers', async () => {
  const { execFileSync } = await import('node:child_process');
  const { existsSync, lstatSync, mkdtempSync, mkdirSync, readFileSync, rmSync, statSync, symlinkSync, writeFileSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join, resolve } = await import('node:path');
  const { fileURLToPath } = await import('node:url');
  const cli = await import('../bin/elemusic-mcp.mjs');

  const pkg = json('package.json');
  assert.deepEqual(pkg.bin, { 'elemusic-mcp': 'bin/elemusic-mcp.mjs' });
  assert.ok(pkg.files.includes('bin/'));
  assert.equal(json('server.json').websiteUrl, 'https://create.elemusiclabs.com/mcp-setup');

  const tmp = mkdtempSync(join(tmpdir(), 'elemusic-mcp-cli-'));
  try {
    const homeDir = join(tmp, 'home');
    const workDir = join(tmp, 'work');
    const dotfilesDir = join(tmp, 'dotfiles');
    mkdirSync(join(homeDir, '.cursor'), { recursive: true });
    mkdirSync(join(homeDir, '.codex'), { recursive: true });
    mkdirSync(workDir, { recursive: true });
    mkdirSync(dotfilesDir, { recursive: true });

    // JSONC with comments, trailing commas, https:// strings, and dotfile symlink preservation
    const realCursorConfig = join(dotfilesDir, 'cursor-mcp.json');
    writeFileSync(
      realCursorConfig,
      '{\n  // keep user comment\n  "mcpServers": {\n    "existing": { "url": "https://example.com/mcp", },\n  },\n}\n',
      { mode: 0o600 }
    );
    symlinkSync(realCursorConfig, join(homeDir, '.cursor', 'mcp.json'));

    // Commented-out Codex section must NOT be treated as already_configured
    writeFileSync(join(homeDir, '.codex', 'config.toml'), '# [mcp_servers.elemusic]\n# url = "https://old.example"\n');

    // Symlinked bin shim subprocess execution (simulates node_modules/.bin/elemusic-mcp)
    const binDir = join(tmp, 'bin');
    mkdirSync(binDir, { recursive: true });
    const binShim = join(binDir, 'elemusic-mcp');
    symlinkSync(fileURLToPath(new URL('../bin/elemusic-mcp.mjs', import.meta.url)), binShim);
    const subOut = execFileSync(process.execPath, [binShim, 'setup', '--help'], {
      env: { ...process.env, ELEMUSIC_MCP_HOME: homeDir },
      encoding: 'utf8',
    });
    assert.ok(subOut.includes('Usage:'));
    // setup --help must not mutate disk
    assert.ok(!existsSync(join(workDir, '.vscode', 'mcp.json')));
    assert.ok(!readFileSync(realCursorConfig, 'utf8').includes(url));

    // Strict flag and subcommand validation (fail-closed before mutating disk)
    assert.equal(cli.runCli(['setup', '--dryrun'], { homeDir, cwd: workDir }).exitCode, 2);
    assert.equal(cli.runCli(['setup', '--client'], { homeDir, cwd: workDir }).exitCode, 2);
    assert.equal(cli.runCli(['setup', '--client', '--open'], { homeDir, cwd: workDir }).exitCode, 2);
    assert.equal(cli.runCli(['setup', '--client='], { homeDir, cwd: workDir }).exitCode, 2);
    assert.equal(cli.runCli(['setup', '--client', 'bogus'], { homeDir, cwd: workDir }).exitCode, 2);
    assert.equal(cli.runCli(['uninstall'], { homeDir, cwd: workDir }).exitCode, 2);
    assert.equal(cli.runCli(['setup', 'extra'], { homeDir, cwd: workDir }).exitCode, 2);
    assert.ok(!readFileSync(realCursorConfig, 'utf8').includes(url));

    // Windows browser launcher uses rundll32 (never cmd.exe) and rejects non-https URLs
    const winCalls = [];
    assert.equal(
      cli.openBrowserUrl(cli.CLAUDE_ONE_CLICK_URL, (bin, args) => winCalls.push([bin, args]), 'win32'),
      true
    );
    assert.deepEqual(winCalls, [['rundll32.exe', ['url.dll,FileProtocolHandler', cli.CLAUDE_ONE_CLICK_URL]]]);
    assert.throws(() => cli.openBrowserUrl('http://example.com', () => {}, 'win32'), /non-HTTPS/);

    const info = cli.runCli([], { homeDir, cwd: workDir });
    assert.equal(info.exitCode, 0);
    assert.ok(info.stdout.includes(url));
    assert.ok(info.stdout.includes('npx -y @elemusic/mcp setup'));

    let openedUrl = null;
    const res = cli.runCli(['setup', '--workspace', '--open', '--json'], {
      homeDir,
      cwd: workDir,
      hasClaudeCli: true,
      execClaude: () => ({ status: 0, stdout: 'Added HTTP MCP server elemusic', stderr: '' }),
      openBrowser: u => { openedUrl = u; return true; },
    });
    assert.equal(res.exitCode, 0);
    const parsed = JSON.parse(res.stdout);
    assert.equal(parsed.endpoint, url);
    assert.equal(openedUrl, cli.CLAUDE_ONE_CLICK_URL);
    const claudeAct = parsed.actions.find(a => a.client === 'claude-code');
    assert.match(claudeAct.command, /--scope project/);

    // Dotfile symlink was preserved intact and JSONC comments did not crash setup
    assert.ok(lstatSync(join(homeDir, '.cursor', 'mcp.json')).isSymbolicLink());
    const cursorCfg = JSON.parse(readFileSync(realCursorConfig, 'utf8'));
    assert.equal(cursorCfg.mcpServers.existing.url, 'https://example.com/mcp');
    assert.equal(cursorCfg.mcpServers.elemusic.url, url);

    const vscodePath = join(workDir, '.vscode', 'mcp.json');
    const vscodeCfg = JSON.parse(readFileSync(vscodePath, 'utf8'));
    assert.equal(vscodeCfg.servers.elemusic.url, url);
    assert.equal(vscodeCfg.servers.elemusic.type, 'http');
    if (process.platform !== 'win32') {
      assert.equal(statSync(vscodePath).mode & 0o777, 0o644);
      // Pre-existing config.toml mode (0o644) is preserved, while brand-new home configs default to 0o600
      assert.equal(statSync(join(homeDir, '.codex', 'config.toml')).mode & 0o777, 0o644);
      cli.runCli(['setup', '--client', 'windsurf'], { homeDir, cwd: workDir });
      assert.equal(statSync(join(homeDir, '.codeium', 'windsurf', 'mcp_config.json')).mode & 0o777, 0o600);
    }

    const codexCfg = readFileSync(join(homeDir, '.codex', 'config.toml'), 'utf8');
    assert.ok(codexCfg.includes('[mcp_servers.elemusic]'));
    assert.ok(codexCfg.includes(`url = "${url}"`));

    // Second run is idempotent
    const second = cli.runCli(['setup', '--workspace', '--json'], {
      homeDir,
      cwd: workDir,
      hasClaudeCli: true,
      execClaude: () => ({ status: 1, stdout: '', stderr: 'MCP server elemusic already exists' }),
    });
    const parsed2 = JSON.parse(second.stdout);
    for (const act of parsed2.actions) {
      if (act.client === 'claude-code') {
        assert.equal(act.status, 'needs_review');
        assert.match(act.note, /check the address/i);
      } else if (act.client !== 'claude-web-and-desktop') {
        assert.equal(act.status, 'already_configured', act.client);
      }
    }

    // Inline TOML mcp_servers table is safely skipped instead of corrupting config.toml
    const inlineHome = join(tmp, 'inline-home');
    mkdirSync(join(inlineHome, '.codex'), { recursive: true });
    const inlineToml = 'mcp_servers = { other = { url = "https://example.com" } }\n';
    writeFileSync(join(inlineHome, '.codex', 'config.toml'), inlineToml);
    const inlineRes = cli.runCli(['setup', '--client', 'codex', '--json'], { homeDir: inlineHome, cwd: workDir });
    assert.equal(JSON.parse(inlineRes.stdout).actions[0].status, 'skipped');
    assert.equal(readFileSync(join(inlineHome, '.codex', 'config.toml'), 'utf8'), inlineToml);

    // Untrusted workspace symlink escape (.vscode -> outside dir) is refused
    const evilWork = join(tmp, 'evil-work');
    const outsideDir = join(tmp, 'outside');
    mkdirSync(evilWork, { recursive: true });
    mkdirSync(outsideDir, { recursive: true });
    symlinkSync(outsideDir, join(evilWork, '.vscode'));
    const evilRes = cli.runCli(['setup', '--client', 'vscode', '--json'], { homeDir, cwd: evilWork });
    const evilAct = JSON.parse(evilRes.stdout).actions[0];
    assert.equal(evilAct.status, 'skipped');
    assert.match(evilAct.note, /symlink/i);
    assert.ok(!existsSync(join(outsideDir, 'mcp.json')));
  } finally {
    rmSync(resolve(tmp), { recursive: true, force: true });
  }
});

test('Cursor and Grok Build use only the selected editor scope and preserve existing servers', async t => {
  const { existsSync, mkdtempSync, mkdirSync, rmSync, writeFileSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { runCli } = await import('../bin/elemusic-mcp.mjs');
  const root = mkdtempSync(join(tmpdir(), 'elemusic-editor-'));
  t.after(() => rmSync(root, {recursive:true, force:true}));
  for (const client of ['cursor', 'grok']) {
    const cwd = join(root, client);
    const homeDir = join(root, client + '-home');
    const project = join(cwd, '.cursor', 'mcp.json');
    const global = join(homeDir, '.cursor', 'mcp.json');
    const setup = (...flags) => runCli(['setup', '--client', client, '--json', ...flags], {cwd, homeDir}).actions;
    mkdirSync(cwd);
    assert.deepEqual(setup('--workspace','--dry-run'), [{client, filePath:project, status:'would_configure'}]);
    assert.equal(existsSync(join(cwd,'.cursor')), false);
    mkdirSync(join(cwd,'.cursor'));
    writeFileSync(project, '{"mcpServers":{"other":{"url":"https://example.com"}}, "enabled":true}');
    assert.deepEqual(setup('--workspace'), [{client, filePath:project, status:'configured'}]);
    const result = readFileSync(project,'utf8');
    assert.deepEqual(JSON.parse(result), {mcpServers:{other:{url:'https://example.com'},elemusic:{url}},enabled:true});
    assert.equal(setup('--workspace')[0].status,'already_configured');
    assert.equal(readFileSync(project,'utf8'),result);
    for (const f of [global, join(cwd,'.mcp.json'), join(cwd,'.vscode','mcp.json')]) assert.equal(existsSync(f),false);
    assert.deepEqual(setup(), [{client, filePath:global, status:'configured'}]);
    assert.deepEqual(JSON.parse(readFileSync(global,'utf8')),json('examples/cursor/mcp.json'));
    assert.equal(readFileSync(project,'utf8'),result);
  }
});

test('editor setup refuses unsafe paths, broken settings and conflicting names', async t => {
  const { mkdtempSync, mkdirSync, rmSync, symlinkSync, unlinkSync, writeFileSync, existsSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const { join } = await import('node:path');
  const { runCli } = await import('../bin/elemusic-mcp.mjs');
  const cwd = mkdtempSync(join(tmpdir(), 'elemusic-editor-safety-'));
  t.after(() => rmSync(cwd, {recursive:true, force:true}));
  const homeDir = join(cwd,'home');
  const project = join(cwd,'.cursor');
  const target = join(project,'mcp.json');
  const setup = () => runCli(['setup','--client','cursor','--workspace','--json'], {cwd,homeDir});
  mkdirSync(homeDir);
  symlinkSync(homeDir,project,'dir');
  assert.equal(setup().actions[0].status,'skipped');
  assert.ok(!existsSync(join(homeDir,'mcp.json')));
  unlinkSync(project);
  mkdirSync(project);
  for (const [raw, status] of [
    ['{"mcpServers": ["private-value"]}', 'skipped'],
    ['{"mcpServers": private-value}', 'skipped'],
    ['{"mcpServers":{"elemusic":{"url":"https://example.com/private-value"}}}', 'needs_review'],
    [JSON.stringify({mcpServers:{elemusic:{url, headers:{example:'private-value'}}}}), 'already_configured'],
  ]) {
    writeFileSync(target,raw);
    const result=setup();
    assert.equal(result.actions[0].status,status);
    assert.doesNotMatch(result.stdout,/private-value/);
    assert.equal(readFileSync(target,'utf8'),raw);
  }
});

test('Claude Code name collisions never certify an unverified address', async () => {
  const { runCli } = await import('../bin/elemusic-mcp.mjs');
  const r=runCli(['setup','--client','claude-code'], {hasClaudeCli:true,
    execClaude:()=>({status:1,stderr:'MCP server elemusic already exists: private-value'})});
  assert.equal(r.actions[0].status,'needs_review');
  assert.match(r.stdout,/Check the address in \/mcp/);
  assert.doesNotMatch(r.stdout,/private-value|already_configured|Sign in with/);
});

test('distributed instructions match the recording and country fields offered by the host', () => {
  for (const path of guides) {
    const doc=read(path);
    for (const term of ['extract_lyrics=false','key_needed=true','song_key','user_region','same `import_id`']) {
      assert.ok(doc.includes(term),path+' '+term);
    }
  }
  for (const client of ['cursor','grok']) assert.ok(read('README.md').includes('--client '+client+' --workspace'));
});

test('web setup explains consent and only opens the requested form or guide', async () => {
  const cli = await import('../bin/elemusic-mcp.mjs');
  const opened = [];
  const opts = { openBrowser: link => { opened.push(link); return true; } };
  const guide = url + '-setup#chatgpt';
  for (const args of [[], ['--help'], ['setup', '--client', 'chatgpt'], ['setup', '--client', 'chatgpt', '--open', '--dry-run']]) {
    const res = cli.runCli(args, opts);
    assert.equal(res.exitCode, 0);
    assert.ok(res.stdout.includes(guide));
    assert.doesNotMatch(res.stdout, /chatgpt\.com\/plugins|one.click|installed successfully/i);
  }
  assert.deepEqual(opened, []);
  const gpt = cli.runCli(['setup', '--client', 'chatgpt', '--open', '--json'], opts);
  const parsed = JSON.parse(gpt.stdout);
  assert.equal(parsed.endpoint, url);
  assert.equal(parsed.actions.length, 1);
  assert.equal(parsed.actions[0].status, 'opened_setup_guide');
  assert.match(parsed.actions[0].note, /Add custom MCP server.*Browse directory/);
  const claude = cli.runCli(['setup', '--client', 'claude', '--open'], opts);
  assert.match(claude.stdout, /Continue.*OAuth.*Confirm and add.*Connect/);
  assert.match(claude.stdout, /elemusic_account_status/);
  assert.deepEqual(opened, [guide, cli.CLAUDE_ONE_CLICK_URL]);
  const blocked = cli.runCli(['setup', '--client', 'chatgpt', '--open'], {openBrowser: () => { throw Error('blocked'); }});
  assert.equal(blocked.actions[0].status, 'setup_guide_ready');
  assert.ok(blocked.stdout.includes(guide));
});
