require("dotenv").config();

const express = require("express");
const app = express();
const path = require("path");
const mongoose = require("mongoose");
const Place = require("./models/place");



app.set ("view engine","ejs");
app.set ("views",path.join(__dirname,"views"));

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true}));



mongoose.connect(process.env.MONGO_URL)
.then(()=>{
    console.log("Mongo Atlas Connected");
    })
    .catch((err)=>{
    console.log(err);
    });


app.get("/",(req,res) =>{
    res.render("pages/home");
});

/*app.get("/seed", async (req, res) => {
    try {
        await Place.deleteMany({}); // ⚠️ purana data clear (optional)

        await Place.insertMany([
        {
            name: "Bela Devi Temple",
            desc: "Famous temple in Pratapgarh",
            image: "/images/fimage.png",
            category: "temple"
        },
        {
            name: "Bhakti Mandir (Kripalu Dham)",
            desc: "Beautiful temple of lord Krishna",
            image: "/images/4rth.png",
            category: "temple"
        },
        {
            name: "Shani Dev Dham",
            desc: "Popular religious place",
            image: "/images/5th.png",
            category: "temple"
        },
        {
            name: "Ghuisar Nath Dham",
            desc: "Peaceful temple",
            image: "/images/3rd.png",
            category: "temple"
        },
        {
            name: "Maa Barahi Devi Dham",
            desc: "Ancient temple",
            image: "/images/2nd.png",
            category: "temple"
        }
        ]);

        res.send("Data Seeded Successfully 🔥");

    } catch (err) {
        console.log(err);
        res.send("Error");
    }
    });*/

app.get("/temples", async (req, res) => {
    try {
        const places = await Place.find({ category: "temple" });

        res.render("pages/tamples", { places });

    } catch (err) {
        console.log(err);
        res.send("Error fetching data");
    }
});


app.get("/historic", async (req, res) => {
    try {
        const places = await Place.find({ category: "history" });

        res.render("pages/historic", { places });

    } catch (err) {
        console.log(err);
        res.send("Error fetching historic data");
    }
});

app.get("/entertainment", async (req, res) => {
    try {
        const places = await Place.find({ category: "entertainment" });

        res.render("pages/entertainment", { places });

    }catch (err) {
        console.log(err);
        res.send("Error fetching entertainment data");
    }
});

app.get("/about", (req, res) => {
    res.render("pages/about");
});


app.get("/place/:id", async (req, res) => {
    try {
        const place = await Place.findById(req.params.id);

        res.render("pages/detail", { place });

    } catch (err) {
        console.log(err);
        res.send("Error");
    }
});

app.listen(8080,() =>{
    console.log("server Started  listening")
})

//deepuyadav52181_db_user:Deepak2025@cluster0.lxqp6w6.mongodb.net