# 资料包发布

这份文档写给维护者：怎样从自己的数据导出实体事实种子并随版本发布。资料包的格式与加载规则见[实体事实种子](../dev/SEED.md)；项目术语见[术语表](../dev/GLOSSARY.md)。

| 资料包 | 输入 | 命令 |
| --- | --- | --- |
| `resources/seed/entities.json` | 维护者已纠错的[账本](../dev/GLOSSARY.md)（只读） | `scripts/seed_pack.py export`、`validate` |

资料包随正常版本发布，没有单独的发布通道；发版流程见[发版](RELEASING.md)。

## 更新实体事实种子

1. 在[工作树](../dev/GLOSSARY.md)里完成资料采集与纠错。真实账本只作为只读导出来源，数据库文件不进仓库。
2. 导出：

   ```text
   python scripts/seed_pack.py export --db <已维护的账本> --version <新版本>
   ```

   - 显式给出 `--db` 和递增的 `--version`（例如 `2026-10-23.1`；不给时默认当天日期）。
   - 默认输出 `resources/seed/entities.json`。格式 2 的修订号自动递增，也可用 `--revision` 指定；累计撤销从现有输出文件继承。
   - 需要指定基准时用 `--previous`；已复核的精确撤销由 `--withdrawals` 提供。
3. 校验：`python scripts/seed_pack.py validate`。它只校验包，不打开账本。
4. 复核 Git 差异里的事实、来源、关系、资料与累计撤销，确认没有凭据、本机路径或刮削残片。
5. 把资料包与相关纠错一起测试、提交，经 PR 合入后随下一个版本发布。

私人备份用 `--out` 写到仓库外。公共种子与私人备份格式相同，分发目标由维护者明确选择；需要保密的私人备份可以另用私人密钥加密，加密不能代替发布授权。维护者接受收录的实体组合可能反映自己的馆藏，但这不授权发布用户账本、媒体、凭据或私人运行记录。

## 撤回

- 实体事实种子写错的事实，用 `--withdrawals` 记成累计撤销，见 [ADR-0106](../adr/0106-seed-correction-history-and-explicit-withdrawals.md)。
