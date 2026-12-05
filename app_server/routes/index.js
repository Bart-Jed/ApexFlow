const express = require('express');
const router = express.Router();
const ctrlTracks = require('../controllers/tracks');

/* Track pages */
router.get('/', ctrlTracks.homelist);
router.get('/trackday/:id', ctrlTracks.trackInfo);

module.exports = router;
