(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "7f61a12e-d511-418c-89f4-9e5b78d271e7", e._sentryDebugIdIdentifier = "sentry-dbid-7f61a12e-d511-418c-89f4-9e5b78d271e7");
	} catch {}
})();
import { $b4f18e3395fe64d7$export$3d96ec278d3efce4 as e, $b4f18e3395fe64d7$export$3e41faf802a29e71 as t, $b4f18e3395fe64d7$export$b2539bed5023c21c as n, $b4f18e3395fe64d7$export$e51a686c67fdaa2d as r, AnimatedItems as i, ButtonLink as a, CHART_CARD as o, CHART_COLORS as s, CategoryTick as c, Cell as l, ChartBackground as u, ChartContainer as d, ChartEmpty as f, ChartHead as p, ChartLegend as m, ChartLegendContent as h, ChartTip as g, ChartTooltip as _, ChartTooltipContent as v, DataLabelColorsContextProvider as y, DataLabelThemeContextProvider as b, DefaultZIndexes as x, Dot as S, EmptyState as C, EntryFillDefinitions as w, EvilBarChart as T, FillObjectDefinition as E, FillObjectPaint as ee, LOC as te, LabelListFromLabelProp as D, Layer as O, LoadingIndicator as ne, MEDIA_SOURCE_ICONS as k, NR as re, PolarLabelListContextProvider as ie, Progress as ae, QueryErrorNote as oe, RegisterGraphicalItemId as se, SEGMENT as ce, SEGMENTED_TRACK as le, STATS_KEY as ue, STAT_STRIP as de, Sector as A, SegmentedTabList as fe, SetPolarGraphicalItem as pe, SetPolarLegendPayload as me, SetTooltipEntrySettings as he, Shape as ge, SourceMark as _e, StatCard as ve, StatusLabel as ye, TIP_SURFACE as be, TIP_SWATCH as xe, Text as Se, TipRow as Ce, Xc as we, Xt as Te, ZIndexLayer as Ee, _8 as De, __toESM as Oe, adaptEventsOfChild as ke, addAngleAxis as Ae, arrayTooltipSearcher as je, bandRows as Me, cardClass as Ne, categoryAxisWidth as Pe, clsx as j, codedText as Fe, combineAllBarPositions as Ie, combineAxisTicks as Le, combineBarPosition as Re, combineBarSizeList as ze, combineCategoricalDomain as Be, combineConfiguredScale as Ve, combineGraphicalItemTicks as He, combineStackedData as Ue, createSelector as M, defaultPolarAngleAxisProps as We, degreeToRadian as Ge, f1 as Ke, fetchStats as qe, findAllByType as Je, fmtCount as N, fmtSize as P, getActiveStyleOverrides as Ye, getAxisTypeBasedOnLayout as Xe, getBandSizeOfAxis as Ze, getBaseValueOfBar as Qe, getCateCoordinateOfBar as $e, getClassNameFromUnknown as et, getColorsCount as tt, getEntryColor as nt, getEntryFillId as rt, getEntryFillObject as it, getEntryShapeColors as at, getEntryStyleOverrides as ot, getFillUrl as st, getNormalizedStackId as ct, getSeriesFillId as lt, getTooltipNameProp as ut, getValueByDataKey as dt, getZIndexFromUnknown as ft, hasEntryFillObjects as pt, interfaceLanguage as mt, interpolate as ht, isCategoricalAxis as gt, isNullish as _t, known as vt, lengthRows as yt, mM as bt, matchAppend as xt, mathSign as St, mediumRows as Ct, noop as wt, omit as Tt, omitEntrySvgProps as Et, percentText as Dt, pickAxisType as Ot, playedFor as kt, playedItemUrl as At, polarToCartesian as jt, radialArc as Mt, radialBarSize as Nt, radialCeiling as Pt, radialSlices as Ft, reachedShare as It, readEntryFill as Lt, rechartsScaleFactory as Rt, removeAngleAxis as zt, replayRows as Bt, require_jsx_runtime as Vt, require_react as Ht, resolveDefaultProps as Ut, roundTemplateLiteral as Wt, selectActiveTooltipIndex as Gt, selectAngleAxis as Kt, selectAngleAxisRangeWithReversed as qt, selectBarCategoryGap as Jt, selectBarGap as Yt, selectChartDataAndAlwaysIgnoreIndexes as Xt, selectChartDataWithIndexes as Zt, selectChartLayout as F, selectDuplicateDomain as Qt, selectPolarViewBox as $t, selectRadiusAxis as en, selectRadiusAxisRangeWithReversed as tn, selectRealScaleType as nn, selectRenderableAxisSettings as rn, selectRootBarSize as an, selectRootMaxBarSize as on, settingsPath as sn, sliceConfig as cn, sliceKey as ln, splitFill as un, statCardClass as dn, statsSkeleton as fn, svgPropertiesAndEvents as pn, svgPropertiesNoEvents as I, svgPropertiesNoEventsFromUnknown as mn, t as L, tone as hn, truncateByDomain as gn, uo as _n, useAnimationCallbacks as vn, useAppDispatch as yn, useAppSelector as R, useBackwardsCompatibleTheme as bn, useEffectiveDataKey as xn, useGraphicalItemIdentity as Sn, useGraphicalItemThemeFill as Cn, useIsPanorama as wn, useMouseClickItemDispatch as Tn, useMouseEnterItemDispatch as En, useMouseLeaveItemDispatch as Dn, usePolarChartLayout as On, useQuery as kn, useRechartsTheme as An, useSeriesLabelThemeResolver as jn, useThemedActiveStyles as Mn, useUnthemedColors as Nn, watchNote as Pn, watchedShare as Fn, withEntryFillColor as In } from "./peach-app.js";
import { ConnectionStatus as Ln } from "./peach-app.connection-status-BrXhLGSm.js";
import { Page as Rn } from "./peach-app.page-QAncjzM1.js";
import { PolarChart as zn, defaultPolarChartProps as Bn, selectPolarAppliedValues as Vn, selectPolarAxisCheckedDomain as Hn, selectPolarNiceTicks as Un, selectPolarStackGroups as Wn, selectUnfilteredPolarItems as Gn } from "./peach-app.PolarChart-CeCYLBHr.js";
// node_modules/recharts/es6/shape/Polygon.js
var z = /* @__PURE__ */ Oe(Ht()), Kn = [
	"points",
	"className",
	"baseLinePoints",
	"connectNulls"
], qn;
function B() {
	return B = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, B.apply(null, arguments);
}
function Jn(e, t) {
	if (e == null) return {};
	var n, r, i = Yn(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Yn(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function Xn(e, t) {
	return t ||= e.slice(0), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var Zn = (e) => e != null && e.x === +e.x && e.y === +e.y, Qn = function() {
	var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [], t = [[]];
	e.forEach((e) => {
		var n = t[t.length - 1];
		Zn(e) ? n && n.push(e) : n && n.length > 0 && t.push([]);
	});
	var n = e[0], r = t[t.length - 1];
	Zn(n) && r && r.push(n);
	var i = t[t.length - 1];
	return i && i.length <= 0 && (t = t.slice(0, -1)), t;
}, V = (e, t) => {
	var n = Qn(e);
	t && (n = [n.reduce((e, t) => [...e, ...t], [])]);
	var r = n.map((e) => e.reduce((e, t, n) => Wt(qn ||= Xn([
		"",
		"",
		"",
		",",
		""
	]), e, n === 0 ? "M" : "L", t.x, t.y), "")).join("");
	return n.length === 1 ? `${r}Z` : r;
}, $n = (e, t, n) => {
	var r = V(e, n);
	return `${r.slice(-1) === "Z" ? r.slice(0, -1) : r}L${V(Array.from(t).reverse(), n).slice(1)}`;
}, er = (e) => {
	var t = e.points, n = e.className, r = e.baseLinePoints, i = e.connectNulls, a = Jn(e, Kn);
	if (!t || !t.length) return null;
	var o = j("recharts-polygon", n);
	if (r && r.length) {
		var s = a.stroke && a.stroke !== "none", c = $n(t, r, i);
		return /*#__PURE__*/ z.createElement("g", { className: o }, /*#__PURE__*/ z.createElement("path", B({}, pn(a), {
			fill: c.slice(-1) === "Z" ? a.fill : "none",
			stroke: "none",
			d: c
		})), s ? /*#__PURE__*/ z.createElement("path", B({}, pn(a), {
			fill: "none",
			d: V(t, i)
		})) : null, s ? /*#__PURE__*/ z.createElement("path", B({}, pn(a), {
			fill: "none",
			d: V(r, i)
		})) : null);
	}
	var l = V(t, i);
	return /*#__PURE__*/ z.createElement("path", B({}, pn(a), {
		fill: l.slice(-1) === "Z" ? a.fill : "none",
		className: o,
		d: l
	}));
}, tr = (e) => {
	var t = e.fill;
	return typeof t == "object" && t ? /*#__PURE__*/ z.createElement(ee, { fill: t }, (t) => /*#__PURE__*/ z.createElement(er, B({}, e, { fill: t }))) : /*#__PURE__*/ z.createElement(er, B({}, e, { fill: t }));
}, nr = (e, t, n) => {
	switch (t) {
		case "angleAxis": return Kt(e, n);
		case "radiusAxis": return en(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, rr = (e, t, n) => {
	switch (t) {
		case "angleAxis": return qt(e, n);
		case "radiusAxis": return tn(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, ir = M([
	nr,
	nn,
	Hn,
	rr
], Ve), H = M([ir], Rt), ar = M([
	F,
	Vn,
	rn,
	Ot
], Be), or = M([
	F,
	nr,
	nn,
	H,
	Un,
	rr,
	Qt,
	ar,
	Ot
], Le), sr = M([or], (e) => {
	if (e) {
		var t = /* @__PURE__ */ new Map();
		return e.forEach((e) => {
			var n = (e.coordinate + 360) % 360;
			t.has(n) || t.set(n, e);
		}), Array.from(t.values());
	}
}), cr = M([
	F,
	nr,
	H,
	rr,
	Qt,
	ar,
	Ot
], He), lr = ["children", "type"], ur = ["ref"];
function U() {
	return U = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, U.apply(null, arguments);
}
function dr(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function W(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? dr(Object(n), !0).forEach(function(t) {
			fr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : dr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function fr(e, t, n) {
	return (t = pr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function pr(e) {
	var t = mr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function mr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function hr(e, t) {
	if (e == null) return {};
	var n, r, i = gr(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function gr(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var _r = 1e-5, vr = Math.cos(Ge(45)), yr = "angleAxis";
function br(e) {
	var t = yn(), n = On(), r = (0, z.useMemo)(() => {
		e.children;
		var t = e.type, r = hr(e, lr), i = Xe(n, "angleAxis", t);
		if (i != null) return W(W({}, r), {}, { type: i });
	}, [e, n]), i = r === R((e) => Kt(e, r?.id));
	return (0, z.useEffect)(() => r == null ? wt : (t(Ae(r)), () => {
		t(zt(r));
	}), [t, r]), i ? e.children : null;
}
var xr = (e, t) => {
	var n = t.cx, r = t.cy, i = t.radius, a = t.orientation, o = t.tickSize || 8, s = jt(n, r, i, e.coordinate), c = jt(n, r, i + (a === "inner" ? -1 : 1) * o, e.coordinate);
	return {
		x1: s.x,
		y1: s.y,
		x2: c.x,
		y2: c.y
	};
}, Sr = (e, t) => {
	var n = Math.cos(Ge(-e.coordinate));
	return n > _r ? t === "outer" ? "start" : "end" : n < -_r ? t === "outer" ? "end" : "start" : "middle";
}, Cr = (e) => {
	var t = Math.cos(Ge(-e.coordinate)), n = Math.sin(Ge(-e.coordinate));
	return Math.abs(t) <= vr ? n > 0 ? "start" : "end" : "middle";
}, wr = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = e.axisLineType, a = e.axisLine, o = e.ticks;
	if (!a) return null;
	var s = W(W({}, I(e)), {}, { fill: "none" }, I(a));
	if (i === "circle") return /*#__PURE__*/ z.createElement(S, U({ className: "recharts-polar-angle-axis-line" }, s, {
		cx: t,
		cy: n,
		r
	}));
	var c = o.map((e) => jt(t, n, r, e.coordinate));
	return /*#__PURE__*/ z.createElement(tr, U({ className: "recharts-polar-angle-axis-line" }, s, { points: c }));
}, Tr = (e) => {
	var t = e.tick, n = e.tickProps, r = e.value;
	return t ? /*#__PURE__*/ z.isValidElement(t) ? /*#__PURE__*/ z.cloneElement(t, n) : typeof t == "function" ? t(n) : /*#__PURE__*/ z.createElement(Se, U({}, n, { className: "recharts-polar-angle-axis-tick-value" }), r) : null;
}, Er = (e) => {
	var t = e.tick, n = e.tickLine, r = e.tickFormatter, i = e.stroke, a = e.ticks, o = I(e);
	o.ref;
	var s = hr(o, ur), c = mn(t), l = W(W({}, s), {}, { fill: "none" }, I(n)), u = a.map((a, o) => {
		var u = xr(a, e), d = Sr(a, e.orientation), f = Cr(a), p = W(W(W({}, s), {}, {
			textAnchor: d,
			verticalAnchor: f,
			stroke: "none",
			fill: i
		}, c), {}, {
			index: o,
			payload: a,
			x: u.x2,
			y: u.y2
		});
		return /*#__PURE__*/ z.createElement(O, U({
			className: j("recharts-polar-angle-axis-tick", et(t)),
			key: `tick-${a.coordinate}`
		}, ke(e, a, o)), n && /*#__PURE__*/ z.createElement("line", U({ className: "recharts-polar-angle-axis-tick-line" }, l, u)), /*#__PURE__*/ z.createElement(Tr, {
			tick: t,
			tickProps: p,
			value: r ? r(a.value, o) : a.value
		}));
	});
	return /*#__PURE__*/ z.createElement(O, { className: "recharts-polar-angle-axis-ticks" }, u);
}, Dr = (e) => {
	var t = e.angleAxisId, n = R($t), r = R((e) => H(e, "angleAxis", t)), i = wn(), a = R((e) => sr(e, "angleAxis", t, i)), o = An();
	if (n == null || !a || !a.length || r == null) return null;
	var s = W(W(W({}, e), {}, { scale: r }, n), {}, {
		radius: n.outerRadius,
		ticks: a
	});
	return /*#__PURE__*/ z.createElement(Ee, { zIndex: s.zIndex }, /*#__PURE__*/ z.createElement(O, { className: j("recharts-polar-angle-axis", yr, s.className) }, /*#__PURE__*/ z.createElement(wr, U({}, o?.axis, s)), /*#__PURE__*/ z.createElement(Er, U({}, o?.axis, s))));
};
function Or(e) {
	var t = Ut(e, We);
	return /*#__PURE__*/ z.createElement(br, {
		id: t.angleAxisId,
		scale: t.scale,
		type: t.type,
		dataKey: t.dataKey,
		unit: void 0,
		name: t.name,
		allowDuplicatedCategory: !1,
		allowDataOverflow: !1,
		reversed: t.reversed,
		includeHidden: !1,
		allowDecimals: t.allowDecimals,
		tickCount: t.tickCount,
		niceTicks: t.niceTicks ?? "auto",
		ticks: t.ticks,
		tick: t.tick,
		domain: t.domain
	}, /*#__PURE__*/ z.createElement(Dr, t));
}
Or.displayName = "PolarAngleAxis";
// node_modules/recharts/es6/util/RadialBarUtils.js
var kr = ["option"];
function Ar(e, t) {
	if (e == null) return {};
	var n, r, i = jr(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function jr(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Mr = A;
function Nr(e) {
	return typeof e == "string" ? parseInt(e, 10) : e;
}
function Pr(e) {
	var t = e.option, n = Ar(e, kr);
	return /*#__PURE__*/ z.createElement(ge, {
		option: t,
		DefaultShape: Mr,
		shapeProps: n
	});
}
// node_modules/recharts/es6/state/selectors/radialBarSelectors.js
function Fr(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ir(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Fr(Object(n), !0).forEach(function(t) {
			Lr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Fr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Lr(e, t, n) {
	return (t = Rr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Rr(e) {
	var t = zr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function zr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Br = M([(e, t) => en(e, t), (e, t) => H(e, "radiusAxis", t)], (e, t) => {
	if (e != null && t != null) return Ir(Ir({}, e), {}, { scale: t });
}), Vr = (e, t) => cr(e, "radiusAxis", t, !1), Hr = M([(e, t, n) => Kt(e, n), (e, t, n) => H(e, "angleAxis", n)], (e, t) => {
	if (e != null && t != null) return Ir(Ir({}, e), {}, { scale: t });
}), Ur = (e, t, n) => or(e, "angleAxis", n, !1), Wr = M([Gn, (e, t, n, r) => r], (e, t) => {
	if (e.some((e) => e.type === "radialBar" && t.dataKey === e.dataKey && t.stackId === e.stackId)) return t;
}), Gr = M([
	F,
	Br,
	Vr,
	Hr,
	Ur
], (e, t, n, r, i) => gt(e, "radiusAxis") ? Ze(t, n, !1) : Ze(r, i, !1)), Kr = M([
	Hr,
	Br,
	F
], (e, t, n) => {
	var r = n === "radial" ? e : t;
	if (r != null && r.scale != null) return Qe({ numericAxis: r });
}), qr = (e, t, n, r, i) => i, Jr = (e, t, n, r, i) => n, Yr = (e, t, n, r, i) => t, Xr = (e, t, n, r, i) => r.maxBarSize, Zr = (e) => e.type === "radialBar", Qr = M([
	F,
	Gn,
	Jr,
	Yr
], (e, t, n, r) => t.filter((t) => e === "centric" ? t.angleAxisId === n : t.radiusAxisId === r).filter((e) => e.hide === !1).filter(Zr)), $r = M([
	Qr,
	an,
	() => void 0
], ze), ei = M([
	F,
	on,
	Hr,
	Ur,
	Br,
	Vr,
	Xr
], (e, t, n, r, i, a, o) => {
	var s = _t(o) ? t : o;
	return e === "centric" ? Ze(n, r, !0) ?? s ?? 0 : Ze(i, a, !0) ?? s ?? 0;
}), ti = M([
	$r,
	on,
	Yt,
	Jt,
	ei,
	Gr,
	Xr
], Ie), ni = M([ti, Wr], Re), ri = M([(e, t, n) => F(e) === "centric" ? Wn(e, "radiusAxis", t) : Wn(e, "angleAxis", n), Wr], Ue), ii = M([
	Hr,
	Ur,
	Br,
	Vr,
	Zt,
	Wr,
	Gr,
	F,
	Kr,
	$t,
	qr,
	ni,
	ri
], (e, t, n, r, i, a, o, s, c, l, u, d, f) => {
	var p = i.chartData, m = i.dataStartIndex, h = i.dataEndIndex;
	if (a == null || n == null || e == null || p == null || o == null || d == null || s !== "centric" && s !== "radial" || r == null || l == null) return [];
	var g = a.dataKey, _ = a.minAngle, v = a.minPointSize, y = l.cx, b = l.cy, x = l.startAngle, S = l.endAngle;
	return Oi({
		angleAxis: e,
		angleAxisTicks: t,
		bandSize: o,
		baseValue: c,
		cells: u,
		cx: y,
		cy: b,
		dataKey: g,
		dataStartIndex: m,
		displayedData: p.slice(m, h + 1),
		endAngle: S,
		layout: s,
		minAngle: _,
		minPointSize: v,
		pos: d,
		radiusAxis: n,
		radiusAxisTicks: r,
		stackedData: f,
		stackedDomain: f ? (s === "centric" ? n : e).scale.domain() : null,
		startAngle: x
	});
}), ai = M([Xt, (e, t) => t], (e, t) => {
	var n = e.chartData, r = e.dataStartIndex, i = e.dataEndIndex;
	if (n == null) return [];
	var a = n.slice(r, i + 1);
	return a.length === 0 ? [] : a.map((e) => ({
		type: t,
		value: e.name,
		payload: e
	}));
}), oi = [
	"shape",
	"activeShape",
	"cornerRadius",
	"id",
	"unthemedColors",
	"themedActiveStyles",
	"fillObject"
], si = [
	"onMouseEnter",
	"onClick",
	"onMouseLeave"
], ci = ["value", "background"];
function G() {
	return G = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, G.apply(null, arguments);
}
function li(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function K(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? li(Object(n), !0).forEach(function(t) {
			ui(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : li(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ui(e, t, n) {
	return (t = di(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function di(e) {
	var t = fi(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function fi(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function pi(e, t) {
	if (e == null) return {};
	var n, r, i = mi(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function mi(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var hi = [], gi = [];
function _i(e) {
	var t = e.showLabels, n = e.sectors, r = e.fill, i = e.stroke, a = e.unthemedColors, o = e.children, s = z.useMemo(() => ({
		hasFilledShapes: !0,
		getShapeColors: (e) => at(n[e], r, i, a)
	}), [
		n,
		r,
		i,
		a
	]), c = n.map((e) => ({
		value: e.value,
		payload: e.payload,
		parentViewBox: void 0,
		clockWise: !1,
		viewBox: {
			cx: e.cx,
			cy: e.cy,
			innerRadius: e.innerRadius,
			outerRadius: e.outerRadius,
			startAngle: e.startAngle,
			endAngle: e.endAngle,
			clockWise: !1
		},
		fill: e.fill
	}));
	return /*#__PURE__*/ z.createElement(ie, { value: t ? c : void 0 }, /*#__PURE__*/ z.createElement(y, { value: s }, o));
}
function vi(e) {
	var t = e.sectors, n = e.allOtherRadialBarProps, r = e.showLabels, i = e.animationElapsedTime, a = e.isAnimating, o = e.isEntrance, s = n.shape, c = n.activeShape, l = n.cornerRadius, u = n.id, d = n.unthemedColors, f = n.themedActiveStyles, p = n.fillObject, m = pi(n, oi), h = I(m), g = p == null ? h : K(K({}, h), {}, { fill: st(lt(u)) }), _ = R(Gt), v = n.onMouseEnter, y = n.onClick, b = n.onMouseLeave, S = pi(n, si), C = En(v, n.dataKey, u), w = Dn(b), T = Tn(y, n.dataKey, u);
	return t == null ? null : /*#__PURE__*/ z.createElement(_i, {
		showLabels: r,
		sectors: t,
		fill: m.fill,
		stroke: m.stroke,
		unthemedColors: d
	}, t.map((e, t) => {
		var n = !!(c && _ === String(t)), r = C(e, t), p = w(e, t), h = T(e, t), v = K(K(K(K(K(K(K({}, g), {}, { cornerRadius: Nr(l) }, ot(e, d)), e), Lt(e.payload).fillObject == null ? void 0 : { fill: st(rt(u, t)) }), n ? Ye(c, f, e) : void 0), ke(S, e, t)), {}, {
			onMouseEnter: r,
			onMouseLeave: p,
			onClick: h,
			className: j("recharts-radial-bar-sector", e.className),
			forceCornerRadius: m.forceCornerRadius,
			cornerIsExternal: m.cornerIsExternal,
			animationElapsedTime: i,
			isAnimating: a,
			isEntrance: o,
			isActive: n,
			option: n && c != null ? c : s,
			index: t
		});
		return n ? /*#__PURE__*/ z.createElement(Ee, {
			zIndex: x.activeBar,
			key: `sector-${t}`
		}, /*#__PURE__*/ z.createElement(Pr, v)) : /*#__PURE__*/ z.createElement(Pr, G({ key: `sector-${t}` }, v));
	}), /*#__PURE__*/ z.createElement(D, { label: n.label }), n.children);
}
var yi = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "removed" ? [] : e.status === "matched" ? [K(K({}, e.next), {}, {
	startAngle: ht(e.prev.startAngle, e.next.startAngle, t),
	endAngle: ht(e.prev.endAngle, e.next.endAngle, t)
})] : [K(K({}, e.next), {}, { endAngle: ht(e.next.startAngle, e.next.endAngle, t) })]);
function bi(e) {
	var t = e.props, n = e.previousSectorsRef, r = t.sectors, a = t.isAnimationActive, o = t.animationBegin, s = t.animationDuration, c = t.animationEasing, l = t.onAnimationStart, u = t.onAnimationEnd, d = vn(l, u), f = d.isAnimating, p = d.handleAnimationStart, m = d.handleAnimationEnd, h = On();
	return h == null ? null : /*#__PURE__*/ z.createElement(i, {
		animationInput: t,
		animationIdPrefix: "recharts-radialbar-",
		items: r,
		previousItemsRef: n,
		isAnimationActive: a,
		animationBegin: o,
		animationDuration: s,
		animationEasing: c,
		onAnimationStart: p,
		onAnimationEnd: m,
		animationInterpolateFn: t.animationInterpolateFn,
		animationMatchBy: t.animationMatchBy,
		layout: h
	}, (e, n, r) => /*#__PURE__*/ z.createElement(vi, {
		sectors: e,
		allOtherRadialBarProps: t,
		showLabels: !f,
		animationElapsedTime: n,
		isAnimating: f || n < 1,
		isEntrance: r
	}));
}
function xi(e) {
	var t = (0, z.useRef)(null);
	return /*#__PURE__*/ z.createElement(bi, {
		props: e,
		previousSectorsRef: t
	});
}
function Si(e) {
	var t = e.legendType, n = e.fill, r = e.stroke, i = e.unthemedColors, a = e.fillObject, o = e.children, s = z.useMemo(() => Je(o, l), [o]), c = R((e) => ai(e, t)), u = z.useMemo(() => c?.map((e, t) => {
		var o = K(K({}, e.payload), s[t]?.props);
		return K(K({}, e), {}, {
			color: nt(o, n, r, i),
			fill: it(o, a)
		});
	}) ?? gi, [
		c,
		s,
		n,
		r,
		i,
		a
	]);
	return /*#__PURE__*/ z.createElement(me, { legendPayload: u });
}
var Ci = /*#__PURE__*/ z.memo((e) => {
	var t = e.dataKey, n = e.sectors, r = e.stroke, i = e.strokeWidth, a = e.name, o = e.hide, s = e.fill, c = e.tooltipType, l = e.formatter, u = e.id, d = e.unthemedColors, f = {
		dataDefinedOnItem: n,
		getPosition: wt,
		getEntryColor: (e) => nt(e, s, r, d),
		settings: {
			graphicalItemId: u,
			stroke: r,
			strokeWidth: i,
			fill: s,
			nameKey: void 0,
			dataKey: t,
			name: ut(a, t),
			hide: o,
			type: c,
			color: s,
			unit: "",
			formatter: l
		}
	};
	return /*#__PURE__*/ z.createElement(he, { tooltipEntrySettings: f });
}), wi = { fill: "#eee" };
function Ti(e) {
	var t = e.sectors, n = e.allOtherRadialBarProps, r = n.cornerRadius, i = n.background, a = mn(i), o = bn((e) => e.barBackground, a ?? {}, wi);
	return t == null ? null : /*#__PURE__*/ z.createElement(Ee, { zIndex: ft(i, x.barBackground) }, t.map((e, t) => {
		e.value;
		var s = e.background, c = pi(e, ci);
		if (!s) return null;
		var l = K(K(K(K(K(K({ cornerRadius: Nr(r) }, Et(c)), o), s), a), ke(n, e, t)), {}, {
			index: t,
			className: j("recharts-radial-bar-background-sector", a?.className == null ? void 0 : String(a.className)),
			option: /*#__PURE__*/ z.isValidElement(i) || typeof i == "function" ? i : s,
			isActive: !1
		});
		return /*#__PURE__*/ z.createElement(Pr, G({ key: `background-${c.cx}-${c.cy}-${c.innerRadius}-${c.outerRadius}-${c.startAngle}-${c.endAngle}-${t}` }, l));
	}));
}
var Ei = class extends z.PureComponent {
	renderBackground(e) {
		return /*#__PURE__*/ z.createElement(Ti, {
			sectors: e,
			allOtherRadialBarProps: this.props
		});
	}
	render() {
		var e = this.props, t = e.hide, n = e.sectors, r = e.className, i = e.background, a = e.fillObject, o = e.id, s = e.fill, c = e.stroke, l = e.unthemedColors;
		if (t) return null;
		var u = j("recharts-area", r), d = pt(n.map((e) => e.payload));
		return /*#__PURE__*/ z.createElement(Ee, { zIndex: this.props.zIndex }, /*#__PURE__*/ z.createElement(O, { className: u }, (a != null || d) && /*#__PURE__*/ z.createElement("defs", null, a != null && /*#__PURE__*/ z.createElement(E, {
			id: lt(o),
			fillObject: a,
			color: s
		}), d && /*#__PURE__*/ z.createElement(w, {
			id: o,
			entries: n.map((e, t) => ({
				index: t,
				payload: e.payload,
				color: at(e.payload, s, c, l).fill
			}))
		})), i && /*#__PURE__*/ z.createElement(O, { className: "recharts-radial-bar-background" }, this.renderBackground(n)), /*#__PURE__*/ z.createElement(O, { className: "recharts-radial-bar-sectors" }, /*#__PURE__*/ z.createElement(xi, this.props))));
	}
};
function Di(e) {
	var t = z.useMemo(() => Je(e.children, l), [e.children]), n = z.useMemo(() => ({
		data: void 0,
		hide: !1,
		id: e.id,
		dataKey: e.dataKey,
		minAngle: e.minAngle,
		minPointSize: e.minPointSize,
		stackId: ct(e.stackId),
		maxBarSize: e.maxBarSize,
		barSize: e.barSize,
		type: "radialBar",
		angleAxisId: e.angleAxisId,
		radiusAxisId: e.radiusAxisId
	}), [
		e.id,
		e.dataKey,
		e.minAngle,
		e.minPointSize,
		e.stackId,
		e.maxBarSize,
		e.barSize,
		e.angleAxisId,
		e.radiusAxisId
	]), r = R((r) => ii(r, e.radiusAxisId, e.angleAxisId, n, t)) ?? hi;
	return /*#__PURE__*/ z.createElement(z.Fragment, null, /*#__PURE__*/ z.createElement(Ci, {
		dataKey: e.dataKey,
		sectors: r,
		stroke: e.stroke,
		strokeWidth: e.strokeWidth,
		name: e.name,
		hide: e.hide,
		fill: e.fill,
		tooltipType: e.tooltipType,
		formatter: e.formatter,
		id: e.id,
		unthemedColors: e.unthemedColors
	}), /*#__PURE__*/ z.createElement(Ei, G({}, e, { sectors: r })));
}
var q = {
	angleAxisId: 0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	animationMatchBy: xt,
	animationInterpolateFn: yi,
	background: !1,
	cornerIsExternal: !1,
	cornerRadius: 0,
	forceCornerRadius: !1,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "rect",
	minAngle: 0,
	minPointSize: 0,
	radiusAxisId: 0,
	shape: Mr,
	zIndex: x.bar
};
function Oi(e) {
	var t = e.displayedData, n = e.stackedData, r = e.dataStartIndex, i = e.stackedDomain, a = e.dataKey, o = e.baseValue, s = e.layout, c = e.radiusAxis, l = e.radiusAxisTicks, u = e.bandSize, d = e.pos, f = e.angleAxis, p = e.minAngle, m = e.minPointSize, h = e.cx, g = e.cy, _ = e.angleAxisTicks, v = e.cells, y = e.startAngle, b = e.endAngle;
	return _ == null || l == null ? hi : (t ?? []).map((e, t) => {
		var x = typeof e == "object" && e ? Tt(e, ["id"]) : e, S, C, w, T, E, ee;
		if (n ? S = gn(n[r + t], i) : (S = dt(e, a), Array.isArray(S) || (S = [o, S])), s === "radial") {
			T = f.scale.map(S[0]) ?? y;
			var te = f.scale.map(S[1]);
			if (E = te ?? T, C = $e({
				axis: c,
				ticks: l,
				bandSize: u,
				offset: d.offset,
				entry: e,
				index: t
			}), C != null && E != null && T != null) {
				w = C + d.size;
				var D = E - T;
				if (te != null && Math.abs(m) > 0 && Math.abs(D) < Math.abs(m)) {
					var O = St(D || m) * (Math.abs(m) - Math.abs(D));
					E += O, D = E - T;
				}
				if (Math.abs(p) > 0 && D !== 0 && Math.abs(D) < Math.abs(p)) {
					var ne = St(D) * (Math.abs(p) - Math.abs(D));
					E += ne;
				}
				ee = { background: {
					cx: h,
					cy: g,
					innerRadius: C,
					outerRadius: w,
					startAngle: y,
					endAngle: b
				} };
			}
		} else if (C = c.scale.map(S[0]), w = c.scale.map(S[1]), T = $e({
			axis: f,
			ticks: _,
			bandSize: u,
			offset: d.offset,
			entry: e,
			index: t
		}), C != null && w != null && T != null) {
			E = T + d.size;
			var k = w - C;
			if (Math.abs(m) > 0 && Math.abs(k) < Math.abs(m)) {
				var re = St(k || m) * (Math.abs(m) - Math.abs(k));
				w += re;
			}
		}
		return In(K(K(K({}, x), ee), {}, {
			payload: e,
			value: n ? S : S[1],
			cx: h,
			cy: g,
			innerRadius: C,
			outerRadius: w,
			startAngle: T,
			endAngle: E
		}, v && v[t] && v[t].props), e);
	});
}
function ki(e) {
	var t = un(e.fill), n = t.color, r = t.fillObject, i = K(K({}, e), {}, { fill: n }), a = xn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? q.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? q.radiusAxisId
	}), o = Sn(a, i), s = Cn(a, i), c = r ?? s, l = jn(o), u = Nn(i), d = Mn(o, i), f = bn(o, i, void 0), p = Ut(K(K({}, i), {}, { dataKey: a }), q), m = i.fill ?? f?.fill, h = i.stroke ?? f?.stroke, g = i.strokeWidth ?? f?.strokeWidth, _ = i.strokeOpacity ?? f?.strokeOpacity, v = i.strokeDasharray ?? f?.strokeDasharray, y = i.fillOpacity ?? f?.fillOpacity, x = {};
	return m !== void 0 && (x.fill = m), h !== void 0 && (x.stroke = h), g !== void 0 && (x.strokeWidth = g), _ !== void 0 && (x.strokeOpacity = _), v !== void 0 && (x.strokeDasharray = v), y !== void 0 && (x.fillOpacity = y), /*#__PURE__*/ z.createElement(se, {
		id: p.id,
		type: "radialBar"
	}, (e) => /*#__PURE__*/ z.createElement(z.Fragment, null, /*#__PURE__*/ z.createElement(pe, {
		type: "radialBar",
		id: e,
		data: void 0,
		dataKey: p.dataKey,
		hide: p.hide ?? q.hide,
		angleAxisId: p.angleAxisId ?? q.angleAxisId,
		radiusAxisId: p.radiusAxisId ?? q.radiusAxisId,
		stackId: ct(p.stackId),
		barSize: p.barSize,
		minAngle: p.minAngle,
		minPointSize: p.minPointSize,
		maxBarSize: p.maxBarSize
	}), /*#__PURE__*/ z.createElement(Si, {
		legendType: p.legendType,
		fill: x.fill,
		stroke: x.stroke,
		unthemedColors: u,
		fillObject: c
	}, p.children), /*#__PURE__*/ z.createElement(b, { value: l }, /*#__PURE__*/ z.createElement(Di, G({}, p, x, {
		id: e,
		fillObject: c,
		unthemedColors: u,
		themedActiveStyles: d
	})))));
}
ki.displayName = "RadialBar";
// node_modules/recharts/es6/chart/RadialBarChart.js
function Ai(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ji(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ai(Object(n), !0).forEach(function(t) {
			Mi(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ai(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Mi(e, t, n) {
	return (t = Ni(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ni(e) {
	var t = Pi(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Pi(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Fi = ["axis", "item"], Ii = ji(ji({}, Bn), {}, {
	layout: "radial",
	startAngle: 0,
	endAngle: 360
}), Li = /*#__PURE__*/ (0, z.forwardRef)((e, t) => {
	var n = Ut(e, Ii);
	return /*#__PURE__*/ z.createElement(zn, {
		chartName: "RadialBarChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: Fi,
		tooltipPayloadSearcher: je,
		categoricalChartProps: n,
		ref: t
	});
}), J = Vt(), Ri = [0, (e) => e * 1.2], zi = new Intl.NumberFormat(mt, {
	notation: "compact",
	maximumSignificantDigits: 3
});
function Bi(e) {
	return Math.abs(e) >= 1e5 ? zi.format(e) : e.toLocaleString();
}
var Vi = (e) => ({
	position: e,
	className: "fill-text-secondary",
	formatter: (e) => Bi(Number(e))
});
function Hi({ title: e, unit: t, series: n, rows: r, color: i, empty: a, layout: s = "vertical" }) {
	let l = r.filter((e) => Number.isFinite(e.value) && e.value >= 0).map((e) => ({
		name: e.name,
		value: e.value
	})), u = l.reduce((e, t) => e + t.value, 0);
	if (!u) return /* @__PURE__ */ (0, J.jsx)(f, {
		title: e,
		children: a
	});
	let d = s === "horizontal";
	return /* @__PURE__ */ (0, J.jsxs)("section", {
		className: o,
		"aria-label": e,
		children: [/* @__PURE__ */ (0, J.jsx)(p, {
			title: e,
			figure: u.toLocaleString(),
			note: t(u)
		}), /* @__PURE__ */ (0, J.jsxs)(T, {
			data: l,
			config: { value: {
				label: n,
				colors: hn(i)
			} },
			layout: s,
			barRadius: 4,
			chartProps: d ? { margin: {
				top: 5,
				right: 56,
				bottom: 5,
				left: 5
			} } : void 0,
			className: d ? "aspect-auto h-64 flex-none text-text-secondary" : "aspect-auto h-56 flex-none text-text-secondary",
			children: [
				/* @__PURE__ */ (0, J.jsx)(T.Grid, {}),
				d ? /* @__PURE__ */ (0, J.jsx)(T.YAxis, {
					dataKey: "name",
					interval: 0,
					tick: /* @__PURE__ */ (0, J.jsx)(c, { along: "y" }),
					width: Pe(l.map((e) => e.name))
				}) : /* @__PURE__ */ (0, J.jsx)(T.XAxis, {
					dataKey: "name",
					interval: 0,
					tick: /* @__PURE__ */ (0, J.jsx)(c, { along: "x" })
				}),
				d ? /* @__PURE__ */ (0, J.jsx)(T.XAxis, {
					hide: !0,
					domain: Ri
				}) : /* @__PURE__ */ (0, J.jsx)(T.YAxis, {
					hide: !0,
					domain: Ri
				}),
				/* @__PURE__ */ (0, J.jsx)(T.Bar, {
					dataKey: "value",
					enableHoverHighlight: !0,
					barProps: {
						dataKey: "value",
						label: Vi(d ? "right" : "top")
					}
				}),
				/* @__PURE__ */ (0, J.jsx)(g, {})
			]
		})]
	});
}
// src/react/charts/heat.ts
var Ui = [
	L("manage:heatChart.monday"),
	L("manage:heatChart.tuesday"),
	L("manage:heatChart.wednesday"),
	L("manage:heatChart.thursday"),
	L("manage:heatChart.friday"),
	L("manage:heatChart.saturday"),
	L("manage:heatChart.sunday")
], Wi = (e, t) => e ? Math.max(.12, e / t) : 0;
function Gi(e) {
	let t = Array.from({ length: 7 }, () => Array(24).fill(0));
	for (let n of e?.hours || []) {
		let { weekday: e, hour: r, count: i } = n;
		!Number.isInteger(e) || e < 0 || e > 6 || !Number.isInteger(r) || r < 0 || r > 23 || !Number.isFinite(i) || i < 0 || (t[e][r] = (t[e][r] || 0) + i);
	}
	let n = t.flat(), r = Math.max(1, ...n);
	return {
		cells: t.flatMap((e, t) => e.map((e, n) => ({
			key: `${t}-${n}`,
			label: `${Ui[t]} ${n}:00`,
			count: e,
			share: Wi(e, r)
		}))),
		total: n.reduce((e, t) => e + t, 0)
	};
}
function Ki(e) {
	let t = (e?.days || []).filter((e) => /^\d{4}-\d{2}-\d{2}$/.test(e.date) && Number.isFinite(e.count) && e.count >= 0).slice().sort((e, t) => e.date.localeCompare(t.date)), n = {
		cells: [],
		total: 0,
		start: "",
		end: ""
	};
	if (!t.length) return n;
	let r = /* @__PURE__ */ new Date(`${t.at(-1).date}T00:00:00Z`), i = new Date(r);
	i.setUTCDate(i.getUTCDate() - 90);
	let a = new Map(t.map((e) => [e.date, e.count])), o = Math.max(1, ...t.map((e) => e.count)), s = Array.from({ length: 91 }, (e, t) => {
		let n = new Date(i);
		n.setUTCDate(i.getUTCDate() + t);
		let r = n.toISOString().slice(0, 10), s = a.get(r) || 0;
		return {
			key: r,
			label: r,
			count: s,
			share: Wi(s, o)
		};
	});
	return {
		cells: s,
		total: s.reduce((e, t) => e + t.count, 0),
		start: i.toISOString().slice(0, 10),
		end: t.at(-1).date
	};
}
// src/react/charts/heat-card.tsx
var Y = 14, X = 17, qi = {
	4: {
		fill: "fill-chart-4",
		dot: "bg-chart-4"
	},
	5: {
		fill: "fill-chart-5",
		dot: "bg-chart-5"
	}
}, Ji = {
	start: "translate-x-0",
	center: "-translate-x-1/2",
	end: "-translate-x-full"
};
function Yi({ cell: e, series: t, tone: n, left: r, top: i, anchor: a }) {
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		"aria-hidden": !0,
		style: {
			left: `${r}%`,
			top: `${i}%`
		},
		className: `pointer-events-none absolute z-10 -mt-2 -translate-y-full ${be} ${Ji[a]}`,
		children: [/* @__PURE__ */ (0, J.jsx)("div", {
			className: "font-medium text-foreground",
			children: e.label
		}), /* @__PURE__ */ (0, J.jsx)(Ce, {
			name: t,
			value: e.count,
			swatch: /* @__PURE__ */ (0, J.jsx)("i", { className: `${xe} ${qi[n].dot}` })
		})]
	});
}
function Xi({ title: e, words: t, cells: n, total: r, columns: i, rows: a, axis: s, footer: c, tone: l }) {
	let [u, d] = (0, z.useState)(-1), [f, m] = (0, z.useState)(0), h = (0, z.useRef)(null), g = f < n.length ? f : 0, _ = s ? 30 : 0, v = s ? 18 : 0, y = _ + i * X, b = v + a * X, x = (e) => ({
		x: _ + e % i * X,
		y: v + Math.floor(e / i) * X
	}), S = n[u], C = S ? x(u) : null, w = C ? (C.x + Y / 2) / y : 0, T = w < .1 ? "start" : w > .9 ? "end" : "center", E = C ? {
		start: C.x,
		center: C.x + Y / 2,
		end: C.x + Y
	}[T] : 0, ee = (e, t) => {
		let r = t - t % i, a = {
			ArrowLeft: t - 1,
			ArrowRight: t + 1,
			ArrowUp: t - i,
			ArrowDown: t + i,
			Home: r,
			End: Math.min(r + i, n.length) - 1
		}[e.key];
		a !== void 0 && (e.preventDefault(), a < 0 || a >= n.length || (m(a), h.current?.querySelector(`rect[data-cell="${a}"]`)?.focus()));
	};
	return /* @__PURE__ */ (0, J.jsxs)("section", {
		className: o,
		children: [
			/* @__PURE__ */ (0, J.jsx)(p, {
				title: e,
				figure: (S ? S.count : r).toLocaleString(),
				note: S ? S.label : t.unit(r)
			}),
			/* @__PURE__ */ (0, J.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, J.jsx)("div", {
					className: "min-w-0 overflow-x-auto",
					children: /* @__PURE__ */ (0, J.jsxs)("svg", {
						ref: h,
						role: "img",
						"aria-label": e,
						onPointerLeave: () => d(-1),
						viewBox: `0 0 ${y} ${b}`,
						className: s ? "block h-auto min-w-80 w-full" : "block h-auto w-full",
						children: [s, n.map((e, n) => {
							let { x: r, y: i } = x(n);
							return /* @__PURE__ */ (0, J.jsx)("rect", {
								"data-cell": n,
								tabIndex: n === g ? 0 : -1,
								role: "img",
								"aria-label": `${e.label}${L("shell:format.clauseSeparator")}${t.cell(e.count)}`,
								x: r,
								y: i,
								width: Y,
								height: Y,
								rx: 3,
								fillOpacity: e.share || 1,
								opacity: u >= 0 && u !== n ? .4 : 1,
								className: e.share ? `outline-none transition-opacity duration-200 focus-visible:stroke-border-focus-ring ${qi[l].fill}` : "fill-chart-track outline-none transition-opacity duration-200 focus-visible:stroke-border-focus-ring",
								onPointerEnter: () => d(n),
								onFocus: () => {
									d(n), m(n);
								},
								onBlur: () => d(-1),
								onKeyDown: (e) => ee(e, n)
							}, e.key);
						})]
					})
				}), S && C ? /* @__PURE__ */ (0, J.jsx)(Yi, {
					cell: S,
					series: t.series,
					tone: l,
					anchor: T,
					left: E / y * 100,
					top: C.y / b * 100
				}) : null]
			}),
			/* @__PURE__ */ (0, J.jsx)("footer", {
				className: "flex flex-wrap justify-between gap-3 text-caption-1-regular text-text-secondary",
				children: c
			})
		]
	});
}
var Zi = /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [Ui.map((e, t) => /* @__PURE__ */ (0, J.jsx)("text", {
	x: 0,
	y: 18 + t * X + 7,
	dominantBaseline: "middle",
	className: "fill-text-secondary text-caption-1-regular",
	children: e
}, e)), Array.from({ length: 24 }, (e, t) => t % 2 ? null : /* @__PURE__ */ (0, J.jsx)("text", {
	x: 30 + t * X,
	y: 8,
	dominantBaseline: "middle",
	className: "fill-text-secondary text-caption-1-regular",
	children: t
}, t))] });
function Qi({ activity: e, title: t, dailyTitle: n, words: r, tone: i, empty: a }) {
	let o = Gi(e), s = Ki(e);
	return s.cells.length ? /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "inline-grid w-full items-start gap-5 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, J.jsx)(Xi, {
			title: t,
			words: r,
			tone: i,
			cells: o.cells,
			total: o.total,
			columns: 24,
			rows: 7,
			axis: Zi,
			footer: /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)("span", { children: L("manage:charts.dayByHour") }), /* @__PURE__ */ (0, J.jsx)("span", { children: e?.timezone || "UTC+08:00" })] })
		}), /* @__PURE__ */ (0, J.jsx)(Xi, {
			title: n,
			words: r,
			tone: i,
			cells: s.cells,
			total: s.total,
			columns: 13,
			rows: 7,
			footer: /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)("span", { children: s.start }), /* @__PURE__ */ (0, J.jsx)("span", { children: s.end })] })
		})]
	}) : /* @__PURE__ */ (0, J.jsx)(f, {
		title: t,
		children: a
	});
}
// src/react/components/expandable-ranking.tsx
function $i({ children: e, className: t = "", previewCount: n = 10 }) {
	let r = (0, z.useId)(), i = (0, z.useRef)(null), [a, o] = (0, z.useState)(!1), [s, c] = (0, z.useState)(!1), l = z.Children.toArray(e), u = l.length > n;
	(0, z.useLayoutEffect)(() => {
		let e = i.current;
		if (!e || !u) return;
		let t = () => {
			let t = e.children[Math.min(n, e.children.length) - 1];
			t && e.offsetWidth && (e.style.setProperty("--ranking-collapsed-height", `${t.offsetTop - e.offsetTop + t.offsetHeight}px`), e.style.setProperty("--ranking-expanded-height", `${e.scrollHeight}px`));
		};
		t();
		let r = new ResizeObserver(t);
		return r.observe(e), () => r.disconnect();
	}, [
		u,
		n,
		l.length
	]);
	let d = l.map((e, t) => !(0, z.isValidElement)(e) || t < n ? e : (0, z.cloneElement)(e, { inert: !a || void 0 }));
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		"data-expandable-ranking": !0,
		"data-expandable": u || void 0,
		"data-expanded": a || void 0,
		"data-animating": s || void 0,
		children: [/* @__PURE__ */ (0, J.jsx)("ol", {
			id: r,
			ref: i,
			"data-expandable-ranking-list": !0,
			className: t,
			onTransitionEnd: (e) => {
				e.target === i.current && e.propertyName === "max-height" && c(!1);
			},
			children: d
		}), u ? /* @__PURE__ */ (0, J.jsx)("button", {
			type: "button",
			"data-ranking-toggle": !0,
			"aria-controls": r,
			"aria-expanded": a,
			"aria-label": L(a ? "shell:expandableRanking.collapse" : "shell:expandableRanking.expand"),
			onClick: () => {
				c(!0), o((e) => !e);
			},
			children: /* @__PURE__ */ (0, J.jsx)(Ke, { "aria-hidden": !0 })
		}) : null]
	});
}
// src/react/evilcharts/registry/charts/recharts-radial-chart.tsx
var ea = "30%", ta = "100%", na = 5, ra = 14, ia = 5, aa = 1500, oa = (0, z.createContext)(null);
function sa() {
	let e = (0, z.use)(oa);
	if (!e) throw Error("Radial chart parts (<RadialBar />, <Tooltip />, …) must be used within <EvilRadialChart />");
	return e;
}
function Z({ config: e, data: t, nameKey: n, children: r, className: i, chartProps: a, variant: o = "full", max: s, innerRadius: c = ea, outerRadius: l = ta, defaultSelectedDataKey: f = null, onSelectionChange: p, isLoading: m = !1, backgroundVariant: h }) {
	let g = (0, z.useId)().replace(/:/g, ""), [_, v] = (0, z.useState)(f), y = da(m), b = ca(o), x = (0, z.useCallback)((e, t) => {
		v(e), p?.(e === null ? null : {
			dataKey: e,
			value: t ?? 0
		});
	}, [p]), S = (0, z.useMemo)(() => t.map((e) => ({
		...e,
		fill: `url(#${g}-radial-colors-${e[n]})`
	})), [
		t,
		n,
		g
	]), C = (0, z.useMemo)(() => ({
		config: e,
		nameKey: n,
		chartId: g,
		isLoading: m,
		selectedBar: _,
		selectBar: x
	}), [
		e,
		n,
		g,
		m,
		_,
		x
	]);
	return /* @__PURE__ */ (0, J.jsx)(oa, {
		value: C,
		children: /* @__PURE__ */ (0, J.jsxs)(d, {
			className: i,
			config: e,
			children: [/* @__PURE__ */ (0, J.jsx)(ne, { isLoading: m }), /* @__PURE__ */ (0, J.jsxs)(Li, {
				id: g,
				data: m ? y : S,
				innerRadius: c,
				outerRadius: l,
				startAngle: b.startAngle,
				endAngle: b.endAngle,
				cx: b.cx,
				cy: b.cy,
				...a,
				children: [
					s != null && s > 0 && /* @__PURE__ */ (0, J.jsx)(Or, {
						type: "number",
						domain: [0, s],
						tick: !1,
						axisLine: !1
					}),
					h && /* @__PURE__ */ (0, J.jsx)(u, { variant: h }),
					r,
					m && /* @__PURE__ */ (0, J.jsx)(fa, {}),
					/* @__PURE__ */ (0, J.jsx)("defs", { children: /* @__PURE__ */ (0, J.jsx)(la, {
						config: e,
						chartId: g
					}) })
				]
			})]
		})
	});
}
function ca(e) {
	return e === "semi" ? {
		startAngle: 180,
		endAngle: 0,
		cx: "50%",
		cy: "70%"
	} : {
		startAngle: 90,
		endAngle: -270,
		cx: "50%",
		cy: "50%"
	};
}
var la = ({ config: e, chartId: t }) => /* @__PURE__ */ (0, J.jsx)(J.Fragment, { children: Object.entries(e).map(([e, n]) => {
	let r = tt(n);
	return /* @__PURE__ */ (0, J.jsx)("linearGradient", {
		id: `${t}-radial-colors-${e}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: r === 1 ? /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)("stop", {
			offset: "0%",
			stopColor: `var(--color-${e}-0)`
		}), /* @__PURE__ */ (0, J.jsx)("stop", {
			offset: "100%",
			stopColor: `var(--color-${e}-0)`
		})] }) : Array.from({ length: r }, (t, n) => {
			let i = `${n / (r - 1) * 100}%`;
			return /* @__PURE__ */ (0, J.jsx)("stop", {
				offset: i,
				stopColor: `var(--color-${e}-${n}, var(--color-${e}-0))`
			}, i);
		})
	}, `${t}-radial-colors-${e}`);
}) });
function ua() {
	return Array.from({ length: ia }, (e, t) => ({
		name: `loading${t}`,
		value: 40 + Math.random() * 60
	}));
}
function da(e) {
	let [t, n] = (0, z.useState)(0);
	return (0, z.useEffect)(() => {
		if (!e) return;
		let t = setInterval(() => {
			n((e) => e + 1);
		}, aa);
		return () => clearInterval(t);
	}, [e]), (0, z.useMemo)(() => ua(), [t]);
}
var fa = () => /* @__PURE__ */ (0, J.jsx)(ki, {
	dataKey: "value",
	cornerRadius: na,
	barSize: ra,
	background: !0,
	isAnimationActive: !0,
	animationDuration: aa,
	animationEasing: "ease-in-out",
	shape: (e) => /* @__PURE__ */ (0, J.jsx)(A, {
		...e,
		fill: "currentColor",
		fillOpacity: .25
	})
});
Z.RadialBar = function({ dataKey: e, cornerRadius: t = na, barSize: n = ra, showBackground: r = !0, isClickable: i = !1, radialBarProps: a }) {
	let { nameKey: o, isLoading: s, selectedBar: c, selectBar: l } = sa();
	return s ? null : /* @__PURE__ */ (0, J.jsx)(ki, {
		dataKey: e,
		cornerRadius: t,
		barSize: n,
		background: r,
		className: "drop-shadow-sm",
		style: i ? { cursor: "pointer" } : void 0,
		onClick: (t, n) => {
			if (!i) return;
			let r = t, a = r?.[o] ?? String(n), s = Number(r?.[e] ?? 0);
			l(c === a ? null : a, s);
		},
		shape: (e) => {
			let t = e[o], n = c === null || c === t;
			return /* @__PURE__ */ (0, J.jsx)(A, {
				...e,
				opacity: i && !n ? .15 : 1,
				className: "transition-opacity duration-200"
			});
		},
		...a
	});
}, Z.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { nameKey: r, isLoading: i } = sa();
	return i ? null : /* @__PURE__ */ (0, J.jsx)(_, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, J.jsx)(v, {
			nameKey: r,
			hideLabel: !0,
			roundness: t,
			variant: e
		})
	});
}, Z.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { nameKey: i, isLoading: a, selectedBar: o, selectBar: s } = sa();
	return a ? null : /* @__PURE__ */ (0, J.jsx)(m, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, J.jsx)(h, {
			selected: o,
			onSelectChange: s,
			isClickable: r,
			nameKey: i,
			variant: e
		})
	});
};
// src/react/stats/radial-card.tsx
var pa = [
	"bg-chart-1",
	"bg-chart-2",
	"bg-chart-3",
	"bg-chart-4",
	"bg-chart-5",
	"bg-chart-6"
], ma = [
	"aria-pressed:bg-chart-1/10 aria-pressed:ring-chart-1",
	"aria-pressed:bg-chart-2/10 aria-pressed:ring-chart-2",
	"aria-pressed:bg-chart-3/10 aria-pressed:ring-chart-3",
	"aria-pressed:bg-chart-4/10 aria-pressed:ring-chart-4",
	"aria-pressed:bg-chart-5/10 aria-pressed:ring-chart-5",
	"aria-pressed:bg-chart-6/10 aria-pressed:ring-chart-6"
];
function ha({ title: e, rows: t, empty: n, unit: r = (e) => L("manage:radialCard.videoUnit", { count: e }) }) {
	let [i, a] = (0, z.useState)(-1), [s, c] = (0, z.useState)(-1), l = Ft(t);
	if (!l.length) return /* @__PURE__ */ (0, J.jsx)(f, {
		title: e,
		children: n
	});
	let u = s >= 0 ? s : i, d = l.reduce((e, t) => e + t.value, 0), p = l[u], m = (e) => a((t) => t === e ? -1 : e), h = Pt(l.map((e) => e.value)), _ = l.map((e, t) => ({
		slice: ln(t),
		count: e.value,
		arc: Mt(e.value, h)
	}));
	return /* @__PURE__ */ (0, J.jsxs)("section", {
		className: o,
		children: [
			/* @__PURE__ */ (0, J.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-x-4 gap-y-1",
				children: [/* @__PURE__ */ (0, J.jsxs)("span", {
					className: "flex min-w-0 flex-col gap-1",
					children: [/* @__PURE__ */ (0, J.jsxs)("h3", {
						className: "flex items-center gap-1.5 text-title-2-medium wrap-anywhere text-text-primary",
						children: [p?.mark ? /* @__PURE__ */ (0, J.jsx)(_e, { mark: p.mark }) : null, p ? p.name : e]
					}), /* @__PURE__ */ (0, J.jsx)("b", {
						className: "text-display-4-medium tabular-nums text-text-primary",
						children: (p ? p.value : d).toLocaleString()
					})]
				}), /* @__PURE__ */ (0, J.jsx)("small", {
					className: "text-caption-1-regular text-text-secondary",
					children: r(p ? p.value : d)
				})]
			}),
			/* @__PURE__ */ (0, J.jsx)("div", {
				role: "img",
				"aria-label": e,
				onPointerLeave: () => c(-1),
				children: /* @__PURE__ */ (0, J.jsxs)(Z, {
					data: _,
					nameKey: "slice",
					config: cn(l.map((e) => e.name)),
					max: h,
					innerRadius: "22%",
					className: "aspect-auto h-75 max-sm:h-65",
					children: [/* @__PURE__ */ (0, J.jsx)(Z.RadialBar, {
						dataKey: "arc",
						barSize: Nt(l.length),
						radialBarProps: {
							shape: (e) => /* @__PURE__ */ (0, J.jsx)(A, {
								...e,
								opacity: u >= 0 && u !== e.index ? .3 : 1,
								className: "cursor-pointer transition-opacity duration-200"
							}),
							onClick: (e, t) => m(t),
							onMouseEnter: (e, t) => c(t)
						}
					}), /* @__PURE__ */ (0, J.jsx)(g, {
						nameKey: "slice",
						valueKey: "count",
						hideLabel: !0
					})]
				})
			}),
			/* @__PURE__ */ (0, J.jsx)("div", {
				className: "inline-grid w-full grid-cols-3 gap-2 max-sm:grid-cols-2",
				children: l.map((e, t) => /* @__PURE__ */ (0, J.jsxs)("button", {
					type: "button",
					"aria-pressed": i === t,
					onClick: () => m(t),
					onPointerEnter: () => c(t),
					onPointerLeave: () => c(-1),
					onFocus: () => c(t),
					onBlur: () => c(-1),
					className: `flex min-w-0 cursor-pointer flex-col items-start gap-1 rounded-xl bg-background-tertiary-default p-2.5 text-left outline-none aria-pressed:ring-1 aria-pressed:ring-inset focus-visible:ring-2 focus-visible:ring-border-focus-ring ${ma[t % 6]}`,
					children: [
						/* @__PURE__ */ (0, J.jsxs)("span", {
							className: "flex min-w-0 max-w-full items-start gap-1.5 text-caption-1-regular text-text-secondary",
							children: [/* @__PURE__ */ (0, J.jsx)("i", {
								"aria-hidden": !0,
								className: `mt-0.5 size-3 shrink-0 rounded-sm ${pa[t % 6]}`
							}), /* @__PURE__ */ (0, J.jsxs)("span", {
								className: "inline-flex min-w-0 items-start gap-1.5 wrap-anywhere",
								children: [e.mark ? /* @__PURE__ */ (0, J.jsx)(_e, { mark: e.mark }) : null, e.name]
							})]
						}),
						/* @__PURE__ */ (0, J.jsx)("b", {
							className: "text-title-2-medium tabular-nums text-text-primary",
							children: e.value.toLocaleString()
						}),
						e.bytes == null ? null : /* @__PURE__ */ (0, J.jsx)("small", {
							className: "text-caption-1-regular text-text-secondary",
							children: P(e.bytes)
						})
					]
				}, ln(t)))
			})
		]
	});
}
// src/react/stats/stats-page.tsx
var ga = sn("library"), _a = 10, va = s[5], ya = s[4], ba = `${Ne()} flex flex-col gap-4`, xa = (e) => L("manage:radialCard.videoUnit", { count: e }), Sa = (e) => L("manage:stats.viewingUnit", { count: e }), Ca = L("manage:stats.noVideoHint"), wa = L("manage:stats.noTagHint"), Ta = L("manage:stats.noWatchHint"), Ea = L("manage:stats.noTagSourceHint"), Da = L("manage:stats.noVolumeHint"), Oa = L("manage:stats.noLibraryHint"), ka = L("manage:stats.noLengthHint"), Aa = L("manage:stats.noQualityHint"), ja = L("manage:stats.noPlayTimeHint"), Ma = L("manage:stats.noReplayHint"), Na = (e, t) => Math.min(Math.max(e, 0), t);
function Q({ term: e, value: t }) {
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "flex min-h-16 min-w-0 flex-col gap-1.5 rounded-2lg bg-background-primary-default p-3",
		children: [/* @__PURE__ */ (0, J.jsx)("span", {
			className: "text-caption-1-regular text-text-secondary",
			children: e
		}), /* @__PURE__ */ (0, J.jsx)("b", {
			className: "text-title-3-medium tabular-nums text-text-primary",
			children: N(t)
		})]
	});
}
function $({ term: e, value: t, total: n }) {
	let r = Math.max(n, 1);
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "flex flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: [/* @__PURE__ */ (0, J.jsxs)("p", {
			className: "flex items-baseline justify-between gap-3 text-body-2-regular text-text-primary",
			children: [/* @__PURE__ */ (0, J.jsx)("span", { children: e }), /* @__PURE__ */ (0, J.jsxs)("b", {
				className: "text-body-2-medium tabular-nums",
				children: [N(t), vt(t) ? /* @__PURE__ */ (0, J.jsx)("span", {
					className: "ml-1.5 text-caption-1-regular text-text-secondary",
					children: Dt(t, n)
				}) : null]
			})]
		}), /* @__PURE__ */ (0, J.jsx)(ae, {
			meter: !0,
			label: L("manage:shared.termProgress", {
				term: e,
				value: N(t),
				total: n.toLocaleString()
			}),
			value: vt(t) ? Na(t, r) : 0,
			max: r
		})]
	});
}
function Pa({ term: e, figure: t, unit: n }) {
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "flex shrink-0 flex-col gap-0.5 pb-5 md:w-64 md:pr-6 md:pb-0",
		children: [
			/* @__PURE__ */ (0, J.jsx)("span", {
				className: "text-caption-1-regular text-text-secondary",
				children: e
			}),
			/* @__PURE__ */ (0, J.jsx)("b", {
				className: "text-display-4-medium tabular-nums text-text-primary",
				children: t
			}),
			/* @__PURE__ */ (0, J.jsx)("span", {
				className: "text-body-2-regular text-text-secondary",
				children: n
			})
		]
	});
}
function Fa({ headline: e, children: t }) {
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: `${ba} md:flex-row md:gap-6`,
		children: [e, /* @__PURE__ */ (0, J.jsx)("div", {
			className: "min-w-0 grow",
			children: t
		})]
	});
}
function Ia({ data: e }) {
	return e.by_loc.reduce((e, t) => e + t.videos, 0) ? /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "flex flex-col gap-5",
		children: [/* @__PURE__ */ (0, J.jsxs)("div", {
			className: "inline-grid w-full gap-5 md:grid-cols-2",
			children: [/* @__PURE__ */ (0, J.jsx)(ha, {
				title: L("manage:stats.cloudAndLocal"),
				empty: Ca,
				rows: e.by_loc.map((e) => ({
					name: te[e.k] ?? e.k,
					value: e.videos,
					bytes: e.bytes,
					mark: k[e.k] || "database"
				}))
			}), /* @__PURE__ */ (0, J.jsx)(ha, {
				title: L("manage:shared.library"),
				empty: Oa,
				rows: e.by_library.map((e) => ({
					name: e.name,
					value: e.videos,
					bytes: e.bytes,
					mark: k[e.icon] || e.icon || "database"
				}))
			})]
		}), /* @__PURE__ */ (0, J.jsxs)("div", {
			className: "inline-grid w-full gap-5 md:grid-cols-2 xl:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, J.jsx)(Hi, {
					title: L("manage:shared.duration"),
					unit: xa,
					series: L("manage:processingTraffic.sourceVideos"),
					color: va,
					rows: yt(e.by_length),
					empty: ka
				}),
				/* @__PURE__ */ (0, J.jsx)(Hi, {
					title: L("manage:shared.quality"),
					unit: xa,
					series: L("manage:processingTraffic.sourceVideos"),
					color: va,
					rows: Me(e.by_quality),
					empty: Aa
				}),
				/* @__PURE__ */ (0, J.jsx)(Hi, {
					title: L("manage:stats.fileTypes"),
					unit: (e) => L("manage:stats.itemsUnit", { count: e }),
					series: L("manage:stats.itemsSeries"),
					color: va,
					layout: "horizontal",
					rows: Ct(e.by_medium),
					empty: Ca
				})
			]
		})]
	}) : /* @__PURE__ */ (0, J.jsx)(C, {
		icon: re,
		title: L("manage:stats.noVideosTitle"),
		actions: /* @__PURE__ */ (0, J.jsx)(J.Fragment, { children: /* @__PURE__ */ (0, J.jsx)(a, {
			variant: "primary",
			href: ga,
			size: "small",
			children: L("manage:shared.addMedia")
		}) }),
		children: Ca
	});
}
function La({ data: e }) {
	return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(Qi, {
		activity: e.play_activity,
		title: L("manage:stats.playTimes"),
		dailyTitle: L("manage:stats.dailyPlays"),
		words: {
			unit: Sa,
			series: L("manage:shared.video"),
			cell: (e) => L("manage:stats.viewingCell", { count: e })
		},
		tone: 5,
		empty: ja
	}), /* @__PURE__ */ (0, J.jsx)(Hi, {
		title: L("manage:stats.plays"),
		unit: Sa,
		series: L("manage:shared.video"),
		color: ya,
		rows: Bt(e.replays),
		empty: Ma
	})] });
}
function Ra({ attribution: e }) {
	let t = e.videos;
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "flex flex-col",
		children: [
			/* @__PURE__ */ (0, J.jsx)($, {
				term: L("manage:stats.hasCreator"),
				value: e.creator,
				total: t
			}),
			/* @__PURE__ */ (0, J.jsx)($, {
				term: L("manage:stats.hasCode"),
				value: e.code,
				total: t
			}),
			/* @__PURE__ */ (0, J.jsx)($, {
				term: L("manage:stats.hasLabel"),
				value: e.studio,
				total: t
			}),
			/* @__PURE__ */ (0, J.jsx)($, {
				term: L("manage:stats.framesExtracted"),
				value: e.thumb,
				total: t
			}),
			/* @__PURE__ */ (0, J.jsx)($, {
				term: L("manage:stats.durationProbed"),
				value: e.duration,
				total: t
			})
		]
	});
}
function za({ volume: e }) {
	let t = e.total, n = e.used ?? 0, r = Fe(e, "label");
	return /* @__PURE__ */ (0, J.jsxs)("article", {
		className: "flex min-w-0 flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: [
			/* @__PURE__ */ (0, J.jsxs)("header", {
				className: "flex items-baseline justify-between gap-3 text-body-2-regular text-text-primary",
				children: [/* @__PURE__ */ (0, J.jsx)("h3", {
					className: "min-w-0 break-words",
					children: r
				}), t == null ? e.online ? /* @__PURE__ */ (0, J.jsx)(ye, { children: L("manage:stats.capacityNotFound") }) : /* @__PURE__ */ (0, J.jsx)(Ln, { online: !1 }) : /* @__PURE__ */ (0, J.jsxs)("b", {
					className: "whitespace-nowrap tabular-nums",
					children: [P(n), /* @__PURE__ */ (0, J.jsx)("span", {
						className: "ml-1.5 text-caption-1-regular text-text-secondary",
						children: Dt(n, t)
					})]
				})]
			}),
			t == null ? null : /* @__PURE__ */ (0, J.jsx)(ae, {
				meter: !0,
				label: L("manage:stats.volumeUsage", { volume: r }),
				value: Na(n, Math.max(t, 1)),
				max: Math.max(t, 1)
			}),
			/* @__PURE__ */ (0, J.jsxs)("p", {
				className: "flex justify-between gap-3 text-caption-1-regular text-text-secondary",
				children: [/* @__PURE__ */ (0, J.jsx)("span", {
					className: "min-w-0 break-words",
					children: e.root ?? L("manage:stats.notMapped")
				}), t == null ? null : /* @__PURE__ */ (0, J.jsx)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: L("manage:stats.volumeFreeTotal", {
						free: P(e.free ?? 0),
						total: P(t)
					})
				})]
			})
		]
	});
}
function Ba({ volumes: e }) {
	return e.length ? /* @__PURE__ */ (0, J.jsx)("div", {
		className: "flex flex-col",
		children: e.map((e) => /* @__PURE__ */ (0, J.jsx)(za, { volume: e }, `${e.kind}:${e.label}`))
	}) : /* @__PURE__ */ (0, J.jsx)(C, {
		icon: we,
		title: L("manage:stats.noStorageTitle"),
		actions: /* @__PURE__ */ (0, J.jsx)(a, {
			variant: "primary",
			href: ga,
			size: "small",
			children: L("manage:shared.addMedia")
		}),
		children: Da
	});
}
function Va({ tags: e, tagLabel: t, onTag: n, hasMedia: r }) {
	return e.length ? /* @__PURE__ */ (0, J.jsx)($i, {
		previewCount: _a,
		className: "inline-grid w-full gap-x-6 gap-y-1 sm:grid-cols-2",
		children: e.map((e, r) => /* @__PURE__ */ (0, J.jsx)("li", {
			className: "min-w-0",
			children: /* @__PURE__ */ (0, J.jsxs)("button", {
				type: "button",
				onClick: () => n(e.k),
				className: "flex min-h-11 w-full min-w-0 cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-border-focus-ring",
				children: [
					/* @__PURE__ */ (0, J.jsx)("span", {
						className: "w-6 shrink-0 text-caption-1-regular tabular-nums text-text-secondary",
						children: r + 1
					}),
					/* @__PURE__ */ (0, J.jsx)("span", {
						className: "min-w-0 grow text-body-2-regular break-words text-text-primary",
						children: t(e.k)
					}),
					/* @__PURE__ */ (0, J.jsx)("b", {
						className: "text-body-2-medium tabular-nums text-text-secondary",
						children: e.n.toLocaleString()
					})
				]
			})
		}, `${e.k}:${r}`))
	}) : /* @__PURE__ */ (0, J.jsx)(C, {
		icon: bt,
		title: L("manage:stats.noContentTagsTitle"),
		actions: /* @__PURE__ */ (0, J.jsx)(a, {
			variant: "secondary",
			href: r ? "/data-cleanup" : "/settings/library",
			size: "small",
			children: L(r ? "manage:shared.fillInMetadata" : "manage:shared.addMedia")
		}),
		children: wa
	});
}
function Ha({ rows: e, hasMedia: t }) {
	return e.length ? /* @__PURE__ */ (0, J.jsx)("div", {
		className: "flex flex-col gap-5",
		children: e.map((e) => {
			let t = Fn(e);
			return /* @__PURE__ */ (0, J.jsxs)("article", {
				className: "flex flex-wrap items-center gap-x-6 gap-y-2",
				children: [/* @__PURE__ */ (0, J.jsxs)("div", {
					className: "min-w-0 grow basis-64",
					children: [/* @__PURE__ */ (0, J.jsx)("h3", {
						className: "min-w-0 text-body-2-medium text-text-primary",
						children: /* @__PURE__ */ (0, J.jsx)("a", {
							href: At(e),
							"data-middle-truncate": !0,
							className: "block max-w-full overflow-hidden whitespace-nowrap hover:underline",
							children: e.name
						})
					}), /* @__PURE__ */ (0, J.jsxs)("p", {
						className: "flex flex-wrap gap-3 text-caption-1-regular text-text-secondary",
						children: [e.creator ? /* @__PURE__ */ (0, J.jsx)("span", {
							className: "min-w-0 wrap-anywhere",
							children: e.creator
						}) : null, /* @__PURE__ */ (0, J.jsx)("span", { children: Pn(e) })]
					})]
				}), /* @__PURE__ */ (0, J.jsxs)("div", {
					className: "min-w-0 basis-40",
					children: [/* @__PURE__ */ (0, J.jsx)(ae, {
						meter: !0,
						label: L("manage:stats.watchedShare", { percent: t.toFixed(0) }),
						value: t
					}), /* @__PURE__ */ (0, J.jsx)("small", {
						className: "mt-1.5 block text-caption-1-regular text-text-secondary",
						children: L("manage:stats.watchedReached", {
							watched: t.toFixed(0),
							reached: It(e).toFixed(0)
						})
					})]
				})]
			}, `${e.kind}:${e.id}`);
		})
	}) : /* @__PURE__ */ (0, J.jsx)(C, {
		icon: _n,
		title: L("manage:stats.noWatchHistoryTitle"),
		actions: /* @__PURE__ */ (0, J.jsx)(a, {
			variant: "secondary",
			href: t ? "/" : "/settings/library",
			size: "small",
			children: L(t ? "manage:shared.browseCollection" : "manage:shared.addMedia")
		}),
		children: Ta
	});
}
function Ua({ sources: e, videos: t }) {
	return e.length ? /* @__PURE__ */ (0, J.jsx)("div", {
		className: "inline-grid w-full gap-x-8 gap-y-6 sm:grid-cols-2",
		children: e.map((e) => /* @__PURE__ */ (0, J.jsxs)("article", {
			className: "flex min-w-0 flex-col gap-1.5",
			children: [
				/* @__PURE__ */ (0, J.jsxs)("header", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, J.jsx)("h3", {
						className: "min-w-0 text-body-2-medium break-words text-text-primary",
						children: e.k
					}), /* @__PURE__ */ (0, J.jsxs)("b", {
						className: "text-body-2-medium whitespace-nowrap text-text-primary",
						children: [e.assets.toLocaleString(), /* @__PURE__ */ (0, J.jsx)("small", {
							className: "ml-1 text-caption-1-regular font-normal text-text-secondary",
							children: xa(e.assets)
						})]
					})]
				}),
				/* @__PURE__ */ (0, J.jsx)(ae, {
					meter: !0,
					label: L("manage:stats.tagSourceCoverage", { source: e.k }),
					value: Na(e.assets, Math.max(t, 1)),
					max: Math.max(t, 1)
				}),
				/* @__PURE__ */ (0, J.jsx)("small", {
					className: "text-caption-1-regular text-text-secondary",
					children: L("manage:stats.tagsCount", { count: e.n })
				})
			]
		}, e.k))
	}) : /* @__PURE__ */ (0, J.jsx)(C, {
		icon: bt,
		title: L("manage:stats.noTagSourcesTitle"),
		actions: /* @__PURE__ */ (0, J.jsx)(a, {
			variant: "secondary",
			href: t ? "/data-cleanup" : "/settings/library",
			size: "small",
			children: L(t ? "manage:shared.fillInMetadata" : "manage:shared.addMedia")
		}),
		children: Ea
	});
}
function Wa({ id: e, label: n, figure: r, detail: i, icon: a, accent: o }) {
	return /* @__PURE__ */ (0, J.jsx)(t, {
		id: e,
		className: dn({
			interactive: !0,
			selectable: !0
		}),
		children: /* @__PURE__ */ (0, J.jsx)(ve, {
			label: n,
			icon: a,
			accent: o,
			figure: r,
			footer: i
		})
	});
}
function Ga(i) {
	let a = kn({
		queryKey: ue,
		queryFn: ({ signal: e }) => qe(e)
	}), o = a.data;
	if (!o) return /* @__PURE__ */ (0, J.jsx)(Rn, { children: a.isPending ? /* @__PURE__ */ (0, J.jsx)("div", {
		"data-skeleton": "",
		dangerouslySetInnerHTML: { __html: fn() }
	}) : /* @__PURE__ */ (0, J.jsx)(oe, {
		titleKey: "manage:stats.loadFailedTitle",
		query: a
	}) });
	let s = o.consumption, c = o.storage_summary, l = o.by_loc.reduce((e, t) => e + t.videos, 0), u = o.by_loc.reduce((e, t) => e + t.bytes, 0), d = vt(o.tag_cov) ? Dt(o.tag_cov, o.attribution.videos) : L("manage:shared.notFound"), f = `${N(o.tag_cov)} / ${o.attribution.videos.toLocaleString()}`, p = l > 0 || o.top_tags.length > 0 || o.recent.length > 0 || o.tag_source.length > 0;
	return /* @__PURE__ */ (0, J.jsxs)(Rn, { children: [
		a.error ? /* @__PURE__ */ (0, J.jsx)(oe, {
			titleKey: "manage:stats.loadFailedTitle",
			query: a
		}) : null,
		/* @__PURE__ */ (0, J.jsxs)(n, {
			defaultSelectedKey: "inventory",
			className: "flex flex-col gap-4",
			children: [
				/* @__PURE__ */ (0, J.jsxs)(r, {
					"aria-label": L("manage:stats.viewsLabel"),
					className: de,
					children: [
						/* @__PURE__ */ (0, J.jsx)(Wa, {
							id: "inventory",
							label: L("manage:statsSkeleton.collection"),
							icon: De,
							accent: 0,
							figure: l.toLocaleString(),
							detail: P(u)
						}),
						/* @__PURE__ */ (0, J.jsx)(Wa, {
							id: "viewing",
							label: L("manage:shared.watched"),
							icon: Te,
							accent: 1,
							figure: N(s.played),
							detail: kt(s.play_seconds)
						}),
						/* @__PURE__ */ (0, J.jsx)(Wa, {
							id: "coverage",
							label: L("manage:statsSkeleton.contentTags"),
							icon: bt,
							accent: 2,
							figure: d,
							detail: f
						}),
						/* @__PURE__ */ (0, J.jsx)(Wa, {
							id: "storage",
							label: L("manage:statsSkeleton.spaceUsed"),
							icon: we,
							accent: 3,
							figure: L("manage:stats.volumeCount", { count: c.online }),
							detail: c.measured ? L("manage:stats.usedSize", { size: P(c.used) }) : L("manage:stats.capacityNotFound")
						})
					]
				}),
				/* @__PURE__ */ (0, J.jsx)(e, {
					id: "inventory",
					children: /* @__PURE__ */ (0, J.jsx)(Ia, {
						data: o,
						...i
					})
				}),
				/* @__PURE__ */ (0, J.jsxs)(e, {
					id: "viewing",
					className: "flex flex-col gap-5",
					children: [/* @__PURE__ */ (0, J.jsx)(Fa, {
						headline: /* @__PURE__ */ (0, J.jsx)(Pa, {
							term: L("manage:stats.watchedTerm"),
							figure: N(s.played),
							unit: L("manage:stats.videosWithPlays", { count: s.played ?? 0 })
						}),
						children: /* @__PURE__ */ (0, J.jsxs)("div", {
							className: "inline-grid w-full gap-3 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: L("manage:stats.watchedInCollection"),
									value: s.library_played
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: L("manage:stats.watchedOnline"),
									value: s.online_played
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: L("manage:stats.climaxCount"),
									value: s.o_total
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: L("manage:stats.skimmed"),
									value: s.skimmed
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: L("manage:shared.like"),
									value: s.liked
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: L("manage:stats.disliked"),
									value: s.dislike
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: L("manage:stats.seenIt"),
									value: s.seen
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: L("manage:managePages.trash"),
									value: s.trash
								})
							]
						})
					}), /* @__PURE__ */ (0, J.jsx)(La, { data: o })]
				}),
				/* @__PURE__ */ (0, J.jsx)(e, {
					id: "coverage",
					children: /* @__PURE__ */ (0, J.jsx)(Fa, {
						headline: /* @__PURE__ */ (0, J.jsx)(Pa, {
							term: L("manage:stats.contentTagCoverage"),
							figure: d,
							unit: f
						}),
						children: /* @__PURE__ */ (0, J.jsx)(Ra, { attribution: o.attribution })
					})
				}),
				/* @__PURE__ */ (0, J.jsx)(e, {
					id: "storage",
					children: /* @__PURE__ */ (0, J.jsx)(Fa, {
						headline: /* @__PURE__ */ (0, J.jsx)(Pa, {
							term: L("manage:statsSkeleton.spaceUsed"),
							figure: c.measured.toLocaleString(),
							unit: L("manage:stats.volumesMeasured", { count: c.measured })
						}),
						children: /* @__PURE__ */ (0, J.jsx)(Ba, {
							volumes: o.storage_volumes,
							...i
						})
					})
				})
			]
		}),
		p ? /* @__PURE__ */ (0, J.jsxs)(n, {
			defaultSelectedKey: "tags",
			className: `${Ne({ padding: "none" })} flex flex-col`,
			children: [
				/* @__PURE__ */ (0, J.jsx)("div", {
					className: "px-4 pt-3",
					children: /* @__PURE__ */ (0, J.jsxs)(fe, {
						"aria-label": L("manage:stats.breakdownsLabel"),
						className: le,
						children: [
							/* @__PURE__ */ (0, J.jsx)(t, {
								id: "tags",
								className: ce,
								children: L("manage:statsSkeleton.contentTags")
							}),
							/* @__PURE__ */ (0, J.jsx)(t, {
								id: "recent",
								className: ce,
								children: L("manage:stats.recentlyWatched")
							}),
							/* @__PURE__ */ (0, J.jsx)(t, {
								id: "sources",
								className: ce,
								children: L("manage:stats.tagSources")
							})
						]
					})
				}),
				/* @__PURE__ */ (0, J.jsx)(e, {
					id: "tags",
					className: "px-4 pt-3.5 pb-4",
					children: /* @__PURE__ */ (0, J.jsx)(Va, {
						tags: o.top_tags,
						hasMedia: l > 0,
						...i
					})
				}),
				/* @__PURE__ */ (0, J.jsx)(e, {
					id: "recent",
					className: "px-4 pt-3.5 pb-4",
					children: /* @__PURE__ */ (0, J.jsx)(Ha, {
						rows: o.recent,
						hasMedia: l > 0
					})
				}),
				/* @__PURE__ */ (0, J.jsx)(e, {
					id: "sources",
					className: "px-4 pt-3.5 pb-4",
					children: /* @__PURE__ */ (0, J.jsx)(Ua, {
						sources: o.tag_source,
						videos: o.attribution.videos
					})
				})
			]
		}) : null
	] });
}
export { Ga as StatsPage };

//# debugId=7f61a12e-d511-418c-89f4-9e5b78d271e7