const bcrypt = require('bcryptjs');
const prisma = require('../../config/db');
const { generateToken } = require('../../utils/jwt');
const ApiResponse = require('../../utils/apiResponse');

const register = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return ApiResponse.error(res, 'Email already registered', 409);
    }

    // Hash password
    const salt = await bcrypt.genSalt(12);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await prisma.user.create({
      data: { email, password: hashedPassword },
    });

    return ApiResponse.success(
      res,
      { id: user.id, email: user.email, role: user.role },
      'User registered successfully',
      201
    );
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return ApiResponse.error(res, 'Invalid email or password', 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return ApiResponse.error(res, 'Invalid email or password', 401);
    }

    const token = generateToken({ userId: user.id, role: user.role });

    return ApiResponse.success(res, {
      token,
      user: { id: user.id, email: user.email, role: user.role },
    }, 'Login successful');
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res) => {
  const user = await prisma.user.findUnique({
    where: { id: req.user.userId },
    select: { id: true, email: true, role: true },
  });
  return ApiResponse.success(res, user, 'User profile');
};

module.exports = { register, login, getMe };