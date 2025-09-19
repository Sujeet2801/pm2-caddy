import express from 'express'

const app = express();
const PORT = 8000;


app.get("/", (req, res) => {
    res.end(`Homepage`);
})

app.get("/crash", (req, res) => {
    res.end(`App is crashing`);
})

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
})