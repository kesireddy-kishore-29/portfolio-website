---
title: 'REST Assured API Automation Framework'
summary: 'A Java API framework that tests every documented response code against the OpenAPI contract, with failure triage and governed self-healing.'
order: 3
group: 'Automation frameworks'
problem: 'API tests often stop at the happy path, so documented error responses and contract drift go unchecked.'
workflow:
  - 'The OpenAPI document is the contract: every response is validated against it and its JSON Schemas.'
  - 'Eight suites cover contract, functional, negative, workflow, resilience and security behavior.'
  - '115 tests gate each pull request; all 124 run as regression.'
  - 'Failures are triaged into seven categories. Self-healing proposes a verified branch and never merges it.'
capabilities:
  - '105 of 105 documented response codes exercised'
  - '19 of 19 operations covered'
  - 'RFC 7807 problem details checked on every error'
  - 'Idempotency under retries and concurrency, timeouts, 503 with Retry-After'
  - 'Security headers, authorization boundaries, CORS and rate limits'
  - 'Request and response transcripts as failure evidence'
stack: ['Java', 'REST Assured', 'TestNG', 'Maven', 'OpenAPI', 'JSON Schema', 'Allure']
year: 2026
repo: 'https://github.com/kesireddy-kishore-29/restassured-testng-api-Dotstrap-Automation'
---

## At a glance

- **124 regression tests** across 8 suites, **115** of them in the pull-request gate
- **0 flaky tests** over three verified runs (124/124 each)
- A Postman collection of 28 requests and 32 assertions, run through Newman

## What's covered

| Suite | What it verifies |
| --- | --- |
| Contract | Responses match JSON Schemas; every documented error on every operation matches the OpenAPI document |
| Functional | Accounts, profiles, public profiles, conversations |
| Negative | Every error is an RFC 7807 problem with the right status and field |
| Workflows | Two actors in one conversation, ledger consistency, region routing |
| Resilience | Idempotent purchases under retries and concurrency, timeouts, 503 with Retry-After |
| Security | Security headers, authorization boundaries, CORS, rate limits |

## Design decisions

- **Transcripts and timelines** instead of video for API failures.
- **A retry listener** records anything that passes only on retry, so flakiness can't hide.
