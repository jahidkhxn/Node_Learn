import express from 'express'
const app = express()
const port = 2004
const __dirname = import.meta.dirname

app.use('/main',express.static('/public'))
app.use('/assets',express.static('./src/assets'))

app.get('/', (req, res) => {
    console.log('http://localhost:2004/')
    res.send('<h1 align="center" style="color:red;">Hello, World</h1>')
})

app.use('/first', (req,res) => {
    res.sendFile(__dirname + '/first.html')
})

app.get('/home', (req, res) => {
    res.sendFile(__dirname + '/demo.html')
})

app.get('/about', (req, res) => {
    res.sendFile(__dirname + '/about.html')
})

app.listen(port, (req, res) => {
    console.log(`Server is running on http://localhost:${port}`)
})