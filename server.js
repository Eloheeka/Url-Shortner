const express = require('express');
const app = express();
const mongoose = require('mongoose');
const ShortUrl = require('./models/shorturl');
app.set('view engine', 'ejs')

 mongoose.connect('mongodb://localhost/urlshortener' )

 app.use(express.urlencoded({extended:false}))

app.get('/', async(req,res) => {
    const shortUrls = await ShortUrl.find()
    res.render('index',{shortUrls:shortUrls});
});

app.post('/shorturl', async(req,res) => {
   await ShortUrl.create({full:req.body.longUrl})
   res.redirect('/');
}) ;

app.get('/:shortUrl', async (req, res) => {
    const shortUrl = await ShortUrl.findOne({ short: req.params.shortUrl });
    if (!shortUrl) return res.sendStatus(404);

    shortUrl.clicks++;
    await shortUrl.save();

    res.redirect(shortUrl.full);
});

app.listen(process.env.PORT || 5000);
