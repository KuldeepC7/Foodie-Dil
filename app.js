const fs = require('fs')
const express = require('express')

const app = express()

const port = 3000


app.get('/', (req, res) => {
    const home = fs.readFileSync('./index.html')
    const home_css = fs.readFileSync('./style.css')
    res.send(home.toString())
    res.send(home_css.toString())
})

app.get('/food', (req, res) => {
    const menu = fs.readFileSync('./food.html')
    res.send(menu.toString())
})

app.get('/cart', (req, res) => {
    const cart = fs.readFileSync('./food.html')
    res.send(cart.toString())
})

app.get('/about', (req, res) => {
    const about = fs.readFileSync('./about.html')
    res.send(about.toString())
})

app.listen(port)