import dotenv from "dotenv";
dotenv.config();
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import Subject from "./models/Subject.js";
import Task from "./models/Task.js";
import StudySession from "./models/StudySession.js";
import Note from "./models/Note.js";
import Event from "./models/Event.js";
await connectDB();
const previousDemo = await User.findOne({ email: "demo@studysync.dev" });
if (previousDemo) {
  await Promise.all([
    Subject.deleteMany({ user: previousDemo._id }),
    Task.deleteMany({ user: previousDemo._id }),
    StudySession.deleteMany({ user: previousDemo._id }),
    Note.deleteMany({ user: previousDemo._id }),
    Event.deleteMany({ user: previousDemo._id }),
  ]);
  await previousDemo.deleteOne();
}
const user = await User.create({
  username: "Demo Student",
  email: "demo@studysync.dev",
  password: "password123",
  bio: "Building a better study routine.",
  dailyGoal: 3,
});
const subjects = await Subject.insertMany(
  ["Data Structures", "React", "Database Management", "Computer Networks"].map(
    (name, i) => ({
      user: user._id,
      name,
      description: `${name} coursework`,
      color: ["#6366f1", "#06b6d4", "#f59e0b", "#ec4899"][i],
      targetHours: 20,
    }),
  ),
);
await Task.insertMany(
  [
    {
      title: "Complete Binary Tree problems",
      priority: "High",
      status: "In Progress",
      subject: subjects[0]._id,
    },
    {
      title: "Revise React Hooks",
      priority: "Medium",
      subject: subjects[1]._id,
    },
    { title: "Prepare DBMS notes", priority: "High", subject: subjects[2]._id },
    {
      title: "Practice MongoDB queries",
      priority: "Medium",
      subject: subjects[2]._id,
    },
  ].map((x, i) => ({
    ...x,
    user: user._id,
    dueDate: new Date(Date.now() + (i + 1) * 86400000),
  })),
);
await StudySession.insertMany(
  subjects.flatMap((s, i) =>
    Array.from({ length: 3 }, (_, j) => ({
      user: user._id,
      subject: s._id,
      duration: 30 + i * 15,
      date: new Date(Date.now() - (i + j) * 86400000),
      notes: "Focused practice",
    })),
  ),
);
await Note.create({
  user: user._id,
  subject: subjects[1]._id,
  title: "React hooks revision",
  content: "Review useEffect dependencies and custom hook patterns.",
  pinned: true,
});
await Event.create({
  user: user._id,
  title: "DBMS assignment deadline",
  type: "Deadline",
  date: new Date(Date.now() + 3 * 86400000),
});
console.info("Demo data created. Login: demo@studysync.dev / password123");
process.exit(0);
