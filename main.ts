/**
 * JSON Cleanup Sprint: One Program, Perfect Output
 *
 * Reads a JSON array of objects from stdin, keeps the FIRST record
 * seen for each `id`, sorts the survivors by ascending numeric id,
 * and writes the resulting JSON array to stdout.
 *
 * Every field of a surviving record is preserved untouched: records
 * are never rebuilt or copied field by field, so nested objects,
 * arrays, strings, numbers, booleans and nulls all pass through
 * exactly as parsed.
 *
 * Complexity: O(n log n) overall — one linear pass to deduplicate,
 * then a single sort of the (at most n) survivors. Extra memory is
 * O(n) for the input text and the survivor list.
 *
 * Input contract: stdin holds a valid JSON array of objects whose
 * `id` values are safe integers. Duplicates may carry different
 * data (the first one wins) and the array may be empty.
 */

/** A record from the input: an object with a safe-integer `id`. */
type RecordWithId = {
  id: number;
  [field: string]: unknown;
};

/**
 * Read stdin to EOF and decode it as UTF-8.
 *
 * Chunks are collected as Buffers and decoded once at the end, so a
 * multibyte character split across two chunks is never mangled the
 * way per-chunk string decoding could mangle it.
 */
async function readStdin(): Promise<string> {
  const chunks: Buffer[] = [];
  for await (const chunk of process.stdin) {
    chunks.push(chunk as Buffer);
  }
  return Buffer.concat(chunks).toString("utf8");
}

/**
 * Keep the first record per id, in first-seen order.
 *
 * A Map from id to its first record gives O(1) duplicate checks via
 * `has()`. A record is stored and appended to the survivor list only
 * on its first sighting, so a later duplicate — even one carrying
 * different data — can never replace or displace the original.
 */
function firstPerId(records: RecordWithId[]): RecordWithId[] {
  const firstById = new Map<number, RecordWithId>();
  const survivors: RecordWithId[] = [];
  for (const record of records) {
    if (!firstById.has(record.id)) {
      firstById.set(record.id, record);
      survivors.push(record);
    }
  }
  return survivors;
}

/**
 * Compare two records by numeric id, ascending.
 *
 * Boolean subtraction keeps the result in {-1, 0, 1} and stays exact
 * at the safe-integer extremes, where `a.id - b.id` would produce a
 * difference too large to represent precisely. Negative ids order
 * numerically, e.g. -5 before -1 before 0.
 */
function byAscendingId(a: RecordWithId, b: RecordWithId): number {
  return Number(a.id > b.id) - Number(a.id < b.id);
}

async function main(): Promise<void> {
  const text = await readStdin();

  // Empty or whitespace-only stdin is treated as an empty array,
  // matching the empty-array input case.
  const records: RecordWithId[] =
    text.trim() === "" ? [] : (JSON.parse(text) as RecordWithId[]);

  const survivors = firstPerId(records);
  survivors.sort(byAscendingId);

  process.stdout.write(JSON.stringify(survivors) + "\n");
}

void main();
