const { poolPromise } = require('../config/db');

exports.getEmployees = async (req, res) => {
  const pool = await poolPromise;
  const result = await pool.request().query('SELECT * FROM Employees');
  res.json(result.recordset);
};

exports.createEmployee = async (req, res) => {
  const { name, role } = req.body;
  const pool = await poolPromise;

  await pool.request()
    .input('name', name)
    .input('role', role)
    .query('INSERT INTO Employees (Name, Role) VALUES (@name, @role)');

  res.send('Employee Created');
};
