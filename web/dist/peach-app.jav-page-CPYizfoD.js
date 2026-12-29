(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "a8a2748f-61d4-434c-9567-d5e2c3e5b1db", e._sentryDebugIdIdentifier = "sentry-dbid-a8a2748f-61d4-434c-9567-d5e2c3e5b1db");
	} catch {}
})();
import { $76d00c5a4edb230a$export$76ccd210b9029917 as e, $76d00c5a4edb230a$export$816b5d811295e6bc as t, $76d00c5a4edb230a$export$b59bdbef9ce70de2 as n, $76d00c5a4edb230a$export$f6f0c3fe4ec306ea as r, $76d00c5a4edb230a$export$f850895b287ef28e as i, $ea3928288112382f$export$439d29a4e110a164 as a, ActivityMotion as o, ArtSlot as s, Button as c, ButtonLink as l, COVER_STATE_TITLE as u, CastPopover as d, CatalogDisplayControls as f, CatalogPerformerTile as p, CatalogStudioTile as m, Checkbox as h, ChevronSortDown as g, Chip as _, ColumnFilterAvatar as v, ColumnFilterPopover as ee, ColumnFilterStudioAvatar as y, Combo as b, DataTableFrame as te, E3 as x, EmptyState as S, FilterChoiceList as C, FilterDropdown as w, FilterGlassRows as T, FilterTagStrip as E, FilterToolbarControls as ne, Input as D, JAV_CATALOG_TIERS as re, JAV_LAYOUTS as ie, JAV_PAGE_BODY as ae, JAV_RECOMMENDATION_GRID as oe, JAV_SELECTION_EVENT as se, JAV_TAG_STRIP_SKELETON as ce, JavGlassSearch as le, LinkButton as ue, ListCredits as de, MediaAvatarStack as fe, MenuDialog as pe, Note as me, ONLINE_SORTS as he, ONLINE_STATUS as ge, ONLINE_TABLE_ID as _e, ONLINE_TABLE_KEYS as ve, Pagination as ye, Segments as be, Select as xe, SelectItem as O, SelectionDock as k, SiteLabel as Se, SortKeys as Ce, SourceAvatar as we, Table as A, TableColumnControls as Te, TableColumnRange as Ee, TableColumnResizer as De, TableRangeFields as Oe, TableToolbar as ke, Wt as Ae, __toESM as je, apiGet as Me, appSettingsStore as Ne, avatarInner as j, cardRatio as Pe, castPersonName as M, catalogListSkeletonCellHtml as Fe, columnOrderingFeature as Ie, columnRangeKinds as Le, columnRangeSummary as Re, columnVisibilityFeature as ze, coverFetching as Be, coverFetchingHtml as Ve, coverReason as He, coverStateAction as Ue, createColumnHelper as N, discoveryArtwork as P, discoveryCast as F, dmmPerformerName as We, entityPath as I, errorMessage as Ge, fetchCoverNow as L, flexRender as R, fmtDur as z, gridLayout as Ke, hasSelectionModifier as B, javFacetTiersHtml as qe, javLayout as Je, javTab as Ye, javTagPlaceholdersHtml as Xe, joinList as Ze, keepPreviousData as Qe, leadingGraphemes as $e, librarySuggest as et, logoUrl as V, onlineCatalogCardsHtml as tt, onlineColumns as nt, onlineSorting as rt, onlineStatus as it, outsideTableDateBound as at, readColumnFilters as ot, relayoutCovers as st, require_jsx_runtime as ct, require_react as lt, rowSelectionFeature as H, rowSortingFeature as U, selectRange as W, selectionSummary as ut, storeJavLayout as dt, suppressShiftTextSelection as G, t as K, tableFeatures as ft, takeJavSelection as pt, textLang as mt, useAction as ht, useCatalogView as gt, useDatalistSuggest as _t, useDense as q, useEntityNames as vt, useFilterScope as yt, useHorizontalScroller as bt, useJavAddress as J, useQuery as xt, useQueryClient as St, useRectangleSelection as Y, useTable as Ct, useTablePreferences as wt, useViewGlide as Tt, withinColumnRange as Et, writeColumnFilters as Dt, writeJavQuery as X, xs as Ot } from "./peach-app.js";
// src/react/jav/jav-selection.tsx
var Z = /* @__PURE__ */ je(lt(), 1), Q = ct(), kt = (0, Z.createContext)(null), $ = () => (0, Z.useContext)(kt);
function At(e) {
	let t = $();
	return Y(e ? t?.selectRectangle : void 0, { selecting: !!t?.mode });
}
function jt(e) {
	let t = $()?.visible;
	(0, Z.useEffect)(() => {
		t?.(e);
	}, [e, t]);
}
function Mt({ children: e }) {
	let t = q(), [n, r] = (0, Z.useState)(!1), [i, a] = (0, Z.useState)(/* @__PURE__ */ new Map()), [o, s] = (0, Z.useState)([]), l = (0, Z.useRef)(null), u = (0, Z.useRef)(new URLSearchParams(location.search).get("tab") || ""), d = new Set(i.keys()), f = ut(d, o.map((e) => e.code)), p = (0, Z.useCallback)((e) => {
		s((t) => t.length === e.length && t.every((t, n) => t === e[n]) ? t : e), a((t) => {
			let n = e.filter((e) => t.has(e.code) && t.get(e.code) !== e);
			return n.length ? new Map([...t, ...n.map((e) => [e.code, e])]) : t;
		});
	}, []), m = (0, Z.useCallback)(() => {
		r(!1), a(/* @__PURE__ */ new Map()), l.current = null;
	}, []), h = () => a((e) => {
		let t = new Map(e);
		return o.forEach((e) => f.all ? t.delete(e.code) : t.set(e.code, e)), t;
	});
	return (0, Z.useEffect)(() => {
		let e = (e) => {
			let t = e instanceof CustomEvent ? e.detail : void 0;
			t && t.tab !== u.current || (e.preventDefault(), n && !t?.enter ? m() : r(!0));
		};
		return window.addEventListener(se, e), () => window.removeEventListener(se, e);
	}, [n, m]), (0, Z.useEffect)(() => {
		pt(location.search) && r(!0);
	}, []), (0, Z.useEffect)(() => (n || (a(/* @__PURE__ */ new Map()), l.current = null), document.getElementById("selectMode")?.setAttribute("aria-pressed", String(n)), () => document.getElementById("selectMode")?.setAttribute("aria-pressed", "false")), [n]), (0, Z.useEffect)(() => {
		if (!n) return;
		let e = (e) => {
			e.target.closest("input:not([type=\"checkbox\"],[type=\"radio\"]),textarea,[contenteditable]:not([contenteditable=\"false\"]),dialog,[role=\"dialog\"]") || (e.key === "Escape" && (e.preventDefault(), m()), (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a" && (e.preventDefault(), a((e) => new Map([...e, ...o.map((e) => [e.code, e])]))));
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [
		n,
		m,
		o
	]), /* @__PURE__ */ (0, Q.jsxs)(kt.Provider, {
		value: {
			dense: t,
			mode: n,
			selected: d,
			toggle: (e, t = !1) => {
				r(!0);
				let n = l.current;
				l.current = e.code, a((r) => {
					let i = new Set(r.keys());
					W(i, o.map((e) => e.code), n, e.code, t);
					let a = new Map([
						...r,
						...o.map((e) => [e.code, e]),
						[e.code, e]
					]);
					return new Map([...i].map((e) => [e, a.get(e)]));
				});
			},
			visible: p,
			selectPage: h,
			selectRectangle: (e, t) => {
				if (!n && !e.length) return;
				n || r(!0);
				let i = new Set(e);
				l.current = e.at(-1) ?? null, a((e) => new Map([...t ? e : [], ...o.filter((e) => i.has(e.code)).map((e) => [e.code, e])]));
			},
			close: m,
			all: f.all,
			mixed: f.mixed
		},
		children: [/* @__PURE__ */ (0, Q.jsx)("div", {
			"data-jav-selection": "",
			"data-select-mode": n ? "" : void 0,
			className: "flex min-w-0 flex-col gap-4",
			children: e
		}), /* @__PURE__ */ (0, Q.jsx)(k, {
			visible: n,
			count: K("catalog:javSelection.selectedCount", { count: i.size }),
			label: K("catalog:javSelection.dockLabel"),
			actions: [],
			leading: /* @__PURE__ */ (0, Q.jsx)(c, {
				size: "small",
				variant: "secondary",
				disabled: !o.length,
				onClick: h,
				children: /* @__PURE__ */ (0, Q.jsx)("span", {
					"data-copy-key": `jav.selection.page.${f.all ? "clear" : "all"}`,
					children: f.all ? K("catalog:javSelection.deselectPage") : K("catalog:javSelection.selectPage")
				})
			}),
			children: /* @__PURE__ */ (0, Q.jsx)(c, {
				size: "small",
				variant: "ghost",
				onClick: m,
				children: K("catalog:javSelection.exit")
			})
		})]
	});
}
// src/react/components/performer-credit.tsx
function Nt(e) {
	return e.id ? I("performer", e.name, e.id) : e.source_url;
}
function Pt({ name: e, title: t, href: n, external: r, icon: i, onFilter: a }) {
	let o = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [i ? /* @__PURE__ */ (0, Q.jsx)("svg", {
		viewBox: "0 0 24 24",
		"aria-hidden": "true",
		children: /* @__PURE__ */ (0, Q.jsx)("use", { href: "#i-user-round" })
	}) : null, /* @__PURE__ */ (0, Q.jsx)("span", {
		"data-external-link-label": r && !a ? "" : void 0,
		children: e
	})] });
	return a ? /* @__PURE__ */ (0, Q.jsx)("button", {
		type: "button",
		"data-media-who": "",
		"data-inline-action": "",
		title: t,
		onClick: a,
		children: o
	}) : n ? /* @__PURE__ */ (0, Q.jsx)("a", {
		"data-media-who": "",
		"data-inline-action": "",
		href: n,
		title: t,
		...r ? {
			target: "_blank",
			rel: "noopener noreferrer"
		} : {},
		children: o
	}) : /* @__PURE__ */ (0, Q.jsx)("span", {
		"data-media-who": "",
		title: t,
		children: o
	});
}
// src/react/jav/discovery-faces.tsx
function Ft({ person: e, name: t, title: n, icon: r, onFilter: i }) {
	return t ? /* @__PURE__ */ (0, Q.jsx)(Q.Fragment, { children: /* @__PURE__ */ (0, Q.jsx)(Pt, {
		name: t,
		title: n,
		href: Nt(e ?? { name: t }),
		icon: r,
		external: !!e?.source_url && !e.id,
		onFilter: i && e ? () => i(e) : void 0
	}) }) : null;
}
function It({ item: e, limit: t = 5 }) {
	vt();
	let n = F(e.performer_refs, e.performers).slice(0, t).map((t) => {
		let n = t.source_avatar && t.source_actor_id && !t.has_image && !t.has_avatar ? { children: /* @__PURE__ */ (0, Q.jsx)(we, {
			code: e.code,
			person: t
		}) } : { dangerouslySetInnerHTML: { __html: j(t.name, t, null) } }, r = K("catalog:javDiscovery.openActress", { name: M(t) });
		return /* @__PURE__ */ (0, Q.jsx)("a", {
			"data-media-avatar": "",
			href: Nt(t),
			"aria-label": r,
			...t.source_url && !t.id ? {
				target: "_blank",
				rel: "noopener noreferrer"
			} : {},
			...n
		}, t.dmm_id || t.name);
	});
	return /* @__PURE__ */ (0, Q.jsx)(fe, { faces: n });
}
// src/react/jav/jav-facets.tsx
function Lt(e, t, n, r) {
	let i = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = new Map(t(r).map((e) => [n(e), e]));
		for (let [t, n] of e) {
			let e = i.get(t);
			e ? e.count += 1 : i.set(t, {
				id: t,
				value: n,
				count: 1
			});
		}
	}
	return [...i.values()].sort((e, t) => Number(r.includes(t.id)) - Number(r.includes(e.id)) || t.count - e.count);
}
function Rt({ person: e, count: t, pressed: n, onClick: r }) {
	vt();
	let i = M(e);
	return /* @__PURE__ */ (0, Q.jsx)(p, {
		name: i,
		pressed: n,
		onClick: r,
		ringHtml: j(e.name, e, null),
		title: K("catalog:javReleases.facetCount", {
			name: i,
			count: t
		})
	});
}
function zt({ studio: e }) {
	let [t, n] = (0, Z.useState)(!1);
	return e.has_logo && !t ? /* @__PURE__ */ (0, Q.jsx)("img", {
		"data-list-studio-mark": "",
		src: V(e.name, "icon", e.logo_version),
		alt: "",
		width: 16,
		height: 16,
		loading: "lazy",
		decoding: "async",
		onError: () => n(!0)
	}) : /* @__PURE__ */ (0, Q.jsx)("span", {
		"data-list-studio-mark": "",
		"aria-hidden": !0,
		children: $e(e.name, 1)
	});
}
function Bt({ studio: e, count: t, pressed: n, onClick: r, showCount: i = !0 }) {
	return /* @__PURE__ */ (0, Q.jsx)(m, {
		name: e.name,
		logo: e.has_logo ? V(e.name, "icon", e.logo_version) : void 0,
		fallback: $e(e.name, 2),
		pressed: n,
		onClick: r,
		title: K("catalog:javReleases.facetCount", {
			name: e.name,
			count: t
		}),
		children: i ? /* @__PURE__ */ (0, Q.jsx)("span", {
			"data-count-badge": "",
			children: t
		}) : null
	});
}
function Vt({ name: e, studio: t }) {
	return /* @__PURE__ */ (0, Q.jsxs)("span", {
		"data-list-library": "",
		title: e,
		children: [/* @__PURE__ */ (0, Q.jsx)(zt, { studio: t || {
			name: e,
			has_logo: !1
		} }), /* @__PURE__ */ (0, Q.jsx)("span", { children: e })]
	});
}
function Ht({ studio: e }) {
	return /* @__PURE__ */ (0, Q.jsxs)("span", {
		className: "inline-flex min-w-0 items-center gap-1.5",
		children: [/* @__PURE__ */ (0, Q.jsx)(y, { studio: e }), /* @__PURE__ */ (0, Q.jsx)("span", {
			className: "truncate",
			children: e.name
		})]
	});
}
function Ut({ studio: e }) {
	if (!e.entity_id) return null;
	let t = K("catalog:libraryAssistant.openLibrary");
	return /* @__PURE__ */ (0, Q.jsx)(l, {
		href: I("studio", e.name, e.entity_id),
		variant: "ghost",
		size: "small",
		iconOnly: !0,
		leadingIcon: Ot,
		"aria-label": `${t} · ${e.name}`,
		title: t
	});
}
// src/react/jav/discovery-card.tsx
var Wt = "relative inline-grid place-items-center overflow-hidden rounded-2lg bg-background-tertiary-default";
function Gt({ item: e, readOnly: t }) {
	let n = ht(), [r, i] = (0, Z.useState)("");
	(0, Z.useSyncExternalStore)(Be.subscribe, Be.revision);
	let a = e.cover_state;
	if (!a) return /* @__PURE__ */ (0, Q.jsx)("span", {
		"data-media-nopic": "",
		children: K("catalog:shared.noCover")
	});
	if (a === "fetching" || Be.has(e.code)) return /* @__PURE__ */ (0, Q.jsx)("span", { dangerouslySetInnerHTML: { __html: Ve() } });
	let s = () => {
		n.run("cover", (t) => L(e.code, t), (e) => {
			e.has_cover || i(e.message || K("catalog:javDiscovery.noOfficialCover"));
		});
	}, l = r || n.error ? "missing" : a, d = n.error || r || He(e);
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-cover-state": l,
		className: "flex max-w-full flex-col items-center gap-1.5 px-4 text-center",
		children: [
			l === "queued" ? /* @__PURE__ */ (0, Q.jsx)(o, {
				kind: "clock",
				size: "card",
				still: !0
			}) : null,
			/* @__PURE__ */ (0, Q.jsx)("span", {
				"data-media-nopic": "",
				children: u[l]
			}),
			d ? /* @__PURE__ */ (0, Q.jsx)("span", {
				className: "line-clamp-3 text-caption-1-regular text-text-secondary",
				title: d,
				children: d
			}) : null,
			t ? null : /* @__PURE__ */ (0, Q.jsx)(c, {
				size: "small",
				variant: "secondary",
				className: "mt-1",
				onClick: s,
				children: Ue(l)
			})
		]
	});
}
function Kt({ item: e, layout: t, javImage: n, readOnly: r, navigate: i, tag: a = "", onTag: o, badge: c, onFilterPerson: u, studioFilter: f }) {
	vt();
	let p = !!u, m = $(), h = e.code ? m : null, g = h?.selected.has(e.code), _ = !p && !!m?.dense, v = F(e.performer_refs, e.performers), ee = Ze(v.map(M)), y = v[0], b = y ? M(y) : "", te = p && e.duration ? z(e.duration) : "", x = P(e, t, n), S = e.asset_id ? `/assets/${e.asset_id}` : e.code ? `/works/${encodeURIComponent(e.code)}` : e.link, C = !e.code && !!e.link, w = () => {
		C ? window.open(S, "_blank", "noopener") : i(S);
	}, T = /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
		/* @__PURE__ */ (0, Q.jsx)("b", { children: e.code }),
		" ",
		e.title ? /* @__PURE__ */ (0, Q.jsx)("span", {
			lang: mt(e.title),
			children: e.title
		}) : K("catalog:javDiscovery.titleNotFound")
	] }), E = {
		href: S,
		...C ? {
			target: "_blank",
			rel: "noopener noreferrer"
		} : {},
		onClick: (e) => {
			C || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0 || (e.preventDefault(), w());
		}
	};
	return /* @__PURE__ */ (0, Q.jsxs)("article", {
		"data-media-card": "",
		"data-jav-card": "",
		"data-rectangle-key": e.code || void 0,
		"data-selected": g ? "" : void 0,
		onMouseDown: G,
		onClickCapture: (t) => {
			t.target.closest("[data-work-context-menu], [data-cast-popover]") || h && (h.mode || B(t)) && (t.preventDefault(), t.stopPropagation(), h.toggle(e, t.shiftKey));
		},
		onClick: (e) => {
			e.target.closest("a,button,input,[role=\"dialog\"]") || w();
		},
		children: [
			x ? /* @__PURE__ */ (0, Q.jsxs)("a", {
				...E,
				"data-work-card-link": "",
				tabIndex: -1,
				"aria-label": K("catalog:javDiscovery.viewDetails", { code: e.code || e.title }),
				"data-media-pic": "",
				"data-jav-cover-box": "",
				className: Wt,
				children: [/* @__PURE__ */ (0, Q.jsx)(s, {
					artwork: {
						kind: "cover",
						html: x
					},
					identity: P(e, "small", n),
					relayout: (e) => st(e, t)
				}), te ? /* @__PURE__ */ (0, Q.jsx)("span", {
					"data-media-duration": "",
					children: te
				}) : null]
			}) : /* @__PURE__ */ (0, Q.jsx)("div", {
				"data-media-pic": "",
				"data-jav-cover-box": "",
				className: Wt,
				children: /* @__PURE__ */ (0, Q.jsx)(Gt, {
					item: e,
					readOnly: r
				})
			}),
			h?.mode ? /* @__PURE__ */ (0, Q.jsx)("button", {
				type: "button",
				"data-media-check": "",
				tabIndex: -1,
				"aria-label": K("catalog:javDiscovery.select", { code: e.code }),
				"aria-pressed": !!g,
				children: /* @__PURE__ */ (0, Q.jsx)("svg", {
					viewBox: "0 0 24 24",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, Q.jsx)("use", { href: "#i-check" })
				})
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-media-meta": "",
				children: [/* @__PURE__ */ (0, Q.jsx)(It, {
					item: e,
					limit: p ? 3 : void 0
				}), /* @__PURE__ */ (0, Q.jsxs)("div", {
					"data-media-text": "",
					children: [
						/* @__PURE__ */ (0, Q.jsx)("h3", {
							"data-jav-title": "",
							"data-media-title": "",
							title: `${e.code} · ${e.title || K("catalog:javDiscovery.titleNotFound")}`,
							children: h?.mode ? /* @__PURE__ */ (0, Q.jsx)("button", {
								type: "button",
								className: "text-start focus-visible:outline-border-focus-ring",
								"aria-label": K("catalog:javDiscovery.select", { code: e.code }),
								"aria-pressed": !!g,
								children: T
							}) : /* @__PURE__ */ (0, Q.jsx)("a", {
								...E,
								"data-work-card-link": "",
								className: "no-underline focus-visible:outline-border-focus-ring",
								children: T
							})
						}),
						/* @__PURE__ */ (0, Q.jsxs)("div", {
							"data-media-byline": "",
							children: [
								/* @__PURE__ */ (0, Q.jsx)(Ft, {
									person: y,
									name: b,
									title: ee,
									onFilter: u,
									icon: !0
								}),
								/* @__PURE__ */ (0, Q.jsx)(d, {
									people: v,
									total: e.performer_total,
									assetId: e.asset_id ?? void 0,
									code: e.code,
									onFilter: u
								}),
								e.release_date || f && e.studio_ref ? /* @__PURE__ */ (0, Q.jsxs)("span", {
									"data-media-facts": "",
									children: [e.release_date ? /* @__PURE__ */ (0, Q.jsxs)("time", {
										"data-media-release": "",
										dateTime: e.release_date,
										children: [/* @__PURE__ */ (0, Q.jsx)("svg", {
											viewBox: "0 0 24 24",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, Q.jsx)("use", { href: "#i-calendar" })
										}), e.release_date]
									}) : null, f && e.studio_ref ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("button", {
										"data-media-who": "",
										"data-inline-action": "",
										type: "button",
										"aria-pressed": f.selected,
										title: e.studio_ref.name,
										onClick: f.onPress,
										children: /* @__PURE__ */ (0, Q.jsx)(Ht, { studio: e.studio_ref })
									}), /* @__PURE__ */ (0, Q.jsx)(Ut, { studio: {
										name: e.studio_ref.name,
										entity_id: f.entityId
									} })] }) : null]
								}) : null
							]
						}),
						/* @__PURE__ */ (0, Q.jsxs)("div", {
							"data-jav-tags": "",
							"data-media-tags": "",
							children: [c, (e.tags || []).slice(0, 4).map((e) => /* @__PURE__ */ (0, Q.jsx)("button", {
								type: "button",
								"data-media-tag": "",
								"aria-pressed": typeof a == "string" ? a === e : a.includes(e),
								onClick: () => o?.(a === e ? "" : e),
								children: e
							}, e))]
						})
					]
				})]
			}),
			h?.mode ? null : /* @__PURE__ */ (0, Q.jsx)("div", {
				"data-jav-actions": "",
				"data-compact": _ ? "" : void 0,
				"data-has-source": e.link ? "" : void 0,
				className: "flex flex-wrap gap-2",
				children: e.link ? /* @__PURE__ */ (0, Q.jsx)(l, {
					"data-button-link": "",
					"data-jav-source": "",
					variant: "secondary",
					size: _ ? "small" : "medium",
					iconOnly: _,
					"aria-label": K("catalog:shared.viewOnSite"),
					title: K("catalog:shared.viewOnSite"),
					leadingIcon: _ ? Ae : void 0,
					trailingIcon: _ ? void 0 : Ae,
					href: e.link,
					target: "_blank",
					rel: "noopener noreferrer",
					children: _ ? null : p ? /* @__PURE__ */ (0, Q.jsx)(Se, {
						site: "dmm",
						label: "DMM"
					}) : /* @__PURE__ */ (0, Q.jsx)("span", {
						"data-external-link-label": "",
						children: K("catalog:shared.viewOnSite")
					})
				}) : null
			})
		]
	});
}
// src/react/jav/jav-code-filter.tsx
function qt(e) {
	return e.normalize("NFKC").toLowerCase().replace(/[\s_\-‐‑‒–—―]+/g, "");
}
function Jt(e, t) {
	return qt(e).includes(qt(t));
}
function Yt({ value: e, onChange: t }) {
	let [n, r] = (0, Z.useState)(e), i = K("catalog:columnFilter.search", { column: K("catalog:shared.code") });
	return /* @__PURE__ */ (0, Q.jsxs)("form", {
		className: "flex flex-col gap-3 p-3",
		"data-copy-interact": "",
		onSubmit: (e) => {
			e.preventDefault(), qt(n) && t(n.trim());
		},
		children: [/* @__PURE__ */ (0, Q.jsx)(D, {
			size: "small",
			label: i,
			value: n,
			onChange: r,
			maxLength: 80
		}), /* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "flex justify-end gap-2",
			children: [/* @__PURE__ */ (0, Q.jsx)(c, {
				variant: "ghost",
				size: "small",
				type: "button",
				disabled: !e,
				onClick: () => t(""),
				children: K("catalog:shared.clearFilters")
			}), /* @__PURE__ */ (0, Q.jsx)(c, {
				size: "small",
				type: "submit",
				disabled: !qt(n),
				children: K("follow:shared.search")
			})]
		})]
	});
}
// src/react/jav/online-catalog-table.tsx
var Xt = ft({
	rowSortingFeature: U,
	rowSelectionFeature: H,
	columnVisibilityFeature: ze,
	columnOrderingFeature: Ie
}), Zt = [{
	id: "select",
	label: K("catalog:javReleases.selectVideos"),
	width: 44,
	min: 44,
	max: 44,
	required: !0
}, ...nt], Qt = K("catalog:javTabs.online");
function $t({ items: a, waiting: o, javImage: c, maker: l, genres: u, sorting: f, headers: p, empty: m, onSort: _, onFilter: v, onStudio: ee, onTag: y }) {
	let b = $(), x = !!b?.mode, S = !o && a.some((e) => e.code), C = wt(_e, Zt, ve), w = (0, Z.useMemo)(() => {
		let e = N();
		return e.columns(Zt.map((t) => e.accessor((e) => {
			switch (t.id) {
				case "release": return e.release_date;
				case "dur": return e.duration;
				case "code": return e.code;
				default: return;
			}
		}, {
			id: t.id,
			header: t.label,
			enableSorting: he.some(([e]) => e === t.id)
		})));
	}, []), T = Ct({
		features: Xt,
		columns: w,
		data: a,
		getRowId: (e) => e.catalogId,
		manualSorting: !0,
		state: {
			sorting: [{
				id: f.sort,
				desc: f.dir === "desc"
			}],
			rowSelection: Object.fromEntries(a.filter((e) => e.code && b?.selected.has(e.code)).map((e) => [e.catalogId, !0])),
			columnOrder: C.columnOrder,
			columnVisibility: {
				...C.visibility,
				select: x
			}
		},
		onSortingChange: (e) => {
			let t = [{
				id: f.sort,
				desc: f.dir === "desc"
			}], [n] = typeof e == "function" ? e(t) : e, r = he.find(([e]) => e === n?.id)?.[0];
			r && n && _(r, n.desc ? "desc" : "asc");
		}
	}), E = T.getHeaderGroups()[0].headers, ne = (e, t) => {
		switch (e) {
			case "select": return t.code ? /* @__PURE__ */ (0, Q.jsx)(h, {
				"data-table-selection": "",
				slot: null,
				"aria-label": K("catalog:javDiscovery.select", { code: t.code }),
				isSelected: b?.selected.has(t.code),
				onChange: () => b?.toggle(t)
			}) : null;
			case "name": {
				let e = P(t, "small", c), n = t.code ? `/works/${encodeURIComponent(t.code)}` : t.link, r = t.code ? {} : {
					target: "_blank",
					rel: "noopener noreferrer"
				}, i = (e) => {
					t.code && b && (x || B(e)) && (e.preventDefault(), b.toggle(t, e.shiftKey));
				};
				return /* @__PURE__ */ (0, Q.jsxs)("div", {
					"data-list-identity": "",
					children: [/* @__PURE__ */ (0, Q.jsx)("a", {
						"data-list-open": "",
						href: n,
						onClick: i,
						tabIndex: -1,
						"aria-hidden": !0,
						...r,
						children: /* @__PURE__ */ (0, Q.jsx)("span", {
							"data-list-picture": "",
							children: e ? /* @__PURE__ */ (0, Q.jsx)(s, {
								artwork: {
									kind: "cover",
									html: e
								},
								relayout: (e) => st(e, "small")
							}) : /* @__PURE__ */ (0, Q.jsx)("span", { children: K("catalog:shared.noCover") })
						})
					}), /* @__PURE__ */ (0, Q.jsx)("span", {
						"data-list-text": "",
						children: /* @__PURE__ */ (0, Q.jsxs)("a", {
							"data-list-work-link": "",
							href: n,
							onClick: i,
							title: t.code ? `${t.code} · ${t.title}` : t.title,
							...r,
							children: [t.code ? /* @__PURE__ */ (0, Q.jsx)("span", {
								"data-list-code": "",
								className: "text-body-2-regular text-text-primary",
								children: t.code
							}) : null, /* @__PURE__ */ (0, Q.jsx)("span", {
								"data-list-name": "",
								"data-external-link-label": t.code ? void 0 : "",
								lang: mt(t.title),
								children: t.title
							})]
						})
					})]
				});
			}
			case "people": {
				let e = F(t.performer_refs, t.performers), n = e[0];
				if (!n) return "—";
				let r = M(n);
				return /* @__PURE__ */ (0, Q.jsx)(de, {
					avatar: /* @__PURE__ */ (0, Q.jsx)(It, { item: t }),
					cast: /* @__PURE__ */ (0, Q.jsx)(d, {
						people: e,
						code: t.code,
						onFilter: v
					}),
					children: /* @__PURE__ */ (0, Q.jsx)(Ft, {
						person: n,
						name: r,
						title: n.name,
						onFilter: v
					})
				});
			}
			case "studio": {
				let e = t.studioOption;
				return e ? /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex min-w-0 items-center gap-1",
					children: [/* @__PURE__ */ (0, Q.jsx)("button", {
						type: "button",
						"data-inline-action": "",
						className: "min-w-0 max-w-full cursor-pointer",
						"aria-pressed": l === e.id,
						onClick: () => ee(e.id),
						children: /* @__PURE__ */ (0, Q.jsx)(Vt, {
							name: t.studio,
							studio: e
						})
					}), /* @__PURE__ */ (0, Q.jsx)(Ut, { studio: e })]
				}) : "—";
			}
			case "tags": return t.tagOptions.length ? /* @__PURE__ */ (0, Q.jsx)("div", {
				"data-media-tags": "",
				"data-list-tags": "",
				children: t.tagOptions.map((e) => /* @__PURE__ */ (0, Q.jsx)("button", {
					type: "button",
					"data-media-tag": "",
					"aria-pressed": u.includes(e.id),
					onClick: () => y(e.id),
					children: e.name
				}, e.id))
			}) : "—";
			case "release": return /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-col gap-1",
				children: [t.release_date ? /* @__PURE__ */ (0, Q.jsx)("time", {
					dateTime: t.release_date,
					children: t.release_date
				}) : "—", t.preOrder ? /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "text-caption-1-regular text-text-secondary",
					children: K("catalog:javOnline.preOrder")
				}) : null]
			});
			case "dur": return z(t.duration) || "—";
			case "code": return t.code || "—";
			default: return /* @__PURE__ */ (0, Q.jsx)(ue, {
				href: t.link,
				target: "_blank",
				rel: "noopener noreferrer",
				title: t.link,
				size: "small",
				trailingIcon: Ae,
				children: /* @__PURE__ */ (0, Q.jsx)(Se, {
					site: "dmm",
					label: "DMM"
				})
			});
		}
	};
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-catalog-view-mode": "list",
		"data-catalog-table": "",
		"data-release-table": "",
		"data-online-catalog-table": "",
		className: "flex min-w-0 flex-col gap-4",
		children: [/* @__PURE__ */ (0, Q.jsx)(ke, {
			className: "flex flex-wrap justify-end gap-2",
			label: K("shell:dataTable.toolbar", { label: Qt }),
			children: /* @__PURE__ */ (0, Q.jsx)("div", {
				"data-toolbar-actions": "",
				children: /* @__PURE__ */ (0, Q.jsx)(Te, {
					preferences: C,
					label: Qt
				})
			})
		}), /* @__PURE__ */ (0, Q.jsx)(te, {
			follow: !0,
			preferences: C,
			rectangleSelecting: x,
			onRectangle: S ? b?.selectRectangle : void 0,
			onRowClick: S && b ? (e, t) => {
				if (!x && !B(t)) return;
				let n = T.getRow(e)?.original;
				n?.code && b.toggle(n, t.shiftKey);
			} : void 0,
			children: /* @__PURE__ */ (0, Q.jsxs)(A, {
				size: "sm",
				"aria-label": Qt,
				sortDescriptor: {
					column: f.sort,
					direction: f.dir === "asc" ? "ascending" : "descending"
				},
				onSortChange: (e) => T.setSorting([{
					id: String(e.column),
					desc: e.direction === "descending"
				}]),
				children: [/* @__PURE__ */ (0, Q.jsxs)(i, { children: [E.map((e) => {
					let n = e.id;
					return n === "select" ? /* @__PURE__ */ (0, Q.jsx)(t, {
						id: n,
						"aria-label": K("catalog:javReleases.selectVideos"),
						...C.columnProps(n),
						children: /* @__PURE__ */ (0, Q.jsx)(h, {
							"data-table-selection": "",
							slot: null,
							"aria-label": K("catalog:catalogList.selectAllOnPage"),
							isSelected: b?.all,
							isIndeterminate: b?.mixed,
							isDisabled: !S,
							onChange: b?.selectPage
						})
					}, n) : /* @__PURE__ */ (0, Q.jsx)(t, {
						id: n,
						isRowHeader: n === "name",
						allowsSorting: e.column.getCanSort(),
						...C.columnProps(n),
						children: ({ sortDirection: t }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
							className: "flex items-center gap-0.5",
							children: [p[n] ?? R(e.column.columnDef.header, e.getContext()), e.column.getCanSort() ? /* @__PURE__ */ (0, Q.jsx)("span", {
								"data-sort-indicator": !0,
								"data-direction": t || void 0,
								children: /* @__PURE__ */ (0, Q.jsx)(g, {})
							}) : null]
						}), /* @__PURE__ */ (0, Q.jsx)(De, {
							preferences: C,
							id: n
						})] })
					}, n);
				}), /* @__PURE__ */ (0, Q.jsx)(t, {
					id: "remaining-space",
					"aria-label": K("catalog:catalogList.rowSpacer"),
					"data-table-space": "",
					width: C.spaceWidth,
					minWidth: 0
				})] }), /* @__PURE__ */ (0, Q.jsx)(e, {
					renderEmptyState: () => m,
					children: o ? Array.from({ length: 6 }, (e, t) => /* @__PURE__ */ (0, Q.jsxs)(n, {
						id: `skeleton-${t}`,
						"data-list-skeleton-row": "",
						"aria-hidden": "true",
						children: [E.map((e) => /* @__PURE__ */ (0, Q.jsx)(r, { children: e.id === "select" ? null : /* @__PURE__ */ (0, Q.jsx)("span", { dangerouslySetInnerHTML: { __html: Fe(e.id, !0) } }) }, e.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
					}, t)) : T.getRowModel().rows.map((e) => /* @__PURE__ */ (0, Q.jsxs)(n, {
						id: e.id,
						"data-catalog-row": "",
						"data-release-row": "",
						"data-rectangle-key": e.original.code || void 0,
						"data-rectangle-disabled": !e.original.code || void 0,
						"data-board-selected": e.getIsSelected() || void 0,
						children: [e.getVisibleCells().map((t) => /* @__PURE__ */ (0, Q.jsx)(r, { children: ne(t.column.id, e.original) }, t.id)), /* @__PURE__ */ (0, Q.jsx)(r, { "data-table-space": "" })]
					}, e.id))
				})]
			})
		})]
	});
}
// src/react/jav/online-catalog.tsx
var en = et(["performer"]), tn = [];
async function nn(e, t) {
	let n = !1, r = (await Promise.all(e.items.map(async (e) => {
		if (!e.cover_url) return null;
		try {
			let n = await fetch(e.cover_url, {
				method: "HEAD",
				signal: t
			});
			if (n.ok && n.headers.get("content-type")?.startsWith("image/")) return e;
			if (n.status === 404 || n.status === 410) return null;
		} catch (e) {
			if (t.aborted) throw e;
		}
		return n = !0, null;
	}))).filter((e) => e !== null);
	return {
		...e,
		items: r,
		coverUnverified: n,
		coverOmitted: r.length < e.items.length
	};
}
function rn() {
	let e = new URLSearchParams(location.search);
	return {
		performer: e.get("performer") || "",
		actress: e.get("actress") || "",
		date: e.get("date") || "",
		maker: e.get("maker") || "",
		genre: e.get("genre") || "",
		page: Math.max(1, Math.floor(Number(e.get("page"))) || 1)
	};
}
var an = ["release", "dur"], on = new Intl.Collator(void 0, {
	numeric: !0,
	sensitivity: "base"
});
function sn(e, { sort: t, dir: n }) {
	if (t === "release" && n === "desc") return e;
	let r = (e) => t === "dur" ? e.duration : t === "code" ? e.code : e.date;
	return [...e].sort((e, t) => {
		let i = r(e), a = r(t);
		if (!i || !a) return Number(!i) - Number(!a);
		let o = typeof i == "number" && typeof a == "number" ? i - a : on.compare(String(i), String(a));
		return n === "asc" ? o : -o;
	});
}
function cn(e) {
	return e ? e.split(",") : [];
}
function ln(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = n.get(r.name);
		(!e || !t.includes(e.id) && t.includes(r.id)) && n.set(r.name, r);
	}
	return [...n.values()];
}
function un({ filters: e, data: t, people: n, selected: r, personLabel: i, pending: a, error: o, go: s, close: l }) {
	let [u, d] = (0, Z.useState)(i), f = _t("online-performer", u, en), p = (t, n) => {
		s({
			...e,
			performer: t,
			actress: n,
			page: 1
		}), l();
	};
	return /* @__PURE__ */ (0, Q.jsxs)(pe, {
		"aria-label": K("follow:addJavFeed.actressName"),
		className: "py-3 outline-none",
		children: [/* @__PURE__ */ (0, Q.jsxs)("form", {
			className: "flex flex-col gap-3 px-3",
			onSubmit: (t) => {
				t.preventDefault();
				let n = u.trim();
				n === i ? p(e.performer, r) : p(n, "");
			},
			"data-copy-interact": "",
			children: [
				/* @__PURE__ */ (0, Q.jsx)(D, {
					size: "small",
					label: K("follow:addJavFeed.actressName"),
					value: u,
					onChange: d,
					maxLength: 120,
					ref: f.bind
				}),
				f.list,
				!a && t && t.performer_options.length > 1 ? /* @__PURE__ */ (0, Q.jsx)(xe, {
					size: "sm",
					"aria-label": K("catalog:javOnline.performerPage"),
					prefix: K("catalog:javOnline.performerPage"),
					selectedKey: t.selected_actress,
					onSelectionChange: (t) => {
						t !== null && p(e.performer, String(t));
					},
					children: t.performer_options.map((e) => /* @__PURE__ */ (0, Q.jsx)(O, {
						id: e.id,
						children: M({
							...e,
							id: e.entity_id,
							dmm_id: e.id
						})
					}, e.id))
				}) : null,
				/* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex justify-end gap-2",
					children: [e.performer || e.actress ? /* @__PURE__ */ (0, Q.jsx)(c, {
						size: "small",
						variant: "ghost",
						type: "button",
						onClick: () => p("", ""),
						children: K("catalog:rangeFilter.clear")
					}) : null, /* @__PURE__ */ (0, Q.jsx)(c, {
						size: "small",
						type: "submit",
						children: K("follow:shared.search")
					})]
				})
			]
		}), a || n.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "mt-2",
			children: [/* @__PURE__ */ (0, Q.jsx)("p", {
				className: "mb-1 px-3 text-caption-1-regular text-text-secondary",
				children: K("catalog:javOnline.facetScope")
			}), /* @__PURE__ */ (0, Q.jsx)(C, {
				pending: a,
				withAvatar: !0,
				choices: n.map(({ id: e, value: t, count: n }) => ({
					id: e,
					count: n,
					label: M(t),
					searchTerms: [
						t.name,
						t.source_name || "",
						t.source_zh_cn || ""
					],
					selected: e === r,
					leading: /* @__PURE__ */ (0, Q.jsx)(v, { person: t })
				})),
				onSelect: (e) => {
					let t = n.find((t) => t.id === e)?.value;
					t && p(e === r ? "" : t.source_name || t.name, e === r ? "" : e);
				}
			})]
		}) : o ? /* @__PURE__ */ (0, Q.jsx)("div", {
			className: "px-3 pt-2",
			children: /* @__PURE__ */ (0, Q.jsx)(me, {
				tone: "error",
				children: Ge(o)
			})
		}) : null]
	});
}
function dn({ navigate: e, query: t = "" }) {
	let n = vt(), [r, i] = (0, Z.useState)(rn), [o, s] = (0, Z.useState)(rt), [l, u] = (0, Z.useState)(() => new URLSearchParams(location.search).get("code") || ""), [d, p] = (0, Z.useState)(() => {
		let { release: e, dur: t } = ot(new URLSearchParams(location.search).get("column_filters") || void 0);
		return {
			release: e,
			dur: t
		};
	}), [m, h] = (0, Z.useState)(it), [g, v] = (0, Z.useState)({}), [te, C] = (0, Z.useState)(""), D = Ne();
	(0, Z.useSyncExternalStore)(D.subscribe, D.version, D.version);
	let ae = gt(), se = Je(), ue = Pe(Ke({
		active: !0,
		home: !1,
		portrait: !1
	})), de = K("catalog:javTabs.online"), fe = K("catalog:shared.performers"), pe = K("catalog:shared.label"), _e = K("catalog:shared.tags"), ve = K("catalog:catalogList.releaseDate"), xe = St(), O = xt({
		queryKey: ["jav-catalog", r],
		retry: !1,
		refetchOnWindowFocus: !1,
		staleTime: 3e5,
		placeholderData: Qe,
		queryFn: async ({ signal: e }) => nn(await Me(`/api/jav/catalog?${new URLSearchParams({
			...r,
			page: String(r.page)
		})}`, e), e)
	}), k = O.isPending || O.isPlaceholderData, Se = O.isPending, we = O.data ? void 0 : O.error;
	(0, Z.useEffect)(() => {
		let e = O.data;
		if (k || !e || e.page === r.page) return;
		let t = {
			...r,
			page: e.page
		};
		xe.setQueryData(["jav-catalog", t], e), i(t), X({ page: e.page > 1 ? String(e.page) : "" });
	}, [
		r,
		O.data,
		xe,
		k
	]);
	let A = (e, t = {}) => {
		i(e), X({
			...e,
			...t,
			page: e.page > 1 ? String(e.page) : ""
		});
	}, Te = (e, t) => {
		s({
			sort: e,
			dir: t
		}), X({
			sort: e === "release" ? "" : e,
			dir: t === "asc" ? "asc" : ""
		});
	}, De = bt(), ke = bt(), Ae = bt(), je = (0, Z.useRef)(null), j = (0, Z.useRef)(null), Fe = yt(m), Ie = (e) => {
		h(e), X({ status: e === "all" ? "" : e });
	}, ze = !!(r.performer || r.actress), Be = ze ? "online-performer" : r.maker ? "online-studio" : r.genre ? "online-tags" : "", Ve = te || Be, He = Tt(j, je, "[data-glide-anchor]", Ve), Ue = (e) => ({
		anchor: Ve === e,
		onPointerEnter: He.hover,
		onOpenChange: (t) => C((n) => t ? e : n === e ? "" : n)
	}), N = r.actress || (k ? "" : O.data?.selected_actress || ""), P = O.data?.items ?? tn, F = (0, Z.useMemo)(() => {
		let e = t.toLocaleLowerCase();
		return e ? P.filter((t) => [
			t.code,
			t.title,
			t.studio?.name,
			t.studio?.source_name,
			...t.people.flatMap((e) => [
				e.name,
				e.source_name,
				e.source_zh_cn,
				M(e)
			]),
			...t.tags.flatMap((e) => [e.name, e.source_name])
		].join(" ").toLocaleLowerCase().includes(e)) : P;
	}, [
		P,
		t,
		n
	]), I = cn(r.genre), L = Lt(F, (e) => e.people, (e) => e.dmm_id, [N]), R = Lt(F, (e) => e.studio ? [e.studio] : [], (e) => e.id, [r.maker]), z = Lt(F, (e) => e.tags, (e) => e.id, I), B = /* @__PURE__ */ new Map();
	for (let { value: e } of z) B.set(e.name, (B.get(e.name) || 0) + 1);
	let Ye = z.map(({ id: e, value: t, count: n }) => ({
		id: e,
		label: t.name,
		searchTerms: [t.source_name],
		count: n,
		selected: I.includes(e),
		content: (B.get(t.name) || 0) > 1 && t.source_name !== t.name ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [t.name, /* @__PURE__ */ (0, Q.jsx)("span", {
			className: "ml-2 text-caption-1-regular text-text-secondary",
			children: t.source_name
		})] }) : void 0
	})), Ze = new Set(ln(z.map(({ value: e }) => e), I).map((e) => e.id)), $e = Ye.filter((e) => Ze.has(e.id)), et = L.find((e) => e.id === N)?.value, V = O.data?.performer_options.find((e) => e.id === N), nt = et ? M(et) : V ? M({
		...V,
		id: V.entity_id,
		dmm_id: V.id
	}) : We(r.performer || N), st = R.find((e) => e.id === r.maker)?.value.name || g[`studio:${r.maker}`] || r.maker, ct = (e) => z.find((t) => t.id === e)?.value.name || g[`tag:${e}`] || e, lt = (e) => {
		let t = e.dmm_id === N;
		A({
			...r,
			performer: t ? "" : e.source_name || e.name,
			actress: t ? "" : e.dmm_id || "",
			page: 1
		});
	}, H = (e) => {
		let t = R.find((t) => t.id === e)?.value;
		t && v((n) => ({
			...n,
			[`studio:${e}`]: t.name
		})), A({
			...r,
			maker: e === r.maker ? "" : e,
			page: 1
		});
	}, U = (e) => {
		let t = I.includes(e);
		e && !t && v((t) => ({
			...t,
			[`tag:${e}`]: ct(e)
		}));
		let n = e ? t ? I.filter((t) => t !== e) : [...I, e] : [];
		A({
			...r,
			genre: n.join(","),
			page: 1
		});
	}, W = r.date ? { range: {
		min: r.date,
		max: r.date
	} } : d.release, ut = (e, t) => {
		p(e);
		let n = { column_filters: Dt({ release: e.release }, "dur", e.dur) };
		t ? A(t, n) : X(n);
	}, G = (e, t) => {
		let n = e === "release" && t?.range.min === t?.range.max ? String(t?.range.min || "") : "";
		ut({
			...d,
			[e]: n ? void 0 : t
		}, e === "release" && n !== r.date ? {
			...r,
			date: n,
			page: 1
		} : void 0);
	}, ft = (e) => {
		u(e), X({ code: e });
	}, pt = (e, t) => /* @__PURE__ */ (0, Q.jsx)(ee, {
		id: e,
		orderKey: "performer",
		label: fe,
		active: ze,
		toolbar: t,
		view: t ? Ue(e) : void 0,
		children: (e) => /* @__PURE__ */ (0, Q.jsx)(un, {
			filters: r,
			data: O.data,
			people: L,
			selected: N,
			personLabel: nt,
			pending: k,
			error: we,
			go: A,
			close: e
		})
	}), mt = (e, t) => /* @__PURE__ */ (0, Q.jsx)(w, {
		id: e,
		orderKey: "studio",
		toolbar: t,
		view: t ? Ue(e) : void 0,
		label: pe,
		active: !!r.maker,
		hint: K("catalog:javOnline.facetScope"),
		onSelect: H,
		onClear: r.maker ? () => H("") : void 0,
		pending: k,
		error: we,
		withAvatar: !0,
		choices: R.map(({ id: e, value: t, count: n }) => ({
			id: e,
			label: t.name,
			searchTerms: [t.source_name],
			count: n,
			selected: e === r.maker,
			leading: /* @__PURE__ */ (0, Q.jsx)(y, { studio: t })
		}))
	}), ht = (e, t) => /* @__PURE__ */ (0, Q.jsx)(w, {
		id: e,
		orderKey: "tags",
		toolbar: t,
		view: t ? Ue(e) : void 0,
		label: _e,
		active: !!r.genre,
		hint: K("catalog:javOnline.facetScope"),
		onSelect: U,
		onClear: I.length ? () => U("") : void 0,
		pending: k,
		error: we,
		choices: Ye
	}), _t = (e) => {
		e === "performer" ? A({
			...r,
			performer: "",
			actress: "",
			page: 1
		}) : e === "maker" ? A({
			...r,
			maker: "",
			page: 1
		}) : e === "release" || e === "dur" ? G(e, void 0) : e === "code" && ft("");
	}, q = [];
	ze && q.push({
		kind: "clear",
		key: "performer",
		label: `${fe} ${nt}`
	}), r.maker && q.push({
		kind: "clear",
		key: "maker",
		label: `${pe} ${st}`
	});
	for (let e of an) {
		let t = e === "release" ? W : d.dur;
		t && q.push({
			kind: "clear",
			key: e,
			label: `${e === "release" ? ve : K("catalog:catalogList.duration")} ${Re(Le[e], t.range)}`
		});
	}
	l && q.push({
		kind: "clear",
		key: "code",
		label: `${K("catalog:shared.code")} ${l}`
	});
	for (let e of I) q.push({
		kind: "untag",
		key: e,
		label: ct(e)
	});
	let J = m !== "all" || !!(l || d.dur || !r.date && d.release), Y = (0, Z.useMemo)(() => k ? [] : sn(J ? F.filter((e) => (m === "all" || e.pre_order === (m === "preOrder")) && (!l || Jt(e.code, l)) && (r.date || !d.release || Et("date", d.release.range, e.date)) && (!d.dur || Et("duration", d.dur.range, e.duration))) : F, o).map((e, t) => {
		let n = ln(e.tags, cn(r.genre));
		return {
			id: t + 1,
			catalogId: e.id,
			code: e.code,
			title: e.title,
			performer_refs: e.people,
			performers: "",
			studio: e.studio?.name || "",
			studio_ref: e.studio || void 0,
			studioOption: e.studio,
			tagOptions: n,
			tags: n.map((e) => e.name),
			duration: e.duration,
			release_date: e.date,
			link: e.url,
			cover_url: e.cover_url,
			online_cover_url: e.cover_url,
			has_cover: !1,
			wanted: !1,
			preOrder: e.pre_order
		};
	}), [
		k,
		J,
		F,
		m,
		l,
		r.date,
		r.genre,
		d.release,
		d.dur,
		o
	]), Ct = (0, Z.useMemo)(() => Y.filter((e) => e.code), [Y]);
	jt(Ct);
	let wt = At(!k && Ct.length > 0), Ot = o.sort !== "release" || o.dir === "asc", kt = ae === "list" && (k || !!O.data), $ = O.data && !k && !Y.length && !O.error && !O.data.coverUnverified ? /* @__PURE__ */ (0, Q.jsx)(S, {
		icon: x,
		title: K(F.length ? "catalog:javOnline.noPageMatches" : O.data.total ? "catalog:javOnline.noCoveredWorks" : "catalog:javOnline.noMatches"),
		actions: F.length ? /* @__PURE__ */ (0, Q.jsx)(c, {
			size: "small",
			onClick: () => {
				h("all"), u(""), p({
					release: void 0,
					dur: void 0
				}), X({
					status: "",
					code: "",
					column_filters: ""
				});
			},
			children: K("catalog:shared.clearFilters")
		}) : null,
		children: null
	}) : null;
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		"aria-label": de,
		"aria-busy": k,
		className: "flex min-w-0 flex-col gap-4",
		children: [
			Se ? /* @__PURE__ */ (0, Q.jsx)("div", {
				className: "contents",
				dangerouslySetInnerHTML: { __html: qe() }
			}) : L.length || R.length ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				"data-catalog-tiers": "",
				className: re,
				children: [L.length ? /* @__PURE__ */ (0, Q.jsx)("div", {
					ref: De,
					"data-catalog-tier": "performers",
					role: "group",
					"aria-label": K("catalog:javReleases.filterByActress"),
					children: L.map(({ id: e, value: t, count: n }) => /* @__PURE__ */ (0, Q.jsx)(Rt, {
						person: t,
						count: n,
						pressed: e === N,
						onClick: () => lt(t)
					}, e))
				}) : null, R.length ? /* @__PURE__ */ (0, Q.jsx)("div", {
					ref: ke,
					"data-catalog-tier": "studios",
					role: "group",
					"aria-label": K("catalog:javReleases.filterByLabel"),
					children: R.map(({ id: e, value: t, count: n }) => /* @__PURE__ */ (0, Q.jsx)(Bt, {
						studio: t,
						count: n,
						pressed: e === r.maker,
						onClick: () => H(e),
						showCount: !1
					}, e))
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, Q.jsx)(T, {
				label: K("catalog:catalogFilter.filterAndSort"),
				topLabel: K("catalog:catalogFilter.viewsAndTags"),
				attrs: {
					"data-filter-frame": "",
					"data-jav-filter": "",
					"data-catalog-frame": ""
				},
				topClassName: "gap-1.5 overflow-visible",
				bottomClassName: "min-h-12",
				busy: k,
				panes: /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [Fe.pane, /* @__PURE__ */ (0, Q.jsx)("span", {
					ref: j,
					"data-view-glide": "",
					"aria-hidden": "true"
				})] }),
				top: /* @__PURE__ */ (0, Q.jsxs)("div", {
					ref: Ae,
					"data-catalog-scroll": "",
					children: [Fe.choices(K("catalog:javOnline.pageStatus"), ge.map(([e, t]) => ({
						key: e,
						label: K(t),
						attrs: { "data-online-status": e }
					})), Ie), Se ? /* @__PURE__ */ (0, Q.jsx)("div", {
						"data-filter-tag-strip": "",
						"data-skeleton": ce,
						"data-loading": "",
						"aria-hidden": !0,
						dangerouslySetInnerHTML: { __html: Xe() }
					}) : /* @__PURE__ */ (0, Q.jsx)(E, {
						choices: $e,
						onSelect: U
					})]
				}),
				bottom: /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("span", {
					"data-catalog-summary": "",
					children: [
						/* @__PURE__ */ (0, Q.jsx)("span", {
							"data-catalog-readout": "",
							children: k ? /* @__PURE__ */ (0, Q.jsx)("span", {
								"data-skeleton": "count",
								"aria-hidden": !0,
								className: "skeleton-sheen inline-block h-3.5 w-28 rounded-md"
							}) : O.data && (O.data.coverOmitted || J) ? K("catalog:javOnline.coveredCount", {
								shown: Y.length,
								total: O.data.total
							}) : K("catalog:countLabel.works", { count: O.data?.total || 0 })
						}),
						Ot ? /* @__PURE__ */ (0, Q.jsx)("span", {
							className: "whitespace-nowrap text-caption-1-regular text-text-secondary",
							children: K("catalog:javOnline.localSort")
						}) : null,
						J ? /* @__PURE__ */ (0, Q.jsx)("span", {
							className: "whitespace-nowrap text-caption-1-regular text-text-secondary",
							children: K("catalog:javOnline.pageFilters")
						}) : null,
						/* @__PURE__ */ (0, Q.jsx)(le, { tab: "online" })
					]
				}), /* @__PURE__ */ (0, Q.jsx)(ne, {
					tools: /* @__PURE__ */ (0, Q.jsx)(Q.Fragment, { children: /* @__PURE__ */ (0, Q.jsx)(f, { cardLayout: /* @__PURE__ */ (0, Q.jsx)(be, {
						label: K("catalog:entityFilter.javCardLayout"),
						value: se,
						options: ie,
						onChange: dt
					}) }) }),
					fieldGroup: {
						ref: je,
						role: "group",
						"aria-label": K("catalog:javDiscover.filtersLabel"),
						onPointerLeave: He.leave
					},
					fields: /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
						pt("online-performer", !0),
						mt("online-studio", !0),
						ht("online-tags", !0)
					] }),
					sorts: /* @__PURE__ */ (0, Q.jsx)(Ce, {
						group: "javOnline",
						sorts: he.map(([e, t]) => ({
							key: e,
							label: K(t),
							ariaLabel: K(t),
							pressed: o.sort === e,
							dir: o.dir
						})),
						onSort: (e, t) => Te(e, t),
						filters: {
							release: {
								active: !!W,
								required: !0,
								shouldCloseOnInteractOutside: at,
								render: (e) => /* @__PURE__ */ (0, Q.jsx)(Oe, {
									label: ve,
									kind: "date",
									value: W,
									rangeValues: F.map((e) => e.date),
									onChange: (t) => {
										G("release", t), e();
									}
								})
							},
							dur: {
								active: !!d.dur,
								render: (e) => /* @__PURE__ */ (0, Q.jsx)(Oe, {
									label: K("catalog:catalogList.duration"),
									kind: "duration",
									value: d.dur,
									onChange: (t) => {
										G("dur", t), e();
									}
								})
							},
							code: {
								active: !!l,
								render: (e) => /* @__PURE__ */ (0, Q.jsx)(Yt, {
									value: l,
									onChange: (t) => {
										ft(t), e();
									}
								})
							}
						}
					})
				})] })
			}),
			q.length ? /* @__PURE__ */ (0, Q.jsx)(b, {
				items: q,
				hidden: !1,
				actions: {
					toggleTag: U,
					clearFilter: _t,
					clearAll: () => {
						u(""), p({
							release: void 0,
							dur: void 0
						}), A({
							performer: "",
							actress: "",
							maker: "",
							genre: "",
							date: "",
							page: 1
						}, {
							code: "",
							column_filters: ""
						});
					}
				}
			}) : null,
			k ? /* @__PURE__ */ (0, Q.jsx)(a, {
				role: "status",
				children: K("catalog:javOnline.loading")
			}) : null,
			O.error ? /* @__PURE__ */ (0, Q.jsx)(me, {
				tone: "error",
				title: K("catalog:javOnline.failed"),
				action: /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					onClick: () => void O.refetch(),
					children: K("catalog:shared.retryNow")
				}),
				children: Ge(O.error)
			}) : null,
			O.data?.coverUnverified && !k ? /* @__PURE__ */ (0, Q.jsx)(me, {
				tone: "neutral",
				action: /* @__PURE__ */ (0, Q.jsx)(c, {
					variant: "secondary",
					onClick: () => void O.refetch(),
					children: K("catalog:shared.retryNow")
				}),
				children: K("catalog:javOnline.coverUnverified")
			}) : null,
			kt ? /* @__PURE__ */ (0, Q.jsx)($t, {
				items: Y,
				waiting: k,
				javImage: D.value.javImage,
				empty: $,
				maker: r.maker,
				genres: I,
				sorting: o,
				onSort: Te,
				headers: {
					people: pt("online-column-performer", !1),
					studio: mt("online-column-studio", !1),
					tags: ht("online-column-tags", !1),
					release: /* @__PURE__ */ (0, Q.jsx)(Ee, {
						id: "online-column-release",
						label: ve,
						kind: "date",
						value: W,
						rangeValues: F.map((e) => e.date),
						onChange: (e) => G("release", e)
					}),
					dur: /* @__PURE__ */ (0, Q.jsx)(Ee, {
						id: "online-column-duration",
						label: K("catalog:catalogList.duration"),
						kind: "duration",
						value: d.dur,
						onChange: (e) => G("dur", e)
					}),
					code: /* @__PURE__ */ (0, Q.jsx)(ee, {
						id: "online-column-code",
						label: K("catalog:shared.code"),
						active: !!l,
						children: (e) => /* @__PURE__ */ (0, Q.jsx)(Yt, {
							value: l,
							onChange: (t) => {
								ft(t), e();
							}
						})
					})
				},
				onFilter: lt,
				onStudio: H,
				onTag: U
			}) : $,
			ae === "cards" && k ? /* @__PURE__ */ (0, Q.jsx)("div", {
				className: "contents",
				dangerouslySetInnerHTML: { __html: tt(ue) }
			}) : null,
			ae === "cards" && Y.length > 0 ? /* @__PURE__ */ (0, Q.jsx)("div", {
				"data-media-grid": "",
				className: oe,
				style: { "--card-ratio": ue },
				...wt,
				children: Y.map((t) => /* @__PURE__ */ (0, Q.jsx)(Kt, {
					item: t,
					layout: se,
					javImage: D.value.javImage,
					readOnly: !0,
					navigate: e,
					onFilterPerson: lt,
					tag: I.map(ct),
					onTag: (e) => {
						let n = t.tagOptions.find((t) => t.name === e);
						(!e || n) && U(n?.id || "");
					},
					studioFilter: t.studioOption ? {
						selected: r.maker === t.studioOption.id,
						onPress: () => H(t.studioOption.id),
						entityId: t.studioOption.entity_id
					} : void 0,
					badge: t.preOrder ? /* @__PURE__ */ (0, Q.jsx)(_, {
						variant: "caption",
						color: "neutral",
						children: K("catalog:javOnline.preOrder")
					}) : void 0
				}, t.catalogId))
			}) : null,
			O.data && !k && O.data.pages > 1 ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-wrap items-center justify-end gap-x-4 gap-y-2",
				children: [O.data.total > O.data.pages * O.data.size ? /* @__PURE__ */ (0, Q.jsx)("span", {
					"data-copy-key": "jav.online.pageLimit",
					className: "text-caption-1-regular text-text-secondary",
					children: K("catalog:javOnline.pageLimit", { count: O.data.pages })
				}) : null, /* @__PURE__ */ (0, Q.jsx)(ye, {
					label: de,
					page: O.data.page,
					pages: O.data.pages,
					onPage: (e) => A({
						...r,
						page: e
					})
				})]
			}) : null
		]
	});
}
// src/react/jav/jav-page.tsx
function fn({ tab: e, navigate: t }) {
	let n = J(), r = new URLSearchParams(n.search), i = (0, Z.useRef)("");
	n.pathname === "/jav" && Ye(r.get("tab")) === e && (i.current = r.get("q") || "");
	let a = i.current;
	return /* @__PURE__ */ (0, Q.jsx)(Mt, { children: /* @__PURE__ */ (0, Q.jsx)("div", {
		className: ae,
		children: /* @__PURE__ */ (0, Q.jsx)(dn, {
			navigate: t,
			query: a.trim()
		})
	}) }, e);
}
export { fn as JavPage };

//# debugId=a8a2748f-61d4-434c-9567-d5e2c3e5b1db