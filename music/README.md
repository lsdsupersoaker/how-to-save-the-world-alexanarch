# Listening Room · GitHub audio

[Browse audio releases](https://github.com/lsdsupersoaker/how-to-save-the-world-alexanarch/releases) · [Download the player](https://raw.githubusercontent.com/lsdsupersoaker/how-to-save-the-world-alexanarch/main/music/index.html) · [Machine-readable guide](https://raw.githubusercontent.com/lsdsupersoaker/how-to-save-the-world-alexanarch/main/music/catalog.json)

This edition reads its catalog and recordings from GitHub. The first transfer is gradual. It shows only recordings already copied to GitHub. Three scheduled checks each day pick up additions and removals. Changes may take longer if a run is delayed. To listen locally, save the player as index.html and open it in a browser with internet access. Favorites stay on the device.

## Find a recording without the original site

[Volume 1](https://api.github.com/repos/lsdsupersoaker/how-to-save-the-world-alexanarch/releases/tags/room-audio-1) · [Volume 2](https://api.github.com/repos/lsdsupersoaker/how-to-save-the-world-alexanarch/releases/tags/room-audio-2) · [Volume 3](https://api.github.com/repos/lsdsupersoaker/how-to-save-the-world-alexanarch/releases/tags/room-audio-3) · [Volume 4](https://api.github.com/repos/lsdsupersoaker/how-to-save-the-world-alexanarch/releases/tags/room-audio-4)

Each link returns a GitHub release. Parse its `body` as JSON to get rows in this order — filename, title, recording date or Undated, collection. Search the rows for a title or year. Use the matching release asset's `browser_download_url`, or append the filename to the volume's download prefix listed in [catalog.json](catalog.json). Use the filename without its extension as the recording ID. A track may be unavailable if it has been withdrawn.

For example, [Signal · Old Mac 001](https://github.com/lsdsupersoaker/how-to-save-the-world-alexanarch/releases/download/room-audio-1/00175e80278a948c22611557.m4a) is an audio file on GitHub. Assistants need audio support to describe sounds. A title alone doesn't establish what is in a recording.

For a local searchable index, run `python3 music/catalog.py` from this repository. Add search words such as `python3 music/catalog.py piano cello` to filter the results. The script prints JSON and does not download audio.

The [main player](https://alice-listening-room-7kv39.rifeazure4.chatgpt.site/) hosts comments and feedback separately. This edition is for listening and curation. No permission for model training or redistribution is granted.
