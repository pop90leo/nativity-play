# Rapid production workflow

## Work in parallel
- Development Agent: improve tooling, fix defects, keep the AR site untouched.
- Audio QA Agent: prepare and run objective audio checks on each generated dub.
- ChatGPT: inspect source video/transcript, draft Mumbai Marathi dialogue, explain corrections and maintain the character-by-character checklist.
- Stephen: approve final Marathi script and full video before release.

## Per-character folder convention
```
workspace/
  mary/
    source.mp4
    transcript_en.srt
    translation_mr.srt
    marathi_narration.wav
    mary_marathi.mp4
    qa_report.md
  joseph/
  shepherds/
  three_wise_men/
```

## Deadline-first order
1. Complete one representative short/sample clip end-to-end to validate voice and timing.
2. Lock the Marathi terminology and voice.
3. Process the four videos one at a time, beginning with the longest or most urgent.
4. Run QA immediately after each export rather than waiting until all four are complete.
5. Fix only release-blocking defects first; keep cosmetic improvements for after delivery.

## ChatGPT handoff
When a video is attached in ChatGPT, use the attachment as the source for transcript/translation review. Do not claim it has been committed to GitHub unless an actual repository write succeeded. Binary video uploads are not supported by the text-file commit path; keep large media in the local workspace or another approved file store. Never place source videos or generated MP4s in the public Git repository.
