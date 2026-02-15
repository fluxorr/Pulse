import { file } from 'bun';


const ow: string = await file("others.txt").text()
const otherWords = ow.split('\n')

const n: string = await file("nouns.txt").text();
const nouns = n.split('\n')

const ad: string = await file("adjectives.txt").text()
const adjectives = ad.split('\n')

const wordsList = (ow + n + ad).split("\n")


console.log(nouns)


export const generateBasic = () => {
    const randInt = Math.floor(Math.random() * (wordsList.length - 0))
    return String(wordsList[randInt])
}

export const generateCombo = () => {
    const randNounNum = Math.floor(Math.random() * (nouns.length - 0))
    const randAdjNum = Math.floor(Math.random() * (adjectives.length - 0))
    return String(adjectives[randAdjNum] + nouns[randNounNum])
}


export const generateWithNumber = () => {
    const randInt = String(Math.floor(Math.random() * (9999 - 0)))
    return String(generateBasic() + randInt)
}   