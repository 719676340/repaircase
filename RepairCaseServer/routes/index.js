const router = require('koa-router')()
const path = require('path');
const fs = require('fs');
const { promisify } = require('util');
const multer = require('@koa/multer');

// 配置文件上传
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, '../public/uploads');
    // 确保上传目录存在
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    // 生成文件名：时间戳 + 随机数 + 原始扩展名
    const ext = path.extname(file.originalname);
    cb(null, `${Date.now()}-${Math.round(Math.random() * 1E9)}${ext}`);
  }
});

const upload = multer({ storage: storage });

router.get('/', async (ctx, next) => {
  await ctx.render('index', {
    title: 'Hello Koa 2!'
  })
})

// 新增维修案例接口（支持图片上传）
router.post('/api/repair-case', upload.fields([
  { name: 'images', maxCount: 10 },
  { name: 'repairImages', maxCount: 10 }
]), async (ctx) => {
  const db = ctx.db;
  const files = ctx.files; // 上传的文件
  const body = ctx.request.body; // 表单数据

  try {
    // 开始事务
    await new Promise((resolve, reject) => {
      db.run('BEGIN TRANSACTION', (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // 1. 插入维修案例基本信息
    const caseId = await new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO repair_cases (
          username,
          machine_category,
          model_name,
          machine_number,
          title,
          defect_description,
          failure_cause,
          solution,
          preventive_measures,
          cause_type,
          product_brand,
          model_file_name,
          face_name
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          '08205', // 默认用户名，实际应该从session获取
          body.type,
          body.model,
          body.machine,
          body.defect, // 使用缺陷名称作为标题
          body.defect,
          body.reason,
          body.solution,
          body.preventiveMeasures,
          body.causeType,
          body.productBrand,
          body.modelCategory,
          body.faceNumber?.toString()
        ],
        function (err) {
          if (err) reject(err);
          else resolve(this.lastID);
        }
      );
    });

    // 2. 保存产品缺陷图片
    if (files.images && files.images.length > 0) {
      for (let i = 0; i < files.images.length; i++) {
        const file = files.images[i];
        const relativePath = path.relative(path.join(__dirname, '../public'), file.path);
        
        await new Promise((resolve, reject) => {
          db.run(
            `INSERT INTO defect_images (
              case_id,
              file_path,
              is_main
            ) VALUES (?, ?, ?)`,
            [
              caseId,
              relativePath.replace(/\\/g, '/'), // 确保路径分隔符统一
              i === 0 ? 1 : 0 // 第一张图片设为主图
            ],
            (err) => {
              if (err) reject(err);
              else resolve();
            }
          );
        });
      }
    }

    // 3. 保存维修情况图片
    if (files.repairImages && files.repairImages.length > 0) {
      for (const file of files.repairImages) {
        const relativePath = path.relative(path.join(__dirname, '../public'), file.path);
        
        await new Promise((resolve, reject) => {
          db.run(
            `INSERT INTO repair_images (
              case_id,
              file_path
            ) VALUES (?, ?)`,
            [
              caseId,
              relativePath.replace(/\\/g, '/') // 确保路径分隔符统一
            ],
            (err) => {
              if (err) reject(err);
              else resolve();
            }
          );
        });
      }
    }

    // 提交事务
    await new Promise((resolve, reject) => {
      db.run('COMMIT', (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    ctx.body = {
      success: true,
      data: {
        case_id: caseId
      }
    };

  } catch (err) {
    // 回滚事务
    await new Promise((resolve) => {
      db.run('ROLLBACK', resolve);
    });

    // 删除已上传的文件
    if (files) {
      const allFiles = [...(files.images || []), ...(files.repairImages || [])];
      for (const file of allFiles) {
        if (file.path && fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      }
    }

    ctx.status = 500;
    ctx.body = {
      success: false,
      error: err.message
    };
  }
});

// 修改维修案例接口
router.post('/api/repair-case/update', upload.fields([
  { name: 'images', maxCount: 10 },
  { name: 'repairImages', maxCount: 10 }
]), async (ctx) => {
  const db = ctx.db;
  const files = ctx.files; // 上传的文件
  const body = ctx.request.body; // 表单数据

  try {
    // 参数验证
    if (!body.case_id) {
      ctx.status = 400;
      ctx.body = { success: false, error: '缺少案例ID' };
      return;
    }

    // 开始事务
    await new Promise((resolve, reject) => {
      db.run('BEGIN TRANSACTION', (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // 获取原案例数据，用于记录修改历史
    const originalCase = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM repair_cases WHERE case_id = ?', [body.case_id], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });

    // 1. 更新案例基本信息
    await new Promise((resolve, reject) => {
      console.log(body);
      db.run(
        `UPDATE repair_cases SET
          machine_category = ?,
          model_name = ?,
          machine_number = ?,
          title = ?,
          defect_description = ?,
          failure_cause = ?,
          solution = ?,
          preventive_measures = ?,
          cause_type = ?,
          product_brand = ?,
          model_file_name = ?,
          face_name = ?,
          updated_at = CURRENT_TIMESTAMP
        WHERE case_id = ?`,
        [
          body.type,
          body.model,
          body.machine,
          body.defect, // 使用缺陷名称作为标题
          body.defect,
          body.reason,
          body.solution,
          body.preventiveMeasures,
          body.causeType,
          body.productBrand,
          body.modelCategory,
          body.faceNumber?.toString(),
          body.case_id
        ],
        function (err) {
          if (err) reject(err);
          else resolve();
        }
      );
    });

    // 2. 记录修改历史
    // 定义需要监控的字段映射关系
    const fieldMappings = [
      { dbField: 'machine_category', displayName: '机型种类', bodyField: 'type' },
      { dbField: 'model_name', displayName: '机型号', bodyField: 'model' },
      { dbField: 'machine_number', displayName: '机台号', bodyField: 'machine', needNumber: true },
      { dbField: 'title', displayName: '案例标题', bodyField: 'defect' },
      { dbField: 'defect_description', displayName: '产品缺陷', bodyField: 'defect' },
      { dbField: 'failure_cause', displayName: '故障原因', bodyField: 'reason' },
      { dbField: 'solution', displayName: '解决方法', bodyField: 'solution' },
      { dbField: 'preventive_measures', displayName: '预防措施', bodyField: 'preventiveMeasures' },
      { dbField: 'cause_type', displayName: '造成原因', bodyField: 'causeType' },
      { dbField: 'product_brand', displayName: '产品牌号', bodyField: 'productBrand' },
      { dbField: 'model_file_name', displayName: '3D模型文件名称', bodyField: 'modelCategory' },
      { dbField: 'face_name', displayName: '选中的面的名称', bodyField: 'faceNumber', needToString: true }
    ];

    // 遍历字段，比较并记录修改
    for (const mapping of fieldMappings) {
      let oldValue = originalCase[mapping.dbField];
      let newValue = body[mapping.bodyField];
      
      // 处理需要转换为数字的字段
      if (mapping.needNumber && newValue !== undefined) {
        newValue = parseInt(newValue, 10);
        // 确保oldValue也是数字类型
        oldValue = parseInt(oldValue, 10);
      }
      
      // 处理需要转换为字符串的字段
      if (mapping.needToString && newValue !== undefined) {
        newValue = newValue.toString();
        // 确保oldValue也是字符串类型
        oldValue = oldValue !== null && oldValue !== undefined ? oldValue.toString() : null;
      }
      
      // 比较值是否发生变化，使用严格相等运算符
      if (oldValue !== newValue) {
        
        await new Promise((resolve, reject) => {
          db.run(
            `INSERT INTO case_modifications (
              case_id, field_name, old_value, new_value, modified_by
            ) VALUES (?, ?, ?, ?, ?)`,
            [
              body.case_id,
              mapping.displayName,
              oldValue,
              newValue,
              '08205' // 默认用户名，实际应从session获取
            ],
            (err) => {
              if (err) reject(err);
              else resolve();
            }
          );
        });
      }
    }

    // 2. 如果有新的产品缺陷图片，添加到数据库
    if (files.images && files.images.length > 0) {
      // 先删除旧的图片
      const oldImages = await new Promise((resolve, reject) => {
        db.all(
          `SELECT file_path FROM defect_images WHERE case_id = ?`,
          [body.case_id],
          (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
          }
        );
      });

      // 删除旧的文件
      for (const img of oldImages) {
        const fullPath = path.join(__dirname, '../public', img.file_path);
        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath);
        }
      }

      // 删除旧的数据库记录
      await new Promise((resolve, reject) => {
        db.run(
          `DELETE FROM defect_images WHERE case_id = ?`,
          [body.case_id],
          (err) => {
            if (err) reject(err);
            else resolve();
          }
        );
      });

      // 添加新图片
      for (let i = 0; i < files.images.length; i++) {
        const file = files.images[i];
        const relativePath = path.relative(path.join(__dirname, '../public'), file.path);
        
        await new Promise((resolve, reject) => {
          db.run(
            `INSERT INTO defect_images (
              case_id,
              file_path,
              is_main
            ) VALUES (?, ?, ?)`,
            [
              body.case_id,
              relativePath.replace(/\\/g, '/'),
              i === 0 ? 1 : 0 // 第一张图片设为主图
            ],
            (err) => {
              if (err) reject(err);
              else resolve();
            }
          );
        });
      }
    }

    // 3. 如果有新的维修情况图片，添加到数据库
    if (files.repairImages && files.repairImages.length > 0) {
      // 先删除旧的图片
      const oldImages = await new Promise((resolve, reject) => {
        db.all(
          `SELECT file_path FROM repair_images WHERE case_id = ?`,
          [body.case_id],
          (err, rows) => {
            if (err) reject(err);
            else resolve(rows);
          }
        );
      });

      // 删除旧的文件
      for (const img of oldImages) {
        const fullPath = path.join(__dirname, '../public', img.file_path);
        if (fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath);
        }
      }

      // 删除旧的数据库记录
      await new Promise((resolve, reject) => {
        db.run(
          `DELETE FROM repair_images WHERE case_id = ?`,
          [body.case_id],
          (err) => {
            if (err) reject(err);
            else resolve();
          }
        );
      });

      // 添加新图片
      for (const file of files.repairImages) {
        const relativePath = path.relative(path.join(__dirname, '../public'), file.path);
        
        await new Promise((resolve, reject) => {
          db.run(
            `INSERT INTO repair_images (
              case_id,
              file_path
            ) VALUES (?, ?)`,
            [
              body.case_id,
              relativePath.replace(/\\/g, '/')
            ],
            (err) => {
              if (err) reject(err);
              else resolve();
            }
          );
        });
      }
    }

    // 提交事务
    await new Promise((resolve, reject) => {
      db.run('COMMIT', (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    ctx.body = {
      success: true,
      data: {
        case_id: body.case_id
      }
    };

  } catch (err) {
    // 回滚事务
    await new Promise((resolve) => {
      db.run('ROLLBACK', resolve);
    });

    // 删除已上传的文件
    if (files) {
      const allFiles = [...(files.images || []), ...(files.repairImages || [])];
      for (const file of allFiles) {
        if (file.path && fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
      }
    }

    ctx.status = 500;
    ctx.body = {
      success: false,
      error: err.message
    };
  }
});

// 查询机台种类接口（sqlite3异步写法）
router.get('/machine_categories', async (ctx) => {
  const db = ctx.db;
  await new Promise((resolve) => {
    db.all('SELECT category_id, name FROM machine_categories', (err, rows) => {
      if (err) {
        ctx.status = 500;
        ctx.body = { error: err.message };
      } else {
        console.log('查询结果:', rows);
        ctx.body = { success: true, data: rows };
      }
      resolve();
    });
  });
});

// 查询机台型号接口
router.get('/machine-models', async (ctx) => {
  const db = ctx.db;
  await new Promise((resolve) => {
    db.all('SELECT model_id, category, model_name FROM machine_models', (err, rows) => {
      if (err) {
        ctx.status = 500;
        ctx.body = { error: err.message };
      } else {
        ctx.body = { success: true, data: rows };
      }
      resolve();
    });
  });
});

// 获取产品缺陷名称接口
router.post('/defect-names', async (ctx) => {
  const db = ctx.db;
  const { category } = ctx.request.body;

  // 参数校验
  if (!category || !['卷接', '包装'].includes(category)) {
    ctx.status = 400;
    ctx.body = { error: '请提供有效的机台种类（卷接/包装）' };
    return;
  }

  try {
    // 从repair_cases和defect_categories两个表中获取缺陷信息
    const defects = await new Promise((resolve, reject) => {
      const sql = `
        SELECT DISTINCT 
          ? as category,
          defect_description as defect_name,
          1 as weight
        FROM repair_cases rc 
        WHERE rc.machine_category = ?
        AND rc.deleted_at IS NULL
        UNION
        SELECT DISTINCT 
          category,
          defect_name,
          10 as weight
        FROM defect_categories 
        WHERE category = ?
      `;

      db.all(sql, [category, category, category], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });

    ctx.body = {
      success: true,
      data: defects
    };
  } catch (err) {
    ctx.status = 500;
    ctx.body = { error: err.message };
  }
});

// 获取所有产品缺陷名称接口
router.get('/defect-names-all', async (ctx) => {
  const db = ctx.db;

  try {
    // 从repair_cases和defect_categories两个表中获取缺陷信息
    const defects = await new Promise((resolve, reject) => {
      const sql = `
        SELECT DISTINCT 
          category,
          defect_name,
          product_part,
          10 as weight
        FROM defect_categories 
      `;

      db.all(sql, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });

    ctx.body = {
      success: true,
      data: defects
    };
  } catch (err) {
    ctx.status = 500;
    ctx.body = { error: err.message };
  }
});

// 获取缺陷信息接口
router.post('/defects', async (ctx) => {
  const db = ctx.db;
  const {
    modelType,        // 机型种类（包装/卷接）
    defectName,       // 缺陷名称
    faceNumber,       // 面号
    modelCategory,    // 模型类别
    filterMachine,    // 机台号
    product_brand,     // 产品牌号
    title,           // 案例标题（模糊查询）
    page = 1,        // 分页参数
    pageSize = 10    // 每页数量
  } = ctx.request.body;

  try {
    let conditions = ['rc.deleted_at IS NULL'];
    let params = [];
    let countParams = [];

    // 构建查询条件
    if (modelType) {
      conditions.push('rc.machine_category = ?');
      params.push(modelType);
      countParams.push(modelType);
    }

    if (defectName) {
      conditions.push('rc.defect_description = ?');
      params.push(defectName);
      countParams.push(defectName);
    }

    if (faceNumber) {
      conditions.push('rc.face_name = ?');
      params.push(faceNumber.toString());
      countParams.push(faceNumber.toString());
    }

    if (modelCategory) {
      if (Array.isArray(modelCategory)) {
        // 如果是数组，使用IN子句
        const placeholders = modelCategory.map(() => '?').join(', ');
        conditions.push(`rc.model_file_name IN (${placeholders})`);
        params.push(...modelCategory);
        countParams.push(...modelCategory);
      } else {
        // 如果是字符串，使用等号匹配
        conditions.push('rc.model_file_name = ?');
        params.push(modelCategory);
        countParams.push(modelCategory);
      }
    }

    if (filterMachine) {
      conditions.push('rc.machine_number = ?');
      params.push(filterMachine);
      countParams.push(filterMachine);
    }

    // 产品牌号搜索
    if (product_brand) {
      conditions.push('rc.product_brand = ?');
      params.push(product_brand);
      countParams.push(product_brand);
    }

    // 关键词搜索（在多个字段中查找）
    if (title) {
      conditions.push(`(
        rc.title LIKE ? OR 
        rc.defect_description LIKE ? OR 
        rc.failure_cause LIKE ? OR 
        rc.solution LIKE ? OR
        rc.product_brand LIKE ?
      )`);
      const searchParam = `%${title}%`;
      params.push(searchParam, searchParam, searchParam, searchParam, searchParam);
      countParams.push(searchParam, searchParam, searchParam, searchParam, searchParam);
    }

    // 构建WHERE子句
    const whereClause = conditions.length > 0 
      ? 'WHERE ' + conditions.join(' AND ')
      : '';

    // 获取总记录数
    const totalCount = await new Promise((resolve, reject) => {
      const countSql = `
        SELECT COUNT(*) as total
        FROM repair_cases rc
        ${whereClause}
      `;
      db.get(countSql, countParams, (err, row) => {
        if (err) reject(err);
        else resolve(row.total);
      });
    });

    // 计算分页参数
    const offset = (page - 1) * pageSize;

    // 主查询SQL（包含分页）
    console.log('Executing query with params:', params); // 添加日志
    const sql = `
      SELECT 
        rc.*,
        (
          SELECT file_path 
          FROM defect_images 
          WHERE case_id = rc.case_id AND is_main = 1 
          LIMIT 1
        ) as main_image_path
      FROM repair_cases rc
      ${whereClause}
      ORDER BY rc.created_at DESC
      LIMIT ${pageSize} OFFSET ${offset}
    `;
    console.log('SQL Query:', sql); // 添加日志

    // 执行分页查询
    const defects = await new Promise((resolve, reject) => {
      db.all(sql, params, (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });

    // 处理结果
    console.log('Raw defects:', defects); // 添加日志
    const processedDefects = defects.map(defect => {
      // 提取匹配的内容
      const matches = [];
      if (title) {
        const searchRegex = new RegExp(title, 'gi');
        
        if (defect.title && defect.title.match(searchRegex)) {
          matches.push({
            field: '案例标题',
            content: defect.title
          });
        }
        
        if (defect.defect_description && defect.defect_description.match(searchRegex)) {
          matches.push({
            field: '产品缺陷',
            content: defect.defect_description
          });
        }
        
        if (defect.failure_cause && defect.failure_cause.match(searchRegex)) {
          matches.push({
            field: '故障原因',
            content: defect.failure_cause
          });
        }
        
        if (defect.solution && defect.solution.match(searchRegex)) {
          matches.push({
            field: '解决方法',
            content: defect.solution
          });
        }
      }

      // 处理图片路径
      let imagePath = defect.main_image_path;
      if (imagePath && !imagePath.startsWith('/')) {
        imagePath = '/' + imagePath;
      }

      return {
        ...defect,
        main_image_path: imagePath,
        matches: matches
      };
    });

    ctx.body = {
      success: true,
      data: {
        total: totalCount,
        current_page: page,
        page_size: pageSize,
        total_pages: Math.ceil(totalCount / pageSize),
        items: processedDefects
      }
    };

  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      error: err.message
    };
  }
});

// 获取维修案例详情
router.post('/repair-case/detail', async (ctx) => {
  const db = ctx.db;
  const { case_id } = ctx.request.body;

  try {
    // 参数验证
    if (!case_id) {
      ctx.status = 400;
      ctx.body = {
        success: false,
        error: '缺少案例ID'
      };
      return;
    }

    // 1. 获取案例基本信息
    const caseInfo = await new Promise((resolve, reject) => {
      db.get(
        `SELECT * FROM repair_cases WHERE case_id = ? AND deleted_at IS NULL`,
        [case_id],
        (err, row) => {
          if (err) reject(err);
          else resolve(row);
        }
      );
    });

    if (!caseInfo) {
      ctx.status = 404;
      ctx.body = {
        success: false,
        error: '案例不存在'
      };
      return;
    }

    // 2. 获取产品缺陷图片
    const defectImages = await new Promise((resolve, reject) => {
      db.all(
        `SELECT 
          image_id,
          file_path,
          is_main,
          position_marker_id,
          created_at
        FROM defect_images 
        WHERE case_id = ?
        ORDER BY is_main DESC, created_at ASC`,
        [case_id],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });

    // 3. 获取维修情况图片
    const repairImages = await new Promise((resolve, reject) => {
      db.all(
        `SELECT 
          image_id,
          file_path,
          description,
          created_at
        FROM repair_images 
        WHERE case_id = ?
        ORDER BY created_at ASC`,
        [case_id],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });

    // 处理返回数据
    ctx.body = {
      success: true,
      data: {
        // 基本信息
        ...caseInfo,
        // 图片信息
        defect_images: defectImages.map(img => ({
          ...img,
          file_path: img.file_path.startsWith('/') ? img.file_path : '/' + img.file_path
        })),
        repair_images: repairImages.map(img => ({
          ...img,
          file_path: img.file_path.startsWith('/') ? img.file_path : '/' + img.file_path
        }))
      }
    };

  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      error: err.message
    };
  }
});

// 删除维修案例接口
router.post('/repair-case/delete', async (ctx) => {
  const db = ctx.db;
  const { case_id } = ctx.request.body;

  try {
    // 参数验证
    if (!case_id) {
      ctx.status = 400;
      ctx.body = { success: false, error: '缺少案例ID' };
      return;
    }

    // 开始事务
    await new Promise((resolve, reject) => {
      db.run('BEGIN TRANSACTION', (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // 1. 删除关联的评论图片（通过case_id关联）
    // 先获取该案例下的所有评论ID
    const comments = await new Promise((resolve, reject) => {
      db.all('SELECT comment_id FROM case_comments WHERE case_id = ?', [case_id], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });

    // 删除这些评论下的图片
    for (const comment of comments) {
      await new Promise((resolve, reject) => {
        db.run('DELETE FROM comment_images WHERE comment_id = ?', [comment.comment_id], (err) => {
          if (err) reject(err);
          else resolve();
        });
      });
    }

    // 2. 删除关联的评论
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM case_comments WHERE case_id = ?', [case_id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // 3. 删除关联的维修图片
    // 先获取图片路径，用于删除物理文件
    const repairImages = await new Promise((resolve, reject) => {
      db.all('SELECT file_path FROM repair_images WHERE case_id = ?', [case_id], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });

    // 删除物理文件
    for (const img of repairImages) {
      const fullPath = path.join(__dirname, '../public', img.file_path);
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
      }
    }

    // 删除数据库记录
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM repair_images WHERE case_id = ?', [case_id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // 4. 删除关联的缺陷图片
    // 先获取图片路径，用于删除物理文件
    const defectImages = await new Promise((resolve, reject) => {
      db.all('SELECT file_path FROM defect_images WHERE case_id = ?', [case_id], (err, rows) => {
        if (err) reject(err);
        else resolve(rows);
      });
    });

    // 删除物理文件
    for (const img of defectImages) {
      const fullPath = path.join(__dirname, '../public', img.file_path);
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
      }
    }

    // 删除数据库记录
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM defect_images WHERE case_id = ?', [case_id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // 5. 删除关联的位置标记
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM position_markers WHERE case_id = ?', [case_id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // 6. 删除关联的修改记录
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM case_modifications WHERE case_id = ?', [case_id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // 7. 删除案例主表记录
    await new Promise((resolve, reject) => {
      db.run('DELETE FROM repair_cases WHERE case_id = ?', [case_id], (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    // 提交事务
    await new Promise((resolve, reject) => {
      db.run('COMMIT', (err) => {
        if (err) reject(err);
        else resolve();
      });
    });

    ctx.body = {
      success: true,
      message: '案例删除成功'
    };

  } catch (err) {
    // 回滚事务
    await new Promise((resolve) => {
      db.run('ROLLBACK', resolve);
    });

    ctx.status = 500;
    ctx.body = {
      success: false,
      error: err.message
    };
  }
});

// 查询个人信息接口
router.post('/api/user/info', async (ctx) => {
  const db = ctx.db;
  const { username } = ctx.request.body;

  try {
    // 参数验证
    if (!username) {
      ctx.status = 400;
      ctx.body = { success: false, error: '缺少用户名' };
      return;
    }

    // 查询用户信息
    const userInfo = await new Promise((resolve, reject) => {
      db.get('SELECT * FROM users WHERE username = ?', [username], (err, row) => {
        if (err) reject(err);
        else resolve(row);
      });
    });

    if (!userInfo) {
      ctx.status = 404;
      ctx.body = { success: false, error: '用户不存在' };
      return;
    }

    ctx.body = {
      success: true,
      data: userInfo
    };

  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      error: err.message
    };
  }
});

// 查询案例修改记录接口
router.post('/api/repair-case/modifications', async (ctx) => {
  const db = ctx.db;
  const { case_id } = ctx.request.body;

  try {
    // 参数验证
    if (!case_id) {
      ctx.status = 400;
      ctx.body = { success: false, error: '缺少案例ID' };
      return;
    }

    // 查询修改记录，按时间倒序排列
    const modifications = await new Promise((resolve, reject) => {
      db.all(
        `SELECT * FROM case_modifications 
         WHERE case_id = ? 
         ORDER BY modified_at DESC`,
        [case_id],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });

    ctx.body = {
      success: true,
      data: modifications
    };

  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      error: err.message
    };
  }
});

// 获取产品牌号列表接口
router.get('/api/product-brands', async (ctx) => {
  const db = ctx.db;

  try {
    // 查询所有产品牌号，按品牌名称排序
    const productBrands = await new Promise((resolve, reject) => {
      db.all(
        `SELECT brand_id, brand_name 
         FROM product_brands 
         ORDER BY brand_name ASC`,
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows);
        }
      );
    });

    ctx.body = {
      success: true,
      data: productBrands
    };

  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      error: err.message
    };
  }
});

// 增加产品牌号接口
router.post('/api/product-brand/add', async (ctx) => {
  const db = ctx.db;
  const { brand_name } = ctx.request.body;

  try {
    // 参数验证
    if (!brand_name) {
      ctx.status = 400;
      ctx.body = { success: false, error: '缺少品牌名称' };
      return;
    }

    // 添加产品牌号
    const result = await new Promise((resolve, reject) => {
      db.run(
        `INSERT INTO product_brands (brand_name) VALUES (?)`,
        [brand_name],
        function (err) {
          if (err) reject(err);
          else resolve({ brand_id: this.lastID });
        }
      );
    });

    ctx.body = {
      success: true,
      data: result,
      message: '产品牌号添加成功'
    };

  } catch (err) {
    if (err.code === 'SQLITE_CONSTRAINT' && err.message.includes('UNIQUE')) {
      ctx.status = 400;
      ctx.body = { success: false, error: '品牌名称已存在' };
    } else {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: err.message
      };
    }
  }
});

// 修改产品牌号接口
router.post('/api/product-brand/update', async (ctx) => {
  const db = ctx.db;
  const { brand_id, brand_name } = ctx.request.body;

  try {
    // 参数验证
    if (!brand_id) {
      ctx.status = 400;
      ctx.body = { success: false, error: '缺少品牌ID' };
      return;
    }
    if (!brand_name) {
      ctx.status = 400;
      ctx.body = { success: false, error: '缺少品牌名称' };
      return;
    }

    // 修改产品牌号
    const result = await new Promise((resolve, reject) => {
      db.run(
        `UPDATE product_brands SET brand_name = ? WHERE brand_id = ?`,
        [brand_name, brand_id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });

    if (result.changes === 0) {
      ctx.status = 404;
      ctx.body = { success: false, error: '品牌不存在' };
      return;
    }

    ctx.body = {
      success: true,
      message: '产品牌号修改成功'
    };

  } catch (err) {
    if (err.code === 'SQLITE_CONSTRAINT' && err.message.includes('UNIQUE')) {
      ctx.status = 400;
      ctx.body = { success: false, error: '品牌名称已存在' };
    } else {
      ctx.status = 500;
      ctx.body = {
        success: false,
        error: err.message
      };
    }
  }
});

// 删除产品牌号接口
router.post('/api/product-brand/delete', async (ctx) => {
  const db = ctx.db;
  const { brand_id } = ctx.request.body;

  try {
    // 参数验证
    if (!brand_id) {
      ctx.status = 400;
      ctx.body = { success: false, error: '缺少品牌ID' };
      return;
    }

    // 删除产品牌号
    const result = await new Promise((resolve, reject) => {
      db.run(
        `DELETE FROM product_brands WHERE brand_id = ?`,
        [brand_id],
        function (err) {
          if (err) reject(err);
          else resolve({ changes: this.changes });
        }
      );
    });

    if (result.changes === 0) {
      ctx.status = 404;
      ctx.body = { success: false, error: '品牌不存在' };
      return;
    }

    ctx.body = {
      success: true,
      message: '产品牌号删除成功'
    };

  } catch (err) {
    ctx.status = 500;
    ctx.body = {
      success: false,
      error: err.message
    };
  }
});

module.exports = router
