require('dotenv').config({ path: '../.env' });
const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// Add logging middleware
app.use((req, res, next) => {
  console.log(req.method + ' ' + req.path);
  next();
});

// Routes - temporarily disable all
// const skillsRoutes = require('./routes/skills.routes');
// const blogsRoutes = require('./routes/blogs.routes');
// const authRoutes = require('./routes/auth.routes');
// const projectsRoutes = require('./routes/projects.routes');
// const uploadRoutes = require('./routes/upload.routes');

// Mount routes
// app.use('/api/skills', skillsRoutes);
// app.use('/api/blogs', blogsRoutes);
// app.use('/api/auth', authRoutes);
// app.use('/api/projects', projectsRoutes);
// app.use('/api/upload', uploadRoutes);

// test route
app.get('/', (req, res) => {
  res.send('CMS Backend Running with Supabase ');
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});
