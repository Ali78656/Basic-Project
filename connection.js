const mongoose = require("mongoose");

async function MongoDB(url) {
  return mongoose.connect(url);
}

module.exports = {
  MongoDB,
};
