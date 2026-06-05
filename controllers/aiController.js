import axios from "axios";
import pdf from "pdf-parse-fork";
import User from "../models/User.js";
import groq from "../config/groq.js";

export const analyzeResume = async (req, res) => {
  try {
    // FIND USER
    const user = await User.findById(req.user.id);

    if (!user || !user.resume) {
      return res.status(400).json({
        message: "Resume not uploaded",
      });
    }

    // DOWNLOAD PDF
    const response = await axios.get(user.resume, {
      responseType: "arraybuffer",
    });

    // EXTRACT TEXT FROM PDF
    const pdfData = await pdf(response.data);

    const resumeText = pdfData.text;

    // SEND TO GROQ AI
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: `
Analyze this resume professionally.

Return ONLY raw JSON.

Rules:
1. Do NOT use markdown.
2. Do NOT use \`\`\`json.
3. Do NOT add comments.
4. atsScore must be a number from 0 to 100.

Example:

{
  "atsScore": 82,
  "strengths": ["React", "Node.js"],
  "weaknesses": ["Testing"],
  "missingSkills": ["Docker"],
  "improvements": ["Add more projects"]
}

Resume:

${resumeText}
`,
        },
      ],

      model: "llama-3.1-8b-instant",
    });

    // FINAL AI RESPONSE
    const analysis =
      completion.choices[0].message.content;

    console.log("AI RESPONSE:");
    console.log(analysis);

    // REMOVE MARKDOWN
    let cleanedAnalysis = analysis
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    // REMOVE COMMENTS
    cleanedAnalysis = cleanedAnalysis.replace(
      /\/\/.*$/gm,
      ""
    );

    const parsedAnalysis = JSON.parse(
      cleanedAnalysis
    );

    // NORMALIZE ATS SCORE
    if (
      typeof parsedAnalysis.atsScore === "string"
    ) {
      parsedAnalysis.atsScore = parseInt(
        parsedAnalysis.atsScore
      );
    }

    // Convert 6.5/10 -> 65/100
    if (
      parsedAnalysis.atsScore > 0 &&
      parsedAnalysis.atsScore <= 10
    ) {
      parsedAnalysis.atsScore = Math.round(
        parsedAnalysis.atsScore * 10
      );
    }

    // FALLBACK
    if (
      isNaN(parsedAnalysis.atsScore)
    ) {
      parsedAnalysis.atsScore = 0;
    }

    // SAVE ANALYSIS TO USER
    user.analysis = parsedAnalysis;

    await user.save();

    // SEND RESPONSE
    res.status(200).json({
      analysis: parsedAnalysis,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error",
    });
  }
};