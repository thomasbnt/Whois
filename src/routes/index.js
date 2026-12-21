const express = require('express');
const router = express.Router();

// Lookups are disabled: every route shows the "use Mr. Robøt" message.
const shutdown = (req, res) => res.status(410).render('index');

router.get('/', (req, res) => res.render('index'));
router.post('/whois', shutdown);
router.get('/:userID', shutdown);
router.all(/(.*)/, shutdown);

module.exports = router;
