# Tally XML Connector Assessment

## Overview
This project implements a Node.js + TypeScript connector for Tally Prime.
It sends XML requests to Tally's HTTP interface, parses XML responses into clean JSON ledger objects, and handles connection failures gracefully.

## Features
- XML POST request to Tally
- XML to JSON parsing
- Mock mode for testing
- Graceful error handling
- Modular TypeScript architecture

## Tech Stack
- Node.js
- TypeScript
- Axios
- fast-xml-parser
- dotenv

## Run
npm install
npm run dev

## Mock Mode
Set:
USE_MOCK=true

## Real Tally Test
Set:
USE_MOCK=false

Ensure Tally runs on localhost:9000

## Project Structure
services -> connector logic
parsers -> XML parser
mocks -> mocked responses
types -> interfaces
utils -> helpers

## Sample Output
[
 {
  "name":"Cash",
  "parentGroup":"Current Assets",
  "openingBalance":5000
 }
]

## Error Handling
If Tally is unavailable, connector returns clear error responses instead of crashing.