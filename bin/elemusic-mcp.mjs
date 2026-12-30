#!/usr/bin/env node
/**
 * Official zero-dependency setup & discovery CLI for @elemusic/mcp (com.elemusiclabs/mcp).
 * Connects Claude, Claude Code, Cursor, VS Code, Windsurf, and OpenAI Codex to
 * https://create.elemusiclabs.com/mcp without manual JSON editing.
 */
import { execFileSync, spawnSync } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import {
  existsSync,
  lstatSync,
  mkdirSync,
  readFileSync,
  realpathSync,
  renameSync,
  statSync,
  unlinkSync,
  writeFileSync,
} from 'node:fs';
import { homedir, platform } from 'node:os';
import { dirname, join, relative, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

export const SERVER_NAME = 'elemusic';
export const REGISTRY_ID = 'com.elemusiclabs/mcp';
export const MCP_URL = 'https://create.elemusiclabs.com/mcp';
export const SETUP_URL = 'https://create.elemusiclabs.com/mcp-setup';
export const HUB_MCP_URL = 'https://elemusic.io/mcp';
export const CLAUDE_ONE_CLICK_URL =
  'https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=eleMusic%20Create&connectorUrl=https%3A%2F%2Fcreate.elemusiclabs.com%2Fmcp';
export const CURSOR_ONE_CLICK_URL =
  'https://cursor.com/install-mcp?name=elemusic&config=eyJ1cmwiOiJodHRwczovL2NyZWF0ZS5lbGVtdXNpY2xhYnMuY29tL21jcCJ9';
export const VSCODE_ONE_CLICK_URL =
  'https://vscode.dev/redirect?url=vscode%3Amcp%2Finstall%3F%257B%2522name%2522%253A%2522elemusic%2522%252C%2522type%2522%253A%2522http%2522%252C%2522url%2522%253A%2522https%253A%252F%252Fcreate.elemusiclabs.com%252Fmcp%2522%257D';

const VALID_CLIENTS = new Set(['all', 'claude', 'chatgpt', 'claude-code', 'cursor', 'grok', 'vscode', 'windsurf', 'codex', 'workspace']);
const VALID_COMMANDS = new Set(['info', 'help', 'setup', 'install', 'print-config']);

export function stripJsonCommentsAndTrailingCommas(raw) {
  let noComments = '';
  let inString = false;
  let escaped = false;
  let inLineComment = false;
  let inBlockComment = false;

  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    const next = raw[i + 1];

    if (inLineComment) {
      if (ch === '\n' || ch === '\r') {
        inLineComment = false;
        noComments += ch;
      }
      continue;
    }
    if (inBlockComment) {
      if (ch === '*' && next === '/') {
        inBlockComment = false;
        i++;
      } else if (ch === '\n' || ch === '\r') {
        noComments += ch;
      }
      continue;
    }
    if (inString) {
      noComments += ch;
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      noComments += ch;
      continue;
    }
    if (ch === '/' && next === '/') {
      inLineComment = true;
      i++;
      continue;
    }
    if (ch === '/' && next === '*') {
      inBlockComment = true;
      i++;
      continue;
    }
    noComments += ch;
  }

  let out = '';
  inString = false;
  escaped = false;
  for (let i = 0; i < noComments.length; i++) {
    const ch = noComments[i];
    if (inString) {
      out += ch;
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inString = false;
      continue;
    }
    if (ch === '"') {
      inString = true;
      out += ch;
      continue;
    }
    if (ch === ',') {
      let j = i + 1;
      while (j < noComments.length && /\s/.test(noComments[j])) j++;
      if (noComments[j] === '}' || noComments[j] === ']') {
        continue;
      }
    }
    out += ch;
  }
  return out;
}

function assertSafeWorkspaceTarget(cwd, filePath) {
  const rel = relative(cwd, filePath);
  if (!rel || rel.startsWith('..') || resolve(cwd, rel) !== resolve(filePath)) {
    throw new Error(`Refusing workspace write outside cwd: ${filePath}`);
  }
  const parts = rel.split(sep).filter(Boolean);
  let cur = cwd;
  for (const part of parts) {
    cur = join(cur, part);
    let st = null;
    try {
      st = lstatSync(cur);
    } catch (err) {
      if (err && err.code === 'ENOENT') continue;
      throw err;
    }
    if (st.isSymbolicLink()) {
      throw new Error(`Refusing to follow workspace symlink: ${cur}`);
    }
  }
}

