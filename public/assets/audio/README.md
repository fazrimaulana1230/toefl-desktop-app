# 🎧 Audio Files for TOEFL Listening Comprehension

This folder contains audio files for the listening section of the TOEFL simulation.

## 📁 Current Files

- `AUDIO_SCRIPTS.md` - Complete transcripts and instructions for creating audio
- `generate_listening_audio.py` - Python script to auto-generate MP3 files from scripts
- `README.md` - This file

## 🚀 Quick Start - Generate Audio Automatically

### Option 1: Using Python Script (RECOMMENDED)

1. Install dependencies:
   ```bash
   pip install gtts pydub
   ```

2. Run the script:
   ```bash
   python generate_listening_audio.py
   ```

3. Audio files will be created automatically:
   - `listening_conversation_1.mp3` (~30 seconds)
   - `listening_lecture_1.mp3` (~60 seconds)

### Option 2: Using Online Tools (NO CODING)

1. Open `AUDIO_SCRIPTS.md`
2. Copy the script text
3. Go to one of these websites:
   - https://cloud.google.com/text-to-speech (Google - High Quality)
   - https://www.naturalreaders.com/online/ (Natural Readers - Easy)
   - https://elevenlabs.io (ElevenLabs - Most Natural, Free Tier)
4. Paste the text and generate audio
5. Download and save to this folder

### Option 3: Record Yourself (MOST AUTHENTIC)

1. Use your phone or microphone
2. Read the scripts from `AUDIO_SCRIPTS.md`
3. Edit with Audacity (free software)
4. Export as MP3 and save here

## 📋 File Naming Convention

Please follow this naming pattern for consistency:

- `listening_conversation_[number].mp3` - For short conversations
- `listening_lecture_[number].mp3` - For academic lectures
- `listening_monolog_[number].mp3` - For monologues
- `listening_discussion_[number].mp3` - For group discussions

## ✅ Audio Quality Checklist

Before using audio in the app, ensure:

- [ ] Format: MP3
- [ ] Bitrate: Minimum 128 kbps
- [ ] Sample Rate: 44.1 kHz or 48 kHz
- [ ] Mono or Stereo: Either is fine
- [ ] Clear pronunciation
- [ ] Natural speaking pace (~140-160 words/minute)
- [ ] No excessive background noise
- [ ] Consistent volume levels

## 🎯 Audio Specifications

### Conversation (e.g., L1)
- **Duration:** 20-40 seconds
- **Speakers:** 2-3 people
- **Style:** Casual, conversational
- **Topics:** Campus life, services, casual interactions

### Lecture (e.g., L2)
- **Duration:** 60-90 seconds  
- **Speakers:** 1 speaker (professor)
- **Style:** Formal, academic
- **Topics:** Academic subjects, explanations, theories

## 📦 Required Audio Files

For the current question bank (`listeningQuestionBank.ts`):

| Question ID | Filename | Status | Duration |
|-------------|----------|--------|----------|
| L1 | `listening_conversation_1.mp3` | ⚠️ Needs generation | ~30s |
| L2 | `listening_lecture_1.mp3` | ⚠️ Needs generation | ~60s |

## 🔧 Troubleshooting

### "Audio file not found"
- Check file is in `/public/assets/audio/` folder
- Verify filename matches exactly (case-sensitive)
- Check file extension is `.mp3`

### "Audio won't play"
- Ensure file is valid MP3 format
- Try opening file in media player to verify
- Check browser console for errors

### "Audio quality is poor"
- Use higher bitrate (192 kbps or 320 kbps)
- Try different TTS service (ElevenLabs recommended)
- Consider recording with real human voice

## 📚 Additional Resources

- **Audacity (Free Audio Editor):** https://www.audacityteam.org/
- **gTTS Documentation:** https://gtts.readthedocs.io/
- **Google Cloud TTS:** https://cloud.google.com/text-to-speech
- **Free Music Archive (Background Sounds):** https://freemusicarchive.org/

## 💡 Tips for Creating Great Listening Audio

1. **Natural Pauses:** Add brief pauses between sentences (0.5-1 second)
2. **Varied Intonation:** Avoid monotone delivery
3. **Background Ambience:** Add subtle background sound for realism
   - Library: quiet ambient noise
   - Classroom: slight echo
   - Café: gentle chatter and music
4. **Multiple Speakers:** Use different voices for conversations
5. **Clear Articulation:** Ensure words are clearly pronounced

## 🎵 Background Sound Examples

You can add subtle background sounds using Audacity:

- **Library:** Quiet room tone, occasional page turning
- **Classroom:** Slight room echo, distant chatter
- **Café:** Coffee shop ambience at low volume
- **Office:** Subtle keyboard typing, phone ringing

Download free ambient sounds from:
- https://freesound.org/
- https://www.zapsplat.com/

---

**Need help?** Check `AUDIO_SCRIPTS.md` for detailed instructions! 🎤
