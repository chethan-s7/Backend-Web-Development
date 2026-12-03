const prisma = require('../db/prisma');

function translateConstraintError(error) {
  if (error.code === 'P2002') {
    const safeError = new Error('A record with these details already exists');
    safeError.statusCode = 409;
    return safeError;
  }
  if (error.code === 'P2003' || error.code === 'P2014') {
    const safeError = new Error('The request references a related record that does not exist');
    safeError.statusCode = 422;
    return safeError;
  }
  return error;
}

async function findAll() {
  return prisma.post.findMany({ orderBy: { id: 'asc' } });
}

async function findById(id) {
  return prisma.post.findUnique({ where: { id: Number(id) } });
}

async function create(fields) {
  try {
    return await prisma.post.create({
      data: {
        title: fields.title,
        body: fields.body || '',
        authorId: fields.authorId,
      },
    });
  } catch (error) {
    throw translateConstraintError(error);
  }
}

async function update(id, patch) {
  const postId = Number(id);
  if (!(await findById(postId))) return null;
  const data = {};
  if (patch.title !== undefined) data.title = patch.title;
  if (patch.body !== undefined) data.body = patch.body;
  try {
    return await prisma.post.update({ where: { id: postId }, data });
  } catch (error) {
    if (error.code === 'P2025') return null;
    throw translateConstraintError(error);
  }
}

async function remove(id) {
  const postId = Number(id);
  if (!(await findById(postId))) return false;
  try {
    await prisma.post.delete({ where: { id: postId } });
    return true;
  } catch (error) {
    if (error.code === 'P2025') return false;
    throw translateConstraintError(error);
  }
}

module.exports = { findAll, findById, create, update, remove };
