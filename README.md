# Listening Room and research notes

[Listening Room](https://alice-listening-room-7kv39.rifeazure4.chatgpt.site/) · [GitHub player and AI access](music/) · [Search recordings](https://alice-listening-room-7kv39.rifeazure4.chatgpt.site/ai) · [Live catalog](https://alice-listening-room-7kv39.rifeazure4.chatgpt.site/catalog.json)

[Independent GitHub recordings](https://github.com/lsdsupersoaker/how-to-save-the-world-alexanarch/releases) · [GitHub assistant guide](https://raw.githubusercontent.com/lsdsupersoaker/how-to-save-the-world-alexanarch/main/music/README.md)

The GitHub player loads its catalog and recordings from GitHub Releases. The main player and GitHub mirror can differ during synchronization. The research notes remain a review edition. This repository does not grant reuse or training rights. Do not commit private material or credentials.

## Reading and extending

The chronological index connects ten verbatim user-role messages to their text files, SHA-256 digests and editorial relationships. M identifiers refer to the custodian's conversation database. User role alone does not establish authorship. Exact times, conversation UUIDs and source paths stay with the custodian. Wording includes dictation errors. Relations describe the reading sequence and may span alternate branches.

Add a UTF-8 file in data/texts and a unique stable ID in data/registry.json. Keep prior versions, record corrections with related_ids and update rights only after review. Run python3 build.py from this directory. It validates text hashes and resolves links before rebuilding the static search and record pages. Review the changed files before committing. This project has no deployment workflow.

## Media

The GitHub Releases catalog is separate from the optional static release manifest below. See [music](music/) for current access.

The player adapts the existing Listening Room, retaining filtering, shuffle, favorites and chapter navigation. Prefer an independent HTTPS object store with stable, opaque public paths, correct audio MIME types, byte-range seeking and a second preservation copy. Seekable MP3 or M4A derivatives improve portability. Keep unmodified originals offline. A public preservation service or release asset is an alternative for cleared, fixed editions. Private or revocable material stays outside public mirrors and Git history.

Before adding any entry, check rights in the performance, underlying work and recording, consent for voices, embedded art, comments, dates, location and other metadata. Listen to the complete derivative. Verify size, digest, GET range 206 and decoding. Use data/media.json entries with id, title, date, url, bytes, sha256, rights set to cleared, and consent set to true. Keep proof privately. Use durable public URLs without tokens. The build checks fields, not ownership or remote availability.

## Interoperability

This is a standalone staging repository. It mirrors selected fields in [Alexanarch's registry](https://github.com/leesharks000/alexanarch/blob/main/data/registry.json) and uses data/texts and s/records. Local IDs are not AXNs or deposit numbers. [Sister archive rules](https://github.com/leesharks000/alexanarch/blob/main/SISTER-ARCHIVES.md) and [block allocations](https://github.com/leesharks000/alexanarch/blob/main/data/identifier-blocks.json) reserve 100000–199999 and 8000–9FFF for Living Architecture Lab. Consult the current custodian registry before formal accession. Do not claim an allocated identifier from this preview. The music route follows the [Lab venue](https://www.livingarchitecturelab.org/music/).

A formal deposit would require confirmed creator, license, provenance, substrate disclosure and the current deposit protocol. No upstream code or license grant is implied. The existing player was adapted locally. AI assisted with indexing, selection, editorial titles and programming. No automated classification was treated as consent.
