# 公式默写

React 19 + Vite 的高数公式训练应用。用户通过用户名和密码登录，刷题进度保存在 Supabase。

## 本地运行

1. 复制 `.env.example` 为 `.env.local`。
2. 填写 Supabase 项目 URL 和 publishable key。
3. 在 Supabase SQL Editor 中执行 `supabase/migrations` 下的迁移，或通过项目的迁移流程应用。
4. 在 Authentication → Sign In / Providers → Email 中：
   - 启用 Email + Password；
   - 关闭 Confirm Email；
   - 将最小密码长度设为 8。
5. 在 Data API 设置中确认 `public` schema 已暴露。
6. 运行 `npm run dev`。

生产构建使用 `npm run build`，输出位于 `dist/`。

## Cloudflare Pages

- Pages 项目名：`formula`
- 构建命令：`npm run build`
- 输出目录：`dist`
- 生产分支：`main`
- Node.js：22（见 `.nvmrc`）

生产 Supabase URL 和 publishable key 作为浏览器公开配置内置于
`src/supabase.js`，因此 Git 集成构建不依赖 Pages 环境变量。`.env.local`
仍可覆盖它们用于本地或预览环境。任何 secret/service-role key 都不得写入
前端、Pages 变量或仓库。

## 账号约束

- 用户名会执行 NFKC 规范化并转成小写，仅允许 3–20 位英文、数字和下划线。
- 内部认证标识为 `<username>@users.formula.invalid`，不会向用户展示或发送邮件。
- 不提供邮箱验证、密码找回、用户名修改或站内管理后台。
- 管理员通过 Supabase Authentication → Users 管理账号。

## 安全模型

- 前端只使用 publishable key，不得使用 secret/service-role key。
- `practice_days` 启用 RLS，用户只能访问 `auth.uid()` 对应的数据。
- `practice_question_results` 以用户、日期和题目为唯一键保存逐题结果，
  正确率按唯一题目计算，重复提交不会重复计数。
- 写入通过 `record_practice_result` 原子 RPC 完成；函数为 `SECURITY INVOKER`。
- 旧的 `formula-recall-history-v1` 本地进度会被删除，不会上传。
