import { ENTRY_LINE } from "./src/entry-line.ts";
import { assertEditorialFrame } from "./src/editorial.ts";
import { assertValidEntryText } from "./src/gate.ts";
import { writeEntry } from "./src/output.ts";

assertValidEntryText(ENTRY_LINE);
assertEditorialFrame(ENTRY_LINE);
writeEntry(ENTRY_LINE);
