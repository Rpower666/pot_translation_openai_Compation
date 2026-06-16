# OpenClaw Pot Translate Plugin

This is a Pot translation plugin for OpenAI-compatible chat completion APIs.

## Defaults

- API Key: configure in Pot.
- URL: `http://127.0.0.1:18789/v1`
- Model: `openclaw`

## Pot Configuration

- `API Key`: OpenAI-compatible bearer token.
- `URL`: Example `http://127.0.0.1:18789/v1`. The plugin appends `/chat/completions` automatically unless the URL already ends with it.
- `Model`: Example `openclaw`.
- `Prompt List`: Custom chat messages. `$text`, `$from`, `$to`, and `$detect` are replaced before request.

## Packaging

Zip `info.json`, `main.js`, and `openclaw.svg`, then rename the zip file to:

```text
plugin.com.pot-app.openclaw.potext
```
