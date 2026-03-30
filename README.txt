====================================================================
   SREE BHANODAYA EDUCATIONAL INSTITUTIONS
   Bridge Course Summer 2025 — Website Guide
   (Plain English — No Technical Knowledge Needed!)
====================================================================

YOUR WEBSITE FILES
------------------
Your website package contains these files:

  index.html       ← The website (do NOT edit this)
  data.js          ← All PDF links go here (edit this in Notepad)
  pdfs/            ← Folder with 12 syllabus plan PDFs
    Syllabus_Maths_CBSE.pdf
    Syllabus_Maths_State.pdf
    Syllabus_Science_CBSE.pdf
    Syllabus_Science_State.pdf
    Syllabus_English_CBSE.pdf
    Syllabus_English_State.pdf
    Syllabus_Telugu_CBSE.pdf
    Syllabus_Telugu_State.pdf
    Syllabus_Social_CBSE.pdf
    Syllabus_Social_State.pdf
    Syllabus_EVS_CBSE.pdf
    Syllabus_EVS_State.pdf


====================================================================
STEP 1: HOST THE WEBSITE ON NETLIFY (FREE — ONE TIME ONLY)
====================================================================

1. Open your browser and go to:  https://www.netlify.com
2. Click "Sign up" — use your Google or email account (it's free)
3. Once logged in, click "Add new site" → "Deploy manually"
4. You will see a big blue area that says "Drag and drop your
   site folder here"
5. Open your File Explorer (My Computer)
6. Find the folder that contains index.html and data.js
7. DRAG that entire folder into the blue area on Netlify
8. Wait 30 seconds — Netlify will give you a free link like:
   https://amazing-school-123.netlify.app
9. Your website is LIVE! Share this link with parents.

TIP: You can also go to Site settings → Change site name to
something like "bhanodaya-bridge-course"


====================================================================
STEP 2: UPLOAD THE 12 SYLLABUS PDFs TO GOOGLE DRIVE
====================================================================

These 12 PDFs are in the "pdfs" folder in your package.
Upload them to Google Drive first, then add the links to data.js.

1. Go to https://drive.google.com
2. Click "+ New" → "File Upload"
3. Select all 12 PDFs from the pdfs folder and upload them
4. For EACH PDF:
   a. Right-click the PDF → "Share"
   b. Under "General access" → click "Restricted" → choose
      "Anyone with the link"
   c. Click "Copy link"
   d. Open data.js in Notepad (see Step 3 below)
   e. Find the matching entry and replace the link


====================================================================
STEP 3: HOW TO ADD A DAILY PDF LINK
====================================================================

When you create a PDF for a specific day, class and subject:

1. Upload the PDF to Google Drive
   - Go to drive.google.com
   - Click +New → File Upload → choose your PDF

2. Get the link
   - Right-click the uploaded file → Share
   - Change access to "Anyone with the link"
   - Click Copy Link

3. Open data.js in Notepad
   - Find the file data.js on your computer
   - RIGHT-CLICK on it → "Open with" → Notepad

4. Find the right entry
   - Press Ctrl+F (Find)
   - Type something like: day:5, cls:7, board:"CBSE", subject:"Maths"
   - This will find Day 5, Class 7, CBSE, Maths

5. Replace the link
   - You will see:  pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK"
   - Replace REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK with your link
   - IMPORTANT: Keep the " " quote marks on both sides!

   Before: pdfUrl:"REPLACE_WITH_YOUR_GOOGLE_DRIVE_LINK"
   After:  pdfUrl:"https://drive.google.com/file/d/XXXX/view?usp=sharing"

6. Save the file (Ctrl+S)

7. Re-upload to Netlify
   - Go back to netlify.com → your site → Deploys tab
   - Drag and drop the whole folder again (just like first time)
   - Wait 30 seconds — website is updated!


====================================================================
FREQUENTLY ASKED QUESTIONS
====================================================================

Q: What if I make a mistake in data.js?
A: Don't worry! Close Notepad without saving (click "Don't Save")
   and start again. Nothing will break.

Q: The website shows "Coming Soon" for a PDF — is that okay?
A: Yes! That means the PDF link hasn't been added yet.
   Once you add the link, it will show the "Open PDF" button.

Q: Can parents use the website on their phone?
A: Yes! The website is fully mobile-friendly.

Q: Do parents need to log in or pay anything?
A: No login, no payment. The website is 100% open to everyone.

Q: What if I want to change the school name or phone number?
A: Contact the person who created this website — it requires
   editing the HTML file which is a bit technical.

Q: How much does this cost?
A: Netlify hosting is FREE. Google Drive is FREE.
   Total cost: ₹0


====================================================================
CONTACT / SUPPORT
====================================================================

School: Sree Bhanodaya Educational Institutions
Address: Etteri, Kotagaram, Andhra Pradesh 517125
Phone: 94405 23669
Website: sreebhanodaya.com

====================================================================
