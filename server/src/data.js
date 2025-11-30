// Simple in-memory datastore to match frontend mock shapes

const users = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    active: true,
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "User",
    active: true,
  },
];

const currentUser = {
  id: 1,
  name: "John Doe",
  email: "john@example.com",
  role: "Admin",
  organization: "Acme Inc.",
  lastLogin: new Date().toISOString().slice(0, 10),
  stats: { uploads: 12, charts: 34 },
};

const uploads = [
  { id: 1, name: "sales_q1.xlsx", date: "2025-09-01", charts: 3 },
  { id: 2, name: "employees.csv", date: "2025-08-15", charts: 1 },
];

const settings = {
  theme: "light",
  aiEnabled: true,
  uploadLimitMB: 50,
};

const history = [
  {
    id: 1,
    type: "upload",
    actorId: 1,
    actorName: "John Doe",
    message: "Uploaded sales_q1.xlsx",
    meta: { uploadId: 1 },
    date: "2025-09-01T12:00:00Z",
  },
  {
    id: 2,
    type: "user",
    actorId: 1,
    actorName: "John Doe",
    message: "Created user Jane Smith",
    meta: { userId: 2 },
    date: "2025-08-15T09:00:00Z",
  },
];

module.exports = { db: { users, currentUser, uploads, settings, history } };
