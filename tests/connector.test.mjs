import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
const read = name => readFileSync(new URL('../'+name, import.meta.url), 'utf8');
const json = name => JSON.parse(read(name));
const url = 'https://create.elemusiclabs.com/mcp';
const guides = ['README.md', 'GEMINI.md', 'skills/elemusic-studio/SKILL.md'];
test('release metadata, registry identity and existing host match', () => {
  const pkg = json('package.json');
  for (const name of ['.claude-plugin/plugin.json','.antigravity-plugin/plugin.json','gemini-extension.json']) assert.equal(json(name).version, pkg.version, name);
  // The hosted server and the connector package have independent release versions.
  assert.equal(json('server.json').version, '1.4.0');
  assert.equal(json('server.json').name, pkg.mcpName);
  assert.equal(pkg.mcpName, 'com.elemusiclabs/mcp');
  assert.deepEqual(json('server.json').remotes, [{type:'streamable-http',url}]);
  assert.ok(read('CITATION.cff').includes('version: "'+pkg.version+'"'));
});
test('registry, installer listings and guides surface the saved MIDI and WAV workflow', () => {
  const server = json('server.json');
  assert.ok(server.description.length <= 100);
  const pkg = json('package.json');
  for (const tag of ['prompt-to-midi', 'multitrack-midi', 'wav-stems']) {
    assert.ok(pkg.keywords.includes(tag), tag);
  }
  const listings = [
    server, pkg, json('plugin.json'), json('gemini-extension.json'),
    json('.claude-plugin/marketplace.json').plugins[0],
    json('.claude-plugin/plugin.json'), json('.antigravity-plugin/plugin.json'),
  ];
  for (const listing of listings) {
    assert.match(listing.description, /hosted songs and albums.*MIDI.*WAV stems/i, listing.name);
  }
  const cap = json('reference/capabilities.json');
  const session = cap.midiAndStems;
  assert.equal(session.tool, 'elemusic_compose_midi_studio');
  assert.ok(cap.fullTools.includes(session.tool) && !cap.readOnlyTools.includes(session.tool));
  assert.equal(session.scope, 'studio:create');
  assert.ok(cap.fullScopes.includes(session.scope));
  assert.equal(session.guide, 'https://create.elemusiclabs.com/midi-stems');
  assert.deepEqual(session.options, {midi_requested:true, stem_session:true, save_to_song_workspace:true, wait_for_screening:false});
  assert.deepEqual(session.parts, ['melody', 'counter', 'chords', 'bass', 'drums']);
  assert.equal(session.workspaceField, 'workspace_url');
  for (const file of guides) {
    const guide = read(file);
    for (const text of [session.guide, session.tool, session.workspaceField, 'poll_after_seconds', 'WAV stems']) {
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
  assert.match(catalog.editionSelection, /Omit catalog_form for the longest reviewed/);
  assert.match(catalog.albumSelection, /one elemusic_create_album.*ordered tracks.*one album quote/);
  assert.match(catalog.albumSelection, /verifies each edition, revision and requested form/);
  for (const file of guides) {
    const guide = read(file);
    const tokens = [audio.trackTool, audio.albumTool, catalog.searchTool, catalog.availabilityField,
      ...Object.values(catalog.editionFields), 'catalog_performance=true', 'model="eleSheet"', 'takes_per_track=1',
      'longest reviewed', 'catalog_form="single"', '2 to 16', 'ordered', 'one total credit cost', 'quote_id',
      'elemusic_get_album', 'Do not poll'];
    for (const token of tokens) assert.ok(guide.includes(token), file+' missing '+token);
    assert.match(guide, /Never split (an|the) album/i, file);
  }
  for (const file of [...guides, 'reference/capabilities.json']) {
    const instructions = read(file);
    assert.match(instructions, /verified US catalog editions and source-free Originals.*omit .?rights_confirmed/, file);
    assert.doesNotMatch(instructions, /rights_confirmed\s*=\s*true|confirm rights, then price/i, file);
    assert.match(instructions, /title, length or style never approves a charge/i, file);
    assert.match(instructions, /one quote without spend confirmation.*every track in order.*one total credit cost.*approves the tracklist and total.*quote_id.*confirm_credit_spend=true/, file);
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
  for (const file of guides) {
    const guide = read(file);
    assert.ok(guide.indexOf('hosted audio') < guide.indexOf(cap.catalogMidi.tool), file);
    assert.match(guide, /[Nn]ever substitute MIDI, local synthesis/, file);
    assert.match(guide, /midi_requested=true` only (for an explicit|when the musician explicitly)/, file);
    assert.ok(guide.includes(cap.catalogMidi.tool), file);
    assert.match(guide, /Only during MIDI screening,.*poll_after_seconds/, file);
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
  const names = [...json('reference/capabilities.json').fullTools,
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
  assert.ok(!cap.fullTools.includes('elemusic_app_submit_symbolic'));
  assert.ok(cap.readOnlyTools.includes('elemusic_search_public_domain_songs'));
  assert.ok(cap.fullTools.includes('elemusic_arrange_public_domain_song'));
  assert.ok(cap.readOnlyTools.every(t => cap.fullTools.includes(t)));
  assert.equal(cap.resources.filter(r => r.startsWith('ui://')).length,3);
  for (const file of guides) {
    const s = read(file);
    for (const t of s.match(/\belemusic_[a-z_]+\b/g) || []) assert.ok(cap.fullTools.includes(t),file+' names unknown tool '+t);
    for (const r of s.match(/ui:\/\/elemusic\/[\w-]+/g) || []) assert.ok(cap.resources.includes(r),file+' names unknown resource '+r);
    assert.ok(!s.includes('com.elemusiclabs.studio/mcp'));
  }
});
test('portable plugin declares the same OAuth endpoints and plugin roots', () => {
 const plugin = json('plugin.json'), server = json('mcp.json').mcpServers.elemusic;
 assert.equal(plugin.version,json('package.json').version);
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
  for (const href of ['https://chatgpt.com/plugins', 'https://www.perplexity.ai/plugins']) {
    assert.ok(links.some(link => link.href === href));
  }
  assert.doesNotMatch(doc, /Glama.?Verified|Verified_Connector|cursor:\/\//i);
  assert.ok(doc.includes('Save a second MIDI & Stems version'));
});
