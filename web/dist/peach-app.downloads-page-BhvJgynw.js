(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "7086fbc7-feb0-4826-a2de-f906ab11303c", e._sentryDebugIdIdentifier = "sentry-dbid-7086fbc7-feb0-4826-a2de-f906ab11303c");
	} catch {}
})();
import { Button as e, Input as t, QueryErrorNote as n, Select as r, SelectItem as i, __toESM as a, apiGet as o, apiSend as s, busyProps as c, errorMessage as l, interfaceLanguage as u, joinList as d, queryClient as f, require_jsx_runtime as p, require_react as m, t as h, useMutation as g, useQuery as _ } from "./peach-app.js";
import { Page as v } from "./peach-app.page-QAncjzM1.js";
// src/react/downloads/downloads-page.tsx
var y = /* @__PURE__ */ a(m(), 1), b = p(), x = ["downloads"], S = "peach.download-library", C = (e) => o("/api/downloads", e), w = () => f.invalidateQueries({ queryKey: x }), T = (e) => (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(u);
async function E() {
	await f.prefetchQuery({
		queryKey: x,
		queryFn: ({ signal: e }) => C(e)
	});
}
function D({ libraries: n }) {
	let [a, o] = (0, y.useState)(""), [u, d] = (0, y.useState)(""), f = localStorage.getItem(S) || "", [p, m] = (0, y.useState)(n.some((e) => e.id === f) ? f : n[0]?.id || ""), _ = g({
		mutationFn: () => s("/api/downloads", {
			url: a,
			library: p
		}),
		onSuccess: () => {
			o(""), d(""), w();
		},
		onError: (e) => d(l(e))
	});
	return /* @__PURE__ */ (0, b.jsxs)("form", {
		"data-download-add": "",
		onSubmit: (e) => {
			e.preventDefault(), !_.isPending && a.trim() && _.mutate();
		},
		className: "flex flex-wrap items-end gap-2",
		children: [
			/* @__PURE__ */ (0, b.jsx)("div", {
				className: "min-w-60 flex-1 basis-80",
				children: /* @__PURE__ */ (0, b.jsx)(t, {
					label: h("catalog:downloadsPage.url"),
					placeholder: "https://",
					value: a,
					type: "url",
					onChange: (e) => {
						o(e), d("");
					},
					validationBehavior: "aria",
					isInvalid: !!u,
					hint: u || void 0
				})
			}),
			/* @__PURE__ */ (0, b.jsx)(r, {
				"aria-label": h("catalog:downloadsPage.library"),
				prefix: h("catalog:downloadsPage.library"),
				className: "w-48 min-w-0",
				selectedKey: p || null,
				onSelectionChange: (e) => {
					e !== null && (m(String(e)), localStorage.setItem(S, String(e)));
				},
				children: n.map((e) => /* @__PURE__ */ (0, b.jsx)(i, {
					id: e.id,
					children: e.name
				}, e.id))
			}),
			/* @__PURE__ */ (0, b.jsx)(e, {
				type: "submit",
				disabled: !p,
				...c(_.isPending),
				children: h("catalog:downloadsPage.start")
			})
		]
	});
}
function O({ job: t }) {
	let n = g({
		mutationFn: () => s("/api/downloads/cancel", { id: t.id }),
		onSettled: w
	}), r = t.status === "queued" || t.status === "running";
	return /* @__PURE__ */ (0, b.jsxs)("li", {
		"data-download-job": t.status,
		className: "flex flex-col gap-1.5 rounded-lg border border-separator-border p-3",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "flex items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, b.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, b.jsx)("div", {
						className: "truncate text-body-medium text-text-primary",
						children: t.files.length ? d(t.files) : t.url
					}), /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "truncate text-body-2-regular text-text-secondary",
						children: [
							t.library_name,
							" · ",
							t.url
						]
					})]
				}), /* @__PURE__ */ (0, b.jsxs)("div", {
					className: "flex shrink-0 items-center gap-2",
					children: [/* @__PURE__ */ (0, b.jsx)("span", {
						className: "text-body-2-regular text-text-secondary",
						children: h(`catalog:downloadsPage.status.${t.status}`)
					}), r ? /* @__PURE__ */ (0, b.jsx)(e, {
						size: "small",
						variant: "secondary",
						onClick: () => n.mutate(),
						...c(n.isPending),
						children: h("catalog:shared.cancel")
					}) : null]
				})]
			}),
			t.status === "running" ? /* @__PURE__ */ (0, b.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [/* @__PURE__ */ (0, b.jsx)("progress", {
					className: "h-1.5 flex-1",
					max: 100,
					value: t.percent ?? void 0
				}), /* @__PURE__ */ (0, b.jsxs)("span", {
					className: "text-body-2-regular tabular-nums text-text-secondary",
					children: [
						t.percent == null ? "" : `${t.percent.toFixed(1)}%`,
						" ",
						t.speed,
						" ",
						t.eta
					]
				})]
			}) : null,
			t.status === "failed" ? /* @__PURE__ */ (0, b.jsxs)("pre", {
				className: "whitespace-pre-wrap break-all text-body-2-regular text-text-error-primary",
				children: [t.error, t.hint === "cookie" ? `\n${h("catalog:downloadsPage.cookieHint")}` : ""]
			}) : null
		]
	});
}
function k({ cookies: t }) {
	let n = (0, y.useRef)(null), [r, i] = (0, y.useState)(""), a = g({
		mutationFn: async (e) => s("/api/downloads/cookies", { text: await e.text() }),
		onSuccess: (e) => {
			i(h("catalog:downloadsPage.cookieSaved", { sites: d(e.sites) })), w();
		},
		onError: (e) => i(l(e))
	}), o = g({
		mutationFn: (e) => s("/api/downloads/cookies/delete", { site: e }),
		onSettled: w
	});
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "flex flex-col gap-2",
		children: [
			/* @__PURE__ */ (0, b.jsx)("h3", {
				className: "text-body-medium text-text-primary",
				children: h("catalog:downloadsPage.cookies")
			}),
			/* @__PURE__ */ (0, b.jsx)("p", {
				className: "text-body-2-regular text-text-secondary",
				children: h("catalog:downloadsPage.cookiesHelp")
			}),
			/* @__PURE__ */ (0, b.jsx)("ul", {
				className: "flex flex-col gap-1",
				children: t.map((t) => /* @__PURE__ */ (0, b.jsxs)("li", {
					"data-cookie-site": t.site,
					className: "flex items-center gap-3 text-body-2-regular",
					children: [
						/* @__PURE__ */ (0, b.jsx)("span", {
							className: "text-text-primary",
							children: t.site
						}),
						/* @__PURE__ */ (0, b.jsxs)("span", {
							className: t.expired ? "text-text-error-primary" : "text-text-secondary",
							children: [
								t.expired ? h("catalog:downloadsPage.cookieExpired") : t.expires_at ? h("catalog:downloadsPage.cookieExpires", { date: T(t.expires_at) }) : "",
								" ",
								h("catalog:downloadsPage.cookieUpdated", { date: T(t.updated_at) })
							]
						}),
						/* @__PURE__ */ (0, b.jsx)(e, {
							size: "small",
							variant: "secondary",
							onClick: () => o.mutate(t.site),
							children: h("catalog:downloadsPage.cookieDelete")
						})
					]
				}, t.site))
			}),
			/* @__PURE__ */ (0, b.jsxs)("div", {
				className: "flex items-center gap-3",
				children: [
					/* @__PURE__ */ (0, b.jsx)("input", {
						ref: n,
						type: "file",
						accept: ".txt,text/plain",
						hidden: !0,
						onChange: (e) => {
							let t = e.target.files?.[0];
							e.target.value = "", t && a.mutate(t);
						}
					}),
					/* @__PURE__ */ (0, b.jsx)(e, {
						size: "small",
						variant: "secondary",
						onClick: () => n.current?.click(),
						...c(a.isPending),
						children: h("catalog:downloadsPage.cookieUpload")
					}),
					r ? /* @__PURE__ */ (0, b.jsx)("span", {
						className: "text-body-2-regular text-text-secondary",
						children: r
					}) : null
				]
			})
		]
	});
}
function A({ version: t }) {
	let [n, r] = (0, y.useState)(""), i = g({
		mutationFn: () => s("/api/downloads/tool", {}),
		onSuccess: (e) => {
			r(h("catalog:downloadsPage.toolUpdated", { version: e.version })), w();
		},
		onError: (e) => r(l(e))
	});
	return /* @__PURE__ */ (0, b.jsxs)("section", {
		className: "flex flex-wrap items-center gap-3 text-body-2-regular text-text-secondary",
		children: [
			/* @__PURE__ */ (0, b.jsx)("span", { children: t ? h("catalog:downloadsPage.toolVersion", { version: t }) : h("catalog:downloadsPage.toolMissing") }),
			/* @__PURE__ */ (0, b.jsx)(e, {
				size: "small",
				variant: "secondary",
				onClick: () => i.mutate(),
				...c(i.isPending),
				children: h("catalog:downloadsPage.toolUpdate")
			}),
			n ? /* @__PURE__ */ (0, b.jsx)("span", { children: n }) : null
		]
	});
}
function j() {
	let e = _({
		queryKey: x,
		queryFn: ({ signal: e }) => C(e),
		refetchInterval: (e) => e.state.data?.jobs.some((e) => e.status === "queued" || e.status === "running") ? 2e3 : !1
	});
	if (e.isError) return /* @__PURE__ */ (0, b.jsx)(v, { children: /* @__PURE__ */ (0, b.jsx)(n, {
		titleKey: "catalog:downloadsPage.loadFailed",
		query: e
	}) });
	let t = e.data;
	return /* @__PURE__ */ (0, b.jsxs)(v, { children: [/* @__PURE__ */ (0, b.jsxs)("header", {
		className: "flex flex-col gap-1",
		children: [/* @__PURE__ */ (0, b.jsx)("h2", {
			className: "text-display-4-medium text-text-primary",
			children: h("shell:routeTitle.downloads")
		}), /* @__PURE__ */ (0, b.jsx)("p", {
			className: "text-body-2-regular text-text-secondary",
			children: h("catalog:downloadsPage.description")
		})]
	}), t ? /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
		t.libraries.length ? /* @__PURE__ */ (0, b.jsx)(D, { libraries: t.libraries }) : /* @__PURE__ */ (0, b.jsx)("p", {
			className: "text-body-2-regular text-text-secondary",
			children: h("catalog:downloadsPage.noLibrary")
		}),
		t.jobs.length ? /* @__PURE__ */ (0, b.jsx)("ul", {
			className: "flex flex-col gap-2",
			children: t.jobs.map((e) => /* @__PURE__ */ (0, b.jsx)(O, { job: e }, e.id))
		}) : null,
		/* @__PURE__ */ (0, b.jsx)(k, { cookies: t.cookies }),
		/* @__PURE__ */ (0, b.jsx)(A, { version: t.tool.version })
	] }) : /* @__PURE__ */ (0, b.jsx)("div", { "aria-busy": "true" })] });
}
export { j as DownloadsPage, E as prefetchDownloads };

//# debugId=7086fbc7-feb0-4826-a2de-f906ab11303c