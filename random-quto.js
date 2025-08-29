const quotes =[
    "The best way to predict the future is to create it.",
    "Be the change that you wish to see in the world.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "The only impossible journey is the one you never begin.",
    "Believe you can and you're halfway there.",
    "Don't watch the clock; do what it does. Keep going.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "Start where you are. Use what you have. Do what you can.",
    "The only way to do great work is to love what you do.",
    "If you want to live a happy life, tie it to a goal, not to people or things.",
    "A journey of a thousand miles begins with a single step.",
    "The secret of getting ahead is getting started."
]

const usedIndexes = new Set()
const quoteElement = document.getElementById("quote")

function generateQuote(){
    if (usedIndexes.size >=quotes.length){
        usedIndexes.clear()
    }
    while (true){
        const randomIdx = Math.floor(Math.random() * quotes.length)
        if (usedIndexes.has(randomIdx)) continue

        const quote = quotes [randomIdx]
        quoteElement.innerHTML=quote;
        usedIndexes.add(randomIdx)
        break
    }
}