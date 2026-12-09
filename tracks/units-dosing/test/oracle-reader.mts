/* A reader that returns the answer key: score.mts must give it 100% (a check of the scoring path, not a model). */
import type { Item } from "../generate.mts";
export default async (item: Item) => ({ value: item.answer.value, unit: item.answer.unit });
