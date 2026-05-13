import express, { NextFunction, Request, Response } from "express";
import dotenv from "dotenv";
import path from "path";
import { Pool } from "pg";
import fs from "fs";

const app = express();
const port = 5000;

dotenv.config({ path: path.join(process.cwd(), ".env") });

const pool = new Pool({
  connectionString: process.env.CONNECTION_STRING,
  connectionTimeoutMillis: 15000,
  idleTimeoutMillis: 30000,
  ssl: {
    rejectUnauthorized: false,
  },
});

// table creation if not exist
const initDB = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS users(
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(100) UNIQUE NOT NULL,
      age INT,
      phone VARCHAR(15),
      address TEXT,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    )
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS todos(
      id SERIAL PRIMARY KEY,
      user_id INT REFERENCES users(id),
      title VARCHAR(100) NOT NULL,
      description TEXT,
      completed BOOLEAN DEFAULT false,
      due_date DATE,
      created_at TIMESTAMP DEFAULT NOW(),
      updated_at TIMESTAMP DEFAULT NOW()
    )
  `);
};

initDB();

app.use(express.json());

// logger middleware
const logger = (req: Request, res: Response, next: NextFunction) => {
  const data = `[${new Date().toISOString()}] -> ${req.method} -> ${req.url}\n`;
  fs.appendFileSync("log.txt", data);
  next();
};

// users crud operations
app.get("/", logger, (req: Request, res: Response) => {
  res.send("Hello Apurbo !");
});

app.post("/", logger, (req: Request, res: Response) => {
  console.log(req.body);
  res.status(201).json({
    sucess: true,
    message: "post request sucessful",
  });
});

// post user
app.post("/user", async (req: Request, res: Response) => {
  try {
    const { name, email } = req.body;
    const result = await pool.query(
      `INSERT INTO users(name,email) VALUES($1,$2) RETURNING *`,
      [name, email],
    );
    res.status(201).json({
      sucess: true,
      message: "post request sucessful",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "post request unsucessful",
      error: error.message,
    });
  }
});

// get user list
app.get("/user", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`SELECT * FROM users`);
    if (result.rows.length === 0) {
      res.status(500).json({
        sucess: false,
        message: "No user found",
        data: [],
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "users found..!",
        data: result.rows,
      });
    }
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "get request unsucessful",
      error: error.message,
    });
  }
});

// get single user
app.get("/user/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`SELECT * FROM users WHERE id=$1`, [
      req.params.id,
    ]);
    if (result.rows.length === 0) {
      res.status(404).json({
        sucess: false,
        message: "No user found",
        data: {},
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "users found..!",
        data: result.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "get request unsucessful",
      error: error.message,
    });
  }
});

// put user
app.put("/user/:id", async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    const result = await pool.query(
      `UPDATE users SET name=$1 WHERE id=$2 RETURNING *`,
      [name, req.params.id],
    );
    if (result.rows.length === 0) {
      res.status(404).json({
        sucess: false,
        message: "No user found",
        data: {},
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "users updated successfully..!",
        data: result.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "Update unsucessful",
      error: error.message,
    });
  }
});

// delete user
app.delete("/user/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`DELETE FROM users WHERE id=$1`, [
      req.params.id,
    ]);
    if (result.rowCount === 0) {
      res.status(404).json({
        sucess: false,
        message: "No user found",
        data: {},
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "users deleted..!",
        data: result.rows,
      });
    }
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "Delete request unsucessful",
      error: error.message,
    });
  }
});

// todos crud operations

// create todo task
app.post("/todos", async (req: Request, res: Response) => {
  try {
    const { user_id, title } = req.body;
    const result = await pool.query(
      `INSERT INTO todos(user_id,title) VALUES($1,$2) RETURNING *`,
      [user_id, title],
    );
    res.status(201).json({
      sucess: true,
      message: "post request sucessful",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "todo creation failed",
      error: error.message,
    });
  }
});

//get tasks
app.get("/todos", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`SELECT * FROM todos`);
    res.status(200).json({
      sucess: true,
      message: "get request successful",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "get request failed",
      error: error.message,
    });
  }
});

//get single task
app.get("/todos/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`SELECT * FROM todos WHERE id=$1`, [
      req.params.id,
    ]);
    if (result.rows.length === 0) {
      res.status(404).json({
        sucess: false,
        message: "No todo found",
        data: result.rows,
      });
    }
    res.status(200).json({
      sucess: true,
      message: "get request successful",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "get request failed",
      error: error.message,
    });
  }
});

// update todo
app.put("/todos/:id", async (req: Request, res: Response) => {
  try {
    const { title } = req.body;
    const result = await pool.query(
      `UPDATE todos SET title=$1 WHERE id=$2 RETURNING *`,
      [title, req.params.id],
    );
    if (result.rows.length === 0) {
      res.status(404).json({
        sucess: false,
        message: "No todo found",
        data: {},
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "todos updated successfully..!",
        data: result.rows[0],
      });
    }
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "get request failed",
      error: error.message,
    });
  }
});

// delete todo
app.delete("/todos/:id", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`DELETE FROM todos WHERE id=$1`, [
      req.params.id,
    ]);
    if (result.rowCount === 0) {
      res.status(404).json({
        sucess: false,
        message: "No todo found",
        data: {},
      });
    } else {
      res.status(200).json({
        sucess: true,
        message: "todos deleted successfully..!",
        data: result.rows,
      });
    }
  } catch (error: any) {
    res.status(500).json({
      sucess: false,
      message: "get request failed",
      error: error.message,
    });
  }
});

// unknown route
app.use((req: Request, res: Response) => {
  res.status(404).json({
    sucess: false,
    message: "No such url exists",
    path: req.url,
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
