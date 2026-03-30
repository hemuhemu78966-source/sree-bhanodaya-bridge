/**
 * ============================================================
 *  SREE BHANODAYA EDUCATIONAL INSTITUTIONS
 *  Bridge Course Summer 2025 — PDF Data File
 * ============================================================
 *
 *  HOW TO ADD A PDF LINK (step-by-step for school admin):
 *  -------------------------------------------------------
 *  1. Upload your PDF to Google Drive
 *  2. Right-click the file → click "Share"
 *  3. Under "General access", choose "Anyone with the link"
 *  4. Click "Copy link" — it looks like:
 *     https://drive.google.com/file/d/XXXXXXXXXX/view?usp=sharing
 *  5. Open this file (data.js) in Notepad
 *  6. Find the right entry below (match day, class, board, subject)
 *  7. Replace   REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK
 *     with the link you copied from Google Drive
 *  8. Save the file
 *  9. Re-upload the whole folder to Netlify
 *
 *  ⚠️  IMPORTANT: Keep the quote marks " " around the link!
 *  ⚠️  Leave pdfUrl as REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK if no PDF yet
 *      — the website will show "Coming Soon" automatically
 * ============================================================
 */

// ── SYLLABUS PLAN PDFs ──────────────────────────────────────
// These 12 PDFs show the full 30-day topic plan for each subject.
// Upload them to Google Drive and replace the links below.
// These PDFs are included in your download package!

window.SYLLABUS_PDFS = [
  { subject: "Maths",   board: "CBSE",  label: "Maths – CBSE 30-Day Plan",   pdfUrl: "./pdfs/Syllabus_Maths_CBSE.pdf" },
  { subject: "Maths",   board: "State", label: "Maths – State 30-Day Plan",   pdfUrl: "./pdfs/Syllabus_Maths_State.pdf" },
  { subject: "Science", board: "CBSE",  label: "Science – CBSE 30-Day Plan",  pdfUrl: "./pdfs/Syllabus_Science_CBSE.pdf" },
  { subject: "Science", board: "State", label: "Science – State 30-Day Plan", pdfUrl: "./pdfs/Syllabus_Science_State.pdf" },
  { subject: "English", board: "CBSE",  label: "English – CBSE 30-Day Plan",  pdfUrl: "./pdfs/Syllabus_English_CBSE.pdf" },
  { subject: "English", board: "State", label: "English – State 30-Day Plan", pdfUrl: "./pdfs/Syllabus_English_State.pdf" },
  { subject: "Telugu",  board: "CBSE",  label: "Telugu – CBSE 30-Day Plan",   pdfUrl: "./pdfs/Syllabus_Telugu_CBSE.pdf" },
  { subject: "Telugu",  board: "State", label: "Telugu – State 30-Day Plan",  pdfUrl: "./pdfs/Syllabus_Telugu_State.pdf" },
  { subject: "Social",  board: "CBSE",  label: "Social – CBSE 30-Day Plan",   pdfUrl: "./pdfs/Syllabus_Social_CBSE.pdf" },
  { subject: "Social",  board: "State", label: "Social – State 30-Day Plan",  pdfUrl: "./pdfs/Syllabus_Social_State.pdf" },
  { subject: "EVS",     board: "CBSE",  label: "EVS – CBSE 30-Day Plan",      pdfUrl: "./pdfs/Syllabus_EVS_CBSE.pdf" },
  { subject: "EVS",     board: "State", label: "EVS – State 30-Day Plan",     pdfUrl: "./pdfs/Syllabus_EVS_State.pdf" },
];

// ── DAY-WISE STUDY MATERIAL PDFs ────────────────────────────
// Each entry below is one PDF card on the website.
// Fields:
//   day     → Day number (1 to 30)
//   cls     → Class number (1 to 9)
//   board   → "CBSE" or "State"
//   subject → "Maths", "Science", "English", "Telugu", "Social", "EVS"
//   topic   → Topic name shown on the card
//   pdfUrl  → Google Drive link (or leave as REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK)

