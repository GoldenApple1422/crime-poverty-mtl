import express from 'express';
import db from 'db/db.js'

const app = express();
const port = 3000;

try{
    db.connect();

    app.use(express.static('../public')); 

    app.listen(port, () => {});

    app.get('/api/allCrimes', async (req, res) => {
        db.setCollection(dev.crimes);
        db.readOne();
        //since the dates are stores as strings I have to use regex to get the crimes commited in 2021
        db.collection.readAll({
            DATE: { $regex: /^2021-/ }
        })
    });

    app.get('/api/allCrimes/:crime', async (req, res) => {
        const crime = req.params.crime;
        db.setCollection(dev.crimes);
        db.readOne();
        //since the dates are stores as strings I have to use regex to get the crimes commited in 2021
        db.collection.readAll({
            DATE: { $regex: /^2021-/ }
        })
    });

    app.use(function (req, res) {
    res.status(404).send(`Sorry can't find that!`);
    });

    // eslint-disable-next-line no-unused-vars
    app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Something went wrong!' });
    });

    process.on('SIGTERM', () => app.close(() => {}));
}catch(e){
    console.log(e);
}

