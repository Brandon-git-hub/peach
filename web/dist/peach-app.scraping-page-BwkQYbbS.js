(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "52069904-ef9d-4ce7-85d5-856fae50d172", e._sentryDebugIdIdentifier = "sentry-dbid-52069904-ef9d-4ce7-85d5-856fae50d172");
	} catch {}
})();
import { $fe21c36db05242bb$export$d7b12c4107be0d61 as e, AMANE_BRIDGE_CHECK_URL as t, AMANE_BRIDGE_KEY as n, AMANE_BRIDGE_REBUILD_URL as r, ActionSpinner as i, Button as a, CHECK_ALL_KEY as o, COVER_JOB_KEY as s, CUSTOM_SOURCES_KEY as c, CUSTOM_SOURCES_URL as l, Checkbox as u, Disclosure as d, ErrorText as f, ExternalLink as p, Fact as m, FactList as h, FieldLabel as g, Footer as _, Help as v, Input as y, IssueRow as b, JAVDB_BROWSER_LOGIN_URL as ee, LinkButton as te, Note as x, QueryErrorNote as S, Rows as ne, SCRAPING_CHECK_ALL_URL as re, SCRAPING_CHECK_URL as ie, SCRAPING_COVER_URL as ae, SCRAPING_KEY as C, SCRAPING_SETTINGS_URL as oe, SEGMENT as se, SEGMENTED_TRACK as ce, Section as w, SectionToc as T, SegmentedRadioGroup as le, Select$1 as ue, SelectField as E, SelectItem$1 as de, SettingsCard as fe, SettingsRow as pe, SiteMark as D, Stack as O, StatusLabel as k, TaskProgress as A, __toESM as j, activityKind as M, apiGet as N, apiSend as P, busyProps as F, checkText as me, codedText as I, composingKey as L, confirmModal as R, errorMessage as z, esc as B, fetchAmaneBridge as V, fetchCheckAllJob as he, fetchCoverJob as H, fetchCustomSources as ge, fetchSources as _e, i2 as ve, interfaceLanguage as ye, jobText as U, joinList as W, momentText as G, partsLabel as be, queryClient as K, require_jsx_runtime as q, require_react as xe, serverLabel as Se, spinnerHtml as Ce, t as J, useAction as we, useMutation as Y, useQuery as X } from "./peach-app.js";
import { useBackgroundJob as Z } from "./peach-app.background-job-21Spu89y.js";
import { ConnectionStatus as Te } from "./peach-app.connection-status-BrXhLGSm.js";
import { Page as Ee } from "./peach-app.page-QAncjzM1.js";
import { CodeBlock as De } from "./peach-app.code-block-xC__8-Lk.js";
// src/react/components/source-browser-login.tsx
var Q = /* @__PURE__ */ j(xe(), 1), $ = q();
function Oe(e) {
	return `/api/source-browser-login/${encodeURIComponent(e)}`;
}
function ke(e, t, n) {
	let r = ["source-browser-login", e], i = X({
		queryKey: r,
		queryFn: ({ signal: t }) => N(e, t),
		enabled: t,
		staleTime: 0,
		refetchInterval: (e) => e.state.data?.state === "waiting" && 2e3
	}), a = Y({
		mutationFn: (t) => P(t ? `${e}/cancel` : e, {}),
		onSuccess: async (e) => {
			await K.cancelQueries({
				queryKey: r,
				exact: !0
			}), K.setQueryData(r, e);
		}
	}), o = t ? i.data : void 0, s = o?.state === "waiting";
	return (0, Q.useEffect)(() => {
		if (o?.state === "done") for (let e of n) K.invalidateQueries({
			queryKey: e,
			exact: !0
		});
	}, [o?.state, n]), {
		data: o,
		waiting: s,
		busy: a.isPending || s,
		pending: a.isPending,
		error: a.error ? z(a.error) : "",
		send: a.mutate
	};
}
function Ae({ login: e, disabled: t, onStart: n }) {
	return e.data?.available ? e.waiting ? /* @__PURE__ */ (0, $.jsx)(a, {
		type: "button",
		variant: "secondary",
		...F(e.pending),
		onClick: () => {
			e.pending || e.send(!0);
		},
		children: J("settings:shared.cancel")
	}) : /* @__PURE__ */ (0, $.jsx)(a, {
		type: "button",
		variant: "secondary",
		...F(e.pending || !!t),
		onClick: () => {
			e.pending || t || (n?.(), e.send(!1));
		},
		children: J("manage:sourceSettings.browserSignIn")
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
	["code", J("manage:shared.code")],
	["title", J("manage:shared.title")],
	["studio", J("manage:customSources.fieldStudio")],
	["series", J("manage:shared.series")],
	["release_date", J("manage:shared.releaseDate")],
	["performers", J("manage:customSources.fieldPerformers")],
	["tags", J("manage:customSources.fieldTags")]
], Ne = [
	["censored", J("manage:customSources.typeCensored")],
	["amateur", J("manage:customSources.typeAmateur")],
	["uncensored", J("manage:shared.uncensored")],
	["fc2", "FC2"],
	["kmib", J("manage:customSources.typeKoreanMib")],
	["other", J("manage:shared.other")],
	["unsure", J("manage:customSources.typeUnverifiedCode")],
	["unknown", J("manage:shared.unknown")]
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
	let [t, n] = (0, Q.useState)(null), r = X({
		queryKey: c,
		queryFn: ({ signal: e }) => ge(e)
	}), i = we(), o = (e) => K.setQueryData(c, e), s = !!(r.isPending || r.error || r.data?.items.length || i.error), u = /* @__PURE__ */ (0, $.jsx)(a, {
		variant: "secondary",
		onClick: () => n(Pe()),
		children: J("manage:customSources.addSource")
	});
	return /* @__PURE__ */ (0, $.jsxs)(w, {
		id: "custom-sources",
		title: J("manage:customSources.title"),
		children: [
			s ? /* @__PURE__ */ (0, $.jsxs)(O, { children: [
				r.isPending ? /* @__PURE__ */ (0, $.jsxs)("div", {
					role: "status",
					"data-skeleton": "",
					"aria-label": J("manage:customSources.loading"),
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
				r.error ? /* @__PURE__ */ (0, $.jsx)(S, {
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
							children: t.enabled ? J("manage:customSources.enabled") : J("manage:customSources.disabled")
						}),
						/* @__PURE__ */ (0, $.jsx)(a, {
							variant: "secondary",
							onClick: () => n(t),
							children: J("manage:shared.edit")
						}),
						/* @__PURE__ */ (0, $.jsx)(a, {
							variant: "secondary",
							...F(i.busy === t.id),
							onClick: () => void i.run(t.id, (e) => P(l, {
								...t,
								enabled: !t.enabled
							}, "POST", e), (n) => {
								o(n), e(t.enabled ? J("manage:customSources.sourceDisabled") : J("manage:customSources.sourceEnabled"));
							}),
							children: t.enabled ? J("manage:customSources.disable") : J("manage:customSources.enable")
						}),
						/* @__PURE__ */ (0, $.jsx)(a, {
							variant: "secondary",
							onClick: () => R({
								title: J("manage:customSources.deleteTitle"),
								body: J("manage:customSources.deleteBody", { name: B(t.name) }),
								confirmLabel: J("manage:customSources.deleteConfirm"),
								danger: !0,
								holdToConfirm: !0,
								onConfirm: async () => {
									o(await P(l, {
										action: "delete",
										id: t.id
									})), n(null), e(J("manage:customSources.deleted"));
								}
							}),
							children: J("manage:shared.delete")
						})
					]
				}, t.id)),
				i.error ? /* @__PURE__ */ (0, $.jsx)(f, { children: i.error }) : null
			] }) : null,
			t ? null : s ? /* @__PURE__ */ (0, $.jsx)(_, { children: u }) : /* @__PURE__ */ (0, $.jsx)(O, { children: /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex justify-end",
				children: u
			}) }),
			t ? /* @__PURE__ */ (0, $.jsx)(Ie, {
				initial: t,
				cancel: () => n(null),
				saved: (t) => {
					o(t), n(null), e(J("manage:customSources.saved"));
				}
			}, t.id || "new") : null
		]
	});
}
function Ie({ initial: e, cancel: t, saved: n }) {
	let [r, i] = (0, Q.useState)(e), [o, s] = (0, Q.useState)(""), [c, d] = (0, Q.useState)(""), p = (0, Q.useRef)(0), m = we(), h = (e) => {
		p.current++, i((t) => ({
			...t,
			...e
		})), d("");
	};
	return /* @__PURE__ */ (0, $.jsxs)("form", {
		"aria-label": J("manage:customSources.formLabel"),
		"aria-busy": m.busy === "preview",
		onSubmit: (e) => {
			e.preventDefault(), m.run("save", (e) => P(l, r, "POST", e), n);
		},
		children: [/* @__PURE__ */ (0, $.jsxs)(O, { children: [
			/* @__PURE__ */ (0, $.jsx)(y, {
				label: J("manage:customSources.name"),
				value: r.name,
				maxLength: 80,
				onChange: (e) => h({ name: e })
			}),
			/* @__PURE__ */ (0, $.jsx)(y, {
				label: J("manage:customSources.endpoint"),
				value: r.endpoint,
				maxLength: 2048,
				placeholder: "https://example.com/api/movies/{code}",
				onChange: (e) => h({ endpoint: e })
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(g, { children: J("manage:customSources.network") }), /* @__PURE__ */ (0, $.jsx)(E, {
					id: "custom-source-network",
					label: J("manage:customSources.network"),
					epoch: 0,
					value: r.network || "direct",
					options: [["direct", J("manage:processingTraffic.connectionDirect")], ["peach_proxy", J("manage:customSources.peachProxy")]],
					onPick: (e) => h({ network: e })
				})]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(g, { children: J("manage:customSources.codeFormat") }), /* @__PURE__ */ (0, $.jsx)(E, {
					id: "custom-source-code-format",
					label: J("manage:customSources.codeFormat"),
					epoch: 0,
					value: r.code_format || "original",
					options: [
						["original", J("manage:customSources.codeAsIs")],
						["lowercase", J("manage:customSources.codeLowercase")],
						["compact", J("manage:customSources.codeNoHyphens")],
						["underscore", J("manage:customSources.codeUnderscores")]
					],
					onPick: (e) => h({ code_format: e })
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(v, { children: J("manage:customSources.help") }),
			Me.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(y, {
				label: J("manage:customSources.fieldPath", { field: t }),
				value: r.fields[e] || "",
				onChange: (t) => {
					let n = { ...r.fields };
					t ? n[e] = t : delete n[e], h({ fields: n });
				}
			}, e)),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex flex-wrap gap-3",
				role: "group",
				"aria-label": J("manage:customSources.contentTypes"),
				children: Ne.map(([e, t]) => /* @__PURE__ */ (0, $.jsx)(u, {
					isSelected: r.content_types.includes(e),
					onChange: (t) => h({ content_types: t ? [...r.content_types, e] : r.content_types.filter((t) => t !== e) }),
					children: t
				}, e))
			}),
			/* @__PURE__ */ (0, $.jsx)(u, {
				isSelected: r.enabled,
				onChange: (e) => h({ enabled: e }),
				children: J("manage:customSources.enableSource")
			}),
			/* @__PURE__ */ (0, $.jsx)(y, {
				label: J("manage:customSources.testCode"),
				value: o,
				onChange: (e) => {
					p.current++, s(e), d("");
				},
				onKeyDown: (e) => {
					if (e.key !== "Enter" || L(e.nativeEvent)) return;
					e.preventDefault();
					let t = p.current;
					m.run("preview", (e) => P(l, {
						...r,
						code: o,
						action: "preview"
					}, "POST", e), (e) => {
						t === p.current && d(JSON.stringify(e.record, null, 2));
					}, (e) => {
						t === p.current && m.setError(z(e));
					});
				}
			}),
			m.busy === "preview" ? /* @__PURE__ */ (0, $.jsxs)(v, {
				role: "status",
				children: [/* @__PURE__ */ (0, $.jsx)("span", { dangerouslySetInnerHTML: { __html: Ce(J("manage:customSources.testing")) } }), J("manage:customSources.testing")]
			}) : null,
			c ? /* @__PURE__ */ (0, $.jsx)(De, {
				code: c,
				language: "json",
				label: J("manage:customSources.response")
			}) : null,
			m.error ? /* @__PURE__ */ (0, $.jsx)(f, { children: m.error }) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(_, { children: [/* @__PURE__ */ (0, $.jsx)(a, {
			variant: "secondary",
			type: "button",
			onClick: t,
			children: J("manage:shared.cancel")
		}), /* @__PURE__ */ (0, $.jsx)(a, {
			type: "submit",
			...F(m.busy === "save"),
			children: J("manage:customSources.saveSource")
		})] })]
	});
}
// src/react/scraping/scraping-page.tsx
var Le = [["peach", J("manage:customSources.peachProxy")], ["direct", J("manage:sourceSettings.direct")]];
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
var Be = [["paste", J("manage:sourceSettings.pasteCookie")], ["file", J("manage:sourceSettings.uploadFile")]], Ve = [C];
function He() {
	return /* @__PURE__ */ (0, $.jsx)(D, { source: "github" });
}
function Ue({ source: t, toast: n, open: r, onOpenChange: i }) {
	let o = t.source === "javdb", s = o || t.browser_login === !0, [c, l] = (0, Q.useState)(t.network), [u, m] = (0, Q.useState)(""), [h, v] = (0, Q.useState)(""), [b, S] = (0, Q.useState)(""), [re, ae] = (0, Q.useState)(Be[0][0]), [w, T] = (0, Q.useState)(""), [E, A] = (0, Q.useState)(""), j = (0, Q.useRef)(null);
	function M() {
		m(""), v(""), S(""), T(""), A(""), j.current && (j.current.value = "");
	}
	let N = Y({
		mutationFn: (e) => P(oe, {
			source: t.source,
			network: c,
			cookie: u,
			cookies_text: b,
			revoke: e,
			...h ? { api_key: h } : {}
		}),
		onSuccess: (e, r) => {
			K.setQueryData(C, (t) => t && {
				...t,
				sources: t.sources.map((t) => t.source === e.saved.source ? e.saved : t)
			}), M(), n(J(r ? t.accepts_api_key ? "manage:sourceSettings.apiKeyRemoved" : "manage:sourceSettings.cookieRevoked" : "manage:sourceSettings.saved"));
		}
	}), L = Y({ mutationFn: () => P(ie, {
		source: t.source,
		lookup: !0
	}) }), R = Y({ mutationFn: () => P(ie, {
		source: t.source,
		verify_session: !0
	}) }), B = ke(o ? ee : Oe(t.source), s && r, Ve), V = N.isPending || L.isPending || R.isPending || B.busy, he = (e) => {
		e.preventDefault(), V || (L.reset(), R.reset(), N.mutate(!1));
	}, H = () => {
		V || (L.reset(), R.reset(), N.mutate(!0));
	}, ge = () => {
		V || (N.reset(), L.mutate());
	};
	async function _e(e) {
		let t = e.currentTarget, n = t.files?.[0];
		if (S(""), A(""), !n) T("");
		else if (n.size > 262144) t.value = "", T(""), A(J("manage:sourceSettings.cookieTooLarge"));
		else try {
			let e = await n.text();
			S(e), T(n.name);
		} catch {
			A(J("manage:sourceSettings.cookieFileUnread"));
		}
	}
	let U = E || (N.error ? z(N.error) : "") || (L.error ? z(L.error) : "") || (R.error ? z(R.error) : "") || B.error, W = L.data?.results ?? [], G = R.data?.results[0], be = c === "peach" || t.accepts_cookie || t.accepts_api_key || t.browser || !!U || W.length > 0, q = I(t, "label"), xe = /* @__PURE__ */ (0, $.jsxs)("form", {
		"aria-label": q,
		noValidate: !0,
		onSubmit: he,
		className: "min-w-0 wrap-anywhere",
		children: [
			t.login ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex pb-2 pr-3",
				children: /* @__PURE__ */ (0, $.jsx)(p, {
					href: o ? new URL("/login", t.login).href : t.login,
					children: o ? J("manage:sourceSettings.javdbSignIn") : ze(t.login)
				})
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(ne, { children: /* @__PURE__ */ (0, $.jsx)(pe, {
				label: J("manage:sourceSettings.connectionMode"),
				children: /* @__PURE__ */ (0, $.jsx)(ue, {
					"aria-label": J("manage:sourceSettings.connectionMode"),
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
					children: [/* @__PURE__ */ (0, $.jsx)(k, {
						tone: "warning",
						children: J("manage:sourceSettings.coolingDown")
					}), /* @__PURE__ */ (0, $.jsx)("span", { children: J("manage:sourceSettings.retryAfter", { time: (/* @__PURE__ */ new Date(t.cooldown_until * 1e3)).toLocaleString(ye) }) })]
				})
			}) : null,
			be ? /* @__PURE__ */ (0, $.jsxs)(O, {
				divided: !0,
				children: [
					c === "peach" ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "self-start",
						children: /* @__PURE__ */ (0, $.jsx)(te, {
							href: "/settings/network#peachProxy",
							size: "small",
							trailingIcon: ve,
							children: J("manage:sourceSettings.setUpProxy")
						})
					}) : null,
					t.browser ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: J("manage:sourceSettings.browserVerification")
					}) : null,
					t.accepts_api_key ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
						/* @__PURE__ */ (0, $.jsx)("span", {
							className: "self-start",
							children: /* @__PURE__ */ (0, $.jsx)(k, {
								tone: t.api_key_saved ? "success" : "neutral",
								children: J(t.api_key_saved ? "manage:sourceSettings.apiKeySaved" : "manage:sourceSettings.apiKeyNotSet")
							})
						}),
						/* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							"data-copy-key": `source-settings.${t.source}.hint`,
							children: J(t.source === "theporndb" ? "manage:sourceSettings.thePornDbHint" : "manage:sourceSettings.stashDbHint")
						}),
						/* @__PURE__ */ (0, $.jsx)(y, {
							type: "password",
							label: J("manage:sourceSettings.apiKey"),
							autoComplete: "off",
							value: h,
							onChange: v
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
										children: t.cookie_saved ? J("manage:sourceSettings.cookieSaved") : J("manage:sourceSettings.cookieNotSet")
									})
								}),
								/* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-body-2-regular text-text-secondary",
									children: J(o ? "manage:sourceSettings.javdbSessionHint" : t.cookie_saved ? "manage:sourceSettings.signInUnverified" : "manage:sourceSettings.provideCookieHint")
								}),
								s ? /* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap gap-2",
									children: [/* @__PURE__ */ (0, $.jsx)(Ae, {
										login: B,
										disabled: V,
										onStart: R.reset
									}), o ? /* @__PURE__ */ (0, $.jsx)(a, {
										variant: "secondary",
										...F(V),
										onClick: () => {
											V || (N.reset(), R.mutate());
										},
										children: J("manage:sourceSettings.testJavdbSession")
									}) : null]
								}) : null,
								/* @__PURE__ */ (0, $.jsx)(je, {
									login: B,
									saved: t.cookie_saved
								}),
								G ? /* @__PURE__ */ (0, $.jsx)(x, {
									tone: G.ok ? "success" : G.kind === "unchecked" ? "neutral" : "warning",
									children: me(G, q)
								}) : null
							]
						}),
						/* @__PURE__ */ (0, $.jsx)(le, {
							"aria-label": J("manage:sourceSettings.cookieMethod"),
							value: re,
							onChange: (e) => {
								ae(e), M();
							},
							className: ce,
							children: Be.map(([t, n]) => /* @__PURE__ */ (0, $.jsx)(e, {
								value: t,
								className: se,
								children: n
							}, t))
						}),
						re === "paste" ? /* @__PURE__ */ (0, $.jsx)(y, {
							type: "password",
							label: "Cookie",
							autoComplete: "off",
							value: u,
							onChange: m
						}) : /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex flex-col gap-2",
							children: [
								/* @__PURE__ */ (0, $.jsx)(g, { children: J("manage:sourceSettings.cookieFileLabel") }),
								/* @__PURE__ */ (0, $.jsxs)("div", {
									className: "flex flex-wrap items-center gap-3",
									children: [/* @__PURE__ */ (0, $.jsx)(a, {
										variant: "secondary",
										onClick: () => j.current?.click(),
										children: J("manage:sourceSettings.chooseFile")
									}), /* @__PURE__ */ (0, $.jsx)("span", {
										className: "min-w-0 text-body-2-regular break-all text-text-secondary",
										children: w || J("manage:sourceSettings.noFileChosen")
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
										_e(e);
									}
								})
							]
						})
					] }) : null,
					U ? /* @__PURE__ */ (0, $.jsx)(f, { children: U }) : null,
					W.map((e) => {
						let n = e.kind === "unchecked" ? "neutral" : e.ok ? "success" : "error", r = e.target === "lookup" ? J(e.ok ? "manage:sourceSettings.sampleMatched" : "manage:sourceSettings.sampleFailed") : e.kind === "unchecked" ? J("manage:sourceSettings.unchecked") : e.ok ? J("manage:sourceSettings.reachable") : J("manage:sourceSettings.connectionFailed");
						return /* @__PURE__ */ (0, $.jsx)(x, {
							tone: n,
							children: /* @__PURE__ */ (0, $.jsxs)("span", {
								className: "flex flex-col items-start gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(Te, {
									tone: n,
									children: r
								}), /* @__PURE__ */ (0, $.jsx)("span", { children: me(e, I(t, "label")) })]
							})
						}, e.label);
					})
				]
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)(_, { children: [
				t.api_key_saved ? /* @__PURE__ */ (0, $.jsx)(a, {
					variant: "secondary",
					onClick: H,
					...F(V),
					children: J("manage:sourceSettings.removeApiKey")
				}) : null,
				t.accepts_cookie && t.cookie_saved ? /* @__PURE__ */ (0, $.jsx)(a, {
					variant: "secondary",
					onClick: H,
					...F(V),
					children: J("manage:sourceSettings.revokeCookie")
				}) : null,
				/* @__PURE__ */ (0, $.jsx)(a, {
					variant: "secondary",
					onClick: ge,
					...F(V),
					children: J("manage:sourceSettings.testConnection")
				}),
				/* @__PURE__ */ (0, $.jsx)(a, {
					type: "submit",
					...F(V),
					children: J("manage:shared.save")
				})
			] })
		]
	});
	return /* @__PURE__ */ (0, $.jsx)("div", {
		id: `source-${t.source}`,
		className: "[&_summary]:pr-3",
		children: /* @__PURE__ */ (0, $.jsx)(fe, { children: /* @__PURE__ */ (0, $.jsx)(d, {
			isOpen: r,
			onOpenChange: i,
			trailing: !0,
			contentClassName: "pt-0",
			summary: /* @__PURE__ */ (0, $.jsxs)("span", {
				className: "flex min-w-0 items-center gap-2 py-3 pr-2 text-body-medium text-text-primary",
				children: [/* @__PURE__ */ (0, $.jsx)(D, { source: t.source }), /* @__PURE__ */ (0, $.jsx)("span", { children: q })]
			}),
			children: xe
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
	let n = I(e, "label");
	return t.target === "cdn" ? J("manage:connectionCheck.hdImages", { source: n }) : n;
}
function qe({ toast: e }) {
	let { job: t, running: n, start: r, query: i } = Z({
		queryKey: o,
		queryFn: ({ signal: e }) => he(e),
		start: (e) => P(re, { retry_failed: e }),
		onFinish: (t) => {
			K.invalidateQueries({
				queryKey: C,
				exact: !0
			}), t.status === "complete" && e(t.failed ? J("manage:connectionCheck.doneWithFailures", { count: t.failed }) : J("manage:connectionCheck.doneAllReachable"));
		}
	}), s = (e) => {
		e.preventDefault(), !i.data || n || r.isPending || r.mutate(!1);
	}, c = (t?.results ?? []).flatMap((e) => e.results.map((t) => ({
		source: e.source,
		name: Ke(e, t),
		check: t
	}))), l = (e, t) => /* @__PURE__ */ (0, $.jsxs)("span", {
		className: "inline-flex min-w-0 items-center gap-1.5",
		children: [/* @__PURE__ */ (0, $.jsx)(D, { source: e }), t]
	}), u = c.filter(({ check: e }) => e.outcome === "ok"), f = c.some(({ check: e }) => e.outcome === "network" || e.outcome === "http" && e.reason !== "rate_limited"), p = c.filter(({ check: e }) => e.outcome !== "ok").sort((e, t) => Ge.indexOf(e.check.outcome) - Ge.indexOf(t.check.outcome)), g = r.error ? z(r.error) : i.error ? z(i.error) : t?.status === "failed" ? U(t, "error") || J("manage:connectionCheck.notFinished") : "", y = t?.status === "complete" && t.completed_at ? [G((/* @__PURE__ */ new Date(t.completed_at * 1e3)).toISOString()), t.elapsed_s === void 0 ? "" : J("manage:connectionCheck.elapsed", { seconds: t.elapsed_s.toFixed(1) })].filter(Boolean).join(" · ") : "";
	return /* @__PURE__ */ (0, $.jsxs)(w, {
		id: "check-all",
		title: J("manage:connectionCheck.title"),
		onSubmit: s,
		children: [/* @__PURE__ */ (0, $.jsxs)(O, { children: [
			i.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": J("manage:connectionCheck.loadingStatus"),
				"data-skeleton": "",
				className: "skeleton-sheen h-6 rounded-md"
			}) : null,
			/* @__PURE__ */ (0, $.jsx)(v, { children: J("manage:connectionCheck.help") }),
			n ? /* @__PURE__ */ (0, $.jsx)(A, {
				embedded: !0,
				kind: "radar",
				value: t?.checked ?? 0,
				total: t?.total ?? 0,
				label: J("manage:connectionCheck.checkedCount", {
					checked: t?.checked ?? 0,
					count: t?.total ?? 0
				})
			}) : null,
			g ? /* @__PURE__ */ (0, $.jsx)(x, {
				tone: "error",
				children: g
			}) : null,
			c.length ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "flex flex-wrap gap-2",
				children: Ge.map((e) => {
					let t = c.filter(({ check: t }) => t.outcome === e).length;
					return t ? /* @__PURE__ */ (0, $.jsxs)(k, {
						tone: We[e],
						children: [
							I(c.find(({ check: t }) => t.outcome === e)?.check, "outcome_label"),
							" ",
							t
						]
					}, e) : null;
				})
			}) : null,
			p.length ? /* @__PURE__ */ (0, $.jsx)("ul", {
				className: "flex min-w-0 flex-col",
				children: p.map(({ source: e, name: t, check: n }) => /* @__PURE__ */ (0, $.jsx)(b, {
					title: l(e, t),
					children: /* @__PURE__ */ (0, $.jsxs)("span", {
						className: "flex flex-wrap items-center gap-2",
						children: [
							/* @__PURE__ */ (0, $.jsx)(k, {
								tone: We[n.outcome],
								children: I(n, "outcome_label")
							}),
							n.outcome === "auth" ? /* @__PURE__ */ (0, $.jsx)("a", {
								href: `#source-${e}`,
								className: "underline",
								children: J("manage:connectionCheck.openSource")
							}) : null,
							n.message ? /* @__PURE__ */ (0, $.jsx)("span", {
								className: "text-body-2-regular text-text-secondary",
								children: I(n, "message")
							}) : null
						]
					})
				}, t))
			}) : null,
			u.length ? /* @__PURE__ */ (0, $.jsx)(d, {
				summary: J("manage:connectionCheck.reachableCount", { count: u.length }),
				children: /* @__PURE__ */ (0, $.jsx)(h, { children: u.map(({ source: e, name: t, check: n }) => /* @__PURE__ */ (0, $.jsx)(m, {
					term: l(e, t),
					children: [n.width ? `${n.width} × ${n.height}` : "", n.elapsed_s === void 0 ? "" : J("manage:connectionCheck.seconds", { seconds: n.elapsed_s.toFixed(2) })].filter(Boolean).join(" · ")
				}, t)) })
			}) : null
		] }), /* @__PURE__ */ (0, $.jsxs)(_, {
			status: y ? J("manage:connectionCheck.lastChecked", { time: y }) : void 0,
			children: [f ? /* @__PURE__ */ (0, $.jsx)(a, {
				variant: "secondary",
				disabled: n || r.isPending,
				onClick: () => r.mutate(!0),
				children: J("manage:connectionCheck.retryFailed")
			}) : null, /* @__PURE__ */ (0, $.jsx)(a, {
				type: "submit",
				disabled: !i.data,
				...F(n || r.isPending),
				children: J("manage:connectionCheck.checkAll")
			})]
		})]
	});
}
var Je = (e) => Se(e.result_code ?? "", e.result ?? "", e.result_params), Ye = (e) => be(e.error_parts, U(e, "error"));
function Xe({ toast: e }) {
	let [t, n] = (0, Q.useState)(""), { running: r, outcome: o, start: c, query: l } = Z({
		queryKey: s,
		queryFn: ({ signal: e }) => H(e),
		start: () => P(ae, { code: t }),
		onFinish: (t) => {
			t.status === "complete" && e(Je(t) || J("manage:hdCover.fetched"));
		}
	}), u = (e) => {
		e.preventDefault(), l.data && !r && !c.isPending && t.trim() && c.mutate();
	}, d = c.isPending || c.isError ? null : o, f = c.error ? z(c.error) : l.error ? z(l.error) : d?.status === "failed" ? Ye(d) || J("manage:hdCover.notFound") : "";
	return /* @__PURE__ */ (0, $.jsx)(w, {
		id: "hd-cover",
		title: J("manage:hdCover.title"),
		onSubmit: u,
		children: /* @__PURE__ */ (0, $.jsxs)(O, { children: [
			l.isPending ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "status",
				"aria-label": J("manage:hdCover.loadingStatus"),
				"data-skeleton": "",
				className: "skeleton-sheen h-6 rounded-md"
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex flex-wrap items-end gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)("div", {
					className: "min-w-0 flex-1",
					children: /* @__PURE__ */ (0, $.jsx)(y, {
						"aria-label": J("manage:hdCover.codeLabel"),
						isRequired: !0,
						isDisabled: r,
						value: t,
						onChange: n,
						placeholder: J("manage:hdCover.codePlaceholder")
					})
				}), /* @__PURE__ */ (0, $.jsx)(a, {
					type: "submit",
					disabled: !l.data || !t.trim(),
					leadingIcon: c.isPending ? i : void 0,
					...F(r || c.isPending),
					children: J("manage:hdCover.fetchCover")
				})]
			}),
			r ? /* @__PURE__ */ (0, $.jsx)(A, {
				embedded: !0,
				kind: M("scraping-cover"),
				label: J("manage:hdCover.fetching")
			}) : null,
			f ? /* @__PURE__ */ (0, $.jsx)(x, {
				tone: "error",
				children: f
			}) : null,
			d?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(x, {
				tone: "success",
				children: Je(d) || J("manage:hdCover.fetched")
			}) : null
		] })
	});
}
function Ze({ toast: e }) {
	let { query: o, running: s, outcome: c, start: l } = Z({
		queryKey: n,
		queryFn: ({ signal: e }) => V(e),
		start: () => P(r, {}),
		jobOf: (e) => e.job,
		withJob: (e, t) => e && {
			...e,
			job: t
		},
		onFinish: (t) => {
			t.status === "complete" && e(I(t, "result") || J("manage:amaneRuntime.rebuilt"));
		}
	}), u = Y({ mutationFn: () => P(t, {}) }), f = o.data;
	if (!f) return o.error ? /* @__PURE__ */ (0, $.jsx)(w, {
		id: "amane",
		title: "amane",
		children: /* @__PURE__ */ (0, $.jsx)(O, { children: /* @__PURE__ */ (0, $.jsx)(x, {
			tone: "error",
			children: z(o.error)
		}) })
	}) : null;
	let g = s || l.isPending || u.isPending, y = l.isPending || l.isError ? null : c, b = l.error ? z(l.error) : u.error ? z(u.error) : y?.status === "failed" ? U(y, "error") || J("manage:amaneRuntime.rebuildNotFinished") : "";
	return /* @__PURE__ */ (0, $.jsxs)(w, {
		id: "amane",
		title: "amane",
		aside: /* @__PURE__ */ (0, $.jsx)(p, {
			href: f.repository,
			leadingIcon: He,
			children: f.repository
		}),
		children: [
			/* @__PURE__ */ (0, $.jsxs)(h, { children: [
				/* @__PURE__ */ (0, $.jsx)(m, {
					term: J("manage:amaneRuntime.installedVersion"),
					children: f.installed_version || J("manage:amaneRuntime.notInstalled")
				}),
				/* @__PURE__ */ (0, $.jsx)(m, {
					term: J("manage:amaneRuntime.latestVersion"),
					children: u.data ? I(u.data, "latest") : J("manage:amaneRuntime.notChecked")
				}),
				/* @__PURE__ */ (0, $.jsx)(m, {
					term: J("manage:amaneRuntime.runtime"),
					children: f.installed ? J("manage:amaneRuntime.installed") : J("manage:amaneRuntime.notInstalled")
				}),
				/* @__PURE__ */ (0, $.jsx)(m, {
					term: J("manage:amaneRuntime.builtInSites"),
					children: J("manage:amaneRuntime.siteCount", { count: f.sites.length })
				})
			] }),
			/* @__PURE__ */ (0, $.jsxs)(O, {
				divided: !0,
				children: [
					f.sites.length ? /* @__PURE__ */ (0, $.jsx)(d, {
						summary: J("manage:amaneRuntime.showSites"),
						children: /* @__PURE__ */ (0, $.jsx)("p", {
							className: "text-body-2-regular text-text-secondary",
							children: W(f.sites.map((e) => I(e, "label")))
						})
					}) : null,
					f.problem ? /* @__PURE__ */ (0, $.jsx)(x, {
						tone: "error",
						children: f.problem
					}) : /* @__PURE__ */ (0, $.jsx)(v, { children: J("manage:amaneRuntime.help", {
						license: f.license,
						version: f.version
					}) }),
					s ? /* @__PURE__ */ (0, $.jsx)(A, {
						embedded: !0,
						kind: M("amane-bridge"),
						label: J("manage:amaneRuntime.rebuilding")
					}) : null,
					b ? /* @__PURE__ */ (0, $.jsx)(x, {
						tone: "error",
						children: b
					}) : null,
					y?.status === "complete" ? /* @__PURE__ */ (0, $.jsx)(x, {
						tone: "success",
						children: I(y, "result") || J("manage:amaneRuntime.rebuilt")
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)(_, { children: [/* @__PURE__ */ (0, $.jsx)(a, {
				variant: "secondary",
				onClick: () => {
					g || u.mutate();
				},
				...F(u.isPending),
				children: J("manage:amaneRuntime.checkUpstream")
			}), /* @__PURE__ */ (0, $.jsx)(a, {
				disabled: !!f.problem,
				onClick: () => {
					g || l.mutate();
				},
				leadingIcon: l.isPending ? i : void 0,
				...F(s || l.isPending),
				children: f.installed ? J("manage:amaneRuntime.reinstall") : J("manage:amaneRuntime.install")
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
	let t = X({
		queryKey: C,
		queryFn: ({ signal: e }) => _e(e)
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
		title: J("manage:scrapingSources.loadFailedTitle"),
		children: t.error ? z(t.error) : J("manage:scrapingSources.loadFailed")
	}) });
	let o = Qe.map(({ id: e, sources: t }) => ({
		id: `source-group-${e}`,
		title: J(`manage:scrapingSources.groups.${e}`),
		sources: t.flatMap((e) => {
			let t = a.sources.find((t) => t.source === e);
			return t ? [t] : [];
		})
	})), s = new Set(o.flatMap((e) => e.sources.map((e) => e.source))), c = a.sources.filter((e) => !s.has(e.source));
	c.length && o.push({
		id: "source-group-other",
		title: J("manage:scrapingSources.groups.other"),
		sources: c
	});
	let l = o.filter((e) => e.sources.length), u = J("manage:scrapingSources.groups.tools");
	return /* @__PURE__ */ (0, $.jsxs)(Ee, { children: [/* @__PURE__ */ (0, $.jsx)("p", {
		className: "text-body-2-regular text-text-secondary",
		children: J("manage:scrapingSources.proxyHint")
	}), /* @__PURE__ */ (0, $.jsxs)(T, {
		label: J("manage:scrapingSources.contents"),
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

//# debugId=52069904-ef9d-4ce7-85d5-856fae50d172