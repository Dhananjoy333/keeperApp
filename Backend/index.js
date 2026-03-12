import express from "express";
import cors from "cors";
import path,{dirname} from "path";
import {fileURLToPath} from "url";
import pg from "pg";
import bcrypt from "bcrypt";
import env from "dotenv";
import session from "express-session";
import passport from "passport";
import { Strategy } from "passport-local";
import upload from "../Backend/middleware/multer.js";

env.config()
const app = express()
const port = 3000
const saltRounds = 10
const __dirname = dirname(fileURLToPath(import.meta.url))
const frontendPath = path.join(__dirname, "../Frontend");

console.log(__dirname)
console.log(frontendPath)
// Enable CORS
app.use(cors({
  origin: process.env.Frontend_URL,
  credentials: true
}));

app.use(
    session({
        secret : process.env.SESSION_SECRET,
        resave : false,
        saveUninitialized : false
}))

app.use(passport.initialize())
app.use(passport.session())
app.use("/uploads", express.static("uploads"));

const db = new pg.Client({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
});

db.connect()
  .then(() => {
    console.log("✅ Connected to PostgreSQL");
  })
  .catch((err) => {
    console.error("❌ Error connecting to PostgreSQL:", err);
  });

app.use(express.json())

//verify login and to change Login button to user name/profile
app.get("/api/user", (req, res) => {
  if (req.isAuthenticated()) {
    res.json({
      loggedIn: true,
      user: {
        id: req.user.id,
        email: req.user.email,
        first_name : req.user.first_name,
        last_name : req.user.last_name,
        profile : req.user.profile_image_url
      }
    });
  } else {
    res.status(401).json({ loggedIn: false });
  }
});


app.post("/api/login", (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) {
      return res.status(500).json({ success: false });
    }

    if (!user) {
      return res.status(401).json({
        success: false,
        reason: info?.message
      });
    }

    req.login(user, err => {
      if (err) {
        return res.status(500).json({ success: false });
      }

      res.json({ success: true });
    });
  })(req, res, next);
});


passport.use("local",
  new Strategy(
    { usernameField: "email" },
    async function verify(email, password, cb) {
    try {
      const result = await db.query("SELECT * FROM keeperapp WHERE email = $1 ", [
        email,
      ]);
      if (result.rows.length > 0) {
        const user = result.rows[0];
        const storedHashedPassword = user.password;
        bcrypt.compare(password, storedHashedPassword, (err, valid) => {
          if (err) {
            //Error with password check
            console.error("Error comparing passwords:", err);
            return cb(err);
          } else {
            if (valid) {
              //Passed password check
              return cb(null, user);
            } else {
              //Did not pass password check
              return cb(null, false,{message: "password wrong"});
            }
          }
        });
      } else {
        return cb(null,false,{message: "User not found"});
      }
    } catch (err) {
      console.log(err);
    }
  })
);

passport.serializeUser((user, cb) => {
  cb(null, user);
});
passport.deserializeUser((user, cb) => {
  cb(null, user);
});

//register and auto-login
app.post(
  "/api/register",
  upload.single("profilePic"),
  async (req, res) => {
    const { firstName, lastName, email, password } = req.body;

    const imageURL = req.file
      ? `/uploads/profile/${req.file.filename}`
      : null;

    try {
      const checkResult = await db.query(
        "SELECT * FROM keeperapp WHERE email = $1",
        [email]
      );

      if (checkResult.rows.length > 0) {
        return res.json({ status: "email already exist" });
      }

      bcrypt.hash(password, saltRounds, async (err, hash) => {
        if (err) {
          console.log("Hash error:", err);
          return res.json({ status: "error hashing" });
        }

        // ✅ INSERT and RETURN user
        const result = await db.query(
          `INSERT INTO keeperapp
           (email, password, first_name, last_name, profile_image_url)
           VALUES ($1, $2, $3, $4, $5)
           RETURNING *`,
          [email, hash, firstName, lastName, imageURL]
        );

        const newUser = result.rows[0];

        // ✅ AUTO LOGIN (creates session)
        req.login(newUser, err => {
          if (err) {
            console.error("Auto login failed:", err);
            return res.status(500).json({ status: "login_failed" });
          }

          // ✅ session created successfully
          res.json({ status: "success" });
        });
      });
    } catch (err) {
      console.log("Register error:", err);
      res.status(500).json({ status: "server error" });
    }
  }
);


function isAuthenticated(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ message: "Unauthorized" });
}

//notes addition
app.post("/api/notes",isAuthenticated, async (req, res) => {
  const { title, content } = req.body;
  if (!title || !content) {
    return res.status(400).json({ message: "Title and content required" });
  }
  const userId = req.user.id; // from session/passport
  const result = await db.query(
    `INSERT INTO notes(title, content, user_id)
     VALUES ($1, $2, $3)
     RETURNING *`,
    [title, content, userId]
  );
  res.status(201).json({ note: result.rows[0] });
});

app.get("/api/notes", isAuthenticated, async (req, res) => {
  const userId = req.user.id;

  const result = await db.query(
    "SELECT * FROM notes WHERE user_id = $1 ORDER BY created_at DESC",
    [userId]
  );

  res.json({ notes: result.rows });
});

//notes delete
app.delete("/api/notes/:id",isAuthenticated, async (req, res) => {
  const noteId = req.params.id;
  const userId = req.user.id;

  const result = await db.query(
    `DELETE FROM notes
     WHERE id = $1 AND user_id = $2
     RETURNING *`,
    [noteId, userId]
  );

  if (result.rowCount === 0) {
    return res.status(404).json({ message: "Note not found" });
  }

  res.json({ message: "Note deleted" });
});


//rendering
app.use(express.static(frontendPath));
app.get("/",(req,res)=>{
    res.sendFile(path.join(frontendPath, "index.html"));
})

app.listen(port,()=>{
      console.log(`Server running at port ${port}`)
})