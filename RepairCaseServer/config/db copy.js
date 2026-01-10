// config/db.js
// ===============================
// SQLite3 数据库初始化与表结构管理模块
// ===============================
// 本模块负责：
// 1. 提供initDB函数，主动调用时检查数据库文件并初始化表结构
// 2. 提供getDB函数，获取已初始化的数据库实例
// 3. 不在模块内自动执行任何操作，需主程序主动调用initDB
//
// 如需扩展表结构或修改字段，只需调整 createTables 函数中的 SQL 语句

const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

// 数据库文件路径
const DB_PATH = path.resolve(__dirname, '../database.sqlite');

// 内部db实例，initDB后可用
let db = null;

/**
 * 主动调用此函数进行数据库初始化和表结构检查
 * @returns {sqlite3.Database} 数据库实例
 */
function initDB() {
  // 检查数据库文件是否存在
  const dbFileExists = fs.existsSync(DB_PATH);

  // 创建数据库连接（如果文件不存在会自动创建）
  db = new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
      console.error('数据库连接失败:', err.message);
    } else {
      console.log('已连接到SQLite数据库:', DB_PATH);
      enableForeignKeys();
      if (!dbFileExists) {
        // 首次创建数据库时，初始化所有表结构
        console.log('数据库文件不存在，正在初始化表结构...');
        createTables();
      } else {
        // 可选：检查表结构是否完整
        checkTables();
      }
    }
  });
  return db;
}

// 获取数据库实例（需在initDB后调用）
function getDB() {
  if (!db) {
    throw new Error('请先调用initDB()初始化数据库！');
  }
  return db;
}

// 启用外键约束，保证数据一致性
function enableForeignKeys() {
  db.run('PRAGMA foreign_keys = ON;');
}

