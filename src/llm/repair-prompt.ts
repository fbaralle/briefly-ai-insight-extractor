// One retry repair prompt if JSON fails schema validation
export function buildRepairPrompt(raw: string, error: string) {
  return `
The previous output did not match the required JSON schema.

Validation error:
${error}

Previous output:
${raw}

Fix the JSON to satisfy the schema exactly. Return ONLY valid JSON. No markdown.
`.trim()
}
