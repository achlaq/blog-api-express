const { Comment, Post } = require('../models');
const { buildPagination } = require('../utils/pagination');

exports.list = async ({ page = 1, size = 10, search }) => {
  const { limit, offset } = buildPagination(page, size);

  const where = {};
  if (search) {
    const { Op } = require('sequelize');
    where.title = { [Op.iLike]: `%${search}%` };
  }

  const { rows, count } = await Post.findAndCountAll({
    where,
    limit,
    offset,
    order: [['createdAt', 'DESC']],
  });

  return {
    data: rows,
    page: Number(page),
    size: Number(size),
    totalItems: count,
    totalPages: Math.ceil(count / size),
  };
};

exports.getById = (id) => {
  return Post.findByPk(id);
};

exports.create = (payload) => {
  return Post.create(payload);
};

exports.update = async (id, payload) => {
  const post = await Post.findByPk(id);
  if (!post) return null;

  await post.update(payload);
  return post;
};

exports.remove = async (id) => {
  const post = await Post.findByPk(id);
  if (!post) return false;

  await post.destroy();
  return true;
};

exports.getByIdWithComments = async (id) => {
  return Post.findByPk(id, {
    include: [
      {
        model: Comment,
        as: 'comments',
      },
    ],
  });
};
