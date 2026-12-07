---
title: 'Selenium Java UI Automation Framework'
summary: 'A Selenium 4 framework with page objects and components, one browser per test, explicit waits only, and failure bundles with video, logs and page source.'
order: 4
group: 'Automation frameworks'
problem: 'Parallel Selenium runs turn flaky through shared browser state and hard waits, and failed runs leave too little evidence to debug.'
workflow:
  - 'Tests are built from page objects and reusable components.'
  - 'Each test gets its own browser (thread-local), so parallel runs stay independent.'
  - 'Only explicit waits are allowed. Checkstyle rejects hard and implicit waits.'
  - 'Every failed attempt keeps a bundle: video, page source, network log and metadata.'
capabilities:
  - '12 browser tests in a 20-run regression, plus a 3-test smoke'
  - '17-run live smoke against dotstrap.com'
  - '54 framework unit tests'
  - "Accessible role and name checks through Selenium's own APIs"
  - 'Allure reporting'
stack: ['Java', 'Selenium 4', 'TestNG', 'Maven', 'Page Object Model', 'Allure']
year: 2026
repo: 'https://github.com/kesireddy-kishore-29/selenium-java-testng-ui-Dotstrap-Automation'
---

The Selenium member of my family of four automation frameworks.

## At a glance

- **0 flaky tests** over two verified runs (20/20 each)
- **54 framework unit tests** for configuration, redaction, log parsing, video and traceability
- Failure video is stitched from screenshots
