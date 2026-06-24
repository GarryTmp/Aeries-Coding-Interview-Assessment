# Aeries Coding Interview Assessment

TypeScript 全栈开发岗位技术评估。

## 目录结构

```
A/          - Task A: Python 算法题
B/          - Task B: Python 算法题
C/          - Task C: API 集成问答 (Markdown)
frontend/   - Frontend Task: 电商商品详情页
```

---

## Task A — Mystic Waves

**运行方式：**

```bash
python3 A/mystic_waves.py
```

输入格式：第一行为测试用例数 `t`，接下来 `t` 行每行包含两个整数 `x` 和 `n`。

**假设：**
- 输入符合题目规定的格式
- 结果直接输出到 stdout

---

## Task B — CargoCraft Fleet

**运行方式：**

```bash
python3 B/cargocraft_fleet.py
```

输入格式：第一行为测试用例数 `t`，接下来 `t` 行每行包含一个整数 `n`（总轮子数）。

**假设：**
- 每辆小车 4 个轮子，每辆大车 6 个轮子
- 若无法组成恰好 n 个轮子，输出 -1
- 使用 gcd(4, 6) = 2 推导：n 为奇数或 n = 2 时无解

---

## Task C — Xero Accounting API Q&A

Markdown 文档，直接阅读：

```bash
cat C/xero_api_answers.md
```

基于 [Xero Accounting API 官方文档](https://developer.xero.com/documentation/api/accounting/overview) 完成。

---

## Frontend Task — E-commerce Product Detail Page

（构建中，详见 `frontend/` 目录下的 README）

---

## 技术建议说明

- Task A & B 使用 Python 3 标准库，无外部依赖
- Task C 为纯文档
- Frontend 使用 React + TypeScript + Vite
