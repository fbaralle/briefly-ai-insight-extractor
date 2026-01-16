export const insightReportJsonSchema = {
  type: "object",
  additionalProperties: false,
  required: ["executiveSummary", "keyThemes", "actionItems", "risks", "openQuestions", "customSections", "modelNotes"],
  properties: {
    executiveSummary: { type: "array", items: { type: "string" } },
    keyThemes: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "summary", "evidence"],
        properties: {
          title: { type: "string" },
          summary: { type: "string" },
          evidence: { type: "array", items: { type: "string" } },
        },
      },
    },
    actionItems: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["task", "owner", "priority", "due", "confidence"],
        properties: {
          task: { type: "string" },
          owner: { type: "string" },
          priority: { type: "string", enum: ["high", "medium", "low"] },
          due: { type: "string" },
          confidence: { type: "string", enum: ["high", "medium", "low"] },
        },
      },
    },
    risks: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["description", "confidence"],
        properties: {
          description: { type: "string" },
          confidence: { type: "string", enum: ["high", "medium", "low"] },
        },
      },
    },
    openQuestions: { type: "array", items: { type: "string" } },
    customSections: {
      type: "array",
      items: {
        type: "object",
        additionalProperties: false,
        required: ["title", "content"],
        properties: {
          title: { type: "string" },
          content: { type: "array", items: { type: "string" } },
        },
      },
    },
    modelNotes: {
      type: "object",
      additionalProperties: false,
      required: ["warnings", "confidence"],
      properties: {
        warnings: { type: "array", items: { type: "string" } },
        confidence: { type: "string" },
      },
    },
  },
} as const
