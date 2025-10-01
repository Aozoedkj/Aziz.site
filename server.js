const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

// نجعل المجلد الحالي متاح كـ static
app.use(express.static(__dirname));

// الصفحة الرئيسية
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// تشغيل السيرفر
app.listen(PORT, () => {
  console.log(`✅ الموقع شغال على: http://localhost:${PORT}`);
});
