const fs = require('fs');
const path = require('path');

// Subject list logic
function getSubjectsFlow(classLevel) {
  if (classLevel <= 3) return ["Maths", "English", "EVS"];
  return ["Maths", "Science", "English", "Telugu", "Social"];
}

// Helper to generate distinct topic titles
function generateTopic(day, cls, board, subj) {
  const isCBSE = board === 'CBSE';
  
  const mathsPrefixes = ["Number Sense:", "Algebraic Thinking:", "Geometry Basics:", "Fractions & Decimals:", "Data Handling:", "Measurements:"];
  const sciencePrefixes = ["Living World:", "Human Body:", "Physics Basics:", "Chemical Changes:", "Environment:", "Space & Earth:"];
  const englishPrefixes = ["Grammar Focus:", "Reading Comprehension:", "Vocabulary Builder:", "Writing Skills:", "Phonics & Sounds:", "Literature:"];
  const teluguPrefixes = ["Varnamala Revision:", "Reading Practice:", "Grammar & Sandhi:", "Poetry:", "Essay Writing:", "Conversation:"];
  const socialPrefixes = ["History & Past:", "Civics & Government:", "Geography & Maps:", "Our Resources:", "Cultural Heritage:", "Modern India:"];
  const evsPrefixes = ["My Surroundings:", "Nature & Animals:", "Community Helpers:", "Health & Safety:", "Transport:", "Basic Needs:"];

  let prefixArray = [];
  if (subj === "Maths") prefixArray = mathsPrefixes;
  else if (subj === "Science") prefixArray = sciencePrefixes;
  else if (subj === "English") prefixArray = englishPrefixes;
  else if (subj === "Telugu") prefixArray = teluguPrefixes;
  else if (subj === "Social") prefixArray = socialPrefixes;
  else if (subj === "EVS") prefixArray = evsPrefixes;

  // Rotate through prefixes based on the day
  const prefix = prefixArray.length > 0 ? prefixArray[(day - 1) % prefixArray.length] : "";

  // Make varied topics based on class progression
  if (subj === "Maths") return `${prefix} Class ${cls} Level ${isCBSE ? 'Core' : 'State'} Day ${day} Exercises`;
  if (subj === "Science") return `${prefix} Observing Nature (Class ${cls} ${board} Standard) - Part ${day % 5 + 1}`;
  if (subj === "English") return `${prefix} Unit ${Math.ceil(day/5)} - Class ${cls} Edition`;
  if (subj === "Telugu") return `${prefix} Class ${cls} Patham ${day}`;
  if (subj === "Social") return `${prefix} Chapter ${Math.ceil(day/3)} (Class ${cls} ${board})`;
  if (subj === "EVS") return `${prefix} Day ${day} Activity Guide for Class ${cls}`;

  return `${subj} Class ${cls} - ${board} - Topic ${day}`;
}

const syllabus = [];

for (let d = 1; d <= 30; d++) {
  for (let c = 1; c <= 9; c++) {
    const subjects = getSubjectsFlow(c);
    for (const sub of subjects) {
      // CBSE
      syllabus.push({
        day: d,
        cls: c,
        board: "CBSE",
        subject: sub,
        topic: generateTopic(d, c, "CBSE", sub),
        filename: `Day${d}_${sub}_CBSE_Class${c}.pdf`
      });
      // State
      syllabus.push({
        day: d,
        cls: c,
        board: "State",
        subject: sub,
        topic: generateTopic(d, c, "State", sub),
        filename: `Day${d}_${sub}_State_Class${c}.pdf`
      });
    }
  }
}

const dbData = {
  days: syllabus,
  syllabus_pdfs: [
    { subject: "Maths",   board: "CBSE",  label: "Maths – CBSE 30-Day Plan",   filename: "Syllabus_Maths_CBSE.pdf" },
    { subject: "Maths",   board: "State", label: "Maths – State 30-Day Plan",   filename: "Syllabus_Maths_State.pdf" },
    { subject: "Science", board: "CBSE",  label: "Science – CBSE 30-Day Plan",  filename: "Syllabus_Science_CBSE.pdf" },
    { subject: "Science", board: "State", label: "Science – State 30-Day Plan", filename: "Syllabus_Science_State.pdf" },
    { subject: "English", board: "CBSE",  label: "English – CBSE 30-Day Plan",  filename: "Syllabus_English_CBSE.pdf" },
    { subject: "English", board: "State", label: "English – State 30-Day Plan", filename: "Syllabus_English_State.pdf" },
    { subject: "Telugu",  board: "CBSE",  label: "Telugu – CBSE 30-Day Plan",   filename: "Syllabus_Telugu_CBSE.pdf" },
    { subject: "Telugu",  board: "State", label: "Telugu – State 30-Day Plan",  filename: "Syllabus_Telugu_State.pdf" },
    { subject: "Social",  board: "CBSE",  label: "Social – CBSE 30-Day Plan",   filename: "Syllabus_Social_CBSE.pdf" },
    { subject: "Social",  board: "State", label: "Social – State 30-Day Plan",  filename: "Syllabus_Social_State.pdf" },
    { subject: "EVS",     board: "CBSE",  label: "EVS – CBSE 30-Day Plan",      filename: "Syllabus_EVS_CBSE.pdf" },
    { subject: "EVS",     board: "State", label: "EVS – State 30-Day Plan",     filename: "Syllabus_EVS_State.pdf" },
  ]
};

const outputPath = path.join(__dirname, 'syllabus.json');
fs.writeFileSync(outputPath, JSON.stringify(dbData, null, 2));

console.log(`Generated massive syllabus data with ${syllabus.length} entries to syllabus.json!`);
