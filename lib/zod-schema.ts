import z from "zod";

export const SearchSchema = z.object({
  q: z.string().min(1, "you must enter a location"),
});
export type SearchSchema = z.infer<typeof SearchSchema>;
