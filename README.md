# NestJS ACL Permission System Demo

这是一个基于 NestJS 实现的 ACL（Access Control List，访问控制列表）权限管理系统 Demo。演示了如何通过用户关联权限的方式，配合 Redis 缓存来实现高效的接口访问控制。

## ✨ 特性

- **用户认证**：基于 `express-session` 的 Session 认证机制。
- **权限控制**：基于 ACL 模型，用户与权限多对多关联。
- **高性能鉴权**：使用 Redis 缓存用户权限列表，减少数据库查询频率。
- **守卫机制**：
  - `LoginGuard`: 验证用户登录状态。
  - `PermissionGuard`: 验证用户是否拥有访问特定接口的权限。

## 🛠 技术栈

- **框架**: [NestJS](https://nestjs.com/)
- **数据库**: MySQL 8.0 (使用 TypeORM)
- **缓存**: Redis
- **Session**: express-session

## 📂 项目结构

- `src/user`: 用户模块，包含用户和权限的实体定义（`User`, `Permission`）及登录逻辑。
- `src/redis`: Redis 模块，封装了 Redis 操作。
- `src/aaa` & `src/bbb`: 测试用的业务模块，用于演示权限控制。
- `src/login.guard.ts`: 登录守卫。
- `src/permission.guard.ts`: 权限守卫，负责检查 Redis 或数据库中的用户权限。

## 🚀 快速开始

### 1. 环境准备

确保本地已安装并启动以下服务：

- Node.js (推荐 v18+)
- MySQL (默认连接本地 3306 端口)
- Redis (默认连接本地 6379 端口)

### 2. 数据库配置

项目目前使用硬编码配置（仅作演示），请确保 MySQL 中存在数据库 `acl_test`，或在 `src/app.module.ts` 中修改数据库连接配置：

```typescript
// src/app.module.ts
TypeOrmModule.forRoot({
  type: 'mysql',
  host: 'localhost',
  port: 3306,
  username: 'root', // 修改为你的数据库用户名
  password: 'guang', // 修改为你的数据库密码
  database: 'acl_test',
  synchronize: true, // 自动同步表结构
  // ...
});
```

### 3. 安装依赖

```bash
pnpm install
```

### 4. 启动项目

```bash
# 开发模式
pnpm run start:dev
```

## 📖 使用说明

### 权限控制原理

1.  **定义权限**：在 Controller 方法上使用 `@SetMetadata` 定义所需的权限标识。

    ```typescript
    @Get()
    @UseGuards(LoginGuard, PermissionGuard)
    @SetMetadata('permission', 'query_aaa') // 需要 'query_aaa' 权限
    findAll() { ... }
    ```

2.  **鉴权流程** (`PermissionGuard`)：
    - 检查用户是否登录。
    - 从 Redis 读取用户权限列表 (`user_{username}_permissions`)。
    - 如果 Redis 中不存在，查询数据库，将权限存入 Redis（过期时间 30 分钟）。
    - 比对用户拥有的权限与接口要求的权限。
    - 匹配成功放行，否则抛出 403 异常。

### 接口测试

建议使用 Postman 或 API 工具进行测试：

1.  **初始化数据**：直接操作数据库或通过 User 接口创建用户和权限，并建立关联。
2.  **登录**：调用登录接口建立 Session。
3.  **访问受保护资源**：尝试访问 `/aaa` 接口，验证权限控制是否生效。

## 📝 License

[MIT licensed](LICENSE).
