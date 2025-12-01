const router = require('express').Router();
const postRoutes = require('./post.routes');

router.get('/index', (req, res) => {
  res.json({ status: 'ok' });
});

router.use('/posts', postRoutes);

module.exports = router;
