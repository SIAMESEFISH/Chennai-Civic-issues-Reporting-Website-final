# 🏙️ Chennai Civic Issues Reporting System

A citizen-focused web application designed to connect residents with local authorities by providing a centralized platform for reporting, tracking, and managing civic issues such as road damage, garbage accumulation, streetlight problems, drainage issues, and other public infrastructure concerns.

The system provides separate experiences for citizens, administrators, and field workers, enabling complaints to be reported, assigned, monitored, and resolved through a structured workflow.

---

## 📺 Project Walkthrough

### 🚀 Live Demo

> Add your deployed frontend URL here.

`https://your-live-project-url.com`

### 🎥 Demo Video

> Add your YouTube demonstration video here.

`https://youtu.be/BieOYafL3q8`

The demonstration showcases the complete workflow of the Chennai Civic Issues Reporting System, including complaint reporting, tracking, administration, and worker management.

---

# 🧩 The Problem

Civic issues in cities can remain unresolved because of several challenges:

- **Limited Transparency:** Citizens may not know the current status of their complaints.
- **Manual Reporting:** Describing locations manually can make it difficult for authorities to identify the exact issue location.
- **Duplicate Complaints:** Multiple citizens may report the same issue independently.
- **Delayed Assignment:** Complaints may not reach the appropriate worker or authority quickly.
- **Lack of Centralized Management:** Authorities require a unified system to monitor complaints and their progress.
- **Limited Analytics:** Without structured complaint data, identifying frequently affected areas can be difficult.
- **Communication Gap:** Citizens may not receive sufficient information about the progress of their reported issues.

---

# 💡 Our Solution

The **Chennai Civic Issues Reporting System** provides a centralized digital platform for managing civic complaints from reporting to resolution.

### 👤 Citizen Features

- User registration and login
- Report civic issues
- Select issue category
- Upload supporting images
- Provide issue location
- Track submitted complaints
- View complaint status
- View complaint history
- Monitor complaint progress

### 🛠️ Administrator Features

- Administrator dashboard
- View reported complaints
- Manage complaints
- Assign workers based on ward
- Monitor complaint status
- Manage users and workers
- View complaint statistics
- Analyze civic issues through dashboards
- Monitor repeated or high-priority issues

### 👷 Worker Features

- Worker dashboard
- View assigned complaints
- View complaint details
- Manage assigned tasks
- Update complaint status
- Track assigned civic issues

---

# ✨ Key Highlights

### 📍 Location-Based Reporting

Citizens can provide the location of a civic issue, helping authorities identify where the problem exists.

### 📷 Image-Based Evidence

Citizens can upload images to provide visual information about the reported issue.

### 🔄 Complaint Tracking

Complaints can move through different stages of the resolution process, allowing administrators and workers to monitor progress.

### 👥 Role-Based Access

The system separates functionality based on user roles:

```text
Citizen
   │
   ├── Report Issue
   ├── Track Complaint
   └── View History

Admin
   │
   ├── Manage Complaints
   ├── Assign Workers
   ├── Manage Users
   └── View Analytics

Worker
   │
   ├── View Assigned Issues
   ├── Manage Tasks
   └── Update Status

## How to run locally?
1. Clone the repo:
   
git clone git clone https://github.com/SIAMESEFISH/Chennai-Civic-issues-Reporting-Website-final.git

2. Install dependencies
   
npm install

3. Start backend
   
node server.js

4. Open frontend

Open index.html using Live Server

## Deploying with Netlify and Render

Netlify hosts the static frontend, while Render hosts the Express API. MongoDB Atlas stores the application data.

### 1. Prepare MongoDB Atlas

1. Create a MongoDB Atlas cluster and database user.
2. In **Network Access**, allow the Render service to connect. For a demo, `0.0.0.0/0` is the simplest option; restrict it further for production.
3. Copy the Atlas connection string. Do not commit it to Git.

### 2. Deploy the backend to Render

Create a new **Web Service** from this GitHub repository with:

- **Root Directory:** `backend`
- **Runtime:** `Node`
- **Build Command:** `npm install`
- **Start Command:** `npm start`

Add these environment variables in Render:

```text
MONGODB_URI=<your MongoDB Atlas connection string>
PORT=10000
```

After the first deploy, verify that the Render URL displays `Server is working`, for example:
`https://your-backend.onrender.com/`

### 3. Point the frontend to the backend

Before deploying the frontend, edit [`frontend/js/config.js`](frontend/js/config.js) and replace the local URL with the Render URL:

```js
window.API_ORIGIN = "https://your-backend.onrender.com";
```

Do not add a trailing slash. Commit and push this change.

### 4. Deploy the frontend to Netlify

1. Open Netlify and choose **Add new site > Import an existing project**.
2. Connect the GitHub repository.
3. Set **Base directory** to empty.
4. Set **Publish directory** to `frontend`.
5. Leave the build command empty.
6. Deploy the site.

The included [`netlify.toml`](netlify.toml) already sets the publish directory and keeps direct page navigation working.

### 5. Verify the deployment

Open the Netlify URL and test:

- user registration and login;
- complaint submission with an image;
- admin login and worker management;
- worker login and task updates;
- complaint tracking and image display.

If requests fail in the browser, check the browser console, confirm that `API_ORIGIN` is the Render URL, and verify that the Render service is running. The backend currently uses local disk storage for uploads; files can be lost when a Render service restarts, so use persistent/object storage for production.




