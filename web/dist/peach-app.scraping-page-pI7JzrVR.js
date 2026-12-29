(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "0f1cd2ca-0fc2-426d-9dd4-a77449633a87", e._sentryDebugIdIdentifier = "sentry-dbid-0f1cd2ca-0fc2-426d-9dd4-a77449633a87");
	} catch {}
})();
import { $fe21c36db05242bb$export$d7b12c4107be0d61 as e, AMANE_BRIDGE_CHECK_URL as t, AMANE_BRIDGE_KEY as n, AMANE_BRIDGE_REBUILD_URL as r, Button as i, CHECK_ALL_KEY as a, COVER_JOB_KEY as o, CUSTOM_SOURCES_KEY as s, CUSTOM_SOURCES_URL as c, Checkbox as l, Disclosure as u, ErrorText as d, ExternalLink as f, Fact as p, FactList as m, FieldLabel as h, Footer as g, Help as _, Input as v, IssueRow as y, JAVDB_BROWSER_LOGIN_URL as b, LinkButton as ee, Note as x, QueryErrorNote as te, Rows as ne, SCRAPING_CHECK_ALL_URL as S, SCRAPING_CHECK_URL as re, SCRAPING_COVER_URL as C, SCRAPING_KEY as w, SCRAPING_SETTINGS_URL as ie, SEGMENT as ae, SEGMENTED_TRACK as oe, Section as T, SegmentedRadioGroup as se, Select$1 as ce, SelectField as E, SelectItem$1 as le, SettingsCard as ue, SettingsRow as de, SiteMark as D, Stack as O, StatusLabel as k, TaskProgress as A, __toESM as fe, activityKind as j, apiGet as M, apiSend as N, busyProps as P, checkText as pe, codedText as F, composingKey as I, confirmModal as L, errorMessage as R, esc as z, fetchAmaneBridge as B, fetchCheckAllJob as V, fetchCoverJob as H, fetchCustomSources as me, fetchSources as U, i2 as he, interfaceLanguage as ge, jobText as W, joinList as _e, momentText as G, partsLabel as K, queryClient as q, require_jsx_runtime as J, require_react as ve, serverLabel as Y, spinnerHtml as ye, t as X, useAction as be, useMutation as Z, useQuery as xe } from "./peach-app.js";
import { useBackgroundJob as Se } from "./peach-app.background-job-21Spu89y.js";
import { ActionSpinner as Ce } from "./peach-app.action-spinner-DMcPV-3U.js";
import { ConnectionStatus as we } from "./peach-app.connection-status-BrXhLGSm.js";
import { Page as Te } from "./peach-app.page-QAncjzM1.js";
import { SectionToc as Ee } from "./peach-app.section-toc-fA1XeL5W.js";
import { CodeBlock as De } from "./peach-app.code-block-xC__8-Lk.js";
// src/react/components/source-browser-login.tsx
var Q = /* @__PURE__ */ fe(ve(), 1), $ = J();
function Oe(e) {
	return `/api/source-browser-login/${encodeURIComponent(e)}`;
}
function ke(e, t, n) {
	let r = ["source-browser-login", e], i = xe({
		queryKey: r,
		queryFn: ({ signal: t }) => M(e, t),
		enabled: t,
		staleTime: 0,
		refetchInterval: (e) => e.state.data?.state === "waiting" && 2e3
	}), a = Z({
		mutationFn: (t) => N(t ? `${e}/cancel` : e, {}),
		onSuccess: async (e) => {
			await q.cancelQueries({
				queryKey: r,
				exact: !0
			}), q.setQueryData(r, e);
		}
	}), o = t ? i.data : void 0, s = o?.state === "waiting";
	return (0, Q.useEffect)(() => {
		if (o?.state === "done") for (let e of n) q.invalidateQueries({
			queryKey: e,
			exact: !0
		});
	}, [o?.state, n]), {
		data: o,
		waiting: s,
		busy: a.isPending || s,
		pending: a.isPending,
		error: a.error ? R(a.error) : "",
		send: a.mutate
	};
}
function Ae({ login: e, disabled: t, onStart: n }) {
	return e.data?.available ? e.waiting ? /* @__PURE__ */ (0, $.jsx)(i, {
		type: "button",
		variant: "secondary",
		...P(e.pending),
		onClick: () => {
			e.pending || e.send(!0);
		},
		children: X("settings:shared.cancel")
	}) : /* @__PURE__ */ (0, $.jsx)(i, {
		type: "button",
		variant: "secondary",
		...P(e.pending || !!t),
		onClick: () => {
			e.pending || t || (n?.(), e.send(!1));
		},
		children: X("manage:sourceSettings.browserSignIn")
	}) : null;
}
function je({ login: e, saved: t }) {
	let n = e.data;
	if (!n || n.state === "idle" || n.state === "done" && !t) return null;
	let r = n.state === "done" ? "success" : n.state === "waiting" ? "info" : n.state === "failed" || n.state === "timeout" ? "warning" : "neutral";
	return /* @__PURE__ */ (0, $.jsx)(x, {
		tone: r,
		children: W(n)
	});
}
// src/react/scraping/custom-sources.tsx
var Me = [
	["code", X("manage:shared.code")],
	["title", X("manage:shared.title")],
	["studio", X("manage:customSources.fieldStudio")],
	["series", X("manage:shared.series")],
	["release_date", X("manage:shared.releaseDate")],
	["performers", X("manage:customSources.fieldPerformers")],
	["tags", X("manage:customSources.fieldTags")]
], Ne = [
	["censored", X("manage:customSources.typeCensored")],
	["amateur", X("manage:customSources.typeAmateur")],
	["uncensored", X("manage:shared.uncensored")],
	["fc2", "FC2"],
	["kmib", X("manage:customSources.typeKoreanMib")],
	["other", X("manage:shared.other")],
	["unsure", X("manage:customSources.typeUnverifiedCode")],
	["unknown", X("manage:shared.unknown")]
], Pe = () => ({
	name: "",
	endpoint: "",
	enabled: !1,
	fields: {
		code: "id",
		title: "title"
	},
	content_types: ["censored"]
});
function Fe({ receipt: e }) {
	let [t, n] = (0, Q.useState)(null), r = xe({
		queryKey: s,
		queryFn: ({ signal: e }) => me(e)
	}), a = be(), o = (e) => q.setQueryData(s, e), l = !!(r.isPending || r.error || r.data?.items.length || a.error), u = /* @__PURE__ */ (0, $.jsx)(i, {
		variant: "secondary",
		onClick: () => n(Pe()),
		children: X("manage:customSources.addSource")
	});
	return /* @__PURE__ */ (0, $.jsxs)(T, {
		id: "custom-sources",
		title: X("manage:customSources.title"),
		children: [
			l ? /* @__PURE__ */ (0, $.jsxs)(O, { children: [
				r.isPending ? /* @__PURE__ */ (0, $.jsxs)("div", {
					role: "status",
					"data-skeleton": "",
					"aria-label": X("manage:customSources.loading"),
					className: "flex min-h-9 items-center gap-3",
					"aria-busy": "true",
					children: [/* @__PURE__ */ (0, $.jsx)("span", {
						className: "skeleton-sheen h-3.5 w-1/3 rounded-sm",
						"aria-hidden": "true"
					}), /* @__PURE__ */ (0, $.jsx)("span", {
						className: "skeleton-sheen ml-auto h-8 w-24 rounded-lg",
						"aria-hidden": "true"
					})]
				}) : null,
				r.error ? /* @__PURE__ */ (0, $.jsx)(te, {
					titleKey: "manage:customSources.loadFailed",
					query: r
				}) : null,
				r.data?.items.map((t) => /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "min-w-0 flex-1",
							children: t.name
						}),
						/* @__PURE__ */ (0, $.jsx)(k, {
							tone: t.enabled ? "success" : "neutral",
							children: t.enabled ? X("manage:customSources.enabled") : X("manage:customSources.disabled")
						}),
						/* @__PURE__ */ (0, $.jsx)(i, {
							variant: "secondary",
							onClick: () => n(t),
							children: X("manage:shared.edit")
						}),
						/* @__PURE__ */ (0, $.jsx)(i, {
							variant: "secondary",
							...P(a.busy === t.id),
							onClick: () => void a.run(t.id, (e) => N(c, {
								...t,
								enabled: !t.enabled
							}, "POST", e), (n) => {
								o(n), e(t.enabled ? X("manage:customSources.sourceDisabled") : X("manage:customSources.sourceEnabled"));
							}),
							children: t.enabled ? X("manage:customSources.disable") : X("manage:customSources.enable")
						}),
						/* @__PURE__ */ (0, $.jsx)(i, {
							variant: "secondary",
							onClick: () => L({
								title: X("manage:customSources.deleteTitle"),
								body: X("manage:customSources.deleteBody", { name: z(t.name) }),
								confirmLabel: X("manage:customSources.deleteConfirm"),
								danger: !0,
								holdToConfirm: !0,
								onConfirm: async () => {
									o(await N(c, {
										action: "delete",
										id: t.id
									})), n(null), e(X("manage:customSources.deleted"));
								}
							}),
							children: X("manage:shared.delete")
						})
					]
				}, t.id)),
				a.error ? /* @__PURE__ */ (0, $.jsx)(d, { children: a.error }) : null
			] }) : null,
			t ? null : l ? /* @__PURE__ */ (0, $.jsx)(g, { children: u }) : /* @__PURE__ */ (0, $.jsx)(O, { children: /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex justify-end",
				children: u
			}) }),
			t ? /* @__PURE__ */ (0, $.jsx)(Ie, {
				initial: t,
				cancel: () => n(null),
				saved: (t) => {
					o(t), n(null), e(X("manage:customSources.saved"));
				}
			}, t.id || "new") : null
		]
	});
}
function Ie({ initial: e, cancel: t, saved: n }) {
	let [r, a] = (0, Q.useState)(e), [o, s] = (0, Q.useState)(""), [u, f] = (0, Q.useState)(""), p = (0, Q.useRef)(0), m = be(), y = (e) => {
		p.current++, a((t) => ({
			...t,
			...e
		})), f("");
	};
	return /* @__PURE__ */ (0, $.jsxs)("form", {
		"aria-label": X("manage:customSources.formLabel"),
		"aria-busy": m.busy === "preview",
		onSubmit: (e) => {
			e.preventDefault(), m.run("save", (e) => N(c, r, "POST", e), n);
		},
		children: [/* @__PURE__ */ (0, $.jsxs)(O, { children: [
			/* @__PURE__ */ (0, $.jsx)(v, {
				label: X("manage:customSources.name"),
				value: r.name,
				maxLength: 80,
				onChange: (e) => y({ name: e })
			}),
			/* @__PURE__ */ (0, $.jsx)(v, {
				label: X("manage:customSources.endpoint"),
				value: r.endpoint,
				maxLength: 2048,
				placeholder: "https://example.com/api/movies/{code}",
				onChange: (e) => y({ endpoint: e })
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(h, { children: X("manage:customSources.network") }), /* @__PURE__ */ (0, $.jsx)(E, {
					id: "custom-source-network",
					label: X("manage:customSources.network"),
					epoch: 0,
					value: r.network || "direct",
					options: [["direct", X("manage:processingTraffic.connectionDirect")], ["peach_proxy", X("manage:customSources.peachProxy")]],
					onPick: (e) => y({ network: e })
				})]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(h, { children: X("manage:customSources.codeFormat") }), /* @__PURE__ */ (0, $.jsx)(E, {
					id: "custom-source-code-format",
					label: X("manage:customSources.codeFormat"),
					epoch: 0,
					value: r.code_format || "original",
					options: [
						["original", X("manage:customSources.codeAsIs")],
						["lowercase", X("manage:customSources.codeLowercase")],
						["compact", X("manage:customSources.codeNoHyphens")],
						["underscore", X("manage:customSources.codeUnderscores")]
					],
					onPick: (e) => y({ code_format: e })
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(_, { children: X("manage:customSources.help") }),
			Me.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(v, {
				label: X("manage:customSources.fieldPath", { field: t }),
				value: r.fields[e] || "",
				onChange: (t) => {
					let n = { ...r.fields };
					t ? n[e] = t : delete n[e], y({ fields: n });
				}
			}, e)),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex flex-wrap gap-3",
				role: "group",
				"aria-label": X("manage:customSources.contentTypes"),
				children: Ne.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(l, {
					isSelected: r.content_types.includes(e),
					onChange: (t) => y({ content_types: t ? [...r.content_types, e] : r.content_types.filter((t) => t !== e) }),
					children: t
				}, e))
			}),
			/* @__PURE__ */ (0, $.jsx)(l, {
				isSelected: r.enabled,
				onChange: (e) => y({ enabled: e }),
				children: X("manage:customSources.enableSource")
			}),
			/* @__PURE__ */ (0, $.jsx)(v, {
				label: X("manage:customSources.testCode"),
				value: o,
				onChange: (e) => {
					p.current++, s(e), f("");
				},
				onKeyDown: (e) => {
					if (e.key !== "Enter" || I(e.nativeEvent)) return;
					e.preventDefault();
					let t = p.current;
					m.run("preview", (e) => N(c, {
						...r,
						code: o,
						action: "preview"
					}, "POST", e), (e) => {
						t === p.current && f(JSON.stringify(e.record, null, 2));
					}, (e) => {
						t === p.current && m.setError(R(e));
					});
				}
			}),
			m.busy === "preview" ? /* @__PURE__ */ (0, $.jsxs)(_, {
				role: "status",
				children: [/* @__PURE__ */ (0, $.jsx)("span", { dangerouslySetInnerHTML: { __html: ye(X("manage:customSources.testing")) } }), X("manage:customSources.testing")]
			}) : null,
			u ? /* @__PURE__ */ (0, $.jsx)(De, {
				code: u,
				language: "json",
				label: X("manage:customSources.response")
			}) : null,
			m.error ? /* @__PURE__ */ (0, $.jsx)(d, { children: m.error }) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(g, { children: [/* @__PURE__ */ (0, $.jsx)(i, {
			variant: "secondary",
			type: "button",
			onClick: t,
			children: X("manage:shared.cancel")
		}), /* @__PURE__ */ (0, $.jsx)(i, {
			type: "submit",
			...P(m.busy === "save"),
			children: X("manage:customSources.saveSource")
		})] })]
	});
}
// src/react/scraping/scraping-page.tsx
var Le = [["peach", X("manage:customSources.peachProxy")], ["direct", X("manage:sourceSettings.direct")]];
function Re(e) {
	return Le.some(([t]) => t === e) || !e ? [...Le] : [...Le, [e, e]];
}
function ze(e) {
	try {
		return new URL(e).host || e;
	} catch {
		return e;
	}
}
var Be = [["paste", X("manage:sourceSettings.pasteCookie")], ["file", X("manage:sourceSettings.uploadFile")]], Ve = [w];
function He() {
	return /* @__PURE__ */ (0, $.jsx)(D, { source: "github" });
}
function Ue({ source: t, toast: n, open: r, onOpenChange: a }) {
	let o = t.source === "javdb", s = o || t.browser_login === !0, [c, l] = (0, Q.useState)(t.network), [p, m] = (0, Q.useState)(""), [_, y] = (0, Q.useState)(""), [te, S] = (0, Q.useState)(""), [C, T] = (0, Q.useState)(Be[0][0]), [E, A] = (0, Q.useState)(""), [fe, j] = (0, Q.useState)(""), M = (0, Q.useRef)(null);
	function I() {
		m(""), y(""), S(""), A(""), j(""), M.current && (M.current.value = "");
	}
	let L = Z({
		mutationFn: (e) => N(ie, {
			source: t.source,
			network: c,
			cookie: p,
			cookies_text: te,
			revoke: e,
			..._ ? { api_key: _ } : {}
		}),
		onSuccess: (e, r) => {
			q.setQueryData(w, (t) => t && {
				...t,
				sources: t.sources.map((t) => t.source === e.saved.source ? e.saved : t)
			}), I(), n(X(r ? t.accepts_api_key ? "manage:sourceSettings.apiKeyRemoved" : "manage:sourceSettings.cookieRevoked" : "manage:sourceSettings.saved"));
		}
	}), z = Z({ mutationFn: () => N(re, {
		source: t.source,
		lookup: !0
	}) }), B = Z({ mutationFn: () => N(re, {
		source: t.source,
		verify_session: !0
	}) }), V = ke(o ? b : Oe(t.source), s && r, Ve), H = L.isPending || z.isPending || B.isPending || V.busy, me = (e) => {
		e.preventDefault(), H || (z.reset(), B.reset(), L.mutate(!1));
	}, U = () => {
		H || (z.reset(), B.reset(), L.mutate(!0));
	}, W = () => {
		H || (L.reset(), z.mutate());
	};
	async function _e(e) {
		let t = e.currentTarget, n = t.files?.[0];
		if (S(""), j(""), !n) A("");
		else if (n.size > 262144) t.value = "", A(""), j(X("manage:sourceSettings.cookieTooLarge"));
		else try {
			let e = await n.text();
			S(e), A(n.name);
		} catch {
			j(X("manage:sourceSettings.cookieFileUnread"));
		}
	}
	let G = fe || (L.error ? R(L.error) : "") || (z.error ? R(z.error) : "") || (B.error ? R(B.error) : "") || V.error, K = z.data?.results ?? [], J = B.data?.results[0], ve = c === "peach" || t.accepts_cookie || t.accepts_api_key || t.browser || !!G || K.length > 0, Y = F(t, "label"), ye = /* @__PURE__ */ (0, $.jsxs)("form", {
		"aria-label": Y,
		noValidate: !0,
		onSubmit: me,
		className: "min-w-0 wrap-anywhere",
		children: [
			t.login ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex pb-2 pr-3",
				children: /* @__PURE__ */ (0, $.jsx)(f, {
					href: o ? new URL("/login", t.login).href : t.login,
					children: o ? X("manage:sourceSettings.javdbSignIn") : ze(t.login)
				})
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(ne, { children: /* @__PURE__ */ (0, $.jsx)(de, {
				label: X("manage:sourceSettings.connectionMode"),
				children: /* @__PURE__ */ (0, $.jsx)(ce, {
					"aria-label": X("manage:sourceSettings.connectionMode"),
					className: "w-44 min-w-0",
					selectedKey: c,
					onSelectionChange: (e) => {
						e !== null && l(String(e));
					},
					children: Re(c).map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(le, {
						id: e,
						children: t
					}, e))
				})
			}) }),
			t.cooldown_until && t.cooldown_until > Date.now() / 1e3 ? /* @__PURE__ */ (0, $.jsx)(x, {
				tone: "warning",
				children: /* @__PURE__ */ (0, $.jsxs)("span", {
					className: "inline-flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(k, {
						tone: "warning",
						children: X("manage:sourceSettings.coolingDown")
					}), /* @__PURE__ */ (0, $.jsx)("span", { children: X("manage:sourceSettings.retryAfter", { time: (/* @__PURE__ */ new Date(t.cooldown_until * 1e3)).toLocaleString(ge) }) })]
				})
			}) : null,
			ve ? /* @__PURE__ */ (0, $.jsxs)(O, {
				divided: !0,
				children: [
					c === "peach" ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "self-start",
						children: /* @__PURE__ */ (0, $.jsx)(ee, {
							href: "/settings/network#peachProxy",
							size: "small",
							trailingIcon: he,
							children: X("manage:sourceSettings.setUpProxy")
						})
					}) : null,
					t.browser ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: X("manage:sourceSettings.browserVerification")
					}) : null,
					t.accepts_api_key ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "self-start",
							children: /* @__PURE__ */ (0, $.jsx)(k, {
								tone: t.api_key_saved ? "success" : "neutral",
								children: X(t.api_key_saved ? "manage:sourceSettings.apiKeySaved" : "manage:sourceSettings.apiKeyNotSet")
							})
						}),
						/* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							"data-copy-key": `source-settings.${t.source}.hint`,
							children: X(t.source === "theporndb" ? "manage:sourceSettings.thePornDbHint" : "manage:sourceSettings.stashDbHint")
						}),
						/* @__PURE__ */ (0, $.jsx)(v, {
							type: "password",
							label: X("manage:sourceSettings.apiKey"),
							autoComplete: "off",
							value: _,
							onChange: y
						})
					] }) : null,
					t.accepts_cookie && !t.browser ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
						/* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex flex-col gap-2",
							children: [
								/* @__PURE__ */ (0, $.jsx)("span", {
									className: "self-start",
									children: /* @__PURE__ */ (0, $.jsx)(k, {
										tone: t.cookie_saved ? "success" : "neutral",
										children: t.cookie_saved ? X("manage:sourceSettings.cookieSaved") : X("manage:sourceSettings.cookieNotSet")
									})
								}),
								/* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-body-2-regular text-text-secondary",
									children: X(o ? "manage:sourceSettings.javdbSessionHint" : t.cookie_saved ? "manage:sourceSettings.signInUnverified" : "manage:sourceSettings.provideCookieHint")
								}),
								s ? /* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)(Ae, {
										login: V,
										disabled: H,
										onStart: B.reset
									}), o ? /* @__PURE__ */ (0, $.jsx)(i, {
										variant: "secondary",
										...P(H),
										onClick: () => {
											H || (L.reset(), B.mutate());
										},
										children: X("manage:sourceSettings.testJavdbSession")
									}) : null]
								}) : null,
								/* @__PURE__ */ (0, $.jsx)(je, {
									login: V,
									saved: t.cookie_saved
								}),
								J ? /* @__PURE__ */ (0, $.jsx)(x, {
									tone: J.ok ? "success" : J.kind === "unchecked" ? "neutral" : "warning",
									children: pe(J, Y)
								}) : null
							]
						}),
						/* @__PURE__ */ (0, $.jsx)(se, {
							"aria-label": X("manage:sourceSettings.cookieMethod"),
							value: C,
							onChange: (e) => {
								T(e), I();
							},
							className: oe,
							children: Be.map(([t, n]) => /* @__PURE__ */ (0, $.jsx)(e, {
								value: t,
								className: ae,
								children: n
							}, t))
						}),
						C === "paste" ? /* @__PURE__ */ (0, $.jsx)(v, {
							type: "password",
							label: "Cookie",
							autoComplete: "off",
							value: p,
							onChange: m
						}) : /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex flex-col gap-2",
							children: [
								/* @__PURE__ */ (0, $.jsx)(h, { children: X("manage:sourceSettings.cookieFileLabel") }),
								/* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-3",
									children: [/* @__PURE__ */ (0, $.jsx)(i, {
										variant: "secondary",
										onClick: () => M.current?.click(),
										children: X("manage:sourceSettings.chooseFile")
									}), /* @__PURE__ */ (0, $.jsx)("span", {
										className: "min-w-0 text-body-2-regular break-all text-text-secondary",
										children: E || X("manage:sourceSettings.noFileChosen")
									})]
								}),
								/* @__PURE__ */ (0, $.jsx)("input", {
									ref: M,
									type: "file",
									accept: ".txt",
									tabIndex: -1,
									"aria-hidden": !0,
									className: "hidden",
									onChange: (e) => {
										_e(e);
									}
								})
							]
						})
					] }) : null,
					G ? /* @__PURE__ */ (0, $.jsx)(d, { children: G }) : null,
					K.map((e) => {
						let n = e.kind === "unchecked" ? "neutral" : e.ok ? "success" : "error", r = e.target === "lookup" ? X(e.ok ? "manage:sourceSettings.sampleMatched" : "manage:sourceSettings.sampleFailed") : e.kind === "unchecked" ? X("manage:sourceSettings.unchecked") : e.ok ? X("manage:sourceSettings.reachable") : X("manage:sourceSettings.connectionFailed");
						return /* @__PURE__ */ (0, $.jsx)(x, {
							tone: n,
							children: /* @__PURE__ */ (0, $.jsxs)("span", {
								className: "flex flex-col items-start gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(we, {
									tone: n,
									children: r
								}), /* @__PURE__ */ (0, $.jsx)("span", { children: pe(e, F(t, "label")) })]
							})
						}, e.label);
					})
				]
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(g, { children: [
				t.api_key_saved ? /* @__PURE__ */ (0, $.jsx)(i, {
					variant: "secondary",
					onClick: U,
					...P(H),
					children: X("manage:sourceSettings.removeApiKey")
				}) : null,
				t.accepts_cookie && t.cookie_saved ? /* @__PURE__ */ (0, $.jsx)(i, {
					variant: "secondary",
					onClick: U,
					...P(H),
					children: X("manage:sourceSettings.revokeCookie")
				}) : null,
				/* @__PURE__ */ (0, $.jsx)(i, {
					variant: "secondary",
					onClick: W,
					...P(H),
					children: X("manage:sourceSettings.testConnection")
				}),
				/* @__PURE__ */ (0, $.jsx)(i, {
					type: "submit",
					...P(H),
					children: X("manage:shared.save")
				})
			] })
		]
	});
	return /* @__PURE__ */ (0, $.jsx)("div", {
		id: `source-${t.source}`,
		className: "[&_summary]:pr-3",
		children: /* @__PURE__ */ (0, $.jsx)(ue, { children: /* @__PURE__ */ (0, $.jsx)(u, {
			isOpen: r,
			onOpenChange: a,
			trailing: !0,
			contentClassName: "pt-0",
			summary: /* @__PURE__ */ (0, $.jsxs)("span", {
				className: "flex min-w-0 items-center gap-2 py-3 pr-2 text-body-medium text-text-primary",
				children: [/* @__PURE__ */ (0, $.jsx)(D, { source: t.source }), /* @__PURE__ */ (0, $.jsx)("span", { children: Y })]
			}),
			children: ye
		}) })
	});
}
var We = {
	ok: "success",
	auth: "warning",
	http: "error",
	cooldown: "warning",
	network: "error",
	skipped: "neutral"
}, Ge = [
	"ok",
	"auth",
	"cooldown",
	"http",
	"network",
	"skipped"
];
function Ke(e, t) {
	let n = F(e, "label");
	return t.target === "cdn" ? X("manage:connectionCheck.hdImages", { source: n }) : n;
}
function qe({ toast: e }) {
	let { job: t, running: n, start: r, query: o } = Se({
		queryKey: a,
		queryFn: ({ signal: e }) => V(e),
		start: (e) => N(S, { retry_failed: e }),
		onFinish: (t) => {
			q.invalidateQueries({
				queryKey: w,
				exact: !0
			}), t.status === "complete" && e(t.failed ? X("manage:connectionCheck.doneWithFailures", { count: t.failed }) : X("manage:connectionCheck.doneAllReachable"));
		}
	}), s = (e) => {
		e.preventDefault(), !o.data || n || r.isPending || r.mutate(!1);
	}, c = (t?.results ?? []).flatMap((e) => e.results.map((t) => ({
		source: e.source,
		name: Ke(e, t),
		check: t
	}))), l = (e, t) => /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "inline-flex min-w-0 items-center gap-1.5",
		children: [/* @__PURE__ */ (0, $.jsx)(D, { source: e }), t]
	}), d = c.filter(({ check: e }) => e.outcome === "ok"), f = c.some(({ check: e }) => e.outcome === "network" || e.outcome === "http" && e.reason !== "rate_limited"), h = c.filter(({ check: e }) => e.outcome !== "ok").sort((e, t) => Ge.indexOf(e.check.outcome) - Ge.indexOf(t.check.outcome)), v = r.error ? R(r.error) : o.error ? R(o.error) : t?.status === "failed" ? W(t, "error") || X("manage:connectionCheck.notFinished") : "", b = t?.status === "complete" && t.completed_at ? [G((/* @__PURE__ */ new Date(t.completed_at * 1e3)).toISOString()), t.elapsed_s === void 0 ? "" : X("manage:connectionCheck.elapsed", { seconds: t.elapsed_s.toFixed(1) })].filter(Boolean).join(" · ") : "";
	return /* @__PURE__ */ (0, $.jsxs)(T, {
		id: "check-all",
		title: X("manage:connectionCheck.title"),
		onSubmit: s,
		children: [/* @__PURE__ */ (0, $.jsxs)(O, { children: [
			o.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": X("manage:connectionCheck.loadingStatus"),
				"data-skeleton": "",
				className: "skeleton-sheen h-6 rounded-md"
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(_, { children: X("manage:connectionCheck.help") }),
			n ? /* @__PURE__ */ (0, $.jsx)(A, {
				embedded: !0,
				kind: "radar",
				value: t?.checked ?? 0,
				total: t?.total ?? 0,
				label: X("manage:connectionCheck.checkedCount", {
					checked: t?.checked ?? 0,
					count: t?.total ?? 0
				})
			}) : null,
			v ? /* @__PURE__ */ (0, $.jsx)(x, {
				tone: "error",
				children: v
			}) : null,
			c.length ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: Ge.map((e) => {
					let t = c.filter(({ check: t }) => t.outcome === e).length;
					return t ? /* @__PURE__ */ (0, $.jsxs)(k, {
						tone: We[e],
						children: [
							F(c.find(({ check: t }) => t.outcome === e)?.check, "outcome_label"),
							" ",
							t
						]
					}, e) : null;
				})
			}) : null,
			h.length ? /* @__PURE__ */ (0, $.jsx)("ul", {
				className: "flex min-w-0 flex-col",
				children: h.map(({ source: e, name: t, check: n }) => /* @__PURE__ */ (0, $.jsx)(y, {
					title: l(e, t),
					children: /* @__PURE__ */ (0, $.jsxs)("span", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, $.jsx)(k, {
								tone: We[n.outcome],
								children: F(n, "outcome_label")
							}),
							n.outcome === "auth" ? /* @__PURE__ */ (0, $.jsx)("a", {
								href: `#source-${e}`,
								className: "underline",
								children: X("manage:connectionCheck.openSource")
							}) : null,
							n.message ? /* @__PURE__ */ (0, $.jsx)("span", {
								className: "text-body-2-regular text-text-secondary",
								children: F(n, "message")
							}) : null
						]
					})
				}, t))
			}) : null,
			d.length ? /* @__PURE__ */ (0, $.jsx)(u, {
				summary: X("manage:connectionCheck.reachableCount", { count: d.length }),
				children: /* @__PURE__ */ (0, $.jsx)(m, { children: d.map(({ source: e, name: t, check: n }) => /* @__PURE__ */ (0, $.jsx)(p, {
					term: l(e, t),
					children: [n.width ? `${n.width} × ${n.height}` : "", n.elapsed_s === void 0 ? "" : X("manage:connectionCheck.seconds", { seconds: n.elapsed_s.toFixed(2) })].filter(Boolean).join(" · ")
				}, t)) })
			}) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(g, {
			status: b ? X("manage:connectionCheck.lastChecked", { time: b }) : void 0,
			children: [f ? /* @__PURE__ */ (0, $.jsx)(i, {
				variant: "secondary",
				disabled: n || r.isPending,
				onClick: () => r.mutate(!0),
				children: X("manage:connectionCheck.retryFailed")
			}) : null, /* @__PURE__ */ (0, $.jsx)(i, {
				type: "submit",
				disabled: !o.data,
				...P(n || r.isPending),
				children: X("manage:connectionCheck.checkAll")
			})]
		})]
	});
}
var Je = (e) => Y(e.result_code ?? "", e.result ?? "", e.result_params), Ye = (e) => K(e.error_parts, W(e, "error"));
function Xe({ toast: e }) {
	let [t, n] = (0, Q.useState)(""), { running: r, outcome: a, start: s, query: c } = Se({
		queryKey: o,
		queryFn: ({ signal: e }) => H(e),
		start: () => N(C, { code: t }),
		onFinish: (t) => {
			t.status === "complete" && e(Je(t) || X("manage:hdCover.fetched"));
		}
	}), l = (e) => {
		e.preventDefault(), c.data && !r && !s.isPending && t.trim() && s.mutate();
	}, u = s.isPending || s.isError ? null : a, d = s.error ? R(s.error) : c.error ? R(c.error) : u?.status === "failed" ? Ye(u) || X("manage:hdCover.notFound") : "";
	return /* @__PURE__ */ (0, $.jsx)(T, {
		id: "hd-cover",
		title: X("manage:hdCover.title"),
		onSubmit: l,
		children: /* @__PURE__ */ (0, $.jsxs)(O, { children: [
			c.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": X("manage:hdCover.loadingStatus"),
				"data-skeleton": "",
				className: "skeleton-sheen h-6 rounded-md"
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)("div", {
					className: "min-w-0 flex-1",
					children: /* @__PURE__ */ (0, $.jsx)(v, {
						"aria-label": X("manage:hdCover.codeLabel"),
						isRequired: !0,
						isDisabled: r,
						value: t,
						onChange: n,
						placeholder: X("manage:hdCover.codePlaceholder")
					})
				}), /* @__PURE__ */ (0, $.jsx)(i, {
					type: "submit",
					disabled: !c.data || !t.trim(),
					leadingIcon: s.isPending ? Ce : void 0,
					...P(r || s.isPending),
					children: X("manage:hdCover.fetchCover")
				})]
			}),
			r ? /* @__PURE__ */ (0, $.jsx)(A, {
				embedded: !0,
				kind: j("scraping-cover"),
				label: X("manage:hdCover.fetching")
			}) : null,
			d ? /* @__PURE__ */ (0, $.jsx)(x, {
				tone: "error",
				children: d
			}) : null,
			u?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(x, {
				tone: "success",
				children: Je(u) || X("manage:hdCover.fetched")
			}) : null
		] })
	});
}
function Ze({ toast: e }) {
	let { query: a, running: o, outcome: s, start: c } = Se({
		queryKey: n,
		queryFn: ({ signal: e }) => B(e),
		start: () => N(r, {}),
		jobOf: (e) => e.job,
		withJob: (e, t) => e && {
			...e,
			job: t
		},
		onFinish: (t) => {
			t.status === "complete" && e(F(t, "result") || X("manage:amaneRuntime.rebuilt"));
		}
	}), l = Z({ mutationFn: () => N(t, {}) }), d = a.data;
	if (!d) return a.error ? /* @__PURE__ */ (0, $.jsx)(T, {
		id: "amane",
		title: "amane",
		children: /* @__PURE__ */ (0, $.jsx)(O, { children: /* @__PURE__ */ (0, $.jsx)(x, {
			tone: "error",
			children: R(a.error)
		}) })
	}) : null;
	let h = o || c.isPending || l.isPending, v = c.isPending || c.isError ? null : s, y = c.error ? R(c.error) : l.error ? R(l.error) : v?.status === "failed" ? W(v, "error") || X("manage:amaneRuntime.rebuildNotFinished") : "";
	return /* @__PURE__ */ (0, $.jsxs)(T, {
		id: "amane",
		title: "amane",
		aside: /* @__PURE__ */ (0, $.jsx)(f, {
			href: d.repository,
			leadingIcon: He,
			children: d.repository
		}),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(m, { children: [
				/* @__PURE__ */ (0, $.jsx)(p, {
					term: X("manage:amaneRuntime.installedVersion"),
					children: d.installed_version || X("manage:amaneRuntime.notInstalled")
				}),
				/* @__PURE__ */ (0, $.jsx)(p, {
					term: X("manage:amaneRuntime.latestVersion"),
					children: l.data ? F(l.data, "latest") : X("manage:amaneRuntime.notChecked")
				}),
				/* @__PURE__ */ (0, $.jsx)(p, {
					term: X("manage:amaneRuntime.runtime"),
					children: d.installed ? X("manage:amaneRuntime.installed") : X("manage:amaneRuntime.notInstalled")
				}),
				/* @__PURE__ */ (0, $.jsx)(p, {
					term: X("manage:amaneRuntime.builtInSites"),
					children: X("manage:amaneRuntime.siteCount", { count: d.sites.length })
				})
			] }),
			/* @__PURE__ */ (0, $.jsxs)(O, {
				divided: !0,
				children: [
					d.sites.length ? /* @__PURE__ */ (0, $.jsx)(u, {
						summary: X("manage:amaneRuntime.showSites"),
						children: /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: _e(d.sites.map((e) => F(e, "label")))
						})
					}) : null,
					d.problem ? /* @__PURE__ */ (0, $.jsx)(x, {
						tone: "error",
						children: d.problem
					}) : /* @__PURE__ */ (0, $.jsx)(_, { children: X("manage:amaneRuntime.help", {
						license: d.license,
						version: d.version
					}) }),
					o ? /* @__PURE__ */ (0, $.jsx)(A, {
						embedded: !0,
						kind: j("amane-bridge"),
						label: X("manage:amaneRuntime.rebuilding")
					}) : null,
					y ? /* @__PURE__ */ (0, $.jsx)(x, {
						tone: "error",
						children: y
					}) : null,
					v?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(x, {
						tone: "success",
						children: F(v, "result") || X("manage:amaneRuntime.rebuilt")
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)(g, { children: [/* @__PURE__ */ (0, $.jsx)(i, {
				variant: "secondary",
				onClick: () => {
					h || l.mutate();
				},
				...P(l.isPending),
				children: X("manage:amaneRuntime.checkUpstream")
			}), /* @__PURE__ */ (0, $.jsx)(i, {
				disabled: !!d.problem,
				onClick: () => {
					h || c.mutate();
				},
				leadingIcon: c.isPending ? Ce : void 0,
				...P(o || c.isPending),
				children: d.installed ? X("manage:amaneRuntime.reinstall") : X("manage:amaneRuntime.install")
			})] })
		]
	});
}
var Qe = [
	{
		id: "western",
		sources: [
			"stashdb",
			"theporndb",
			"vixen-network"
		]
	},
	{
		id: "japanese",
		sources: [
			"r18dev",
			"dmm",
			"prestige",
			"mgstage",
			"faleno",
			"dahlia",
			"makers",
			"1pondo",
			"javdb",
			"javbus",
			"airav",
			"avsox",
			"avbase",
			"freejavbt"
		]
	},
	{
		id: "fc2",
		sources: [
			"fc2",
			"fc2cmadb",
			"fc2ppvdb",
			"fc2club",
			"javten",
			"javarchive"
		]
	},
	{
		id: "people",
		sources: [
			"avwikidb",
			"minnano-av",
			"instagram"
		]
	},
	{
		id: "resources",
		sources: ["manko", "sukebei"]
	}
];
function $e({ id: e, title: t, children: n }) {
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		id: e,
		"aria-label": t,
		className: "flex min-w-0 flex-col gap-3",
		children: [/* @__PURE__ */ (0, $.jsx)("h3", {
			className: "px-3 text-title-3-medium text-text-primary",
			children: /* @__PURE__ */ (0, $.jsx)("span", { children: t })
		}), n]
	});
}
function et({ toast: e }) {
	let t = xe({
		queryKey: w,
		queryFn: ({ signal: e }) => U(e)
	}), [n, r] = (0, Q.useState)(() => /* @__PURE__ */ new Set([location.hash.slice(1)])), i = (0, Q.useCallback)((e, t) => {
		e.startsWith("source-") && !e.startsWith("source-group-") && r((n) => {
			if (n.has(e) === t) return n;
			let r = new Set(n);
			return t ? r.add(e) : r.delete(e), r;
		});
	}, []);
	(0, Q.useEffect)(() => {
		let e = () => i(location.hash.slice(1), !0);
		return window.addEventListener("hashchange", e), () => window.removeEventListener("hashchange", e);
	}, [i]);
	let a = t.data;
	if (!a) return /* @__PURE__ */ (0, $.jsx)(Te, { children: /* @__PURE__ */ (0, $.jsx)(x, {
		tone: "error",
		title: X("manage:scrapingSources.loadFailedTitle"),
		children: t.error ? R(t.error) : X("manage:scrapingSources.loadFailed")
	}) });
	let o = Qe.map(({ id: e, sources: t }) => ({
		id: `source-group-${e}`,
		title: X(`manage:scrapingSources.groups.${e}`),
		sources: t.flatMap((e) => {
			let t = a.sources.find((t) => t.source === e);
			return t ? [t] : [];
		})
	})), s = new Set(o.flatMap((e) => e.sources.map((e) => e.source))), c = a.sources.filter((e) => !s.has(e.source));
	c.length && o.push({
		id: "source-group-other",
		title: X("manage:scrapingSources.groups.other"),
		sources: c
	});
	let l = o.filter((e) => e.sources.length), u = X("manage:scrapingSources.groups.tools");
	return /* @__PURE__ */ (0, $.jsxs)(Te, { children: [/* @__PURE__ */ (0, $.jsx)("p", {
		className: "text-body-2-regular text-text-secondary",
		children: X("manage:scrapingSources.proxyHint")
	}), /* @__PURE__ */ (0, $.jsxs)(Ee, {
		label: X("manage:scrapingSources.contents"),
		entries: [...l.map((e) => ({
			id: e.id,
			label: e.title
		})), {
			id: "source-tools",
			label: u
		}],
		children: [l.map((t) => /* @__PURE__ */ (0, $.jsx)($e, {
			id: t.id,
			title: t.title,
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex flex-col gap-2",
				children: t.sources.map((t) => /* @__PURE__ */ (0, $.jsx)(Ue, {
					source: t,
					toast: e,
					open: n.has(`source-${t.source}`),
					onOpenChange: (e) => i(`source-${t.source}`, e)
				}, t.source))
			})
		}, t.id)), /* @__PURE__ */ (0, $.jsx)($e, {
			id: "source-tools",
			title: u,
			children: /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-6",
				children: [
					/* @__PURE__ */ (0, $.jsx)(qe, { toast: e }),
					/* @__PURE__ */ (0, $.jsx)(Xe, { toast: e }),
					/* @__PURE__ */ (0, $.jsx)(Fe, { receipt: e }),
					/* @__PURE__ */ (0, $.jsx)("div", {
						id: "source-amane",
						children: /* @__PURE__ */ (0, $.jsx)(Ze, { toast: e })
					})
				]
			})
		})]
	})] });
}
export { et as ScrapingPage, ze as linkHost, Re as networkOptions };

//# debugId=0f1cd2ca-0fc2-426d-9dd4-a77449633a87