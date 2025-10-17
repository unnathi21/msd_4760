const express = require("express");
const app = express();
const PORT = 3000;

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      <title>Todo List</title>
      <style>
        ul { list-style-type: none; padding-left: 0; }
        li { margin: 5px 0; }
        button.delete-btn {
          margin-left: 10px;
          color: white;
          background-color: red;
          border: none;
          padding: 2px 6px;
          cursor: pointer;
        }
      </style>
    </head>
    <body>
      <input type="text" id="itemInput" placeholder="Enter task or item" />
      <button onclick="addItem()">Add Item</button>
      <ul id="itemList"></ul>

      <script>
        function addItem() {
          const input = document.getElementById("itemInput");
          const text = input.value.trim();

          if (text === "") {
            alert("Please enter some text");
            return;
          }

          const li = document.createElement("li");
          li.textContent = text;

          const deleteBtn = document.createElement("button");
          deleteBtn.textContent = "Delete";
          deleteBtn.className = "delete-btn";
          deleteBtn.onclick = () => li.remove();

          li.appendChild(deleteBtn);
          document.getElementById("itemList").appendChild(li);

          input.value = "";
          input.focus();
        }
      </script>
    </body>
    </html>
  `);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
