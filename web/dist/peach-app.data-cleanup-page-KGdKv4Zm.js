(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "86ab1da1-f5f8-4322-9818-ddc5e1277dce", e._sentryDebugIdIdentifier = "sentry-dbid-86ab1da1-f5f8-4322-9818-ddc5e1277dce");
	} catch {}
})();
import { AnimatedNumber as e, BATCH_DELETE_TEXT as t, BC as n, Button as r, ButtonLink as i, CLEANUP_ENTRY as a, CLEANUP_ENTRY_GRID as o, CLEANUP_HASH_REDIRECTS as s, CLEANUP_TOOLS as c, Chip as l, ColumnFilterAvatar as u, DIRECTORY_TEMPLATE_ERROR as d, DUPLICATES_KEY as f, DataTable as p, Fieldset as m, FieldsetTitle as h, IDLE_REPAIR as g, IconButton as _, ImageWithFallback as v, IndexSearch as y, Input as b, JUNK_KEY as x, LEGACY_AVATAR_IMG as S, LINKS_KEY as C, LINK_CHECK_KEY as w, LINK_KINDS as T, LINK_PRUNE_KEY as ee, LOC as E, LibraryLabel as D, LibraryProcessingCard as O, M6 as te, MEDIA_REPAIR_KEY as k, MEDIA_REPAIR_URL as A, MEDIA_SOURCES_KEY as ne, MEDIA_SOURCE_ICONS as re, Note as j, ORGANIZE_KEY as M, ORGANIZE_PARAMETER_HINT as ie, ORGANIZE_SCOPE_HINT as ae, ORGANIZE_TEXT as N, ORPHAN_RECORDS_KEY as P, ORPHAN_RECORDS_TEXT as F, PERFORMER_DELETE_KEY as I, PLAIN_STAT_STRIP as oe, PlainStat as L, Progress as se, QUALITY_GOALS_KEY as R, QueryErrorNote as z, RECORD_LABELS as ce, REPAIR_CARD_TEXT as le, REPAIR_LIBRARIES_KEY as ue, RESOURCE_APPLY_KEY as de, RESOURCE_SCAN_KEY as fe, RESOURCE_SYNC_TEXT as pe, RESULT_PANEL as B, RESULT_SECTION as me, REVIEW_COUNTS_KEY as V, SOURCE_LABELS as he, SectionHeading as ge, Select as _e, SelectItem as ve, SiteMark as ye, SourceLabel as be, SourceMark as xe, StatusLabel as Se, TRASH_KEY as Ce, TaskProgress as H, Wt as we, __toESM as Te, activityKind as U, apiSend as Ee, applyConfirmText as De, applyLeftovers as Oe, applyPlanText as ke, applyText as Ae, attachOrphan as je, baseName as Me, busyProps as W, candidateText as Ne, checkLine as Pe, cleanupToolSkeletonHtml as Fe, codedText as Ie, confirmModal as Le, cx as Re, dZ as ze, deletePerformerVideos as Be, entityDisplayName as Ve, entityFaceImg as He, entityPath as Ue, errorMessage as G, esc as We, fetchDeletePerformers as Ge, fetchDeletePlan as Ke, fetchDuplicates as qe, fetchJunkSummary as Je, fetchLinkCheck as Ye, fetchLinkPrune as Xe, fetchLinkStats as Ze, fetchMediaRepair as Qe, fetchMediaSources as $e, fetchOrganize as et, fetchOrganizeExample as tt, fetchOrphanRecords as nt, fetchQualityGoals as rt, fetchRepairLibraries as it, fetchResourceApply as at, fetchResourceScan as ot, fetchReviewCounts as st, fetchTrashSummary as ct, firstGrapheme as lt, fmtSize as K, hasChanges as ut, hasResourceRoots as dt, jobText as q, junkBreakdown as ft, ks as pt, linkLabel as mt, missingToolText as ht, organizeOutcome as gt, peachHistory$1 as _t, pickOrganizeFolder as vt, plainStatClass as yt, planSummary as bt, previewOrganize as xt, pruneText as St, purgeCount as Ct, purgeOrphan as wt, queryClient as J, recordsText as Tt, rememberTemplates as Et, require_jsx_runtime as Dt, require_react as Ot, reviewSummary as kt, runBulkAction as At, scanLine as jt, serverLabel as Mt, sourceMeta as Nt, spriteGlyph as Y, stageText as Pt, startLinkCheck as Ft, startLinkPrune as It, startOrganize as Lt, startResourceApply as Rt, startResourceScan as zt, statusLine as Bt, t as X, useAction as Vt, useEntityNames as Ht, useMutation as Ut, useOrderedLibraries as Wt, useQuery as Z, withOrganizeJob as Gt } from "./peach-app.js";
import { Page as Kt } from "./peach-app.page-QAncjzM1.js";
import { useBackgroundJob as qt } from "./peach-app.background-job-21Spu89y.js";
import { ErrorExcerpt as Jt } from "./peach-app.error-excerpt-Ugft6I5o.js";
import { FolderSearchIcon as Yt } from "./peach-app.folder-rows-CDuIppaT.js";
import { ConnectionStatus as Xt } from "./peach-app.connection-status-BrXhLGSm.js";
// src/react/data-cleanup/cleanup-entry-card.tsx
var Q = /* @__PURE__ */ Te(Ot(), 1), $ = Dt(), Zt = Y("chevron-right");
function Qt({ label: e, icon: t, summary: n, detail: r, state: i, attributes: o, onOpen: s }) {
	return /* @__PURE__ */ (0, $.jsxs)("button", {
		type: "button",
		...o,
		className: a.face,
		onClick: s,
		"data-entry-state": i,
		"aria-busy": i === "loading" || void 0,
		children: [
			/* @__PURE__ */ (0, $.jsx)("span", {
				"aria-hidden": !0,
				className: a.icon,
				children: /* @__PURE__ */ (0, $.jsx)(t, {
					"aria-hidden": !0,
					className: "size-5"
				})
			}),
			/* @__PURE__ */ (0, $.jsxs)("span", {
				className: a.body,
				children: [
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: a.title,
						children: e
					}),
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: Re(a.summary, i === "error" && "text-text-error-primary"),
						children: n
					}),
					r ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: a.detail,
						children: r
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsx)(Zt, {
				"aria-hidden": !0,
				className: a.arrow
			})
		]
	});
}
// src/react/media-repair/media-repair-card.tsx
var $t = (e) => re[e] || e, en = (e) => J.setQueryData(k, e);
function tn({ toast: e = () => {} }) {
	let t = qt({
		queryKey: k,
		queryFn: ({ signal: e }) => Qe(e),
		start: (e) => Ee(A, {
			library: e,
			restart: !0
		}),
		onFinish: (t) => {
			t.status === "complete" && !t.failed && !t.missing_tool && e(t.repaired ? X("cleanup:mediaRepair.repaired", { count: t.repaired }) : X("cleanup:mediaRepair.nothingToRepair"));
		}
	}), n = Z({
		queryKey: ue,
		queryFn: ({ signal: e }) => it(e)
	}), [i, a] = (0, Q.useState)(""), o = Vt(), s = t.job ?? g, c = Wt(n.data ?? [], (e) => e.id), l = s.status === "running", u = c.find((e) => e.id === (l ? s.library : i)) ?? c.find((e) => e.id === s.library) ?? c[0], d = () => {
		u && Le({
			title: X("cleanup:mediaRepair.confirmTitle", { name: u.name }),
			body: [X("cleanup:mediaRepair.body"), ...u.metered ? [X("cleanup:mediaRepair.meteredWarning")] : []].join(X("cleanup:shared.sentenceGap")),
			confirmLabel: X("cleanup:mediaRepair.confirm"),
			onConfirm: async () => {
				await t.start.mutateAsync(u.id);
			}
		});
	}, f = () => void o.run("stop", (e) => Ee(A, { stop: !0 }, "POST", e), en), p = t.outcome, _ = Bt(l ? s : p ?? g), v = o.error || q(p, "error") || (t.query.error ? X("cleanup:mediaRepair.statusUnavailable") : "");
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [/* @__PURE__ */ (0, $.jsx)(m, {
			layout: "split",
			label: X("cleanup:tools.mediaRepair"),
			footer: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(_e, {
				"aria-label": X("cleanup:mediaRepair.library"),
				prefix: X("cleanup:mediaRepair.library"),
				className: "w-48",
				selectedKey: u?.id ?? null,
				isDisabled: l || !c.length,
				"aria-busy": n.isPending || void 0,
				onSelectionChange: (e) => {
					e !== null && a(String(e));
				},
				children: c.map((e) => /* @__PURE__ */ (0, $.jsx)(ve, {
					id: e.id,
					textValue: e.name,
					children: /* @__PURE__ */ (0, $.jsx)(D, { library: {
						id: e.id,
						name: e.name,
						icon: $t(e.icon)
					} })
				}, e.id))
			}), l ? /* @__PURE__ */ (0, $.jsx)(r, {
				onClick: f,
				...W(o.busy === "stop"),
				children: X("cleanup:shared.stop")
			}) : /* @__PURE__ */ (0, $.jsx)(r, {
				onClick: d,
				disabled: !u,
				children: X("cleanup:mediaRepair.start")
			})] }),
			children: /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, $.jsx)(h, { children: X("cleanup:tools.mediaRepair") }),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: le
					}),
					l && s.total ? /* @__PURE__ */ (0, $.jsx)(se, {
						label: X("cleanup:mediaRepair.progress"),
						value: s.checked,
						max: s.total
					}) : null,
					_ ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "status",
						className: "text-caption-1-regular text-text-secondary",
						children: _
					}) : null
				]
			})
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			"aria-live": "polite",
			className: "flex flex-col gap-4 empty:hidden",
			children: [
				p?.status === "complete" && p.missing_tool ? /* @__PURE__ */ (0, $.jsx)(j, {
					tone: "warning",
					title: X("cleanup:mediaRepair.missingTool"),
					action: /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "ghost",
						size: "small",
						onClick: t.dismiss,
						children: X("cleanup:mediaRepair.dismiss")
					}),
					children: ht(p)
				}) : null,
				n.isError ? /* @__PURE__ */ (0, $.jsx)(z, {
					titleKey: "cleanup:mediaRepair.librariesUnavailable",
					query: n
				}) : null,
				v ? /* @__PURE__ */ (0, $.jsx)(j, {
					tone: "error",
					children: v
				}) : null
			]
		})]
	});
}
// src/react/data-cleanup/link-check-icon.tsx
function nn({ className: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("svg", {
		"aria-hidden": !0,
		viewBox: "0 0 24 24",
		fill: "none",
		stroke: "currentColor",
		strokeWidth: 2,
		strokeLinecap: "round",
		strokeLinejoin: "round",
		className: e,
		"data-link-check-icon": "",
		children: [
			/* @__PURE__ */ (0, $.jsx)("path", { d: "m18.84 12.25 1.72-1.71h-.02a5.004 5.004 0 0 0-.12-7.07 5.006 5.006 0 0 0-6.95 0l-1.72 1.71" }),
			/* @__PURE__ */ (0, $.jsx)("path", { d: "m5.17 11.75-1.71 1.71a5.004 5.004 0 0 0 .12 7.07 5.006 5.006 0 0 0 6.95 0l1.71-1.71" }),
			/* @__PURE__ */ (0, $.jsxs)("g", {
				"data-link-check-rays": "",
				children: [
					/* @__PURE__ */ (0, $.jsx)("path", { d: "M8 2v3" }),
					/* @__PURE__ */ (0, $.jsx)("path", { d: "M2 8h3" }),
					/* @__PURE__ */ (0, $.jsx)("path", { d: "M16 19v3" }),
					/* @__PURE__ */ (0, $.jsx)("path", { d: "M19 16h3" })
				]
			})
		]
	});
}
// src/react/data-cleanup/link-manager.tsx
var rn = Y("rotate-cw"), an = X("cleanup:links.goneHint"), on = X("cleanup:links.unclearHint"), sn = X("cleanup:links.pruneHint"), cn = (e) => Number(e || 0).toLocaleString();
function ln({ label: e, value: t, note: n }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-0.5",
		children: [
			/* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: e
			}),
			/* @__PURE__ */ (0, $.jsx)("b", {
				className: "text-title-2-medium tabular-nums text-text-primary",
				children: t
			}),
			n ? /* @__PURE__ */ (0, $.jsx)("small", {
				className: "text-caption-1-regular text-text-secondary",
				children: n
			}) : null
		]
	});
}
function un({ title: e, items: t, hint: r, picked: i, onPick: a, actions: o, controls: s, retry: c, retrying: l, footer: d, confirmed: f = !1 }) {
	if (!t.length) return null;
	let m = [
		{
			id: "entity",
			label: X("cleanup:links.columnEntry"),
			width: 180,
			min: 128,
			value: (e) => e.entity,
			filter: {
				values: (e) => e.entity,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, $.jsx)(u, {
					person: {
						...t.face,
						id: t.entity_id,
						name: e
					},
					kind: t.entity_kind,
					markId: t.entity_kind === "studio" || t.entity_kind === "agency" ? t.id : null
				}) })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsxs)("a", {
				className: "flex min-w-24 items-center gap-2 text-text-secondary hover:text-text-primary",
				"data-inline-action": e.entity_id && e.entity_kind ? "" : void 0,
				href: e.entity_id && e.entity_kind ? Ue(e.entity_kind, e.entity, e.entity_id) : void 0,
				"data-link-identity": "",
				children: [/* @__PURE__ */ (0, $.jsx)("span", {
					"data-link-avatar": "",
					className: `relative flex size-6 shrink-0 items-center justify-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium text-text-primary ${S}`,
					"aria-hidden": !0,
					dangerouslySetInnerHTML: { __html: `<span>${We(lt(e.entity))}</span>` + He({
						kind: e.entity_kind,
						id: e.entity_id,
						hasImage: e.face?.has_image,
						version: e.face?.image_version,
						focus: e.face?.avatar_focus,
						thumb: !0,
						mark: e.entity_kind === "studio" || e.entity_kind === "agency" ? e.id : null
					}) }
				}), /* @__PURE__ */ (0, $.jsx)("span", {
					className: "min-w-0 wrap-anywhere",
					children: e.entity
				})]
			})
		},
		{
			id: "kind",
			label: X("cleanup:shared.type"),
			width: 128,
			value: (e) => T[e.link_kind] || e.link_kind,
			filter: {
				values: (e) => e.link_kind,
				option: (e) => ({ label: T[e] || e })
			},
			render: (e) => T[e.link_kind] || e.link_kind
		},
		{
			id: "label",
			label: X("cleanup:links.columnName"),
			min: 128,
			value: (e) => mt(e.label),
			filter: {
				values: (e) => mt(e.label) || new URL(e.url).hostname,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, $.jsx)(ye, { linkId: t.id }) })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				className: "flex min-w-24 items-center gap-2",
				"data-link-name": "",
				children: /* @__PURE__ */ (0, $.jsx)("span", {
					className: "min-w-0 wrap-anywhere",
					children: mt(e.label) || new URL(e.url).hostname
				})
			})
		},
		{
			id: "note",
			label: X("cleanup:links.columnResult"),
			width: 320,
			min: 192,
			value: (e) => e.note,
			filter: { values: (e) => Mt(e.note_code ?? "", e.note, e.note_params) },
			render: (e) => /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "min-w-0 w-full",
				"data-link-result": f ? "gone" : "unclear",
				children: [/^(?:HTTP\s+)?[1-5]\d{2}$/.test(e.note.trim()) ? /* @__PURE__ */ (0, $.jsx)(Se, {
					tone: f || /^(?:HTTP\s+)?5\d{2}$/.test(e.note.trim()) ? "error" : "warning",
					"data-link-code": "",
					children: e.note.trim()
				}) : /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col items-start gap-1",
					children: [/* @__PURE__ */ (0, $.jsx)(Se, {
						tone: f ? "error" : "warning",
						children: X(f ? "cleanup:links.dead" : "cleanup:links.inconclusive")
					}), /* @__PURE__ */ (0, $.jsx)(Jt, {
						text: Mt(e.note_code ?? "", e.note, e.note_params),
						className: "tabular-nums text-text-secondary"
					})]
				}), !f && e.temporary && e.attempts ? /* @__PURE__ */ (0, $.jsx)("span", {
					"data-link-rechecked": "",
					className: "mt-1 block text-body-2-regular text-text-secondary",
					children: X("cleanup:links.rechecked", { count: e.attempts })
				}) : null]
			})
		},
		{
			id: "url",
			label: X("cleanup:links.columnUrl"),
			width: 360,
			min: 180,
			value: (e) => e.url,
			filter: {
				values: (e) => new URL(e.url).hostname,
				option: (e, t) => ({ leading: t && /* @__PURE__ */ (0, $.jsx)(ye, { linkId: t.id }) })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsxs)("a", {
				href: e.url,
				target: "_blank",
				rel: "noopener noreferrer",
				title: e.url,
				"data-link-address": "",
				className: "flex min-w-0 items-center gap-1 text-text-secondary hover:text-text-primary",
				children: [
					/* @__PURE__ */ (0, $.jsx)(ye, { linkId: e.id }),
					/* @__PURE__ */ (0, $.jsx)("span", {
						"data-middle-truncate": !0,
						"data-external-link-label": "",
						className: "min-w-0 truncate",
						children: e.url
					}),
					/* @__PURE__ */ (0, $.jsx)(we, {
						"aria-hidden": !0,
						className: "size-(--icon-inline) shrink-0"
					})
				]
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsx)("div", {
		className: me,
		"data-link-results": f ? "gone" : "unclear",
		children: /* @__PURE__ */ (0, $.jsx)(p, {
			preferenceId: f ? "links-dead" : "links-unreached",
			label: e,
			items: t,
			columns: m,
			rowId: (e) => String(e.id),
			description: r,
			unit: X("cleanup:links.unit"),
			panel: !1,
			footerActions: d,
			rowLabel: (e) => X("cleanup:links.rowLabel", {
				entity: e.entity,
				link: mt(e.label) || e.url
			}),
			selected: i.map(String),
			onSelected: (e) => a(e.map(Number)),
			contextOperations: (e) => [{
				id: "copy",
				label: X("cleanup:links.copyLink"),
				icon: n,
				run: () => navigator.clipboard.writeText(e.url)
			}, ...c ? [{
				id: "retry",
				label: X("manage:shared.retryNow"),
				icon: ze,
				disabled: l,
				run: () => c(e.id)
			}] : []],
			actions: (e) => o?.(e) ?? [],
			controls: () => s
		})
	});
}
function dn() {
	let t = Z({
		queryKey: C,
		queryFn: ({ signal: e }) => Ze(e)
	}), [n, a] = (0, Q.useState)([]), [o, s] = (0, Q.useState)([]), c = qt({
		queryKey: ee,
		queryFn: ({ signal: e }) => Xe(e),
		start: It,
		onFinish: () => {
			J.invalidateQueries({
				queryKey: C,
				exact: !0
			}), J.invalidateQueries({
				queryKey: w,
				exact: !0
			});
		}
	}), u = qt({
		queryKey: w,
		queryFn: ({ signal: e }) => Ye(e),
		start: Ft,
		onStarted: () => {
			c.dismiss(), a([]), s([]);
		}
	}), d = u.job, f = d?.check_id ?? "";
	(0, Q.useEffect)(() => {
		a([]), s([]);
	}, [f]);
	let p = u.running || u.start.isPending, g = c.running || c.start.isPending, _ = c.running ? c.job : void 0, v = !!u.job && !!c.job, y = d?.status === "complete", b = d?.gone ?? [], x = d?.unclear ?? [], S = y ? x : [], E = S.filter((e) => n.includes(e.id)).map((e) => e.id), D = t.data, O = (D?.top_hosts ?? []).slice(0, 3), k = (e) => {
		!v || p || e && !e.length || u.start.mutate(e ? {
			retry: e,
			checkId: f
		} : {});
	}, A = (e, t = !1) => ({
		key: t ? "prune-all" : "prune",
		label: e,
		reversal: "irreversible",
		danger: !0,
		holdToConfirm: !0,
		confirm: (e) => ({
			title: X("cleanup:links.deleteDead"),
			danger: !0,
			body: X("cleanup:links.deleteDeadBody", { count: e.length })
		}),
		run: async (e) => {
			await c.start.mutateAsync({
				checkId: f,
				ids: t ? void 0 : e.map((e) => e.id)
			});
		},
		receipt: () => ""
	}), ne = { receipt: () => {} }, re = () => {
		v && !g && b.length && At(A(X("cleanup:links.deleteDead"), !0), b, ne);
	}, M = g || c.start.isError ? null : c.outcome, ie = u.start.error ?? c.start.error, ae = null, N = null;
	if (M?.status === "failed") N = /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "error",
		title: X("cleanup:links.pruneIncomplete"),
		action: /* @__PURE__ */ (0, $.jsx)(i, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: X("shell:routeTitle.tasks")
			})
		}),
		children: q(M, "error") || X("cleanup:links.checkTaskLog")
	});
	else if (M && !b.length && !x.length) N = /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "success",
		title: X("cleanup:links.pruneDone"),
		children: St(M)
	});
	else if (ie) N = /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "error",
		title: X("cleanup:links.checkFailed"),
		children: G(ie)
	});
	else if (u.query.isError) N = /* @__PURE__ */ (0, $.jsx)(z, {
		titleKey: "cleanup:links.checkStatusFailed",
		query: u.query
	});
	else if (d?.status === "failed") N = /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "error",
		title: X("cleanup:links.checkFailed"),
		action: /* @__PURE__ */ (0, $.jsx)(i, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: X("shell:routeTitle.tasks")
			})
		}),
		children: q(d, "error") || X("cleanup:links.checkTaskLog")
	});
	else if (d && d.status !== "idle") {
		let t = Pe(d);
		ae = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [d.status === "running" ? /* @__PURE__ */ (0, $.jsx)(H, {
			embedded: !0,
			kind: U("link-check"),
			label: t,
			labelContent: d.total ? /* @__PURE__ */ (0, $.jsx)(e, { value: t }) : t,
			value: Math.min(d.checked || 0, d.total || 0),
			total: d.total
		}) : null, g ? /* @__PURE__ */ (0, $.jsx)(H, {
			embedded: !0,
			kind: U("link-prune"),
			label: q(_) || X("cleanup:links.pruning"),
			value: _?.checked,
			total: _?.total
		}) : null] });
		let i = X("cleanup:links.retrySelected", { count: E.length });
		N = y || b.length || x.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
			className: B,
			children: [
				M?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(j, {
					tone: "success",
					title: X("cleanup:links.pruneDone"),
					children: St(M)
				}) : null,
				/* @__PURE__ */ (0, $.jsx)(un, {
					title: X("cleanup:links.dead"),
					items: b,
					hint: an,
					picked: o,
					onPick: s,
					confirmed: !0,
					footer: y && b.length ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("p", {
						className: "mr-auto min-w-0 text-caption-1-regular text-text-secondary",
						children: sn
					}), /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "secondary",
						...W(g),
						onClick: re,
						children: X("cleanup:links.deleteDeadCount", { count: b.length })
					})] }) : null,
					actions: (e) => [{
						action: A(X("cleanup:links.deleteSelected", { count: e.length })),
						items: e,
						host: ne,
						disabled: !y || g,
						rowAction: {
							label: X("cleanup:links.deleteDead"),
							icon: te
						}
					}]
				}),
				/* @__PURE__ */ (0, $.jsx)(un, {
					title: X("cleanup:links.unreached"),
					items: x,
					hint: on,
					picked: n,
					onPick: a,
					retry: y ? (e) => k([e]) : void 0,
					retrying: p,
					footer: S.length ? /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "primary",
						leadingIcon: rn,
						...W(p),
						onClick: () => k(S.map((e) => e.id)),
						children: X("cleanup:links.retryAll", { count: S.length })
					}) : null,
					controls: S.length ? /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "secondary",
						leadingIcon: rn,
						disabled: !E.length,
						...W(p),
						onClick: () => k(E),
						children: i
					}) : null
				}),
				y && !b.length && !x.length ? /* @__PURE__ */ (0, $.jsx)("p", {
					className: `${me} text-body-regular text-notification-success-foreground`,
					children: X("cleanup:links.allReachable")
				}) : null
			]
		}) : null;
	}
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		id: "link-manager",
		"aria-labelledby": "link-manager-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: [/* @__PURE__ */ (0, $.jsxs)(m, {
			layout: "stack",
			labelledBy: "link-manager-title",
			footer: /* @__PURE__ */ (0, $.jsx)(r, {
				"data-link-check": "",
				leadingIcon: nn,
				disabled: !v,
				...W(p),
				onClick: () => k(),
				children: X(p ? "cleanup:links.checking" : y ? "cleanup:links.checkAgain" : "cleanup:links.checkLinks")
			}),
			children: [
				/* @__PURE__ */ (0, $.jsx)(h, {
					id: "link-manager-title",
					gap: "small",
					children: X("cleanup:tools.links")
				}),
				c.query.isError ? /* @__PURE__ */ (0, $.jsx)(z, {
					titleKey: "cleanup:links.pruneStatusFailed",
					query: c.query
				}) : null,
				t.isError ? /* @__PURE__ */ (0, $.jsx)(z, {
					titleKey: "cleanup:links.statsLoadFailed",
					query: t
				}) : D ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "link-stat-grid mt-4 gap-x-8 gap-y-3",
					children: [/* @__PURE__ */ (0, $.jsx)(ln, {
						label: X("cleanup:links.totalLinks"),
						value: cn(D.total),
						note: X("cleanup:links.entitySpread", { count: Number(D.entities || 0) })
					}), Object.entries(D.by_kind ?? {}).map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(ln, {
						label: T[e] || e,
						value: cn(t)
					}, e))]
				}), O.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "mt-4 flex min-w-0 flex-col gap-0.5",
					children: [/* @__PURE__ */ (0, $.jsx)("span", {
						className: "text-caption-1-regular text-text-secondary",
						children: X("cleanup:links.topSites")
					}), /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex min-w-0 flex-wrap gap-x-5 gap-y-2",
						children: O.map(([e, t]) => /* @__PURE__ */ (0, $.jsxs)("span", {
							"data-top-host": "",
							className: "inline-flex min-w-0 max-w-full items-center gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsxs)("a", {
								href: `https://${e}`,
								target: "_blank",
								rel: "noopener noreferrer",
								className: "inline-flex min-w-0 items-center gap-1.5 text-body-2-medium text-text-primary",
								children: [
									/* @__PURE__ */ (0, $.jsx)(ye, { linkId: D.top_host_link_ids?.[e] }),
									/* @__PURE__ */ (0, $.jsx)("span", {
										className: "min-w-0 wrap-anywhere",
										children: e
									}),
									/* @__PURE__ */ (0, $.jsx)(we, {
										"aria-hidden": !0,
										className: "size-(--icon-inline) shrink-0"
									})
								]
							}), /* @__PURE__ */ (0, $.jsx)(l, {
								variant: "caption",
								color: "neutral",
								children: /* @__PURE__ */ (0, $.jsx)("span", {
									className: "tabular-nums",
									children: cn(t)
								})
							})]
						}, e))
					})]
				}) : null] }) : null,
				/* @__PURE__ */ (0, $.jsx)("div", {
					"aria-live": "polite",
					className: "mt-4 flex flex-col gap-3 empty:hidden",
					children: ae
				})
			]
		}), /* @__PURE__ */ (0, $.jsx)("div", {
			"aria-live": "polite",
			className: "empty:hidden",
			children: N
		})]
	});
}
// src/react/data-cleanup/organize-card.tsx
var fn = (e, t) => t ? X("cleanup:organize.applyBodyPath", {
	name: e,
	path: t
}) : X("cleanup:organize.applyBodyAll", { name: e }), pn = X("cleanup:organize.rollbackBody"), mn = 8;
function hn({ plan: e }) {
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("ol", {
		className: "mt-2 flex min-w-0 flex-col gap-1",
		children: e.rows.slice(0, mn).map((e) => /* @__PURE__ */ (0, $.jsxs)("li", {
			className: "flex min-w-0 items-center gap-2 text-caption-1-regular text-text-secondary",
			children: [
				/* @__PURE__ */ (0, $.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.current_path,
					className: "min-w-0 truncate",
					children: Me(e.current_path)
				}),
				/* @__PURE__ */ (0, $.jsx)("span", {
					"aria-hidden": !0,
					children: "→"
				}),
				/* @__PURE__ */ (0, $.jsx)("span", {
					"data-middle-truncate": !0,
					title: e.target_path,
					className: "min-w-0 truncate text-text-primary",
					children: Me(e.target_path)
				})
			]
		}, e.current_path))
	}), e.truncated || e.rows.length > mn ? /* @__PURE__ */ (0, $.jsx)("p", {
		className: "text-caption-1-regular text-text-secondary",
		children: X("cleanup:organize.planTruncated")
	}) : null] });
}
function gn({ toast: e, failure: t }) {
	let n = Z({
		queryKey: M,
		queryFn: ({ signal: e }) => et(e)
	}).data, i = n?.locations ?? [], [a, o] = (0, Q.useState)(""), s = i.some((e) => e.location === a) ? a : i[0]?.location ?? "", c = n?.templates?.[s], [l, u] = (0, Q.useState)(null), f = l?.location === s ? l : {
		location: s,
		file: c?.file ?? "",
		dir: c?.dir ?? ""
	}, p = (e) => {
		u({
			...f,
			...e
		}), P.reset();
	}, [g, v] = (0, Q.useState)({
		location: "",
		path: ""
	}), y = g.location === s ? g.path : "", x = (0, Q.useRef)({
		location: s,
		path: y
	});
	x.current = {
		location: s,
		path: y
	};
	let [S, C] = (0, Q.useState)(null), w = (0, Q.useRef)(null), T = (0, Q.useRef)(null), ee = (0, Q.useRef)(null), D = Z({
		queryKey: [
			"organize-example",
			f.file,
			f.dir
		],
		queryFn: ({ signal: e }) => tt(f.file, f.dir, e),
		enabled: !!n
	}), [O, te] = (0, Q.useState)("file"), k = (0, Q.useRef)(!1), A = (0, Q.useRef)(null);
	(0, Q.useLayoutEffect)(() => {
		let e = A.current;
		if (!e) return;
		A.current = null;
		let t = (e.field === "file" ? w : T).current;
		t?.focus(), t?.setSelectionRange(e.caret, e.caret);
	});
	let ne = () => ({
		location: s,
		path: y.trim(),
		file_template: f.file.trim(),
		dir_template: f.dir.trim()
	}), P = Ut({
		mutationFn: xt,
		onError: (e) => {
			let t = /整理路径/.test(G(e)) ? "path" : d.test(G(e)) ? "dir" : "file";
			C(t), (t === "path" ? ee : t === "dir" ? T : w).current?.focus();
		}
	}), F = Ut({
		mutationFn: ({ initial: e }) => vt(e),
		onSuccess: (e, t) => {
			e.path && t.location === x.current.location && t.path === x.current.path && (v({
				location: t.location,
				path: e.path
			}), C(null), P.reset(), ee.current?.focus());
		}
	}), I = qt({
		queryKey: M,
		queryFn: ({ signal: e }) => et(e),
		start: Lt,
		jobOf: (e) => e,
		withJob: Gt,
		onStarted: () => P.reset(),
		onFinish: (n) => {
			if (J.invalidateQueries({
				queryKey: M,
				exact: !0
			}), n.status !== "complete") return;
			let { text: r, failed: i } = gt(n);
			i ? t(X("cleanup:tools.organize"), Error(X("cleanup:organize.rowsFailed", { count: i }))) : e(r.replace(/。$/, ""));
		}
	}), oe = I.running || I.start.isPending, L = I.query.error, se = JSON.stringify(P.variables) === JSON.stringify(ne()), R = se ? P.data : void 0, z = Number(R?.counts?.change || 0), ce = E[s] || s, le = (e) => {
		p(e), C(null), P.reset();
	}, ue = (e) => {
		let t = (O === "file" ? w : T).current, n = f[O], r = k.current ? t?.selectionStart ?? n.length : n.length, i = k.current ? t?.selectionEnd ?? r : r, a = `{${e}}`;
		A.current = {
			field: O,
			caret: r + a.length
		}, le({ [O]: n.slice(0, r) + a + n.slice(i) });
	}, de = () => {
		P.isPending || oe || !s || (I.dismiss(), I.start.reset(), C(null), P.mutate(ne()));
	}, fe = () => {
		let e = P.variables;
		e && R && z && Le({
			title: X("cleanup:tools.organize"),
			body: fn(ce, e.path),
			confirmLabel: X("cleanup:tools.organize"),
			onConfirm: async () => {
				await I.start.mutateAsync({
					kind: "apply",
					request: e
				}), Et({
					...n?.templates ?? {},
					[e.location]: {
						file: e.file_template,
						dir: e.dir_template
					}
				});
			}
		});
	}, pe = () => void Le({
		title: X("cleanup:organize.rollbackTitle"),
		body: pn,
		confirmLabel: X("cleanup:organize.rollbackConfirm"),
		onConfirm: () => I.start.mutateAsync({ kind: "rollback" })
	}), B = null, me = !!z && !oe && !I.outcome && !L, V = I.job, he = I.outcome;
	if (L) B = /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "error",
		title: /* @__PURE__ */ (0, $.jsx)("span", {
			"data-copy-key": "cleanup.organize.statusUnavailable",
			children: X("cleanup:organize.statusUnavailable")
		}),
		action: /* @__PURE__ */ (0, $.jsx)(r, {
			size: "small",
			variant: "secondary",
			disabled: I.query.isFetching,
			onClick: () => void I.query.refetch(),
			children: X("cleanup:shared.retry")
		}),
		children: G(L)
	});
	else if (V?.status === "running") {
		let e = q(V) || Pt(V) || X("cleanup:organize.running");
		B = /* @__PURE__ */ (0, $.jsx)(H, {
			embedded: !0,
			kind: U("organize", V.stage_code),
			label: e,
			value: Math.min(V.checked || 0, V.total || 0),
			total: V.total
		});
	} else if (he?.status === "failed") B = /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "error",
		title: X("cleanup:organize.incomplete"),
		children: q(he, "error") || X("cleanup:shared.checkTaskLogFiles")
	});
	else if (he) {
		let { text: e, failed: t } = gt(he);
		B = /* @__PURE__ */ (0, $.jsx)(j, {
			tone: t ? "warning" : "success",
			title: X(t ? "cleanup:shared.partiallyCompleted" : "cleanup:organize.result"),
			children: e
		});
	} else I.start.isError ? B = /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "error",
		title: X("cleanup:organize.failed"),
		children: G(I.start.error)
	}) : P.isPending ? B = /* @__PURE__ */ (0, $.jsx)(H, {
		embedded: !0,
		kind: U("organize", "organize.checkingPlan"),
		label: X("cleanup:organize.checkingPlan")
	}) : P.isError && se ? B = /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "error",
		title: X("cleanup:organize.previewFailed"),
		children: G(P.error)
	}) : R && (B = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(j, {
		tone: "neutral",
		title: X("cleanup:organize.previewResult"),
		children: bt(R)
	}), z ? /* @__PURE__ */ (0, $.jsx)(hn, { plan: R }) : null] }));
	return /* @__PURE__ */ (0, $.jsxs)(m, {
		layout: "stack",
		id: "organize",
		labelledBy: "cleanup-organize-title",
		attributes: { "data-cleanup-organize": "" },
		footer: /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
			n?.last_batch ? /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				disabled: !!L,
				...W(oe),
				onClick: pe,
				children: X("cleanup:organize.rollbackLastBatch")
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(r, {
				variant: me ? "secondary" : "primary",
				disabled: !i.length || oe || !!L,
				...W(P.isPending),
				onClick: de,
				children: X("cleanup:organize.preview")
			}),
			me ? /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "primary",
				onClick: fe,
				children: X("cleanup:organize.apply")
			}) : null
		] }),
		children: [
			/* @__PURE__ */ (0, $.jsx)(h, {
				id: "cleanup-organize-title",
				gap: "medium",
				children: X("cleanup:organize.title")
			}),
			/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: N
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "mt-3 flex flex-col gap-3",
				children: [
					/* @__PURE__ */ (0, $.jsxs)("div", {
						"data-organize-scope": !0,
						className: "flex min-w-0 flex-wrap items-start gap-2",
						children: [i.length ? /* @__PURE__ */ (0, $.jsx)(_e, {
							"aria-label": X("cleanup:organize.storageLabel"),
							prefix: X("cleanup:organize.storagePrefix"),
							className: "w-fit min-w-25",
							selectedKey: s || null,
							onSelectionChange: (e) => {
								e !== null && (o(String(e)), v({
									location: String(e),
									path: ""
								}), C(null), P.reset(), F.reset(), k.current = !1);
							},
							children: i.map((e) => /* @__PURE__ */ (0, $.jsxs)(ve, {
								id: e.location,
								textValue: E[e.location] || e.location,
								children: [/* @__PURE__ */ (0, $.jsx)(xe, { mark: re[e.location] || "database" }), E[e.location] || e.location]
							}, e.location))
						}) : null, /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex min-w-0 basis-64 flex-1 items-start gap-2",
							children: [/* @__PURE__ */ (0, $.jsx)(b, {
								"aria-label": X("cleanup:organize.pathLabel"),
								className: "min-w-0 flex-1",
								placeholder: X("cleanup:organize.pathPlaceholder"),
								name: "organize-path",
								autoComplete: "off",
								spellCheck: "false",
								value: y,
								ref: ee,
								isInvalid: S === "path",
								onChange: (e) => {
									v({
										location: s,
										path: e
									}), C(null), P.reset(), F.reset();
								}
							}), /* @__PURE__ */ (0, $.jsx)(_, {
								icon: Yt,
								"aria-label": X("cleanup:organize.choosePath"),
								...W(F.isPending),
								onClick: () => F.mutate({
									initial: y || i.find((e) => e.location === s)?.roots[0] || "",
									location: s,
									path: y
								})
							})]
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-caption-1-regular text-text-secondary",
						children: ae
					}),
					F.isError ? /* @__PURE__ */ (0, $.jsxs)(j, {
						tone: "error",
						title: X("cleanup:organize.pickerFailed"),
						children: [G(F.error), X("cleanup:organize.pickerFallback")]
					}) : null,
					/* @__PURE__ */ (0, $.jsx)(b, {
						label: X("cleanup:organize.fileTemplate"),
						placeholder: "{code}[ {title}]",
						value: f.file,
						ref: w,
						spellCheck: "false",
						isInvalid: S === "file",
						onFocus: () => {
							te("file"), k.current = !0;
						},
						onChange: (e) => le({ file: e })
					}),
					/* @__PURE__ */ (0, $.jsx)(b, {
						label: X("cleanup:organize.dirTemplate"),
						placeholder: X("cleanup:organize.dirTemplatePlaceholder"),
						value: f.dir,
						ref: T,
						spellCheck: "false",
						isInvalid: S === "dir",
						onFocus: () => {
							te("dir"), k.current = !0;
						},
						onChange: (e) => le({ dir: e })
					}),
					n?.presets?.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-2",
						role: "group",
						"aria-label": X("cleanup:organize.applyPreset"),
						children: [/* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-caption-1-medium text-text-secondary",
							children: X("cleanup:organize.applyPreset")
						}), /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-2",
							children: n.presets.map((e) => {
								let t = Ie(e, "label");
								return /* @__PURE__ */ (0, $.jsx)(r, {
									variant: "secondary",
									size: "small",
									title: e.example || t,
									className: "max-w-full [&>span]:min-w-0 [&>span]:shrink",
									onClick: () => {
										le({
											file: e.file,
											dir: e.dir
										}), k.current = !1;
									},
									children: /* @__PURE__ */ (0, $.jsx)("span", {
										className: "truncate",
										children: t
									})
								}, e.id || e.label);
							})
						})]
					}) : null,
					/* @__PURE__ */ (0, $.jsxs)("p", {
						"aria-live": "polite",
						"aria-busy": D.isFetching,
						"data-organize-example": "",
						className: "text-caption-1-regular text-text-secondary",
						children: [X("cleanup:organize.examplePath"), /* @__PURE__ */ (0, $.jsx)("code", {
							className: "wrap-anywhere",
							children: D.data?.example || D.data?.error || (D.isError ? G(D.error) : X("cleanup:organize.previewLoading"))
						})]
					}),
					n?.placeholders?.length ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-2",
						role: "group",
						"aria-label": X("cleanup:organize.insertParameter"),
						children: [/* @__PURE__ */ (0, $.jsxs)("p", {
							className: "text-caption-1-regular text-text-secondary",
							"aria-live": "polite",
							children: [/* @__PURE__ */ (0, $.jsx)("strong", {
								className: "text-caption-1-semibold text-text-primary",
								children: X("cleanup:organize.insertParameter")
							}), X("cleanup:organize.insertTarget", { target: X(O === "file" ? "cleanup:organize.fileTemplate" : "cleanup:organize.dirTemplate") })]
						}), /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex flex-wrap gap-1",
							children: n.placeholders.map((e) => {
								let t = Mt(`labels.organizeTemplates.placeholder.${e.key}`, e.label);
								return /* @__PURE__ */ (0, $.jsx)(r, {
									variant: "ghost",
									size: "small",
									"aria-label": `${t} {${e.key}}`,
									onClick: () => ue(e.key),
									children: /* @__PURE__ */ (0, $.jsxs)("span", {
										className: "inline-flex flex-wrap items-center gap-x-1.5",
										children: [/* @__PURE__ */ (0, $.jsx)("code", { children: `{${e.key}}` }), /* @__PURE__ */ (0, $.jsx)("span", {
											className: "text-text-secondary",
											children: t
										})]
									})
								}, e.key);
							})
						})]
					}) : null,
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-caption-1-regular leading-4.5 text-text-secondary",
						children: ie
					})
				]
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				"aria-live": "polite",
				className: "mt-3 flex flex-col gap-2 empty:hidden",
				children: B
			})
		]
	});
}
// src/react/data-cleanup/orphan-records-card.tsx
var _n = Y("play"), vn = Object.fromEntries([
	...ce,
	["rating", X("catalog:shared.rating")],
	["play_count", X("catalog:catalogList.plays")],
	["last_played", X("catalog:catalogList.lastWatched")],
	["o_count", X("catalog:catalogList.climaxCount")]
]), yn = () => J.invalidateQueries({
	queryKey: P,
	exact: !0
});
function bn(e, t) {
	return Le({
		title: X("cleanup:orphans.deleteRecord"),
		holdToConfirm: !0,
		body: Tt(e.records) ? X("cleanup:orphans.deleteBodyWithActivity", {
			name: e.name,
			records: Tt(e.records)
		}) : X("cleanup:orphans.deleteBody", { name: e.name }),
		confirmLabel: X("cleanup:orphans.deleteRecord"),
		danger: !0,
		onConfirm: t
	});
}
async function xn(e, t) {
	t((await wt(e.id)).blocked.length ? X("cleanup:orphans.fileRestored", { name: e.name }) : X("cleanup:orphans.recordDeleted", { name: e.name })), yn();
}
function Sn({ item: e, toast: t }) {
	let [n, i] = (0, Q.useState)(e.candidates[0]?.id ?? null), a = Ut({
		mutationFn: () => je(e.id, Number(n)),
		onSuccess: () => {
			let r = e.candidates.find((e) => e.id === n);
			t(X("cleanup:orphans.attached", {
				name: e.name,
				target: r?.name ?? X("cleanup:orphans.selectedFile")
			})), yn();
		},
		onError: (e) => t(G(e))
	}), o = Ut({ mutationFn: () => xn(e, t) }), s = () => {
		bn(e, () => o.mutateAsync());
	}, c = a.isPending || o.isPending;
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 flex-wrap items-center gap-2",
		children: [
			/* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				size: "small",
				...W(c),
				onClick: s,
				children: X("cleanup:orphans.deleteRecord")
			}),
			e.candidates.length ? /* @__PURE__ */ (0, $.jsx)(_e, {
				"data-orphan-target": "",
				"aria-label": X("cleanup:orphans.targetLabel", { name: e.name }),
				prefix: X("cleanup:orphans.targetPrefix"),
				className: "w-52",
				selectedKey: n,
				onSelectionChange: (e) => {
					e !== null && i(Number(e));
				},
				children: e.candidates.map((e) => /* @__PURE__ */ (0, $.jsx)(ve, {
					id: e.id,
					textValue: Ne(e),
					children: Ne(e)
				}, e.id))
			}) : null,
			e.candidates.length ? /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "primary",
				size: "small",
				disabled: n === null,
				...W(c),
				onClick: () => a.mutate(),
				children: X("cleanup:orphans.moveActivity")
			}) : null
		]
	});
}
function Cn({ item: e }) {
	return /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "flex min-w-0 items-center gap-3",
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "relative inline-grid aspect-16/10 w-24 flex-none place-items-center max-cleanup-tight:hidden overflow-hidden rounded-lg border border-separator-border bg-media-placeholder text-text-tertiary",
			children: [/* @__PURE__ */ (0, $.jsx)(_n, {
				"aria-hidden": !0,
				className: "size-5"
			}), e.has_thumb ? /* @__PURE__ */ (0, $.jsx)(v, {
				src: `/thumb?id=${e.id}&c=4`,
				alt: "",
				loading: "lazy",
				className: "absolute inset-0 size-full object-contain"
			}) : null]
		}), /* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-1 flex-col gap-0.5",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				title: e.name,
				className: "truncate text-body-regular text-text-primary",
				children: e.name
			}), /* @__PURE__ */ (0, $.jsxs)("small", {
				className: "flex min-w-0 items-center gap-1.5 text-caption-1-regular text-text-secondary",
				children: [
					e.code ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "shrink-0",
						children: e.code
					}) : null,
					e.code && e.location ? /* @__PURE__ */ (0, $.jsx)("span", {
						"aria-hidden": "true",
						children: "·"
					}) : null,
					e.location ? /* @__PURE__ */ (0, $.jsx)(be, {
						source: e.location,
						label: E[e.location] || e.location
					}) : null
				]
			})]
		})]
	});
}
function wn({ toast: e }) {
	let [t, n] = (0, Q.useState)([]), r = Z({
		queryKey: P,
		queryFn: ({ signal: e }) => nt(e)
	}), i = r.data?.items ?? [], a = { receipt: e }, o = (t) => {
		let n = [{
			id: "delete",
			label: X("cleanup:orphans.deleteRecord"),
			icon: te,
			danger: !0,
			run: () => {
				bn(t, () => xn(t, e));
			}
		}];
		return t.candidates.length && n.unshift({
			id: "target",
			label: X("cleanup:orphans.targetLabel", { name: t.name }),
			icon: pt,
			run: (e) => {
				e.querySelector("[data-orphan-target] button")?.click();
			}
		}), n;
	}, s = (e) => {
		let t = null;
		return {
			key: "purge",
			label: X("cleanup:orphans.deleteSelectedCount", { count: e }),
			reversal: "irreversible",
			danger: !0,
			holdToConfirm: !0,
			confirm: (e) => ({
				title: X("cleanup:orphans.deleteSelectedTitle"),
				danger: !0,
				body: X("cleanup:orphans.deleteSelectedBody", { count: e.length }),
				items: e.map((e) => e.name)
			}),
			run: async (e) => {
				t = await wt(e.map((e) => e.id));
			},
			receipt: () => t ? X("cleanup:orphans.purged", { count: t.purged }) + (t.blocked.length ? X("cleanup:orphans.purgedBlocked", { count: t.blocked.length }) : "") : ""
		};
	}, c = [
		{
			id: "item",
			label: X("cleanup:shared.video"),
			width: 480,
			min: 320,
			value: (e) => e.name,
			render: (e) => /* @__PURE__ */ (0, $.jsx)(Cn, { item: e })
		},
		{
			id: "records",
			label: X("cleanup:orphans.columnActivity"),
			width: 176,
			min: 144,
			value: (e) => Tt(e.records),
			filter: {
				values: (e) => Object.keys(e.records).filter((t) => e.records[t]),
				option: (e) => ({ label: vn[e] || e })
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)("span", {
				className: "block min-w-0 whitespace-normal wrap-anywhere",
				children: Tt(e.records) || X("cleanup:shared.none")
			})
		},
		{
			id: "target",
			label: X("cleanup:shared.actions"),
			width: i.some((e) => e.candidates.length) ? 360 : 128,
			min: 128,
			value: (e) => e.candidates.length,
			render: (t) => /* @__PURE__ */ (0, $.jsx)(Sn, {
				item: t,
				toast: e
			})
		}
	];
	return /* @__PURE__ */ (0, $.jsx)("section", {
		id: "orphan-records",
		"aria-labelledby": "orphan-records-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: r.isError ? /* @__PURE__ */ (0, $.jsxs)(m, {
			layout: "stack",
			labelledBy: "orphan-records-title",
			children: [/* @__PURE__ */ (0, $.jsx)(h, {
				id: "orphan-records-title",
				children: X("cleanup:tools.orphanRecords")
			}), /* @__PURE__ */ (0, $.jsx)(z, {
				titleKey: "cleanup:orphans.loadFailed",
				query: r
			})]
		}) : /* @__PURE__ */ (0, $.jsx)(p, {
			preferenceId: "orphan-records",
			label: X("cleanup:orphans.tableLabel"),
			items: i,
			columns: c,
			contextOperations: o,
			title: X("cleanup:tools.orphanRecords"),
			titleId: "orphan-records-title",
			unit: X("cleanup:orphans.unit"),
			description: F,
			rowId: (e) => String(e.id),
			rowLabel: (e) => e.name,
			selected: t,
			onSelected: n,
			actions: (e) => [{
				items: e,
				host: a,
				action: s(e.length),
				done: () => {
					n([]), yn();
				}
			}]
		})
	});
}
// src/react/data-cleanup/performer-delete-card.tsx
function Tn({ person: e }) {
	let t = Ve("performer", e.k, e.entity_id);
	return /* @__PURE__ */ (0, $.jsxs)("a", {
		href: Ue("performer", e.k, e.entity_id),
		title: t,
		className: "flex min-w-0 items-center gap-3 text-text-primary",
		children: [/* @__PURE__ */ (0, $.jsx)("span", {
			"aria-hidden": !0,
			className: Re("relative flex size-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-media-placeholder text-caption-1-medium", S),
			dangerouslySetInnerHTML: { __html: `<span>${We(lt(t))}</span>` + He({
				kind: "performer",
				id: e.entity_id,
				hasImage: e.has_image,
				version: e.image_version,
				focus: e.avatar_focus,
				thumb: !0
			}) }
		}), /* @__PURE__ */ (0, $.jsx)("span", {
			className: "min-w-0 wrap-anywhere",
			children: t
		})]
	});
}
function En(e, t, n) {
	let r = (e) => e.slice(0, 5).join(X("cleanup:shared.listSeparator")), i = e.length > 5 ? X("cleanup:performerDelete.moreNames", {
		names: r(e),
		total: e.length
	}) : r(e), a = t.length > 5 ? X("cleanup:performerDelete.moreExamples", {
		examples: r(t),
		total: t.length
	}) : r(t);
	return [
		X("cleanup:performerDelete.bodyScope", {
			names: i,
			count: n.total,
			size: K(n.bytes)
		}),
		X("cleanup:performerDelete.bodyWarning"),
		...n.shared ? [X("cleanup:performerDelete.sharedFiles", { count: n.shared })] : [],
		X("cleanup:performerDelete.bodyExamples", { examples: a })
	].join(X("cleanup:shared.sentenceGap"));
}
function Dn({ toast: e }) {
	Ht();
	let n = Z({
		queryKey: I,
		queryFn: ({ signal: e }) => Ge(e)
	}), [i, a] = (0, Q.useState)([]), [o, s] = (0, Q.useState)(""), [c, l] = (0, Q.useState)(null), [d, f] = (0, Q.useState)(""), g = {
		receipt: e,
		failure: (e) => f(G(e))
	}, _ = (0, Q.useMemo)(() => [
		{
			id: "name",
			label: X("cleanup:shared.actress"),
			width: 280,
			min: 160,
			value: (e) => e.k,
			filter: {
				values: (e) => e.k,
				option: (e, t) => ({
					label: Ve("performer", e, t?.entity_id),
					searchTerms: t?.aliases,
					leading: t && /* @__PURE__ */ (0, $.jsx)(u, { person: {
						...t,
						id: t.entity_id,
						name: e
					} })
				})
			},
			render: (e) => /* @__PURE__ */ (0, $.jsx)(Tn, { person: e })
		},
		{
			id: "works",
			label: X("cleanup:shared.videos"),
			width: 104,
			min: 80,
			value: (e) => e.n,
			filter: {
				range: "count",
				value: (e) => e.n
			},
			render: (e) => X("cleanup:performerDelete.videoCount", { count: e.n })
		},
		{
			id: "files",
			label: X("cleanup:shared.files"),
			width: 104,
			min: 80,
			value: (e) => e.file_count,
			filter: {
				range: "count",
				value: (e) => e.file_count
			},
			render: (e) => X("cleanup:performerDelete.fileCount", { count: e.file_count })
		},
		{
			id: "bytes",
			label: X("cleanup:performerDelete.columnSize"),
			width: 136,
			min: 104,
			value: (e) => e.bytes,
			filter: {
				range: "size",
				value: (e) => e.bytes
			},
			render: (e) => K(e.bytes)
		}
	], []), v = o.toLocaleLowerCase(), b = (n.data?.items || []).filter((e) => !v || [
		e.k,
		Ve("performer", e.k, e.entity_id),
		...e.aliases
	].some((e) => e.toLocaleLowerCase().includes(v))), x = () => {
		let e = null, t = null;
		return {
			key: "performer-delete",
			label: X("cleanup:performerDelete.deleteSelected"),
			reversal: "irreversible",
			danger: !0,
			holdToConfirm: !0,
			confirm: async (t) => {
				f("");
				let n = await Ke(t.map((e) => e.entity_id));
				if (!n.total) throw Error(X("cleanup:performerDelete.nothingToDelete"));
				e = n;
				let r = n.performers.map((e) => Ve("performer", e.name, e.id)), i = [...new Set(n.items.map((e) => e.code || e.name || `#${e.id}`))];
				return {
					title: X("cleanup:performerDelete.confirmTitle"),
					confirmLabel: X("cleanup:performerDelete.confirm"),
					danger: !0,
					body: En(r, i, n)
				};
			},
			run: async () => {
				t = await Be(e), l(t), await Promise.all([J.invalidateQueries({
					queryKey: I,
					exact: !0
				}), J.invalidateQueries({
					queryKey: Ce,
					exact: !0
				})]);
			},
			receipt: () => t ? X("cleanup:performerDelete.purged", { count: t.purged }) + (t.blocked.length ? X("cleanup:performerDelete.doneBlocked", { count: t.blocked.length }) : "") : ""
		};
	}, S = c ? [
		...c.blocked.map((e) => ({
			path: e.path,
			reason: Mt(e.reason_code ?? "", e.reason, e.reason_params)
		})),
		...c.cleanup_pending,
		...c.cache_blocked.map((e) => ({
			path: e.name,
			reason: e.reason
		}))
	] : [];
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		id: "batch-delete",
		className: "flex min-w-0 scroll-mt-20 flex-col gap-3",
		"aria-label": X("cleanup:tools.bulkDelete"),
		children: [
			n.isPending ? /* @__PURE__ */ (0, $.jsx)("div", { dangerouslySetInnerHTML: { __html: Fe("batch-delete") } }) : n.isError ? /* @__PURE__ */ (0, $.jsxs)(m, {
				layout: "stack",
				labelledBy: "batch-delete-title",
				children: [/* @__PURE__ */ (0, $.jsx)(h, {
					id: "batch-delete-title",
					children: X("cleanup:tools.bulkDelete")
				}), /* @__PURE__ */ (0, $.jsx)(j, {
					tone: "error",
					title: X("cleanup:performerDelete.loadFailed"),
					action: /* @__PURE__ */ (0, $.jsx)(r, {
						variant: "secondary",
						size: "small",
						onClick: () => void n.refetch(),
						children: X("cleanup:shared.retry")
					}),
					children: G(n.error)
				})]
			}) : /* @__PURE__ */ (0, $.jsx)(p, {
				preferenceId: "performer-delete",
				label: X("cleanup:performerDelete.tableLabel"),
				title: X("cleanup:tools.bulkDelete"),
				titleId: "batch-delete-title",
				unit: X("cleanup:performerDelete.unit"),
				description: t,
				items: b,
				columns: _,
				rowId: (e) => String(e.entity_id),
				rowLabel: (e) => Ve("performer", e.k, e.entity_id),
				selected: i,
				onSelected: a,
				toolbarActions: /* @__PURE__ */ (0, $.jsx)(y, {
					label: X("cleanup:performerDelete.search"),
					value: o,
					onQuery: (e) => {
						s(e), a([]);
					}
				}),
				actions: (e, t) => [{
					action: x(),
					items: e,
					host: g,
					done: t,
					rowAction: {
						label: X("cleanup:performerDelete.deleteVideosForRow"),
						icon: te
					}
				}]
			}),
			d ? /* @__PURE__ */ (0, $.jsx)(j, {
				tone: "error",
				title: X("cleanup:performerDelete.planFailed"),
				children: d
			}) : null,
			c ? /* @__PURE__ */ (0, $.jsx)(j, {
				tone: S.length ? "warning" : "info",
				title: X("cleanup:performerDelete.purged", { count: c.purged }),
				extra: S.length ? /* @__PURE__ */ (0, $.jsx)("div", {
					className: "flex flex-col gap-2 text-body-2-regular wrap-anywhere",
					children: S.slice(0, 5).map((e, t) => /* @__PURE__ */ (0, $.jsx)("p", { children: X("shell:format.withNote", {
						text: e.path,
						note: e.reason
					}) }, t))
				}) : null,
				children: S.length ? X("cleanup:performerDelete.partialFailure", {
					count: c.blocked.length,
					quarantined: c.cleanup_pending.length,
					cacheFiles: c.cache_blocked.length
				}) : X("cleanup:performerDelete.done")
			}) : null
		]
	});
}
// src/react/data-cleanup/resource-sync-card.tsx
var On = Y("git-compare"), kn = Y("rotate-cw"), An = X("cleanup:resourceSync.cleanUpDead"), jn = "px-6 py-3", Mn = "inline-grid w-full grid-flow-col auto-cols-fr gap-4 max-plain-stat-pair:grid-flow-row max-plain-stat-pair:grid-cols-2 max-plain-stat-single:grid-cols-1", Nn = (e) => Number(e || 0).toLocaleString();
function Pn({ scan: e, partial: t = !1 }) {
	let n = e.cache ?? {
		files: 0,
		bytes: 0
	};
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("div", {
		className: Mn,
		children: (e.sources ?? []).map((e) => /* @__PURE__ */ (0, $.jsxs)("article", {
			className: yt(),
			children: [/* @__PURE__ */ (0, $.jsx)(L, {
				label: he[e.location] || X("cleanup:resourceSync.storageFallback"),
				mark: /* @__PURE__ */ (0, $.jsx)(xe, { mark: re[e.location] ?? "database" }),
				aside: /* @__PURE__ */ (0, $.jsx)(Xt, {
					online: e.online,
					children: e.online ? X("cleanup:resourceSync.online") : X("cleanup:resourceSync.offline")
				}),
				figure: e.online ? X("cleanup:resourceSync.missingCount", { count: Number(e.missing || 0) }) : "—",
				meta: e.online ? Nt(e) : X("cleanup:resourceSync.skipped", { summary: Nt(e) }),
				wrapMeta: !0
			}), e.online && e.unreadable > 0 ? /* @__PURE__ */ (0, $.jsx)("span", {
				className: "self-start",
				children: /* @__PURE__ */ (0, $.jsxs)(Se, {
					tone: "warning",
					children: [
						Nn(e.unreadable),
						" ",
						X("cleanup:resourceSync.unreadableDirs")
					]
				})
			}) : null]
		}, e.location))
	}), !t && /* @__PURE__ */ (0, $.jsxs)("div", {
		className: Mn,
		children: [
			/* @__PURE__ */ (0, $.jsx)("article", {
				className: yt(),
				children: /* @__PURE__ */ (0, $.jsx)(L, {
					label: X("cleanup:resourceSync.toPurge"),
					figure: X("cleanup:resourceSync.purgeCount", { count: Number(Ct(e) || 0) }),
					meta: X("cleanup:resourceSync.purgeHint")
				})
			}),
			/* @__PURE__ */ (0, $.jsx)("article", {
				className: yt(),
				children: /* @__PURE__ */ (0, $.jsx)(L, {
					label: X("cleanup:resourceSync.toVanish"),
					figure: X("cleanup:resourceSync.vanishCount", { count: Number(e.vanish || 0) }),
					meta: X("cleanup:resourceSync.vanishHint")
				})
			}),
			/* @__PURE__ */ (0, $.jsx)("article", {
				className: yt(),
				children: /* @__PURE__ */ (0, $.jsx)(L, {
					label: X("cleanup:resourceSync.emptyDirs"),
					figure: X("cleanup:resourceSync.emptyDirCount", { count: Number(e.empty || 0) }),
					meta: X("cleanup:resourceSync.emptyDirsHint")
				})
			}),
			/* @__PURE__ */ (0, $.jsx)("article", {
				className: yt(),
				children: /* @__PURE__ */ (0, $.jsx)(L, {
					label: X("cleanup:resourceSync.cache"),
					figure: X("cleanup:resourceSync.cacheCount", { count: Number(n.files || 0) }),
					meta: n.files ? K(n.bytes) : ""
				})
			})
		]
	})] });
}
function Fn({ toast: t, writeAccess: n }) {
	let a = qt({
		queryKey: de,
		queryFn: ({ signal: e }) => at(e),
		start: Rt,
		onFinish: (e) => {
			if (J.invalidateQueries({
				queryKey: Ce,
				exact: !0
			}), J.invalidateQueries({
				queryKey: fe,
				exact: !0
			}), e.status !== "complete") return;
			let { done: n, left: r } = Oe(e);
			r ? t(X("cleanup:resourceSync.applyLeftovers", {
				done: Nn(n),
				count: Number(r || 0)
			}), { warning: !0 }) : t(X("cleanup:resourceSync.cleaned"));
		}
	}), o = qt({
		queryKey: fe,
		queryFn: ({ signal: e }) => ot(e),
		start: zt,
		onStarted: () => a.dismiss()
	}), s = o.start.isPending ? void 0 : o.job, c = o.running || o.start.isPending, l = a.running || a.start.isPending, u = !!o.job && !!a.job, d = u && n?.readOnly === !1, f = s?.status === "complete" || s?.status === "failed", p = X(c ? "cleanup:resourceSync.scanning" : f ? "cleanup:resourceSync.scanAgain" : "cleanup:resourceSync.checkFiles"), g = (e) => void Le({
		holdToConfirm: !0,
		title: An,
		body: De(e),
		confirmLabel: An,
		danger: !0,
		onConfirm: () => a.start.mutateAsync(e.scan_id || "")
	}), _ = o.start.isPending || o.start.isError ? null : a.outcome, v = (e) => {
		let t = Oe(e).left > 0;
		return /* @__PURE__ */ (0, $.jsx)(j, {
			tone: t ? "warning" : "success",
			title: X(t ? "cleanup:shared.partiallyCompleted" : "cleanup:resourceSync.cleanupResult"),
			children: Ae(e, K)
		});
	}, y = null, b = null;
	if (_?.status === "failed") b = /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "error",
		title: X("cleanup:resourceSync.cleanupIncomplete"),
		action: /* @__PURE__ */ (0, $.jsx)(i, {
			href: "/tasks",
			size: "small",
			variant: "secondary",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				"data-copy-key": "shell.routeTitle.tasks",
				children: X("shell:routeTitle.tasks")
			})
		}),
		children: q(_, "error") || X("cleanup:shared.checkTaskLogFiles")
	});
	else if (_) b = v(_);
	else if (a.running) y = /* @__PURE__ */ (0, $.jsx)(H, {
		embedded: !0,
		kind: U("resource-apply"),
		label: q(a.job) || X("cleanup:resourceSync.applying")
	});
	else if (o.start.isError) b = /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "error",
		title: X("cleanup:resourceSync.scanFailed"),
		children: G(o.start.error)
	});
	else if (o.query.isError && s) b = /* @__PURE__ */ (0, $.jsx)(z, {
		titleKey: "cleanup:resourceSync.scanStatusUnavailable",
		query: o.query,
		className: jn
	});
	else if (s?.status === "running") {
		let t = jt(s);
		y = /* @__PURE__ */ (0, $.jsx)(H, {
			embedded: !0,
			kind: U("resource-scan"),
			label: t,
			labelContent: s.total_sources ? /* @__PURE__ */ (0, $.jsx)(e, { value: t }) : t,
			value: s.completed_sources,
			total: s.total_sources
		}), s.sources?.length && (b = /* @__PURE__ */ (0, $.jsx)(Pn, {
			scan: s,
			partial: !0
		}));
	} else if (s?.status === "failed") b = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [s.sources?.length ? /* @__PURE__ */ (0, $.jsx)(Pn, {
		scan: s,
		partial: !0
	}) : null, /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "error",
		title: X("cleanup:resourceSync.scanFailed"),
		children: q(s, "error") || X("cleanup:resourceSync.backgroundScanFailed")
	})] });
	else if (s?.status === "complete" && s.applied) b = a.job?.status === "complete" ? v(a.job) : /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "neutral",
		title: X("cleanup:resourceSync.cleanupResult"),
		children: X("cleanup:resourceSync.alreadyCleaned")
	});
	else if (s?.status === "complete") {
		let e = ut(s);
		b = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Pn, { scan: s }), e ? /* @__PURE__ */ (0, $.jsx)(j, {
			tone: "neutral",
			title: X("cleanup:resourceSync.toClean"),
			action: /* @__PURE__ */ (0, $.jsx)(r, {
				variant: "secondary",
				disabled: !d,
				...W(l),
				onClick: () => {
					d && g(s);
				},
				children: l ? X("cleanup:resourceSync.applyingButton") : An
			}),
			children: ke(s)
		}) : /* @__PURE__ */ (0, $.jsx)("p", {
			className: "mr-auto text-body-regular text-notification-success-foreground",
			children: X("cleanup:resourceSync.nothingToClean")
		})] });
	}
	return a.start.isError && !_ && (b = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [b, /* @__PURE__ */ (0, $.jsx)(j, {
		tone: "error",
		title: X("cleanup:resourceSync.cleanupFailed"),
		children: G(a.start.error)
	})] })), /* @__PURE__ */ (0, $.jsxs)("section", {
		id: "resource-sync",
		"aria-labelledby": "resource-sync-title",
		className: "flex scroll-mt-20 flex-col gap-4",
		children: [
			n?.readOnly ? /* @__PURE__ */ (0, $.jsx)(j, {
				tone: "warning",
				action: n.writerUrl ? /* @__PURE__ */ (0, $.jsx)(i, {
					variant: "secondary",
					size: "small",
					href: n.writerUrl,
					children: /* @__PURE__ */ (0, $.jsx)("span", {
						"data-copy-key": "cleanup.resourceSync.goToPrimary",
						children: X("cleanup:resourceSync.goToPrimary")
					})
				}) : void 0,
				children: n.readOnlyMessage
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(m, {
				layout: "split",
				labelledBy: "resource-sync-title",
				footer: /* @__PURE__ */ (0, $.jsx)(r, {
					"data-resource-scan": !0,
					leadingIcon: f && !c ? kn : On,
					disabled: !u,
					...W(c),
					onClick: () => {
						u && !c && o.start.mutate();
					},
					children: p
				}),
				children: [
					/* @__PURE__ */ (0, $.jsx)(h, {
						id: "resource-sync-title",
						gap: "small",
						children: X("cleanup:tools.resourceSync")
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "max-w-190 text-body-2-regular leading-5 text-text-secondary",
						children: pe
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						"aria-live": "polite",
						className: "mt-4 flex flex-col gap-2 empty:hidden",
						children: [o.query.isPending || a.query.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
							role: "status",
							"aria-label": X("cleanup:resourceSync.statusLoading"),
							"data-skeleton": "",
							className: "skeleton-sheen h-6 rounded-md"
						}) : null, y]
					})
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				"aria-live": "polite",
				className: "flex flex-col gap-4 empty:hidden",
				children: [
					!o.job && o.query.isError ? /* @__PURE__ */ (0, $.jsx)(z, {
						titleKey: "cleanup:resourceSync.scanStatusUnavailable",
						query: o.query,
						className: jn
					}) : null,
					a.query.isError ? /* @__PURE__ */ (0, $.jsx)(z, {
						titleKey: "cleanup:resourceSync.applyStatusUnavailable",
						query: a.query,
						className: jn
					}) : null,
					b
				]
			})
		]
	});
}
// src/react/data-cleanup/data-cleanup-tool-page.tsx
function In({ toast: e, writeAccess: t }) {
	let n = Z({
		queryKey: ne,
		queryFn: ({ signal: e }) => $e(e)
	});
	return n.isError ? /* @__PURE__ */ (0, $.jsx)(z, {
		titleKey: "cleanup:resourceSync.storageLoadFailed",
		query: n
	}) : n.isPending ? /* @__PURE__ */ (0, $.jsx)("p", {
		role: "status",
		children: X("cleanup:resourceSync.storageLoading")
	}) : dt(n.data) ? /* @__PURE__ */ (0, $.jsx)(Fn, {
		toast: e,
		writeAccess: t
	}) : /* @__PURE__ */ (0, $.jsxs)(m, {
		layout: "stack",
		label: X("cleanup:tools.resourceSync"),
		children: [
			/* @__PURE__ */ (0, $.jsx)(h, { children: X("cleanup:tools.resourceSync") }),
			/* @__PURE__ */ (0, $.jsx)("p", {
				className: "text-body-regular text-text-secondary",
				children: X("cleanup:resourceSync.noDirectories")
			}),
			/* @__PURE__ */ (0, $.jsx)("a", {
				href: "/settings/library",
				className: "text-body-medium text-accent-600 underline",
				children: X("cleanup:resourceSync.setUpLibrary")
			})
		]
	});
}
function Ln({ tool: e, toast: t, failure: n, writeAccess: r }) {
	let i = (e) => t(e), a;
	switch (e) {
		case "organize":
			a = /* @__PURE__ */ (0, $.jsx)(gn, {
				toast: i,
				failure: n
			});
			break;
		case "resource-sync":
			a = /* @__PURE__ */ (0, $.jsx)(In, {
				toast: t,
				writeAccess: r
			});
			break;
		case "orphan-records":
			a = /* @__PURE__ */ (0, $.jsx)(wn, { toast: i });
			break;
		case "media-repair":
			a = /* @__PURE__ */ (0, $.jsx)(tn, { toast: i });
			break;
		case "links":
			a = /* @__PURE__ */ (0, $.jsx)(dn, {});
			break;
		case "batch-delete": a = /* @__PURE__ */ (0, $.jsx)(Dn, { toast: i });
	}
	return /* @__PURE__ */ (0, $.jsx)(Kt, { children: a });
}
// src/react/data-cleanup/data-cleanup-page.tsx
function Rn(e, t) {
	return e.data === void 0 ? e.isError ? {
		figure: X("cleanup:overview.loadFailed"),
		state: "error"
	} : {
		figure: X("cleanup:overview.loading"),
		state: "loading"
	} : t(e.data);
}
function zn({ section: e, label: t, icon: n, value: r, open: i }) {
	return /* @__PURE__ */ (0, $.jsx)("button", {
		type: "button",
		className: yt({ interactive: !0 }),
		"data-cleanup-go": e,
		"data-entry-state": r.state,
		"aria-busy": r.state === "loading" || void 0,
		onClick: () => i(e),
		children: /* @__PURE__ */ (0, $.jsx)(L, {
			label: t,
			icon: n,
			figure: r.figure,
			meta: r.meta
		})
	});
}
function Bn({ tool: e, navigate: t }) {
	let n = Y(e.icon);
	return /* @__PURE__ */ (0, $.jsx)(Qt, {
		label: e.title,
		icon: n,
		summary: e.description,
		attributes: { "data-cleanup-tool": e.key },
		onOpen: () => t(e.path + location.search)
	});
}
var Vn = Y("square-check-big"), Hn = Y("sparkles"), Un = Y("file-stack"), Wn = Y("file-archive"), Gn = Y("trash"), Kn = () => {
	for (let e of [
		V,
		R,
		f,
		x
	]) J.invalidateQueries({
		queryKey: e,
		exact: !0
	});
};
function qn({ toast: e, open: t, navigate: n }) {
	let r = Z({
		queryKey: V,
		queryFn: ({ signal: e }) => st(e)
	}), i = Z({
		queryKey: R,
		queryFn: ({ signal: e }) => rt(e)
	}), a = Z({
		queryKey: f,
		queryFn: ({ signal: e }) => qe(e)
	}), l = Z({
		queryKey: x,
		queryFn: ({ signal: e }) => Je(e)
	}), u = Z({
		queryKey: Ce,
		queryFn: ({ signal: e }) => ct(e)
	});
	return (0, Q.useEffect)(() => {
		let e = s[location.hash];
		e && _t.replace(e + location.search);
	}, []), /* @__PURE__ */ (0, $.jsxs)(Kt, { children: [
		/* @__PURE__ */ (0, $.jsxs)("section", {
			"aria-labelledby": "cleanup-pending",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(ge, {
				id: "cleanup-pending",
				children: X("cleanup:overview.needsAttention")
			}), /* @__PURE__ */ (0, $.jsxs)("div", {
				className: oe,
				children: [
					/* @__PURE__ */ (0, $.jsx)(zn, {
						section: "review",
						label: X("cleanup:overview.review"),
						icon: Vn,
						open: t,
						value: Rn(r, kt)
					}),
					/* @__PURE__ */ (0, $.jsx)(zn, {
						section: "duplicates",
						label: X("cleanup:overview.duplicates"),
						icon: Un,
						open: t,
						value: Rn(a, (e) => Number(e.total || 0) ? {
							figure: X("cleanup:overview.duplicateGroups", {
								count: Number(e.total),
								files: Number(e.files || 0).toLocaleString()
							}),
							meta: X("cleanup:overview.reclaimable", { size: K(e.reclaimable || 0) })
						} : { figure: X("cleanup:overview.noDuplicates") })
					}),
					/* @__PURE__ */ (0, $.jsx)(zn, {
						section: "ads",
						label: X("cleanup:overview.junkFiles"),
						icon: Wn,
						open: t,
						value: Rn(l, (e) => ({
							figure: X("cleanup:overview.junkUndecided", { count: Number(e.pending_total || 0) }),
							meta: ft(e)
						}))
					}),
					/* @__PURE__ */ (0, $.jsx)(zn, {
						section: "quality",
						label: X("cleanup:overview.hdUpgrades"),
						icon: Hn,
						open: t,
						value: Rn(i, (e) => ({ figure: X("cleanup:overview.upgradesPending", { count: Number(e.total || 0) }) }))
					}),
					/* @__PURE__ */ (0, $.jsx)(zn, {
						section: "trash",
						label: X("cleanup:overview.trash"),
						icon: Gn,
						open: t,
						value: Rn(u, (e) => ({
							figure: X("cleanup:overview.trashCount", { count: Number(e.total || 0) }),
							meta: e.total ? X("cleanup:overview.trashSize", { size: K(e.bytes || 0) }) : X("cleanup:overview.trashEmptyHint")
						}))
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, $.jsx)("div", {
			id: "libraryProcessing",
			className: "scroll-mt-20",
			children: /* @__PURE__ */ (0, $.jsx)(O, {
				toast: (t) => e(t),
				onComplete: Kn
			})
		}),
		/* @__PURE__ */ (0, $.jsxs)("section", {
			"aria-labelledby": "cleanup-maintenance",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(ge, {
				id: "cleanup-maintenance",
				children: X("cleanup:overview.maintenanceSection")
			}), /* @__PURE__ */ (0, $.jsx)("div", {
				className: o,
				children: c.filter((e) => e.key !== "batch-delete").map((e) => /* @__PURE__ */ (0, $.jsx)(Bn, {
					tool: e,
					navigate: n
				}, e.key))
			})]
		}),
		/* @__PURE__ */ (0, $.jsxs)("section", {
			"aria-labelledby": "cleanup-deletion",
			className: "flex flex-col gap-4",
			children: [/* @__PURE__ */ (0, $.jsx)(ge, {
				id: "cleanup-deletion",
				children: X("cleanup:overview.deletionSection")
			}), /* @__PURE__ */ (0, $.jsx)("div", {
				className: o,
				children: c.filter((e) => e.key === "batch-delete").map((e) => /* @__PURE__ */ (0, $.jsx)(Bn, {
					tool: e,
					navigate: n
				}, e.key))
			})]
		})
	] });
}
export { qn as DataCleanupPage, Ln as DataCleanupToolPage };

//# debugId=86ab1da1-f5f8-4322-9818-ddc5e1277dce