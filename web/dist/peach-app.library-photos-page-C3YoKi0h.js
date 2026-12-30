(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "851468ee-55b2-424b-a8d8-bfa821de1ddc", e._sentryDebugIdIdentifier = "sentry-dbid-851468ee-55b2-424b-a8d8-bfa821de1ddc");
	} catch {}
})();
import { Ea as e, EmptyState as t, GroupHead as n, LoadMore as r, PhotoCell as i, QueryErrorNote as a, __toESM as o, api as s, codedText as c, openPhotoLightbox as l, queryClient as u, require_jsx_runtime as d, require_react as f, t as p, useInfiniteQuery as m } from "./peach-app.js";
import { Page as h } from "./peach-app.page-QAncjzM1.js";
// src/react/library-photos/library-photos-page.tsx
var g = /* @__PURE__ */ o(f(), 1), _ = d(), v = 120, y = () => sessionStorage.getItem("peach.library") || "", b = (e) => ["library-photos", e], x = (e) => ({
	queryKey: b(e),
	queryFn: ({ pageParam: t, signal: n }) => s(`/api/library-photos?library=${encodeURIComponent(e)}&limit=${v}&offset=${t}`, { signal: n }),
	initialPageParam: 0,
	getNextPageParam: (e, t) => e.has_more && !e.error ? t.reduce((e, t) => e + (t.items || []).length, 0) : void 0,
	staleTime: 6e4
});
async function S() {
	await u.prefetchInfiniteQuery(x(y()));
}
var C = () => {}, w = (e) => ({
	src: `/photo?id=${e.id}`,
	thumb: `/photo-thumb?id=${e.id}`,
	name: e.name,
	asset: e
});
function T({ revealSource: o }) {
	let s = y(), u = m(x(s)), d = u.data?.pages || [], f = d[0], v = (0, g.useMemo)(() => d.flatMap((e) => e.items || []), [d]), b = (0, g.useMemo)(() => new Map((f?.sets || []).map((e) => [e.id, e])), [f]), [S, T] = (0, g.useState)(() => /* @__PURE__ */ new Set()), E = (0, g.useCallback)((e) => T((t) => t.has(e) ? t : new Set(t).add(e)), []), D = (0, g.useCallback)((e) => {
		l(e, v.map(w), { revealSource: o });
	}, [v, o]), O = sessionStorage.getItem("peach.library-label") || p("shell:routeTitle.album");
	if (u.isError || f?.error) return /* @__PURE__ */ (0, _.jsx)(h, { children: /* @__PURE__ */ (0, _.jsx)(a, {
		titleKey: "catalog:libraryPhotos.loadFailed",
		query: u,
		reason: f?.error
	}) });
	if (!f) return /* @__PURE__ */ (0, _.jsx)(h, { children: /* @__PURE__ */ (0, _.jsx)("div", {
		"data-photo-wall": "",
		"data-size": "small",
		"data-layout": "masonry",
		"aria-busy": "true"
	}) });
	let k = [];
	return v.forEach((e, t) => {
		let n = k[k.length - 1];
		n && n.set === e.set ? n.to = t + 1 : k.push({
			set: e.set,
			from: t,
			to: t + 1
		});
	}), /* @__PURE__ */ (0, _.jsxs)(h, { children: [
		/* @__PURE__ */ (0, _.jsxs)("header", {
			className: "flex items-baseline gap-3",
			children: [/* @__PURE__ */ (0, _.jsx)("h2", {
				className: "text-display-4-medium text-text-primary",
				children: O
			}), /* @__PURE__ */ (0, _.jsx)("span", {
				className: "text-body-2-regular text-text-secondary",
				children: p("catalog:entityPhotos.imageCount", { count: f.total || 0 })
			})]
		}),
		v.length ? k.map(({ set: e, from: t, to: r }) => {
			let a = b.get(e);
			return /* @__PURE__ */ (0, _.jsxs)("section", {
				className: "flex flex-col gap-3",
				children: [b.size > 1 && a ? /* @__PURE__ */ (0, _.jsx)(n, {
					label: c(a, "title"),
					meta: p("catalog:entityPhotos.imageCount", { count: a.n })
				}) : null, /* @__PURE__ */ (0, _.jsx)("div", {
					"data-photo-wall": "",
					"data-size": "small",
					"data-layout": "masonry",
					children: v.slice(t, r).map((e, n) => /* @__PURE__ */ (0, _.jsx)(i, {
						item: e,
						index: t + n,
						lost: S.has(t + n),
						onLose: E,
						onOpen: D,
						selectMode: !1,
						selected: !1,
						onPick: C
					}, e.id))
				})]
			}, `${e}-${t}`);
		}) : /* @__PURE__ */ (0, _.jsx)(t, {
			icon: e,
			title: p("catalog:libraryPhotos.empty")
		}),
		u.hasNextPage ? /* @__PURE__ */ (0, _.jsx)(r, {
			entity: !1,
			load: async () => {
				await u.fetchNextPage();
			},
			enabled: () => !u.isFetchingNextPage
		}, v.length) : null
	] });
}
export { T as LibraryPhotosPage, b as libraryPhotosKey, S as prefetchLibraryPhotos };

//# debugId=851468ee-55b2-424b-a8d8-bfa821de1ddc