window.PDF_DATA = [

// ════════════════════════════════════════════════════════════
//  DAY 1
// ════════════════════════════════════════════════════════════

// ── Day 1 · CBSE ──────────────────────────────────────────
{ day:1, cls:1, board:"CBSE", subject:"Maths",   topic:"Numbers 1–100: Reading, Writing & Place Value",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:1, board:"CBSE", subject:"English", topic:"Alphabets: Capital and small – revision",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:1, board:"CBSE", subject:"EVS",     topic:"Myself – Body parts and senses",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:2, board:"CBSE", subject:"Maths",   topic:"Numbers 1–100: Reading, Writing & Place Value",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:2, board:"CBSE", subject:"English", topic:"Alphabets: Capital and small – revision",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:2, board:"CBSE", subject:"EVS",     topic:"Myself – Body parts and senses",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:3, board:"CBSE", subject:"Maths",   topic:"Numbers 1–100: Reading, Writing & Place Value",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:3, board:"CBSE", subject:"English", topic:"Alphabets: Capital and small – revision",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:3, board:"CBSE", subject:"EVS",     topic:"Myself – Body parts and senses",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:4, board:"CBSE", subject:"Maths",   topic:"Numbers 1–100: Reading, Writing & Place Value",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:4, board:"CBSE", subject:"Science", topic:"Living and Non-living things – Characteristics",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:4, board:"CBSE", subject:"English", topic:"Alphabets: Capital and small – revision",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:4, board:"CBSE", subject:"Telugu",  topic:"Telugu varnamala – Achulu (vowels)",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:4, board:"CBSE", subject:"Social",  topic:"My Family – Members, roles and relationships",          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:5, board:"CBSE", subject:"Maths",   topic:"Numbers 1–100: Reading, Writing & Place Value",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:5, board:"CBSE", subject:"Science", topic:"Living and Non-living things – Characteristics",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:5, board:"CBSE", subject:"English", topic:"Alphabets: Capital and small – revision",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:5, board:"CBSE", subject:"Telugu",  topic:"Telugu varnamala – Achulu (vowels)",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:5, board:"CBSE", subject:"Social",  topic:"My Family – Members, roles and relationships",          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:6, board:"CBSE", subject:"Maths",   topic:"Numbers 1–100: Reading, Writing & Place Value",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:6, board:"CBSE", subject:"Science", topic:"Living and Non-living things – Characteristics",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:6, board:"CBSE", subject:"English", topic:"Alphabets: Capital and small – revision",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:6, board:"CBSE", subject:"Telugu",  topic:"Telugu varnamala – Achulu (vowels)",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:6, board:"CBSE", subject:"Social",  topic:"My Family – Members, roles and relationships",          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:7, board:"CBSE", subject:"Maths",   topic:"Numbers 1–100: Reading, Writing & Place Value",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:7, board:"CBSE", subject:"Science", topic:"Living and Non-living things – Characteristics",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:7, board:"CBSE", subject:"English", topic:"Alphabets: Capital and small – revision",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:7, board:"CBSE", subject:"Telugu",  topic:"Telugu varnamala – Achulu (vowels)",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:7, board:"CBSE", subject:"Social",  topic:"My Family – Members, roles and relationships",          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:8, board:"CBSE", subject:"Maths",   topic:"Numbers 1–100: Reading, Writing & Place Value",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:8, board:"CBSE", subject:"Science", topic:"Living and Non-living things – Characteristics",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:8, board:"CBSE", subject:"English", topic:"Alphabets: Capital and small – revision",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:8, board:"CBSE", subject:"Telugu",  topic:"Telugu varnamala – Achulu (vowels)",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:8, board:"CBSE", subject:"Social",  topic:"My Family – Members, roles and relationships",          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:9, board:"CBSE", subject:"Maths",   topic:"Numbers 1–100: Reading, Writing & Place Value",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:9, board:"CBSE", subject:"Science", topic:"Living and Non-living things – Characteristics",        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:9, board:"CBSE", subject:"English", topic:"Alphabets: Capital and small – revision",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:9, board:"CBSE", subject:"Telugu",  topic:"Telugu varnamala – Achulu (vowels)",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:9, board:"CBSE", subject:"Social",  topic:"My Family – Members, roles and relationships",          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },

// ── Day 1 · State ─────────────────────────────────────────
{ day:1, cls:1, board:"State", subject:"Maths",   topic:"Numbers up to 1000: Read, Write, Compare",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:1, board:"State", subject:"English", topic:"Reading alphabets and vowel sounds",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:1, board:"State", subject:"EVS",     topic:"My body – Taking care of myself",                       pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:2, board:"State", subject:"Maths",   topic:"Numbers up to 1000: Read, Write, Compare",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:2, board:"State", subject:"English", topic:"Reading alphabets and vowel sounds",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:2, board:"State", subject:"EVS",     topic:"My body – Taking care of myself",                       pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:3, board:"State", subject:"Maths",   topic:"Numbers up to 1000: Read, Write, Compare",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:3, board:"State", subject:"English", topic:"Reading alphabets and vowel sounds",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:3, board:"State", subject:"EVS",     topic:"My body – Taking care of myself",                       pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:4, board:"State", subject:"Maths",   topic:"Numbers up to 1000: Read, Write, Compare",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:4, board:"State", subject:"Science", topic:"Our Environment – Living things around us",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:4, board:"State", subject:"English", topic:"Reading alphabets and vowel sounds",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:4, board:"State", subject:"Telugu",  topic:"Varnamala revision – All letters",                      pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:4, board:"State", subject:"Social",  topic:"My family and community",                               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:5, board:"State", subject:"Maths",   topic:"Numbers up to 1000: Read, Write, Compare",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:5, board:"State", subject:"Science", topic:"Our Environment – Living things around us",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:5, board:"State", subject:"English", topic:"Reading alphabets and vowel sounds",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:5, board:"State", subject:"Telugu",  topic:"Varnamala revision – All letters",                      pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:5, board:"State", subject:"Social",  topic:"My family and community",                               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:6, board:"State", subject:"Maths",   topic:"Numbers up to 1000: Read, Write, Compare",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:6, board:"State", subject:"Science", topic:"Our Environment – Living things around us",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:6, board:"State", subject:"English", topic:"Reading alphabets and vowel sounds",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:6, board:"State", subject:"Telugu",  topic:"Varnamala revision – All letters",                      pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:6, board:"State", subject:"Social",  topic:"My family and community",                               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:7, board:"State", subject:"Maths",   topic:"Numbers up to 1000: Read, Write, Compare",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:7, board:"State", subject:"Science", topic:"Our Environment – Living things around us",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:7, board:"State", subject:"English", topic:"Reading alphabets and vowel sounds",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:7, board:"State", subject:"Telugu",  topic:"Varnamala revision – All letters",                      pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:7, board:"State", subject:"Social",  topic:"My family and community",                               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:8, board:"State", subject:"Maths",   topic:"Numbers up to 1000: Read, Write, Compare",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:8, board:"State", subject:"Science", topic:"Our Environment – Living things around us",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:8, board:"State", subject:"English", topic:"Reading alphabets and vowel sounds",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:8, board:"State", subject:"Telugu",  topic:"Varnamala revision – All letters",                      pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:8, board:"State", subject:"Social",  topic:"My family and community",                               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:9, board:"State", subject:"Maths",   topic:"Numbers up to 1000: Read, Write, Compare",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:9, board:"State", subject:"Science", topic:"Our Environment – Living things around us",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:9, board:"State", subject:"English", topic:"Reading alphabets and vowel sounds",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:9, board:"State", subject:"Telugu",  topic:"Varnamala revision – All letters",                      pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:1, cls:9, board:"State", subject:"Social",  topic:"My family and community",                               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },

// ════════════════════════════════════════════════════════════
//  DAYS 2–30  (All entries — replace pdfUrl when PDF is ready)
// ════════════════════════════════════════════════════════════

// NOTE TO ADMIN: Days 2 to 30 follow the same pattern as Day 1.
// Each day has entries for all 9 classes, both boards, and all subjects.
// Find the day you want, locate the class+board+subject, replace the link.

// ── Day 2 ────────────────────────────────────────────────
{ day:2, cls:1, board:"CBSE",  subject:"Maths",   topic:"Addition of 2-digit numbers without carry",            pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:1, board:"CBSE",  subject:"English", topic:"Vowels and Consonants – Phonics practice",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:1, board:"CBSE",  subject:"EVS",     topic:"My family – Members and care",                         pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:2, board:"CBSE",  subject:"Maths",   topic:"Addition of 2-digit numbers without carry",            pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:2, board:"CBSE",  subject:"English", topic:"Vowels and Consonants – Phonics practice",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:2, board:"CBSE",  subject:"EVS",     topic:"My family – Members and care",                         pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:3, board:"CBSE",  subject:"Maths",   topic:"Addition of 2-digit numbers without carry",            pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:3, board:"CBSE",  subject:"English", topic:"Vowels and Consonants – Phonics practice",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:3, board:"CBSE",  subject:"EVS",     topic:"My family – Members and care",                         pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:4, board:"CBSE",  subject:"Maths",   topic:"Addition of 2-digit numbers without carry",            pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:4, board:"CBSE",  subject:"Science", topic:"Plants: Parts and their functions",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:4, board:"CBSE",  subject:"English", topic:"Vowels and Consonants – Phonics practice",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:4, board:"CBSE",  subject:"Telugu",  topic:"Telugu varnamala – Hallulu (consonants)",              pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:4, board:"CBSE",  subject:"Social",  topic:"My Neighbourhood – People and services",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:5, board:"CBSE",  subject:"Maths",   topic:"Addition of 2-digit numbers without carry",            pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:5, board:"CBSE",  subject:"Science", topic:"Plants: Parts and their functions",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:5, board:"CBSE",  subject:"English", topic:"Vowels and Consonants – Phonics practice",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:5, board:"CBSE",  subject:"Telugu",  topic:"Telugu varnamala – Hallulu (consonants)",              pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:5, board:"CBSE",  subject:"Social",  topic:"My Neighbourhood – People and services",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:6, board:"CBSE",  subject:"Maths",   topic:"Addition of 2-digit numbers without carry",            pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:6, board:"CBSE",  subject:"Science", topic:"Plants: Parts and their functions",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:6, board:"CBSE",  subject:"English", topic:"Vowels and Consonants – Phonics practice",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:6, board:"CBSE",  subject:"Telugu",  topic:"Telugu varnamala – Hallulu (consonants)",              pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:6, board:"CBSE",  subject:"Social",  topic:"My Neighbourhood – People and services",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:7, board:"CBSE",  subject:"Maths",   topic:"Addition of 2-digit numbers without carry",            pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:7, board:"CBSE",  subject:"Science", topic:"Plants: Parts and their functions",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:7, board:"CBSE",  subject:"English", topic:"Vowels and Consonants – Phonics practice",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:7, board:"CBSE",  subject:"Telugu",  topic:"Telugu varnamala – Hallulu (consonants)",              pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:7, board:"CBSE",  subject:"Social",  topic:"My Neighbourhood – People and services",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:8, board:"CBSE",  subject:"Maths",   topic:"Addition of 2-digit numbers without carry",            pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:8, board:"CBSE",  subject:"Science", topic:"Plants: Parts and their functions",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:8, board:"CBSE",  subject:"English", topic:"Vowels and Consonants – Phonics practice",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:8, board:"CBSE",  subject:"Telugu",  topic:"Telugu varnamala – Hallulu (consonants)",              pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:8, board:"CBSE",  subject:"Social",  topic:"My Neighbourhood – People and services",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:9, board:"CBSE",  subject:"Maths",   topic:"Addition of 2-digit numbers without carry",            pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:9, board:"CBSE",  subject:"Science", topic:"Plants: Parts and their functions",                    pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:9, board:"CBSE",  subject:"English", topic:"Vowels and Consonants – Phonics practice",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:9, board:"CBSE",  subject:"Telugu",  topic:"Telugu varnamala – Hallulu (consonants)",              pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:9, board:"CBSE",  subject:"Social",  topic:"My Neighbourhood – People and services",               pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:1, board:"State", subject:"Maths",   topic:"Addition of 3-digit numbers",                          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:1, board:"State", subject:"English", topic:"Blending sounds to make words",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:1, board:"State", subject:"EVS",     topic:"My family – Love and respect",                         pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:2, board:"State", subject:"Maths",   topic:"Addition of 3-digit numbers",                          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:2, board:"State", subject:"English", topic:"Blending sounds to make words",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:2, board:"State", subject:"EVS",     topic:"My family – Love and respect",                         pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:3, board:"State", subject:"Maths",   topic:"Addition of 3-digit numbers",                          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:3, board:"State", subject:"English", topic:"Blending sounds to make words",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:3, board:"State", subject:"EVS",     topic:"My family – Love and respect",                         pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:4, board:"State", subject:"Maths",   topic:"Addition of 3-digit numbers",                          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:4, board:"State", subject:"Science", topic:"Plants: Roots, stems, leaves and flowers",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:4, board:"State", subject:"English", topic:"Blending sounds to make words",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:4, board:"State", subject:"Telugu",  topic:"Guninthalu – Full practice",                           pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:4, board:"State", subject:"Social",  topic:"Our village / town – Features",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:5, board:"State", subject:"Maths",   topic:"Addition of 3-digit numbers",                          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:5, board:"State", subject:"Science", topic:"Plants: Roots, stems, leaves and flowers",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:5, board:"State", subject:"English", topic:"Blending sounds to make words",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:5, board:"State", subject:"Telugu",  topic:"Guninthalu – Full practice",                           pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:5, board:"State", subject:"Social",  topic:"Our village / town – Features",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:6, board:"State", subject:"Maths",   topic:"Addition of 3-digit numbers",                          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:6, board:"State", subject:"Science", topic:"Plants: Roots, stems, leaves and flowers",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:6, board:"State", subject:"English", topic:"Blending sounds to make words",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:6, board:"State", subject:"Telugu",  topic:"Guninthalu – Full practice",                           pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:6, board:"State", subject:"Social",  topic:"Our village / town – Features",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:7, board:"State", subject:"Maths",   topic:"Addition of 3-digit numbers",                          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:7, board:"State", subject:"Science", topic:"Plants: Roots, stems, leaves and flowers",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:7, board:"State", subject:"English", topic:"Blending sounds to make words",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:7, board:"State", subject:"Telugu",  topic:"Guninthalu – Full practice",                           pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:7, board:"State", subject:"Social",  topic:"Our village / town – Features",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:8, board:"State", subject:"Maths",   topic:"Addition of 3-digit numbers",                          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:8, board:"State", subject:"Science", topic:"Plants: Roots, stems, leaves and flowers",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:8, board:"State", subject:"English", topic:"Blending sounds to make words",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:8, board:"State", subject:"Telugu",  topic:"Guninthalu – Full practice",                           pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:8, board:"State", subject:"Social",  topic:"Our village / town – Features",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:9, board:"State", subject:"Maths",   topic:"Addition of 3-digit numbers",                          pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:9, board:"State", subject:"Science", topic:"Plants: Roots, stems, leaves and flowers",             pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:9, board:"State", subject:"English", topic:"Blending sounds to make words",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:9, board:"State", subject:"Telugu",  topic:"Guninthalu – Full practice",                           pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },
{ day:2, cls:9, board:"State", subject:"Social",  topic:"Our village / town – Features",                        pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK" },

// ── Days 3–30: All entries with Coming Soon placeholders ──
// Pattern repeats: 9 classes × 2 boards × subjects per class group

...(function(){
  const days = [];
  const cbseTopics = {
    Maths:   ["Addition of 2-digit numbers with carry","Subtraction of 2-digit numbers without borrow","Subtraction of 2-digit numbers with borrow","Multiplication tables 2 to 5 – Introduction","Multiplication tables 6 to 10 – Practice","Division: Equal sharing and grouping","Fractions: Half, Quarter, Three-quarters","Fractions: Comparing and equivalent fractions","Decimals: Tenths and hundredths","Operations on decimals (addition and subtraction)","Factors and Multiples – LCM & HCF basics","HCF and LCM – Word problems","Ratio and Proportion – Introduction","Percentage: Converting fractions to percent","Percentage: Finding % of a quantity","Profit, Loss and Simple Interest basics","Simple Interest – Formula and problems","Geometry: Lines, angles and triangles","Triangles: Types and properties","Quadrilaterals: Square, Rectangle, Parallelogram","Area and Perimeter – Rectangle and Square","Area and Perimeter – Triangle and Circle","Volume and Surface Area – Cube and Cuboid","Algebraic Expressions: Like and unlike terms","Linear Equations in one variable","Data Handling: Tally, Bar Graph, Pictograph","Statistics: Mean, Median, Mode","Revision and Mixed Practice – All Topics"],
    Science: ["Photosynthesis – How plants make food","Animals: Habitat and adaptation","Food chain and Food web","Human body: Organ systems overview","Digestive system – Step by step","Circulatory system: Heart, Blood, Vessels","Respiratory system: Lungs and breathing","Skeletal and Muscular system","Nervous system and sense organs","Matter: Solids, Liquids, Gases","Properties of materials – Activity based","Changes: Reversible and irreversible","Water: Sources, states and water cycle","Air: Composition and importance","Soil: Types, formation and uses","Rocks and Minerals – Introduction","Force: Push, Pull, Types of force","Motion: Types and examples","Simple Machines: Lever, Pulley, Inclined plane","Light: Sources, shadows and reflection","Sound: Production, propagation and echo","Heat: Temperature, conduction, convection, radiation","Electricity: Circuit, conductors and insulators","Magnets: Properties and uses","Natural Disasters: Causes and safety","Environment: Pollution types and prevention","Conservation: Forests, Wildlife, Water","Revision: Mixed science concepts"],
    English: ["Two-letter and three-letter words","Rhyming words and word families","Nouns: Common and Proper nouns","Singular and Plural nouns","Pronouns: Personal pronouns","Verbs: Action words – present tense","Verbs: Past and future tense introduction","Adjectives: Describing words","Adverbs: Describing verbs","Articles: A, An, The","Prepositions: In, On, At, Under, Over","Conjunctions: And, But, Or, Because","Simple Sentences: Subject and Predicate","Types of sentences: Statement, Question, Command","Punctuation: Full stop, comma, question mark","Capital letters – When and where to use","Comprehension: Short passage with questions","Comprehension: Poem reading and meaning","Paragraph writing: My school","Letter writing: Informal letter to a friend","Formal letter: Letter to headmaster","Story writing with picture clues","Vocabulary: Synonyms and antonyms","Vocabulary: Homophones and confusables","Tenses: Simple present, past, future – Recap","Question formation using WH-words","Essay writing: My favourite season","Revision: Grammar and writing skills"],
    Telugu:  ["Guninthalu – Consonant+vowel combinations","Two-letter words (rendo akshara padalu)","Three-letter words reading practice","Simple sentences reading","Copying sentences – Handwriting practice","Nouns in Telugu (Naamavaachakalu)","Pronouns in Telugu (Sarvanaamalu)","Verbs in Telugu (Kriyapadalu)","Adjectives in Telugu (Vishesha naamalu)","Singular and Plural in Telugu","Gender in Telugu – Pullinga, Strilinga","Question words in Telugu","Short passage reading and understanding","Telugu poem reading and meaning","Paragraph writing in Telugu","Letter writing in Telugu – Informal","Story writing in Telugu","Essay: Maa Patasala (My school)","Sandhi – Joining of words","Samasa – Compound words","Alankaralu – Simile and Metaphor","Proverbs (Samethalu) and their meanings","Dictation practice – 20 words","Comprehension passage in Telugu","Conversation practice – Daily dialogues","Application writing in Telugu","Grammar revision – All parts of speech","Revision and oral expression practice"],
    Social:  ["My Neighbourhood – People and services","Our School – Rules and responsibilities","Maps: Directions – North, South, East, West","Globes and Maps – Difference and use","Continents and Oceans of the World","India: Physical features overview","Mountains of India – Himalayas","Rivers of India – Major rivers","Climate of India – Seasons and regions","Natural vegetation and wildlife of India","Agriculture: Crops and farming practices","Industries: Cottage and large scale","Transport: Road, Rail, Air, Water","Communication: Old and modern means","Our Constitution – Introduction","Fundamental Rights and Duties","Government: Local, State, Central","Democracy and Elections","Ancient Civilizations of India","Medieval India: Rulers and kingdoms","Modern India: Freedom movement overview","Important Freedom Fighters","National symbols of India","Festivals of India","Heritage sites and monuments","Social issues: Poverty, education, gender equality","Environmental issues and sustainable living","Revision: Social Studies full recap"],
    EVS:     ["My family – Members and care","Food we eat – Healthy and junk food","Clothes – Why we wear and types","Our home – Types and safety","Plants around us – Uses","Animals around us – Domestic and wild","Birds – Their features and types","Water – Sources and uses","Air – Importance and conservation","Weather and seasons – Changes","Day and Night – Why it happens","The Moon and Stars","Soil and its importance","Rocks and minerals","Transport: Means and importance","Communication: Old and new","Our neighbourhood – Services","Safety rules – Home, road, water","Cleanliness and hygiene habits","Garbage: Disposal and recycling","Pollution: Causes and effects","Conservation of nature","National Festivals","Cultural diversity in India","Maps and directions","Our country – India overview","Famous people who help society","Revision: EVS concepts summary"],
  };
  const stateTopics = {
    Maths:   ["Subtraction with borrowing – Practice","Multiplication by single digit","Multiplication by 2-digit numbers","Division – Long division method","Factors: Definition and listing factors","Multiples and LCM by listing","HCF by prime factorisation","Fractions: Types – proper, improper, mixed","Equivalent fractions and simplest form","Addition and subtraction of fractions","Decimals: Place value up to thousandths","Decimal operations: Multiply and divide","Ratio: Introduction and simplification","Proportion: Unitary method","Percentage – Basic concepts and conversion","Profit and Loss – Real life problems","Simple Interest – Formula practice","Basic Geometry: Points, Lines, Angles","Types of angles: Acute, obtuse, right, reflex","Triangles: Angle sum property","Circles: Radius, Diameter, Circumference","Area: Rectangle, Square, Right triangle","Perimeter problems and word problems","Volume: Cube and Cuboid","Algebra: Forming expressions from statements","Solving simple equations","Graphs: Bar graph and pie chart reading","Revision – All 30 day concepts recap"],
    Science: ["How plants grow – Seeds and germination","Animals: Domestic and wild – Differences","Animal adaptations to habitat","Human body – External parts and functions","Teeth: Types, care and diet","Food and Nutrition – Balanced diet","Diseases: Common diseases and prevention","First Aid – Basic procedures","Air and its importance","Water: Sources and purification","Soil and its layers – Activity","Weather and Seasons","Earth: Day, Night and Seasons","The Solar System – Planets overview","Rocks and their types","Fuels: Types and uses","Force and Work – Daily life examples","Simple Machines in daily use","Light and Shadows","Sound – How do we hear?","Heat – Sources and effects","Electricity – Safety rules at home","Magnets – Bar magnet and compass","Natural Resources – Renewable and non-renewable","Pollution: Air, Water, Soil – Effects","Cleanliness and Hygiene","Conservation of nature","Revision: Science concepts recap"],
    English: ["Reading simple sentences aloud","Identifying naming words (nouns)","Common and proper nouns – Examples","Singular and Plural – Formation rules","Pronouns – Usage in sentences","Doing words (Verbs) – Present tense","Past tense – Regular verbs","Describing words – Adjectives","Antonyms and synonyms – Word bank","Articles: A, An, The – Fill in blanks","Prepositions: Sentences and pictures","Simple and compound sentences","Punctuation practice – Editing exercises","Comprehension: A short story","Comprehension: A simple poem","Paragraph writing: My home","Diary writing: A day in my life","Informal letter: To a friend","Formal letter: To the principal","Notice writing","Dialogue writing","Essay: My best friend","Tenses revision – Fill in the blanks","Active and Passive voice – Introduction","Direct and Indirect speech – Introduction","Vocabulary building – New words daily","Story completion exercise","Revision: All English topics"],
    Telugu:  ["Vattulu (Half letters) recognition","Words with vattulu – Reading","Sentences with simple words","Paragraph reading aloud","Naamavaachakalu (Nouns) – Types","Sarvanaamalu (Pronouns)","Vishesha naamalu (Adjectives)","Kriyapadalu (Verbs) – Tenses","Singular-Plural in Telugu","Gender forms – Practice","Short story reading and summary","Poetry: Padyam reading and meaning","Comprehension exercise – Telugu passage","Paragraph writing: Naa Kutumabam","Paragraph writing: Naa Priya Ritu","Essay: Maa Uru (My village/town)","Letter: Snehitudiki lekha","Application: Headmaster ki lekha","Sandhi prakaranamu","Samasalu – Types and examples","Alankaralu – Upamaalankaramu","Samethalu – 10 proverbs with meanings","Dictation and spelling test","Grammar: Parts of speech – Revision","Story writing with a given title","Dialogue writing in Telugu","Creative writing practice","Final revision – Complete Telugu syllabus"],
    Social:  ["Local government – Gram Panchayat","Maps: Scale, symbols and compass","Andhra Pradesh: Location and neighbours","Physical features of Andhra Pradesh","Rivers of Andhra Pradesh","Districts of Andhra Pradesh","Agriculture in Andhra Pradesh","Industries and natural resources of AP","India – Shape and neighbouring countries","Physical divisions of India","Climate zones of India","Soil types in India","Forest resources and conservation","Indian Constitution – Preamble","Fundamental Rights of citizens","Government: Three organs – Legislature, Executive, Judiciary","Elections in India","Ancient history: Indus Valley civilisation","Maurya Empire – Ashoka","Gupta period – Golden Age","Medieval rulers: Delhi Sultanate","Mughal Empire – Akbar","Freedom struggle – 1857 to 1947","Important leaders of freedom movement","Post-independence India","Social issues in India today","Global issues: Climate change, SDGs","Revision: Complete Social Studies"],
    EVS:     ["My school – Rules and duties","Plants: How they help us","Animals: Friends or danger?","Food: Sources and healthy choices","Water: Sources, storage, conservation","Air: We need air to live","Soil: Farming and gardening","Seasons: Summer, Rainy, Winter","The Sun, Moon, and Stars","Safety at home","Safety on the road","Health and hygiene","Germs and diseases – Prevention","Our neighbourhood helpers","Transport in our area","Communication today","Natural disasters – Stay safe","Garbage disposal and cleanliness","Recycling and reuse","Trees and forests – Importance","Water conservation","Saving electricity","Festivals and celebrations","Our state Andhra Pradesh","Our country India","National symbols","Environmental care","Revision – EVS full summary"],
  };

  for(let d=3; d<=30; d++){
    const di = d-3; // index into topic arrays (0-based starting from day 3)
    for(let c=1; c<=9; c++){
      const subjects = c<=3
        ? ["Maths","English","EVS"]
        : ["Maths","Science","English","Telugu","Social"];
      for(const sub of subjects){
        const cbseT = cbseTopics[sub] ? cbseTopics[sub][di] || `Day ${d} – ${sub} Practice` : `Day ${d} – ${sub}`;
        const stateT = stateTopics[sub] ? stateTopics[sub][di] || `Day ${d} – ${sub} Practice` : `Day ${d} – ${sub}`;
        days.push({day:d, cls:c, board:"CBSE",  subject:sub, topic:cbseT,  pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK"});
        days.push({day:d, cls:c, board:"State", subject:sub, topic:stateT, pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK"});
      }
    }
  }
  return days;
})(),

];
