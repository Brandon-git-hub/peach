(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "1b9023af-5138-4501-9e2c-61e7219fc2ca", e._sentryDebugIdIdentifier = "sentry-dbid-1b9023af-5138-4501-9e2c-61e7219fc2ca");
	} catch {}
})();
import { ApiError as e, BC as t, Button as n, ButtonLink as r, Chip as i, DIAGNOSTICS_KEY as a, DataTable as o, Disclosure as s, EmptyState as c, Fact as l, FactList as u, Fieldset as d, FieldsetTitle as f, Gg as p, Input as m, ItemLibrary as h, LOC as g, LinkButton as _, Note as v, QueryErrorNote as y, Section as b, SectionToc as x, SettingsCard as S, SiteMark as C, Stack as w, StartupCapture as T, TaskProgress as E, Xt as ee, Yt as te, __toESM as D, activityKind as O, apiGet as k, apiSend as A, busyProps as j, checkText$1 as M, codedText as N, configurationSection as P, cx as F, diagnosticHeaders as I, diagnosticsSkeleton as L, errorMessage as R, fetchDiagnostics as z, fmtDur as ne, fmtSize as re, interfaceLanguage as B, queryClient as ie, require_jsx_runtime as ae, require_react as oe, settingsPath as se, stageText as V, t as H, tl as ce, useAction as U, useLibraryFilterOptions as le, useLibraryTints as ue, useQuery as W, useQueryClient as de, withBackoff as fe } from "./peach-app.js";
import { ErrorExcerpt as pe } from "./peach-app.error-excerpt-Ugft6I5o.js";
import { ActionSpinner as G } from "./peach-app.action-spinner-DMcPV-3U.js";
import { useCheckReceipt as me } from "./peach-app.use-check-receipt-CVw_ZYdx.js";
// src/react/diagnostics/health-list.tsx
var K = /* @__PURE__ */ D(oe(), 1), q = ae(), J = (e) => e.title || e.name || e.code || H("manage:healthList.videoFallback", { id: e.id }), he = (e, t) => [[
	H("manage:shared.video"),
	H("manage:shared.code"),
	H("manage:shared.fileName"),
	H("manage:shared.library"),
	H("manage:shared.path"),
	H("manage:healthList.durationSeconds"),
	H("manage:healthList.sizeBytes")
], ...e.map((e) => [
	J(e),
	e.code ?? "",
	e.name,
	t(e),
	e.path,
	e.duration ?? "",
	e.size ?? ""
])].map((e) => e.map((e) => String(e ?? "").replace(/[\t\r\n]+/g, " ")).join("	")).join("\n");
function ge({ group: e, groupKey: r, openItem: i, receipt: l }) {
	let [u, d] = (0, K.useState)({}), [f, m] = (0, K.useState)(!1), b = de(), x = JSON.stringify(u), S = W({
		queryKey: [
			"diagnostics-library",
			r,
			x,
			f
		],
		enabled: f || x !== "{}",
		queryFn: ({ signal: e }) => k(`/api/diagnostics/library?${new URLSearchParams({
			group: r,
			column_filters: x,
			view: f ? "ignored" : "active"
		})}`, e)
	}), C = S.data ?? (f ? {
		...e,
		items: [],
		count: e.ignored_count ?? 0
	} : e), T = le(), E = U(), D = N(C, "label"), [O, M] = (0, K.useState)([]), P = ue({ names: !0 }), F = (e) => P.get(e.library_id || "")?.name || g[e.location] || e.location, I = (e) => void E.run("copy", () => navigator.clipboard.writeText(he(e, F)), () => l(H("manage:healthList.copied"))), L = (e) => void E.run("ignore", async (t) => {
		await A("/api/diagnostics/library/ignored", {
			group: r,
			ids: e.map((e) => e.id),
			ignore: !f
		}, "POST", t), M([]), await Promise.all([b.invalidateQueries({ queryKey: a }), b.invalidateQueries({ queryKey: ["diagnostics-library", r] })]);
	}, () => l(H(f ? "manage:healthList.restored" : "manage:healthList.ignored"))), R = H(f ? "manage:healthList.restoreIssue" : "manage:healthList.ignoreIssue"), z = [
		{
			id: "title",
			label: H("manage:shared.video"),
			value: J,
			width: 172,
			min: 160,
			render: (e) => /* @__PURE__ */ (0, q.jsxs)("span", {
				className: "flex min-w-0 flex-col items-start gap-1",
				children: [/* @__PURE__ */ (0, q.jsx)(_, {
					variant: "primary",
					title: J(e),
					"data-health-title": "",
					className: "max-w-full justify-start whitespace-normal text-left",
					onClick: () => i(e.id),
					children: /* @__PURE__ */ (0, q.jsx)("span", {
						className: "line-clamp-2 wrap-anywhere",
						children: J(e)
					})
				}), e.name && e.name !== J(e) ? /* @__PURE__ */ (0, q.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.name,
					className: "block min-w-0 max-w-full text-caption-1-regular text-text-secondary",
					children: e.name
				}) : null]
			})
		},
		{
			id: "actions",
			label: H("manage:healthList.actions"),
			width: 128,
			min: 128,
			required: !0,
			render: (e) => /* @__PURE__ */ (0, q.jsx)(n, {
				size: "small",
				variant: "secondary",
				"data-health-ignore": e.id,
				"aria-label": H(f ? "manage:healthList.restoreRow" : "manage:healthList.ignoreRow", { name: J(e) }),
				disabled: S.isFetching || !!E.busy,
				onClick: () => L([e]),
				children: R
			})
		},
		{
			id: "code",
			label: H("manage:shared.code"),
			width: 144,
			value: (e) => e.code || "",
			render: (e) => /* @__PURE__ */ (0, q.jsx)("span", {
				className: "whitespace-nowrap",
				children: e.code || H("manage:shared.unrecognized")
			})
		},
		{
			id: "location",
			label: H("manage:shared.library"),
			width: 160,
			value: F,
			filter: {
				values: (e) => e.library_id || "none",
				option: (e) => T.get(e) ?? { label: e === "none" ? H("cleanup:shared.none") : e }
			},
			render: (e) => /* @__PURE__ */ (0, q.jsx)(h, {
				libraryId: e.library_id,
				location: e.location,
				fallback: H("manage:shared.notFound")
			})
		},
		{
			id: "path",
			label: H("manage:healthList.filePath"),
			width: 320,
			min: 180,
			value: (e) => e.path,
			render: (e) => /* @__PURE__ */ (0, q.jsx)("span", {
				"data-middle-truncate": !0,
				title: e.path,
				className: "block min-w-0 w-full text-body-2-regular text-text-secondary",
				children: e.path || H("manage:shared.notFound")
			})
		},
		{
			id: "duration",
			label: H("manage:shared.duration"),
			width: 112,
			value: (e) => e.duration ?? 0,
			filter: {
				range: "duration",
				value: (e) => e.duration || null
			},
			render: (e) => e.duration && e.duration > 0 ? ne(e.duration) : H("manage:shared.notFound")
		},
		{
			id: "size",
			label: H("manage:shared.size"),
			width: 112,
			value: (e) => e.size ?? 0,
			filter: {
				range: "size",
				value: (e) => e.size
			},
			render: (e) => e.size === null ? H("manage:shared.notFound") : re(e.size)
		}
	], B = f ? e.count : C.count;
	return /* @__PURE__ */ (0, q.jsx)(s, {
		summary: B === null ? `${D} · ${H("manage:shared.notFound")}` : H("manage:healthList.groupSummary", {
			label: D,
			count: B
		}),
		children: C.count === null ? /* @__PURE__ */ (0, q.jsx)(v, {
			tone: "neutral",
			children: H("manage:healthList.listNotFound")
		}) : /* @__PURE__ */ (0, q.jsxs)(w, { children: [
			e.ignored_count || f ? /* @__PURE__ */ (0, q.jsx)(n, {
				size: "small",
				variant: "secondary",
				className: "self-start",
				disabled: E.busy === "ignore",
				onClick: () => {
					m(!f), M([]), d({});
				},
				children: f ? H("manage:healthList.showActive") : H("manage:healthList.showIgnored", { count: e.ignored_count })
			}) : null,
			E.error ? /* @__PURE__ */ (0, q.jsx)(v, {
				tone: "error",
				children: E.error
			}) : null,
			S.isError ? /* @__PURE__ */ (0, q.jsx)(y, {
				titleKey: "manage:healthList.loadFailed",
				query: S
			}) : null,
			!C.items.length && !S.isFetching && x === "{}" && !S.isError ? /* @__PURE__ */ (0, q.jsx)(c, {
				icon: ce,
				title: H(f ? "manage:healthList.noIgnored" : "manage:healthList.emptyTitle"),
				size: "compact",
				children: f ? null : H("manage:healthList.emptyBody")
			}) : /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [
				/* @__PURE__ */ (0, q.jsxs)("div", {
					className: "flex flex-wrap items-center justify-between gap-2",
					children: [C.truncated ? /* @__PURE__ */ (0, q.jsx)("span", {
						className: "text-body-2-regular text-text-secondary",
						children: H("manage:healthList.loadedCount", {
							loaded: C.items.length,
							count: C.count
						})
					}) : null, /* @__PURE__ */ (0, q.jsx)(n, {
						size: "small",
						variant: "secondary",
						...j(E.busy === "copy"),
						onClick: () => I(C.items),
						children: H("manage:healthList.copyList")
					})]
				}),
				E.error ? /* @__PURE__ */ (0, q.jsx)(v, {
					tone: "error",
					children: E.error
				}) : null,
				S.isError ? /* @__PURE__ */ (0, q.jsx)(y, {
					titleKey: "manage:healthList.loadFailed",
					query: S
				}) : null,
				/* @__PURE__ */ (0, q.jsx)(o, {
					preferenceId: `diagnostics-health-${r}`,
					label: D,
					title: H("manage:healthList.tableTitle"),
					unit: H("manage:healthList.tableUnit"),
					panel: !1,
					busy: S.isFetching,
					filters: {
						values: u,
						facets: C.column_facets ?? {},
						onChange: d
					},
					items: C.items,
					columns: z,
					rowId: (e) => String(e.id),
					rowLabel: J,
					selected: O,
					onSelected: M,
					contextOperations: (e) => [
						{
							id: "open",
							label: H("catalog:mediaActions.open"),
							icon: p,
							run: () => i(e.id)
						},
						{
							id: "copy",
							label: H("manage:healthList.copyRow"),
							icon: t,
							disabled: E.busy === "copy",
							run: () => I([e])
						},
						{
							id: "ignore",
							label: R,
							icon: f ? ee : te,
							disabled: E.busy === "ignore" || S.isFetching,
							run: () => L([e])
						}
					],
					actions: () => [],
					controls: (e) => /* @__PURE__ */ (0, q.jsxs)(q.Fragment, { children: [/* @__PURE__ */ (0, q.jsx)(n, {
						size: "small",
						variant: "secondary",
						...j(E.busy === "copy"),
						onClick: () => I(e),
						children: H("manage:healthList.copySelected")
					}), /* @__PURE__ */ (0, q.jsx)(n, {
						size: "small",
						variant: "secondary",
						disabled: S.isFetching,
						...j(E.busy === "ignore"),
						onClick: () => L(e),
						children: R
					})] })
				})
			] })
		] })
	});
}
// src/react/diagnostics/scraping-export.tsx
var Y = "/api/diagnostics/exports", X = ["diagnostic-export"], _e = fe((e) => ["running", "cancelling"].includes(e?.status || "") ? 1e3 : !1);
function Z({ kind: t, codes: i = "", children: a }) {
	let o = U(), s = W({
		queryKey: X,
		queryFn: ({ signal: e }) => k(Y, e),
		refetchInterval: _e
	}), c = s.data, l = o.busy === "start", u = o.busy === "cancel", d = !l && c?.kind === t ? c : void 0, f = c?.status === "running" || c?.status === "cancelling", p = d?.status === "cancelling", m = p ? 0 : d?.total, h = H(t === "support" ? "manage:diagnosticsExport.downloadReport" : "manage:diagnosticsExport.exportFetchLog"), g = (e) => {
		ie.setQueryData(X, e);
	}, _ = () => void o.run("start", async (n) => {
		let r = await fetch(Y, {
			method: "POST",
			signal: n,
			credentials: "same-origin",
			headers: {
				...await I(),
				"Content-Type": "application/json"
			},
			body: JSON.stringify({
				kind: t,
				codes: i
			})
		}), a = await r.json().catch(() => null);
		if (!r.ok) throw new e(a?.detail || a?.error || H("manage:diagnosticsExport.startFailed"), r.status, a);
		if (!a || !a.job_id) throw Error(H("manage:diagnosticsExport.statusNotFound"));
		return a;
	}, g), y = /* @__PURE__ */ (0, q.jsx)(n, {
		type: "button",
		variant: "secondary",
		disabled: !c || f,
		leadingIcon: l ? G : void 0,
		...j(l),
		onClick: _,
		children: h
	});
	return /* @__PURE__ */ (0, q.jsxs)("div", {
		className: "flex w-full min-w-0 flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, q.jsxs)("div", {
				className: "flex flex-wrap justify-end gap-2",
				children: [
					t === "support" ? y : null,
					d && f ? /* @__PURE__ */ (0, q.jsx)(n, {
						type: "button",
						variant: "secondary",
						disabled: p,
						leadingIcon: u ? G : void 0,
						...j(u),
						onClick: () => void o.run("cancel", (e) => A(`${Y}/${d.job_id}/cancel`, {}, "POST", e), g),
						children: H("manage:diagnosticsExport.cancelExport")
					}) : null,
					d?.status === "complete" && d.download_url ? /* @__PURE__ */ (0, q.jsx)(r, {
						variant: "secondary",
						href: d.download_url,
						children: H("manage:diagnosticsExport.downloadFile")
					}) : null,
					t === "scraping" ? y : null,
					a
				]
			}),
			d && f ? /* @__PURE__ */ (0, q.jsx)(E, {
				embedded: t === "scraping",
				kind: O("diagnostic-export", d.stage_code),
				value: d.done || 0,
				total: m,
				label: m ? H("manage:diagnosticsExport.progress", {
					stage: V(d),
					done: d.done || 0,
					count: m
				}) : [
					V(d) || H("manage:diagnosticsExport.preparing"),
					!p && d.rows ? H("manage:diagnosticsExport.candidateCount", { count: d.rows }) : "",
					!p && d.files ? H("manage:diagnosticsExport.fileCount", { count: d.files }) : ""
				].filter(Boolean).join(" · ")
			}) : null,
			d?.status === "complete" ? /* @__PURE__ */ (0, q.jsx)("p", {
				role: "status",
				className: "text-right text-body-2-regular text-text-secondary",
				children: H("manage:diagnosticsExport.completedSize", { size: ((d.bytes || 0) / 1024 / 1024).toFixed(2) })
			}) : null,
			d?.status === "cancelled" ? /* @__PURE__ */ (0, q.jsx)(v, {
				tone: "neutral",
				children: H("manage:diagnosticsExport.canceled")
			}) : null,
			s.isError ? /* @__PURE__ */ (0, q.jsx)(v, {
				tone: "error",
				title: H("manage:diagnosticsExport.progressNotFound"),
				action: /* @__PURE__ */ (0, q.jsx)(n, {
					type: "button",
					variant: "secondary",
					...j(s.isFetching),
					onClick: () => {
						s.refetch();
					},
					children: H("manage:diagnosticsExport.reload")
				}),
				children: R(s.error)
			}) : null,
			o.error || d?.status === "failed" ? /* @__PURE__ */ (0, q.jsx)(v, {
				tone: "error",
				children: o.error || d?.error
			}) : null
		]
	});
}
function ve() {
	let [e, t] = (0, K.useState)("");
	return /* @__PURE__ */ (0, q.jsx)(d, {
		layout: "stack",
		labelledBy: "scraping-export-title",
		footer: /* @__PURE__ */ (0, q.jsx)(Z, {
			kind: "scraping",
			codes: e
		}),
		children: /* @__PURE__ */ (0, q.jsxs)("div", {
			className: "flex min-w-0 flex-col gap-4",
			"aria-label": H("manage:diagnosticsExport.exportFetchLog"),
			children: [
				/* @__PURE__ */ (0, q.jsx)(f, {
					id: "scraping-export-title",
					children: H("manage:diagnosticsExport.fetchLogTitle")
				}),
				/* @__PURE__ */ (0, q.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: H("manage:diagnosticsExport.fetchLogHint")
				}),
				/* @__PURE__ */ (0, q.jsx)(m, {
					label: H("manage:diagnosticsExport.codesLabel"),
					name: "scraping-codes",
					value: e,
					onChange: t,
					autoComplete: "off",
					spellCheck: "false",
					maxLength: 1300,
					placeholder: H("manage:diagnosticsExport.codesPlaceholder"),
					hint: H("manage:diagnosticsExport.codesHint")
				})
			]
		})
	});
}
// src/react/diagnostics/diagnostics-page.tsx
var ye = {
	ok: H("manage:diagnostics.statusOk"),
	warning: H("manage:diagnostics.statusWarning"),
	failed: H("manage:diagnostics.statusFailed"),
	unknown: H("manage:shared.notFound"),
	disabled: H("manage:diagnostics.statusDisabled"),
	stale: H("manage:diagnostics.statusStale"),
	unchecked: H("manage:diagnostics.statusUnchecked")
}, be = { "/tasks": H("manage:diagnostics.viewTasks") }, xe = [
	[H("manage:diagnostics.groupData"), ["data_root"]],
	[H("manage:diagnostics.groupDatabase"), ["database", "schema"]],
	[H("manage:diagnostics.groupTools"), ["ffmpeg"]],
	[H("manage:diagnostics.groupConfig"), [
		"configured",
		"security",
		"port",
		"version"
	]],
	[H("manage:diagnostics.groupTasks"), ["tasks"]]
], Q = (e) => new Date(e).toLocaleString(B), $ = /* @__PURE__ */ new Set([
	"warning",
	"failed",
	"unknown"
]);
function Se({ status: e }) {
	return /* @__PURE__ */ (0, q.jsx)(i, {
		variant: "caption",
		"data-diagnostic-status": e,
		color: e === "failed" ? "rose" : e === "ok" ? "lime" : e === "warning" || e === "stale" ? "yellow" : "neutral",
		children: ye[e] ?? H("manage:shared.notFound")
	});
}
function Ce({ name: e, check: t, compact: n = !1 }) {
	let i = t.target === "/settings/library" && (e === "security" || e === "port") ? se("network") : t.target, a = n ? "h4" : "h3", o = M(t);
	return /* @__PURE__ */ (0, q.jsxs)("div", {
		"data-diagnostic-check": e,
		className: F("flex flex-col gap-4 border-b border-separator-border pr-3 last:border-b-0 sm:flex-row sm:items-center sm:justify-between", n ? "py-3" : "py-5"),
		children: [/* @__PURE__ */ (0, q.jsxs)("div", {
			className: F("flex min-w-0 flex-1 flex-col", n ? "gap-1" : "gap-2"),
			children: [
				/* @__PURE__ */ (0, q.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [/* @__PURE__ */ (0, q.jsx)(a, {
						className: F("text-text-primary", n ? "text-body-2-medium" : "text-body-medium"),
						children: o.label
					}), /* @__PURE__ */ (0, q.jsx)(Se, { status: t.status })]
				}),
				/* @__PURE__ */ (0, q.jsx)("p", {
					"data-check-reason": !0,
					className: F("text-body-2-regular break-words", n ? "text-text-secondary" : "text-text-primary"),
					children: o.reason
				}),
				o.action ? /* @__PURE__ */ (0, q.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: H("manage:diagnostics.suggestedFixText", { action: o.action })
				}) : null
			]
		}), i ? /* @__PURE__ */ (0, q.jsx)("div", {
			className: "shrink-0 self-end sm:self-auto",
			children: /* @__PURE__ */ (0, q.jsx)(r, {
				size: "small",
				variant: "secondary",
				href: i,
				children: i.startsWith("/settings/") ? H("manage:diagnostics.openSection", { section: P(i) }) : be[i] ?? H("manage:diagnostics.openRelated")
			})
		}) : null]
	});
}
function we({ source: e }) {
	return /* @__PURE__ */ (0, q.jsx)("article", {
		"data-diagnostic-source": e.source,
		children: /* @__PURE__ */ (0, q.jsx)(S, { children: /* @__PURE__ */ (0, q.jsxs)(w, { children: [
			/* @__PURE__ */ (0, q.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, q.jsxs)("h3", {
					className: "flex min-w-0 items-center gap-2 text-body-medium text-text-primary",
					children: [/* @__PURE__ */ (0, q.jsx)(C, { source: e.source }), e.label]
				}), /* @__PURE__ */ (0, q.jsx)(Se, { status: e.status })]
			}),
			/* @__PURE__ */ (0, q.jsx)(pe, {
				text: N(e, "reason"),
				className: "text-body-regular text-text-primary"
			}),
			/* @__PURE__ */ (0, q.jsx)(s, {
				summary: H("manage:diagnostics.sessionDetails"),
				children: /* @__PURE__ */ (0, q.jsxs)(u, { children: [
					/* @__PURE__ */ (0, q.jsx)(l, {
						term: H("manage:diagnostics.lastSuccess"),
						children: e.last_success_at ? Q(e.last_success_at) : H("manage:diagnostics.noSuccessYet")
					}),
					e.last_check_at ? /* @__PURE__ */ (0, q.jsxs)(l, {
						term: H("manage:diagnostics.lastChecked"),
						children: [Q(e.last_check_at), e.elapsed_s !== void 0 && e.elapsed_s !== null ? H("manage:diagnostics.checkDuration", { seconds: e.elapsed_s.toFixed(2) }) : ""]
					}) : null,
					/* @__PURE__ */ (0, q.jsx)(l, {
						term: H("manage:diagnostics.pausedUntil"),
						children: e.cooldown_until ? Q(e.cooldown_until) : H("manage:diagnostics.notPaused")
					})
				] })
			})
		] }) })
	});
}
function Te({ sources: e }) {
	let t = e.filter((e) => e.status === "ok" || e.status === "unchecked" || e.status === "disabled"), n = e.filter((e) => !t.includes(e));
	return /* @__PURE__ */ (0, q.jsxs)("section", {
		id: "diagnostics-sessions",
		"data-guide-target": "sessions",
		"aria-label": H("manage:diagnostics.sourceSessions"),
		className: "flex min-w-0 flex-col gap-3",
		children: [
			/* @__PURE__ */ (0, q.jsxs)("div", {
				className: "flex flex-wrap items-center justify-between gap-2",
				children: [/* @__PURE__ */ (0, q.jsx)("h2", {
					className: "px-3 text-title-3-medium text-text-primary",
					children: H("manage:diagnostics.sourceSessions")
				}), /* @__PURE__ */ (0, q.jsx)(r, {
					size: "small",
					variant: "secondary",
					href: "/sources",
					children: H("manage:diagnostics.openSources")
				})]
			}),
			n.map((e) => /* @__PURE__ */ (0, q.jsx)(we, { source: e }, e.source)),
			t.length ? /* @__PURE__ */ (0, q.jsx)(s, {
				findable: !0,
				summary: H("manage:diagnostics.otherSources", { count: t.length }),
				contentClassName: "gap-3",
				children: t.map((e) => /* @__PURE__ */ (0, q.jsx)(we, { source: e }, e.source))
			}) : null
		]
	});
}
function Ee(e) {
	let t = W({
		queryKey: a,
		queryFn: ({ signal: e }) => z(e),
		staleTime: 1e4
	}), r = U(), { checked: i, checkFailed: o } = me(), [c, l] = (0, K.useState)(""), u = () => void r.run("refresh", async () => {
		let e = await t.refetch();
		if (e.error) throw e.error;
	}, () => {
		l(""), i(H("manage:diagnostics.reportRefreshed"));
	}, (e) => {
		let t = R(e);
		l(t), o(H("manage:diagnostics.checkAgain"), t);
	}), d = r.busy === "refresh", f = /* @__PURE__ */ (0, q.jsx)("div", {
		id: "diagnostics-report",
		"data-guide-target": "report",
		children: /* @__PURE__ */ (0, q.jsx)(Z, {
			kind: "support",
			children: /* @__PURE__ */ (0, q.jsx)(n, {
				variant: "secondary",
				leadingIcon: d ? G : void 0,
				onClick: u,
				...j(d),
				children: H("manage:diagnostics.checkAgain")
			})
		})
	}), p = {
		id: "diagnostics-report",
		label: H("manage:diagnosticsExport.reportTitle")
	}, m = {
		id: "diagnostics-startup",
		label: H("manage:startupCapture.title")
	}, h = {
		id: "diagnostics-scraping",
		label: H("manage:diagnosticsExport.fetchLogTitle")
	}, g = /* @__PURE__ */ (0, q.jsx)("div", {
		id: h.id,
		children: /* @__PURE__ */ (0, q.jsx)(ve, {})
	}), _ = t.data;
	if (!_ && t.isPending) return /* @__PURE__ */ (0, q.jsx)("div", {
		role: "status",
		"aria-label": H("manage:diagnostics.loading"),
		dangerouslySetInnerHTML: { __html: L() }
	});
	if (!_) return /* @__PURE__ */ (0, q.jsxs)(x, {
		inline: !0,
		label: H("settings:configurationPage.contents"),
		entries: [
			p,
			m,
			h
		],
		children: [
			f,
			/* @__PURE__ */ (0, q.jsx)(T, {}),
			/* @__PURE__ */ (0, q.jsx)(v, {
				tone: "error",
				title: H("manage:diagnostics.loadFailed"),
				children: c || (t.error ? R(t.error) : H("manage:diagnostics.reportNotFound"))
			}),
			g
		]
	});
	let y = Object.entries(_.checks).filter(([, e]) => $.has(e.status)), C = Object.entries(_.checks).filter(([, e]) => !$.has(e.status)), E = [
		p,
		...y.length ? [{
			id: "diagnostics-attention",
			label: H("manage:diagnostics.attention")
		}] : [],
		m,
		{
			id: "diagnostics-health",
			label: H("manage:diagnostics.collectionHealth")
		},
		...C.length ? [{
			id: "diagnostics-checks",
			label: H("manage:diagnostics.systemChecks")
		}] : [],
		h,
		{
			id: "diagnostics-sessions",
			label: H("manage:diagnostics.sourceSessions")
		}
	];
	return /* @__PURE__ */ (0, q.jsxs)(x, {
		inline: !0,
		label: H("settings:configurationPage.contents"),
		entries: E,
		children: [
			f,
			c ? /* @__PURE__ */ (0, q.jsx)(v, {
				tone: "error",
				children: c
			}) : null,
			y.length ? /* @__PURE__ */ (0, q.jsx)(b, {
				id: "diagnostics-attention",
				guide: "attention",
				title: H("manage:diagnostics.attentionTitle", { count: y.length }),
				children: y.map(([e, t]) => /* @__PURE__ */ (0, q.jsx)(Ce, {
					name: e,
					check: t
				}, e))
			}) : null,
			/* @__PURE__ */ (0, q.jsx)(T, {}),
			/* @__PURE__ */ (0, q.jsx)(b, {
				id: "diagnostics-health",
				guide: "health",
				title: H("manage:diagnostics.collectionHealth"),
				children: /* @__PURE__ */ (0, q.jsxs)(w, { children: [_.library.issue_at ? /* @__PURE__ */ (0, q.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: H("manage:diagnostics.healthRecordedAtTime", { time: Q(_.library.issue_at) })
				}) : null, Object.entries(_.library.groups).map(([t, n]) => /* @__PURE__ */ (0, q.jsx)(ge, {
					groupKey: t,
					group: n,
					...e
				}, t))] })
			}),
			C.length ? /* @__PURE__ */ (0, q.jsx)("section", {
				id: "diagnostics-checks",
				"aria-label": H("manage:diagnostics.systemChecks"),
				children: /* @__PURE__ */ (0, q.jsx)(s, {
					findable: !0,
					summary: H("manage:diagnostics.otherChecks", { count: C.length }),
					contentClassName: "gap-5",
					children: xe.map(([e, t]) => {
						let n = C.filter(([e]) => t.some((t) => t === e));
						return n.length ? /* @__PURE__ */ (0, q.jsxs)("section", {
							"aria-label": e,
							"data-diagnostic-group": "",
							className: "flex min-w-0 flex-col gap-2",
							children: [/* @__PURE__ */ (0, q.jsxs)("h3", {
								className: "flex items-center gap-2 px-3 text-body-medium text-text-primary",
								children: [e, /* @__PURE__ */ (0, q.jsx)("span", {
									className: "text-caption-1-regular text-text-secondary",
									children: H("manage:diagnostics.groupCount", { count: n.length })
								})]
							}), /* @__PURE__ */ (0, q.jsx)(S, { children: n.map(([e, t]) => /* @__PURE__ */ (0, q.jsx)(Ce, {
								name: e,
								check: t,
								compact: !0
							}, e)) })]
						}, e) : null;
					})
				})
			}) : null,
			g,
			/* @__PURE__ */ (0, q.jsx)(Te, { sources: _.sources })
		]
	});
}
export { Ee as DiagnosticsPage };

//# debugId=1b9023af-5138-4501-9e2c-61e7219fc2ca