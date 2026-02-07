import express from "express";
import checkConnectionDB from "./DB/ConnectionDB.js";

import * as usersController from "./modules/users/users.controller.js";
import * as notesController from "./modules/notes/notes.controller.js";

const bootstrap = () => {
  const app = express();
  app.use(express.json());

  checkConnectionDB();

  app.use("/users", usersController.router);
  app.use("/notes", notesController.router);

 app.use("{/*demo}", (req, res) => {
  res.status(404).json({ message: "Route not found" });
});

  app.listen(3000, () => {
    console.log("Server running on port 3000");
  });
};

export default bootstrap;
