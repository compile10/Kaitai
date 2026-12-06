export function sanitizeForLLM(input: string): string {
  return (
    input
      // Collapse line breaks and tabs so user input cannot spoof prompt sections
      .replace(/[\r\n\t]+/g, " ")
      // Strip remaining ASCII control chars
      // biome-ignore lint/suspicious/noControlCharactersInRegex: Strip ASCII control characters before sending to the LLM.
      .replace(/[\x00-\x1F\x7F]/g, "")
      // Strip Unicode bidirectional/formatting override characters
      .replace(/[\u202A-\u202E\u2066-\u2069]/g, "")
      .trim()
  );
}
