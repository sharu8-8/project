'use server';

import { filterProfanity, FilterProfanityInput } from "@/ai/flows/profanity-filtering";

export async function filterMessage(input: FilterProfanityInput) {
    try {
        const { filteredText } = await filterProfanity(input);
        return { filteredText };
    } catch (error) {
        console.error("Error filtering message:", error);
        // In case of an error, return the original text
        return { filteredText: input.text };
    }
}
