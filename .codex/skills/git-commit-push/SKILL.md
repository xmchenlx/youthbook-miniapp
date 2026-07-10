# Git 提交与推送 Skill

用于在用户要求“提交代码 / git commit / 提交并 push / 帮我提交 / 发到远端”时，按固定安全流程完成 `commit + push`。核心原则：能安全提交就直接提交并推送；发现冲突或不可判断的混杂改动时，不提交冲突部分，并明确提示用户。

## 触发规则（命中即用）

用户出现以下任一语义时启用：

- “提交一下”、“commit 一下”、“git 提交”、“提交并推送”、“commit push”
- “把改动推上去”、“push 到远端”、“发到仓库”
- “生成提交”、“帮我提交这次修改”
- 完成代码修改后，用户要求收尾提交

## 总原则

1. 默认执行完整闭环：检查状态 → 只暂存安全变更 → 生成提交信息 → `git commit` → `git push`。
2. 不使用 `git add .`、`git add -A`、`git commit -a` 这种会把未知改动全带上的命令。
3. 不提交冲突文件、不提交含冲突标记的文件、不提交无法确认归属的用户改动。
4. 不做破坏性操作：禁止 `git reset --hard`、`git checkout -- <file>`、强制 push。
5. 如果 push 被远端拒绝（non-fast-forward、权限、hook、保护分支），不强推，直接提示原因和下一步建议。

## 标准流程

### 1. 先看仓库状态

执行：

```powershell
git status --porcelain=v1 -uall
git branch --show-current
git remote -v
```

如果当前目录不是 git 仓库，停止并提示用户。

### 2. 识别冲突

必须检查两类冲突：

```powershell
git diff --name-only --diff-filter=U
rg -n "^(<<<<<<<|=======|>>>>>>>)" <候选提交文件>
```

判定规则：

- `git diff --name-only --diff-filter=U` 有结果：仓库处于未合并冲突状态，**停止提交和 push**。列出冲突文件，提示用户先解决冲突。
- 文件中存在 `<<<<<<<` / `=======` / `>>>>>>>`：该文件视为未解决冲突文件，**不能暂存**。
- 如果只有部分文件有冲突标记，且仓库不是 unmerged 状态，可以暂存其它明确安全的文件；最终回复里必须列出被跳过的冲突文件。

### 3. 选择可提交文件

只暂存以下文件：

- 本次任务中 AI 明确修改或新建的文件
- 用户明确要求提交的文件
- 已确认不含冲突标记的文件

跳过以下文件：

- unmerged 文件
- 含冲突标记的文件
- 明显与本次任务无关的用户改动
- 运行构建/测试产生的日志、缓存、临时文件，除非用户明确要求

暂存时使用显式路径：

```powershell
git add -- path/to/file1 path/to/file2
```

路径包含空格时逐个显式引用。不要用通配符扩大范围。

### 4. 提交前校验

执行：

```powershell
git diff --cached --name-only
git diff --cached --check
```

如果暂存区为空：

- 有冲突或被跳过文件：不提交，提示“没有可安全提交的文件”，列出原因。
- 没有任何变更：提示“没有可提交内容”。

如果 `git diff --cached --check` 报 whitespace/error，停止提交并提示。

### 5. 生成提交信息

提交信息简洁、面向变更结果：

```text
类型: 摘要
```

常用类型：

- `feat`: 新功能
- `fix`: 修复
- `refactor`: 重构
- `docs`: 文档或 skill 更新
- `chore`: 构建、配置、维护
- `test`: 测试

示例：

```powershell
git commit -m "docs: add git commit push skill"
```

### 6. 推送

提交成功后直接 push：

```powershell
git push
```

如果当前分支没有 upstream：

```powershell
git push -u origin <当前分支>
```

如果 push 失败：

- 不要强推
- 不要自动 pull/rebase 合并冲突
- 汇报失败原因，提示用户需要先同步远端或授权下一步操作

## 冲突处理回复模板

发现冲突时最终回复必须包含：

```text
未提交冲突文件：
- path/to/conflicted-file

已提交并推送：
- path/to/safe-file

需要你处理：
先解决上述冲突文件后，我再继续提交剩余部分。
```

如果因为 unmerged 冲突导致无法提交任何内容：

```text
当前仓库存在未合并冲突，Git 不允许提交。没有执行 commit/push。

冲突文件：
- path/to/file

请先解决冲突并标记完成后，我再继续提交。
```

## 常见边界

- 如果用户只说“提交”，默认提交本次 AI 工作相关文件，不顺手提交整个工作区。
- 如果用户要求“全部提交”，仍要排除冲突文件、临时文件、明显敏感文件。
- 如果发现 `.env`、密钥、密码、token、证书等敏感内容，停止并提示，不提交。
- 如果用户同时要求提交多个独立改动，优先按逻辑分成多个 commit；但用户明确要一个 commit 时合并。
- 如果本次任务改动涉及子模块，先提示，不自动递归提交子模块。