function resolveWriteTarget(filePath, writeOpts = {}) {
  const { isWorkspace = false, cwd = null } = writeOpts;
  if (isWorkspace) {
    if (!cwd) throw new Error('Workspace target requires cwd');
    assertSafeWorkspaceTarget(cwd, filePath);
    const mode = existsSync(filePath) ? (statSync(filePath).mode & 0o777) || 0o644 : 0o644;
    return { targetPath: filePath, mode };
  }
  let targetPath = filePath;
  try {
    const lst = lstatSync(filePath);
    if (lst.isSymbolicLink()) {
      targetPath = realpathSync(filePath);
    }
  } catch (err) {
    if (!err || err.code !== 'ENOENT') throw err;
  }
  const mode = existsSync(targetPath) ? (statSync(targetPath).mode & 0o777) || 0o600 : 0o600;
  return { targetPath, mode };
}

function atomicWrite(filePath, content, writeOpts = {}) {
  const { targetPath, mode } = resolveWriteTarget(filePath, writeOpts);
  mkdirSync(dirname(targetPath), { recursive: true });
  const tmp = `${targetPath}.elemusic-${process.pid}-${randomBytes(8).toString('hex')}.tmp`;
  try {
    writeFileSync(tmp, content, { encoding: 'utf8', mode, flag: 'wx' });
    renameSync(tmp, targetPath);
  } catch (err) {
    try {
      unlinkSync(tmp);
    } catch {
      // ignore missing temp file
    }
    throw err;
  }
}

function mergeJsonServer(filePath, rootKey, entry, dryRun = false, writeOpts = {}) {
  if (writeOpts.isWorkspace) {
    assertSafeWorkspaceTarget(writeOpts.cwd, filePath);
  }
  let doc = {};
  if (existsSync(filePath)) {
    const raw = stripJsonCommentsAndTrailingCommas(readFileSync(filePath, 'utf8')).trim();
    if (raw) {
      try {
        doc = JSON.parse(raw);
      } catch {
        throw new Error(`Invalid JSON in ${filePath}. Existing settings were left unchanged.`);
      }
      if (typeof doc !== 'object' || doc === null || Array.isArray(doc)) {
        throw new Error(`Refusing to overwrite non-object JSON at ${filePath}`);
      }
    }
  }
  const servers = doc[rootKey];
  if (servers !== undefined && (!servers || typeof servers !== 'object' || Array.isArray(servers))) {
    throw new Error(`Expected an object for ${rootKey}. Existing settings were left unchanged.`);
  }
  const container = { ...servers };
  if ((writeOpts.isWorkspace || writeOpts.preserveExisting) && Object.hasOwn(container, SERVER_NAME)) {
    const current = container[SERVER_NAME];
    if (current?.url !== MCP_URL || current.command || (current.type && current.type !== 'http' && current.type !== 'streamable-http')) {
      return { filePath, status: 'needs_review', note: `An existing ${SERVER_NAME} entry differs. Check it against ${MCP_URL} before connecting. No changes made.` };
    }
    return { filePath, status: 'already_configured' };
  }
  const unchanged = JSON.stringify(container[SERVER_NAME]) === JSON.stringify(entry);
  container[SERVER_NAME] = entry;
  const next = { ...doc, [rootKey]: container };
  if (!dryRun && !unchanged) {
    atomicWrite(filePath, JSON.stringify(next, null, 2) + '\n', writeOpts);
  }
  return { filePath, status: unchanged ? 'already_configured' : dryRun ? 'would_configure' : 'configured' };
}

function stripTomlComment(line) {
  let inDouble = false;
  let inSingle = false;
  let escaped = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (inDouble) {
      if (escaped) escaped = false;
      else if (ch === '\\') escaped = true;
      else if (ch === '"') inDouble = false;
      continue;
    }
    if (inSingle) {
      if (ch === "'") inSingle = false;
      continue;
    }
    if (ch === '"') inDouble = true;
    else if (ch === "'") inSingle = true;
    else if (ch === '#') return line.slice(0, i);
  }
  return line;
}

