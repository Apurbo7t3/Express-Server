import { pool } from "../../config/db";
import bcrypt from "bcryptjs";

const getUser = async () => {
  const result = await pool.query(`SELECT * FROM users`);
  return result;
};

const createUser = async (payload: Record<string, any>) => {
  const { name, email, role, password } = payload;
  const hassedPass = await bcrypt.hash(password as string, 10);
  return await pool.query(
    `INSERT INTO users(name,email,role,password) VALUES($1,$2,$3,$4) RETURNING *`,
    [name, email, role, hassedPass],
  );
};

const getSingleUser = async (id: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE id=$1`, [id]);
  return result;
};

const updateUser = async (name: string, id: string) => {
  const result = await pool.query(
    `UPDATE users SET name=$1 WHERE id=$2 RETURNING *`,
    [name, id],
  );
  return result;
};

const deleteUser = async (id: string) => {
  const result = await pool.query(`DELETE FROM users WHERE id=$1`, [id]);
  return result;
};

export const userServices = {
  getUser,
  createUser,
  getSingleUser,
  updateUser,
  deleteUser,
};
