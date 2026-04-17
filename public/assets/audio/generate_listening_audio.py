"""
AUTOMATIC AUDIO GENERATOR untuk TOEFL Listening Questions
===========================================================

Script ini menggunakan Google Text-to-Speech (gTTS) untuk otomatis generate
audio MP3 dari naskah yang sudah dibuat.

INSTALASI:
----------
pip install gtts pydub

CARA PAKAI:
-----------
python generate_listening_audio.py

File output akan otomatis tersimpan di folder ini sebagai:
- listening_conversation_1.mp3
- listening_lecture_1.mp3

"""

from gtts import gTTS
import os

# =============================================================================
# SCRIPT 1: Library Conversation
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
# SCRIPT 2: Photosynthesis Lecture  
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
# NEW: 7 SHORT CONVERSATIONS (Part A Style)
# =============================================================================

# Audio 1: Coffee
short_1 = """
Man: This coffee is really bitter. I should have added more sugar.
Woman: Why don't you go back to the counter and get some?
"""

# Audio 2: Directions
short_2 = """
Woman: Excuse me, is the science building near here?
Man: Yes, just go straight down this hall and turn left at the cafeteria.
"""

# Audio 3: Late
short_3 = """
Man: I can't believe I missed the bus again!
Woman: If you leave ten minutes earlier, you wouldn't have this problem.
"""

# Audio 4: Pen
short_4 = """
Woman: Do you have an extra pen? Mine just ran out of ink.
Man: Sorry, this is the only one I brought today.
"""

# Audio 5: Weather
short_5 = """
Man: It looks like it's going to rain soon.
Woman: I know. I'm glad I brought my umbrella, just in case.
"""

# Audio 6: Meeting
short_6 = """
Woman: Are we still meeting for lunch at noon?
Man: actually, I have a meeting with my advisor then. Can we make it one o'clock?
"""

# Audio 7: Exam
short_7 = """
Man: How did you feel about the history exam?
Woman: It was much harder than I expected. I didn't finish the last essay.
"""

# =============================================================================
# FUNGSI GENERATOR
# =============================================================================

def generate_audio(text, filename, lang='en', tld='com', slow=False):
    """
    Generate audio dari text menggunakan gTTS
    
    Args:
        text: Naskah yang akan diconvert
        filename: Nama file output (e.g., 'conversation_1.mp3')
        lang: Bahasa (default: 'en' untuk English)
        tld: Top level domain untuk aksen (com=US, co.uk=British, etc)
        slow: Jika True, audio akan lebih lambat
    """
    print(f"Generating {filename}...")
    
    # Generate TTS
    tts = gTTS(text=text.strip(), lang=lang, tld=tld, slow=slow)
    
    # Save audio
    tts.save(filename)
    
    print(f"[OK] {filename} berhasil dibuat!")
    print(f"  Ukuran: {os.path.getsize(filename) / 1024:.1f} KB")
    print()

# =============================================================================
# MAIN - GENERATE SEMUA AUDIO
# =============================================================================

if __name__ == "__main__":
    print("=" * 70)
    print("TOEFL LISTENING AUDIO GENERATOR")
    print("=" * 70)
    print()
    
    # Generate Audio 1: Conversation
    generate_audio(
        text=script_1,
        filename="listening_conversation_1.mp3",
        lang='en',
        tld='com',  # American English
        slow=False
    )
    
    # Generate Audio 2: Lecture
    generate_audio(
        text=script_2,
        filename="listening_lecture_1.mp3",
        lang='en',
        tld='com',
        slow=False
    )

    # Generate Short Conversations 1-7
    shorts = [short_1, short_2, short_3, short_4, short_5, short_6, short_7]
    for i, script in enumerate(shorts):
        generate_audio(
            text=script,
            filename=f"ai_short_{i+1}.mp3",
            lang='en',
            tld='com',
            slow=False
        )
    
    print("=" * 70)
    print("SELESAI! Semua file audio berhasil dibuat.")
    print("=" * 70)
    print()
    print("File yang dibuat:")
    print("  1. listening_conversation_1.mp3")
    print("  2. listening_lecture_1.mp3")
    print()
    print("Silakan cek kualitas audio dan sesuaikan jika diperlukan.")
    print()
    
    # Optional: Play audio untuk preview (comment jika tidak perlu)
    # print("Playing preview...")
    # audio = AudioSegment.from_mp3("listening_conversation_1.mp3")
    # play(audio)

"""
CATATAN PENTING:
----------------

1. KUALITAS SUARA:
   - gTTS menghasilkan suara robotik, bagus untuk prototype
   - Untuk kualitas lebih baik, gunakan:
     * Google Cloud Text-to-Speech API
     * Amazon Polly
     * Microsoft Azure Speech
     * ElevenLabs (paling natural)

2. AKSEN & VOICE:
   - tld='com' → American English
   - tld='co.uk' → British English  
   - tld='com.au' → Australian English
   - tld='ca' → Canadian English

3. CUSTOMIZATION:
   - Untuk voices yang lebih beragam (male/female), pakai Google Cloud TTS
   - gTTS hanya 1 voice per bahasa

4. EDIT AUDIO:
   - Gunakan Audacity untuk:
     * Menambah background noise
     * Adjust volume
     * Add pauses
     * Mix multiple speakers

ALTERNATIVE - Jika gTTS tidak cocok:
------------------------------------

Gunakan Google Cloud TTS (lebih advanced):

```python
from google.cloud import texttospeech

client = texttospeech.TextToSpeechClient()

synthesis_input = texttospeech.SynthesisInput(text=script_1)

voice = texttospeech.VoiceSelectionParams(
    language_code="en-US",
    name="en-US-Neural2-J",  # Male voice
    ssml_gender=texttospeech.SsmlVoiceGender.MALE
)

audio_config = texttospeech.AudioConfig(
    audio_encoding=texttospeech.AudioEncoding.MP3
)

response = client.synthesize_speech(
    input=synthesis_input,
    voice=voice,
    audio_config=audio_config
)

with open("output.mp3", "wb") as out:
    out.write(response.audio_content)
```

Dokumentasi lengkap: https://cloud.google.com/text-to-speech/docs
"""
