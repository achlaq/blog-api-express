const router = require('express').Router();
const postController = require('../controllers/post.controller');

// GET /api/posts
router.get('/', postController.list);

// GET /api/posts/:id
router.get('/:id', postController.getByIdWithComments);

// POST /api/posts
router.post('/', postController.create);

// PUT /api/posts/:id
router.put('/:id', postController.update);

// DELETE /api/posts/:id
router.delete('/:id', postController.remove);

module.exports = router;
