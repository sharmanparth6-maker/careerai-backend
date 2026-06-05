import axios from "axios";

import pdf from "pdf-parse-fork";

import Job from "../models/Job.js";

import User from "../models/User.js";

import groq from "../config/groq.js";

export const generateInterviewPrep = async (req, res) => {
  try {
    const { jobId } = req.params;

    // FIND JOB
    const job = await Job.findById(jobId);

    if (!job) {
      return res.status(404).json({
        message: "Job not found"
      });
    }

    // FIND USER
    const user = await User.findById(req.user.id);

    let resumeText = "";

    // OPTIONAL RESUME EXTRACTION
    if (user?.resume) {
      try {
        const response = await axios.get(
          user.resume,

          {
            responseType: "arraybuffer"
          }
        );

        const pdfData = await pdf(response.data);

        resumeText = pdfData.text;
      } catch (error) {
        console.log("Resume parsing failed");
      }
    }

    // AI PROMPT
const prompt = `

You are an AI Interview Coach.

IMPORTANT:
Return ONLY valid JSON.

Do NOT write explanations.
Do NOT write paragraphs.
Do NOT use markdown.
Each interview question must contain:
- question
- suggestedAnswer
- followUp
- rationale
- weightage

Return STRICT JSON ONLY.

Format:

{
  "matchScore": "",
  "strengths": [],
  "missingSkills": [],
  "interviewQuestions": [
  {
    "question": "",
    "suggestedAnswer": "",
    "followUp": "",
    "rationale": "",
    "weightage": ""
  }
]
}

Job Title:
${job.title}

Company:
${job.company}

Required Skills:
${job.skills}

Job Description:
${job.description}

Candidate Resume:
${resumeText}

`

    // GROQ AI
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",

          content: prompt
        }
      ],

      model: "llama-3.1-8b-instant"
    });

    const result = completion.choices[0].message.content;

    // EXTRACT JSON SAFELY
    const cleanResult = result
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsedData = JSON.parse(cleanResult);

    res.status(200).json(parsedData);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};
