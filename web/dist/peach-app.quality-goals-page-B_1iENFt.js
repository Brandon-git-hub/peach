(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "9e58361c-dc94-48e9-854d-604d336a7d75", e._sentryDebugIdIdentifier = "sentry-dbid-9e58361c-dc94-48e9-854d-604d336a7d75");
	} catch {}
})();
import { Button as e, CardTags as t, CatalogViewToggle as n, EmptyState as r, FilterGlassRows as i, FilterSearch as a, Gg as o, H7 as s, Icon as c, LOC as l, ListLibrary as u, OA as d, QUALITY_GOALS_KEY as f, QueryErrorNote as p, QueueFilterChips as m, QueueIdentity as h, QueuePicture as g, QueueTable as _, SelectAllButton as v, SelectionDock as y, SortKeys as b, __toESM as x, enterPageSelection as S, exitPageSelection as ee, fetchQualityGoals as te, fmtDur as C, fmtSize as w, hasSelectionModifier as T, previewUrl as E, providerIcon as D, qualityGoalsSkeleton as O, require_jsx_runtime as k, require_react as A, t as j, useCatalogView as M, useDense as N, useLibraryTints as P, usePageSelection as F, useQuery as I, useQueueSort as L, useRectangleSelection as R, useWorkContextMenu as z } from "./peach-app.js";
import { Page as B } from "./peach-app.page-QAncjzM1.js";
// src/react/quality-goals/quality-goals-page.tsx
var V = /* @__PURE__ */ x(A(), 1), H = k(), U = (e) => (e || "").split(/\s*\/\s*/).map((e) => e.trim()).filter(Boolean);
function W(e, t, n, r) {
	return [{
		id: "open",
		label: j("manage:hdUpgrades.viewEditions"),
		icon: o,
		run: n
	}, {
		id: "select",
		label: j(t ? "catalog:mediaActions.deselect" : "catalog:mediaActions.select"),
		icon: s,
		run: r
	}];
}
function ne({ item: n, openItem: r, javTitleHtml: i, javDisplayName: a, srcBadge: o, picked: s, onPick: d, selecting: f }) {
	let p = z(), m = N(), [h, g] = (0, V.useState)(!1), _ = () => r(n.id), v = a(n), y = {
		key: n.id,
		operations: W(n, s, _, () => d(!s))
	}, b = P(), x = n.library_id && b.get(n.library_id)?.color ? n.library_id : void 0;
	return /* @__PURE__ */ (0, H.jsxs)("article", {
		"data-media-card": "",
		"data-jav-card": "",
		"data-queue-card": "",
		"data-goal-id": n.id,
		"data-rectangle-key": n.id,
		"data-library": x,
		"data-selected": s ? "" : void 0,
		onContextMenu: (e) => p.onContextMenu(e, y),
		onKeyDown: (e) => p.onKeyDown(e, y),
		onClickCapture: (e) => {
			e.target.closest("[data-work-context-menu]") || (f || T(e)) && (e.preventDefault(), e.stopPropagation(), d(!s));
		},
		children: [
			p.menu,
			/* @__PURE__ */ (0, H.jsxs)("button", {
				type: "button",
				"data-media-pic": "",
				onClick: _,
				"aria-label": j("manage:hdUpgrades.openVideo", { title: v }),
				style: { "--card-ratio": "1.7777777777777777" },
				children: [
					h ? /* @__PURE__ */ (0, H.jsx)("span", {
						"data-media-nopic": "",
						children: j("manage:hdUpgrades.noPreview")
					}) : /* @__PURE__ */ (0, H.jsx)("span", {
						"data-media-art": "thumb",
						children: /* @__PURE__ */ (0, H.jsx)("img", {
							className: "absolute inset-0 size-full object-contain",
							src: E(n),
							alt: "",
							loading: "lazy",
							"data-goal-cover": "",
							onError: () => g(!0)
						})
					}),
					/* @__PURE__ */ (0, H.jsx)("span", {
						"data-media-badge": "",
						dangerouslySetInnerHTML: { __html: o(n.location, n.cost) }
					}),
					Number(n.duration) > 0 ? /* @__PURE__ */ (0, H.jsx)("span", {
						"data-media-duration": "",
						children: C(n.duration)
					}) : null,
					/* @__PURE__ */ (0, H.jsx)("span", {
						"data-media-check": "",
						children: /* @__PURE__ */ (0, H.jsx)(c, { name: "check" })
					})
				]
			}),
			/* @__PURE__ */ (0, H.jsx)("div", {
				"data-media-meta": "",
				children: /* @__PURE__ */ (0, H.jsxs)("div", {
					"data-media-text": "",
					children: [
						/* @__PURE__ */ (0, H.jsx)("button", {
							type: "button",
							"data-media-title": "",
							onClick: _,
							title: v,
							dangerouslySetInnerHTML: { __html: i(n) }
						}),
						/* @__PURE__ */ (0, H.jsxs)("div", {
							"data-media-byline": "",
							children: [/* @__PURE__ */ (0, H.jsx)("span", {
								"data-media-who": "",
								children: n.library_id ? /* @__PURE__ */ (0, H.jsx)(u, { item: n }) : l[n.location] ?? n.location
							}), /* @__PURE__ */ (0, H.jsx)("span", {
								"data-media-facts": "",
								children: /* @__PURE__ */ (0, H.jsxs)("span", {
									"data-media-size": "",
									children: [/* @__PURE__ */ (0, H.jsx)(c, { name: "hard-drive" }), Number(n.size) > 0 ? w(Number(n.size)) : j("manage:hdUpgrades.unknownSize")]
								})
							})]
						}),
						/* @__PURE__ */ (0, H.jsx)(t, {
							tags: U(n.reason),
							label: (e) => e,
							readOnly: !0,
							title: n.reason || void 0
						})
					]
				})
			}),
			/* @__PURE__ */ (0, H.jsx)("div", {
				"data-jav-actions": "",
				className: "flex flex-wrap gap-2",
				children: /* @__PURE__ */ (0, H.jsx)(e, {
					variant: "secondary",
					size: m ? "small" : "medium",
					onClick: _,
					children: j("manage:hdUpgrades.viewEditions")
				})
			})
		]
	});
}
function G({ toast: t, ...o }) {
	let [s, c] = (0, V.useState)(/* @__PURE__ */ new Map()), x = F(() => c(/* @__PURE__ */ new Map())), T = M(), [k, A] = (0, V.useState)({}), N = JSON.stringify(k), P = N !== "{}", [z, G] = (0, V.useState)(""), K = I({
		queryKey: P || z ? [
			...f,
			N,
			z
		] : f,
		queryFn: ({ signal: e }) => te(e, P ? k : void 0, z),
		placeholderData: (e) => e
	}), q = L("quality-goals", {
		size: (e) => Number(e.size || 0),
		dur: (e) => Number(e.duration || 0),
		new: (e) => e.id
	}), J = K.data, Y = q.sort(J?.items || []), X = (e, t) => {
		e.length && S();
		let n = new Set(e);
		c((e) => new Map([...t ? e : [], ...Y.filter((e) => n.has(e.id)).map((e) => [e.id, e])]));
	}, re = R(!K.isFetching && !K.isError ? (e, t) => X(e.map(Number), t) : void 0, { selecting: x });
	if (K.isPending) return /* @__PURE__ */ (0, H.jsx)(B, { children: /* @__PURE__ */ (0, H.jsx)("div", {
		inert: !0,
		dangerouslySetInnerHTML: { __html: O(j("shell:spinner.loading")) }
	}) });
	if (!J) return /* @__PURE__ */ (0, H.jsx)(B, { children: /* @__PURE__ */ (0, H.jsx)(p, {
		titleKey: "manage:hdUpgrades.loadFailed",
		query: K
	}) });
	if (!Y.length && T !== "list" && !P && !z) return /* @__PURE__ */ (0, H.jsx)(B, { children: /* @__PURE__ */ (0, H.jsx)(r, {
		icon: d,
		title: j("manage:hdUpgrades.emptyTitle"),
		children: j("manage:hdUpgrades.emptyBody")
	}) });
	let Z = [...s.values()], Q = (e) => {
		K.isFetching || K.isError || (e && S(), c((t) => {
			let n = new Map(t);
			for (let t of Y) e ? n.set(t.id, t) : n.delete(t.id);
			return n;
		}));
	}, $ = (e, t) => {
		t && S(), c((n) => {
			let r = new Map(n), i = Y.find((t) => t.id === e);
			return t && i ? r.set(e, i) : r.delete(e), r;
		});
	};
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		"data-quality-goals": "",
		className: "mx-auto w-full max-w-board",
		children: [
			/* @__PURE__ */ (0, H.jsx)(i, {
				label: j("manage:hdUpgrades.summaryLabel"),
				topLabel: j("manage:hdUpgrades.summaryLabel"),
				top: null,
				attrs: {
					"data-catalog-frame": "",
					"data-filter-frame": ""
				},
				bottomClassName: "min-h-12",
				bottom: /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsxs)("span", {
					"data-catalog-summary": "",
					children: [
						/* @__PURE__ */ (0, H.jsxs)("span", {
							"data-catalog-readout": "",
							role: "status",
							children: [
								j("manage:hdUpgrades.summaryLabel"),
								" · ",
								j("manage:hdUpgrades.videoCount", { count: Number(J.total || 0) })
							]
						}),
						/* @__PURE__ */ (0, H.jsx)(a, {
							label: j("manage:hdUpgrades.search"),
							value: z,
							onQuery: (e) => {
								G(e), c(/* @__PURE__ */ new Map());
							}
						}),
						/* @__PURE__ */ (0, H.jsx)(v, {
							label: j("manage:hdUpgrades.selectAll"),
							picked: Y.filter((e) => s.has(e.id)).length,
							total: Y.length,
							onChange: Q
						})
					]
				}), /* @__PURE__ */ (0, H.jsxs)("span", {
					"data-entity-sorts": "",
					children: [/* @__PURE__ */ (0, H.jsx)(n, {}), /* @__PURE__ */ (0, H.jsx)(b, {
						sorts: q.sorts,
						onSort: q.onSort
					})]
				})] })
			}),
			T === "cards" && P ? /* @__PURE__ */ (0, H.jsx)("div", {
				className: "mb-4",
				children: /* @__PURE__ */ (0, H.jsx)(m, {
					table: "quality-goals",
					filters: k,
					onChange: A,
					valueLabel: (e, t) => e === "source" ? l[t] ?? t : t
				})
			}) : null,
			T === "list" ? /* @__PURE__ */ (0, H.jsx)(_, {
				table: "quality-goals",
				label: j("manage:hdUpgrades.summaryLabel"),
				items: Y,
				selected: new Set(s.keys()),
				selecting: x,
				contextOperations: (e) => W(e, s.has(e.id), () => o.openItem(e.id), () => $(e.id, !s.has(e.id))),
				busy: K.isFetching,
				filters: {
					values: k,
					facets: J.column_facets ?? {},
					onChange: A
				},
				filterColumns: {
					size: {
						range: "size",
						value: (e) => e.size
					},
					dur: {
						range: "duration",
						value: (e) => e.duration || null
					},
					source: {
						values: (e) => e.location,
						option: (e) => {
							let t = D(e);
							return {
								label: l[e] || e,
								leading: /* @__PURE__ */ (0, H.jsx)(t, {})
							};
						}
					},
					reason: {
						values: (e) => U(e.reason),
						option: (e) => ({ label: e === "none" ? j("cleanup:shared.none") : e })
					}
				},
				sort: {
					options: q.sorts.map(({ key: e, label: t }) => ({
						id: e,
						label: t
					})),
					sorting: q.sorting,
					onChange: q.setSorting
				},
				rowLabel: (e) => j("manage:hdUpgrades.selectVideo", { title: o.javDisplayName(e) }),
				onPick: (e, t) => $(e.id, t),
				onPickAll: Q,
				onRectangle: X,
				cells: {
					name: (e) => /* @__PURE__ */ (0, H.jsx)(h, {
						name: o.javDisplayName(e),
						onOpen: () => o.openItem(e.id),
						picture: /* @__PURE__ */ (0, H.jsx)(g, {
							src: E(e),
							glyph: "film"
						})
					}),
					library: (e) => /* @__PURE__ */ (0, H.jsx)(u, { item: e }),
					source: (e) => /* @__PURE__ */ (0, H.jsxs)("span", {
						className: "inline-flex items-center gap-1.5",
						children: [/* @__PURE__ */ (0, H.jsx)("span", {
							className: "contents",
							dangerouslySetInnerHTML: { __html: o.srcBadge(e.location, e.cost) }
						}), l[e.location] ?? e.location]
					}),
					dur: (e) => C(e.duration) || "—",
					size: (e) => Number(e.size) > 0 ? w(Number(e.size)) : "—",
					reason: (e) => e.reason || "—",
					actions: (t) => /* @__PURE__ */ (0, H.jsx)("span", {
						className: "flex gap-2",
						children: /* @__PURE__ */ (0, H.jsx)(e, {
							variant: "secondary",
							size: "small",
							onClick: () => o.openItem(t.id),
							children: j("manage:hdUpgrades.viewEditions")
						})
					})
				}
			}) : Y.length ? /* @__PURE__ */ (0, H.jsx)("div", {
				"data-media-grid": "",
				"data-select-mode": x ? "" : void 0,
				...re,
				children: Y.map((e) => /* @__PURE__ */ (0, H.jsx)(ne, {
					item: e,
					...o,
					picked: s.has(e.id),
					onPick: (t) => $(e.id, t),
					selecting: x
				}, e.id))
			}) : /* @__PURE__ */ (0, H.jsx)(r, {
				icon: d,
				title: j("shell:dataTable.empty"),
				children: null
			}),
			/* @__PURE__ */ (0, H.jsx)(y, {
				visible: Z.length > 0,
				label: j("manage:hdUpgrades.dockLabel"),
				count: j("manage:hdUpgrades.selectedCount", { count: Z.length }),
				actions: [],
				children: /* @__PURE__ */ (0, H.jsx)(e, {
					size: "small",
					variant: "ghost",
					onClick: ee,
					children: j("manage:hdUpgrades.clearSelection")
				})
			}),
			K.isError ? /* @__PURE__ */ (0, H.jsx)(p, {
				titleKey: "manage:hdUpgrades.loadFailed",
				query: K
			}) : null,
			Number(J.total || 0) > Y.length ? /* @__PURE__ */ (0, H.jsx)("p", {
				className: "mt-6 text-center text-caption-1-regular text-text-secondary",
				children: j("manage:hdUpgrades.showingFirst", {
					shown: Y.length.toLocaleString(),
					count: Number(J.total)
				})
			}) : null
		]
	});
}
export { G as QualityGoalsPage };

//# debugId=9e58361c-dc94-48e9-854d-604d336a7d75