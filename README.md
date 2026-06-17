# Scheduler

Meeting and room scheduling system with full CRUD for users, rooms, and meetings.

**Stack**

React · Ant Design · MUI · MongoDB · Axios · React Router

**Setup**

```bash
git clone https://github.com/chiragbagde/scheduler.git
cd scheduler
npm install
npm start
```

Requires a local MongoDB instance. Start it with `sudo service mongod start` before running the app.

**Features**

- Manage users, rooms, and meetings from a sidebar navigation
- Schedule meetings by selecting a room, time slot, and attendees
- Double-booking detection: a meeting that overlaps an existing booking for the same room is rejected
- End-time-after-start-time validation on the meeting form
- Full CRUD on all entities
