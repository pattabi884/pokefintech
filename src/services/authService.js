const prisma = require('../../prismaClient');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

function generateAccessToken(id, role) {
  return jwt.sign({ id, role }, process.env.JWT_SECRET, { expiresIn: '15m' });
}

function generateRefreshToken(id, role) {
  return jwt.sign({ id, role }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
}

// REGISTER
async function register({ name, email, password, role }) {
  const existingTrainer = await prisma.trainer.findUnique({ where: { email } });
  const existingProfessor = await prisma.professor.findUnique({ where: { email } });

  if (existingTrainer || existingProfessor) {
    throw new Error("Email already in use");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  if (role === "trainer") {
    return prisma.trainer.create({
      data: { name, email, password: hashedPassword }
    });
  }

  if (role === "professor") {
    return prisma.professor.create({
      data: { name, email, password: hashedPassword }
    });
  }

  throw new Error("Invalid role");
}

// LOGIN
async function login({ email, password, role }) {
  let user;

  if (role === "trainer") {
    user = await prisma.trainer.findUnique({ where: { email } });
  } else if (role === "professor") {
    user = await prisma.professor.findUnique({ where: { email } });
  }

  if (!user) throw new Error("User not found");

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) throw new Error("Invalid credentials");

  const accessToken = generateAccessToken(user.id, role);
  const refreshToken = generateRefreshToken(user.id, role);

  if (role === "trainer") {
    await prisma.trainer.update({
      where: { id: user.id },
      data: { refreshToken }
    });
  }

  if (role === "professor") {
    await prisma.professor.update({
      where: { id: user.id },
      data: { refreshToken }
    });
  }

  return { accessToken, refreshToken };
}

// REFRESH TOKEN
async function refresh({ refreshToken, role }) {
  let user;

  if (role === "trainer") {
    user = await prisma.trainer.findFirst({ where: { refreshToken } });
  } else if (role === "professor") {
    user = await prisma.professor.findFirst({ where: { refreshToken } });
  }

  if (!user) throw new Error("Invalid refresh token");

  const payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);

  const newAccessToken = generateAccessToken(payload.id, payload.role);
  const newRefreshToken = generateRefreshToken(payload.id, payload.role);

  if (role === "trainer") {
    await prisma.trainer.update({
      where: { id: user.id },
      data: { refreshToken: newRefreshToken }
    });
  }

  if (role === "professor") {
    await prisma.professor.update({
      where: { id: user.id },
      data: { refreshToken: newRefreshToken }
    });
  }

  return { accessToken: newAccessToken, refreshToken: newRefreshToken };
}

module.exports = {
  register,
  login,
  refresh
};
