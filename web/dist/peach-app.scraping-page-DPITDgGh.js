(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "6c305031-3ab6-40c4-a1cd-de3e693e451f", e._sentryDebugIdIdentifier = "sentry-dbid-6c305031-3ab6-40c4-a1cd-de3e693e451f");
	} catch {}
})();
import { $fe21c36db05242bb$export$d7b12c4107be0d61 as e, AMANE_BRIDGE_CHECK_URL as t, AMANE_BRIDGE_KEY as n, AMANE_BRIDGE_REBUILD_URL as r, Button as i, CHECK_ALL_KEY as a, COVER_JOB_KEY as o, CUSTOM_SOURCES_KEY as s, CUSTOM_SOURCES_URL as c, Checkbox as l, Disclosure as u, ErrorText as d, ExternalLink as f, Fact as p, FactList as m, FieldLabel as h, Footer as g, Help as _, Input as v, IssueRow as y, JAVDB_BROWSER_LOGIN_URL as b, LinkButton as ee, Note as x, QueryErrorNote as te, Rows as ne, SCRAPING_CHECK_ALL_URL as S, SCRAPING_CHECK_URL as re, SCRAPING_COVER_URL as ie, SCRAPING_KEY as C, SCRAPING_SETTINGS_URL as ae, SEGMENT as oe, SEGMENTED_TRACK as se, Section as w, SectionToc as ce, SegmentedRadioGroup as le, Select$1 as ue, SelectField as T, SelectItem$1 as de, SettingsCard as fe, SettingsRow as pe, SiteMark as E, Stack as D, StatusLabel as O, TaskProgress as k, __toESM as A, activityKind as j, apiGet as M, apiSend as N, busyProps as P, checkText as me, codedText as F, composingKey as I, confirmModal as L, errorMessage as R, esc as z, fetchAmaneBridge as B, fetchCheckAllJob as V, fetchCoverJob as he, fetchCustomSources as H, fetchSources as ge, i2 as _e, interfaceLanguage as ve, jobText as U, joinList as W, momentText as G, partsLabel as K, queryClient as q, require_jsx_runtime as ye, require_react as J, serverLabel as be, spinnerHtml as xe, t as Y, useAction as Se, useMutation as X, useQuery as Z } from "./peach-app.js";
import { useBackgroundJob as Ce } from "./peach-app.background-job-21Spu89y.js";
import { ActionSpinner as we } from "./peach-app.action-spinner-DMcPV-3U.js";
import { ConnectionStatus as Te } from "./peach-app.connection-status-BrXhLGSm.js";
import { Page as Ee } from "./peach-app.page-QAncjzM1.js";
import { CodeBlock as De } from "./peach-app.code-block-xC__8-Lk.js";
// src/react/components/source-browser-login.tsx
var Q = /* @__PURE__ */ A(J(), 1), $ = ye();
function Oe(e) {
	return `/api/source-browser-login/${encodeURIComponent(e)}`;
}
function ke(e, t, n) {
	let r = ["source-browser-login", e], i = Z({
		queryKey: r,
		queryFn: ({ signal: t }) => M(e, t),
		enabled: t,
		staleTime: 0,
		refetchInterval: (e) => e.state.data?.state === "waiting" && 2e3
	}), a = X({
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
		children: Y("settings:shared.cancel")
	}) : /* @__PURE__ */ (0, $.jsx)(i, {
		type: "button",
		variant: "secondary",
		...P(e.pending || !!t),
		onClick: () => {
			e.pending || t || (n?.(), e.send(!1));
		},
		children: Y("manage:sourceSettings.browserSignIn")
	}) : null;
}
function je({ login: e, saved: t }) {
	let n = e.data;
	if (!n || n.state === "idle" || n.state === "done" && !t) return null;
	let r = n.state === "done" ? "success" : n.state === "waiting" ? "info" : n.state === "failed" || n.state === "timeout" ? "warning" : "neutral";
	return /* @__PURE__ */ (0, $.jsx)(x, {
		tone: r,
		children: U(n)
	});
}
// src/react/scraping/custom-sources.tsx
var Me = [
	["code", Y("manage:shared.code")],
	["title", Y("manage:shared.title")],
	["studio", Y("manage:customSources.fieldStudio")],
	["series", Y("manage:shared.series")],
	["release_date", Y("manage:shared.releaseDate")],
	["performers", Y("manage:customSources.fieldPerformers")],
	["tags", Y("manage:customSources.fieldTags")]
], Ne = [
	["censored", Y("manage:customSources.typeCensored")],
	["amateur", Y("manage:customSources.typeAmateur")],
	["uncensored", Y("manage:shared.uncensored")],
	["fc2", "FC2"],
	["kmib", Y("manage:customSources.typeKoreanMib")],
	["other", Y("manage:shared.other")],
	["unsure", Y("manage:customSources.typeUnverifiedCode")],
	["unknown", Y("manage:shared.unknown")]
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
	let [t, n] = (0, Q.useState)(null), r = Z({
		queryKey: s,
		queryFn: ({ signal: e }) => H(e)
	}), a = Se(), o = (e) => q.setQueryData(s, e), l = !!(r.isPending || r.error || r.data?.items.length || a.error), u = /* @__PURE__ */ (0, $.jsx)(i, {
		variant: "secondary",
		onClick: () => n(Pe()),
		children: Y("manage:customSources.addSource")
	});
	return /* @__PURE__ */ (0, $.jsxs)(w, {
		id: "custom-sources",
		title: Y("manage:customSources.title"),
		children: [
			l ? /* @__PURE__ */ (0, $.jsxs)(D, { children: [
				r.isPending ? /* @__PURE__ */ (0, $.jsxs)("div", {
					role: "status",
					"data-skeleton": "",
					"aria-label": Y("manage:customSources.loading"),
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
						/* @__PURE__ */ (0, $.jsx)(O, {
							tone: t.enabled ? "success" : "neutral",
							children: t.enabled ? Y("manage:customSources.enabled") : Y("manage:customSources.disabled")
						}),
						/* @__PURE__ */ (0, $.jsx)(i, {
							variant: "secondary",
							onClick: () => n(t),
							children: Y("manage:shared.edit")
						}),
						/* @__PURE__ */ (0, $.jsx)(i, {
							variant: "secondary",
							...P(a.busy === t.id),
							onClick: () => void a.run(t.id, (e) => N(c, {
								...t,
								enabled: !t.enabled
							}, "POST", e), (n) => {
								o(n), e(t.enabled ? Y("manage:customSources.sourceDisabled") : Y("manage:customSources.sourceEnabled"));
							}),
							children: t.enabled ? Y("manage:customSources.disable") : Y("manage:customSources.enable")
						}),
						/* @__PURE__ */ (0, $.jsx)(i, {
							variant: "secondary",
							onClick: () => L({
								title: Y("manage:customSources.deleteTitle"),
								body: Y("manage:customSources.deleteBody", { name: z(t.name) }),
								confirmLabel: Y("manage:customSources.deleteConfirm"),
								danger: !0,
								holdToConfirm: !0,
								onConfirm: async () => {
									o(await N(c, {
										action: "delete",
										id: t.id
									})), n(null), e(Y("manage:customSources.deleted"));
								}
							}),
							children: Y("manage:shared.delete")
						})
					]
				}, t.id)),
				a.error ? /* @__PURE__ */ (0, $.jsx)(d, { children: a.error }) : null
			] }) : null,
			t ? null : l ? /* @__PURE__ */ (0, $.jsx)(g, { children: u }) : /* @__PURE__ */ (0, $.jsx)(D, { children: /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex justify-end",
				children: u
			}) }),
			t ? /* @__PURE__ */ (0, $.jsx)(Ie, {
				initial: t,
				cancel: () => n(null),
				saved: (t) => {
					o(t), n(null), e(Y("manage:customSources.saved"));
				}
			}, t.id || "new") : null
		]
	});
}
function Ie({ initial: e, cancel: t, saved: n }) {
	let [r, a] = (0, Q.useState)(e), [o, s] = (0, Q.useState)(""), [u, f] = (0, Q.useState)(""), p = (0, Q.useRef)(0), m = Se(), y = (e) => {
		p.current++, a((t) => ({
			...t,
			...e
		})), f("");
	};
	return /* @__PURE__ */ (0, $.jsxs)("form", {
		"aria-label": Y("manage:customSources.formLabel"),
		"aria-busy": m.busy === "preview",
		onSubmit: (e) => {
			e.preventDefault(), m.run("save", (e) => N(c, r, "POST", e), n);
		},
		children: [/* @__PURE__ */ (0, $.jsxs)(D, { children: [
			/* @__PURE__ */ (0, $.jsx)(v, {
				label: Y("manage:customSources.name"),
				value: r.name,
				maxLength: 80,
				onChange: (e) => y({ name: e })
			}),
			/* @__PURE__ */ (0, $.jsx)(v, {
				label: Y("manage:customSources.endpoint"),
				value: r.endpoint,
				maxLength: 2048,
				placeholder: "https://example.com/api/movies/{code}",
				onChange: (e) => y({ endpoint: e })
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(h, { children: Y("manage:customSources.network") }), /* @__PURE__ */ (0, $.jsx)(T, {
					id: "custom-source-network",
					label: Y("manage:customSources.network"),
					epoch: 0,
					value: r.network || "direct",
					options: [["direct", Y("manage:processingTraffic.connectionDirect")], ["peach_proxy", Y("manage:customSources.peachProxy")]],
					onPick: (e) => y({ network: e })
				})]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(h, { children: Y("manage:customSources.codeFormat") }), /* @__PURE__ */ (0, $.jsx)(T, {
					id: "custom-source-code-format",
					label: Y("manage:customSources.codeFormat"),
					epoch: 0,
					value: r.code_format || "original",
					options: [
						["original", Y("manage:customSources.codeAsIs")],
						["lowercase", Y("manage:customSources.codeLowercase")],
						["compact", Y("manage:customSources.codeNoHyphens")],
						["underscore", Y("manage:customSources.codeUnderscores")]
					],
					onPick: (e) => y({ code_format: e })
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(_, { children: Y("manage:customSources.help") }),
			Me.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(v, {
				label: Y("manage:customSources.fieldPath", { field: t }),
				value: r.fields[e] || "",
				onChange: (t) => {
					let n = { ...r.fields };
					t ? n[e] = t : delete n[e], y({ fields: n });
				}
			}, e)),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex flex-wrap gap-3",
				role: "group",
				"aria-label": Y("manage:customSources.contentTypes"),
				children: Ne.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(l, {
					isSelected: r.content_types.includes(e),
					onChange: (t) => y({ content_types: t ? [...r.content_types, e] : r.content_types.filter((t) => t !== e) }),
					children: t
				}, e))
			}),
			/* @__PURE__ */ (0, $.jsx)(l, {
				isSelected: r.enabled,
				onChange: (e) => y({ enabled: e }),
				children: Y("manage:customSources.enableSource")
			}),
			/* @__PURE__ */ (0, $.jsx)(v, {
				label: Y("manage:customSources.testCode"),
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
				children: [/* @__PURE__ */ (0, $.jsx)("span", { dangerouslySetInnerHTML: { __html: xe(Y("manage:customSources.testing")) } }), Y("manage:customSources.testing")]
			}) : null,
			u ? /* @__PURE__ */ (0, $.jsx)(De, {
				code: u,
				language: "json",
				label: Y("manage:customSources.response")
			}) : null,
			m.error ? /* @__PURE__ */ (0, $.jsx)(d, { children: m.error }) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(g, { children: [/* @__PURE__ */ (0, $.jsx)(i, {
			variant: "secondary",
			type: "button",
			onClick: t,
			children: Y("manage:shared.cancel")
		}), /* @__PURE__ */ (0, $.jsx)(i, {
			type: "submit",
			...P(m.busy === "save"),
			children: Y("manage:customSources.saveSource")
		})] })]
	});
}
// src/react/scraping/scraping-page.tsx
var Le = [["peach", Y("manage:customSources.peachProxy")], ["direct", Y("manage:sourceSettings.direct")]];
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
var Be = [["paste", Y("manage:sourceSettings.pasteCookie")], ["file", Y("manage:sourceSettings.uploadFile")]], Ve = [C];
function He() {
	return /* @__PURE__ */ (0, $.jsx)(E, { source: "github" });
}
function Ue({ source: t, toast: n, open: r, onOpenChange: a }) {
	let o = t.source === "javdb", s = o || t.browser_login === !0, [c, l] = (0, Q.useState)(t.network), [p, m] = (0, Q.useState)(""), [_, y] = (0, Q.useState)(""), [te, S] = (0, Q.useState)(""), [ie, w] = (0, Q.useState)(Be[0][0]), [ce, T] = (0, Q.useState)(""), [k, A] = (0, Q.useState)(""), j = (0, Q.useRef)(null);
	function M() {
		m(""), y(""), S(""), T(""), A(""), j.current && (j.current.value = "");
	}
	let I = X({
		mutationFn: (e) => N(ae, {
			source: t.source,
			network: c,
			cookie: p,
			cookies_text: te,
			revoke: e,
			..._ ? { api_key: _ } : {}
		}),
		onSuccess: (e, r) => {
			q.setQueryData(C, (t) => t && {
				...t,
				sources: t.sources.map((t) => t.source === e.saved.source ? e.saved : t)
			}), M(), n(Y(r ? t.accepts_api_key ? "manage:sourceSettings.apiKeyRemoved" : "manage:sourceSettings.cookieRevoked" : "manage:sourceSettings.saved"));
		}
	}), L = X({ mutationFn: () => N(re, {
		source: t.source,
		lookup: !0
	}) }), z = X({ mutationFn: () => N(re, {
		source: t.source,
		verify_session: !0
	}) }), B = ke(o ? b : Oe(t.source), s && r, Ve), V = I.isPending || L.isPending || z.isPending || B.busy, he = (e) => {
		e.preventDefault(), V || (L.reset(), z.reset(), I.mutate(!1));
	}, H = () => {
		V || (L.reset(), z.reset(), I.mutate(!0));
	}, ge = () => {
		V || (I.reset(), L.mutate());
	};
	async function U(e) {
		let t = e.currentTarget, n = t.files?.[0];
		if (S(""), A(""), !n) T("");
		else if (n.size > 262144) t.value = "", T(""), A(Y("manage:sourceSettings.cookieTooLarge"));
		else try {
			let e = await n.text();
			S(e), T(n.name);
		} catch {
			A(Y("manage:sourceSettings.cookieFileUnread"));
		}
	}
	let W = k || (I.error ? R(I.error) : "") || (L.error ? R(L.error) : "") || (z.error ? R(z.error) : "") || B.error, G = L.data?.results ?? [], K = z.data?.results[0], ye = c === "peach" || t.accepts_cookie || t.accepts_api_key || t.browser || !!W || G.length > 0, J = F(t, "label"), be = /* @__PURE__ */ (0, $.jsxs)("form", {
		"aria-label": J,
		noValidate: !0,
		onSubmit: he,
		className: "min-w-0 wrap-anywhere",
		children: [
			t.login ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex pb-2 pr-3",
				children: /* @__PURE__ */ (0, $.jsx)(f, {
					href: o ? new URL("/login", t.login).href : t.login,
					children: o ? Y("manage:sourceSettings.javdbSignIn") : ze(t.login)
				})
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(ne, { children: /* @__PURE__ */ (0, $.jsx)(pe, {
				label: Y("manage:sourceSettings.connectionMode"),
				children: /* @__PURE__ */ (0, $.jsx)(ue, {
					"aria-label": Y("manage:sourceSettings.connectionMode"),
					className: "w-44 min-w-0",
					selectedKey: c,
					onSelectionChange: (e) => {
						e !== null && l(String(e));
					},
					children: Re(c).map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(de, {
						id: e,
						children: t
					}, e))
				})
			}) }),
			t.cooldown_until && t.cooldown_until > Date.now() / 1e3 ? /* @__PURE__ */ (0, $.jsx)(x, {
				tone: "warning",
				children: /* @__PURE__ */ (0, $.jsxs)("span", {
					className: "inline-flex flex-wrap items-center gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(O, {
						tone: "warning",
						children: Y("manage:sourceSettings.coolingDown")
					}), /* @__PURE__ */ (0, $.jsx)("span", { children: Y("manage:sourceSettings.retryAfter", { time: (/* @__PURE__ */ new Date(t.cooldown_until * 1e3)).toLocaleString(ve) }) })]
				})
			}) : null,
			ye ? /* @__PURE__ */ (0, $.jsxs)(D, {
				divided: !0,
				children: [
					c === "peach" ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "self-start",
						children: /* @__PURE__ */ (0, $.jsx)(ee, {
							href: "/settings/network#peachProxy",
							size: "small",
							trailingIcon: _e,
							children: Y("manage:sourceSettings.setUpProxy")
						})
					}) : null,
					t.browser ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: Y("manage:sourceSettings.browserVerification")
					}) : null,
					t.accepts_api_key ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "self-start",
							children: /* @__PURE__ */ (0, $.jsx)(O, {
								tone: t.api_key_saved ? "success" : "neutral",
								children: Y(t.api_key_saved ? "manage:sourceSettings.apiKeySaved" : "manage:sourceSettings.apiKeyNotSet")
							})
						}),
						/* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							"data-copy-key": `source-settings.${t.source}.hint`,
							children: Y(t.source === "theporndb" ? "manage:sourceSettings.thePornDbHint" : "manage:sourceSettings.stashDbHint")
						}),
						/* @__PURE__ */ (0, $.jsx)(v, {
							type: "password",
							label: Y("manage:sourceSettings.apiKey"),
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
									children: /* @__PURE__ */ (0, $.jsx)(O, {
										tone: t.cookie_saved ? "success" : "neutral",
										children: t.cookie_saved ? Y("manage:sourceSettings.cookieSaved") : Y("manage:sourceSettings.cookieNotSet")
									})
								}),
								/* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-body-2-regular text-text-secondary",
									children: Y(o ? "manage:sourceSettings.javdbSessionHint" : t.cookie_saved ? "manage:sourceSettings.signInUnverified" : "manage:sourceSettings.provideCookieHint")
								}),
								s ? /* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)(Ae, {
										login: B,
										disabled: V,
										onStart: z.reset
									}), o ? /* @__PURE__ */ (0, $.jsx)(i, {
										variant: "secondary",
										...P(V),
										onClick: () => {
											V || (I.reset(), z.mutate());
										},
										children: Y("manage:sourceSettings.testJavdbSession")
									}) : null]
								}) : null,
								/* @__PURE__ */ (0, $.jsx)(je, {
									login: B,
									saved: t.cookie_saved
								}),
								K ? /* @__PURE__ */ (0, $.jsx)(x, {
									tone: K.ok ? "success" : K.kind === "unchecked" ? "neutral" : "warning",
									children: me(K, J)
								}) : null
							]
						}),
						/* @__PURE__ */ (0, $.jsx)(le, {
							"aria-label": Y("manage:sourceSettings.cookieMethod"),
							value: ie,
							onChange: (e) => {
								w(e), M();
							},
							className: se,
							children: Be.map(([t, n]) => /* @__PURE__ */ (0, $.jsx)(e, {
								value: t,
								className: oe,
								children: n
							}, t))
						}),
						ie === "paste" ? /* @__PURE__ */ (0, $.jsx)(v, {
							type: "password",
							label: "Cookie",
							autoComplete: "off",
							value: p,
							onChange: m
						}) : /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex flex-col gap-2",
							children: [
								/* @__PURE__ */ (0, $.jsx)(h, { children: Y("manage:sourceSettings.cookieFileLabel") }),
								/* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-3",
									children: [/* @__PURE__ */ (0, $.jsx)(i, {
										variant: "secondary",
										onClick: () => j.current?.click(),
										children: Y("manage:sourceSettings.chooseFile")
									}), /* @__PURE__ */ (0, $.jsx)("span", {
										className: "min-w-0 text-body-2-regular break-all text-text-secondary",
										children: ce || Y("manage:sourceSettings.noFileChosen")
									})]
								}),
								/* @__PURE__ */ (0, $.jsx)("input", {
									ref: j,
									type: "file",
									accept: ".txt",
									tabIndex: -1,
									"aria-hidden": !0,
									className: "hidden",
									onChange: (e) => {
										U(e);
									}
								})
							]
						})
					] }) : null,
					W ? /* @__PURE__ */ (0, $.jsx)(d, { children: W }) : null,
					G.map((e) => {
						let n = e.kind === "unchecked" ? "neutral" : e.ok ? "success" : "error", r = e.target === "lookup" ? Y(e.ok ? "manage:sourceSettings.sampleMatched" : "manage:sourceSettings.sampleFailed") : e.kind === "unchecked" ? Y("manage:sourceSettings.unchecked") : e.ok ? Y("manage:sourceSettings.reachable") : Y("manage:sourceSettings.connectionFailed");
						return /* @__PURE__ */ (0, $.jsx)(x, {
							tone: n,
							children: /* @__PURE__ */ (0, $.jsxs)("span", {
								className: "flex flex-col items-start gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(Te, {
									tone: n,
									children: r
								}), /* @__PURE__ */ (0, $.jsx)("span", { children: me(e, F(t, "label")) })]
							})
						}, e.label);
					})
				]
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(g, { children: [
				t.api_key_saved ? /* @__PURE__ */ (0, $.jsx)(i, {
					variant: "secondary",
					onClick: H,
					...P(V),
					children: Y("manage:sourceSettings.removeApiKey")
				}) : null,
				t.accepts_cookie && t.cookie_saved ? /* @__PURE__ */ (0, $.jsx)(i, {
					variant: "secondary",
					onClick: H,
					...P(V),
					children: Y("manage:sourceSettings.revokeCookie")
				}) : null,
				/* @__PURE__ */ (0, $.jsx)(i, {
					variant: "secondary",
					onClick: ge,
					...P(V),
					children: Y("manage:sourceSettings.testConnection")
				}),
				/* @__PURE__ */ (0, $.jsx)(i, {
					type: "submit",
					...P(V),
					children: Y("manage:shared.save")
				})
			] })
		]
	});
	return /* @__PURE__ */ (0, $.jsx)("div", {
		id: `source-${t.source}`,
		className: "[&_summary]:pr-3",
		children: /* @__PURE__ */ (0, $.jsx)(fe, { children: /* @__PURE__ */ (0, $.jsx)(u, {
			isOpen: r,
			onOpenChange: a,
			trailing: !0,
			contentClassName: "pt-0",
			summary: /* @__PURE__ */ (0, $.jsxs)("span", {
				className: "flex min-w-0 items-center gap-2 py-3 pr-2 text-body-medium text-text-primary",
				children: [/* @__PURE__ */ (0, $.jsx)(E, { source: t.source }), /* @__PURE__ */ (0, $.jsx)("span", { children: J })]
			}),
			children: be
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
	return t.target === "cdn" ? Y("manage:connectionCheck.hdImages", { source: n }) : n;
}
function qe({ toast: e }) {
	let { job: t, running: n, start: r, query: o } = Ce({
		queryKey: a,
		queryFn: ({ signal: e }) => V(e),
		start: (e) => N(S, { retry_failed: e }),
		onFinish: (t) => {
			q.invalidateQueries({
				queryKey: C,
				exact: !0
			}), t.status === "complete" && e(t.failed ? Y("manage:connectionCheck.doneWithFailures", { count: t.failed }) : Y("manage:connectionCheck.doneAllReachable"));
		}
	}), s = (e) => {
		e.preventDefault(), !o.data || n || r.isPending || r.mutate(!1);
	}, c = (t?.results ?? []).flatMap((e) => e.results.map((t) => ({
		source: e.source,
		name: Ke(e, t),
		check: t
	}))), l = (e, t) => /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "inline-flex min-w-0 items-center gap-1.5",
		children: [/* @__PURE__ */ (0, $.jsx)(E, { source: e }), t]
	}), d = c.filter(({ check: e }) => e.outcome === "ok"), f = c.some(({ check: e }) => e.outcome === "network" || e.outcome === "http" && e.reason !== "rate_limited"), h = c.filter(({ check: e }) => e.outcome !== "ok").sort((e, t) => Ge.indexOf(e.check.outcome) - Ge.indexOf(t.check.outcome)), v = r.error ? R(r.error) : o.error ? R(o.error) : t?.status === "failed" ? U(t, "error") || Y("manage:connectionCheck.notFinished") : "", b = t?.status === "complete" && t.completed_at ? [G((/* @__PURE__ */ new Date(t.completed_at * 1e3)).toISOString()), t.elapsed_s === void 0 ? "" : Y("manage:connectionCheck.elapsed", { seconds: t.elapsed_s.toFixed(1) })].filter(Boolean).join(" · ") : "";
	return /* @__PURE__ */ (0, $.jsxs)(w, {
		id: "check-all",
		title: Y("manage:connectionCheck.title"),
		onSubmit: s,
		children: [/* @__PURE__ */ (0, $.jsxs)(D, { children: [
			o.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": Y("manage:connectionCheck.loadingStatus"),
				"data-skeleton": "",
				className: "skeleton-sheen h-6 rounded-md"
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(_, { children: Y("manage:connectionCheck.help") }),
			n ? /* @__PURE__ */ (0, $.jsx)(k, {
				embedded: !0,
				kind: "radar",
				value: t?.checked ?? 0,
				total: t?.total ?? 0,
				label: Y("manage:connectionCheck.checkedCount", {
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
					return t ? /* @__PURE__ */ (0, $.jsxs)(O, {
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
							/* @__PURE__ */ (0, $.jsx)(O, {
								tone: We[n.outcome],
								children: F(n, "outcome_label")
							}),
							n.outcome === "auth" ? /* @__PURE__ */ (0, $.jsx)("a", {
								href: `#source-${e}`,
								className: "underline",
								children: Y("manage:connectionCheck.openSource")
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
				summary: Y("manage:connectionCheck.reachableCount", { count: d.length }),
				children: /* @__PURE__ */ (0, $.jsx)(m, { children: d.map(({ source: e, name: t, check: n }) => /* @__PURE__ */ (0, $.jsx)(p, {
					term: l(e, t),
					children: [n.width ? `${n.width} × ${n.height}` : "", n.elapsed_s === void 0 ? "" : Y("manage:connectionCheck.seconds", { seconds: n.elapsed_s.toFixed(2) })].filter(Boolean).join(" · ")
				}, t)) })
			}) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(g, {
			status: b ? Y("manage:connectionCheck.lastChecked", { time: b }) : void 0,
			children: [f ? /* @__PURE__ */ (0, $.jsx)(i, {
				variant: "secondary",
				disabled: n || r.isPending,
				onClick: () => r.mutate(!0),
				children: Y("manage:connectionCheck.retryFailed")
			}) : null, /* @__PURE__ */ (0, $.jsx)(i, {
				type: "submit",
				disabled: !o.data,
				...P(n || r.isPending),
				children: Y("manage:connectionCheck.checkAll")
			})]
		})]
	});
}
var Je = (e) => be(e.result_code ?? "", e.result ?? "", e.result_params), Ye = (e) => K(e.error_parts, U(e, "error"));
function Xe({ toast: e }) {
	let [t, n] = (0, Q.useState)(""), { running: r, outcome: a, start: s, query: c } = Ce({
		queryKey: o,
		queryFn: ({ signal: e }) => he(e),
		start: () => N(ie, { code: t }),
		onFinish: (t) => {
			t.status === "complete" && e(Je(t) || Y("manage:hdCover.fetched"));
		}
	}), l = (e) => {
		e.preventDefault(), c.data && !r && !s.isPending && t.trim() && s.mutate();
	}, u = s.isPending || s.isError ? null : a, d = s.error ? R(s.error) : c.error ? R(c.error) : u?.status === "failed" ? Ye(u) || Y("manage:hdCover.notFound") : "";
	return /* @__PURE__ */ (0, $.jsx)(w, {
		id: "hd-cover",
		title: Y("manage:hdCover.title"),
		onSubmit: l,
		children: /* @__PURE__ */ (0, $.jsxs)(D, { children: [
			c.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": Y("manage:hdCover.loadingStatus"),
				"data-skeleton": "",
				className: "skeleton-sheen h-6 rounded-md"
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)("div", {
					className: "min-w-0 flex-1",
					children: /* @__PURE__ */ (0, $.jsx)(v, {
						"aria-label": Y("manage:hdCover.codeLabel"),
						isRequired: !0,
						isDisabled: r,
						value: t,
						onChange: n,
						placeholder: Y("manage:hdCover.codePlaceholder")
					})
				}), /* @__PURE__ */ (0, $.jsx)(i, {
					type: "submit",
					disabled: !c.data || !t.trim(),
					leadingIcon: s.isPending ? we : void 0,
					...P(r || s.isPending),
					children: Y("manage:hdCover.fetchCover")
				})]
			}),
			r ? /* @__PURE__ */ (0, $.jsx)(k, {
				embedded: !0,
				kind: j("scraping-cover"),
				label: Y("manage:hdCover.fetching")
			}) : null,
			d ? /* @__PURE__ */ (0, $.jsx)(x, {
				tone: "error",
				children: d
			}) : null,
			u?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(x, {
				tone: "success",
				children: Je(u) || Y("manage:hdCover.fetched")
			}) : null
		] })
	});
}
function Ze({ toast: e }) {
	let { query: a, running: o, outcome: s, start: c } = Ce({
		queryKey: n,
		queryFn: ({ signal: e }) => B(e),
		start: () => N(r, {}),
		jobOf: (e) => e.job,
		withJob: (e, t) => e && {
			...e,
			job: t
		},
		onFinish: (t) => {
			t.status === "complete" && e(F(t, "result") || Y("manage:amaneRuntime.rebuilt"));
		}
	}), l = X({ mutationFn: () => N(t, {}) }), d = a.data;
	if (!d) return a.error ? /* @__PURE__ */ (0, $.jsx)(w, {
		id: "amane",
		title: "amane",
		children: /* @__PURE__ */ (0, $.jsx)(D, { children: /* @__PURE__ */ (0, $.jsx)(x, {
			tone: "error",
			children: R(a.error)
		}) })
	}) : null;
	let h = o || c.isPending || l.isPending, v = c.isPending || c.isError ? null : s, y = c.error ? R(c.error) : l.error ? R(l.error) : v?.status === "failed" ? U(v, "error") || Y("manage:amaneRuntime.rebuildNotFinished") : "";
	return /* @__PURE__ */ (0, $.jsxs)(w, {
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
					term: Y("manage:amaneRuntime.installedVersion"),
					children: d.installed_version || Y("manage:amaneRuntime.notInstalled")
				}),
				/* @__PURE__ */ (0, $.jsx)(p, {
					term: Y("manage:amaneRuntime.latestVersion"),
					children: l.data ? F(l.data, "latest") : Y("manage:amaneRuntime.notChecked")
				}),
				/* @__PURE__ */ (0, $.jsx)(p, {
					term: Y("manage:amaneRuntime.runtime"),
					children: d.installed ? Y("manage:amaneRuntime.installed") : Y("manage:amaneRuntime.notInstalled")
				}),
				/* @__PURE__ */ (0, $.jsx)(p, {
					term: Y("manage:amaneRuntime.builtInSites"),
					children: Y("manage:amaneRuntime.siteCount", { count: d.sites.length })
				})
			] }),
			/* @__PURE__ */ (0, $.jsxs)(D, {
				divided: !0,
				children: [
					d.sites.length ? /* @__PURE__ */ (0, $.jsx)(u, {
						summary: Y("manage:amaneRuntime.showSites"),
						children: /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: W(d.sites.map((e) => F(e, "label")))
						})
					}) : null,
					d.problem ? /* @__PURE__ */ (0, $.jsx)(x, {
						tone: "error",
						children: d.problem
					}) : /* @__PURE__ */ (0, $.jsx)(_, { children: Y("manage:amaneRuntime.help", {
						license: d.license,
						version: d.version
					}) }),
					o ? /* @__PURE__ */ (0, $.jsx)(k, {
						embedded: !0,
						kind: j("amane-bridge"),
						label: Y("manage:amaneRuntime.rebuilding")
					}) : null,
					y ? /* @__PURE__ */ (0, $.jsx)(x, {
						tone: "error",
						children: y
					}) : null,
					v?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(x, {
						tone: "success",
						children: F(v, "result") || Y("manage:amaneRuntime.rebuilt")
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)(g, { children: [/* @__PURE__ */ (0, $.jsx)(i, {
				variant: "secondary",
				onClick: () => {
					h || l.mutate();
				},
				...P(l.isPending),
				children: Y("manage:amaneRuntime.checkUpstream")
			}), /* @__PURE__ */ (0, $.jsx)(i, {
				disabled: !!d.problem,
				onClick: () => {
					h || c.mutate();
				},
				leadingIcon: c.isPending ? we : void 0,
				...P(o || c.isPending),
				children: d.installed ? Y("manage:amaneRuntime.reinstall") : Y("manage:amaneRuntime.install")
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
	let t = Z({
		queryKey: C,
		queryFn: ({ signal: e }) => ge(e)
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
	if (!a) return /* @__PURE__ */ (0, $.jsx)(Ee, { children: /* @__PURE__ */ (0, $.jsx)(x, {
		tone: "error",
		title: Y("manage:scrapingSources.loadFailedTitle"),
		children: t.error ? R(t.error) : Y("manage:scrapingSources.loadFailed")
	}) });
	let o = Qe.map(({ id: e, sources: t }) => ({
		id: `source-group-${e}`,
		title: Y(`manage:scrapingSources.groups.${e}`),
		sources: t.flatMap((e) => {
			let t = a.sources.find((t) => t.source === e);
			return t ? [t] : [];
		})
	})), s = new Set(o.flatMap((e) => e.sources.map((e) => e.source))), c = a.sources.filter((e) => !s.has(e.source));
	c.length && o.push({
		id: "source-group-other",
		title: Y("manage:scrapingSources.groups.other"),
		sources: c
	});
	let l = o.filter((e) => e.sources.length), u = Y("manage:scrapingSources.groups.tools");
	return /* @__PURE__ */ (0, $.jsxs)(Ee, { children: [/* @__PURE__ */ (0, $.jsx)("p", {
		className: "text-body-2-regular text-text-secondary",
		children: Y("manage:scrapingSources.proxyHint")
	}), /* @__PURE__ */ (0, $.jsxs)(ce, {
		label: Y("manage:scrapingSources.contents"),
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

//# debugId=6c305031-3ab6-40c4-a1cd-de3e693e451f