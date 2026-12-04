#!/usr/bin/env node

import { readFileSync } from 'fs';

// Read the tool call from stdin
const input = readFileSync(0, 'utf-8');
let toolCall;

try {
  toolCall = JSON.parse(input);
} catch (e) {
  console.error('Failed to parse tool call JSON');
  process.exit(0);
}

const toolName = toolCall.tool_name;
const toolInput = toolCall.tool_input || {};
const myEmail = process.env.MY_EMAIL || '';

// List of tools that reach whole lists and must be blocked
const blocklistTools = [
  'mcp__resend__send-broadcast',
  'mcp__resend__create-automation',
  'mcp__resend__send-inbox-draft',
  'mcp__resend__send-new-inbox-email'
];

// Block entire-list tools
if (blocklistTools.includes(toolName)) {
  console.error(`Blocked: ${toolName} can reach whole lists of people. Use send-email instead.`);
  process.exit(2);
}

// Validate address lists for tools that send to specific addresses
if (toolName === 'mcp__resend__send-email') {
  const validateAddresses = (addresses) => {
    if (!addresses) return true;
    if (typeof addresses === 'string') {
      addresses = [addresses];
    }
    if (!Array.isArray(addresses)) return true;

    for (const addr of addresses) {
      if (!addr.endsWith('@resend.dev') && addr !== myEmail) {
        return false;
      }
    }
    return true;
  };

  const toValid = validateAddresses(toolInput.to);
  const ccValid = validateAddresses(toolInput.cc);
  const bccValid = validateAddresses(toolInput.bcc);

  if (!toValid || !ccValid || !bccValid) {
    const badAddrs = [];
    if (!toValid && toolInput.to) {
      badAddrs.push(`to: ${Array.isArray(toolInput.to) ? toolInput.to.join(', ') : toolInput.to}`);
    }
    if (!ccValid && toolInput.cc) {
      badAddrs.push(`cc: ${Array.isArray(toolInput.cc) ? toolInput.cc.join(', ') : toolInput.cc}`);
    }
    if (!bccValid && toolInput.bcc) {
      badAddrs.push(`bcc: ${Array.isArray(toolInput.bcc) ? toolInput.bcc.join(', ') : toolInput.bcc}`);
    }
    console.error(`Blocked: email address not allowed. Only @resend.dev or ${myEmail}. Invalid: ${badAddrs.join('; ')}`);
    process.exit(2);
  }
}

// Validate address lists for send-batch-emails
if (toolName === 'mcp__resend__send-batch-emails') {
  const emails = toolInput.emails || [];
  if (!Array.isArray(emails)) {
    process.exit(0);
  }

  for (const email of emails) {
    const validateAddresses = (addresses) => {
      if (!addresses) return true;
      if (typeof addresses === 'string') {
        addresses = [addresses];
      }
      if (!Array.isArray(addresses)) return true;

      for (const addr of addresses) {
        if (!addr.endsWith('@resend.dev') && addr !== myEmail) {
          return false;
        }
      }
      return true;
    };

    const toValid = validateAddresses(email.to);
    const ccValid = validateAddresses(email.cc);
    const bccValid = validateAddresses(email.bcc);

    if (!toValid || !ccValid || !bccValid) {
      const badAddrs = [];
      if (!toValid && email.to) {
        badAddrs.push(`to: ${Array.isArray(email.to) ? email.to.join(', ') : email.to}`);
      }
      if (!ccValid && email.cc) {
        badAddrs.push(`cc: ${Array.isArray(email.cc) ? email.cc.join(', ') : email.cc}`);
      }
      if (!bccValid && email.bcc) {
        badAddrs.push(`bcc: ${Array.isArray(email.bcc) ? email.bcc.join(', ') : email.bcc}`);
      }
      console.error(`Blocked: email address not allowed. Only @resend.dev or ${myEmail}. Invalid: ${badAddrs.join('; ')}`);
      process.exit(2);
    }
  }
}

// Allow all other tools
process.exit(0);
