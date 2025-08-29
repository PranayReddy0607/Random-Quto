const quotes =[
    "fs seuirhni qht  rh ub m uu  gbgeg4 rt rt er g. ",
    "hello how r u doing now can i meet u in your place.",
    "i think u r doing fine in this tremendous world but remember i am still there 4 u ",
    "by the way tq for leaving for leaving me, got a new girl",
    "she is really good to me and loyal so fuck off lan"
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