const postService = require('../services/post.service');

exports.list = async (req, res, next) => {
  try {
    const { page = 1, size = 10, search } = req.query;
    const result = await postService.list({ page, size, search });
    res.json(result);
  } catch (err) {
    next(err);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const post = await postService.getById(req.params.id);
    if (!post) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.json(post);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({ message: 'title & content are required' });
    }

    const created = await postService.create({ title, content });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { title, content } = req.body;
    const updated = await postService.update(req.params.id, { title, content });

    if (!updated) {
      return res.status(404).json({ message: 'Post not found' });
    }

    res.json(updated);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const deleted = await postService.remove(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Post not found' });
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
};

exports.getByIdWithComments = async (req, res, next) => {
  try {
    const post = await postService.getByIdWithComments(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    res.json(post);
  } catch (err) {
    next(err);
  }
};
