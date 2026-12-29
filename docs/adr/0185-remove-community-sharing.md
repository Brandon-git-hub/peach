# ADR-0185：本分支移除社区分享、种子贡献与研究参与

- 状态：已采纳
- 日期：2026-12-29
- 修订：[ADR-0109](0109-opt-in-diagnostics-and-population-research.md)（群体研究部分移除，技术诊断保留）、[ADR-0112](0112-complete-library-sharing.md)、[ADR-0113](0113-population-library-projection.md)、[ADR-0157](0157-diagnostic-instances-and-research-receipts.md)（研究回执移除）、[ADR-0173](0173-public-metadata-contributions.md)、[ADR-0175](0175-community-sharing-participation.md)
- 关系：适用于个人分支，上游决定不受影响

## 背景

这份分支只供一人使用，也不向上游接收端交付数据。分享服务带来常驻后台线程、定期容量扫描和一整套设置界面，没有使用者。

## 决策

**一、不向外发送馆藏、偏好或公开资料。** 移除馆藏与偏好研究、公开资料贡献、研究参与状态，以及对应的维护者归档脚本和 `PEACH_LIBRARY_SENTRY_DSN`。

**二、移除容量日聚合。** `capacity-history.json` 只供研究回传使用，不再记录。容量保护照常工作。

**三、保留随版本分发的资料包。** `resources/seed/` 下的两份包照常在本机加载；`metadata.json` 不再有生成流程。

**四、版本统计与错误诊断不变。**

## 被否决的方案

- 保留代码、只让开关默认关闭：后台服务和依赖面不变。
- 升级时删除旧的授权与回执文件：没有代码读取它们，留在本机无影响。

## 后果

已有的 `state/library-sharing*.json`、`state/research-participation.json`、`state/capacity-history.json` 不再读写。账本不迁移。
