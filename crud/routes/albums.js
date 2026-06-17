const express = require('express');
const router = express.Router();
// const db = require('../app');
 const db = require('../db');


router.get('/', (req, res) => {
    db.all('SELECT * FROM albums ORDER BY id DESC', [], (err, albums) => {
        if (err) {
            console.error('Błąd pobierania albumów:', err.message);
            return res.status(500).send('Błąd serwera');
        }

        res.render('index', {albums });
    });
});

router.get('/create', (req, res) => {
    res.render('albums/create');
});
// CREATE zapis POST /albums/create
//
router.post('/create', (req, res) => {
    const { title, artist, year } = req.body;

    db.run(
        'INSERT INTO albums (title, artist, year) VALUES (?, ?, ?)',
        [title, artist, year],
        err => {
            if (err) {
                console.error('Błąd zapisu albumu:', err.message);
                return res.status(500).send('Błąd serwera');
            }

            res.redirect('/albums');
        }
    );
});

// SHOW pokazuje pojedynczy album GET /albums/:id
router.get('/:id', (req, res) => {
    db.get('SELECT * FROM albums WHERE id = ?', [req.params.id], (err, album) => {
        if (err) {
            console.error('Błąd pobierania albumu:', err.message);
            return res.status(500).send('Błąd serwera');
        }

        if (!album) {
            return res.status(404).send('Album not found');
        }

        res.render('albums/show', { album });
    });
});

// EDIT
router.get('/:id/edit', (req, res) => {
    db.get('SELECT * FROM albums WHERE id = ?', [req.params.id], (err, album) => {
        if (err) {
            console.error('Błąd pobierania albumu:', err.message);
            return res.status(500).send('Błąd serwera');
        }

        if (!album) {
            return res.status(404).send('Album not found');
        }

        res.render('albums/edit', { album });
    });
});
// EDIT  zapis zmian
router.post('/:id/edit', (req, res) => {
    const { title, artist, year } = req.body;

    db.run(
        'UPDATE albums SET title=?, artist=?, year=? WHERE id=?',
        [title, artist, year, req.params.id],
        err => {
            if (err) {
                console.error('Błąd aktualizacji albumu:', err.message);
                return res.status(500).send('Błąd serwera');
            }

            res.redirect('/albums/' + req.params.id);
        }
    );
});


// DELETE GET /albums/:id/delete
router.get('/:id/delete', (req, res) => {
    db.run('DELETE FROM albums WHERE id=?', [req.params.id], err => {
        if (err) {
            console.error('Błąd usuwania albumu:', err.message);
            return res.status(500).send('Błąd serwera');
        }

        res.redirect('/albums');
    });
});

module.exports = router;
