# -*- coding: utf-8 -*-
"""
SIMPLE AUDIO GENERATOR untuk TOEFL Listening Questions
========================================================

Script sederhana menggunakan gTTS (Google Text-to-Speech)
Tidak perlu pydub atau dependencies kompleks lainnya.

INSTALASI:
----------
pip install gtts

CARA PAKAI:
-----------
python generate_audio_simple.py

File output akan tersimpan sebagai:
- listening_conversation_1.mp3
- listening_lecture_1.mp3
"""

from gtts import gTTS
import os
import sys

# Set UTF-8 encoding for console output
if sys.platform == 'win32':
    sys.stdout.reconfigure(encoding='utf-8')

print("=" * 70)
print("TOEFL LISTENING AUDIO GENERATOR (SIMPLE VERSION)")
print("=" * 70)
print()

# =============================================================================
# SCRIPT 1: Library Conversation (~30 seconds)
# =============================================================================

script_1 = """
Excuse me, can you help me find books about environmental science?

Of course! Environmental science books are in section C, third floor. 
Do you need anything specific?

Yes, I'm looking for materials on climate change and renewable energy.

Perfect. We just got some new arrivals last week. They're on the display 
shelf near the elevator. You can check them out for two weeks.

Great, thank you so much!

You're welcome. Don't forget to bring your student ID for checkout.
"""

# =============================================================================
# SCRIPT 2: Photosynthesis Lecture (~60 seconds)
# =============================================================================

script_2 = """
Good morning, everyone. Today we're going to discuss photosynthesis, 
one of the most important biological processes on Earth.

Photosynthesis is the process by which plants convert light energy, usually from 
the sun, into chemical energy stored in glucose. This occurs primarily in the 
leaves of plants, specifically in cellular structures called chloroplasts.

The process can be summarized in a simple equation: carbon dioxide plus water, 
in the presence of light energy, produces glucose and oxygen. The green pigment 
chlorophyll, which gives plants their color, plays a crucial role in capturing 
light energy.

Without photosynthesis, life as we know it would not exist. Not only do plants 
produce the oxygen we breathe, but they also form the base of most food chains 
on our planet. This is why understanding photosynthesis is fundamental to 
biology and environmental science.

Now, let's look at the two main stages of photosynthesis.
"""

# =============================================================================
# GENERATE AUDIO FILES
# =============================================================================

def generate_audio(text, filename, lang='en'):
    """Generate MP3 audio from text"""
    print(f"Generating {filename}...")
    
    try:
        # Create TTS object
        tts = gTTS(text=text.strip(), lang=lang, slow=False)
        
        # Save to file
        tts.save(filename)
        
        # Get file size
        size_kb = os.path.getsize(filename) / 1024
        
        print(f"[OK] SUCCESS: {filename}")
        print(f"  File size: {size_kb:.1f} KB")
        print()
        
        return True
        
    except Exception as e:
        print(f"[ERROR] Failed to generate {filename}")
        print(f"  Reason: {str(e)}")
        print()
        return False

# =============================================================================
# MAIN EXECUTION
# =============================================================================

success_count = 0
total_count = 2

# Generate Conversation Audio
if generate_audio(script_1, "listening_conversation_1.mp3"):
    success_count += 1

# Generate Lecture Audio  
if generate_audio(script_2, "listening_lecture_1.mp3"):
    success_count += 1

# Summary
print("=" * 70)
print(f"SUMMARY: {success_count}/{total_count} files generated successfully")
print("=" * 70)
print()

if success_count == total_count:
    print("[OK] All audio files created successfully!")
    print()
    print("Files created:")
    print("  - listening_conversation_1.mp3 (Library conversation)")
    print("  - listening_lecture_1.mp3 (Photosynthesis lecture)")
    print()
    print("You can now use these files in your TOEFL application.")
else:
    print("[WARNING] Some files failed to generate. Please check the errors above.")

print()
print("Note: gTTS provides robotic voices. For more natural sound:")
print("  - Use ElevenLabs.io (free tier available)")
print("  - Use Google Cloud Text-to-Speech")
print("  - Record with real human voices")
print()
