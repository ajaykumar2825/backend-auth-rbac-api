const prisma = require('../../config/db');
const ApiResponse = require('../../utils/apiResponse');

// Get all tasks (user sees own, admin sees all)
const getTasks = async (req, res, next) => {
  try {
    const where = req.user.role === 'admin' ? {} : { userId: req.user.userId };
    const tasks = await prisma.task.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });
    return ApiResponse.success(res, tasks, 'Tasks fetched');
  } catch (error) {
    next(error);
  }
};

const getTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) {
      return ApiResponse.error(res, 'Task not found', 404);
    }
    // Check ownership unless admin
    if (req.user.role !== 'admin' && task.userId !== req.user.userId) {
      return ApiResponse.error(res, 'Forbidden', 403);
    }
    return ApiResponse.success(res, task, 'Task fetched');
  } catch (error) {
    next(error);
  }
};

const createTask = async (req, res, next) => {
  try {
    const { title, description, status } = req.body;
    const task = await prisma.task.create({
      data: {
        title,
        description: description || null,
        status: status || 'pending',
        userId: req.user.userId,
      },
    });
    return ApiResponse.success(res, task, 'Task created', 201);
  } catch (error) {
    next(error);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, description, status } = req.body;

    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) {
      return ApiResponse.error(res, 'Task not found', 404);
    }
    if (req.user.role !== 'admin' && task.userId !== req.user.userId) {
      return ApiResponse.error(res, 'Forbidden', 403);
    }

    const updated = await prisma.task.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(description !== undefined && { description }),
        ...(status && { status }),
      },
    });
    return ApiResponse.success(res, updated, 'Task updated');
  } catch (error) {
    next(error);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) {
      return ApiResponse.error(res, 'Task not found', 404);
    }
    if (req.user.role !== 'admin' && task.userId !== req.user.userId) {
      return ApiResponse.error(res, 'Forbidden', 403);
    }

    await prisma.task.delete({ where: { id } });
    return ApiResponse.success(res, null, 'Task deleted');
  } catch (error) {
    next(error);
  }
};

module.exports = { getTasks, getTask, createTask, updateTask, deleteTask };