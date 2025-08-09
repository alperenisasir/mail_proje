const express = require('express');
const nodemailer = require('nodemailer');
const cron = require('node-cron');

const app = express();
const port = process.env.PORT || 3000;

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'yusufisaasir@gmail.com',       // Buraya kendi mailin
        pass: 'cameback12'         // Gmail için uygulama şifren
    }
});

function sendMail() {
    const mailOptions = {
        from: 'yusufisaasir@gmail.com',
        to: 'yusufisasir@gmail.com',              // Alıcının maili
        subject: 'Otomatik Mail - Babalar',
        text: 'babalar kalip oyunu yapamaya devam!!!'
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log('Hata:', error);
        } else {
            console.log('Mail gönderildi:', info.response);
        }
    });
}

cron.schedule('0 12 * * *', () => {
    console.log('Zaman geldi, mail gönderiliyor...');
    sendMail();
});

app.get('/', (req, res) => {
    res.send('Mail Gönderme Servisi Çalışıyor!');
});

app.listen(port, () => {
    console.log(`Sunucu port ${port} üzerinde çalışıyor.`);
});

