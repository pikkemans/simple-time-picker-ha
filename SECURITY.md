# Security Policy

## Reporting a vulnerability

Please **do not open a public issue** for a security problem.

Report it privately through GitHub's
[private vulnerability reporting](https://github.com/pikkemans/simple-time-picker-ha/security/advisories/new)
on this repository. That opens a draft advisory only the maintainer can see.

Expect an acknowledgement within a week. If the report is valid, the fix and a
new release will follow, and you will be credited in the advisory unless you ask
otherwise.

## Scope

This is a frontend Lovelace card. It runs inside your Home Assistant dashboard
in the browser, with the permissions of the logged-in user. It has no backend
component and stores nothing.

Things worth reporting:

- Anything that lets the card read or write state beyond the single
  `input_datetime` entity named in its config.
- Anything that causes the card to execute content from an entity's attributes
  or state as code.
- A vulnerable dependency reachable from the shipped bundle.

Things that are not vulnerabilities here:

- A user with dashboard edit rights configuring the card to point at a different
  `input_datetime` entity. That is what the card is for.
- Behaviour that requires an attacker to already control your Home Assistant
  instance or your browser session.

## Supply chain

`dist/simple-time-picker-card.js` is committed so HACS and manual installs can
load it directly. Because that file is what actually runs in your browser, CI
rebuilds it on every push and pull request and fails if it does not match a
fresh build of `src/`. A pull request cannot slip modified bundle code past that
check without the source change being visible in the diff.

Release tags are the recommended way to install: they pin a specific reviewed
commit rather than tracking the default branch.
