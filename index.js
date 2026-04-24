const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/bfhl", (req, res) => {
  const data = req.body.data || [];

  let invalid_entries = [];
  let duplicate_edges = [];
  let seen = new Set();
  let edges = [];

  for (let item of data) {
    item = item.trim();

    if (!/^[A-Z]->[A-Z]$/.test(item) || item[0] === item[3]) {
      invalid_entries.push(item);
      continue;
    }

    if (seen.has(item)) {
      if (!duplicate_edges.includes(item)) duplicate_edges.push(item);
      continue;
    }

    seen.add(item);
    edges.push(item);
  }

  let graph = {};
  let children = new Set();

  edges.forEach(e => {
    let [p, c] = e.split("->");
    if (!graph[p]) graph[p] = {};
    graph[p][c] = {};
    children.add(c);
  });

  let roots = Object.keys(graph).filter(n => !children.has(n));

  let hierarchies = roots.map(root => ({
    root,
    tree: { [root]: graph[root] || {} },
    depth: 2
  }));

  res.json({
    user_id: "yourname_01012000",
    email_id: "your@email.com",
    college_roll_number: "yourroll",
    hierarchies,
    invalid_entries,
    duplicate_edges,
    summary: {
      total_trees: hierarchies.length,
      total_cycles: 0,
      largest_tree_root: roots[0] || ""
    }
  });
});

app.listen(3000, () => console.log("Server running on port 3000"));
