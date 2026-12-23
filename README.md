# Fact checker

Type a claim and get a verdict, a short explanation and links to every source. It covers news, science and religious teachings.

Open the app: https://ericotm.github.io/fact-checker/

## Keys

The app needs a free Gemini key, entered under **Keys**. Tavily, Google Fact Check and OpenAlex keys are optional. Keys and history are saved only in the browser you use. Each key is sent only to the service it belongs to. This repository contains no keys.

## How it works

It is a single page with no server. It looks for evidence in published fact-checks, web pages, studies and religious texts. Gemini reads that evidence, and fixed rules in the code decide which sources count. The rules and sources are listed in the app under **Rules and sources**. Verdicts can be wrong, so open the sources.

## Changing it

Edit the files in `src/`, then run `node build.mjs` to rebuild `index.html`.

The fonts are Schibsted Grotesk and Libre Caslon Text, under the SIL Open Font License (see `licenses/`).
