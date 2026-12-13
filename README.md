# fl-prompts
# 🎹 Grahm's 'n' Melody

**AI-Powered MIDI Generation Engine for FL Studio Producers**

> Stop dragging loops. Start generating original MIDI that fits your exact vibe.

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/grahamon1ineedu-wq/FL_studio_intergration) 
[![Live Demo](https://img.shields.io/badge/Live-Demo-black?style=flat-square)](https://fl-studio-intergration.vercel.app)

---

### **What is this?**

**Grahm's 'n' Melody** generates production-ready MIDI files + FL Studio briefs from text prompts.

**Type:** `dark amapiano 113 BPM G minor` 
**Get:** MIDI file + chord progression + drum pattern + mix notes

Built for producers who need original ideas fast, not another sample pack.

---

### **Features**

| ⚡ | Instant MIDI | Generate 8-32 bar MIDI loops in seconds |
| --- | --- | --- |
| 📝 | FL Studio Briefs | Auto-generated production notes with BPM, key, instruments |
| 🗄️ | Generation History | Every prompt saved to Neon PostgreSQL |
| 🎯 | Genre-Smart | Amapiano, Trap, Afrobeats, Drill presets |
| 📱 | Mobile-First | Built to run from your phone, export to FL Mobile |

---

### **Tech Stack**

**Frontend:** Next.js 14 + Tailwind CSS + TypeScript  
**Backend:** Prisma + Neon PostgreSQL  
**Deploy:** Vercel  
**Secret Sauce:** Custom MIDI engine + FL Studio brief templates

---

### **Quick Start**

**1. Use the live app:**
https://fl-studio-intergration.vercel.app

**2. Deploy your own:**
```bash
git clone https://github.com/grahamon1ineedu-wq/FL_studio_intergration.git
cd FL_studio_intergration
npm install
