let fs = require("fs").promises;
let express = require("express");
let cors = require("cors");
let app = express();
let port = 5000;

app.use(cors());
app.use(express.json());

let db = "datastore.json";

// Get all Data
app.get("/allTodo", async (req, res) => {
  try {
    let data = await fs.readFile(db, "utf-8");
    let todos = JSON.parse(data);

    res.json({
      message: "Todos fetched successfully",
      success: true,
      todos,
    });
  } catch (err) {
    res.json({ message: err.message, success: false });
  }
});

// Add Todo
app.post("/addTodo", async (req, res) => {
  try {
    let { name, email } = req.body;

    if (!name || !email) {
      return res.json({
        message: "All fields are required",
        success: false,
      });
    }

    let data = await fs.readFile(db, "utf-8");
    let todos = JSON.parse(data);

    let newTodo = {
      id: Date.now(),
      name,
      email,
      status: "pending",
    };

    todos.push(newTodo);
    await fs.writeFile(db, JSON.stringify(todos, null, 2));

    res.json({ message: "Todo added successfully", success: true });
  } catch (err) {
    res.json({ message: err.message, success: false });
  }
});

// Delete Todo
app.delete("/deleteTodo/:id", async (req, res) => {
  try {
    let id = Number(req.params.id);

    let data = await fs.readFile(db, "utf-8");
    let todos = JSON.parse(data);

    let index = todos.findIndex((v) => v.id === id);

    if (index === -1) {
      return res.json({ message: "Todo not found", success: false });
    }

    todos.splice(index, 1);
    await fs.writeFile(db, JSON.stringify(todos, null, 2));

    res.json({ message: "Todo deleted successfully", success: true });
  } catch (err) {
    res.json({ message: err.message, success: false });
  }
});

// Edit Todo (Update name & email ONLY)
app.put("/editTodo/:id", async (req, res) => {
  try {
    let id = Number(req.params.id);
    let { name, email, status } = req.body;

    if (!name || !email || !status) {
      return res.json({ message: "All fields required", success: false });
    }

    let data = await fs.readFile(db, "utf-8");
    let todos = JSON.parse(data);

    let index = todos.findIndex((v) => v.id === id);
    if (index === -1) {
      return res.json({ message: "Todo not found", success: false });
    }

    todos[index].name = name;
    todos[index].email = email;
    todos[index].status = status;

    await fs.writeFile(db, JSON.stringify(todos, null, 2));
    res.json({ message: "Todo updated successfully", success: true });
  } catch (err) {
    res.json({ message: err.message, success: false });
  }
});

// Server
app.listen(port, () => {
  console.log("Server running on port 5000");
});
