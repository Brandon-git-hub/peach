(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "ac8f1229-b517-48eb-b6e6-d606da9951f1", e._sentryDebugIdIdentifier = "sentry-dbid-ac8f1229-b517-48eb-b6e6-d606da9951f1");
	} catch {}
})();
import { $76d00c5a4edb230a$export$76ccd210b9029917 as e, $76d00c5a4edb230a$export$816b5d811295e6bc as t, $76d00c5a4edb230a$export$b59bdbef9ce70de2 as n, $76d00c5a4edb230a$export$f6f0c3fe4ec306ea as r, $76d00c5a4edb230a$export$f850895b287ef28e as i, $ea3928288112382f$export$439d29a4e110a164 as a, ActivityMotion as o, ArtSlot as s, Button as c, ButtonLink as l, Bx as u, COVER_STATE_TITLE as d, CastPopover as f, CatalogColumnFilterChips as p, CatalogDisplayControls as m, CatalogPerformerTile as h, CatalogStudioTile as g, Checkbox as _, ChevronSortDown as v, Chip as y, ColumnFilterAvatar as b, ColumnFilterPopover as x, ColumnFilterStudioAvatar as S, Combo as C, CoverQueue as w, DISCOVERY_METADATA_KEY as T, DISCOVERY_SORTS as E, DISCOVERY_TABLE_ID as ee, DISCOVERY_TABLE_KEYS as D, DataTableFooter as te, DataTableFrame as ne, E3 as O, EmptyFocusButton as k, EmptyState as re, FilterActionButton as A, FilterChoiceList as j, FilterDropdown as M, FilterGlassRows as ie, FilterIconButton as N, FilterTagStrip as ae, FilterToolbarControls as oe, Gg as P, H7 as se, ImageWithFallback as F, Input as I, JAV_CATALOG_TIERS as ce, JAV_LAYOUTS as le, JAV_PAGE_BODY as ue, JAV_RECOMMENDATION_GRID as de, JAV_SELECTION_EVENT as fe, JAV_TAG_STRIP_SKELETON as pe, JZ as me, JavGlassSearch as he, LibraryShortcuts as ge, LinkButton as _e, ListCredits as ve, M6 as ye, MediaAvatarStack as be, MenuDialog as xe, Note as Se, ONLINE_SORTS as Ce, ONLINE_STATUS as we, ONLINE_TABLE_ID as L, ONLINE_TABLE_KEYS as Te, PHASES as R, Pagination as Ee, PerformerCredit as z, QueryErrorNote as De, RELEASE_COLUMN_VISIBILITY_KEY as Oe, RELEASE_COLUMN_WIDTHS_KEY as B, RELEASE_PAGE_SIZES as V, RELEASE_SORTS as H, RELEASE_SORT_COLUMNS as U, ScrapeSourceLabel as W, Segments as ke, Select as Ae, SelectItem as G, SelectionDock as je, Shuffle as Me, SiteLabel as Ne, SortKeys as Pe, SourceAvatar as Fe, Table as Ie, TableColumnControls as Le, TableColumnFilter as Re, TableColumnRange as ze, TableColumnResizer as Be, TableRangeFields as Ve, TableToolbar as He, TaskProgress as Ue, WANTS_KEY as We, Wt as K, __toESM as Ge, activityKind as Ke, addWant as qe, apiGet as Je, appSettingsStore as Ye, avatarInner as Xe, busyProps as Ze, cardClass as Qe, cardRatio as $e, castPersonName as q, catalogListSkeletonCellHtml as et, columnOrderingFeature as tt, columnRangeKinds as nt, columnRangeSummary as rt, columnValueSelected as J, columnVisibilityFeature as it, composingKey as at, controlDiscoveryMetadata as ot, controlReleaseMetadata as st, coverArrived as Y, coverFetching as ct, coverFetchingHtml as lt, coverReason as ut, coverStateAction as dt, createColumnHelper as ft, discoveryArtwork as pt, discoveryCast as mt, discoveryColumns as ht, discoveryKey as gt, discoveryOrder as _t, discoveryScore as vt, dmmPerformerName as yt, entityDisplayName as bt, entityPath as xt, entityWriting as St, errorMessage as Ct, fetchCoverNow as wt, fetchDiscoveries as Tt, fetchDiscoveryMetadata as Et, fetchReleaseColumn as Dt, fetchReleases as Ot, fetchWants as kt, flexRender as At, fmtDur as jt, gridLayout as Mt, hasSelectionModifier as Nt, invalidateWants as Pt, javContentSkeleton as Ft, javFacetTiersHtml as It, javLayout as Lt, javSubscriptionPath as Rt, javTab as zt, javTagPlaceholdersHtml as Bt, jobText as Vt, joinList as Ht, keepPreviousData as Ut, lastSearchNote as Wt, leadingGraphemes as Gt, librarySuggest as Kt, logoUrl as qt, metadataInterval as Jt, onlineCatalogCardsHtml as Yt, onlineColumns as Xt, onlineSorting as Zt, onlineStatus as Qt, outsideTableDateBound as $t, pageWindow as en, performerProfileHref as tn, qE as nn, queryClient as rn, readColumnFilters as an, recommendationScore as on, relayoutCovers as sn, releaseColumnSelection as cn, releaseColumnValues as ln, releaseColumns as un, releaseDateQuery as dn, releaseFilters as fn, releaseKey as pn, rememberPageSize as mn, rememberedPageSize as hn, removeWants as gn, require_jsx_runtime as _n, require_react as vn, resetWants as yn, restoreWants as bn, rowSelectionFeature as xn, rowSortingFeature as Sn, searchNote as Cn, selectRange as wn, selectionSummary as Tn, serverLabelList as En, setReleaseColumn as Dn, spriteGlyph as On, storeJavLayout as kn, suppressShiftTextSelection as An, t as X, tableFeatures as jn, takeJavSelection as Mn, textLang as Nn, tierPlaceholdersHtml as Pn, toggleColumnValue as Fn, useAction as In, useCatalogView as Ln, useDatalistSuggest as Rn, useDense as zn, useEntityNames as Bn, useFilterScope as Vn, useHorizontalScroller as Hn, useJavAddress as Un, useQuery as Wn, useQueryClient as Gn, useRectangleSelection as Kn, useRememberedPagination as qn, useTable as Jn, useTablePreferences as Yn, useViewGlide as Xn, useWorkContextMenu as Zn, wantName as Qn, wantsInterval as $n, wireHorizontalScroller as er, withinColumnRange as tr, writeColumnFilters as nr, writeJavQuery as Z, xs as rr } from "./peach-app.js";
import { ErrorLine as ir } from "./peach-app.source-view-CqeSCcU2.js";
// src/react/jav/jav-selection.tsx
var Q = /* @__PURE__ */ Ge(vn(), 1), $ = _n(), ar = (0, Q.createContext)(null), or = () => (0, Q.useContext)(ar);
function sr(e) {
	let t = or();
	return Kn(e ? t?.selectRectangle : void 0, { selecting: !!t?.mode });
}
function cr(e) {
	let t = or()?.visible;
	(0, Q.useEffect)(() => {
		t?.(e);
	}, [e, t]);
}
function lr({ children: e, readOnly: t, receipt: n, dock: r = !0 }) {
	let i = zn(), [a, o] = (0, Q.useState)(!1), [s, l] = (0, Q.useState)(/* @__PURE__ */ new Map()), [u, d] = (0, Q.useState)([]), f = (0, Q.useRef)(null), p = (0, Q.useRef)(new URLSearchParams(location.search).get("tab") || ""), m = new Set(s.keys()), h = Tn(m, u.map((e) => e.code)), g = (0, Q.useCallback)((e) => {
		d((t) => t.length === e.length && t.every((t, n) => t === e[n]) ? t : e), l((t) => {
			let n = e.filter((e) => t.has(e.code) && t.get(e.code) !== e);
			return n.length ? new Map([...t, ...n.map((e) => [e.code, e])]) : t;
		});
	}, []), _ = (0, Q.useCallback)(() => {
		o(!1), l(/* @__PURE__ */ new Map()), f.current = null;
	}, []), v = () => l((e) => {
		let t = new Map(e);
		return u.forEach((e) => h.all ? t.delete(e.code) : t.set(e.code, e)), t;
	}), y = (e, t) => {
		if (!a && !e.length) return;
		a || o(!0);
		let n = new Set(e);
		f.current = e.at(-1) ?? null, l((e) => new Map([...t ? e : [], ...u.filter((e) => n.has(e.code)).map((e) => [e.code, e])]));
	};
	(0, Q.useEffect)(() => {
		let e = (e) => {
			let t = e instanceof CustomEvent ? e.detail : void 0;
			t && t.tab !== p.current || (e.preventDefault(), a && !t?.enter ? _() : o(!0));
		};
		return window.addEventListener(fe, e), () => window.removeEventListener(fe, e);
	}, [a, _]), (0, Q.useEffect)(() => {
		Mn(location.search) && o(!0);
	}, []), (0, Q.useEffect)(() => (a || (l(/* @__PURE__ */ new Map()), f.current = null), document.getElementById("selectMode")?.setAttribute("aria-pressed", String(a)), () => document.getElementById("selectMode")?.setAttribute("aria-pressed", "false")), [a]), (0, Q.useEffect)(() => {
		if (!a) return;
		let e = (e) => {
			e.target.closest("input:not([type=\"checkbox\"],[type=\"radio\"]),textarea,[contenteditable]:not([contenteditable=\"false\"]),dialog,[role=\"dialog\"]") || (e.key === "Escape" && (e.preventDefault(), _()), (e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a" && (e.preventDefault(), l((e) => new Map([...e, ...u.map((e) => [e.code, e])]))));
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [
		a,
		_,
		u
	]);
	let b = (e, t = !1) => {
		o(!0);
		let n = f.current;
		f.current = e.code, l((r) => {
			let i = new Set(r.keys());
			wn(i, u.map((e) => e.code), n, e.code, t);
			let a = new Map([
				...r,
				...u.map((e) => [e.code, e]),
				[e.code, e]
			]);
			return new Map([...i].map((e) => [e, a.get(e)]));
		});
	}, x = [...s.values()].filter((e) => !e.wanted && !e.asset_id), S = (() => {
		let e = /* @__PURE__ */ new Set(), t = [];
		return {
			key: "want",
			label: X("catalog:javSelection.addToWants"),
			reversal: "undo",
			confirm: (e) => ({
				title: X("catalog:javSelection.addToWants"),
				body: X("catalog:javSelection.wantConfirm", { count: e.length })
			}),
			run: async (n) => {
				try {
					for (let r of n) if (!e.has(r.code)) {
						try {
							let e = await qe({ code: r.code });
							e?.created && t.push(e.want.id);
						} catch (t) {
							throw Error(X("catalog:javSelection.wantPartialFailed", {
								count: e.size,
								code: r.code,
								error: Ct(t)
							}));
						}
						e.add(r.code), l((e) => {
							let t = new Map(e);
							return t.delete(r.code), t;
						});
					}
				} finally {
					Pt();
				}
				return async () => {
					t.length && await gn(t), await Pt();
				};
			},
			receipt: () => X("catalog:javSelection.wantAdded", { count: e.size })
		};
	})(), C = { receipt: n };
	return /* @__PURE__ */ (0, $.jsxs)(ar.Provider, {
		value: {
			dense: i,
			mode: a,
			selected: m,
			toggle: b,
			visible: g,
			selectPage: v,
			selectRectangle: y,
			close: _,
			all: h.all,
			mixed: h.mixed
		},
		children: [/* @__PURE__ */ (0, $.jsx)("div", {
			"data-jav-selection": "",
			"data-select-mode": a ? "" : void 0,
			className: "flex min-w-0 flex-col gap-4",
			children: e
		}), /* @__PURE__ */ (0, $.jsx)(je, {
			visible: r && a,
			count: X("catalog:javSelection.selectedCount", { count: s.size }),
			label: X("catalog:javSelection.dockLabel"),
			actions: [{
				action: S,
				items: x,
				host: C,
				disabled: t
			}],
			leading: /* @__PURE__ */ (0, $.jsx)(c, {
				size: "small",
				variant: "secondary",
				disabled: !u.length,
				onClick: v,
				children: /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": `jav.selection.page.${h.all ? "clear" : "all"}`,
					children: h.all ? X("catalog:javSelection.deselectPage") : X("catalog:javSelection.selectPage")
				})
			}),
			children: /* @__PURE__ */ (0, $.jsx)(c, {
				size: "small",
				variant: "ghost",
				onClick: _,
				children: X("catalog:javSelection.exit")
			})
		})]
	});
}
// src/react/wants/want-list.tsx
var ur = {
	code: X("catalog:wants.originManual"),
	feed: X("catalog:entityHero.subscribeNewReleases"),
	follow: X("catalog:entityHero.following")
}, dr = (e) => [
	e.release_date,
	e.studio,
	e.performers,
	ur[e.origin]
].filter(Boolean).join(" · ");
function fr({ want: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "relative inline-grid w-card-cover shrink-0 aspect-card-cover place-items-center overflow-hidden rounded-2lg bg-media-placeholder max-sm:w-24",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			className: "text-caption-1-regular text-text-secondary",
			children: X("catalog:shared.noCover")
		}), e.cover ? /* @__PURE__ */ (0, $.jsx)(F, {
			src: e.cover,
			alt: "",
			loading: "lazy",
			referrerPolicy: e.remote_cover ? "no-referrer" : void 0,
			className: "absolute inset-0 size-full object-cover"
		}) : null]
	});
}
function pr({ want: e, readOnly: t, busy: n, onReset: r, onRemove: i, picked: a }) {
	let o = Zn(), s = e.link || (e.code ? `https://javdb.com/search?q=${encodeURIComponent(e.code)}&f=all` : ""), u = s && URL.canParse(s) ? new URL(s).hostname.replace(/^www\./, "") : "", d = (e.follow_provider || u.split(".")[0] || "").toLowerCase(), f = s && u ? [{
		source: d,
		label: d === "javdb" ? "JavDB" : d === "javbus" ? "JavBus" : u,
		url: s
	}] : [], p = e.code && e.phase === "searching" ? Wt(e) : Cn(e), m = f.map((e) => ({
		id: `source:${e.source}`,
		label: e.label,
		icon: K,
		run: () => {
			window.open(e.url, "_blank", "noopener,noreferrer");
		}
	}));
	e.phase === "given_up" && m.push({
		id: "reset",
		label: X("catalog:wants.searchAgain"),
		icon: me,
		disabled: t || !!n,
		run: r
	}), a && m.push({
		id: "select",
		label: X(a.on ? "catalog:mediaActions.deselect" : "catalog:mediaActions.select"),
		icon: se,
		run: () => a.toggle(!a.on)
	}), m.push({
		id: "remove",
		label: X("catalog:shared.remove"),
		icon: ye,
		danger: !0,
		disabled: t || !!n,
		run: i
	});
	let h = {
		key: e.id,
		operations: m
	};
	return /* @__PURE__ */ (0, $.jsxs)("li", {
		"data-want-id": e.id,
		"data-rectangle-key": e.id,
		onContextMenu: (e) => o.onContextMenu(e, h),
		onKeyDown: (e) => o.onKeyDown(e, h),
		className: Qe({ className: "flex flex-col gap-4 max-sm:p-4" }),
		children: [o.menu, /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex min-w-0 items-start gap-4 max-sm:gap-3",
			children: [
				a ? /* @__PURE__ */ (0, $.jsx)(_, {
					slot: null,
					className: "mt-1 shrink-0 self-start",
					"aria-label": X("catalog:wants.selectRow", { name: Qn(e) }),
					isSelected: a.on,
					onChange: a.toggle
				}) : null,
				/* @__PURE__ */ (0, $.jsx)(fr, { want: e }),
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 flex-1 flex-col gap-1",
					children: [
						/* @__PURE__ */ (0, $.jsxs)("p", {
							className: "flex min-w-0 flex-wrap items-baseline gap-x-2",
							children: [/* @__PURE__ */ (0, $.jsx)("b", {
								className: "min-w-0 text-headline-medium wrap-anywhere text-text-primary",
								children: Qn(e)
							}), e.code && e.title ? /* @__PURE__ */ (0, $.jsx)("span", {
								className: "min-w-0 truncate text-body-2-regular text-text-secondary",
								children: e.title
							}) : null]
						}),
						dr(e) ? /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: dr(e)
						}) : null,
						p ? /* @__PURE__ */ (0, $.jsx)("p", {
							"data-want-note": "",
							className: "text-caption-1-regular text-text-secondary",
							children: p
						}) : null,
						e.scrape_error ? /* @__PURE__ */ (0, $.jsx)(ir, {
							text: e.scrape_error,
							prefix: X("catalog:wants.metadataNotFound"),
							tone: "muted"
						}) : null,
						/* @__PURE__ */ (0, $.jsxs)("div", {
							"data-want-actions": "",
							className: "mt-1 flex flex-wrap items-center gap-2",
							children: [
								f.map((e) => /* @__PURE__ */ (0, $.jsx)(l, {
									"data-button-link": "",
									variant: "secondary",
									size: "small",
									trailingIcon: K,
									href: e.url,
									target: "_blank",
									rel: "noopener noreferrer",
									children: /* @__PURE__ */ (0, $.jsx)(W, {
										source: e.source,
										label: e.label
									})
								}, e.source)),
								e.phase === "given_up" ? /* @__PURE__ */ (0, $.jsx)(c, {
									variant: "secondary",
									size: "small",
									disabled: t,
									...Ze(n === `reset:${e.id}`),
									onClick: r,
									children: X("catalog:wants.searchAgain")
								}) : null,
								/* @__PURE__ */ (0, $.jsx)(c, {
									variant: "secondary",
									size: "small",
									leadingIcon: ye,
									disabled: t,
									...Ze(n === `remove:${e.id}`),
									onClick: i,
									children: X("catalog:shared.remove")
								})
							]
						})
					]
				})
			]
		})]
	});
}
function mr({ phase: e, label: t, rows: n, row: r, onRectangle: i, selecting: a }) {
	let [o, s] = (0, Q.useState)(1), [c, l] = (0, Q.useState)(20), u = n, d = Kn(u.length ? i : void 0, {
		selecting: a,
		start: "[data-want-items]"
	}), f = en(u.length, c, o);
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-label": t,
		"data-want-phase": e,
		className: "flex flex-col gap-4",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("h3", {
				className: "flex items-baseline gap-2 text-title-2-medium text-text-primary",
				children: [t, /* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-body-2-regular tabular-nums text-text-secondary",
					children: n.length.toLocaleString()
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				"data-rectangle-gutter": "",
				...d,
				children: /* @__PURE__ */ (0, $.jsx)("ul", {
					"data-want-items": "",
					className: "flex flex-col gap-4",
					children: u.slice(f.start, f.end).map(r)
				})
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				"data-want-pager": "",
				children: /* @__PURE__ */ (0, $.jsx)(te, {
					label: t,
					total: f.total,
					pagination: {
						pageIndex: f.page - 1,
						pageSize: c
					},
					onChange: (e) => {
						l(e.pageSize), s(e.pageIndex + 1);
					},
					unit: X("catalog:wants.itemUnit")
				})
			})
		]
	});
}
function hr({ readOnly: e, toast: t, query: n = "", clearQuery: r }) {
	let [i, a] = (0, Q.useState)(""), o = In(), s = Wn({
		queryKey: We,
		queryFn: ({ signal: e }) => kt(e),
		staleTime: 3e4,
		refetchInterval: $n
	}), l = () => {
		let n = i.trim();
		n && !e && o.run("add", (e) => qe({ code: n }, e), (e) => {
			t(e.created ? X("catalog:wants.added", { name: Qn(e.want) }) : X("catalog:wants.alreadyAdded", { name: Qn(e.want) })), a(""), Pt();
		});
	}, u = (e) => {
		e.key === "Enter" && !at(e.nativeEvent) && (e.preventDefault(), l());
	}, d = (e) => {
		o.run(`remove:${e.id}`, (t) => gn([e.id], t), () => {
			t(X("catalog:wants.removed", { name: Qn(e) })), Pt();
		});
	}, f = (e) => {
		o.run(`reset:${e.id}`, (t) => yn([e.id], t), () => {
			t(X("catalog:wants.backToSearching", { name: Qn(e) })), Pt();
		});
	}, p = s.data, m = (p?.items || []).filter((e) => !n || [
		e.code,
		e.title,
		e.performers
	].join(" ").toLocaleLowerCase().includes(n.toLocaleLowerCase())), h = or(), g = !!h?.mode, [_, v] = (0, Q.useState)(/* @__PURE__ */ new Set());
	(0, Q.useEffect)(() => {
		g || v(/* @__PURE__ */ new Set());
	}, [g]);
	let y = m.filter((e) => _.has(e.id)), b = m.length > 0 && y.length === m.length, x = { receipt: t }, S = {
		key: "remove",
		label: X("catalog:shared.remove"),
		reversal: "undo",
		confirm: (e) => ({
			title: X("catalog:wants.removeMany"),
			body: X("catalog:wants.removeManyBody", { count: e.length })
		}),
		run: async (e) => {
			let { previous: t } = await gn(e.map((e) => e.id));
			return await Pt(), async () => {
				await bn(t), await Pt();
			};
		},
		receipt: (e) => X("catalog:wants.removedMany", { count: e.length })
	}, C = {
		key: "reset",
		label: X("catalog:wants.searchAgain"),
		reversal: "undo",
		confirm: (e) => ({
			title: X("catalog:wants.searchAgainMany"),
			body: X("catalog:wants.searchAgainManyBody", { count: e.length })
		}),
		run: async (e) => {
			let { previous: t } = await yn(e.map((e) => e.id));
			return await Pt(), async () => {
				await bn(t), await Pt();
			};
		},
		receipt: (e) => X("catalog:wants.searchAgainDone", { count: e.length })
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"aria-busy": s.isPending,
		className: "flex flex-col gap-8",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: Qe({
					padding: "none",
					className: "flex flex-col gap-4 px-6 py-5 max-sm:px-4"
				}),
				children: [
					/* @__PURE__ */ (0, $.jsx)("h3", {
						className: "text-title-2-medium text-text-primary",
						children: X("catalog:wants.addByCode")
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-wrap items-end gap-2",
						children: [/* @__PURE__ */ (0, $.jsx)("div", {
							className: "min-w-64 grow max-sm:min-w-0",
							children: /* @__PURE__ */ (0, $.jsx)(I, {
								"aria-label": X("catalog:shared.code"),
								placeholder: X("catalog:wants.codePlaceholder"),
								value: i,
								isDisabled: e,
								onChange: a,
								onKeyDown: u
							})
						}), /* @__PURE__ */ (0, $.jsx)(c, {
							variant: "primary",
							disabled: e || !i.trim(),
							...Ze(o.busy === "add"),
							onClick: l,
							children: X("catalog:shared.add")
						})]
					}),
					o.error ? /* @__PURE__ */ (0, $.jsx)(Se, {
						tone: "error",
						title: X("catalog:wants.actionFailed"),
						children: o.error
					}) : null
				]
			}),
			s.error ? /* @__PURE__ */ (0, $.jsx)(De, {
				titleKey: "catalog:wants.loadFailed",
				query: s
			}) : null,
			s.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": X("catalog:wants.loading"),
				dangerouslySetInnerHTML: { __html: Ft("wants") }
			}) : null,
			p?.scraping ? /* @__PURE__ */ (0, $.jsx)(Ue, {
				embedded: !0,
				kind: Ke("want-scrape"),
				label: X("catalog:wants.fetchingNew")
			}) : null,
			p && !m.length ? /* @__PURE__ */ (0, $.jsx)(re, {
				size: "compact",
				icon: nn,
				title: X(n ? "catalog:wants.noSearchMatches" : "catalog:wants.empty"),
				actions: n && r ? /* @__PURE__ */ (0, $.jsx)(c, {
					size: "small",
					onClick: r,
					children: X("catalog:shared.clearSearch")
				}) : !n && !e ? /* @__PURE__ */ (0, $.jsx)(k, {
					target: `input[aria-label="${X("catalog:shared.code")}"]`,
					children: X("catalog:wants.addWork")
				}) : void 0,
				children: X(n ? "catalog:wants.tryOtherSearch" : "catalog:wants.emptyHint")
			}) : null,
			R.map(([t, n]) => {
				let r = m.filter((e) => e.phase === t);
				return r.length ? /* @__PURE__ */ (0, $.jsx)(mr, {
					phase: t,
					label: n,
					rows: r,
					selecting: g,
					onRectangle: h && !o.busy ? (e, t) => v((n) => /* @__PURE__ */ new Set([...t ? n : [], ...e.map(Number)])) : void 0,
					row: (t) => /* @__PURE__ */ (0, $.jsx)(pr, {
						want: t,
						readOnly: e,
						busy: o.busy,
						picked: g ? {
							on: _.has(t.id),
							toggle: (e) => v((n) => {
								let r = new Set(n);
								return e ? r.add(t.id) : r.delete(t.id), r;
							})
						} : void 0,
						onReset: () => f(t),
						onRemove: () => d(t)
					}, t.id)
				}, t) : null;
			}),
			/* @__PURE__ */ (0, $.jsx)(je, {
				visible: g,
				label: X("catalog:wants.dockLabel"),
				count: X("catalog:javSelection.selectedCount", { count: y.length }),
				actions: [{
					action: C,
					items: y.filter((e) => e.phase === "given_up"),
					host: x,
					disabled: e,
					done: () => v(/* @__PURE__ */ new Set())
				}, {
					action: S,
					items: y,
					host: x,
					disabled: e,
					done: () => v(/* @__PURE__ */ new Set())
				}],
				leading: /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: /* @__PURE__ */ (0, $.jsx)(c, {
					size: "small",
					variant: "secondary",
					disabled: !m.length,
					onClick: () => v(b ? /* @__PURE__ */ new Set() : new Set(m.map((e) => e.id))),
					children: X(b ? "catalog:javSelection.deselectPage" : "catalog:wants.selectAll")
				}) }),
				children: /* @__PURE__ */ (0, $.jsx)(c, {
					size: "small",
					variant: "ghost",
					onClick: () => h?.close(),
					children: X("catalog:javSelection.exit")
				})
			})
		]
	});
}
// src/react/jav/discovery-faces.tsx
function gr(e) {
	return tn(e) || Rt(e.source_name || e.name);
}
function _r({ person: e, name: t, title: n, icon: r, onFilter: i }) {
	if (!t) return null;
	let a = X("catalog:entityHero.subscribeNewReleases");
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(z, {
		name: t,
		title: n,
		href: gr(e ?? { name: t }),
		icon: r,
		external: !!e?.source_url && !e.id,
		onFilter: i && e ? () => i(e) : void 0
	}), e?.source_url && (!e.id || i) ? /* @__PURE__ */ (0, $.jsx)("a", {
		href: Rt(e.source_name || e.name),
		"data-media-credit-action": "",
		"data-inline-action": "",
		className: "inline-flex shrink-0",
		"aria-label": `${a} · ${t}`,
		title: a,
		children: /* @__PURE__ */ (0, $.jsx)(u, {
			className: "size-4",
			"aria-hidden": !0
		})
	}) : null] });
}
function vr({ item: e, limit: t = 5 }) {
	Bn();
	let n = mt(e.performer_refs, e.performers).slice(0, t).map((t) => {
		let n = t.source_avatar && t.source_actor_id && !t.has_image && !t.has_avatar ? { children: /* @__PURE__ */ (0, $.jsx)(Fe, {
			code: e.code,
			person: t
		}) } : { dangerouslySetInnerHTML: { __html: Xe(t.name, t, null) } }, r = X("catalog:javDiscovery.openActress", { name: q(t) });
		return /* @__PURE__ */ (0, $.jsx)("a", {
			"data-media-avatar": "",
			href: gr(t),
			"aria-label": r,
			...t.source_url && !t.id ? {
				target: "_blank",
				rel: "noopener noreferrer"
			} : {},
			...n
		}, t.dmm_id || t.name);
	});
	return /* @__PURE__ */ (0, $.jsx)(be, { faces: n });
}
// src/react/jav/discovery-context.ts
function yr(e, t) {
	let n = [{
		id: "open",
		label: X("catalog:mediaActions.open"),
		icon: P,
		run: () => t.navigate(e.asset_id ? `/assets/${e.asset_id}` : `/works/${encodeURIComponent(e.code)}`)
	}, {
		id: "want",
		label: X(e.asset_id ? "catalog:javWant.imported" : e.wanted ? "catalog:javWant.wanted" : "catalog:javWant.want"),
		icon: nn,
		disabled: t.readOnly || t.wanting || !!e.wanted || !!e.asset_id,
		run: t.onWant
	}];
	return e.link && n.push({
		id: "source",
		label: X("catalog:shared.viewOnSite"),
		icon: K,
		run: () => {
			window.open(e.link, "_blank", "noopener,noreferrer");
		}
	}), t.selection && n.push({
		id: "select",
		label: X(t.selection.selected.has(e.code) ? "catalog:mediaActions.deselect" : "catalog:mediaActions.select"),
		icon: se,
		run: () => t.selection?.toggle(e)
	}), {
		key: e.code,
		operations: n
	};
}
// src/react/jav/jav-facets.tsx
function br(e, t, n, r) {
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
function xr({ person: e, count: t, pressed: n, onClick: r }) {
	Bn();
	let i = q(e);
	return /* @__PURE__ */ (0, $.jsx)(h, {
		name: i,
		pressed: n,
		onClick: r,
		ringHtml: Xe(e.name, e, null),
		title: X("catalog:javReleases.facetCount", {
			name: i,
			count: t
		})
	});
}
function Sr({ studio: e }) {
	let [t, n] = (0, Q.useState)(!1);
	return e.has_logo && !t ? /* @__PURE__ */ (0, $.jsx)("img", {
		"data-list-studio-mark": "",
		src: qt(e.name, "icon", e.logo_version),
		alt: "",
		width: 16,
		height: 16,
		loading: "lazy",
		decoding: "async",
		onError: () => n(!0)
	}) : /* @__PURE__ */ (0, $.jsx)("span", {
		"data-list-studio-mark": "",
		"aria-hidden": !0,
		children: Gt(e.name, 1)
	});
}
function Cr({ studio: e, count: t, pressed: n, onClick: r, showCount: i = !0 }) {
	return /* @__PURE__ */ (0, $.jsx)(g, {
		name: e.name,
		logo: e.has_logo ? qt(e.name, "icon", e.logo_version) : void 0,
		fallback: Gt(e.name, 2),
		pressed: n,
		onClick: r,
		title: X("catalog:javReleases.facetCount", {
			name: e.name,
			count: t
		}),
		children: i ? /* @__PURE__ */ (0, $.jsx)("span", {
			"data-count-badge": "",
			children: t
		}) : null
	});
}
function wr({ name: e, studio: t }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		"data-list-library": "",
		title: e,
		children: [/* @__PURE__ */ (0, $.jsx)(Sr, { studio: t || {
			name: e,
			has_logo: !1
		} }), /* @__PURE__ */ (0, $.jsx)("span", { children: e })]
	});
}
function Tr({ studio: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "inline-flex min-w-0 items-center gap-1.5",
		children: [/* @__PURE__ */ (0, $.jsx)(S, { studio: e }), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "truncate",
			children: e.name
		})]
	});
}
function Er({ studio: e }) {
	if (!e.entity_id) return null;
	let t = X("catalog:libraryAssistant.openLibrary");
	return /* @__PURE__ */ (0, $.jsx)(l, {
		href: xt("studio", e.name, e.entity_id),
		variant: "ghost",
		size: "small",
		iconOnly: !0,
		leadingIcon: rr,
		"aria-label": `${t} · ${e.name}`,
		title: t
	});
}
// src/react/jav/discovery-card.tsx
var Dr = "relative inline-grid place-items-center overflow-hidden rounded-2lg bg-background-tertiary-default";
function Or({ item: e, readOnly: t }) {
	let n = In(), [r, i] = (0, Q.useState)("");
	(0, Q.useSyncExternalStore)(ct.subscribe, ct.revision);
	let a = e.cover_state;
	if (!a) return /* @__PURE__ */ (0, $.jsx)("span", {
		"data-media-nopic": "",
		children: X("catalog:shared.noCover")
	});
	if (a === "fetching" || ct.has(e.code)) return /* @__PURE__ */ (0, $.jsx)("span", { dangerouslySetInnerHTML: { __html: lt() } });
	let s = () => {
		n.run("cover", (t) => wt(e.code, t), (t) => {
			t.has_cover ? Y(e.code, t) : i(t.message || X("catalog:javDiscovery.noOfficialCover"));
		});
	}, l = r || n.error ? "missing" : a, u = n.error || r || ut(e);
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-cover-state": l,
		className: "flex max-w-full flex-col items-center gap-1.5 px-4 text-center",
		children: [
			l === "queued" ? /* @__PURE__ */ (0, $.jsx)(o, {
				kind: "clock",
				size: "card",
				still: !0
			}) : null,
			/* @__PURE__ */ (0, $.jsx)("span", {
				"data-media-nopic": "",
				children: d[l]
			}),
			u ? /* @__PURE__ */ (0, $.jsx)("span", {
				className: "line-clamp-3 text-caption-1-regular text-text-secondary",
				title: u,
				children: u
			}) : null,
			t ? null : /* @__PURE__ */ (0, $.jsx)(c, {
				size: "small",
				variant: "secondary",
				className: "mt-1",
				onClick: s,
				children: dt(l)
			})
		]
	});
}
function kr({ item: e, layout: t, javImage: n, readOnly: r, navigate: i, tag: a = "", onTag: o, wanting: u, onWant: d, badge: p, onFilterPerson: m, studioFilter: h }) {
	Bn();
	let g = !!m, _ = or(), v = e.code ? _ : null, y = Zn(), b = !g && d ? yr(e, {
		selection: v,
		readOnly: r,
		wanting: !!u,
		navigate: i,
		onWant: d
	}) : null, x = v?.selected.has(e.code), S = !g && !!_?.dense, C = mt(e.performer_refs, e.performers), w = Ht(C.map(q)), T = C[0], E = T ? q(T) : "", ee = g && e.duration ? jt(e.duration) : "", D = pt(e, t, n), te = e.asset_id ? `/assets/${e.asset_id}` : e.code ? `/works/${encodeURIComponent(e.code)}` : e.link, ne = !e.code && !!e.link, O = () => {
		ne ? window.open(te, "_blank", "noopener") : i(te);
	}, k = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)("b", { children: e.code }),
		" ",
		e.title ? /* @__PURE__ */ (0, $.jsx)("span", {
			lang: Nn(e.title),
			children: e.title
		}) : X("catalog:javDiscovery.titleNotFound")
	] }), re = {
		href: te,
		...ne ? {
			target: "_blank",
			rel: "noopener noreferrer"
		} : {},
		onClick: (e) => {
			ne || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || e.button !== 0 || (e.preventDefault(), O());
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("article", {
		"data-media-card": "",
		"data-jav-card": "",
		"data-rectangle-key": e.code || void 0,
		"data-selected": x ? "" : void 0,
		onMouseDown: An,
		onContextMenu: b ? (e) => y.onContextMenu(e, b) : void 0,
		onKeyDown: b ? (e) => y.onKeyDown(e, b) : void 0,
		onClickCapture: (t) => {
			t.target.closest("[data-work-context-menu], [data-cast-popover]") || v && (v.mode || Nt(t)) && (t.preventDefault(), t.stopPropagation(), v.toggle(e, t.shiftKey));
		},
		onClick: (e) => {
			e.target.closest("a,button,input,[role=\"dialog\"]") || O();
		},
		children: [
			y.menu,
			D ? /* @__PURE__ */ (0, $.jsxs)("a", {
				...re,
				"data-work-card-link": "",
				tabIndex: -1,
				"aria-label": X("catalog:javDiscovery.viewDetails", { code: e.code || e.title }),
				"data-media-pic": "",
				"data-jav-cover-box": "",
				className: Dr,
				children: [/* @__PURE__ */ (0, $.jsx)(s, {
					artwork: {
						kind: "cover",
						html: D
					},
					identity: pt(e, "small", n),
					relayout: (e) => sn(e, t)
				}), ee ? /* @__PURE__ */ (0, $.jsx)("span", {
					"data-media-duration": "",
					children: ee
				}) : null]
			}) : /* @__PURE__ */ (0, $.jsx)("div", {
				"data-media-pic": "",
				"data-jav-cover-box": "",
				className: Dr,
				children: /* @__PURE__ */ (0, $.jsx)(Or, {
					item: e,
					readOnly: r
				})
			}),
			v?.mode ? /* @__PURE__ */ (0, $.jsx)("button", {
				type: "button",
				"data-media-check": "",
				tabIndex: -1,
				"aria-label": X("catalog:javDiscovery.select", { code: e.code }),
				"aria-pressed": !!x,
				children: /* @__PURE__ */ (0, $.jsx)("svg", {
					viewBox: "0 0 24 24",
					"aria-hidden": "true",
					children: /* @__PURE__ */ (0, $.jsx)("use", { href: "#i-check" })
				})
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				"data-media-meta": "",
				children: [/* @__PURE__ */ (0, $.jsx)(vr, {
					item: e,
					limit: g ? 3 : void 0
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-media-text": "",
					children: [
						/* @__PURE__ */ (0, $.jsx)("h3", {
							"data-jav-title": "",
							"data-media-title": "",
							title: `${e.code} · ${e.title || X("catalog:javDiscovery.titleNotFound")}`,
							children: v?.mode ? /* @__PURE__ */ (0, $.jsx)("button", {
								type: "button",
								className: "text-start focus-visible:outline-border-focus-ring",
								"aria-label": X("catalog:javDiscovery.select", { code: e.code }),
								"aria-pressed": !!x,
								children: k
							}) : /* @__PURE__ */ (0, $.jsx)("a", {
								...re,
								"data-work-card-link": "",
								className: "no-underline focus-visible:outline-border-focus-ring",
								children: k
							})
						}),
						/* @__PURE__ */ (0, $.jsxs)("div", {
							"data-media-byline": "",
							children: [
								/* @__PURE__ */ (0, $.jsx)(_r, {
									person: T,
									name: E,
									title: w,
									onFilter: m,
									icon: !0
								}),
								/* @__PURE__ */ (0, $.jsx)(f, {
									people: C,
									total: e.performer_total,
									assetId: e.asset_id ?? void 0,
									code: e.code,
									subscribe: !0,
									onFilter: m
								}),
								e.release_date || h && e.studio_ref ? /* @__PURE__ */ (0, $.jsxs)("span", {
									"data-media-facts": "",
									children: [e.release_date ? /* @__PURE__ */ (0, $.jsxs)("time", {
										"data-media-release": "",
										dateTime: e.release_date,
										children: [/* @__PURE__ */ (0, $.jsx)("svg", {
											viewBox: "0 0 24 24",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, $.jsx)("use", { href: "#i-calendar" })
										}), e.release_date]
									}) : null, h && e.studio_ref ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("button", {
										"data-media-who": "",
										"data-inline-action": "",
										type: "button",
										"aria-pressed": h.selected,
										title: e.studio_ref.name,
										onClick: h.onPress,
										children: /* @__PURE__ */ (0, $.jsx)(Tr, { studio: e.studio_ref })
									}), /* @__PURE__ */ (0, $.jsx)(Er, { studio: {
										name: e.studio_ref.name,
										entity_id: h.entityId
									} })] }) : null]
								}) : null
							]
						}),
						/* @__PURE__ */ (0, $.jsxs)("div", {
							"data-jav-tags": "",
							"data-media-tags": "",
							children: [p, (e.tags || []).slice(0, 4).map((e) => /* @__PURE__ */ (0, $.jsx)("button", {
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
			v?.mode ? null : /* @__PURE__ */ (0, $.jsxs)("div", {
				"data-jav-actions": "",
				"data-compact": S ? "" : void 0,
				"data-has-source": e.link ? "" : void 0,
				className: "flex flex-wrap gap-2",
				children: [e.link ? /* @__PURE__ */ (0, $.jsx)(l, {
					"data-button-link": "",
					"data-jav-source": "",
					variant: "secondary",
					size: S ? "small" : "medium",
					iconOnly: S,
					"aria-label": X("catalog:shared.viewOnSite"),
					title: X("catalog:shared.viewOnSite"),
					leadingIcon: S ? K : void 0,
					trailingIcon: S ? void 0 : K,
					href: e.link,
					target: "_blank",
					rel: "noopener noreferrer",
					children: S ? null : g ? /* @__PURE__ */ (0, $.jsx)(Ne, {
						site: "dmm",
						label: "DMM"
					}) : /* @__PURE__ */ (0, $.jsx)("span", {
						"data-external-link-label": "",
						children: X("catalog:shared.viewOnSite")
					})
				}) : null, d ? /* @__PURE__ */ (0, $.jsx)(c, {
					variant: "ghost",
					size: S ? "small" : "medium",
					disabled: r || e.wanted || !!e.asset_id,
					...Ze(!!u),
					onClick: d,
					children: e.asset_id ? X("catalog:javWant.imported") : e.wanted ? X("catalog:javWant.wanted") : X("catalog:javWant.want")
				}) : null]
			})
		]
	});
}
// src/react/jav/jav-code-filter.tsx
function Ar(e) {
	return e.normalize("NFKC").toLowerCase().replace(/[\s_\-‐‑‒–—―]+/g, "");
}
function jr(e, t) {
	return Ar(e).includes(Ar(t));
}
function Mr({ value: e, onChange: t }) {
	let [n, r] = (0, Q.useState)(e), i = X("catalog:columnFilter.search", { column: X("catalog:shared.code") });
	return /* @__PURE__ */ (0, $.jsxs)("form", {
		className: "flex flex-col gap-3 p-3",
		"data-copy-interact": "",
		onSubmit: (e) => {
			e.preventDefault(), Ar(n) && t(n.trim());
		},
		children: [/* @__PURE__ */ (0, $.jsx)(I, {
			size: "small",
			label: i,
			value: n,
			onChange: r,
			maxLength: 80
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex justify-end gap-2",
			children: [/* @__PURE__ */ (0, $.jsx)(c, {
				variant: "ghost",
				size: "small",
				type: "button",
				disabled: !e,
				onClick: () => t(""),
				children: X("catalog:shared.clearFilters")
			}), /* @__PURE__ */ (0, $.jsx)(c, {
				size: "small",
				type: "submit",
				disabled: !Ar(n),
				children: X("follow:shared.search")
			})]
		})]
	});
}
// src/react/jav/jav-release-table.tsx
var Nr = {
	widths: B,
	visibility: Oe
}, Pr = {
	...U,
	taste: "taste"
};
function Fr({ column: e, label: t, filters: n, onChange: r }) {
	let i = e === "people" ? "performer" : e === "tags" ? "tag" : "studio", a = Dn(n, i, void 0);
	return /* @__PURE__ */ (0, $.jsx)(Re, {
		id: e,
		label: t,
		values: cn(n, i),
		load: async (t, n, r) => {
			let i = await Dt(a, e, n, r, t);
			return {
				items: i.items.map((t) => {
					let n = e === "people" ? t : null, r = n && St("performer", n.name, n.id);
					return {
						id: t.name,
						label: t.name,
						count: t.count,
						searchTerms: [...n?.aliases || [], ...[r?.ja, r?.zh_cn].filter((e) => !!e)],
						leading: n ? /* @__PURE__ */ (0, $.jsx)(b, { person: n }) : void 0
					};
				}),
				nextOffset: i.next_offset ?? void 0
			};
		},
		queryKey: [
			"jav-release-column",
			e,
			a.performer,
			a.studio,
			a.tag,
			a.column_filters || "",
			a.q,
			a.code || ""
		],
		onChange: (e) => r(i, e)
	});
}
function Ir({ items: a, waiting: o, filters: l, discovery: u, studios: p = [], facets: m, javImage: h, readOnly: g, navigate: y, onTag: b, onFilter: x, onRange: S, onSort: C, wanting: w, onWant: T, selecting: E = !0, tableTop: te }) {
	let O = or(), k = Zn(), re = (e) => yr(e, {
		selection: O,
		readOnly: g,
		wanting: w(e),
		navigate: y,
		onWant: () => T(e)
	}), A = Yn(u ? ee : "jav-releases", u ? ht : un, u ? D : Nr), j = A.columns.filter((e) => e.required || A.visibility[e.id] !== !1), M = u ? Pr : U, ie = Object.entries(M).find(([, e]) => e === (u?.sort ?? l?.sort))?.[0], N = u?.dir ?? l?.dir, ae = an(l?.column_filters), oe = l ? ln(l, "tag") : u?.tag ? [u.tag] : [], P = X(u ? "catalog:javTabs.discover" : "catalog:javReleases.list"), se = new Map(p.map((e) => [e.name, e])), F = (e) => (t) => {
		t.preventDefault(), O?.mode || Nt(t) ? O?.toggle(e, t.shiftKey) : y(e.asset_id ? `/assets/${e.asset_id}` : `/works/${encodeURIComponent(e.code)}`);
	}, I = (e, t) => {
		switch (e) {
			case "name": {
				let e = pt(t, "small", h);
				return /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-list-identity": "",
					children: [/* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						"data-list-open": "",
						tabIndex: -1,
						"aria-hidden": "true",
						onClick: F(t),
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-list-picture": "",
							children: e ? /* @__PURE__ */ (0, $.jsx)(s, {
								artwork: {
									kind: "cover",
									html: e
								},
								relayout: (e) => sn(e, "small")
							}) : /* @__PURE__ */ (0, $.jsx)("span", {
								title: ut(t) || void 0,
								children: t.cover_state ? d[t.cover_state] : X("catalog:shared.noCover")
							})
						})
					}), /* @__PURE__ */ (0, $.jsx)("span", {
						"data-list-text": "",
						children: /* @__PURE__ */ (0, $.jsxs)("button", {
							type: "button",
							"data-list-name": "",
							title: `${t.code} · ${t.title || X("catalog:javDiscovery.titleNotFound")}`,
							"aria-label": X("catalog:javDiscovery.viewDetails", { code: t.code }),
							onClick: F(t),
							children: [
								/* @__PURE__ */ (0, $.jsx)("b", { children: t.code }),
								" ",
								t.title ? /* @__PURE__ */ (0, $.jsx)("span", {
									lang: Nn(t.title),
									children: t.title
								}) : X("catalog:javDiscovery.titleNotFound")
							]
						})
					})]
				});
			}
			case "people": {
				let e = mt(t.performer_refs, t.performers), n = e[0];
				return n ? /* @__PURE__ */ (0, $.jsx)(ve, {
					avatar: /* @__PURE__ */ (0, $.jsx)(vr, { item: t }),
					cast: /* @__PURE__ */ (0, $.jsx)(f, {
						people: e,
						total: t.performer_total,
						assetId: t.asset_id ?? void 0,
						code: t.code,
						subscribe: !0
					}),
					children: /* @__PURE__ */ (0, $.jsx)(_r, {
						person: n,
						name: q(n),
						title: n.name
					})
				}) : "—";
			}
			case "studio": return t.studio ? /* @__PURE__ */ (0, $.jsx)(wr, {
				name: t.studio,
				studio: t.studio_ref || se.get(t.studio)
			}) : "—";
			case "tags": return t.tags?.length ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-media-tags": "",
				"data-list-tags": "",
				children: t.tags.map((e) => /* @__PURE__ */ (0, $.jsx)("button", {
					type: "button",
					"data-media-tag": "",
					"aria-pressed": oe.includes(e),
					onClick: () => b(e),
					children: e
				}, e))
			}) : "—";
			case "code": return t.code;
			case "dur": return jt(t.duration) || "—";
			case "score": return t.source_score == null ? "—" : `${t.source_score.toFixed(2)} / 5`;
			case "taste": return vt(t.taste_score ?? t.score);
			case "release": return t.release_date || "—";
			default: return /* @__PURE__ */ (0, $.jsx)("div", {
				"data-release-actions": "",
				className: "flex gap-2",
				children: /* @__PURE__ */ (0, $.jsx)(c, {
					size: "small",
					variant: "ghost",
					disabled: g || t.wanted || !!t.asset_id,
					...Ze(w(t)),
					onClick: () => T(t),
					children: t.asset_id ? X("catalog:javWant.imported") : t.wanted ? X("catalog:javWant.wanted") : X("catalog:javWant.want")
				})
			});
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-catalog-table": "",
		"data-catalog-view-mode": "list",
		"data-release-table": "",
		"data-discover-table": u ? "" : void 0,
		className: "flex min-w-0 flex-col gap-4",
		onKeyDown: (e) => {
			let t = e.target.closest("[data-release-row]"), n = t && a.find((e) => String(e.id) === t.dataset.releaseId);
			n && !o && k.onKeyDown(e, re(n), t);
		},
		children: [
			k.menu,
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex flex-wrap justify-end gap-2",
				role: "group",
				"aria-label": u ? P : X("catalog:javReleases.toolbar"),
				children: /* @__PURE__ */ (0, $.jsx)("div", {
					"data-toolbar-actions": "",
					children: /* @__PURE__ */ (0, $.jsx)(Le, {
						preferences: A,
						label: P
					})
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(ne, {
				ref: te,
				follow: !0,
				preferences: A,
				rectangleSelecting: !!O?.mode,
				onRectangle: E && !o && a.length ? O?.selectRectangle : void 0,
				onRowClick: E && !o && O?.mode ? (e) => {
					let t = a.find((t) => String(t.id) === e);
					t && O.toggle(t);
				} : void 0,
				children: /* @__PURE__ */ (0, $.jsxs)(Ie, {
					"aria-label": P,
					size: "sm",
					sortDescriptor: ie ? {
						column: ie,
						direction: N === "asc" ? "ascending" : "descending"
					} : void 0,
					onSortChange: (e) => {
						let t = M[String(e.column)];
						t && C(t, e.direction === "ascending" ? "asc" : "desc");
					},
					children: [/* @__PURE__ */ (0, $.jsxs)(i, { children: [
						O?.mode ? /* @__PURE__ */ (0, $.jsx)(t, {
							id: "selection",
							width: 44,
							"aria-label": X("catalog:javReleases.selectVideos"),
							children: /* @__PURE__ */ (0, $.jsx)(_, {
								"data-table-selection": "",
								slot: null,
								"aria-label": X("catalog:catalogList.selectAllOnPage"),
								isSelected: O.all,
								isIndeterminate: O.mixed,
								isDisabled: o || !a.length,
								onChange: O.selectPage
							})
						}) : null,
						j.map((e) => /* @__PURE__ */ (0, $.jsx)(t, {
							id: e.id,
							isRowHeader: e.id === "name",
							allowsSorting: e.id in M,
							...A.columnProps(e.id),
							children: ({ sortDirection: t }) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("span", {
								className: "flex items-center gap-0.5",
								children: [u?.headers[e.id] ?? (l && S && (e.id === "release" || e.id === "dur" || e.id === "score") ? /* @__PURE__ */ (0, $.jsx)(ze, {
									id: e.id,
									label: e.label,
									kind: nt[e.id],
									value: ae[e.id],
									rangeQuery: e.id === "release" ? dn(l) : void 0,
									onChange: (t) => S(e.id, t)
								}) : l && m && x && [
									"people",
									"studio",
									"tags"
								].includes(e.id) ? /* @__PURE__ */ (0, $.jsx)(Fr, {
									column: e.id,
									label: e.label,
									filters: l,
									onChange: x
								}) : e.label), e.id in M ? /* @__PURE__ */ (0, $.jsx)("span", {
									"data-sort-indicator": !0,
									"data-direction": t || void 0,
									children: /* @__PURE__ */ (0, $.jsx)(v, {})
								}) : null]
							}), /* @__PURE__ */ (0, $.jsx)(Be, {
								preferences: A,
								id: e.id
							})] })
						}, e.id)),
						/* @__PURE__ */ (0, $.jsx)(t, {
							id: "remaining-space",
							"aria-label": X("catalog:catalogList.rowSpacer"),
							"data-table-space": "",
							width: A.spaceWidth,
							minWidth: 0
						})
					] }), /* @__PURE__ */ (0, $.jsx)(e, {
						renderEmptyState: () => X("catalog:javReleases.noMatches"),
						children: o ? Array.from({ length: 6 }, (e, t) => /* @__PURE__ */ (0, $.jsxs)(n, {
							id: `skeleton-${t}`,
							"data-list-skeleton-row": "",
							"aria-hidden": "true",
							children: [
								O?.mode ? /* @__PURE__ */ (0, $.jsx)(r, {}) : null,
								j.map((e) => /* @__PURE__ */ (0, $.jsx)(r, { children: /* @__PURE__ */ (0, $.jsx)("span", { dangerouslySetInnerHTML: { __html: et(e.id) } }) }, e.id)),
								/* @__PURE__ */ (0, $.jsx)(r, { "data-table-space": "" })
							]
						}, `skeleton-${t}`)) : a.map((e) => /* @__PURE__ */ (0, $.jsxs)(n, {
							id: String(e.id),
							"data-catalog-row": "",
							"data-release-row": "",
							"data-release-id": e.id,
							"data-rectangle-key": e.code,
							"data-board-selected": O?.selected.has(e.code) || void 0,
							onContextMenu: (t) => k.onContextMenu(t, re(e)),
							children: [
								O?.mode ? /* @__PURE__ */ (0, $.jsx)(r, { children: /* @__PURE__ */ (0, $.jsx)(_, {
									"data-table-selection": "",
									slot: null,
									"aria-label": X("catalog:javDiscovery.select", { code: e.code }),
									isSelected: O.selected.has(e.code),
									onChange: () => O.toggle(e)
								}) }) : null,
								j.map((t) => /* @__PURE__ */ (0, $.jsx)(r, { children: I(t.id, e) }, t.id)),
								/* @__PURE__ */ (0, $.jsx)(r, { "data-table-space": "" })
							]
						}, e.id))
					})]
				})
			})
		]
	});
}
// src/react/jav/jav-releases.tsx
var Lr = `<div data-catalog-tier="performers" data-skeleton="tiers">${Pn("performer")}</div><div data-catalog-tier="studios">${Pn("studio")}</div>`;
function Rr({ value: e }) {
	let t = on(e);
	return /* @__PURE__ */ (0, $.jsx)("span", {
		"data-jav-taste-score": "",
		title: X("catalog:javScore.taste", { score: t.score }),
		children: /* @__PURE__ */ (0, $.jsx)(y, {
			color: t.color,
			children: t.label
		})
	});
}
var zr = (e) => wt(e).then((t) => (t.has_cover && Y(e, t), t.has_cover));
function Br({ readOnly: e, receipt: t, query: n, navigate: r, clearText: i }) {
	let [a, o] = (0, Q.useState)(() => fn(location.search)), s = (0, Q.useSyncExternalStore)(Ye().subscribe, () => hn("jav-releases", 24));
	(0, Q.useEffect)(() => {
		new URLSearchParams(location.search).has("size") || a.size === s || (o((e) => ({
			...e,
			page: 1,
			size: s
		})), Z({ page: "" }));
	}, [a.size, s]), (0, Q.useEffect)(() => {
		n !== a.q && (o((e) => ({
			...e,
			q: n,
			page: 1
		})), Z({ page: "" }));
	}, [n, a.q]);
	let d = (e, t) => {
		let n = Dn(a, e, t);
		o(n), Z({
			[e]: "",
			column_filters: n.column_filters || "",
			page: ""
		});
	}, f = (e, t) => {
		let n = cn(a, e);
		d(e, n === void 0 ? [t] : Fn(n, t, !J(n, t)));
	}, h = (e) => {
		o((t) => ({
			...t,
			column_filters: e,
			page: 1
		})), Z({
			column_filters: e,
			page: ""
		});
	}, g = (e, t) => h(nr(an(a.column_filters), e, t)), _ = (e) => {
		o((t) => ({
			...t,
			code: e,
			page: 1
		})), Z({
			code: e,
			page: ""
		});
	}, v = an(a.column_filters), y = (e, t) => ({
		active: !!v[e],
		shouldCloseOnInteractOutside: e === "release" ? $t : void 0,
		render: (n) => /* @__PURE__ */ (0, $.jsx)(Ve, {
			label: t,
			kind: nt[e],
			value: v[e],
			rangeQuery: e === "release" ? dn(a) : void 0,
			onChange: (t) => {
				g(e, t), n();
			}
		})
	}), x = (0, Q.useRef)(null), C = (0, Q.useRef)(null), E = ({ pageIndex: e, pageSize: t }) => {
		let n = e + 1, r = t !== a.size;
		r && mn("jav-releases", t), o((e) => ({
			...e,
			page: n,
			size: t
		})), Z({
			page: n > 1 ? String(n) : "",
			...r && { size: String(t) }
		}), j !== "list" && x.current?.scrollIntoView({ block: "start" });
	}, ee = () => {
		o((e) => ({
			...e,
			performer: "",
			studio: "",
			tag: "",
			code: "",
			column_filters: "",
			q: "",
			page: 1
		})), Z({
			performer: "",
			studio: "",
			tag: "",
			code: "",
			column_filters: "",
			page: ""
		}), i();
	}, D = (e, t) => {
		o((n) => ({
			...n,
			sort: e,
			dir: t,
			seed: "",
			page: 1
		})), Z({
			sort: e === "release_date" ? "" : e,
			dir: t === "asc" ? "asc" : "",
			seed: "",
			page: ""
		});
	}, ne = () => {
		let e = Math.random().toString(36).slice(2, 10);
		o((t) => ({
			...t,
			sort: "random",
			dir: "desc",
			seed: e,
			page: 1
		})), Z({
			sort: "random",
			dir: "",
			seed: e,
			page: ""
		});
	};
	(0, Q.useEffect)(() => {
		let e = [...x.current?.querySelectorAll("[data-catalog-tier],[data-filter-row=\"bottom\"]") || []].map((e) => er(e, { drag: !0 }));
		return () => e.forEach((e) => e.destroy());
	}, []);
	let O = Ye();
	(0, Q.useSyncExternalStore)(O.subscribe, O.version, O.version);
	let k = Lt(), j = Ln(), N = $e(Mt({
		active: !0,
		home: !1,
		portrait: !1
	})), P = Wn({
		queryKey: pn(a),
		queryFn: ({ signal: e }) => Ot(a, e),
		placeholderData: Ut,
		retry: !1,
		refetchOnWindowFocus: !1
	}), se = P.data?.metadata_job, F = (0, Q.useRef)(!1);
	F.current = se?.status === "running";
	let I = rn.getQueryData(T)?.metadata_job, ue = Wn({
		queryKey: T,
		retry: !1,
		refetchOnWindowFocus: !1,
		enabled: se?.status === "running" || I?.status === "running",
		queryFn: ({ signal: e }) => Et(e),
		refetchInterval: Jt(() => F.current)
	}), fe = ue.data && ue.dataUpdatedAt >= P.dataUpdatedAt ? ue.data.metadata_job : se, me = fe?.status === "running", ge = (0, Q.useRef)(!1);
	(0, Q.useEffect)(() => {
		ge.current && !me && P.refetch(), ge.current = me;
	}, [me, P]);
	let _e = (0, Q.useRef)(""), ve = JSON.stringify([
		a.performer,
		a.studio,
		a.tag,
		a.column_filters,
		a.q,
		a.code,
		a.sort,
		a.dir,
		a.seed
	]), ye = !P.isPlaceholderData && (P.data?.metadata_unread || 0) > 0 && !me, be = In(), xe = () => void be.run("start", async (e) => {
		let t = await st("start", a, "", e);
		return await rn.cancelQueries({ queryKey: T }), t;
	}, (e) => rn.setQueryData(T, e));
	(0, Q.useEffect)(() => {
		ye && !be.busy && _e.current !== ve && (_e.current = ve, xe());
	}, [
		ye,
		ve,
		be.busy
	]);
	let Ce = In(), we = (e) => {
		Ce.run(String(e.id), (t) => qe({ code: e.code }, t), () => {
			t(X("catalog:javWant.added")), Pt(), P.refetch();
		});
	}, L = P.data, Te = (L?.facets.tags || []).map((e) => ({
		id: e.name,
		label: e.name,
		count: e.count,
		selected: ln(a, "tag").includes(e.name)
	}));
	cr(L?.items || []);
	let R = P.isPending, Ee = R || P.isPlaceholderData, z = Ee || me && !Te.length, Oe = L ? void 0 : P.error, B = sr(!R && !P.isPlaceholderData), U = !!(a.performer || a.studio || a.tag || a.column_filters || a.q || a.code), W = Math.max(1, Math.ceil((L?.total || 0) / a.size));
	return (0, Q.useEffect)(() => {
		!L || P.isPlaceholderData || a.page <= W || (o((e) => ({
			...e,
			page: W
		})), Z({ page: W > 1 ? String(W) : "" }));
	}, [
		L,
		P.isPlaceholderData,
		a.page,
		W
	]), /* @__PURE__ */ (0, $.jsxs)("section", {
		ref: x,
		"aria-label": X("catalog:entityHero.subscribeNewReleases"),
		"aria-busy": R || P.isFetching,
		className: "flex min-w-0 scroll-mt-24 flex-col gap-4",
		children: [
			R ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-catalog-tiers": "",
				className: ce,
				"aria-busy": "true",
				dangerouslySetInnerHTML: { __html: Lr }
			}) : null,
			L && (L.facets.performers.length || L.facets.studios.length) ? /* @__PURE__ */ (0, $.jsxs)("div", {
				"data-catalog-tiers": "",
				"data-release-tiers": "",
				className: ce,
				children: [L.facets.performers.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					"data-catalog-tier": "performers",
					role: "group",
					"aria-label": X("catalog:javReleases.filterByActress"),
					children: L.facets.performers.map((e) => /* @__PURE__ */ (0, $.jsx)(xr, {
						person: e,
						count: e.count,
						pressed: ln(a, "performer").includes(e.name),
						onClick: () => f("performer", e.name)
					}, e.name))
				}) : null, L.facets.studios.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					"data-catalog-tier": "studios",
					role: "group",
					"aria-label": X("catalog:javReleases.filterByLabel"),
					children: L.facets.studios.map((e) => /* @__PURE__ */ (0, $.jsx)(Cr, {
						studio: e,
						count: e.count,
						pressed: ln(a, "studio").includes(e.name),
						onClick: () => f("studio", e.name)
					}, e.name))
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(ie, {
				label: X("catalog:javReleases.filtersLabel"),
				topLabel: X("catalog:catalogFilter.viewsAndTags"),
				attrs: {
					"data-filter-frame": "",
					"data-jav-filter": "",
					"data-catalog-frame": ""
				},
				busy: R,
				topClassName: "gap-1.5 overflow-visible",
				bottomClassName: "min-h-12",
				top: z || Te.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					"data-catalog-scroll": "",
					children: z ? /* @__PURE__ */ (0, $.jsx)("div", {
						"data-filter-tag-strip": "",
						"data-skeleton": pe,
						"data-loading": "",
						"aria-hidden": !0,
						dangerouslySetInnerHTML: { __html: Bt() }
					}) : /* @__PURE__ */ (0, $.jsx)(ae, {
						choices: Te,
						onSelect: (e) => f("tag", e)
					})
				}) : null,
				bottom: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						"data-catalog-readout": "",
						children: R ? /* @__PURE__ */ (0, $.jsx)("span", {
							"data-skeleton": "count",
							"aria-hidden": !0,
							className: "relative inline-block h-3.5 w-37.5 rounded-md align-middle skeleton-sheen"
						}) : U ? X("catalog:javReleases.matchedCount", {
							matched: L?.total || 0,
							count: L?.candidate_total || 0
						}) : X("catalog:countLabel.works", { count: L?.total || 0 })
					}),
					/* @__PURE__ */ (0, $.jsx)(he, { tab: "releases" }),
					U ? /* @__PURE__ */ (0, $.jsx)(A, {
						onPress: ee,
						children: X("catalog:shared.clearFilters")
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(oe, {
						tools: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Me, {
							onPress: ne,
							busy: a.sort === "random" && P.isFetching
						}), /* @__PURE__ */ (0, $.jsx)(m, { cardLayout: /* @__PURE__ */ (0, $.jsx)(ke, {
							label: X("catalog:entityFilter.javCardLayout"),
							value: k,
							options: le,
							onChange: kn
						}) })] }),
						fields: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
							/* @__PURE__ */ (0, $.jsx)(M, {
								id: "jav-release-performers",
								orderKey: "performer",
								label: X("catalog:shared.performers"),
								pending: Ee,
								error: Oe,
								withAvatar: !0,
								choices: (L?.facets.performers || []).map((e) => ({
									id: e.name,
									label: e.name,
									count: e.count,
									selected: ln(a, "performer").includes(e.name),
									leading: /* @__PURE__ */ (0, $.jsx)(b, { person: e })
								})),
								onSelect: (e) => f("performer", e),
								active: cn(a, "performer") !== void 0,
								onClear: cn(a, "performer") === void 0 ? void 0 : () => d("performer", void 0)
							}),
							/* @__PURE__ */ (0, $.jsx)(M, {
								id: "jav-release-studios",
								orderKey: "studio",
								label: X("catalog:shared.label"),
								pending: Ee,
								error: Oe,
								withAvatar: !0,
								choices: (L?.facets.studios || []).map((e) => ({
									id: e.name,
									label: e.name,
									count: e.count,
									selected: ln(a, "studio").includes(e.name),
									leading: /* @__PURE__ */ (0, $.jsx)(S, { studio: e })
								})),
								onSelect: (e) => f("studio", e),
								active: cn(a, "studio") !== void 0,
								onClear: cn(a, "studio") === void 0 ? void 0 : () => d("studio", void 0)
							}),
							/* @__PURE__ */ (0, $.jsx)(M, {
								id: "jav-release-tags",
								orderKey: "tags",
								label: X("catalog:shared.tags"),
								pending: z,
								error: Oe,
								choices: Te,
								onSelect: (e) => f("tag", e),
								active: cn(a, "tag") !== void 0,
								onClear: cn(a, "tag") === void 0 ? void 0 : () => d("tag", void 0)
							})
						] }),
						sorts: /* @__PURE__ */ (0, $.jsx)(Pe, {
							group: "releases",
							sorts: H.map(([e, t, n]) => ({
								key: e,
								label: t,
								ariaLabel: n,
								pressed: e === a.sort,
								dir: a.dir
							})),
							onSort: (e, t) => D(e, t),
							filters: {
								release_date: y("release", X("catalog:catalogList.releaseDate")),
								duration: y("dur", X("catalog:catalogList.duration")),
								source_score: y("score", X("catalog:javSort.siteRating")),
								taste: y("taste", X("catalog:javSort.taste")),
								code: {
									active: !!a.code,
									render: (e) => /* @__PURE__ */ (0, $.jsx)(Mr, {
										value: a.code || "",
										onChange: (t) => {
											_(t), e();
										}
									})
								}
							}
						})
					})
				] })
			}),
			j === "cards" && a.column_filters ? /* @__PURE__ */ (0, $.jsx)(p, {
				encoded: a.column_filters,
				columns: [...un, {
					id: "taste",
					label: X("catalog:javSort.taste")
				}],
				onChange: h
			}) : null,
			R && j === "cards" ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": X("catalog:javReleases.loading"),
				dangerouslySetInnerHTML: { __html: Ft("discover", k) }
			}) : null,
			P.error ? /* @__PURE__ */ (0, $.jsx)(De, {
				titleKey: "catalog:javReleases.failed",
				query: P
			}) : null,
			ye && be.error ? /* @__PURE__ */ (0, $.jsx)(Se, {
				tone: "error",
				title: /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "catalog.javMetadata.requestFailed",
					children: X("catalog:javMetadata.requestFailed")
				}),
				action: /* @__PURE__ */ (0, $.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: !!be.busy,
					onClick: xe,
					children: X("catalog:shared.retryNow")
				}),
				children: be.error
			}) : null,
			me && fe ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-jav-metadata": "",
				className: "min-w-0",
				children: /* @__PURE__ */ (0, $.jsx)(Ue, {
					kind: Ke("jav-discovery-metadata"),
					label: X("catalog:javMetadata.loadingProgress", {
						completed: fe.completed,
						count: fe.total
					}),
					value: fe.completed,
					total: fe.total
				})
			}) : null,
			e ? null : /* @__PURE__ */ (0, $.jsx)(w, {
				scope: X("catalog:javReleases.coverQueueScope"),
				fetchOne: zr,
				codes: (L?.items || []).filter((e) => e.cover_state === "queued" && !e.cover_url).map((e) => e.code),
				settled: (e, n) => {
					t(e === n ? X("catalog:javReleases.coversFetched", { count: n }) : X("catalog:javReleases.coversPartial", {
						got: e,
						count: n
					})), P.refetch();
				}
			}),
			!R && !P.error && !L?.items.length && (j === "cards" || !U) ? /* @__PURE__ */ (0, $.jsx)(re, {
				icon: u,
				title: X(U ? "catalog:javReleases.noMatches" : "catalog:javReleases.emptyTitle"),
				actions: U ? /* @__PURE__ */ (0, $.jsx)(c, {
					size: "small",
					onClick: ee,
					children: X("catalog:shared.clearFilters")
				}) : /* @__PURE__ */ (0, $.jsx)(l, {
					size: "small",
					href: "/subscriptions?tab=add",
					children: X("catalog:javReleases.addSubscription")
				}),
				children: X(U ? "catalog:javReleases.clearFiltersHint" : "catalog:javReleases.emptyHint")
			}) : null,
			Ce.error ? /* @__PURE__ */ (0, $.jsx)(Se, {
				tone: "error",
				children: Ce.error
			}) : null,
			j === "list" ? R || L?.items.length || U ? /* @__PURE__ */ (0, $.jsx)(Ir, {
				items: L?.items || [],
				waiting: R,
				filters: a,
				tableTop: C,
				selecting: !P.isPlaceholderData,
				studios: L?.facets.studios || [],
				javImage: O.value.javImage,
				readOnly: e,
				navigate: r,
				facets: L?.facets,
				onFilter: d,
				onRange: g,
				onTag: (e) => f("tag", e),
				onSort: D,
				wanting: (e) => Ce.busy === String(e.id),
				onWant: we
			}) : null : /* @__PURE__ */ (0, $.jsx)("div", {
				"data-media-grid": "",
				className: de,
				style: { "--card-ratio": N },
				...B,
				children: (L?.items || []).map((t) => /* @__PURE__ */ (0, $.jsx)(kr, {
					item: t,
					layout: k,
					javImage: O.value.javImage,
					readOnly: e,
					navigate: r,
					tag: ln(a, "tag"),
					onTag: (e) => f("tag", e),
					wanting: Ce.busy === String(t.id),
					onWant: () => we(t),
					badge: a.sort === "taste" || v.taste ? /* @__PURE__ */ (0, $.jsx)(Rr, { value: t.taste_score }) : void 0
				}, t.id))
			}),
			L ? /* @__PURE__ */ (0, $.jsx)(te, {
				label: X("catalog:javTabs.newReleases"),
				total: L.total,
				pagination: {
					pageIndex: a.page - 1,
					pageSize: a.size
				},
				onChange: E,
				scrollTarget: j === "list" ? C : void 0,
				stickyHeader: () => x.current?.querySelector("[data-filter-frame]") ?? null,
				unit: X("catalog:catalogList.footerUnit"),
				pageUnit: X("catalog:catalogList.footerPageUnit"),
				pageSizes: V
			}) : null
		]
	});
}
// src/react/jav/online-catalog-table.tsx
var Vr = jn({
	rowSortingFeature: Sn,
	rowSelectionFeature: xn,
	columnVisibilityFeature: it,
	columnOrderingFeature: tt
}), Hr = [{
	id: "select",
	label: X("catalog:javReleases.selectVideos"),
	width: 44,
	min: 44,
	max: 44,
	required: !0
}, ...Xt], Ur = X("catalog:javTabs.online");
function Wr({ items: a, waiting: o, javImage: c, maker: l, genres: u, sorting: d, headers: p, empty: m, onSort: h, onFilter: g, onStudio: y, onTag: b }) {
	let x = or(), S = !!x?.mode, C = !o && a.some((e) => e.code), w = Yn(L, Hr, Te), T = (0, Q.useMemo)(() => {
		let e = ft();
		return e.columns(Hr.map((t) => e.accessor((e) => {
			switch (t.id) {
				case "release": return e.release_date;
				case "dur": return e.duration;
				case "code": return e.code;
				default: return;
			}
		}, {
			id: t.id,
			header: t.label,
			enableSorting: Ce.some(([e]) => e === t.id)
		})));
	}, []), E = Jn({
		features: Vr,
		columns: T,
		data: a,
		getRowId: (e) => e.catalogId,
		manualSorting: !0,
		state: {
			sorting: [{
				id: d.sort,
				desc: d.dir === "desc"
			}],
			rowSelection: Object.fromEntries(a.filter((e) => e.code && x?.selected.has(e.code)).map((e) => [e.catalogId, !0])),
			columnOrder: w.columnOrder,
			columnVisibility: {
				...w.visibility,
				select: S
			}
		},
		onSortingChange: (e) => {
			let t = [{
				id: d.sort,
				desc: d.dir === "desc"
			}], [n] = typeof e == "function" ? e(t) : e, r = Ce.find(([e]) => e === n?.id)?.[0];
			r && n && h(r, n.desc ? "desc" : "asc");
		}
	}), ee = E.getHeaderGroups()[0].headers, D = (e, t) => {
		switch (e) {
			case "select": return t.code ? /* @__PURE__ */ (0, $.jsx)(_, {
				"data-table-selection": "",
				slot: null,
				"aria-label": X("catalog:javDiscovery.select", { code: t.code }),
				isSelected: x?.selected.has(t.code),
				onChange: () => x?.toggle(t)
			}) : null;
			case "name": {
				let e = pt(t, "small", c), n = t.code ? `/works/${encodeURIComponent(t.code)}` : t.link, r = t.code ? {} : {
					target: "_blank",
					rel: "noopener noreferrer"
				}, i = (e) => {
					t.code && x && (S || Nt(e)) && (e.preventDefault(), x.toggle(t, e.shiftKey));
				};
				return /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-list-identity": "",
					children: [/* @__PURE__ */ (0, $.jsx)("a", {
						"data-list-open": "",
						href: n,
						onClick: i,
						tabIndex: -1,
						"aria-hidden": !0,
						...r,
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							"data-list-picture": "",
							children: e ? /* @__PURE__ */ (0, $.jsx)(s, {
								artwork: {
									kind: "cover",
									html: e
								},
								relayout: (e) => sn(e, "small")
							}) : /* @__PURE__ */ (0, $.jsx)("span", { children: X("catalog:shared.noCover") })
						})
					}), /* @__PURE__ */ (0, $.jsx)("span", {
						"data-list-text": "",
						children: /* @__PURE__ */ (0, $.jsxs)("a", {
							"data-list-work-link": "",
							href: n,
							onClick: i,
							title: t.code ? `${t.code} · ${t.title}` : t.title,
							...r,
							children: [t.code ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-list-code": "",
								className: "text-body-2-regular text-text-primary",
								children: t.code
							}) : null, /* @__PURE__ */ (0, $.jsx)("span", {
								"data-list-name": "",
								"data-external-link-label": t.code ? void 0 : "",
								lang: Nn(t.title),
								children: t.title
							})]
						})
					})]
				});
			}
			case "people": {
				let e = mt(t.performer_refs, t.performers), n = e[0];
				if (!n) return "—";
				let r = q(n);
				return /* @__PURE__ */ (0, $.jsx)(ve, {
					avatar: /* @__PURE__ */ (0, $.jsx)(vr, { item: t }),
					cast: /* @__PURE__ */ (0, $.jsx)(f, {
						people: e,
						code: t.code,
						subscribe: !0,
						onFilter: g
					}),
					children: /* @__PURE__ */ (0, $.jsx)(_r, {
						person: n,
						name: r,
						title: n.name,
						onFilter: g
					})
				});
			}
			case "studio": {
				let e = t.studioOption;
				return e ? /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex min-w-0 items-center gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						"data-inline-action": "",
						className: "min-w-0 max-w-full cursor-pointer",
						"aria-pressed": l === e.id,
						onClick: () => y(e.id),
						children: /* @__PURE__ */ (0, $.jsx)(wr, {
							name: t.studio,
							studio: e
						})
					}), /* @__PURE__ */ (0, $.jsx)(Er, { studio: e })]
				}) : "—";
			}
			case "tags": return t.tagOptions.length ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-media-tags": "",
				"data-list-tags": "",
				children: t.tagOptions.map((e) => /* @__PURE__ */ (0, $.jsx)("button", {
					type: "button",
					"data-media-tag": "",
					"aria-pressed": u.includes(e.id),
					onClick: () => b(e.id),
					children: e.name
				}, e.id))
			}) : "—";
			case "release": return /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-1",
				children: [t.release_date ? /* @__PURE__ */ (0, $.jsx)("time", {
					dateTime: t.release_date,
					children: t.release_date
				}) : "—", t.preOrder ? /* @__PURE__ */ (0, $.jsx)("span", {
					className: "text-caption-1-regular text-text-secondary",
					children: X("catalog:javOnline.preOrder")
				}) : null]
			});
			case "dur": return jt(t.duration) || "—";
			case "code": return t.code || "—";
			default: return /* @__PURE__ */ (0, $.jsx)(_e, {
				href: t.link,
				target: "_blank",
				rel: "noopener noreferrer",
				title: t.link,
				size: "small",
				trailingIcon: K,
				children: /* @__PURE__ */ (0, $.jsx)(Ne, {
					site: "dmm",
					label: "DMM"
				})
			});
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-catalog-view-mode": "list",
		"data-catalog-table": "",
		"data-release-table": "",
		"data-online-catalog-table": "",
		className: "flex min-w-0 flex-col gap-4",
		children: [/* @__PURE__ */ (0, $.jsx)(He, {
			className: "flex flex-wrap justify-end gap-2",
			label: X("shell:dataTable.toolbar", { label: Ur }),
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				"data-toolbar-actions": "",
				children: /* @__PURE__ */ (0, $.jsx)(Le, {
					preferences: w,
					label: Ur
				})
			})
		}), /* @__PURE__ */ (0, $.jsx)(ne, {
			follow: !0,
			preferences: w,
			rectangleSelecting: S,
			onRectangle: C ? x?.selectRectangle : void 0,
			onRowClick: C && x ? (e, t) => {
				if (!S && !Nt(t)) return;
				let n = E.getRow(e)?.original;
				n?.code && x.toggle(n, t.shiftKey);
			} : void 0,
			children: /* @__PURE__ */ (0, $.jsxs)(Ie, {
				size: "sm",
				"aria-label": Ur,
				sortDescriptor: {
					column: d.sort,
					direction: d.dir === "asc" ? "ascending" : "descending"
				},
				onSortChange: (e) => E.setSorting([{
					id: String(e.column),
					desc: e.direction === "descending"
				}]),
				children: [/* @__PURE__ */ (0, $.jsxs)(i, { children: [ee.map((e) => {
					let n = e.id;
					return n === "select" ? /* @__PURE__ */ (0, $.jsx)(t, {
						id: n,
						"aria-label": X("catalog:javReleases.selectVideos"),
						...w.columnProps(n),
						children: /* @__PURE__ */ (0, $.jsx)(_, {
							"data-table-selection": "",
							slot: null,
							"aria-label": X("catalog:catalogList.selectAllOnPage"),
							isSelected: x?.all,
							isIndeterminate: x?.mixed,
							isDisabled: !C,
							onChange: x?.selectPage
						})
					}, n) : /* @__PURE__ */ (0, $.jsx)(t, {
						id: n,
						isRowHeader: n === "name",
						allowsSorting: e.column.getCanSort(),
						...w.columnProps(n),
						children: ({ sortDirection: t }) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("span", {
							className: "flex items-center gap-0.5",
							children: [p[n] ?? At(e.column.columnDef.header, e.getContext()), e.column.getCanSort() ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-sort-indicator": !0,
								"data-direction": t || void 0,
								children: /* @__PURE__ */ (0, $.jsx)(v, {})
							}) : null]
						}), /* @__PURE__ */ (0, $.jsx)(Be, {
							preferences: w,
							id: n
						})] })
					}, n);
				}), /* @__PURE__ */ (0, $.jsx)(t, {
					id: "remaining-space",
					"aria-label": X("catalog:catalogList.rowSpacer"),
					"data-table-space": "",
					width: w.spaceWidth,
					minWidth: 0
				})] }), /* @__PURE__ */ (0, $.jsx)(e, {
					renderEmptyState: () => m,
					children: o ? Array.from({ length: 6 }, (e, t) => /* @__PURE__ */ (0, $.jsxs)(n, {
						id: `skeleton-${t}`,
						"data-list-skeleton-row": "",
						"aria-hidden": "true",
						children: [ee.map((e) => /* @__PURE__ */ (0, $.jsx)(r, { children: e.id === "select" ? null : /* @__PURE__ */ (0, $.jsx)("span", { dangerouslySetInnerHTML: { __html: et(e.id, !0) } }) }, e.id)), /* @__PURE__ */ (0, $.jsx)(r, { "data-table-space": "" })]
					}, t)) : E.getRowModel().rows.map((e) => /* @__PURE__ */ (0, $.jsxs)(n, {
						id: e.id,
						"data-catalog-row": "",
						"data-release-row": "",
						"data-rectangle-key": e.original.code || void 0,
						"data-rectangle-disabled": !e.original.code || void 0,
						"data-board-selected": e.getIsSelected() || void 0,
						children: [e.getVisibleCells().map((t) => /* @__PURE__ */ (0, $.jsx)(r, { children: D(t.column.id, e.original) }, t.id)), /* @__PURE__ */ (0, $.jsx)(r, { "data-table-space": "" })]
					}, e.id))
				})]
			})
		})]
	});
}
// src/react/jav/online-catalog.tsx
var Gr = Kt(["performer"]), Kr = [];
async function qr(e, t) {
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
function Jr() {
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
var Yr = ["release", "dur"], Xr = new Intl.Collator(void 0, {
	numeric: !0,
	sensitivity: "base"
});
function Zr(e, { sort: t, dir: n }) {
	if (t === "release" && n === "desc") return e;
	let r = (e) => t === "dur" ? e.duration : t === "code" ? e.code : e.date;
	return [...e].sort((e, t) => {
		let i = r(e), a = r(t);
		if (!i || !a) return Number(!i) - Number(!a);
		let o = typeof i == "number" && typeof a == "number" ? i - a : Xr.compare(String(i), String(a));
		return n === "asc" ? o : -o;
	});
}
function Qr(e) {
	return e ? e.split(",") : [];
}
function $r(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r of e) {
		let e = n.get(r.name);
		(!e || !t.includes(e.id) && t.includes(r.id)) && n.set(r.name, r);
	}
	return [...n.values()];
}
function ei({ filters: e, data: t, people: n, selected: r, personLabel: i, pending: a, error: o, go: s, close: l }) {
	let [u, d] = (0, Q.useState)(i), f = Rn("online-performer", u, Gr), p = (t, n) => {
		s({
			...e,
			performer: t,
			actress: n,
			page: 1
		}), l();
	};
	return /* @__PURE__ */ (0, $.jsxs)(xe, {
		"aria-label": X("follow:addJavFeed.actressName"),
		className: "py-3 outline-none",
		children: [/* @__PURE__ */ (0, $.jsxs)("form", {
			className: "flex flex-col gap-3 px-3",
			onSubmit: (t) => {
				t.preventDefault();
				let n = u.trim();
				n === i ? p(e.performer, r) : p(n, "");
			},
			"data-copy-interact": "",
			children: [
				/* @__PURE__ */ (0, $.jsx)(I, {
					size: "small",
					label: X("follow:addJavFeed.actressName"),
					value: u,
					onChange: d,
					maxLength: 120,
					ref: f.bind
				}),
				f.list,
				!a && t && t.performer_options.length > 1 ? /* @__PURE__ */ (0, $.jsx)(Ae, {
					size: "sm",
					"aria-label": X("catalog:javOnline.performerPage"),
					prefix: X("catalog:javOnline.performerPage"),
					selectedKey: t.selected_actress,
					onSelectionChange: (t) => {
						t !== null && p(e.performer, String(t));
					},
					children: t.performer_options.map((e) => /* @__PURE__ */ (0, $.jsx)(G, {
						id: e.id,
						children: q({
							...e,
							id: e.entity_id,
							dmm_id: e.id
						})
					}, e.id))
				}) : null,
				/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex justify-end gap-2",
					children: [e.performer || e.actress ? /* @__PURE__ */ (0, $.jsx)(c, {
						size: "small",
						variant: "ghost",
						type: "button",
						onClick: () => p("", ""),
						children: X("catalog:rangeFilter.clear")
					}) : null, /* @__PURE__ */ (0, $.jsx)(c, {
						size: "small",
						type: "submit",
						children: X("follow:shared.search")
					})]
				})
			]
		}), a || n.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "mt-2",
			children: [/* @__PURE__ */ (0, $.jsx)("p", {
				className: "mb-1 px-3 text-caption-1-regular text-text-secondary",
				children: X("catalog:javOnline.facetScope")
			}), /* @__PURE__ */ (0, $.jsx)(j, {
				pending: a,
				withAvatar: !0,
				choices: n.map(({ id: e, value: t, count: n }) => ({
					id: e,
					count: n,
					label: q(t),
					searchTerms: [
						t.name,
						t.source_name || "",
						t.source_zh_cn || ""
					],
					selected: e === r,
					leading: /* @__PURE__ */ (0, $.jsx)(b, { person: t })
				})),
				onSelect: (e) => {
					let t = n.find((t) => t.id === e)?.value;
					t && p(e === r ? "" : t.source_name || t.name, e === r ? "" : e);
				}
			})]
		}) : o ? /* @__PURE__ */ (0, $.jsx)("div", {
			className: "px-3 pt-2",
			children: /* @__PURE__ */ (0, $.jsx)(Se, {
				tone: "error",
				children: Ct(o)
			})
		}) : null]
	});
}
function ti({ navigate: e, query: t = "" }) {
	let n = Bn(), [r, i] = (0, Q.useState)(Jr), [o, s] = (0, Q.useState)(Zt), [l, u] = (0, Q.useState)(() => new URLSearchParams(location.search).get("code") || ""), [d, f] = (0, Q.useState)(() => {
		let { release: e, dur: t } = an(new URLSearchParams(location.search).get("column_filters") || void 0);
		return {
			release: e,
			dur: t
		};
	}), [p, h] = (0, Q.useState)(Qt), [g, _] = (0, Q.useState)({}), [v, b] = (0, Q.useState)(""), w = Ye();
	(0, Q.useSyncExternalStore)(w.subscribe, w.version, w.version);
	let T = Ln(), E = Lt(), ee = $e(Mt({
		active: !0,
		home: !1,
		portrait: !1
	})), D = X("catalog:javTabs.online"), te = X("catalog:shared.performers"), ne = X("catalog:shared.label"), k = X("catalog:shared.tags"), A = X("catalog:catalogList.releaseDate"), j = Gn(), N = Wn({
		queryKey: ["jav-catalog", r],
		retry: !1,
		refetchOnWindowFocus: !1,
		staleTime: 3e5,
		placeholderData: Ut,
		queryFn: async ({ signal: e }) => qr(await Je(`/api/jav/catalog?${new URLSearchParams({
			...r,
			page: String(r.page)
		})}`, e), e)
	}), P = N.isPending || N.isPlaceholderData, se = N.isPending, F = N.data ? void 0 : N.error;
	(0, Q.useEffect)(() => {
		let e = N.data;
		if (P || !e || e.page === r.page) return;
		let t = {
			...r,
			page: e.page
		};
		j.setQueryData(["jav-catalog", t], e), i(t), Z({ page: e.page > 1 ? String(e.page) : "" });
	}, [
		r,
		N.data,
		j,
		P
	]);
	let I = (e, t = {}) => {
		i(e), Z({
			...e,
			...t,
			page: e.page > 1 ? String(e.page) : ""
		});
	}, ue = (e, t) => {
		s({
			sort: e,
			dir: t
		}), Z({
			sort: e === "release" ? "" : e,
			dir: t === "asc" ? "asc" : ""
		});
	}, fe = Hn(), me = Hn(), ge = Hn(), _e = (0, Q.useRef)(null), ve = (0, Q.useRef)(null), ye = Vn(p), be = (e) => {
		h(e), Z({ status: e === "all" ? "" : e });
	}, xe = !!(r.performer || r.actress), L = xe ? "online-performer" : r.maker ? "online-studio" : r.genre ? "online-tags" : "", Te = v || L, R = Xn(ve, _e, "[data-glide-anchor]", Te), z = (e) => ({
		anchor: Te === e,
		onPointerEnter: R.hover,
		onOpenChange: (t) => b((n) => t ? e : n === e ? "" : n)
	}), De = r.actress || (P ? "" : N.data?.selected_actress || ""), Oe = N.data?.items ?? Kr, B = (0, Q.useMemo)(() => {
		let e = t.toLocaleLowerCase();
		return e ? Oe.filter((t) => [
			t.code,
			t.title,
			t.studio?.name,
			t.studio?.source_name,
			...t.people.flatMap((e) => [
				e.name,
				e.source_name,
				e.source_zh_cn,
				q(e)
			]),
			...t.tags.flatMap((e) => [e.name, e.source_name])
		].join(" ").toLocaleLowerCase().includes(e)) : Oe;
	}, [
		Oe,
		t,
		n
	]), V = Qr(r.genre), H = br(B, (e) => e.people, (e) => e.dmm_id, [De]), U = br(B, (e) => e.studio ? [e.studio] : [], (e) => e.id, [r.maker]), W = br(B, (e) => e.tags, (e) => e.id, V), Ae = /* @__PURE__ */ new Map();
	for (let { value: e } of W) Ae.set(e.name, (Ae.get(e.name) || 0) + 1);
	let G = W.map(({ id: e, value: t, count: n }) => ({
		id: e,
		label: t.name,
		searchTerms: [t.source_name],
		count: n,
		selected: V.includes(e),
		content: (Ae.get(t.name) || 0) > 1 && t.source_name !== t.name ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [t.name, /* @__PURE__ */ (0, $.jsx)("span", {
			className: "ml-2 text-caption-1-regular text-text-secondary",
			children: t.source_name
		})] }) : void 0
	})), je = new Set($r(W.map(({ value: e }) => e), V).map((e) => e.id)), Me = G.filter((e) => je.has(e.id)), Ne = H.find((e) => e.id === De)?.value, Fe = N.data?.performer_options.find((e) => e.id === De), Ie = Ne ? q(Ne) : Fe ? q({
		...Fe,
		id: Fe.entity_id,
		dmm_id: Fe.id
	}) : yt(r.performer || De), Le = U.find((e) => e.id === r.maker)?.value.name || g[`studio:${r.maker}`] || r.maker, Re = (e) => W.find((t) => t.id === e)?.value.name || g[`tag:${e}`] || e, Be = (e) => {
		let t = e.dmm_id === De;
		I({
			...r,
			performer: t ? "" : e.source_name || e.name,
			actress: t ? "" : e.dmm_id || "",
			page: 1
		});
	}, He = (e) => {
		let t = U.find((t) => t.id === e)?.value;
		t && _((n) => ({
			...n,
			[`studio:${e}`]: t.name
		})), I({
			...r,
			maker: e === r.maker ? "" : e,
			page: 1
		});
	}, Ue = (e) => {
		let t = V.includes(e);
		e && !t && _((t) => ({
			...t,
			[`tag:${e}`]: Re(e)
		}));
		let n = e ? t ? V.filter((t) => t !== e) : [...V, e] : [];
		I({
			...r,
			genre: n.join(","),
			page: 1
		});
	}, We = r.date ? { range: {
		min: r.date,
		max: r.date
	} } : d.release, K = (e, t) => {
		f(e);
		let n = { column_filters: nr({ release: e.release }, "dur", e.dur) };
		t ? I(t, n) : Z(n);
	}, Ge = (e, t) => {
		let n = e === "release" && t?.range.min === t?.range.max ? String(t?.range.min || "") : "";
		K({
			...d,
			[e]: n ? void 0 : t
		}, e === "release" && n !== r.date ? {
			...r,
			date: n,
			page: 1
		} : void 0);
	}, Ke = (e) => {
		u(e), Z({ code: e });
	}, qe = (e, t) => /* @__PURE__ */ (0, $.jsx)(x, {
		id: e,
		orderKey: "performer",
		label: te,
		active: xe,
		toolbar: t,
		view: t ? z(e) : void 0,
		children: (e) => /* @__PURE__ */ (0, $.jsx)(ei, {
			filters: r,
			data: N.data,
			people: H,
			selected: De,
			personLabel: Ie,
			pending: P,
			error: F,
			go: I,
			close: e
		})
	}), Xe = (e, t) => /* @__PURE__ */ (0, $.jsx)(M, {
		id: e,
		orderKey: "studio",
		toolbar: t,
		view: t ? z(e) : void 0,
		label: ne,
		active: !!r.maker,
		hint: X("catalog:javOnline.facetScope"),
		onSelect: He,
		onClear: r.maker ? () => He("") : void 0,
		pending: P,
		error: F,
		withAvatar: !0,
		choices: U.map(({ id: e, value: t, count: n }) => ({
			id: e,
			label: t.name,
			searchTerms: [t.source_name],
			count: n,
			selected: e === r.maker,
			leading: /* @__PURE__ */ (0, $.jsx)(S, { studio: t })
		}))
	}), Ze = (e, t) => /* @__PURE__ */ (0, $.jsx)(M, {
		id: e,
		orderKey: "tags",
		toolbar: t,
		view: t ? z(e) : void 0,
		label: k,
		active: !!r.genre,
		hint: X("catalog:javOnline.facetScope"),
		onSelect: Ue,
		onClear: V.length ? () => Ue("") : void 0,
		pending: P,
		error: F,
		choices: G
	}), Qe = (e) => {
		e === "performer" ? I({
			...r,
			performer: "",
			actress: "",
			page: 1
		}) : e === "maker" ? I({
			...r,
			maker: "",
			page: 1
		}) : e === "release" || e === "dur" ? Ge(e, void 0) : e === "code" && Ke("");
	}, et = [];
	xe && et.push({
		kind: "clear",
		key: "performer",
		label: `${te} ${Ie}`
	}), r.maker && et.push({
		kind: "clear",
		key: "maker",
		label: `${ne} ${Le}`
	});
	for (let e of Yr) {
		let t = e === "release" ? We : d.dur;
		t && et.push({
			kind: "clear",
			key: e,
			label: `${e === "release" ? A : X("catalog:catalogList.duration")} ${rt(nt[e], t.range)}`
		});
	}
	l && et.push({
		kind: "clear",
		key: "code",
		label: `${X("catalog:shared.code")} ${l}`
	});
	for (let e of V) et.push({
		kind: "untag",
		key: e,
		label: Re(e)
	});
	let tt = p !== "all" || !!(l || d.dur || !r.date && d.release), J = (0, Q.useMemo)(() => P ? [] : Zr(tt ? B.filter((e) => (p === "all" || e.pre_order === (p === "preOrder")) && (!l || jr(e.code, l)) && (r.date || !d.release || tr("date", d.release.range, e.date)) && (!d.dur || tr("duration", d.dur.range, e.duration))) : B, o).map((e, t) => {
		let n = $r(e.tags, Qr(r.genre));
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
		P,
		tt,
		B,
		p,
		l,
		r.date,
		r.genre,
		d.release,
		d.dur,
		o
	]), it = (0, Q.useMemo)(() => J.filter((e) => e.code), [J]);
	cr(it);
	let at = sr(!P && it.length > 0), ot = o.sort !== "release" || o.dir === "asc", st = T === "list" && (P || !!N.data), Y = N.data && !P && !J.length && !N.error && !N.data.coverUnverified ? /* @__PURE__ */ (0, $.jsx)(re, {
		icon: O,
		title: X(B.length ? "catalog:javOnline.noPageMatches" : N.data.total ? "catalog:javOnline.noCoveredWorks" : "catalog:javOnline.noMatches"),
		actions: B.length ? /* @__PURE__ */ (0, $.jsx)(c, {
			size: "small",
			onClick: () => {
				h("all"), u(""), f({
					release: void 0,
					dur: void 0
				}), Z({
					status: "",
					code: "",
					column_filters: ""
				});
			},
			children: X("catalog:shared.clearFilters")
		}) : null,
		children: null
	}) : null;
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		"aria-label": D,
		"aria-busy": P,
		className: "flex min-w-0 flex-col gap-4",
		children: [
			se ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "contents",
				dangerouslySetInnerHTML: { __html: It() }
			}) : H.length || U.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
				"data-catalog-tiers": "",
				className: ce,
				children: [H.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					ref: fe,
					"data-catalog-tier": "performers",
					role: "group",
					"aria-label": X("catalog:javReleases.filterByActress"),
					children: H.map(({ id: e, value: t, count: n }) => /* @__PURE__ */ (0, $.jsx)(xr, {
						person: t,
						count: n,
						pressed: e === De,
						onClick: () => Be(t)
					}, e))
				}) : null, U.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					ref: me,
					"data-catalog-tier": "studios",
					role: "group",
					"aria-label": X("catalog:javReleases.filterByLabel"),
					children: U.map(({ id: e, value: t, count: n }) => /* @__PURE__ */ (0, $.jsx)(Cr, {
						studio: t,
						count: n,
						pressed: e === r.maker,
						onClick: () => He(e),
						showCount: !1
					}, e))
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(ie, {
				label: X("catalog:catalogFilter.filterAndSort"),
				topLabel: X("catalog:catalogFilter.viewsAndTags"),
				attrs: {
					"data-filter-frame": "",
					"data-jav-filter": "",
					"data-catalog-frame": ""
				},
				topClassName: "gap-1.5 overflow-visible",
				bottomClassName: "min-h-12",
				busy: P,
				panes: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [ye.pane, /* @__PURE__ */ (0, $.jsx)("span", {
					ref: ve,
					"data-view-glide": "",
					"aria-hidden": "true"
				})] }),
				top: /* @__PURE__ */ (0, $.jsxs)("div", {
					ref: ge,
					"data-catalog-scroll": "",
					children: [ye.choices(X("catalog:javOnline.pageStatus"), we.map(([e, t]) => ({
						key: e,
						label: X(t),
						attrs: { "data-online-status": e }
					})), be), se ? /* @__PURE__ */ (0, $.jsx)("div", {
						"data-filter-tag-strip": "",
						"data-skeleton": pe,
						"data-loading": "",
						"aria-hidden": !0,
						dangerouslySetInnerHTML: { __html: Bt() }
					}) : /* @__PURE__ */ (0, $.jsx)(ae, {
						choices: Me,
						onSelect: Ue
					})]
				}),
				bottom: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("span", {
					"data-catalog-summary": "",
					children: [
						/* @__PURE__ */ (0, $.jsx)("span", {
							"data-catalog-readout": "",
							children: P ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-skeleton": "count",
								"aria-hidden": !0,
								className: "skeleton-sheen inline-block h-3.5 w-28 rounded-md"
							}) : N.data && (N.data.coverOmitted || tt) ? X("catalog:javOnline.coveredCount", {
								shown: J.length,
								total: N.data.total
							}) : X("catalog:countLabel.works", { count: N.data?.total || 0 })
						}),
						ot ? /* @__PURE__ */ (0, $.jsx)("span", {
							className: "whitespace-nowrap text-caption-1-regular text-text-secondary",
							children: X("catalog:javOnline.localSort")
						}) : null,
						tt ? /* @__PURE__ */ (0, $.jsx)("span", {
							className: "whitespace-nowrap text-caption-1-regular text-text-secondary",
							children: X("catalog:javOnline.pageFilters")
						}) : null,
						/* @__PURE__ */ (0, $.jsx)(he, { tab: "online" })
					]
				}), /* @__PURE__ */ (0, $.jsx)(oe, {
					tools: /* @__PURE__ */ (0, $.jsx)($.Fragment, { children: /* @__PURE__ */ (0, $.jsx)(m, { cardLayout: /* @__PURE__ */ (0, $.jsx)(ke, {
						label: X("catalog:entityFilter.javCardLayout"),
						value: E,
						options: le,
						onChange: kn
					}) }) }),
					fieldGroup: {
						ref: _e,
						role: "group",
						"aria-label": X("catalog:javDiscover.filtersLabel"),
						onPointerLeave: R.leave
					},
					fields: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
						qe("online-performer", !0),
						Xe("online-studio", !0),
						Ze("online-tags", !0)
					] }),
					sorts: /* @__PURE__ */ (0, $.jsx)(Pe, {
						group: "javOnline",
						sorts: Ce.map(([e, t]) => ({
							key: e,
							label: X(t),
							ariaLabel: X(t),
							pressed: o.sort === e,
							dir: o.dir
						})),
						onSort: (e, t) => ue(e, t),
						filters: {
							release: {
								active: !!We,
								required: !0,
								shouldCloseOnInteractOutside: $t,
								render: (e) => /* @__PURE__ */ (0, $.jsx)(Ve, {
									label: A,
									kind: "date",
									value: We,
									rangeValues: B.map((e) => e.date),
									onChange: (t) => {
										Ge("release", t), e();
									}
								})
							},
							dur: {
								active: !!d.dur,
								render: (e) => /* @__PURE__ */ (0, $.jsx)(Ve, {
									label: X("catalog:catalogList.duration"),
									kind: "duration",
									value: d.dur,
									onChange: (t) => {
										Ge("dur", t), e();
									}
								})
							},
							code: {
								active: !!l,
								render: (e) => /* @__PURE__ */ (0, $.jsx)(Mr, {
									value: l,
									onChange: (t) => {
										Ke(t), e();
									}
								})
							}
						}
					})
				})] })
			}),
			et.length ? /* @__PURE__ */ (0, $.jsx)(C, {
				items: et,
				hidden: !1,
				actions: {
					toggleTag: Ue,
					clearFilter: Qe,
					clearAll: () => {
						u(""), f({
							release: void 0,
							dur: void 0
						}), I({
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
			P ? /* @__PURE__ */ (0, $.jsx)(a, {
				role: "status",
				children: X("catalog:javOnline.loading")
			}) : null,
			N.error ? /* @__PURE__ */ (0, $.jsx)(Se, {
				tone: "error",
				title: X("catalog:javOnline.failed"),
				action: /* @__PURE__ */ (0, $.jsx)(c, {
					variant: "secondary",
					onClick: () => void N.refetch(),
					children: X("catalog:shared.retryNow")
				}),
				children: Ct(N.error)
			}) : null,
			N.data?.coverUnverified && !P ? /* @__PURE__ */ (0, $.jsx)(Se, {
				tone: "neutral",
				action: /* @__PURE__ */ (0, $.jsx)(c, {
					variant: "secondary",
					onClick: () => void N.refetch(),
					children: X("catalog:shared.retryNow")
				}),
				children: X("catalog:javOnline.coverUnverified")
			}) : null,
			st ? /* @__PURE__ */ (0, $.jsx)(Wr, {
				items: J,
				waiting: P,
				javImage: w.value.javImage,
				empty: Y,
				maker: r.maker,
				genres: V,
				sorting: o,
				onSort: ue,
				headers: {
					people: qe("online-column-performer", !1),
					studio: Xe("online-column-studio", !1),
					tags: Ze("online-column-tags", !1),
					release: /* @__PURE__ */ (0, $.jsx)(ze, {
						id: "online-column-release",
						label: A,
						kind: "date",
						value: We,
						rangeValues: B.map((e) => e.date),
						onChange: (e) => Ge("release", e)
					}),
					dur: /* @__PURE__ */ (0, $.jsx)(ze, {
						id: "online-column-duration",
						label: X("catalog:catalogList.duration"),
						kind: "duration",
						value: d.dur,
						onChange: (e) => Ge("dur", e)
					}),
					code: /* @__PURE__ */ (0, $.jsx)(x, {
						id: "online-column-code",
						label: X("catalog:shared.code"),
						active: !!l,
						children: (e) => /* @__PURE__ */ (0, $.jsx)(Mr, {
							value: l,
							onChange: (t) => {
								Ke(t), e();
							}
						})
					})
				},
				onFilter: Be,
				onStudio: He,
				onTag: Ue
			}) : Y,
			T === "cards" && P ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "contents",
				dangerouslySetInnerHTML: { __html: Yt(ee) }
			}) : null,
			T === "cards" && J.length > 0 ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-media-grid": "",
				className: de,
				style: { "--card-ratio": ee },
				...at,
				children: J.map((t) => /* @__PURE__ */ (0, $.jsx)(kr, {
					item: t,
					layout: E,
					javImage: w.value.javImage,
					readOnly: !0,
					navigate: e,
					onFilterPerson: Be,
					tag: V.map(Re),
					onTag: (e) => {
						let n = t.tagOptions.find((t) => t.name === e);
						(!e || n) && Ue(n?.id || "");
					},
					studioFilter: t.studioOption ? {
						selected: r.maker === t.studioOption.id,
						onPress: () => He(t.studioOption.id),
						entityId: t.studioOption.entity_id
					} : void 0,
					badge: t.preOrder ? /* @__PURE__ */ (0, $.jsx)(y, {
						variant: "caption",
						color: "neutral",
						children: X("catalog:javOnline.preOrder")
					}) : void 0
				}, t.catalogId))
			}) : null,
			N.data && !P && N.data.pages > 1 ? /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-center justify-end gap-x-4 gap-y-2",
				children: [N.data.total > N.data.pages * N.data.size ? /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "jav.online.pageLimit",
					className: "text-caption-1-regular text-text-secondary",
					children: X("catalog:javOnline.pageLimit", { count: N.data.pages })
				}) : null, /* @__PURE__ */ (0, $.jsx)(Ee, {
					label: D,
					page: N.data.page,
					pages: N.data.pages,
					onPage: (e) => I({
						...r,
						page: e
					})
				})]
			}) : null
		]
	});
}
// src/react/jav/jav-page.tsx
var ni = On("x"), ri = On("refresh-cw");
function ii({ tab: e, readOnly: t, navigate: n, receipt: r }) {
	let i = Un(), a = new URLSearchParams(i.search), o = (0, Q.useRef)("");
	i.pathname === "/jav" && zt(a.get("tab")) === e && (o.current = a.get("q") || "");
	let s = o.current, c = (e) => Z({ q: e });
	return /* @__PURE__ */ (0, $.jsx)(lr, {
		readOnly: t,
		receipt: r,
		dock: e !== "wants",
		children: /* @__PURE__ */ (0, $.jsx)("div", {
			className: ue,
			children: e === "releases" ? /* @__PURE__ */ (0, $.jsx)(Br, {
				readOnly: t,
				receipt: r,
				query: s.trim(),
				navigate: n,
				clearText: () => c("")
			}) : e === "discover" ? /* @__PURE__ */ (0, $.jsx)(ci, {
				readOnly: t,
				receipt: r,
				query: s.trim(),
				navigate: n,
				clearText: () => c("")
			}) : e === "online" ? /* @__PURE__ */ (0, $.jsx)(ti, {
				navigate: n,
				query: s.trim()
			}) : /* @__PURE__ */ (0, $.jsx)(hr, {
				readOnly: t,
				toast: r,
				query: s.trim(),
				clearQuery: () => c("")
			})
		})
	}, e);
}
var ai = {
	release: "release_date",
	dur: "duration",
	score: "source_score",
	taste: "taste_score"
}, oi = 24;
function si(e) {
	return mt(e.performer_refs, e.performers).map((t) => ({
		...t,
		avatar_code: e.code
	}));
}
function ci({ readOnly: e, receipt: t, query: n, navigate: r, clearText: i }) {
	let a = new URLSearchParams(location.search), [o, s] = (0, Q.useState)(() => a.get("scope") === "library" ? "library" : "external"), [u, d] = (0, Q.useState)(() => a.get("tag") || ""), [f, p] = (0, Q.useState)(() => a.get("performer") || ""), [h, g] = (0, Q.useState)(() => a.get("code") || ""), [_, v] = (0, Q.useState)(() => a.get("studio") || ""), [C, w] = (0, Q.useState)(() => an(a.get("column_filters") || void 0)), [D, ne] = (0, Q.useState)(() => _t(a).sort), [k, j] = (0, Q.useState)(() => _t(a).direction === "asc"), P = (e = {}) => {
		d(""), p(""), v(""), g(""), w({}), Z({
			tag: "",
			performer: "",
			studio: "",
			code: "",
			column_filters: "",
			...e
		});
	}, se = (e) => {
		e !== o && (s(e), P({ scope: e === "external" ? "" : e }));
	}, F = (e) => {
		d(e), Z({ tag: e });
	}, I = (e) => {
		p(e), Z({ performer: e });
	}, ue = (e) => {
		v(e), Z({ studio: e });
	}, fe = (e) => {
		g(e), Z({ code: e });
	}, me = (e, t) => {
		let n = nr(C, e, t);
		w(an(n)), Z({ column_filters: n });
	}, _e = (e, t) => {
		ne(e), j(t === "asc"), Z({
			sort: e === "taste" ? "" : e,
			dir: t === "asc" ? t : ""
		});
	}, ve = (0, Q.useRef)(null), ye = (0, Q.useRef)(null), be = Hn(), xe = Hn(), Ce = Xn(ve, ye, "[aria-pressed=\"true\"]", o), we = (0, Q.useRef)(null);
	(0, Q.useEffect)(() => {
		let e = [...we.current?.querySelectorAll("[data-catalog-scroll],[data-filter-row=\"bottom\"]") || []].map((e) => er(e, { drag: !0 }));
		return () => e.forEach((e) => e.destroy());
	}, []);
	let L = Ye();
	(0, Q.useSyncExternalStore)(L.subscribe, L.version, L.version);
	let Te = Lt(), R = Ln(), Ee = (0, Q.useRef)(null), [z, Oe] = qn(ee), B = $e(Mt({
		active: !0,
		home: !1,
		portrait: !1
	})), V = k ? "asc" : "desc", H = Wn({
		queryKey: gt(o, D, V),
		retry: !1,
		refetchOnWindowFocus: !1,
		queryFn: ({ signal: e }) => Tt(o, e, {
			sort: D,
			direction: V
		})
	}), U = H.data?.metadata_job, W = (0, Q.useRef)(!1);
	W.current = U?.status === "running";
	let Ae = Wn({
		queryKey: T,
		retry: !1,
		refetchOnWindowFocus: !1,
		enabled: o === "external",
		queryFn: ({ signal: e }) => Et(e),
		refetchInterval: Jt(() => W.current)
	}), G = Ae.data && Ae.dataUpdatedAt >= H.dataUpdatedAt ? Ae.data.metadata_job : U, je = (e) => e ? `${e.job_id}:${e.status}` : "", Me = (0, Q.useRef)(""), Ne = (0, Q.useRef)(""), Fe = Ae.data?.metadata_job;
	(0, Q.useEffect)(() => {
		let e = je(Fe), t = Ne.current.endsWith(":running") && Fe && Fe.status !== "running";
		Ne.current = e, t && e !== Me.current && H.refetch();
	}, [je(Fe)]);
	let Ie = In(), Le = In(), Re = (0, Q.useRef)("start"), ze = async (e, t) => {
		let n = await ot(e, {
			sort: D,
			direction: V,
			jobId: G?.job_id
		}, t);
		e !== "start" && await H.refetch({
			cancelRefetch: !0,
			throwOnError: !0
		}), await rn.cancelQueries({ queryKey: T }), Me.current = je(n.metadata_job), rn.setQueryData(T, n);
	}, Be = (e) => {
		Le.busy || (Re.current = e, Le.run(e, (t) => ze(e === "start" ? "start" : e === "stop" ? "cancel" : "refresh", t), () => {}));
	}, He = (0, Q.useRef)(!1), We = o === "external" && G?.status !== "running" && (H.data?.items || []).some((e) => e.metadata_state === "pending" || e.metadata_state === "stale");
	(0, Q.useEffect)(() => {
		We && !He.current && (He.current = !0, Be("start"));
	}, [We]);
	let K = H.data?.items || [], Ge = br(K, (e) => e.tags || [], (e) => e, [u]).map(({ id: e, count: t }) => ({
		id: e,
		label: e,
		count: t,
		selected: u === e
	})), Je = br(K, si, (e) => e.name, [f]), Xe = br(K, (e) => e.studio_ref ? [e.studio_ref] : e.studio ? [{
		name: e.studio,
		has_logo: !1
	}] : [], (e) => e.name, [_]), Qe = (e) => F(u === e ? "" : e), q = (e) => I(f === e ? "" : e), et = (e) => ue(_ === e ? "" : e), tt = !!(n || u || f || _ || h || C.release || C.dur || C.score || C.taste), rt = () => {
		P(), n && i();
	}, J = K.filter((e) => (!u || e.tags?.includes(u)) && (!h || jr(e.code, h)) && (!f || si(e).some((e) => e.name === f)) && (!_ || (e.studio_ref?.name || e.studio) === _) && Object.keys(ai).every((t) => {
		let n = C[t], r = t === "taste" ? e.taste_score ?? e.score : e[ai[t]];
		return !n || tr(nt[t], n.range, r);
	}) && (!n || [
		e.code,
		e.title,
		e.performers,
		e.studio,
		...e.tags || [],
		...(e.performer_refs || []).map((e) => e.name)
	].join(" ").toLocaleLowerCase().includes(n.toLocaleLowerCase()))), it = (e, t) => ({
		active: !!C[e],
		shouldCloseOnInteractOutside: e === "release" ? $t : void 0,
		render: (n) => /* @__PURE__ */ (0, $.jsx)(Ve, {
			label: t,
			kind: nt[e],
			value: C[e],
			rangeValues: e === "release" ? K.map((e) => e.release_date) : void 0,
			onChange: (t) => {
				me(e, t), n();
			}
		})
	}), at = (e, t) => {
		let n = it(e, t);
		return /* @__PURE__ */ (0, $.jsx)(x, {
			id: `discover-column-${e}`,
			label: t,
			active: n.active,
			shouldCloseOnInteractOutside: n.shouldCloseOnInteractOutside,
			children: n.render
		});
	}, st = (e) => /* @__PURE__ */ (0, $.jsx)(Mr, {
		value: h,
		onChange: (t) => {
			fe(t), e();
		}
	}), Y = H.isPending, ct = Y || o === "external" && !Ge.length && G?.status === "running", lt = H.data ? void 0 : H.error, ut = (e) => {
		let t = e ? "jav-discover" : "discover-column";
		return {
			people: /* @__PURE__ */ (0, $.jsx)(M, {
				id: `${t}-performers`,
				orderKey: "performer",
				toolbar: e,
				label: X("catalog:shared.performers"),
				active: !!f,
				pending: Y,
				error: lt,
				withAvatar: !0,
				choices: Je.map(({ id: e, value: t, count: n }) => ({
					id: e,
					count: n,
					label: bt("performer", t.name, t.id),
					searchTerms: [t.name],
					selected: f === e,
					leading: /* @__PURE__ */ (0, $.jsx)(b, { person: t })
				})),
				onSelect: (e) => I(f === e ? "" : e),
				onClear: f ? () => I("") : void 0
			}),
			studio: /* @__PURE__ */ (0, $.jsx)(M, {
				id: `${t}-studios`,
				orderKey: "studio",
				toolbar: e,
				label: X("catalog:shared.label"),
				active: !!_,
				pending: Y,
				error: lt,
				withAvatar: !0,
				choices: Xe.map(({ id: e, value: t, count: n }) => ({
					id: e,
					count: n,
					label: t.name,
					selected: _ === e,
					leading: /* @__PURE__ */ (0, $.jsx)(S, { studio: t })
				})),
				onSelect: (e) => ue(_ === e ? "" : e),
				onClear: _ ? () => ue("") : void 0
			}),
			tags: /* @__PURE__ */ (0, $.jsx)(M, {
				id: `${t}-tags`,
				orderKey: "tags",
				toolbar: e,
				label: X("catalog:shared.tags"),
				active: !!u,
				pending: ct,
				error: lt,
				choices: Ge,
				onSelect: Qe,
				onClear: u ? () => F("") : void 0
			})
		};
	}, dt = ut(!0), ft = (e) => {
		Ie.run(String(e.id), (t) => qe({ code: e.code }, t), () => {
			t(X("catalog:javWant.added")), Pt(), H.refetch();
		});
	}, pt = Math.max(0, Math.ceil(J.length / z.pageSize) - 1), mt = Math.min(z.pageIndex, pt), ht = mt * z.pageSize, yt = R === "list" ? J.slice(ht, ht + z.pageSize) : J;
	cr(yt);
	let xt = sr(!Y);
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		ref: we,
		"aria-label": X("catalog:shared.recommendedForYou"),
		"aria-busy": Y,
		className: "flex min-w-0 flex-col gap-4",
		children: [
			Y ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "contents",
				dangerouslySetInnerHTML: { __html: It() }
			}) : Je.length || Xe.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
				"data-catalog-tiers": "",
				"data-discover-tiers": "",
				className: ce,
				children: [Je.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					ref: be,
					"data-catalog-tier": "performers",
					role: "group",
					"aria-label": X("catalog:javReleases.filterByActress"),
					children: Je.slice(0, oi).map(({ id: e, value: t, count: n }) => /* @__PURE__ */ (0, $.jsx)(xr, {
						person: t,
						count: n,
						pressed: f === e,
						onClick: () => q(e)
					}, e))
				}) : null, Xe.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					ref: xe,
					"data-catalog-tier": "studios",
					role: "group",
					"aria-label": X("catalog:javReleases.filterByLabel"),
					children: Xe.slice(0, oi).map(({ id: e, value: t, count: n }) => /* @__PURE__ */ (0, $.jsx)(Cr, {
						studio: t,
						count: n,
						pressed: _ === e,
						onClick: () => et(e)
					}, e))
				}) : null]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(ie, {
				label: X("catalog:javDiscover.filtersLabel"),
				topLabel: X("catalog:javDiscover.scopeLabel"),
				attrs: {
					"data-filter-frame": "",
					"data-jav-filter": "",
					"data-catalog-frame": ""
				},
				busy: Y,
				topClassName: "gap-1.5 overflow-visible",
				bottomClassName: "min-h-12",
				panes: /* @__PURE__ */ (0, $.jsx)("span", {
					ref: ve,
					"data-view-glide": "",
					"aria-hidden": "true"
				}),
				top: /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-catalog-scroll": "",
					children: [/* @__PURE__ */ (0, $.jsxs)("div", {
						ref: ye,
						role: "group",
						"aria-label": X("catalog:javDiscover.scopeLabel"),
						"data-catalog-views": "",
						onPointerLeave: Ce.leave,
						children: [[["external", X("catalog:javDiscover.external")], ["library", X("catalog:javDiscover.library")]].map(([e, t]) => /* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							"data-catalog-view": e,
							"data-entity-press": "",
							"aria-pressed": o === e,
							onPointerEnter: Ce.hover,
							onClick: () => se(e),
							children: t
						}, e)), ct || Ge.length ? /* @__PURE__ */ (0, $.jsx)("span", {
							"data-entity-sep": "",
							"aria-hidden": "true"
						}) : null]
					}), ct ? /* @__PURE__ */ (0, $.jsx)("div", {
						"data-filter-tag-strip": "",
						"data-skeleton": pe,
						"data-loading": "",
						"aria-hidden": !0,
						dangerouslySetInnerHTML: { __html: Bt() }
					}) : /* @__PURE__ */ (0, $.jsx)(ae, {
						choices: Ge,
						onSelect: Qe
					})]
				}),
				bottom: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
					/* @__PURE__ */ (0, $.jsxs)("span", {
						"data-catalog-summary": "",
						children: [/* @__PURE__ */ (0, $.jsx)("span", {
							"data-catalog-readout": "",
							children: Y ? /* @__PURE__ */ (0, $.jsx)("span", {
								"data-skeleton": "count",
								"aria-hidden": !0,
								className: "relative inline-block h-3.5 w-37.5 rounded-md align-middle skeleton-sheen"
							}) : X("catalog:countLabel.works", { count: J.length })
						}), /* @__PURE__ */ (0, $.jsx)(ge, { currentHref: () => location.pathname + location.search })]
					}),
					/* @__PURE__ */ (0, $.jsx)(he, { tab: "discover" }),
					tt ? /* @__PURE__ */ (0, $.jsx)(A, {
						onPress: rt,
						children: X("catalog:shared.clearFilters")
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(oe, {
						tools: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [o === "external" ? /* @__PURE__ */ (0, $.jsx)(N, {
							"data-entity-batch": "",
							"data-jav-metadata-update": "",
							label: G?.status === "running" ? X("catalog:javDiscover.stopUpdating") : X("catalog:javDiscover.updateMetadata"),
							disabled: Y,
							"data-skeleton-action": Y ? "" : void 0,
							busy: !!Le.busy,
							icon: G?.status === "running" ? ni : ri,
							onPress: () => Be(G?.status === "running" ? "stop" : "update")
						}) : null, /* @__PURE__ */ (0, $.jsx)(m, { cardLayout: /* @__PURE__ */ (0, $.jsx)(ke, {
							label: X("catalog:entityFilter.javCardLayout"),
							value: Te,
							options: le,
							onChange: kn
						}) })] }),
						fields: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
							dt.people,
							dt.studio,
							dt.tags
						] }),
						sorts: /* @__PURE__ */ (0, $.jsx)(Pe, {
							group: "discover",
							sorts: E.map(([e, t, n]) => ({
								key: e,
								label: t,
								ariaLabel: n,
								pressed: e === D,
								dir: V
							})),
							onSort: (e, t) => _e(e, t),
							filters: {
								release_date: it("release", X("catalog:catalogList.releaseDate")),
								duration: it("dur", X("catalog:catalogList.duration")),
								source_score: it("score", X("catalog:javSort.siteRating")),
								taste: it("taste", X("catalog:javSort.taste")),
								code: {
									active: !!h,
									render: st
								}
							}
						})
					})
				] })
			}),
			Y && R === "cards" ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": X("catalog:javDiscover.loading"),
				dangerouslySetInnerHTML: { __html: Ft("discover", Te) }
			}) : null,
			H.error ? /* @__PURE__ */ (0, $.jsx)(De, {
				titleKey: "catalog:javDiscover.failed",
				query: H
			}) : null,
			o === "external" && G?.status === "running" ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-jav-metadata": "",
				className: "min-w-0",
				children: /* @__PURE__ */ (0, $.jsx)(Ue, {
					kind: Ke("jav-discovery-metadata"),
					label: X("catalog:javMetadata.loadingProgress", {
						completed: G.completed,
						count: G.total
					}),
					value: G.completed,
					total: G.total
				})
			}) : null,
			G && G.status !== "running" && (G.status !== "complete" || G.failed > 0) ? /* @__PURE__ */ (0, $.jsx)(Se, {
				tone: "neutral",
				action: /* @__PURE__ */ (0, $.jsx)(c, {
					variant: "secondary",
					...Ze(Le.busy === "retry"),
					"aria-label": X("catalog:javMetadata.retry"),
					onClick: () => Be("retry"),
					children: X("catalog:shared.retryNow")
				}),
				children: Vt(G) || X("catalog:javMetadata.progress", {
					completed: G.completed,
					count: G.total
				})
			}) : null,
			o === "external" && Le.error ? /* @__PURE__ */ (0, $.jsx)(Se, {
				tone: "error",
				title: /* @__PURE__ */ (0, $.jsx)("span", {
					"data-copy-key": "catalog.javMetadata.requestFailed",
					children: X("catalog:javMetadata.requestFailed")
				}),
				action: /* @__PURE__ */ (0, $.jsx)(c, {
					variant: "secondary",
					size: "small",
					disabled: !!Le.busy,
					onClick: () => Be(Re.current),
					children: X("catalog:shared.retryNow")
				}),
				children: Le.error
			}) : null,
			!Y && !H.error && !J.length ? /* @__PURE__ */ (0, $.jsx)(re, {
				icon: O,
				title: X(tt ? "catalog:javDiscover.noMatches" : "catalog:javDiscover.noTasteMatches"),
				actions: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(l, {
					size: "small",
					href: "/taste",
					variant: "secondary",
					children: X("catalog:javDiscover.viewTaste")
				}), tt ? /* @__PURE__ */ (0, $.jsx)(c, {
					variant: "primary",
					size: "small",
					onClick: rt,
					children: X("catalog:shared.clearFilters")
				}) : o === "library" ? /* @__PURE__ */ (0, $.jsx)(l, {
					variant: "primary",
					size: "small",
					href: "/",
					children: X("catalog:entityPage.browseCollection")
				}) : /* @__PURE__ */ (0, $.jsx)(l, {
					variant: "primary",
					size: "small",
					href: "/jav?tab=online",
					children: X("catalog:javTabs.online")
				})] }),
				children: X(tt ? "catalog:javDiscover.clearFiltersHint" : o === "library" ? "catalog:javDiscover.libraryEmptyHint" : "catalog:javDiscover.externalEmptyHint")
			}) : null,
			Ie.error ? /* @__PURE__ */ (0, $.jsx)(Se, {
				tone: "error",
				children: Ie.error
			}) : null,
			R === "list" ? Y || J.length > 0 ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Ir, {
				items: yt,
				waiting: Y,
				tableTop: Ee,
				discovery: {
					sort: D,
					dir: V,
					tag: u,
					headers: {
						...ut(!1),
						release: at("release", X("catalog:catalogList.releaseDate")),
						dur: at("dur", X("catalog:catalogList.duration")),
						score: at("score", X("catalog:javSort.siteRating")),
						taste: at("taste", X("catalog:javSort.taste")),
						code: /* @__PURE__ */ (0, $.jsx)(x, {
							id: "discover-column-code",
							label: X("catalog:shared.code"),
							active: !!h,
							children: st
						})
					}
				},
				javImage: L.value.javImage,
				readOnly: e,
				navigate: r,
				onTag: Qe,
				onSort: (e, t) => {
					e !== "random" && _e(e, t);
				},
				wanting: (e) => Ie.busy === String(e.id),
				onWant: ft
			}), Y ? null : /* @__PURE__ */ (0, $.jsx)(te, {
				label: X("catalog:javTabs.discover"),
				total: J.length,
				pagination: {
					pageIndex: mt,
					pageSize: z.pageSize
				},
				onChange: Oe,
				scrollTarget: Ee,
				stickyHeader: () => we.current?.querySelector("[data-filter-frame]") ?? null,
				unit: X("catalog:catalogList.footerUnit"),
				pageUnit: X("catalog:catalogList.footerPageUnit")
			})] }) : null : /* @__PURE__ */ (0, $.jsx)("div", {
				"data-media-grid": "",
				className: de,
				style: { "--card-ratio": B },
				...xt,
				children: J.map((t) => {
					let n = on(t.taste_score ?? t.score), i = [
						n.label,
						X("catalog:javScore.taste", { score: vt(t.taste_score ?? t.score) }),
						H.data?.ranking_method === "mmr" && t.ranking_score != null ? X("catalog:javScore.ranking", { score: vt(t.ranking_score) }) : "",
						t.source_score == null ? "" : X("catalog:javScore.siteRating", { rating: t.source_score.toFixed(1) }),
						...En(t.reasons, t.reason_codes, t.reason_params)
					].filter(Boolean).join(" · ");
					return /* @__PURE__ */ (0, $.jsx)(kr, {
						item: t,
						layout: Te,
						javImage: L.value.javImage,
						readOnly: e,
						navigate: r,
						tag: u,
						onTag: F,
						wanting: Ie.busy === String(t.id),
						onWant: () => ft(t),
						badge: /* @__PURE__ */ (0, $.jsx)("button", {
							"data-jav-taste-score": "",
							type: "button",
							title: i,
							"aria-label": X("catalog:javScore.badgeLabel", {
								score: n.score,
								label: n.label
							}),
							className: "rounded-md outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
							children: /* @__PURE__ */ (0, $.jsx)(y, {
								color: n.color,
								children: n.label
							})
						})
					}, t.id);
				})
			})
		]
	});
}
export { ii as JavPage };

//# debugId=ac8f1229-b517-48eb-b6e6-d606da9951f1