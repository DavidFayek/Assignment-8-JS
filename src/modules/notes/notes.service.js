import Note from "../../DB/models/note.model.js";

export const createNote = async (req, res) => {
  await Note.create({ ...req.body, userId: req.userId });
  res.json({ message: "Note created" });
};

export const updateNote = async (req, res) => {
  const note = await Note.findOneAndUpdate(
    { _id: req.params.noteId, userId: req.userId },
    req.body,
    { new: true }
  );
  if (!note) return res.json({ message: "You are not the owner" });
  res.json({ message: "Updated", note });
};

export const replaceNote = async (req, res) => {
  const note = await Note.findOne({ _id: req.params.noteId, userId: req.userId });
  if (!note) return res.json({ message: "You are not the owner" });

  await Note.replaceOne(
    { _id: note._id },
    { ...req.body, userId: req.userId }
  );
  res.json({ message: "Updated" });
};

export const updateAllTitles = async (req, res) => {
  await Note.updateMany({ userId: req.userId }, { title: req.body.title });
  res.json({ message: "All notes updated" });
};

export const deleteNote = async (req, res) => {
  const note = await Note.findOneAndDelete({
    _id: req.params.noteId,
    userId: req.userId
  });
  if (!note) return res.json({ message: "You are not the owner" });
  res.json({ message: "Deleted", note });
};

export const paginateNotes = async (req, res) => {
  const { page = 1, limit = 3 } = req.query;
  const notes = await Note.find({ userId: req.userId })
    .sort({ createdAt: -1 })
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({ message: "Done", notes });
};

export const getNoteById = async (req, res) => {
  const note = await Note.findOne({ _id: req.params.id, userId: req.userId });
  if (!note) return res.json({ message: "You are not the owner" });
  res.json({ message: "Done", note });
};

export const getNoteByContent = async (req, res) => {
  const note = await Note.findOne({
    content: req.query.content,
    userId: req.userId
  });
  if (!note) return res.json({ message: "No note found" });
  res.json({ message: "Done", note });
};

export const notesWithUser = async (req, res) => {
  const notes = await Note.find({ userId: req.userId })
    .select("title userId createdAt")
    .populate("userId", "email");
  res.json({ message: "Done", notes });
};

export const aggregateNotes = async (req, res) => {
  const notes = await Note.aggregate([
    { $match: { userId: req.userId } },
    { $match: { title: { $regex: req.query.title || "", $options: "i" } } },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user"
      }
    },
    { $unwind: "$user" },
    {
      $project: {
        title: 1,
        createdAt: 1,
        "user.name": 1,
        "user.email": 1
      }
    }
  ]);
  res.json({ message: "Done", notes });
};

export const deleteAllNotes = async (req, res) => {
  await Note.deleteMany({ userId: req.userId });
  res.json({ message: "Deleted" });
};
