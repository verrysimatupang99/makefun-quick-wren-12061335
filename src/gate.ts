export interface GateMeasurement {
  characters: number;
  bytes: number;
}

export function measureUtf8Text(text: string): GateMeasurement {
  return {
    characters: Array.from(text).length,
    bytes: Buffer.byteLength(text, "utf8"),
  };
}

export function assertValidEntryText(text: string): void {
  const measurement = measureUtf8Text(text);

  if (text.trim().length === 0) {
    throw new Error("entry text must not be whitespace");
  }

  if (measurement.characters < 1 || measurement.characters > 140) {
    throw new Error(`entry text is ${measurement.characters} characters; the gate allows 1-140`);
  }

  if (/[\r\n\u2028\u2029]/.test(text)) {
    throw new Error("entry text must remain one physical line");
  }
}
