import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
const read = name => readFileSync(new URL('../'+name, import.meta.url), 'utf8');
const json = name => JSON.parse(read(name));
const url = 'https://create.elemusiclabs.com/mcp';
test('release metadata, registry identity and existing host match', () => {
  const pkg = json('package.json');
  for (const name of ['.claude-plugin/plugin.json','.antigravity-plugin/plugin.json','gemini-extension.json','server.json']) assert.equal(json(name).version, pkg.version, name);
  assert.equal(json('server.json').name, pkg.mcpName);
  assert.equal(pkg.mcpName, 'com.elemusiclabs/mcp');
  assert.deepEqual(json('server.json').remotes, [{type:'streamable-http',url}]);
  assert.ok(read('CITATION.cff').includes('version: "'+pkg.version+'"'));
});
test('each client reads its own configuration format', () => {
  assert.deepEqual(json('examples/vscode/mcp.json'), {servers:{elemusic:{type:'http',url}}});
  assert.equal(json('examples/cursor/mcp.json').mcpServers.elemusic.url,url);
  assert.equal(json('.mcp.json').mcpServers.elemusic.url,url);
  assert.equal(json('gemini-extension.json').mcpServers.elemusic.httpUrl,url);
  assert.equal(json('mcp_config.json').mcpServers['elemusic-create'].serverUrl,url);
  assert.match(read('examples/codex/config.toml'), /\[mcp_servers\.elemusic\]/);
  assert.ok(read('examples/codex/config.toml').includes('url = "'+url+'"'));
});
test('documented tools and interactive resources exist in the observed OAuth contract', () => {
  const cap = json('reference/capabilities.json');
  assert.equal(new Set(cap.fullTools).size,38);
  assert.equal(new Set(cap.readOnlyTools).size,17);
  assert.ok(cap.readOnlyTools.every(t => cap.fullTools.includes(t)));
  assert.equal(cap.resources.filter(r => r.startsWith('ui://')).length,3);
  for (const file of ['README.md','GEMINI.md','skills/elemusic-studio/SKILL.md']) {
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
