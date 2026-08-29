const express = require("express");
const cors = require("cors");
require("dotenv").config();
const OpenAI = require("openai");

const app = express();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "SevaFlow backend is running",
  });
});

app.post("/api/analyze", async (req, res) => {
  const { description } = req.body;

  if (!description) {
    return res.status(400).json({
      success: false,
      message: "Description is required",
    });
  }

  try {
    const response = await client.responses.create({
      model: "gpt-5.6-luna",
      input: [
        {
          role: "system",
          content: `
You are an assistant that helps citizens describe
government grievances.

Analyze the citizen's complaint and return ONLY valid JSON
with these fields:

category
department
priority
summary

Keep category and department concise.
Priority must be one of: Low, Medium, High.

You are classifying a citizen grievance for a prototype.

Choose a broad, plausible responsible department/category.
Do not invent a specific office, officer, phone number,
website, or government scheme.

If the exact responsible department is uncertain,
use a broad category such as:
Municipal Services, Public Works, Transport,
Electricity, Water, Sanitation, Health, Education,
Police, Pension, or Other.

Return ONLY valid JSON.
          `,
        },
        {
          role: "user",
          content: description,
        },
      ],
    });

    const result = JSON.parse(response.output_text);

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("AI analysis failed:", error);

    res.status(500).json({
      success: false,
      message: "Unable to analyze complaint",
    });
  }
});

app.post("/api/complaints", async (req, res) => {
  const { description, category, department, priority, summary, location } =
    req.body;

  if (!description) {
    return res.status(400).json({
      success: false,
      message: "Description is required",
    });
  }

  console.log("Complaint received:", {
    description,
    category,
    department,
    priority,
    summary,
    location,
  });

  /*return res.status(503).json({
    success: false,
    message: "Government service unavailable",
  });*/

  res.json({
    success: true,
    message: "Complaint received successfully",
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
