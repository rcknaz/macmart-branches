import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // API endpoints
  app.post("/api/parse-branches", async (req: express.Request, res: express.Response) => {
    try {
      const { text } = req.body;
      if (!text || typeof text !== "string") {
        res.status(400).json({ error: "Text field is required" });
        return;
      }

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey === "") {
        console.warn("GEMINI_API_KEY is not configured. Using fallback text-parsing logic.");
        const mockResult = fallbackParse(text);
        res.json({
          success: true,
          branches: mockResult,
          warning: "Demo Mode: Add your Gemini API Key in 'Settings > Secrets' for advanced AI-powered extraction."
        });
        return;
      }

      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          }
        }
      });

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: `Analyze the following text and extract structured information for as many business branches/locations as possible. Keep empty fields as empty strings rather than omitting them if they are not found. Here is the text:\n\n${text}`,
        config: {
          systemInstruction: "You are an expert data parsing assistant. Extract business branch location details into a list of structured branch objects. Clean phone numbers, emails, addresses, names, and operating hours. Standardize status to 'Active', 'Inactive', or 'Pending'. Also detect status of the following channels: payzy, mintpay, uber, and pickme as 'Active' or 'Inactive'. If no details are found, do not hallucinate, just extract what is mentioned.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              branches: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    code: { type: Type.STRING },
                    manager: { type: Type.STRING },
                    phone: { type: Type.STRING },
                    email: { type: Type.STRING },
                    address: { type: Type.STRING },
                    operatingHours: { type: Type.STRING },
                    services: {
                      type: Type.ARRAY,
                      items: { type: Type.STRING }
                    },
                    status: { type: Type.STRING, description: "Must be 'Active', 'Inactive', or 'Pending'" },
                    payzy: { type: Type.STRING, description: "Must be 'Active' or 'Inactive'" },
                    mintpay: { type: Type.STRING, description: "Must be 'Active' or 'Inactive'" },
                    uber: { type: Type.STRING, description: "Must be 'Active' or 'Inactive'" },
                    pickme: { type: Type.STRING, description: "Must be 'Active' or 'Inactive'" },
                    notes: { type: Type.STRING }
                  },
                  required: []
                }
              }
            },
            required: ["branches"]
          }
        }
      });

      const resultText = response.text;
      if (!resultText) {
        throw new Error("No response text from Gemini");
      }

      const parsedData = JSON.parse(resultText.trim());
      res.json({ success: true, branches: parsedData.branches || [] });
    } catch (err: any) {
      console.error("Gemini parse failed:", err);
      try {
        const mockResult = fallbackParse(req.body.text || "");
        res.json({
          success: true,
          branches: mockResult,
          warning: `AI extraction encountered an error: ${err.message || err}. Used fallback parser.`
        });
      } catch (fallbackErr) {
        res.status(500).json({ error: "Failed to parse text input." });
      }
    }
  });

  // Rule-based fallback parser
  function fallbackParse(text: string) {
    const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
    const branches: any[] = [];
    let currentBranch: any = null;

    for (const line of lines) {
      const lower = line.toLowerCase();
      // If line looks like a header/name of a branch
      if (
        lower.startsWith("branch") || 
        lower.includes("store") || 
        lower.includes("location") || 
        /^[0-9]+\./.test(line) ||
        (line.length < 50 && (lower.includes("downtown") || lower.includes("uptown") || lower.includes("center") || lower.includes("mall") || lower.includes("east") || lower.includes("west") || lower.includes("north") || lower.includes("south")))
      ) {
        if (currentBranch) {
          branches.push(currentBranch);
        }
        currentBranch = {
          name: line.replace(/^[0-9]+\.\s*/, "").trim(),
          code: `BR-0${branches.length + 1}`,
          manager: "",
          phone: "",
          email: "",
          address: "",
          operatingHours: "9:00 AM - 6:00 PM",
          services: ["Sales", "Support"],
          status: "Active",
          payzy: "Inactive",
          mintpay: "Inactive",
          uber: "Inactive",
          pickme: "Inactive",
          notes: "Auto-detected branch name"
        };
      } else if (currentBranch) {
        if (lower.includes("phone") || lower.includes("tel:") || /\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/.test(line)) {
          const match = line.match(/\b\d{3}[-.]?\d{3}[-.]?\d{4}\b/);
          currentBranch.phone = match ? match[0] : line;
        } else if (lower.includes("@") || lower.includes("email")) {
          const match = line.match(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/);
          currentBranch.email = match ? match[0] : line;
        } else if (lower.includes("manager") || lower.includes("contact person") || lower.includes("owner")) {
          currentBranch.manager = line.replace(/manager:?/i, "").trim();
        } else if (lower.includes("hours") || lower.includes("open") || lower.includes("am") || lower.includes("pm")) {
          currentBranch.operatingHours = line;
        } else if (line.length > 15 && (lower.includes("street") || lower.includes("st,") || lower.includes("ave") || lower.includes("road") || lower.includes("rd") || lower.includes("way") || lower.includes("suite") || lower.includes("floor") || lower.includes("highway"))) {
          currentBranch.address = line;
        } else {
          currentBranch.notes = (currentBranch.notes ? currentBranch.notes + " | " : "") + line;
        }
      }
    }
    if (currentBranch) {
      branches.push(currentBranch);
    }

    if (branches.length === 0 && lines.length > 0) {
      branches.push({
        name: lines[0],
        code: "BR-01",
        manager: "",
        phone: "",
        email: "",
        address: lines.slice(1).join(", ").substring(0, 100),
        operatingHours: "9:00 AM - 6:00 PM",
        services: ["Sales"],
        status: "Active",
        payzy: "Inactive",
        mintpay: "Inactive",
        uber: "Inactive",
        pickme: "Inactive",
        notes: "Parsed from unstructured text block"
      });
    }

    return branches;
  }

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req: express.Request, res: express.Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
