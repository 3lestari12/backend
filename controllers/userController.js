const { User } = require('../models');
const puppeteer = require('puppeteer');

const fs = require('fs');
const path = require('path');

const logoPath = path.resolve(__dirname, '../public/images/logo.jpg');
const logoBase64 = fs.readFileSync(logoPath, { encoding: 'base64' });

// Create new user
exports.createUser = async (req, res) => {
  try {
    const { name, nopegawai, password, email, phone, image, dept, jabatan } = req.body;

    const user = await User.create({
      name,
      nopegawai,
      password,
      email,
      phone,
      image,
      dept,
      jabatan
    });

    res.status(201).json({ message: 'User created successfully', user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create user' });
  }
};

// Get all users
// exports.getUsers = async (req, res) => {
//   try {
//     const users = await User.findAll();
//     res.json(users);
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to fetch users' });
//   }
// };
exports.getUsers = async (req, res) => {
  try {
    let { page, limit } = req.query;
    page = parseInt(page) || 1;  // default halaman 1
    limit = parseInt(limit) || 10; // default 10 user per halaman

    const offset = (page - 1) * limit;

    const { count, rows } = await User.findAndCountAll({
      limit,
      offset,
      order: [['createdAt', 'DESC']]
    });

    res.json({
      data: rows,
      pagination: {
        total: count,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        perPage: limit
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single user by ID
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
};

// Update user
exports.updateUser = async (req, res) => {
  try {
    const { name, nopegawai, password, email, phone, image, dept, jabatan } = req.body;
    const user = await User.findByPk(req.params.id);

    if (!user) return res.status(404).json({ error: 'User not found' });

    await user.update({
      name,
      nopegawai,
      password, // akan otomatis di-hash oleh hook beforeUpdate
      email,
      phone,
      image,
      dept,
      jabatan
    });

    res.json({ message: 'User updated successfully', user });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to update user' });
  }
};

// Delete user
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByPk(req.params.id);

    if (!user) return res.status(404).json({ error: 'User not found' });

    await user.destroy();
    res.json({ message: 'User deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
};
