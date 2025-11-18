import express from 'express';  
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

let users = ["ali", "vali", "Aziza"];


app.get('/users', (req, res) => {
  res.send(users);
});

app.post('/users', (req, res) => { 
    try {
        const{ name } = req.body;
        if(!name){
            return res.status(400).send({message: "Ism kiritilishi shart!"});
        }
        users.push(name);
        res.status(201).send({message: "Foydalanuvchi muvaffaqiyatli qo'shildi!"});
    } catch (error) {
        res.status(500).send({message: "Serverda xatolik yuz berdi!"});
    }});
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server  http://localhost:${PORT} da ishlayapti`);
});
