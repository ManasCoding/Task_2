import express from "express";
const app = express();
const port = 3000;
import cookieParser from "cookie-parser";



let storedUsers = [];

app.set("view engine", "ejs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(express.static(Path.join(__dirname, "public")));
app.use(cookieParser());


app.get("/", (req, res) => {
    res.render("signup", { users: storedUsers, error: null });
});


app.post("/submit", (req, res) => {
    const userData = {
        username: req.body.username.trim(),
        email: req.body.email.trim()
    };

    storedUsers.push(userData);

    res.render("signup", { users: storedUsers, error: null });
});




app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
});