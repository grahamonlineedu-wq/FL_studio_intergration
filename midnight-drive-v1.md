# FL Studio Production Brief: Midnight Drive
**Version:** 1.0 
**Date:** 2026-12-13 
**Producer:** [Your Name] 
**Target Release:** Spotify, YouTube Music, BeatStars 

## 1. Core Song Spec
**Genre:** Dark Trap / Synthwave Hybrid 
**BPM:** 140 
**Key:** C Minor 
**Time Signature:** 4/4 
**Reference Tracks:** The Weeknd - Blinding Lights energy + Metro Boomin 808s  
**Duration Target:** 2:45 - 3:15 

## 2. Structure & Arrangement
**Total Bars:** 104 bars
| Section | Bars | Notes |
| --- | --- | --- |
| Intro | 8 | Filtered pluck + vinyl noise. Build tension |
| Verse 1 | 16 | Minimal drums, 808 enters bar 9 |
| Pre-Hook | 4 | Risers, snare roll, remove 808 |
| Hook | 8 | Full drums, lead synth, vocal chop |
| Verse 2 | 16 | Add counter melody, new hihat pattern |
| Pre-Hook | 4 | Same as first, but +1 octave riser |
| Hook | 8 | Double the vocal chop, add crash |
| Bridge | 8 | Strip to pluck + 808. No drums bars 1-4 |
| Hook Final | 8 | Biggest section. All elements + white noise |
| Outro | 8 | Pluck + reverb tail. Fade out |

## 3. Instrumentation & Sound Design
**Search sounds by description, not name:**
1. **Kick:** "TR-808 punch, short decay, tune to C" → FLEX or GMS
2. **Snare:** "Snappy 808 with reverb, layer clap" 
3. **Hi-Hats:** "Closed trap hat" + "Roll pattern on last beat each bar"
4. **808 Bass:** "Clean sine sub, 2-3s release, C-G-A#-F pattern" 
5. **Lead:** "Dark analog pluck, 1/8 delay, sidechained 10%"
6. **Pad:** "Warm synthwave pad, lowpass 8kHz, for hook only"
7. **FX:** Risers, impacts, vinyl crackle for intro/outro

## 4. Mix Specification
**Headroom:** Peak at -6 dB on master before limiter 
**Sidechain:** 808 ducked 50% by kick using Fruity Limiter 
**Bus Routing:**
- Drums → Bus 1 → "Drum Bus" with glue compression 2:1
- Bass → Bus 2 → "Bass Bus" with saturation 10%
- All Melodic → Bus 3 → "Music Bus" with EQ cut 300Hz -2dB
- All Buses → Master

**Loudness Target:** -14 LUFS Integrated, -1.0 dBTP max, for Spotify 
**Stereo:** Sub 120Hz mono. Hat 30% wide. Hook lead 60% wide.

## 5. Diagnostics & QA
After composing, run `mixer_diagnose` and fix:
1. Any channel clipping
2. Master peak > -1 dBTP
3. Phase issues on bass <100Hz
4. Masking between kick and 808 at 60Hz

## 6. Rendering & Deliverables
**Render 1:** `MidnightDrive_Mix.wav` - 24-bit, 44.1kHz, no limiter, -6dB headroom  
**Render 2:** `MidnightDrive_Master.wav` - 24-bit, 44.1kHz, -14 LUFS, -1 dBTP  
**Render 3:** `MidnightDrive_Master.mp3` - 320kbps CBR, ID3 tagged 
**Render 4:** `MidnightDrive_Instrumental.mp3` - For BeatStars 

**Save FLP:** `MidnightDrive_v1.flp` with all samples packed

## 7. Distribution Metadata
**Title:** Midnight Drive 
**Artist:** [Your Artist Name] 
**Genre:** Hip-Hop/Trap, Electronic/Synthwave 
**Mood Tags:** Dark, Driving, Nighttime, Moody, Confident 
**Explicit:** No 
**UPC/ISRC:** TBA - generate via DistroKid 
**Cover Art Prompt:** "Cinematic top-down shot of 1980s sports car on wet neon city highway at night, synthwave palette, purple and teal, no text, 3000x3000"  

## 8. Release Tasks
1. Generate 15s TikTok hook from bars 45-52
2. Write YouTube description with chapters
3. Create 10 hashtags: #trapbeat #synthwave #flstudio #typebeat
4. Schedule Instagram post for Friday 7pm WAT
