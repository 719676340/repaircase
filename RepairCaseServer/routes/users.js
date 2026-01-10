const router = require('koa-router')()
const path = require('path');
const fs = require('fs');
const crypto = require('crypto');

router.prefix('/admin')

function generateToken() {
  return crypto.randomBytes(32).toString('hex');
}

function verifyToken(ctx, token) {
  const db = ctx.db;
  return new Promise((resolve, reject) => {
    db.get(`
      SELECT t.*, u.username 
      FROM admin_tokens t
      JOIN users u ON t.user_id = u.user_id
      WHERE t.token = ? AND t.expires_at > datetime('now')
    `, [token], (err, row) => {
      if (err) {
        reject(err);
      } else if (row) {
        resolve(row);
      } else {
        resolve(null);
      }
    });
  });
}

function cleanExpiredTokens(ctx) {
  const db = ctx.db;
  db.run(`
    DELETE FROM admin_tokens 
    WHERE expires_at < datetime('now')
  `);
}

router.use(async (ctx, next) => {
  if (ctx.path === '/admin/login' || ctx.path === '/admin/verify' || ctx.path === '/admin/logout') {
    await next();
    return;
  }

  const authHeader = ctx.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    ctx.status = 401;
    ctx.body = {
      success: false,
      data: null,
      error: '未授权，请先登录'
    };
    return;
  }

  const token = authHeader.substring(7);
  const tokenData = await verifyToken(ctx, token);

  if (!tokenData) {
    ctx.status = 401;
    ctx.body = {
      success: false,
      data: null,
      error: 'Token无效或已过期'
    };
    return;
  }

  ctx.user = tokenData;
  await next();
});

