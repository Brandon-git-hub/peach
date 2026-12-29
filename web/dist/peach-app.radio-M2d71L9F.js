(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "4aa37345-2509-4a34-b8f6-a7c2507bf2a4", e._sentryDebugIdIdentifier = "sentry-dbid-4aa37345-2509-4a34-b8f6-a7c2507bf2a4");
	} catch {}
})();
import { $fe21c36db05242bb$export$a98f0dcb43a68a25 as e, cx as t, require_jsx_runtime as n } from "./peach-app.js";
// src/react/boardui/components/base/radio/radio.tsx
var r = n(), i = {
	sm: {
		dot: "size-3.5",
		inner: "size-[5px]",
		selected: "bg-gradient-to-b from-accent-500 to-accent-600 shadow-[inset_0px_0px_0px_0.875px_var(--color-accent-500),inset_0px_1.75px_0px_0px_rgba(255,255,255,0.25)]",
		border: "border-[0.875px]",
		gap: "gap-2",
		label: "text-body-2-medium"
	},
	md: {
		dot: "size-4",
		inner: "size-1.5",
		selected: "bg-gradient-to-b from-accent-500 to-accent-600 shadow-[inset_0px_0px_0px_1px_var(--color-accent-500),inset_0px_2px_0px_0px_rgba(255,255,255,0.25)]",
		border: "border",
		gap: "gap-2",
		label: "text-body-medium"
	}
};
function a({ selected: e = !1, size: n = "sm", focusVisible: a = !1, className: o }) {
	let s = i[n];
	return /* @__PURE__ */ (0, r.jsxs)("span", {
		"aria-hidden": !0,
		className: t("relative flex shrink-0 items-center justify-center rounded-full", s.dot, a && "ring-2 ring-border-focus-ring ring-offset-2", o),
		children: [
			/* @__PURE__ */ (0, r.jsx)("span", { className: t("absolute inset-0 rounded-full border-border-checkbox-default bg-background-primary-default shadow-xs", "transition-opacity duration-200 ease", s.border, e && "opacity-0") }),
			/* @__PURE__ */ (0, r.jsx)("span", { className: t("absolute inset-0 rounded-full", "transition-opacity duration-200 ease", s.selected, !e && "opacity-0") }),
			/* @__PURE__ */ (0, r.jsx)("span", { className: t("absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-control-indicator-background", "transition-[scale,opacity] duration-200 ease", s.inner, e ? "scale-100 opacity-100" : "scale-0 opacity-0") })
		]
	});
}
function o({ className: n, children: i, ref: a, ...o }) {
	return /* @__PURE__ */ (0, r.jsx)(e, {
		ref: a,
		...o,
		className: (e) => t("flex flex-col gap-2", typeof n == "function" ? n(e) : n),
		children: i
	});
}
export { a as RadioDot, o as RadioGroup };

//# debugId=4aa37345-2509-4a34-b8f6-a7c2507bf2a4