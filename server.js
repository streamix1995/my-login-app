const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// تحديد المجلد اللي فيه صفحة الواجهة
app.use(express.static('public'));

io.on('connection', (socket) => {
    console.log('✅ حد فتح صفحة تسجيل الدخول');

    // السيرفر هنا بيستقبل البيانات اللي جاية من الصفحة
    socket.on('login_attempt', (credentials) => {
        console.log('⚠️ محاولة تسجيل دخول جديدة!');
        console.log('👤 الإيميل أو اليوزر:', credentials.email);
        console.log('🔑 الباسورد:', credentials.password);
        console.log('-------------------------');
    });
});

// تشغيل السيرفر على بورت ريندر أو 3000
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
    console.log(`🚀 السيرفر شغال على بورت ${PORT} - جاهز لاستقبال البيانات`);
});