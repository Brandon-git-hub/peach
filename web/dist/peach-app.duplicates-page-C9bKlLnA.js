(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "8d63b392-62b0-4b72-91f8-e22fff1e3e81", e._sentryDebugIdIdentifier = "sentry-dbid-8d63b392-62b0-4b72-91f8-e22fff1e3e81");
	} catch {}
})();
import { Button as e, Checkbox as t, DUPLICATES_KEY as n, EmptyState as r, FilterActionButton as i, FilterGlassRows as a, FilterSearch as o, Gg as ee, H7 as te, ImageWithFallback as s, JZ as c, KEEP_LABELS as l, KEPT_DUPLICATES_KEY as u, LOC as d, M6 as ne, MEDIA_SOURCE_ICONS as f, Note as p, QueryErrorNote as m, SelectAllButton as h, SelectionDock as re, SortKeys as g, SourceMark as _, TRASH_KEY as v, __toESM as y, batchOperate as b, busyProps as ie, cardClass as x, confirmModal as ae, coverUrl as S, duplicateVictims as C, duplicatesSkeleton as oe, enterPageSelection as w, errorMessage as se, exitPageSelection as ce, fetchDuplicates as le, fetchKeptDuplicates as ue, fmtDur as de, fmtSize as T, groupKey as E, keepGroup as fe, keepGroups as D, queryClient as O, qx as k, require_jsx_runtime as A, require_react as j, runBulkAction as pe, spriteGlyph as M, t as N, useMutation as me, usePageSelection as he, useQuery as ge, useQueueSort as _e, useRectangleSelection as ve, useWorkContextMenu as ye, victimBytes as P } from "./peach-app.js";
import { ComparisonText as F } from "./peach-app.comparison-text-CyF--PA8.js";
// src/react/components/filename-comparison.tsx
var I = /* @__PURE__ */ y(j(), 1), L = A();
function R({ value: e, reference: t, onOpen: n }) {
	return /* @__PURE__ */ (0, L.jsx)("button", {
		type: "button",
		onClick: n,
		title: e,
		"aria-label": e,
		"data-duplicate-filename": "",
		onCopy: (t) => {
			t.clipboardData.setData("text/plain", e), t.preventDefault();
		},
		className: "min-w-0 cursor-pointer rounded-lg wrap-anywhere text-left text-body-regular underline-offset-4 hover:underline focus-visible:underline focus-visible:ring-2 focus-visible:ring-border-focus-ring",
		children: /* @__PURE__ */ (0, L.jsx)(F, {
			value: e,
			reference: t
		})
	});
}
// src/react/duplicates/duplicates-page.tsx
var be = M("play"), xe = M("file-stack"), Se = x({
	padding: "none",
	radius: "surface",
	className: "mb-6 overflow-hidden dark:bg-background-primary-default"
}), z = "inline-flex h-6 items-center rounded-sm px-1.5 text-caption-1-regular", B = "rounded-sm px-2 py-0.5 text-caption-1-regular leading-5", V = "font-mono text-caption-1-regular leading-5 text-text-secondary", H = () => {
	O.invalidateQueries({ queryKey: n }), O.invalidateQueries({
		queryKey: v,
		exact: !0
	});
}, U = (e) => e.reduce((e, t) => e + t.files.length, 0);
function W(e, t) {
	let n = [];
	return {
		key: `keep-${e}`,
		label: t,
		reversal: "undo",
		danger: e === "all",
		holdToConfirm: !0,
		confirm: (t) => {
			let n = C(t, e);
			return {
				title: N("cleanup:duplicates.moveToTrash"),
				danger: e === "all",
				body: N("cleanup:duplicates.trashBody", {
					count: n.length,
					groups: t.length,
					keep: l[e],
					size: T(P(t, n))
				})
			};
		},
		run: async (t) => (n = C(t, e), await b(n, "dispose"), H(), async () => {
			await b(n, "restore"), H();
		}),
		receipt: () => N("cleanup:duplicates.movedToTrash", { count: n.length })
	};
}
var Ce = (e) => ({
	key: "keep-all",
	label: e,
	reversal: "undo",
	confirm: (e) => ({
		title: N("cleanup:duplicates.markKeepAll"),
		body: N("cleanup:duplicates.keepAllBody", {
			count: e.length,
			files: U(e)
		}),
		recovery: N("cleanup:duplicates.keepAllRecovery")
	}),
	run: async (e) => (await D(e, !0), H(), async () => {
		await D(e, !1), H();
	}),
	receipt: (e) => N("cleanup:duplicates.keptGroups", { count: e.length })
}), we = (e) => ({
	key: "unkeep",
	label: e,
	reversal: "undo",
	confirm: (e) => ({
		title: N("cleanup:duplicates.unkeep"),
		body: N("cleanup:duplicates.unkeepBody", { count: e.length })
	}),
	run: async (e) => (await D(e, !1), H(), async () => {
		await D(e, !0), H();
	}),
	receipt: (e) => N("cleanup:duplicates.unkeptGroups", { count: e.length })
});
function Te(e) {
	return e.identical ? /* @__PURE__ */ (0, L.jsx)("span", {
		className: `${B} text-(--keep)`,
		children: N("cleanup:duplicates.sha1Match")
	}) : /* @__PURE__ */ (0, L.jsx)("span", {
		className: `${B} text-text-secondary`,
		children: e.evidence === "same_code_short_copy" ? N("cleanup:duplicates.sameCodeShorter") : N("cleanup:duplicates.byDuration")
	});
}
function Ee({ file: n, reference: r, openItem: i, selected: a, onSelect: o, onKeep: c, onTrash: l, busy: u }) {
	let p = ye(), m = () => i(n.id), h = [{
		id: "open",
		label: N("catalog:mediaActions.open"),
		icon: ee,
		run: m
	}];
	o && h.push({
		id: "select",
		label: N(a ? "catalog:mediaActions.deselect" : "catalog:mediaActions.select"),
		icon: te,
		run: () => o(!a)
	}), c && h.push({
		id: "keep",
		label: N("cleanup:duplicates.keepThisFile"),
		icon: k,
		disabled: u,
		run: c
	}), l && h.push({
		id: "trash",
		label: N("cleanup:duplicates.moveToTrash"),
		icon: ne,
		danger: !0,
		disabled: u,
		run: l
	});
	let re = {
		key: n.id,
		operations: h
	}, g = d[n.location] || n.location || n.drive, v = `/thumb?id=${n.id}&c=4`;
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		"data-duplicate-file": n.id,
		"data-rectangle-key": n.id,
		className: "duplicate-row items-center gap-3 border-t border-separator-border px-5 py-4 max-compact:p-4",
		onContextMenu: (e) => p.onContextMenu(e, re),
		onKeyDown: (e) => p.onKeyDown(e, re),
		children: [
			p.menu,
			/* @__PURE__ */ (0, L.jsxs)("button", {
				type: "button",
				onClick: m,
				"aria-label": N("cleanup:duplicates.previewFile", { name: n.name }),
				className: "relative row-span-2 inline-grid aspect-16/10 w-full cursor-pointer place-items-center overflow-hidden rounded-2lg bg-media-placeholder text-text-secondary",
				children: [/* @__PURE__ */ (0, L.jsx)(be, {
					"aria-hidden": !0,
					className: "size-6"
				}), /* @__PURE__ */ (0, L.jsx)(s, {
					src: n.has_cover ? S(n, 2) : v,
					alt: "",
					loading: "lazy",
					fallbacks: n.has_cover ? [v] : void 0,
					className: "absolute inset-0 size-full object-contain"
				})]
			}),
			/* @__PURE__ */ (0, L.jsxs)("span", {
				className: "flex min-w-0 items-start gap-2 max-duplicate-narrow:col-start-2 max-duplicate-narrow:-col-end-1",
				children: [o ? /* @__PURE__ */ (0, L.jsx)(t, {
					slot: null,
					"aria-label": N("cleanup:duplicates.selectFile", { name: n.name }),
					isSelected: a,
					onChange: o
				}) : null, /* @__PURE__ */ (0, L.jsxs)("span", {
					className: "flex min-w-0 flex-1 flex-wrap items-center gap-x-2 gap-y-1",
					children: [
						/* @__PURE__ */ (0, L.jsx)(R, {
							value: n.name,
							reference: r?.name,
							onOpen: m
						}),
						n.is_largest || n.is_longest || n.is_new ? /* @__PURE__ */ (0, L.jsxs)("span", {
							className: "flex max-w-full flex-wrap gap-1",
							children: [
								n.is_new ? /* @__PURE__ */ (0, L.jsx)("i", {
									className: `${z} not-italic bg-background-primary-hover text-text-primary`,
									children: N("cleanup:duplicates.newCopy")
								}) : null,
								n.is_largest ? /* @__PURE__ */ (0, L.jsx)("i", {
									className: `${z} not-italic bg-background-primary-hover text-text-secondary`,
									children: N("cleanup:duplicates.largest")
								}) : null,
								n.is_longest ? /* @__PURE__ */ (0, L.jsx)("i", {
									className: `${z} not-italic bg-(--keep)/22 text-(--keep)`,
									children: N("cleanup:duplicates.longest")
								}) : null
							]
						}) : null,
						c ? /* @__PURE__ */ (0, L.jsx)(e, {
							size: "xs",
							variant: "secondary",
							className: "shrink-0",
							"data-duplicate-keep-file": "",
							"data-copy-interact": "",
							disabled: u,
							onClick: c,
							"aria-label": N("cleanup:duplicates.keepNamedFile", { name: n.name }),
							children: /* @__PURE__ */ (0, L.jsx)("span", {
								className: "text-caption-1-regular",
								"data-copy-key": "cleanup.duplicates.keepThisFile",
								children: N("cleanup:duplicates.keepThisFile")
							})
						}) : null
					]
				})]
			}),
			/* @__PURE__ */ (0, L.jsxs)("span", {
				className: `${V} flex min-w-0 items-center gap-1.5`,
				children: [/* @__PURE__ */ (0, L.jsx)(_, { mark: f[n.location] || "database" }), /* @__PURE__ */ (0, L.jsx)("span", {
					title: g,
					className: "min-w-0 truncate",
					children: g
				})]
			}),
			/* @__PURE__ */ (0, L.jsx)("span", {
				className: V,
				children: T(n.size || 0)
			}),
			/* @__PURE__ */ (0, L.jsx)("span", {
				className: V,
				children: de(n.duration)
			}),
			/* @__PURE__ */ (0, L.jsx)("span", {
				className: `${V} col-start-2 -col-end-1 min-w-0 pt-0.5 wrap-anywhere max-duplicate-narrow:col-span-full`,
				children: /* @__PURE__ */ (0, L.jsx)(F, {
					value: n.path ?? "",
					reference: r?.path ?? void 0
				})
			})
		]
	});
}
function De({ children: e, commit: t, selecting: n }) {
	let r = ve(t, {
		selecting: n,
		items: "[data-duplicate-file][data-rectangle-key]"
	});
	return /* @__PURE__ */ (0, L.jsx)("div", {
		...r,
		children: e
	});
}
function G({ openItem: ee, toast: s, failure: d }) {
	let f = ye(), [_, v] = (0, I.useState)("pending"), [y, x] = (0, I.useState)(""), S = ge({
		queryKey: y ? [...n, y] : n,
		queryFn: ({ signal: e }) => le(e, y),
		placeholderData: (e) => e
	}), de = ge({
		queryKey: y ? [...u, y] : u,
		queryFn: ({ signal: e }) => ue(e, y),
		enabled: _ === "kept",
		placeholderData: (e) => e
	}), [D, O] = (0, I.useState)(""), [A, j] = (0, I.useState)(/* @__PURE__ */ new Set()), [M, F] = (0, I.useState)(/* @__PURE__ */ new Set()), R = he(() => {
		j(/* @__PURE__ */ new Set()), F(/* @__PURE__ */ new Set());
	}), be = ve(D ? void 0 : (e, t) => j((n) => /* @__PURE__ */ new Set([...t ? n : [], ...e])), {
		selecting: R,
		items: "[data-duplicate-group-tools][data-rectangle-key]"
	}), z = {
		receipt: s,
		failure: (e) => d(N("cleanup:duplicates.bulkFailed"), e)
	}, V = me({
		mutationFn: (e) => b(e, "dispose"),
		onSuccess: (e, t) => {
			F((e) => new Set([...e].filter((e) => !t.includes(e)))), H(), s(N("cleanup:duplicates.movedToTrash", { count: t.length }), { undo: async () => {
				try {
					await b(t, "restore");
				} catch (e) {
					d(N("cleanup:duplicates.undoTrash"), e);
				} finally {
					H();
				}
			} });
		},
		onSettled: () => O("")
	}), U = me({
		mutationFn: ({ group: e, on: t }) => fe(e.files.map((e) => e.id), t),
		onSuccess: (e, { group: t, on: n }) => {
			H(), s(N(n ? "cleanup:duplicates.keptAll" : "cleanup:duplicates.unkeptOne", { code: t.code }), { undo: async () => {
				try {
					await fe(t.files.map((e) => e.id), !n);
				} catch (e) {
					d(N("cleanup:duplicates.undoKeepAll"), e);
				} finally {
					H();
				}
			} });
		},
		onError: (e) => d(N("cleanup:duplicates.markKeepAll"), e),
		onSettled: () => O("")
	}), G = _e("duplicates", { size: (e) => Number(e.reclaimable || 0) }), K = _ === "kept", q = K ? de : S, J = q.data;
	if (!J) return q.isPending ? /* @__PURE__ */ (0, L.jsx)("div", {
		role: "status",
		"aria-label": N("shell:spinner.loading"),
		"aria-busy": "true",
		children: /* @__PURE__ */ (0, L.jsx)("div", {
			"aria-hidden": "true",
			inert: !0,
			dangerouslySetInnerHTML: { __html: oe(_) }
		})
	}) : /* @__PURE__ */ (0, L.jsx)("div", {
		className: "mx-auto w-full max-w-board",
		children: /* @__PURE__ */ (0, L.jsx)(m, {
			titleKey: "cleanup:duplicates.loadFailed",
			query: q
		})
	});
	let Y = G.sort(J.groups ?? []), Oe = Number(S.data?.kept ?? J.kept ?? 0), X = Y.filter((e) => A.has(E(e))), ke = (e) => {
		j(/* @__PURE__ */ new Set()), F(/* @__PURE__ */ new Set()), v(e);
	}, Ae = (e, t) => {
		t && w(), j((n) => {
			let r = new Set(n);
			return t ? r.add(E(e)) : r.delete(E(e)), r;
		});
	}, Z = (e, t) => {
		D || (O(t), pe(e, Y, z).catch(z.failure).finally(() => O("")));
	}, Q = ({ groups: e, keep: t, key: n }) => {
		if (V.isPending) return;
		let r = C(e, t);
		r.length && ae({
			title: N("cleanup:duplicates.moveToTrash"),
			body: N("cleanup:duplicates.trashBody", {
				count: r.length,
				groups: e.length,
				keep: l[t],
				size: T(P(e, r))
			}) + N("shell:bulkAction.canUndo"),
			confirmLabel: N("cleanup:duplicates.moveToTrash"),
			danger: t === "all",
			holdToConfirm: !0,
			onConfirm: () => (O(n), V.mutateAsync(r))
		});
	}, je = (e, t) => {
		t && w(), F((n) => {
			let r = new Set(n);
			return t ? r.add(e) : r.delete(e), r;
		});
	}, Me = (e, t, { files: n = M, keeper: r } = {}) => {
		if (D) return;
		let i = e.files.filter((e) => r ? e.id !== r.id : n.has(e.id)).map((e) => e.id);
		if (!i.length) return;
		let a = {
			count: i.length,
			size: T(P([e], i))
		}, o = r ? N("cleanup:duplicates.keepThisFileBody", {
			...a,
			name: r.name
		}) : N("cleanup:duplicates.selectedTrashBody", {
			...a,
			remaining: e.files.length - i.length
		});
		ae({
			title: N(r ? "cleanup:duplicates.keepThisFile" : "cleanup:duplicates.moveToTrash"),
			body: o + N("shell:bulkAction.canUndo"),
			confirmLabel: N("cleanup:duplicates.moveToTrash"),
			danger: i.length === e.files.length,
			holdToConfirm: !0,
			onConfirm: () => (O(t), V.mutateAsync(i))
		});
	}, $ = (e) => ie(D === e && (V.isPending || U.isPending)), Ne = (e, t, n) => {
		U.isPending || V.isPending || (O(t), U.mutate({
			group: e,
			on: n
		}));
	}, Pe = /* @__PURE__ */ (0, L.jsx)(h, {
		label: N("cleanup:duplicates.selectPage"),
		picked: X.length,
		total: Y.length,
		onChange: (e) => {
			e && w(), j(e ? new Set(Y.map(E)) : /* @__PURE__ */ new Set());
		}
	}), Fe = K ? [we(N("cleanup:duplicates.unkeep"))] : [
		W("largest", N("cleanup:duplicates.keepLargest")),
		W("longest", N("cleanup:duplicates.keepLongest")),
		Ce(N("cleanup:duplicates.keepAll")),
		W("all", N("cleanup:duplicates.trashGroup"))
	];
	return /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "mx-auto w-full max-w-board pb-10.5",
		children: [
			f.menu,
			q.error ? /* @__PURE__ */ (0, L.jsx)(m, {
				titleKey: "cleanup:duplicates.loadFailed",
				query: q
			}) : null,
			/* @__PURE__ */ (0, L.jsx)(a, {
				label: N(K ? "cleanup:duplicates.keptLabel" : "cleanup:duplicates.bulkKeep"),
				topLabel: N(K ? "cleanup:duplicates.keptLabel" : "cleanup:duplicates.bulkKeep"),
				attrs: {
					"data-catalog-frame": "",
					"data-filter-frame": "",
					"data-duplicates-frame": ""
				},
				bottomClassName: "min-h-12",
				top: K ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
					Y.length ? /* @__PURE__ */ (0, L.jsx)(i, {
						busy: D === "all:unkeep",
						onPress: () => Z(we(N("cleanup:duplicates.allUnkeep")), "all:unkeep"),
						children: N("cleanup:duplicates.allUnkeep")
					}) : null,
					/* @__PURE__ */ (0, L.jsx)("span", { className: "ml-auto" }),
					/* @__PURE__ */ (0, L.jsx)(i, {
						onPress: () => ke("pending"),
						children: N("cleanup:duplicates.backToPending")
					})
				] }) : /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
					Y.length ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
						/* @__PURE__ */ (0, L.jsx)(i, {
							busy: D === "all:largest",
							onPress: () => Z(W("largest", ""), "all:largest"),
							children: N("cleanup:duplicates.allKeepLargest")
						}),
						/* @__PURE__ */ (0, L.jsx)(i, {
							busy: D === "all:longest",
							onPress: () => Z(W("longest", ""), "all:longest"),
							children: N("cleanup:duplicates.allKeepLongest")
						}),
						/* @__PURE__ */ (0, L.jsx)(i, {
							busy: D === "all:keep",
							onPress: () => Z(Ce(""), "all:keep"),
							children: N("cleanup:duplicates.allKeepAll")
						})
					] }) : null,
					/* @__PURE__ */ (0, L.jsx)("span", { className: "ml-auto" }),
					/* @__PURE__ */ (0, L.jsx)(i, {
						onPress: () => ke("kept"),
						children: N("cleanup:duplicates.viewKept", { count: Oe })
					})
				] }),
				bottom: /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [/* @__PURE__ */ (0, L.jsxs)("span", {
					"data-catalog-summary": "",
					children: [
						/* @__PURE__ */ (0, L.jsxs)("span", {
							"data-catalog-readout": "",
							role: "status",
							children: [
								N(K ? "cleanup:duplicates.keptLabel" : "cleanup:duplicates.summaryLabel"),
								" · ",
								N("cleanup:duplicates.groupCount", { count: Number(J.total || 0) }),
								" · ",
								K ? N("cleanup:duplicates.keptDetail", { count: Number(J.files || 0) }) : N("cleanup:duplicates.summaryDetail", {
									count: Number(J.files || 0),
									size: T(J.reclaimable)
								})
							]
						}),
						/* @__PURE__ */ (0, L.jsx)(o, {
							label: N("cleanup:duplicates.search"),
							value: y,
							onQuery: (e) => {
								x(e), j(/* @__PURE__ */ new Set()), F(/* @__PURE__ */ new Set());
							}
						}),
						Y.length ? Pe : null
					]
				}), /* @__PURE__ */ (0, L.jsx)("span", {
					"data-entity-sorts": "",
					children: /* @__PURE__ */ (0, L.jsx)(g, {
						sorts: G.sorts,
						onSort: G.onSort
					})
				})] })
			}),
			/* @__PURE__ */ (0, L.jsx)(re, {
				label: N("cleanup:duplicates.dockLabel"),
				visible: X.length > 0,
				count: N("cleanup:duplicates.selectedGroups", { count: X.length }),
				actions: Fe.map((e) => ({
					action: e,
					items: X,
					host: z,
					done: () => j(/* @__PURE__ */ new Set())
				})),
				children: /* @__PURE__ */ (0, L.jsx)(e, {
					variant: "ghost",
					size: "small",
					onClick: ce,
					children: N("cleanup:duplicates.clearSelection")
				})
			}),
			V.isError ? /* @__PURE__ */ (0, L.jsx)("div", {
				className: "mb-5",
				children: /* @__PURE__ */ (0, L.jsx)(p, {
					tone: "error",
					title: N("cleanup:duplicates.trashFailed"),
					children: se(V.error)
				})
			}) : null,
			Y.length ? /* @__PURE__ */ (0, L.jsx)("div", {
				"data-rectangle-gutter": "",
				className: "flow-root",
				...be,
				children: Y.map((n, r) => {
					let i = [n], a = (e) => `${r}:${e}`, o = A.has(E(n)), s = () => {
						let e = [{
							id: "select",
							label: o ? N("catalog:mediaActions.deselect") : N("cleanup:duplicates.selectGroup", { code: n.code }),
							icon: te,
							run: () => Ae(n, !o)
						}, {
							id: "keep",
							label: N(K ? "cleanup:duplicates.unkeep" : "cleanup:duplicates.keepAll"),
							icon: K ? c : k,
							disabled: !!D,
							run: () => Ne(n, a("keep"), !K)
						}];
						if (!K) {
							let t = [
								["largest", N("cleanup:duplicates.keepLargest")],
								["longest", N("cleanup:duplicates.keepLongest")],
								["all", N("cleanup:duplicates.trashGroup")]
							];
							for (let [n, r] of t) e.push({
								id: n,
								label: r,
								icon: n === "all" ? ne : k,
								danger: n === "all",
								disabled: !!D,
								run: () => Q({
									groups: i,
									keep: n,
									key: a(n)
								})
							});
						}
						return {
							key: E(n),
							operations: e
						};
					};
					return /* @__PURE__ */ (0, L.jsxs)("section", {
						"aria-label": n.code,
						className: Se,
						"data-board-selected": A.has(E(n)) || void 0,
						children: [/* @__PURE__ */ (0, L.jsxs)("div", {
							"data-duplicate-group-tools": "",
							"data-rectangle-key": E(n),
							className: "flex flex-wrap items-center gap-3 bg-background-tertiary-default p-5 max-compact:p-4 dark:bg-background-secondary-default",
							onContextMenu: (e) => f.onContextMenu(e, s()),
							onKeyDown: (e) => {
								(e.key === "ContextMenu" || e.shiftKey && e.key === "F10") && f.onKeyDown(e, s());
							},
							children: [
								/* @__PURE__ */ (0, L.jsx)(t, {
									slot: null,
									"aria-label": N("cleanup:duplicates.selectGroup", { code: n.code }),
									isSelected: A.has(E(n)),
									onChange: (e) => Ae(n, e)
								}),
								/* @__PURE__ */ (0, L.jsx)("b", {
									className: "text-title-2-medium text-text-primary",
									children: n.code
								}),
								/* @__PURE__ */ (0, L.jsx)("span", {
									className: "font-mono text-caption-1-regular leading-5 text-text-primary",
									children: N("cleanup:duplicates.groupDetail", {
										count: Number(n.count || 0),
										size: T(n.reclaimable)
									})
								}),
								Te(n),
								n.new_files ? /* @__PURE__ */ (0, L.jsx)("span", {
									className: `${B} text-text-primary`,
									children: N("cleanup:duplicates.newFiles", { count: n.new_files })
								}) : null,
								n.cross_drive ? /* @__PURE__ */ (0, L.jsx)("span", {
									className: `${B} text-text-secondary`,
									children: N("cleanup:duplicates.crossDrive", { drives: n.drives.join(" ") })
								}) : null,
								/* @__PURE__ */ (0, L.jsx)("span", {
									className: "ml-auto flex flex-wrap gap-2 max-compact:ml-0 max-compact:w-full",
									children: K ? /* @__PURE__ */ (0, L.jsx)(e, {
										variant: "secondary",
										size: "small",
										...$(a("unkeep")),
										onClick: () => Ne(n, a("unkeep"), !1),
										children: N("cleanup:duplicates.unkeep")
									}) : /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
										/* @__PURE__ */ (0, L.jsx)(e, {
											variant: "secondary",
											size: "small",
											...$(a("files")),
											disabled: D !== "" || !n.files.some((e) => M.has(e.id)),
											onClick: () => Me(n, a("files")),
											children: N("cleanup:duplicates.trashSelectedFiles", { count: n.files.filter((e) => M.has(e.id)).length })
										}),
										/* @__PURE__ */ (0, L.jsx)(e, {
											variant: "secondary",
											size: "small",
											...$(a("largest")),
											onClick: () => Q({
												groups: i,
												keep: "largest",
												key: a("largest")
											}),
											children: N("cleanup:duplicates.keepLargest")
										}),
										/* @__PURE__ */ (0, L.jsx)(e, {
											variant: "secondary",
											size: "small",
											...$(a("longest")),
											onClick: () => Q({
												groups: i,
												keep: "longest",
												key: a("longest")
											}),
											children: N("cleanup:duplicates.keepLongest")
										}),
										/* @__PURE__ */ (0, L.jsx)(e, {
											variant: "secondary",
											size: "small",
											...$(a("keep")),
											onClick: () => Ne(n, a("keep"), !0),
											children: N("cleanup:duplicates.keepAll")
										}),
										/* @__PURE__ */ (0, L.jsx)(e, {
											variant: "secondary",
											size: "small",
											...$(a("all")),
											onClick: () => Q({
												groups: i,
												keep: "all",
												key: a("all")
											}),
											children: N("cleanup:duplicates.trashGroup")
										})
									] })
								})
							]
						}), /* @__PURE__ */ (0, L.jsx)(De, {
							selecting: R,
							commit: !D && !K ? (e, t) => F((n) => /* @__PURE__ */ new Set([...t ? n : [], ...e.map(Number)])) : void 0,
							children: n.files.map((e) => /* @__PURE__ */ (0, L.jsx)(Ee, {
								file: e,
								reference: n.files.find((t) => t.id !== e.id),
								openItem: ee,
								selected: M.has(e.id),
								onSelect: K ? void 0 : (t) => je(e.id, t),
								busy: !!D,
								onKeep: K || n.files.length < 2 ? void 0 : () => Me(n, a("keep-file"), { keeper: e }),
								onTrash: K ? void 0 : () => Me(n, a("files"), { files: /* @__PURE__ */ new Set([e.id]) })
							}, e.id))
						})]
					}, E(n));
				})
			}) : y ? /* @__PURE__ */ (0, L.jsx)(r, {
				icon: xe,
				title: N("cleanup:duplicates.noMatches"),
				actions: /* @__PURE__ */ (0, L.jsx)(e, {
					size: "small",
					onClick: () => x(""),
					children: N("catalog:shared.clearFilters")
				}),
				children: null
			}) : K ? /* @__PURE__ */ (0, L.jsx)(r, {
				icon: xe,
				title: N("cleanup:duplicates.keptEmptyTitle")
			}) : /* @__PURE__ */ (0, L.jsx)(r, {
				icon: xe,
				title: N("cleanup:duplicates.emptyTitle"),
				children: N("cleanup:duplicates.emptyBody")
			}),
			Y.length > 0 && J.total > Y.length ? /* @__PURE__ */ (0, L.jsx)("p", {
				className: "text-center text-caption-1-regular text-text-secondary",
				children: N("cleanup:duplicates.topGroups", {
					shown: Y.length.toLocaleString(),
					count: Number(J.total)
				})
			}) : null
		]
	});
}
export { G as DuplicatesPage };

//# debugId=8d63b392-62b0-4b72-91f8-e22fff1e3e81