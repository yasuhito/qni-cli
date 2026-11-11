const fs = require("node:fs"),
  path = require("node:path"),
  { randomUUID } = require("node:crypto");

function syncDirectory(directory) {
  const fd = fs.openSync(directory, "r");
  try {
    fs.fsyncSync(fd);
  } finally {
    fs.closeSync(fd);
  }
}

// The caller retains responsibility for parent-directory/symlink checks.
function writeNewJson(file, value) {
  const json = JSON.stringify(value, null, 2);
  if (json === undefined) throw new TypeError("JSON value required");
  const data = json + "\n",
    directory = path.dirname(file),
    temporary = path.join(
      directory,
      `.${path.basename(file)}.${process.pid}.${randomUUID()}.tmp`
    );
  let created = false;
  try {
    const fd = fs.openSync(temporary, "wx", 0o600);
    created = true;
    try {
      fs.writeFileSync(fd, data);
      fs.fsyncSync(fd);
    } finally {
      fs.closeSync(fd);
    }
    // Unlike rename, link atomically refuses an existing destination.
    fs.linkSync(temporary, file);
  } finally {
    // Only remove a temporary file whose exclusive creation we owned.
    // SIGKILL may leave it behind as partial evidence.
    if (created) fs.unlinkSync(temporary);
  }
  // One sync after both directory mutations makes publication durable.
  syncDirectory(directory);
}

module.exports = { writeNewJson };