router.post('/login', async (ctx) => {
  const db = ctx.db;
  const { username, password } = ctx.request.body;

  try {
    if (!username || !password) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }

    cleanExpiredTokens(ctx);

    const user = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE username = ? AND role = ?', [username, 'admin'], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });

    if (!user) {
      sendResponse(ctx, null, false, '用户名或密码错误', 401);
      return;
    }

    if (password !== 'admin123') {
      sendResponse(ctx, null, false, '密码错误', 401);
      return;
    }

    const token = generateToken();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();

    await new Promise((resolve, reject) => {
      db.run(`
        INSERT INTO admin_tokens (token, user_id, expires_at) 
        VALUES (?, ?, ?)
      `, [token, user.user_id, expiresAt], function (err) {
        if (err) reject(err);
        else resolve();
      });
    });
    
    sendResponse(ctx, { token });
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

router.get('/verify', async (ctx) => {
  try {
    const authHeader = ctx.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      sendResponse(ctx, {
        valid: false,
        user: null
      });
      return;
    }
    
    const tokenData = await verifyToken(ctx, authHeader.substring(7));
    
    if (tokenData) {
      sendResponse(ctx, {
        valid: true,
        user: {
          username: tokenData.username
        }
      });
    } else {
      sendResponse(ctx, {
        valid: false,
        user: null
      });
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

router.post('/logout', async (ctx) => {
  const db = ctx.db;
  
  try {
    const authHeader = ctx.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      sendResponse(ctx, null, false, '缺少授权头', 400);
      return;
    }
    
    const token = authHeader.substring(7);
    await new Promise((resolve, reject) => {
      db.run(`
        DELETE FROM admin_tokens 
        WHERE token = ?
      `, [token], function (err) {
        if (err) reject(err);
        else resolve();
      });
    });

    sendResponse(ctx, { message: '登出成功' });
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

/**
 * 管理系统API接口
 * 实现所有表的增删改查功能
 */

// 统一的响应格式处理函数
function sendResponse(ctx, data, success = true, error = null, status = 200) {
  ctx.status = status;
  ctx.body = {
    success,
    data,
    error
  };
}

// 1. 用户管理
// 查询用户列表
router.get('/users', async (ctx) => {
  const db = ctx.db;
  try {
    const users = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM users', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    sendResponse(ctx, users);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 查询单个用户
router.get('/users/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const user = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE user_id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
    if (user) {
      sendResponse(ctx, user);
    } else {
      sendResponse(ctx, null, false, '用户不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 添加用户
router.post('/users', async (ctx) => {
  const db = ctx.db;
  const { username, role } = ctx.request.body;
  try {
    // 参数验证
    if (!username || !role) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO users (username, role) VALUES (?, ?)',
        [username, role],
        function (err) {
          if (err) reject(err);
          else resolve({ user_id: this.lastID });
        }
      );
    });
    sendResponse(ctx, result);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 更新用户
router.put('/users/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  const { username, role } = ctx.request.body;
  try {
    // 参数验证
    if (!username || !role) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        'UPDATE users SET username = ?, role = ? WHERE user_id = ?',
        [username, role, id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '用户不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 删除用户
router.delete('/users/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const result = await new Promise((resolve, reject) => {
      db.run(
        'DELETE FROM users WHERE user_id = ?',
        [id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '用户不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 2. 机台型号管理
// 查询机台型号列表
router.get('/machine-models', async (ctx) => {
  const db = ctx.db;
  try {
    const machineModels = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM machine_models', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    sendResponse(ctx, machineModels);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 查询单个机台型号
router.get('/machine-models/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const machineModel = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM machine_models WHERE model_id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
    if (machineModel) {
      sendResponse(ctx, machineModel);
    } else {
      sendResponse(ctx, null, false, '机台型号不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 添加机台型号
router.post('/machine-models', async (ctx) => {
  const db = ctx.db;
  const { category, model_name } = ctx.request.body;
  try {
    // 参数验证
    if (!category || !model_name) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO machine_models (category, model_name) VALUES (?, ?)',
        [category, model_name],
        function (err) {
          if (err) reject(err);
          else resolve({ model_id: this.lastID });
        }
      );
    });
    sendResponse(ctx, result);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 更新机台型号
router.put('/machine-models/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  const { category, model_name } = ctx.request.body;
  try {
    // 参数验证
    if (!category || !model_name) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        'UPDATE machine_models SET category = ?, model_name = ? WHERE model_id = ?',
        [category, model_name, id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '机台型号不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 删除机台型号
router.delete('/machine-models/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const result = await new Promise((resolve, reject) => {
      db.run(
        'DELETE FROM machine_models WHERE model_id = ?',
        [id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '机台型号不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 3. 产品牌号管理
// 查询产品牌号列表
router.get('/product-brands', async (ctx) => {
  const db = ctx.db;
  try {
    const productBrands = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM product_brands', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    sendResponse(ctx, productBrands);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 查询单个产品牌号
router.get('/product-brands/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const productBrand = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM product_brands WHERE brand_id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
    if (productBrand) {
      sendResponse(ctx, productBrand);
    } else {
      sendResponse(ctx, null, false, '产品牌号不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 添加产品牌号
router.post('/product-brands', async (ctx) => {
  const db = ctx.db;
  const { brand_name } = ctx.request.body;
  try {
    // 参数验证
    if (!brand_name) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO product_brands (brand_name) VALUES (?)',
        [brand_name],
        function (err) {
          if (err) reject(err);
          else resolve({ brand_id: this.lastID });
        }
      );
    });
    sendResponse(ctx, result);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 更新产品牌号
router.put('/product-brands/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  const { brand_name } = ctx.request.body;
  try {
    // 参数验证
    if (!brand_name) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        'UPDATE product_brands SET brand_name = ? WHERE brand_id = ?',
        [brand_name, id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '产品牌号不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 删除产品牌号
router.delete('/product-brands/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const result = await new Promise((resolve, reject) => {
      db.run(
        'DELETE FROM product_brands WHERE brand_id = ?',
        [id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '产品牌号不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 4. 缺陷特征管理
// 查询缺陷特征列表
router.get('/defect-categories', async (ctx) => {
  const db = ctx.db;
  try {
    const defectCategories = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM defect_categories', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    sendResponse(ctx, defectCategories);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 查询单个缺陷特征
router.get('/defect-categories/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const defectCategory = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM defect_categories WHERE defect_id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
    if (defectCategory) {
      sendResponse(ctx, defectCategory);
    } else {
      sendResponse(ctx, null, false, '缺陷特征不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 添加缺陷特征
router.post('/defect-categories', async (ctx) => {
  const db = ctx.db;
  const { category, product_part, defect_name } = ctx.request.body;
  try {
    // 参数验证
    if (!category || !product_part || !defect_name) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO defect_categories (category, product_part, defect_name) VALUES (?, ?, ?)',
        [category, product_part, defect_name],
        function (err) {
          if (err) reject(err);
          else resolve({ defect_id: this.lastID });
        }
      );
    });
    sendResponse(ctx, result);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 更新缺陷特征
router.put('/defect-categories/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  const { category, product_part, defect_name } = ctx.request.body;
  try {
    // 参数验证
    if (!category || !product_part || !defect_name) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        'UPDATE defect_categories SET category = ?, product_part = ?, defect_name = ? WHERE defect_id = ?',
        [category, product_part, defect_name, id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '缺陷特征不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 删除缺陷特征
router.delete('/defect-categories/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const result = await new Promise((resolve, reject) => {
      db.run(
        'DELETE FROM defect_categories WHERE defect_id = ?',
        [id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '缺陷特征不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 5. 维修案例管理
// 查询维修案例列表
router.get('/repair-cases', async (ctx) => {
  const db = ctx.db;
  try {
    const repairCases = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM repair_cases WHERE deleted_at IS NULL', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    sendResponse(ctx, repairCases);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 查询单个维修案例
router.get('/repair-cases/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const repairCase = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM repair_cases WHERE case_id = ? AND deleted_at IS NULL', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
    if (repairCase) {
      sendResponse(ctx, repairCase);
    } else {
      sendResponse(ctx, null, false, '维修案例不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 添加维修案例
router.post('/repair-cases', async (ctx) => {
  const db = ctx.db;
  const {
    username, machine_category, model_name, machine_number, title,
    defect_description, failure_cause, solution, preventive_measures,
    cause_type, product_brand, model_file_name, face_name, position
  } = ctx.request.body;
  try {
    // 参数验证
    if (!username || !machine_category || !model_name || !machine_number || !title || !defect_description) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO repair_cases (
          username, machine_category, model_name, machine_number, title,
          defect_description, failure_cause, solution, preventive_measures,
          cause_type, product_brand, model_file_name, face_name, position
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          username, machine_category, model_name, machine_number, title,
          defect_description, failure_cause, solution, preventive_measures,
          cause_type, product_brand, model_file_name, face_name, position
        ],
        function (err) {
          if (err) reject(err);
          else resolve({ case_id: this.lastID });
        }
      );
    });
    sendResponse(ctx, result);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 更新维修案例
router.put('/repair-cases/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  const {
    username, machine_category, model_name, machine_number, title,
    defect_description, failure_cause, solution, preventive_measures,
    cause_type, product_brand, model_file_name, face_name, position
  } = ctx.request.body;
  try {
    // 参数验证
    if (!username || !machine_category || !model_name || !machine_number || !title || !defect_description) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        `UPDATE repair_cases SET
          username = ?, machine_category = ?, model_name = ?, machine_number = ?, title = ?,
          defect_description = ?, failure_cause = ?, solution = ?, preventive_measures = ?,
          cause_type = ?, product_brand = ?, model_file_name = ?, face_name = ?, position = ?, updated_at = CURRENT_TIMESTAMP
        WHERE case_id = ? AND deleted_at IS NULL`,
        [
          username, machine_category, model_name, machine_number, title,
          defect_description, failure_cause, solution, preventive_measures,
          cause_type, product_brand, model_file_name, face_name, position, id
        ],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '维修案例不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 删除维修案例
router.delete('/repair-cases/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const result = await new Promise((resolve, reject) => {
      db.run(
        'UPDATE repair_cases SET deleted_at = CURRENT_TIMESTAMP WHERE case_id = ? AND deleted_at IS NULL',
        [id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '维修案例不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 6. 缺陷图片管理
// 查询缺陷图片列表
router.get('/defect-images', async (ctx) => {
  const db = ctx.db;
  try {
    const defectImages = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM defect_images', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    sendResponse(ctx, defectImages);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 查询单个缺陷图片
router.get('/defect-images/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const defectImage = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM defect_images WHERE image_id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
    if (defectImage) {
      sendResponse(ctx, defectImage);
    } else {
      sendResponse(ctx, null, false, '缺陷图片不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 添加缺陷图片
router.post('/defect-images', async (ctx) => {
  const db = ctx.db;
  const { case_id, file_path, is_main, position_marker_id } = ctx.request.body;
  try {
    // 参数验证
    if (!case_id || !file_path) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO defect_images (case_id, file_path, is_main, position_marker_id) VALUES (?, ?, ?, ?)',
        [case_id, file_path, is_main || 0, position_marker_id || null],
        function (err) {
          if (err) reject(err);
          else resolve({ image_id: this.lastID });
        }
      );
    });
    sendResponse(ctx, result);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 更新缺陷图片
router.put('/defect-images/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  const { case_id, file_path, is_main, position_marker_id } = ctx.request.body;
  try {
    // 参数验证
    if (!case_id || !file_path) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        'UPDATE defect_images SET case_id = ?, file_path = ?, is_main = ?, position_marker_id = ? WHERE image_id = ?',
        [case_id, file_path, is_main || 0, position_marker_id || null, id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '缺陷图片不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 删除缺陷图片
router.delete('/defect-images/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const result = await new Promise((resolve, reject) => {
      db.run(
        'DELETE FROM defect_images WHERE image_id = ?',
        [id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '缺陷图片不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 7. 案例修改记录管理
// 查询案例修改记录列表
router.get('/modifications', async (ctx) => {
  const db = ctx.db;
  try {
    const modifications = await new Promise((resolve, reject) => {
      db.all('SELECT * FROM case_modifications ORDER BY modified_at DESC', (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });
    sendResponse(ctx, modifications);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 查询单个案例修改记录
router.get('/modifications/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const modification = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM case_modifications WHERE modification_id = ?', [id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });
    if (modification) {
      sendResponse(ctx, modification);
    } else {
      sendResponse(ctx, null, false, '修改记录不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 添加案例修改记录
router.post('/modifications', async (ctx) => {
  const db = ctx.db;
  const { case_id, field_name, old_value, new_value, modified_by } = ctx.request.body;
  try {
    // 参数验证
    if (!case_id || !field_name || !modified_by) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        'INSERT INTO case_modifications (case_id, field_name, old_value, new_value, modified_by) VALUES (?, ?, ?, ?, ?)',
        [case_id, field_name, old_value || null, new_value || null, modified_by],
        function (err) {
          if (err) reject(err);
          else resolve({ modification_id: this.lastID });
        }
      );
    });
    sendResponse(ctx, result);
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 更新案例修改记录
router.put('/modifications/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  const { case_id, field_name, old_value, new_value, modified_by } = ctx.request.body;
  try {
    // 参数验证
    if (!case_id || !field_name || !modified_by) {
      sendResponse(ctx, null, false, '缺少必要参数', 400);
      return;
    }
    
    const result = await new Promise((resolve, reject) => {
      db.run(
        'UPDATE case_modifications SET case_id = ?, field_name = ?, old_value = ?, new_value = ?, modified_by = ? WHERE modification_id = ?',
        [case_id, field_name, old_value || null, new_value || null, modified_by, id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '修改记录不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

// 删除案例修改记录
router.delete('/modifications/:id', async (ctx) => {
  const db = ctx.db;
  const { id } = ctx.params;
  try {
    const result = await new Promise((resolve, reject) => {
      db.run(
        'DELETE FROM case_modifications WHERE modification_id = ?',
        [id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });
    if (result.changes > 0) {
      sendResponse(ctx, result);
    } else {
      sendResponse(ctx, null, false, '修改记录不存在', 404);
    }
  } catch (err) {
    sendResponse(ctx, null, false, err.message, 500);
  }
});

module.exports = router
