(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "44d9e51c-f2c0-410a-a880-e0feca11cb9e", e._sentryDebugIdIdentifier = "sentry-dbid-44d9e51c-f2c0-410a-a880-e0feca11cb9e");
	} catch {}
})();
import { AnimatedNumber as e, BackgroundIssues as t, Button as n, Chip as r, DataTableFooter as i, Disclosure as a, EmptyState as o, Gg as s, HN as c, IndexSearch as l, IssueRow as u, LinkButton as d, NameLink as f, Note as p, OV as m, ProcessingMode as h, QueryErrorNote as g, RUNNING_POLL_MS as _, TASKS_KEY as v, TRIGGER_LABELS as y, TaskIcon as b, TaskProgress as x, TaskStage as S, __toESM as C, activityKind as w, apiGet as T, busyProps as E, cardClass as D, codedText as O, confirmModal as k, controlTask as A, cx as ee, elapsedText as j, errorMessage as M, fetchTasks as te, fmtSize as ne, foldByKind as re, foldRoutine as ie, followupDetail as ae, followupTally as N, groupFollowups as oe, hasResultProblems as se, i2 as ce, interfaceLanguage as le, isActive as P, isRoutine as ue, latestOfKind as de, momentText as F, pollInterval as fe, problemDestination as pe, progressLabel as me, progressText as I, readableErrorHeadline as L, require_jsx_runtime as he, require_react as ge, runError as R, setTaskSpeed as _e, statusLabel as ve, summaryItems as ye, t as z, taskIssues as be, taskName as B, taskRunSectionsSkeleton as xe, taskSubject as V, uo as Se, useMutation as H, useMutationState as Ce, useQuery as U, useQueryClient as we, withBackoff as W } from "./peach-app.js";
import { CodeBlock as G } from "./peach-app.code-block-xC__8-Lk.js";
import { Page as Te } from "./peach-app.page-QAncjzM1.js";
import { ErrorDetails as Ee, ErrorExcerpt as De } from "./peach-app.error-excerpt-Ugft6I5o.js";
import { ActionSpinner as Oe } from "./peach-app.action-spinner-DMcPV-3U.js";
// src/react/activity/task-controls.tsx
var K = /* @__PURE__ */ C(ge(), 1), q = he(), J = ["task-control"], ke = {
	pause: m,
	resume: s,
	cancel: c
}, Ae = {
	pause: z("manage:shared.pause"),
	resume: z("manage:shared.resume"),
	cancel: z("manage:taskControls.cancelTask")
}, je = {
	pause: z("manage:taskControls.pauseFollowups"),
	resume: z("manage:taskControls.resumeFollowups"),
	cancel: z("manage:taskControls.cancelFollowups")
}, Me = (0, K.createContext)(null);
function Ne({ command: e, error: t, className: n }) {
	let r = (e.followups ? je : Ae)[e.action];
	return /* @__PURE__ */ (0, q.jsx)(p, {
		tone: "error",
		className: n,
		title: z("manage:taskControls.actionFailed", {
			task: e.label,
			action: r
		}),
		children: M(t)
	});
}
function Pe({ children: e }) {
	let [t, n] = (0, K.useState)(() => /* @__PURE__ */ new Set()), r = (0, K.useCallback)((e) => (n((t) => new Set(t).add(e)), () => n((t) => {
		let n = new Set(t);
		return n.delete(e), n;
	})), []), i = Ce({
		filters: { mutationKey: J },
		select: (e) => ({
			id: e.mutationId,
			command: e.state.variables,
			status: e.state.status,
			error: e.state.error
		})
	}), a = /* @__PURE__ */ new Map();
	for (let e of i) {
		let t = e.command;
		if (!t) continue;
		let n = a.get(t.id);
		(!n || n.id < e.id) && a.set(t.id, {
			...e,
			command: t
		});
	}
	let o = new Map([...a].filter(([, e]) => e.status === "error")), s = [...o.values()].filter(({ command: e }) => e.action === "cancel" || !t.has(e.id));
	return /* @__PURE__ */ (0, q.jsxs)(Me.Provider, {
		value: {
			failed: o,
			registerInline: r
		},
		children: [s.length ? /* @__PURE__ */ (0, q.jsx)("div", {
			"data-task-control-feedback": "",
			className: "flex min-w-0 flex-col gap-2",
			children: s.map((e) => /* @__PURE__ */ (0, q.jsx)(Ne, { ...e }, e.command.id))
		}) : null, e]
	});
}
function Fe({ run: e, runs: t = [e], visible: r = !0 }) {
	let i = (0, K.useContext)(Me), a = we(), o = (0, K.useRef)({
		change: !1,
		cancel: !1,
		confirmation: !1
	}), s = () => {
		a.invalidateQueries({ queryKey: v });
	}, c = async (e) => {
		let n = null;
		for (let r of t) try {
			await A(r.id, e.action);
		} catch (e) {
			n ??= e;
		}
		if (n !== null) throw n;
	}, l = H({
		mutationKey: [
			...J,
			e.id,
			"change"
		],
		mutationFn: c,
		onSettled: () => {
			o.current.change = !1, s();
		}
	}), u = H({
		mutationKey: [
			...J,
			e.id,
			"cancel"
		],
		mutationFn: c,
		onSettled: () => {
			o.current.cancel = !1, s();
		}
	}), d = H({
		mutationFn: async (e) => {
			let n = (await Promise.allSettled(t.map((t) => _e(t.id, e)))).find((e) => e.status === "rejected");
			if (n?.status === "rejected") throw n.reason;
		},
		onSettled: s
	}), f = (e.control?.actions || []).filter((e) => e !== "set_speed"), m = !!(e.control?.actions.includes("set_speed") && e.control.speed_mode), g = !P(e), _ = u.isPending || u.isSuccess, y = !!f.length || m, b = i?.failed.get(e.id), x = r && y, S = i?.registerInline;
	if ((0, K.useLayoutEffect)(() => {
		if (x) return S?.(e.id);
	}, [
		x,
		S,
		e.id
	]), !y) return null;
	let C = (n) => {
		let r = {
			id: e.id,
			label: B(e),
			action: n,
			followups: g
		};
		if (n === "cancel") {
			if (o.current.cancel || o.current.confirmation || u.isSuccess) return;
			o.current.confirmation = !0, k({
				title: z(g ? "manage:taskControls.cancelFollowupsTitle" : "manage:taskControls.cancelTaskTitle", { task: B(e) }),
				body: g ? t.length > 1 ? z("manage:taskControls.cancelBatchFollowupsBody", { count: t.length }) : z("manage:taskControls.cancelFollowupsBody") : z("manage:taskControls.cancelTaskBody"),
				confirmLabel: z(g ? "manage:taskControls.cancelFollowups" : "manage:shared.cancelTask"),
				danger: !0,
				onConfirm: async () => (o.current.cancel = !0, await u.mutateAsync(r))
			}).finally(() => {
				o.current.confirmation = !1;
			});
		} else {
			if (o.current.change || o.current.cancel || _) return;
			o.current.change = !0, l.mutate(r);
		}
	};
	return /* @__PURE__ */ (0, q.jsxs)("div", {
		className: "ml-auto min-w-0",
		"data-task-controls": e.id,
		children: [
			/* @__PURE__ */ (0, q.jsxs)("div", {
				role: "group",
				"aria-label": z(g ? "manage:taskControls.followupsGroupLabel" : "manage:taskControls.groupLabel", { task: B(e) }),
				className: "flex flex-wrap items-center justify-end gap-2",
				children: [m ? /* @__PURE__ */ (0, q.jsx)(h, {
					value: e.control.speed_mode,
					busy: d.isPending || _,
					animate: e.control?.state === "running",
					onChange: (e) => d.mutate(e)
				}) : null, f.map((e) => {
					let t = (g ? je : Ae)[e], r = e === "cancel" ? u.isPending : l.isPending && l.variables?.action === e, i = e === "cancel" ? _ : l.isPending || _;
					return /* @__PURE__ */ (0, q.jsx)(n, {
						type: "button",
						variant: "secondary",
						size: "small",
						leadingIcon: r ? Oe : ke[e],
						"aria-label": t,
						title: t,
						...E(r),
						"aria-disabled": i || void 0,
						onClick: () => C(e),
						children: /* @__PURE__ */ (0, q.jsx)("span", {
							"data-copy-key": `tasks.control.action.${g ? "followups." : ""}${e}`,
							children: t
						})
					}, e);
				})]
			}),
			x && b && b.command.action !== "cancel" ? /* @__PURE__ */ (0, q.jsx)(Ne, {
				...b,
				className: "mt-2"
			}) : null,
			d.error ? /* @__PURE__ */ (0, q.jsx)(p, {
				tone: "error",
				children: M(d.error)
			}) : null
		]
	});
}
// src/react/activity/resource-chip.tsx
var Ie = {
	blue: "bg-status-blue-text text-background-primary-default",
	purple: "bg-status-purple-text text-background-primary-default",
	cyan: "bg-status-cyan-text text-background-primary-default"
};
function Le({ color: e, high: t, ...n }) {
	return t ? /* @__PURE__ */ (0, q.jsx)("span", {
		...n,
		className: ee("inline-flex items-center justify-center rounded-md px-1.5 py-1 whitespace-nowrap text-caption-1-medium", Ie[e])
	}) : /* @__PURE__ */ (0, q.jsx)(r, {
		variant: "caption",
		color: e,
		...n
	});
}
// src/react/activity/task-resources.tsx
var Re = {
	cpu: {
		name: "CPU",
		color: "blue"
	},
	gpu: {
		name: "GPU",
		color: "purple"
	},
	network: {
		name: z("manage:taskResources.network"),
		color: "cyan"
	}
};
function ze(e) {
	return e.state === "sampling" ? z("manage:taskResources.sampling") : z("manage:taskResources.unavailable");
}
function Be(e, t) {
	return t === 0 ? z("manage:taskResources.idle") : e === "network" ? `${ne(t)}/s` : `${t.toLocaleString(le, { maximumFractionDigits: 1 })}%`;
}
function Ve({ run: t, active: n = P(t) || !!t.control }) {
	if (!n || !t.resources) return null;
	let r = t.resources;
	return /* @__PURE__ */ (0, q.jsx)("div", {
		"data-task-resources": t.id,
		className: "flex min-w-0 flex-wrap items-center gap-2",
		children: [
			"cpu",
			"gpu",
			"network"
		].map((t) => {
			let n = r[t], i = Re[t], a = t === "network" ? r.network.bytes_per_second : r[t].percent, o = n.state === "ready" && a !== null, s = o && n.high, c = o ? Be(t, a) : ze(n), l = [n.reason ? O(n, "reason") : "", s ? z("manage:taskResources.highUsage") : ""].filter(Boolean).join("\n");
			return /* @__PURE__ */ (0, q.jsx)(Le, {
				color: i.color,
				high: s,
				tabIndex: l ? 0 : void 0,
				title: l || void 0,
				"data-task-resource": t,
				"data-resource-state": n.state,
				"data-resource-high": s || void 0,
				"data-resource-idle": o && a === 0 || void 0,
				"data-copy-ignore": "",
				children: /* @__PURE__ */ (0, q.jsxs)("span", {
					className: "inline-flex items-baseline gap-1",
					children: [
						/* @__PURE__ */ (0, q.jsx)("span", { children: i.name }),
						" ",
						o && a !== 0 ? /* @__PURE__ */ (0, q.jsx)(e, { value: c }) : /* @__PURE__ */ (0, q.jsx)("span", { children: c })
					]
				})
			}, t);
		})
	});
}
// src/react/activity/activity-page.tsx
var He = W(fe), Ue = (e) => W(() => e ? _ : !1), We = /* @__PURE__ */ new Set(["upgrade-repairs"]), Ge = /* @__PURE__ */ new Set(["asset_id", "name"]), Ke = {
	succeeded: "lime",
	failed: "rose",
	cancelled: "rose",
	interrupted: "yellow",
	running: "blue",
	pending: "neutral"
}, qe = {
	running: z("manage:taskStatus.running"),
	pausing: z("manage:taskStatus.pausing"),
	paused: z("manage:taskStatus.paused"),
	cancelling: z("manage:taskStatus.canceling")
};
function Y({ run: e }) {
	let t = e.control?.state;
	if (t && (t !== "running" || !P(e))) return /* @__PURE__ */ (0, q.jsx)(r, {
		color: t === "running" ? "blue" : "neutral",
		children: /* @__PURE__ */ (0, q.jsx)("span", {
			"data-copy-key": `tasks.control.state.${t}`,
			children: qe[t]
		})
	});
	let n = e.status === "failed" && e.task_key === "library-processing" && e.result_summary?.outcome === "partial", i = n || e.status === "succeeded" && se(e);
	return /* @__PURE__ */ (0, q.jsx)(r, {
		color: i ? "yellow" : Ke[e.status] ?? "neutral",
		children: n ? z("manage:taskStatus.partial") : i ? z("manage:taskStatus.issuesFound") : ve(e.status)
	});
}
function Je({ rows: e, visible: t }) {
	let [n, r] = (0, K.useState)({
		pageIndex: 0,
		pageSize: 20
	}), { pageSize: o } = n, s = Math.min(n.pageIndex, Math.max(0, Math.ceil(e.length / o) - 1));
	return /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)("ul", {
		className: "-mr-5 flex min-w-0 flex-col",
		children: e.slice(s * o, (s + 1) * o).map((e) => {
			let n = ae(e);
			return /* @__PURE__ */ (0, q.jsxs)("li", {
				"data-status": e.status,
				"data-followup-key": e.followup_key,
				className: "flex min-w-0 flex-col gap-1 border-t border-separator-border py-2.5 pr-10 pl-5",
				children: [
					/* @__PURE__ */ (0, q.jsxs)("div", {
						className: "flex min-w-0 flex-wrap items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, q.jsxs)("div", {
							className: "flex min-w-0 flex-1 basis-40 flex-wrap items-center gap-x-2 gap-y-1",
							children: [
								/* @__PURE__ */ (0, q.jsx)(b, {
									taskKey: e.task_key,
									className: "size-4 shrink-0 text-text-secondary"
								}),
								/* @__PURE__ */ (0, q.jsx)("span", {
									className: "min-w-0 break-words text-caption-1-regular text-text-primary",
									children: B(e)
								}),
								/* @__PURE__ */ (0, q.jsx)(Y, { run: e }),
								n ? /* @__PURE__ */ (0, q.jsx)("span", {
									className: "min-w-0 break-words text-caption-1-regular text-text-secondary",
									children: n
								}) : null
							]
						}), /* @__PURE__ */ (0, q.jsx)(Fe, {
							run: e,
							visible: t
						})]
					}),
					/* @__PURE__ */ (0, q.jsx)(Ve, { run: e }),
					Object.keys(e.result_summary || {}).length ? /* @__PURE__ */ (0, q.jsx)("div", {
						className: "w-full min-w-0",
						children: /* @__PURE__ */ (0, q.jsx)(a, {
							findable: !0,
							summary: z("manage:taskCenter.technicalDetails"),
							contentClassName: "pb-2.5",
							children: /* @__PURE__ */ (0, q.jsx)(G, {
								code: JSON.stringify(e.result_summary, null, 2),
								language: "json",
								label: z("manage:taskCenter.taskTechnicalDetails", { task: B(e) })
							})
						})
					}) : null
				]
			}, e.id);
		})
	}), /* @__PURE__ */ (0, q.jsx)(i, {
		label: z("manage:taskCenter.taskDetails"),
		total: e.length,
		pagination: {
			...n,
			pageIndex: s
		},
		onChange: r
	})] });
}
function X({ run: e, meta: t, progress: n, children: r, error: i, issues: o, followups: s, followupTotal: c = 0, badge: l, resourceActive: u, controlled: d }) {
	let [p, m] = (0, K.useState)(!!s?.some(P)), h = (d || [e]).map((e) => e.id), _ = c > (s?.length || 0), y = U({
		queryKey: [
			...v,
			"followups",
			h
		],
		enabled: p && _,
		queryFn: async ({ signal: e }) => (await Promise.all(h.map((t) => T(`/api/tasks/${t}`, e)))).flatMap((e) => e.followups),
		refetchInterval: Ue(u)
	}), x = (e) => e.status === "running" ? 3 : e.status === "pending" ? 2 : +(e.status === "failed" || e.status === "interrupted"), S = [...(_ ? y.data : void 0) || s || []].sort((e, t) => x(t) - x(e) || t.id - e.id), C = S.length, w = Math.max(s?.length || 0, c), E = V(e), O = String(i || "").trim(), k = L(O);
	return /* @__PURE__ */ (0, q.jsxs)("li", {
		id: `run-${e.id}`,
		"data-status": e.status,
		"data-task-key": e.task_key,
		"data-run-id": e.id,
		className: D({
			padding: "none",
			bordered: e.status === "failed" ? "error" : void 0,
			className: "flex flex-col"
		}),
		children: [
			/* @__PURE__ */ (0, q.jsxs)("div", {
				className: "flex flex-col gap-2 px-5 py-4",
				children: [
					/* @__PURE__ */ (0, q.jsxs)("div", {
						className: "flex min-w-0 flex-wrap items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, q.jsxs)("div", {
							className: "flex min-w-0 flex-1 basis-48 flex-wrap items-center gap-2",
							children: [
								/* @__PURE__ */ (0, q.jsx)(b, {
									taskKey: e.task_key,
									className: "size-5 shrink-0 text-text-secondary"
								}),
								/* @__PURE__ */ (0, q.jsx)("strong", {
									className: "min-w-0 break-words text-title-3-medium text-text-primary",
									children: B(e)
								}),
								l ?? /* @__PURE__ */ (0, q.jsx)(Y, { run: e })
							]
						}), /* @__PURE__ */ (0, q.jsx)(Fe, {
							run: e,
							runs: d
						})]
					}),
					n,
					/* @__PURE__ */ (0, q.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: t
					}),
					/* @__PURE__ */ (0, q.jsx)(Ve, {
						run: e,
						active: u
					}),
					E ? /* @__PURE__ */ (0, q.jsx)(f, {
						href: E.href,
						"data-task-subject": e.id,
						title: E.label,
						className: "min-w-0 max-w-full self-start truncate text-text-primary",
						children: E.label
					}) : null,
					k ? /* @__PURE__ */ (0, q.jsx)("p", {
						"data-task-error": "",
						className: "text-caption-1-regular text-text-secondary wrap-anywhere",
						children: k
					}) : null,
					r
				]
			}),
			o ? /* @__PURE__ */ (0, q.jsx)("div", {
				className: "border-t border-separator-border",
				children: o
			}) : null,
			k && O !== k ? /* @__PURE__ */ (0, q.jsx)("div", {
				className: "border-t border-separator-border",
				children: /* @__PURE__ */ (0, q.jsx)(a, {
					row: !0,
					findable: !0,
					summary: z("manage:taskCenter.errorDetails"),
					contentClassName: "pb-5",
					children: /* @__PURE__ */ (0, q.jsx)(Ee, {
						label: z("manage:taskCenter.taskErrorDetails", { task: B(e) }),
						children: O
					})
				})
			}) : null,
			w ? /* @__PURE__ */ (0, q.jsx)("div", {
				className: "border-t border-separator-border",
				children: /* @__PURE__ */ (0, q.jsxs)(a, {
					row: !0,
					summary: z("manage:taskCenter.taskDetailsCount", { count: w }),
					contentClassName: "pb-5",
					isOpen: p,
					onOpenChange: m,
					children: [
						y.error ? /* @__PURE__ */ (0, q.jsx)(g, {
							titleKey: "manage:taskCenter.detailLoadFailed",
							query: y
						}) : null,
						C < w ? /* @__PURE__ */ (0, q.jsx)("p", {
							className: "text-caption-1-regular text-text-secondary",
							children: z("manage:taskCenter.showingCount", { count: C })
						}) : null,
						/* @__PURE__ */ (0, q.jsx)(Je, {
							rows: S,
							visible: p
						})
					]
				})
			}) : null,
			Object.keys(e.result_summary || {}).some((e) => !(E && Ge.has(e))) ? /* @__PURE__ */ (0, q.jsx)("div", {
				className: "border-t border-separator-border",
				children: /* @__PURE__ */ (0, q.jsx)(a, {
					row: !0,
					findable: !0,
					summary: z("manage:taskCenter.technicalDetails"),
					contentClassName: "pb-5",
					children: /* @__PURE__ */ (0, q.jsx)(G, {
						code: JSON.stringify(e.result_summary, null, 2),
						language: "json",
						label: z("manage:taskCenter.taskTechnicalDetails", { task: B(e) })
					})
				})
			}) : null
		]
	});
}
function Ye({ run: t, followups: n, followupTotal: r }) {
	let i = t.progress_total || 0, a = t.progress_current || 0, o = t.control?.state, s = o && o !== "running", c = s ? qe[o] : me(t) || z("manage:taskCenter.inProgress"), l = i > 0 ? z("manage:taskCenter.progressItems", { progress: I(a, i) }) : "", u = `${o || t.status}:${t.progress_params?.stage || t.progress_code || ""}`, d = /* @__PURE__ */ (0, q.jsx)(S, {
		phase: u,
		children: c
	}), f = j(t.elapsed_seconds), p = [y[t.trigger] || t.trigger, f && z("manage:taskCenter.runningFor", { elapsed: f })].filter(Boolean).join(" · ");
	return /* @__PURE__ */ (0, q.jsx)(X, {
		run: t,
		meta: p,
		followups: n,
		followupTotal: r,
		progress: s && !(i > 0) ? /* @__PURE__ */ (0, q.jsx)("p", {
			"data-copy-key": `tasks.control.state.${o}`,
			className: "text-caption-1-regular text-text-secondary",
			children: c
		}) : /* @__PURE__ */ (0, q.jsx)(x, {
			embedded: !0,
			kind: w(t.task_key, String(t.progress_params?.stage || "") || null),
			label: l ? `${c} · ${l}` : c,
			labelContent: l ? /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [
				d,
				" · ",
				/* @__PURE__ */ (0, q.jsx)(e, { value: l })
			] }) : d,
			value: Math.min(a, i),
			total: i
		})
	});
}
function Z({ run: e, followups: t, runs: n, latest: i, followupTotal: o, followupFailed: s = 0, followupCancelled: c = 0 }) {
	let l = !!(n && n.length > 1 && o), f = l ? [z("manage:taskCenter.processedTotal", { count: o }), s ? z("manage:taskCenter.failedCount", { count: s }) : ""].filter(Boolean) : ye(V(e) ? {
		...e.result_summary,
		name: ""
	} : e.result_summary).filter((t) => t !== R(e) && t !== L(R(e))), p = be(e), m = pe(e, i), h = j(e.elapsed_seconds), g = n && n.length > 1 ? n[n.length - 1] : void 0, _ = (g ? [
		y[e.trigger] || e.trigger,
		z("manage:taskCenter.lastRuns", { count: n.length }),
		`${F(g.finished_at)} – ${F(e.finished_at)}`
	] : [
		y[e.trigger] || e.trigger,
		F(e.finished_at),
		h && z("manage:taskCenter.took", { elapsed: h })
	]).filter(Boolean).join(" · ");
	return /* @__PURE__ */ (0, q.jsxs)(X, {
		run: e,
		meta: _,
		error: R(e),
		followups: t,
		followupTotal: o,
		controlled: n,
		issues: p.length ? /* @__PURE__ */ (0, q.jsx)(a, {
			row: !0,
			findable: !0,
			summary: z("manage:taskCenter.issueDetailsCount", { count: p.length }),
			contentClassName: "pb-5",
			children: /* @__PURE__ */ (0, q.jsx)(Ee, {
				label: z("manage:taskCenter.issueDetails"),
				children: /* @__PURE__ */ (0, q.jsx)("ul", {
					className: "flex min-w-0 flex-col whitespace-normal",
					"data-task-issues": "",
					children: p.map((e, t) => /* @__PURE__ */ (0, q.jsx)(u, {
						title: /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [e.label, e.provider || e.kind ? /* @__PURE__ */ (0, q.jsxs)("span", {
							className: "text-body-2-regular text-text-secondary",
							children: [" · ", [e.provider, e.kind].filter(Boolean).join(" · ")]
						}) : null] }),
						children: /* @__PURE__ */ (0, q.jsx)(De, {
							text: e.error,
							className: "text-caption-1-regular text-text-secondary"
						})
					}, `${e.source}-${t}`))
				})
			})
		}) : void 0,
		badge: c && e.status === "succeeded" ? /* @__PURE__ */ (0, q.jsx)(r, {
			color: "rose",
			children: /* @__PURE__ */ (0, q.jsx)("span", {
				"data-copy-key": `tasks.followups.cancelled.${c === o ? "all" : "partial"}`,
				children: z(c === o ? "manage:taskCenter.followupsCanceled" : "manage:taskCenter.someFollowupsCanceled")
			})
		}) : l && s ? /* @__PURE__ */ (0, q.jsx)(r, {
			color: "yellow",
			children: z("manage:taskStatus.issuesFound")
		}) : void 0,
		children: [
			c ? /* @__PURE__ */ (0, q.jsx)("p", {
				className: "text-caption-1-regular text-text-secondary",
				children: z("manage:taskCenter.followupsCanceledCount", { count: c })
			}) : null,
			f.length === 1 ? /* @__PURE__ */ (0, q.jsx)("p", {
				className: "text-caption-1-regular text-text-secondary wrap-anywhere",
				children: f[0]
			}) : f.length ? /* @__PURE__ */ (0, q.jsx)("ul", {
				className: "flex list-disc flex-col gap-1 pl-5 text-caption-1-regular text-text-secondary wrap-anywhere",
				children: f.map((e, t) => /* @__PURE__ */ (0, q.jsx)("li", { children: e }, t))
			}) : null,
			m ? /* @__PURE__ */ (0, q.jsx)(d, {
				href: m.href,
				size: "small",
				trailingIcon: ce,
				className: "self-start",
				children: m.label
			}) : null
		]
	});
}
function Xe({ runs: t, followups: n, counts: i }) {
	let a = t[0], o = t[t.length - 1], s = N(i, t), c = Math.max(s.total, n.length), l = s.total ? s.settled : n.filter((e) => !P(e)).length, u = s.total ? s.failed : n.filter((e) => e.status === "failed" || e.status === "interrupted").length, d = z("manage:taskCenter.processedProgress", { progress: I(l, c) }), f = u ? z("manage:taskCenter.failedSuffix", { count: u }) : "", p = [
		y[a.trigger] || a.trigger,
		t.length > 1 ? z("manage:taskCenter.batches", { count: t.length }) : "",
		z("manage:taskCenter.startedAt", { time: F(o.started_at || o.finished_at) })
	].filter(Boolean).join(" · ");
	return /* @__PURE__ */ (0, q.jsx)(X, {
		run: a,
		meta: p,
		followups: n,
		followupTotal: c,
		resourceActive: !0,
		controlled: t,
		badge: a.control ? /* @__PURE__ */ (0, q.jsx)(Y, { run: a }) : /* @__PURE__ */ (0, q.jsx)(r, {
			color: "blue",
			children: z("manage:taskStatus.running")
		}),
		progress: /* @__PURE__ */ (0, q.jsx)(x, {
			embedded: !0,
			kind: w(a.task_key),
			value: l,
			total: c,
			label: d + f,
			labelContent: /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(e, { value: d }), f] })
		})
	});
}
function Q({ title: e, action: t, children: n }) {
	let r = (0, K.useId)();
	return /* @__PURE__ */ (0, q.jsxs)("section", {
		"aria-labelledby": r,
		className: "flex min-w-0 flex-col gap-3",
		children: [t ? /* @__PURE__ */ (0, q.jsxs)("div", {
			className: "flex min-w-0 flex-wrap items-center gap-3",
			children: [/* @__PURE__ */ (0, q.jsx)("h3", {
				id: r,
				className: "text-title-2-medium text-text-primary",
				children: e
			}), t]
		}) : /* @__PURE__ */ (0, q.jsx)("h3", {
			id: r,
			className: "text-title-2-medium text-text-primary",
			children: e
		}), n]
	});
}
function $({ live: e = !1, paginate: t = !0, children: n }) {
	let [r, a] = (0, K.useState)({
		pageIndex: 0,
		pageSize: 20
	}), o = K.Children.toArray(n), { pageSize: s } = r, c = Math.min(r.pageIndex, Math.max(0, Math.ceil(o.length / s) - 1));
	return /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)("ul", {
		"aria-live": e ? "polite" : void 0,
		className: "flex min-w-0 flex-col gap-3",
		children: t ? o.slice(c * s, (c + 1) * s) : o
	}), t ? /* @__PURE__ */ (0, q.jsx)(i, {
		label: z("manage:taskCenter.taskList"),
		total: o.length,
		pagination: {
			...r,
			pageIndex: c
		},
		onChange: a
	}) : null] });
}
function Ze() {
	return /* @__PURE__ */ (0, q.jsx)(Te, { children: /* @__PURE__ */ (0, q.jsxs)(Pe, { children: [/* @__PURE__ */ (0, q.jsx)(t, {}), /* @__PURE__ */ (0, q.jsx)(Qe, {})] }) });
}
function Qe() {
	let [e, t] = (0, K.useState)(1), [n, r] = (0, K.useState)(20), [a, s] = (0, K.useState)(""), c = U({
		queryKey: e === 1 && n === 20 && !a ? v : [
			...v,
			"page",
			e,
			n,
			a
		],
		queryFn: ({ signal: t }) => te(t, e, n, a),
		refetchInterval: He,
		placeholderData: (e) => e
	}), [u, d] = (0, K.useState)(c.data);
	c.data && c.data !== u && d(c.data);
	let f = c.data || u;
	if (!f) return c.error ? /* @__PURE__ */ (0, q.jsx)(g, {
		titleKey: "manage:taskCenter.loadFailed",
		query: c
	}) : /* @__PURE__ */ (0, q.jsx)("div", {
		role: "status",
		"aria-label": z("manage:manageSkeleton.loadingPage"),
		"data-skeleton": "",
		children: /* @__PURE__ */ (0, q.jsx)("div", {
			className: "flex flex-col gap-8",
			inert: !0,
			"aria-hidden": "true",
			dangerouslySetInnerHTML: { __html: xe() }
		})
	});
	let m = f.finished || [], h = f.working_parents || [], _ = [
		...f.running || [],
		...f.skipped || [],
		...m,
		...h
	], y = oe(_), b = new Set(_.map((e) => e.id)), x = (e) => e.filter((e) => !(e.followup_key && e.parent_run_id != null && b.has(e.parent_run_id))), S = x(m), C = f.followup_counts || {}, w = (e) => e.flatMap((e) => y.get(e.id) || []), T = [...S, ...x(h)].filter((e) => N(C, [e]).active > 0 || y.get(e.id)?.some(P)).sort((e, t) => t.id - e.id), E = x(f.running || []), D = x(f.skipped || []), O = S.filter((e) => !T.includes(e) && !D.some((t) => t.id === e.id)), k = (e) => (y.get(e.id) || []).every((e) => e.status === "succeeded" && !se(e)) && N(C, [e]).failed === 0, A = ie(O, (e) => ue(e) && (k(e) || We.has(e.task_key))), ee = re(T, (e) => e.control?.state || "").sort((e, t) => t.run.id - e.run.id), j = de(_), M = !E.length && !T.length && !D.length && !O.length && !a;
	return /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [
		c.error ? /* @__PURE__ */ (0, q.jsx)(g, {
			titleKey: "manage:taskCenter.loadFailed",
			query: c
		}) : null,
		f.available === !1 ? /* @__PURE__ */ (0, q.jsx)(p, {
			tone: "warning",
			children: f.message || z("manage:taskCenter.tableNotReady")
		}) : null,
		M ? /* @__PURE__ */ (0, q.jsx)(o, {
			icon: Se,
			title: z("manage:taskCenter.emptyTitle"),
			children: z("manage:taskCenter.emptyText")
		}) : /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [
			/* @__PURE__ */ (0, q.jsx)(Q, {
				title: z("manage:taskCenter.inProgress"),
				children: E.length || T.length ? /* @__PURE__ */ (0, q.jsxs)($, {
					live: !0,
					children: [E.map((e) => /* @__PURE__ */ (0, q.jsx)(Ye, {
						run: e,
						followups: y.get(e.id),
						followupTotal: N(C, [e]).total
					}, e.id)), ee.map(({ run: e, runs: t }) => /* @__PURE__ */ (0, q.jsx)(Xe, {
						runs: t,
						followups: w(t),
						counts: C
					}, e.id))]
				}) : /* @__PURE__ */ (0, q.jsx)(p, {
					tone: "neutral",
					children: z("manage:taskCenter.noneRunning")
				})
			}),
			D.length ? /* @__PURE__ */ (0, q.jsx)(Q, {
				title: z("manage:taskCenter.skipped"),
				children: /* @__PURE__ */ (0, q.jsx)($, { children: D.map((e) => /* @__PURE__ */ (0, q.jsx)(Z, {
					run: e,
					latest: j.has(e.id),
					followups: y.get(e.id)
				}, e.id)) })
			}) : null,
			O.length || f.finished_total || a ? /* @__PURE__ */ (0, q.jsxs)(Q, {
				title: z("manage:taskCenter.recentlyCompleted"),
				action: /* @__PURE__ */ (0, q.jsx)(l, {
					label: z("manage:taskCenter.search"),
					value: a,
					onQuery: (e) => {
						s(e), t(1);
					}
				}),
				children: [
					a && !f.finished_total ? /* @__PURE__ */ (0, q.jsx)(p, {
						tone: "neutral",
						children: z("manage:taskCenter.noMatches")
					}) : null,
					O.length ? /* @__PURE__ */ (0, q.jsx)($, {
						paginate: !1,
						children: A.map(({ run: e, runs: t }) => {
							let n = N(C, t);
							return /* @__PURE__ */ (0, q.jsx)(Z, {
								run: e,
								runs: t,
								latest: j.has(e.id),
								followups: w(t),
								followupTotal: n.total,
								followupFailed: n.failed,
								followupCancelled: n.cancelled
							}, e.id);
						})
					}) : null,
					/* @__PURE__ */ (0, q.jsx)(i, {
						label: z("manage:taskCenter.recentlyCompleted"),
						total: f.finished_total ?? S.length,
						unit: z("manage:taskCenter.footerUnit"),
						pageUnit: z("manage:taskCenter.footerPageUnit"),
						pagination: {
							pageIndex: (f.finished_page || e) - 1,
							pageSize: n
						},
						onChange: (i) => {
							i.pageIndex + 1 === e && i.pageSize === n ? c.refetch() : (t(i.pageIndex + 1), r(i.pageSize));
						}
					})
				]
			}) : null
		] })
	] });
}
export { Ze as ActivityPage };

//# debugId=44d9e51c-f2c0-410a-a880-e0feca11cb9e