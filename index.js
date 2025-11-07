const tasks = require("./tasks");

function usage() {
  console.log("Usage:");
  console.log('  node index.js add "task text"    # tambah tugas');
  console.log("  node index.js list               # tampilkan semua tugas");
  console.log("  node index.js done <id>          # tandai selesai");
  console.log("  node index.js remove <id>        # hapus tugas");
}

(async () => {
  const [, , cmd, ...rest] = process.argv;

  try {
    if (!cmd) {
      usage();
      process.exit(0);
    }

    if (cmd === "add") {
      const text = rest.join(" ").trim();
      if (!text) {
        console.error("Error: teks tugas kosong.");
        process.exit(1);
      }
      const task = await tasks.addTask(text);
      console.log(`Added task ${task.id}: ${task.text}`);
      process.exit(0);
    }

    if (cmd === "list") {
      const all = await tasks.listTasks();
      if (all.length === 0) {
        console.log("No tasks.");
      } else {
        all.forEach((t) => {
          console.log(`${t.id}. [${t.done ? "x" : " "}] ${t.text}`);
        });
      }
      process.exit(0);
    }

    if (cmd === "done") {
      const id = Number(rest[0]);
      if (!id) {
        console.error("Error: berikan id tugas. contoh: node index.js done 2");
        process.exit(1);
      }
      const updated = await tasks.markDone(id);
      console.log(`Task ${updated.id} marked done.`);
      process.exit(0);
    }

    if (cmd === "remove") {
      const id = Number(rest[0]);
      if (!id) {
        console.error(
          "Error: berikan id tugas. contoh: node index.js remove 1"
        );
        process.exit(1);
      }
      await tasks.removeTask(id);
      console.log(`Task ${id} removed.`);
      process.exit(0);
    }

    // unknown command
    console.error("Unknown command:", cmd);
    usage();
    process.exit(1);
  } catch (err) {
    console.error("Error:", err.message);
    process.exit(1);
  }
})();

