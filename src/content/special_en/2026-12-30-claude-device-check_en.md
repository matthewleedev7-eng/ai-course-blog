---
title: "The Unannounced Check — What the Claude App's Device Inspection Left Behind"
date: "2026-12-30"
author: "AI Learning Log Editorial Team"
category: "Matt's Find"
edition: "Matt's Find #18"
summary: "In a help document dated December 29, Anthropic said it ran a fraud-prevention check in Claude Desktop from December 15 to 27 on less than 10% of Free, Pro, Max, and Ultra accounts. What it collected included hashed device identifiers and hardware, security, network, and regional settings, while conversations, documents, and typed content were not read. The check has ended, the collected data is being deleted, and the inactive code will be removed through an app update. The issue is less the scope of collection itself than that the code was broader than the check required and users had no way to know it existed."
sources:
  - name: "Anthropic - Removing a fraud prevention test from Claude"
    url: "https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude"
tags: ["Anthropic", "Claude", "Umber Finch", "privacy", "fraud prevention", "transparency"]
featured: true
keyFacts:
  - label: "Check period and scope"
    value: "2026-12-15~27, less than 10% of personal-plan accounts"
    detail: "Team, Enterprise, API, and terminal Claude Code were excluded. Using a personal account on a work device could still include you"
  - label: "Data collected"
    value: "Hashed device identifiers · hardware · security settings · network · regional settings"
    detail: "Anthropic said it did not read conversations, documents, or typed content, and could not control the device"
  - label: "Current status"
    value: "Check ended, data being deleted, code removed via update"
    detail: "Stable channel 20.3155.2 or later. Similar code in iOS and Android is also off and set to be removed via update"
  - label: "Anthropic's admission"
    value: "The code was broader than the check required"
    detail: "Anthropic itself wrote that the code could access data it did not collect"
---

## Background: Why Fraud Prevention Became a Device Check

On December 29, 2026, Anthropic published the help document "Removing a fraud prevention test from Claude," laying out the full story of a fraud-prevention check it ran in Claude Desktop ([Anthropic, December 29](https://support.claude.com/en/articles/19289096-removing-a-fraud-prevention-test-from-claude)). The starting point was a surge in account abuse. Fake accounts were increasingly being created in bulk and resold to banned users or users in unsupported regions, and a check to weed out the accounts behind that activity ran from December 15 to 27 on less than 10% of personal-plan (Free, Pro, Max, Ultra) accounts.

Users discovered this check first. A file named Umber Finch inside the app became known and sparked controversy, and Anthropic's document is the first official record to follow. The document states that the mere presence of the file does not mean the check ran. It explains that the app created the file when asking the server for permission to run.

## Analysis: What Was Collected, and What Was the Problem

### 1. The collection list is specific

The items Anthropic said it collected varied by device, but included hashed device identifiers (device ID, hardware serial number, the public key of the TPM security chip), hardware information such as processor, memory, graphics card, and disk model, operating system version, disk encryption, and antivirus status, connection method including VPN and proxy use, regional settings such as time zone, language, and country, whether the device was remotely accessed or managed, and whether device-spoofing tools were present. Identifiers were hashed on the device before being sent, Anthropic said.

What was not read was also stated explicitly. Conversations, documents, and typed content were not read, and the device could not be given commands. The check did not run on Team, Enterprise, or API accounts, or in Claude Code in the terminal.

### 2. The problem is the "broad code" and the silence, not the collection

The heaviest sentence in the document is Anthropic's own admission. The intent was limited data needed to prevent abuse, but the code was broader than the check required and could access data it did not collect. In other words, even if you trust the actual scope of collection, the reach of the shipped code was larger. Users had no way to know that code was on their device at all.

The scoping is also worth noting. The exclusion criterion was the plan, not the device. The document answers that if you used a personal account on a work computer, that device could have been subject to the check. That is where a company's device management policy and a personal account's check overlap.

### 3. The shutdown measures are specific, but verification is up to the company

The check has been turned off for everyone, the collected data is being deleted except where there is a legal retention obligation, and the inactive code will be removed through an app update. On the stable channel, version 20.3155.2 or later is the relevant version. The iOS and Android apps also contained similar code, which is likewise off and scheduled for removal in an update.

However, the document does not say whether deletion is complete or which accounts were sanctioned as a result of the check. Its promise to be more transparent about similar checks in the future also does not go as far as specifying a concrete method of advance notice.

## Response/Strategy: What to Check Now

**Check your app version.** Claude Desktop stable channel 20.3155.2 or later is the version with the inactive code removed. If your organization manages updates, you will need to ask your IT department to install it.

**Think of personal accounts and work devices separately.** The boundary of this check was the plan. If you have a habit of using a personal plan on a work device, assume that device's information can be handled under your personal account.

**Read "did not collect" and "could not access" as distinct claims.** As this document shows, the two are different assertions. In future notices, asking about the reach of the code itself becomes the standard.

**Keep up with mobile updates.** The similar code in iOS and Android is off, but removal happens at update time. If automatic updates are off, you will need to install them yourself.

## Insight: Trust Turns on Disclosure, Not Features

First, fraud prevention is a legitimate purpose, but legitimacy does not justify silence. Bulk fake accounts and resale are a real problem, and device signals can be a means of responding. The problem is not the purpose but the procedure: broad code was deployed without users knowing.

Second, calling it a "test" does not reduce the duty to disclose. Less than 10% over 13 days is limited in scale and duration, but for those affected it happened on their own device. The smaller the scale, the smaller the cost of disclosure would have been.

Third, the specificity of the after-the-fact document is material for rebuilding trust. Recording the period, scope, collection list, and removal version deserves credit. What remains is a verifiable promise: completed deletion and a method of advance notice going forward.

Fourth, an AI app is now software on your device, not just a model. As much as the privacy of conversation content, what the app can read on the device is becoming a criterion for choosing products.
