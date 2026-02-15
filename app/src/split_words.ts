import { file, write } from 'bun';
import nlp from 'compromise';

async function splitWords() {
    const content = await file("words.txt").text();
    const words = content.split("\n").map(w => w.trim()).filter(w => w.length > 0);

    const adjectives: string[] = [];
    const nouns: string[] = [];
    const others: string[] = [];

    console.log(`Processing ${words.length} words...`);


    const chunkSize = 500;
    for (let i = 0; i < words.length; i += chunkSize) {
        const chunk = words.slice(i, i + chunkSize);
        const doc = nlp(chunk.join(' '));



        for (const word of chunk) {
            const wordDoc = nlp(word);
            if (wordDoc.adjectives().length > 0) {
                adjectives.push(word);
            } else if (wordDoc.nouns().length > 0) {
                nouns.push(word);
            } else {
                others.push(word);
            }
        }

        if (i % 5000 === 0) {
            console.log(`Progress: ${i}/${words.length}`);
        }
    }

    console.log(`Found ${adjectives.length} adjectives, ${nouns.length} nouns, and ${others.length} others.`);

    await write("adjectives.txt", adjectives.join("\n"));
    await write("nouns.txt", nouns.join("\n"));
    await write("others.txt", others.join("\n"));

    console.log("Files created successfully!");
}

splitWords();
