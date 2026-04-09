const jwt = require('jsonwebtoken');

exports.login = async (req, res) => {
  const { username, password } = req.body;

  // Dummy user (replace with DB later)
  if (username === 'admin' && password === '1234') {
    const token = jwt.sign({ id: 1, role: 'Admin' }, process.env.JWT_SECRET);
    return res.json({ token });
  }

  res.status(401).send('Invalid credentials');
};
