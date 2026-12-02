---
video_id: "jClTSf6DHZU"
title: "HTC Job Execution with HTCondor"
channel: "OSG"
speaker: null
published: 2021-11-02
url: "https://www.youtube.com/watch?v=jClTSf6DHZU"
duration: "PT48M23S"
topics:
  - HTCondor
  - high-throughput computing
  - job scheduling
---

# HTC Job Execution with HTCondor

## One-sentence summary

An OSG Virtual School 2021 lecture explains how HTCondor queues, matches, and
runs many self-contained jobs, and how one submit file states the executable,
the resources, the files, and the differences among those jobs.

## Key claims

These are the lecturer's claims, taken from the timed automatic transcript.
The lecturer is not named in the video. Organization names, pool policies, and
command behavior are as stated there. They have not been checked against
HTCondor documentation or against the organizations named. Bibliography key:
`osg2021htcjobexecution`.

- **[00:09–01:47]** The lecture is day two of OSG Virtual School 2021. The
  topic is executing high-throughput work with the HTCondor scheduler, which
  the lecturer says is built for large numbers of self-contained tasks.
- **[01:47–03:24]** Condor began in the 1980s as a cycle scavenger. Research
  and development continued at the Center for High Throughput Computing at
  UW-Madison. The lecturer says it runs the Open Science Grid, science
  gateways such as Einstein@Home and Folding@Home, and systems at DreamWorks,
  Boeing, and SpaceX, and names Miron Livny as CHTC director and OSG technical
  director.
- **[03:24–06:35]** Users submit jobs to a queue on an access point. Condor
  matches them to slots on execute points. A job is one schedulable task with
  its own executable, arguments, and output files, and it is expected to run
  on the command line.
- **[07:23–09:45]** One central manager matches jobs from possibly many access
  points. If an execute point disappears, the job goes back to idle and can
  run again. An executable that exits on its own is not treated the same way.
  The same roles can run on a single computer, including as desktop backfill.
- **[10:34–14:32]** A submit file names the executable, its arguments, other
  input files, the log, standard output, and standard error, then ends with a
  queue statement. In the OSG School pool the lecturer says each job should
  request CPUs, disk, and memory.
- **[17:45–21:00]** Without a shared file system, Condor copies inputs to a
  per-job execute directory (the less-than state) and, by default, returns
  new or changed files from the top of that directory, not from subdirectories.
  The lecturer recommends packing a directory of output into a tar file.
- **[21:47–24:16]** Requesting too little memory or disk puts the job on hold.
  Requesting too much still runs, but matches fewer slots. The lecturer's
  advice is to test at small scale before submitting a large batch, and to
  check whether the job shape is OSG-able.
- **[25:51–32:15]** One submit file should describe many jobs. `$(Process)`
  fills numbered input and output names. `initialdir` can give each job its
  own directory while the executable stays in the submission directory.
  Patterns, in-file lists, and a separate list file are the other ways the
  lecturer shows to vary jobs. The separate list is the one they prefer,
  because it is a record of what was queued.
- **[37:06–37:53]** In answer to chat questions, the lecturer says jobs can be
  submitted and the queue can be read from Python, and that Jason Patton has
  contributed to those tools. Changed top-level output comes back to the
  submission directory unless the submit file says otherwise.
- **[37:53–45:52]** The log separates an executable that exits with an error
  from a logistical hold, such as a missing transfer file, a memory limit
  (one example given is 2048 megabytes), or a disk quota. The lecturer says
  the CHTC pool has a 72-hour default runtime limit. Fix the executable and
  release a held job when the submit file is still right. Remove and resubmit
  when the submit file itself has to change.

## Concepts

- Access point, central manager, and execute point
- Jobs, machines, and slots
- Submit files, queue statements, and `$(Process)`
- File transfer and `initialdir`
- Holds versus an executable that exits on its own

## Relevance to the book

The lecture is a concrete account of running a large number of independent
tasks and of asking for CPU, memory, and disk before those tasks start. That
supports the workload and resource discussion in Chapter 03 and the supporting
infrastructure in Chapter 06. The same split, between a task that fails and a
machine that disappears, is the distinction a harness needs when it farms work
out instead of running one prompt at a time.

## Transcript

The full transcript is
[`transcripts/transcript_jClTSf6DHZU.md`](transcripts/transcript_jClTSf6DHZU.md).
Cite ranges from the `[mm:ss]` prefixes in that file. The fallback chain is
in `.agents/skills/youtube-source/SKILL.md`.
