const express = require('express');
const cors = require('cors');
const path = require('path');

require('./db/database'); // تهيئة قاعدة البيانات عند بدء التشغيل

const clientsRoutes = require('./routes/clients');
const statsRoutes = require('./routes/stats');
const backupRoutes = require('./routes/backup');
const exportRoutes = require('./routes/export');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'public', 'uploads')));
app.use(express.static(path.join(__dirname, 'public')));

app.use('/api/clients', clientsRoutes);
app.use('/api/stats', statsRoutes);
app.use('/api/backup', backupRoutes);
app.use('/api/export', exportRoutes);

app.get('/health', (req, res) => res.json({ ok: true }));

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'خطأ في الخادم' });
});

app.listen(PORT, () => {
  console.log(`✅ فندقة لطيفة تعمل على المنفذ ${PORT}`);
  console.log(`   http://localhost:${PORT}`);
});
