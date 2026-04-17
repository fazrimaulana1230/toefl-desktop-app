# 🎧 Audio Scripts untuk Listening Comprehension

File ini berisi naskah/script untuk audio listening yang bisa Anda convert menjadi file MP3 menggunakan Text-to-Speech (TTS).

---

## 📝 Script 1: Short Conversation at the Library
**File Output:** `listening_conversation_1.mp3`  
**Durasi Target:** ~30 detik  
**Soal ID:** L1

### Naskah Audio:

```
[Sound: Background noise - quiet library ambiance]

MALE STUDENT: Excuse me, can you help me find books about environmental science?

FEMALE LIBRARIAN: Of course! Environmental science books are in section C, third floor. 
Do you need anything specific?

MALE STUDENT: Yes, I'm looking for materials on climate change and renewable energy.

FEMALE LIBRARIAN: Perfect. We just got some new arrivals last week. They're on the display 
shelf near the elevator. You can check them out for two weeks.

MALE STUDENT: Great, thank you so much!

FEMALE LIBRARIAN: You're welcome. Don't forget to bring your student ID for checkout.
```

### Pertanyaan untuk Audio Ini:
**"Where does this conversation most likely take place?"**

A. At a library ✓ (CORRECT)  
B. At a coffee shop  
C. At a bookstore  
D. At a classroom

---

## 📝 Script 2: Academic Lecture - Photosynthesis
**File Output:** `listening_lecture_1.mp3`  
**Durasi Target:** ~60 detik  
**Soal ID:** L2

### Naskah Audio:

```
[Professorial tone]

PROFESSOR: Good morning, everyone. Today we're going to discuss photosynthesis, 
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

[Pause]

Now, let's look at the two main stages of photosynthesis...
```

### Pertanyaan untuk Audio Ini:
**"What is the main topic of the lecture?"**

A. The history of photography  
B. The development of digital cameras  
C. The impact of social media on photography  
D. The basic principles of photosynthesis ✓ (CORRECT)

---

## 🔊 Cara Convert Script ke Audio MP3

### **Opsi 1: Google Text-to-Speech (GRATIS, MUDAH)**

1. Buka: https://cloud.google.com/text-to-speech
2. Klik "Try it" atau "Demo"
3. Copy-paste naskah di atas
4. Pilih Voice: 
   - Untuk MALE: `en-US-Neural2-J` atau `en-US-Wavenet-D`
   - Untuk FEMALE: `en-US-Neural2-F` atau `en-US-Wavenet-G`
   - Untuk PROFESSOR: `en-US-Neural2-A` (Formal tone)
5. Klik "Speak it" dan download MP3

### **Opsi 2: Microsoft Edge Read Aloud (GRATIS, BUILT-IN)**

1. Buka Microsoft Edge browser
2. Copy-paste naskah ke Notepad atau Word online
3. Klik kanan → pilih "Read Aloud" atau tekan `Ctrl + Shift + U`
4. Gunakan extension seperti "Audio Recorder" untuk record outputnya
5. Save sebagai MP3

### **Opsi 3: ElevenLabs (KUALITAS TINGGI, FREE TIER)**

1. Buka: https://elevenlabs.io
2. Sign up (ada free tier)
3. Pilih "Text to Speech"
4. Copy-paste naskah
5. Pilih voice yang natural (mereka punya suara yang sangat realistis)
6. Generate dan download MP3

### **Opsi 4: Natural Readers (GRATIS untuk PERSONAL)**

1. Buka: https://www.naturalreaders.com/online/
2. Paste naskah
3. Pilih voice (recommendation: "Mike" untuk male, "Linda" untuk female)
4. Play dan download

### **Opsi 5: Buat Sendiri (PALING AUTENTIK)**

1. Gunakan smartphone atau microphone
2. Baca naskah dengan jelas
3. Gunakan Audacity (gratis) untuk edit:
   - Remove noise
   - Adjust volume
   - Trim silence
4. Export sebagai MP3

---

## 📁 Struktur Folder yang Benar

Setelah generate audio, simpan di struktur ini:

```
toefl-desktop-app/
└── public/
    └── assets/
        └── audio/
            ├── listening_conversation_1.mp3  ← Audio untuk L1
            ├── listening_lecture_1.mp3       ← Audio untuk L2
            └── AUDIO_SCRIPTS.md              ← File ini
```

---

## ✅ Checklist Setelah Generate Audio

- [ ] Audio disimpan di folder `/public/assets/audio/`
- [ ] Nama file sesuai: `listening_conversation_1.mp3` dan `listening_lecture_1.mp3`
- [ ] Durasi sesuai target (~30 detik untuk conversation, ~60 detik untuk lecture)
- [ ] Audio clear dan mudah didengar
- [ ] Volume consistent
- [ ] Format: MP3, minimal 128 kbps

---

## 🎯 Testing Audio

Setelah file audio siap, cek dengan:

1. Play audio dan pastikan sesuai naskah
2. Timing harus pas dengan `audioStartTime` dan `audioDuration` di `listeningQuestionBank.ts`
3. Test di aplikasi TOEFL Anda untuk memastikan sync dengan soal

---

## 💡 Tips Membuat Audio Listening yang Bagus

1. **Kecepatan Bicara**: Natural, tidak terlalu cepat (~140-160 kata per menit)
2. **Pronunciation**: Jelas, standar American English untuk TOEFL
3. **Background Sound**: Tambahkan sedikit ambient noise untuk realism
4. **Pause**: Berikan jeda natural antar kalimat
5. **Tone**: Sesuaikan dengan konteks (formal untuk lecture, casual untuk conversation)

---

## 📚 Contoh Naskah Tambahan (Untuk Soal Masa Depan)

### Short Conversation - At Coffee Shop
```
BARISTA: Hi! What can I get for you today?
CUSTOMER: I'll have a large cappuccino and a blueberry muffin, please.
BARISTA: Would you like that for here or to go?
CUSTOMER: To go, please. How long will it take?
BARISTA: About five minutes. That'll be $8.50.
```

### Academic Lecture - Historical Event
```
PROFESSOR: The Industrial Revolution, which began in Britain in the late 18th century,
fundamentally transformed society from agricultural to industrial...
```

---

**Good luck creating your listening audio! 🎤**