// 初始化所有表结构（如有变动只需修改此处）
function createTables() {
  db.serialize(() => {
    // 用户表：存储账号和角色
    db.run(`CREATE TABLE IF NOT EXISTS users (
      user_id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      role TEXT NOT NULL CHECK(role IN ('admin', 'super_admin', 'user'))
    );`);

    // 机台种类表：设备分类
    db.run(`CREATE TABLE IF NOT EXISTS machine_categories (
      category_id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );`);

    // 机台型号表：所有可能的设备型号
    db.run(`CREATE TABLE IF NOT EXISTS machine_models (
      model_id INTEGER PRIMARY KEY AUTOINCREMENT,
      category_id INTEGER NOT NULL,
      model_name TEXT NOT NULL UNIQUE,
      FOREIGN KEY (category_id) REFERENCES machine_categories(category_id)
    );`);

    // 维修案例主表
    db.run(`CREATE TABLE IF NOT EXISTS repair_cases (
      case_id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL,           -- 提交人员用户名
      machine_category_id INTEGER NOT NULL, -- 机型种类
      model_id INTEGER NOT NULL,         -- 机型号
      machine_number INTEGER NOT NULL,   -- 机台号
      title TEXT NOT NULL,               -- 案例标题
      defect_description TEXT NOT NULL,  -- 产品缺陷
      failure_cause TEXT,                -- 故障原因
      solution TEXT,                     -- 解决方法
      position TEXT,                     -- threejs 3D建模位置数据（JSON字符串）
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      deleted_at DATETIME,
      -- FOREIGN KEY (user_id) REFERENCES users(user_id), // 移除user_id外键
      FOREIGN KEY (machine_category_id) REFERENCES machine_categories(category_id),
      FOREIGN KEY (model_id) REFERENCES machine_models(model_id)
    );`);

    // 位置标记表：烟包六面体坐标
    db.run(`CREATE TABLE IF NOT EXISTS position_markers (
      marker_id INTEGER PRIMARY KEY AUTOINCREMENT,
      case_id INTEGER NOT NULL,
      face INTEGER NOT NULL CHECK(face BETWEEN 1 AND 6),  -- 1-6表示烟包六个面
      coordinates TEXT NOT NULL,  -- JSON格式坐标
      is_2d BOOLEAN DEFAULT 0,    -- 0=3D坐标, 1=2D坐标
      FOREIGN KEY (case_id) REFERENCES repair_cases(case_id)
    );`);

    // 产品缺陷图片表（针对案例的产品缺陷）
    db.run(`CREATE TABLE IF NOT EXISTS defect_images (
      image_id INTEGER PRIMARY KEY AUTOINCREMENT,
      case_id INTEGER NOT NULL,          -- 关联维修案例
      file_path TEXT NOT NULL,
      is_main BOOLEAN DEFAULT 0,        -- 是否为主图（每个案例只能有一张主图）
      position_marker_id INTEGER,        -- 关联3D位置标记
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      -- UNIQUE (case_id, is_main)  -- SQLite不支持WHERE子句，唯一性约束用索引实现
      FOREIGN KEY (case_id) REFERENCES repair_cases(case_id),
      FOREIGN KEY (position_marker_id) REFERENCES position_markers(marker_id)
    );`);

    // 创建唯一主图索引（每个案例只能有一张主图）
    db.run(`CREATE UNIQUE INDEX IF NOT EXISTS idx_defect_images_main
      ON defect_images(case_id)
      WHERE is_main = 1;
    `);

    // 维修情况图片表（维修过程和结果）
    db.run(`CREATE TABLE IF NOT EXISTS repair_images (
      image_id INTEGER PRIMARY KEY AUTOINCREMENT,
      case_id INTEGER NOT NULL,          -- 关联维修案例
      file_path TEXT NOT NULL,
      description TEXT,                  -- 维修步骤描述
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (case_id) REFERENCES repair_cases(case_id)
    );`);

    // 案例评论表
    db.run(`CREATE TABLE IF NOT EXISTS case_comments (
      comment_id INTEGER PRIMARY KEY AUTOINCREMENT,
      case_id INTEGER NOT NULL,
      user_id INTEGER NOT NULL,
      content TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      deleted_at DATETIME,
      FOREIGN KEY (case_id) REFERENCES repair_cases(case_id),
      FOREIGN KEY (user_id) REFERENCES users(user_id)
    );`);

    // 评论图片表（评论中的附加图片）
    db.run(`CREATE TABLE IF NOT EXISTS comment_images (
      image_id INTEGER PRIMARY KEY AUTOINCREMENT,
      comment_id INTEGER NOT NULL,       -- 关联评论
      file_path TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (comment_id) REFERENCES case_comments(comment_id)
    );`);

    // 产品缺陷特征表：存储不同机台种类的产品缺陷特征
    db.run(`CREATE TABLE IF NOT EXISTS defect_categories (
      defect_id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,      -- 关联机台种类
      product_part TEXT NOT NULL,        -- 产品外观种类（如：小盒、条盒、烟支等）
      defect_name TEXT NOT NULL,         -- 缺陷名称
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );`);

    // 机台模型类型表：存储不同机台种类对应的产品部件和模型维度
    db.run(`CREATE TABLE IF NOT EXISTS machine_model_types (
      type_id INTEGER PRIMARY KEY AUTOINCREMENT,
      category TEXT NOT NULL,      -- 关联机台种类
      product_part TEXT NOT NULL,        -- 产品部件（如：小盒、条盒、烟支等）
      dimension_type TEXT NOT NULL CHECK(dimension_type IN ('2D', '3D')), -- 模型维度
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );`);

    // === 初始化数据 ===
    // 1. 初始化超级管理员用户
    db.run(`INSERT OR IGNORE INTO users (username, role) VALUES ('08205', 'super_admin');`);

    // 2. 初始化机台种类
    const categories = ['卷接', '包装', '成型', '发射', '装箱'];
    categories.forEach(name => {
      db.run(`INSERT OR IGNORE INTO machine_categories (name) VALUES (?);`, [name]);
    });

    // 3. 初始化机台型号（需先查找类别id）
    // 卷接型号
    db.get(`SELECT category_id FROM machine_categories WHERE name = ?`, ['卷接'], (err, row) => {
      if (row) {
        const models = ['PT70', 'JZ116A', 'JZ116B', 'JZ118'];
        models.forEach(model => {
          db.run(`INSERT OR IGNORE INTO machine_models (category_id, model_name) VALUES (?, ?)`, [row.category_id, model]);
        });
      }
    });
    // 包装型号
    db.get(`SELECT category_id FROM machine_categories WHERE name = ?`, ['包装'], (err, row) => {
      if (row) {
        const models = ['GDX1', 'GDX2', 'ZB416', 'H1000'];
        models.forEach(model => {
          db.run(`INSERT OR IGNORE INTO machine_models (category_id, model_name) VALUES (?, ?)`, [row.category_id, model]);
        });
      }
    });

    // 4. 初始化机台模型类型数据
    // 包装机型号类型
    db.get(`SELECT COUNT(*) as count FROM machine_model_types`, (err, row) => {
      if (row && row.count === 0) {
        const modelTypes = [
          ['包装', '小盒', '2D'],
          ['包装', '小盒', '3D'],
          ['包装', '条盒', '2D'],
          ['卷接', '烟支', '2D']
        ];
        modelTypes.forEach(([category, part, dimension]) => {
          db.run(`INSERT INTO machine_model_types (category, product_part, dimension_type) 
            VALUES (?, ?, ?)`, [category, part, dimension]);
        });
      }
    });

    // 5. 初始化产品缺陷特征数据
    db.get(`SELECT COUNT(*) as count FROM defect_categories`, (err, row) => {
      if (row && row.count === 0) {
        // 包装机台缺陷特征
        const packagingDefects = [
          ['包装', '小盒', '擦伤'],
          ['包装', '小盒', '月牙印'],
          ['卷接', '烟支', '水松纸长短']
        ];
        packagingDefects.forEach(([category, productPart, defectName]) => {
          db.run(`INSERT INTO defect_categories (category, product_part, defect_name) 
            VALUES (?, ?, ?)`, [category, productPart, defectName]);
        });
      }
    });
    console.log('所有表结构已初始化，初始数据已写入。');
  });
}

// 检查所有表是否存在（可扩展为更严格的结构校验）
function checkTables() {
  const tables = [
    'users',
    'machine_categories',
    'machine_models',
    'repair_cases',
    'position_markers',
    'defect_images',
    'repair_images',
    'case_comments',
    'comment_images',
    'defect_categories',
    'machine_model_types'
  ];
  tables.forEach(table => {
    db.get(`SELECT name FROM sqlite_master WHERE type='table' AND name=?`, [table], (err, row) => {
      if (err) {
        console.error(`检查表 ${table} 失败:`, err.message);
      } else if (!row) {
        console.warn(`表 ${table} 不存在，将自动创建...`);
        createTables(); // 若有表不存在则重新建表（可根据需要优化为只建缺失表）
      }
    });
  });
}

// 导出模块API
module.exports = {
  initDB,
  getDB
};