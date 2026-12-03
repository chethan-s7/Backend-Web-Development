const posts = new Map([
  [1, { id: 1, title: 'First post', body: 'Repository boundaries protect change.', authorId: 7 }],
  [2, { id: 2, title: 'Second post', body: 'Services should speak in domain language.', authorId: 8 }],
]);

let nextId = 3;

// With Prisma, only this adapter changes: reads and writes move to Prisma queries,
// and id generation moves to the schema/database. The five-method contract and
// service business rules stay unchanged.
const postRepository = {
  findAll() {
    return Array.from(posts.values());
  },

  findById(id) {
    return posts.get(Number(id)) || null;
  },

  create(fields) {
    const post = { id: nextId++, ...fields };
    posts.set(post.id, post);
    return post;
  },

  update(id, patch) {
    const post = this.findById(id);
    if (!post) return null;
    Object.assign(post, patch);
    return post;
  },

  remove(id) {
    return posts.delete(Number(id));
  },
};

module.exports = postRepository;
