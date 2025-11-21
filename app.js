const path = require('path')
const express = require('express')
const app = express()
const port = 3000
const root = path.join(__dirname, 'public')
const jokes = [ 
  { id: 1, joke: "Why don't scientists trust atoms?", punchline: "Because they make up everything!" },
  { id: 2, joke: "Why did the scarecrow win an award?", punchline: "Because he was outstanding in his field!" },
  { id: 3, joke: "Why don't skeletons fight each other?", punchline: "They don't have the guts." },
  { id: 4, joke: "Why did the bicycle fall over?", punchline: "Because it was two-tired!" },
  { id: 5, joke: "Why did the math book look sad?", punchline: "Because it had too many problems." },
  { id: 6, joke: "Why can't your nose be 12 inches long?", punchline: "Because then it would be a foot!" },
  { id: 7, joke: "Why did the coffee file a police report?", punchline: "It got mugged." },
  { id: 8, joke: "Why was the computer cold?", punchline: "It left its Windows open." },
  { id: 9, joke: "Why do seagulls fly over the sea?", punchline: "Because if they flew over the bay, they'd be bagels!" },
  { id: 10, joke: "Why don't oysters donate to charity?", punchline: "Because they're shellfish." }
]
app.use(express.json()) 
app.use(express.static('public'))
app.get('/', (request,response) =>{
    response.sendFile('index.html', {root})
})


app.get('/api/v1/random-joke', (request, response) => {
    const randomjoke = Math.floor(Math.random() * jokes.length)
    response.send(jokes[randomjoke])
})

app.listen(port, () => {console.log(`Listening on port ${port}`)})