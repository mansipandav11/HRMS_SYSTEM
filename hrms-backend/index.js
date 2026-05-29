const express = require("express");
const cors = require("cors");
const { Pool } = require("pg");

const app = express();

app.use(cors());
app.use(express.json());

/* =======================
   DB CONNECTION
======================= */
const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "hrms",
  password: "m2408",
  port: 5432,
});

/* =======================
   TEST
======================= */
app.get("/", (req, res) => {
  res.send("HRMS Server Running");
});

/* =======================
   LOGIN API (ONLY ONE)
======================= */
app.post("/login", async (req, res) => {

  const { email, password } = req.body;

  try {

    const result = await pool.query(
      "SELECT * FROM users WHERE email=$1 AND password=$2",
      [email, password]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: "Invalid login" });
    }

    const user = result.rows[0];

    res.json({
      user: {
        id: user.id,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   EMPLOYEES
======================= */
app.get("/employees", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM employees ORDER BY id ASC");
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/employees", async (req, res) => {
  const { name, email, department } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO employees(name,email,department) VALUES($1,$2,$3) RETURNING *",
      [name, email, department]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.put("/employees/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email, department } = req.body;

  try {
    const result = await pool.query(
      "UPDATE employees SET name=$1,email=$2,department=$3 WHERE id=$4 RETURNING *",
      [name, email, department, id]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/employees/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM employees WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   ATTENDANCE (ADMIN)
======================= */
app.get("/attendance", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT attendance.id,
             attendance.employee_id,
             employees.name,
             attendance.date,
             attendance.status
      FROM attendance
      LEFT JOIN employees
      ON attendance.employee_id = employees.id
      ORDER BY attendance.id ASC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/attendance", async (req, res) => {
  const { employee_id, date, status } = req.body;

  try {
    const result = await pool.query(
      "INSERT INTO attendance(employee_id,date,status) VALUES($1,$2,$3) RETURNING *",
      [employee_id, date, status]
    );

    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.delete("/attendance/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM attendance WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   EMPLOYEE ATTENDANCE (READ ONLY)
======================= */
app.get("/employee/attendance/:id", async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT id, date, status FROM attendance WHERE employee_id=$1 ORDER BY id DESC",
      [req.params.id]
    );

    res.json(result.rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

/* =======================
   PAYROLL (ADMIN)
======================= */
app.get("/payroll", async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT payroll.id,
             payroll.employee_id,
             employees.name,
             payroll.basic_salary,
             payroll.bonus,
             payroll.total_salary
      FROM payroll
      LEFT JOIN employees
      ON payroll.employee_id = employees.id
      ORDER BY payroll.id ASC
    `);

    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post("/payroll", async (req, res) => {

  const { employee_id, basic_salary, bonus } = req.body;

  const total_salary =
    Number(basic_salary) + Number(bonus || 0);

  try {

    const result = await pool.query(
      `INSERT INTO payroll
      (employee_id,basic_salary,bonus,total_salary)
      VALUES($1,$2,$3,$4)
      RETURNING *`,
      [employee_id, basic_salary, bonus, total_salary]
    );

    res.json(result.rows[0]);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

app.delete("/payroll/:id", async (req, res) => {
  try {
    await pool.query("DELETE FROM payroll WHERE id=$1", [req.params.id]);
    res.json({ message: "Deleted Successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

/* =======================
   EMPLOYEE PAYROLL (READ ONLY)
======================= */
app.get("/employee/payroll/:id", async (req, res) => {

  try {

    const result = await pool.query(
      "SELECT id, basic_salary, bonus FROM payroll WHERE employee_id=$1",
      [req.params.id]
    );

    res.json(result.rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

/* =======================
   DASHBOARD
======================= */
app.get("/dashboard/employees-count", async (req, res) => {
  const result = await pool.query("SELECT COUNT(*) FROM employees");
  res.json({ total: result.rows[0].count });
});

app.get("/dashboard/total-salary", async (req, res) => {
  const result = await pool.query("SELECT SUM(total_salary) FROM payroll");
  res.json({ total: result.rows[0].sum || 0 });
});

app.get("/dashboard/present-today", async (req, res) => {
  const result = await pool.query(
    "SELECT COUNT(*) FROM attendance WHERE status='Present'"
  );
  res.json({ total: result.rows[0].count });
});

/* =======================
   SERVER (ONLY ONE)
======================= */
app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});

app.get("/employee/attendance/:id", async (req, res) => {

  const { id } = req.params;

  try {

    const result = await pool.query(
      `SELECT id, employee_id, date, status
       FROM attendance
       WHERE employee_id = $1
       ORDER BY id DESC`,
      [id]
    );

    res.json(result.rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});

app.get("/employee/payroll/:id", async (req, res) => {

  const { id } = req.params;

  try {

    const result = await pool.query(
      `SELECT id, employee_id, basic_salary, bonus
       FROM payroll
       WHERE employee_id = $1`,
      [id]
    );

    res.json(result.rows);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }

});