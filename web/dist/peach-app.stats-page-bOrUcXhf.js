(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "0c3403af-d5bd-4201-b216-225ef5b6f0a5", e._sentryDebugIdIdentifier = "sentry-dbid-0c3403af-d5bd-4201-b216-225ef5b6f0a5");
	} catch {}
})();
import { $b4f18e3395fe64d7$export$3d96ec278d3efce4 as e, $b4f18e3395fe64d7$export$3e41faf802a29e71 as t, $b4f18e3395fe64d7$export$b2539bed5023c21c as n, $b4f18e3395fe64d7$export$e51a686c67fdaa2d as r, ButtonLink as i, EmptyState as a, LOC as o, MEDIA_SOURCE_ICONS as s, NR as c, Progress as l, QueryErrorNote as u, SEGMENT as d, SEGMENTED_TRACK as f, STATS_KEY as p, STAT_STRIP as m, SegmentedTabList as h, SourceMark as g, StatCard as _, StatusLabel as v, Xc as y, Xt as b, _8 as x, __toESM as S, bandRows as C, cardClass as w, codedText as T, f1 as E, fetchStats as ee, fmtCount as D, fmtSize as O, interfaceLanguage as te, known as ne, lengthRows as re, mM as ie, mediumRows as ae, percentText as oe, playedFor as se, playedItemUrl as ce, radialArc as le, radialBarSize as ue, radialCeiling as de, radialSlices as fe, reachedShare as pe, replayRows as me, require_jsx_runtime as he, require_react as ge, settingsPath as _e, statCardClass as ve, statsSkeleton as ye, t as k, uo as be, useQuery as xe, watchNote as Se, watchedShare as Ce } from "./peach-app.js";
import { AnimatedItems as we, CHART_CARD as Te, CHART_COLORS as Ee, CategoryTick as De, Cell as Oe, ChartBackground as ke, ChartContainer as Ae, ChartEmpty as je, ChartHead as Me, ChartLegend as Ne, ChartLegendContent as Pe, ChartTip as Fe, ChartTooltip as Ie, ChartTooltipContent as Le, DataLabelColorsContextProvider as Re, DataLabelThemeContextProvider as ze, DefaultZIndexes as Be, Dot as Ve, EntryFillDefinitions as He, EvilBarChart as A, FillObjectDefinition as Ue, FillObjectPaint as We, LabelListFromLabelProp as Ge, Layer as j, LoadingIndicator as Ke, PolarChart as qe, PolarLabelListContextProvider as Je, RegisterGraphicalItemId as Ye, Sector as M, SetPolarGraphicalItem as Xe, SetPolarLegendPayload as Ze, SetTooltipEntrySettings as Qe, Shape as $e, TIP_SURFACE as et, TIP_SWATCH as tt, Text as nt, TipRow as rt, ZIndexLayer as N, adaptEventsOfChild as it, addAngleAxis as at, arrayTooltipSearcher as ot, categoryAxisWidth as st, clsx as P, combineAllBarPositions as ct, combineAxisTicks as lt, combineBarPosition as ut, combineBarSizeList as dt, combineCategoricalDomain as ft, combineConfiguredScale as pt, combineGraphicalItemTicks as mt, combineStackedData as ht, createSelector as F, defaultPolarAngleAxisProps as gt, defaultPolarChartProps as _t, degreeToRadian as vt, findAllByType as yt, getActiveStyleOverrides as bt, getAxisTypeBasedOnLayout as xt, getBandSizeOfAxis as St, getBaseValueOfBar as Ct, getCateCoordinateOfBar as wt, getClassNameFromUnknown as Tt, getColorsCount as Et, getEntryColor as Dt, getEntryFillId as Ot, getEntryFillObject as kt, getEntryShapeColors as At, getEntryStyleOverrides as jt, getFillUrl as Mt, getNormalizedStackId as Nt, getSeriesFillId as Pt, getTooltipNameProp as Ft, getValueByDataKey as It, getZIndexFromUnknown as Lt, hasEntryFillObjects as Rt, interpolate as zt, isCategoricalAxis as Bt, isNullish as Vt, matchAppend as Ht, mathSign as Ut, noop as Wt, omit as Gt, omitEntrySvgProps as Kt, pickAxisType as qt, polarToCartesian as Jt, readEntryFill as Yt, rechartsScaleFactory as Xt, removeAngleAxis as Zt, resolveDefaultProps as Qt, roundTemplateLiteral as $t, selectActiveTooltipIndex as en, selectAngleAxis as tn, selectAngleAxisRangeWithReversed as nn, selectBarCategoryGap as rn, selectBarGap as an, selectChartDataAndAlwaysIgnoreIndexes as on, selectChartDataWithIndexes as sn, selectChartLayout as I, selectDuplicateDomain as cn, selectPolarAppliedValues as ln, selectPolarAxisCheckedDomain as un, selectPolarNiceTicks as dn, selectPolarStackGroups as fn, selectPolarViewBox as pn, selectRadiusAxis as mn, selectRadiusAxisRangeWithReversed as hn, selectRealScaleType as gn, selectRenderableAxisSettings as _n, selectRootBarSize as vn, selectRootMaxBarSize as yn, selectUnfilteredPolarItems as bn, sliceConfig as xn, sliceKey as Sn, splitFill as Cn, svgPropertiesAndEvents as wn, svgPropertiesNoEvents as L, svgPropertiesNoEventsFromUnknown as Tn, tone as En, truncateByDomain as Dn, useAnimationCallbacks as On, useAppDispatch as kn, useAppSelector as R, useBackwardsCompatibleTheme as An, useEffectiveDataKey as jn, useGraphicalItemIdentity as Mn, useGraphicalItemThemeFill as Nn, useIsPanorama as Pn, useMouseClickItemDispatch as Fn, useMouseEnterItemDispatch as In, useMouseLeaveItemDispatch as Ln, usePolarChartLayout as Rn, useRechartsTheme as zn, useSeriesLabelThemeResolver as Bn, useThemedActiveStyles as Vn, useUnthemedColors as Hn, withEntryFillColor as Un } from "./peach-app.chart-tip-DXUMpOaW.js";
import { ConnectionStatus as Wn } from "./peach-app.connection-status-BrXhLGSm.js";
import { Page as Gn } from "./peach-app.page-QAncjzM1.js";
// node_modules/recharts/es6/shape/Polygon.js
var z = /* @__PURE__ */ S(ge()), Kn = [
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
	var r = n.map((e) => e.reduce((e, t, n) => $t(qn ||= Xn([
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
	var o = P("recharts-polygon", n);
	if (r && r.length) {
		var s = a.stroke && a.stroke !== "none", c = $n(t, r, i);
		return /*#__PURE__*/ z.createElement("g", { className: o }, /*#__PURE__*/ z.createElement("path", B({}, wn(a), {
			fill: c.slice(-1) === "Z" ? a.fill : "none",
			stroke: "none",
			d: c
		})), s ? /*#__PURE__*/ z.createElement("path", B({}, wn(a), {
			fill: "none",
			d: V(t, i)
		})) : null, s ? /*#__PURE__*/ z.createElement("path", B({}, wn(a), {
			fill: "none",
			d: V(r, i)
		})) : null);
	}
	var l = V(t, i);
	return /*#__PURE__*/ z.createElement("path", B({}, wn(a), {
		fill: l.slice(-1) === "Z" ? a.fill : "none",
		className: o,
		d: l
	}));
}, tr = (e) => {
	var t = e.fill;
	return typeof t == "object" && t ? /*#__PURE__*/ z.createElement(We, { fill: t }, (t) => /*#__PURE__*/ z.createElement(er, B({}, e, { fill: t }))) : /*#__PURE__*/ z.createElement(er, B({}, e, { fill: t }));
}, nr = (e, t, n) => {
	switch (t) {
		case "angleAxis": return tn(e, n);
		case "radiusAxis": return mn(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, rr = (e, t, n) => {
	switch (t) {
		case "angleAxis": return nn(e, n);
		case "radiusAxis": return hn(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, ir = F([
	nr,
	gn,
	un,
	rr
], pt), H = F([ir], Xt), ar = F([
	I,
	ln,
	_n,
	qt
], ft), or = F([
	I,
	nr,
	gn,
	H,
	dn,
	rr,
	cn,
	ar,
	qt
], lt), sr = F([or], (e) => {
	if (e) {
		var t = /* @__PURE__ */ new Map();
		return e.forEach((e) => {
			var n = (e.coordinate + 360) % 360;
			t.has(n) || t.set(n, e);
		}), Array.from(t.values());
	}
}), cr = F([
	I,
	nr,
	H,
	rr,
	cn,
	ar,
	qt
], mt), lr = ["children", "type"], ur = ["ref"];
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
var _r = 1e-5, vr = Math.cos(vt(45)), yr = "angleAxis";
function br(e) {
	var t = kn(), n = Rn(), r = (0, z.useMemo)(() => {
		e.children;
		var t = e.type, r = hr(e, lr), i = xt(n, "angleAxis", t);
		if (i != null) return W(W({}, r), {}, { type: i });
	}, [e, n]), i = r === R((e) => tn(e, r?.id));
	return (0, z.useEffect)(() => r == null ? Wt : (t(at(r)), () => {
		t(Zt(r));
	}), [t, r]), i ? e.children : null;
}
var xr = (e, t) => {
	var n = t.cx, r = t.cy, i = t.radius, a = t.orientation, o = t.tickSize || 8, s = Jt(n, r, i, e.coordinate), c = Jt(n, r, i + (a === "inner" ? -1 : 1) * o, e.coordinate);
	return {
		x1: s.x,
		y1: s.y,
		x2: c.x,
		y2: c.y
	};
}, Sr = (e, t) => {
	var n = Math.cos(vt(-e.coordinate));
	return n > _r ? t === "outer" ? "start" : "end" : n < -_r ? t === "outer" ? "end" : "start" : "middle";
}, Cr = (e) => {
	var t = Math.cos(vt(-e.coordinate)), n = Math.sin(vt(-e.coordinate));
	return Math.abs(t) <= vr ? n > 0 ? "start" : "end" : "middle";
}, wr = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = e.axisLineType, a = e.axisLine, o = e.ticks;
	if (!a) return null;
	var s = W(W({}, L(e)), {}, { fill: "none" }, L(a));
	if (i === "circle") return /*#__PURE__*/ z.createElement(Ve, U({ className: "recharts-polar-angle-axis-line" }, s, {
		cx: t,
		cy: n,
		r
	}));
	var c = o.map((e) => Jt(t, n, r, e.coordinate));
	return /*#__PURE__*/ z.createElement(tr, U({ className: "recharts-polar-angle-axis-line" }, s, { points: c }));
}, Tr = (e) => {
	var t = e.tick, n = e.tickProps, r = e.value;
	return t ? /*#__PURE__*/ z.isValidElement(t) ? /*#__PURE__*/ z.cloneElement(t, n) : typeof t == "function" ? t(n) : /*#__PURE__*/ z.createElement(nt, U({}, n, { className: "recharts-polar-angle-axis-tick-value" }), r) : null;
}, Er = (e) => {
	var t = e.tick, n = e.tickLine, r = e.tickFormatter, i = e.stroke, a = e.ticks, o = L(e);
	o.ref;
	var s = hr(o, ur), c = Tn(t), l = W(W({}, s), {}, { fill: "none" }, L(n)), u = a.map((a, o) => {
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
		return /*#__PURE__*/ z.createElement(j, U({
			className: P("recharts-polar-angle-axis-tick", Tt(t)),
			key: `tick-${a.coordinate}`
		}, it(e, a, o)), n && /*#__PURE__*/ z.createElement("line", U({ className: "recharts-polar-angle-axis-tick-line" }, l, u)), /*#__PURE__*/ z.createElement(Tr, {
			tick: t,
			tickProps: p,
			value: r ? r(a.value, o) : a.value
		}));
	});
	return /*#__PURE__*/ z.createElement(j, { className: "recharts-polar-angle-axis-ticks" }, u);
}, Dr = (e) => {
	var t = e.angleAxisId, n = R(pn), r = R((e) => H(e, "angleAxis", t)), i = Pn(), a = R((e) => sr(e, "angleAxis", t, i)), o = zn();
	if (n == null || !a || !a.length || r == null) return null;
	var s = W(W(W({}, e), {}, { scale: r }, n), {}, {
		radius: n.outerRadius,
		ticks: a
	});
	return /*#__PURE__*/ z.createElement(N, { zIndex: s.zIndex }, /*#__PURE__*/ z.createElement(j, { className: P("recharts-polar-angle-axis", yr, s.className) }, /*#__PURE__*/ z.createElement(wr, U({}, o?.axis, s)), /*#__PURE__*/ z.createElement(Er, U({}, o?.axis, s))));
};
function Or(e) {
	var t = Qt(e, gt);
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
var Mr = M;
function Nr(e) {
	return typeof e == "string" ? parseInt(e, 10) : e;
}
function Pr(e) {
	var t = e.option, n = Ar(e, kr);
	return /*#__PURE__*/ z.createElement($e, {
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
var Br = F([(e, t) => mn(e, t), (e, t) => H(e, "radiusAxis", t)], (e, t) => {
	if (e != null && t != null) return Ir(Ir({}, e), {}, { scale: t });
}), Vr = (e, t) => cr(e, "radiusAxis", t, !1), Hr = F([(e, t, n) => tn(e, n), (e, t, n) => H(e, "angleAxis", n)], (e, t) => {
	if (e != null && t != null) return Ir(Ir({}, e), {}, { scale: t });
}), Ur = (e, t, n) => or(e, "angleAxis", n, !1), Wr = F([bn, (e, t, n, r) => r], (e, t) => {
	if (e.some((e) => e.type === "radialBar" && t.dataKey === e.dataKey && t.stackId === e.stackId)) return t;
}), Gr = F([
	I,
	Br,
	Vr,
	Hr,
	Ur
], (e, t, n, r, i) => Bt(e, "radiusAxis") ? St(t, n, !1) : St(r, i, !1)), Kr = F([
	Hr,
	Br,
	I
], (e, t, n) => {
	var r = n === "radial" ? e : t;
	if (r != null && r.scale != null) return Ct({ numericAxis: r });
}), qr = (e, t, n, r, i) => i, Jr = (e, t, n, r, i) => n, Yr = (e, t, n, r, i) => t, Xr = (e, t, n, r, i) => r.maxBarSize, Zr = (e) => e.type === "radialBar", Qr = F([
	I,
	bn,
	Jr,
	Yr
], (e, t, n, r) => t.filter((t) => e === "centric" ? t.angleAxisId === n : t.radiusAxisId === r).filter((e) => e.hide === !1).filter(Zr)), $r = F([
	Qr,
	vn,
	() => void 0
], dt), ei = F([
	I,
	yn,
	Hr,
	Ur,
	Br,
	Vr,
	Xr
], (e, t, n, r, i, a, o) => {
	var s = Vt(o) ? t : o;
	return e === "centric" ? St(n, r, !0) ?? s ?? 0 : St(i, a, !0) ?? s ?? 0;
}), ti = F([
	$r,
	yn,
	an,
	rn,
	ei,
	Gr,
	Xr
], ct), ni = F([ti, Wr], ut), ri = F([(e, t, n) => I(e) === "centric" ? fn(e, "radiusAxis", t) : fn(e, "angleAxis", n), Wr], ht), ii = F([
	Hr,
	Ur,
	Br,
	Vr,
	sn,
	Wr,
	Gr,
	I,
	Kr,
	pn,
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
}), ai = F([on, (e, t) => t], (e, t) => {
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
		getShapeColors: (e) => At(n[e], r, i, a)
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
	return /*#__PURE__*/ z.createElement(Je, { value: t ? c : void 0 }, /*#__PURE__*/ z.createElement(Re, { value: s }, o));
}
function vi(e) {
	var t = e.sectors, n = e.allOtherRadialBarProps, r = e.showLabels, i = e.animationElapsedTime, a = e.isAnimating, o = e.isEntrance, s = n.shape, c = n.activeShape, l = n.cornerRadius, u = n.id, d = n.unthemedColors, f = n.themedActiveStyles, p = n.fillObject, m = pi(n, oi), h = L(m), g = p == null ? h : K(K({}, h), {}, { fill: Mt(Pt(u)) }), _ = R(en), v = n.onMouseEnter, y = n.onClick, b = n.onMouseLeave, x = pi(n, si), S = In(v, n.dataKey, u), C = Ln(b), w = Fn(y, n.dataKey, u);
	return t == null ? null : /*#__PURE__*/ z.createElement(_i, {
		showLabels: r,
		sectors: t,
		fill: m.fill,
		stroke: m.stroke,
		unthemedColors: d
	}, t.map((e, t) => {
		var n = !!(c && _ === String(t)), r = S(e, t), p = C(e, t), h = w(e, t), v = K(K(K(K(K(K(K({}, g), {}, { cornerRadius: Nr(l) }, jt(e, d)), e), Yt(e.payload).fillObject == null ? void 0 : { fill: Mt(Ot(u, t)) }), n ? bt(c, f, e) : void 0), it(x, e, t)), {}, {
			onMouseEnter: r,
			onMouseLeave: p,
			onClick: h,
			className: P("recharts-radial-bar-sector", e.className),
			forceCornerRadius: m.forceCornerRadius,
			cornerIsExternal: m.cornerIsExternal,
			animationElapsedTime: i,
			isAnimating: a,
			isEntrance: o,
			isActive: n,
			option: n && c != null ? c : s,
			index: t
		});
		return n ? /*#__PURE__*/ z.createElement(N, {
			zIndex: Be.activeBar,
			key: `sector-${t}`
		}, /*#__PURE__*/ z.createElement(Pr, v)) : /*#__PURE__*/ z.createElement(Pr, G({ key: `sector-${t}` }, v));
	}), /*#__PURE__*/ z.createElement(Ge, { label: n.label }), n.children);
}
var yi = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "removed" ? [] : e.status === "matched" ? [K(K({}, e.next), {}, {
	startAngle: zt(e.prev.startAngle, e.next.startAngle, t),
	endAngle: zt(e.prev.endAngle, e.next.endAngle, t)
})] : [K(K({}, e.next), {}, { endAngle: zt(e.next.startAngle, e.next.endAngle, t) })]);
function bi(e) {
	var t = e.props, n = e.previousSectorsRef, r = t.sectors, i = t.isAnimationActive, a = t.animationBegin, o = t.animationDuration, s = t.animationEasing, c = t.onAnimationStart, l = t.onAnimationEnd, u = On(c, l), d = u.isAnimating, f = u.handleAnimationStart, p = u.handleAnimationEnd, m = Rn();
	return m == null ? null : /*#__PURE__*/ z.createElement(we, {
		animationInput: t,
		animationIdPrefix: "recharts-radialbar-",
		items: r,
		previousItemsRef: n,
		isAnimationActive: i,
		animationBegin: a,
		animationDuration: o,
		animationEasing: s,
		onAnimationStart: f,
		onAnimationEnd: p,
		animationInterpolateFn: t.animationInterpolateFn,
		animationMatchBy: t.animationMatchBy,
		layout: m
	}, (e, n, r) => /*#__PURE__*/ z.createElement(vi, {
		sectors: e,
		allOtherRadialBarProps: t,
		showLabels: !d,
		animationElapsedTime: n,
		isAnimating: d || n < 1,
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
	var t = e.legendType, n = e.fill, r = e.stroke, i = e.unthemedColors, a = e.fillObject, o = e.children, s = z.useMemo(() => yt(o, Oe), [o]), c = R((e) => ai(e, t)), l = z.useMemo(() => c?.map((e, t) => {
		var o = K(K({}, e.payload), s[t]?.props);
		return K(K({}, e), {}, {
			color: Dt(o, n, r, i),
			fill: kt(o, a)
		});
	}) ?? gi, [
		c,
		s,
		n,
		r,
		i,
		a
	]);
	return /*#__PURE__*/ z.createElement(Ze, { legendPayload: l });
}
var Ci = /*#__PURE__*/ z.memo((e) => {
	var t = e.dataKey, n = e.sectors, r = e.stroke, i = e.strokeWidth, a = e.name, o = e.hide, s = e.fill, c = e.tooltipType, l = e.formatter, u = e.id, d = e.unthemedColors, f = {
		dataDefinedOnItem: n,
		getPosition: Wt,
		getEntryColor: (e) => Dt(e, s, r, d),
		settings: {
			graphicalItemId: u,
			stroke: r,
			strokeWidth: i,
			fill: s,
			nameKey: void 0,
			dataKey: t,
			name: Ft(a, t),
			hide: o,
			type: c,
			color: s,
			unit: "",
			formatter: l
		}
	};
	return /*#__PURE__*/ z.createElement(Qe, { tooltipEntrySettings: f });
}), wi = { fill: "#eee" };
function Ti(e) {
	var t = e.sectors, n = e.allOtherRadialBarProps, r = n.cornerRadius, i = n.background, a = Tn(i), o = An((e) => e.barBackground, a ?? {}, wi);
	return t == null ? null : /*#__PURE__*/ z.createElement(N, { zIndex: Lt(i, Be.barBackground) }, t.map((e, t) => {
		e.value;
		var s = e.background, c = pi(e, ci);
		if (!s) return null;
		var l = K(K(K(K(K(K({ cornerRadius: Nr(r) }, Kt(c)), o), s), a), it(n, e, t)), {}, {
			index: t,
			className: P("recharts-radial-bar-background-sector", a?.className == null ? void 0 : String(a.className)),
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
		var u = P("recharts-area", r), d = Rt(n.map((e) => e.payload));
		return /*#__PURE__*/ z.createElement(N, { zIndex: this.props.zIndex }, /*#__PURE__*/ z.createElement(j, { className: u }, (a != null || d) && /*#__PURE__*/ z.createElement("defs", null, a != null && /*#__PURE__*/ z.createElement(Ue, {
			id: Pt(o),
			fillObject: a,
			color: s
		}), d && /*#__PURE__*/ z.createElement(He, {
			id: o,
			entries: n.map((e, t) => ({
				index: t,
				payload: e.payload,
				color: At(e.payload, s, c, l).fill
			}))
		})), i && /*#__PURE__*/ z.createElement(j, { className: "recharts-radial-bar-background" }, this.renderBackground(n)), /*#__PURE__*/ z.createElement(j, { className: "recharts-radial-bar-sectors" }, /*#__PURE__*/ z.createElement(xi, this.props))));
	}
};
function Di(e) {
	var t = z.useMemo(() => yt(e.children, Oe), [e.children]), n = z.useMemo(() => ({
		data: void 0,
		hide: !1,
		id: e.id,
		dataKey: e.dataKey,
		minAngle: e.minAngle,
		minPointSize: e.minPointSize,
		stackId: Nt(e.stackId),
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
	animationMatchBy: Ht,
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
	zIndex: Be.bar
};
function Oi(e) {
	var t = e.displayedData, n = e.stackedData, r = e.dataStartIndex, i = e.stackedDomain, a = e.dataKey, o = e.baseValue, s = e.layout, c = e.radiusAxis, l = e.radiusAxisTicks, u = e.bandSize, d = e.pos, f = e.angleAxis, p = e.minAngle, m = e.minPointSize, h = e.cx, g = e.cy, _ = e.angleAxisTicks, v = e.cells, y = e.startAngle, b = e.endAngle;
	return _ == null || l == null ? hi : (t ?? []).map((e, t) => {
		var x = typeof e == "object" && e ? Gt(e, ["id"]) : e, S, C, w, T, E, ee;
		if (n ? S = Dn(n[r + t], i) : (S = It(e, a), Array.isArray(S) || (S = [o, S])), s === "radial") {
			T = f.scale.map(S[0]) ?? y;
			var D = f.scale.map(S[1]);
			if (E = D ?? T, C = wt({
				axis: c,
				ticks: l,
				bandSize: u,
				offset: d.offset,
				entry: e,
				index: t
			}), C != null && E != null && T != null) {
				w = C + d.size;
				var O = E - T;
				if (D != null && Math.abs(m) > 0 && Math.abs(O) < Math.abs(m)) {
					var te = Ut(O || m) * (Math.abs(m) - Math.abs(O));
					E += te, O = E - T;
				}
				if (Math.abs(p) > 0 && O !== 0 && Math.abs(O) < Math.abs(p)) {
					var ne = Ut(O) * (Math.abs(p) - Math.abs(O));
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
		} else if (C = c.scale.map(S[0]), w = c.scale.map(S[1]), T = wt({
			axis: f,
			ticks: _,
			bandSize: u,
			offset: d.offset,
			entry: e,
			index: t
		}), C != null && w != null && T != null) {
			E = T + d.size;
			var re = w - C;
			if (Math.abs(m) > 0 && Math.abs(re) < Math.abs(m)) {
				var ie = Ut(re || m) * (Math.abs(m) - Math.abs(re));
				w += ie;
			}
		}
		return Un(K(K(K({}, x), ee), {}, {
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
	var t = Cn(e.fill), n = t.color, r = t.fillObject, i = K(K({}, e), {}, { fill: n }), a = jn({
		dataKey: i.dataKey,
		angleAxisId: i.angleAxisId ?? q.angleAxisId,
		radiusAxisId: i.radiusAxisId ?? q.radiusAxisId
	}), o = Mn(a, i), s = Nn(a, i), c = r ?? s, l = Bn(o), u = Hn(i), d = Vn(o, i), f = An(o, i, void 0), p = Qt(K(K({}, i), {}, { dataKey: a }), q), m = i.fill ?? f?.fill, h = i.stroke ?? f?.stroke, g = i.strokeWidth ?? f?.strokeWidth, _ = i.strokeOpacity ?? f?.strokeOpacity, v = i.strokeDasharray ?? f?.strokeDasharray, y = i.fillOpacity ?? f?.fillOpacity, b = {};
	return m !== void 0 && (b.fill = m), h !== void 0 && (b.stroke = h), g !== void 0 && (b.strokeWidth = g), _ !== void 0 && (b.strokeOpacity = _), v !== void 0 && (b.strokeDasharray = v), y !== void 0 && (b.fillOpacity = y), /*#__PURE__*/ z.createElement(Ye, {
		id: p.id,
		type: "radialBar"
	}, (e) => /*#__PURE__*/ z.createElement(z.Fragment, null, /*#__PURE__*/ z.createElement(Xe, {
		type: "radialBar",
		id: e,
		data: void 0,
		dataKey: p.dataKey,
		hide: p.hide ?? q.hide,
		angleAxisId: p.angleAxisId ?? q.angleAxisId,
		radiusAxisId: p.radiusAxisId ?? q.radiusAxisId,
		stackId: Nt(p.stackId),
		barSize: p.barSize,
		minAngle: p.minAngle,
		minPointSize: p.minPointSize,
		maxBarSize: p.maxBarSize
	}), /*#__PURE__*/ z.createElement(Si, {
		legendType: p.legendType,
		fill: b.fill,
		stroke: b.stroke,
		unthemedColors: u,
		fillObject: c
	}, p.children), /*#__PURE__*/ z.createElement(ze, { value: l }, /*#__PURE__*/ z.createElement(Di, G({}, p, b, {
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
var Fi = ["axis", "item"], Ii = ji(ji({}, _t), {}, {
	layout: "radial",
	startAngle: 0,
	endAngle: 360
}), Li = /*#__PURE__*/ (0, z.forwardRef)((e, t) => {
	var n = Qt(e, Ii);
	return /*#__PURE__*/ z.createElement(qe, {
		chartName: "RadialBarChart",
		defaultTooltipEventType: "axis",
		validateTooltipEventTypes: Fi,
		tooltipPayloadSearcher: ot,
		categoricalChartProps: n,
		ref: t
	});
}), J = he(), Ri = [0, (e) => e * 1.2], zi = new Intl.NumberFormat(te, {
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
function Hi({ title: e, unit: t, series: n, rows: r, color: i, empty: a, layout: o = "vertical" }) {
	let s = r.filter((e) => Number.isFinite(e.value) && e.value >= 0).map((e) => ({
		name: e.name,
		value: e.value
	})), c = s.reduce((e, t) => e + t.value, 0);
	if (!c) return /* @__PURE__ */ (0, J.jsx)(je, {
		title: e,
		children: a
	});
	let l = o === "horizontal";
	return /* @__PURE__ */ (0, J.jsxs)("section", {
		className: Te,
		"aria-label": e,
		children: [/* @__PURE__ */ (0, J.jsx)(Me, {
			title: e,
			figure: c.toLocaleString(),
			note: t(c)
		}), /* @__PURE__ */ (0, J.jsxs)(A, {
			data: s,
			config: { value: {
				label: n,
				colors: En(i)
			} },
			layout: o,
			barRadius: 4,
			chartProps: l ? { margin: {
				top: 5,
				right: 56,
				bottom: 5,
				left: 5
			} } : void 0,
			className: l ? "aspect-auto h-64 flex-none text-text-secondary" : "aspect-auto h-56 flex-none text-text-secondary",
			children: [
				/* @__PURE__ */ (0, J.jsx)(A.Grid, {}),
				l ? /* @__PURE__ */ (0, J.jsx)(A.YAxis, {
					dataKey: "name",
					interval: 0,
					tick: /* @__PURE__ */ (0, J.jsx)(De, { along: "y" }),
					width: st(s.map((e) => e.name))
				}) : /* @__PURE__ */ (0, J.jsx)(A.XAxis, {
					dataKey: "name",
					interval: 0,
					tick: /* @__PURE__ */ (0, J.jsx)(De, { along: "x" })
				}),
				l ? /* @__PURE__ */ (0, J.jsx)(A.XAxis, {
					hide: !0,
					domain: Ri
				}) : /* @__PURE__ */ (0, J.jsx)(A.YAxis, {
					hide: !0,
					domain: Ri
				}),
				/* @__PURE__ */ (0, J.jsx)(A.Bar, {
					dataKey: "value",
					enableHoverHighlight: !0,
					barProps: {
						dataKey: "value",
						label: Vi(l ? "right" : "top")
					}
				}),
				/* @__PURE__ */ (0, J.jsx)(Fe, {})
			]
		})]
	});
}
// src/react/charts/heat.ts
var Ui = [
	k("manage:heatChart.monday"),
	k("manage:heatChart.tuesday"),
	k("manage:heatChart.wednesday"),
	k("manage:heatChart.thursday"),
	k("manage:heatChart.friday"),
	k("manage:heatChart.saturday"),
	k("manage:heatChart.sunday")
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
		className: `pointer-events-none absolute z-10 -mt-2 -translate-y-full ${et} ${Ji[a]}`,
		children: [/* @__PURE__ */ (0, J.jsx)("div", {
			className: "font-medium text-foreground",
			children: e.label
		}), /* @__PURE__ */ (0, J.jsx)(rt, {
			name: t,
			value: e.count,
			swatch: /* @__PURE__ */ (0, J.jsx)("i", { className: `${tt} ${qi[n].dot}` })
		})]
	});
}
function Xi({ title: e, words: t, cells: n, total: r, columns: i, rows: a, axis: o, footer: s, tone: c }) {
	let [l, u] = (0, z.useState)(-1), [d, f] = (0, z.useState)(0), p = (0, z.useRef)(null), m = d < n.length ? d : 0, h = o ? 30 : 0, g = o ? 18 : 0, _ = h + i * X, v = g + a * X, y = (e) => ({
		x: h + e % i * X,
		y: g + Math.floor(e / i) * X
	}), b = n[l], x = b ? y(l) : null, S = x ? (x.x + Y / 2) / _ : 0, C = S < .1 ? "start" : S > .9 ? "end" : "center", w = x ? {
		start: x.x,
		center: x.x + Y / 2,
		end: x.x + Y
	}[C] : 0, T = (e, t) => {
		let r = t - t % i, a = {
			ArrowLeft: t - 1,
			ArrowRight: t + 1,
			ArrowUp: t - i,
			ArrowDown: t + i,
			Home: r,
			End: Math.min(r + i, n.length) - 1
		}[e.key];
		a !== void 0 && (e.preventDefault(), a < 0 || a >= n.length || (f(a), p.current?.querySelector(`rect[data-cell="${a}"]`)?.focus()));
	};
	return /* @__PURE__ */ (0, J.jsxs)("section", {
		className: Te,
		children: [
			/* @__PURE__ */ (0, J.jsx)(Me, {
				title: e,
				figure: (b ? b.count : r).toLocaleString(),
				note: b ? b.label : t.unit(r)
			}),
			/* @__PURE__ */ (0, J.jsxs)("div", {
				className: "relative",
				children: [/* @__PURE__ */ (0, J.jsx)("div", {
					className: "min-w-0 overflow-x-auto",
					children: /* @__PURE__ */ (0, J.jsxs)("svg", {
						ref: p,
						role: "img",
						"aria-label": e,
						onPointerLeave: () => u(-1),
						viewBox: `0 0 ${_} ${v}`,
						className: o ? "block h-auto min-w-80 w-full" : "block h-auto w-full",
						children: [o, n.map((e, n) => {
							let { x: r, y: i } = y(n);
							return /* @__PURE__ */ (0, J.jsx)("rect", {
								"data-cell": n,
								tabIndex: n === m ? 0 : -1,
								role: "img",
								"aria-label": `${e.label}${k("shell:format.clauseSeparator")}${t.cell(e.count)}`,
								x: r,
								y: i,
								width: Y,
								height: Y,
								rx: 3,
								fillOpacity: e.share || 1,
								opacity: l >= 0 && l !== n ? .4 : 1,
								className: e.share ? `outline-none transition-opacity duration-200 focus-visible:stroke-border-focus-ring ${qi[c].fill}` : "fill-chart-track outline-none transition-opacity duration-200 focus-visible:stroke-border-focus-ring",
								onPointerEnter: () => u(n),
								onFocus: () => {
									u(n), f(n);
								},
								onBlur: () => u(-1),
								onKeyDown: (e) => T(e, n)
							}, e.key);
						})]
					})
				}), b && x ? /* @__PURE__ */ (0, J.jsx)(Yi, {
					cell: b,
					series: t.series,
					tone: c,
					anchor: C,
					left: w / _ * 100,
					top: x.y / v * 100
				}) : null]
			}),
			/* @__PURE__ */ (0, J.jsx)("footer", {
				className: "flex flex-wrap justify-between gap-3 text-caption-1-regular text-text-secondary",
				children: s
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
			footer: /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)("span", { children: k("manage:charts.dayByHour") }), /* @__PURE__ */ (0, J.jsx)("span", { children: e?.timezone || "UTC+08:00" })] })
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
	}) : /* @__PURE__ */ (0, J.jsx)(je, {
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
			"aria-label": k(a ? "shell:expandableRanking.collapse" : "shell:expandableRanking.expand"),
			onClick: () => {
				c(!0), o((e) => !e);
			},
			children: /* @__PURE__ */ (0, J.jsx)(E, { "aria-hidden": !0 })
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
function Z({ config: e, data: t, nameKey: n, children: r, className: i, chartProps: a, variant: o = "full", max: s, innerRadius: c = ea, outerRadius: l = ta, defaultSelectedDataKey: u = null, onSelectionChange: d, isLoading: f = !1, backgroundVariant: p }) {
	let m = (0, z.useId)().replace(/:/g, ""), [h, g] = (0, z.useState)(u), _ = da(f), v = ca(o), y = (0, z.useCallback)((e, t) => {
		g(e), d?.(e === null ? null : {
			dataKey: e,
			value: t ?? 0
		});
	}, [d]), b = (0, z.useMemo)(() => t.map((e) => ({
		...e,
		fill: `url(#${m}-radial-colors-${e[n]})`
	})), [
		t,
		n,
		m
	]), x = (0, z.useMemo)(() => ({
		config: e,
		nameKey: n,
		chartId: m,
		isLoading: f,
		selectedBar: h,
		selectBar: y
	}), [
		e,
		n,
		m,
		f,
		h,
		y
	]);
	return /* @__PURE__ */ (0, J.jsx)(oa, {
		value: x,
		children: /* @__PURE__ */ (0, J.jsxs)(Ae, {
			className: i,
			config: e,
			children: [/* @__PURE__ */ (0, J.jsx)(Ke, { isLoading: f }), /* @__PURE__ */ (0, J.jsxs)(Li, {
				id: m,
				data: f ? _ : b,
				innerRadius: c,
				outerRadius: l,
				startAngle: v.startAngle,
				endAngle: v.endAngle,
				cx: v.cx,
				cy: v.cy,
				...a,
				children: [
					s != null && s > 0 && /* @__PURE__ */ (0, J.jsx)(Or, {
						type: "number",
						domain: [0, s],
						tick: !1,
						axisLine: !1
					}),
					p && /* @__PURE__ */ (0, J.jsx)(ke, { variant: p }),
					r,
					f && /* @__PURE__ */ (0, J.jsx)(fa, {}),
					/* @__PURE__ */ (0, J.jsx)("defs", { children: /* @__PURE__ */ (0, J.jsx)(la, {
						config: e,
						chartId: m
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
	let r = Et(n);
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
	shape: (e) => /* @__PURE__ */ (0, J.jsx)(M, {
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
			return /* @__PURE__ */ (0, J.jsx)(M, {
				...e,
				opacity: i && !n ? .15 : 1,
				className: "transition-opacity duration-200"
			});
		},
		...a
	});
}, Z.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { nameKey: r, isLoading: i } = sa();
	return i ? null : /* @__PURE__ */ (0, J.jsx)(Ie, {
		defaultIndex: n,
		cursor: !1,
		content: /* @__PURE__ */ (0, J.jsx)(Le, {
			nameKey: r,
			hideLabel: !0,
			roundness: t,
			variant: e
		})
	});
}, Z.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { nameKey: i, isLoading: a, selectedBar: o, selectBar: s } = sa();
	return a ? null : /* @__PURE__ */ (0, J.jsx)(Ne, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, J.jsx)(Pe, {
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
function ha({ title: e, rows: t, empty: n, unit: r = (e) => k("manage:radialCard.videoUnit", { count: e }) }) {
	let [i, a] = (0, z.useState)(-1), [o, s] = (0, z.useState)(-1), c = fe(t);
	if (!c.length) return /* @__PURE__ */ (0, J.jsx)(je, {
		title: e,
		children: n
	});
	let l = o >= 0 ? o : i, u = c.reduce((e, t) => e + t.value, 0), d = c[l], f = (e) => a((t) => t === e ? -1 : e), p = de(c.map((e) => e.value)), m = c.map((e, t) => ({
		slice: Sn(t),
		count: e.value,
		arc: le(e.value, p)
	}));
	return /* @__PURE__ */ (0, J.jsxs)("section", {
		className: Te,
		children: [
			/* @__PURE__ */ (0, J.jsxs)("header", {
				className: "flex flex-wrap items-end justify-between gap-x-4 gap-y-1",
				children: [/* @__PURE__ */ (0, J.jsxs)("span", {
					className: "flex min-w-0 flex-col gap-1",
					children: [/* @__PURE__ */ (0, J.jsxs)("h3", {
						className: "flex items-center gap-1.5 text-title-2-medium wrap-anywhere text-text-primary",
						children: [d?.mark ? /* @__PURE__ */ (0, J.jsx)(g, { mark: d.mark }) : null, d ? d.name : e]
					}), /* @__PURE__ */ (0, J.jsx)("b", {
						className: "text-display-4-medium tabular-nums text-text-primary",
						children: (d ? d.value : u).toLocaleString()
					})]
				}), /* @__PURE__ */ (0, J.jsx)("small", {
					className: "text-caption-1-regular text-text-secondary",
					children: r(d ? d.value : u)
				})]
			}),
			/* @__PURE__ */ (0, J.jsx)("div", {
				role: "img",
				"aria-label": e,
				onPointerLeave: () => s(-1),
				children: /* @__PURE__ */ (0, J.jsxs)(Z, {
					data: m,
					nameKey: "slice",
					config: xn(c.map((e) => e.name)),
					max: p,
					innerRadius: "22%",
					className: "aspect-auto h-75 max-sm:h-65",
					children: [/* @__PURE__ */ (0, J.jsx)(Z.RadialBar, {
						dataKey: "arc",
						barSize: ue(c.length),
						radialBarProps: {
							shape: (e) => /* @__PURE__ */ (0, J.jsx)(M, {
								...e,
								opacity: l >= 0 && l !== e.index ? .3 : 1,
								className: "cursor-pointer transition-opacity duration-200"
							}),
							onClick: (e, t) => f(t),
							onMouseEnter: (e, t) => s(t)
						}
					}), /* @__PURE__ */ (0, J.jsx)(Fe, {
						nameKey: "slice",
						valueKey: "count",
						hideLabel: !0
					})]
				})
			}),
			/* @__PURE__ */ (0, J.jsx)("div", {
				className: "inline-grid w-full grid-cols-3 gap-2 max-sm:grid-cols-2",
				children: c.map((e, t) => /* @__PURE__ */ (0, J.jsxs)("button", {
					type: "button",
					"aria-pressed": i === t,
					onClick: () => f(t),
					onPointerEnter: () => s(t),
					onPointerLeave: () => s(-1),
					onFocus: () => s(t),
					onBlur: () => s(-1),
					className: `flex min-w-0 cursor-pointer flex-col items-start gap-1 rounded-xl bg-background-tertiary-default p-2.5 text-left outline-none aria-pressed:ring-1 aria-pressed:ring-inset focus-visible:ring-2 focus-visible:ring-border-focus-ring ${ma[t % 6]}`,
					children: [
						/* @__PURE__ */ (0, J.jsxs)("span", {
							className: "flex min-w-0 max-w-full items-start gap-1.5 text-caption-1-regular text-text-secondary",
							children: [/* @__PURE__ */ (0, J.jsx)("i", {
								"aria-hidden": !0,
								className: `mt-0.5 size-3 shrink-0 rounded-sm ${pa[t % 6]}`
							}), /* @__PURE__ */ (0, J.jsxs)("span", {
								className: "inline-flex min-w-0 items-start gap-1.5 wrap-anywhere",
								children: [e.mark ? /* @__PURE__ */ (0, J.jsx)(g, { mark: e.mark }) : null, e.name]
							})]
						}),
						/* @__PURE__ */ (0, J.jsx)("b", {
							className: "text-title-2-medium tabular-nums text-text-primary",
							children: e.value.toLocaleString()
						}),
						e.bytes == null ? null : /* @__PURE__ */ (0, J.jsx)("small", {
							className: "text-caption-1-regular text-text-secondary",
							children: O(e.bytes)
						})
					]
				}, Sn(t)))
			})
		]
	});
}
// src/react/stats/stats-page.tsx
var ga = _e("library"), _a = 10, va = Ee[5], ya = Ee[4], ba = `${w()} flex flex-col gap-4`, xa = (e) => k("manage:radialCard.videoUnit", { count: e }), Sa = (e) => k("manage:stats.viewingUnit", { count: e }), Ca = k("manage:stats.noVideoHint"), wa = k("manage:stats.noTagHint"), Ta = k("manage:stats.noWatchHint"), Ea = k("manage:stats.noTagSourceHint"), Da = k("manage:stats.noVolumeHint"), Oa = k("manage:stats.noLibraryHint"), ka = k("manage:stats.noLengthHint"), Aa = k("manage:stats.noQualityHint"), ja = k("manage:stats.noPlayTimeHint"), Ma = k("manage:stats.noReplayHint"), Na = (e, t) => Math.min(Math.max(e, 0), t);
function Q({ term: e, value: t }) {
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "flex min-h-16 min-w-0 flex-col gap-1.5 rounded-2lg bg-background-primary-default p-3",
		children: [/* @__PURE__ */ (0, J.jsx)("span", {
			className: "text-caption-1-regular text-text-secondary",
			children: e
		}), /* @__PURE__ */ (0, J.jsx)("b", {
			className: "text-title-3-medium tabular-nums text-text-primary",
			children: D(t)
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
				children: [D(t), ne(t) ? /* @__PURE__ */ (0, J.jsx)("span", {
					className: "ml-1.5 text-caption-1-regular text-text-secondary",
					children: oe(t, n)
				}) : null]
			})]
		}), /* @__PURE__ */ (0, J.jsx)(l, {
			meter: !0,
			label: k("manage:shared.termProgress", {
				term: e,
				value: D(t),
				total: n.toLocaleString()
			}),
			value: ne(t) ? Na(t, r) : 0,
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
				title: k("manage:stats.storageLocations"),
				empty: Ca,
				rows: e.by_loc.map((e) => ({
					name: o[e.k] ?? e.k,
					value: e.videos,
					bytes: e.bytes,
					mark: s[e.k] || "database"
				}))
			}), /* @__PURE__ */ (0, J.jsx)(ha, {
				title: k("manage:shared.library"),
				empty: Oa,
				rows: e.by_library.map((e) => ({
					name: e.name,
					value: e.videos,
					bytes: e.bytes,
					mark: s[e.icon] || e.icon || "database"
				}))
			})]
		}), /* @__PURE__ */ (0, J.jsxs)("div", {
			className: "inline-grid w-full gap-5 md:grid-cols-2 xl:grid-cols-3",
			children: [
				/* @__PURE__ */ (0, J.jsx)(Hi, {
					title: k("manage:shared.duration"),
					unit: xa,
					series: k("manage:processingTraffic.sourceVideos"),
					color: va,
					rows: re(e.by_length),
					empty: ka
				}),
				/* @__PURE__ */ (0, J.jsx)(Hi, {
					title: k("manage:shared.quality"),
					unit: xa,
					series: k("manage:processingTraffic.sourceVideos"),
					color: va,
					rows: C(e.by_quality),
					empty: Aa
				}),
				/* @__PURE__ */ (0, J.jsx)(Hi, {
					title: k("manage:stats.fileTypes"),
					unit: (e) => k("manage:stats.itemsUnit", { count: e }),
					series: k("manage:stats.itemsSeries"),
					color: va,
					layout: "horizontal",
					rows: ae(e.by_medium),
					empty: Ca
				})
			]
		})]
	}) : /* @__PURE__ */ (0, J.jsx)(a, {
		icon: c,
		title: k("manage:stats.noVideosTitle"),
		actions: /* @__PURE__ */ (0, J.jsx)(J.Fragment, { children: /* @__PURE__ */ (0, J.jsx)(i, {
			variant: "primary",
			href: ga,
			size: "small",
			children: k("manage:shared.addMedia")
		}) }),
		children: Ca
	});
}
function La({ data: e }) {
	return /* @__PURE__ */ (0, J.jsxs)(J.Fragment, { children: [/* @__PURE__ */ (0, J.jsx)(Qi, {
		activity: e.play_activity,
		title: k("manage:stats.playTimes"),
		dailyTitle: k("manage:stats.dailyPlays"),
		words: {
			unit: Sa,
			series: k("manage:shared.video"),
			cell: (e) => k("manage:stats.viewingCell", { count: e })
		},
		tone: 5,
		empty: ja
	}), /* @__PURE__ */ (0, J.jsx)(Hi, {
		title: k("manage:stats.plays"),
		unit: Sa,
		series: k("manage:shared.video"),
		color: ya,
		rows: me(e.replays),
		empty: Ma
	})] });
}
function Ra({ attribution: e }) {
	let t = e.videos;
	return /* @__PURE__ */ (0, J.jsxs)("div", {
		className: "flex flex-col",
		children: [
			/* @__PURE__ */ (0, J.jsx)($, {
				term: k("manage:stats.hasCreator"),
				value: e.creator,
				total: t
			}),
			/* @__PURE__ */ (0, J.jsx)($, {
				term: k("manage:stats.hasCode"),
				value: e.code,
				total: t
			}),
			/* @__PURE__ */ (0, J.jsx)($, {
				term: k("manage:stats.hasLabel"),
				value: e.studio,
				total: t
			}),
			/* @__PURE__ */ (0, J.jsx)($, {
				term: k("manage:stats.framesExtracted"),
				value: e.thumb,
				total: t
			}),
			/* @__PURE__ */ (0, J.jsx)($, {
				term: k("manage:stats.durationProbed"),
				value: e.duration,
				total: t
			})
		]
	});
}
function za({ volume: e }) {
	let t = e.total, n = e.used ?? 0, r = T(e, "label");
	return /* @__PURE__ */ (0, J.jsxs)("article", {
		className: "flex min-w-0 flex-col gap-1.5 border-b border-separator-border py-3 last:border-b-0",
		children: [
			/* @__PURE__ */ (0, J.jsxs)("header", {
				className: "flex items-baseline justify-between gap-3 text-body-2-regular text-text-primary",
				children: [/* @__PURE__ */ (0, J.jsx)("h3", {
					className: "min-w-0 break-words",
					children: r
				}), t == null ? e.online ? /* @__PURE__ */ (0, J.jsx)(v, { children: k("manage:stats.capacityNotFound") }) : /* @__PURE__ */ (0, J.jsx)(Wn, { online: !1 }) : /* @__PURE__ */ (0, J.jsxs)("b", {
					className: "whitespace-nowrap tabular-nums",
					children: [O(n), /* @__PURE__ */ (0, J.jsx)("span", {
						className: "ml-1.5 text-caption-1-regular text-text-secondary",
						children: oe(n, t)
					})]
				})]
			}),
			t == null ? null : /* @__PURE__ */ (0, J.jsx)(l, {
				meter: !0,
				label: k("manage:stats.volumeUsage", { volume: r }),
				value: Na(n, Math.max(t, 1)),
				max: Math.max(t, 1)
			}),
			/* @__PURE__ */ (0, J.jsxs)("p", {
				className: "flex justify-between gap-3 text-caption-1-regular text-text-secondary",
				children: [/* @__PURE__ */ (0, J.jsx)("span", {
					className: "min-w-0 break-words",
					children: e.root ?? k("manage:stats.notMapped")
				}), t == null ? null : /* @__PURE__ */ (0, J.jsx)("span", {
					className: "whitespace-nowrap tabular-nums",
					children: k("manage:stats.volumeFreeTotal", {
						free: O(e.free ?? 0),
						total: O(t)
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
	}) : /* @__PURE__ */ (0, J.jsx)(a, {
		icon: y,
		title: k("manage:stats.noStorageTitle"),
		actions: /* @__PURE__ */ (0, J.jsx)(i, {
			variant: "primary",
			href: ga,
			size: "small",
			children: k("manage:shared.addMedia")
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
	}) : /* @__PURE__ */ (0, J.jsx)(a, {
		icon: ie,
		title: k("manage:stats.noContentTagsTitle"),
		actions: /* @__PURE__ */ (0, J.jsx)(i, {
			variant: "secondary",
			href: r ? "/data-cleanup" : "/settings/library",
			size: "small",
			children: k(r ? "manage:shared.fillInMetadata" : "manage:shared.addMedia")
		}),
		children: wa
	});
}
function Ha({ rows: e, hasMedia: t }) {
	return e.length ? /* @__PURE__ */ (0, J.jsx)("div", {
		className: "flex flex-col gap-5",
		children: e.map((e) => {
			let t = Ce(e);
			return /* @__PURE__ */ (0, J.jsxs)("article", {
				className: "flex flex-wrap items-center gap-x-6 gap-y-2",
				children: [/* @__PURE__ */ (0, J.jsxs)("div", {
					className: "min-w-0 grow basis-64",
					children: [/* @__PURE__ */ (0, J.jsx)("h3", {
						className: "min-w-0 text-body-2-medium text-text-primary",
						children: /* @__PURE__ */ (0, J.jsx)("a", {
							href: ce(e),
							"data-middle-truncate": !0,
							className: "block max-w-full overflow-hidden whitespace-nowrap hover:underline",
							children: e.name
						})
					}), /* @__PURE__ */ (0, J.jsxs)("p", {
						className: "flex flex-wrap gap-3 text-caption-1-regular text-text-secondary",
						children: [e.creator ? /* @__PURE__ */ (0, J.jsx)("span", {
							className: "min-w-0 wrap-anywhere",
							children: e.creator
						}) : null, /* @__PURE__ */ (0, J.jsx)("span", { children: Se(e) })]
					})]
				}), /* @__PURE__ */ (0, J.jsxs)("div", {
					className: "min-w-0 basis-40",
					children: [/* @__PURE__ */ (0, J.jsx)(l, {
						meter: !0,
						label: k("manage:stats.watchedShare", { percent: t.toFixed(0) }),
						value: t
					}), /* @__PURE__ */ (0, J.jsx)("small", {
						className: "mt-1.5 block text-caption-1-regular text-text-secondary",
						children: k("manage:stats.watchedReached", {
							watched: t.toFixed(0),
							reached: pe(e).toFixed(0)
						})
					})]
				})]
			}, `${e.kind}:${e.id}`);
		})
	}) : /* @__PURE__ */ (0, J.jsx)(a, {
		icon: be,
		title: k("manage:stats.noWatchHistoryTitle"),
		actions: /* @__PURE__ */ (0, J.jsx)(i, {
			variant: "secondary",
			href: t ? "/" : "/settings/library",
			size: "small",
			children: k(t ? "manage:shared.browseCollection" : "manage:shared.addMedia")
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
				/* @__PURE__ */ (0, J.jsx)(l, {
					meter: !0,
					label: k("manage:stats.tagSourceCoverage", { source: e.k }),
					value: Na(e.assets, Math.max(t, 1)),
					max: Math.max(t, 1)
				}),
				/* @__PURE__ */ (0, J.jsx)("small", {
					className: "text-caption-1-regular text-text-secondary",
					children: k("manage:stats.tagsCount", { count: e.n })
				})
			]
		}, e.k))
	}) : /* @__PURE__ */ (0, J.jsx)(a, {
		icon: ie,
		title: k("manage:stats.noTagSourcesTitle"),
		actions: /* @__PURE__ */ (0, J.jsx)(i, {
			variant: "secondary",
			href: t ? "/data-cleanup" : "/settings/library",
			size: "small",
			children: k(t ? "manage:shared.fillInMetadata" : "manage:shared.addMedia")
		}),
		children: Ea
	});
}
function Wa({ id: e, label: n, figure: r, detail: i, icon: a, accent: o }) {
	return /* @__PURE__ */ (0, J.jsx)(t, {
		id: e,
		className: ve({
			interactive: !0,
			selectable: !0
		}),
		children: /* @__PURE__ */ (0, J.jsx)(_, {
			label: n,
			icon: a,
			accent: o,
			figure: r,
			footer: i
		})
	});
}
function Ga(i) {
	let a = xe({
		queryKey: p,
		queryFn: ({ signal: e }) => ee(e)
	}), o = a.data;
	if (!o) return /* @__PURE__ */ (0, J.jsx)(Gn, { children: a.isPending ? /* @__PURE__ */ (0, J.jsx)("div", {
		"data-skeleton": "",
		dangerouslySetInnerHTML: { __html: ye() }
	}) : /* @__PURE__ */ (0, J.jsx)(u, {
		titleKey: "manage:stats.loadFailedTitle",
		query: a
	}) });
	let s = o.consumption, c = o.storage_summary, l = o.by_loc.reduce((e, t) => e + t.videos, 0), g = o.by_loc.reduce((e, t) => e + t.bytes, 0), _ = ne(o.tag_cov) ? oe(o.tag_cov, o.attribution.videos) : k("manage:shared.notFound"), v = `${D(o.tag_cov)} / ${o.attribution.videos.toLocaleString()}`, S = l > 0 || o.top_tags.length > 0 || o.recent.length > 0 || o.tag_source.length > 0;
	return /* @__PURE__ */ (0, J.jsxs)(Gn, { children: [
		a.error ? /* @__PURE__ */ (0, J.jsx)(u, {
			titleKey: "manage:stats.loadFailedTitle",
			query: a
		}) : null,
		/* @__PURE__ */ (0, J.jsxs)(n, {
			defaultSelectedKey: "inventory",
			className: "flex flex-col gap-4",
			children: [
				/* @__PURE__ */ (0, J.jsxs)(r, {
					"aria-label": k("manage:stats.viewsLabel"),
					className: m,
					children: [
						/* @__PURE__ */ (0, J.jsx)(Wa, {
							id: "inventory",
							label: k("manage:statsSkeleton.collection"),
							icon: x,
							accent: 0,
							figure: l.toLocaleString(),
							detail: O(g)
						}),
						/* @__PURE__ */ (0, J.jsx)(Wa, {
							id: "viewing",
							label: k("manage:shared.watched"),
							icon: b,
							accent: 1,
							figure: D(s.played),
							detail: se(s.play_seconds)
						}),
						/* @__PURE__ */ (0, J.jsx)(Wa, {
							id: "coverage",
							label: k("manage:statsSkeleton.contentTags"),
							icon: ie,
							accent: 2,
							figure: _,
							detail: v
						}),
						/* @__PURE__ */ (0, J.jsx)(Wa, {
							id: "storage",
							label: k("manage:statsSkeleton.spaceUsed"),
							icon: y,
							accent: 3,
							figure: k("manage:stats.volumeCount", { count: c.online }),
							detail: c.measured ? k("manage:stats.usedSize", { size: O(c.used) }) : k("manage:stats.capacityNotFound")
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
							term: k("manage:stats.watchedTerm"),
							figure: D(s.played),
							unit: k("manage:stats.videosWithPlays", { count: s.played ?? 0 })
						}),
						children: /* @__PURE__ */ (0, J.jsxs)("div", {
							className: "inline-grid w-full gap-3 sm:grid-cols-2",
							children: [
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: k("manage:stats.watchedInCollection"),
									value: s.library_played
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: k("manage:stats.watchedOnline"),
									value: s.online_played
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: k("manage:stats.climaxCount"),
									value: s.o_total
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: k("manage:stats.skimmed"),
									value: s.skimmed
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: k("manage:shared.like"),
									value: s.liked
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: k("manage:stats.disliked"),
									value: s.dislike
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: k("manage:stats.seenIt"),
									value: s.seen
								}),
								/* @__PURE__ */ (0, J.jsx)(Q, {
									term: k("manage:managePages.trash"),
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
							term: k("manage:stats.contentTagCoverage"),
							figure: _,
							unit: v
						}),
						children: /* @__PURE__ */ (0, J.jsx)(Ra, { attribution: o.attribution })
					})
				}),
				/* @__PURE__ */ (0, J.jsx)(e, {
					id: "storage",
					children: /* @__PURE__ */ (0, J.jsx)(Fa, {
						headline: /* @__PURE__ */ (0, J.jsx)(Pa, {
							term: k("manage:statsSkeleton.spaceUsed"),
							figure: c.measured.toLocaleString(),
							unit: k("manage:stats.volumesMeasured", { count: c.measured })
						}),
						children: /* @__PURE__ */ (0, J.jsx)(Ba, {
							volumes: o.storage_volumes,
							...i
						})
					})
				})
			]
		}),
		S ? /* @__PURE__ */ (0, J.jsxs)(n, {
			defaultSelectedKey: "tags",
			className: `${w({ padding: "none" })} flex flex-col`,
			children: [
				/* @__PURE__ */ (0, J.jsx)("div", {
					className: "px-4 pt-3",
					children: /* @__PURE__ */ (0, J.jsxs)(h, {
						"aria-label": k("manage:stats.breakdownsLabel"),
						className: f,
						children: [
							/* @__PURE__ */ (0, J.jsx)(t, {
								id: "tags",
								className: d,
								children: k("manage:statsSkeleton.contentTags")
							}),
							/* @__PURE__ */ (0, J.jsx)(t, {
								id: "recent",
								className: d,
								children: k("manage:stats.recentlyWatched")
							}),
							/* @__PURE__ */ (0, J.jsx)(t, {
								id: "sources",
								className: d,
								children: k("manage:stats.tagSources")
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

//# debugId=0c3403af-d5bd-4201-b216-225ef5b6f0a5