function mergeCodexToml(filePath, dryRun = false, writeOpts = {}) {
  const existing = existsSync(filePath) ? readFileSync(filePath, 'utf8') : '';
  const lines = existing ? existing.split(/\r?\n/) : [];
  const stripped = lines.map(l => stripTomlComment(l).trim());

  const headerRe = /^\[mcp_servers\.(?:elemusic|"elemusic"|'elemusic')\]$/;
  const anyTableRe = /^\[.*\]$/;

  let currentTable = '';
  for (let i = 0; i < stripped.length; i++) {
    const s = stripped[i];
    if (!s) continue;
    if (anyTableRe.test(s)) {
      currentTable = s;
      continue;
    }
    if (/^mcp_servers\s*=\s*\{/.test(s) || /^mcp_servers\.elemusic\b/.test(s)) {
      return {
        filePath,
        status: 'skipped',
        note: `Existing inline or dotted mcp_servers entry in ${filePath}; verify url = "${MCP_URL}" manually.`,
      };
    }
    if (currentTable === '[mcp_servers]' && /^(?:elemusic|"elemusic"|'elemusic')\s*=/.test(s)) {
      return {
        filePath,
        status: 'skipped',
        note: `Existing [mcp_servers] elemusic entry in ${filePath}; verify url = "${MCP_URL}" manually.`,
      };
    }
  }

  const headerIdx = stripped.findIndex(s => headerRe.test(s));
  if (headerIdx !== -1) {
    let sectionEnd = lines.length;
    for (let i = headerIdx + 1; i < stripped.length; i++) {
      if (anyTableRe.test(stripped[i])) {
        sectionEnd = i;
        break;
      }
    }
    for (let i = headerIdx + 1; i < sectionEnd; i++) {
      const m = stripped[i].match(/^url\s*=\s*(['"])(.*?)\1$/);
      if (m) {
        if (m[2] === MCP_URL) {
          return { filePath, status: 'already_configured' };
        }
        const updated = [...lines];
        updated[i] = `url = "${MCP_URL}"`;
        const text = updated.join('\n') + (existing.endsWith('\n') ? '' : '\n');
        if (!dryRun) atomicWrite(filePath, text, writeOpts);
        return { filePath, status: dryRun ? 'would_configure' : 'configured' };
      }
    }
    const updated = [...lines];
    updated.splice(headerIdx + 1, 0, `url = "${MCP_URL}"`);
    const text = updated.join('\n') + (existing.endsWith('\n') ? '' : '\n');
    if (!dryRun) atomicWrite(filePath, text, writeOpts);
    return { filePath, status: dryRun ? 'would_configure' : 'configured' };
  }

  const block = `${existing && !existing.endsWith('\n') ? '\n' : ''}${existing ? '\n' : ''}[mcp_servers.${SERVER_NAME}]\nurl = "${MCP_URL}"\n`;
  if (!dryRun) {
    atomicWrite(filePath, existing + block, writeOpts);
  }
  return { filePath, status: dryRun ? 'would_configure' : 'configured' };
}

function spawnClaudeBinary(claudeArgs, { cwd, env, osName = platform() }) {
  let res = spawnSync('claude', claudeArgs, { cwd, env, encoding: 'utf8', timeout: 10000 });
  if (res.error && res.error.code === 'ENOENT' && osName === 'win32') {
    res = spawnSync('claude.cmd', claudeArgs, { cwd, env, encoding: 'utf8', timeout: 10000 });
  }
  return res;
}

function hasClaudeCommand(env = process.env, cwd = process.cwd(), osName = platform()) {
  const res = spawnClaudeBinary(['--version'], { cwd, env, osName });
  return res.status === 0;
}

export function openBrowserUrl(targetUrl, execFn = execFileSync, osName = platform()) {
  const parsed = new URL(targetUrl);
  if (parsed.protocol !== 'https:') {
    throw new Error(`Refusing to open non-HTTPS URL: ${parsed.protocol}`);
  }
  if (osName === 'darwin') {
    execFn('open', [parsed.href], { stdio: 'ignore' });
    return true;
  }
  if (osName === 'linux') {
    execFn('xdg-open', [parsed.href], { stdio: 'ignore' });
    return true;
  }
  if (osName === 'win32') {
    execFn('rundll32.exe', ['url.dll,FileProtocolHandler', parsed.href], { stdio: 'ignore' });
    return true;
  }
  return false;
}

export function snippetFor(client) {
  switch (client) {
    case 'vscode':
      return JSON.stringify({ servers: { [SERVER_NAME]: { type: 'http', url: MCP_URL } } }, null, 2);
    case 'windsurf':
      return JSON.stringify({ mcpServers: { [SERVER_NAME]: { serverUrl: MCP_URL } } }, null, 2);
    case 'codex':
      return `[mcp_servers.${SERVER_NAME}]\nurl = "${MCP_URL}"`;
    case 'claude-code':
      return `claude mcp add --transport http ${SERVER_NAME} ${MCP_URL}`;
    case 'cursor':
    case 'claude':
    case 'mcp':
    default:
      return JSON.stringify({ mcpServers: { [SERVER_NAME]: { url: MCP_URL } } }, null, 2);
  }
}

const CHATGPT_GUIDE = SETUP_URL + '#chatgpt';
const CHATGPT_STEPS = 'Sign in on desktop web. Open sidebar Plugins > Add or + > Add custom MCP server. From Settings > Plugins, choose Browse directory first. Enter eleMusic Create, the server URL and OAuth.';
const CLAUDE_STEPS = 'Check the prefilled address, choose Continue, keep the detected OAuth settings, then select Confirm and add > Connect.';
const VERIFY = 'After you approve access, ask for elemusic_account_status to check the connection without spending credits.';

function buildHelpText() {
  return [
    `eleMusic Create MCP (${REGISTRY_ID})`,
    `Remote Streamable HTTP Endpoint: ${MCP_URL}`,
    '',
    'Usage:',
    '  npx -y @elemusic/mcp setup [--client all|claude-code|cursor|grok|vscode|windsurf|codex|claude|chatgpt|workspace] [--workspace] [--open] [--dry-run] [--json]',
    '  npx -y @elemusic/mcp print-config [cursor|grok|vscode|codex|windsurf|claude-code]',
    '  Use --client cursor --workspace or --client grok --workspace for project .cursor/mcp.json.',
    '',
    'Browser setup requires your approval. Use --open to open the form or guide.',
    `  ChatGPT desktop web:    ${CHATGPT_GUIDE}`,
    `  Claude (Web & Desktop): ${CLAUDE_ONE_CLICK_URL}`,
    `  Cursor:                 ${CURSOR_ONE_CLICK_URL}`,
    `  VS Code:                ${VSCODE_ONE_CLICK_URL}`,
    `  Guide & Walkthrough:    ${HUB_MCP_URL}`,
  ].join('\n');
}

export function runCli(argv = process.argv.slice(2), opts = {}) {
  const env = opts.env || process.env;
  const home = opts.homeDir || (env.ELEMUSIC_MCP_HOME && env.ELEMUSIC_MCP_HOME.trim()) || homedir();
  const cwd = opts.cwd || process.cwd();
  const out = [];
  const args = [...argv];

  let dryRun = false;
  let openUrl = false;
  let workspace = false;
  let jsonOut = false;
  let help = false;
  let client = 'all';
  let clientExplicit = false;
  const positional = [];

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--dry-run') dryRun = true;
    else if (a === '--open') openUrl = true;
    else if (a === '--workspace') workspace = true;
    else if (a === '--json') jsonOut = true;
    else if (a === '--help' || a === '-h') help = true;
    else if (a === '--client') {
      const next = args[i + 1];
      if (!next || next.startsWith('-')) {
        return {
          exitCode: 2,
          stdout: `Missing value for --client. Choose one of: ${[...VALID_CLIENTS].join(', ')}\n`,
          actions: [],
        };
      }
      client = args[++i].toLowerCase();
      clientExplicit = true;
    } else if (a.startsWith('--client=')) {
      const val = a.slice('--client='.length).trim().toLowerCase();
      if (!val) {
        return {
          exitCode: 2,
          stdout: `Missing value for --client. Choose one of: ${[...VALID_CLIENTS].join(', ')}\n`,
          actions: [],
        };
      }
      client = val;
      clientExplicit = true;
    } else if (a.startsWith('-')) {
      return {
        exitCode: 2,
        stdout: `Unknown option "${a}". Run with --help for usage.\n`,
        actions: [],
      };
    } else {
      positional.push(a);
    }
  }

  const cmd = (positional[0] || 'info').toLowerCase();

  if (help || cmd === 'help') {
    return { exitCode: 0, stdout: buildHelpText() + '\n', actions: [] };
  }

  if (!VALID_COMMANDS.has(cmd)) {
    return {
      exitCode: 2,
      stdout: `Unknown command "${positional[0]}". Expected setup, print-config, or help.\n`,
      actions: [],
    };
  }

  if (cmd === 'print-config') {
    const target = (positional[1] || (clientExplicit ? client : 'mcp')).toLowerCase();
    return { exitCode: 0, stdout: snippetFor(target) + '\n', actions: [] };
  }

  if (positional.length > 1) {
    return {
      exitCode: 2,
      stdout: `Unexpected argument "${positional[1]}". Run with --help for usage.\n`,
      actions: [],
    };
  }

  if (cmd === 'setup' || cmd === 'install') {
    if (!VALID_CLIENTS.has(client)) {
      return {
        exitCode: 2,
        stdout: `Unknown --client "${client}". Choose one of: ${[...VALID_CLIENTS].join(', ')}\n`,
        actions: [],
      };
    }

    const actions = [];
    const want = name => client === 'all' || client === name;
    let wroteWorkspaceMcpJson = false;

    const runStep = (label, targetPath, fn) => {
      try {
        const res = fn();
        if (res) actions.push(res);
      } catch (err) {
        actions.push({
          client: label,
          filePath: targetPath,
          status: 'skipped',
          note: err instanceof Error ? err.message : String(err),
        });
      }
    };

    // 1. Claude Code CLI (if installed or explicitly requested)
    if (want('claude-code')) {
      const scope = workspace ? 'project' : 'user';
      const claudeCmd = `claude mcp add --scope ${scope} --transport http ${SERVER_NAME} ${MCP_URL}`;
      const claudeAvailable = opts.hasClaudeCli ?? hasClaudeCommand(env, cwd);
      if (claudeAvailable) {
        if (dryRun) {
          actions.push({ client: 'claude-code', status: 'would_configure', command: claudeCmd });
        } else {
          const run = (
            opts.execClaude ||
            (() => spawnClaudeBinary(['mcp', 'add', '--scope', scope, '--transport', 'http', SERVER_NAME, MCP_URL], { cwd, env }))
          )();
          const combined = `${run.stdout || ''}${run.stderr || ''}`;
          if (/already exists/i.test(combined)) {
            // A duplicate name does not tell us which endpoint Claude will contact.
            actions.push({ client: 'claude-code', status: 'needs_review',
              note: `Claude Code already has an entry named ${SERVER_NAME}. Check the address in /mcp against ${MCP_URL} before approving access.` });
          } else if (run.status === 0) {
            actions.push({ client: 'claude-code', status: 'configured', command: claudeCmd });
          } else {
            actions.push({ client: 'claude-code', status: 'skipped', note: `Run manually: ${claudeCmd}` });
          }
        }
      } else if (client === 'claude-code') {
        const wsPath = resolve(cwd, '.mcp.json');
        runStep('claude-code (.mcp.json)', wsPath, () => {
          const res = mergeJsonServer(wsPath, 'mcpServers', { type: 'http', url: MCP_URL }, dryRun, { isWorkspace: true, cwd });
          wroteWorkspaceMcpJson = true;
          return { client: 'claude-code (.mcp.json)', ...res };
        });
      }
    }

    // 2. Cursor and the Grok Build Agents Window share one editor configuration.
    const cursorDir = join(home, '.cursor');
    const editor = client === 'cursor' || client === 'grok';
    if (editor || (client === 'all' && existsSync(cursorDir))) {
      const project = editor && workspace;
      const p = project ? resolve(cwd, '.cursor', 'mcp.json') : join(cursorDir, 'mcp.json');
      const label = editor ? client : 'cursor';
      runStep(label, p, () => ({
        client: label,
        ...mergeJsonServer(p, 'mcpServers', { url: MCP_URL }, dryRun, { isWorkspace: project, preserveExisting: true, cwd }),
      }));
    }

    // 3. Windsurf (~/.codeium/windsurf/mcp_config.json when directory exists or --client windsurf)
    const windsurfDir = join(home, '.codeium', 'windsurf');
    if (want('windsurf') && (client === 'windsurf' || existsSync(windsurfDir))) {
      const p = join(windsurfDir, 'mcp_config.json');
      runStep('windsurf', p, () => ({
        client: 'windsurf',
        ...mergeJsonServer(p, 'mcpServers', { serverUrl: MCP_URL }, dryRun),
      }));
    }

    // 4. OpenAI Codex (~/.codex/config.toml when ~/.codex exists or --client codex)
    const codexDir = join(home, '.codex');
    if (want('codex') && (client === 'codex' || existsSync(codexDir))) {
      const p = join(codexDir, 'config.toml');
      runStep('codex', p, () => ({
        client: 'codex',
        ...mergeCodexToml(p, dryRun),
      }));
    }

    // 5. Workspace .mcp.json and .vscode/mcp.json respecting --client filtering
    const wantWorkspaceMcp =
      !wroteWorkspaceMcpJson &&
      (client === 'workspace' || (workspace && client === 'all'));
    if (wantWorkspaceMcp) {
      const wsPath = resolve(cwd, '.mcp.json');
      runStep('workspace (.mcp.json)', wsPath, () => ({
        client: 'workspace (.mcp.json)',
        ...mergeJsonServer(wsPath, 'mcpServers', { type: 'http', url: MCP_URL }, dryRun, { isWorkspace: true, cwd }),
      }));
    }

    const wantVscodeWorkspace = client === 'vscode' || (workspace && client === 'all');
    if (wantVscodeWorkspace) {
      const vsPath = resolve(cwd, '.vscode', 'mcp.json');
      runStep('vscode (.vscode/mcp.json)', vsPath, () => ({
        client: 'vscode (.vscode/mcp.json)',
        ...mergeJsonServer(vsPath, 'servers', { type: 'http', url: MCP_URL }, dryRun, { isWorkspace: true, cwd }),
      }));
    }

    // Web clients require user approval. Never open a second tab for the default local setup.
    if (want('claude') || client === 'chatgpt') {
      const isChatGPT = client === 'chatgpt';
      const url = isChatGPT ? CHATGPT_GUIDE : CLAUDE_ONE_CLICK_URL;
      let opened = false;
      if (openUrl && !dryRun) {
        try {
          opened = (opts.openBrowser || openBrowserUrl)(url);
        } catch {
          opened = false;
        }
      }
      actions.push({
        client: isChatGPT ? 'chatgpt-web' : 'claude-web-and-desktop',
        status: isChatGPT ? (opened ? 'opened_setup_guide' : 'setup_guide_ready')
          : (opened ? 'opened_prefilled_connector' : 'one_click_url_ready'),
        url,
        note: isChatGPT ? CHATGPT_STEPS : CLAUDE_STEPS,
      });
    }

    if (jsonOut) {
      return {
        exitCode: 0,
        stdout: JSON.stringify({ server: REGISTRY_ID, endpoint: MCP_URL, dryRun, actions }, null, 2) + '\n',
        actions,
      };
    }

    out.push(`eleMusic Create MCP (${REGISTRY_ID}) -> ${MCP_URL}`);
    for (const act of actions) {
      const loc = act.filePath || act.command || act.url || '';
      const note = act.note ? ` (${act.note})` : '';
      const label = act.status === 'one_click_url_ready' ? 'prefilled_form_ready' : act.status;
      out.push(`  [${label}] ${act.client}${loc ? ': ' + loc : ''}${note}`);
    }
    out.push('');
    if (actions.some(a => a.status !== 'needs_review' && a.status !== 'skipped')) {
      out.push('Sign in with your eleMusic Create account (OAuth 2.1) when prompted by your assistant.');
      out.push(VERIFY);
    }
    out.push(`Setup guide: ${SETUP_URL}`);
    return { exitCode: 0, stdout: out.join('\n') + '\n', actions };
  }

  // Default `npx -y @elemusic/mcp` (read-only information and setup paths)
  const summary = [
    `eleMusic Create MCP (${REGISTRY_ID})`,
    `Hosted Streamable HTTP Server (OAuth 2.1 + PKCE): ${MCP_URL}`,
    '',
    'Automatic local setup (Claude Code, Cursor, Windsurf, Codex, VS Code):',
    '  npx -y @elemusic/mcp setup',
    '  npx -y @elemusic/mcp setup --workspace',
    `  claude mcp add --transport http ${SERVER_NAME} ${MCP_URL}`,
    '',
    `ChatGPT: ${CHATGPT_STEPS}`,
    `  ${CHATGPT_GUIDE}`,
    `Claude: ${CLAUDE_STEPS}`,
    `  ${CLAUDE_ONE_CLICK_URL}`,
    VERIFY,
    '',
    `Guides & zero-credit 5-part MIDI prompt: ${HUB_MCP_URL} | ${SETUP_URL}`,
  ].join('\n');
  return { exitCode: 0, stdout: summary + '\n', actions: [] };
}

function isDirectExecution() {
  const entry = process.argv[1];
  if (!entry) return false;
  try {
    return import.meta.url === pathToFileURL(realpathSync(entry)).href;
  } catch {
    return import.meta.url === pathToFileURL(resolve(entry)).href;
  }
}

if (isDirectExecution()) {
  const res = runCli();
  process.stdout.write(res.stdout);
  process.exitCode = res.exitCode;
}
