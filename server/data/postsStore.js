let posts = [];
let nextId = 1;

// auto id generation
function generateId() {
  return String(nextId++);
}

module.exports = {
  posts, 
  generateId
}