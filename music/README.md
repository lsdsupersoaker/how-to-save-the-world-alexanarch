# Alice Thornburgh · Listening Room

[Listen and leave feedback](https://alice-listening-room-7kv39.rifeazure4.chatgpt.site/) · [Browse without JavaScript](https://alice-listening-room-7kv39.rifeazure4.chatgpt.site/ai) · [Assistant guide](https://alice-listening-room-7kv39.rifeazure4.chatgpt.site/llms.txt) · [Live JSON](https://alice-listening-room-7kv39.rifeazure4.chatgpt.site/catalog.json)

The GitHub player reads the same public catalog each time it opens. To run it locally, download [index.html](index.html) and open it in a browser with internet access. Its favorites stay on that device. Use the main player for shared reactions and comments.

## Exploring with an assistant

Give your assistant this page or [the machine-readable guide](catalog.json). Ask it to find recordings, compare takes or suggest a listening order. An assistant needs audio support to describe the sound. Titles and dates alone may be incomplete.

- [Search for piano and cello](https://alice-listening-room-7kv39.rifeazure4.chatgpt.site/catalog.json?q=piano%20cello&limit=10)
- [Browse 20 recordings at a time](https://alice-listening-room-7kv39.rifeazure4.chatgpt.site/catalog.json?limit=20)
- [Open the first page as text and links](https://alice-listening-room-7kv39.rifeazure4.chatgpt.site/ai?limit=20)

Use GET with optional `q`, `limit` and `offset`. Follow `next` until null. The public response includes IDs, provisional dates, titles, collections and direct audio URLs. Audio supports byte ranges. Refresh before listening and skip unavailable tracks. No account or keys are needed.

The catalog is read-only. Audio and track lists stay out of Git history so removals take effect at the source. For listening and curation only. No permission for training or redistribution is granted.
