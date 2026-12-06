export function assertEditorialFrame(text: string): void {
  if (!text.startsWith("By 2027")) {
    throw new Error("entry text must land the prediction explicitly by 2027");
  }

  if (!/\bAI\b/.test(text)) {
    throw new Error("entry text must name AI as the force changing the work");
  }

  if (!/[.!?]$/.test(text)) {
    throw new Error("entry text must end as a complete sentence");
  }

  if (/[;:]/.test(text)) {
    throw new Error("entry text must hit in one beat rather than hinge on a setup clause");
  }
}
