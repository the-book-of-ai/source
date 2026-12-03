## Workflow: one YouTube video, one pull request

Every video goes through these steps in order, and each one ends as a single
pull request against `the-book-of-ai/source`. Never push to `main`.

### Prerequisites

- Python 3, `yt-dlp` (2026.11.23 or newer), and `git` on the machine that
  runs the work. `scripts/vtt_to_transcript.py`, `youtube-transcript-api`,
  and `faster-whisper` need Python. When the host has no Python, run the steps in a Podman container that has Python 3,
  yt-dlp, and ffmpeg, with the repository mounted.
- `quarto`, used only for the render check in step 11. When Quarto is
  missing, skip that check and say so in the PR body.
- A GitHub login with push access, or a fork, for opening the PR.

### Steps

1. **Read the context.** Read `AGENTS.md`,
   `sources/youtube/template_youtube.md`, `sources/youtube/video-id.json`,
   `chapters/_07.2-youtube-videos.qmd`, and the nearby YouTube entries in
   `references.bib`. Preserve unrelated working-tree changes.
2. **Branch.** Start from an up-to-date `main` and create
   `youtube/VIDEO_ID`. When you have no push access, use a fork.
3. **Normalize the URL.** Reduce it to one video id and
   `https://www.youtube.com/watch?v=VIDEO_ID`. Accept `youtu.be`,
   `/shorts/`, `/live/`, and `/embed/`. A playlist or a channel link is not
   one video. The id must match `^[A-Za-z0-9_-]{11}$`. Reject any other
   shape before it reaches a command or a path.
4. **Read the metadata.**
   `yt-dlp --no-playlist --skip-download --dump-single-json URL`. Use
   `title`, `channel`, `channel_id`, `upload_date`, `duration`,
   `language`, `live_status`, `subtitles`, and `automatic_captions`. Keep a
   named speaker only when the video names them. When the id is already in
   the index, update that record instead of adding another.
5. **Extract the captions (VTT).** When
   `sources/youtube/videos/transcripts/transcript_VIDEO_ID.md` already
   exists and is not empty, keep it and skip to step 7. Otherwise run the
   fallback chain above. The yt-dlp steps write
   `/tmp/yt-VIDEO_ID.*.vtt`. That VTT is an intermediate file and is never
   committed.
6. **Write the transcript markdown.** Convert the VTT, or whatever the
   chain returned, with `scripts/vtt_to_transcript.py`, then clean it into
   `sources/youtube/videos/transcripts/transcript_VIDEO_ID.md` using the
   frontmatter, the timestamp prefixes, and the source line described in
   "Transcript file". Then delete the raw VTT, SRT, json3, and any audio
   from `/tmp`.
7. **Write the summary.** Write `sources/youtube/videos/VIDEO_ID.md` from
   `sources/youtube/template_youtube.md`. Summarize in your own words.
   Keep the speaker's claims apart from established facts. Cite timestamp
   ranges only where the transcript prefixes or the video's chapter markers
   support them. Name the book chapters the source helps. Link the
   transcript as `transcripts/transcript_VIDEO_ID.md`.
8. **Add the chapter 7.2 entry.** Append one line to
   `chapters/_07.2-youtube-videos.qmd` in the format from "One-off videos
   in the book":

   ```text
   - DATE [Title](https://www.youtube.com/watch?v=VIDEO_ID) — Channel — `VIDEO_ID`
   ```

   `DATE` is the upload date, `YYYY-MM-DD`. Escape `[` and `]` in the
   title. Keep the HTML comment in the partial unchanged.
9. **Update `video-id.json`.** Run `python scripts/sync_youtube_catalog.py`
   so it appends the row for the new id. The script never changes an
   existing row, so set `transcript` and `summary` in that row by hand,
   using the paths from steps 6 and 7 (or `null` per step 8 of the chain).
   Keep the file a JSON array, keep the format sample as the first object,
   and preserve every other record.
10. **Add the bibliography entry.** Add a `@misc` entry to `references.bib`
    with `author`, `title`, `year`, `month`, `day`, `organization`,
    `howpublished = {YouTube}`, and `url`, following the existing YouTube
    entries and escaping BibTeX special characters.
11. **Validate.**
    - `video-id.json` parses, and its ids are unique.
    - The record's `transcript` and `summary` paths point at files that
      exist, and the summary links the same transcript.
    - The bib key is unique and matches what the summary cites.
    - The chapter 7.2 line uses the same id as the JSON record.
    - `quarto render --output-dir /tmp/book-render` finishes without
      errors. Leave its output in `/tmp/book-render`. Leave `docs/`
      unchanged. When Quarto is missing, record that the render was
      skipped.
12. **Commit.** Make one commit containing only
    `chapters/_07.2-youtube-videos.qmd`, `sources/youtube/video-id.json`,
    `sources/youtube/videos/VIDEO_ID.md`,
    `sources/youtube/videos/transcripts/transcript_VIDEO_ID.md`, and
    `references.bib`. Message: `Add YouTube source: VIDEO_ID (Title)`.
    Check `git status` so no VTT, audio, or render output slips in.
13. **Open the PR.** Push `youtube/VIDEO_ID` and open a PR against `main`
    titled `Add YouTube source: Title (VIDEO_ID)`. Apply the existing
    `video` label to that pull request. The body lists:
    - the watch URL, the channel, and the upload date
    - the transcript `method` and `caption_source`, or `null` with the
      methods tried and the UTC time
    - whether the transcript has timestamps
    - the render result: passed, failed with the error, or skipped because
      Quarto was missing
    - the files changed

    Leave the PR open for the maintainer to review and merge.
