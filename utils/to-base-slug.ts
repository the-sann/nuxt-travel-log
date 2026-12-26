import { customAlphabet } from "nanoid";
import slug from "slug";

const nanoid = customAlphabet("1234567890abcdefghijklmnopqrstuvwxyz", 8);
const KHMER_REGEX = /[\u1780-\u17FF\u19E0-\u19FF]/;

export default function toBaseSlug(name: string) {
  if (KHMER_REGEX.test(name)) {
    return nanoid();
  }

  return slug(name, { lower: true }).replace(/[^a-z0-9-]+/g, "") || nanoid();
}
