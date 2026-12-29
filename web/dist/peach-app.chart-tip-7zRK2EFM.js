(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "7fd816d4-19f8-4c9c-85ae-794cfac4b06d", e._sentryDebugIdIdentifier = "sentry-dbid-7fd816d4-19f8-4c9c-85ae-794cfac4b06d");
	} catch {}
})();
import { MotionConfigContext as e, WithPromise as t, __commonJSMin as n, __exportAll as r, __toESM as i, asNumber as a, calcGeneratorVelocity as o, cancelFrame as s, cardClass as c, clsx as l, collectMotionValues as u, cx as d, frame as f, interpolate as p, isMotionValue as m, motion as h, motionValue as g, require_jsx_runtime as _, require_react as v, require_react_dom as y, require_with_selector as b, resolveStartTime as x, spring as S, time as C, useConstant as w, useIsomorphicLayoutEffect as T, useReducedMotion as E } from "./peach-app.js";
// node_modules/motion-dom/dist/es/utils/transform.mjs
function D(...e) {
	let t = !Array.isArray(e[0]), n = t ? 0 : -1, r = e[0 + n], i = e[1 + n], a = e[2 + n], o = e[3 + n], s = p(i, a, o);
	return t ? s(r) : s;
}
// node_modules/motion-dom/dist/es/animation/FollowAnimation.mjs
var O = /* @__PURE__ */ new Set(), k = ({ timestamp: e }) => {
	O.forEach((t) => t.tick(e));
}, A = class extends t {
	constructor(e) {
		super(), this.state = "idle", this.startTime = 0, this.currentTime = 0, this.started = !1, this.hasNextTarget = !1, this.nextTarget = 0, this.stop = () => {
			this.state !== "idle" && (this.teardown(), this.options.onStop?.());
		}, this.options = e, this.factory = e.type, this.generator = this.factory(e);
		let { driver: t } = e;
		t && (this.driver = t((e) => this.tick(e))), this.startTime = this.now(), this.state = "running", this.driver ? this.driver.start() : (O.size || f.update(k, !0), O.add(this));
	}
	setTarget(e, t) {
		this.nextTarget = e, this.nextVelocity = t, this.hasNextTarget = !0;
	}
	retarget(e, t) {
		let { options: n, generator: r } = this;
		n.keyframes = e, n.velocity = t, this.startTime = this.now(), this.currentTime = 0, r.retarget ? r.retarget(e, t) : this.generator = this.factory(n);
	}
	tick(e) {
		let { options: t, hasNextTarget: n } = this, { delay: r = 0, onUpdate: i, onPlay: a } = t;
		this.started || (this.startTime = x(this.startTime, e));
		let o = Math.round(e - this.startTime) - r, s = this.currentTime = Math.max(0, o), c = this.generator.next(s), l = o < 0 ? t.keyframes[0] : c.value;
		if (n) {
			this.hasNextTarget = !1;
			let { keyframes: e } = t;
			e[0] = l, e[1] = this.nextTarget, this.retarget(e, this.nextVelocity ?? this.getGeneratorVelocity());
		}
		(n || !this.started) && (this.started = !0, a?.()), this.state === "running" && (i?.(l), c.done && o >= 0 && !n && !this.hasNextTarget && this.state === "running" && (this.notifyFinished(), this.teardown(), this.state = "finished", t.onComplete?.()));
	}
	getGeneratorVelocity() {
		return o(this.generator, this.currentTime, this.options.velocity);
	}
	now() {
		return this.driver ? this.driver.now() : C.now();
	}
	teardown() {
		this.state = "idle", this.driver ? this.driver.stop() : (O.delete(this), O.size || s(k));
	}
};
// node_modules/motion-dom/dist/es/value/utils/follow.mjs
function j(e, t, n) {
	let r = e.get(), i = null, o, s = typeof r == "string" ? r.replace(/[\d.-]/g, "") : void 0, c = (e) => o(s ? e + s : e), l = () => e.events.animationStart?.notify(), u = () => {
		i &&= (i.stop(), null), e.animation = void 0;
	};
	if (e.attach((t, r) => {
		o = r;
		let s = a(t);
		if (i?.state === "running") {
			i.setTarget(s, n.velocity);
			return;
		}
		let d = a(e.get()), f = i ? i.getGeneratorVelocity() : e.getVelocity();
		if (u(), d === s) return;
		let p = i = new A({
			keyframes: [d, s],
			velocity: f,
			restDelta: .001,
			restSpeed: .01,
			...n,
			onUpdate: c,
			onPlay: l
		});
		e.animation = p, p.then(() => {
			i === p && (i = null, e.animation = void 0, e.events.animationComplete?.notify());
		});
	}, u), m(t)) {
		let r = n.skipInitialAnimation === !0, i = (t) => {
			r ? (r = !1, e.jump(M(t, s), !1)) : e.set(M(t, s));
		}, o = t.on("change", i), c = t.get();
		a(c) - a(e.get()) && i(c);
		let l = e.on("destroy", o);
		return () => {
			o(), l(), u();
		};
	}
	return u;
}
function M(e, t) {
	return t ? e + t : e;
}
// node_modules/motion-dom/dist/es/value/spring-value.mjs
function N(e, t, n) {
	return j(e, t, {
		...n,
		type: S
	});
}
// node_modules/framer-motion/dist/es/utils/use-motion-value-event.mjs
var P = /* @__PURE__ */ i(v(), 1);
function ee(e, t, n) {
	(0, P.useInsertionEffect)(() => e.on(t, n), [
		e,
		t,
		n
	]);
}
// node_modules/framer-motion/dist/es/value/use-motion-value.mjs
function te(t) {
	let n = w(() => g(t)), { isStatic: r } = (0, P.useContext)(e);
	if (r) {
		let [, e] = (0, P.useState)(t);
		(0, P.useEffect)(() => n.on("change", e), []);
	}
	return n;
}
// node_modules/framer-motion/dist/es/value/use-combine-values.mjs
function ne(e, t) {
	let n = te(t()), r = () => n.set(t());
	return r(), T(() => {
		let t = () => f.preRender(r, !1, !0), n = e.map((e) => e.on("change", t));
		return r(), () => {
			n.forEach((e) => e()), s(r);
		};
	}), n;
}
// node_modules/framer-motion/dist/es/value/use-computed.mjs
function re(e) {
	u.current = [], e();
	let t = ne(u.current, e);
	return u.current = void 0, t;
}
// node_modules/framer-motion/dist/es/value/use-follow-value.mjs
function ie(t, n, r) {
	let { isStatic: i } = (0, P.useContext)(e), a = () => m(t) ? t.get() : t;
	if (i) return re(a);
	let o = te(a());
	return (0, P.useInsertionEffect)(() => r(o, t, n), [o, JSON.stringify(n)]), o;
}
// node_modules/framer-motion/dist/es/value/use-spring.mjs
function ae(e, t = {}) {
	return ie(e, t, N);
}
// node_modules/framer-motion/dist/es/value/use-transform.mjs
function oe(e, t, n, r) {
	if (typeof e == "function") return re(e);
	if (n !== void 0 && !Array.isArray(n) && typeof t != "function") return ce(e, t, n, r);
	let i = typeof t == "function" ? t : D(t, n, r), a = Array.isArray(e) ? se(e, i) : se([e], ([e]) => i(e)), o = Array.isArray(e) ? void 0 : e.accelerate;
	if (o && !o.isTransformed && typeof t != "function" && Array.isArray(n) && r?.clamp !== !1 && !r?.mixer) {
		let e = r?.ease;
		a.accelerate = {
			...o,
			times: [
				0,
				...t,
				1
			],
			keyframes: [
				n[0],
				...n,
				n[n.length - 1]
			],
			isTransformed: !0,
			...e ? { ease: Array.isArray(e) ? [e[0], ...e] : e } : {}
		};
	}
	return a;
}
function se(e, t) {
	let n = w(() => []);
	return ne(e, () => {
		n.length = 0;
		let r = e.length;
		for (let t = 0; t < r; t++) n[t] = e[t].get();
		return t(n);
	});
}
function ce(e, t, n, r) {
	let i = w(() => Object.keys(n)), a = w(() => ({}));
	for (let o of i) a[o] = oe(e, t, n[o], r);
	return a;
}
// node_modules/recharts/es6/util/clsx.js
var le = /* @__PURE__ */ i(y());
function ue(e) {
	if (typeof e == "string" || typeof e == "number") return String(e);
	var t = "";
	if (Array.isArray(e)) {
		for (var n = e.length, r = 0; r < n; r++) if (e[r]) {
			var i = ue(e[r]);
			i && (t = t ? `${t} ${i}` : i);
		}
	} else if (typeof e == "object" && e) for (var a in e) e[a] && (t = t ? `${t} ${a}` : a);
	return t;
}
function F() {
	var e = "";
	for (var t of [...arguments]) if (t) {
		var n = ue(t);
		n && (e = e ? `${e} ${n}` : n);
	}
	return e;
}
// node_modules/recharts/es6/util/excludeEventProps.js
var de = /* @__PURE__ */ "dangerouslySetInnerHTML.onCopy.onCopyCapture.onCut.onCutCapture.onPaste.onPasteCapture.onCompositionEnd.onCompositionEndCapture.onCompositionStart.onCompositionStartCapture.onCompositionUpdate.onCompositionUpdateCapture.onFocus.onFocusCapture.onBlur.onBlurCapture.onChange.onChangeCapture.onBeforeInput.onBeforeInputCapture.onInput.onInputCapture.onReset.onResetCapture.onSubmit.onSubmitCapture.onInvalid.onInvalidCapture.onLoad.onLoadCapture.onError.onErrorCapture.onKeyDown.onKeyDownCapture.onKeyPress.onKeyPressCapture.onKeyUp.onKeyUpCapture.onAbort.onAbortCapture.onCanPlay.onCanPlayCapture.onCanPlayThrough.onCanPlayThroughCapture.onDurationChange.onDurationChangeCapture.onEmptied.onEmptiedCapture.onEncrypted.onEncryptedCapture.onEnded.onEndedCapture.onLoadedData.onLoadedDataCapture.onLoadedMetadata.onLoadedMetadataCapture.onLoadStart.onLoadStartCapture.onPause.onPauseCapture.onPlay.onPlayCapture.onPlaying.onPlayingCapture.onProgress.onProgressCapture.onRateChange.onRateChangeCapture.onSeeked.onSeekedCapture.onSeeking.onSeekingCapture.onStalled.onStalledCapture.onSuspend.onSuspendCapture.onTimeUpdate.onTimeUpdateCapture.onVolumeChange.onVolumeChangeCapture.onWaiting.onWaitingCapture.onAuxClick.onAuxClickCapture.onClick.onClickCapture.onContextMenu.onContextMenuCapture.onDoubleClick.onDoubleClickCapture.onDrag.onDragCapture.onDragEnd.onDragEndCapture.onDragEnter.onDragEnterCapture.onDragExit.onDragExitCapture.onDragLeave.onDragLeaveCapture.onDragOver.onDragOverCapture.onDragStart.onDragStartCapture.onDrop.onDropCapture.onMouseDown.onMouseDownCapture.onMouseEnter.onMouseLeave.onMouseMove.onMouseMoveCapture.onMouseOut.onMouseOutCapture.onMouseOver.onMouseOverCapture.onMouseUp.onMouseUpCapture.onSelect.onSelectCapture.onTouchCancel.onTouchCancelCapture.onTouchEnd.onTouchEndCapture.onTouchMove.onTouchMoveCapture.onTouchStart.onTouchStartCapture.onPointerDown.onPointerDownCapture.onPointerMove.onPointerMoveCapture.onPointerUp.onPointerUpCapture.onPointerCancel.onPointerCancelCapture.onPointerEnter.onPointerEnterCapture.onPointerLeave.onPointerLeaveCapture.onPointerOver.onPointerOverCapture.onPointerOut.onPointerOutCapture.onGotPointerCapture.onGotPointerCaptureCapture.onLostPointerCapture.onLostPointerCaptureCapture.onScroll.onScrollCapture.onWheel.onWheelCapture.onAnimationStart.onAnimationStartCapture.onAnimationEnd.onAnimationEndCapture.onAnimationIteration.onAnimationIterationCapture.onTransitionEnd.onTransitionEndCapture".split(".");
function fe(e) {
	return typeof e == "string" && de.includes(e);
}
// node_modules/recharts/es6/util/svgPropertiesNoEvents.js
var pe = /* @__PURE__ */ new Set(/* @__PURE__ */ "aria-activedescendant.aria-atomic.aria-autocomplete.aria-busy.aria-checked.aria-colcount.aria-colindex.aria-colspan.aria-controls.aria-current.aria-describedby.aria-details.aria-disabled.aria-errormessage.aria-expanded.aria-flowto.aria-haspopup.aria-hidden.aria-invalid.aria-keyshortcuts.aria-label.aria-labelledby.aria-level.aria-live.aria-modal.aria-multiline.aria-multiselectable.aria-orientation.aria-owns.aria-placeholder.aria-posinset.aria-pressed.aria-readonly.aria-relevant.aria-required.aria-roledescription.aria-rowcount.aria-rowindex.aria-rowspan.aria-selected.aria-setsize.aria-sort.aria-valuemax.aria-valuemin.aria-valuenow.aria-valuetext.className.color.height.id.lang.max.media.method.min.name.style.target.width.role.tabIndex.accentHeight.accumulate.additive.alignmentBaseline.allowReorder.alphabetic.amplitude.arabicForm.ascent.attributeName.attributeType.autoReverse.azimuth.baseFrequency.baselineShift.baseProfile.bbox.begin.bias.by.calcMode.capHeight.clip.clipPath.clipPathUnits.clipRule.colorInterpolation.colorInterpolationFilters.colorProfile.colorRendering.contentScriptType.contentStyleType.cursor.cx.cy.d.decelerate.descent.diffuseConstant.direction.display.divisor.dominantBaseline.dur.dx.dy.edgeMode.elevation.enableBackground.end.exponent.externalResourcesRequired.fill.fillOpacity.fillRule.filter.filterRes.filterUnits.floodColor.floodOpacity.focusable.fontFamily.fontSize.fontSizeAdjust.fontStretch.fontStyle.fontVariant.fontWeight.format.from.fx.fy.g1.g2.glyphName.glyphOrientationHorizontal.glyphOrientationVertical.glyphRef.gradientTransform.gradientUnits.hanging.horizAdvX.horizOriginX.href.ideographic.imageRendering.in2.in.intercept.k1.k2.k3.k4.k.kernelMatrix.kernelUnitLength.kerning.keyPoints.keySplines.keyTimes.lengthAdjust.letterSpacing.lightingColor.limitingConeAngle.local.markerEnd.markerHeight.markerMid.markerStart.markerUnits.markerWidth.mask.maskContentUnits.maskUnits.mathematical.mode.numOctaves.offset.opacity.operator.order.orient.orientation.origin.overflow.overlinePosition.overlineThickness.paintOrder.panose1.pathLength.patternContentUnits.patternTransform.patternUnits.pointerEvents.pointsAtX.pointsAtY.pointsAtZ.preserveAlpha.preserveAspectRatio.primitiveUnits.r.radius.refX.refY.renderingIntent.repeatCount.repeatDur.requiredExtensions.requiredFeatures.restart.result.rotate.rx.ry.seed.shapeRendering.slope.spacing.specularConstant.specularExponent.speed.spreadMethod.startOffset.stdDeviation.stemh.stemv.stitchTiles.stopColor.stopOpacity.strikethroughPosition.strikethroughThickness.string.stroke.strokeDasharray.strokeDashoffset.strokeLinecap.strokeLinejoin.strokeMiterlimit.strokeOpacity.strokeWidth.surfaceScale.systemLanguage.tableValues.targetX.targetY.textAnchor.textDecoration.textLength.textRendering.to.transform.u1.u2.underlinePosition.underlineThickness.unicode.unicodeBidi.unicodeRange.unitsPerEm.vAlphabetic.values.vectorEffect.version.vertAdvY.vertOriginX.vertOriginY.vHanging.vIdeographic.viewTarget.visibility.vMathematical.widths.wordSpacing.writingMode.x1.x2.x.xChannelSelector.xHeight.xlinkActuate.xlinkArcrole.xlinkHref.xlinkRole.xlinkShow.xlinkTitle.xlinkType.xmlBase.xmlLang.xmlns.xmlnsXlink.xmlSpace.y1.y2.y.yChannelSelector.z.zoomAndPan.ref.key.angle".split("."));
function me(e) {
	return typeof e == "string" && pe.has(e);
}
function he(e) {
	return typeof e == "string" && e.startsWith("data-");
}
function ge(e) {
	if (typeof e != "object" || !e) return {};
	var t = {};
	for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (me(n) || he(n)) && (t[n] = e[n]);
	return t;
}
function _e(e) {
	return e == null ? null : /*#__PURE__*/ (0, P.isValidElement)(e) && typeof e.props == "object" && e.props !== null ? ge(e.props) : typeof e == "object" && !Array.isArray(e) ? ge(e) : null;
}
// node_modules/recharts/es6/util/svgPropertiesAndEvents.js
function ve(e) {
	var t = {};
	for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (me(n) || he(n) || fe(n)) && (t[n] = e[n]);
	return t;
}
function ye(e) {
	return e == null ? null : /*#__PURE__*/ (0, P.isValidElement)(e) ? ve(e.props) : typeof e == "object" && !Array.isArray(e) ? ve(e) : null;
}
// node_modules/recharts/es6/container/Surface.js
var be = [
	"children",
	"width",
	"height",
	"viewBox",
	"className",
	"style",
	"title",
	"desc"
];
function xe() {
	return xe = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, xe.apply(null, arguments);
}
function Se(e, t) {
	if (e == null) return {};
	var n, r, i = Ce(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Ce(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var we = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n = e.children, r = e.width, i = e.height, a = e.viewBox, o = e.className, s = e.style, c = e.title, l = e.desc, u = Se(e, be), d = a || {
		width: r,
		height: i,
		x: 0,
		y: 0
	}, f = F("recharts-surface", o);
	return /*#__PURE__*/ P.createElement("svg", xe({}, ve(u), {
		className: f,
		width: r,
		height: i,
		style: s,
		viewBox: `${d.x} ${d.y} ${d.width} ${d.height}`,
		ref: t
	}), /*#__PURE__*/ P.createElement("title", null, c), /*#__PURE__*/ P.createElement("desc", null, l), n);
}), Te = b(), Ee = ["children", "className"];
function De() {
	return De = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, De.apply(null, arguments);
}
function Oe(e, t) {
	if (e == null) return {};
	var n, r, i = ke(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function ke(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Ae = /*#__PURE__*/ P.forwardRef((e, t) => {
	var n = e.children, r = e.className, i = Oe(e, Ee), a = F("recharts-layer", r);
	return /*#__PURE__*/ P.createElement("g", De({ className: a }, ve(i), { ref: t }), n);
});
// node_modules/es-toolkit/dist/_internal/isUnsafeProperty.mjs
function je(e) {
	return e === "__proto__";
}
// node_modules/es-toolkit/dist/compat/_internal/isDeepKey.mjs
var Me = /\.|(\[(?:[^[\]]*|(["'])(?:(?!\2)[^\\]|\\.)*?\2)\])/;
function Ne(e) {
	switch (typeof e) {
		case "number":
		case "symbol": return !1;
		case "string": return e === "" || e.startsWith(".") || e.endsWith(".") ? !1 : Me.test(e);
		default: return !1;
	}
}
// node_modules/es-toolkit/dist/compat/_internal/toKey.mjs
function Pe(e) {
	return typeof e == "string" || typeof e == "symbol" ? e : Object.is(e?.valueOf?.(), -0) ? "-0" : String(e);
}
// node_modules/es-toolkit/dist/compat/predicate/isSymbol.mjs
function Fe(e) {
	return typeof e == "symbol" || e instanceof Symbol;
}
// node_modules/es-toolkit/dist/compat/util/toString.mjs
function Ie(e) {
	return e == null ? "" : Le(e);
}
function Le(e) {
	if (typeof e == "string") return e;
	if (Array.isArray(e)) return e.map(Le).join(",");
	if (Fe(e)) return e.toString();
	let t = e + "";
	return t === "0" && Object.is(Number(e), -0) ? "-0" : t;
}
// node_modules/es-toolkit/dist/compat/util/toPath.mjs
function Re(e) {
	if (Array.isArray(e)) return e.map(Pe);
	if (typeof e == "symbol") return [e];
	e = Ie(e);
	let t = [], n = e.length;
	if (n === 0) return t;
	let r = 0, i = "", a = "", o = !1, s = !1, c = /^-?\d+(?:\.\d+)?$/;
	for (e.charCodeAt(0) === 46 && t.push(""); r < n;) {
		let l = e[r];
		if (a) l === "\\" && r + 1 < n ? (r++, i += e[r]) : l === a ? a = "" : i += l;
		else if (o) {
			if (l === "\"" || l === "'") a = l, s = !0;
			else if (l === "]") {
				if (o = !1, !s && i.includes(".") && !c.test(i)) {
					let e = i.split(".");
					for (let n = 0; n < e.length; n++) e[n] !== "" && t.push(e[n]);
				} else t.push(i);
				i = "";
			} else i += l;
		} else if (l === "[") o = !0, s = !1, i &&= (t.push(i), "");
		else if (l === ".") {
			i &&= (t.push(i), "");
			let n = e[r + 1];
			(n === void 0 || n === ".") && t.push("");
		} else i += l;
		r++;
	}
	return i && t.push(i), t;
}
// node_modules/es-toolkit/dist/compat/object/get.mjs
function ze(e, t, n) {
	if (e == null) return n;
	switch (typeof t) {
		case "string": {
			if (je(t)) return n;
			let r = e[t];
			return r === void 0 ? Ne(t) && !Object.hasOwn(e, t) ? ze(e, Re(t), n) : n : r;
		}
		case "number":
		case "symbol": {
			typeof t == "number" && (t = Pe(t));
			let r = e[t];
			return r === void 0 ? n : r;
		}
		default: {
			if (Array.isArray(t)) return Be(e, t, n);
			if (t = Object.is(t?.valueOf(), -0) ? "-0" : String(t), je(t)) return n;
			let r = e[t];
			return r === void 0 ? n : r;
		}
	}
}
function Be(e, t, n) {
	if (t.length === 0) return n;
	let r = e;
	for (let e = 0; e < t.length; e++) {
		if (r == null || je(t[e])) return n;
		r = r[t[e]];
	}
	return r === void 0 ? n : r;
}
// node_modules/recharts/es6/util/round.js
var Ve = 4;
function He(e) {
	var t = 10 ** (arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Ve), n = Math.round(e * t) / t;
	return Object.is(n, -0) ? 0 : n;
}
function Ue(e) {
	var t = [...arguments].slice(1);
	return e.reduce((e, n, r) => {
		var i = t[r - 1];
		return typeof i == "string" ? e + i + n : i === void 0 ? e + n : e + He(i) + n;
	}, "");
}
// node_modules/recharts/es6/util/DataUtils.js
var We = (e) => e === 0 ? 0 : e > 0 ? 1 : -1, Ge = (e) => typeof e == "number" && e != +e, Ke = (e) => typeof e == "string" && e.length > 1 && e.indexOf("%") === e.length - 1, I = (e) => (typeof e == "number" || e instanceof Number) && !Ge(e), qe = (e) => I(e) || typeof e == "string", Je = 0, Ye = (e) => {
	var t = ++Je;
	return `${e || ""}${t}`;
}, Xe = function(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0, r = arguments.length > 3 && arguments[3] !== void 0 && arguments[3];
	if (!I(e) && typeof e != "string") return n;
	var i;
	if (Ke(e)) {
		if (t == null) return n;
		var a = e.indexOf("%");
		i = t * parseFloat(e.slice(0, a)) / 100;
	} else i = +e;
	return Ge(i) && (i = n), r && t != null && i > t && (i = t), i;
}, Ze = (e) => {
	if (!Array.isArray(e)) return !1;
	for (var t = e.length, n = /* @__PURE__ */ new Set(), r = 0; r < t; r++) {
		var i = String(e[r]);
		if (n.has(i)) return !0;
		n.add(i);
	}
	return !1;
};
function L(e, t, n) {
	return I(e) && I(t) ? He(e + n * (t - e)) : t;
}
function Qe(e, t, n) {
	if (e && e.length) return e.find((e) => e && (typeof t == "function" ? t(e) : ze(e, t)) === n);
}
var R = (e) => e == null, $e = (e) => R(e) ? e : `${e.charAt(0).toUpperCase()}${e.slice(1)}`;
function et(e) {
	return e != null;
}
function tt() {}
// node_modules/recharts/es6/cartesian/cartesianViewBoxToTrapezoid.js
function nt(e) {
	if (e) return {
		x: e.x,
		y: e.y,
		upperWidth: "upperWidth" in e ? e.upperWidth : e.width,
		lowerWidth: "lowerWidth" in e ? e.lowerWidth : e.width,
		width: e.width,
		height: e.height
	};
}
// node_modules/recharts/es6/cartesian/getCartesianPosition.js
function rt(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function it(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? rt(Object(n), !0).forEach(function(t) {
			at(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : rt(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function at(e, t, n) {
	return (t = ot(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function ot(e) {
	var t = st(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function st(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var ct = (e) => {
	var t = e.viewBox, n = e.position, r = e.offset, i = r === void 0 ? 0 : r, a = e.parentViewBox, o = e.clamp, s = nt(t), c = s.x, l = s.y, u = s.height, d = s.upperWidth, f = s.lowerWidth, p = c, m = c + (d - f) / 2, h = (p + m) / 2, g = (d + f) / 2, _ = p + d / 2, v = u >= 0 ? 1 : -1, y = v * i, b = v > 0 ? "end" : "start", x = v > 0 ? "start" : "end", S = d >= 0 ? 1 : -1, C = S * i, w = S > 0 ? "end" : "start", T = S > 0 ? "start" : "end", E = a;
	if (n === "top") {
		var D = {
			x: p + d / 2,
			y: l - y,
			horizontalAnchor: "middle",
			verticalAnchor: b
		};
		return o && E && (D.height = Math.max(l - E.y, 0), D.width = d), D;
	}
	if (n === "bottom") {
		var O = {
			x: m + f / 2,
			y: l + u + y,
			horizontalAnchor: "middle",
			verticalAnchor: x
		};
		return o && E && (O.height = Math.max(E.y + E.height - (l + u), 0), O.width = f), O;
	}
	if (n === "left") {
		var k = {
			x: h - C,
			y: l + u / 2,
			horizontalAnchor: w,
			verticalAnchor: "middle"
		};
		return o && E && (k.width = Math.max(k.x - E.x, 0), k.height = u), k;
	}
	if (n === "right") {
		var A = {
			x: h + g + C,
			y: l + u / 2,
			horizontalAnchor: T,
			verticalAnchor: "middle"
		};
		return o && E && (A.width = Math.max(E.x + E.width - A.x, 0), A.height = u), A;
	}
	var j = o && E ? {
		width: g,
		height: u
	} : {};
	return n === "insideLeft" ? it({
		x: h + C,
		y: l + u / 2,
		horizontalAnchor: T,
		verticalAnchor: "middle"
	}, j) : n === "insideRight" ? it({
		x: h + g - C,
		y: l + u / 2,
		horizontalAnchor: w,
		verticalAnchor: "middle"
	}, j) : n === "insideTop" ? it({
		x: p + d / 2,
		y: l + y,
		horizontalAnchor: "middle",
		verticalAnchor: x
	}, j) : n === "insideBottom" ? it({
		x: m + f / 2,
		y: l + u - y,
		horizontalAnchor: "middle",
		verticalAnchor: b
	}, j) : n === "insideTopLeft" ? it({
		x: p + C,
		y: l + y,
		horizontalAnchor: T,
		verticalAnchor: x
	}, j) : n === "insideTopRight" ? it({
		x: p + d - C,
		y: l + y,
		horizontalAnchor: w,
		verticalAnchor: x
	}, j) : n === "insideBottomLeft" ? it({
		x: m + C,
		y: l + u - y,
		horizontalAnchor: T,
		verticalAnchor: b
	}, j) : n === "insideBottomRight" ? it({
		x: m + f - C,
		y: l + u - y,
		horizontalAnchor: w,
		verticalAnchor: b
	}, j) : n && typeof n == "object" && (I(n.x) || Ke(n.x)) && (I(n.y) || Ke(n.y)) ? it({
		x: c + Xe(n.x, g),
		y: l + Xe(n.y, u),
		horizontalAnchor: "end",
		verticalAnchor: "end"
	}, j) : it({
		x: _,
		y: l + u / 2,
		horizontalAnchor: "middle",
		verticalAnchor: "middle"
	}, j);
}, lt = [
	"top",
	"left",
	"right",
	"bottom"
];
function ut(e) {
	return e == null ? !1 : typeof e == "object" || lt.some((t) => t === e);
}
// node_modules/recharts/es6/context/legendPortalContext.js
var dt = /*#__PURE__*/ (0, P.createContext)(null), ft = () => (0, P.useContext)(dt), pt = Math.PI, mt = 2 * pt, ht = 1e-6, gt = mt - ht;
function _t(e) {
	this._ += e[0];
	for (let t = 1, n = e.length; t < n; ++t) this._ += arguments[t] + e[t];
}
function vt(e) {
	let t = Math.floor(e);
	if (!(t >= 0)) throw Error(`invalid digits: ${e}`);
	if (t > 15) return _t;
	let n = 10 ** t;
	return function(e) {
		this._ += e[0];
		for (let t = 1, r = e.length; t < r; ++t) this._ += Math.round(arguments[t] * n) / n + e[t];
	};
}
function yt(e, t, n, r) {
	return e === n && t === r;
}
function bt(e) {
	let t = Math.floor(e);
	if (!(t <= 15)) return yt;
	let n = 10 ** t, r = function(e) {
		return Math.round(e * n);
	};
	return function(e, t, n, i) {
		return r(e) === r(n) && r(t) === r(i);
	};
}
var xt = class {
	constructor(e) {
		this._x0 = this._y0 = this._x1 = this._y1 = null, this._ = "", this._append = e == null ? _t : vt(e), this._equal = e == null ? yt : bt(e);
	}
	moveTo(e, t) {
		this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}`;
	}
	closePath() {
		this._x1 !== null && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`);
	}
	lineTo(e, t) {
		this._append`L${this._x1 = +e},${this._y1 = +t}`;
	}
	quadraticCurveTo(e, t, n, r) {
		this._append`Q${+e},${+t},${this._x1 = +n},${this._y1 = +r}`;
	}
	bezierCurveTo(e, t, n, r, i, a) {
		this._append`C${+e},${+t},${+n},${+r},${this._x1 = +i},${this._y1 = +a}`;
	}
	arcTo(e, t, n, r, i) {
		if (e = +e, t = +t, n = +n, r = +r, i = +i, i < 0) throw Error(`negative radius: ${i}`);
		let a = this._x1, o = this._y1, s = n - e, c = r - t, l = a - e, u = o - t, d = l * l + u * u;
		if (this._x1 === null) this._append`M${this._x1 = e},${this._y1 = t}`;
		else if (d > ht) {
			if (!(Math.abs(u * s - c * l) > ht) || !i) this._append`L${this._x1 = e},${this._y1 = t}`;
			else {
				let f = n - a, p = r - o, m = s * s + c * c, h = f * f + p * p, g = Math.sqrt(m), _ = Math.sqrt(d), v = i * Math.tan((pt - Math.acos((m + d - h) / (2 * g * _))) / 2), y = v / _, b = v / g;
				Math.abs(y - 1) > ht && this._append`L${e + y * l},${t + y * u}`, this._append`A${i},${i},0,0,${+(u * f > l * p)},${this._x1 = e + b * s},${this._y1 = t + b * c}`;
			}
		}
	}
	arc(e, t, n, r, i, a) {
		if (e = +e, t = +t, n = +n, a = !!a, n < 0) throw Error(`negative radius: ${n}`);
		let o = n * Math.cos(r), s = n * Math.sin(r), c = e + o, l = t + s, u = 1 ^ a, d = a ? r - i : i - r;
		if (this._x1 === null ? this._append`M${c},${l}` : (Math.abs(this._x1 - c) > ht || Math.abs(this._y1 - l) > ht) && this._append`L${c},${l}`, n) {
			if (d < 0 && (d = d % mt + mt), d > gt) this._append`A${n},${n},0,1,${u},${e - o},${t - s}A${n},${n},0,1,${u},${this._x1 = c},${this._y1 = l}`;
			else if (d > ht) {
				let a = e + n * Math.cos(i), o = t + n * Math.sin(i);
				if (d >= pt && this._equal(c, l, a, o)) {
					d /= 2;
					let i = r + d;
					this._append`A${n},${n},0,${+(d >= pt)},${u},${e + n * Math.cos(i)},${t + n * Math.sin(i)}`;
				}
				this._append`A${n},${n},0,${+(d >= pt)},${u},${this._x1 = a},${this._y1 = o}`;
			}
		}
	}
	rect(e, t, n, r) {
		this._append`M${this._x0 = this._x1 = +e},${this._y0 = this._y1 = +t}h${n = +n}v${+r}h${-n}Z`;
	}
	toString() {
		return this._;
	}
};
xt.prototype;
// node_modules/victory-vendor/node_modules/d3-shape/dist/d3-shape.mjs
function z(e) {
	return function() {
		return e;
	};
}
var St = Math.cos, Ct = Math.sin, wt = Math.sqrt, Tt = 1e-12, Et = Math.PI;
Et / 2;
var Dt = 2 * Et;
function Ot(e) {
	let t = 3;
	return e.digits = function(n) {
		if (!arguments.length) return t;
		if (n == null) t = null;
		else {
			let e = Math.floor(n);
			if (!(e >= 0)) throw RangeError(`invalid digits: ${n}`);
			t = e;
		}
		return e;
	}, () => new xt(t);
}
Array.prototype.slice;
function kt(e) {
	return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function At(e) {
	this._context = e;
}
At.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1: this._point = 2;
			default: this._context.lineTo(e, t);
		}
	}
};
function jt(e) {
	return new At(e);
}
function Mt(e) {
	return e[0];
}
function Nt(e) {
	return e[1];
}
function Pt(e, t) {
	var n = z(!0), r = null, i = jt, a = null, o = Ot(s);
	e = typeof e == "function" ? e : e === void 0 ? Mt : z(e), t = typeof t == "function" ? t : t === void 0 ? Nt : z(t);
	function s(s) {
		var c, l = (s = kt(s)).length, u, d = !1, f;
		for (r ?? (a = i(f = o())), c = 0; c <= l; ++c) !(c < l && n(u = s[c], c, s)) === d && ((d = !d) ? a.lineStart() : a.lineEnd()), d && a.point(+e(u, c, s), +t(u, c, s));
		if (f) return a = null, f + "" || null;
	}
	return s.x = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : z(+t), s) : e;
	}, s.y = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : z(+e), s) : t;
	}, s.defined = function(e) {
		return arguments.length ? (n = typeof e == "function" ? e : z(!!e), s) : n;
	}, s.curve = function(e) {
		return arguments.length ? (i = e, r != null && (a = i(r)), s) : i;
	}, s.context = function(e) {
		return arguments.length ? (e == null ? r = a = null : a = i(r = e), s) : r;
	}, s;
}
function Ft(e, t, n) {
	var r = null, i = z(!0), a = null, o = jt, s = null, c = Ot(l);
	e = typeof e == "function" ? e : e === void 0 ? Mt : z(+e), t = typeof t == "function" ? t : z(t === void 0 ? 0 : +t), n = typeof n == "function" ? n : n === void 0 ? Nt : z(+n);
	function l(l) {
		var u, d, f, p = (l = kt(l)).length, m, h = !1, g, _ = Array(p), v = Array(p);
		for (a ?? (s = o(g = c())), u = 0; u <= p; ++u) {
			if (!(u < p && i(m = l[u], u, l)) === h) {
				if (h = !h) d = u, s.areaStart(), s.lineStart();
				else {
					for (s.lineEnd(), s.lineStart(), f = u - 1; f >= d; --f) s.point(_[f], v[f]);
					s.lineEnd(), s.areaEnd();
				}
			}
			h && (_[u] = +e(m, u, l), v[u] = +t(m, u, l), s.point(r ? +r(m, u, l) : _[u], n ? +n(m, u, l) : v[u]));
		}
		if (g) return s = null, g + "" || null;
	}
	function u() {
		return Pt().defined(i).curve(o).context(a);
	}
	return l.x = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : z(+t), r = null, l) : e;
	}, l.x0 = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : z(+t), l) : e;
	}, l.x1 = function(e) {
		return arguments.length ? (r = e == null ? null : typeof e == "function" ? e : z(+e), l) : r;
	}, l.y = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : z(+e), n = null, l) : t;
	}, l.y0 = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : z(+e), l) : t;
	}, l.y1 = function(e) {
		return arguments.length ? (n = e == null ? null : typeof e == "function" ? e : z(+e), l) : n;
	}, l.lineX0 = l.lineY0 = function() {
		return u().x(e).y(t);
	}, l.lineY1 = function() {
		return u().x(e).y(n);
	}, l.lineX1 = function() {
		return u().x(r).y(t);
	}, l.defined = function(e) {
		return arguments.length ? (i = typeof e == "function" ? e : z(!!e), l) : i;
	}, l.curve = function(e) {
		return arguments.length ? (o = e, a != null && (s = o(a)), l) : o;
	}, l.context = function(e) {
		return arguments.length ? (e == null ? a = s = null : s = o(a = e), l) : a;
	}, l;
}
Lt(jt);
function It(e) {
	this._curve = e;
}
It.prototype = {
	areaStart: function() {
		this._curve.areaStart();
	},
	areaEnd: function() {
		this._curve.areaEnd();
	},
	lineStart: function() {
		this._curve.lineStart();
	},
	lineEnd: function() {
		this._curve.lineEnd();
	},
	point: function(e, t) {
		this._curve.point(t * Math.sin(e), t * -Math.cos(e));
	}
};
function Lt(e) {
	function t(t) {
		return new It(e(t));
	}
	return t._curve = e, t;
}
var Rt = class {
	constructor(e, t) {
		this._context = e, this._x = t;
	}
	areaStart() {
		this._line = 0;
	}
	areaEnd() {
		this._line = NaN;
	}
	lineStart() {
		this._point = 0;
	}
	lineEnd() {
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	}
	point(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1: this._point = 2;
			default: this._x ? this._context.bezierCurveTo(this._x0 = (this._x0 + e) / 2, this._y0, this._x0, t, e, t) : this._context.bezierCurveTo(this._x0, this._y0 = (this._y0 + t) / 2, e, this._y0, e, t);
		}
		this._x0 = e, this._y0 = t;
	}
};
function zt(e) {
	return new Rt(e, !0);
}
function Bt(e) {
	return new Rt(e, !1);
}
wt(3);
var Vt = { draw(e, t) {
	let n = wt(t / Et);
	e.moveTo(n, 0), e.arc(0, 0, n, 0, Dt);
} }, Ht = { draw(e, t) {
	let n = wt(t / 5) / 2;
	e.moveTo(-3 * n, -n), e.lineTo(-n, -n), e.lineTo(-n, -3 * n), e.lineTo(n, -3 * n), e.lineTo(n, -n), e.lineTo(3 * n, -n), e.lineTo(3 * n, n), e.lineTo(n, n), e.lineTo(n, 3 * n), e.lineTo(-n, 3 * n), e.lineTo(-n, n), e.lineTo(-3 * n, n), e.closePath();
} }, Ut = wt(1 / 3), Wt = Ut * 2, Gt = { draw(e, t) {
	let n = wt(t / Wt), r = n * Ut;
	e.moveTo(0, -n), e.lineTo(r, 0), e.lineTo(0, n), e.lineTo(-r, 0), e.closePath();
} }, Kt = { draw(e, t) {
	let n = wt(t), r = -n / 2;
	e.rect(r, r, n, n);
} }, qt = .8908130915292852, Jt = Ct(Et / 10) / Ct(7 * Et / 10), Yt = Ct(Dt / 10) * Jt, Xt = -St(Dt / 10) * Jt, Zt = { draw(e, t) {
	let n = wt(t * qt), r = Yt * n, i = Xt * n;
	e.moveTo(0, -n), e.lineTo(r, i);
	for (let t = 1; t < 5; ++t) {
		let a = Dt * t / 5, o = St(a), s = Ct(a);
		e.lineTo(s * n, -o * n), e.lineTo(o * r - s * i, s * r + o * i);
	}
	e.closePath();
} }, Qt = wt(3), $t = { draw(e, t) {
	let n = -wt(t / (Qt * 3));
	e.moveTo(0, n * 2), e.lineTo(-Qt * n, -n), e.lineTo(Qt * n, -n), e.closePath();
} };
wt(3);
var en = -.5, tn = wt(3) / 2, nn = 1 / wt(12), rn = (nn / 2 + 1) * 3, an = { draw(e, t) {
	let n = wt(t / rn), r = n / 2, i = n * nn, a = r, o = n * nn + n, s = -a, c = o;
	e.moveTo(r, i), e.lineTo(a, o), e.lineTo(s, c), e.lineTo(en * r - tn * i, tn * r + en * i), e.lineTo(en * a - tn * o, tn * a + en * o), e.lineTo(en * s - tn * c, tn * s + en * c), e.lineTo(en * r + tn * i, en * i - tn * r), e.lineTo(en * a + tn * o, en * o - tn * a), e.lineTo(en * s + tn * c, en * c - tn * s), e.closePath();
} };
function on(e, t) {
	let n = null, r = Ot(i);
	e = typeof e == "function" ? e : z(e || Vt), t = typeof t == "function" ? t : z(t === void 0 ? 64 : +t);
	function i() {
		let i;
		if (n ||= i = r(), e.apply(this, arguments).draw(n, +t.apply(this, arguments)), i) return n = null, i + "" || null;
	}
	return i.type = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : z(t), i) : e;
	}, i.size = function(e) {
		return arguments.length ? (t = typeof e == "function" ? e : z(+e), i) : t;
	}, i.context = function(e) {
		return arguments.length ? (n = e ?? null, i) : n;
	}, i;
}
function sn() {}
function cn(e, t, n) {
	e._context.bezierCurveTo((2 * e._x0 + e._x1) / 3, (2 * e._y0 + e._y1) / 3, (e._x0 + 2 * e._x1) / 3, (e._y0 + 2 * e._y1) / 3, (e._x0 + 4 * e._x1 + t) / 6, (e._y0 + 4 * e._y1 + n) / 6);
}
function ln(e) {
	this._context = e;
}
ln.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 3: cn(this, this._x1, this._y1);
			case 2: this._context.lineTo(this._x1, this._y1);
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1:
				this._point = 2;
				break;
			case 2: this._point = 3, this._context.lineTo((5 * this._x0 + this._x1) / 6, (5 * this._y0 + this._y1) / 6);
			default: cn(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function un(e) {
	return new ln(e);
}
function dn(e) {
	this._context = e;
}
dn.prototype = {
	areaStart: sn,
	areaEnd: sn,
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 1:
				this._context.moveTo(this._x2, this._y2), this._context.closePath();
				break;
			case 2:
				this._context.moveTo((this._x2 + 2 * this._x3) / 3, (this._y2 + 2 * this._y3) / 3), this._context.lineTo((this._x3 + 2 * this._x2) / 3, (this._y3 + 2 * this._y2) / 3), this._context.closePath();
				break;
			case 3: this.point(this._x2, this._y2), this.point(this._x3, this._y3), this.point(this._x4, this._y4);
		}
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._x2 = e, this._y2 = t;
				break;
			case 1:
				this._point = 2, this._x3 = e, this._y3 = t;
				break;
			case 2:
				this._point = 3, this._x4 = e, this._y4 = t, this._context.moveTo((this._x0 + 4 * this._x1 + e) / 6, (this._y0 + 4 * this._y1 + t) / 6);
				break;
			default: cn(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function fn(e) {
	return new dn(e);
}
function pn(e) {
	this._context = e;
}
pn.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._y0 = this._y1 = NaN, this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1;
				break;
			case 1:
				this._point = 2;
				break;
			case 2:
				this._point = 3;
				var n = (this._x0 + 4 * this._x1 + e) / 6, r = (this._y0 + 4 * this._y1 + t) / 6;
				this._line ? this._context.lineTo(n, r) : this._context.moveTo(n, r);
				break;
			case 3: this._point = 4;
			default: cn(this, e, t);
		}
		this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t;
	}
};
function mn(e) {
	return new pn(e);
}
function hn(e, t) {
	this._basis = new ln(e), this._beta = t;
}
hn.prototype = {
	lineStart: function() {
		this._x = [], this._y = [], this._basis.lineStart();
	},
	lineEnd: function() {
		var e = this._x, t = this._y, n = e.length - 1;
		if (n > 0) for (var r = e[0], i = t[0], a = e[n] - r, o = t[n] - i, s = -1, c; ++s <= n;) c = s / n, this._basis.point(this._beta * e[s] + (1 - this._beta) * (r + c * a), this._beta * t[s] + (1 - this._beta) * (i + c * o));
		this._x = this._y = null, this._basis.lineEnd();
	},
	point: function(e, t) {
		this._x.push(+e), this._y.push(+t);
	}
}, (function e(t) {
	function n(e) {
		return t === 1 ? new ln(e) : new hn(e, t);
	}
	return n.beta = function(t) {
		return e(+t);
	}, n;
})(.85);
function gn(e, t, n) {
	e._context.bezierCurveTo(e._x1 + e._k * (e._x2 - e._x0), e._y1 + e._k * (e._y2 - e._y0), e._x2 + e._k * (e._x1 - t), e._y2 + e._k * (e._y1 - n), e._x2, e._y2);
}
function _n(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
_n.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 2:
				this._context.lineTo(this._x2, this._y2);
				break;
			case 3: gn(this, this._x1, this._y1);
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1:
				this._point = 2, this._x1 = e, this._y1 = t;
				break;
			case 2: this._point = 3;
			default: gn(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
}, (function e(t) {
	function n(e) {
		return new _n(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
function vn(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
vn.prototype = {
	areaStart: sn,
	areaEnd: sn,
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 1:
				this._context.moveTo(this._x3, this._y3), this._context.closePath();
				break;
			case 2:
				this._context.lineTo(this._x3, this._y3), this._context.closePath();
				break;
			case 3: this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
		}
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._x3 = e, this._y3 = t;
				break;
			case 1:
				this._point = 2, this._context.moveTo(this._x4 = e, this._y4 = t);
				break;
			case 2:
				this._point = 3, this._x5 = e, this._y5 = t;
				break;
			default: gn(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
}, (function e(t) {
	function n(e) {
		return new vn(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
function yn(e, t) {
	this._context = e, this._k = (1 - t) / 6;
}
yn.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1;
				break;
			case 1:
				this._point = 2;
				break;
			case 2:
				this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
				break;
			case 3: this._point = 4;
			default: gn(this, e, t);
		}
		this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
}, (function e(t) {
	function n(e) {
		return new yn(e, t);
	}
	return n.tension = function(t) {
		return e(+t);
	}, n;
})(0);
function bn(e, t, n) {
	var r = e._x1, i = e._y1, a = e._x2, o = e._y2;
	if (e._l01_a > Tt) {
		var s = 2 * e._l01_2a + 3 * e._l01_a * e._l12_a + e._l12_2a, c = 3 * e._l01_a * (e._l01_a + e._l12_a);
		r = (r * s - e._x0 * e._l12_2a + e._x2 * e._l01_2a) / c, i = (i * s - e._y0 * e._l12_2a + e._y2 * e._l01_2a) / c;
	}
	if (e._l23_a > Tt) {
		var l = 2 * e._l23_2a + 3 * e._l23_a * e._l12_a + e._l12_2a, u = 3 * e._l23_a * (e._l23_a + e._l12_a);
		a = (a * l + e._x1 * e._l23_2a - t * e._l12_2a) / u, o = (o * l + e._y1 * e._l23_2a - n * e._l12_2a) / u;
	}
	e._context.bezierCurveTo(r, i, a, o, e._x2, e._y2);
}
function xn(e, t) {
	this._context = e, this._alpha = t;
}
xn.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 2:
				this._context.lineTo(this._x2, this._y2);
				break;
			case 3: this.point(this._x2, this._y2);
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		if (e = +e, t = +t, this._point) {
			var n = this._x2 - e, r = this._y2 - t;
			this._l23_a = Math.sqrt(this._l23_2a = (n * n + r * r) ** +this._alpha);
		}
		switch (this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1:
				this._point = 2;
				break;
			case 2: this._point = 3;
			default: bn(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
}, (function e(t) {
	function n(e) {
		return t ? new xn(e, t) : new _n(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
function Sn(e, t) {
	this._context = e, this._alpha = t;
}
Sn.prototype = {
	areaStart: sn,
	areaEnd: sn,
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._x3 = this._x4 = this._x5 = this._y0 = this._y1 = this._y2 = this._y3 = this._y4 = this._y5 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 1:
				this._context.moveTo(this._x3, this._y3), this._context.closePath();
				break;
			case 2:
				this._context.lineTo(this._x3, this._y3), this._context.closePath();
				break;
			case 3: this.point(this._x3, this._y3), this.point(this._x4, this._y4), this.point(this._x5, this._y5);
		}
	},
	point: function(e, t) {
		if (e = +e, t = +t, this._point) {
			var n = this._x2 - e, r = this._y2 - t;
			this._l23_a = Math.sqrt(this._l23_2a = (n * n + r * r) ** +this._alpha);
		}
		switch (this._point) {
			case 0:
				this._point = 1, this._x3 = e, this._y3 = t;
				break;
			case 1:
				this._point = 2, this._context.moveTo(this._x4 = e, this._y4 = t);
				break;
			case 2:
				this._point = 3, this._x5 = e, this._y5 = t;
				break;
			default: bn(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
}, (function e(t) {
	function n(e) {
		return t ? new Sn(e, t) : new vn(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
function Cn(e, t) {
	this._context = e, this._alpha = t;
}
Cn.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._x2 = this._y0 = this._y1 = this._y2 = NaN, this._l01_a = this._l12_a = this._l23_a = this._l01_2a = this._l12_2a = this._l23_2a = this._point = 0;
	},
	lineEnd: function() {
		(this._line || this._line !== 0 && this._point === 3) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		if (e = +e, t = +t, this._point) {
			var n = this._x2 - e, r = this._y2 - t;
			this._l23_a = Math.sqrt(this._l23_2a = (n * n + r * r) ** +this._alpha);
		}
		switch (this._point) {
			case 0:
				this._point = 1;
				break;
			case 1:
				this._point = 2;
				break;
			case 2:
				this._point = 3, this._line ? this._context.lineTo(this._x2, this._y2) : this._context.moveTo(this._x2, this._y2);
				break;
			case 3: this._point = 4;
			default: bn(this, e, t);
		}
		this._l01_a = this._l12_a, this._l12_a = this._l23_a, this._l01_2a = this._l12_2a, this._l12_2a = this._l23_2a, this._x0 = this._x1, this._x1 = this._x2, this._x2 = e, this._y0 = this._y1, this._y1 = this._y2, this._y2 = t;
	}
}, (function e(t) {
	function n(e) {
		return t ? new Cn(e, t) : new yn(e, 0);
	}
	return n.alpha = function(t) {
		return e(+t);
	}, n;
})(.5);
function wn(e) {
	this._context = e;
}
wn.prototype = {
	areaStart: sn,
	areaEnd: sn,
	lineStart: function() {
		this._point = 0;
	},
	lineEnd: function() {
		this._point && this._context.closePath();
	},
	point: function(e, t) {
		e = +e, t = +t, this._point ? this._context.lineTo(e, t) : (this._point = 1, this._context.moveTo(e, t));
	}
};
function Tn(e) {
	return new wn(e);
}
function En(e) {
	return e < 0 ? -1 : 1;
}
function Dn(e, t, n) {
	var r = e._x1 - e._x0, i = t - e._x1, a = (e._y1 - e._y0) / (r || i < 0 && -0), o = (n - e._y1) / (i || r < 0 && -0), s = (a * i + o * r) / (r + i);
	return (En(a) + En(o)) * Math.min(Math.abs(a), Math.abs(o), .5 * Math.abs(s)) || 0;
}
function On(e, t) {
	var n = e._x1 - e._x0;
	return n ? (3 * (e._y1 - e._y0) / n - t) / 2 : t;
}
function kn(e, t, n) {
	var r = e._x0, i = e._y0, a = e._x1, o = e._y1, s = (a - r) / 3;
	e._context.bezierCurveTo(r + s, i + s * t, a - s, o - s * n, a, o);
}
function An(e) {
	this._context = e;
}
An.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN, this._point = 0;
	},
	lineEnd: function() {
		switch (this._point) {
			case 2:
				this._context.lineTo(this._x1, this._y1);
				break;
			case 3: kn(this, this._t0, On(this, this._t0));
		}
		(this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line = 1 - this._line;
	},
	point: function(e, t) {
		var n = NaN;
		if (e = +e, t = +t, e !== this._x1 || t !== this._y1) {
			switch (this._point) {
				case 0:
					this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
					break;
				case 1:
					this._point = 2;
					break;
				case 2:
					this._point = 3, kn(this, On(this, n = Dn(this, e, t)), n);
					break;
				default: kn(this, this._t0, n = Dn(this, e, t));
			}
			this._x0 = this._x1, this._x1 = e, this._y0 = this._y1, this._y1 = t, this._t0 = n;
		}
	}
};
function jn(e) {
	this._context = new Mn(e);
}
(jn.prototype = Object.create(An.prototype)).point = function(e, t) {
	An.prototype.point.call(this, t, e);
};
function Mn(e) {
	this._context = e;
}
Mn.prototype = {
	moveTo: function(e, t) {
		this._context.moveTo(t, e);
	},
	closePath: function() {
		this._context.closePath();
	},
	lineTo: function(e, t) {
		this._context.lineTo(t, e);
	},
	bezierCurveTo: function(e, t, n, r, i, a) {
		this._context.bezierCurveTo(t, e, r, n, a, i);
	}
};
function Nn(e) {
	return new An(e);
}
function Pn(e) {
	return new jn(e);
}
function Fn(e) {
	this._context = e;
}
Fn.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x = [], this._y = [];
	},
	lineEnd: function() {
		var e = this._x, t = this._y, n = e.length;
		if (n) {
			if (this._line ? this._context.lineTo(e[0], t[0]) : this._context.moveTo(e[0], t[0]), n === 2) this._context.lineTo(e[1], t[1]);
			else for (var r = In(e), i = In(t), a = 0, o = 1; o < n; ++a, ++o) this._context.bezierCurveTo(r[0][a], i[0][a], r[1][a], i[1][a], e[o], t[o]);
		}
		(this._line || this._line !== 0 && n === 1) && this._context.closePath(), this._line = 1 - this._line, this._x = this._y = null;
	},
	point: function(e, t) {
		this._x.push(+e), this._y.push(+t);
	}
};
function In(e) {
	var t, n = e.length - 1, r, i = Array(n), a = Array(n), o = Array(n);
	for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < n - 1; ++t) i[t] = 1, a[t] = 4, o[t] = 4 * e[t] + 2 * e[t + 1];
	for (i[n - 1] = 2, a[n - 1] = 7, o[n - 1] = 8 * e[n - 1] + e[n], t = 1; t < n; ++t) r = i[t] / a[t - 1], a[t] -= r, o[t] -= r * o[t - 1];
	for (i[n - 1] = o[n - 1] / a[n - 1], t = n - 2; t >= 0; --t) i[t] = (o[t] - i[t + 1]) / a[t];
	for (a[n - 1] = (e[n] + i[n - 1]) / 2, t = 0; t < n - 1; ++t) a[t] = 2 * e[t + 1] - i[t + 1];
	return [i, a];
}
function Ln(e) {
	return new Fn(e);
}
function Rn(e, t) {
	this._context = e, this._t = t;
}
Rn.prototype = {
	areaStart: function() {
		this._line = 0;
	},
	areaEnd: function() {
		this._line = NaN;
	},
	lineStart: function() {
		this._x = this._y = NaN, this._point = 0;
	},
	lineEnd: function() {
		0 < this._t && this._t < 1 && this._point === 2 && this._context.lineTo(this._x, this._y), (this._line || this._line !== 0 && this._point === 1) && this._context.closePath(), this._line >= 0 && (this._t = 1 - this._t, this._line = 1 - this._line);
	},
	point: function(e, t) {
		switch (e = +e, t = +t, this._point) {
			case 0:
				this._point = 1, this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t);
				break;
			case 1: this._point = 2;
			default: if (this._t <= 0) this._context.lineTo(this._x, t), this._context.lineTo(e, t);
			else {
				var n = this._x * (1 - this._t) + e * this._t;
				this._context.lineTo(n, this._y), this._context.lineTo(n, t);
			}
		}
		this._x = e, this._y = t;
	}
};
function zn(e) {
	return new Rn(e, .5);
}
function Bn(e) {
	return new Rn(e, 0);
}
function Vn(e) {
	return new Rn(e, 1);
}
function Hn(e, t) {
	if ((o = e.length) > 1) for (var n = 1, r, i, a = e[t[0]], o, s = a.length; n < o; ++n) for (i = a, a = e[t[n]], r = 0; r < s; ++r) a[r][1] += a[r][0] = isNaN(i[r][1]) ? i[r][0] : i[r][1];
}
function Un(e) {
	for (var t = e.length, n = Array(t); --t >= 0;) n[t] = t;
	return n;
}
function Wn(e, t) {
	return e[t];
}
function Gn(e) {
	let t = [];
	return t.key = e, t;
}
function Kn() {
	var e = z([]), t = Un, n = Hn, r = Wn;
	function i(i) {
		var a = Array.from(e.apply(this, arguments), Gn), o, s = a.length, c = -1, l;
		for (let e of i) for (o = 0, ++c; o < s; ++o) (a[o][c] = [0, +r(e, a[o].key, c, i)]).data = e;
		for (o = 0, l = kt(t(a)); o < s; ++o) a[l[o]].index = o;
		return n(a, l), a;
	}
	return i.keys = function(t) {
		return arguments.length ? (e = typeof t == "function" ? t : z(Array.from(t)), i) : e;
	}, i.value = function(e) {
		return arguments.length ? (r = typeof e == "function" ? e : z(+e), i) : r;
	}, i.order = function(e) {
		return arguments.length ? (t = e == null ? Un : typeof e == "function" ? e : z(Array.from(e)), i) : t;
	}, i.offset = function(e) {
		return arguments.length ? (n = e ?? Hn, i) : n;
	}, i;
}
function qn(e, t) {
	if ((r = e.length) > 0) {
		for (var n, r, i = 0, a = e[0].length, o; i < a; ++i) {
			for (o = n = 0; n < r; ++n) o += e[n][i][1] || 0;
			if (o) for (n = 0; n < r; ++n) e[n][i][1] /= o;
		}
		Hn(e, t);
	}
}
function Jn(e, t) {
	if ((i = e.length) > 0) {
		for (var n = 0, r = e[t[0]], i, a = r.length; n < a; ++n) {
			for (var o = 0, s = 0; o < i; ++o) s += e[o][n][1] || 0;
			r[n][1] += r[n][0] = -s / 2;
		}
		Hn(e, t);
	}
}
function Yn(e, t) {
	if ((o = e.length) > 0 && (a = (i = e[t[0]]).length) > 0) {
		for (var n = 0, r = 1, i, a, o; r < a; ++r) {
			for (var s = 0, c = 0, l = 0; s < o; ++s) {
				for (var u = e[t[s]], d = u[r][1] || 0, f = (d - (u[r - 1][1] || 0)) / 2, p = 0; p < s; ++p) {
					var m = e[t[p]], h = m[r][1] || 0, g = m[r - 1][1] || 0;
					f += h - g;
				}
				c += d, l += f * d;
			}
			i[r - 1][1] += i[r - 1][0] = n, c && (n -= l / c);
		}
		i[r - 1][1] += i[r - 1][0] = n, Hn(e, t);
	}
}
function Xn(e, t) {
	return tr(e) || er(e, t) || Qn(e, t) || Zn();
}
function Zn() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Qn(e, t) {
	if (e) {
		if (typeof e == "string") return $n(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? $n(e, t) : void 0;
	}
}
function $n(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function er(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function tr(e) {
	if (Array.isArray(e)) return e;
}
var nr = P.useId ?? (() => Xn(P.useState(() => Ye("uid-")), 1)[0]);
// node_modules/recharts/es6/util/useUniqueId.js
function rr(e, t) {
	var n = nr();
	return t || (e ? `${e}-${n}` : n);
}
// node_modules/recharts/es6/theme/RechartsThemeContext.js
var ir = /*#__PURE__*/ (0, P.createContext)(void 0);
ir.Provider;
var ar = () => (0, P.useContext)(ir);
// node_modules/recharts/es6/theme/pageBackground.js
function or(e) {
	if (e != null) {
		if (e.pageBackground != null) return e.pageBackground;
		var t = e.chart?.backgroundColor;
		return typeof t == "string" ? t : void 0;
	}
}
// node_modules/recharts/es6/theme/themeFill.js
var sr = ["fill", "active"];
function cr(e, t) {
	if (e == null) return {};
	var n, r, i = lr(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function lr(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function ur(e) {
	return typeof e == "object" && e ? e : void 0;
}
function dr(e) {
	return ur(e)?.color ?? (typeof e == "string" ? e : void 0);
}
function fr(e) {
	return ur(e.fill) == null && ur(e.active?.fill) == null;
}
var pr = /* @__PURE__ */ new WeakMap();
function mr(e) {
	if (e != null) {
		if (fr(e)) return e;
		var t = pr.get(e);
		if (t != null) return t;
		var n = e.fill, r = e.active, i = cr(e, sr), a = dr(n);
		return a != null && (i.fill = a), r != null && (i.active = mr(r)), pr.set(e, i), i;
	}
}
var hr = /* @__PURE__ */ new WeakMap();
function gr(e) {
	if (e != null) {
		var t = hr.get(e);
		if (t != null) return t;
		var n = e.map((e) => mr(e));
		return hr.set(e, n), n;
	}
}
function _r(e) {
	var t = ar();
	return t == null ? void 0 : ur(e(t)?.fill);
}
// node_modules/recharts/es6/fill/fillDefinitions.js
function vr(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function yr(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? vr(Object(n), !0).forEach(function(t) {
			br(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : vr(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function br(e, t, n) {
	return (t = xr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function xr(e) {
	var t = Sr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Sr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Cr(e) {
	return `url(#${e})`;
}
function wr(e) {
	return e == null || typeof e == "string" ? {
		color: e,
		fillObject: void 0
	} : {
		color: e.color,
		fillObject: e
	};
}
function Tr(e) {
	return `${e}-fill`;
}
function Er(e) {
	var t = e.id, n = e.fillObject, r = e.color, i = e.bounds, a = n.definition;
	return /*#__PURE__*/ P.createElement(a, {
		id: t,
		color: r,
		bounds: i
	});
}
var Dr = /* @__PURE__ */ new WeakMap();
function Or(e) {
	return typeof e == "function" || typeof e == "object" && !!e && "$$typeof" in e;
}
function kr(e) {
	if (typeof e != "object" || !e || !("fill" in e)) return {
		color: void 0,
		fillObject: void 0
	};
	var t = e.fill;
	if (typeof t == "string") return {
		color: t,
		fillObject: void 0
	};
	if (typeof t != "object" || !t) return {
		color: void 0,
		fillObject: void 0
	};
	var n = Dr.get(t);
	if (n != null) return {
		color: n.color,
		fillObject: n
	};
	var r = "definition" in t ? t.definition : void 0;
	if (!Or(r)) return {
		color: void 0,
		fillObject: void 0
	};
	var i = "color" in t && typeof t.color == "string" ? t.color : void 0, a = {
		color: i,
		definition: r
	};
	return Dr.set(t, a), {
		color: i,
		fillObject: a
	};
}
function Ar(e, t) {
	return `${e}-fill-${t}`;
}
function jr(e, t) {
	var n = kr(t), r = n.color;
	if (n.fillObject == null) return e;
	if (r != null) return yr(yr({}, e), {}, { fill: r });
	var i = yr({}, e);
	return Reflect.deleteProperty(i, "fill"), i;
}
function Mr(e) {
	var t = e.id, n = e.entries;
	return /*#__PURE__*/ P.createElement(P.Fragment, null, n.map((e) => {
		var n = e.index, r = e.payload, i = e.color, a = kr(r).fillObject;
		return a == null ? null : /*#__PURE__*/ P.createElement(Er, {
			key: n,
			id: Ar(t, n),
			fillObject: a,
			color: i
		});
	}));
}
function Nr(e) {
	return e.some((e) => kr(e).fillObject != null);
}
function Pr(e, t) {
	var n = kr(e), r = n.color;
	return n.fillObject ?? (r == null ? t : void 0);
}
function Fr(e, t, n, r, i) {
	var a = kr(e), o = a.color, s = a.fillObject;
	if (s != null) return s;
	if (o == null) {
		if (n != null) return n;
		if (!(r.length === 0 || i)) return r[t % r.length];
	}
}
function Ir() {
	var e = ar()?.graphicalItems;
	return (0, P.useMemo)(() => (e ?? []).map((e) => ur(e.fill)), [e]);
}
function Lr(e, t, n, r) {
	var i = rr(n), a = wr(e), o = a.color, s = a.fillObject, c = o ?? t;
	if (s == null) return {
		paint: c,
		color: c,
		definition: null,
		renderDefinition: () => null
	};
	var l = (e) => /*#__PURE__*/ P.createElement(Er, {
		id: i,
		fillObject: s,
		color: c,
		bounds: e
	});
	return {
		paint: Cr(i),
		color: c,
		definition: l(r),
		renderDefinition: l
	};
}
function Rr(e, t) {
	var n = rr(t), r = (e ?? []).map((e, t) => typeof e == "string" ? e : Cr(`${n}-${t}`));
	return e == null || e.every((e) => typeof e == "string") ? {
		paints: r,
		definitions: null
	} : {
		paints: r,
		definitions: e.map((e, t) => {
			var r = wr(e), i = r.color, a = r.fillObject;
			return a == null ? null : /*#__PURE__*/ P.createElement(Er, {
				key: t,
				id: `${n}-${t}`,
				fillObject: a,
				color: i
			});
		})
	};
}
function zr(e, t) {
	if (typeof e == "number" && typeof t == "number" && e > 0 && t > 0) return {
		width: e,
		height: t
	};
}
function Br(e) {
	var t = e.fill, n = e.bounds, r = e.children, i = rr("recharts-shape-fill");
	return /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement("defs", null, /*#__PURE__*/ P.createElement(Er, {
		id: i,
		fillObject: t,
		color: t.color,
		bounds: n
	})), r(Cr(i)));
}
// node_modules/recharts/es6/shape/Symbols.js
var Vr = [
	"type",
	"size",
	"sizeType"
];
function Hr() {
	return Hr = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Hr.apply(null, arguments);
}
function Ur(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Wr(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ur(Object(n), !0).forEach(function(t) {
			Gr(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ur(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Gr(e, t, n) {
	return (t = Kr(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Kr(e) {
	var t = qr(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function qr(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Jr(e, t) {
	if (e == null) return {};
	var n, r, i = Yr(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Yr(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Xr = {
	symbolCircle: Vt,
	symbolCross: Ht,
	symbolDiamond: Gt,
	symbolSquare: Kt,
	symbolStar: Zt,
	symbolTriangle: $t,
	symbolWye: an
}, Zr = Math.PI / 180, Qr = (e) => Xr[`symbol${$e(e)}`] || Vt, $r = (e, t, n) => {
	if (t === "area") return e;
	switch (n) {
		case "cross": return 5 * e * e / 9;
		case "diamond": return .5 * e * e / Math.sqrt(3);
		case "square": return e * e;
		case "star":
			var r = 18 * Zr;
			return 1.25 * e * e * (Math.tan(r) - Math.tan(r * 2) * Math.tan(r) ** 2);
		case "triangle": return Math.sqrt(3) * e * e / 4;
		case "wye": return (21 - 10 * Math.sqrt(3)) * e * e / 8;
		default: return Math.PI * e * e / 4;
	}
};
function ei(e, t, n) {
	var r = 0, i = (e) => {
		r = Math.max(r, Math.abs(e));
	}, a = {
		moveTo: i,
		lineTo: i,
		closePath: () => {},
		arc: (e, t, n) => i(Math.abs(e) + n),
		bezierCurveTo: (e, t, n, r, a) => i(a),
		quadraticCurveTo: (e, t, n) => i(n),
		arcTo: (e, t, n) => i(n),
		rect: (e, t, n) => {
			i(e), i(e + n);
		},
		ellipse: (e, t, n) => i(Math.abs(e) + n)
	};
	return Qr(e).draw(a, $r(t, n, e)), r;
}
var ti = (e, t) => {
	Xr[`symbol${$e(e)}`] = t;
}, ni = (e) => {
	var t = e.type, n = t === void 0 ? "circle" : t, r = e.size, i = r === void 0 ? 64 : r, a = e.sizeType, o = a === void 0 ? "area" : a, s = Wr(Wr({}, Jr(e, Vr)), {}, {
		type: n,
		size: i,
		sizeType: o
	}), c = "circle";
	typeof n == "string" && (c = n);
	var l = () => {
		var e = Qr(c), t = on().type(e).size($r(i, o, c))();
		if (t !== null) return t;
	}, u = s.className, d = s.cx, f = s.cy, p = ve(s);
	return I(d) && I(f) && I(i) ? /*#__PURE__*/ P.createElement("path", Hr({}, p, {
		className: F("recharts-symbols", u),
		transform: `translate(${d}, ${f})`,
		d: l()
	})) : null;
};
function ri(e, t) {
	var n = e ?? 64, r = t === "diameter" ? n : Math.sqrt(n);
	return zr(r, r);
}
var ii = (e) => {
	var t = e.fill;
	return typeof t == "object" && t ? /*#__PURE__*/ P.createElement(Br, {
		fill: t,
		bounds: ri(e.size, e.sizeType)
	}, (t) => /*#__PURE__*/ P.createElement(ni, Hr({}, e, { fill: t }))) : /*#__PURE__*/ P.createElement(ni, Hr({}, e, { fill: t }));
};
ii.registerSymbol = ti;
// node_modules/recharts/es6/util/types.js
var ai = (e) => "radius" in e && "startAngle" in e && "endAngle" in e, oi = (e, t) => {
	if (!e || typeof e == "function" || typeof e == "boolean") return null;
	var n = e;
	if (/*#__PURE__*/ (0, P.isValidElement)(e) && (n = e.props), typeof n != "object" && typeof n != "function") return null;
	var r = {};
	return Object.keys(n).forEach((e) => {
		fe(e) && typeof n[e] == "function" && (r[e] = t || ((t) => n[e](n, t)));
	}), r;
}, si = (e, t, n) => (r) => (e(t, n, r), null), ci = (e, t, n) => {
	if (e === null || typeof e != "object" && typeof e != "function") return null;
	var r = null;
	return Object.keys(e).forEach((i) => {
		var a = e[i];
		fe(i) && typeof a == "function" && (r ||= {}, r[i] = si(a, t, n));
	}), r;
};
// node_modules/recharts/es6/util/resolveDefaultProps.js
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
function ui(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? li(Object(n), !0).forEach(function(t) {
			di(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : li(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function di(e, t, n) {
	return (t = fi(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function fi(e) {
	var t = pi(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function pi(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function mi(e, t) {
	var n = ui({}, e), r = t;
	return Object.keys(t).reduce((e, t) => (e[t] === void 0 && r[t] !== void 0 && (e[t] = r[t]), e), n);
}
function hi(e, t) {
	var n = ui({}, e);
	return Object.keys(t).forEach((e) => {
		var r = t[e];
		n[e] === void 0 && r !== void 0 && (n[e] = r);
	}), n;
}
// node_modules/recharts/es6/theme/useBackwardsCompatibleTheme.js
var gi = (e, t, n) => {
	var r = ar();
	if (r == null) return n == null ? t : hi(t, n);
	var i = e(r);
	return i == null ? t : hi(t, i);
}, _i = ["color"];
function vi(e, t) {
	if (e == null) return {};
	var n, r, i = yi(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function yi(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function bi(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function xi(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? bi(Object(n), !0).forEach(function(t) {
			Si(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : bi(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Si(e, t, n) {
	return (t = Ci(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ci(e) {
	var t = wi(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function wi(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Ti() {
	return Ti = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Ti.apply(null, arguments);
}
var Ei = 32, Di = {
	width: Ei,
	height: Ei
}, Oi = {
	align: "center",
	iconSize: 14,
	inactiveColor: "#ccc",
	layout: "horizontal",
	verticalAlign: "middle",
	labelStyle: {}
};
function ki(e) {
	if (typeof e == "object" && e && "strokeDasharray" in e && e.strokeDasharray != null) return String(e.strokeDasharray);
}
var Ai = 20, ji = 3;
function Mi(e, t, n) {
	var r = e.fill, i = e.stroke;
	if (!t.inactive) return {
		fill: r,
		stroke: i
	};
	var a = (e) => e != null && e !== "none";
	return {
		fill: a(r) && (r === t.color || r === i) ? n : r,
		stroke: a(i) ? n : i
	};
}
function Ni(e) {
	var t = e.dot, n = e.color, r = e.dotColors, i = Ei / 2, a = t.symbol, o = ei(a, Ai, "diameter");
	return /*#__PURE__*/ P.createElement("g", { className: "recharts-legend-icon" }, /*#__PURE__*/ P.createElement("path", {
		strokeWidth: 4,
		fill: "none",
		stroke: n,
		d: `M0,${i}H${i - o}M${i + o},${i}H${Ei}`
	}), /*#__PURE__*/ P.createElement(ii, {
		type: a,
		cx: i,
		cy: i,
		size: Ai,
		sizeType: "diameter",
		fill: r.fill ?? "none",
		stroke: r.stroke ?? n,
		strokeWidth: ji,
		strokeLinejoin: "round"
	}));
}
function Pi(e) {
	var t = e.dot, n = e.color, r = e.dotColors, i = Ei / 2, a = r.stroke != null && r.stroke !== "none", o = a ? {
		stroke: r.stroke,
		strokeWidth: ji,
		strokeLinejoin: "round"
	} : {};
	return /*#__PURE__*/ P.createElement(ii, Ti({ fill: r.fill ?? n }, o, {
		cx: i,
		cy: i,
		size: a ? Ei - ji : Ei,
		sizeType: "diameter",
		type: t.symbol
	}));
}
function Fi(e) {
	var t = e.data, n = e.iconType, r = e.inactiveColor, i = Ei / 2, a = Ei / 6, o = Ei / 3, s = t.inactive ? r : t.color, c = n ?? t.type, l = rr("recharts-legend-fill"), u = t.inactive ? void 0 : t.fill;
	if (c === "none") return null;
	var d = s, f = null;
	if (u != null) {
		var p = u.definition;
		d = Cr(l), f = /*#__PURE__*/ P.createElement("defs", null, /*#__PURE__*/ P.createElement(p, {
			id: l,
			color: s,
			bounds: Di
		}));
	}
	if (c === "plainline") return /*#__PURE__*/ P.createElement("line", {
		strokeWidth: 4,
		fill: "none",
		stroke: s,
		strokeDasharray: ki(t.payload),
		x1: 0,
		y1: i,
		x2: Ei,
		y2: i,
		className: "recharts-legend-icon"
	});
	var m = t.dot == null ? void 0 : Mi(t.dot, t, r);
	if (c === "line" && t.dot != null && m != null) return /*#__PURE__*/ P.createElement(Ni, {
		dot: t.dot,
		color: s,
		dotColors: m
	});
	if (c === "line") return /*#__PURE__*/ P.createElement("path", {
		strokeWidth: 4,
		fill: "none",
		stroke: s,
		d: `M0,${i}h${o}
            A${a},${a},0,1,1,${2 * o},${i}
            H${Ei}M${2 * o},${i}
            A${a},${a},0,1,1,${o},${i}`,
		className: "recharts-legend-icon"
	});
	if (c === "rect") return /*#__PURE__*/ P.createElement(P.Fragment, null, f, /*#__PURE__*/ P.createElement("path", {
		stroke: "none",
		fill: d,
		d: `M0,${Ei / 8}h${Ei}v${Ei * 3 / 4}h${-Ei}z`,
		className: "recharts-legend-icon"
	}));
	if (/*#__PURE__*/ P.isValidElement(t.legendIcon)) {
		var h = xi({}, t);
		return delete h.legendIcon, delete h.fill, /*#__PURE__*/ P.cloneElement(t.legendIcon, h);
	}
	return t.dot != null && m != null && c === t.dot.symbol ? /*#__PURE__*/ P.createElement(Pi, {
		dot: t.dot,
		color: s,
		dotColors: m
	}) : /*#__PURE__*/ P.createElement(P.Fragment, null, f, /*#__PURE__*/ P.createElement(ii, {
		fill: d,
		cx: i,
		cy: i,
		size: Ei,
		sizeType: "diameter",
		type: c
	}));
}
function Ii(e) {
	var t = e.payload, n = e.iconSize, r = e.layout, i = e.formatter, a = e.inactiveColor, o = e.iconType, s = e.labelStyle, c = e.typographyColor, l = {
		x: 0,
		y: 0,
		width: Ei,
		height: Ei
	}, u = {
		display: r === "horizontal" ? "inline-block" : "block",
		marginRight: 10,
		whiteSpace: "nowrap"
	}, d = {
		display: "inline-block",
		verticalAlign: "middle",
		marginRight: 4
	};
	return t.map((t, r) => {
		var f = t.formatter || i, p = F({
			"recharts-legend-item": !0,
			[`legend-item-${r}`]: !0,
			inactive: t.inactive
		});
		if (t.type === "none") return null;
		var m = typeof s == "object" ? xi({}, s) : {};
		m.color = t.inactive ? a : m.color ?? t.color ?? c, m.whiteSpace ??= "normal", m.overflowWrap ??= "break-word";
		var h = f ? f(t.value, t, r) : t.value;
		return /*#__PURE__*/ P.createElement("li", Ti({
			className: p,
			style: u,
			key: `legend-item-${r}`
		}, ci(e, t, r)), /*#__PURE__*/ P.createElement(we, {
			width: n,
			height: n,
			viewBox: l,
			style: d,
			"aria-label": t.value == null ? "legend icon" : `${t.value} legend icon`
		}, /*#__PURE__*/ P.createElement(Fi, {
			data: t,
			iconType: o,
			inactiveColor: a
		})), /*#__PURE__*/ P.createElement("span", {
			className: "recharts-legend-item-text",
			style: m
		}, h));
	});
}
var Li = (e) => {
	var t, n = gi((e) => ({
		typography: e.typography,
		legend: e.legend
	}), {}, void 0), r = mi(e, Oi), i = r.payload, a = r.layout, o = r.align, s = n?.typography ?? {}, c = s.color, l = vi(s, _i);
	if (!i || !i.length) return null;
	var u = {
		padding: 0,
		margin: 0,
		textAlign: a === "horizontal" ? o : "left"
	};
	return /*#__PURE__*/ P.createElement("ul", {
		className: "recharts-default-legend",
		style: u
	}, /*#__PURE__*/ P.createElement(Ii, Ti({}, r, {
		labelStyle: xi(xi(xi({}, l), n == null || (t = n.legend) == null ? void 0 : t.labelStyle), r.labelStyle),
		payload: i,
		typographyColor: c
	})));
};
// node_modules/es-toolkit/dist/array/uniqBy.mjs
function Ri(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let r = 0; r < e.length; r++) {
		let i = e[r], a = t(i, r, e);
		n.has(a) || n.set(a, i);
	}
	return Array.from(n.values());
}
// node_modules/es-toolkit/dist/function/ary.mjs
function zi(e, t) {
	return function(...n) {
		return e.apply(this, n.slice(0, t));
	};
}
// node_modules/es-toolkit/dist/function/identity.mjs
function Bi(e) {
	return e;
}
// node_modules/es-toolkit/dist/predicate/isLength.mjs
function Vi(e) {
	return Number.isSafeInteger(e) && e >= 0;
}
// node_modules/es-toolkit/dist/compat/predicate/isArrayLike.mjs
function Hi(e) {
	return e != null && typeof e != "function" && Vi(e.length);
}
// node_modules/es-toolkit/dist/compat/object/property.mjs
function Ui(e) {
	return function(t) {
		return ze(t, e);
	};
}
// node_modules/es-toolkit/dist/predicate/isPrimitive.mjs
function Wi(e) {
	return e == null || typeof e != "object" && typeof e != "function";
}
// node_modules/es-toolkit/dist/predicate/isTypedArray.mjs
function Gi(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
// node_modules/es-toolkit/dist/compat/_internal/getSymbols.mjs
function Ki(e) {
	return Object.getOwnPropertySymbols(e).filter((t) => Object.prototype.propertyIsEnumerable.call(e, t));
}
// node_modules/es-toolkit/dist/compat/_internal/getTag.mjs
function qi(e) {
	return e == null ? e === void 0 ? "[object Undefined]" : "[object Null]" : Object.prototype.toString.call(e);
}
// node_modules/es-toolkit/dist/compat/_internal/tags.mjs
var Ji = "[object RegExp]", Yi = "[object String]", Xi = "[object Number]", Zi = "[object Boolean]", Qi = "[object Arguments]", $i = "[object Symbol]", ea = "[object Date]", ta = "[object Map]", na = "[object Set]", ra = "[object Array]", ia = "[object Function]", aa = "[object ArrayBuffer]", oa = "[object Object]", sa = "[object Error]", ca = "[object DataView]", la = "[object Uint8Array]", ua = "[object Uint8ClampedArray]", da = "[object Uint16Array]", fa = "[object Uint32Array]", pa = "[object BigUint64Array]", ma = "[object Int8Array]", ha = "[object Int16Array]", ga = "[object Int32Array]", _a = "[object BigInt64Array]", va = "[object Float32Array]", ya = "[object Float64Array]", ba = typeof globalThis == "object" && globalThis || typeof window == "object" && window || typeof self == "object" && self || typeof global == "object" && global || (function() {
	return this;
})();
// node_modules/es-toolkit/dist/predicate/isBuffer.mjs
function xa(e) {
	return ba.Buffer !== void 0 && ba.Buffer.isBuffer(e);
}
// node_modules/es-toolkit/dist/object/cloneDeepWith.mjs
function Sa(e, t) {
	return Ca(e, void 0, e, /* @__PURE__ */ new Map(), t);
}
function Ca(e, t, n, r = /* @__PURE__ */ new Map(), i = void 0) {
	let a = i?.(e, t, n, r);
	if (a !== void 0) return a;
	if (Wi(e)) return e;
	if (r.has(e)) return r.get(e);
	if (Array.isArray(e)) {
		let t = Array(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = Ca(e[a], a, n, r, i);
		return Object.hasOwn(e, "index") && (t.index = e.index), Object.hasOwn(e, "input") && (t.input = e.input), t;
	}
	if (e instanceof Date) return new Date(e.getTime());
	if (e instanceof RegExp) {
		let t = new RegExp(e.source, e.flags);
		return t.lastIndex = e.lastIndex, t;
	}
	if (e instanceof Map) {
		let t = /* @__PURE__ */ new Map();
		r.set(e, t);
		for (let [a, o] of e) t.set(a, Ca(o, a, n, r, i));
		return t;
	}
	if (e instanceof Set) {
		let t = /* @__PURE__ */ new Set();
		r.set(e, t);
		for (let a of e) t.add(Ca(a, void 0, n, r, i));
		return t;
	}
	if (xa(e)) return e.subarray();
	if (Gi(e)) {
		let t = new (Object.getPrototypeOf(e)).constructor(e.length);
		r.set(e, t);
		for (let a = 0; a < e.length; a++) t[a] = Ca(e[a], a, n, r, i);
		return t;
	}
	if (e instanceof ArrayBuffer || typeof SharedArrayBuffer < "u" && e instanceof SharedArrayBuffer) return e.slice(0);
	if (e instanceof DataView) {
		let t = new DataView(e.buffer.slice(0), e.byteOffset, e.byteLength);
		return r.set(e, t), wa(t, e, n, r, i), t;
	}
	if (typeof File < "u" && e instanceof File) {
		let t = new File([e], e.name, { type: e.type });
		return r.set(e, t), wa(t, e, n, r, i), t;
	}
	if (typeof Blob < "u" && e instanceof Blob) {
		let t = new Blob([e], { type: e.type });
		return r.set(e, t), wa(t, e, n, r, i), t;
	}
	if (e instanceof Error) {
		let t = structuredClone(e);
		return r.set(e, t), t.message = e.message, t.name = e.name, t.stack = e.stack, t.cause = e.cause, t.constructor = e.constructor, wa(t, e, n, r, i), t;
	}
	if (e instanceof Boolean) {
		let t = new Boolean(e.valueOf());
		return r.set(e, t), wa(t, e, n, r, i), t;
	}
	if (e instanceof Number) {
		let t = new Number(e.valueOf());
		return r.set(e, t), wa(t, e, n, r, i), t;
	}
	if (e instanceof String) {
		let t = new String(e.valueOf());
		return r.set(e, t), wa(t, e, n, r, i), t;
	}
	if (typeof e == "object" && Ta(e)) {
		let t = Object.create(Object.getPrototypeOf(e));
		return r.set(e, t), wa(t, e, n, r, i), t;
	}
	return e;
}
function wa(e, t, n = e, r, i) {
	let a = [...Object.keys(t), ...Ki(t)];
	for (let o = 0; o < a.length; o++) {
		let s = a[o], c = Object.getOwnPropertyDescriptor(e, s);
		(c == null || c.writable) && (e[s] = Ca(t[s], s, n, r, i));
	}
}
function Ta(e) {
	switch (qi(e)) {
		case Qi:
		case ra:
		case aa:
		case ca:
		case Zi:
		case ea:
		case va:
		case ya:
		case ma:
		case ha:
		case ga:
		case ta:
		case Xi:
		case oa:
		case Ji:
		case na:
		case Yi:
		case $i:
		case la:
		case ua:
		case da:
		case fa: return !0;
		default: return !1;
	}
}
// node_modules/es-toolkit/dist/object/cloneDeep.mjs
function Ea(e) {
	return Ca(e, void 0, e, /* @__PURE__ */ new Map(), void 0);
}
// node_modules/es-toolkit/dist/compat/util/eq.mjs
function Da(e, t) {
	return e === t || Number.isNaN(e) && Number.isNaN(t);
}
// node_modules/es-toolkit/dist/compat/predicate/isObject.mjs
function Oa(e) {
	return e !== null && (typeof e == "object" || typeof e == "function");
}
// node_modules/es-toolkit/dist/compat/predicate/isMatchWith.mjs
function ka(e, t, n) {
	return typeof n == "function" ? Aa(e, t, function e(t, r, i, a, o, s) {
		let c = n(t, r, i, a, o, s);
		return c === void 0 ? Aa(t, r, e, s, !1) : !!c;
	}, /* @__PURE__ */ new Map(), !0) : ka(e, t, () => void 0);
}
function Aa(e, t, n, r, i = !1) {
	if (t === e) return !0;
	switch (typeof t) {
		case "object": return ja(e, t, n, r, i);
		case "function": return Object.keys(t).length > 0 ? Aa(e, { ...t }, n, r, i) : Da(e, t);
		default: return Oa(e) && i ? typeof t != "string" || t === "" : Da(e, t);
	}
}
function ja(e, t, n, r, i = !1) {
	if (t == null) return !0;
	if (Array.isArray(t)) return Na(e, t, n, r);
	if (t instanceof Map) return Ma(e, t, n, r);
	if (t instanceof Set) return Pa(e, t, n, r);
	let a = Object.keys(t);
	if (e == null) return i && a.length === 0;
	if (i) Wi(e) && (e = Object(e));
	else {
		let t = qi(e);
		if (t !== "[object Object]" && t !== "[object Arguments]") return !1;
	}
	if (a.length === 0) return !0;
	if (r?.has(t)) return r.get(t) === e;
	r?.set(t, e);
	try {
		for (let i = 0; i < a.length; i++) {
			let o = a[i];
			if (!(o in e) || t[o] === void 0 && e[o] !== void 0 || t[o] === null && e[o] !== null || !n(e[o], t[o], o, e, t, r)) return !1;
		}
		return !0;
	} finally {
		r?.delete(t);
	}
}
function Ma(e, t, n, r) {
	if (t.size === 0) return !0;
	if (!(e instanceof Map)) return !1;
	for (let [i, a] of t.entries()) if (n(e.get(i), a, i, e, t, r) === !1) return !1;
	return !0;
}
function Na(e, t, n, r) {
	if (t.length === 0) return !0;
	if (!Array.isArray(e)) return !1;
	let i = /* @__PURE__ */ new Set();
	for (let a = 0; a < t.length; a++) {
		let o = t[a], s = !1;
		for (let c = 0; c < e.length; c++) {
			if (i.has(c)) continue;
			let l = e[c], u = !1;
			if (n(l, o, a, e, t, r) && (u = !0), u) {
				i.add(c), s = !0;
				break;
			}
		}
		if (!s) return !1;
	}
	return !0;
}
function Pa(e, t, n, r) {
	return t.size === 0 || e instanceof Set && Na([...e], [...t], n, r);
}
// node_modules/es-toolkit/dist/compat/predicate/isMatch.mjs
function Fa(e, t) {
	return ka(e, t, () => void 0);
}
// node_modules/es-toolkit/dist/compat/predicate/matches.mjs
function Ia(e) {
	return e = Ea(e), (t) => Fa(t, e);
}
// node_modules/es-toolkit/dist/compat/object/cloneDeepWith.mjs
function La(e, t) {
	return Sa(e, (n, r, i, a) => {
		let o = t?.(n, r, i, a);
		if (o !== void 0) return o;
		if (typeof e == "object") {
			if (qi(e) === "[object Object]" && typeof e.constructor != "function") {
				let t = {};
				return a.set(e, t), wa(t, e, i, a), t;
			}
			switch (Object.prototype.toString.call(e)) {
				case Xi:
				case Yi:
				case Zi: {
					let t = new e.constructor(e?.valueOf());
					return wa(t, e), t;
				}
				case Qi: {
					let t = {};
					return wa(t, e), t.length = e.length, t[Symbol.iterator] = e[Symbol.iterator], t;
				}
				default: return;
			}
		}
	});
}
// node_modules/es-toolkit/dist/compat/object/cloneDeep.mjs
function Ra(e) {
	return La(e);
}
// node_modules/es-toolkit/dist/compat/_internal/isIndex.mjs
var za = /^(?:0|[1-9]\d*)$/;
function Ba(e, t = 2 ** 53 - 1) {
	switch (typeof e) {
		case "number": return Number.isInteger(e) && e >= 0 && e < t;
		case "symbol": return !1;
		case "string": return za.test(e);
	}
}
// node_modules/es-toolkit/dist/compat/predicate/isArguments.mjs
function Va(e) {
	return typeof e == "object" && !!e && qi(e) === "[object Arguments]";
}
// node_modules/es-toolkit/dist/compat/object/has.mjs
function Ha(e, t) {
	let n;
	if (n = Array.isArray(t) ? t : typeof t == "string" && Ne(t) && !(t in Object(e)) ? Re(t) : [t], n.length === 0) return !1;
	let r = e;
	for (let e = 0; e < n.length; e++) {
		let t = Pe(n[e]);
		if ((r == null || !Object.hasOwn(r, t)) && !((Array.isArray(r) || Va(r)) && Ba(t) && Number(t) < r.length)) return !1;
		r = r[t];
	}
	return !0;
}
// node_modules/es-toolkit/dist/compat/predicate/matchesProperty.mjs
function Ua(e, t) {
	switch (typeof e) {
		case "object":
			Object.is(e?.valueOf(), -0) && (e = "-0");
			break;
		case "number": e = Pe(e);
	}
	return t = Ra(t), function(n) {
		let r = ze(n, e);
		return r === void 0 ? Ha(n, e) : t === void 0 ? r === void 0 : Fa(r, t);
	};
}
// node_modules/es-toolkit/dist/compat/util/iteratee.mjs
function Wa(e) {
	if (e == null) return Bi;
	switch (typeof e) {
		case "function": return e;
		case "object": return Array.isArray(e) && e.length === 2 ? Ua(e[0], e[1]) : Ia(e);
		default: return Ui(e);
	}
}
// node_modules/es-toolkit/dist/compat/_internal/normalizeZero.mjs
function Ga(e) {
	return e === 0 ? 0 : e;
}
// node_modules/es-toolkit/dist/compat/array/uniqBy.mjs
function Ka(e, t = Bi) {
	return Hi(e) ? Ri(Array.from(e), zi(Wa(t), 1)).map(Ga) : [];
}
// node_modules/recharts/es6/util/payload/getUniqPayload.js
function qa(e, t, n) {
	return t === !0 ? Ka(e, n) : typeof t == "function" ? Ka(e, t) : e;
}
// node_modules/recharts/es6/state/RechartsReduxContext.js
var Ja = /*#__PURE__*/ (0, P.createContext)(null), Ya = (e) => e, B = () => {
	var e = (0, P.useContext)(Ja);
	return e ? e.store.dispatch : Ya;
}, Xa = () => {}, Za = () => Xa, Qa = (e, t) => e === t;
function V(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Qa, n = (0, P.useContext)(Ja), r = (0, P.useMemo)(() => n ? (t) => {
		if (t != null) return e(t);
	} : Xa, [n, e]);
	return (0, Te.useSyncExternalStoreWithSelector)(n ? n.subscription.addNestedSub : Za, n ? n.store.getState : Xa, n ? n.store.getState : Xa, r, t);
}
// node_modules/reselect/dist/reselect.mjs
function $a(e, t = `expected a function, instead received ${typeof e}`) {
	if (typeof e != "function") throw TypeError(t);
}
function eo(e, t = "expected all items to be functions, instead received the following types: ") {
	if (!e.every((e) => typeof e == "function")) {
		let n = e.map((e) => typeof e == "function" ? `function ${e.name || "unnamed"}()` : typeof e).join(", ");
		throw TypeError(`${t}[${n}]`);
	}
}
var to = (e) => Array.isArray(e) ? e : [e];
function no(e) {
	let t = Array.isArray(e[0]) ? e[0] : e;
	return eo(t, "createSelector expects all input-selectors to be functions, but received the following types: "), t;
}
function ro(e, t) {
	let n = [], { length: r } = e;
	for (let i = 0; i < r; i++) n.push(e[i].apply(null, t));
	return n;
}
var io = class {
	constructor(e) {
		this.value = e;
	}
	deref() {
		return this.value;
	}
}, ao = typeof WeakRef > "u" ? io : WeakRef, oo = 0, so = 1;
function co() {
	return {
		s: oo,
		v: void 0,
		o: null,
		p: null
	};
}
function lo(e) {
	return e instanceof ao ? e.deref() : e;
}
function uo(e, t = {}) {
	let n = co(), { resultEqualityCheck: r } = t, i, a = 0;
	function o() {
		let t = n, { length: o } = arguments;
		for (let e = 0, n = o; e < n; e++) {
			let n = arguments[e];
			if (typeof n == "function" || typeof n == "object" && n) {
				let e = t.o;
				e === null && (t.o = e = /* @__PURE__ */ new WeakMap());
				let r = e.get(n);
				r === void 0 ? (t = co(), e.set(n, t)) : t = r;
			} else {
				let e = t.p;
				e === null && (t.p = e = /* @__PURE__ */ new Map());
				let r = e.get(n);
				r === void 0 ? (t = co(), e.set(n, t)) : t = r;
			}
		}
		let s = t, c;
		if (t.s === so) c = t.v;
		else if (c = e.apply(null, arguments), a++, r) {
			let e = lo(i);
			e != null && r(e, c) && (c = e, a !== 0 && a--), i = typeof c == "object" && c || typeof c == "function" ? /* @__PURE__ */ new ao(c) : c;
		}
		return s.s = so, s.v = c, c;
	}
	return o.clearCache = () => {
		n = co(), o.resetResultsCount();
	}, o.resultsCount = () => a, o.resetResultsCount = () => {
		a = 0;
	}, o;
}
function fo(e, ...t) {
	let n = typeof e == "function" ? {
		memoize: e,
		memoizeOptions: t
	} : e, r = (...e) => {
		let t = 0, r = 0, i, a = {}, o = e.pop();
		typeof o == "object" && (a = o, o = e.pop()), $a(o, `createSelector expects an output function after the inputs, but received: [${typeof o}]`);
		let { memoize: s, memoizeOptions: c = [], argsMemoize: l = uo, argsMemoizeOptions: u = [] } = {
			...n,
			...a
		}, d = to(c), f = to(u), p = no(e), m = s(function() {
			return t++, o.apply(null, arguments);
		}, ...d), h = l(function() {
			r++;
			let e = ro(p, arguments);
			return i = m.apply(null, e), i;
		}, ...f);
		return Object.assign(h, {
			resultFunc: o,
			memoizedResultFunc: m,
			dependencies: p,
			dependencyRecomputations: () => r,
			resetDependencyRecomputations: () => {
				r = 0;
			},
			lastResult: () => i,
			recomputations: () => t,
			resetRecomputations: () => {
				t = 0;
			},
			memoize: s,
			argsMemoize: l
		});
	};
	return Object.assign(r, { withTypes: () => r }), r;
}
var H = /* @__PURE__ */ fo(uo);
// node_modules/es-toolkit/dist/array/flatten.mjs
function po(e, t = 1) {
	let n = [], r = Math.floor(t), i = (e, t) => {
		for (let a = 0; a < e.length; a++) {
			let o = e[a];
			Array.isArray(o) && t < r ? i(o, t + 1) : n.push(o);
		}
	};
	return i(e, 0), n;
}
// node_modules/es-toolkit/dist/compat/_internal/isIterateeCall.mjs
function mo(e, t, n) {
	return Oa(n) && (typeof t == "number" && Hi(n) && Ba(t) && t < n.length || typeof t == "string" && t in n) ? Da(n[t], e) : !1;
}
// node_modules/es-toolkit/dist/compat/_internal/compareValues.mjs
function ho(e) {
	return typeof e == "symbol" ? 1 : e === null ? 2 : e === void 0 ? 3 : e === e ? 0 : 4;
}
var go = (e, t, n) => {
	if (e !== t) {
		let r = ho(e), i = ho(t);
		if (r === i && r === 0) {
			if (e < t) return n === "desc" ? 1 : -1;
			if (e > t) return n === "desc" ? -1 : 1;
		}
		return n === "desc" ? i - r : r - i;
	}
	return 0;
}, _o = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, vo = /^\w*$/;
function yo(e, t) {
	return Array.isArray(e) ? !1 : typeof e == "number" || typeof e == "boolean" || e == null || Fe(e) ? !0 : typeof e == "string" && (vo.test(e) || !_o.test(e)) || t != null && Object.hasOwn(t, e);
}
// node_modules/es-toolkit/dist/compat/array/orderBy.mjs
function bo(e, t, n, r) {
	if (e == null) return [];
	n = r ? void 0 : n, Array.isArray(e) || (e = Hi(e) ? Array.from(e) : Object.values(e)), Array.isArray(t) || (t = t == null ? [null] : [t]), t.length === 0 && (t = [null]), Array.isArray(n) || (n = n == null ? [] : [n]), n = n.map((e) => String(e));
	let i = (e, t) => {
		let n = e, r = 0;
		for (; r < t.length && n != null; ++r) n = n[t[r]];
		return r > 0 && r === t.length ? n : void 0;
	}, a = (e, t) => {
		if (e == null) return t;
		if (t != null) return typeof e == "object" && "key" in e ? Object.hasOwn(t, e.key) ? t[e.key] : i(t, e.path) : typeof e == "function" ? e(t) : Array.isArray(e) ? i(t, e) : t[e];
	}, o = t.map((e) => (Array.isArray(e) && e.length === 1 && (e = e[0]), e == null || typeof e == "function" || Array.isArray(e) || yo(e) ? e : {
		key: e,
		path: Re(e)
	}));
	return e.map((e) => ({
		original: e,
		criteria: o.map((t) => a(t, e))
	})).slice().sort((e, t) => {
		for (let r = 0; r < o.length; r++) {
			let i = go(e.criteria[r], t.criteria[r], n[r]);
			if (i !== 0) return i;
		}
		return 0;
	}).map((e) => e.original);
}
// node_modules/es-toolkit/dist/compat/array/sortBy.mjs
function xo(e, ...t) {
	let n = t.length;
	return n > 1 && mo(e, t[0], t[1]) ? t = [] : n > 2 && mo(t[0], t[1], t[2]) && (t = [t[0]]), bo(e, po(t), ["asc"]);
}
// node_modules/recharts/es6/state/selectors/legendSelectors.js
var So = (e) => e.legend.settings, Co = (e) => e.legend.size, wo = H([(e) => e.legend.payload, So], (e, t) => {
	var n = t.itemSorter, r = e.flat(1);
	return n ? xo(r, n) : r;
});
// node_modules/recharts/es6/context/legendPayloadContext.js
function To() {
	return V(wo);
}
// node_modules/es-toolkit/dist/function/debounce.mjs
function Eo(e, t, { signal: n, edges: r } = {}) {
	let i, a = null, o = r != null && r.includes("leading"), s = r == null || r.includes("trailing"), c = () => {
		a !== null && (e.apply(i, a), i = void 0, a = null);
	}, l = () => {
		s && c(), p();
	}, u = null, d = () => {
		u != null && clearTimeout(u), u = setTimeout(() => {
			u = null, l();
		}, t);
	}, f = () => {
		u !== null && (clearTimeout(u), u = null);
	}, p = () => {
		f(), i = void 0, a = null;
	}, m = () => {
		c();
	}, h = function(...e) {
		if (n?.aborted) return;
		i = this, a = e;
		let t = u == null;
		d(), o && t && c();
	};
	return h.schedule = d, h.cancel = p, h.flush = m, n?.addEventListener("abort", p, { once: !0 }), h;
}
// node_modules/es-toolkit/dist/compat/function/debounce.mjs
function Do(e, t = 0, n = {}) {
	typeof n != "object" && (n = {});
	let { leading: r = !1, trailing: i = !0, maxWait: a } = n, o = [, ,];
	r && (o[0] = "leading"), i && (o[1] = "trailing");
	let s, c = null, l = Eo(function(...t) {
		s = e.apply(this, t), c = null;
	}, t, { edges: o }), u = function(...t) {
		return a != null && (c === null && (c = Date.now()), Date.now() - c >= a) ? ((r || i) && (s = e.apply(this, t)), c = Date.now(), l.cancel(), l.schedule(), s) : (l.apply(this, t), s);
	};
	return u.cancel = l.cancel, u.flush = () => (l.flush(), s), u;
}
// node_modules/es-toolkit/dist/compat/function/throttle.mjs
function Oo(e, t = 0, n = {}) {
	let { leading: r = !0, trailing: i = !0 } = n;
	return Do(e, t, {
		leading: r,
		maxWait: t,
		trailing: i
	});
}
// node_modules/recharts/es6/util/useElementSize.js
function ko(e, t) {
	return Po(e) || No(e, t) || jo(e, t) || Ao();
}
function Ao() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function jo(e, t) {
	if (e) {
		if (typeof e == "string") return Mo(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Mo(e, t) : void 0;
	}
}
function Mo(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function No(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function Po(e) {
	if (Array.isArray(e)) return e;
}
function Fo(e) {
	var t = parseFloat(e);
	return Number.isNaN(t) ? 0 : t;
}
function Io(e) {
	return e.endsWith("px");
}
function Lo(e, t) {
	if (e.getClientRects().length === 0 || !Io(t.width) || !Io(t.height)) return {
		width: e.offsetWidth,
		height: e.offsetHeight
	};
	var n = Fo(t.width), r = Fo(t.height);
	return t.boxSizing === "border-box" ? {
		width: n,
		height: r
	} : {
		width: n + Fo(t.paddingLeft) + Fo(t.paddingRight) + Fo(t.borderLeftWidth) + Fo(t.borderRightWidth),
		height: r + Fo(t.paddingTop) + Fo(t.paddingBottom) + Fo(t.borderTopWidth) + Fo(t.borderBottomWidth)
	};
}
function Ro(e, t) {
	var n = window.getComputedStyle(e);
	if (t === "border-box") return Lo(e, n);
	var r = Fo(n.paddingLeft) + Fo(n.paddingRight), i = Fo(n.paddingTop) + Fo(n.paddingBottom);
	return {
		width: Math.max(0, Math.round(e.clientWidth - r)),
		height: Math.max(0, Math.round(e.clientHeight - i))
	};
}
function zo(e, t, n) {
	return Math.abs(e.width - t.width) > n || Math.abs(e.height - t.height) > n;
}
function Bo(e) {
	var t = e.box, n = e.initialSize, r = e.observe, i = e.measureWithoutResizeObserver, a = i === void 0 || i, o = e.throttleMs, s = o === void 0 ? 0 : o, c = e.threshold, l = c === void 0 ? 0 : c, u = e.extraDependencies, d = u === void 0 ? [] : u, f = e.onResize, p = ko((0, P.useState)(n), 2), m = p[0], h = p[1], g = (0, P.useRef)(null), _ = (0, P.useRef)(null), v = (0, P.useRef)(f);
	(0, P.useLayoutEffect)(() => {
		v.current = f;
	});
	var y = !r || a || typeof ResizeObserver < "u", b = (0, P.useCallback)(() => {
		var e = g.current;
		if (e == null) return null;
		var n = Ro(e, t);
		return h((e) => zo(e, n, l) ? n : e), n;
	}, [t, l]), x = (0, P.useCallback)((e) => {
		var n;
		if (g.current = e, (n = _.current) == null || n.call(_), _.current = null, e != null && y && (b(), r && typeof ResizeObserver < "u")) {
			var i = () => {
				var e = b();
				if (e != null) {
					var t;
					(t = v.current) == null || t.call(v, e);
				}
			}, a = s > 0 ? Oo(i, s, {
				leading: !1,
				trailing: !0
			}) : null, o = new ResizeObserver(a ?? i);
			o.observe(e, { box: t }), _.current = () => {
				o.disconnect(), a?.cancel();
			};
		}
	}, [
		t,
		b,
		r,
		y,
		s
	]);
	return (0, P.useEffect)(() => {
		r && y && b();
	}, [
		b,
		r,
		y,
		...d
	]), [m, x];
}
// node_modules/redux/dist/redux.mjs
function Vo(e) {
	return `Minified Redux error #${e}; visit https://redux.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
var Ho = typeof Symbol == "function" && Symbol.observable || "@@observable", Uo = () => Math.random().toString(36).substring(7).split("").join("."), Wo = {
	INIT: `@@redux/INIT${/* @__PURE__ */ Uo()}`,
	REPLACE: `@@redux/REPLACE${/* @__PURE__ */ Uo()}`,
	PROBE_UNKNOWN_ACTION: () => `@@redux/PROBE_UNKNOWN_ACTION${Uo()}`
};
function Go(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t || Object.getPrototypeOf(e) === null;
}
function Ko(e, t, n) {
	if (typeof e != "function") throw Error(Vo(2));
	if (typeof t == "function" && typeof n == "function" || typeof n == "function" && typeof arguments[3] == "function") throw Error(Vo(0));
	if (typeof t == "function" && n === void 0 && (n = t, t = void 0), n !== void 0) {
		if (typeof n != "function") throw Error(Vo(1));
		return n(Ko)(e, t);
	}
	let r = e, i = t, a = /* @__PURE__ */ new Map(), o = a, s = 0, c = !1;
	function l() {
		o === a && (o = /* @__PURE__ */ new Map(), a.forEach((e, t) => {
			o.set(t, e);
		}));
	}
	function u() {
		if (c) throw Error(Vo(3));
		return i;
	}
	function d(e) {
		if (typeof e != "function") throw Error(Vo(4));
		if (c) throw Error(Vo(5));
		let t = !0;
		l();
		let n = s++;
		return o.set(n, e), function() {
			if (t) {
				if (c) throw Error(Vo(6));
				t = !1, l(), o.delete(n), a = null;
			}
		};
	}
	function f(e) {
		if (!Go(e)) throw Error(Vo(7));
		if (e.type === void 0) throw Error(Vo(8));
		if (typeof e.type != "string") throw Error(Vo(17));
		if (c) throw Error(Vo(9));
		try {
			c = !0, i = r(i, e);
		} finally {
			c = !1;
		}
		return (a = o).forEach((e) => {
			e();
		}), e;
	}
	function p(e) {
		if (typeof e != "function") throw Error(Vo(10));
		r = e, f({ type: Wo.REPLACE });
	}
	function m() {
		let e = d;
		return {
			subscribe(t) {
				if (typeof t != "object" || !t) throw Error(Vo(11));
				function n() {
					let e = t;
					e.next && e.next(u());
				}
				return n(), { unsubscribe: e(n) };
			},
			[Ho]() {
				return this;
			}
		};
	}
	return f({ type: Wo.INIT }), {
		dispatch: f,
		subscribe: d,
		getState: u,
		replaceReducer: p,
		[Ho]: m
	};
}
function qo(e) {
	Object.keys(e).forEach((t) => {
		let n = e[t];
		if (n(void 0, { type: Wo.INIT }) === void 0) throw Error(Vo(12));
		if (n(void 0, { type: Wo.PROBE_UNKNOWN_ACTION() }) === void 0) throw Error(Vo(13));
	});
}
function Jo(e) {
	let t = Object.keys(e), n = {};
	for (let r = 0; r < t.length; r++) {
		let i = t[r];
		typeof e[i] == "function" && (n[i] = e[i]);
	}
	let r = Object.keys(n), i;
	try {
		qo(n);
	} catch (e) {
		i = e;
	}
	return function(e = {}, t) {
		if (i) throw i;
		let a = !1, o = {};
		for (let i = 0; i < r.length; i++) {
			let s = r[i], c = n[s], l = e[s], u = c(l, t);
			if (u === void 0) throw t && t.type, Error(Vo(14));
			o[s] = u, a ||= u !== l;
		}
		return a ||= r.length !== Object.keys(e).length, a ? o : e;
	};
}
function Yo(...e) {
	return e.length === 0 ? (e) => e : e.length === 1 ? e[0] : e.reduce((e, t) => (...n) => e(t(...n)));
}
function Xo(...e) {
	return (t) => (n, r) => {
		let i = t(n, r), a = () => {
			throw Error(Vo(15));
		}, o = {
			getState: i.getState,
			dispatch: (e, ...t) => a(e, ...t)
		};
		return a = Yo(...e.map((e) => e(o)))(i.dispatch), {
			...i,
			dispatch: a
		};
	};
}
function Zo(e) {
	return Go(e) && "type" in e && typeof e.type == "string";
}
// node_modules/immer/dist/immer.mjs
var Qo = Symbol.for("immer-nothing"), $o = Symbol.for("immer-draftable"), es = Symbol.for("immer-state");
function ts(e, ...t) {
	throw Error(`[Immer] minified error nr: ${e}. Full error at: https://bit.ly/3cXEKWf`);
}
var ns = Object, rs = ns.getPrototypeOf, is = "constructor", as = "prototype", os = "configurable", ss = "enumerable", cs = "writable", ls = "value", us = (e) => !!e && !!e[es];
function ds(e) {
	return e ? ms(e) || xs(e) || !!e[$o] || !!e[is]?.[$o] || Ss(e) || Cs(e) : !1;
}
var fs = ns[as][is].toString(), ps = /* @__PURE__ */ new WeakMap();
function ms(e) {
	if (!e || !ws(e)) return !1;
	let t = rs(e);
	if (t === null || t === ns[as]) return !0;
	let n = ns.hasOwnProperty.call(t, is) && t[is];
	if (n === Object) return !0;
	if (!Ts(n)) return !1;
	let r = ps.get(n);
	return r === void 0 && (r = Function.toString.call(n), ps.set(n, r)), r === fs;
}
function hs(e, t, n = !0) {
	gs(e) === 0 ? (n ? Reflect.ownKeys(e) : ns.keys(e)).forEach((n) => {
		t(n, e[n], e);
	}) : e.forEach((n, r) => t(r, n, e));
}
function gs(e) {
	let t = e[es];
	return t ? t.type_ : xs(e) ? 1 : Ss(e) ? 2 : Cs(e) ? 3 : 0;
}
var _s = (e, t, n = gs(e)) => n === 2 ? e.has(t) : ns[as].hasOwnProperty.call(e, t), vs = (e, t, n = gs(e)) => n === 2 ? e.get(t) : e[t], ys = (e, t, n, r = gs(e)) => {
	r === 2 ? e.set(t, n) : r === 3 ? e.add(n) : e[t] = n;
};
function bs(e, t) {
	return e === t ? e !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
var xs = Array.isArray, Ss = (e) => e instanceof Map, Cs = (e) => e instanceof Set, ws = (e) => typeof e == "object", Ts = (e) => typeof e == "function", Es = (e) => typeof e == "boolean";
function Ds(e) {
	let t = +e;
	return Number.isInteger(t) && String(t) === e;
}
var Os = (e) => e.copy_ || e.base_, ks = (e) => e.modified_ ? e.copy_ : e.base_;
function As(e, t) {
	if (Ss(e)) return new Map(e);
	if (Cs(e)) return new Set(e);
	if (xs(e)) return Array[as].slice.call(e);
	let n = ms(e);
	if (t === !0 || t === "class_only" && !n) {
		let t = ns.getOwnPropertyDescriptors(e);
		delete t[es];
		let n = Reflect.ownKeys(t);
		for (let r = 0; r < n.length; r++) {
			let i = n[r], a = t[i];
			a[cs] === !1 && (a[cs] = !0, a[os] = !0), (a.get || a.set) && (t[i] = {
				[os]: !0,
				[cs]: !0,
				[ss]: a[ss],
				[ls]: e[i]
			});
		}
		return ns.create(rs(e), t);
	}
	{
		let t = rs(e);
		if (t !== null && n) return { ...e };
		let r = ns.create(t);
		return ns.assign(r, e);
	}
}
function js(e, t = !1) {
	return Ps(e) || us(e) || !ds(e) || (gs(e) > 1 && ns.defineProperties(e, {
		set: Ns,
		add: Ns,
		clear: Ns,
		delete: Ns
	}), ns.freeze(e), t && hs(e, (e, t) => {
		js(t, !0);
	}, !1)), e;
}
function Ms() {
	ts(2);
}
var Ns = { [ls]: Ms };
function Ps(e) {
	return e === null || !ws(e) || ns.isFrozen(e);
}
var Fs = "MapSet", Is = "Patches", Ls = "ArrayMethods", Rs = {};
function zs(e) {
	let t = Rs[e];
	return t || ts(0, e), t;
}
var Bs = (e) => !!Rs[e], Vs, Hs = () => Vs, Us = (e, t) => ({
	drafts_: [],
	parent_: e,
	immer_: t,
	canAutoFreeze_: !0,
	unfinalizedDrafts_: 0,
	handledSet_: /* @__PURE__ */ new Set(),
	processedForPatches_: /* @__PURE__ */ new Set(),
	mapSetPlugin_: Bs(Fs) ? zs(Fs) : void 0,
	arrayMethodsPlugin_: Bs(Ls) ? zs(Ls) : void 0
});
function Ws(e, t) {
	t && (e.patchPlugin_ = zs(Is), e.patches_ = [], e.inversePatches_ = [], e.patchListener_ = t);
}
function Gs(e) {
	Ks(e), e.drafts_.forEach(Js), e.drafts_ = null;
}
function Ks(e) {
	e === Vs && (Vs = e.parent_);
}
var qs = (e) => Vs = Us(Vs, e);
function Js(e) {
	let t = e[es];
	t.type_ === 0 || t.type_ === 1 ? t.revoke_() : t.revoked_ = !0;
}
function Ys(e, t) {
	t.unfinalizedDrafts_ = t.drafts_.length;
	let n = t.drafts_[0];
	if (e !== void 0 && e !== n) {
		n[es].modified_ && (Gs(t), ts(4)), ds(e) && (e = Xs(t, e));
		let { patchPlugin_: r } = t;
		r && r.generateReplacementPatches_(n[es].base_, e, t);
	} else e = Xs(t, n);
	return Zs(t, e, !0), Gs(t), t.patches_ && t.patchListener_(t.patches_, t.inversePatches_), e === Qo ? void 0 : e;
}
function Xs(e, t) {
	if (Ps(t)) return t;
	let n = t[es];
	if (!n) return ac(t, e.handledSet_, e);
	if (!$s(n, e)) return t;
	if (!n.modified_) return n.base_;
	if (!n.finalized_) {
		let { callbacks_: t } = n;
		if (t) for (; t.length > 0;) t.pop()(e);
		rc(n, e);
	}
	return n.copy_;
}
function Zs(e, t, n = !1) {
	!e.parent_ && e.immer_.autoFreeze_ && e.canAutoFreeze_ && js(t, n);
}
function Qs(e) {
	e.finalized_ = !0, e.scope_.unfinalizedDrafts_--;
}
var $s = (e, t) => e.scope_ === t, ec = [];
function tc(e, t, n, r) {
	let i = Os(e), a = e.type_;
	if (r !== void 0 && vs(i, r, a) === t) {
		ys(i, r, n, a);
		return;
	}
	if (!e.draftLocations_) {
		let t = e.draftLocations_ = /* @__PURE__ */ new Map();
		hs(i, (e, n) => {
			if (us(n)) {
				let r = t.get(n) || [];
				r.push(e), t.set(n, r);
			}
		});
	}
	let o = e.draftLocations_.get(t) ?? ec;
	for (let e of o) ys(i, e, n, a);
}
function nc(e, t, n) {
	e.callbacks_.push(function(r) {
		let i = t;
		if (!i || !$s(i, r)) return;
		r.mapSetPlugin_?.fixSetContents(i);
		let a = ks(i);
		tc(e, i.draft_ ?? i, a, n), rc(i, r);
	});
}
function rc(e, t) {
	if (e.modified_ && !e.finalized_ && (e.type_ === 3 || e.type_ === 1 && e.allIndicesReassigned_ || (e.assigned_?.size ?? 0) > 0)) {
		let { patchPlugin_: n } = t;
		if (n) {
			let r = n.getPath(e);
			r && n.generatePatches_(e, r, t);
		}
		Qs(e);
	}
}
function ic(e, t, n) {
	let { scope_: r } = e;
	if (us(n)) {
		let i = n[es];
		$s(i, r) && i.callbacks_.push(function() {
			mc(e), tc(e, n, ks(i), t);
		});
	} else ds(n) && e.callbacks_.push(function() {
		let i = Os(e);
		e.type_ === 3 ? i.has(n) && ac(n, r.handledSet_, r) : vs(i, t, e.type_) === n && r.drafts_.length > 1 && (e.assigned_.get(t) ?? !1) === !0 && e.copy_ && ac(vs(e.copy_, t, e.type_), r.handledSet_, r);
	});
}
function ac(e, t, n) {
	return !n.immer_.autoFreeze_ && n.unfinalizedDrafts_ < 1 || us(e) || t.has(e) || !ds(e) || Ps(e) || (t.add(e), hs(e, (r, i) => {
		if (us(i)) {
			let t = i[es];
			$s(t, n) && (ys(e, r, ks(t), e.type_), Qs(t));
		} else ds(i) && ac(i, t, n);
	})), e;
}
function oc(e, t) {
	let n = xs(e), r = {
		type_: +!!n,
		scope_: t ? t.scope_ : Hs(),
		modified_: !1,
		finalized_: !1,
		assigned_: void 0,
		parent_: t,
		base_: e,
		draft_: null,
		copy_: null,
		revoke_: null,
		isManual_: !1,
		callbacks_: void 0
	}, i = r, a = sc;
	n && (i = [r], a = cc);
	let { revoke: o, proxy: s } = Proxy.revocable(i, a);
	return r.draft_ = s, r.revoke_ = o, [s, r];
}
var sc = {
	get(e, t) {
		if (t === es) return e;
		let n = e.scope_.arrayMethodsPlugin_, r = e.type_ === 1 && typeof t == "string";
		if (r && n?.isArrayOperationMethod(t)) return n.createMethodInterceptor(e, t);
		let i = Os(e);
		if (!_s(i, t, e.type_)) return dc(e, i, t);
		let a = i[t];
		if (e.finalized_ || !ds(a) || r && e.operationMethod && n?.isMutatingArrayMethod(e.operationMethod) && Ds(t)) return a;
		if (a === lc(e.base_, t) || uc(e, t, a)) {
			mc(e);
			let n = e.type_ === 1 ? +t : t, r = gc(e.scope_, a, e, n);
			return e.copy_[n] = r;
		}
		return a;
	},
	has(e, t) {
		return t in Os(e);
	},
	ownKeys(e) {
		return Reflect.ownKeys(Os(e));
	},
	set(e, t, n) {
		let r = fc(Os(e), t);
		if (r?.set) return r.set.call(e.draft_, n), !0;
		if (!e.modified_) {
			let r = lc(Os(e), t), i = r?.[es];
			if (i && i.base_ === n) return e.copy_[t] = n, e.assigned_.delete(t), !0;
			if (bs(n, r) && (n !== void 0 || _s(e.base_, t, e.type_))) return !0;
			mc(e), pc(e);
		}
		return e.copy_[t] === n && (n !== void 0 || _s(e.copy_, t, e.type_)) || Number.isNaN(n) && Number.isNaN(e.copy_[t]) || (e.copy_[t] = n, e.assigned_.set(t, !0), ic(e, t, n)), !0;
	},
	deleteProperty(e, t) {
		return mc(e), lc(e.base_, t) !== void 0 || t in e.base_ ? (e.assigned_.set(t, !1), pc(e)) : e.assigned_.delete(t), e.copy_ && delete e.copy_[t], !0;
	},
	getOwnPropertyDescriptor(e, t) {
		let n = Os(e), r = Reflect.getOwnPropertyDescriptor(n, t);
		return r && {
			[cs]: !0,
			[os]: e.type_ !== 1 || t !== "length",
			[ss]: r[ss],
			[ls]: n[t]
		};
	},
	defineProperty() {
		ts(11);
	},
	getPrototypeOf(e) {
		return rs(e.base_);
	},
	setPrototypeOf() {
		ts(12);
	}
}, cc = {};
for (let e in sc) {
	let t = sc[e];
	cc[e] = function() {
		let e = arguments;
		return e[0] = e[0][0], t.apply(this, e);
	};
}
cc.deleteProperty = function(e, t) {
	return cc.set.call(this, e, t, void 0);
}, cc.set = function(e, t, n) {
	return sc.set.call(this, e[0], t, n, e[0]);
};
function lc(e, t) {
	let n = e[es];
	return (n ? Os(n) : e)[t];
}
function uc(e, t, n) {
	return e.type_ !== 1 || !e.allIndicesReassigned_ || e.assigned_?.get(t) || !ds(n) || n[es] ? !1 : e.baseRefs_.has(n);
}
function dc(e, t, n) {
	let r = fc(t, n);
	return r ? ls in r ? r[ls] : r.get?.call(e.draft_) : void 0;
}
function fc(e, t) {
	if (!(t in e)) return;
	let n = rs(e);
	for (; n;) {
		let e = Object.getOwnPropertyDescriptor(n, t);
		if (e) return e;
		n = rs(n);
	}
}
function pc(e) {
	e.modified_ || (e.modified_ = !0, e.parent_ && pc(e.parent_));
}
function mc(e) {
	e.copy_ ||= (e.assigned_ = /* @__PURE__ */ new Map(), As(e.base_, e.scope_.immer_.useStrictShallowCopy_));
}
var hc = class {
	constructor(e) {
		this.autoFreeze_ = !0, this.useStrictShallowCopy_ = !1, this.useStrictIteration_ = !1, this.produce = (e, t, n) => {
			if (Ts(e) && !Ts(t)) {
				let n = t;
				t = e;
				let r = this;
				return function(e = n, ...i) {
					return r.produce(e, (e) => t.call(this, e, ...i));
				};
			}
			Ts(t) || ts(6), n !== void 0 && !Ts(n) && ts(7);
			let r;
			if (ds(e)) {
				let i = qs(this), a = gc(i, e, void 0), o = !0;
				try {
					r = t(a), o = !1;
				} finally {
					o ? Gs(i) : Ks(i);
				}
				return Ws(i, n), Ys(r, i);
			}
			if (!e || !ws(e)) {
				if (r = t(e), r === void 0 && (r = e), r === Qo && (r = void 0), this.autoFreeze_ && js(r, !0), n) {
					let t = [], i = [];
					zs(Is).generateReplacementPatches_(e, r, {
						patches_: t,
						inversePatches_: i
					}), n(t, i);
				}
				return r;
			}
			ts(1, e);
		}, this.produceWithPatches = (e, t) => {
			if (Ts(e)) return (t, ...n) => this.produceWithPatches(t, (t) => e(t, ...n));
			let n, r;
			return [
				this.produce(e, t, (e, t) => {
					n = e, r = t;
				}),
				n,
				r
			];
		}, Es(e?.autoFreeze) && this.setAutoFreeze(e.autoFreeze), Es(e?.useStrictShallowCopy) && this.setUseStrictShallowCopy(e.useStrictShallowCopy), Es(e?.useStrictIteration) && this.setUseStrictIteration(e.useStrictIteration);
	}
	createDraft(e) {
		ds(e) || ts(8), us(e) && (e = _c(e));
		let t = qs(this), n = gc(t, e, void 0);
		return n[es].isManual_ = !0, Ks(t), n;
	}
	finishDraft(e, t) {
		let n = e && e[es];
		n && n.isManual_ || ts(9);
		let { scope_: r } = n;
		return Ws(r, t), Ys(void 0, r);
	}
	setAutoFreeze(e) {
		this.autoFreeze_ = e;
	}
	setUseStrictShallowCopy(e) {
		this.useStrictShallowCopy_ = e;
	}
	setUseStrictIteration(e) {
		this.useStrictIteration_ = e;
	}
	shouldUseStrictIteration() {
		return this.useStrictIteration_;
	}
	applyPatches(e, t) {
		let n;
		for (n = t.length - 1; n >= 0; n--) {
			let r = t[n];
			if (r.path.length === 0 && r.op === "replace") {
				e = r.value;
				break;
			}
		}
		n > -1 && (t = t.slice(n + 1));
		let r = zs(Is).applyPatches_;
		return us(e) ? r(e, t) : this.produce(e, (e) => r(e, t));
	}
};
function gc(e, t, n, r) {
	let [i, a] = Ss(t) ? zs(Fs).proxyMap_(t, n) : Cs(t) ? zs(Fs).proxySet_(t, n) : oc(t, n);
	return (n?.scope_ ?? Hs()).drafts_.push(i), a.callbacks_ = n?.callbacks_ ?? [], a.key_ = r, n && r !== void 0 ? nc(n, a, r) : a.callbacks_.push(function(e) {
		e.mapSetPlugin_?.fixSetContents(a);
		let { patchPlugin_: t } = e;
		a.modified_ && t && t.generatePatches_(a, [], e);
	}), i;
}
function _c(e) {
	return us(e) || ts(10, e), vc(e);
}
function vc(e) {
	if (!ds(e) || Ps(e)) return e;
	let t = e[es], n, r = !0;
	if (t) {
		if (!t.modified_) return t.base_;
		t.finalized_ = !0, n = As(e, t.scope_.immer_.useStrictShallowCopy_), r = t.scope_.immer_.shouldUseStrictIteration();
	} else n = As(e, !0);
	return hs(n, (e, t) => {
		ys(n, e, vc(t));
	}, r), t && (t.finalized_ = !1), n;
}
globalThis.Iterator?.from;
var yc = new hc().produce, U = (e) => e;
// node_modules/redux-thunk/dist/redux-thunk.mjs
function bc(e) {
	return ({ dispatch: t, getState: n }) => (r) => (i) => typeof i == "function" ? i(t, n, e) : r(i);
}
var xc = bc(), Sc = bc, Cc = typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ ? window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ : function() {
	if (arguments.length !== 0) return typeof arguments[0] == "object" ? Yo : Yo.apply(null, arguments);
};
typeof window < "u" && window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__;
function wc(e, t) {
	function n(...n) {
		if (t) {
			let r = t(...n);
			if (!r) throw Error(Ml(0));
			return {
				type: e,
				payload: r.payload,
				..."meta" in r && { meta: r.meta },
				..."error" in r && { error: r.error }
			};
		}
		return {
			type: e,
			payload: n[0]
		};
	}
	return n.toString = () => `${e}`, n.type = e, n.match = (t) => Zo(t) && t.type === e, n;
}
var Tc = class e extends Array {
	constructor(...t) {
		super(...t), Object.setPrototypeOf(this, e.prototype);
	}
	static get [Symbol.species]() {
		return e;
	}
	concat(...e) {
		return super.concat.apply(this, e);
	}
	prepend(...t) {
		return t.length === 1 && Array.isArray(t[0]) ? new e(...t[0].concat(this)) : new e(...t.concat(this));
	}
};
function Ec(e) {
	return ds(e) ? yc(e, () => {}) : e;
}
function Dc(e, t, n) {
	return e.has(t) ? e.get(t) : e.set(t, n(t)).get(t);
}
function Oc(e) {
	return typeof e == "boolean";
}
var kc = () => function(e) {
	let { thunk: t = !0, immutableCheck: n = !0, serializableCheck: r = !0, actionCreatorCheck: i = !0 } = e ?? {}, a = new Tc();
	return t && (Oc(t) ? a.push(xc) : a.push(Sc(t.extraArgument))), a;
}, Ac = "RTK_autoBatch", W = () => (e) => ({
	payload: e,
	meta: { [Ac]: !0 }
}), jc = (e) => (t) => {
	setTimeout(t, e);
}, Mc = (e, t) => (n) => {
	let r = !1, i = () => {
		r || (r = !0, cancelAnimationFrame(a), clearTimeout(o), n());
	}, a = e(i), o = setTimeout(i, t);
}, Nc = (e = { type: "raf" }) => (t) => (...n) => {
	let r = t(...n), i = !0, a = !1, o = !1, s = /* @__PURE__ */ new Set(), c = e.type === "tick" ? queueMicrotask : e.type === "raf" ? typeof window < "u" && window.requestAnimationFrame ? Mc(window.requestAnimationFrame, 100) : jc(10) : e.type === "callback" ? e.queueNotification : jc(e.timeout), l = () => {
		o = !1, a && (a = !1, s.forEach((e) => e()));
	};
	return Object.assign({}, r, {
		subscribe(e) {
			let t = r.subscribe(() => i && e());
			return s.add(e), () => {
				t(), s.delete(e);
			};
		},
		dispatch(e) {
			try {
				return i = !e?.meta?.[Ac], a = !i, a && (o || (o = !0, c(l))), r.dispatch(e);
			} finally {
				i = !0;
			}
		}
	});
}, Pc = (e) => function(t) {
	let { autoBatch: n = !0 } = t ?? {}, r = new Tc(e);
	return n && r.push(Nc(typeof n == "object" ? n : void 0)), r;
};
function Fc(e) {
	let t = kc(), { reducer: n = void 0, middleware: r, devTools: i = !0, duplicateMiddlewareCheck: a = !0, preloadedState: o = void 0, enhancers: s = void 0 } = e || {}, c;
	if (typeof n == "function") c = n;
	else if (Go(n)) c = Jo(n);
	else throw Error(Ml(1));
	let l;
	l = typeof r == "function" ? r(t) : t();
	let u = Yo;
	i && (u = Cc({
		trace: !1,
		...typeof i == "object" && i
	}));
	let d = Pc(Xo(...l)), f = typeof s == "function" ? s(d) : d(), p = u(...f);
	return Ko(c, o, p);
}
function Ic(e) {
	let t = {}, n = [], r, i = {
		addCase(e, n) {
			let r = typeof e == "string" ? e : e.type;
			if (!r) throw Error(Ml(28));
			if (r in t) throw Error(Ml(29));
			return t[r] = n, i;
		},
		addAsyncThunk(e, r) {
			return r.pending && (t[e.pending.type] = r.pending), r.rejected && (t[e.rejected.type] = r.rejected), r.fulfilled && (t[e.fulfilled.type] = r.fulfilled), r.settled && n.push({
				matcher: e.settled,
				reducer: r.settled
			}), i;
		},
		addMatcher(e, t) {
			return n.push({
				matcher: e,
				reducer: t
			}), i;
		},
		addDefaultCase(e) {
			return r = e, i;
		}
	};
	return e(i), [
		t,
		n,
		r
	];
}
function Lc(e) {
	return typeof e == "function";
}
function Rc(e, t) {
	let [n, r, i] = Ic(t), a;
	if (Lc(e)) a = () => Ec(e());
	else {
		let t = Ec(e);
		a = () => t;
	}
	function o(e = a(), t) {
		let o = [n[t.type], ...r.filter(({ matcher: e }) => e(t)).map(({ reducer: e }) => e)];
		return o.filter((e) => !!e).length === 0 && (o = [i]), o.reduce((e, n) => {
			if (n) {
				if (us(e)) {
					let r = n(e, t);
					return r === void 0 ? e : r;
				}
				if (ds(e)) return yc(e, (e) => n(e, t));
				{
					let r = n(e, t);
					if (r === void 0) {
						if (e === null) return e;
						throw Error("A case reducer on a non-draftable value must not return undefined");
					}
					return r;
				}
			}
			return e;
		}, e);
	}
	return o.getInitialState = a, o;
}
var zc = "ModuleSymbhasOwnPr-0123456789ABCDEFGHNRVfgctiUvz_KqYTJkLxpZXIjQW", Bc = (e = 21) => {
	let t = "", n = e;
	for (; n--;) t += zc[Math.random() * 64 | 0];
	return t;
}, Vc = /* @__PURE__ */ Symbol.for("rtk-slice-createasyncthunk");
function Hc(e, t) {
	return `${e}/${t}`;
}
function Uc({ creators: e } = {}) {
	let t = e?.asyncThunk?.[Vc];
	return function(e) {
		let { name: n, reducerPath: r = n } = e;
		if (!n) throw Error(Ml(11));
		let i = (typeof e.reducers == "function" ? e.reducers(Kc()) : e.reducers) || {}, a = Object.keys(i), o = {
			sliceCaseReducersByName: {},
			sliceCaseReducersByType: {},
			actionCreators: {},
			sliceMatchers: []
		}, s = {
			addCase(e, t) {
				let n = typeof e == "string" ? e : e.type;
				if (!n) throw Error(Ml(12));
				if (n in o.sliceCaseReducersByType) throw Error(Ml(13));
				return o.sliceCaseReducersByType[n] = t, s;
			},
			addMatcher(e, t) {
				return o.sliceMatchers.push({
					matcher: e,
					reducer: t
				}), s;
			},
			exposeAction(e, t) {
				return o.actionCreators[e] = t, s;
			},
			exposeCaseReducer(e, t) {
				return o.sliceCaseReducersByName[e] = t, s;
			}
		};
		a.forEach((r) => {
			let a = i[r], o = {
				reducerName: r,
				type: Hc(n, r),
				createNotation: typeof e.reducers == "function"
			};
			Jc(a) ? Xc(o, a, s, t) : qc(o, a, s);
		});
		function c() {
			let [t = {}, n = [], r = void 0] = typeof e.extraReducers == "function" ? Ic(e.extraReducers) : [e.extraReducers], i = {
				...t,
				...o.sliceCaseReducersByType
			};
			return Rc(e.initialState, (e) => {
				for (let t in i) e.addCase(t, i[t]);
				for (let t of o.sliceMatchers) e.addMatcher(t.matcher, t.reducer);
				for (let t of n) e.addMatcher(t.matcher, t.reducer);
				r && e.addDefaultCase(r);
			});
		}
		let l = (e) => e, u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new WeakMap(), f;
		function p(e, t) {
			return f ||= c(), f(e, t);
		}
		function m() {
			return f ||= c(), f.getInitialState();
		}
		function h(t, n = !1) {
			function r(e) {
				let i = e[t];
				return i === void 0 && n && (i = Dc(d, r, m)), i;
			}
			function i(t = l) {
				return Dc(Dc(u, n, () => /* @__PURE__ */ new WeakMap()), t, () => {
					let r = {};
					for (let [i, a] of Object.entries(e.selectors ?? {})) r[i] = Wc(a, t, () => Dc(d, t, m), n);
					return r;
				});
			}
			return {
				reducerPath: t,
				getSelectors: i,
				get selectors() {
					return i(r);
				},
				selectSlice: r
			};
		}
		let g = {
			name: n,
			reducer: p,
			actions: o.actionCreators,
			caseReducers: o.sliceCaseReducersByName,
			getInitialState: m,
			...h(r),
			injectInto(e, { reducerPath: t, ...n } = {}) {
				let i = t ?? r;
				return e.inject({
					reducerPath: i,
					reducer: p
				}, n), {
					...g,
					...h(i, !0)
				};
			}
		};
		return g;
	};
}
function Wc(e, t, n, r) {
	function i(i, ...a) {
		let o = t(i);
		return o === void 0 && r && (o = n()), e(o, ...a);
	}
	return i.unwrapped = e, i;
}
var Gc = /* @__PURE__ */ Uc();
function Kc() {
	function e(e, t) {
		return {
			_reducerDefinitionType: "asyncThunk",
			payloadCreator: e,
			...t
		};
	}
	return e.withTypes = () => e, {
		reducer(e) {
			return Object.assign({ [e.name](...t) {
				return e(...t);
			} }[e.name], { _reducerDefinitionType: "reducer" });
		},
		preparedReducer(e, t) {
			return {
				_reducerDefinitionType: "reducerWithPrepare",
				prepare: e,
				reducer: t
			};
		},
		asyncThunk: e
	};
}
function qc({ type: e, reducerName: t, createNotation: n }, r, i) {
	let a, o;
	if ("reducer" in r) {
		if (n && !Yc(r)) throw Error(Ml(17));
		a = r.reducer, o = r.prepare;
	} else a = r;
	i.addCase(e, a).exposeCaseReducer(t, a).exposeAction(t, o ? wc(e, o) : wc(e));
}
function Jc(e) {
	return e._reducerDefinitionType === "asyncThunk";
}
function Yc(e) {
	return e._reducerDefinitionType === "reducerWithPrepare";
}
function Xc({ type: e, reducerName: t }, n, r, i) {
	if (!i) throw Error(Ml(18));
	let { payloadCreator: a, fulfilled: o, pending: s, rejected: c, settled: l, options: u } = n, d = i(e, a, u);
	r.exposeAction(t, d), o && r.addCase(d.fulfilled, o), s && r.addCase(d.pending, s), c && r.addCase(d.rejected, c), l && r.addMatcher(d.settled, l), r.exposeCaseReducer(t, {
		fulfilled: o || Zc,
		pending: s || Zc,
		rejected: c || Zc,
		settled: l || Zc
	});
}
function Zc() {}
var Qc = "task", $c = "listener", el = "completed", tl = "cancelled", nl = `task-${tl}`, rl = `task-${el}`, il = `${$c}-${tl}`, al = `${$c}-${el}`, ol = class {
	constructor(e) {
		this.code = e, this.message = `${Qc} ${tl} (reason: ${e})`;
	}
	code;
	name = "TaskAbortError";
	message;
}, sl = (e, t) => {
	if (typeof e != "function") throw TypeError(Ml(32));
}, cl = () => {}, ll = (e, t = cl) => (e.catch(t), e), ul = (e, t) => (e.addEventListener("abort", t, { once: !0 }), () => e.removeEventListener("abort", t)), dl = (e) => {
	if (e.aborted) throw new ol(e.reason);
};
function fl(e, t) {
	let n = cl;
	return new Promise((r, i) => {
		let a = () => i(new ol(e.reason));
		e.aborted ? a() : (n = ul(e, a), t.finally(() => n()).then(r, i));
	}).finally(() => {
		n = cl;
	});
}
var pl = async (e, t) => {
	try {
		return await Promise.resolve(), {
			status: "ok",
			value: await e()
		};
	} catch (e) {
		return {
			status: e instanceof ol ? "cancelled" : "rejected",
			error: e
		};
	} finally {
		t?.();
	}
}, ml = (e) => (t) => ll(fl(e, t).then((t) => (dl(e), t))), hl = (e) => {
	let t = ml(e);
	return (e) => t(new Promise((t) => setTimeout(t, e)));
}, { assign: gl } = Object, _l = {}, vl = "listenerMiddleware", yl = (e, t) => {
	let n = (t) => ul(e, () => t.abort(e.reason));
	return (r, i) => {
		sl(r, "taskExecutor");
		let a = new AbortController();
		n(a);
		let o = pl(async () => {
			dl(e), dl(a.signal);
			let t = await r({
				pause: ml(a.signal),
				delay: hl(a.signal),
				signal: a.signal
			});
			return dl(a.signal), t;
		}, () => a.abort(rl));
		return i?.autoJoin && t.push(o.catch(cl)), {
			result: ml(e)(o),
			cancel() {
				a.abort(nl);
			}
		};
	};
}, bl = (e, t) => {
	let n = async (n, r) => {
		dl(t);
		let i = () => {}, a = [new Promise((t, r) => {
			let a = e({
				predicate: n,
				effect: (e, n) => {
					n.unsubscribe(), t([
						e,
						n.getState(),
						n.getOriginalState()
					]);
				}
			});
			i = () => {
				a(), r();
			};
		})];
		r != null && a.push(new Promise((e) => setTimeout(e, r, null)));
		try {
			let e = await fl(t, Promise.race(a));
			return dl(t), e;
		} finally {
			i();
		}
	};
	return ((e, t) => ll(n(e, t)));
}, xl = (e) => {
	let { type: t, actionCreator: n, matcher: r, predicate: i, effect: a } = e;
	if (t) i = wc(t).match;
	else if (n) t = n.type, i = n.match;
	else if (r) i = r;
	else if (!i) throw Error(Ml(21));
	return sl(a, "options.listener"), {
		predicate: i,
		type: t,
		effect: a
	};
}, Sl = /* @__PURE__ */ gl((e) => {
	let { type: t, predicate: n, effect: r } = xl(e);
	return {
		id: Bc(),
		effect: r,
		type: t,
		predicate: n,
		pending: /* @__PURE__ */ new Set(),
		unsubscribe: () => {
			throw Error(Ml(22));
		}
	};
}, { withTypes: () => Sl }), Cl = (e, t) => {
	let { type: n, effect: r, predicate: i } = xl(t);
	return Array.from(e.values()).find((e) => (typeof n == "string" ? e.type === n : e.predicate === i) && e.effect === r);
}, wl = (e) => {
	e.pending.forEach((e) => {
		e.abort(il);
	});
}, Tl = (e, t) => () => {
	for (let e of t.keys()) wl(e);
	e.clear();
}, El = (e, t, n) => {
	try {
		e(t, n);
	} catch (e) {
		setTimeout(() => {
			throw e;
		}, 0);
	}
}, Dl = /* @__PURE__ */ gl(/* @__PURE__ */ wc(`${vl}/add`), { withTypes: () => Dl }), Ol = /* @__PURE__ */ wc(`${vl}/removeAll`), kl = /* @__PURE__ */ gl(/* @__PURE__ */ wc(`${vl}/remove`), { withTypes: () => kl }), Al = (...e) => {
	console.error(`${vl}/error`, ...e);
}, jl = (e = {}) => {
	let t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = (e) => {
		let t = n.get(e) ?? 0;
		n.set(e, t + 1);
	}, i = (e) => {
		let t = n.get(e) ?? 1;
		t === 1 ? n.delete(e) : n.set(e, t - 1);
	}, { extra: a, onError: o = Al } = e;
	sl(o, "onError");
	let s = (e) => (e.unsubscribe = () => t.delete(e.id), t.set(e.id, e), (t) => {
		e.unsubscribe(), t?.cancelActive && wl(e);
	}), c = ((e) => {
		let n = Cl(t, e) ?? Sl(e);
		return s(n);
	});
	gl(c, { withTypes: () => c });
	let l = (e) => {
		let n = Cl(t, e);
		return n && (n.unsubscribe(), e.cancelActive && wl(n)), !!n;
	};
	gl(l, { withTypes: () => l });
	let u = async (e, n, s, l) => {
		let u = new AbortController(), d = bl(c, u.signal), f = [];
		try {
			e.pending.add(u), r(e), await Promise.resolve(e.effect(n, gl({}, s, {
				getOriginalState: l,
				condition: (e, t) => d(e, t).then(Boolean),
				take: d,
				delay: hl(u.signal),
				pause: ml(u.signal),
				extra: a,
				signal: u.signal,
				fork: yl(u.signal, f),
				unsubscribe: e.unsubscribe,
				subscribe: () => {
					t.set(e.id, e);
				},
				cancelActiveListeners: () => {
					e.pending.forEach((e, t, n) => {
						e !== u && (e.abort(il), n.delete(e));
					});
				},
				cancel: () => {
					u.abort(il), e.pending.delete(u);
				},
				throwIfCancelled: () => {
					dl(u.signal);
				}
			})));
		} catch (e) {
			e instanceof ol || El(o, e, { raisedBy: "effect" });
		} finally {
			await Promise.all(f), u.abort(al), i(e), e.pending.delete(u);
		}
	}, d = Tl(t, n);
	return {
		middleware: (e) => (n) => (r) => {
			if (!Zo(r)) return n(r);
			if (Dl.match(r)) return c(r.payload);
			if (Ol.match(r)) {
				d();
				return;
			}
			if (kl.match(r)) return l(r.payload);
			let i = e.getState(), a = () => {
				if (i === _l) throw Error(Ml(23));
				return i;
			}, s;
			try {
				if (s = n(r), t.size > 0) {
					let n = e.getState(), s = Array.from(t.values());
					for (let t of s) {
						let s = !1;
						try {
							s = t.predicate(r, n, i);
						} catch (e) {
							s = !1, El(o, e, { raisedBy: "predicate" });
						}
						s && u(t, r, e, a);
					}
				}
			} finally {
				i = _l;
			}
			return s;
		},
		startListening: c,
		stopListening: l,
		clearListeners: d
	};
};
function Ml(e) {
	return `Minified Redux Toolkit error #${e}; visit https://redux-toolkit.js.org/Errors?code=${e} for the full message or use the non-minified dev environment for full errors. `;
}
// node_modules/recharts/es6/state/layoutSlice.js
var Nl = Gc({
	name: "chartLayout",
	initialState: {
		layoutType: "horizontal",
		width: 0,
		height: 0,
		margin: {
			top: 5,
			right: 5,
			bottom: 5,
			left: 5
		},
		scale: 1
	},
	reducers: {
		setLayout(e, t) {
			e.layoutType = t.payload;
		},
		setChartSize(e, t) {
			e.width = t.payload.width, e.height = t.payload.height;
		},
		setMargin(e, t) {
			e.margin.top = t.payload.top ?? 0, e.margin.right = t.payload.right ?? 0, e.margin.bottom = t.payload.bottom ?? 0, e.margin.left = t.payload.left ?? 0;
		},
		setScale(e, t) {
			e.scale = t.payload;
		}
	}
}), Pl = Nl.actions, Fl = Pl.setMargin, Il = Pl.setLayout, Ll = Pl.setChartSize, Rl = Pl.setScale, zl = Nl.reducer;
// node_modules/recharts/es6/util/getSliced.js
function Bl(e, t, n) {
	return Array.isArray(e) ? e.slice(t, n + 1) : e;
}
// node_modules/recharts/es6/util/isWellBehavedNumber.js
function G(e) {
	return Number.isFinite(e);
}
function Vl(e) {
	return typeof e == "number" && e > 0 && Number.isFinite(e);
}
// node_modules/recharts/es6/util/ChartUtils.js
var Hl = ["ignoreDataEntryColors"];
function Ul(e, t) {
	if (e == null) return {};
	var n, r, i = Wl(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Wl(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function Gl(e, t) {
	return Xl(e) || Yl(e, t) || ql(e, t) || Kl();
}
function Kl() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function ql(e, t) {
	if (e) {
		if (typeof e == "string") return Jl(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Jl(e, t) : void 0;
	}
}
function Jl(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Yl(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function Xl(e) {
	if (Array.isArray(e)) return e;
}
function Zl(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Ql(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Zl(Object(n), !0).forEach(function(t) {
			$l(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Zl(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function $l(e, t, n) {
	return (t = eu(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function eu(e) {
	var t = tu(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function tu(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function K(e, t, n) {
	if (R(e) || R(t)) return n;
	if (qe(t)) return ze(e, t, n);
	if (typeof t == "function") {
		var r = t(e);
		return r === void 0 ? n : r;
	}
	return n;
}
var nu = (e, t, n) => {
	if (t && n) {
		var r = n.width, i = n.height, a = t.align, o = t.verticalAlign, s = t.layout, c = t.position, l = t.offset, u = l === void 0 ? 0 : l;
		if (c != null) {
			if (ut(c)) {
				if (c === "top" && I(e.top)) return Ql(Ql({}, e), {}, { top: e.top + (i || 0) + u });
				if (c === "bottom" && I(e.bottom)) return Ql(Ql({}, e), {}, { bottom: e.bottom + (i || 0) + u });
				if (c === "left" && I(e.left)) return Ql(Ql({}, e), {}, { left: e.left + (r || 0) + u });
				if (c === "right" && I(e.right)) return Ql(Ql({}, e), {}, { right: e.right + (r || 0) + u });
			}
			return e;
		}
		if ((s === "vertical" || s === "horizontal" && o === "middle") && a !== "center" && I(e[a])) return Ql(Ql({}, e), {}, { [a]: e[a] + (r || 0) });
		if ((s === "horizontal" || s === "vertical" && a === "center") && o !== "middle" && I(e[o])) return Ql(Ql({}, e), {}, { [o]: e[o] + (i || 0) });
	}
	return e;
}, ru = (e, t) => e === "horizontal" && t === "xAxis" || e === "vertical" && t === "yAxis" || e === "centric" && t === "angleAxis" || e === "radial" && t === "radiusAxis", iu = (e, t, n, r) => {
	if (r) return e.map((e) => e.coordinate);
	var i, a, o = e.map((e) => (e.coordinate === t && (i = !0), e.coordinate === n && (a = !0), e.coordinate));
	return i || o.push(t), a || o.push(n), o;
}, au = (e, t, n) => {
	if (!e) return null;
	var r = e.duplicateDomain, i = e.type, a = e.range, o = e.scale, s = e.realScaleType, c = e.isCategorical, l = e.categoricalDomain, u = e.tickCount, d = e.ticks, f = e.niceTicks, p = e.axisType;
	if (!o) return null;
	var m = s === "scaleBand" && o.bandwidth ? o.bandwidth() / 2 : 2, h = (t || n) && i === "category" && o.bandwidth ? o.bandwidth() / m : 0;
	return p === "angleAxis" && a && a.length >= 2 && (h = a[0] > a[1] ? 2 * h : 0), t && (d || f) ? (d || f || []).map((e, t) => {
		var n = r ? r.indexOf(e) : e, i = o.map(n);
		return G(i) ? {
			coordinate: i + h,
			value: e,
			offset: h,
			index: t
		} : null;
	}).filter(et) : c && l ? l.map((e, t) => {
		var n = o.map(e);
		return G(n) ? {
			coordinate: n + h,
			value: e,
			index: t,
			offset: h
		} : null;
	}).filter(et) : o.ticks && !n && u != null ? o.ticks(u).map((e, t) => {
		var n = o.map(e);
		return G(n) ? {
			coordinate: n + h,
			value: e,
			index: t,
			offset: h
		} : null;
	}).filter(et) : o.domain().map((e, t) => {
		var n = o.map(e);
		return G(n) ? {
			coordinate: n + h,
			value: r ? r[e] : e,
			index: t,
			offset: h
		} : null;
	}).filter(et);
}, ou = (e, t) => {
	if (!t || t.length !== 2 || !I(t[0]) || !I(t[1])) return e;
	var n = Math.min(t[0], t[1]), r = Math.max(t[0], t[1]), i = [e[0], e[1]];
	return (!I(e[0]) || e[0] < n) && (i[0] = n), (!I(e[1]) || e[1] > r) && (i[1] = r), i[0] > r && (i[0] = r), i[1] < n && (i[1] = n), i;
}, su = {
	sign: (e) => {
		var t = e.length;
		if (!(t <= 0)) {
			var n = e[0]?.length;
			if (!(n == null || n <= 0)) for (var r = 0; r < n; ++r) for (var i = 0, a = 0, o = 0; o < t; ++o) {
				var s = e[o]?.[r];
				if (s != null) {
					var c = s[1], l = s[0], u = Ge(c) ? l : c;
					u >= 0 ? (s[0] = i, i += u, s[1] = i) : (s[0] = a, a += u, s[1] = a);
				}
			}
		}
	},
	expand: qn,
	none: Hn,
	silhouette: Jn,
	wiggle: Yn,
	positive: (e) => {
		var t = e.length;
		if (!(t <= 0)) {
			var n = e[0]?.length;
			if (!(n == null || n <= 0)) for (var r = 0; r < n; ++r) for (var i = 0, a = 0; a < t; ++a) {
				var o = e[a]?.[r];
				if (o != null) {
					var s = Ge(o[1]) ? o[0] : o[1];
					s >= 0 ? (o[0] = i, i += s, o[1] = i) : (o[0] = 0, o[1] = 0);
				}
			}
		}
	}
}, cu = (e, t, n) => {
	var r = su[n] ?? Hn, i = Kn().keys(t).value((e, t) => Number(K(e, t, 0))).order(Un).offset(r)(e);
	return i.forEach((n, r) => {
		n.forEach((n, i) => {
			var a = K(e[i], t[r], 0);
			Array.isArray(a) && a.length === 2 && I(a[0]) && I(a[1]) && (n[0] = a[0], n[1] = a[1]);
		});
	}), i;
};
function lu(e) {
	return e == null ? void 0 : String(e);
}
function uu(e, t, n, r) {
	var i = t?.[r];
	if (R(e)) return i;
	var a = K(n, e);
	return i?.value === a ? i : t && Qe(t, "value", a);
}
function du(e) {
	var t = e.axis, n = e.ticks, r = e.bandSize, i = e.entry, a = e.index, o = e.dataKey;
	if (t.type === "category") {
		var s = uu(t.dataKey, n, i, a);
		return s ? s.coordinate + r / 2 : null;
	}
	var c = K(i, R(o) ? t.dataKey : o), l = t.scale.map(c);
	return I(l) ? l : null;
}
var fu = (e) => {
	var t = e.axis, n = e.ticks, r = e.offset, i = e.bandSize, a = e.entry, o = e.index;
	if (t.type === "category") {
		var s = uu(t.dataKey, n, a, o);
		return s ? s.coordinate + r : null;
	}
	var c = K(a, t.dataKey, t.scale.domain()[o]);
	if (R(c)) return null;
	var l = t.scale.map(c);
	return I(l) ? l - i / 2 + r : null;
}, pu = (e) => {
	var t = e.numericAxis, n = t.scale.domain();
	if (t.type === "number") {
		var r = Math.min(n[0], n[1]), i = Math.max(n[0], n[1]);
		return r <= 0 && i >= 0 ? 0 : i < 0 ? i : r;
	}
	return n[0];
}, mu = (e) => {
	var t = 1e400, n = -1e400;
	for (var r of e.flat(2)) I(r) && (t = Math.min(t, r), n = Math.max(n, r));
	return [t, n];
}, hu = (e) => [e[0] === 1e400 ? 0 : e[0], e[1] === -1e400 ? 0 : e[1]], gu = (e, t, n) => {
	if (e != null && Object.keys(e).length !== 0) return hu(Object.keys(e).reduce((r, i) => {
		var a = e[i];
		if (!a) return r;
		var o = a.stackedData.reduce((e, r) => {
			var i = mu(Bl(r, t, n));
			return !G(i[0]) || !G(i[1]) ? e : [Math.min(e[0], i[0]), Math.max(e[1], i[1])];
		}, [1e400, -1e400]);
		return [Math.min(o[0], r[0]), Math.max(o[1], r[1])];
	}, [1e400, -1e400]));
}, _u = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, vu = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/, yu = (e, t, n) => {
	if (e && e.scale && e.scale.bandwidth) {
		var r = e.scale.bandwidth();
		if (!n || r > 0) return r;
	}
	if (e && t && t.length >= 2) {
		for (var i = xo(t, (e) => e.coordinate), a = [], o = 0, s = 1, c = i.length; s < c; s++) {
			var l = (i[s]?.coordinate || 0) - (i[s - 1]?.coordinate || 0);
			a.push(l), o = Math.max(l, o);
		}
		var u = o * 1e-4, d = 1e400;
		for (var f of a) f > u && (d = Math.min(f, d));
		return d === 1e400 ? 0 : d;
	}
	var p = t?.length === 1 ? t[0] : void 0;
	if (n && e?.scale != null && p != null) {
		var m = Gl(e.scale.range(), 2), h = m[0], g = h === void 0 ? 0 : h, _ = m[1], v = _ === void 0 ? 0 : _, y = p.coordinate, b = 2 * Math.min(Math.abs(y - g), Math.abs(v - y));
		if (b > 0) return b;
	}
	return n ? void 0 : 0;
};
function bu(e) {
	var t = e.tooltipEntrySettings, n = e.dataKey, r = e.payload, i = e.value, a = e.name;
	return t.ignoreDataEntryColors, Ql(Ql({}, Ul(t, Hl)), {}, {
		dataKey: n,
		payload: r,
		value: i,
		name: a
	});
}
function xu(e, t) {
	if (e != null) return String(e);
	if (typeof t == "string") return t;
}
var Su = (e, t) => {
	if (t === "horizontal") return e.relativeX;
	if (t === "vertical") return e.relativeY;
}, Cu = (e, t) => t === "centric" ? e.angle : e.radius, wu = (e) => e.layout.width, Tu = (e) => e.layout.height, Eu = (e) => e.layout.margin, Du = H((e) => e.cartesianAxis.xAxis, (e) => Object.values(e)), Ou = H((e) => e.cartesianAxis.yAxis, (e) => Object.values(e)), ku = "data-recharts-item-index", Au = "data-recharts-item-id";
// node_modules/recharts/es6/state/selectors/selectChartOffsetInternal.js
function ju(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Mu(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ju(Object(n), !0).forEach(function(t) {
			Nu(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ju(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Nu(e, t, n) {
	return (t = Pu(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Pu(e) {
	var t = Fu(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Fu(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Iu = (e) => e.brush.height;
function Lu(e) {
	return Ou(e).reduce((e, t) => t.orientation === "left" && !t.mirror && !t.hide ? e + (typeof t.width == "number" ? t.width : 60) : e, 0);
}
function Ru(e) {
	return Ou(e).reduce((e, t) => t.orientation === "right" && !t.mirror && !t.hide ? e + (typeof t.width == "number" ? t.width : 60) : e, 0);
}
function zu(e) {
	return Du(e).reduce((e, t) => t.orientation === "top" && !t.mirror && !t.hide ? e + (typeof t.height == "number" ? t.height : 30) : e, 0);
}
function Bu(e) {
	return Du(e).reduce((e, t) => t.orientation === "bottom" && !t.mirror && !t.hide ? e + (typeof t.height == "number" ? t.height : 30) : e, 0);
}
var Vu = H([
	wu,
	Tu,
	Eu,
	Iu,
	Lu,
	Ru,
	zu,
	Bu,
	So,
	Co
], (e, t, n, r, i, a, o, s, c, l) => {
	var u = {
		left: (n.left || 0) + i,
		right: (n.right || 0) + a
	}, d = Mu(Mu({}, {
		top: (n.top || 0) + o,
		bottom: (n.bottom || 0) + s
	}), u), f = d.bottom;
	d.bottom += r, d = nu(d, c, l);
	var p = e - d.left - d.right, m = t - d.top - d.bottom;
	return Mu(Mu({ brushBottom: f }, d), {}, {
		width: Math.max(p, 0),
		height: Math.max(m, 0)
	});
}), Hu = H(Vu, (e) => ({
	x: e.left,
	y: e.top,
	width: e.width,
	height: e.height
})), Uu = H(wu, Tu, (e, t) => ({
	x: 0,
	y: 0,
	width: e,
	height: t
})), Wu = /*#__PURE__*/ (0, P.createContext)(null), Gu = () => (0, P.useContext)(Wu) != null, Ku = (e) => e.brush, qu = H([
	Ku,
	Vu,
	Eu
], (e, t, n) => ({
	height: e.height,
	x: I(e.x) ? e.x : t.left,
	y: I(e.y) ? e.y : t.top + t.height + t.brushBottom - (n?.bottom || 0),
	width: I(e.width) ? e.width : t.width
})), Ju = function(e, t) {
	var n = [...arguments].slice(2);
	if (typeof console < "u" && console.warn && (t === void 0 && console.warn("LogUtils requires an error message argument"), !e)) {
		if (t === void 0) console.warn("Minified exception occurred; use the non-minified dev environment for the full error message and additional helpful warnings.");
		else {
			var r = 0;
			console.warn(t.replace(/%s/g, () => n[r++]));
		}
	}
}, Yu = {
	width: "100%",
	height: "100%",
	debounce: 0,
	minWidth: 0,
	initialDimension: {
		width: -1,
		height: -1
	}
}, Xu = (e, t, n) => {
	var r = n.width, i = r === void 0 ? Yu.width : r, a = n.height, o = a === void 0 ? Yu.height : a, s = n.aspect, c = n.maxHeight, l = Ke(i) ? e : Number(i), u = Ke(o) ? t : Number(o);
	return s && s > 0 && (l ? u = l / s : u && (l = u * s), c && u != null && u > c && (u = c)), {
		calculatedWidth: l,
		calculatedHeight: u
	};
}, Zu = {
	width: 0,
	height: 0,
	overflow: "visible"
}, Qu = {
	width: 0,
	overflowX: "visible"
}, $u = {
	height: 0,
	overflowY: "visible"
}, ed = {}, td = (e) => {
	var t = e.width, n = e.height, r = Ke(t), i = Ke(n);
	return r && i ? Zu : r ? Qu : i ? $u : ed;
};
function nd(e) {
	var t = e.width, n = e.height, r = e.aspect, i = t, a = n;
	return i === void 0 && a === void 0 ? (i = Yu.width, a = Yu.height) : i === void 0 ? i = r && r > 0 ? void 0 : Yu.width : a === void 0 && (a = r && r > 0 ? void 0 : Yu.height), {
		width: i,
		height: a
	};
}
// node_modules/recharts/es6/component/ResponsiveContainer.js
var rd = [
	"aspect",
	"initialDimension",
	"width",
	"height",
	"minWidth",
	"minHeight",
	"maxHeight",
	"children",
	"debounce",
	"id",
	"className",
	"onResize",
	"style"
];
function id() {
	return id = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, id.apply(null, arguments);
}
function ad(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function od(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ad(Object(n), !0).forEach(function(t) {
			sd(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ad(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function sd(e, t, n) {
	return (t = cd(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function cd(e) {
	var t = ld(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ld(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function ud(e, t) {
	return hd(e) || md(e, t) || fd(e, t) || dd();
}
function dd() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function fd(e, t) {
	if (e) {
		if (typeof e == "string") return pd(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? pd(e, t) : void 0;
	}
}
function pd(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function md(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function hd(e) {
	if (Array.isArray(e)) return e;
}
function gd(e, t) {
	if (e == null) return {};
	var n, r, i = _d(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function _d(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var vd = /*#__PURE__*/ (0, P.createContext)(Yu.initialDimension);
function yd(e) {
	return Vl(e.width) && Vl(e.height);
}
function bd(e) {
	var t = e.children, n = e.width, r = e.height, i = (0, P.useMemo)(() => ({
		width: n,
		height: r
	}), [n, r]);
	return yd(i) ? /*#__PURE__*/ P.createElement(vd.Provider, { value: i }, t) : null;
}
var xd = () => (0, P.useContext)(vd), Sd = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n = e.aspect, r = e.initialDimension, i = r === void 0 ? Yu.initialDimension : r, a = e.width, o = e.height, s = e.minWidth, c = s === void 0 ? Yu.minWidth : s, l = e.minHeight, u = e.maxHeight, d = e.children, f = e.debounce, p = f === void 0 ? Yu.debounce : f, m = e.id, h = e.className, g = e.onResize, _ = e.style, v = _ === void 0 ? {} : _, y = gd(e, rd), b = (0, P.useRef)(null);
	(0, P.useImperativeHandle)(t, () => b.current);
	var x = ud(Bo({
		box: "content-box",
		initialSize: i,
		observe: !0,
		measureWithoutResizeObserver: !1,
		throttleMs: p,
		onResize: (e) => g?.(e.width, e.height)
	}), 2), S = x[0], C = S.width, w = S.height, T = x[1], E = (0, P.useCallback)((e) => {
		b.current = e, T(e);
	}, [T]);
	Ju(!n || n > 0, "The aspect(%s) must be greater than zero.", n);
	var D = Xu(C, w, {
		width: a,
		height: o,
		aspect: n,
		maxHeight: u
	}), O = D.calculatedWidth, k = D.calculatedHeight;
	return Ju(C < 0 || w < 0 || O != null && O > 0 || k != null && k > 0, "The width(%s) and height(%s) of chart should be greater than 0,\n       please check the style of container, or the props width(%s) and height(%s),\n       or add a minWidth(%s) or minHeight(%s) or use aspect(%s) to control the\n       height and width.", O, k, a, o, c, l, n), /*#__PURE__*/ P.createElement("div", id({
		id: m ? `${m}` : void 0,
		className: F("recharts-responsive-container", h),
		style: od(od({}, v), {}, {
			width: a,
			height: o,
			minWidth: c,
			minHeight: l,
			maxHeight: u
		}),
		ref: E
	}, y), /*#__PURE__*/ P.createElement("div", { style: td({
		width: a,
		height: o
	}) }, /*#__PURE__*/ P.createElement(bd, {
		width: O,
		height: k
	}, d)));
}), Cd = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n = xd();
	if (Vl(n.width) && Vl(n.height)) return e.children;
	var r = nd({
		width: e.width,
		height: e.height,
		aspect: e.aspect
	}), i = r.width, a = r.height, o = Xu(void 0, void 0, {
		width: i,
		height: a,
		aspect: e.aspect,
		maxHeight: e.maxHeight
	}), s = o.calculatedWidth, c = o.calculatedHeight;
	return I(s) && I(c) ? /*#__PURE__*/ P.createElement(bd, {
		width: s,
		height: c
	}, e.children) : /*#__PURE__*/ P.createElement(Sd, id({}, e, {
		width: i,
		height: a,
		ref: t
	}));
}), wd = () => {
	var e = Gu(), t = V(Hu), n = V(qu), r = V(Ku)?.padding;
	return !e || !n || !r ? t : {
		width: n.width - r.left - r.right,
		height: n.height - r.top - r.bottom,
		x: r.left,
		y: r.top
	};
}, Td = {
	top: 0,
	bottom: 0,
	left: 0,
	right: 0,
	width: 0,
	height: 0,
	brushBottom: 0
}, Ed = () => V(Vu) ?? Td, Dd = () => V(wu), Od = () => V(Tu), kd = () => V((e) => e.layout.margin), q = (e) => e.layout.layoutType, Ad = () => V(q), jd = () => {
	var e = Ad();
	if (e === "horizontal" || e === "vertical") return e;
}, Md = (e) => {
	var t = e.layout.layoutType;
	if (t === "centric" || t === "radial") return t;
}, Nd = () => V(Md), Pd = () => Ad() !== void 0, Fd = (e) => {
	var t = B(), n = Gu(), r = e.width, i = e.height, a = xd(), o = r, s = i;
	return a && (o = a.width > 0 ? a.width : r, s = a.height > 0 ? a.height : i), (0, P.useEffect)(() => {
		!n && Vl(o) && Vl(s) && t(Ll({
			width: o,
			height: s
		}));
	}, [
		t,
		n,
		o,
		s
	]), null;
}, Id = Gc({
	name: "legend",
	initialState: {
		settings: {
			layout: "horizontal",
			align: "center",
			verticalAlign: "bottom",
			itemSorter: "value",
			position: void 0,
			offset: 0
		},
		size: {
			width: 0,
			height: 0
		},
		payload: []
	},
	reducers: {
		setLegendSize(e, t) {
			e.size.width = t.payload.width, e.size.height = t.payload.height;
		},
		setLegendSettings(e, t) {
			e.settings.align = t.payload.align, e.settings.layout = t.payload.layout, e.settings.verticalAlign = t.payload.verticalAlign, e.settings.itemSorter = t.payload.itemSorter, e.settings.position = t.payload.position, e.settings.offset = t.payload.offset;
		},
		addLegendPayload: {
			reducer(e, t) {
				e.payload.push(U(t.payload));
			},
			prepare: W()
		},
		replaceLegendPayload: {
			reducer(e, t) {
				var n = t.payload, r = n.prev, i = n.next, a = _c(e).payload.indexOf(U(r));
				a > -1 && (e.payload[a] = U(i));
			},
			prepare: W()
		},
		removeLegendPayload: {
			reducer(e, t) {
				var n = _c(e).payload.indexOf(U(t.payload));
				n > -1 && e.payload.splice(n, 1);
			},
			prepare: W()
		}
	}
}), Ld = Id.actions, Rd = Ld.setLegendSize, zd = Ld.setLegendSettings, Bd = Ld.addLegendPayload, Vd = Ld.replaceLegendPayload, Hd = Ld.removeLegendPayload, Ud = Id.reducer, Wd = /* @__PURE__ */ n(((e) => {
	var t = v();
	t.useSyncExternalStore, t.useRef, t.useEffect, t.useMemo, t.useDebugValue;
}));
(/* @__PURE__ */ n(((e, t) => {
	t.exports = Wd();
})))();
function Gd(e) {
	e();
}
function Kd() {
	let e = null, t = null;
	return {
		clear() {
			e = null, t = null;
		},
		notify() {
			Gd(() => {
				let t = e;
				for (; t;) t.callback(), t = t.next;
			});
		},
		get() {
			let t = [], n = e;
			for (; n;) t.push(n), n = n.next;
			return t;
		},
		subscribe(n) {
			let r = !0, i = t = {
				callback: n,
				next: null,
				prev: t
			};
			return i.prev ? i.prev.next = i : e = i, function() {
				r && e !== null && (r = !1, i.next ? i.next.prev = i.prev : t = i.prev, i.prev ? i.prev.next = i.next : e = i.next);
			};
		}
	};
}
var qd = {
	notify() {},
	get: () => []
};
function Jd(e, t) {
	let n, r = qd, i = 0, a = !1;
	function o(e) {
		u();
		let t = r.subscribe(e), n = !1;
		return () => {
			n || (n = !0, t(), d());
		};
	}
	function s() {
		r.notify();
	}
	function c() {
		m.onStateChange && m.onStateChange();
	}
	function l() {
		return a;
	}
	function u() {
		i++, n || (n = t ? t.addNestedSub(c) : e.subscribe(c), r = Kd());
	}
	function d() {
		i--, n && i === 0 && (n(), n = void 0, r.clear(), r = qd);
	}
	function f() {
		a || (a = !0, u());
	}
	function p() {
		a && (a = !1, d());
	}
	let m = {
		addNestedSub: o,
		notifyNestedSubs: s,
		handleChangeWrapper: c,
		isSubscribed: l,
		trySubscribe: f,
		tryUnsubscribe: p,
		getListeners: () => r
	};
	return m;
}
var Yd = typeof window < "u" && window.document !== void 0 && window.document.createElement !== void 0, Xd = typeof navigator < "u" && navigator.product === "ReactNative", Zd = Yd || Xd ? P.useLayoutEffect : P.useEffect;
function Qd(e, t) {
	return e === t ? e !== 0 || t !== 0 || 1 / e == 1 / t : e !== e && t !== t;
}
function $d(e, t) {
	if (Qd(e, t)) return !0;
	if (typeof e != "object" || !e || typeof t != "object" || !t) return !1;
	let n = Object.keys(e), r = Object.keys(t);
	if (n.length !== r.length) return !1;
	for (let r = 0; r < n.length; r++) if (!Object.prototype.hasOwnProperty.call(t, n[r]) || !Qd(e[n[r]], t[n[r]])) return !1;
	return !0;
}
var ef = /* @__PURE__ */ Symbol.for("react-redux-context"), tf = typeof globalThis < "u" ? globalThis : {};
function nf() {
	if (!P.createContext) return {};
	let e = tf[ef] ??= /* @__PURE__ */ new Map(), t = e.get(P.createContext);
	return t || (t = P.createContext(null), e.set(P.createContext, t)), t;
}
var rf = /* @__PURE__ */ nf();
function af(e) {
	let { children: t, context: n, serverState: r, store: i } = e, a = P.useMemo(() => {
		let e = Jd(i);
		return {
			store: i,
			subscription: e,
			getServerState: r ? () => r : void 0
		};
	}, [i, r]), o = P.useMemo(() => i.getState(), [i]);
	Zd(() => {
		let { subscription: e } = a;
		return e.onStateChange = e.notifyNestedSubs, e.trySubscribe(), o !== i.getState() && e.notifyNestedSubs(), () => {
			e.tryUnsubscribe(), e.onStateChange = void 0;
		};
	}, [a, o]);
	let s = n || rf;
	return /* @__PURE__ */ P.createElement(s.Provider, { value: a }, t);
}
var of = af, sf = /* @__PURE__ */ new Set([
	"axisLine",
	"tickLine",
	"activeBar",
	"activeDot",
	"activeLabel",
	"activeShape",
	"allowEscapeViewBox",
	"background",
	"cursor",
	"dot",
	"label",
	"line",
	"margin",
	"padding",
	"position",
	"shape",
	"style",
	"tick",
	"wrapperStyle",
	"radius",
	"throttledEvents"
]);
function cf(e, t) {
	return e == null && t == null ? !0 : typeof e == "number" && typeof t == "number" ? e === t || e !== e && t !== t : e === t;
}
function lf(e, t) {
	for (var n of /* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)])) if (sf.has(n)) {
		if (e[n] == null && t[n] == null) continue;
		if (!$d(e[n], t[n])) return !1;
	} else if (!cf(e[n], t[n])) return !1;
	return !0;
}
var uf = 1e-6;
function df(e, t) {
	return e === t ? !0 : e == null || t == null ? !1 : Number.isNaN(e) && Number.isNaN(t) ? !0 : Math.abs(e - t) < uf;
}
function ff(e, t) {
	return typeof e == "number" && typeof t == "number" ? df(e, t) : e instanceof Date && t instanceof Date ? e.getTime() === t.getTime() : Object.is(e, t);
}
function pf(e, t) {
	return e === t ? !0 : e == null || t == null || e.length !== t.length ? !1 : e.every((e, n) => ff(e, t[n]));
}
function mf(e, t) {
	return e === t ? !0 : e == null || t == null ? !1 : pf(e.domain(), t.domain()) && pf(e.range(), t.range()) && df(e.bandwidth?.call(e), t.bandwidth?.call(t));
}
function hf(e, t) {
	return e == null || e.length !== t.length ? !1 : e.every((e, n) => {
		var r = t[n];
		return r != null && e.value === r.value && df(e.coordinate, r.coordinate) && df(e.offset, r.offset) && e.index === r.index;
	});
}
// node_modules/recharts/es6/state/selectors/selectLegendArea.js
var gf = H([
	wu,
	Tu,
	Eu
], (e, t, n) => ({
	x: n.left || 0,
	y: n.top || 0,
	width: Math.max(e - (n.left || 0) - (n.right || 0), 0),
	height: Math.max(t - (n.top || 0) - (n.bottom || 0), 0)
}));
// node_modules/recharts/es6/cartesian/cartesianPositionToCSSTranslate.js
function _f(e, t) {
	return e === "start" && t === "start" ? "" : `translate(${e === "inherit" ? "0" : {
		start: "0",
		middle: "-50%",
		end: "-100%"
	}[e]}, ${{
		start: "0",
		middle: "-50%",
		end: "-100%"
	}[t] ?? "0"})`;
}
// node_modules/recharts/es6/component/Legend.js
var vf = ["contextPayload"];
function yf() {
	return yf = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, yf.apply(null, arguments);
}
function bf(e, t) {
	return Tf(e) || wf(e, t) || Sf(e, t) || xf();
}
function xf() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Sf(e, t) {
	if (e) {
		if (typeof e == "string") return Cf(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Cf(e, t) : void 0;
	}
}
function Cf(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function wf(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function Tf(e) {
	if (Array.isArray(e)) return e;
}
function Ef(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Df(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ef(Object(n), !0).forEach(function(t) {
			Of(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ef(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Of(e, t, n) {
	return (t = kf(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function kf(e) {
	var t = Af(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Af(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function jf(e, t) {
	if (e == null) return {};
	var n, r, i = Mf(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Mf(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function Nf(e) {
	return e.value;
}
function Pf(e) {
	var t = e.contextPayload, n = jf(e, vf), r = qa(t, e.payloadUniqBy, Nf), i = Df(Df({}, n), {}, { payload: r });
	return /*#__PURE__*/ P.isValidElement(e.content) ? /*#__PURE__*/ P.cloneElement(e.content, i) : typeof e.content == "function" ? /*#__PURE__*/ P.createElement(e.content, i) : /*#__PURE__*/ P.createElement(Li, i);
}
function Ff(e) {
	return e === "left" || e === "right" || e === "insideLeft" || e === "insideRight" ? "vertical" : "horizontal";
}
function If(e, t) {
	return t == null ? null : ut(t) ? gf(e) : Hu(e);
}
function Lf(e, t, n) {
	return e === "top" ? { top: n.height + t } : e === "bottom" ? { top: -n.height - t } : e === "left" ? { left: n.width + t } : e === "right" ? { left: -n.width - t } : {};
}
function Rf(e, t, n, r, i, a) {
	var o = t.layout, s = t.align, c = t.verticalAlign, l, u;
	return e && (e.left !== void 0 && e.left !== null || e.right !== void 0 && e.right !== null) || (l = s === "center" && o === "vertical" ? { left: ((r || 0) - a.width) / 2 } : s === "right" ? { right: n && n.right || 0 } : { left: n && n.left || 0 }), e && (e.top !== void 0 && e.top !== null || e.bottom !== void 0 && e.bottom !== null) || (u = c === "middle" ? { top: ((i || 0) - a.height) / 2 } : c === "bottom" ? { bottom: n && n.bottom || 0 } : { top: n && n.top || 0 }), Df(Df({}, l), u);
}
function zf(e) {
	var t = e.align, n = e.layout, r = e.verticalAlign, i = e.itemSorter, a = e.position, o = e.offset, s = B();
	return (0, P.useLayoutEffect)(() => {
		s(zd({
			align: t,
			layout: n,
			verticalAlign: r,
			itemSorter: i,
			position: a,
			offset: o
		}));
	}, [
		s,
		t,
		n,
		r,
		i,
		a,
		o
	]), null;
}
function Bf(e) {
	var t = e.width, n = e.height, r = B();
	return (0, P.useLayoutEffect)(() => {
		r(Rd({
			width: t,
			height: n
		}));
	}, [
		r,
		t,
		n
	]), (0, P.useLayoutEffect)(() => () => {
		r(Rd({
			width: 0,
			height: 0
		}));
	}, [r]), null;
}
function Vf(e, t, n, r) {
	return e === "vertical" && t != null ? { height: t } : e === "horizontal" ? { width: n || r } : null;
}
var Hf = {
	align: "center",
	iconSize: 14,
	inactiveColor: "#ccc",
	itemSorter: "value",
	labelStyle: {},
	layout: "auto",
	verticalAlign: "bottom",
	offset: 0
};
function Uf(e) {
	var t, n, r, i, a = gi((e) => ({ legend: e.legend }), {}, void 0), o = e.wrapperStyle == null && (a == null || (t = a.legend) == null ? void 0 : t.wrapperStyle) == null ? void 0 : Df(Df({}, a == null || (n = a.legend) == null ? void 0 : n.wrapperStyle), e.wrapperStyle), s = mi(Df(Df({}, e), {}, {
		wrapperStyle: o,
		position: e.position ?? (a == null || (r = a.legend) == null ? void 0 : r.position),
		offset: e.offset ?? (a == null || (i = a.legend) == null ? void 0 : i.offset)
	}), Hf), c = e.layout && e.layout !== "auto" ? e.layout : Ff(s.position), l = To(), u = ft(), d = kd(), f = V((e) => If(e, s.position)), p = s.width, m = s.height, h = s.wrapperStyle, g = s.portal, _ = g == null && (s.position == null || ut(s.position)), v = bf(Bo({
		box: "border-box",
		initialSize: {
			width: 0,
			height: 0
		},
		observe: !0,
		threshold: 1,
		extraDependencies: [l]
	}), 2), y = v[0], b = v[1], x = Dd(), S = Od();
	if (x == null || S == null || s.position != null && f == null) return null;
	var C = Vf(c, m, p, x - (d?.left || 0) - (d?.right || 0)), w = s.position == null ? null : ct({
		viewBox: f ?? {
			x: 0,
			y: 0,
			width: x,
			height: S
		},
		position: s.position,
		offset: s.offset ?? 0
	}), T = Lf(s.position, s.offset ?? 0, y), E = c === "vertical" ? (f?.width ?? 0) / 2 : f?.width ?? 0, D = c === "horizontal" ? (f?.height ?? 0) / 2 : f?.height ?? 0, O = w ? {
		width: "max-content",
		height: "max-content",
		maxWidth: E,
		maxHeight: D,
		overflowY: "auto",
		top: w.y + (T.top ?? 0),
		left: w.x + (T.left ?? 0),
		transform: _f(w.horizontalAnchor, w.verticalAnchor)
	} : Rf(h, s, d, x, S, y), k = g ? h : Df(Df({
		position: "absolute",
		width: C?.width || p || "auto",
		height: C?.height || m || "auto"
	}, O), h), A = g ?? u;
	if (A == null || l == null) return null;
	var j = /*#__PURE__*/ P.createElement("div", {
		className: "recharts-legend-wrapper",
		style: k,
		ref: b
	}, /*#__PURE__*/ P.createElement(zf, {
		layout: c,
		align: s.align,
		verticalAlign: s.verticalAlign,
		itemSorter: s.itemSorter,
		position: s.position,
		offset: s.offset
	}), _ && /*#__PURE__*/ P.createElement(Bf, y), /*#__PURE__*/ P.createElement(Pf, yf({}, s, { layout: c }, C, {
		margin: d,
		chartWidth: x,
		chartHeight: S,
		contextPayload: l
	})));
	return /*#__PURE__*/ (0, le.createPortal)(j, A);
}
var Wf = /*#__PURE__*/ P.memo(Uf, lf);
Wf.displayName = "Legend";
// node_modules/recharts/es6/component/DefaultTooltipContent.js
function Gf() {
	return Gf = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Gf.apply(null, arguments);
}
function Kf(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function qf(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Kf(Object(n), !0).forEach(function(t) {
			Jf(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Kf(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Jf(e, t, n) {
	return (t = Yf(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Yf(e) {
	var t = Xf(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Xf(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Zf(e, t) {
	return np(e) || tp(e, t) || $f(e, t) || Qf();
}
function Qf() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function $f(e, t) {
	if (e) {
		if (typeof e == "string") return ep(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? ep(e, t) : void 0;
	}
}
function ep(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function tp(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function np(e) {
	if (Array.isArray(e)) return e;
}
function rp(e) {
	return Array.isArray(e) && qe(e[0]) && qe(e[1]) ? e.join(" ~ ") : e;
}
var ip = {
	contentStyle: {
		margin: 0,
		padding: 10,
		backgroundColor: "#fff",
		border: "1px solid #ccc",
		whiteSpace: "nowrap"
	},
	itemStyle: {
		display: "block",
		paddingTop: 4,
		paddingBottom: 4,
		color: "#000"
	},
	labelStyle: { margin: 0 }
}, ap = {
	separator: " : ",
	accessibilityLayer: !1
};
function op(e, t) {
	return t == null ? e : xo(e, t);
}
var sp = (e) => {
	var t = gi((e) => ({
		typography: e.typography,
		tooltip: e.tooltip
	}), {}, { tooltip: ip }), n = e.separator, r = n === void 0 ? ap.separator : n, i = e.contentStyle, a = e.itemStyle, o = e.labelStyle, s = e.payload, c = e.formatter, l = e.itemSorter, u = e.wrapperClassName, d = e.labelClassName, f = e.label, p = e.labelFormatter, m = e.accessibilityLayer, h = m === void 0 ? ap.accessibilityLayer : m, g = t?.tooltip ?? {}, _ = t?.typography ?? {}, v = g.contentStyle ?? {}, y = g.itemStyle ?? {}, b = g.labelStyle ?? {}, x = () => {
		if (s && s.length) {
			var e = {
				padding: 0,
				margin: 0
			}, t = op(s, l).map((e, t) => {
				if (!e || e.type === "none") return null;
				var n = e.formatter || c || rp, i = e.value, o = e.name, l = i, u = o;
				if (n) {
					var d = n(i, o, e, t, s);
					if (Array.isArray(d)) {
						var f = Zf(d, 2);
						l = f[0], u = f[1];
					} else if (d != null) l = d;
					else return null;
				}
				var p = qf(qf(qf(qf({}, _), y), e.color ? { color: e.color } : {}), a);
				return /*#__PURE__*/ P.createElement("li", {
					className: "recharts-tooltip-item",
					key: `tooltip-item-${t}`,
					style: p
				}, qe(u) ? /*#__PURE__*/ P.createElement("span", { className: "recharts-tooltip-item-name" }, u) : null, qe(u) ? /*#__PURE__*/ P.createElement("span", { className: "recharts-tooltip-item-separator" }, r) : null, /*#__PURE__*/ P.createElement("span", { className: "recharts-tooltip-item-value" }, l), /*#__PURE__*/ P.createElement("span", { className: "recharts-tooltip-item-unit" }, e.unit || ""));
			});
			return /*#__PURE__*/ P.createElement("ul", {
				className: "recharts-tooltip-item-list",
				style: e
			}, t);
		}
		return null;
	}, S = qf(qf(qf({}, _), v), i), C = qf(qf(qf({}, _), b), o), w = !R(f), T = w ? f : "", E = F("recharts-default-tooltip", u), D = F("recharts-tooltip-label", d);
	w && p && s != null && (T = p(f, s));
	var O = h ? {
		role: "status",
		"aria-live": "assertive"
	} : {};
	return /*#__PURE__*/ P.createElement("div", Gf({
		className: E,
		style: S
	}, O), /*#__PURE__*/ P.createElement("p", {
		className: D,
		style: C
	}, /*#__PURE__*/ P.isValidElement(T) ? T : `${T}`), x());
}, cp = "recharts-tooltip-wrapper", lp = { visibility: "hidden" };
function up(e) {
	var t = e.coordinate, n = e.translateX, r = e.translateY;
	return F(cp, {
		[`${cp}-right`]: I(n) && t && I(t.x) && n >= t.x,
		[`${cp}-left`]: I(n) && t && I(t.x) && n < t.x,
		[`${cp}-bottom`]: I(r) && t && I(t.y) && r >= t.y,
		[`${cp}-top`]: I(r) && t && I(t.y) && r < t.y
	});
}
function dp(e, t, n, r) {
	if (n != null && r <= n) {
		var i = t + n - r;
		return Math.max(Math.min(e, i), t);
	}
	return Math.max(e, t);
}
function fp(e) {
	var t = e.allowEscapeViewBox, n = e.coordinate, r = e.key, i = e.offset, a = e.position, o = e.reverseDirection, s = e.tooltipDimension, c = e.viewBox, l = e.viewBoxDimension;
	if (a && I(a[r])) return a[r];
	var u = n[r] - s - (i > 0 ? i : 0), d = n[r] + i;
	if (t[r]) return o[r] ? u : d;
	var f = c[r];
	return f == null ? 0 : o[r] ? dp(u < f ? d : u, f, l, s) : l == null ? 0 : dp(d + s > f + l ? u : d, f, l, s);
}
function pp(e) {
	var t = e.translateX, n = e.translateY;
	return { transform: e.useTranslate3d ? `translate3d(${t}px, ${n}px, 0)` : `translate(${t}px, ${n}px)` };
}
function mp(e) {
	var t = e.allowEscapeViewBox, n = e.coordinate, r = e.offsetTop, i = e.offsetLeft, a = e.position, o = e.reverseDirection, s = e.tooltipBox, c = e.useTranslate3d, l = e.viewBox, u, d, f;
	return s && s.height > 0 && s.width > 0 && n ? (d = fp({
		allowEscapeViewBox: t,
		coordinate: n,
		key: "x",
		offset: i,
		position: a,
		reverseDirection: o,
		tooltipDimension: s.width,
		viewBox: l,
		viewBoxDimension: l.width
	}), f = fp({
		allowEscapeViewBox: t,
		coordinate: n,
		key: "y",
		offset: r,
		position: a,
		reverseDirection: o,
		tooltipDimension: s.height,
		viewBox: l,
		viewBoxDimension: l.height
	}), u = pp({
		translateX: d,
		translateY: f,
		useTranslate3d: c
	})) : u = lp, {
		cssProperties: u,
		cssClasses: up({
			translateX: d,
			translateY: f,
			coordinate: n
		})
	};
}
var hp = {
	devToolsEnabled: !0,
	isSsr: !(typeof window < "u" && window.document && window.document.createElement && window.setTimeout)
};
// node_modules/recharts/es6/util/usePrefersReducedMotion.js
function gp(e, t) {
	return xp(e) || bp(e, t) || vp(e, t) || _p();
}
function _p() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function vp(e, t) {
	if (e) {
		if (typeof e == "string") return yp(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? yp(e, t) : void 0;
	}
}
function yp(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function bp(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function xp(e) {
	if (Array.isArray(e)) return e;
}
function Sp() {
	var e = gp((0, P.useState)(() => hp.isSsr || !window.matchMedia ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches), 2), t = e[0], n = e[1];
	return (0, P.useEffect)(() => {
		if (window.matchMedia) {
			var e = window.matchMedia("(prefers-reduced-motion: reduce)"), t = () => {
				n(e.matches);
			};
			return e.addEventListener("change", t), () => {
				e.removeEventListener("change", t);
			};
		}
	}, []), t;
}
// node_modules/recharts/es6/component/TooltipBoundingBox.js
function Cp(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function wp(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Cp(Object(n), !0).forEach(function(t) {
			Tp(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Cp(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Tp(e, t, n) {
	return (t = Ep(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Ep(e) {
	var t = Dp(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Dp(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function Op(e, t) {
	return Np(e) || Mp(e, t) || Ap(e, t) || kp();
}
function kp() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Ap(e, t) {
	if (e) {
		if (typeof e == "string") return jp(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? jp(e, t) : void 0;
	}
}
function jp(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Mp(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function Np(e) {
	if (Array.isArray(e)) return e;
}
function Pp(e) {
	if (!(e.prefersReducedMotion && e.isAnimationActive === "auto") && e.isAnimationActive && e.active) {
		var t = typeof e.animationEasing == "string" ? e.animationEasing : "ease";
		return `transform ${e.animationDuration}ms ${t}`;
	}
}
function Fp(e) {
	return e != null && e.width > 0 && e.height > 0;
}
function Ip(e) {
	var t = Sp(), n = Op(P.useState(() => ({
		dismissed: !1,
		dismissedAtCoordinate: {
			x: 0,
			y: 0
		}
	})), 2), r = n[0], i = n[1];
	P.useEffect(() => {
		var t = (t) => {
			t.key === "Escape" && i({
				dismissed: !0,
				dismissedAtCoordinate: {
					x: e.coordinate?.x ?? 0,
					y: e.coordinate?.y ?? 0
				}
			});
		};
		return document.addEventListener("keydown", t), () => {
			document.removeEventListener("keydown", t);
		};
	}, [e.coordinate?.x, e.coordinate?.y]), r.dismissed && ((e.coordinate?.x ?? 0) !== r.dismissedAtCoordinate.x || (e.coordinate?.y ?? 0) !== r.dismissedAtCoordinate.y) && i(wp(wp({}, r), {}, { dismissed: !1 }));
	var a = Op(P.useState(null), 2), o = a[0], s = a[1];
	Fp(e.lastBoundingBox) && e.lastBoundingBox !== o && s(e.lastBoundingBox);
	var c = Fp(e.lastBoundingBox) ? e.lastBoundingBox : o, l = mp({
		allowEscapeViewBox: e.allowEscapeViewBox,
		coordinate: e.coordinate,
		offsetLeft: typeof e.offset == "number" ? e.offset : e.offset.x,
		offsetTop: typeof e.offset == "number" ? e.offset : e.offset.y,
		position: e.position,
		reverseDirection: e.reverseDirection,
		tooltipBox: c,
		useTranslate3d: e.useTranslate3d,
		viewBox: e.viewBox
	}), u = l.cssClasses, d = l.cssProperties, f = wp(wp({}, e.hasPortalFromProps ? {} : wp(wp({ transition: Pp({
		prefersReducedMotion: t,
		isAnimationActive: e.isAnimationActive,
		active: e.active,
		animationDuration: e.animationDuration,
		animationEasing: e.animationEasing
	}) }, d), {}, {
		pointerEvents: "none",
		position: "absolute",
		top: 0,
		left: 0
	})), {}, { visibility: !r.dismissed && e.active && e.hasPayload ? "visible" : "hidden" }, e.wrapperStyle);
	return /*#__PURE__*/ P.createElement("div", {
		xmlns: "http://www.w3.org/1999/xhtml",
		tabIndex: -1,
		className: u,
		style: f,
		ref: e.innerRef
	}, e.children);
}
var Lp = /*#__PURE__*/ P.memo(Ip), Rp = () => V((e) => e.rootProps.accessibilityLayer) ?? !0;
// node_modules/recharts/es6/shape/Curve.js
function zp() {
	return zp = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, zp.apply(null, arguments);
}
function Bp(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Vp(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Bp(Object(n), !0).forEach(function(t) {
			Hp(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Bp(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Hp(e, t, n) {
	return (t = Up(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Up(e) {
	var t = Wp(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Wp(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Gp = {
	curveBasisClosed: fn,
	curveBasisOpen: mn,
	curveBasis: un,
	curveBumpX: zt,
	curveBumpY: Bt,
	curveLinearClosed: Tn,
	curveLinear: jt,
	curveMonotoneX: Nn,
	curveMonotoneY: Pn,
	curveNatural: Ln,
	curveStep: zn,
	curveStepAfter: Vn,
	curveStepBefore: Bn
}, Kp = (e) => G(e.x) && G(e.y), qp = (e) => e.base != null && Kp(e.base) && Kp(e), Jp = (e) => e.x, Yp = (e) => e.y, Xp = (e, t) => {
	if (typeof e == "function") return e;
	var n = `curve${$e(e)}`;
	if ((n === "curveMonotone" || n === "curveBump") && t) {
		var r = Gp[`${n}${t === "vertical" ? "Y" : "X"}`];
		if (r) return r;
	}
	return Gp[n] || jt;
}, Zp = {
	connectNulls: !1,
	type: "linear"
}, Qp = (e) => {
	var t = e.type, n = t === void 0 ? Zp.type : t, r = e.points, i = r === void 0 ? [] : r, a = e.baseLine, o = e.layout, s = e.connectNulls, c = s === void 0 ? Zp.connectNulls : s, l = Xp(n, o);
	if (Array.isArray(a)) {
		var u, d = i.map((e, t) => Vp(Vp({}, e), {}, { base: a[t] }));
		return u = o === "vertical" ? Ft().y(Yp).x1(Jp).x0((e) => e.base.x) : Ft().x(Jp).y1(Yp).y0((e) => e.base.y), u.defined(qp).curve(l)(c ? d.filter(qp) : d);
	}
	var f = c ? i.filter(Kp) : i;
	return (o === "vertical" && I(a) ? Ft().y(Yp).x1(Jp).x0(a) : I(a) ? Ft().x(Jp).y1(Yp).y0(a) : Pt().x(Jp).y(Yp)).defined(Kp).curve(l)(f);
}, $p = (e) => {
	var t = e.className, n = e.points, r = e.path, i = e.pathRef, a = Ad();
	if ((!n || !n.length) && !r) return null;
	var o = {
		type: e.type,
		points: e.points,
		baseLine: e.baseLine,
		layout: e.layout || a,
		connectNulls: e.connectNulls
	}, s = n && n.length ? Qp(o) : r;
	return /*#__PURE__*/ P.createElement("path", zp({}, ge(e), oi(e), {
		className: F("recharts-curve", t),
		d: s === null ? void 0 : s,
		ref: i
	}));
}, em = (e) => {
	var t = e.fill;
	return typeof t == "object" && t ? /*#__PURE__*/ P.createElement(Br, { fill: t }, (t) => /*#__PURE__*/ P.createElement($p, zp({}, e, { fill: t }))) : /*#__PURE__*/ P.createElement($p, zp({}, e, { fill: t }));
}, tm = [
	"x",
	"y",
	"top",
	"left",
	"width",
	"height",
	"className"
];
function nm() {
	return nm = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, nm.apply(null, arguments);
}
function rm(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function im(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? rm(Object(n), !0).forEach(function(t) {
			am(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : rm(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function am(e, t, n) {
	return (t = om(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function om(e) {
	var t = sm(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function sm(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function cm(e, t) {
	if (e == null) return {};
	var n, r, i = lm(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function lm(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var um = (e, t, n, r, i, a) => `M${e},${i}v${r}M${a},${t}h${n}`, dm = (e) => {
	var t = e.x, n = t === void 0 ? 0 : t, r = e.y, i = r === void 0 ? 0 : r, a = e.top, o = a === void 0 ? 0 : a, s = e.left, c = s === void 0 ? 0 : s, l = e.width, u = l === void 0 ? 0 : l, d = e.height, f = d === void 0 ? 0 : d, p = e.className, m = cm(e, tm), h = im({
		x: n,
		y: i,
		top: o,
		left: c,
		width: u,
		height: f
	}, m);
	return !I(n) || !I(i) || !I(u) || !I(f) || !I(o) || !I(c) ? null : /*#__PURE__*/ P.createElement("path", nm({}, ve(h), {
		className: F("recharts-cross", p),
		d: um(n, i, u, f, o, c)
	}));
};
// node_modules/recharts/es6/util/cursor/getCursorRectangle.js
function fm(e, t, n, r) {
	var i = r / 2;
	return {
		x: e === "horizontal" ? t.x - i : n.left + .5,
		y: e === "horizontal" ? n.top + .5 : t.y - i,
		width: e === "horizontal" ? r : n.width - 1,
		height: e === "horizontal" ? n.height - 1 : r
	};
}
var pm = (e, t) => [
	0,
	3 * e,
	3 * t - 6 * e,
	3 * e - 3 * t + 1
], mm = (e, t) => e.map((e, n) => e * t ** n).reduce((e, t) => e + t), hm = (e, t) => (n) => mm(pm(e, t), n), gm = (e, t) => (n) => mm([...pm(e, t).map((e, t) => e * t).slice(1), 0], n), _m = (e) => {
	var t, n = e.split("(");
	if (n.length !== 2 || n[0] !== "cubic-bezier") return null;
	var r = (t = n[1]) == null || (t = t.split(")")[0]) == null ? void 0 : t.split(",");
	if (r == null || r.length !== 4) return null;
	var i = r.map((e) => parseFloat(e));
	return [
		i[0],
		i[1],
		i[2],
		i[3]
	];
}, vm = function() {
	var e = [...arguments];
	if (e.length === 1) switch (e[0]) {
		case "linear": return [
			0,
			0,
			1,
			1
		];
		case "ease": return [
			.25,
			.1,
			.25,
			1
		];
		case "ease-in": return [
			.42,
			0,
			1,
			1
		];
		case "ease-out": return [
			0,
			0,
			.58,
			1
		];
		case "ease-in-out": return [
			.42,
			0,
			.58,
			1
		];
		default:
			var t = _m(e[0]);
			if (t) return t;
	}
	return e.length === 4 ? e : [
		0,
		0,
		1,
		1
	];
}, ym = (e, t, n, r) => {
	var i = hm(e, n), a = hm(t, r), o = gm(e, n), s = (e) => e > 1 ? 1 : e < 0 ? 0 : e, c = (e) => {
		for (var t = e > 1 ? 1 : e, n = t, r = 0; r < 8; ++r) {
			var c = i(n) - t, l = o(n);
			if (Math.abs(c - t) < 1e-4 || l < 1e-4) return a(n);
			n = s(n - c / l);
		}
		return a(n);
	};
	return c.isStepper = !1, c;
}, bm = function() {
	return ym(...vm(...arguments));
}, xm = function() {
	for (var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {}, t = e.stiff, n = t === void 0 ? 100 : t, r = e.damping, i = r === void 0 ? 8 : r, a = e.dt, o = a === void 0 ? 16.67 : a, s = 1, c = [0], l = 0, u = 0, d = 1e4, f = 0; f < d;) {
		var p = -(l - s) * n, m = u * i;
		if (u += (p - m) * o / 1e3, l += u * o / 1e3, c.push(l), Math.abs(l - s) < 1e-4 && Math.abs(u) < 1e-4) break;
		f++;
	}
	c[c.length - 1] = s;
	var h = c.length - 1;
	return (e) => {
		if (e <= 0) return 0;
		if (e >= 1) return s;
		var t = e * h, n = Math.floor(t), r = t - n;
		return (c[n] ?? 0) + ((c[n + 1] ?? 0) - (c[n] ?? 0)) * r;
	};
}, Sm = (e) => {
	if (typeof e == "string") switch (e) {
		case "ease":
		case "ease-in-out":
		case "ease-out":
		case "ease-in":
		case "linear": return bm(e);
		case "spring": return xm();
		default: if (e.split("(")[0] === "cubic-bezier") return bm(e);
	}
	return typeof e == "function" ? e : null;
}, Cm = /*#__PURE__*/ (0, P.createContext)((e, t, n) => {
	var r, i = (a) => {
		var o = t.tick(a);
		if (t.getState() === "active") {
			if (n(t.getInterpolated()), t.getProgress() === 1) {
				t.complete(), r = void 0;
				return;
			}
			r = e.setTimeout(i, o);
		} else r = e.setTimeout(i, o);
	};
	return r = e.setTimeout(i, 0), () => r?.();
});
Cm.Provider;
function wm(e) {
	var t = (0, P.useContext)(Cm);
	return (0, P.useMemo)(() => e ?? t, [e, t]);
}
// node_modules/recharts/es6/animation/AnimationHandle.js
function Tm(e, t, n) {
	return (t = Em(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Em(e) {
	var t = Dm(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Dm(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Om = "init", km = "pending", Am = "active", jm = "completed";
function Mm(e) {
	return Math.max(0, e);
}
var Nm = class {
	getAnimationStartedTime() {
		return this.animationStartedTime;
	}
	getBeginStartedTime() {
		return this.beginStartedTime;
	}
	constructor(e) {
		var t;
		Tm(this, "state", Om), this.animationId = e.animationId, this.onAnimationEnd = e.onAnimationEnd, this.animationDuration = Mm(e.animationDuration), this.animationBegin = Mm(e.animationBegin), this.progress = 0, this.from = e.from, this.to = e.to, this.easing = e.easing, (t = e.onAnimationStart) == null || t.call(e);
	}
	getState() {
		return this.state;
	}
	getEasing() {
		return this.easing;
	}
	getAnimationDuration() {
		return this.animationDuration;
	}
	tick(e) {
		if (this.getState() === Om) return this.state = km, this.beginStartedTime = e, this.animationBegin;
		if (this.getState() === km) {
			if (this.beginStartedTime == null) throw Error();
			var t = e - this.beginStartedTime;
			return t >= this.animationBegin ? (this.state = Am, this.animationStartedTime = e, this.nextAnimationUpdate(0)) : Mm(this.animationBegin - t);
		}
		if (this.getState() === Am) {
			if (this.animationStartedTime == null) throw Error();
			var n = e - this.animationStartedTime;
			return this.setProgress(n / this.animationDuration), this.nextAnimationUpdate(n);
		}
		return 0;
	}
	setProgress(e) {
		this.progress = Math.min(1, Math.max(0, e));
	}
	getProgress() {
		return this.progress;
	}
	complete() {
		if (this.progress = 1, this.state === "active") {
			var e;
			(e = this.onAnimationEnd) == null || e.call(this);
		}
		this.state = jm;
	}
	getFrom() {
		return this.from;
	}
	getTo() {
		return this.to;
	}
	getAnimationId() {
		return this.animationId;
	}
	getAnimationBegin() {
		return this.animationBegin;
	}
}, Pm = class extends Nm {
	nextAnimationUpdate() {
		return 0;
	}
	getInterpolated() {
		return this.easing(L(this.getFrom(), this.getTo(), this.getProgress()));
	}
}, Fm = class {
	setTimeout(e) {
		var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0, n = performance.now(), r = null, i = (a) => {
			a - n >= t ? e(a) : r = requestAnimationFrame(i);
		};
		return r = requestAnimationFrame(i), () => {
			r != null && cancelAnimationFrame(r);
		};
	}
};
// node_modules/recharts/es6/animation/JavascriptAnimate.js
function Im(e, t) {
	return Vm(e) || Bm(e, t) || Rm(e, t) || Lm();
}
function Lm() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Rm(e, t) {
	if (e) {
		if (typeof e == "string") return zm(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? zm(e, t) : void 0;
	}
}
function zm(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Bm(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function Vm(e) {
	if (Array.isArray(e)) return e;
}
var Hm = {
	begin: 0,
	duration: 1e3,
	easing: "ease",
	isActive: !0,
	canBegin: !0,
	onAnimationEnd: () => {},
	onAnimationStart: () => {}
}, Um = 0, Wm = 1;
function Gm(e) {
	var t = mi(e, Hm), n = t.animationId, r = t.isActive, i = t.canBegin, a = t.duration, o = t.easing, s = t.begin, c = t.onAnimationEnd, l = t.onAnimationStart, u = t.children, d = Sp(), f = r === "auto" ? !hp.isSsr && !d : r, p = wm(t.animationController), m = Im((0, P.useState)(f ? Um : Wm), 2), h = m[0], g = m[1];
	return (0, P.useEffect)(() => {
		f || g(Wm);
	}, [f]), (0, P.useEffect)(() => {
		var e = Sm(o);
		return !f || !i || e == null ? tt : p(new Fm(), new Pm({
			animationId: n,
			easing: e,
			animationDuration: a,
			animationBegin: s,
			onAnimationStart: l,
			onAnimationEnd: c,
			from: Um,
			to: Wm
		}), g);
	}, [
		p,
		n,
		f,
		i,
		a,
		o,
		s,
		l,
		c
	]), u(Number(h));
}
// node_modules/recharts/es6/util/useAnimationId.js
function Km(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "animation-", n = (0, P.useRef)(Ye(t)), r = (0, P.useRef)(e);
	return r.current !== e && (n.current = Ye(t), r.current = e), n.current;
}
// node_modules/recharts/es6/animation/util.js
var qm = (e) => e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`), Jm = (e, t, n) => e.map((e) => `${qm(e)} ${t}ms ${n}`).join(","), Ym = ["radius"], Xm = ["radius"], Zm, Qm, $m, eh, th, nh, rh, ih, ah, oh;
function sh(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ch(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? sh(Object(n), !0).forEach(function(t) {
			lh(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : sh(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function lh(e, t, n) {
	return (t = uh(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function uh(e) {
	var t = dh(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function dh(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function fh() {
	return fh = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, fh.apply(null, arguments);
}
function ph(e, t) {
	if (e == null) return {};
	var n, r, i = mh(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function mh(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function hh(e, t) {
	return bh(e) || yh(e, t) || _h(e, t) || gh();
}
function gh() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _h(e, t) {
	if (e) {
		if (typeof e == "string") return vh(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? vh(e, t) : void 0;
	}
}
function vh(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function yh(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function bh(e) {
	if (Array.isArray(e)) return e;
}
function xh(e, t) {
	return t ||= e.slice(0), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var Sh = (e, t, n, r, i) => {
	var a = He(n), o = He(r), s = Math.min(Math.abs(a) / 2, Math.abs(o) / 2), c = o >= 0 ? 1 : -1, l = a >= 0 ? 1 : -1, u = +(o >= 0 && a >= 0 || o < 0 && a < 0), d;
	if (s > 0 && Array.isArray(i)) {
		for (var f = [
			0,
			0,
			0,
			0
		], p = 0, m = 4; p < m; p++) {
			var h = i[p] ?? 0;
			f[p] = h > s ? s : h;
		}
		d = Ue(Zm ||= xh([
			"M",
			",",
			""
		]), e, t + c * f[0]), f[0] > 0 && (d += Ue(Qm ||= xh([
			"A ",
			",",
			",0,0,",
			",",
			",",
			""
		]), f[0], f[0], u, e + l * f[0], t)), d += Ue($m ||= xh([
			"L ",
			",",
			""
		]), e + n - l * f[1], t), f[1] > 0 && (d += Ue(eh ||= xh([
			"A ",
			",",
			",0,0,",
			",\n        ",
			",",
			""
		]), f[1], f[1], u, e + n, t + c * f[1])), d += Ue(th ||= xh([
			"L ",
			",",
			""
		]), e + n, t + r - c * f[2]), f[2] > 0 && (d += Ue(nh ||= xh([
			"A ",
			",",
			",0,0,",
			",\n        ",
			",",
			""
		]), f[2], f[2], u, e + n - l * f[2], t + r)), d += Ue(rh ||= xh([
			"L ",
			",",
			""
		]), e + l * f[3], t + r), f[3] > 0 && (d += Ue(ih ||= xh([
			"A ",
			",",
			",0,0,",
			",\n        ",
			",",
			""
		]), f[3], f[3], u, e, t + r - c * f[3])), d += "Z";
	} else if (s > 0 && i === +i && i > 0) {
		var g = Math.min(s, i);
		d = Ue(ah ||= xh(/* @__PURE__ */ "M .,.\n            A .,.,0,0,.,.,.\n            L .,.\n            A .,.,0,0,.,.,.\n            L .,.\n            A .,.,0,0,.,.,.\n            L .,.\n            A .,.,0,0,.,.,. Z".split(".")), e, t + c * g, g, g, u, e + l * g, t, e + n - l * g, t, g, g, u, e + n, t + c * g, e + n, t + r - c * g, g, g, u, e + n - l * g, t + r, e + l * g, t + r, g, g, u, e, t + r - c * g);
	} else d = Ue(oh ||= xh([
		"M ",
		",",
		" h ",
		" v ",
		" h ",
		" Z"
	]), e, t, n, r, -n);
	return d;
}, Ch = {
	x: 0,
	y: 0,
	width: 0,
	height: 0,
	radius: 0,
	isAnimationActive: !1,
	isUpdateAnimationActive: !1,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease"
}, wh = (e) => {
	var t = mi(e, Ch), n = (0, P.useRef)(null), r = hh((0, P.useState)(-1), 2), i = r[0], a = r[1];
	(0, P.useEffect)(() => {
		if (n.current && n.current.getTotalLength) try {
			var e = n.current.getTotalLength();
			e && a(e);
		} catch {}
	}, []);
	var o = t.x, s = t.y, c = t.width, l = t.height, u = t.radius, d = t.className, f = t.animationEasing, p = t.animationDuration, m = t.animationBegin, h = t.isAnimationActive, g = t.isUpdateAnimationActive, _ = (0, P.useRef)(c), v = (0, P.useRef)(l), y = (0, P.useRef)(o), b = (0, P.useRef)(s), x = Km((0, P.useMemo)(() => ({
		x: o,
		y: s,
		width: c,
		height: l,
		radius: u
	}), [
		o,
		s,
		c,
		l,
		u
	]), "rectangle-"), S = hh((0, P.useState)(0), 2)[1], C = (0, P.useCallback)(() => {
		S((e) => e + 1);
	}, []);
	if (o !== +o || s !== +s || c !== +c || l !== +l) return null;
	var w = c === 0 || l === 0, T = _.current !== 0 && v.current !== 0;
	if (w && !(g && T)) return null;
	var E = F("recharts-rectangle", d);
	if (!g) {
		var D = ve(t);
		D.radius;
		var O = ph(D, Ym);
		return /*#__PURE__*/ P.createElement("path", fh({}, O, {
			x: He(o),
			y: He(s),
			width: He(c),
			height: He(l),
			radius: typeof u == "number" ? u : void 0,
			className: E,
			d: Sh(o, s, c, l, u)
		}));
	}
	var k = _.current, A = v.current, j = y.current, M = b.current, N = `0px ${i === -1 ? 1 : i}px`, ee = `${i}px ${i}px`, te = Jm(["strokeDasharray"], p, typeof f == "string" ? f : Ch.animationEasing);
	return /*#__PURE__*/ P.createElement(Gm, {
		animationId: x,
		key: x,
		canBegin: i > 0,
		duration: p,
		easing: f,
		isActive: g,
		begin: m,
		onAnimationEnd: w ? C : void 0
	}, (e) => {
		var r = L(k, c, e), i = L(A, l, e), a = L(j, o, e), d = L(M, s, e);
		n.current && (_.current = r, v.current = i, y.current = a, b.current = d);
		var f = h ? e > 0 ? {
			transition: te,
			strokeDasharray: ee
		} : { strokeDasharray: N } : { strokeDasharray: ee }, p = ve(t);
		p.radius;
		var m = ph(p, Xm);
		return /*#__PURE__*/ P.createElement("path", fh({}, m, {
			radius: typeof u == "number" ? u : void 0,
			className: E,
			d: Sh(a, d, r, i, u),
			ref: n,
			style: ch(ch({}, f), t.style)
		}));
	});
}, Th = (e) => {
	var t = e.fill;
	return typeof t == "object" && t ? /*#__PURE__*/ P.createElement(Br, {
		fill: t,
		bounds: zr(Math.abs(e.width ?? 0), Math.abs(e.height ?? 0))
	}, (t) => /*#__PURE__*/ P.createElement(wh, fh({}, e, { fill: t }))) : /*#__PURE__*/ P.createElement(wh, fh({}, e, { fill: t }));
};
// node_modules/recharts/es6/util/PolarUtils.js
function Eh(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Dh(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Eh(Object(n), !0).forEach(function(t) {
			Oh(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Eh(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Oh(e, t, n) {
	return (t = kh(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function kh(e) {
	var t = Ah(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Ah(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var jh = Math.PI / 180, Mh = (e) => e * Math.PI / 180, Nh = (e) => e * 180 / Math.PI, Ph = (e, t, n, r) => ({
	x: e + Math.cos(-jh * r) * n,
	y: t + Math.sin(-jh * r) * n
}), Fh = function(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		width: 0,
		height: 0,
		brushBottom: 0
	};
	return Math.min(Math.abs(e - (n.left || 0) - (n.right || 0)), Math.abs(t - (n.top || 0) - (n.bottom || 0))) / 2;
}, Ih = (e, t) => {
	var n = e.x, r = e.y, i = t.x, a = t.y;
	return Math.sqrt((n - i) ** 2 + (r - a) ** 2);
}, Lh = (e, t) => {
	var n = e.x, r = e.y, i = t.cx, a = t.cy, o = Ih({
		x: n,
		y: r
	}, {
		x: i,
		y: a
	});
	if (o <= 0) return {
		radius: o,
		angle: 0
	};
	var s = (n - i) / o, c = Math.acos(s);
	return r > a && (c = 2 * Math.PI - c), {
		radius: o,
		angle: Nh(c),
		angleInRadian: c
	};
}, Rh = (e) => {
	var t = e.startAngle, n = e.endAngle, r = Math.floor(t / 360), i = Math.floor(n / 360), a = Math.min(r, i);
	return {
		startAngle: t - a * 360,
		endAngle: n - a * 360
	};
}, zh = (e, t) => {
	var n = t.startAngle, r = t.endAngle, i = Math.floor(n / 360), a = Math.floor(r / 360);
	return e + Math.min(i, a) * 360;
}, Bh = (e, t) => {
	var n = Lh({
		x: e.relativeX,
		y: e.relativeY
	}, t), r = n.radius, i = n.angle, a = t.innerRadius, o = t.outerRadius;
	if (r < a || r > o || r === 0) return null;
	var s = Rh(t), c = s.startAngle, l = s.endAngle, u = i, d;
	if (c <= l) {
		for (; u > l;) u -= 360;
		for (; u < c;) u += 360;
		d = u >= c && u <= l;
	} else {
		for (; u > c;) u -= 360;
		for (; u < l;) u += 360;
		d = u >= l && u <= c;
	}
	return d ? Dh(Dh({}, t), {}, {
		radius: r,
		angle: zh(u, t)
	}) : null;
};
// node_modules/recharts/es6/util/cursor/getRadialCursorPoints.js
function Vh(e) {
	var t = e.cx, n = e.cy, r = e.radius, i = e.startAngle, a = e.endAngle;
	return {
		points: [Ph(t, n, r, i), Ph(t, n, r, a)],
		cx: t,
		cy: n,
		radius: r,
		startAngle: i,
		endAngle: a
	};
}
// node_modules/recharts/es6/shape/Sector.js
var Hh, Uh, Wh, Gh, Kh, qh, Jh;
function Yh() {
	return Yh = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Yh.apply(null, arguments);
}
function Xh(e, t) {
	return t ||= e.slice(0), Object.freeze(Object.defineProperties(e, { raw: { value: Object.freeze(t) } }));
}
var Zh = (e, t) => We(t - e) * Math.min(Math.abs(t - e), 359.999), Qh = (e) => {
	var t = e.cx, n = e.cy, r = e.radius, i = e.angle, a = e.sign, o = e.isExternal, s = e.cornerRadius, c = e.cornerIsExternal, l = s * (o ? 1 : -1) + r, u = Math.asin(s / l) / jh, d = c ? i : i + a * u, f = Ph(t, n, l, d), p = Ph(t, n, r, d), m = c ? i - a * u : i;
	return {
		center: f,
		circleTangency: p,
		lineTangency: Ph(t, n, l * Math.cos(u * jh), m),
		theta: u
	};
}, $h = (e) => {
	var t = e.cx, n = e.cy, r = e.innerRadius, i = e.outerRadius, a = e.startAngle, o = Zh(a, e.endAngle), s = a + o, c = Ph(t, n, i, a), l = Ph(t, n, i, s), u = Ue(Hh ||= Xh([
		"M ",
		",",
		"\n    A ",
		",",
		",0,\n    ",
		",",
		",\n    ",
		",",
		"\n  "
	]), c.x, c.y, i, i, +(Math.abs(o) > 180), +(a > s), l.x, l.y);
	if (r > 0) {
		var d = Ph(t, n, r, a), f = Ph(t, n, r, s);
		u += Ue(Uh ||= Xh([
			"L ",
			",",
			"\n            A ",
			",",
			",0,\n            ",
			",",
			",\n            ",
			",",
			" Z"
		]), f.x, f.y, r, r, +(Math.abs(o) > 180), +(a <= s), d.x, d.y);
	} else u += Ue(Wh ||= Xh([
		"L ",
		",",
		" Z"
	]), t, n);
	return u;
}, eg = (e) => {
	var t = e.cx, n = e.cy, r = e.innerRadius, i = e.outerRadius, a = e.cornerRadius, o = e.forceCornerRadius, s = e.cornerIsExternal, c = e.startAngle, l = e.endAngle, u = We(l - c), d = Math.abs(c - l), f = !o && !s && d < 180, p = Math.sin(d / 2 * jh), m = f ? Math.min(a, i * p / (1 + p)) : a, h = f ? Math.min(a, r * p / (1 - p)) : a, g = Qh({
		cx: t,
		cy: n,
		radius: i,
		angle: c,
		sign: u,
		cornerRadius: m,
		cornerIsExternal: s
	}), _ = g.circleTangency, v = g.lineTangency, y = g.theta, b = Qh({
		cx: t,
		cy: n,
		radius: i,
		angle: l,
		sign: -u,
		cornerRadius: m,
		cornerIsExternal: s
	}), x = b.circleTangency, S = b.lineTangency, C = b.theta, w = s ? Math.abs(c - l) : Math.abs(c - l) - y - C;
	if (w < 0 && o) return Ue(Gh ||= Xh([
		"M ",
		",",
		"\n      a",
		",",
		",0,0,1,",
		",0\n      a",
		",",
		",0,0,1,",
		",0\n    "
	]), v.x, v.y, a, a, a * 2, a, a, -a * 2);
	var T = Ue(Kh ||= Xh([
		"M ",
		",",
		"\n    A",
		",",
		",0,0,",
		",",
		",",
		"\n    A",
		",",
		",0,",
		",",
		",",
		",",
		"\n    A",
		",",
		",0,0,",
		",",
		",",
		"\n  "
	]), v.x, v.y, m, m, +(u < 0), _.x, _.y, i, i, +(w > 180), +(u < 0), x.x, x.y, m, m, +(u < 0), S.x, S.y);
	if (r > 0) {
		var E = Qh({
			cx: t,
			cy: n,
			radius: r,
			angle: c,
			sign: u,
			isExternal: !0,
			cornerRadius: h,
			cornerIsExternal: s
		}), D = E.circleTangency, O = E.lineTangency, k = E.theta, A = Qh({
			cx: t,
			cy: n,
			radius: r,
			angle: l,
			sign: -u,
			isExternal: !0,
			cornerRadius: h,
			cornerIsExternal: s
		}), j = A.circleTangency, M = A.lineTangency, N = A.theta, P = s ? Math.abs(c - l) : Math.abs(c - l) - k - N;
		if (P < 0 && a === 0) return `${T}L${t},${n}Z`;
		T += Ue(qh ||= Xh([
			"L",
			",",
			"\n      A",
			",",
			",0,0,",
			",",
			",",
			"\n      A",
			",",
			",0,",
			",",
			",",
			",",
			"\n      A",
			",",
			",0,0,",
			",",
			",",
			"Z"
		]), M.x, M.y, h, h, +(u < 0), j.x, j.y, r, r, +(P > 180), +(u > 0), D.x, D.y, h, h, +(u < 0), O.x, O.y);
	} else T += Ue(Jh ||= Xh([
		"L",
		",",
		"Z"
	]), t, n);
	return T;
}, tg = {
	cx: 0,
	cy: 0,
	innerRadius: 0,
	outerRadius: 0,
	startAngle: 0,
	endAngle: 0,
	cornerRadius: 0,
	forceCornerRadius: !1,
	cornerIsExternal: !1
}, ng = (e) => {
	var t = mi(e, tg), n = t.cx, r = t.cy, i = t.innerRadius, a = t.outerRadius, o = t.cornerRadius, s = t.forceCornerRadius, c = t.cornerIsExternal, l = t.startAngle, u = t.endAngle, d = t.className;
	if (a < i || l === u) return null;
	var f = F("recharts-sector", d), p = a - i, m = Xe(o, p, 0, !0), h = m > 0 && Math.abs(l - u) < 360 ? eg({
		cx: n,
		cy: r,
		innerRadius: i,
		outerRadius: a,
		cornerRadius: Math.min(m, p / 2),
		forceCornerRadius: s,
		cornerIsExternal: c,
		startAngle: l,
		endAngle: u
	}) : $h({
		cx: n,
		cy: r,
		innerRadius: i,
		outerRadius: a,
		startAngle: l,
		endAngle: u
	});
	return /*#__PURE__*/ P.createElement("path", Yh({}, ve(t), {
		className: f,
		d: h
	}));
}, rg = (e) => {
	var t = e.fill;
	return typeof t == "object" && t ? /*#__PURE__*/ P.createElement(Br, { fill: t }, (t) => /*#__PURE__*/ P.createElement(ng, Yh({}, e, { fill: t }))) : /*#__PURE__*/ P.createElement(ng, Yh({}, e, { fill: t }));
};
// node_modules/recharts/es6/util/cursor/getCursorPoints.js
function ig(e, t, n) {
	if (e === "horizontal") return [{
		x: t.x,
		y: n.top
	}, {
		x: t.x,
		y: n.top + n.height
	}];
	if (e === "vertical") return [{
		x: n.left,
		y: t.y
	}, {
		x: n.left + n.width,
		y: t.y
	}];
	if (ai(t)) {
		if (e === "centric") {
			var r = t.cx, i = t.cy, a = t.innerRadius, o = t.outerRadius, s = t.angle, c = Ph(r, i, a, s), l = Ph(r, i, o, s);
			return [{
				x: c.x,
				y: c.y
			}, {
				x: l.x,
				y: l.y
			}];
		}
		return Vh(t);
	}
}
// node_modules/es-toolkit/dist/compat/util/toNumber.mjs
function ag(e) {
	return Fe(e) ? NaN : Number(e);
}
// node_modules/es-toolkit/dist/compat/util/toFinite.mjs
function og(e) {
	return e ? (e = ag(e), e === 1e400 || e === -1e400 ? (e < 0 ? -1 : 1) * Number.MAX_VALUE : e === e ? e : 0) : e === 0 ? e : 0;
}
// node_modules/es-toolkit/dist/compat/math/range.mjs
function sg(e, t, n) {
	n && typeof n != "number" && mo(e, t, n) && (t = n = void 0), e = og(e), t === void 0 ? (t = e, e = 0) : t = og(t), n = n === void 0 ? e < t ? 1 : -1 : og(n);
	let r = Math.max(Math.ceil((t - e) / (n || 1)), 0), i = Array(r);
	for (let t = 0; t < r; t++) i[t] = e, e += n;
	return i;
}
// node_modules/recharts/es6/state/selectors/dataSelectors.js
var cg = (e) => e.chartData, lg = H([(e) => e.chartData.chartData, (e) => e.chartData.computedData], (e, t) => ({
	chartData: e,
	computedData: t,
	dataEndIndex: e == null ? 0 : e.length - 1,
	dataStartIndex: 0
})), ug = (e, t, n, r) => r ? lg(e) : cg(e), dg = (e, t, n) => n ? lg(e) : cg(e), fg = H([ug], (e) => {
	var t = e.chartData, n = e.dataStartIndex, r = e.dataEndIndex;
	return t == null ? [] : t.slice(n, r + 1);
}), pg = H([lg], (e) => {
	var t = e.chartData, n = e.dataStartIndex, r = e.dataEndIndex;
	return t == null ? [] : t.slice(n, r + 1);
}), mg = H([cg], (e) => {
	var t = e.chartData, n = e.dataStartIndex, r = e.dataEndIndex;
	return t == null ? [] : t.slice(n, r + 1);
});
// node_modules/recharts/es6/util/isDomainSpecifiedByUser.js
function hg(e, t) {
	return bg(e) || yg(e, t) || _g(e, t) || gg();
}
function gg() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function _g(e, t) {
	if (e) {
		if (typeof e == "string") return vg(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? vg(e, t) : void 0;
	}
}
function vg(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function yg(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function bg(e) {
	if (Array.isArray(e)) return e;
}
function xg(e) {
	if (Array.isArray(e) && e.length === 2) {
		var t = hg(e, 2), n = t[0], r = t[1];
		if (G(n) && G(r)) return !0;
	}
	return !1;
}
function Sg(e, t, n) {
	return n ? e : [Math.min(e[0], t[0]), Math.max(e[1], t[1])];
}
function Cg(e, t) {
	if (t && typeof e != "function" && Array.isArray(e) && e.length === 2) {
		var n = hg(e, 2), r = n[0], i = n[1], a, o;
		if (G(r)) a = r;
		else if (typeof r == "function") return;
		if (G(i)) o = i;
		else if (typeof i == "function") return;
		var s = [a, o];
		if (xg(s)) return s;
	}
}
function wg(e, t, n) {
	if (n || t != null) {
		if (typeof e == "function" && t != null) try {
			var r = e(t, n);
			if (xg(r)) return Sg(r, t, n);
		} catch {}
		if (Array.isArray(e) && e.length === 2) {
			var i = hg(e, 2), a = i[0], o = i[1], s, c;
			if (a === "auto") t != null && (s = Math.min(...t));
			else if (I(a)) s = a;
			else if (typeof a == "function") try {
				t != null && (s = a(t?.[0]));
			} catch {}
			else if (typeof a == "string" && _u.test(a)) {
				var l = _u.exec(a);
				if (l == null || l[1] == null || t == null) s = void 0;
				else {
					var u = +l[1];
					s = t[0] - u;
				}
			} else s = t?.[0];
			if (o === "auto") t != null && (c = Math.max(...t));
			else if (I(o)) c = o;
			else if (typeof o == "function") try {
				t != null && (c = o(t?.[1]));
			} catch {}
			else if (typeof o == "string" && vu.test(o)) {
				var d = vu.exec(o);
				if (d == null || d[1] == null || t == null) c = void 0;
				else {
					var f = +d[1];
					c = t[1] + f;
				}
			} else c = t?.[1];
			var p = [s, c];
			if (xg(p)) return t == null ? p : Sg(p, t, n);
		}
	}
}
// node_modules/recharts/es6/state/chartDataSlice.js
var Tg = {
	chartData: void 0,
	computedData: void 0,
	dataStartIndex: 0,
	dataEndIndex: 0
};
function Eg(e) {
	var t = e.chartData, n = e.dataStartIndex, r = e.dataEndIndex;
	return t == null || t.length === 0 ? [0, 1e400] : [n, r];
}
var Dg = Gc({
	name: "chartData",
	initialState: Tg,
	reducers: {
		setChartData(e, t) {
			e.chartData = U(t.payload), t.payload == null ? (e.dataStartIndex = 0, e.dataEndIndex = 0) : (t.payload.length > 0 && e.dataEndIndex !== t.payload.length - 1 && (e.dataEndIndex = t.payload.length - 1), t.payload.length > 0 && (e.dataStartIndex = Math.min(Math.max(e.dataStartIndex, 0), t.payload.length - 1)));
		},
		setComputedData(e, t) {
			e.computedData = t.payload;
		},
		setDataStartEndIndexes(e, t) {
			var n = t.payload, r = n.startIndex, i = n.endIndex, a = e.chartData != null && e.chartData.length > 0 ? e.chartData.length - 1 : void 0, o = (e) => a == null ? e : Math.min(Math.max(e, 0), a);
			r != null && (e.dataStartIndex = o(r)), i != null && (e.dataEndIndex = o(i));
		}
	}
}), Og = Dg.actions, kg = Og.setChartData, Ag = Og.setDataStartEndIndexes;
Og.setComputedData;
var jg = Dg.reducer, J = /* @__PURE__ */ i((/* @__PURE__ */ n(((e, t, n) => {
	var r;
	(function(e) {
		var n = 1e9, i = {
			precision: 20,
			rounding: 4,
			toExpNeg: -7,
			toExpPos: 21,
			LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
		}, a = !0, o = "[DecimalError] ", s = o + "Invalid argument: ", c = o + "Exponent out of range: ", l = Math.floor, u = Math.pow, d = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i, f, p = 1e7, m = 7, h = 0x1fffffffffffff, g = l(h / m), _ = {};
		_.absoluteValue = _.abs = function() {
			var e = new this.constructor(this);
			return e.s &&= 1, e;
		}, _.comparedTo = _.cmp = function(e) {
			var t, n, r, i, a = this;
			if (e = new a.constructor(e), a.s !== e.s) return a.s || -e.s;
			if (a.e !== e.e) return a.e > e.e ^ a.s < 0 ? 1 : -1;
			for (r = a.d.length, i = e.d.length, t = 0, n = r < i ? r : i; t < n; ++t) if (a.d[t] !== e.d[t]) return a.d[t] > e.d[t] ^ a.s < 0 ? 1 : -1;
			return r === i ? 0 : r > i ^ a.s < 0 ? 1 : -1;
		}, _.decimalPlaces = _.dp = function() {
			var e = this, t = e.d.length - 1, n = (t - e.e) * m;
			if (t = e.d[t], t) for (; t % 10 == 0; t /= 10) n--;
			return n < 0 ? 0 : n;
		}, _.dividedBy = _.div = function(e) {
			return x(this, new this.constructor(e));
		}, _.dividedToIntegerBy = _.idiv = function(e) {
			var t = this, n = t.constructor;
			return O(x(t, new n(e), 0, 1), n.precision);
		}, _.equals = _.eq = function(e) {
			return !this.cmp(e);
		}, _.exponent = function() {
			return C(this);
		}, _.greaterThan = _.gt = function(e) {
			return this.cmp(e) > 0;
		}, _.greaterThanOrEqualTo = _.gte = function(e) {
			return this.cmp(e) >= 0;
		}, _.isInteger = _.isint = function() {
			return this.e > this.d.length - 2;
		}, _.isNegative = _.isneg = function() {
			return this.s < 0;
		}, _.isPositive = _.ispos = function() {
			return this.s > 0;
		}, _.isZero = function() {
			return this.s === 0;
		}, _.lessThan = _.lt = function(e) {
			return this.cmp(e) < 0;
		}, _.lessThanOrEqualTo = _.lte = function(e) {
			return this.cmp(e) < 1;
		}, _.logarithm = _.log = function(e) {
			var t, n = this, r = n.constructor, i = r.precision, s = i + 5;
			if (e === void 0) e = new r(10);
			else if (e = new r(e), e.s < 1 || e.eq(f)) throw Error(o + "NaN");
			if (n.s < 1) throw Error(o + (n.s ? "NaN" : "-Infinity"));
			return n.eq(f) ? new r(0) : (a = !1, t = x(E(n, s), E(e, s), s), a = !0, O(t, i));
		}, _.minus = _.sub = function(e) {
			var t = this;
			return e = new t.constructor(e), t.s == e.s ? k(t, e) : v(t, (e.s = -e.s, e));
		}, _.modulo = _.mod = function(e) {
			var t, n = this, r = n.constructor, i = r.precision;
			if (e = new r(e), !e.s) throw Error(o + "NaN");
			return n.s ? (a = !1, t = x(n, e, 0, 1).times(e), a = !0, n.minus(t)) : O(new r(n), i);
		}, _.naturalExponential = _.exp = function() {
			return S(this);
		}, _.naturalLogarithm = _.ln = function() {
			return E(this);
		}, _.negated = _.neg = function() {
			var e = new this.constructor(this);
			return e.s = -e.s || 0, e;
		}, _.plus = _.add = function(e) {
			var t = this;
			return e = new t.constructor(e), t.s == e.s ? v(t, e) : k(t, (e.s = -e.s, e));
		}, _.precision = _.sd = function(e) {
			var t, n, r, i = this;
			if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(s + e);
			if (t = C(i) + 1, r = i.d.length - 1, n = r * m + 1, r = i.d[r], r) {
				for (; r % 10 == 0; r /= 10) n--;
				for (r = i.d[0]; r >= 10; r /= 10) n++;
			}
			return e && t > n ? t : n;
		}, _.squareRoot = _.sqrt = function() {
			var e, t, n, r, i, s, c, u = this, d = u.constructor;
			if (u.s < 1) {
				if (!u.s) return new d(0);
				throw Error(o + "NaN");
			}
			for (e = C(u), a = !1, i = Math.sqrt(+u), i == 0 || i == 1 / 0 ? (t = b(u.d), (t.length + e) % 2 == 0 && (t += "0"), i = Math.sqrt(t), e = l((e + 1) / 2) - (e < 0 || e % 2), i == 1 / 0 ? t = "5e" + e : (t = i.toExponential(), t = t.slice(0, t.indexOf("e") + 1) + e), r = new d(t)) : r = new d(i.toString()), n = d.precision, i = c = n + 3;;) if (s = r, r = s.plus(x(u, s, c + 2)).times(.5), b(s.d).slice(0, c) === (t = b(r.d)).slice(0, c)) {
				if (t = t.slice(c - 3, c + 1), i == c && t == "4999") {
					if (O(s, n + 1, 0), s.times(s).eq(u)) {
						r = s;
						break;
					}
				} else if (t != "9999") break;
				c += 4;
			}
			return a = !0, O(r, n);
		}, _.times = _.mul = function(e) {
			var t, n, r, i, o, s, c, l, u, d = this, f = d.constructor, m = d.d, h = (e = new f(e)).d;
			if (!d.s || !e.s) return new f(0);
			for (e.s *= d.s, n = d.e + e.e, l = m.length, u = h.length, l < u && (o = m, m = h, h = o, s = l, l = u, u = s), o = [], s = l + u, r = s; r--;) o.push(0);
			for (r = u; --r >= 0;) {
				for (t = 0, i = l + r; i > r;) c = o[i] + h[r] * m[i - r - 1] + t, o[i--] = c % p | 0, t = c / p | 0;
				o[i] = (o[i] + t) % p | 0;
			}
			for (; !o[--s];) o.pop();
			return t ? ++n : o.shift(), e.d = o, e.e = n, a ? O(e, f.precision) : e;
		}, _.toDecimalPlaces = _.todp = function(e, t) {
			var r = this, i = r.constructor;
			return r = new i(r), e === void 0 ? r : (y(e, 0, n), t === void 0 ? t = i.rounding : y(t, 0, 8), O(r, e + C(r) + 1, t));
		}, _.toExponential = function(e, t) {
			var r, i = this, a = i.constructor;
			return e === void 0 ? r = A(i, !0) : (y(e, 0, n), t === void 0 ? t = a.rounding : y(t, 0, 8), i = O(new a(i), e + 1, t), r = A(i, !0, e + 1)), r;
		}, _.toFixed = function(e, t) {
			var r, i, a = this, o = a.constructor;
			return e === void 0 ? A(a) : (y(e, 0, n), t === void 0 ? t = o.rounding : y(t, 0, 8), i = O(new o(a), e + C(a) + 1, t), r = A(i.abs(), !1, e + C(i) + 1), a.isneg() && !a.isZero() ? "-" + r : r);
		}, _.toInteger = _.toint = function() {
			var e = this, t = e.constructor;
			return O(new t(e), C(e) + 1, t.rounding);
		}, _.toNumber = function() {
			return +this;
		}, _.toPower = _.pow = function(e) {
			var t, n, r, i, s, c, u = this, d = u.constructor, p = 12, g = +(e = new d(e));
			if (!e.s) return new d(f);
			if (u = new d(u), !u.s) {
				if (e.s < 1) throw Error(o + "Infinity");
				return u;
			}
			if (u.eq(f)) return u;
			if (r = d.precision, e.eq(f)) return O(u, r);
			if (t = e.e, n = e.d.length - 1, c = t >= n, s = u.s, !c) {
				if (s < 0) throw Error(o + "NaN");
			} else if ((n = g < 0 ? -g : g) <= h) {
				for (i = new d(f), t = Math.ceil(r / m + 4), a = !1; n % 2 && (i = i.times(u), j(i.d, t)), n = l(n / 2), n !== 0;) u = u.times(u), j(u.d, t);
				return a = !0, e.s < 0 ? new d(f).div(i) : O(i, r);
			}
			return s = s < 0 && e.d[Math.max(t, n)] & 1 ? -1 : 1, u.s = 1, a = !1, i = e.times(E(u, r + p)), a = !0, i = S(i), i.s = s, i;
		}, _.toPrecision = function(e, t) {
			var r, i, a = this, o = a.constructor;
			return e === void 0 ? (r = C(a), i = A(a, r <= o.toExpNeg || r >= o.toExpPos)) : (y(e, 1, n), t === void 0 ? t = o.rounding : y(t, 0, 8), a = O(new o(a), e, t), r = C(a), i = A(a, e <= r || r <= o.toExpNeg, e)), i;
		}, _.toSignificantDigits = _.tosd = function(e, t) {
			var r = this, i = r.constructor;
			return e === void 0 ? (e = i.precision, t = i.rounding) : (y(e, 1, n), t === void 0 ? t = i.rounding : y(t, 0, 8)), O(new i(r), e, t);
		}, _.toString = _.valueOf = _.val = _.toJSON = function() {
			var e = this, t = C(e), n = e.constructor;
			return A(e, t <= n.toExpNeg || t >= n.toExpPos);
		};
		function v(e, t) {
			var n, r, i, o, s, c, l, u, d = e.constructor, f = d.precision;
			if (!e.s || !t.s) return t.s || (t = new d(e)), a ? O(t, f) : t;
			if (l = e.d, u = t.d, s = e.e, i = t.e, l = l.slice(), o = s - i, o) {
				for (o < 0 ? (r = l, o = -o, c = u.length) : (r = u, i = s, c = l.length), s = Math.ceil(f / m), c = s > c ? s + 1 : c + 1, o > c && (o = c, r.length = 1), r.reverse(); o--;) r.push(0);
				r.reverse();
			}
			for (c = l.length, o = u.length, c - o < 0 && (o = c, r = u, u = l, l = r), n = 0; o;) n = (l[--o] = l[o] + u[o] + n) / p | 0, l[o] %= p;
			for (n && (l.unshift(n), ++i), c = l.length; l[--c] == 0;) l.pop();
			return t.d = l, t.e = i, a ? O(t, f) : t;
		}
		function y(e, t, n) {
			if (e !== ~~e || e < t || e > n) throw Error(s + e);
		}
		function b(e) {
			var t, n, r, i = e.length - 1, a = "", o = e[0];
			if (i > 0) {
				for (a += o, t = 1; t < i; t++) r = e[t] + "", n = m - r.length, n && (a += T(n)), a += r;
				o = e[t], r = o + "", n = m - r.length, n && (a += T(n));
			} else if (o === 0) return "0";
			for (; o % 10 == 0;) o /= 10;
			return a + o;
		}
		var x = (function() {
			function e(e, t) {
				var n, r = 0, i = e.length;
				for (e = e.slice(); i--;) n = e[i] * t + r, e[i] = n % p | 0, r = n / p | 0;
				return r && e.unshift(r), e;
			}
			function t(e, t, n, r) {
				var i, a;
				if (n != r) a = n > r ? 1 : -1;
				else for (i = a = 0; i < n; i++) if (e[i] != t[i]) {
					a = e[i] > t[i] ? 1 : -1;
					break;
				}
				return a;
			}
			function n(e, t, n) {
				for (var r = 0; n--;) e[n] -= r, r = +(e[n] < t[n]), e[n] = r * p + e[n] - t[n];
				for (; !e[0] && e.length > 1;) e.shift();
			}
			return function(r, i, a, s) {
				var c, l, u, d, f, h, g, _, v, y, b, x, S, w, T, E, D, k, A = r.constructor, j = r.s == i.s ? 1 : -1, M = r.d, N = i.d;
				if (!r.s) return new A(r);
				if (!i.s) throw Error(o + "Division by zero");
				for (l = r.e - i.e, D = N.length, T = M.length, g = new A(j), _ = g.d = [], u = 0; N[u] == (M[u] || 0);) ++u;
				if (N[u] > (M[u] || 0) && --l, x = a == null ? a = A.precision : s ? a + (C(r) - C(i)) + 1 : a, x < 0) return new A(0);
				if (x = x / m + 2 | 0, u = 0, D == 1) for (d = 0, N = N[0], x++; (u < T || d) && x--; u++) S = d * p + (M[u] || 0), _[u] = S / N | 0, d = S % N | 0;
				else {
					for (d = p / (N[0] + 1) | 0, d > 1 && (N = e(N, d), M = e(M, d), D = N.length, T = M.length), w = D, v = M.slice(0, D), y = v.length; y < D;) v[y++] = 0;
					k = N.slice(), k.unshift(0), E = N[0], N[1] >= p / 2 && ++E;
					do
						d = 0, c = t(N, v, D, y), c < 0 ? (b = v[0], D != y && (b = b * p + (v[1] || 0)), d = b / E | 0, d > 1 ? (d >= p && (d = p - 1), f = e(N, d), h = f.length, y = v.length, c = t(f, v, h, y), c == 1 && (d--, n(f, D < h ? k : N, h))) : (d == 0 && (c = d = 1), f = N.slice()), h = f.length, h < y && f.unshift(0), n(v, f, y), c == -1 && (y = v.length, c = t(N, v, D, y), c < 1 && (d++, n(v, D < y ? k : N, y))), y = v.length) : c === 0 && (d++, v = [0]), _[u++] = d, c && v[0] ? v[y++] = M[w] || 0 : (v = [M[w]], y = 1);
					while ((w++ < T || v[0] !== void 0) && x--);
				}
				return _[0] || _.shift(), g.e = l, O(g, s ? a + C(g) + 1 : a);
			};
		})();
		function S(e, t) {
			var n, r, i, o, s, l, d = 0, p = 0, m = e.constructor, h = m.precision;
			if (C(e) > 16) throw Error(c + C(e));
			if (!e.s) return new m(f);
			for (t == null ? (a = !1, l = h) : l = t, s = new m(.03125); e.abs().gte(.1);) e = e.times(s), p += 5;
			for (r = Math.log(u(2, p)) / Math.LN10 * 2 + 5 | 0, l += r, n = i = o = new m(f), m.precision = l;;) {
				if (i = O(i.times(e), l), n = n.times(++d), s = o.plus(x(i, n, l)), b(s.d).slice(0, l) === b(o.d).slice(0, l)) {
					for (; p--;) o = O(o.times(o), l);
					return m.precision = h, t == null ? (a = !0, O(o, h)) : o;
				}
				o = s;
			}
		}
		function C(e) {
			for (var t = e.e * m, n = e.d[0]; n >= 10; n /= 10) t++;
			return t;
		}
		function w(e, t, n) {
			if (t > e.LN10.sd()) throw a = !0, n && (e.precision = n), Error(o + "LN10 precision limit exceeded");
			return O(new e(e.LN10), t);
		}
		function T(e) {
			for (var t = ""; e--;) t += "0";
			return t;
		}
		function E(e, t) {
			var n, r, i, s, c, l, u, d, p, m = 1, h = 10, g = e, _ = g.d, v = g.constructor, y = v.precision;
			if (g.s < 1) throw Error(o + (g.s ? "NaN" : "-Infinity"));
			if (g.eq(f)) return new v(0);
			if (t == null ? (a = !1, d = y) : d = t, g.eq(10)) return t ?? (a = !0), w(v, d);
			if (d += h, v.precision = d, n = b(_), r = n.charAt(0), s = C(g), Math.abs(s) < 15e14) {
				for (; r < 7 && r != 1 || r == 1 && n.charAt(1) > 3;) g = g.times(e), n = b(g.d), r = n.charAt(0), m++;
				s = C(g), r > 1 ? (g = new v("0." + n), s++) : g = new v(r + "." + n.slice(1));
			} else return u = w(v, d + 2, y).times(s + ""), g = E(new v(r + "." + n.slice(1)), d - h).plus(u), v.precision = y, t == null ? (a = !0, O(g, y)) : g;
			for (l = c = g = x(g.minus(f), g.plus(f), d), p = O(g.times(g), d), i = 3;;) {
				if (c = O(c.times(p), d), u = l.plus(x(c, new v(i), d)), b(u.d).slice(0, d) === b(l.d).slice(0, d)) return l = l.times(2), s !== 0 && (l = l.plus(w(v, d + 2, y).times(s + ""))), l = x(l, new v(m), d), v.precision = y, t == null ? (a = !0, O(l, y)) : l;
				l = u, i += 2;
			}
		}
		function D(e, t) {
			var n, r, i;
			for ((n = t.indexOf(".")) > -1 && (t = t.replace(".", "")), (r = t.search(/e/i)) > 0 ? (n < 0 && (n = r), n += +t.slice(r + 1), t = t.substring(0, r)) : n < 0 && (n = t.length), r = 0; t.charCodeAt(r) === 48;) ++r;
			for (i = t.length; t.charCodeAt(i - 1) === 48;) --i;
			if (t = t.slice(r, i), t) {
				if (i -= r, n = n - r - 1, e.e = l(n / m), e.d = [], r = (n + 1) % m, n < 0 && (r += m), r < i) {
					for (r && e.d.push(+t.slice(0, r)), i -= m; r < i;) e.d.push(+t.slice(r, r += m));
					t = t.slice(r), r = m - t.length;
				} else r -= i;
				for (; r--;) t += "0";
				if (e.d.push(+t), a && (e.e > g || e.e < -g)) throw Error(c + n);
			} else e.s = 0, e.e = 0, e.d = [0];
			return e;
		}
		function O(e, t, n) {
			var r, i, o, s, d, f, h, _, v = e.d;
			for (s = 1, o = v[0]; o >= 10; o /= 10) s++;
			if (r = t - s, r < 0) r += m, i = t, h = v[_ = 0];
			else {
				if (_ = Math.ceil((r + 1) / m), o = v.length, _ >= o) return e;
				for (h = o = v[_], s = 1; o >= 10; o /= 10) s++;
				r %= m, i = r - m + s;
			}
			if (n !== void 0 && (o = u(10, s - i - 1), d = h / o % 10 | 0, f = t < 0 || v[_ + 1] !== void 0 || h % o, f = n < 4 ? (d || f) && (n == 0 || n == (e.s < 0 ? 3 : 2)) : d > 5 || d == 5 && (n == 4 || f || n == 6 && (r > 0 ? i > 0 ? h / u(10, s - i) : 0 : v[_ - 1]) % 10 & 1 || n == (e.s < 0 ? 8 : 7))), t < 1 || !v[0]) return f ? (o = C(e), v.length = 1, t = t - o - 1, v[0] = u(10, (m - t % m) % m), e.e = l(-t / m) || 0) : (v.length = 1, v[0] = e.e = e.s = 0), e;
			if (r == 0 ? (v.length = _, o = 1, _--) : (v.length = _ + 1, o = u(10, m - r), v[_] = i > 0 ? (h / u(10, s - i) % u(10, i) | 0) * o : 0), f) for (;;) if (_ == 0) {
				(v[0] += o) == p && (v[0] = 1, ++e.e);
				break;
			} else {
				if (v[_] += o, v[_] != p) break;
				v[_--] = 0, o = 1;
			}
			for (r = v.length; v[--r] === 0;) v.pop();
			if (a && (e.e > g || e.e < -g)) throw Error(c + C(e));
			return e;
		}
		function k(e, t) {
			var n, r, i, o, s, c, l, u, d, f, h = e.constructor, g = h.precision;
			if (!e.s || !t.s) return t.s ? t.s = -t.s : t = new h(e), a ? O(t, g) : t;
			if (l = e.d, f = t.d, r = t.e, u = e.e, l = l.slice(), s = u - r, s) {
				for (d = s < 0, d ? (n = l, s = -s, c = f.length) : (n = f, r = u, c = l.length), i = Math.max(Math.ceil(g / m), c) + 2, s > i && (s = i, n.length = 1), n.reverse(), i = s; i--;) n.push(0);
				n.reverse();
			} else {
				for (i = l.length, c = f.length, d = i < c, d && (c = i), i = 0; i < c; i++) if (l[i] != f[i]) {
					d = l[i] < f[i];
					break;
				}
				s = 0;
			}
			for (d && (n = l, l = f, f = n, t.s = -t.s), c = l.length, i = f.length - c; i > 0; --i) l[c++] = 0;
			for (i = f.length; i > s;) {
				if (l[--i] < f[i]) {
					for (o = i; o && l[--o] === 0;) l[o] = p - 1;
					--l[o], l[i] += p;
				}
				l[i] -= f[i];
			}
			for (; l[--c] === 0;) l.pop();
			for (; l[0] === 0; l.shift()) --r;
			return l[0] ? (t.d = l, t.e = r, a ? O(t, g) : t) : new h(0);
		}
		function A(e, t, n) {
			var r, i = C(e), a = b(e.d), o = a.length;
			return t ? (n && (r = n - o) > 0 ? a = a.charAt(0) + "." + a.slice(1) + T(r) : o > 1 && (a = a.charAt(0) + "." + a.slice(1)), a = a + (i < 0 ? "e" : "e+") + i) : i < 0 ? (a = "0." + T(-i - 1) + a, n && (r = n - o) > 0 && (a += T(r))) : i >= o ? (a += T(i + 1 - o), n && (r = n - i - 1) > 0 && (a = a + "." + T(r))) : ((r = i + 1) < o && (a = a.slice(0, r) + "." + a.slice(r)), n && (r = n - o) > 0 && (i + 1 === o && (a += "."), a += T(r))), e.s < 0 ? "-" + a : a;
		}
		function j(e, t) {
			if (e.length > t) return e.length = t, !0;
		}
		function M(e) {
			var t, n, r;
			function i(e) {
				var t = this;
				if (!(t instanceof i)) return new i(e);
				if (t.constructor = i, e instanceof i) t.s = e.s, t.e = e.e, t.d = (e = e.d) ? e.slice() : e;
				else {
					if (typeof e == "number") {
						if (e * 0 != 0) throw Error(s + e);
						if (e > 0) t.s = 1;
						else if (e < 0) e = -e, t.s = -1;
						else {
							t.s = 0, t.e = 0, t.d = [0];
							return;
						}
						if (e === ~~e && e < 1e7) {
							t.e = 0, t.d = [e];
							return;
						}
						return D(t, e.toString());
					}
					if (typeof e != "string") throw Error(s + e);
					if (e.charCodeAt(0) === 45 ? (e = e.slice(1), t.s = -1) : t.s = 1, d.test(e)) D(t, e);
					else throw Error(s + e);
				}
			}
			if (i.prototype = _, i.ROUND_UP = 0, i.ROUND_DOWN = 1, i.ROUND_CEIL = 2, i.ROUND_FLOOR = 3, i.ROUND_HALF_UP = 4, i.ROUND_HALF_DOWN = 5, i.ROUND_HALF_EVEN = 6, i.ROUND_HALF_CEIL = 7, i.ROUND_HALF_FLOOR = 8, i.clone = M, i.config = i.set = N, e === void 0 && (e = {}), e) for (r = [
				"precision",
				"rounding",
				"toExpNeg",
				"toExpPos",
				"LN10"
			], t = 0; t < r.length;) e.hasOwnProperty(n = r[t++]) || (e[n] = this[n]);
			return i.config(e), i;
		}
		function N(e) {
			if (!e || typeof e != "object") throw Error(o + "Object expected");
			var t, r, i, a = [
				"precision",
				1,
				n,
				"rounding",
				0,
				8,
				"toExpNeg",
				-1 / 0,
				0,
				"toExpPos",
				0,
				1 / 0
			];
			for (t = 0; t < a.length; t += 3) if ((i = e[r = a[t]]) !== void 0) {
				if (l(i) === i && i >= a[t + 1] && i <= a[t + 2]) this[r] = i;
				else throw Error(s + r + ": " + i);
			}
			if ((i = e[r = "LN10"]) !== void 0) {
				if (i == Math.LN10) this[r] = new this(i);
				else throw Error(s + r + ": " + i);
			}
			return this;
		}
		i = M(i), i.default = i.Decimal = i, f = new i(1), typeof r == "function" && r.amd ? r(function() {
			return i;
		}) : t !== void 0 && t.exports ? t.exports = i : (e ||= typeof self < "u" && self && self.self == self ? self : Function("return this")(), e.Decimal = i);
	})(n);
})))());
function Mg(e) {
	return e === 0 ? 1 : Math.floor(new J.default(e).abs().log(10).toNumber()) + 1;
}
function Ng(e, t, n) {
	for (var r = new J.default(e), i = 0, a = []; r.lt(t) && i < 1e5;) {
		a.push(r.toNumber());
		var o = r.add(n);
		if (!o.gt(r)) break;
		r = o, i++;
	}
	return a;
}
// node_modules/recharts/es6/util/scale/getNiceTickValues.js
function Pg(e, t) {
	return zg(e) || Rg(e, t) || Ig(e, t) || Fg();
}
function Fg() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function Ig(e, t) {
	if (e) {
		if (typeof e == "string") return Lg(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Lg(e, t) : void 0;
	}
}
function Lg(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Rg(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function zg(e) {
	if (Array.isArray(e)) return e;
}
var Bg = (e) => {
	var t = Pg(e, 2), n = t[0], r = t[1], i = n, a = r;
	return n > r && (i = r, a = n), [i, a];
}, Vg = (e, t, n) => {
	if (e.lte(0)) return new J.default(0);
	var r = Mg(e.toNumber()), i = new J.default(10).pow(r), a = e.div(i), o = r === 1 ? .1 : .05, s = new J.default(Math.ceil(a.div(o).toNumber())).add(n).mul(o).mul(i);
	return t ? new J.default(s.toNumber()) : new J.default(Math.ceil(s.toNumber()));
}, Hg = (e, t, n) => {
	if (e.lte(0)) return new J.default(0);
	var r = [
		1,
		2,
		2.5,
		5
	], i = e.toNumber(), a = Math.floor(new J.default(i).abs().log(10).toNumber()), o = new J.default(10).pow(a), s = e.div(o).toNumber(), c = r.findIndex((e) => e >= s - 1e-10);
	if (c === -1 && (o = o.mul(10), c = 0), c += n, c >= r.length) {
		var l = Math.floor(c / r.length);
		c %= r.length, o = o.mul(new J.default(10).pow(l));
	}
	var u = r[c] ?? 1, d = new J.default(u).mul(o);
	return t ? d : new J.default(Math.ceil(d.toNumber()));
}, Ug = (e, t, n) => {
	var r = new J.default(1), i = new J.default(e);
	if (!i.isint() && n) {
		var a = Math.abs(e);
		a < 1 ? (r = new J.default(10).pow(Mg(e) - 1), i = new J.default(Math.floor(i.div(r).toNumber())).mul(r)) : a > 1 && (i = new J.default(Math.floor(e)));
	} else e === 0 ? i = new J.default(Math.floor((t - 1) / 2)) : n || (i = new J.default(Math.floor(e)));
	for (var o = Math.floor((t - 1) / 2), s = [], c = 0; c < t; c++) s.push(i.add(new J.default(c - o).mul(r)).toNumber());
	return s;
}, Wg = function(e, t, n, r) {
	var i = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0, a = arguments.length > 5 && arguments[5] !== void 0 ? arguments[5] : Vg;
	if (!Number.isFinite((t - e) / (n - 1))) return {
		step: new J.default(0),
		tickMin: new J.default(0),
		tickMax: new J.default(0)
	};
	var o = e < 0 && t > 0 ? Math.max(n, 3) : n, s = a(new J.default(t).sub(e).div(o - 1), r, i), c;
	e <= 0 && t >= 0 ? c = new J.default(0) : (c = new J.default(e).add(t).div(2), c = c.sub(new J.default(c).mod(s)));
	var l = Math.ceil(c.sub(e).div(s).toNumber()), u = Math.ceil(new J.default(t).sub(c).div(s).toNumber()), d = l + u + 1;
	return d > o ? Wg(e, t, o, r, i + 1, a) : (d < o && (u = t > 0 ? u + (o - d) : u, l = t > 0 ? l : l + (o - d)), {
		step: s,
		tickMin: c.sub(new J.default(l).mul(s)),
		tickMax: c.add(new J.default(u).mul(s))
	});
}, Gg = function(e) {
	var t = Pg(e, 2), n = t[0], r = t[1], i = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6, a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "auto", s = Math.max(i, 2), c = Pg(Bg([n, r]), 2), l = c[0], u = c[1];
	if (l === -1e400 || u === 1e400) {
		var d = u === 1e400 ? [l, ...Array(s - 1).fill(1e400)] : [...Array(s - 1).fill(-1e400), u];
		return n > r ? d.reverse() : d;
	}
	if (l === u) return Ug(l, i, a);
	var f = Wg(l, u, s, a, 0, o === "snap125" ? Hg : Vg), p = f.step, m = Ng(f.tickMin, f.tickMax.add(new J.default(.1).mul(p)), p);
	return n > r ? m.reverse() : m;
}, Kg = function(e, t) {
	var n = Pg(e, 2), r = n[0], i = n[1], a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0, o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : "auto", s = Pg(Bg([r, i]), 2), c = s[0], l = s[1];
	if (c === -1e400 || l === 1e400) return [r, i];
	if (c === l) return [c];
	var u = o === "snap125" ? Hg : Vg, d = Math.max(t, 2), f = u(new J.default(l).sub(c).div(d - 1), a, 0), p = [...Ng(new J.default(c), new J.default(l), f), l];
	if (a === !1) {
		p = p.map((e) => Math.round(e));
		var m = p.length - 1;
		m > 0 && p[m] === p[m - 1] && (p = p.slice(0, m));
	}
	return r > i ? p.reverse() : p;
}, qg = (e) => e.rootProps.maxBarSize, Jg = (e) => e.rootProps.barGap, Yg = (e) => e.rootProps.barCategoryGap, Xg = (e) => e.rootProps.barSize, Zg = (e) => e.rootProps.stackOffset, Qg = (e) => e.rootProps.reverseStackOrder, $g = (e) => e.options.chartName, e_ = (e) => e.rootProps.syncId, t_ = (e) => e.rootProps.syncMethod, n_ = (e) => e.options.eventEmitter, r_ = (e) => e.rootProps.baseValue, i_ = {
	grid: -100,
	barBackground: -50,
	area: 100,
	cursorRectangle: 200,
	bar: 300,
	line: 400,
	axis: 500,
	scatter: 600,
	activeBar: 1e3,
	cursorLine: 1100,
	activeDot: 1200,
	labelBackground: 1900,
	label: 2e3
}, a_ = {
	allowDecimals: !1,
	allowDuplicatedCategory: !0,
	allowDataOverflow: !1,
	angle: 0,
	angleAxisId: 0,
	axisLine: !0,
	axisLineType: "polygon",
	cx: 0,
	cy: 0,
	hide: !1,
	includeHidden: !1,
	label: !1,
	niceTicks: "auto",
	orientation: "outer",
	reversed: !1,
	scale: "auto",
	tick: !0,
	tickLine: !0,
	tickSize: 8,
	type: "auto",
	zIndex: i_.axis
}, o_ = {
	allowDataOverflow: !1,
	allowDecimals: !1,
	allowDuplicatedCategory: !0,
	angle: 0,
	axisLine: !0,
	includeHidden: !1,
	hide: !1,
	niceTicks: "auto",
	label: !1,
	orientation: "right",
	radiusAxisId: 0,
	reversed: !1,
	scale: "auto",
	tick: !0,
	tickCount: 5,
	tickLine: !0,
	type: "auto",
	zIndex: i_.axis
}, s_ = (e, t) => {
	if (e && t) return e != null && e.reversed ? [t[1], t[0]] : t;
};
// node_modules/recharts/es6/util/getAxisTypeBasedOnLayout.js
function c_(e, t, n) {
	if (n !== "auto") return n;
	if (e != null) return ru(e, t) ? "category" : "number";
}
// node_modules/recharts/es6/state/selectors/polarAxisSelectors.js
function l_(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function u_(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? l_(Object(n), !0).forEach(function(t) {
			d_(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : l_(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function d_(e, t, n) {
	return (t = f_(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function f_(e) {
	var t = p_(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function p_(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var m_ = {
	allowDataOverflow: a_.allowDataOverflow,
	allowDecimals: a_.allowDecimals,
	allowDuplicatedCategory: !1,
	dataKey: void 0,
	domain: void 0,
	id: a_.angleAxisId,
	includeHidden: !1,
	name: void 0,
	reversed: a_.reversed,
	scale: a_.scale,
	tick: a_.tick,
	tickCount: void 0,
	ticks: void 0,
	type: a_.type,
	unit: void 0,
	niceTicks: "auto"
}, h_ = {
	allowDataOverflow: o_.allowDataOverflow,
	allowDecimals: o_.allowDecimals,
	allowDuplicatedCategory: o_.allowDuplicatedCategory,
	dataKey: void 0,
	domain: void 0,
	id: o_.radiusAxisId,
	includeHidden: o_.includeHidden,
	name: void 0,
	reversed: o_.reversed,
	scale: o_.scale,
	tick: o_.tick,
	tickCount: o_.tickCount,
	ticks: void 0,
	type: o_.type,
	unit: void 0,
	niceTicks: "auto"
}, g_ = H([(e, t) => {
	if (t != null) return e.polarAxis.angleAxis[t];
}, Md], (e, t) => {
	if (e != null) return e;
	var n = c_(t, "angleAxis", m_.type) ?? "category";
	return u_(u_({}, m_), {}, { type: n });
}), __ = H([(e, t) => e.polarAxis.radiusAxis[t], Md], (e, t) => {
	if (e != null) return e;
	var n = c_(t, "radiusAxis", h_.type) ?? "category";
	return u_(u_({}, h_), {}, { type: n });
}), v_ = (e) => e.polarOptions, y_ = H([
	wu,
	Tu,
	Vu
], Fh), b_ = H([v_, y_], (e, t) => {
	if (e != null) return Xe(e.innerRadius, t, 0);
}), x_ = H([v_, y_], (e, t) => {
	if (e != null) return Xe(e.outerRadius, t, t * .8);
}), S_ = H([v_], (e) => e == null ? [0, 0] : [e.startAngle, e.endAngle]), C_ = H([g_, S_], s_), w_ = H([
	y_,
	b_,
	x_
], (e, t, n) => {
	if (e != null && t != null && n != null) return [t, n];
}), T_ = H([__, w_], s_), E_ = H([
	q,
	v_,
	b_,
	x_,
	wu,
	Tu
], (e, t, n, r, i, a) => {
	if (!(e !== "centric" && e !== "radial" || t == null || n == null || r == null)) {
		var o = t.cx, s = t.cy, c = t.startAngle, l = t.endAngle;
		return {
			cx: Xe(o, i, i / 2),
			cy: Xe(s, a, a / 2),
			innerRadius: n,
			outerRadius: r,
			startAngle: c,
			endAngle: l,
			clockWise: !1
		};
	}
}), Y = (e, t) => t, D_ = (e, t, n) => n;
// node_modules/recharts/es6/util/stacks/getStackSeriesIdentifier.js
function O_(e) {
	return e?.id;
}
// node_modules/recharts/es6/state/selectors/combiners/combineDisplayedStackedData.js
function k_(e, t, n) {
	var r = t.chartData, i = r === void 0 ? [] : r, a = n.allowDuplicatedCategory, o = n.dataKey, s = /* @__PURE__ */ new Map();
	return e.forEach((e) => {
		var t = e.data ?? i;
		if (t != null && t.length !== 0) {
			var n = O_(e);
			t.forEach((t, r) => {
				var i = o == null || a ? r : String(K(t, o, null)), c = K(t, e.dataKey, 0), l = s.get(i) ?? {};
				Object.assign(l, { [n]: c }), s.set(i, l);
			});
		}
	}), Array.from(s.values());
}
// node_modules/recharts/es6/state/types/StackedGraphicalItem.js
function A_(e) {
	return "stackId" in e && e.stackId != null && e.dataKey != null;
}
function j_(e) {
	return "type" in e && (e.type === "area" || e.type === "bar" || e.type === "radialBar") && A_(e);
}
// node_modules/recharts/es6/state/selectors/numberDomainEqualityCheck.js
var M_ = (e, t) => e === t ? !0 : e == null || t == null ? !1 : e[0] === t[0] && e[1] === t[1];
// node_modules/recharts/es6/state/selectors/arrayEqualityCheck.js
function N_(e, t) {
	return Array.isArray(e) && Array.isArray(t) && e.length === 0 && t.length === 0 ? !0 : e === t;
}
function P_(e, t) {
	if (e.length === t.length) {
		for (var n = 0; n < e.length; n++) if (e[n] !== t[n]) return !1;
		return !0;
	}
	return !1;
}
// node_modules/recharts/es6/state/selectors/selectTooltipAxisType.js
var F_ = (e) => {
	var t = q(e);
	return t === "horizontal" ? "xAxis" : t === "vertical" ? "yAxis" : t === "centric" ? "angleAxis" : "radiusAxis";
};
// node_modules/recharts/es6/state/cartesianAxisSlice.js
function I_(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function L_(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? I_(Object(n), !0).forEach(function(t) {
			R_(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : I_(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function R_(e, t, n) {
	return (t = z_(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function z_(e) {
	var t = B_(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function B_(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var V_ = Gc({
	name: "cartesianAxis",
	initialState: {
		xAxis: {},
		yAxis: {},
		zAxis: {}
	},
	reducers: {
		addXAxis: {
			reducer(e, t) {
				e.xAxis[t.payload.id] = U(t.payload);
			},
			prepare: W()
		},
		replaceXAxis: {
			reducer(e, t) {
				var n = t.payload, r = n.prev, i = n.next;
				e.xAxis[r.id] !== void 0 && (r.id !== i.id && delete e.xAxis[r.id], e.xAxis[i.id] = U(i));
			},
			prepare: W()
		},
		removeXAxis: {
			reducer(e, t) {
				delete e.xAxis[t.payload.id];
			},
			prepare: W()
		},
		addYAxis: {
			reducer(e, t) {
				e.yAxis[t.payload.id] = U(t.payload);
			},
			prepare: W()
		},
		replaceYAxis: {
			reducer(e, t) {
				var n = t.payload, r = n.prev, i = n.next;
				e.yAxis[r.id] !== void 0 && (r.id !== i.id && delete e.yAxis[r.id], e.yAxis[i.id] = U(i));
			},
			prepare: W()
		},
		removeYAxis: {
			reducer(e, t) {
				delete e.yAxis[t.payload.id];
			},
			prepare: W()
		},
		addZAxis: {
			reducer(e, t) {
				e.zAxis[t.payload.id] = U(t.payload);
			},
			prepare: W()
		},
		replaceZAxis: {
			reducer(e, t) {
				var n = t.payload, r = n.prev, i = n.next;
				e.zAxis[r.id] !== void 0 && (r.id !== i.id && delete e.zAxis[r.id], e.zAxis[i.id] = U(i));
			},
			prepare: W()
		},
		removeZAxis: {
			reducer(e, t) {
				delete e.zAxis[t.payload.id];
			},
			prepare: W()
		},
		updateYAxisWidth(e, t) {
			var n = t.payload, r = n.id, i = n.width, a = e.yAxis[r];
			if (a) {
				var o = a.widthHistory || [];
				if (o.length === 3 && o[0] === o[2] && i === o[1] && i !== a.width && Math.abs(i - (o[0] ?? 0)) <= 1) return;
				var s = [...o, i].slice(-3);
				e.yAxis[r] = L_(L_({}, a), {}, {
					width: i,
					widthHistory: s
				});
			}
		},
		updateXAxisHeight(e, t) {
			var n = t.payload, r = n.id, i = n.height, a = e.xAxis[r];
			if (a) {
				var o = a.heightHistory || [];
				if (o.length === 3 && o[0] === o[2] && i === o[1] && i !== a.height && Math.abs(i - (o[0] ?? 0)) <= 1) return;
				var s = [...o, i].slice(-3);
				e.xAxis[r] = L_(L_({}, a), {}, {
					height: i,
					heightHistory: s
				});
			}
		}
	}
}), H_ = V_.actions, U_ = H_.addXAxis, W_ = H_.replaceXAxis, G_ = H_.removeXAxis, K_ = H_.addYAxis, q_ = H_.replaceYAxis, J_ = H_.removeYAxis;
H_.addZAxis, H_.replaceZAxis, H_.removeZAxis;
var Y_ = H_.updateYAxisWidth, X_ = H_.updateXAxisHeight, Z_ = V_.reducer;
// node_modules/recharts/es6/state/selectors/graphicalItemSelectors.js
function Q_(e, t) {
	return e.graphicalItems.cartesianItems.find((e) => e.id === t)?.xAxisId ?? 0;
}
function $_(e, t) {
	return e.graphicalItems.cartesianItems.find((e) => e.id === t)?.yAxisId ?? 0;
}
var e1 = H([(e) => e.graphicalItems.cartesianItems, (e) => e.graphicalItems.polarItems], (e, t) => [...e, ...t]);
// node_modules/recharts/es6/state/selectors/effectiveDataKeySelectors.js
function t1(e, t) {
	return e === "horizontal" && t === "yAxis" || e === "vertical" && t === "xAxis" || e === "centric" && t === "radiusAxis" || e === "radial" && t === "angleAxis";
}
function n1(e, t, n, r) {
	return t1(n, r) ? e ?? t : t ?? e;
}
function r1(e, t, n) {
	var r = n.cartesianAxis, i = n.polarAxis;
	switch (t) {
		case "horizontal": return e.yAxisId == null ? void 0 : r.yAxis[e.yAxisId]?.dataKey;
		case "vertical": return e.xAxisId == null ? void 0 : r.xAxis[e.xAxisId]?.dataKey;
		case "centric": return e.radiusAxisId == null ? void 0 : i.radiusAxis[e.radiusAxisId]?.dataKey;
		case "radial": return e.angleAxisId == null ? void 0 : i.angleAxis[e.angleAxisId]?.dataKey;
		default: return;
	}
}
function i1(e, t) {
	return t.dataKey ?? r1(t, q(e), e);
}
var a1 = H([
	e1,
	q,
	(e) => e.cartesianAxis,
	(e) => e.polarAxis
], (e, t, n, r) => e.map((e) => e.dataKey ?? r1(e, t, {
	cartesianAxis: n,
	polarAxis: r
})).filter(et)), o1 = (e) => e.tooltip.settings.axisId;
// node_modules/recharts/es6/util/scale/RechartsScale.js
function s1(e) {
	if (e != null) {
		var t = e.ticks, n = e.bandwidth, r = e.range(), i = [Math.min(...r), Math.max(...r)];
		return {
			domain: () => e.domain(),
			range: function(e) {
				function t() {
					return e.apply(this, arguments);
				}
				return t.toString = function() {
					return e.toString();
				}, t;
			}(() => i),
			rangeMin: () => i[0],
			rangeMax: () => i[1],
			isInRange(e) {
				var t = i[0], n = i[1];
				return t <= n ? e >= t && e <= n : e >= n && e <= t;
			},
			bandwidth: n ? () => n.call(e) : void 0,
			ticks: t ? (n) => t.call(e, n) : void 0,
			map: (t, n) => {
				var r = e(t);
				if (r != null) {
					if (e.bandwidth && n != null && n.position) {
						var i = e.bandwidth();
						switch (n.position) {
							case "middle":
								r += i / 2;
								break;
							case "end": r += i;
						}
					}
					return r;
				}
			}
		};
	}
}
// node_modules/recharts/es6/util/zoom/viewport.js
function c1(e, t) {
	return p1(e) || f1(e, t) || u1(e, t) || l1();
}
function l1() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function u1(e, t) {
	if (e) {
		if (typeof e == "string") return d1(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? d1(e, t) : void 0;
	}
}
function d1(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function f1(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function p1(e) {
	if (Array.isArray(e)) return e;
}
var m1 = {
	startRatio: 0,
	endRatio: 1
}, h1 = 1e-4, g1 = 1e-9;
function _1(e) {
	return Number.isNaN(e) || e < 0 ? 0 : e > 1 ? 1 : e;
}
function v1(e) {
	return e.endRatio - e.startRatio;
}
function y1(e) {
	return e.startRatio <= g1 && e.endRatio >= 1 - g1;
}
function b1(e, t) {
	return Math.abs(e.startRatio - t.startRatio) < 1e-6 && Math.abs(e.endRatio - t.endRatio) < 1e-6;
}
function x1(e) {
	var t = _1(e.startRatio), n = _1(e.endRatio);
	if (n < t) {
		var r = [n, t];
		t = r[0], n = r[1];
	}
	if (n - t < 1e-4) {
		var i = (t + n) / 2;
		t = Math.max(0, i - h1 / 2), n = Math.min(1, t + h1), t = Math.max(0, n - h1);
	}
	return {
		startRatio: t,
		endRatio: n
	};
}
function S1(e, t) {
	var n = v1(t);
	if (y1(t) || n <= 0) return [e[0], e[1]];
	var r = c1(e, 2), i = r[0], a = (r[1] - i) / n, o = i - t.startRatio * a;
	return [o, o + a];
}
// node_modules/recharts/es6/state/selectors/combiners/combineCheckedDomain.js
var C1 = (e, t) => {
	if (t != null) {
		if (e === "linear") {
			if (!xg(t)) {
				for (var n, r, i = 0; i < t.length; i++) {
					var a = t[i];
					G(a) && ((n === void 0 || a < n) && (n = a), (r === void 0 || a > r) && (r = a));
				}
				return n !== void 0 && r !== void 0 ? [n, r] : void 0;
			}
			return t;
		}
		return t;
	}
};
// node_modules/d3-array/src/ascending.js
function w1(e, t) {
	return e < t ? -1 : e > t ? 1 : e >= t ? 0 : NaN;
}
// node_modules/d3-array/src/bisector.js
function T1(e) {
	let t = e, n = e;
	e.length === 1 && (t = (t, n) => e(t) - n, n = E1(e));
	function r(e, t, r, i) {
		for (r ??= 0, i ??= e.length; r < i;) {
			let a = r + i >>> 1;
			n(e[a], t) < 0 ? r = a + 1 : i = a;
		}
		return r;
	}
	function i(e, t, r, i) {
		for (r ??= 0, i ??= e.length; r < i;) {
			let a = r + i >>> 1;
			n(e[a], t) > 0 ? i = a : r = a + 1;
		}
		return r;
	}
	function a(e, n, i, a) {
		i ??= 0, a ??= e.length;
		let o = r(e, n, i, a - 1);
		return o > i && t(e[o - 1], n) > -t(e[o], n) ? o - 1 : o;
	}
	return {
		left: r,
		center: a,
		right: i
	};
}
function E1(e) {
	return (t, n) => w1(e(t), n);
}
// node_modules/d3-array/src/number.js
function D1(e) {
	return e === null ? NaN : +e;
}
function* O1(e, t) {
	if (t === void 0) for (let t of e) t != null && (t = +t) >= t && (yield t);
	else {
		let n = -1;
		for (let r of e) (r = t(r, ++n, e)) != null && (r = +r) >= r && (yield r);
	}
}
// node_modules/d3-array/src/bisect.js
var k1 = T1(w1), A1 = k1.right;
k1.left, T1(D1).center;
// node_modules/internmap/src/index.js
var j1 = class extends Map {
	constructor(e, t = F1) {
		if (super(), Object.defineProperties(this, {
			_intern: { value: /* @__PURE__ */ new Map() },
			_key: { value: t }
		}), e != null) for (let [t, n] of e) this.set(t, n);
	}
	get(e) {
		return super.get(M1(this, e));
	}
	has(e) {
		return super.has(M1(this, e));
	}
	set(e, t) {
		return super.set(N1(this, e), t);
	}
	delete(e) {
		return super.delete(P1(this, e));
	}
};
function M1({ _intern: e, _key: t }, n) {
	let r = t(n);
	return e.has(r) ? e.get(r) : n;
}
function N1({ _intern: e, _key: t }, n) {
	let r = t(n);
	return e.has(r) ? e.get(r) : (e.set(r, n), n);
}
function P1({ _intern: e, _key: t }, n) {
	let r = t(n);
	return e.has(r) && (n = e.get(n), e.delete(r)), n;
}
function F1(e) {
	return typeof e == "object" && e ? e.valueOf() : e;
}
// node_modules/d3-array/src/ticks.js
var I1 = Math.sqrt(50), L1 = Math.sqrt(10), R1 = Math.sqrt(2);
function z1(e, t, n) {
	var r, i = -1, a, o, s;
	if (t = +t, e = +e, n = +n, e === t && n > 0) return [e];
	if ((r = t < e) && (a = e, e = t, t = a), (s = B1(e, t, n)) === 0 || !isFinite(s)) return [];
	if (s > 0) {
		let n = Math.round(e / s), r = Math.round(t / s);
		for (n * s < e && ++n, r * s > t && --r, o = Array(a = r - n + 1); ++i < a;) o[i] = (n + i) * s;
	} else {
		s = -s;
		let n = Math.round(e * s), r = Math.round(t * s);
		for (n / s < e && ++n, r / s > t && --r, o = Array(a = r - n + 1); ++i < a;) o[i] = (n + i) / s;
	}
	return r && o.reverse(), o;
}
function B1(e, t, n) {
	var r = (t - e) / Math.max(0, n), i = Math.floor(Math.log(r) / Math.LN10), a = r / 10 ** i;
	return i >= 0 ? (a >= I1 ? 10 : a >= L1 ? 5 : a >= R1 ? 2 : 1) * 10 ** i : -(10 ** -i) / (a >= I1 ? 10 : a >= L1 ? 5 : a >= R1 ? 2 : 1);
}
function V1(e, t, n) {
	var r = Math.abs(t - e) / Math.max(0, n), i = 10 ** Math.floor(Math.log(r) / Math.LN10), a = r / i;
	return a >= I1 ? i *= 10 : a >= L1 ? i *= 5 : a >= R1 && (i *= 2), t < e ? -i : i;
}
// node_modules/d3-array/src/max.js
function H1(e, t) {
	let n;
	if (t === void 0) for (let t of e) t != null && (n < t || n === void 0 && t >= t) && (n = t);
	else {
		let r = -1;
		for (let i of e) (i = t(i, ++r, e)) != null && (n < i || n === void 0 && i >= i) && (n = i);
	}
	return n;
}
// node_modules/d3-array/src/min.js
function U1(e, t) {
	let n;
	if (t === void 0) for (let t of e) t != null && (n > t || n === void 0 && t >= t) && (n = t);
	else {
		let r = -1;
		for (let i of e) (i = t(i, ++r, e)) != null && (n > i || n === void 0 && i >= i) && (n = i);
	}
	return n;
}
// node_modules/d3-array/src/quickselect.js
function W1(e, t, n = 0, r = e.length - 1, i = w1) {
	for (; r > n;) {
		if (r - n > 600) {
			let a = r - n + 1, o = t - n + 1, s = Math.log(a), c = .5 * Math.exp(2 * s / 3), l = .5 * Math.sqrt(s * c * (a - c) / a) * (o - a / 2 < 0 ? -1 : 1);
			W1(e, t, Math.max(n, Math.floor(t - o * c / a + l)), Math.min(r, Math.floor(t + (a - o) * c / a + l)), i);
		}
		let a = e[t], o = n, s = r;
		for (G1(e, n, t), i(e[r], a) > 0 && G1(e, n, r); o < s;) {
			for (G1(e, o, s), ++o, --s; i(e[o], a) < 0;) ++o;
			for (; i(e[s], a) > 0;) --s;
		}
		i(e[n], a) === 0 ? G1(e, n, s) : (++s, G1(e, s, r)), s <= t && (n = s + 1), t <= s && (r = s - 1);
	}
	return e;
}
function G1(e, t, n) {
	let r = e[t];
	e[t] = e[n], e[n] = r;
}
// node_modules/d3-array/src/quantile.js
function K1(e, t, n) {
	if (e = Float64Array.from(O1(e, n)), r = e.length) {
		if ((t = +t) <= 0 || r < 2) return U1(e);
		if (t >= 1) return H1(e);
		var r, i = (r - 1) * t, a = Math.floor(i), o = H1(W1(e, a).subarray(0, a + 1));
		return o + (U1(e.subarray(a + 1)) - o) * (i - a);
	}
}
function q1(e, t, n = D1) {
	if (r = e.length) {
		if ((t = +t) <= 0 || r < 2) return +n(e[0], 0, e);
		if (t >= 1) return +n(e[r - 1], r - 1, e);
		var r, i = (r - 1) * t, a = Math.floor(i), o = +n(e[a], a, e);
		return o + (+n(e[a + 1], a + 1, e) - o) * (i - a);
	}
}
// node_modules/d3-array/src/range.js
function J1(e, t, n) {
	e = +e, t = +t, n = (i = arguments.length) < 2 ? (t = e, e = 0, 1) : i < 3 ? 1 : +n;
	for (var r = -1, i = Math.max(0, Math.ceil((t - e) / n)) | 0, a = Array(i); ++r < i;) a[r] = e + r * n;
	return a;
}
// node_modules/d3-color/dist/d3-color.mjs
function Y1(e, t, n) {
	e.prototype = t.prototype = n, n.constructor = e;
}
function X1(e, t) {
	var n = Object.create(e.prototype);
	for (var r in t) n[r] = t[r];
	return n;
}
function Z1() {}
var Q1 = .7, $1 = 1 / Q1, e0 = "\\s*([+-]?\\d+)\\s*", t0 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*", n0 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*", r0 = /^#([0-9a-f]{3,8})$/, i0 = RegExp(`^rgb\\(${e0},${e0},${e0}\\)$`), a0 = RegExp(`^rgb\\(${n0},${n0},${n0}\\)$`), o0 = RegExp(`^rgba\\(${e0},${e0},${e0},${t0}\\)$`), s0 = RegExp(`^rgba\\(${n0},${n0},${n0},${t0}\\)$`), c0 = RegExp(`^hsl\\(${t0},${n0},${n0}\\)$`), l0 = RegExp(`^hsla\\(${t0},${n0},${n0},${t0}\\)$`), u0 = {
	aliceblue: 0xf0f8ff,
	antiquewhite: 0xfaebd7,
	aqua: 65535,
	aquamarine: 8388564,
	azure: 0xf0ffff,
	beige: 0xf5f5dc,
	bisque: 0xffe4c4,
	black: 0,
	blanchedalmond: 0xffebcd,
	blue: 255,
	blueviolet: 9055202,
	brown: 0xa52a2a,
	burlywood: 0xdeb887,
	cadetblue: 6266528,
	chartreuse: 8388352,
	chocolate: 0xd2691e,
	coral: 0xff7f50,
	cornflowerblue: 6591981,
	cornsilk: 0xfff8dc,
	crimson: 0xdc143c,
	cyan: 65535,
	darkblue: 139,
	darkcyan: 35723,
	darkgoldenrod: 0xb8860b,
	darkgray: 0xa9a9a9,
	darkgreen: 25600,
	darkgrey: 0xa9a9a9,
	darkkhaki: 0xbdb76b,
	darkmagenta: 9109643,
	darkolivegreen: 5597999,
	darkorange: 0xff8c00,
	darkorchid: 0x9932cc,
	darkred: 9109504,
	darksalmon: 0xe9967a,
	darkseagreen: 9419919,
	darkslateblue: 4734347,
	darkslategray: 3100495,
	darkslategrey: 3100495,
	darkturquoise: 52945,
	darkviolet: 9699539,
	deeppink: 0xff1493,
	deepskyblue: 49151,
	dimgray: 6908265,
	dimgrey: 6908265,
	dodgerblue: 2003199,
	firebrick: 0xb22222,
	floralwhite: 0xfffaf0,
	forestgreen: 2263842,
	fuchsia: 0xff00ff,
	gainsboro: 0xdcdcdc,
	ghostwhite: 0xf8f8ff,
	gold: 0xffd700,
	goldenrod: 0xdaa520,
	gray: 8421504,
	green: 32768,
	greenyellow: 0xadff2f,
	grey: 8421504,
	honeydew: 0xf0fff0,
	hotpink: 0xff69b4,
	indianred: 0xcd5c5c,
	indigo: 4915330,
	ivory: 0xfffff0,
	khaki: 0xf0e68c,
	lavender: 0xe6e6fa,
	lavenderblush: 0xfff0f5,
	lawngreen: 8190976,
	lemonchiffon: 0xfffacd,
	lightblue: 0xadd8e6,
	lightcoral: 0xf08080,
	lightcyan: 0xe0ffff,
	lightgoldenrodyellow: 0xfafad2,
	lightgray: 0xd3d3d3,
	lightgreen: 9498256,
	lightgrey: 0xd3d3d3,
	lightpink: 0xffb6c1,
	lightsalmon: 0xffa07a,
	lightseagreen: 2142890,
	lightskyblue: 8900346,
	lightslategray: 7833753,
	lightslategrey: 7833753,
	lightsteelblue: 0xb0c4de,
	lightyellow: 0xffffe0,
	lime: 65280,
	limegreen: 3329330,
	linen: 0xfaf0e6,
	magenta: 0xff00ff,
	maroon: 8388608,
	mediumaquamarine: 6737322,
	mediumblue: 205,
	mediumorchid: 0xba55d3,
	mediumpurple: 9662683,
	mediumseagreen: 3978097,
	mediumslateblue: 8087790,
	mediumspringgreen: 64154,
	mediumturquoise: 4772300,
	mediumvioletred: 0xc71585,
	midnightblue: 1644912,
	mintcream: 0xf5fffa,
	mistyrose: 0xffe4e1,
	moccasin: 0xffe4b5,
	navajowhite: 0xffdead,
	navy: 128,
	oldlace: 0xfdf5e6,
	olive: 8421376,
	olivedrab: 7048739,
	orange: 0xffa500,
	orangered: 0xff4500,
	orchid: 0xda70d6,
	palegoldenrod: 0xeee8aa,
	palegreen: 0x98fb98,
	paleturquoise: 0xafeeee,
	palevioletred: 0xdb7093,
	papayawhip: 0xffefd5,
	peachpuff: 0xffdab9,
	peru: 0xcd853f,
	pink: 0xffc0cb,
	plum: 0xdda0dd,
	powderblue: 0xb0e0e6,
	purple: 8388736,
	rebeccapurple: 6697881,
	red: 0xff0000,
	rosybrown: 0xbc8f8f,
	royalblue: 4286945,
	saddlebrown: 9127187,
	salmon: 0xfa8072,
	sandybrown: 0xf4a460,
	seagreen: 3050327,
	seashell: 0xfff5ee,
	sienna: 0xa0522d,
	silver: 0xc0c0c0,
	skyblue: 8900331,
	slateblue: 6970061,
	slategray: 7372944,
	slategrey: 7372944,
	snow: 0xfffafa,
	springgreen: 65407,
	steelblue: 4620980,
	tan: 0xd2b48c,
	teal: 32896,
	thistle: 0xd8bfd8,
	tomato: 0xff6347,
	turquoise: 4251856,
	violet: 0xee82ee,
	wheat: 0xf5deb3,
	white: 0xffffff,
	whitesmoke: 0xf5f5f5,
	yellow: 0xffff00,
	yellowgreen: 0x9acd32
};
Y1(Z1, h0, {
	copy(e) {
		return Object.assign(new this.constructor(), this, e);
	},
	displayable() {
		return this.rgb().displayable();
	},
	hex: d0,
	formatHex: d0,
	formatHex8: f0,
	formatHsl: p0,
	formatRgb: m0,
	toString: m0
});
function d0() {
	return this.rgb().formatHex();
}
function f0() {
	return this.rgb().formatHex8();
}
function p0() {
	return O0(this).formatHsl();
}
function m0() {
	return this.rgb().formatRgb();
}
function h0(e) {
	var t, n;
	return e = (e + "").trim().toLowerCase(), (t = r0.exec(e)) ? (n = t[1].length, t = parseInt(t[1], 16), n === 6 ? g0(t) : n === 3 ? new b0(t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, (t & 15) << 4 | t & 15, 1) : n === 8 ? _0(t >> 24 & 255, t >> 16 & 255, t >> 8 & 255, (t & 255) / 255) : n === 4 ? _0(t >> 12 & 15 | t >> 8 & 240, t >> 8 & 15 | t >> 4 & 240, t >> 4 & 15 | t & 240, ((t & 15) << 4 | t & 15) / 255) : null) : (t = i0.exec(e)) ? new b0(t[1], t[2], t[3], 1) : (t = a0.exec(e)) ? new b0(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, 1) : (t = o0.exec(e)) ? _0(t[1], t[2], t[3], t[4]) : (t = s0.exec(e)) ? _0(t[1] * 255 / 100, t[2] * 255 / 100, t[3] * 255 / 100, t[4]) : (t = c0.exec(e)) ? D0(t[1], t[2] / 100, t[3] / 100, 1) : (t = l0.exec(e)) ? D0(t[1], t[2] / 100, t[3] / 100, t[4]) : u0.hasOwnProperty(e) ? g0(u0[e]) : e === "transparent" ? new b0(NaN, NaN, NaN, 0) : null;
}
function g0(e) {
	return new b0(e >> 16 & 255, e >> 8 & 255, e & 255, 1);
}
function _0(e, t, n, r) {
	return r <= 0 && (e = t = n = NaN), new b0(e, t, n, r);
}
function v0(e) {
	return e instanceof Z1 || (e = h0(e)), e ? (e = e.rgb(), new b0(e.r, e.g, e.b, e.opacity)) : new b0();
}
function y0(e, t, n, r) {
	return arguments.length === 1 ? v0(e) : new b0(e, t, n, r ?? 1);
}
function b0(e, t, n, r) {
	this.r = +e, this.g = +t, this.b = +n, this.opacity = +r;
}
Y1(b0, y0, X1(Z1, {
	brighter(e) {
		return e = e == null ? $1 : $1 ** +e, new b0(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? Q1 : Q1 ** +e, new b0(this.r * e, this.g * e, this.b * e, this.opacity);
	},
	rgb() {
		return this;
	},
	clamp() {
		return new b0(T0(this.r), T0(this.g), T0(this.b), w0(this.opacity));
	},
	displayable() {
		return -.5 <= this.r && this.r < 255.5 && -.5 <= this.g && this.g < 255.5 && -.5 <= this.b && this.b < 255.5 && 0 <= this.opacity && this.opacity <= 1;
	},
	hex: x0,
	formatHex: x0,
	formatHex8: S0,
	formatRgb: C0,
	toString: C0
}));
function x0() {
	return `#${E0(this.r)}${E0(this.g)}${E0(this.b)}`;
}
function S0() {
	return `#${E0(this.r)}${E0(this.g)}${E0(this.b)}${E0((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function C0() {
	let e = w0(this.opacity);
	return `${e === 1 ? "rgb(" : "rgba("}${T0(this.r)}, ${T0(this.g)}, ${T0(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function w0(e) {
	return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function T0(e) {
	return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function E0(e) {
	return e = T0(e), (e < 16 ? "0" : "") + e.toString(16);
}
function D0(e, t, n, r) {
	return r <= 0 ? e = t = n = NaN : n <= 0 || n >= 1 ? e = t = NaN : t <= 0 && (e = NaN), new A0(e, t, n, r);
}
function O0(e) {
	if (e instanceof A0) return new A0(e.h, e.s, e.l, e.opacity);
	if (e instanceof Z1 || (e = h0(e)), !e) return new A0();
	if (e instanceof A0) return e;
	e = e.rgb();
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = Math.min(t, n, r), a = Math.max(t, n, r), o = NaN, s = a - i, c = (a + i) / 2;
	return s ? (o = t === a ? (n - r) / s + (n < r) * 6 : n === a ? (r - t) / s + 2 : (t - n) / s + 4, s /= c < .5 ? a + i : 2 - a - i, o *= 60) : s = c > 0 && c < 1 ? 0 : o, new A0(o, s, c, e.opacity);
}
function k0(e, t, n, r) {
	return arguments.length === 1 ? O0(e) : new A0(e, t, n, r ?? 1);
}
function A0(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Y1(A0, k0, X1(Z1, {
	brighter(e) {
		return e = e == null ? $1 : $1 ** +e, new A0(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? Q1 : Q1 ** +e, new A0(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = this.h % 360 + (this.h < 0) * 360, t = isNaN(e) || isNaN(this.s) ? 0 : this.s, n = this.l, r = n + (n < .5 ? n : 1 - n) * t, i = 2 * n - r;
		return new b0(N0(e >= 240 ? e - 240 : e + 120, i, r), N0(e, i, r), N0(e < 120 ? e + 240 : e - 120, i, r), this.opacity);
	},
	clamp() {
		return new A0(j0(this.h), M0(this.s), M0(this.l), w0(this.opacity));
	},
	displayable() {
		return (0 <= this.s && this.s <= 1 || isNaN(this.s)) && 0 <= this.l && this.l <= 1 && 0 <= this.opacity && this.opacity <= 1;
	},
	formatHsl() {
		let e = w0(this.opacity);
		return `${e === 1 ? "hsl(" : "hsla("}${j0(this.h)}, ${M0(this.s) * 100}%, ${M0(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
	}
}));
function j0(e) {
	return e = (e || 0) % 360, e < 0 ? e + 360 : e;
}
function M0(e) {
	return Math.max(0, Math.min(1, e || 0));
}
function N0(e, t, n) {
	return (e < 60 ? t + (n - t) * e / 60 : e < 180 ? n : e < 240 ? t + (n - t) * (240 - e) / 60 : t) * 255;
}
var P0 = Math.PI / 180, F0 = 180 / Math.PI, I0 = 18, L0 = .96422, R0 = 1, z0 = .82521, B0 = 4 / 29, V0 = 6 / 29, H0 = 3 * V0 * V0, U0 = V0 * V0 * V0;
function W0(e) {
	if (e instanceof K0) return new K0(e.l, e.a, e.b, e.opacity);
	if (e instanceof $0) return ev(e);
	e instanceof b0 || (e = v0(e));
	var t = X0(e.r), n = X0(e.g), r = X0(e.b), i = q0((.2225045 * t + .7168786 * n + .0606169 * r) / R0), a, o;
	return t === n && n === r ? a = o = i : (a = q0((.4360747 * t + .3850649 * n + .1430804 * r) / L0), o = q0((.0139322 * t + .0971045 * n + .7141733 * r) / z0)), new K0(116 * i - 16, 500 * (a - i), 200 * (i - o), e.opacity);
}
function G0(e, t, n, r) {
	return arguments.length === 1 ? W0(e) : new K0(e, t, n, r ?? 1);
}
function K0(e, t, n, r) {
	this.l = +e, this.a = +t, this.b = +n, this.opacity = +r;
}
Y1(K0, G0, X1(Z1, {
	brighter(e) {
		return new K0(this.l + I0 * (e ?? 1), this.a, this.b, this.opacity);
	},
	darker(e) {
		return new K0(this.l - I0 * (e ?? 1), this.a, this.b, this.opacity);
	},
	rgb() {
		var e = (this.l + 16) / 116, t = isNaN(this.a) ? e : e + this.a / 500, n = isNaN(this.b) ? e : e - this.b / 200;
		return t = L0 * J0(t), e = R0 * J0(e), n = z0 * J0(n), new b0(Y0(3.1338561 * t - 1.6168667 * e - .4906146 * n), Y0(-.9787684 * t + 1.9161415 * e + .033454 * n), Y0(.0719453 * t - .2289914 * e + 1.4052427 * n), this.opacity);
	}
}));
function q0(e) {
	return e > U0 ? e ** (1 / 3) : e / H0 + B0;
}
function J0(e) {
	return e > V0 ? e * e * e : H0 * (e - B0);
}
function Y0(e) {
	return 255 * (e <= .0031308 ? 12.92 * e : 1.055 * e ** (1 / 2.4) - .055);
}
function X0(e) {
	return (e /= 255) <= .04045 ? e / 12.92 : ((e + .055) / 1.055) ** 2.4;
}
function Z0(e) {
	if (e instanceof $0) return new $0(e.h, e.c, e.l, e.opacity);
	if (e instanceof K0 || (e = W0(e)), e.a === 0 && e.b === 0) return new $0(NaN, 0 < e.l && e.l < 100 ? 0 : NaN, e.l, e.opacity);
	var t = Math.atan2(e.b, e.a) * F0;
	return new $0(t < 0 ? t + 360 : t, Math.sqrt(e.a * e.a + e.b * e.b), e.l, e.opacity);
}
function Q0(e, t, n, r) {
	return arguments.length === 1 ? Z0(e) : new $0(e, t, n, r ?? 1);
}
function $0(e, t, n, r) {
	this.h = +e, this.c = +t, this.l = +n, this.opacity = +r;
}
function ev(e) {
	if (isNaN(e.h)) return new K0(e.l, 0, 0, e.opacity);
	var t = e.h * P0;
	return new K0(e.l, Math.cos(t) * e.c, Math.sin(t) * e.c, e.opacity);
}
Y1($0, Q0, X1(Z1, {
	brighter(e) {
		return new $0(this.h, this.c, this.l + I0 * (e ?? 1), this.opacity);
	},
	darker(e) {
		return new $0(this.h, this.c, this.l - I0 * (e ?? 1), this.opacity);
	},
	rgb() {
		return ev(this).rgb();
	}
}));
var tv = -.14861, nv = 1.78277, rv = -.29227, iv = -.90649, av = 1.97294, ov = av * iv, sv = av * nv, cv = nv * rv - iv * tv;
function lv(e) {
	if (e instanceof dv) return new dv(e.h, e.s, e.l, e.opacity);
	e instanceof b0 || (e = v0(e));
	var t = e.r / 255, n = e.g / 255, r = e.b / 255, i = (cv * r + ov * t - sv * n) / (cv + ov - sv), a = r - i, o = (av * (n - i) - rv * a) / iv, s = Math.sqrt(o * o + a * a) / (av * i * (1 - i)), c = s ? Math.atan2(o, a) * F0 - 120 : NaN;
	return new dv(c < 0 ? c + 360 : c, s, i, e.opacity);
}
function uv(e, t, n, r) {
	return arguments.length === 1 ? lv(e) : new dv(e, t, n, r ?? 1);
}
function dv(e, t, n, r) {
	this.h = +e, this.s = +t, this.l = +n, this.opacity = +r;
}
Y1(dv, uv, X1(Z1, {
	brighter(e) {
		return e = e == null ? $1 : $1 ** +e, new dv(this.h, this.s, this.l * e, this.opacity);
	},
	darker(e) {
		return e = e == null ? Q1 : Q1 ** +e, new dv(this.h, this.s, this.l * e, this.opacity);
	},
	rgb() {
		var e = isNaN(this.h) ? 0 : (this.h + 120) * P0, t = +this.l, n = isNaN(this.s) ? 0 : this.s * t * (1 - t), r = Math.cos(e), i = Math.sin(e);
		return new b0(255 * (t + n * (tv * r + nv * i)), 255 * (t + n * (rv * r + iv * i)), 255 * (t + av * r * n), this.opacity);
	}
}));
var fv = (e) => () => e;
function pv(e, t) {
	return function(n) {
		return e + n * t;
	};
}
function mv(e, t, n) {
	return e **= +n, t = t ** +n - e, n = 1 / n, function(r) {
		return (e + r * t) ** +n;
	};
}
function hv(e, t) {
	var n = t - e;
	return n ? pv(e, n > 180 || n < -180 ? n - 360 * Math.round(n / 360) : n) : fv(isNaN(e) ? t : e);
}
function gv(e) {
	return (e = +e) == 1 ? _v : function(t, n) {
		return n - t ? mv(t, n, e) : fv(isNaN(t) ? n : t);
	};
}
function _v(e, t) {
	var n = t - e;
	return n ? pv(e, n) : fv(isNaN(e) ? t : e);
}
var vv = (function e(t) {
	var n = gv(t);
	function r(e, t) {
		var r = n((e = y0(e)).r, (t = y0(t)).r), i = n(e.g, t.g), a = n(e.b, t.b), o = _v(e.opacity, t.opacity);
		return function(t) {
			return e.r = r(t), e.g = i(t), e.b = a(t), e.opacity = o(t), e + "";
		};
	}
	return r.gamma = e, r;
})(1);
function yv(e, t) {
	t ||= [];
	var n = e ? Math.min(t.length, e.length) : 0, r = t.slice(), i;
	return function(a) {
		for (i = 0; i < n; ++i) r[i] = e[i] * (1 - a) + t[i] * a;
		return r;
	};
}
function bv(e) {
	return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function xv(e, t) {
	for (var n = t ? t.length : 0, r = e ? Math.min(n, e.length) : 0, i = Array(r), a = Array(n), o = 0; o < r; ++o) i[o] = Av(e[o], t[o]);
	for (; o < n; ++o) a[o] = t[o];
	return function(e) {
		for (o = 0; o < r; ++o) a[o] = i[o](e);
		return a;
	};
}
function Sv(e, t) {
	var n = /* @__PURE__ */ new Date();
	return e = +e, t = +t, function(r) {
		return n.setTime(e * (1 - r) + t * r), n;
	};
}
function Cv(e, t) {
	return e = +e, t = +t, function(n) {
		return e * (1 - n) + t * n;
	};
}
function wv(e, t) {
	var n = {}, r = {}, i;
	for (i in typeof e == "object" && e || (e = {}), typeof t == "object" && t || (t = {}), t) i in e ? n[i] = Av(e[i], t[i]) : r[i] = t[i];
	return function(e) {
		for (i in n) r[i] = n[i](e);
		return r;
	};
}
var Tv = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g, Ev = new RegExp(Tv.source, "g");
function Dv(e) {
	return function() {
		return e;
	};
}
function Ov(e) {
	return function(t) {
		return e(t) + "";
	};
}
function kv(e, t) {
	var n = Tv.lastIndex = Ev.lastIndex = 0, r, i, a, o = -1, s = [], c = [];
	for (e += "", t += ""; (r = Tv.exec(e)) && (i = Ev.exec(t));) (a = i.index) > n && (a = t.slice(n, a), s[o] ? s[o] += a : s[++o] = a), (r = r[0]) === (i = i[0]) ? s[o] ? s[o] += i : s[++o] = i : (s[++o] = null, c.push({
		i: o,
		x: Cv(r, i)
	})), n = Ev.lastIndex;
	return n < t.length && (a = t.slice(n), s[o] ? s[o] += a : s[++o] = a), s.length < 2 ? c[0] ? Ov(c[0].x) : Dv(t) : (t = c.length, function(e) {
		for (var n = 0, r; n < t; ++n) s[(r = c[n]).i] = r.x(e);
		return s.join("");
	});
}
function Av(e, t) {
	var n = typeof t, r;
	return t == null || n === "boolean" ? fv(t) : (n === "number" ? Cv : n === "string" ? (r = h0(t)) ? (t = r, vv) : kv : t instanceof h0 ? vv : t instanceof Date ? Sv : bv(t) ? yv : Array.isArray(t) ? xv : typeof t.valueOf != "function" && typeof t.toString != "function" || isNaN(t) ? wv : Cv)(e, t);
}
function jv(e, t) {
	return e = +e, t = +t, function(n) {
		return Math.round(e * (1 - n) + t * n);
	};
}
var Mv = 1e-12;
function Nv(e) {
	return ((e = Math.exp(e)) + 1 / e) / 2;
}
function Pv(e) {
	return ((e = Math.exp(e)) - 1 / e) / 2;
}
function Fv(e) {
	return ((e = Math.exp(2 * e)) - 1) / (e + 1);
}
(function e(t, n, r) {
	function i(e, i) {
		var a = e[0], o = e[1], s = e[2], c = i[0], l = i[1], u = i[2], d = c - a, f = l - o, p = d * d + f * f, m, h;
		if (p < Mv) h = Math.log(u / s) / t, m = function(e) {
			return [
				a + e * d,
				o + e * f,
				s * Math.exp(t * e * h)
			];
		};
		else {
			var g = Math.sqrt(p), _ = (u * u - s * s + r * p) / (2 * s * n * g), v = (u * u - s * s - r * p) / (2 * u * n * g), y = Math.log(Math.sqrt(_ * _ + 1) - _);
			h = (Math.log(Math.sqrt(v * v + 1) - v) - y) / t, m = function(e) {
				var r = e * h, i = Nv(y), c = s / (n * g) * (i * Fv(t * r + y) - Pv(y));
				return [
					a + c * d,
					o + c * f,
					s * i / Nv(t * r + y)
				];
			};
		}
		return m.duration = Math.abs(h) * 1e3 * t / Math.SQRT2, m;
	}
	return i.rho = function(t) {
		var n = Math.max(.001, +t), r = n * n;
		return e(n, r, r * r);
	}, i;
})(Math.SQRT2, 2, 4);
function Iv(e) {
	return (function t(n) {
		n = +n;
		function r(t, r) {
			var i = e((t = uv(t)).h, (r = uv(r)).h), a = _v(t.s, r.s), o = _v(t.l, r.l), s = _v(t.opacity, r.opacity);
			return function(e) {
				return t.h = i(e), t.s = a(e), t.l = o(e ** +n), t.opacity = s(e), t + "";
			};
		}
		return r.gamma = t, r;
	})(1);
}
Iv(hv), Iv(_v);
function Lv(e, t) {
	t === void 0 && (t = e, e = Av);
	for (var n = 0, r = t.length - 1, i = t[0], a = Array(r < 0 ? 0 : r); n < r;) a[n] = e(i, i = t[++n]);
	return function(e) {
		var t = Math.max(0, Math.min(r - 1, Math.floor(e *= r)));
		return a[t](e - t);
	};
}
// node_modules/d3-format/dist/d3-format.mjs
function Rv(e) {
	return Math.abs(e = Math.round(e)) >= 1e21 ? e.toLocaleString("en").replace(/,/g, "") : e.toString(10);
}
function zv(e, t) {
	if (!isFinite(e) || e === 0) return null;
	var n = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e"), r = e.slice(0, n);
	return [r.length > 1 ? r[0] + r.slice(2) : r, +e.slice(n + 1)];
}
function Bv(e) {
	return e = zv(Math.abs(e)), e ? e[1] : NaN;
}
function Vv(e, t) {
	return function(n, r) {
		for (var i = n.length, a = [], o = 0, s = e[0], c = 0; i > 0 && s > 0 && (c + s + 1 > r && (s = Math.max(1, r - c)), a.push(n.substring(i -= s, i + s)), !((c += s + 1) > r));) s = e[o = (o + 1) % e.length];
		return a.reverse().join(t);
	};
}
function Hv(e) {
	return function(t) {
		return t.replace(/[0-9]/g, function(t) {
			return e[+t];
		});
	};
}
var Uv = /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function Wv(e) {
	if (!(t = Uv.exec(e))) throw Error("invalid format: " + e);
	var t;
	return new Gv({
		fill: t[1],
		align: t[2],
		sign: t[3],
		symbol: t[4],
		zero: t[5],
		width: t[6],
		comma: t[7],
		precision: t[8] && t[8].slice(1),
		trim: t[9],
		type: t[10]
	});
}
Wv.prototype = Gv.prototype;
function Gv(e) {
	this.fill = e.fill === void 0 ? " " : e.fill + "", this.align = e.align === void 0 ? ">" : e.align + "", this.sign = e.sign === void 0 ? "-" : e.sign + "", this.symbol = e.symbol === void 0 ? "" : e.symbol + "", this.zero = !!e.zero, this.width = e.width === void 0 ? void 0 : +e.width, this.comma = !!e.comma, this.precision = e.precision === void 0 ? void 0 : +e.precision, this.trim = !!e.trim, this.type = e.type === void 0 ? "" : e.type + "";
}
Gv.prototype.toString = function() {
	return this.fill + this.align + this.sign + this.symbol + (this.zero ? "0" : "") + (this.width === void 0 ? "" : Math.max(1, this.width | 0)) + (this.comma ? "," : "") + (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) + (this.trim ? "~" : "") + this.type;
};
function Kv(e) {
	e: for (var t = e.length, n = 1, r = -1, i; n < t; ++n) switch (e[n]) {
		case ".":
			r = i = n;
			break;
		case "0":
			r === 0 && (r = n), i = n;
			break;
		default:
			if (!+e[n]) break e;
			r > 0 && (r = 0);
	}
	return r > 0 ? e.slice(0, r) + e.slice(i + 1) : e;
}
var qv;
function Jv(e, t) {
	var n = zv(e, t);
	if (!n) return qv = void 0, e.toPrecision(t);
	var r = n[0], i = n[1], a = i - (qv = Math.max(-8, Math.min(8, Math.floor(i / 3))) * 3) + 1, o = r.length;
	return a === o ? r : a > o ? r + Array(a - o + 1).join("0") : a > 0 ? r.slice(0, a) + "." + r.slice(a) : "0." + Array(1 - a).join("0") + zv(e, Math.max(0, t + a - 1))[0];
}
function Yv(e, t) {
	var n = zv(e, t);
	if (!n) return e + "";
	var r = n[0], i = n[1];
	return i < 0 ? "0." + Array(-i).join("0") + r : r.length > i + 1 ? r.slice(0, i + 1) + "." + r.slice(i + 1) : r + Array(i - r.length + 2).join("0");
}
var Xv = {
	"%": (e, t) => (e * 100).toFixed(t),
	b: (e) => Math.round(e).toString(2),
	c: (e) => e + "",
	d: Rv,
	e: (e, t) => e.toExponential(t),
	f: (e, t) => e.toFixed(t),
	g: (e, t) => e.toPrecision(t),
	o: (e) => Math.round(e).toString(8),
	p: (e, t) => Yv(e * 100, t),
	r: Yv,
	s: Jv,
	X: (e) => Math.round(e).toString(16).toUpperCase(),
	x: (e) => Math.round(e).toString(16)
};
function Zv(e) {
	return e;
}
var Qv = Array.prototype.map, $v = [
	"y",
	"z",
	"a",
	"f",
	"p",
	"n",
	"µ",
	"m",
	"",
	"k",
	"M",
	"G",
	"T",
	"P",
	"E",
	"Z",
	"Y"
];
function ey(e) {
	var t = e.grouping === void 0 || e.thousands === void 0 ? Zv : Vv(Qv.call(e.grouping, Number), e.thousands + ""), n = e.currency === void 0 ? "" : e.currency[0] + "", r = e.currency === void 0 ? "" : e.currency[1] + "", i = e.decimal === void 0 ? "." : e.decimal + "", a = e.numerals === void 0 ? Zv : Hv(Qv.call(e.numerals, String)), o = e.percent === void 0 ? "%" : e.percent + "", s = e.minus === void 0 ? "−" : e.minus + "", c = e.nan === void 0 ? "NaN" : e.nan + "";
	function l(e, l) {
		e = Wv(e);
		var u = e.fill, d = e.align, f = e.sign, p = e.symbol, m = e.zero, h = e.width, g = e.comma, _ = e.precision, v = e.trim, y = e.type;
		y === "n" ? (g = !0, y = "g") : Xv[y] || (_ === void 0 && (_ = 12), v = !0, y = "g"), (m || u === "0" && d === "=") && (m = !0, u = "0", d = "=");
		var b = (l && l.prefix !== void 0 ? l.prefix : "") + (p === "$" ? n : p === "#" && /[boxX]/.test(y) ? "0" + y.toLowerCase() : ""), x = (p === "$" ? r : /[%p]/.test(y) ? o : "") + (l && l.suffix !== void 0 ? l.suffix : ""), S = Xv[y], C = /[defgprs%]/.test(y);
		_ = _ === void 0 ? 6 : /[gprs]/.test(y) ? Math.max(1, Math.min(21, _)) : Math.max(0, Math.min(20, _));
		function w(e) {
			var n = b, r = x, o, l, p;
			if (y === "c") r = S(e) + r, e = "";
			else {
				e = +e;
				var w = e < 0 || 1 / e < 0;
				if (e = isNaN(e) ? c : S(Math.abs(e), _), v && (e = Kv(e)), w && +e == 0 && f !== "+" && (w = !1), n = (w ? f === "(" ? f : s : f === "-" || f === "(" ? "" : f) + n, r = (y === "s" && !isNaN(e) && qv !== void 0 ? $v[8 + qv / 3] : "") + r + (w && f === "(" ? ")" : ""), C) {
					for (o = -1, l = e.length; ++o < l;) if (p = e.charCodeAt(o), 48 > p || p > 57) {
						r = (p === 46 ? i + e.slice(o + 1) : e.slice(o)) + r, e = e.slice(0, o);
						break;
					}
				}
			}
			g && !m && (e = t(e, 1e400));
			var T = n.length + e.length + r.length, E = T < h ? Array(h - T + 1).join(u) : "";
			switch (g && m && (e = t(E + e, E.length ? h - r.length : 1e400), E = ""), d) {
				case "<":
					e = n + e + r + E;
					break;
				case "=":
					e = n + E + e + r;
					break;
				case "^":
					e = E.slice(0, T = E.length >> 1) + n + e + r + E.slice(T);
					break;
				default: e = E + n + e + r;
			}
			return a(e);
		}
		return w.toString = function() {
			return e + "";
		}, w;
	}
	function u(e, t) {
		var n = Math.max(-8, Math.min(8, Math.floor(Bv(t) / 3))) * 3, r = 10 ** -n, i = l((e = Wv(e), e.type = "f", e), { suffix: $v[8 + n / 3] });
		return function(e) {
			return i(r * e);
		};
	}
	return {
		format: l,
		formatPrefix: u
	};
}
var ty, ny, ry;
iy({
	thousands: ",",
	grouping: [3],
	currency: ["$", ""]
});
function iy(e) {
	return ty = ey(e), ny = ty.format, ry = ty.formatPrefix, ty;
}
function ay(e) {
	return Math.max(0, -Bv(Math.abs(e)));
}
function oy(e, t) {
	return Math.max(0, Math.max(-8, Math.min(8, Math.floor(Bv(t) / 3))) * 3 - Bv(Math.abs(e)));
}
function sy(e, t) {
	return e = Math.abs(e), t = Math.abs(t) - e, Math.max(0, Bv(t) - Bv(e)) + 1;
}
// node_modules/d3-time/dist/d3-time.mjs
var cy = /* @__PURE__ */ new Date(), ly = /* @__PURE__ */ new Date();
function uy(e, t, n, r) {
	function i(t) {
		return e(t = arguments.length === 0 ? /* @__PURE__ */ new Date() : /* @__PURE__ */ new Date(+t)), t;
	}
	return i.floor = (t) => (e(t = /* @__PURE__ */ new Date(+t)), t), i.ceil = (n) => (e(n = /* @__PURE__ */ new Date(n - 1)), t(n, 1), e(n), n), i.round = (e) => {
		let t = i(e), n = i.ceil(e);
		return e - t < n - e ? t : n;
	}, i.offset = (e, n) => (t(e = /* @__PURE__ */ new Date(+e), n == null ? 1 : Math.floor(n)), e), i.range = (n, r, a) => {
		let o = [];
		if (n = i.ceil(n), a = a == null ? 1 : Math.floor(a), !(n < r) || !(a > 0)) return o;
		let s;
		do
			o.push(s = /* @__PURE__ */ new Date(+n)), t(n, a), e(n);
		while (s < n && n < r);
		return o;
	}, i.filter = (n) => uy((t) => {
		if (t >= t) for (; e(t), !n(t);) t.setTime(t - 1);
	}, (e, r) => {
		if (e >= e) {
			if (r < 0) for (; ++r <= 0;) for (; t(e, -1), !n(e););
			else for (; --r >= 0;) for (; t(e, 1), !n(e););
		}
	}), n && (i.count = (t, r) => (cy.setTime(+t), ly.setTime(+r), e(cy), e(ly), Math.floor(n(cy, ly))), i.every = (e) => (e = Math.floor(e), !isFinite(e) || !(e > 0) ? null : e > 1 ? i.filter(r ? (t) => r(t) % e === 0 : (t) => i.count(0, t) % e === 0) : i)), i;
}
var dy = uy(() => {}, (e, t) => {
	e.setTime(+e + t);
}, (e, t) => t - e);
dy.every = (e) => (e = Math.floor(e), !isFinite(e) || !(e > 0) ? null : e > 1 ? uy((t) => {
	t.setTime(Math.floor(t / e) * e);
}, (t, n) => {
	t.setTime(+t + n * e);
}, (t, n) => (n - t) / e) : dy), dy.range;
var fy = 1e3, py = fy * 60, my = py * 60, hy = my * 24, gy = hy * 7, _y = hy * 30, vy = hy * 365, yy = uy((e) => {
	e.setTime(e - e.getMilliseconds());
}, (e, t) => {
	e.setTime(+e + t * fy);
}, (e, t) => (t - e) / fy, (e) => e.getUTCSeconds());
yy.range;
var by = uy((e) => {
	e.setTime(e - e.getMilliseconds() - e.getSeconds() * fy);
}, (e, t) => {
	e.setTime(+e + t * py);
}, (e, t) => (t - e) / py, (e) => e.getMinutes());
by.range;
var xy = uy((e) => {
	e.setUTCSeconds(0, 0);
}, (e, t) => {
	e.setTime(+e + t * py);
}, (e, t) => (t - e) / py, (e) => e.getUTCMinutes());
xy.range;
var Sy = uy((e) => {
	e.setTime(e - e.getMilliseconds() - e.getSeconds() * fy - e.getMinutes() * py);
}, (e, t) => {
	e.setTime(+e + t * my);
}, (e, t) => (t - e) / my, (e) => e.getHours());
Sy.range;
var Cy = uy((e) => {
	e.setUTCMinutes(0, 0, 0);
}, (e, t) => {
	e.setTime(+e + t * my);
}, (e, t) => (t - e) / my, (e) => e.getUTCHours());
Cy.range;
var wy = uy((e) => e.setHours(0, 0, 0, 0), (e, t) => e.setDate(e.getDate() + t), (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * py) / hy, (e) => e.getDate() - 1);
wy.range;
var Ty = uy((e) => {
	e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
	e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / hy, (e) => e.getUTCDate() - 1);
Ty.range;
var Ey = uy((e) => {
	e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
	e.setUTCDate(e.getUTCDate() + t);
}, (e, t) => (t - e) / hy, (e) => Math.floor(e / hy));
Ey.range;
function Dy(e) {
	return uy((t) => {
		t.setDate(t.getDate() - (t.getDay() + 7 - e) % 7), t.setHours(0, 0, 0, 0);
	}, (e, t) => {
		e.setDate(e.getDate() + t * 7);
	}, (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * py) / gy);
}
var Oy = Dy(0), ky = Dy(1), Ay = Dy(2), jy = Dy(3), My = Dy(4), Ny = Dy(5), Py = Dy(6);
Oy.range, ky.range, Ay.range, jy.range, My.range, Ny.range, Py.range;
function Fy(e) {
	return uy((t) => {
		t.setUTCDate(t.getUTCDate() - (t.getUTCDay() + 7 - e) % 7), t.setUTCHours(0, 0, 0, 0);
	}, (e, t) => {
		e.setUTCDate(e.getUTCDate() + t * 7);
	}, (e, t) => (t - e) / gy);
}
var Iy = Fy(0), Ly = Fy(1), Ry = Fy(2), zy = Fy(3), By = Fy(4), Vy = Fy(5), Hy = Fy(6);
Iy.range, Ly.range, Ry.range, zy.range, By.range, Vy.range, Hy.range;
var Uy = uy((e) => {
	e.setDate(1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
	e.setMonth(e.getMonth() + t);
}, (e, t) => t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12, (e) => e.getMonth());
Uy.range;
var Wy = uy((e) => {
	e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
	e.setUTCMonth(e.getUTCMonth() + t);
}, (e, t) => t.getUTCMonth() - e.getUTCMonth() + (t.getUTCFullYear() - e.getUTCFullYear()) * 12, (e) => e.getUTCMonth());
Wy.range;
var Gy = uy((e) => {
	e.setMonth(0, 1), e.setHours(0, 0, 0, 0);
}, (e, t) => {
	e.setFullYear(e.getFullYear() + t);
}, (e, t) => t.getFullYear() - e.getFullYear(), (e) => e.getFullYear());
Gy.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : uy((t) => {
	t.setFullYear(Math.floor(t.getFullYear() / e) * e), t.setMonth(0, 1), t.setHours(0, 0, 0, 0);
}, (t, n) => {
	t.setFullYear(t.getFullYear() + n * e);
}), Gy.range;
var Ky = uy((e) => {
	e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0);
}, (e, t) => {
	e.setUTCFullYear(e.getUTCFullYear() + t);
}, (e, t) => t.getUTCFullYear() - e.getUTCFullYear(), (e) => e.getUTCFullYear());
Ky.every = (e) => !isFinite(e = Math.floor(e)) || !(e > 0) ? null : uy((t) => {
	t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e), t.setUTCMonth(0, 1), t.setUTCHours(0, 0, 0, 0);
}, (t, n) => {
	t.setUTCFullYear(t.getUTCFullYear() + n * e);
}), Ky.range;
function qy(e, t, n, r, i, a) {
	let o = [
		[
			yy,
			1,
			fy
		],
		[
			yy,
			5,
			5 * fy
		],
		[
			yy,
			15,
			15 * fy
		],
		[
			yy,
			30,
			30 * fy
		],
		[
			a,
			1,
			py
		],
		[
			a,
			5,
			5 * py
		],
		[
			a,
			15,
			15 * py
		],
		[
			a,
			30,
			30 * py
		],
		[
			i,
			1,
			my
		],
		[
			i,
			3,
			3 * my
		],
		[
			i,
			6,
			6 * my
		],
		[
			i,
			12,
			12 * my
		],
		[
			r,
			1,
			hy
		],
		[
			r,
			2,
			2 * hy
		],
		[
			n,
			1,
			gy
		],
		[
			t,
			1,
			_y
		],
		[
			t,
			3,
			3 * _y
		],
		[
			e,
			1,
			vy
		]
	];
	function s(e, t, n) {
		let r = t < e;
		r && ([e, t] = [t, e]);
		let i = n && typeof n.range == "function" ? n : c(e, t, n), a = i ? i.range(e, +t + 1) : [];
		return r ? a.reverse() : a;
	}
	function c(t, n, r) {
		let i = Math.abs(n - t) / r, a = T1(([, , e]) => e).right(o, i);
		if (a === o.length) return e.every(V1(t / vy, n / vy, r));
		if (a === 0) return dy.every(Math.max(V1(t, n, r), 1));
		let [s, c] = o[i / o[a - 1][2] < o[a][2] / i ? a - 1 : a];
		return s.every(c);
	}
	return [s, c];
}
var [Jy, Yy] = qy(Ky, Wy, Iy, Ey, Cy, xy), [Xy, Zy] = qy(Gy, Uy, Oy, wy, Sy, by);
// node_modules/d3-time-format/dist/d3-time-format.mjs
function Qy(e) {
	if (0 <= e.y && e.y < 100) {
		var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
		return t.setFullYear(e.y), t;
	}
	return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function $y(e) {
	if (0 <= e.y && e.y < 100) {
		var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
		return t.setUTCFullYear(e.y), t;
	}
	return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function e2(e, t, n) {
	return {
		y: e,
		m: t,
		d: n,
		H: 0,
		M: 0,
		S: 0,
		L: 0
	};
}
function t2(e) {
	var t = e.dateTime, n = e.date, r = e.time, i = e.periods, a = e.days, o = e.shortDays, s = e.months, c = e.shortMonths, l = s2(i), u = c2(i), d = s2(a), f = c2(a), p = s2(o), m = c2(o), h = s2(s), g = c2(s), _ = s2(c), v = c2(c), y = {
		a: N,
		A: P,
		b: ee,
		B: te,
		c: null,
		d: k2,
		e: k2,
		f: P2,
		g: G2,
		G: q2,
		H: A2,
		I: j2,
		j: M2,
		L: N2,
		m: F2,
		M: I2,
		p: ne,
		q: re,
		Q: g4,
		s: _4,
		S: L2,
		u: R2,
		U: z2,
		V: V2,
		w: H2,
		W: U2,
		x: null,
		X: null,
		y: W2,
		Y: K2,
		Z: J2,
		"%": h4
	}, b = {
		a: ie,
		A: ae,
		b: oe,
		B: se,
		c: null,
		d: Y2,
		e: Y2,
		f: e4,
		g: d4,
		G: p4,
		H: X2,
		I: Z2,
		j: Q2,
		L: $2,
		m: t4,
		M: n4,
		p: ce,
		q: le,
		Q: g4,
		s: _4,
		S: r4,
		u: i4,
		U: a4,
		V: s4,
		w: c4,
		W: l4,
		x: null,
		X: null,
		y: u4,
		Y: f4,
		Z: m4,
		"%": h4
	}, x = {
		a: E,
		A: D,
		b: O,
		B: k,
		c: A,
		d: y2,
		e: y2,
		f: T2,
		g: h2,
		G: m2,
		H: x2,
		I: x2,
		j: b2,
		L: w2,
		m: v2,
		M: S2,
		p: T,
		q: _2,
		Q: D2,
		s: O2,
		S: C2,
		u: u2,
		U: d2,
		V: f2,
		w: l2,
		W: p2,
		x: j,
		X: M,
		y: h2,
		Y: m2,
		Z: g2,
		"%": E2
	};
	y.x = S(n, y), y.X = S(r, y), y.c = S(t, y), b.x = S(n, b), b.X = S(r, b), b.c = S(t, b);
	function S(e, t) {
		return function(n) {
			var r = [], i = -1, a = 0, o = e.length, s, c, l;
			for (n instanceof Date || (n = /* @__PURE__ */ new Date(+n)); ++i < o;) e.charCodeAt(i) === 37 && (r.push(e.slice(a, i)), (c = n2[s = e.charAt(++i)]) == null ? c = s === "e" ? " " : "0" : s = e.charAt(++i), (l = t[s]) && (s = l(n, c)), r.push(s), a = i + 1);
			return r.push(e.slice(a, i)), r.join("");
		};
	}
	function C(e, t) {
		return function(n) {
			var r = e2(1900, void 0, 1), i = w(r, e, n += "", 0), a, o;
			if (i != n.length) return null;
			if ("Q" in r) return new Date(r.Q);
			if ("s" in r) return new Date(r.s * 1e3 + ("L" in r ? r.L : 0));
			if (t && !("Z" in r) && (r.Z = 0), "p" in r && (r.H = r.H % 12 + r.p * 12), r.m === void 0 && (r.m = "q" in r ? r.q : 0), "V" in r) {
				if (r.V < 1 || r.V > 53) return null;
				"w" in r || (r.w = 1), "Z" in r ? (a = $y(e2(r.y, 0, 1)), o = a.getUTCDay(), a = o > 4 || o === 0 ? Ly.ceil(a) : Ly(a), a = Ty.offset(a, (r.V - 1) * 7), r.y = a.getUTCFullYear(), r.m = a.getUTCMonth(), r.d = a.getUTCDate() + (r.w + 6) % 7) : (a = Qy(e2(r.y, 0, 1)), o = a.getDay(), a = o > 4 || o === 0 ? ky.ceil(a) : ky(a), a = wy.offset(a, (r.V - 1) * 7), r.y = a.getFullYear(), r.m = a.getMonth(), r.d = a.getDate() + (r.w + 6) % 7);
			} else ("W" in r || "U" in r) && ("w" in r || (r.w = "u" in r ? r.u % 7 : +("W" in r)), o = "Z" in r ? $y(e2(r.y, 0, 1)).getUTCDay() : Qy(e2(r.y, 0, 1)).getDay(), r.m = 0, r.d = "W" in r ? (r.w + 6) % 7 + r.W * 7 - (o + 5) % 7 : r.w + r.U * 7 - (o + 6) % 7);
			return "Z" in r ? (r.H += r.Z / 100 | 0, r.M += r.Z % 100, $y(r)) : Qy(r);
		};
	}
	function w(e, t, n, r) {
		for (var i = 0, a = t.length, o = n.length, s, c; i < a;) {
			if (r >= o) return -1;
			if (s = t.charCodeAt(i++), s === 37) {
				if (s = t.charAt(i++), c = x[s in n2 ? t.charAt(i++) : s], !c || (r = c(e, n, r)) < 0) return -1;
			} else if (s != n.charCodeAt(r++)) return -1;
		}
		return r;
	}
	function T(e, t, n) {
		var r = l.exec(t.slice(n));
		return r ? (e.p = u.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function E(e, t, n) {
		var r = p.exec(t.slice(n));
		return r ? (e.w = m.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function D(e, t, n) {
		var r = d.exec(t.slice(n));
		return r ? (e.w = f.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function O(e, t, n) {
		var r = _.exec(t.slice(n));
		return r ? (e.m = v.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function k(e, t, n) {
		var r = h.exec(t.slice(n));
		return r ? (e.m = g.get(r[0].toLowerCase()), n + r[0].length) : -1;
	}
	function A(e, n, r) {
		return w(e, t, n, r);
	}
	function j(e, t, r) {
		return w(e, n, t, r);
	}
	function M(e, t, n) {
		return w(e, r, t, n);
	}
	function N(e) {
		return o[e.getDay()];
	}
	function P(e) {
		return a[e.getDay()];
	}
	function ee(e) {
		return c[e.getMonth()];
	}
	function te(e) {
		return s[e.getMonth()];
	}
	function ne(e) {
		return i[+(e.getHours() >= 12)];
	}
	function re(e) {
		return 1 + ~~(e.getMonth() / 3);
	}
	function ie(e) {
		return o[e.getUTCDay()];
	}
	function ae(e) {
		return a[e.getUTCDay()];
	}
	function oe(e) {
		return c[e.getUTCMonth()];
	}
	function se(e) {
		return s[e.getUTCMonth()];
	}
	function ce(e) {
		return i[+(e.getUTCHours() >= 12)];
	}
	function le(e) {
		return 1 + ~~(e.getUTCMonth() / 3);
	}
	return {
		format: function(e) {
			var t = S(e += "", y);
			return t.toString = function() {
				return e;
			}, t;
		},
		parse: function(e) {
			var t = C(e += "", !1);
			return t.toString = function() {
				return e;
			}, t;
		},
		utcFormat: function(e) {
			var t = S(e += "", b);
			return t.toString = function() {
				return e;
			}, t;
		},
		utcParse: function(e) {
			var t = C(e += "", !0);
			return t.toString = function() {
				return e;
			}, t;
		}
	};
}
var n2 = {
	"-": "",
	_: " ",
	0: "0"
}, r2 = /^\s*\d+/, i2 = /^%/, a2 = /[\\^$*+?|[\]().{}]/g;
function X(e, t, n) {
	var r = e < 0 ? "-" : "", i = (r ? -e : e) + "", a = i.length;
	return r + (a < n ? Array(n - a + 1).join(t) + i : i);
}
function o2(e) {
	return e.replace(a2, "\\$&");
}
function s2(e) {
	return RegExp("^(?:" + e.map(o2).join("|") + ")", "i");
}
function c2(e) {
	return new Map(e.map((e, t) => [e.toLowerCase(), t]));
}
function l2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 1));
	return r ? (e.w = +r[0], n + r[0].length) : -1;
}
function u2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 1));
	return r ? (e.u = +r[0], n + r[0].length) : -1;
}
function d2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 2));
	return r ? (e.U = +r[0], n + r[0].length) : -1;
}
function f2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 2));
	return r ? (e.V = +r[0], n + r[0].length) : -1;
}
function p2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 2));
	return r ? (e.W = +r[0], n + r[0].length) : -1;
}
function m2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 4));
	return r ? (e.y = +r[0], n + r[0].length) : -1;
}
function h2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 2));
	return r ? (e.y = +r[0] + (+r[0] > 68 ? 1900 : 2e3), n + r[0].length) : -1;
}
function g2(e, t, n) {
	var r = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(n, n + 6));
	return r ? (e.Z = r[1] ? 0 : -(r[2] + (r[3] || "00")), n + r[0].length) : -1;
}
function _2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 1));
	return r ? (e.q = r[0] * 3 - 3, n + r[0].length) : -1;
}
function v2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 2));
	return r ? (e.m = r[0] - 1, n + r[0].length) : -1;
}
function y2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 2));
	return r ? (e.d = +r[0], n + r[0].length) : -1;
}
function b2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 3));
	return r ? (e.m = 0, e.d = +r[0], n + r[0].length) : -1;
}
function x2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 2));
	return r ? (e.H = +r[0], n + r[0].length) : -1;
}
function S2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 2));
	return r ? (e.M = +r[0], n + r[0].length) : -1;
}
function C2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 2));
	return r ? (e.S = +r[0], n + r[0].length) : -1;
}
function w2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 3));
	return r ? (e.L = +r[0], n + r[0].length) : -1;
}
function T2(e, t, n) {
	var r = r2.exec(t.slice(n, n + 6));
	return r ? (e.L = Math.floor(r[0] / 1e3), n + r[0].length) : -1;
}
function E2(e, t, n) {
	var r = i2.exec(t.slice(n, n + 1));
	return r ? n + r[0].length : -1;
}
function D2(e, t, n) {
	var r = r2.exec(t.slice(n));
	return r ? (e.Q = +r[0], n + r[0].length) : -1;
}
function O2(e, t, n) {
	var r = r2.exec(t.slice(n));
	return r ? (e.s = +r[0], n + r[0].length) : -1;
}
function k2(e, t) {
	return X(e.getDate(), t, 2);
}
function A2(e, t) {
	return X(e.getHours(), t, 2);
}
function j2(e, t) {
	return X(e.getHours() % 12 || 12, t, 2);
}
function M2(e, t) {
	return X(1 + wy.count(Gy(e), e), t, 3);
}
function N2(e, t) {
	return X(e.getMilliseconds(), t, 3);
}
function P2(e, t) {
	return N2(e, t) + "000";
}
function F2(e, t) {
	return X(e.getMonth() + 1, t, 2);
}
function I2(e, t) {
	return X(e.getMinutes(), t, 2);
}
function L2(e, t) {
	return X(e.getSeconds(), t, 2);
}
function R2(e) {
	var t = e.getDay();
	return t === 0 ? 7 : t;
}
function z2(e, t) {
	return X(Oy.count(Gy(e) - 1, e), t, 2);
}
function B2(e) {
	var t = e.getDay();
	return t >= 4 || t === 0 ? My(e) : My.ceil(e);
}
function V2(e, t) {
	return e = B2(e), X(My.count(Gy(e), e) + (Gy(e).getDay() === 4), t, 2);
}
function H2(e) {
	return e.getDay();
}
function U2(e, t) {
	return X(ky.count(Gy(e) - 1, e), t, 2);
}
function W2(e, t) {
	return X(e.getFullYear() % 100, t, 2);
}
function G2(e, t) {
	return e = B2(e), X(e.getFullYear() % 100, t, 2);
}
function K2(e, t) {
	return X(e.getFullYear() % 1e4, t, 4);
}
function q2(e, t) {
	var n = e.getDay();
	return e = n >= 4 || n === 0 ? My(e) : My.ceil(e), X(e.getFullYear() % 1e4, t, 4);
}
function J2(e) {
	var t = e.getTimezoneOffset();
	return (t > 0 ? "-" : (t *= -1, "+")) + X(t / 60 | 0, "0", 2) + X(t % 60, "0", 2);
}
function Y2(e, t) {
	return X(e.getUTCDate(), t, 2);
}
function X2(e, t) {
	return X(e.getUTCHours(), t, 2);
}
function Z2(e, t) {
	return X(e.getUTCHours() % 12 || 12, t, 2);
}
function Q2(e, t) {
	return X(1 + Ty.count(Ky(e), e), t, 3);
}
function $2(e, t) {
	return X(e.getUTCMilliseconds(), t, 3);
}
function e4(e, t) {
	return $2(e, t) + "000";
}
function t4(e, t) {
	return X(e.getUTCMonth() + 1, t, 2);
}
function n4(e, t) {
	return X(e.getUTCMinutes(), t, 2);
}
function r4(e, t) {
	return X(e.getUTCSeconds(), t, 2);
}
function i4(e) {
	var t = e.getUTCDay();
	return t === 0 ? 7 : t;
}
function a4(e, t) {
	return X(Iy.count(Ky(e) - 1, e), t, 2);
}
function o4(e) {
	var t = e.getUTCDay();
	return t >= 4 || t === 0 ? By(e) : By.ceil(e);
}
function s4(e, t) {
	return e = o4(e), X(By.count(Ky(e), e) + (Ky(e).getUTCDay() === 4), t, 2);
}
function c4(e) {
	return e.getUTCDay();
}
function l4(e, t) {
	return X(Ly.count(Ky(e) - 1, e), t, 2);
}
function u4(e, t) {
	return X(e.getUTCFullYear() % 100, t, 2);
}
function d4(e, t) {
	return e = o4(e), X(e.getUTCFullYear() % 100, t, 2);
}
function f4(e, t) {
	return X(e.getUTCFullYear() % 1e4, t, 4);
}
function p4(e, t) {
	var n = e.getUTCDay();
	return e = n >= 4 || n === 0 ? By(e) : By.ceil(e), X(e.getUTCFullYear() % 1e4, t, 4);
}
function m4() {
	return "+0000";
}
function h4() {
	return "%";
}
function g4(e) {
	return +e;
}
function _4(e) {
	return Math.floor(e / 1e3);
}
var v4, y4, b4, x4;
S4({
	dateTime: "%x, %X",
	date: "%-m/%-d/%Y",
	time: "%-I:%M:%S %p",
	periods: ["AM", "PM"],
	days: [
		"Sunday",
		"Monday",
		"Tuesday",
		"Wednesday",
		"Thursday",
		"Friday",
		"Saturday"
	],
	shortDays: [
		"Sun",
		"Mon",
		"Tue",
		"Wed",
		"Thu",
		"Fri",
		"Sat"
	],
	months: [
		"January",
		"February",
		"March",
		"April",
		"May",
		"June",
		"July",
		"August",
		"September",
		"October",
		"November",
		"December"
	],
	shortMonths: [
		"Jan",
		"Feb",
		"Mar",
		"Apr",
		"May",
		"Jun",
		"Jul",
		"Aug",
		"Sep",
		"Oct",
		"Nov",
		"Dec"
	]
});
function S4(e) {
	return v4 = t2(e), y4 = v4.format, v4.parse, b4 = v4.utcFormat, x4 = v4.utcParse, v4;
}
var C4 = "%Y-%m-%dT%H:%M:%S.%LZ";
Date.prototype.toISOString || b4(C4), +/* @__PURE__ */ new Date("2000-01-01T00:00:00.000Z") || x4(C4);
// node_modules/d3-scale/dist/d3-scale.mjs
function w4(e, t) {
	switch (arguments.length) {
		case 0: break;
		case 1:
			this.range(e);
			break;
		default: this.range(t).domain(e);
	}
	return this;
}
function T4(e, t) {
	switch (arguments.length) {
		case 0: break;
		case 1:
			typeof e == "function" ? this.interpolator(e) : this.range(e);
			break;
		default: this.domain(e), typeof t == "function" ? this.interpolator(t) : this.range(t);
	}
	return this;
}
var E4 = Symbol("implicit");
function D4() {
	var e = new j1(), t = [], n = [], r = E4;
	function i(i) {
		let a = e.get(i);
		if (a === void 0) {
			if (r !== E4) return r;
			e.set(i, a = t.push(i) - 1);
		}
		return n[a % n.length];
	}
	return i.domain = function(n) {
		if (!arguments.length) return t.slice();
		t = [], e = new j1();
		for (let r of n) e.has(r) || e.set(r, t.push(r) - 1);
		return i;
	}, i.range = function(e) {
		return arguments.length ? (n = Array.from(e), i) : n.slice();
	}, i.unknown = function(e) {
		return arguments.length ? (r = e, i) : r;
	}, i.copy = function() {
		return D4(t, n).unknown(r);
	}, w4.apply(i, arguments), i;
}
function O4() {
	var e = D4().unknown(void 0), t = e.domain, n = e.range, r = 0, i = 1, a, o, s = !1, c = 0, l = 0, u = .5;
	delete e.unknown;
	function d() {
		var e = t().length, d = i < r, f = d ? i : r, p = d ? r : i;
		a = (p - f) / Math.max(1, e - c + l * 2), s && (a = Math.floor(a)), f += (p - f - a * (e - c)) * u, o = a * (1 - c), s && (f = Math.round(f), o = Math.round(o));
		var m = J1(e).map(function(e) {
			return f + a * e;
		});
		return n(d ? m.reverse() : m);
	}
	return e.domain = function(e) {
		return arguments.length ? (t(e), d()) : t();
	}, e.range = function(e) {
		return arguments.length ? ([r, i] = e, r = +r, i = +i, d()) : [r, i];
	}, e.rangeRound = function(e) {
		return [r, i] = e, r = +r, i = +i, s = !0, d();
	}, e.bandwidth = function() {
		return o;
	}, e.step = function() {
		return a;
	}, e.round = function(e) {
		return arguments.length ? (s = !!e, d()) : s;
	}, e.padding = function(e) {
		return arguments.length ? (c = Math.min(1, l = +e), d()) : c;
	}, e.paddingInner = function(e) {
		return arguments.length ? (c = Math.min(1, e), d()) : c;
	}, e.paddingOuter = function(e) {
		return arguments.length ? (l = +e, d()) : l;
	}, e.align = function(e) {
		return arguments.length ? (u = Math.max(0, Math.min(1, e)), d()) : u;
	}, e.copy = function() {
		return O4(t(), [r, i]).round(s).paddingInner(c).paddingOuter(l).align(u);
	}, w4.apply(d(), arguments);
}
function k4(e) {
	var t = e.copy;
	return e.padding = e.paddingOuter, delete e.paddingInner, delete e.paddingOuter, e.copy = function() {
		return k4(t());
	}, e;
}
function A4() {
	return k4(O4.apply(null, arguments).paddingInner(1));
}
function j4(e) {
	return function() {
		return e;
	};
}
function M4(e) {
	return +e;
}
var N4 = [0, 1];
function P4(e) {
	return e;
}
function F4(e, t) {
	return (t -= e = +e) ? function(n) {
		return (n - e) / t;
	} : j4(isNaN(t) ? NaN : .5);
}
function I4(e, t) {
	var n;
	return e > t && (n = e, e = t, t = n), function(n) {
		return Math.max(e, Math.min(t, n));
	};
}
function L4(e, t, n) {
	var r = e[0], i = e[1], a = t[0], o = t[1];
	return i < r ? (r = F4(i, r), a = n(o, a)) : (r = F4(r, i), a = n(a, o)), function(e) {
		return a(r(e));
	};
}
function R4(e, t, n) {
	var r = Math.min(e.length, t.length) - 1, i = Array(r), a = Array(r), o = -1;
	for (e[r] < e[0] && (e = e.slice().reverse(), t = t.slice().reverse()); ++o < r;) i[o] = F4(e[o], e[o + 1]), a[o] = n(t[o], t[o + 1]);
	return function(t) {
		var n = A1(e, t, 1, r) - 1;
		return a[n](i[n](t));
	};
}
function z4(e, t) {
	return t.domain(e.domain()).range(e.range()).interpolate(e.interpolate()).clamp(e.clamp()).unknown(e.unknown());
}
function B4() {
	var e = N4, t = N4, n = Av, r, i, a, o = P4, s, c, l;
	function u() {
		var n = Math.min(e.length, t.length);
		return o !== P4 && (o = I4(e[0], e[n - 1])), s = n > 2 ? R4 : L4, c = l = null, d;
	}
	function d(i) {
		return i == null || isNaN(i = +i) ? a : (c ||= s(e.map(r), t, n))(r(o(i)));
	}
	return d.invert = function(n) {
		return o(i((l ||= s(t, e.map(r), Cv))(n)));
	}, d.domain = function(t) {
		return arguments.length ? (e = Array.from(t, M4), u()) : e.slice();
	}, d.range = function(e) {
		return arguments.length ? (t = Array.from(e), u()) : t.slice();
	}, d.rangeRound = function(e) {
		return t = Array.from(e), n = jv, u();
	}, d.clamp = function(e) {
		return arguments.length ? (o = e ? !0 : P4, u()) : o !== P4;
	}, d.interpolate = function(e) {
		return arguments.length ? (n = e, u()) : n;
	}, d.unknown = function(e) {
		return arguments.length ? (a = e, d) : a;
	}, function(e, t) {
		return r = e, i = t, u();
	};
}
function V4() {
	return B4()(P4, P4);
}
function H4(e, t, n, r) {
	var i = V1(e, t, n), a;
	switch (r = Wv(r ?? ",f"), r.type) {
		case "s":
			var o = Math.max(Math.abs(e), Math.abs(t));
			return r.precision == null && !isNaN(a = oy(i, o)) && (r.precision = a), ry(r, o);
		case "":
		case "e":
		case "g":
		case "p":
		case "r":
			r.precision == null && !isNaN(a = sy(i, Math.max(Math.abs(e), Math.abs(t)))) && (r.precision = a - (r.type === "e"));
			break;
		case "f":
		case "%": r.precision == null && !isNaN(a = ay(i)) && (r.precision = a - (r.type === "%") * 2);
	}
	return ny(r);
}
function U4(e) {
	var t = e.domain;
	return e.ticks = function(e) {
		var n = t();
		return z1(n[0], n[n.length - 1], e ?? 10);
	}, e.tickFormat = function(e, n) {
		var r = t();
		return H4(r[0], r[r.length - 1], e ?? 10, n);
	}, e.nice = function(n) {
		n ??= 10;
		var r = t(), i = 0, a = r.length - 1, o = r[i], s = r[a], c, l, u = 10;
		for (s < o && (l = o, o = s, s = l, l = i, i = a, a = l); u-- > 0;) {
			if (l = B1(o, s, n), l === c) return r[i] = o, r[a] = s, t(r);
			if (l > 0) o = Math.floor(o / l) * l, s = Math.ceil(s / l) * l;
			else if (l < 0) o = Math.ceil(o * l) / l, s = Math.floor(s * l) / l;
			else break;
			c = l;
		}
		return e;
	}, e;
}
function W4() {
	var e = V4();
	return e.copy = function() {
		return z4(e, W4());
	}, w4.apply(e, arguments), U4(e);
}
function G4(e) {
	var t;
	function n(e) {
		return e == null || isNaN(e = +e) ? t : e;
	}
	return n.invert = n, n.domain = n.range = function(t) {
		return arguments.length ? (e = Array.from(t, M4), n) : e.slice();
	}, n.unknown = function(e) {
		return arguments.length ? (t = e, n) : t;
	}, n.copy = function() {
		return G4(e).unknown(t);
	}, e = arguments.length ? Array.from(e, M4) : [0, 1], U4(n);
}
function K4(e, t) {
	e = e.slice();
	var n = 0, r = e.length - 1, i = e[n], a = e[r], o;
	return a < i && (o = n, n = r, r = o, o = i, i = a, a = o), e[n] = t.floor(i), e[r] = t.ceil(a), e;
}
function q4(e) {
	return Math.log(e);
}
function J4(e) {
	return Math.exp(e);
}
function Y4(e) {
	return -Math.log(-e);
}
function X4(e) {
	return -Math.exp(-e);
}
function Z4(e) {
	return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e;
}
function Q4(e) {
	return e === 10 ? Z4 : e === Math.E ? Math.exp : (t) => e ** +t;
}
function $4(e) {
	return e === Math.E ? Math.log : e === 10 && Math.log10 || e === 2 && Math.log2 || (e = Math.log(e), (t) => Math.log(t) / e);
}
function e3(e) {
	return (t, n) => -e(-t, n);
}
function t3(e) {
	let t = e(q4, J4), n = t.domain, r = 10, i, a;
	function o() {
		return i = $4(r), a = Q4(r), n()[0] < 0 ? (i = e3(i), a = e3(a), e(Y4, X4)) : e(q4, J4), t;
	}
	return t.base = function(e) {
		return arguments.length ? (r = +e, o()) : r;
	}, t.domain = function(e) {
		return arguments.length ? (n(e), o()) : n();
	}, t.ticks = (e) => {
		let t = n(), o = t[0], s = t[t.length - 1], c = s < o;
		c && ([o, s] = [s, o]);
		let l = i(o), u = i(s), d, f, p = e == null ? 10 : +e, m = [];
		if (!(r % 1) && u - l < p) {
			if (l = Math.floor(l), u = Math.ceil(u), o > 0) {
				for (; l <= u; ++l) for (d = 1; d < r; ++d) if (f = l < 0 ? d / a(-l) : d * a(l), !(f < o)) {
					if (f > s) break;
					m.push(f);
				}
			} else for (; l <= u; ++l) for (d = r - 1; d >= 1; --d) if (f = l > 0 ? d / a(-l) : d * a(l), !(f < o)) {
				if (f > s) break;
				m.push(f);
			}
			m.length * 2 < p && (m = z1(o, s, p));
		} else m = z1(l, u, Math.min(u - l, p)).map(a);
		return c ? m.reverse() : m;
	}, t.tickFormat = (e, n) => {
		if (e ??= 10, n ??= r === 10 ? "s" : ",", typeof n != "function" && (!(r % 1) && (n = Wv(n)).precision == null && (n.trim = !0), n = ny(n)), e === 1e400) return n;
		let o = Math.max(1, r * e / t.ticks().length);
		return (e) => {
			let t = e / a(Math.round(i(e)));
			return t * r < r - .5 && (t *= r), t <= o ? n(e) : "";
		};
	}, t.nice = () => n(K4(n(), {
		floor: (e) => a(Math.floor(i(e))),
		ceil: (e) => a(Math.ceil(i(e)))
	})), t;
}
function n3() {
	let e = t3(B4()).domain([1, 10]);
	return e.copy = () => z4(e, n3()).base(e.base()), w4.apply(e, arguments), e;
}
function r3(e) {
	return function(t) {
		return Math.sign(t) * Math.log1p(Math.abs(t / e));
	};
}
function i3(e) {
	return function(t) {
		return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
	};
}
function a3(e) {
	var t = 1, n = e(r3(t), i3(t));
	return n.constant = function(n) {
		return arguments.length ? e(r3(t = +n), i3(t)) : t;
	}, U4(n);
}
function o3() {
	var e = a3(B4());
	return e.copy = function() {
		return z4(e, o3()).constant(e.constant());
	}, w4.apply(e, arguments);
}
function s3(e) {
	return function(t) {
		return t < 0 ? -((-t) ** +e) : t ** +e;
	};
}
function c3(e) {
	return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function l3(e) {
	return e < 0 ? -e * e : e * e;
}
function u3(e) {
	var t = e(P4, P4), n = 1;
	function r() {
		return n === 1 ? e(P4, P4) : n === .5 ? e(c3, l3) : e(s3(n), s3(1 / n));
	}
	return t.exponent = function(e) {
		return arguments.length ? (n = +e, r()) : n;
	}, U4(t);
}
function d3() {
	var e = u3(B4());
	return e.copy = function() {
		return z4(e, d3()).exponent(e.exponent());
	}, w4.apply(e, arguments), e;
}
function f3() {
	return d3.apply(null, arguments).exponent(.5);
}
function p3(e) {
	return Math.sign(e) * e * e;
}
function m3(e) {
	return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function h3() {
	var e = V4(), t = [0, 1], n = !1, r;
	function i(t) {
		var i = m3(e(t));
		return isNaN(i) ? r : n ? Math.round(i) : i;
	}
	return i.invert = function(t) {
		return e.invert(p3(t));
	}, i.domain = function(t) {
		return arguments.length ? (e.domain(t), i) : e.domain();
	}, i.range = function(n) {
		return arguments.length ? (e.range((t = Array.from(n, M4)).map(p3)), i) : t.slice();
	}, i.rangeRound = function(e) {
		return i.range(e).round(!0);
	}, i.round = function(e) {
		return arguments.length ? (n = !!e, i) : n;
	}, i.clamp = function(t) {
		return arguments.length ? (e.clamp(t), i) : e.clamp();
	}, i.unknown = function(e) {
		return arguments.length ? (r = e, i) : r;
	}, i.copy = function() {
		return h3(e.domain(), t).round(n).clamp(e.clamp()).unknown(r);
	}, w4.apply(i, arguments), U4(i);
}
function g3() {
	var e = [], t = [], n = [], r;
	function i() {
		var r = 0, i = Math.max(1, t.length);
		for (n = Array(i - 1); ++r < i;) n[r - 1] = q1(e, r / i);
		return a;
	}
	function a(e) {
		return e == null || isNaN(e = +e) ? r : t[A1(n, e)];
	}
	return a.invertExtent = function(r) {
		var i = t.indexOf(r);
		return i < 0 ? [NaN, NaN] : [i > 0 ? n[i - 1] : e[0], i < n.length ? n[i] : e[e.length - 1]];
	}, a.domain = function(t) {
		if (!arguments.length) return e.slice();
		e = [];
		for (let n of t) n != null && !isNaN(n = +n) && e.push(n);
		return e.sort(w1), i();
	}, a.range = function(e) {
		return arguments.length ? (t = Array.from(e), i()) : t.slice();
	}, a.unknown = function(e) {
		return arguments.length ? (r = e, a) : r;
	}, a.quantiles = function() {
		return n.slice();
	}, a.copy = function() {
		return g3().domain(e).range(t).unknown(r);
	}, w4.apply(a, arguments);
}
function _3() {
	var e = 0, t = 1, n = 1, r = [.5], i = [0, 1], a;
	function o(e) {
		return e != null && e <= e ? i[A1(r, e, 0, n)] : a;
	}
	function s() {
		var i = -1;
		for (r = Array(n); ++i < n;) r[i] = ((i + 1) * t - (i - n) * e) / (n + 1);
		return o;
	}
	return o.domain = function(n) {
		return arguments.length ? ([e, t] = n, e = +e, t = +t, s()) : [e, t];
	}, o.range = function(e) {
		return arguments.length ? (n = (i = Array.from(e)).length - 1, s()) : i.slice();
	}, o.invertExtent = function(a) {
		var o = i.indexOf(a);
		return o < 0 ? [NaN, NaN] : o < 1 ? [e, r[0]] : o >= n ? [r[n - 1], t] : [r[o - 1], r[o]];
	}, o.unknown = function(e) {
		return arguments.length && (a = e), o;
	}, o.thresholds = function() {
		return r.slice();
	}, o.copy = function() {
		return _3().domain([e, t]).range(i).unknown(a);
	}, w4.apply(U4(o), arguments);
}
function v3() {
	var e = [.5], t = [0, 1], n, r = 1;
	function i(i) {
		return i != null && i <= i ? t[A1(e, i, 0, r)] : n;
	}
	return i.domain = function(n) {
		return arguments.length ? (e = Array.from(n), r = Math.min(e.length, t.length - 1), i) : e.slice();
	}, i.range = function(n) {
		return arguments.length ? (t = Array.from(n), r = Math.min(e.length, t.length - 1), i) : t.slice();
	}, i.invertExtent = function(n) {
		var r = t.indexOf(n);
		return [e[r - 1], e[r]];
	}, i.unknown = function(e) {
		return arguments.length ? (n = e, i) : n;
	}, i.copy = function() {
		return v3().domain(e).range(t).unknown(n);
	}, w4.apply(i, arguments);
}
function y3(e) {
	return new Date(e);
}
function b3(e) {
	return e instanceof Date ? +e : Math.round(e);
}
function x3(e, t, n, r, i, a, o, s, c, l) {
	var u = V4(), d = u.invert, f = u.domain, p = l(".%L"), m = l(":%S"), h = l("%I:%M"), g = l("%I %p"), _ = l("%a %d"), v = l("%b %d"), y = l("%B"), b = l("%Y");
	function x(e) {
		return (c(e) < e ? p : s(e) < e ? m : o(e) < e ? h : a(e) < e ? g : r(e) < e ? i(e) < e ? _ : v : n(e) < e ? y : b)(e);
	}
	return u.invert = function(e) {
		return new Date(Math.round(d(e)));
	}, u.domain = function(e) {
		return arguments.length ? f(Array.from(e, b3)) : f().map(y3);
	}, u.ticks = function(t) {
		var n = f();
		return e(n[0], n[n.length - 1], t ?? 10);
	}, u.tickFormat = function(e, t) {
		return t == null ? x : l(t);
	}, u.nice = function(e) {
		var n = f();
		return e && typeof e.range == "function" || (e = t(n[0], n[n.length - 1], e ?? 10)), e ? f(K4(n, e)) : u;
	}, u.copy = function() {
		return z4(u, x3(e, t, n, r, i, a, o, s, c, l));
	}, u;
}
function S3() {
	return w4.apply(x3(Xy, Zy, Gy, Uy, Oy, wy, Sy, by, yy, y4).domain([new Date(2e3, 0, 1), new Date(2e3, 0, 2)]), arguments);
}
function C3() {
	return w4.apply(x3(Jy, Yy, Ky, Wy, Iy, Ty, Cy, xy, yy, b4).domain([Date.UTC(2e3, 0, 1), Date.UTC(2e3, 0, 2)]), arguments);
}
function w3() {
	var e = 0, t = 1, n, r, i, a, o = P4, s = !1, c;
	function l(e) {
		return e == null || isNaN(e = +e) ? c : o(i === 0 ? .5 : (e = (a(e) - n) * i, s ? Math.max(0, Math.min(1, e)) : e));
	}
	l.domain = function(o) {
		return arguments.length ? ([e, t] = o, n = a(e = +e), r = a(t = +t), i = n === r ? 0 : 1 / (r - n), l) : [e, t];
	}, l.clamp = function(e) {
		return arguments.length ? (s = !!e, l) : s;
	}, l.interpolator = function(e) {
		return arguments.length ? (o = e, l) : o;
	};
	function u(e) {
		return function(t) {
			var n, r;
			return arguments.length ? ([n, r] = t, o = e(n, r), l) : [o(0), o(1)];
		};
	}
	return l.range = u(Av), l.rangeRound = u(jv), l.unknown = function(e) {
		return arguments.length ? (c = e, l) : c;
	}, function(o) {
		return a = o, n = o(e), r = o(t), i = n === r ? 0 : 1 / (r - n), l;
	};
}
function T3(e, t) {
	return t.domain(e.domain()).interpolator(e.interpolator()).clamp(e.clamp()).unknown(e.unknown());
}
function E3() {
	var e = U4(w3()(P4));
	return e.copy = function() {
		return T3(e, E3());
	}, T4.apply(e, arguments);
}
function D3() {
	var e = t3(w3()).domain([1, 10]);
	return e.copy = function() {
		return T3(e, D3()).base(e.base());
	}, T4.apply(e, arguments);
}
function O3() {
	var e = a3(w3());
	return e.copy = function() {
		return T3(e, O3()).constant(e.constant());
	}, T4.apply(e, arguments);
}
function k3() {
	var e = u3(w3());
	return e.copy = function() {
		return T3(e, k3()).exponent(e.exponent());
	}, T4.apply(e, arguments);
}
function A3() {
	return k3.apply(null, arguments).exponent(.5);
}
function j3() {
	var e = [], t = P4;
	function n(n) {
		if (n != null && !isNaN(n = +n)) return t((A1(e, n, 1) - 1) / (e.length - 1));
	}
	return n.domain = function(t) {
		if (!arguments.length) return e.slice();
		e = [];
		for (let n of t) n != null && !isNaN(n = +n) && e.push(n);
		return e.sort(w1), n;
	}, n.interpolator = function(e) {
		return arguments.length ? (t = e, n) : t;
	}, n.range = function() {
		return e.map((n, r) => t(r / (e.length - 1)));
	}, n.quantiles = function(t) {
		return Array.from({ length: t + 1 }, (n, r) => K1(e, r / t));
	}, n.copy = function() {
		return j3(t).domain(e);
	}, T4.apply(n, arguments);
}
function M3() {
	var e = 0, t = .5, n = 1, r = 1, i, a, o, s, c, l = P4, u, d = !1, f;
	function p(e) {
		return e == null || isNaN(e = +e) ? f : (e = .5 + ((e = +u(e)) - a) * (r * e < r * a ? s : c), l(d ? Math.max(0, Math.min(1, e)) : e));
	}
	p.domain = function(l) {
		return arguments.length ? ([e, t, n] = l, i = u(e = +e), a = u(t = +t), o = u(n = +n), s = i === a ? 0 : .5 / (a - i), c = a === o ? 0 : .5 / (o - a), r = a < i ? -1 : 1, p) : [
			e,
			t,
			n
		];
	}, p.clamp = function(e) {
		return arguments.length ? (d = !!e, p) : d;
	}, p.interpolator = function(e) {
		return arguments.length ? (l = e, p) : l;
	};
	function m(e) {
		return function(t) {
			var n, r, i;
			return arguments.length ? ([n, r, i] = t, l = Lv(e, [
				n,
				r,
				i
			]), p) : [
				l(0),
				l(.5),
				l(1)
			];
		};
	}
	return p.range = m(Av), p.rangeRound = m(jv), p.unknown = function(e) {
		return arguments.length ? (f = e, p) : f;
	}, function(l) {
		return u = l, i = l(e), a = l(t), o = l(n), s = i === a ? 0 : .5 / (a - i), c = a === o ? 0 : .5 / (o - a), r = a < i ? -1 : 1, p;
	};
}
function N3() {
	var e = U4(M3()(P4));
	return e.copy = function() {
		return T3(e, N3());
	}, T4.apply(e, arguments);
}
function P3() {
	var e = t3(M3()).domain([
		.1,
		1,
		10
	]);
	return e.copy = function() {
		return T3(e, P3()).base(e.base());
	}, T4.apply(e, arguments);
}
function F3() {
	var e = a3(M3());
	return e.copy = function() {
		return T3(e, F3()).constant(e.constant());
	}, T4.apply(e, arguments);
}
function I3() {
	var e = u3(M3());
	return e.copy = function() {
		return T3(e, I3()).exponent(e.exponent());
	}, T4.apply(e, arguments);
}
function L3() {
	return I3.apply(null, arguments).exponent(.5);
}
// node_modules/victory-vendor/es/d3-scale.js
var R3 = /* @__PURE__ */ r({
	scaleBand: () => O4,
	scaleDiverging: () => N3,
	scaleDivergingLog: () => P3,
	scaleDivergingPow: () => I3,
	scaleDivergingSqrt: () => L3,
	scaleDivergingSymlog: () => F3,
	scaleIdentity: () => G4,
	scaleImplicit: () => E4,
	scaleLinear: () => W4,
	scaleLog: () => n3,
	scaleOrdinal: () => D4,
	scalePoint: () => A4,
	scalePow: () => d3,
	scaleQuantile: () => g3,
	scaleQuantize: () => _3,
	scaleRadial: () => h3,
	scaleSequential: () => E3,
	scaleSequentialLog: () => D3,
	scaleSequentialPow: () => k3,
	scaleSequentialQuantile: () => j3,
	scaleSequentialSqrt: () => A3,
	scaleSequentialSymlog: () => O3,
	scaleSqrt: () => f3,
	scaleSymlog: () => o3,
	scaleThreshold: () => v3,
	scaleTime: () => S3,
	scaleUtc: () => C3,
	tickFormat: () => H4
});
// node_modules/recharts/es6/state/selectors/combiners/combineConfiguredScale.js
function z3(e) {
	var t = R3;
	if (e in t && typeof t[e] == "function") return t[e]();
	var n = `scale${$e(e)}`;
	if (n in t && typeof t[n] == "function") return t[n]();
}
function B3(e, t, n) {
	if (typeof e == "function") return e.copy().domain(t).range(n);
	if (e != null) {
		var r = z3(e);
		if (r != null) return r.domain(t).range(n), r;
	}
}
function V3(e, t, n, r) {
	if (n != null && r != null) return typeof e.scale == "function" ? B3(e.scale, n, r) : B3(t, n, r);
}
// node_modules/recharts/es6/state/selectors/combiners/combineRealScaleType.js
function H3(e) {
	return `scale${$e(e)}`;
}
function U3(e) {
	return H3(e) in R3;
}
var W3 = (e, t, n) => {
	if (e != null) {
		var r = e.scale, i = e.type;
		if (r === "auto") return i === "category" && n && (n.indexOf("LineChart") >= 0 || n.indexOf("AreaChart") >= 0 || n.indexOf("ComposedChart") >= 0 && !t) ? "point" : i === "category" ? "band" : "linear";
		if (typeof r == "string") return U3(r) ? r : "point";
	}
};
// node_modules/recharts/es6/util/scale/createCategoricalInverse.js
function G3(e, t) {
	for (var n = 0, r = e.length, i = e[0] < e[e.length - 1]; n < r;) {
		var a = Math.floor((n + r) / 2);
		(i ? e[a] < t : e[a] > t) ? n = a + 1 : r = a;
	}
	return n;
}
function K3(e, t) {
	if (e) {
		var n = t ?? e.domain(), r = (e.bandwidth?.call(e) ?? 0) / 2, i = n.map((t) => (e(t) ?? 0) + r), a = e.range();
		if (!(n.length === 0 || a.length < 2)) return (e) => {
			var t = G3(i, e);
			if (t <= 0) return n[0];
			if (t >= n.length) return n[n.length - 1];
			var r = i[t - 1] ?? 0, a = i[t] ?? 0;
			return Math.abs(e - r) <= Math.abs(e - a) ? n[t - 1] : n[t];
		};
	}
}
// node_modules/recharts/es6/state/selectors/combiners/combineInverseScaleFunction.js
function q3(e) {
	if (e != null) return "invert" in e && typeof e.invert == "function" ? e.invert.bind(e) : K3(e, void 0);
}
// node_modules/recharts/es6/state/selectors/axisSelectors.js
function J3(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Y3(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? J3(Object(n), !0).forEach(function(t) {
			X3(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : J3(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function X3(e, t, n) {
	return (t = Z3(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Z3(e) {
	var t = Q3(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Q3(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function $3(e, t) {
	return i6(e) || r6(e, t) || t6(e, t) || e6();
}
function e6() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function t6(e, t) {
	if (e) {
		if (typeof e == "string") return n6(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? n6(e, t) : void 0;
	}
}
function n6(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function r6(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function i6(e) {
	if (Array.isArray(e)) return e;
}
var a6 = [0, "auto"], o6 = {
	allowDataOverflow: !1,
	allowDecimals: !0,
	allowDuplicatedCategory: !0,
	angle: 0,
	dataKey: void 0,
	domain: void 0,
	height: 30,
	hide: !0,
	id: 0,
	includeHidden: !1,
	interval: "preserveEnd",
	minTickGap: 5,
	mirror: !1,
	name: void 0,
	orientation: "bottom",
	padding: {
		left: 0,
		right: 0
	},
	reversed: !1,
	scale: "auto",
	tick: !0,
	tickCount: 5,
	tickFormatter: void 0,
	ticks: void 0,
	type: "category",
	unit: void 0,
	niceTicks: "auto"
}, s6 = (e, t) => e.cartesianAxis.xAxis[t], c6 = (e, t) => s6(e, t) ?? o6, l6 = {
	allowDataOverflow: !1,
	allowDecimals: !0,
	allowDuplicatedCategory: !0,
	angle: 0,
	dataKey: void 0,
	domain: a6,
	hide: !0,
	id: 0,
	includeHidden: !1,
	interval: "preserveEnd",
	minTickGap: 5,
	mirror: !1,
	name: void 0,
	orientation: "left",
	padding: {
		top: 0,
		bottom: 0
	},
	reversed: !1,
	scale: "auto",
	tick: !0,
	tickCount: 5,
	tickFormatter: void 0,
	ticks: void 0,
	type: "number",
	unit: void 0,
	niceTicks: "auto",
	width: 60
}, u6 = (e, t) => e.cartesianAxis.yAxis[t], d6 = (e, t) => u6(e, t) ?? l6, f6 = {
	domain: [0, "auto"],
	includeHidden: !1,
	reversed: !1,
	allowDataOverflow: !1,
	allowDuplicatedCategory: !1,
	dataKey: void 0,
	id: 0,
	name: "",
	range: [64, 64],
	scale: "auto",
	type: "number",
	unit: ""
}, p6 = (e, t) => e.cartesianAxis.zAxis[t] ?? f6, m6 = (e, t, n) => {
	switch (t) {
		case "xAxis": return c6(e, n);
		case "yAxis": return d6(e, n);
		case "zAxis": return p6(e, n);
		case "angleAxis": return g_(e, n);
		case "radiusAxis": return __(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, h6 = (e, t, n) => {
	switch (t) {
		case "xAxis": return c6(e, n);
		case "yAxis": return d6(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, g6 = (e, t, n) => {
	switch (t) {
		case "xAxis": return c6(e, n);
		case "yAxis": return d6(e, n);
		case "angleAxis": return g_(e, n);
		case "radiusAxis": return __(e, n);
		default: throw Error(`Unexpected axis type: ${t}`);
	}
}, _6 = (e) => e.graphicalItems.cartesianItems.some((e) => e.type === "bar") || e.graphicalItems.polarItems.some((e) => e.type === "radialBar");
function v6(e, t) {
	return (n) => {
		switch (e) {
			case "xAxis": return "xAxisId" in n && n.xAxisId === t;
			case "yAxis": return "yAxisId" in n && n.yAxisId === t;
			case "zAxis": return "zAxisId" in n && n.zAxisId === t;
			case "angleAxis": return "angleAxisId" in n && n.angleAxisId === t;
			case "radiusAxis": return "radiusAxisId" in n && n.radiusAxisId === t;
			default: return !1;
		}
	};
}
var y6 = (e) => e.graphicalItems.cartesianItems, b6 = H([Y, D_], v6), x6 = (e, t, n) => e.filter(n).filter((e) => t?.includeHidden === !0 || !e.hide), S6 = H([
	y6,
	m6,
	b6
], x6, { memoizeOptions: { resultEqualityCheck: N_ } }), C6 = H([S6], (e) => e.filter(j_)), w6 = (e) => e.filter((e) => !("stackId" in e) || e.stackId === void 0), T6 = H([S6], w6), E6 = (e) => e.map((e) => e.data).filter(Boolean).flat(1), D6 = H([S6], (e) => e.some((e) => !e.data)), O6 = H([S6], E6, { memoizeOptions: { resultEqualityCheck: N_ } }), k6 = (e, t) => {
	var n = t.chartData, r = n === void 0 ? [] : n, i = t.dataStartIndex, a = t.dataEndIndex;
	return e.length > 0 ? e : r.slice(i, a + 1);
}, A6 = H([O6, ug], k6), j6 = (e, t, n, r, i) => {
	if (t1(r, i) && n.some((e) => e.dataKey != null)) {
		var a = new Set(n.map((e) => e.dataKey ?? t?.dataKey));
		return Array.from(a).flatMap((t) => e.map((e) => ({ value: K(e, t) })));
	}
	return t?.dataKey == null ? n.length > 0 ? n.map((e) => e.dataKey).flatMap((t) => e.map((e) => ({ value: K(e, t) }))) : e.map((e) => ({ value: e })) : e.map((e) => ({ value: K(e, t.dataKey) }));
}, M6 = (e, t, n, r, i, a, o, s) => {
	var c = r.chartData, l = c === void 0 ? [] : c, u = r.dataStartIndex, d = r.dataEndIndex, f = j6(e, t, n, o, s);
	return i && t?.dataKey != null && a.length > 0 ? [...l.slice(u, d + 1).map((e) => ({ value: K(e, t.dataKey) })).filter((e) => e.value != null), ...f] : f;
}, N6 = H([
	A6,
	m6,
	S6,
	ug,
	D6,
	O6,
	q,
	Y
], M6);
function P6(e) {
	if (qe(e) || e instanceof Date) {
		var t = Number(e);
		if (G(t)) return t;
	}
}
function F6(e) {
	if (Array.isArray(e)) {
		var t = [P6(e[0]), P6(e[1])];
		return xg(t) ? t : void 0;
	}
	var n = P6(e);
	if (n != null) return [n, n];
}
function I6(e) {
	return e.map(P6).filter(et);
}
function L6(e, t) {
	var n = P6(e), r = P6(t);
	return n == null && r == null ? 0 : n == null ? -1 : r == null ? 1 : n - r;
}
var R6 = H([N6], (e) => e?.map((e) => e.value).sort(L6));
function z6(e, t) {
	switch (e) {
		case "xAxis": return t.direction === "x";
		case "yAxis": return t.direction === "y";
		default: return !1;
	}
}
function B6(e, t, n) {
	if (!n || !n.length) return [];
	var r = P6(t);
	if (r == null && Array.isArray(t)) {
		var i = I6(t);
		i.length > 0 && (r = Math.max(...i));
	}
	return r == null ? [] : I6(n.flatMap((t) => {
		var n = K(e, t.dataKey), i, a;
		if (Array.isArray(n)) {
			var o = $3(n, 2);
			i = o[0], a = o[1];
		} else i = a = n;
		var s = P6(i), c = P6(a);
		if (s != null && c != null) return [r - s, r + c];
	}));
}
var V6 = (e) => g6(e, F_(e), o1(e)), H6 = H([V6], (e) => e?.dataKey), U6 = H([
	C6,
	ug,
	V6
], k_), W6 = (e, t, n, r) => {
	var i = t.reduce((e, t) => {
		if (t.stackId == null) return e;
		var n = e[t.stackId];
		return n ??= [], n.push(t), e[t.stackId] = n, e;
	}, {});
	return Object.fromEntries(Object.entries(i).map((t) => {
		var i = $3(t, 2), a = i[0], o = i[1], s = r ? [...o].reverse() : o;
		return [a, {
			stackedData: cu(e, s.map(O_), n),
			graphicalItems: s
		}];
	}));
}, G6 = H([
	U6,
	C6,
	Zg,
	Qg
], W6), K6 = (e) => e.errorBars;
function q6(e, t, n, r, i) {
	var a = n.chartData, o = n.dataStartIndex, s = n.dataEndIndex, c = $3(e ?? [1e400, -1e400], 2), l = c[0], u = c[1];
	return Object.values(t ?? {}).forEach((e) => {
		var t = e.stackedData;
		e.graphicalItems.forEach((e, n) => {
			var c, d = r[e.id]?.filter((e) => z6(i, e));
			d != null && d.length && ((c = e.data) != null && c.length ? e.data : a?.slice(o, s + 1))?.forEach((e, r) => {
				B6(e, t[n]?.[r + o]?.[1], d).forEach((e) => {
					l = Math.min(l, e), u = Math.max(u, e);
				});
			});
		});
	}), G(l) && G(u) ? [l, u] : void 0;
}
var J6 = (e, t, n, r, i) => {
	if (r == null && n !== "zAxis") {
		var a = $3(Eg(t), 2);
		return q6(gu(e, a[0], a[1]), e, t, i, n);
	}
}, Y6 = H([m6], (e) => e.allowDataOverflow), X6 = (e) => {
	if (e == null || !("domain" in e)) return a6;
	if (e.domain != null) return e.domain;
	if ("ticks" in e && e.ticks != null) {
		if (e.type === "number") {
			var t = I6(e.ticks);
			return [Math.min(...t), Math.max(...t)];
		}
		if (e.type === "category") return e.ticks.map(String);
	}
	return e?.domain ?? a6;
}, Z6 = H([m6], X6), Q6 = H([Z6, Y6], Cg), $6 = H([
	G6,
	cg,
	Y,
	Q6,
	K6
], J6, { memoizeOptions: { resultEqualityCheck: M_ } }), eb = (e, t, n) => e.flatMap((e) => t[e.id]).filter(Boolean).filter((e) => z6(n, e)), tb = function() {
	var e = [...arguments].filter(Boolean);
	if (e.length !== 0) {
		var t = e.flat();
		return [Math.min(...t), Math.max(...t)];
	}
}, nb = (e, t, n, r, i, a, o) => {
	var s, c;
	if (n.length > 0 && n.forEach((e) => {
		var n = e.data ?? a ?? [], l = n1(e.dataKey, t.dataKey, o, i), u = r[e.id]?.filter((e) => z6(i, e));
		n.forEach((e) => {
			var t = K(e, l), n = B6(e, t, u);
			if (n.length >= 2) {
				var r = Math.min(...n), i = Math.max(...n);
				(s == null || r < s) && (s = r), (c == null || i > c) && (c = i);
			}
			var a = F6(t);
			a != null && (s = s == null ? a[0] : Math.min(s, a[0]), c = c == null ? a[1] : Math.max(c, a[1]));
		});
	}), t?.dataKey != null && n.length === 0 && e.forEach((e) => {
		var n = F6(K(e, t.dataKey));
		n != null && (s = s == null ? n[0] : Math.min(s, n[0]), c = c == null ? n[1] : Math.max(c, n[1]));
	}), G(s) && G(c)) return [s, c];
}, rb = H([
	A6,
	m6,
	T6,
	K6,
	Y,
	fg,
	q
], nb, { memoizeOptions: { resultEqualityCheck: M_ } });
function ib(e) {
	var t = e.value;
	if (qe(t) || t instanceof Date) return t;
}
var ab = (e, t, n) => {
	var r = e.map(ib).filter((e) => e != null);
	return n && (t.dataKey == null || t.allowDuplicatedCategory && Ze(r)) ? sg(0, e.length) : t.allowDuplicatedCategory ? r : Array.from(new Set(r));
}, ob = (e) => e.referenceElements.dots, sb = (e, t, n) => e.filter((e) => e.ifOverflow === "extendDomain").filter((e) => t === "xAxis" ? e.xAxisId === n : e.yAxisId === n), cb = H([
	ob,
	Y,
	D_
], sb), lb = (e) => e.referenceElements.areas, ub = H([
	lb,
	Y,
	D_
], sb), db = (e) => e.referenceElements.lines, fb = H([
	db,
	Y,
	D_
], sb), pb = (e, t) => {
	if (e != null) {
		var n = I6(e.map((e) => t === "xAxis" ? e.x : e.y));
		if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
	}
}, mb = H(cb, Y, pb), hb = (e, t) => {
	if (e != null) {
		var n = I6(e.flatMap((e) => [t === "xAxis" ? e.x1 : e.y1, t === "xAxis" ? e.x2 : e.y2]));
		if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
	}
}, gb = H([ub, Y], hb);
function _b(e) {
	if (e.x != null) return I6([e.x]);
	var t = e.segment?.map((e) => e.x);
	return t == null || t.length === 0 ? [] : I6(t);
}
function vb(e) {
	if (e.y != null) return I6([e.y]);
	var t = e.segment?.map((e) => e.y);
	return t == null || t.length === 0 ? [] : I6(t);
}
var yb = (e, t) => {
	if (e != null) {
		var n = e.flatMap((e) => t === "xAxis" ? _b(e) : vb(e));
		if (n.length !== 0) return [Math.min(...n), Math.max(...n)];
	}
}, bb = H(mb, H([fb, Y], yb), gb, (e, t, n) => tb(e, n, t)), xb = (e, t, n, r, i, a, o, s, c) => {
	if (n != null) return n;
	var l = o === "vertical" && s === "xAxis" || o === "horizontal" && s === "yAxis" || o === "radial" && s === "angleAxis" || o === "centric" && s === "radiusAxis" ? tb(r, a, i) : tb(a, i), u = wg(t, l, e.allowDataOverflow);
	return u == null && e.allowDataOverflow && l == null && c != null ? c : u;
}, Sb = H([
	m6,
	Z6,
	Q6,
	$6,
	rb,
	bb,
	q,
	Y,
	H([m6], (e) => {
		if (e != null && e.type === "number" && "ticks" in e && e.ticks != null) {
			var t = I6(e.ticks);
			if (t.length !== 0) return [Math.min(...t), Math.max(...t)];
		}
	}, { memoizeOptions: { resultEqualityCheck: M_ } })
], xb, { memoizeOptions: { resultEqualityCheck: M_ } }), Cb = [0, 1], wb = (e, t, n, r, i, a, o) => {
	if (e != null && n != null && n.length !== 0 || o !== void 0) {
		var s = e.dataKey, c = e.type, l = ru(t, a);
		return l && s == null ? sg(0, n?.length ?? 0) : c === "category" ? ab(r, e, l) : i === "expand" && !l ? Cb : o;
	}
}, Tb = (e, t, n) => t.some((e) => n(e) && j_(e)) ? e : "none", Eb = H([
	m6,
	q,
	A6,
	N6,
	H([
		Zg,
		y6,
		b6
	], Tb),
	Y,
	Sb
], wb), Db = H([
	m6,
	_6,
	$g
], W3), Ob = (e, t, n) => {
	var r = t.niceTicks;
	if (r !== "none") {
		var i = X6(t), a = Array.isArray(i) && (i[0] === "auto" || i[1] === "auto");
		if ((r === "snap125" || r === "adaptive") && t != null && t.tickCount && xg(e)) {
			if (a) return Gg(e, t.tickCount, t.allowDecimals, r);
			if (t.type === "number") return Kg(e, t.tickCount, t.allowDecimals, r);
		}
		if (r === "auto" && n === "linear" && t != null && t.tickCount) {
			if (a && xg(e)) return Gg(e, t.tickCount, t.allowDecimals, "adaptive");
			if (t.type === "number" && xg(e)) return Kg(e, t.tickCount, t.allowDecimals, "adaptive");
		}
	}
}, kb = H([
	Eb,
	g6,
	Db
], Ob), Ab = (e, t, n, r) => {
	if (r !== "angleAxis" && e?.type === "number" && xg(t) && Array.isArray(n) && n.length > 0) {
		var i = t[0], a = n[0] ?? 0, o = t[1], s = n[n.length - 1] ?? 0;
		return [Math.min(i, a), Math.max(o, s)];
	}
	return t;
}, jb = H([
	m6,
	Eb,
	kb,
	Y
], Ab), Mb = H(H(N6, m6, (e, t) => {
	if (t && t.type === "number") {
		var n = 1e400, r = Array.from(I6(e.map((e) => e.value))).sort((e, t) => e - t), i = r[0], a = r[r.length - 1];
		if (i == null || a == null) return 1e400;
		var o = a - i;
		if (o === 0) return 1e400;
		for (var s = 0; s < r.length - 1; s++) {
			var c = r[s], l = r[s + 1];
			if (c != null && l != null) {
				var u = l - c;
				n = Math.min(n, u);
			}
		}
		return n / o;
	}
}), q, Yg, Vu, (e, t, n, r, i) => i, (e, t, n, r, i) => {
	if (!G(e)) return 0;
	var a = t === "vertical" ? r.height : r.width;
	if (i === "gap") return e * a / 2;
	if (i === "no-gap") {
		var o = Xe(n, e * a), s = e * a / 2;
		return s - o - (s - o) / a * o;
	}
	return 0;
}), Nb = (e, t, n) => {
	var r = c6(e, t);
	return r == null || typeof r.padding != "string" ? 0 : Mb(e, "xAxis", t, n, r.padding);
}, Pb = (e, t, n) => {
	var r = d6(e, t);
	return r == null || typeof r.padding != "string" ? 0 : Mb(e, "yAxis", t, n, r.padding);
}, Fb = H(c6, Nb, (e, t) => {
	if (e == null) return {
		left: 0,
		right: 0
	};
	var n = e.padding;
	return typeof n == "string" ? {
		left: t,
		right: t
	} : {
		left: (n.left ?? 0) + t,
		right: (n.right ?? 0) + t
	};
}), Ib = H(d6, Pb, (e, t) => {
	if (e == null) return {
		top: 0,
		bottom: 0
	};
	var n = e.padding;
	return typeof n == "string" ? {
		top: t,
		bottom: t
	} : {
		top: (n.top ?? 0) + t,
		bottom: (n.bottom ?? 0) + t
	};
}), Lb = H([
	Vu,
	Fb,
	qu,
	Ku,
	(e, t, n) => n
], (e, t, n, r, i) => {
	var a = r.padding;
	return i ? [a.left, n.width - a.right] : [e.left + t.left, e.left + e.width - t.right];
}), Rb = H([
	Vu,
	q,
	Ib,
	qu,
	Ku,
	(e, t, n) => n
], (e, t, n, r, i, a) => {
	var o = i.padding;
	return a ? [r.height - o.bottom, o.top] : t === "horizontal" ? [e.top + e.height - n.bottom, e.top + n.top] : [e.top + n.top, e.top + e.height - n.bottom];
}), zb = (e, t, n, r) => {
	switch (t) {
		case "xAxis": return Lb(e, n, r);
		case "yAxis": return Rb(e, n, r);
		case "zAxis": return p6(e, n)?.range;
		case "angleAxis": return S_(e);
		case "radiusAxis": return w_(e, n);
		default: return;
	}
}, Bb = H([m6, zb], s_), Vb = H([Db, jb], C1), Hb = (e, t) => t === "xAxis" ? e.zoom.x : t === "yAxis" ? e.zoom.y : m1, Ub = H([
	m6,
	Db,
	Vb,
	H([
		Bb,
		Hb,
		(e, t, n, r) => r
	], (e, t, n) => e == null || n || y1(t) ? e : S1(e, t))
], V3), Wb = (e, t, n, r) => {
	if (n != null && n.dataKey != null) {
		var i = n.type, a = n.scale;
		if (ru(e, r) && (i === "number" || a !== "auto")) return t.map((e) => e.value);
	}
}, Gb = H([
	q,
	N6,
	g6,
	Y
], Wb), Kb = H([Ub], s1);
H([Ub], q3), H([Ub, R6], K3), H([
	S6,
	K6,
	Y
], eb);
function qb(e, t) {
	return e.id < t.id ? -1 : +(e.id > t.id);
}
var Jb = (e, t) => t, Yb = (e, t, n) => n, Xb = H(Du, Jb, Yb, (e, t, n) => e.filter((e) => e.orientation === t).filter((e) => e.mirror === n).sort(qb)), Zb = H(Ou, Jb, Yb, (e, t, n) => e.filter((e) => e.orientation === t).filter((e) => e.mirror === n).sort(qb)), Qb = (e, t) => {
	var n = typeof t.height == "number" ? t.height : 30;
	return {
		width: e.width,
		height: n
	};
}, $b = (e, t) => ({
	width: typeof t.width == "number" ? t.width : 60,
	height: e.height
}), e8 = H(Vu, c6, Qb), t8 = (e, t, n) => {
	switch (t) {
		case "top": return e.top;
		case "bottom": return n - e.bottom;
		default: return 0;
	}
}, n8 = (e, t, n) => {
	switch (t) {
		case "left": return e.left;
		case "right": return n - e.right;
		default: return 0;
	}
}, r8 = H(Tu, Vu, Xb, Jb, Yb, (e, t, n, r, i) => {
	var a = {}, o;
	return n.forEach((n) => {
		var s = Qb(t, n);
		o ??= t8(t, r, e);
		var c = r === "top" && !i || r === "bottom" && i;
		a[n.id] = o - Number(c) * s.height, o += (c ? -1 : 1) * s.height;
	}), a;
}), i8 = H(wu, Vu, Zb, Jb, Yb, (e, t, n, r, i) => {
	var a = {}, o;
	return n.forEach((n) => {
		var s = $b(t, n);
		o ??= n8(t, r, e);
		var c = r === "left" && !i || r === "right" && i;
		a[n.id] = o - Number(c) * s.width, o += (c ? -1 : 1) * s.width;
	}), a;
}), a8 = H([
	Vu,
	c6,
	(e, t) => {
		var n = c6(e, t);
		if (n != null) return r8(e, n.orientation, n.mirror);
	},
	(e, t) => t
], (e, t, n, r) => {
	if (t != null) {
		var i = n?.[r];
		return i == null ? {
			x: e.left,
			y: 0
		} : {
			x: e.left,
			y: i
		};
	}
}), o8 = H([
	Vu,
	d6,
	(e, t) => {
		var n = d6(e, t);
		if (n != null) return i8(e, n.orientation, n.mirror);
	},
	(e, t) => t
], (e, t, n, r) => {
	if (t != null) {
		var i = n?.[r];
		return i == null ? {
			x: 0,
			y: e.top
		} : {
			x: i,
			y: e.top
		};
	}
}), s8 = H(Vu, d6, (e, t) => ({
	width: typeof t.width == "number" ? t.width : 60,
	height: e.height
})), c8 = (e, t, n) => {
	switch (t) {
		case "xAxis": return e8(e, n).width;
		case "yAxis": return s8(e, n).height;
		default: return;
	}
}, l8 = (e, t, n, r) => {
	if (n != null) {
		var i = n.allowDuplicatedCategory, a = n.type, o = n.dataKey, s = ru(e, r), c = t.map((e) => e.value), l = c.filter((e) => e != null);
		if (o && s && a === "category" && i && Ze(l)) return c;
	}
}, u8 = H([
	q,
	N6,
	m6,
	Y
], l8), d8 = H([
	q,
	h6,
	Db,
	Kb,
	u8,
	Gb,
	zb,
	kb,
	Y
], (e, t, n, r, i, a, o, s, c) => {
	if (t != null) {
		var l = ru(e, c);
		return {
			angle: t.angle,
			interval: t.interval,
			minTickGap: t.minTickGap,
			orientation: t.orientation,
			tick: t.tick,
			tickCount: t.tickCount,
			tickFormatter: t.tickFormatter,
			ticks: t.ticks,
			type: t.type,
			unit: t.unit,
			axisType: c,
			categoricalDomain: a,
			duplicateDomain: i,
			isCategorical: l,
			niceTicks: s,
			range: o,
			realScaleType: n,
			scale: r
		};
	}
}), f8 = (e, t, n, r, i, a, o, s, c) => {
	if (t != null && r != null) {
		var l = ru(e, c), u = t.type, d = t.ticks, f = t.tickCount, p = n === "scaleBand" && typeof r.bandwidth == "function" ? r.bandwidth() / 2 : 2, m = u === "category" && r.bandwidth ? r.bandwidth() / p : 0;
		c === "angleAxis" && a != null && a.length >= 2 && (m = a[0] > a[1] ? 2 * m : 0);
		var h = d || i;
		return h ? h.map((e, t) => {
			var n = o ? o.indexOf(e) : e, i = r.map(n);
			return G(i) ? {
				index: t,
				coordinate: i + m,
				value: e,
				offset: m
			} : null;
		}).filter(et) : l && s ? s.map((e, t) => {
			var n = r.map(e);
			return G(n) ? {
				coordinate: n + m,
				value: e,
				index: t,
				offset: m
			} : null;
		}).filter(et) : r.ticks ? r.ticks(f).map((e, t) => {
			var n = r.map(e);
			return G(n) ? {
				coordinate: n + m,
				value: e,
				index: t,
				offset: m
			} : null;
		}).filter(et) : r.domain().map((e, t) => {
			var n = r.map(e);
			return G(n) ? {
				coordinate: n + m,
				value: o ? o[e] : e,
				index: t,
				offset: m
			} : null;
		}).filter(et);
	}
}, p8 = H([
	H([
		q,
		g6,
		Db,
		Kb,
		kb,
		zb,
		u8,
		Gb,
		Y
	], f8),
	zb,
	Hb
], (e, t, n) => {
	if (e == null || t == null || y1(n)) return e;
	var r = Math.min(t[0], t[1]) - .5, i = Math.max(t[0], t[1]) + .5;
	return e.filter((e) => e.coordinate >= r && e.coordinate <= i);
}), m8 = (e, t, n, r, i, a, o) => {
	if (t != null && n != null && r != null && r[0] !== r[1]) {
		var s = ru(e, o), c = t.tickCount, l = 0;
		return l = o === "angleAxis" && r?.length >= 2 ? We(r[0] - r[1]) * 2 * l : l, s && a ? a.map((e, t) => {
			var r = n.map(e);
			return G(r) ? {
				coordinate: r + l,
				value: e,
				index: t,
				offset: l
			} : null;
		}).filter(et) : n.ticks ? n.ticks(c).map((e, t) => {
			var r = n.map(e);
			return G(r) ? {
				coordinate: r + l,
				value: e,
				index: t,
				offset: l
			} : null;
		}).filter(et) : n.domain().map((e, t) => {
			var r = n.map(e);
			return G(r) ? {
				coordinate: r + l,
				value: i ? i[e] : e,
				index: t,
				offset: l
			} : null;
		}).filter(et);
	}
}, h8 = H([
	q,
	g6,
	Kb,
	zb,
	u8,
	Gb,
	Y
], m8), g8 = H(m6, Kb, (e, t) => {
	if (e != null && t != null) return Y3(Y3({}, e), {}, { scale: t });
});
H((e, t, n) => p6(e, n), H([H([
	m6,
	Db,
	Eb,
	Bb
], V3)], s1), (e, t) => {
	if (e != null && t != null) return Y3(Y3({}, e), {}, { scale: t });
});
var _8 = H([
	q,
	Du,
	Ou
], (e, t, n) => {
	switch (e) {
		case "horizontal": return t.some((e) => e.reversed) ? "right-to-left" : "left-to-right";
		case "vertical": return n.some((e) => e.reversed) ? "bottom-to-top" : "top-to-bottom";
		case "centric":
		case "radial": return "left-to-right";
		default: return;
	}
});
H([(e, t, n) => e.renderedTicks[t]?.[n]], (e) => {
	if (e && e.length !== 0) return (t) => {
		var n = 1e400, r = e[0];
		for (var i of e) {
			var a = Math.abs(i.coordinate - t);
			a < n && (n = a, r = i);
		}
		return r?.value;
	};
});
// node_modules/recharts/es6/state/selectors/selectTooltipEventType.js
var v8 = (e) => e.options.defaultTooltipEventType, y8 = (e) => e.options.validateTooltipEventTypes;
function b8(e, t, n) {
	if (e == null) return t;
	var r = e ? "axis" : "item";
	return n == null ? t : n.includes(r) ? r : t;
}
function x8(e, t) {
	return b8(t, v8(e), y8(e));
}
function S8(e) {
	return V((t) => x8(t, e));
}
// node_modules/recharts/es6/state/selectors/combiners/combineActiveLabel.js
var C8 = (e, t) => {
	var n, r = Number(t);
	if (!(Ge(r) || t == null)) return r >= 0 ? e == null || (n = e[r]) == null ? void 0 : n.value : void 0;
}, w8 = (e) => e.tooltip.settings, T8 = {
	active: !1,
	index: null,
	dataKey: void 0,
	graphicalItemId: void 0,
	coordinate: void 0
}, E8 = Gc({
	name: "tooltip",
	initialState: {
		itemInteraction: {
			click: T8,
			hover: T8
		},
		axisInteraction: {
			click: T8,
			hover: T8
		},
		keyboardInteraction: T8,
		syncInteraction: {
			active: !1,
			index: null,
			dataKey: void 0,
			label: void 0,
			coordinate: void 0,
			sourceViewBox: void 0,
			graphicalItemId: void 0
		},
		tooltipItemPayloads: [],
		settings: {
			shared: void 0,
			trigger: "hover",
			axisId: 0,
			active: !1,
			defaultIndex: void 0
		}
	},
	reducers: {
		addTooltipEntrySettings: {
			reducer(e, t) {
				e.tooltipItemPayloads.push(U(t.payload));
			},
			prepare: W()
		},
		replaceTooltipEntrySettings: {
			reducer(e, t) {
				var n = t.payload, r = n.prev, i = n.next, a = _c(e).tooltipItemPayloads.indexOf(U(r));
				a > -1 && (e.tooltipItemPayloads[a] = U(i));
			},
			prepare: W()
		},
		removeTooltipEntrySettings: {
			reducer(e, t) {
				var n = _c(e).tooltipItemPayloads.indexOf(U(t.payload));
				n > -1 && e.tooltipItemPayloads.splice(n, 1);
			},
			prepare: W()
		},
		setTooltipSettingsState(e, t) {
			e.settings = t.payload;
		},
		setActiveMouseOverItemIndex(e, t) {
			e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.keyboardInteraction.active = !1, e.itemInteraction.hover.active = !0, e.itemInteraction.hover.index = t.payload.activeIndex, e.itemInteraction.hover.dataKey = t.payload.activeDataKey, e.itemInteraction.hover.graphicalItemId = t.payload.activeGraphicalItemId, e.itemInteraction.hover.coordinate = t.payload.activeCoordinate;
		},
		mouseLeaveChart(e) {
			e.itemInteraction.hover.active = !1, e.axisInteraction.hover.active = !1;
		},
		mouseLeaveItem(e) {
			e.itemInteraction.hover.active = !1;
		},
		setActiveClickItemIndex(e, t) {
			e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.itemInteraction.click.active = !0, e.keyboardInteraction.active = !1, e.itemInteraction.click.index = t.payload.activeIndex, e.itemInteraction.click.dataKey = t.payload.activeDataKey, e.itemInteraction.click.graphicalItemId = t.payload.activeGraphicalItemId, e.itemInteraction.click.coordinate = t.payload.activeCoordinate;
		},
		setMouseOverAxisIndex(e, t) {
			e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.axisInteraction.hover.active = !0, e.keyboardInteraction.active = !1, e.axisInteraction.hover.index = t.payload.activeIndex, e.axisInteraction.hover.dataKey = t.payload.activeDataKey, e.axisInteraction.hover.coordinate = t.payload.activeCoordinate;
		},
		setMouseClickAxisIndex(e, t) {
			e.syncInteraction.active = !1, e.syncInteraction.sourceViewBox = void 0, e.keyboardInteraction.active = !1, e.axisInteraction.click.active = !0, e.axisInteraction.click.index = t.payload.activeIndex, e.axisInteraction.click.dataKey = t.payload.activeDataKey, e.axisInteraction.click.coordinate = t.payload.activeCoordinate;
		},
		setSyncInteraction(e, t) {
			e.syncInteraction = t.payload;
		},
		setKeyboardInteraction(e, t) {
			e.keyboardInteraction.active = t.payload.active, e.keyboardInteraction.index = t.payload.activeIndex, e.keyboardInteraction.coordinate = t.payload.activeCoordinate;
		}
	}
}), D8 = E8.actions, O8 = D8.addTooltipEntrySettings, k8 = D8.replaceTooltipEntrySettings, A8 = D8.removeTooltipEntrySettings, j8 = D8.setTooltipSettingsState, M8 = D8.setActiveMouseOverItemIndex, N8 = D8.mouseLeaveItem, P8 = D8.mouseLeaveChart, F8 = D8.setActiveClickItemIndex, I8 = D8.setMouseOverAxisIndex, L8 = D8.setMouseClickAxisIndex, R8 = D8.setSyncInteraction, z8 = D8.setKeyboardInteraction, B8 = E8.reducer;
// node_modules/recharts/es6/state/selectors/combiners/combineTooltipInteractionState.js
function V8(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function H8(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? V8(Object(n), !0).forEach(function(t) {
			U8(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : V8(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function U8(e, t, n) {
	return (t = W8(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function W8(e) {
	var t = G8(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function G8(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function K8(e, t, n) {
	return t === "axis" ? n === "click" ? e.axisInteraction.click : e.axisInteraction.hover : n === "click" ? e.itemInteraction.click : e.itemInteraction.hover;
}
function q8(e) {
	return e.index != null;
}
var J8 = (e, t, n, r) => {
	if (t == null) return T8;
	var i = K8(e, t, n);
	if (i == null) return T8;
	if (i.active) return i;
	if (e.keyboardInteraction.active) return e.keyboardInteraction;
	if (e.syncInteraction.active && e.syncInteraction.index != null) return e.syncInteraction;
	var a = e.settings.active === !0;
	if (q8(i)) {
		if (a) return H8(H8({}, i), {}, { active: !0 });
	} else if (r != null) return {
		active: !0,
		coordinate: void 0,
		dataKey: void 0,
		index: r,
		graphicalItemId: void 0
	};
	return H8(H8({}, T8), {}, { coordinate: i.coordinate });
};
// node_modules/recharts/es6/state/selectors/combiners/combineActiveTooltipIndex.js
function Y8(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : void 0;
	if (e instanceof Date) {
		var t = e.valueOf();
		return Number.isFinite(t) ? t : void 0;
	}
	var n = Number(e);
	return Number.isFinite(n) ? n : void 0;
}
function X8(e, t) {
	var n = Y8(e), r = t[0], i = t[1];
	return n !== void 0 && n >= Math.min(r, i) && n <= Math.max(r, i);
}
function Z8(e, t, n) {
	if (n == null || t == null) return !0;
	var r = K(e, t);
	return r == null || !xg(n) || X8(r, n);
}
var Q8 = (e, t, n, r) => {
	var i = e?.index;
	if (i == null) return null;
	var a = Number(i);
	if (!G(a)) return i;
	var o = 0, s = 1e400;
	t.length > 0 && (s = t.length - 1);
	var c = Math.max(o, Math.min(a, s)), l = t[c];
	return l == null || Z8(l, n, r) ? String(c) : null;
};
// node_modules/recharts/es6/state/selectors/combiners/combineCoordinateForDefaultIndex.js
function $8(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ex(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? $8(Object(n), !0).forEach(function(t) {
			tx(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $8(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function tx(e, t, n) {
	return (t = nx(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function nx(e) {
	var t = rx(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function rx(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var ix = (e, t, n, r, i, a, o, s) => {
	if (a != null) {
		var c = o[0]?.getPosition(a);
		if (c != null) return c;
		var l = i?.[Number(a)];
		if (l) switch (n) {
			case "horizontal": return {
				x: l.coordinate,
				y: (r.top + t) / 2
			};
			case "radial":
				if (s) {
					var u = s.cx, d = s.cy, f = s.innerRadius, p = s.outerRadius, m = s.startAngle, h = s.endAngle, g = l.coordinate, _ = (m + h) / 2;
					return ex(ex({}, Ph(u, d, p, _)), {}, {
						cx: u,
						cy: d,
						radius: g,
						angle: _,
						startAngle: m,
						endAngle: h,
						innerRadius: f,
						outerRadius: p,
						clockWise: !1
					});
				}
				return {
					x: (r.left + e) / 2,
					y: l.coordinate
				};
			case "centric":
				if (s == null) return;
				var v = s.cx, y = s.cy, b = s.outerRadius, x = l.coordinate;
				return ex(ex(ex({}, s), Ph(v, y, b, x)), {}, {
					angle: x,
					radius: b
				});
			default: return {
				x: (r.left + e) / 2,
				y: l.coordinate
			};
		}
	}
}, ax = (e) => !y1(e.zoom.x) || !y1(e.zoom.y), ox = (e, t, n, r) => {
	if (t === "axis") return e.tooltipItemPayloads;
	if (e.tooltipItemPayloads.length === 0) return [];
	var i = n === "hover" ? e.itemInteraction.hover.graphicalItemId : e.itemInteraction.click.graphicalItemId;
	if (e.syncInteraction.active && i == null) return e.tooltipItemPayloads;
	if (i == null && (r != null || e.keyboardInteraction.active)) {
		var a = e.tooltipItemPayloads[0];
		return a == null ? [] : [a];
	}
	return e.tooltipItemPayloads.filter((e) => e.settings?.graphicalItemId === i);
}, sx = (e) => e.options.tooltipPayloadSearcher, cx = (e) => e.tooltip;
// node_modules/recharts/es6/state/selectors/combiners/combineTooltipPayload.js
function lx(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ux(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? lx(Object(n), !0).forEach(function(t) {
			dx(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : lx(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function dx(e, t, n) {
	return (t = fx(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function fx(e) {
	var t = px(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function px(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function mx(e, t) {
	return yx(e) || vx(e, t) || gx(e, t) || hx();
}
function hx() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function gx(e, t) {
	if (e) {
		if (typeof e == "string") return _x(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? _x(e, t) : void 0;
	}
}
function _x(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function vx(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function yx(e) {
	if (Array.isArray(e)) return e;
}
function bx(e) {
	if (typeof e == "string" || typeof e == "number") return e;
}
function xx(e) {
	if (typeof e == "string" || typeof e == "number" || typeof e == "boolean") return e;
}
function Sx(e) {
	if (typeof e == "string" || typeof e == "number") return e;
	if (typeof e == "function") return (t) => e(t);
}
function Cx(e) {
	if (typeof e == "string") return e;
}
function wx(e) {
	if (typeof e == "object" && e) return {
		name: "name" in e ? bx(e.name) : void 0,
		unit: "unit" in e ? xx(e.unit) : void 0,
		dataKey: "dataKey" in e ? Sx(e.dataKey) : void 0,
		payload: "payload" in e ? e.payload : void 0,
		color: "color" in e ? Cx(e.color) : void 0,
		fill: kr(e).color,
		stroke: "stroke" in e ? Cx(e.stroke) : void 0
	};
}
function Tx(e, t) {
	return e ?? t;
}
var Ex = (e, t, n, r, i, a, o) => {
	if (t != null && a != null) {
		var s = n.chartData, c = n.computedData, l = mx(Eg(n), 2), u = l[0], d = l[1], f = s == null ? void 0 : Bl(s, u, d);
		return e.reduce((e, n) => {
			var s = n.dataDefinedOnItem, l = n.settings, u = n.getEntryColor, d = Tx(s, f), p = l?.dataKey ?? r, m = l?.nameKey, h = r && Array.isArray(d) && !Array.isArray(d[0]) && o === "axis" ? Qe([a(d, t, c, m)], r, i) ?? Qe(d, r, i) : a(d, t, c, m);
			if (Array.isArray(h)) h.forEach((t) => {
				var n = wx(t), r = n?.name, i = n?.dataKey, a = n?.payload, o = ux(ux({}, l), {}, {
					name: r,
					unit: n?.unit,
					color: n?.color ?? l.color,
					fill: n?.fill ?? l.fill,
					stroke: n?.stroke ?? l.stroke
				});
				e.push(bu({
					tooltipEntrySettings: o,
					dataKey: i,
					payload: a,
					value: K(a, i),
					name: r == null ? void 0 : String(r)
				}));
			});
			else {
				var g = l.ignoreDataEntryColors ? void 0 : wx(h), _ = u == null ? g?.color ?? g?.fill ?? g?.stroke : u(h), v = ux(ux({}, l), {}, {
					color: _ ?? l.color,
					fill: g?.fill ?? l.fill,
					stroke: g?.stroke ?? l.stroke
				});
				e.push(bu({
					tooltipEntrySettings: v,
					dataKey: p,
					payload: h,
					value: K(h, p),
					name: K(h, m) ?? l?.name
				}));
			}
			return e;
		}, []);
	}
}, Dx = {
	FunnelChart: "independent",
	PieChart: "uniform",
	RadarChart: "uniform",
	RadialBarChart: "uniform",
	Sankey: "independent",
	Sunburst: "uniform",
	Treemap: "independent"
};
function Ox(e) {
	return (e.startRatio + e.endRatio) / 2;
}
function kx(e, t) {
	var n = Math.max(Math.min(t, 1), 0);
	if (!Number.isFinite(n) || n <= 0) return x1(e);
	var r = Ox(e);
	return x1({
		startRatio: r - n / 2,
		endRatio: r + n / 2
	});
}
function Ax(e) {
	var t = v1(e.x), n = v1(e.y), r = Math.min(t, n);
	return !Number.isFinite(r) || r >= 1 ? {
		x: m1,
		y: m1
	} : {
		x: kx(e.x, r),
		y: kx(e.y, r)
	};
}
function jx(e, t) {
	var n = e == null ? void 0 : Dx[e];
	if (n != null) return n === "uniform" ? Ax(t) : t;
}
function Mx(e, t) {
	if (e.width <= 0 || e.height <= 0 || y1(t.x) && y1(t.y)) return null;
	var n = 1 / v1(t.x), r = 1 / v1(t.y), i = -e.x - t.x.startRatio * e.width, a = -e.y - t.y.startRatio * e.height;
	return `translate(${e.x} ${e.y}) scale(${n} ${r}) translate(${i} ${a})`;
}
function Nx(e, t, n) {
	if (e != null) {
		if (Mx(t, n) == null) return e;
		var r = 1 / v1(n.x), i = 1 / v1(n.y);
		return {
			x: t.x + (e.x - t.x - n.x.startRatio * t.width) * r,
			y: t.y + (e.y - t.y - n.y.startRatio * t.height) * i
		};
	}
}
function Px(e, t, n, r) {
	var i = jx(n, r);
	return i == null ? e : Nx(e, t, i);
}
// node_modules/recharts/es6/state/selectors/tooltipSelectors.js
var Fx = H([
	V6,
	_6,
	$g
], W3), Ix = H([
	e1,
	V6,
	H([F_, o1], v6)
], x6, { memoizeOptions: { resultEqualityCheck: N_ } }), Lx = H([Ix], (e) => e.filter(j_)), Rx = H([Ix], E6, { memoizeOptions: { resultEqualityCheck: N_ } }), zx = H([Ix], (e) => e.some((e) => !e.data)), Bx = H([Rx, cg], k6), Vx = H([
	Lx,
	cg,
	V6
], k_), Hx = H([
	Bx,
	V6,
	Ix,
	cg,
	zx,
	Rx,
	q,
	F_
], M6), Ux = H([V6], X6), Wx = H([Ux, H([V6], (e) => e.allowDataOverflow)], Cg), Gx = H([
	H([
		Vx,
		H([Ix], (e) => e.filter(j_)),
		Zg,
		Qg
	], W6),
	cg,
	F_,
	Wx,
	K6
], J6), Kx = H([
	Bx,
	V6,
	H([Ix], w6),
	K6,
	F_,
	mg,
	q
], nb, { memoizeOptions: { resultEqualityCheck: M_ } }), qx = H([H([
	ob,
	F_,
	o1
], sb), F_], pb), Jx = H([H([
	lb,
	F_,
	o1
], sb), F_], hb), Yx = H([
	V6,
	q,
	Bx,
	Hx,
	Zg,
	F_,
	H([
		V6,
		Ux,
		Wx,
		Gx,
		Kx,
		H([
			qx,
			H([H([
				db,
				F_,
				o1
			], sb), F_], yb),
			Jx
		], tb),
		q,
		F_
	], xb)
], wb), Xx = H([
	V6,
	Yx,
	H([
		Yx,
		V6,
		Fx
	], Ob),
	F_
], Ab), Zx = H([V6, (e) => zb(e, F_(e), o1(e), !1)], s_), Qx = H([H([
	V6,
	Fx,
	Xx,
	H([
		Zx,
		F_,
		(e) => e.zoom
	], (e, t, n) => {
		if (e == null) return e;
		var r = m1;
		return t === "xAxis" ? r = n.x : t === "yAxis" && (r = n.y), y1(r) ? e : S1(e, r);
	})
], V3)], s1), $x = H([
	q,
	V6,
	Fx,
	Qx,
	Zx,
	H([
		q,
		Hx,
		V6,
		F_
	], l8),
	H([
		q,
		Hx,
		V6,
		F_
	], Wb),
	F_
], (e, t, n, r, i, a, o, s) => {
	if (t) {
		var c = t.type, l = ru(e, s);
		if (r) {
			var u = n === "scaleBand" && r.bandwidth ? r.bandwidth() / 2 : 2, d = c === "category" && r.bandwidth ? r.bandwidth() / u : 0;
			return s === "angleAxis" && i != null && i?.length >= 2 && (d = i[0] > i[1] ? 2 * d : 0), l && o ? o.map((e, t) => {
				var n = r.map(e);
				return G(n) ? {
					coordinate: n + d,
					value: e,
					index: t,
					offset: d
				} : null;
			}).filter(et) : r.domain().map((e, t) => {
				var n = r.map(e);
				return G(n) ? {
					coordinate: n + d,
					value: a ? a[e] : e,
					index: t,
					offset: d
				} : null;
			}).filter(et);
		}
	}
}), e5 = H([
	v8,
	y8,
	w8
], (e, t, n) => b8(n.shared, e, t)), t5 = (e) => e.tooltip.settings.trigger, n5 = (e) => e.tooltip.settings.defaultIndex, r5 = H([
	cx,
	e5,
	t5,
	n5
], J8), i5 = H([
	r5,
	Bx,
	H6,
	Yx
], Q8), a5 = H([$x, i5], C8), o5 = H([r5], (e) => {
	if (e) return e.dataKey;
}), s5 = H([r5], (e) => {
	if (e) return e.graphicalItemId;
}), c5 = H([
	cx,
	e5,
	t5,
	n5
], ox), l5 = H([
	H([
		r5,
		H([
			wu,
			Tu,
			q,
			Vu,
			$x,
			n5,
			c5,
			E_
		], ix),
		H([
			wu,
			Tu,
			q,
			Vu,
			$x,
			i5,
			c5,
			E_
		], (e, t, n, r, i, a, o, s) => ix(e, t, n, r, i, a ?? void 0, o, s)),
		q,
		ax
	], (e, t, n, r, i) => {
		var a = e?.coordinate;
		return i && n != null ? a != null && (r === "horizontal" || r === "vertical") ? r === "horizontal" ? {
			x: n.x,
			y: a.y
		} : {
			x: a.x,
			y: n.y
		} : n : a || t;
	}),
	$g,
	Vu,
	(e) => e.zoom
], (e, t, n, r) => e == null || n == null ? e : Px(e, {
	x: n.left,
	y: n.top,
	width: n.width,
	height: n.height
}, t, r)), u5 = H([r5], (e) => e?.active ?? !1), d5 = H([H([
	c5,
	i5,
	cg,
	H6,
	a5,
	sx,
	e5
], Ex)], (e) => {
	if (e != null) {
		var t = e.map((e) => e.payload).filter((e) => e != null);
		return Array.from(new Set(t));
	}
});
// node_modules/recharts/es6/context/useTooltipAxis.js
function f5(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function p5(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? f5(Object(n), !0).forEach(function(t) {
			m5(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : f5(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function m5(e, t, n) {
	return (t = h5(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function h5(e) {
	var t = g5(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function g5(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var _5 = () => V(V6), v5 = () => {
	var e = _5(), t = V($x), n = V(Qx);
	return yu(!e || !n ? void 0 : p5(p5({}, e), {}, { scale: n }), t);
};
// node_modules/recharts/es6/util/getActiveCoordinate.js
function y5(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function b5(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? y5(Object(n), !0).forEach(function(t) {
			x5(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : y5(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function x5(e, t, n) {
	return (t = S5(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function S5(e) {
	var t = C5(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function C5(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var w5 = (e, t, n, r) => {
	var i = t.find((e) => e && e.index === n);
	if (i) {
		if (e === "horizontal") return {
			x: i.coordinate,
			y: r.relativeY
		};
		if (e === "vertical") return {
			x: r.relativeX,
			y: i.coordinate
		};
	}
	return {
		x: 0,
		y: 0
	};
}, T5 = (e, t, n, r) => {
	var i = t.find((e) => e && e.index === n);
	if (i) {
		if (e === "centric") {
			var a = i.coordinate, o = r.radius;
			return b5(b5(b5({}, r), Ph(r.cx, r.cy, o, a)), {}, {
				angle: a,
				radius: o
			});
		}
		var s = i.coordinate, c = r.angle;
		return b5(b5(b5({}, r), Ph(r.cx, r.cy, s, c)), {}, {
			angle: c,
			radius: s
		});
	}
	return {
		angle: 0,
		clockWise: !1,
		cx: 0,
		cy: 0,
		endAngle: 0,
		innerRadius: 0,
		outerRadius: 0,
		radius: 0,
		startAngle: 0,
		x: 0,
		y: 0
	};
};
function E5(e, t) {
	var n = e.relativeX, r = e.relativeY;
	return n >= t.left && n <= t.left + t.width && r >= t.top && r <= t.top + t.height;
}
var D5 = (e, t, n, r, i) => {
	var a = t?.length ?? 0;
	if (a <= 1 || e == null) return 0;
	if (r === "angleAxis" && i != null && Math.abs(Math.abs(i[1] - i[0]) - 360) <= 1e-6) for (var o = i[1] - i[0], s = (t, n, r) => [
		e,
		e + o,
		e - o
	].some((e) => (r ? e >= t : e > t) && e <= n), c = 0; c < a; c++) {
		var l = c > 0 ? n[c - 1]?.coordinate : n[a - 1]?.coordinate, u = n[c]?.coordinate, d = c >= a - 1 ? n[0]?.coordinate : n[c + 1]?.coordinate, f = void 0;
		if (l != null && u != null && d != null) {
			if (We(u - l) !== We(d - u)) {
				var p = [];
				if (We(d - u) === We(i[1] - i[0])) {
					f = d;
					var m = u + i[1] - i[0];
					p[0] = Math.min(m, (m + l) / 2), p[1] = Math.max(m, (m + l) / 2);
				} else {
					f = l;
					var h = d + i[1] - i[0];
					p[0] = Math.min(u, (h + u) / 2), p[1] = Math.max(u, (h + u) / 2);
				}
				var g = [Math.min(u, (f + u) / 2), Math.max(u, (f + u) / 2)];
				if (s(g[0], g[1], !1) || s(p[0], p[1], !0)) return n[c]?.index;
			} else {
				var _ = Math.min(l, d), v = Math.max(l, d);
				if (s((_ + u) / 2, (v + u) / 2, !1)) return n[c]?.index;
			}
		}
	}
	else if (t) for (var y = 0; y < a; y++) {
		var b = t[y];
		if (b != null) {
			var x = t[y + 1], S = t[y - 1];
			if (y === 0 && x != null && e <= (b.coordinate + x.coordinate) / 2 || y === a - 1 && S != null && e > (b.coordinate + S.coordinate) / 2 || y > 0 && y < a - 1 && S != null && x != null && e > (b.coordinate + S.coordinate) / 2 && e <= (b.coordinate + x.coordinate) / 2) return b.index;
		}
	}
	return -1;
}, O5 = () => V($g), k5 = (e, t) => t, A5 = (e, t, n) => n, j5 = (e, t, n, r) => r, M5 = H($x, (e) => xo(e, (e) => e.coordinate)), N5 = H([
	cx,
	k5,
	A5,
	j5
], J8), P5 = H([
	N5,
	Bx,
	H6,
	Yx
], Q8), F5 = (e, t, n) => {
	if (t != null) {
		var r = cx(e);
		return t === "axis" ? n === "hover" ? r.axisInteraction.hover.dataKey : r.axisInteraction.click.dataKey : n === "hover" ? r.itemInteraction.hover.dataKey : r.itemInteraction.click.dataKey;
	}
}, I5 = H([
	cx,
	k5,
	A5,
	j5
], ox), L5 = H([
	wu,
	Tu,
	q,
	Vu,
	$x,
	j5,
	I5,
	E_
], ix), R5 = H([N5, L5], (e, t) => e.coordinate ?? t), z5 = H([$x, P5], C8), B5 = H([
	I5,
	P5,
	cg,
	H6,
	z5,
	sx,
	k5
], Ex), V5 = H([N5, P5], (e, t) => ({
	isActive: e.active && t != null,
	activeIndex: t
})), H5 = (e, t, n, r, i, a, o) => {
	if (e && n && r && i && E5(e, o)) {
		var s = D5(Su(e, t), a, i, n, r), c = w5(t, i, s, e);
		return {
			activeIndex: String(s),
			activeCoordinate: c
		};
	}
}, U5 = (e, t, n, r, i, a, o) => {
	if (e && r && i && a && n) {
		var s = Bh(e, n);
		if (s) {
			var c = D5(Cu(s, t), o, a, r, i), l = T5(t, a, c, s);
			return {
				activeIndex: String(c),
				activeCoordinate: l
			};
		}
	}
}, W5 = (e, t, n, r, i, a, o, s) => {
	if (e && t && r && i && a) return t === "horizontal" || t === "vertical" ? H5(e, t, r, i, a, o, s) : U5(e, t, n, r, i, a, o);
}, G5 = H([
	H([Vu], (e) => ({
		top: e.top,
		bottom: e.bottom,
		left: e.left,
		right: e.right
	})),
	wu,
	Tu
], (e, t, n) => {
	if (e && t != null && n != null) return {
		x: e.left,
		y: e.top,
		width: Math.max(0, t - e.left - e.right),
		height: Math.max(0, n - e.top - e.bottom)
	};
}), K5 = () => V(G5), q5 = () => V(d5);
// node_modules/recharts/es6/container/ClipPathProvider.js
function J5(e, t) {
	return $5(e) || Q5(e, t) || X5(e, t) || Y5();
}
function Y5() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function X5(e, t) {
	if (e) {
		if (typeof e == "string") return Z5(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Z5(e, t) : void 0;
	}
}
function Z5(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function Q5(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function $5(e) {
	if (Array.isArray(e)) return e;
}
var e7 = /*#__PURE__*/ (0, P.createContext)(void 0), t7 = (e) => {
	var t = e.children, n = J5((0, P.useState)(`${Ye("recharts")}-clip`), 1)[0], r = K5();
	if (r == null) return null;
	var i = r.x, a = r.y, o = r.width, s = r.height;
	return /*#__PURE__*/ P.createElement(e7.Provider, { value: n }, /*#__PURE__*/ P.createElement("defs", null, /*#__PURE__*/ P.createElement("clipPath", { id: n }, /*#__PURE__*/ P.createElement("rect", {
		x: i,
		y: a,
		height: s,
		width: o
	}))), t);
}, n7 = () => (0, P.useContext)(e7), r7 = H((e) => e.zIndex.zIndexMap, (e, t) => t, (e, t, n) => n, (e, t, n) => {
	if (t != null) {
		var r = e[t];
		if (r != null) return n ? r.panoramaElement : r.element;
	}
}), i7 = H((e) => e.zIndex.zIndexMap, (e) => {
	var t = Object.keys(e).map((e) => parseInt(e, 10)).concat(Object.values(i_));
	return Array.from(new Set(t)).sort((e, t) => e - t);
}, { memoizeOptions: { resultEqualityCheck: P_ } });
// node_modules/recharts/es6/state/zIndexSlice.js
function a7(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function o7(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? a7(Object(n), !0).forEach(function(t) {
			s7(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : a7(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function s7(e, t, n) {
	return (t = c7(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function c7(e) {
	var t = l7(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function l7(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var u7 = { zIndexMap: Object.values(i_).reduce((e, t) => o7(o7({}, e), {}, { [t]: {
	element: void 0,
	panoramaElement: void 0,
	consumers: 0
} }), {}) }, d7 = new Set(Object.values(i_));
function f7(e) {
	return d7.has(e);
}
var p7 = Gc({
	name: "zIndex",
	initialState: u7,
	reducers: {
		registerZIndexPortal: {
			reducer: (e, t) => {
				var n = t.payload.zIndex;
				e.zIndexMap[n] ? e.zIndexMap[n].consumers += 1 : e.zIndexMap[n] = {
					consumers: 1,
					element: void 0,
					panoramaElement: void 0
				};
			},
			prepare: W()
		},
		unregisterZIndexPortal: {
			reducer: (e, t) => {
				var n = t.payload.zIndex;
				e.zIndexMap[n] && (--e.zIndexMap[n].consumers, e.zIndexMap[n].consumers <= 0 && !f7(n) && delete e.zIndexMap[n]);
			},
			prepare: W()
		},
		registerZIndexPortalElement: {
			reducer: (e, t) => {
				var n = t.payload, r = n.zIndex, i = n.element, a = n.isPanorama;
				e.zIndexMap[r] ? a ? e.zIndexMap[r].panoramaElement = U(i) : e.zIndexMap[r].element = U(i) : e.zIndexMap[r] = {
					consumers: 0,
					element: a ? void 0 : U(i),
					panoramaElement: a ? U(i) : void 0
				};
			},
			prepare: W()
		},
		unregisterZIndexPortalElement: {
			reducer: (e, t) => {
				var n = t.payload.zIndex;
				e.zIndexMap[n] && (t.payload.isPanorama ? e.zIndexMap[n].panoramaElement = void 0 : e.zIndexMap[n].element = void 0);
			},
			prepare: W()
		}
	}
}), m7 = p7.actions, h7 = m7.registerZIndexPortal, g7 = m7.unregisterZIndexPortal, _7 = m7.registerZIndexPortalElement, v7 = m7.unregisterZIndexPortalElement, y7 = p7.reducer;
// node_modules/recharts/es6/zIndex/ZIndexLayer.js
function b7(e) {
	var t = e.zIndex, n = e.children, r = Pd() && t !== void 0 && t !== 0, i = Gu(), a = (0, P.useRef)(void 0), o = (0, P.useRef)(/* @__PURE__ */ new Set()), s = B(), c = V((e) => r7(e, t, i));
	if ((0, P.useLayoutEffect)(() => {
		if (!r) {
			var e = o.current;
			e.forEach((e) => {
				s(g7({ zIndex: e }));
			}), e.clear(), a.current = void 0;
		} else if (o.current.has(t) || (s(h7({ zIndex: t })), o.current.add(t)), c) {
			a.current = c;
			var n = o.current;
			n.forEach((e) => {
				e !== t && (s(g7({ zIndex: e })), n.delete(e));
			});
		}
	}, [
		s,
		t,
		r,
		c
	]), (0, P.useLayoutEffect)(() => {
		var e = o.current;
		return () => {
			e.forEach((e) => {
				s(g7({ zIndex: e }));
			}), e.clear();
		};
	}, [s]), !r) return n;
	var l = c ?? a.current;
	return l ? /*#__PURE__*/ (0, le.createPortal)(n, l) : null;
}
// node_modules/recharts/es6/component/Cursor.js
function x7() {
	return x7 = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, x7.apply(null, arguments);
}
function S7(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function C7(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? S7(Object(n), !0).forEach(function(t) {
			w7(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : S7(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function w7(e, t, n) {
	return (t = T7(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function T7(e) {
	var t = E7(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function E7(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var D7 = {
	stroke: "#ccc",
	fill: "#ccc"
};
function O7(e) {
	var t = e.cursor, n = e.cursorComp, r = e.cursorProps;
	return /*#__PURE__*/ (0, P.isValidElement)(t) ? /*#__PURE__*/ (0, P.cloneElement)(t, r) : /*#__PURE__*/ (0, P.createElement)(n, r);
}
function k7(e) {
	var t = e.coordinate, n = e.payload, r = e.index, i = e.offset, a = e.tooltipAxisBandSize, o = e.layout, s = e.cursor, c = e.tooltipEventType, l = e.chartName, u = _e(s) ?? {}, d = ar(), f = gi((e) => {
		if (!/*#__PURE__*/ (0, P.isValidElement)(s)) return l === "ScatterChart" ? mr(e.cursor) : e.cursor;
	}, u, D7), p = d == null ? f : {}, m = d?.cursor != null && !/*#__PURE__*/ (0, P.isValidElement)(s) ? f : {}, h = n7(), g = V(ax) ?? !1, _ = t, v = n, y = r;
	if (!s || !_ || l !== "ScatterChart" && c !== "axis") return null;
	var b, x, S;
	if (l === "ScatterChart") b = _, x = dm, S = i_.cursorLine;
	else if (l === "BarChart") b = fm(o, _, i, a), x = Th, S = i_.cursorRectangle;
	else if (o === "radial" && ai(_)) {
		var C = Vh(_), w = C.cx, T = C.cy, E = C.radius;
		b = {
			cx: w,
			cy: T,
			startAngle: C.startAngle,
			endAngle: C.endAngle,
			innerRadius: E,
			outerRadius: E
		}, x = rg, S = i_.cursorLine;
	} else b = { points: ig(o, _, i) }, x = em, S = i_.cursorLine;
	var D = typeof s == "object" && "className" in s ? s.className : void 0, O = C7(C7(C7(C7(C7(C7({}, p), {}, { pointerEvents: "none" }, i), b), u), m), {}, {
		payload: v,
		payloadIndex: y,
		className: F("recharts-tooltip-cursor", D)
	}), k = /*#__PURE__*/ P.createElement(O7, {
		cursor: s,
		cursorComp: x,
		cursorProps: O
	});
	return /*#__PURE__*/ P.createElement(b7, { zIndex: e.zIndex ?? S }, g && h ? /*#__PURE__*/ P.createElement("g", { clipPath: `url(#${h})` }, k) : k);
}
function A7(e) {
	var t = v5(), n = Ed(), r = Ad(), i = O5();
	return t == null || n == null || r == null || i == null ? null : /*#__PURE__*/ P.createElement(k7, x7({}, e, {
		offset: n,
		layout: r,
		tooltipAxisBandSize: t,
		chartName: i
	}));
}
// node_modules/recharts/es6/context/tooltipPortalContext.js
var j7 = /*#__PURE__*/ (0, P.createContext)(null), M7 = () => (0, P.useContext)(j7), N7 = new (/* @__PURE__ */ i((/* @__PURE__ */ n(((e, t) => {
	var n = Object.prototype.hasOwnProperty, r = "~";
	function i() {}
	Object.create && (i.prototype = Object.create(null), new i().__proto__ || (r = !1));
	function a(e, t, n) {
		this.fn = e, this.context = t, this.once = n || !1;
	}
	function o(e, t, n, i, o) {
		if (typeof n != "function") throw TypeError("The listener must be a function");
		var s = new a(n, i || e, o), c = r ? r + t : t;
		return e._events[c] ? e._events[c].fn ? e._events[c] = [e._events[c], s] : e._events[c].push(s) : (e._events[c] = s, e._eventsCount++), e;
	}
	function s(e, t) {
		--e._eventsCount === 0 ? e._events = new i() : delete e._events[t];
	}
	function c() {
		this._events = new i(), this._eventsCount = 0;
	}
	c.prototype.eventNames = function() {
		var e = [], t, i;
		if (this._eventsCount === 0) return e;
		for (i in t = this._events) n.call(t, i) && e.push(r ? i.slice(1) : i);
		return Object.getOwnPropertySymbols ? e.concat(Object.getOwnPropertySymbols(t)) : e;
	}, c.prototype.listeners = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		if (!n) return [];
		if (n.fn) return [n.fn];
		for (var i = 0, a = n.length, o = Array(a); i < a; i++) o[i] = n[i].fn;
		return o;
	}, c.prototype.listenerCount = function(e) {
		var t = r ? r + e : e, n = this._events[t];
		return n ? n.fn ? 1 : n.length : 0;
	}, c.prototype.emit = function(e, t, n, i, a, o) {
		var s = r ? r + e : e;
		if (!this._events[s]) return !1;
		var c = this._events[s], l = arguments.length, u, d;
		if (c.fn) {
			switch (c.once && this.removeListener(e, c.fn, void 0, !0), l) {
				case 1: return c.fn.call(c.context), !0;
				case 2: return c.fn.call(c.context, t), !0;
				case 3: return c.fn.call(c.context, t, n), !0;
				case 4: return c.fn.call(c.context, t, n, i), !0;
				case 5: return c.fn.call(c.context, t, n, i, a), !0;
				case 6: return c.fn.call(c.context, t, n, i, a, o), !0;
			}
			for (d = 1, u = Array(l - 1); d < l; d++) u[d - 1] = arguments[d];
			c.fn.apply(c.context, u);
		} else {
			var f = c.length, p;
			for (d = 0; d < f; d++) switch (c[d].once && this.removeListener(e, c[d].fn, void 0, !0), l) {
				case 1:
					c[d].fn.call(c[d].context);
					break;
				case 2:
					c[d].fn.call(c[d].context, t);
					break;
				case 3:
					c[d].fn.call(c[d].context, t, n);
					break;
				case 4:
					c[d].fn.call(c[d].context, t, n, i);
					break;
				default:
					if (!u) for (p = 1, u = Array(l - 1); p < l; p++) u[p - 1] = arguments[p];
					c[d].fn.apply(c[d].context, u);
			}
		}
		return !0;
	}, c.prototype.on = function(e, t, n) {
		return o(this, e, t, n, !1);
	}, c.prototype.once = function(e, t, n) {
		return o(this, e, t, n, !0);
	}, c.prototype.removeListener = function(e, t, n, i) {
		var a = r ? r + e : e;
		if (!this._events[a]) return this;
		if (!t) return s(this, a), this;
		var o = this._events[a];
		if (o.fn) o.fn !== t || i && !o.once || n && o.context !== n || s(this, a);
		else {
			for (var c = 0, l = [], u = o.length; c < u; c++) (o[c].fn !== t || i && !o[c].once || n && o[c].context !== n) && l.push(o[c]);
			l.length ? this._events[a] = l.length === 1 ? l[0] : l : s(this, a);
		}
		return this;
	}, c.prototype.removeAllListeners = function(e) {
		var t;
		return e ? (t = r ? r + e : e, this._events[t] && s(this, t)) : (this._events = new i(), this._eventsCount = 0), this;
	}, c.prototype.off = c.prototype.removeListener, c.prototype.addListener = c.prototype.on, c.prefixed = r, c.EventEmitter = c, t !== void 0 && (t.exports = c);
})))(), 1)).default(), P7 = "recharts.syncEvent.tooltip", F7 = "recharts.syncEvent.brush", I7 = (e, t) => {
	if (t && Array.isArray(e)) {
		var n = Number.parseInt(t, 10);
		if (!Ge(n)) return e[n];
	}
}, L7 = Gc({
	name: "options",
	initialState: {
		chartName: "",
		tooltipPayloadSearcher: () => void 0,
		eventEmitter: void 0,
		defaultTooltipEventType: "axis"
	},
	reducers: { createEventEmitter: (e) => {
		e.eventEmitter ??= Symbol("rechartsEventEmitter");
	} }
}), R7 = L7.reducer, z7 = L7.actions.createEventEmitter;
// node_modules/recharts/es6/synchronisation/syncSelectors.js
function B7(e) {
	return e.tooltip.syncInteraction;
}
// node_modules/recharts/es6/synchronisation/useChartSynchronisation.js
var V7 = ["x", "y"];
function H7(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function U7(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? H7(Object(n), !0).forEach(function(t) {
			W7(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : H7(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function W7(e, t, n) {
	return (t = G7(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function G7(e) {
	var t = K7(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function K7(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function q7(e, t) {
	if (e == null) return {};
	var n, r, i = J7(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function J7(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function Y7() {
	var e = V(e_), t = V(n_), n = B(), r = V(t_), i = V($x), a = Ad(), o = wd(), s = V((e) => e.rootProps.className);
	(0, P.useEffect)(() => {
		if (e == null) return tt;
		var s = (s, c, l) => {
			if (t !== l && e === s) {
				if (c.payload.active === !1) n(R8({
					active: !1,
					coordinate: void 0,
					dataKey: void 0,
					index: null,
					label: void 0,
					sourceViewBox: void 0,
					graphicalItemId: void 0
				}));
				else if (r === "index") {
					var u;
					if (o && c != null && (u = c.payload) != null && u.coordinate && c.payload.sourceViewBox) {
						var d = c.payload.coordinate, f = d.x, p = d.y, m = q7(d, V7), h = c.payload.sourceViewBox, g = h.x, _ = h.y, v = h.width, y = h.height, b = U7(U7({}, m), {}, {
							x: o.x + (v ? (f - g) / v : 0) * o.width,
							y: o.y + (y ? (p - _) / y : 0) * o.height
						}), x = i?.find((e) => String(e.index) === String(c.payload.index));
						x != null && (a === "horizontal" ? b.x = x.coordinate : a === "vertical" && (b.y = x.coordinate)), n(U7(U7({}, c), {}, { payload: U7(U7({}, c.payload), {}, { coordinate: b }) }));
					} else n(c);
				} else if (i != null) {
					var S;
					typeof r == "function" ? S = i[r(i, {
						activeTooltipIndex: c.payload.index == null ? void 0 : Number(c.payload.index),
						isTooltipActive: c.payload.active,
						activeIndex: c.payload.index == null ? void 0 : Number(c.payload.index),
						activeLabel: c.payload.label,
						activeDataKey: c.payload.dataKey,
						activeCoordinate: c.payload.coordinate
					})] : r === "value" && (S = i.find((e) => String(e.value) === c.payload.label));
					var C = c.payload.coordinate;
					if (C == null || o == null) n(R8({
						active: !1,
						coordinate: void 0,
						dataKey: void 0,
						index: null,
						label: void 0,
						sourceViewBox: void 0,
						graphicalItemId: void 0
					}));
					else if (S == null) n(R8({
						active: !1,
						coordinate: void 0,
						dataKey: void 0,
						index: null,
						label: void 0,
						sourceViewBox: c.payload.sourceViewBox,
						graphicalItemId: void 0
					}));
					else {
						var w = C.x, T = C.y, E = Math.min(w, o.x + o.width), D = Math.min(T, o.y + o.height), O = {
							x: a === "horizontal" ? S.coordinate : E,
							y: a === "horizontal" ? D : S.coordinate
						};
						n(R8({
							active: c.payload.active,
							coordinate: O,
							dataKey: c.payload.dataKey,
							index: String(S.index),
							label: c.payload.label,
							sourceViewBox: c.payload.sourceViewBox,
							graphicalItemId: c.payload.graphicalItemId
						}));
					}
				}
			}
		};
		return N7.on(P7, s), () => {
			N7.off(P7, s);
		};
	}, [
		s,
		n,
		t,
		e,
		r,
		i,
		a,
		o
	]);
}
function X7() {
	var e = V(e_), t = V(n_), n = B();
	(0, P.useEffect)(() => {
		if (e == null) return tt;
		var r = (r, i, a) => {
			t !== a && e === r && n(Ag(i));
		};
		return N7.on(F7, r), () => {
			N7.off(F7, r);
		};
	}, [
		n,
		t,
		e
	]);
}
function Z7() {
	var e = B();
	(0, P.useEffect)(() => {
		e(z7());
	}, [e]), Y7(), X7();
}
function Q7(e, t, n, r, i, a) {
	var o = V((n) => F5(n, e, t)), s = V(s5), c = V(n_), l = V(e_), u = V(t_), d = V(B7)?.sourceViewBox != null, f = wd(), p = (0, P.useRef)(!1);
	(0, P.useEffect)(() => l == null || c == null ? tt : () => {
		p.current && (p.current = !1, N7.emit(P7, l, R8({
			active: !1,
			coordinate: void 0,
			dataKey: void 0,
			index: null,
			label: void 0,
			sourceViewBox: void 0,
			graphicalItemId: void 0
		}), c));
	}, [l, c]), (0, P.useEffect)(() => {
		if (d) p.current = !1;
		else if (l != null && c != null) {
			var e = R8({
				active: a,
				coordinate: n,
				dataKey: o,
				index: i,
				label: typeof r == "number" ? String(r) : r,
				sourceViewBox: f,
				graphicalItemId: s
			});
			p.current = a, N7.emit(P7, l, e, c);
		}
	}, [
		d,
		n,
		o,
		s,
		i,
		r,
		c,
		l,
		u,
		a,
		f
	]);
}
// node_modules/recharts/es6/component/Tooltip.js
function $7(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function e9(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? $7(Object(n), !0).forEach(function(t) {
			t9(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : $7(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function t9(e, t, n) {
	return (t = n9(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function n9(e) {
	var t = r9(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function r9(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function i9(e, t) {
	return l9(e) || c9(e, t) || o9(e, t) || a9();
}
function a9() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function o9(e, t) {
	if (e) {
		if (typeof e == "string") return s9(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? s9(e, t) : void 0;
	}
}
function s9(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function c9(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function l9(e) {
	if (Array.isArray(e)) return e;
}
function u9(e) {
	return e.dataKey;
}
function d9(e, t) {
	return /*#__PURE__*/ P.isValidElement(e) ? /*#__PURE__*/ P.cloneElement(e, t) : typeof e == "function" ? /*#__PURE__*/ P.createElement(e, t) : /*#__PURE__*/ P.createElement(sp, t);
}
var f9 = [], p9 = {
	allowEscapeViewBox: {
		x: !1,
		y: !1
	},
	animationDuration: 400,
	animationEasing: "ease",
	axisId: 0,
	contentStyle: {},
	cursor: !0,
	filterNull: !0,
	includeHidden: !1,
	isAnimationActive: "auto",
	itemSorter: "name",
	itemStyle: {},
	labelStyle: {},
	offset: 10,
	reverseDirection: {
		x: !1,
		y: !1
	},
	separator: " : ",
	trigger: "hover",
	useTranslate3d: !1,
	wrapperStyle: {}
};
function m9(e) {
	var t = mi(e, p9), n = t.active, r = t.allowEscapeViewBox, i = t.animationDuration, a = t.animationEasing, o = t.content, s = t.filterNull, c = t.isAnimationActive, l = t.offset, u = t.payloadUniqBy, d = t.position, f = t.reverseDirection, p = t.useTranslate3d, m = t.wrapperStyle, h = t.cursor, g = t.shared, _ = t.trigger, v = t.defaultIndex, y = t.portal, b = t.axisId, x = B(), S = typeof v == "number" ? String(v) : v;
	(0, P.useEffect)(() => {
		x(j8({
			shared: g,
			trigger: _,
			axisId: b,
			active: n,
			defaultIndex: S
		}));
	}, [
		x,
		g,
		_,
		b,
		n,
		S
	]);
	var C = wd(), w = Rp(), T = S8(g), E = V((e) => V5(e, T, _, S)) ?? {}, D = E.activeIndex, O = E.isActive, k = V((e) => B5(e, T, _, S)), A = V((e) => z5(e, T, _, S)), j = V((e) => R5(e, T, _, S)), M = k, N = M7(), ee = n ?? O ?? !1, te = i9(Bo({
		box: "border-box",
		initialSize: {
			width: 0,
			height: 0
		},
		observe: !0,
		threshold: 1,
		extraDependencies: [M, ee]
	}), 2), ne = te[0], re = te[1], ie = T === "axis" ? A : void 0;
	Q7(T, _, j, ie, D, ee);
	var ae = y ?? N;
	if (ae == null || C == null || T == null) return null;
	var oe = M ?? f9;
	ee || (oe = f9), s && oe.length && (oe = qa(oe.filter((e) => e.value != null && (e.hide !== !0 || t.includeHidden)), u, u9));
	var se = oe.length > 0, ce = e9(e9({}, t), {}, {
		payload: oe,
		label: ie,
		active: ee,
		activeIndex: D,
		coordinate: j,
		accessibilityLayer: w
	}), ue = /*#__PURE__*/ P.createElement(Lp, {
		allowEscapeViewBox: r,
		animationDuration: i,
		animationEasing: a,
		isAnimationActive: c,
		active: ee,
		coordinate: j,
		hasPayload: se,
		offset: l,
		position: d,
		reverseDirection: f,
		useTranslate3d: p,
		viewBox: C,
		wrapperStyle: m,
		lastBoundingBox: ne,
		innerRef: re,
		hasPortalFromProps: !!y
	}, d9(o, ce));
	return /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ (0, le.createPortal)(ue, ae), ee && /*#__PURE__*/ P.createElement(A7, {
		cursor: h,
		tooltipEventType: T,
		coordinate: j,
		payload: oe,
		index: D
	}));
}
// node_modules/recharts/es6/component/Cell.js
var h9 = (e) => null;
h9.displayName = "Cell";
// node_modules/recharts/es6/util/LRUCache.js
function g9(e, t, n) {
	return (t = _9(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function _9(e) {
	var t = v9(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function v9(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var y9 = class {
	constructor(e) {
		g9(this, "cache", /* @__PURE__ */ new Map()), this.maxSize = e;
	}
	get(e) {
		if (this.cache.has(e)) {
			var t = this.cache.get(e);
			return this.cache.delete(e), this.cache.set(e, t), t;
		}
	}
	set(e, t) {
		if (this.cache.has(e)) this.cache.delete(e);
		else if (this.cache.size >= this.maxSize) {
			var n = this.cache.keys().next();
			n.done || this.cache.delete(n.value);
		}
		this.cache.set(e, t);
	}
	clear() {
		this.cache.clear();
	}
	size() {
		return this.cache.size;
	}
};
// node_modules/recharts/es6/util/DOMUtils.js
function b9(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function x9(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? b9(Object(n), !0).forEach(function(t) {
			S9(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : b9(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function S9(e, t, n) {
	return (t = C9(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function C9(e) {
	var t = w9(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function w9(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var T9 = x9({}, {
	cacheSize: 2e3,
	enableCache: !0
}), E9 = new y9(T9.cacheSize), D9 = {
	position: "absolute",
	top: "-20000px",
	left: 0,
	padding: 0,
	margin: 0,
	border: "none",
	whiteSpace: "pre"
}, O9 = "recharts_measurement_span";
function k9(e, t) {
	return `${e}|${t.fontSize || ""}|${t.fontFamily || ""}|${t.fontWeight || ""}|${t.fontStyle || ""}|${t.letterSpacing || ""}|${t.textTransform || ""}`;
}
var A9 = (e, t) => {
	try {
		var n = document.getElementById(O9);
		n || (n = document.createElement("span"), n.setAttribute("id", O9), n.setAttribute("aria-hidden", "true"), document.body.appendChild(n)), Object.assign(n.style, D9, t), n.textContent = `${e}`;
		var r = n.getBoundingClientRect();
		return {
			width: r.width,
			height: r.height
		};
	} catch {
		return {
			width: 0,
			height: 0
		};
	}
}, j9 = function(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
	if (e == null || hp.isSsr) return {
		width: 0,
		height: 0
	};
	if (!T9.enableCache) return A9(e, t);
	var n = k9(e, t), r = E9.get(n);
	if (r) return r;
	var i = A9(e, t);
	return E9.set(n, i), i;
}, M9;
function N9(e, t) {
	return R9(e) || L9(e, t) || F9(e, t) || P9();
}
function P9() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function F9(e, t) {
	if (e) {
		if (typeof e == "string") return I9(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? I9(e, t) : void 0;
	}
}
function I9(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function L9(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function R9(e) {
	if (Array.isArray(e)) return e;
}
function z9(e, t, n) {
	return (t = B9(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function B9(e) {
	var t = V9(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function V9(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var H9 = /(-?(?:\d+(?:\.\d+)?|\.\d+)[a-zA-Z%]*)([*/])(-?(?:\d+(?:\.\d+)?|\.\d+)[a-zA-Z%]*)/, U9 = /(-?(?:\d+(?:\.\d+)?|\.\d+)[a-zA-Z%]*)([+-])(-?(?:\d+(?:\.\d+)?|\.\d+)[a-zA-Z%]*)/, W9 = /^(px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q)$/, G9 = /(-?(?:\d+(?:\.\d+)?|\.\d+))([a-zA-Z%]+)?/, K9 = {
	cm: 96 / 2.54,
	mm: 96 / 25.4,
	pt: 96 / 72,
	pc: 16,
	in: 96,
	Q: 96 / 101.6,
	px: 1
}, q9 = [
	"cm",
	"mm",
	"pt",
	"pc",
	"in",
	"Q",
	"px"
];
function J9(e) {
	return q9.includes(e);
}
var Y9 = "NaN";
function X9(e, t) {
	return e * K9[t];
}
var Z9 = class e {
	static parse(t) {
		var n = N9(G9.exec(t) ?? [], 3), r = n[1], i = n[2];
		return r == null ? e.NaN : new e(parseFloat(r), i ?? "");
	}
	constructor(e, t) {
		this.num = e, this.unit = t, this.num = e, this.unit = t, Ge(e) && (this.unit = ""), t !== "" && !W9.test(t) && (this.num = NaN, this.unit = ""), J9(t) && (this.num = X9(e, t), this.unit = "px");
	}
	add(t) {
		return this.unit === t.unit ? new e(this.num + t.num, this.unit) : new e(NaN, "");
	}
	subtract(t) {
		return this.unit === t.unit ? new e(this.num - t.num, this.unit) : new e(NaN, "");
	}
	multiply(t) {
		return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new e(NaN, "") : new e(this.num * t.num, this.unit || t.unit);
	}
	divide(t) {
		return this.unit !== "" && t.unit !== "" && this.unit !== t.unit ? new e(NaN, "") : new e(this.num / t.num, this.unit || t.unit);
	}
	toString() {
		return `${this.num}${this.unit}`;
	}
	isNaN() {
		return Ge(this.num);
	}
};
M9 = Z9, z9(Z9, "NaN", new M9(NaN, ""));
function Q9(e) {
	if (e == null || e.includes(Y9)) return Y9;
	for (var t = e; t.includes("*") || t.includes("/");) {
		var n = N9(H9.exec(t) ?? [], 4), r = n[1], i = n[2], a = n[3], o = Z9.parse(r ?? ""), s = Z9.parse(a ?? ""), c = i === "*" ? o.multiply(s) : o.divide(s);
		if (c.isNaN()) return Y9;
		t = t.replace(H9, c.toString());
	}
	for (; t.includes("+") || /.-\.?\d/.test(t);) {
		var l = N9(U9.exec(t) ?? [], 4), u = l[1], d = l[2], f = l[3], p = Z9.parse(u ?? ""), m = Z9.parse(f ?? ""), h = d === "+" ? p.add(m) : p.subtract(m);
		if (h.isNaN()) return Y9;
		t = t.replace(U9, h.toString());
	}
	return t;
}
var $9 = /\(([^()]*)\)/;
function eS(e) {
	for (var t = e, n, r = function() {
		var e = Q9(N9(n, 2)[1]);
		t = t.replace($9, () => e);
	}; (n = $9.exec(t)) != null;) r();
	return t;
}
var tS = 1e3;
function nS(e) {
	if (e.length > tS) return Y9;
	var t = e.replace(/\s+/g, "");
	return t = eS(t), t = Q9(t), t;
}
function rS(e) {
	try {
		return nS(e);
	} catch {
		return Y9;
	}
}
function iS(e) {
	var t = rS(e.slice(5, -1));
	return t === Y9 ? "" : t;
}
// node_modules/recharts/es6/theme/cssStylesToSvgStyles.js
function aS(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function oS(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? aS(Object(n), !0).forEach(function(t) {
			sS(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : aS(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function sS(e, t, n) {
	return (t = cS(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function cS(e) {
	var t = lS(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function lS(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function uS(e) {
	return e.fill != null || e.color == null ? e : oS(oS({}, e), {}, { fill: e.color });
}
// node_modules/recharts/es6/zIndex/labelBackgroundZIndex.js
var dS = /*#__PURE__*/ (0, P.createContext)(void 0), fS = dS.Provider;
function pS() {
	return (0, P.useContext)(dS);
}
var mS = i_.label - i_.labelBackground;
function hS(e, t) {
	var n = typeof t == "object" ? t.zIndex : void 0;
	if (e == null || e === 0) return n;
	var r = n ?? e - mS;
	return r === 0 ? -1 : r;
}
// node_modules/recharts/es6/component/Text.js
var gS = [
	"x",
	"y",
	"lineHeight",
	"capHeight",
	"scaleToFit",
	"textAnchor",
	"verticalAnchor",
	"style",
	"textPath",
	"background",
	"halo"
], _S = [
	"angle",
	"dx",
	"dy",
	"className",
	"breakAll"
], vS = ["startOffset"], yS = ["padding", "className"], bS = [
	"fillOpacity",
	"stroke",
	"strokeOpacity",
	"strokeWidth"
];
function xS() {
	return xS = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, xS.apply(null, arguments);
}
function SS(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function CS(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? SS(Object(n), !0).forEach(function(t) {
			wS(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : SS(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function wS(e, t, n) {
	return (t = TS(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function TS(e) {
	var t = ES(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ES(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function DS(e, t) {
	if (e == null) return {};
	var n, r, i = OS(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function OS(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function kS(e, t) {
	return PS(e) || NS(e, t) || jS(e, t) || AS();
}
function AS() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function jS(e, t) {
	if (e) {
		if (typeof e == "string") return MS(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? MS(e, t) : void 0;
	}
}
function MS(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function NS(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function PS(e) {
	if (Array.isArray(e)) return e;
}
var FS = /[ \f\n\r\t\v\u2028\u2029]+/, IS, LS = () => {
	var e = typeof Intl > "u" ? void 0 : Intl.Segmenter;
	return typeof e == "function" ? (IS === void 0 && (IS = new e(void 0, { granularity: "grapheme" })), IS) : null;
}, RS = (e) => {
	var t = LS();
	return t == null ? Array.from(e) : Array.from(t.segment(e), (e) => e.segment);
}, zS = (e) => {
	var t = e.children, n = e.breakAll, r = e.style;
	try {
		var i = [];
		return R(t) || (i = n ? RS(t.toString()) : t.toString().split(FS)), {
			wordsWithComputedWidth: i.map((e) => ({
				word: e,
				width: j9(e, r).width
			})),
			spaceWidth: n ? 0 : j9("\xA0", r).width
		};
	} catch {
		return null;
	}
};
function BS(e) {
	return e === "start" || e === "middle" || e === "end" || e === "inherit";
}
function VS(e) {
	return R(e) || typeof e == "string" || typeof e == "number" || typeof e == "boolean";
}
var HS = (e, t, n, r) => e.reduce((e, i) => {
	var a = i.word, o = i.width, s = e[e.length - 1];
	if (s && o != null && (t == null || r || s.width + o + n < Number(t))) s.words.push(a), s.width += o + n;
	else {
		var c = {
			words: [a],
			width: o
		};
		e.push(c);
	}
	return e;
}, []), US = (e) => e.reduce((e, t) => e.width > t.width ? e : t), WS = "…", GS = (e, t, n, r, i, a, o, s) => {
	var c = zS({
		breakAll: n,
		style: r,
		children: e.slice(0, t).join("") + WS
	});
	if (!c) return [!1, []];
	var l = HS(c.wordsWithComputedWidth, a, o, s);
	return [l.length > i || US(l).width > Number(a), l];
}, KS = (e, t, n, r, i) => {
	var a = e.maxLines, o = e.children, s = e.style, c = e.breakAll, l = I(a), u = HS(t, r, n, i);
	if (!l || i || u.length === 0 || !(u.length > a || US(u).width > Number(r))) return u;
	for (var d = RS(String(o)), f = 0, p = d.length - 1, m; f <= p;) {
		var h = Math.floor((f + p) / 2), g = kS(GS(d, h, c, s, a, r, n, i), 2), _ = g[0], v = g[1];
		_ ? p = h - 1 : (m = v, f = h + 1);
	}
	return m || u;
}, qS = (e) => [{
	words: R(e) ? [] : e.toString().split(FS),
	width: void 0
}], JS = (e) => {
	var t = e.width, n = e.scaleToFit, r = e.children, i = e.style, a = e.breakAll, o = e.maxLines;
	if ((t || n) && !hp.isSsr) {
		var s, c, l = zS({
			breakAll: a,
			children: r,
			style: i
		});
		if (l) {
			var u = l.wordsWithComputedWidth, d = l.spaceWidth;
			s = u, c = d;
		} else return qS(r);
		return KS({
			breakAll: a,
			children: r,
			maxLines: o,
			style: i
		}, s, c, t, !!n);
	}
	return qS(r);
}, YS = { fill: "#808080" }, XS = { fill: "#fff" }, ZS = {
	x: 4,
	y: 2
}, QS = 4;
function $S(e) {
	var t = or(e);
	return typeof t == "string" ? { fill: t } : void 0;
}
var eC = { stroke: "#fff" }, tC = 3, nC = "round";
function rC(e) {
	var t = or(e);
	return typeof t == "string" ? { stroke: t } : void 0;
}
function iC(e) {
	return I(e) ? {
		x: e,
		y: e
	} : {
		x: e?.x ?? ZS.x,
		y: e?.y ?? ZS.y
	};
}
function aC(e, t) {
	if (e.width <= 0 || e.height <= 0) return null;
	var n = iC(t), r = n.x, i = n.y;
	return {
		x: e.x - r,
		y: e.y - i,
		width: e.width + 2 * r,
		height: e.height + 2 * i
	};
}
function oC(e, t, n) {
	var r = e.pathLength, i = e.textLength, a = e.textHeight, o = e.startOffset;
	if (r <= 0 || i <= 0 || a <= 0) return null;
	var s = iC(t), c = s.x, l = s.y, u = 0;
	n === "middle" ? u = i / 2 : n === "end" && (u = i);
	var d = o - u - c, f = o - u + i + c, p = Math.max(0, Math.min(r, d)), m = Math.max(0, Math.min(r, f));
	return m <= p ? null : {
		start: p,
		length: m - p,
		strokeWidth: a + 2 * l
	};
}
function sC(e, t) {
	return e != null && e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function cC(e, t) {
	return e != null && e.pathLength === t.pathLength && e.textLength === t.textLength && e.textHeight === t.textHeight && e.startOffset === t.startOffset;
}
function lC(e, t, n) {
	var r = e.startOffset?.baseVal.value;
	if (G(r)) return r;
	if (I(t)) return t;
	if (typeof t == "string") {
		var i = Number.parseFloat(t);
		if (Number.isFinite(i)) return t.trim().endsWith("%") ? i / 100 * n : i;
	}
	return 0;
}
function uC(e, t) {
	var n = Number.parseFloat(window.getComputedStyle(e).fontSize);
	return Number.isFinite(n) && n > 0 ? n : t.getBBox().height;
}
function dC(e) {
	if (e == null) return 1;
	var t = I(e) ? e : Number.parseFloat(e);
	return Number.isFinite(t) ? Math.max(0, t) : 1;
}
function fC(e) {
	if (e === !0) return {};
	if (e != null && e !== !1) return e;
}
function pC(e) {
	if (e === !0) return {};
	if (e != null && e !== !1) return e;
}
var mC = {
	angle: 0,
	breakAll: !1,
	capHeight: "0.71em",
	lineHeight: "1em",
	scaleToFit: !1,
	textAnchor: "start",
	verticalAnchor: "end",
	x: 0,
	y: 0
}, hC = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n = gi((e) => e.typography, { fill: e.fill }, YS), r = mi(e, mC), i = nr(), a = r.x, o = r.y, s = r.lineHeight, c = r.capHeight, l = r.scaleToFit, u = r.textAnchor, d = r.verticalAnchor, f = r.style, p = r.textPath, m = r.background, h = r.halo, g = DS(r, gS), _ = g.angle, v = g.dx, y = g.dy, b = g.className, x = g.breakAll, S = DS(g, _S), C = S.startOffset, w = DS(S, vS), T = S.width, E = Number(a) + (I(v) ? v : 0), D = Number(o) + (I(y) ? y : 0), O = (0, P.useMemo)(() => uS(CS(CS({}, n), f)), [f, n]), k = (0, P.useMemo)(() => JS({
		breakAll: g.breakAll,
		children: g.children,
		maxLines: g.maxLines,
		scaleToFit: l,
		style: O,
		width: g.width
	}), [
		g.breakAll,
		g.children,
		g.maxLines,
		l,
		O,
		g.width
	]), A = (0, P.useMemo)(() => {
		var e = [], t = k[0];
		if (l && t != null) {
			var n = t.width;
			e.push(`scale(${I(T) && I(n) ? T / n : 1})`);
		}
		return _ && p == null && e.push(`rotate(${_}, ${E}, ${D})`), e;
	}, [
		l,
		k,
		T,
		_,
		E,
		D,
		p
	]), j = (0, P.useMemo)(() => {
		var e = _ && p != null ? `rotate(${_}deg)` : void 0;
		return CS(CS({}, e == null ? {} : {
			transform: e,
			transformOrigin: "center",
			transformBox: "fill-box"
		}), O);
	}, [
		O,
		_,
		p
	]), M = pC(h), N = gi(rC, { stroke: M?.stroke }, eC), ee = M == null ? void 0 : {
		stroke: N.stroke,
		strokeWidth: M.strokeWidth ?? tC,
		strokeLinejoin: M.strokeLinejoin ?? nC,
		strokeOpacity: M.strokeOpacity,
		paintOrder: "stroke fill"
	}, te = fC(m), ne = gi($S, { fill: te?.fill }, XS), re = pS(), ie = re == null ? void 0 : hS(re, m), ae = (0, P.useRef)(null), oe = (0, P.useRef)(null), se = (0, P.useRef)(null), ce = (0, P.useCallback)((e) => {
		ae.current = e, typeof t == "function" ? t(e) : t != null && (t.current = e);
	}, [t]), le = kS((0, P.useState)(null), 2), ue = le[0], de = le[1], fe = kS((0, P.useState)(null), 2), pe = fe[0], me = fe[1], he = te != null;
	if ((0, P.useLayoutEffect)(() => {
		var e = ae.current;
		if (he && e != null && typeof e.getBBox == "function") try {
			if (p != null) {
				var t = oe.current, n = se.current;
				if (t == null || n == null || typeof t.getComputedTextLength != "function" || typeof n.getTotalLength != "function") return;
				var r = n.getTotalLength(), i = {
					pathLength: r,
					textLength: t.getComputedTextLength(),
					textHeight: uC(t, e),
					startOffset: lC(t, C, r)
				};
				cC(pe, i) || me(i);
				return;
			}
			var a = e.getBBox(), o = {
				x: a.x,
				y: a.y,
				width: a.width,
				height: a.height
			};
			sC(ue, o) || de(o);
		} catch {}
	}), !qe(a) || !qe(o) || k.length === 0 || !G(E) || !G(D)) return null;
	var ge;
	switch (d) {
		case "start":
			ge = iS(`calc(${c})`);
			break;
		case "middle":
			ge = iS(`calc(${(k.length - 1) / 2} * -${s} + (${c} / 2))`);
			break;
		default: ge = iS(`calc(${k.length - 1} * -${s})`);
	}
	var _e = A.length > 0 ? A.join(" ") : void 0, ye = /*#__PURE__*/ P.createElement("text", xS({ transform: _e }, ve(w), ee, {
		style: j,
		ref: ce,
		x: E,
		y: D,
		className: F("recharts-text", b),
		textAnchor: u
	}), p == null ? k.map((e, t) => {
		var n = e.words.join(x ? "" : " ");
		return /*#__PURE__*/ P.createElement("tspan", {
			x: E,
			dy: t === 0 ? ge : s,
			key: `${n}-${t}`
		}, n);
	}) : /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement("defs", null, /*#__PURE__*/ P.createElement("path", {
		ref: se,
		id: i,
		d: p
	})), /*#__PURE__*/ P.createElement("textPath", {
		ref: oe,
		xlinkHref: `#${i}`,
		startOffset: C
	}, g.children)));
	if (te == null) return ye;
	var be = te.padding, xe = te.className, Se = DS(te, yS), Ce = (e) => ie == null ? e : /*#__PURE__*/ P.createElement(b7, { zIndex: ie }, e);
	if (p != null) {
		var we = Se.fillOpacity, Te = Se.stroke, Ee = Se.strokeOpacity, De = Se.strokeWidth, Oe = DS(Se, bS), ke = pe == null ? null : oC(pe, be, u), Ae = dC(De), je = Te != null && Te !== "none" && Ae > 0, Me = ke != null && pe != null && /*#__PURE__*/ P.createElement(P.Fragment, null, je && /*#__PURE__*/ P.createElement("path", xS({}, ve(Oe), {
			pointerEvents: Oe.pointerEvents ?? j.pointerEvents ?? g.pointerEvents,
			d: p,
			fill: "none",
			stroke: Te,
			strokeOpacity: Ee,
			strokeWidth: ke.strokeWidth + 2 * Ae,
			strokeLinecap: "round",
			strokeDasharray: `${ke.length}px ${pe.pathLength}px`,
			strokeDashoffset: `${-ke.start}px`,
			className: F("recharts-text-background", "recharts-text-path-background-outline", xe)
		})), /*#__PURE__*/ P.createElement("path", xS({}, ve(Oe), {
			pointerEvents: Oe.pointerEvents ?? j.pointerEvents ?? g.pointerEvents,
			d: p,
			fill: "none",
			stroke: ne.fill,
			strokeOpacity: we,
			strokeWidth: ke.strokeWidth,
			strokeLinecap: "round",
			strokeDasharray: `${ke.length}px ${pe.pathLength}px`,
			strokeDashoffset: `${-ke.start}px`,
			className: F("recharts-text-background", "recharts-text-path-background", xe)
		})));
		return /*#__PURE__*/ P.createElement("g", { className: "recharts-text-with-background" }, Ce(Me), ye);
	}
	var Ne = ue == null ? null : aC(ue, be), Pe = Ne != null && /*#__PURE__*/ P.createElement("rect", xS({ rx: QS }, ve(Se), {
		pointerEvents: Se.pointerEvents ?? j.pointerEvents ?? g.pointerEvents,
		fill: ne.fill,
		className: F("recharts-text-background", xe),
		transform: _e,
		x: Ne.x,
		y: Ne.y,
		width: Ne.width,
		height: Ne.height
	}));
	return /*#__PURE__*/ P.createElement("g", { className: "recharts-text-with-background" }, Ce(Pe), ye);
});
hC.displayName = "Text";
// node_modules/recharts/es6/polar/isOutsidePolarPosition.js
var gC = [
	"outside",
	"end",
	"center",
	"centerTop",
	"centerBottom"
];
function _C(e) {
	return gC.some((t) => t === e);
}
// node_modules/recharts/es6/theme/labelTheme.js
var vC = ["fill", "color"];
function yC(e, t) {
	if (e == null) return {};
	var n, r, i = bC(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function bC(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function xC(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function SC(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? xC(Object(n), !0).forEach(function(t) {
			CC(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : xC(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function CC(e, t, n) {
	return (t = wC(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function wC(e) {
	var t = TC(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function TC(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function EC(e, t) {
	if (e === !1) return !1;
	if (e == null) return t;
	var n = typeof t == "object" ? t : void 0;
	return e === !0 ? n ?? !0 : n == null ? e : SC(SC({}, n), e);
}
function DC(e) {
	if (e == null) return {
		fill: void 0,
		style: void 0
	};
	var t = e.fill, n = e.color, r = yC(e, vC), i = t ?? n;
	return {
		fill: typeof i == "string" ? i : void 0,
		style: r
	};
}
function OC(e, t, n) {
	var r = DC(e?.style), i = r.fill, a = r.style;
	return {
		fill: t.fill ?? i ?? n,
		style: a == null ? t.style : SC(SC({}, a), t.style),
		background: EC(t.background, e?.background)
	};
}
function kC(e) {
	return e != null && e !== "none" && e !== "transparent";
}
var AC = /*#__PURE__*/ (0, P.createContext)(void 0), jC = AC.Provider;
function MC() {
	return (0, P.useContext)(AC);
}
var NC = { hasFilledShapes: !0 };
function PC(e) {
	return (0, P.useMemo)(() => ({
		hasFilledShapes: !1,
		getShapeColors: () => ({ stroke: e })
	}), [e]);
}
function FC(e) {
	var t = e.position, n = e.isPolar, r = e.hasFilledShapes, i = e.shapeColors, a = e.pageBackground, o = e.hasOwnBackground;
	if (!(typeof t == "object" && t)) {
		var s = i.fill, c = i.stroke, l = n ? _C(t) : ut(t);
		return r && kC(s) && !l && !o ? a : kC(s) ? s : kC(c) ? c : void 0;
	}
}
var IC = /*#__PURE__*/ (0, P.createContext)(!1), LC = IC.Provider;
function RC() {
	var e = ar();
	if (!(0, P.useContext)(IC)) return e?.label;
}
var zC = /*#__PURE__*/ (0, P.createContext)(void 0), BC = zC.Provider;
function VC() {
	return (0, P.useContext)(zC);
}
function HC(e) {
	var t = ar(), n = t == null ? void 0 : e(t)?.label;
	return (0, P.useMemo)(() => n == null ? void 0 : () => n, [n]);
}
function UC(e) {
	return (0, P.useMemo)(() => {
		if (e != null && e.length !== 0) return (t) => e[t % e.length]?.label;
	}, [e]);
}
// node_modules/recharts/es6/component/Label.js
var WC = ["textAnchor", "startOffset"], GC = [
	"labelRef",
	"background",
	"halo"
], KC = ["content"];
function qC(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function JC(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? qC(Object(n), !0).forEach(function(t) {
			YC(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : qC(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function YC(e, t, n) {
	return (t = XC(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function XC(e) {
	var t = ZC(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ZC(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function QC() {
	return QC = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, QC.apply(null, arguments);
}
function $C(e, t) {
	if (e == null) return {};
	var n, r, i = ew(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function ew(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var tw = /*#__PURE__*/ (0, P.createContext)(null), nw = (e) => {
	var t = e.x, n = e.y, r = e.upperWidth, i = e.lowerWidth, a = e.width, o = e.height, s = e.children, c = (0, P.useMemo)(() => ({
		x: t,
		y: n,
		upperWidth: r,
		lowerWidth: i,
		width: a,
		height: o
	}), [
		t,
		n,
		r,
		i,
		a,
		o
	]);
	return /*#__PURE__*/ P.createElement(tw.Provider, { value: c }, s);
}, rw = () => {
	var e = (0, P.useContext)(tw), t = wd();
	return e || (t ? nt(t) : void 0);
}, iw = /*#__PURE__*/ (0, P.createContext)(null), aw = (e) => {
	var t = e.cx, n = e.cy, r = e.innerRadius, i = e.outerRadius, a = e.startAngle, o = e.endAngle, s = e.clockWise, c = e.children, l = (0, P.useMemo)(() => ({
		cx: t,
		cy: n,
		innerRadius: r,
		outerRadius: i,
		startAngle: a,
		endAngle: o,
		clockWise: s
	}), [
		t,
		n,
		r,
		i,
		a,
		o,
		s
	]);
	return /*#__PURE__*/ P.createElement(iw.Provider, { value: l }, c);
}, ow = () => {
	var e = (0, P.useContext)(iw), t = V(E_);
	return e || t;
}, sw = (e) => {
	var t = e.value, n = e.formatter, r = R(e.children) ? t : e.children;
	return typeof n == "function" ? n(r) : r;
}, cw = (e) => e != null && typeof e == "function", lw = (e, t) => We(t - e) * Math.min(Math.abs(t - e), 360), uw = (e, t, n, r, i, a) => {
	var o = e.offset, s = e.className, c = e.background, l = i.cx, u = i.cy, d = i.innerRadius, f = i.outerRadius, p = i.startAngle, m = i.endAngle, h = i.clockWise, g = (d + f) / 2, _ = lw(p, m), v = _ >= 0 ? 1 : -1, y, b;
	switch (t) {
		case "insideStart":
			y = p + v * o, b = h;
			break;
		case "insideEnd":
			y = m - v * o, b = !h;
			break;
		case "end":
			y = m + v * o, b = h;
			break;
		default: throw Error(`Unsupported position ${t}`);
	}
	b = _ <= 0 ? b : !b;
	var x = c != null && c !== !1 ? iC(typeof c == "object" ? c.padding : void 0).x : 0, S = b ? 1 : -1, C = r.textAnchor, w = r.startOffset, T = $C(r, WC), E = w == null || I(w) ? x : 0, D = g > 0 ? E / g * (180 / Math.PI) : 0, O = y - S * D, k = Ph(l, u, g, O), A = Ph(l, u, g, O + S * 359), j = `M${k.x},${k.y}
    A${g},${g},0,1,${+!b},
    ${A.x},${A.y}`, M = I(w) ? w + E : w ?? (E || void 0);
	return /*#__PURE__*/ P.createElement(hC, QC({}, T, {
		dominantBaseline: "central",
		className: F("recharts-radial-bar-label", s),
		textAnchor: BS(C) ? C : void 0,
		textPath: j,
		startOffset: M,
		background: c,
		halo: a
	}), n);
}, dw = (e, t, n) => {
	var r = e.cx, i = e.cy, a = e.innerRadius, o = e.outerRadius, s = (e.startAngle + e.endAngle) / 2;
	if (n === "outside") {
		var c = Ph(r, i, o + t, s), l = c.x;
		return {
			x: l,
			y: c.y,
			textAnchor: l >= r ? "start" : "end",
			verticalAnchor: "middle"
		};
	}
	if (n === "center") return {
		x: r,
		y: i,
		textAnchor: "middle",
		verticalAnchor: "middle"
	};
	if (n === "centerTop") return {
		x: r,
		y: i,
		textAnchor: "middle",
		verticalAnchor: "start"
	};
	if (n === "centerBottom") return {
		x: r,
		y: i,
		textAnchor: "middle",
		verticalAnchor: "end"
	};
	var u = Ph(r, i, (a + o) / 2, s);
	return {
		x: u.x,
		y: u.y,
		textAnchor: "middle",
		verticalAnchor: "middle"
	};
}, fw = (e) => e != null && "cx" in e && I(e.cx), pw = {
	angle: 0,
	offset: 5,
	zIndex: i_.label,
	position: "middle",
	textBreakAll: !1
};
function mw(e) {
	if (!fw(e)) return e;
	var t = e.cx, n = e.cy, r = e.outerRadius, i = r * 2;
	return {
		x: t - r,
		y: n - r,
		width: i,
		upperWidth: i,
		lowerWidth: i,
		height: i
	};
}
function hw(e) {
	var t = RC(), n = mi(t == null ? e : JC(JC({}, e), OC(t, e)), pw), r = n.viewBox, i = n.parentViewBox, a = n.position, o = n.value, s = n.children, c = n.content, l = n.className, u = l === void 0 ? "" : l, d = n.textBreakAll, f = n.labelRef, p = ow(), m = (0, P.useContext)(iw), h = rw(), g = pS(), _ = n.zIndex === 0 ? g ?? n.zIndex : n.zIndex, v = hS(_, n.background), y = r == null ? a === "center" ? m ?? h : p ?? h : fw(r) ? r : nt(r), b, x, S = mw(y);
	if (!y || R(o) && R(s) && !/*#__PURE__*/ (0, P.isValidElement)(c) && typeof c != "function") return null;
	var C = fw(y) && (a === "insideStart" || a === "insideEnd" || a === "end");
	if (fw(y)) C || (x = dw(y, n.offset, n.position));
	else if (S) {
		var w = ct({
			viewBox: S,
			position: a,
			offset: n.offset,
			parentViewBox: fw(i) ? void 0 : i,
			clamp: !0
		});
		x = JC(JC({
			x: w.x,
			y: w.y,
			textAnchor: w.horizontalAnchor,
			verticalAnchor: w.verticalAnchor
		}, w.width === void 0 ? {} : { width: w.width }), w.height === void 0 ? {} : { height: w.height });
	}
	var T = JC(JC(JC(JC({}, x?.x === void 0 ? {} : { x: x.x }), x?.y === void 0 ? {} : { y: x.y }), n), {}, { viewBox: y });
	if (/*#__PURE__*/ (0, P.isValidElement)(c)) {
		T.labelRef, T.background, T.halo;
		var E = $C(T, GC);
		return /*#__PURE__*/ (0, P.cloneElement)(c, E);
	}
	if (typeof c == "function") {
		T.content;
		var D = $C(T, KC);
		if (b = /*#__PURE__*/ (0, P.createElement)(c, D), /*#__PURE__*/ (0, P.isValidElement)(b)) return b;
	} else b = sw(n);
	var O = ve(n);
	return C && fw(y) ? uw(n, a, b, O, y, n.halo) : x == null ? null : /*#__PURE__*/ P.createElement(P.Fragment, null, n.background && /*#__PURE__*/ P.createElement(b7, { zIndex: v }), /*#__PURE__*/ P.createElement(b7, { zIndex: n.zIndex }, /*#__PURE__*/ P.createElement(fS, { value: _ }, /*#__PURE__*/ P.createElement(hC, QC({
		ref: f,
		className: F("recharts-label", u)
	}, O, x, {
		textAnchor: BS(O.textAnchor) ? O.textAnchor : x.textAnchor,
		breakAll: d,
		background: n.background,
		halo: n.halo
	}), b))));
}
hw.displayName = "Label";
var gw = (e, t, n) => {
	if (!e && e !== 0) return null;
	var r = {
		viewBox: t,
		labelRef: n
	};
	return e === !0 ? /*#__PURE__*/ P.createElement(hw, QC({ key: "label-implicit" }, r)) : qe(e) ? /*#__PURE__*/ P.createElement(hw, QC({
		key: "label-implicit",
		value: e
	}, r)) : /*#__PURE__*/ (0, P.isValidElement)(e) ? e.type === hw ? /*#__PURE__*/ (0, P.cloneElement)(e, JC({ key: "label-implicit" }, r)) : /*#__PURE__*/ P.createElement(hw, QC({
		key: "label-implicit",
		content: e
	}, r)) : cw(e) ? /*#__PURE__*/ P.createElement(hw, QC({
		key: "label-implicit",
		content: e
	}, r)) : e && typeof e == "object" ? /*#__PURE__*/ P.createElement(hw, QC({}, e, { key: "label-implicit" }, r)) : null;
};
function _w(e) {
	var t = e.label, n = e.labelRef;
	return gw(t, rw(), n) || null;
}
// node_modules/recharts/es6/cartesian/GraphicalItemClipPath.js
function vw(e, t) {
	var n = V((t) => c6(t, e)), r = V((e) => d6(e, t)), i = V((e) => !y1(e.zoom.x)) ?? !1, a = V((e) => !y1(e.zoom.y)) ?? !1, o = (n?.allowDataOverflow ?? o6.allowDataOverflow) || i, s = (r?.allowDataOverflow ?? l6.allowDataOverflow) || a;
	return {
		needClip: o || s,
		needClipX: o,
		needClipY: s
	};
}
function yw(e, t) {
	var n = K5(), r = vw(e, t), i = r.needClipX, a = r.needClipY, o = r.needClip, s = V((t) => Lb(t, e, !1)), c = V((e) => Rb(e, t, !1));
	if (o && n) {
		var l = n.x, u = n.y, d = n.width, f = n.height;
		return {
			x: i && s ? Math.min(s[0], s[1]) : l - d / 2,
			y: a && c ? Math.min(c[0], c[1]) : u - f / 2,
			width: i && s ? Math.abs(s[1] - s[0]) : d * 2,
			height: a && c ? Math.abs(c[1] - c[0]) : f * 2,
			isXClipped: i && s != null,
			isYClipped: a && c != null
		};
	}
}
function bw(e) {
	var t = e.xAxisId, n = e.yAxisId, r = e.clipPathId, i = yw(t, n);
	return i == null ? null : /*#__PURE__*/ P.createElement("clipPath", { id: `clipPath-${r}` }, /*#__PURE__*/ P.createElement("rect", {
		x: i.x,
		y: i.y,
		width: i.width,
		height: i.height
	}));
}
// node_modules/recharts/es6/component/LabelList.js
var xw = ["valueAccessor"], Sw = [
	"dataKey",
	"clockWise",
	"id",
	"textBreakAll",
	"zIndex"
];
function Cw() {
	return Cw = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Cw.apply(null, arguments);
}
function ww(e, t) {
	if (e == null) return {};
	var n, r, i = Tw(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Tw(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Ew = (e) => {
	var t = Array.isArray(e.value) ? e.value[e.value.length - 1] : e.value;
	if (VS(t)) return t;
}, Dw = /*#__PURE__*/ (0, P.createContext)(void 0), Ow = Dw.Provider, kw = /*#__PURE__*/ (0, P.createContext)(void 0), Aw = kw.Provider, jw = /*#__PURE__*/ (0, P.createContext)(void 0);
function Mw(e) {
	var t = e.xAxisId, n = e.yAxisId, r = e.children, i = yw(t, n);
	return /*#__PURE__*/ P.createElement(jw.Provider, { value: i }, r);
}
function Nw(e, t, n, r) {
	var i = n + r;
	return t === 0 ? e >= n && e <= i : Math.max(e, e + t) > n && Math.min(e, e + t) < i;
}
function Pw(e, t) {
	return e == null || t == null ? !1 : t.isXClipped && !Nw(e.x, e.width, t.x, t.width) || t.isYClipped && !Nw(e.y, e.height, t.y, t.height);
}
function Fw() {
	var e = (0, P.useContext)(Dw);
	return typeof e == "function" ? e() : e;
}
function Iw() {
	return (0, P.useContext)(kw);
}
function Lw(e) {
	var t = e.valueAccessor, n = t === void 0 ? Ew : t, r = ww(e, xw), i = r.dataKey;
	r.clockWise;
	var a = r.id, o = r.textBreakAll, s = r.zIndex, c = ww(r, Sw), l = Fw(), u = Iw(), d = (0, P.useContext)(jw), f = VC(), p = ar(), m = MC(), h = p == null ? void 0 : m, g = or(p), _ = l || u, v = s ?? i_.label, y = hS(v, c.background);
	return !_ || !_.length ? null : /*#__PURE__*/ P.createElement(P.Fragment, null, c.background && /*#__PURE__*/ P.createElement(b7, { zIndex: y }), /*#__PURE__*/ P.createElement(b7, { zIndex: v }, /*#__PURE__*/ P.createElement(LC, { value: !0 }, /*#__PURE__*/ P.createElement(fS, { value: v }, /*#__PURE__*/ P.createElement(Ae, { className: "recharts-label-list" }, _.map((e, t) => {
		if (Pw(l?.[t], d)) return null;
		var s = e.originalDataIndex ?? t, u = R(i) ? n(e, s) : K(e.payload, i), p = R(a) ? {} : { id: `${a}-${s}` }, m = f?.(t), _ = EC(r.background, m?.background), v = OC(m, r, h == null ? e.fill : FC({
			position: c.position,
			isPolar: fw(e.viewBox),
			hasFilledShapes: h.hasFilledShapes,
			shapeColors: h.getShapeColors?.call(h, t) ?? { fill: e.fill },
			pageBackground: g,
			hasOwnBackground: !!_ || !!c.halo
		}));
		return /*#__PURE__*/ P.createElement(hw, Cw({ key: `label-${s}` }, ve(e), c, p, {
			fill: v.fill,
			style: v.style,
			background: v.background,
			parentViewBox: e.parentViewBox,
			value: u,
			textBreakAll: o,
			viewBox: e.viewBox,
			index: s,
			zIndex: 0
		}));
	}))))));
}
Lw.displayName = "LabelList";
function Rw(e) {
	return typeof e == "object" && !!e && !/*#__PURE__*/ P.isValidElement(e);
}
function zw(e) {
	var t = e.label, n = e.pointerEvents;
	return t ? t === !0 ? /*#__PURE__*/ P.createElement(Lw, {
		key: "labelList-implicit",
		pointerEvents: n
	}) : /*#__PURE__*/ P.isValidElement(t) || cw(t) ? /*#__PURE__*/ P.createElement(Lw, {
		key: "labelList-implicit",
		content: t,
		pointerEvents: n
	}) : Rw(t) ? /*#__PURE__*/ P.createElement(Lw, Cw({ key: "labelList-implicit" }, t, {
		type: String(t.type),
		pointerEvents: t.pointerEvents ?? n
	})) : null : null;
}
// node_modules/recharts/es6/shape/Dot.js
function Bw() {
	return Bw = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Bw.apply(null, arguments);
}
var Vw = (e) => {
	var t = e.cx, n = e.cy, r = e.r, i = F("recharts-dot", e.className);
	return I(t) && I(n) && I(r) ? /*#__PURE__*/ P.createElement("circle", Bw({}, ge(e), oi(e), {
		className: i,
		cx: t,
		cy: n,
		r
	})) : null;
}, Hw = (e) => {
	var t = e.fill;
	return typeof t == "object" && t ? /*#__PURE__*/ P.createElement(Br, {
		fill: t,
		bounds: zr(2 * Number(e.r), 2 * Number(e.r))
	}, (t) => /*#__PURE__*/ P.createElement(Vw, Bw({}, e, { fill: t }))) : /*#__PURE__*/ P.createElement(Vw, Bw({}, e, { fill: t }));
}, Uw = (e) => e.graphicalItems.polarItems, Ww = H([Y, D_], v6), Gw = H([
	Uw,
	m6,
	Ww
], x6), Kw = H([H([Gw], E6), lg], k6), qw = H([
	Kw,
	m6,
	Gw,
	q,
	Y
], j6);
H([
	Kw,
	m6,
	Gw,
	q,
	Y
], (e, t, n, r, i) => n.length > 0 ? e.flatMap((e) => n.flatMap((n) => ({
	value: K(e, n1(n.dataKey, t.dataKey, r, i)),
	errorDomain: []
}))).filter(Boolean) : t?.dataKey == null ? e.map((e) => ({
	value: e,
	errorDomain: []
})) : e.map((e) => ({
	value: K(e, t.dataKey),
	errorDomain: []
})));
var Jw = () => void 0, Yw = H([Gw], (e) => e.filter(j_)), Xw = H([
	H([
		Yw,
		lg,
		V6
	], k_),
	Yw,
	Zg,
	Qg
], W6), Zw = H([
	m6,
	Z6,
	Q6,
	H([
		Xw,
		cg,
		Y,
		Q6,
		K6
	], J6, { memoizeOptions: { resultEqualityCheck: M_ } }),
	H([
		Kw,
		m6,
		Gw,
		K6,
		Y,
		pg,
		q
	], nb),
	Jw,
	q,
	Y
], xb), Qw = H([
	m6,
	q,
	Kw,
	qw,
	H([
		Zg,
		Uw,
		Ww
	], Tb),
	Y,
	Zw
], wb), $w = H([
	Qw,
	g6,
	Db
], Ob), eT = H([Db, H([
	m6,
	Qw,
	$w,
	Y
], Ab)], C1), tT = Gc({
	name: "polarAxis",
	initialState: {
		radiusAxis: {},
		angleAxis: {}
	},
	reducers: {
		addRadiusAxis(e, t) {
			e.radiusAxis[t.payload.id] = U(t.payload);
		},
		removeRadiusAxis(e, t) {
			delete e.radiusAxis[t.payload.id];
		},
		addAngleAxis(e, t) {
			e.angleAxis[t.payload.id] = U(t.payload);
		},
		removeAngleAxis(e, t) {
			delete e.angleAxis[t.payload.id];
		}
	}
}), nT = tT.actions;
nT.addRadiusAxis, nT.removeRadiusAxis;
var rT = nT.addAngleAxis, iT = nT.removeAngleAxis, aT = tT.reducer;
// node_modules/recharts/es6/util/getClassNameFromUnknown.js
function oT(e) {
	return e && typeof e == "object" && "className" in e && typeof e.className == "string" ? e.className : "";
}
// node_modules/react-is/cjs/react-is.production.js
var sT = /* @__PURE__ */ n(((e) => {
	var t = Symbol.for("react.transitional.element"), n = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), a = Symbol.for("react.profiler"), o = Symbol.for("react.consumer"), s = Symbol.for("react.context"), c = Symbol.for("react.forward_ref"), l = Symbol.for("react.suspense"), u = Symbol.for("react.suspense_list"), d = Symbol.for("react.memo"), f = Symbol.for("react.lazy"), p = Symbol.for("react.view_transition");
	function m(e) {
		if (typeof e == "object" && e) {
			var m = e.$$typeof;
			switch (m) {
				case t: switch (e = e.type, e) {
					case r:
					case a:
					case i:
					case l:
					case u:
					case p: return e;
					default: switch (e &&= e.$$typeof, e) {
						case s:
						case c:
						case f:
						case d:
						case o: return e;
						default: return m;
					}
				}
				case n: return m;
			}
		}
	}
	e.isFragment = function(e) {
		return m(e) === r;
	};
})), cT = (/* @__PURE__ */ n(((e, t) => {
	t.exports = sT();
})))(), lT = (e) => typeof e == "string" ? e : e ? e.displayName || e.name || "Component" : "", uT = null, dT = null, fT = (e) => {
	if (e === uT && Array.isArray(dT)) return dT;
	var t = [];
	return P.Children.forEach(e, (e) => {
		R(e) || ((0, cT.isFragment)(e) ? t = t.concat(fT(e.props.children)) : t.push(e));
	}), dT = t, uT = e, t;
};
function pT(e, t) {
	var n = [], r = [];
	return r = Array.isArray(t) ? t.map((e) => lT(e)) : [lT(t)], fT(e).forEach((e) => {
		var t = ze(e, "type.displayName") || ze(e, "type.name");
		t && r.indexOf(t) !== -1 && n.push(e);
	}), n;
}
var mT = (e) => e && typeof e == "object" && "clipDot" in e ? !!e.clipDot : !0;
// node_modules/recharts/es6/util/ActiveShapeUtils.js
function hT(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function gT(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? hT(Object(n), !0).forEach(function(t) {
			_T(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : hT(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function _T(e, t, n) {
	return (t = vT(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function vT(e) {
	var t = yT(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function yT(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function bT(e, t) {
	return gT(gT({}, t), e);
}
function xT(e) {
	return /*#__PURE__*/ (0, P.isValidElement)(e) ? e.props : e;
}
function ST(e, t) {
	return /*#__PURE__*/ (0, P.cloneElement)(e, bT(xT(e), t));
}
function CT(e) {
	if ("index" in e) {
		var t = e.index;
		return typeof t == "number" || typeof t == "string" ? t : void 0;
	}
}
function wT(e) {
	return "isActive" in e && e.isActive === !0;
}
function TT(e) {
	var t = e.option, n = e.DefaultShape, r = e.shapeProps, i = e.activeClassName, a = i === void 0 ? "recharts-active-shape" : i, o = e.inActiveClassName, s = o === void 0 ? "recharts-shape" : o, c = CT(r), l = /*#__PURE__*/ (0, P.isValidElement)(t) ? ST(t, r) : t === n ? /*#__PURE__*/ P.createElement(n, r) : typeof t == "function" ? t(r, c) : typeof t == "object" ? /*#__PURE__*/ P.createElement(n, bT(t, r)) : /*#__PURE__*/ P.createElement(n, r);
	return wT(r) ? /*#__PURE__*/ P.createElement(Ae, { className: a }, l) : /*#__PURE__*/ P.createElement(Ae, { className: s }, l);
}
// node_modules/recharts/es6/context/tooltipContext.js
var ET = (e, t, n) => {
	var r = B();
	return (i, a) => (o) => {
		e?.(i, a, o), r(M8({
			activeIndex: String(a),
			activeDataKey: t,
			activeCoordinate: i.tooltipPosition,
			activeGraphicalItemId: n
		}));
	};
}, DT = (e) => {
	var t = B();
	return (n, r) => (i) => {
		e?.(n, r, i), t(N8());
	};
}, OT = (e, t, n) => {
	var r = B();
	return (i, a) => (o) => {
		e?.(i, a, o), r(F8({
			activeIndex: String(a),
			activeDataKey: t,
			activeCoordinate: i.tooltipPosition,
			activeGraphicalItemId: n
		}));
	};
};
// node_modules/recharts/es6/state/SetTooltipEntrySettings.js
function kT(e) {
	var t = e.tooltipEntrySettings, n = B(), r = Gu(), i = (0, P.useRef)(null);
	return (0, P.useLayoutEffect)(() => {
		r || (i.current === null ? n(O8(t)) : i.current !== t && n(k8({
			prev: i.current,
			next: t
		})), i.current = t);
	}, [
		t,
		n,
		r
	]), (0, P.useLayoutEffect)(() => () => {
		i.current &&= (n(A8(i.current)), null);
	}, [n]), null;
}
// node_modules/recharts/es6/state/SetLegendPayload.js
function AT(e) {
	var t = e.legendPayload, n = B(), r = Gu(), i = (0, P.useRef)(null);
	return (0, P.useLayoutEffect)(() => {
		r || (i.current === null ? n(Bd(t)) : i.current !== t && n(Vd({
			prev: i.current,
			next: t
		})), i.current = t);
	}, [
		n,
		r,
		t
	]), (0, P.useLayoutEffect)(() => () => {
		i.current &&= (n(Hd(i.current)), null);
	}, [n]), null;
}
function jT(e) {
	var t = e.legendPayload, n = B(), r = V(q), i = (0, P.useRef)(null);
	return (0, P.useLayoutEffect)(() => {
		(r === "centric" || r === "radial") && (i.current === null ? n(Bd(t)) : i.current !== t && n(Vd({
			prev: i.current,
			next: t
		})), i.current = t);
	}, [
		n,
		r,
		t
	]), (0, P.useLayoutEffect)(() => () => {
		i.current &&= (n(Hd(i.current)), null);
	}, [n]), null;
}
// node_modules/recharts/es6/animation/matchBy.js
function MT(e, t) {
	return LT(e) || IT(e, t) || PT(e, t) || NT();
}
function NT() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function PT(e, t) {
	if (e) {
		if (typeof e == "string") return FT(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? FT(e, t) : void 0;
	}
}
function FT(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function IT(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function LT(e) {
	if (Array.isArray(e)) return e;
}
var RT = "index", zT = "append";
function BT(e, t) {
	var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [], r = [];
	for (var i of n) r.push({
		status: "removed",
		prev: i
	});
	for (var a of t.entries()) {
		var o = MT(a, 2), s = o[0], c = o[1], l = e[s];
		l == null ? r.push({
			status: "added",
			next: c
		}) : r.push({
			status: "matched",
			prev: l,
			next: c
		});
	}
	return r;
}
function VT(e, t) {
	var n = e.length / t.length;
	return BT(t.map((t, r) => e[Math.floor(r * n)]), t);
}
function HT(e, t) {
	return BT(t.map((t, n) => e[n]), t);
}
function UT(e, t) {
	for (var n = /* @__PURE__ */ new Map(), r = 0; r < e.length; r++) {
		var i = e[r];
		if (i != null) {
			var a = t(i, r);
			a != null && !n.has(a) && n.set(a, i);
		}
	}
	return n;
}
function WT(e, t, n) {
	var r = UT(e, n), i = /* @__PURE__ */ new Set(), a = t.map((e, t) => {
		var a = n(e, t);
		if (a != null) {
			var o = r.get(a);
			if (o !== void 0) return i.add(a), o;
		}
	}), o = [];
	for (var s of r) {
		var c = MT(s, 2), l = c[0], u = c[1];
		i.has(l) || o.push(u);
	}
	return BT(a, t, o);
}
function GT(e, t, n) {
	return t == null ? null : e == null ? t.map((e) => ({
		status: "added",
		next: e
	})) : n === "index" ? VT(e, t) : n === "append" ? HT(e, t) : WT(e, t, n);
}
// node_modules/recharts/es6/animation/useAnimationStartSnapshot.js
function KT(e, t) {
	var n = (0, P.useRef)(e), r = (0, P.useRef)(t.current), i = (0, P.useRef)(!0);
	n.current !== e && (n.current = e, r.current = t.current, i.current = !1);
	var a = (0, P.useCallback)(function(e, n) {
		var a = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
		n === 0 ? i.current = !0 : (n === 1 && (r.current = e), n > 0 && i.current && a && (t.current = e));
	}, [t]);
	return {
		startValue: r.current,
		syncStepValue: a
	};
}
// node_modules/recharts/es6/animation/AnimatedItems.js
function qT(e, t) {
	return QT(e) || ZT(e, t) || YT(e, t) || JT();
}
function JT() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function YT(e, t) {
	if (e) {
		if (typeof e == "string") return XT(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? XT(e, t) : void 0;
	}
}
function XT(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function ZT(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function QT(e) {
	if (Array.isArray(e)) return e;
}
function $T(e, t) {
	var n = qT((0, P.useState)(!1), 2), r = n[0], i = n[1];
	return {
		isAnimating: r,
		handleAnimationStart: (0, P.useCallback)(() => {
			typeof e == "function" && e(), i(!0);
		}, [e]),
		handleAnimationEnd: (0, P.useCallback)(() => {
			typeof t == "function" && t(), i(!1);
		}, [t])
	};
}
function eE(e) {
	var t = e.animationInput, n = e.animationIdPrefix, r = e.items, i = e.previousItemsRef, a = e.isAnimationActive, o = e.animationBegin, s = e.animationDuration, c = e.animationEasing, l = e.onAnimationStart, u = e.onAnimationEnd, d = e.animationInterpolateFn, f = e.animationMatchBy, p = e.shouldUpdatePreviousRef, m = e.children, h = e.layout, g = Km(t, n), _ = KT(g, i), v = _.startValue ?? null, y = GT(v, r, f ?? RT);
	return /*#__PURE__*/ P.createElement(Gm, {
		animationId: g,
		begin: o,
		duration: s,
		isActive: a,
		easing: c,
		onAnimationEnd: u,
		onAnimationStart: l,
		key: g
	}, (e) => {
		var t = v == null, n = r == null ? r : d(y, e, h), i = p ? p(e) : e > 0;
		return _.syncStepValue(n, e, i), n == null ? null : m(n, e, t);
	});
}
// node_modules/recharts/es6/context/RegisterGraphicalItemId.js
var tE = /*#__PURE__*/ (0, P.createContext)(void 0), nE = (e) => {
	var t = e.id, n = e.type, r = e.children, i = rr(`recharts-${n}`, t);
	return /*#__PURE__*/ P.createElement(tE.Provider, { value: i }, r(i));
}, rE = Gc({
	name: "graphicalItems",
	initialState: {
		cartesianItems: [],
		polarItems: []
	},
	reducers: {
		addCartesianGraphicalItem: {
			reducer(e, t) {
				e.cartesianItems.push(U(t.payload));
			},
			prepare: W()
		},
		replaceCartesianGraphicalItem: {
			reducer(e, t) {
				var n = t.payload, r = n.prev, i = n.next, a = _c(e).cartesianItems.indexOf(U(r));
				a > -1 && (e.cartesianItems[a] = U(i));
			},
			prepare: W()
		},
		removeCartesianGraphicalItem: {
			reducer(e, t) {
				var n = _c(e).cartesianItems.indexOf(U(t.payload));
				n > -1 && e.cartesianItems.splice(n, 1);
			},
			prepare: W()
		},
		addPolarGraphicalItem: {
			reducer(e, t) {
				e.polarItems.push(U(t.payload));
			},
			prepare: W()
		},
		removePolarGraphicalItem: {
			reducer(e, t) {
				var n = _c(e).polarItems.indexOf(U(t.payload));
				n > -1 && e.polarItems.splice(n, 1);
			},
			prepare: W()
		},
		replacePolarGraphicalItem: {
			reducer(e, t) {
				var n = t.payload, r = n.prev, i = n.next, a = _c(e).polarItems.indexOf(U(r));
				a > -1 && (e.polarItems[a] = U(i));
			},
			prepare: W()
		}
	}
}), iE = rE.actions, aE = iE.addCartesianGraphicalItem, oE = iE.replaceCartesianGraphicalItem, sE = iE.removeCartesianGraphicalItem, cE = iE.addPolarGraphicalItem, lE = iE.removePolarGraphicalItem, uE = iE.replacePolarGraphicalItem, dE = rE.reducer, fE = /*#__PURE__*/ (0, P.memo)((e) => {
	var t = B(), n = (0, P.useRef)(null);
	return (0, P.useLayoutEffect)(() => {
		n.current === null ? t(aE(e)) : n.current !== e && t(oE({
			prev: n.current,
			next: e
		})), n.current = e;
	}, [t, e]), (0, P.useLayoutEffect)(() => () => {
		n.current &&= (t(sE(n.current)), null);
	}, [t]), null;
}), pE = /*#__PURE__*/ (0, P.memo)((e) => {
	var t = B(), n = (0, P.useRef)(null);
	return (0, P.useLayoutEffect)(() => {
		n.current === null ? t(cE(e)) : n.current !== e && t(uE({
			prev: n.current,
			next: e
		})), n.current = e;
	}, [t, e]), (0, P.useLayoutEffect)(() => () => {
		n.current &&= (t(lE(n.current)), null);
	}, [t]), null;
}), mE = ["fill", "stroke"], hE = [
	"id",
	"ref",
	"key"
], gE = ["fill"];
function _E(e, t) {
	return SE(e) || xE(e, t) || yE(e, t) || vE();
}
function vE() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function yE(e, t) {
	if (e) {
		if (typeof e == "string") return bE(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? bE(e, t) : void 0;
	}
}
function bE(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function xE(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function SE(e) {
	if (Array.isArray(e)) return e;
}
function CE(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function wE(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? CE(Object(n), !0).forEach(function(t) {
			TE(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : CE(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function TE(e, t, n) {
	return (t = EE(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function EE(e) {
	var t = DE(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function DE(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function OE(e, t) {
	if (e == null) return {};
	var n, r, i = kE(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function kE(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function AE(e) {
	return typeof e != "object" || !e ? !1 : kr(e).color != null || Reflect.get(e, "stroke") != null;
}
var jE = /* @__PURE__ */ new WeakMap();
function ME(e) {
	if (e != null) {
		var t = jE.get(e);
		if (t != null) return t;
		e.fill, e.stroke;
		var n = OE(e, mE);
		return jE.set(e, n), n;
	}
}
function NE(e) {
	var t = {};
	if (e == null) return t;
	var n = kr(e).color;
	return n != null && (t.fill = n), e.fillOpacity != null && (t.fillOpacity = e.fillOpacity), e.stroke != null && (t.stroke = e.stroke), e.strokeOpacity != null && (t.strokeOpacity = e.strokeOpacity), e.strokeWidth != null && (t.strokeWidth = e.strokeWidth), e.strokeDasharray != null && (t.strokeDasharray = e.strokeDasharray), t;
}
function PE(e) {
	return {
		fill: e.fill,
		stroke: e.stroke
	};
}
function FE(e) {
	var t = ar() != null, n = e.fill, r = e.stroke;
	return (0, P.useMemo)(() => t ? PE({
		fill: n,
		stroke: r
	}) : void 0, [
		t,
		n,
		r
	]);
}
function IE(e, t) {
	if (t != null && AE(e)) return t;
}
function LE(e) {
	var t = _e(e) ?? {};
	t.id, t.ref, t.key;
	var n = OE(t, hE);
	if (n.fill != null && typeof n.fill != "string") {
		n.fill;
		var r = OE(n, gE), i = kr(e).color;
		return i == null ? r : wE(wE({}, r), {}, { fill: i });
	}
	return n;
}
function RE(e, t) {
	if (typeof e == "object" && e) {
		if (t === "fill") return kr(e).color;
		var n = Reflect.get(e, t);
		return typeof n == "string" ? n : void 0;
	}
}
function zE(e, t, n, r) {
	var i = IE(e, r) ?? {
		fill: t,
		stroke: n
	}, a = typeof e == "object" && e && "style" in e ? e.style : void 0;
	return {
		fill: RE(a, "fill") ?? RE(e, "fill") ?? i.fill,
		stroke: RE(a, "stroke") ?? RE(e, "stroke") ?? i.stroke
	};
}
function BE(e, t, n, r) {
	var i = zE(e, t, n, r);
	return i.fill ?? i.stroke;
}
function VE(e) {
	return Object.fromEntries(Object.entries(e).filter((e) => {
		var t = _E(e, 1)[0];
		return t === "name" || !me(t) && !he(t);
	}));
}
// node_modules/recharts/es6/theme/activeStyles.js
function HE(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function UE(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? HE(Object(n), !0).forEach(function(t) {
			WE(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : HE(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function WE(e, t, n) {
	return (t = GE(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function GE(e) {
	var t = KE(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function KE(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function qE(e, t) {
	if (e == null || typeof t != "object" || !t) return e;
	var n = t.fillOpacity, r = t.strokeOpacity, i = t.strokeWidth, a = t.strokeDasharray, o = AE(t) ? ME(e) : e;
	if (n == null && r == null && i == null && a == null) return Object.keys(o).length > 0 ? o : void 0;
	var s = UE({}, o);
	return n != null && delete s.fillOpacity, r != null && delete s.strokeOpacity, i != null && delete s.strokeWidth, a != null && delete s.strokeDasharray, Object.keys(s).length > 0 ? s : void 0;
}
function JE(e, t) {
	var n = ar(), r = n == null ? void 0 : e(n)?.active;
	return AE(t) ? ME(r) : r;
}
function YE(e, t, n) {
	var r = AE(n) ? ME(t) : t;
	if (e === !0 || typeof e == "string") return r;
	if (typeof e == "object" && e && !/*#__PURE__*/ (0, P.isValidElement)(e)) return qE(r, e);
}
// node_modules/recharts/es6/shape/DotSymbol.js
var XE = [
	"type",
	"cx",
	"cy",
	"r",
	"className"
];
function ZE() {
	return ZE = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, ZE.apply(null, arguments);
}
function QE(e, t) {
	if (e == null) return {};
	var n, r, i = $E(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function $E(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function eD(e) {
	if (typeof e == "string") return e;
	if (typeof e == "object" && e && !/*#__PURE__*/ (0, P.isValidElement)(e) && typeof e.symbol == "string") return e.symbol;
}
function tD(e, t) {
	if (typeof e == "object" && e && !/*#__PURE__*/ (0, P.isValidElement)(e)) {
		var n = e[t];
		return typeof n == "string" ? n : void 0;
	}
}
function nD(e) {
	return e === !0 || typeof e == "object" && !!e && !/*#__PURE__*/ (0, P.isValidElement)(e) && e.symbol == null;
}
function rD(e, t, n) {
	var r = eD(e) ?? (n && nD(e) ? "circle" : void 0);
	if (r != null && e != null) return {
		symbol: r,
		fill: tD(e, "fill") ?? t.fill,
		stroke: tD(e, "stroke") ?? t.stroke
	};
}
function iD(e, t) {
	return t && !e ? "plainline" : void 0;
}
function aD(e) {
	var t = e.type, n = e.cx, r = e.cy, i = e.r, a = e.className, o = QE(e, XE);
	return /*#__PURE__*/ P.createElement(ii, ZE({}, ge(o), oi(e), {
		className: F("recharts-dot", a),
		type: t,
		cx: n,
		cy: r,
		size: 2 * Number(i),
		sizeType: "diameter"
	}));
}
// node_modules/recharts/es6/component/Dots.js
var oD = ["points"];
function sD(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function cD(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? sD(Object(n), !0).forEach(function(t) {
			lD(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : sD(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function lD(e, t, n) {
	return (t = uD(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function uD(e) {
	var t = dD(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function dD(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function fD() {
	return fD = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, fD.apply(null, arguments);
}
function pD(e, t) {
	if (e == null) return {};
	var n, r, i = mD(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function mD(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function hD(e) {
	var t = e.option, n = e.dotProps, r = e.className;
	if (/*#__PURE__*/ (0, P.isValidElement)(t)) return /*#__PURE__*/ (0, P.cloneElement)(t, n);
	if (typeof t == "function") return t(n);
	var i = n ?? {};
	i.points;
	var a = pD(i, oD), o = F(r, typeof t == "object" ? t.className : void 0), s = eD(t);
	return s == null ? /*#__PURE__*/ P.createElement(Hw, fD({}, a, { className: o })) : /*#__PURE__*/ P.createElement(aD, fD({}, a, {
		type: s,
		className: o
	}));
}
function gD(e, t) {
	return e == null ? !1 : t ? !0 : e.length === 1;
}
function _D(e) {
	var t = e.points, n = e.dot, r = e.className, i = e.dotClassName, a = e.dataKey, o = e.baseProps, s = e.unthemedColors, c = e.needClip, l = e.clipPathId, u = e.zIndex, d = u === void 0 ? i_.scatter : u;
	if (!gD(t, n)) return null;
	var f = mT(n), p = ye(n), m = t.map((e, r) => {
		var c = LE(e.payload), l = cD(cD(cD(cD(cD({ r: 3 }, o), IE(e.payload, s)), {}, { fillOpacity: 1 }, p), c), {}, {
			index: r,
			cx: e.x ?? void 0,
			cy: e.y ?? void 0,
			dataKey: a,
			value: e.value,
			payload: e.payload,
			points: t
		}), u = typeof c.className == "string" ? c.className : void 0;
		return /*#__PURE__*/ P.createElement(hD, {
			key: `dot-${r}`,
			option: n,
			dotProps: l,
			className: F(i, u)
		});
	}), h = {};
	return c && l != null && (h.clipPath = `url(#clipPath-${f ? "" : "dots-"}${l})`), /*#__PURE__*/ P.createElement(b7, { zIndex: d }, /*#__PURE__*/ P.createElement(Ae, fD({ className: r }, h), m));
}
// node_modules/recharts/es6/component/ActivePoints.js
function vD() {
	return vD = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, vD.apply(null, arguments);
}
function yD(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function bD(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? yD(Object(n), !0).forEach(function(t) {
			xD(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : yD(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function xD(e, t, n) {
	return (t = SD(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function SD(e) {
	var t = CD(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function CD(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var wD = (e) => {
	var t = e.point, n = e.childIndex, r = e.mainColor, i = e.activeDot, a = e.themedActiveStyles, o = e.dataKey, s = e.clipPath;
	if (i === !1 || t.x == null || t.y == null) return null;
	var c = NE(t.payload), l = bD(bD(bD({}, bD(bD({
		index: n,
		dataKey: o,
		cx: t.x,
		cy: t.y,
		r: 4,
		fill: c.fill ?? r ?? "none",
		strokeWidth: 2,
		stroke: "#fff"
	}, YE(i, a, t.payload)), {}, {
		payload: t.payload,
		value: t.value
	})), _e(i)), oi(i)), u, d = eD(i);
	return u = /*#__PURE__*/ (0, P.isValidElement)(i) ? /*#__PURE__*/ (0, P.cloneElement)(i, l) : typeof i == "function" ? i(l) : d == null ? /*#__PURE__*/ P.createElement(Hw, l) : /*#__PURE__*/ P.createElement(aD, vD({}, l, { type: d })), /*#__PURE__*/ P.createElement(Ae, {
		className: "recharts-active-dot",
		clipPath: s
	}, u);
};
function TD(e) {
	var t = e.points, n = e.mainColor, r = e.activeDot, i = e.themedActiveStyles, a = e.itemDataKey, o = e.clipPath, s = e.zIndex, c = s === void 0 ? i_.activeDot : s, l = V(i5), u = q5();
	if (r === !1 || t == null || u == null || u.length === 0) return null;
	var d = t.find((e) => u.includes(e.payload));
	return R(d) ? null : /*#__PURE__*/ P.createElement(b7, { zIndex: c }, /*#__PURE__*/ P.createElement(wD, {
		point: d,
		childIndex: Number(l),
		mainColor: n,
		dataKey: a,
		activeDot: r,
		themedActiveStyles: i,
		clipPath: o
	}));
}
// node_modules/recharts/es6/theme/graphicalItemIdentity.js
function ED(e, t, n) {
	if (n <= 0) return 0;
	var r = [...t, e.dataKey].map(String);
	return Array.from(new Set(r)).sort().indexOf(String(e.dataKey)) % n;
}
// node_modules/recharts/es6/theme/useGraphicalItemIdentity.js
var DD = [], OD = () => DD;
function kD(e) {
	var t = V(ar() == null ? OD : a1) ?? DD;
	return (0, P.useCallback)((n) => {
		if (e != null) return n.graphicalItems[ED({ dataKey: e }, t, n.graphicalItems.length)];
	}, [e, t]);
}
function AD(e, t) {
	var n = kD(e), r = AE(t);
	return (0, P.useCallback)((e) => {
		var t = mr(n(e));
		return r ? ME(t) : t;
	}, [n, r]);
}
function jD(e, t) {
	var n = ar(), r = kD(e);
	if (!(n == null || AE(t))) return ur(r(n)?.fill);
}
// node_modules/recharts/es6/util/useEffectiveDataKey.js
function MD(e) {
	var t = e.dataKey, n = e.xAxisId, r = e.yAxisId, i = e.angleAxisId, a = e.radiusAxisId;
	return V((e) => i1(e, {
		dataKey: t,
		xAxisId: n,
		yAxisId: r,
		angleAxisId: i,
		radiusAxisId: a
	})) ?? t;
}
// node_modules/es-toolkit/dist/compat/predicate/isPlainObject.mjs
function ND(e) {
	if (typeof e != "object" || !e) return !1;
	if (Object.getPrototypeOf(e) === null) return !0;
	if (Object.prototype.toString.call(e) !== "[object Object]") {
		let t = e[Symbol.toStringTag];
		return t == null || !Object.getOwnPropertyDescriptor(e, Symbol.toStringTag)?.writable ? !1 : e.toString() === `[object ${t}]`;
	}
	let t = e;
	for (; Object.getPrototypeOf(t) !== null;) t = Object.getPrototypeOf(t);
	return Object.getPrototypeOf(e) === t;
}
// node_modules/es-toolkit/dist/compat/predicate/isArray.mjs
function PD(e) {
	return Array.isArray(e);
}
// node_modules/es-toolkit/dist/compat/array/flattenDepth.mjs
function FD(e, t = 1) {
	if (!Hi(e)) return [];
	let n = [], r = Math.floor(t), i = (e, t) => {
		for (let a = 0; a < e.length; a++) {
			let o = e[a];
			ID(o) && t < r ? i(o, t + 1) : n.push(o);
		}
	};
	return i(Array.from(e), 0), n;
}
function ID(e) {
	return PD(e) || Va(e) || !!(e && e[Symbol.isConcatSpreadable]);
}
// node_modules/es-toolkit/dist/compat/array/flatten.mjs
function LD(e) {
	return FD(e, 1);
}
// node_modules/es-toolkit/dist/compat/object/unset.mjs
function RD(e, t) {
	if (e == null) return !0;
	switch (typeof t) {
		case "symbol":
		case "number":
		case "object":
			if (Array.isArray(t)) return zD(e, t);
			if (typeof t == "number" ? t = Pe(t) : typeof t == "object" && (t = Object.is(t?.valueOf(), -0) ? "-0" : String(t)), je(t)) return !1;
			if (e?.[t] === void 0) return !0;
			try {
				return delete e[t], !0;
			} catch {
				return !1;
			}
		case "string":
			if (e?.[t] === void 0 && Ne(t) && !Object.hasOwn(e, t)) return zD(e, Re(t));
			if (je(t)) return !1;
			try {
				return delete e[t], !0;
			} catch {
				return !1;
			}
	}
}
function zD(e, t) {
	let n = t.length === 1 ? e : ze(e, t.slice(0, -1)), r = t[t.length - 1];
	if (n?.[r] === void 0) return !0;
	if (je(r)) return !1;
	try {
		return delete n[r], !0;
	} catch {
		return !1;
	}
}
// node_modules/es-toolkit/dist/compat/_internal/isPrototype.mjs
function BD(e) {
	let t = e?.constructor;
	return e === (typeof t == "function" ? t.prototype : Object.prototype);
}
// node_modules/es-toolkit/dist/compat/predicate/isTypedArray.mjs
function VD(e) {
	return Gi(e);
}
// node_modules/es-toolkit/dist/compat/util/toInteger.mjs
function HD(e) {
	let t = og(e), n = t % 1;
	return n ? t - n : t;
}
// node_modules/es-toolkit/dist/compat/util/times.mjs
function UD(e, t) {
	if (e = HD(e), e < 1 || !Number.isSafeInteger(e)) return [];
	let n = Array(e);
	for (let r = 0; r < e; r++) n[r] = typeof t == "function" ? t(r) : r;
	return n;
}
// node_modules/es-toolkit/dist/compat/object/keysIn.mjs
function WD(e) {
	if (e == null) return [];
	switch (typeof e) {
		case "object":
		case "function": return Hi(e) ? qD(e) : BD(e) ? KD(e) : GD(e);
		default: return GD(Object(e));
	}
}
function GD(e) {
	let t = [];
	for (let n in e) t.push(n);
	return t;
}
function KD(e) {
	return GD(e).filter((e) => e !== "constructor");
}
function qD(e) {
	let t = UD(e.length, (e) => `${e}`), n = new Set(t);
	xa(e) && (n.add("offset"), n.add("parent")), VD(e) && (n.add("buffer"), n.add("byteLength"), n.add("byteOffset"));
	let r = GD(e).filter((e) => !n.has(e));
	return Array.isArray(e) ? [...t, ...r] : [...t.filter((t) => Object.hasOwn(e, t)), ...r];
}
// node_modules/es-toolkit/dist/compat/_internal/getSymbolsIn.mjs
function JD(e) {
	let t = [];
	for (; e;) t.push(...Ki(e)), e = Object.getPrototypeOf(e);
	return t;
}
// node_modules/es-toolkit/dist/compat/object/omit.mjs
function YD(e, ...t) {
	if (e == null) return {};
	t = LD(t);
	let n = XD(e, t);
	for (let e = 0; e < t.length; e++) {
		let r = t[e];
		switch (typeof r) {
			case "object":
				if (Array.isArray(r)) RD(n, r);
				else {
					let e = Array.from(r);
					for (let t = 0; t < e.length; t++) RD(n, e[t]);
				}
				break;
			case "string":
			case "symbol":
			case "number": RD(n, r);
		}
	}
	return n;
}
function XD(e, t) {
	return t.some((e) => Array.isArray(e) || Ne(e)) ? QD(e) : ZD(e);
}
function ZD(e) {
	let t = {}, n = [...WD(e), ...JD(e)];
	for (let r = 0; r < n.length; r++) {
		let i = n[r];
		t[i] = e[i];
	}
	return t;
}
function QD(e) {
	let t = {}, n = [...WD(e), ...JD(e)];
	for (let r = 0; r < n.length; r++) {
		let i = n[r];
		t[i] = La(e[i], (e) => {
			if (!ND(e)) return e;
		});
	}
	return t;
}
// node_modules/recharts/es6/state/selectors/combiners/combineBarSizeList.js
function $D(e, t) {
	return iO(e) || rO(e, t) || tO(e, t) || eO();
}
function eO() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function tO(e, t) {
	if (e) {
		if (typeof e == "string") return nO(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? nO(e, t) : void 0;
	}
}
function nO(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function rO(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function iO(e) {
	if (Array.isArray(e)) return e;
}
var aO = (e, t, n) => {
	var r = n ?? e;
	if (!R(r)) return Xe(r, t, 0);
}, oO = (e, t, n) => {
	var r = {}, i = e.filter(A_), a = e.filter((e) => e.stackId == null), o = i.reduce((e, t) => {
		var n = e[t.stackId];
		return n ??= [], n.push(t), e[t.stackId] = n, e;
	}, r), s = Object.entries(o).map((e) => {
		var r = $D(e, 2), i = r[0], a = r[1];
		return {
			stackId: i,
			dataKeys: a.map((e) => e.dataKey),
			barSize: aO(t, n, a[0]?.barSize)
		};
	}), c = a.map((e) => ({
		stackId: void 0,
		dataKeys: [e.dataKey].filter((e) => e != null),
		barSize: aO(t, n, e.barSize)
	}));
	return [...s, ...c];
};
// node_modules/recharts/es6/state/selectors/combiners/combineAllBarPositions.js
function sO(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function cO(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? sO(Object(n), !0).forEach(function(t) {
			lO(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : sO(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function lO(e, t, n) {
	return (t = uO(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function uO(e) {
	var t = dO(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function dO(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function fO(e, t, n, r, i) {
	var a = r.length;
	if (!(a < 1)) {
		var o = Xe(e, n, 0, !0), s, c = [];
		if (G(r[0]?.barSize)) {
			var l = !1, u = n / a, d = r.reduce((e, t) => e + (t.barSize || 0), 0);
			d += (a - 1) * o, d >= n && (d -= (a - 1) * o, o = 0), d >= n && u > 0 && (l = !0, u *= .9, d = a * u);
			var f = {
				offset: Math.round((n - d) / 2) - o,
				size: 0
			};
			s = r.reduce((e, t) => {
				var n = {
					stackId: t.stackId,
					dataKeys: t.dataKeys,
					position: {
						offset: f.offset + f.size + o,
						size: l ? u : t.barSize ?? 0
					}
				}, r = [...e, n];
				return f = n.position, r;
			}, c);
		} else {
			var p = Xe(t, n, 0, !0);
			n - 2 * p - (a - 1) * o <= 0 && (o = 0);
			var m = (n - 2 * p - (a - 1) * o) / a;
			m > 1 && (m = Math.round(m));
			var h = G(i) ? Math.min(m, i) : m;
			s = r.reduce((e, t, n) => [...e, {
				stackId: t.stackId,
				dataKeys: t.dataKeys,
				position: {
					offset: p + a * (m - h) / 2 + (h + o) * n,
					size: h
				}
			}], c);
		}
		return s;
	}
}
var pO = (e, t, n, r, i, a, o) => {
	var s = R(o) ? t : o, c = fO(n, r, i === a ? a : i, e, s);
	return i !== a && c != null && (c = c.map((e) => cO(cO({}, e), {}, { position: cO(cO({}, e.position), {}, { offset: e.position.offset - i / 2 }) }))), c;
}, mO = (e, t) => {
	var n = O_(t);
	if (e && n != null && t != null) {
		var r = t.stackId;
		if (r != null) {
			var i = e[r];
			if (i) {
				var a = i.stackedData;
				if (a) return a.find((e) => e.key === n);
			}
		}
	}
}, hO = (e, t) => {
	if (e != null && t != null) {
		var n = e.find((e) => e.stackId === t.stackId && t.dataKey != null && e.dataKeys.includes(t.dataKey));
		if (n != null) return n.position;
	}
};
// node_modules/recharts/es6/zIndex/getZIndexFromUnknown.js
function gO(e, t) {
	return e && typeof e == "object" && "zIndex" in e && typeof e.zIndex == "number" && G(e.zIndex) ? e.zIndex : t;
}
// node_modules/recharts/es6/context/chartDataContext.js
var _O = (e) => {
	var t = e.chartData, n = B(), r = Gu();
	return (0, P.useEffect)(() => r ? () => {} : (n(kg(t)), () => {
		n(kg(void 0));
	}), [
		t,
		n,
		r
	]), null;
}, vO = {
	x: 0,
	y: 0,
	width: 0,
	height: 0,
	padding: {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0
	}
}, yO = Gc({
	name: "brush",
	initialState: vO,
	reducers: { setBrushSettings(e, t) {
		return t.payload == null ? vO : t.payload;
	} }
});
yO.actions.setBrushSettings;
var bO = yO.reducer, xO = (e, t) => {
	var n = e.x, r = e.y, i = t.x, a = t.y;
	return {
		x: Math.min(n, i),
		y: Math.min(r, a),
		width: Math.abs(i - n),
		height: Math.abs(a - r)
	};
}, SO = (e) => {
	var t = e.x1, n = e.y1, r = e.x2, i = e.y2;
	return xO({
		x: t,
		y: n
	}, {
		x: r,
		y: i
	});
};
function CO(e) {
	return (e % 180 + 180) % 180;
}
var wO = function(e) {
	var t = e.width, n = e.height, r = CO(arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0) * Math.PI / 180, i = Math.atan(n / t), a = r > i && r < Math.PI - i ? n / Math.sin(r) : t / Math.cos(r);
	return Math.abs(a);
}, TO = Gc({
	name: "referenceElements",
	initialState: {
		dots: [],
		areas: [],
		lines: []
	},
	reducers: {
		addDot: (e, t) => {
			e.dots.push(t.payload);
		},
		removeDot: (e, t) => {
			var n = _c(e).dots.findIndex((e) => e === t.payload);
			n !== -1 && e.dots.splice(n, 1);
		},
		addArea: (e, t) => {
			e.areas.push(t.payload);
		},
		removeArea: (e, t) => {
			var n = _c(e).areas.findIndex((e) => e === t.payload);
			n !== -1 && e.areas.splice(n, 1);
		},
		addLine: (e, t) => {
			e.lines.push(U(t.payload));
		},
		removeLine: (e, t) => {
			var n = _c(e).lines.findIndex((e) => e === t.payload);
			n !== -1 && e.lines.splice(n, 1);
		}
	}
}), EO = TO.actions;
EO.addDot, EO.removeDot, EO.addArea, EO.removeArea;
var DO = EO.addLine, OO = EO.removeLine, kO = TO.reducer, AO = class {
	constructor(e) {
		var t = e.x, n = e.y;
		this.xAxisScale = t, this.yAxisScale = n;
	}
	map(e, t) {
		var n = t.position;
		return {
			x: this.xAxisScale.map(e.x, { position: n }) ?? 0,
			y: this.yAxisScale.map(e.y, { position: n }) ?? 0
		};
	}
	mapWithFallback(e, t) {
		var n = t.position, r = t.fallback, i = r === "rangeMin" ? this.yAxisScale.rangeMin() : r === "rangeMax" ? this.yAxisScale.rangeMax() : 0, a = r === "rangeMin" ? this.xAxisScale.rangeMin() : r === "rangeMax" ? this.xAxisScale.rangeMax() : 0;
		return {
			x: this.xAxisScale.map(e.x, { position: n }) ?? a,
			y: this.yAxisScale.map(e.y, { position: n }) ?? i
		};
	}
	isInRange(e) {
		var t = e.x, n = e.y, r = t == null || this.xAxisScale.isInRange(t), i = n == null || this.yAxisScale.isInRange(n);
		return r && i;
	}
};
// node_modules/recharts/es6/cartesian/ReferenceLine.js
function jO(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function MO(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? jO(Object(n), !0).forEach(function(t) {
			NO(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : jO(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function NO(e, t, n) {
	return (t = PO(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function PO(e) {
	var t = FO(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function FO(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function IO() {
	return IO = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, IO.apply(null, arguments);
}
var LO = (e, t) => {
	var n;
	if (/*#__PURE__*/ P.isValidElement(e)) n = /*#__PURE__*/ P.cloneElement(e, t);
	else if (typeof e == "function") n = e(t);
	else {
		if (!G(t.x1) || !G(t.y1) || !G(t.x2) || !G(t.y2)) return null;
		n = /*#__PURE__*/ P.createElement("line", IO({}, t, { className: "recharts-reference-line-line" }));
	}
	return n;
}, RO = (e, t, n, r, i, a) => {
	var o = a.x, s = a.width, c = i.map(e, { position: n });
	if (!G(c) || t === "discard" && !i.isInRange(c)) return null;
	var l = [{
		x: o + s,
		y: c
	}, {
		x: o,
		y: c
	}];
	return r === "left" ? l.reverse() : l;
}, zO = (e, t, n, r, i, a) => {
	var o = a.y, s = a.height, c = i.map(e, { position: n });
	if (!G(c) || t === "discard" && !i.isInRange(c)) return null;
	var l = [{
		x: c,
		y: o + s
	}, {
		x: c,
		y: o
	}];
	return r === "top" ? l.reverse() : l;
}, BO = (e, t, n, r) => {
	var i = [r.mapWithFallback(e[0], {
		position: n,
		fallback: "rangeMin"
	}), r.mapWithFallback(e[1], {
		position: n,
		fallback: "rangeMax"
	})];
	return t === "discard" && i.some((e) => !r.isInRange(e)) ? null : i;
}, VO = (e, t, n, r, i, a, o) => {
	var s = o.x, c = o.y, l = o.segment, u = o.ifOverflow, d = qe(s);
	if (qe(c)) return RO(c, u, r, a, t, n);
	if (d) return zO(s, u, r, i, e, n);
	if (l != null && l.length === 2) {
		var f = (e, t) => e != null && !G(t.map(e, { position: r }));
		return l.some((n) => f(n.x, e) || f(n.y, t)) ? null : BO(l, u, r, new AO({
			x: e,
			y: t
		}));
	}
	return null;
};
function HO(e) {
	var t = B();
	return (0, P.useEffect)(() => (t(DO(e)), () => {
		t(OO(e));
	})), null;
}
function UO(e) {
	var t = e.xAxisId, n = e.yAxisId, r = e.shape, i = e.className, a = e.ifOverflow, o = Gu(), s = n7(), c = V((e) => c6(e, t)), l = V((e) => d6(e, n)), u = V((e) => Kb(e, "xAxis", t, o)), d = V((e) => Kb(e, "yAxis", n, o)), f = wd();
	if (!s || !f || c == null || l == null || u == null || d == null) return null;
	var p = VO(u, d, f, e.position, c.orientation, l.orientation, e);
	if (!p) return null;
	var m = p[0], h = p[1];
	if (m == null || h == null) return null;
	var g = m.x, _ = m.y, v = h.x, y = h.y, b = MO(MO({ clipPath: a === "hidden" ? `url(#${s})` : void 0 }, ve(e)), {}, {
		x1: g,
		y1: _,
		x2: v,
		y2: y
	}), x = SO({
		x1: g,
		y1: _,
		x2: v,
		y2: y
	});
	return /*#__PURE__*/ P.createElement(b7, { zIndex: e.zIndex }, /*#__PURE__*/ P.createElement(Ae, { className: F("recharts-reference-line", i) }, LO(r, b), /*#__PURE__*/ P.createElement(nw, IO({}, x, {
		lowerWidth: x.width,
		upperWidth: x.width
	}), /*#__PURE__*/ P.createElement(_w, { label: e.label }), e.children)));
}
var WO = {
	ifOverflow: "discard",
	xAxisId: 0,
	yAxisId: 0,
	label: !1,
	position: "middle",
	zIndex: i_.line
}, GO = {
	fill: "none",
	stroke: "#ccc",
	fillOpacity: 1,
	strokeWidth: 1
};
function KO(e) {
	var t = gi((e) => mr(e.reference), e, GO), n = mi(MO(MO({}, e), t), WO);
	return /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(HO, {
		yAxisId: n.yAxisId,
		xAxisId: n.xAxisId,
		ifOverflow: n.ifOverflow,
		x: n.x,
		y: n.y,
		segment: n.segment
	}), /*#__PURE__*/ P.createElement(UO, n));
}
KO.displayName = "ReferenceLine";
// node_modules/es-toolkit/dist/function/noop.mjs
function qO() {}
// node_modules/es-toolkit/dist/predicate/isPlainObject.mjs
function JO(e) {
	if (!e || typeof e != "object") return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null ? !1 : Object.prototype.toString.call(e) === "[object Object]";
}
// node_modules/es-toolkit/dist/predicate/isEqualWith.mjs
function YO(e, t, n) {
	return XO(e, t, void 0, void 0, void 0, void 0, n);
}
function XO(e, t, n, r, i, a, o) {
	let s = o(e, t, n, r, i, a);
	if (s !== void 0) return s;
	if (typeof e == typeof t) switch (typeof e) {
		case "bigint":
		case "string":
		case "boolean":
		case "symbol":
		case "undefined": return e === t;
		case "number": return e === t || Object.is(e, t);
		case "function": return e === t;
		case "object": return ZO(e, t, a, o);
	}
	return ZO(e, t, a, o);
}
function ZO(e, t, n, r) {
	if (Object.is(e, t)) return !0;
	let i = qi(e), a = qi(t);
	if (i === "[object Arguments]" && (i = oa), a === "[object Arguments]" && (a = oa), i !== a) return !1;
	switch (i) {
		case Yi: return e.toString() === t.toString();
		case Xi: return Da(e.valueOf(), t.valueOf());
		case Zi:
		case ea:
		case $i: return Object.is(e.valueOf(), t.valueOf());
		case Ji: return e.source === t.source && e.flags === t.flags;
		case ia: return e === t;
	}
	n ??= /* @__PURE__ */ new Map();
	let o = n.get(e), s = n.get(t);
	if (o != null && s != null) return o === t;
	n.set(e, t), n.set(t, e);
	try {
		switch (i) {
			case ta:
				if (e.size !== t.size) return !1;
				for (let [i, a] of e.entries()) if (!t.has(i) || !XO(a, t.get(i), i, e, t, n, r)) return !1;
				return !0;
			case na: {
				if (e.size !== t.size) return !1;
				let i = Array.from(e.values()), a = Array.from(t.values());
				for (let o = 0; o < i.length; o++) {
					let s = i[o], c = a.findIndex((i) => XO(s, i, void 0, e, t, n, r));
					if (c === -1) return !1;
					a.splice(c, 1);
				}
				return !0;
			}
			case ra:
			case la:
			case ua:
			case da:
			case fa:
			case pa:
			case ma:
			case ha:
			case ga:
			case _a:
			case va:
			case ya:
				if (xa(e) !== xa(t) || e.length !== t.length) return !1;
				for (let i = 0; i < e.length; i++) if (!XO(e[i], t[i], i, e, t, n, r)) return !1;
				return !0;
			case aa: return e.byteLength === t.byteLength && ZO(new Uint8Array(e), new Uint8Array(t), n, r);
			case ca: return e.byteLength !== t.byteLength || e.byteOffset !== t.byteOffset ? !1 : ZO(new Uint8Array(e), new Uint8Array(t), n, r);
			case sa: return e.name === t.name && e.message === t.message;
			case oa: {
				if (!(ZO(e.constructor, t.constructor, n, r) || JO(e) && JO(t))) return !1;
				let i = [...Object.keys(e), ...Ki(e)], a = [...Object.keys(t), ...Ki(t)];
				if (i.length !== a.length) return !1;
				for (let a = 0; a < i.length; a++) {
					let o = i[a], s = e[o];
					if (!Object.hasOwn(t, o) || !XO(s, t[o], o, e, t, n, r)) return !1;
				}
				return !0;
			}
			default: return !1;
		}
	} finally {
		n.delete(e), n.delete(t);
	}
}
// node_modules/es-toolkit/dist/predicate/isEqual.mjs
function QO(e, t) {
	return YO(e, t, qO);
}
// node_modules/recharts/es6/util/getEveryNth.js
function $O(e, t) {
	if (t < 1) return [];
	if (t === 1) return e;
	for (var n = [], r = 0; r < e.length; r += t) {
		var i = e[r];
		i !== void 0 && n.push(i);
	}
	return n;
}
// node_modules/recharts/es6/util/TickUtils.js
function ek(e, t, n) {
	return wO({
		width: e.width + t.width,
		height: e.height + t.height
	}, n);
}
function tk(e, t, n) {
	var r = n === "width", i = e.x, a = e.y, o = e.width, s = e.height;
	return t === 1 ? {
		start: r ? i : a,
		end: r ? i + o : a + s
	} : {
		start: r ? i + o : a + s,
		end: r ? i : a
	};
}
function nk(e, t, n, r, i) {
	if (e * t < e * r || e * t > e * i) return !1;
	var a = n();
	return e * (t - e * a / 2 - r) >= 0 && e * (t + e * a / 2 - i) <= 0;
}
function rk(e, t) {
	return $O(e, t + 1);
}
// node_modules/recharts/es6/cartesian/getEquidistantTicks.js
function ik(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ak(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? ik(Object(n), !0).forEach(function(t) {
			ok(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : ik(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ok(e, t, n) {
	return (t = sk(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function sk(e) {
	var t = ck(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function ck(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function lk(e, t, n, r, i) {
	for (var a = (r || []).slice(), o = t.start, s = t.end, c = 0, l = 1, u = o, d, f = function() {
		var t = r?.[c];
		if (t === void 0) {
			var a = $O(r, l), f = a[0];
			return d == null || f == null ? { v: a } : { v: [ak(ak({}, f), {}, { tickCoord: d }), ...a.slice(1)] };
		}
		var p = c, m, h = () => (m === void 0 && (m = n(t, p)), m), g = t.coordinate;
		if (c === 0) {
			var _ = e * (g - e * h() / 2 - u);
			_ < 0 && (g -= _ * e, d = g);
		}
		var v = c === 0 || nk(e, g, h, u, s);
		v || (c = 0, u = o, l += 1), v && (u = g + e * (h() / 2 + i), c += l);
	}, p; l <= a.length;) if (p = f(), p) return p.v;
	return [];
}
function uk(e, t, n, r, i) {
	var a = (r || []).slice().length;
	if (a === 0) return [];
	for (var o = t.start, s = t.end, c = 1; c <= a; c++) {
		for (var l = (a - 1) % c, u = o, d = !0, f = void 0, p = function() {
			var t = r[h];
			if (t == null) return 0;
			var o = h, c, p = () => (c === void 0 && (c = n(t, o)), c), m = t.coordinate;
			if (h === a - 1) {
				var g = e * (m + e * p() / 2 - s);
				g > 0 && (m -= g * e), f = m;
			}
			var _ = h === l || nk(e, m, p, u, s);
			if (!_) return d = !1, 1;
			_ && (u = m + e * (p() / 2 + i));
		}, m, h = l; h < a && (m = p(), m === 0 || m !== 1); h += c);
		if (d) {
			for (var g = [], _ = l; _ < a; _ += c) {
				var v = r[_];
				v != null && g.push(_ === a - 1 && f != null ? ak(ak({}, v), {}, { tickCoord: f }) : v);
			}
			return g;
		}
	}
	return [];
}
// node_modules/recharts/es6/cartesian/getTicks.js
function dk(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function fk(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? dk(Object(n), !0).forEach(function(t) {
			pk(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : dk(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function pk(e, t, n) {
	return (t = mk(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function mk(e) {
	var t = hk(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function hk(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function gk(e, t, n, r, i) {
	for (var a = (r || []).slice(), o = a.length, s = t.start, c = t.end, l = function(t) {
		var r = a[t];
		if (r == null) return 1;
		var l = r, u, d = () => (u === void 0 && (u = n(r, t)), u);
		if (t === o - 1) {
			var f = e * (l.coordinate + e * d() / 2 - c);
			a[t] = l = fk(fk({}, l), {}, { tickCoord: f > 0 ? l.coordinate - f * e : l.coordinate });
		} else a[t] = l = fk(fk({}, l), {}, { tickCoord: l.coordinate });
		l.tickCoord != null && nk(e, l.tickCoord, d, s, c) && (c = l.tickCoord - e * (d() / 2 + i), a[t] = fk(fk({}, l), {}, { isShow: !0 }));
	}, u = o - 1; u >= 0; u--) if (l(u)) continue;
	return a;
}
function _k(e, t, n, r, i, a) {
	var o = (r || []).slice(), s = o.length, c = t.start, l = t.end;
	if (a) {
		var u = r[s - 1];
		if (u != null) {
			var d = n(u, s - 1), f = e * (u.coordinate + e * d / 2 - l);
			o[s - 1] = u = fk(fk({}, u), {}, { tickCoord: f > 0 ? u.coordinate - f * e : u.coordinate }), u.tickCoord != null && nk(e, u.tickCoord, () => d, c, l) && (l = u.tickCoord - e * (d / 2 + i), o[s - 1] = fk(fk({}, u), {}, { isShow: !0 }));
		}
	}
	for (var p = a ? s - 1 : s, m = function(t) {
		var r = o[t];
		if (r == null) return 1;
		var a = r, s, u = () => (s === void 0 && (s = n(r, t)), s);
		if (t === 0) {
			var d = e * (a.coordinate - e * u() / 2 - c);
			o[t] = a = fk(fk({}, a), {}, { tickCoord: d < 0 ? a.coordinate - d * e : a.coordinate });
		} else o[t] = a = fk(fk({}, a), {}, { tickCoord: a.coordinate });
		a.tickCoord != null && nk(e, a.tickCoord, u, c, l) && (c = a.tickCoord + e * (u() / 2 + i), o[t] = fk(fk({}, a), {}, { isShow: !0 }));
	}, h = 0; h < p; h++) if (m(h)) continue;
	return o;
}
function vk(e, t, n) {
	var r = e.tick, i = e.ticks, a = e.viewBox, o = e.minTickGap, s = e.orientation, c = e.interval, l = e.tickFormatter, u = e.unit, d = e.angle;
	if (!i || !i.length || !r) return [];
	if (I(c) || hp.isSsr) return rk(i, I(c) ? c : 0) ?? [];
	var f = [], p = s === "top" || s === "bottom" ? "width" : "height", m = u && p === "width" ? j9(u, {
		fontSize: t,
		letterSpacing: n
	}) : {
		width: 0,
		height: 0
	}, h = (e, r) => {
		var i = typeof l == "function" ? l(e.value, r) : e.value;
		return p === "width" ? ek(j9(i, {
			fontSize: t,
			letterSpacing: n
		}), m, d) : j9(i, {
			fontSize: t,
			letterSpacing: n
		})[p];
	}, g = i[0], _ = i[1], v = i.length >= 2 && g != null && _ != null ? We(_.coordinate - g.coordinate) : 1, y = tk(a, v, p);
	return c === "equidistantPreserveStart" ? lk(v, y, h, i, o) : c === "equidistantPreserveEnd" ? uk(v, y, h, i, o) : (f = c === "preserveStart" || c === "preserveStartEnd" ? _k(v, y, h, i, o, c === "preserveStartEnd") : gk(v, y, h, i, o), f.filter((e) => e.isShow));
}
// node_modules/recharts/es6/util/YAxisUtils.js
var yk = (e) => {
	var t = e.ticks, n = e.label, r = e.labelGapWithTick, i = r === void 0 ? 5 : r, a = e.tickSize, o = a === void 0 ? 0 : a, s = e.tickMargin, c = s === void 0 ? 0 : s, l = 0;
	if (t) {
		Array.from(t).forEach((e) => {
			if (e) {
				var t = e.getBoundingClientRect();
				t.width > l && (l = t.width);
			}
		});
		var u = n ? n.getBoundingClientRect().width : 0, d = o + c, f = l + d + u + (n ? i : 0);
		return Math.round(f);
	}
	return 0;
}, bk = (e) => {
	var t = e.ticks, n = e.label, r = e.labelGapWithTick, i = r === void 0 ? 5 : r, a = e.tickSize, o = a === void 0 ? 0 : a, s = e.tickMargin, c = s === void 0 ? 0 : s, l = 0;
	if (t) {
		Array.from(t).forEach((e) => {
			if (e) {
				var t = e.getBoundingClientRect();
				t.height > l && (l = t.height);
			}
		});
		var u = n ? n.getBoundingClientRect().height : 0, d = o + c, f = l + d + u + (n ? i : 0);
		return Math.round(f);
	}
	return 0;
}, xk = Gc({
	name: "renderedTicks",
	initialState: {
		xAxis: {},
		yAxis: {}
	},
	reducers: {
		setRenderedTicks: (e, t) => {
			var n = t.payload, r = n.axisType, i = n.axisId, a = n.ticks;
			hf(e[r][i], a) || (e[r][i] = U(a));
		},
		removeRenderedTicks: (e, t) => {
			var n = t.payload, r = n.axisType, i = n.axisId;
			delete e[r][i];
		}
	}
}), Sk = xk.actions, Ck = Sk.setRenderedTicks, wk = Sk.removeRenderedTicks, Tk = xk.reducer, Ek = [
	"axisLine",
	"width",
	"height",
	"className",
	"hide",
	"ticks",
	"axisType",
	"axisId"
];
function Dk(e, t) {
	return Mk(e) || jk(e, t) || kk(e, t) || Ok();
}
function Ok() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function kk(e, t) {
	if (e) {
		if (typeof e == "string") return Ak(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? Ak(e, t) : void 0;
	}
}
function Ak(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function jk(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function Mk(e) {
	if (Array.isArray(e)) return e;
}
function Nk(e, t) {
	if (e == null) return {};
	var n, r, i = Pk(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Pk(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function Fk() {
	return Fk = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Fk.apply(null, arguments);
}
function Ik(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Z(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ik(Object(n), !0).forEach(function(t) {
			Lk(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ik(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Lk(e, t, n) {
	return (t = Rk(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Rk(e) {
	var t = zk(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function zk(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Bk = {
	x: 0,
	y: 0,
	width: 0,
	height: 0,
	viewBox: {
		x: 0,
		y: 0,
		width: 0,
		height: 0
	},
	orientation: "bottom",
	ticks: [],
	tickLine: !0,
	axisLine: !0,
	tick: !0,
	mirror: !1,
	minTickGap: 5,
	tickSize: 6,
	tickMargin: 2,
	interval: "preserveEnd",
	zIndex: i_.axis
}, Vk = { stroke: "#666" }, Hk = {};
function Uk(e) {
	var t = e.x, n = e.y, r = e.width, i = e.height, a = e.orientation, o = e.mirror, s = e.axisLine, c = e.otherSvgProps;
	if (!s) return null;
	var l = Z(Z(Z({}, c), ge(s)), {}, { fill: "none" });
	if (a === "top" || a === "bottom") {
		var u = +(a === "top" && !o || a === "bottom" && o);
		l = Z(Z({}, l), {}, {
			x1: t,
			y1: n + u * i,
			x2: t + r,
			y2: n + u * i
		});
	} else {
		var d = +(a === "left" && !o || a === "right" && o);
		l = Z(Z({}, l), {}, {
			x1: t + d * r,
			y1: n,
			x2: t + d * r,
			y2: n + i
		});
	}
	return /*#__PURE__*/ P.createElement("line", Fk({}, l, { className: F("recharts-cartesian-axis-line", ze(s, "className")) }));
}
function Wk(e, t, n, r, i, a, o, s, c) {
	var l, u, d, f, p, m, h = s ? -1 : 1, g = e.tickSize || o, _ = I(e.tickCoord) ? e.tickCoord : e.coordinate;
	switch (a) {
		case "top":
			l = u = e.coordinate, f = n + +!s * i, d = f - h * g, m = d - h * c, p = _;
			break;
		case "left":
			d = f = e.coordinate, u = t + +!s * r, l = u - h * g, p = l - h * c, m = _;
			break;
		case "right":
			d = f = e.coordinate, u = t + +s * r, l = u + h * g, p = l + h * c, m = _;
			break;
		default: l = u = e.coordinate, f = n + +s * i, d = f + h * g, m = d + h * c, p = _;
	}
	return {
		line: {
			x1: l,
			y1: d,
			x2: u,
			y2: f
		},
		tick: {
			x: p,
			y: m
		}
	};
}
function Gk(e, t) {
	switch (e) {
		case "left": return t ? "start" : "end";
		case "right": return t ? "end" : "start";
		default: return "middle";
	}
}
function Kk(e, t) {
	switch (e) {
		case "left":
		case "right": return "middle";
		case "top": return t ? "start" : "end";
		default: return t ? "end" : "start";
	}
}
function qk(e) {
	var t = e.option, n = e.tickProps, r = e.value, i, a = F(n.className, "recharts-cartesian-axis-tick-value");
	if (/*#__PURE__*/ P.isValidElement(t)) i = /*#__PURE__*/ P.cloneElement(t, Z(Z({}, n), {}, { className: a }));
	else if (typeof t == "function") i = t(Z(Z({}, n), {}, { className: a }));
	else {
		var o = "recharts-cartesian-axis-tick-value";
		typeof t != "boolean" && (o = F(o, oT(t))), i = /*#__PURE__*/ P.createElement(hC, Fk({}, n, { className: o }), r);
	}
	return i;
}
function Jk(e) {
	var t = e.ticks, n = e.axisType, r = e.axisId, i = B(), a = (0, P.useRef)(null);
	return (0, P.useEffect)(() => {
		if (r != null && n != null) {
			var e = t.map((e) => ({
				value: e.value,
				coordinate: e.coordinate,
				offset: e.offset,
				index: e.index
			})), o = a.current;
			o != null && o.axisId === r && o.axisType === n && QO(o.ticks, e) || (a.current = {
				ticks: e,
				axisId: r,
				axisType: n
			}, i(Ck({
				ticks: e,
				axisId: r,
				axisType: n
			})));
		}
	}, [
		i,
		t,
		r,
		n
	]), (0, P.useEffect)(() => r == null || n == null ? tt : () => {
		a.current = null, i(wk({
			axisId: r,
			axisType: n
		}));
	}, [
		i,
		r,
		n
	]), null;
}
var Yk = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n = e.axisId, r = e.axisType, i = e.events, a = e.fontSize, o = e.getTicksConfig, s = e.height, c = e.letterSpacing, l = e.mirror, u = e.orientation, d = e.padding, f = e.stroke, p = e.strokeDasharray, m = e.strokeOpacity, h = e.strokeWidth, g = e.style, _ = e.tick, v = e.tickFormatter, y = e.tickLine, b = e.tickMargin, x = e.tickSize, S = e.tickTextProps, C = e.ticks, w = C === void 0 ? [] : C, T = e.unit, E = e.width, D = e.x, O = e.y, k = vk(Z(Z({}, o), {}, { ticks: w }), a, c), A = ge(o), j = _e(_), M = BS(A.textAnchor) ? A.textAnchor : Gk(u, l), N = Kk(u, l), ee = {};
	typeof y == "object" && (ee = y);
	var te = Z(Z({}, A), {}, {
		stroke: f,
		strokeWidth: h,
		strokeOpacity: m,
		strokeDasharray: p,
		fill: "none"
	}, ee), ne = k.map((e) => Z({ entry: e }, Wk(e, D, O, E, s, u, x, l, b))), re = ne.map((e) => {
		var t = e.entry, n = e.line;
		return /*#__PURE__*/ P.createElement(Ae, {
			className: "recharts-cartesian-axis-tick",
			key: `tick-${t.value}-${t.coordinate}-${t.tickCoord}`
		}, y && /*#__PURE__*/ P.createElement("line", Fk({}, te, n, { className: F("recharts-cartesian-axis-tick-line", ze(y, "className")) })));
	}), ie = ne.map((e, t) => {
		var n = e.entry, r = e.tick, a = Z(Z({}, Z(Z(Z(Z({ verticalAnchor: N }, A), {}, {
			textAnchor: M,
			stroke: "none",
			fill: f
		}, r), {}, {
			index: t,
			payload: n,
			visibleTicksCount: k.length,
			tickFormatter: v,
			padding: d
		}, S), {}, { angle: S?.angle ?? A.angle ?? 0 })), j);
		return /*#__PURE__*/ P.createElement(Ae, Fk({
			className: "recharts-cartesian-axis-tick-label",
			key: `tick-label-${n.value}-${n.coordinate}-${n.tickCoord}`
		}, ci(i, n, t)), _ && /*#__PURE__*/ P.createElement(qk, {
			option: _,
			tickProps: a,
			value: `${typeof v == "function" ? v(n.value, t) : n.value}${T || ""}`
		}));
	});
	return /*#__PURE__*/ P.createElement("g", { className: `recharts-cartesian-axis-ticks recharts-${r}-ticks` }, /*#__PURE__*/ P.createElement(Jk, {
		ticks: k,
		axisId: n,
		axisType: r
	}), ie.length > 0 && /*#__PURE__*/ P.createElement(b7, { zIndex: i_.label }, /*#__PURE__*/ P.createElement("g", {
		className: `recharts-cartesian-axis-tick-labels recharts-${r}-tick-labels`,
		ref: t,
		style: g
	}, ie)), re.length > 0 && /*#__PURE__*/ P.createElement("g", { className: `recharts-cartesian-axis-tick-lines recharts-${r}-tick-lines` }, re));
}), Xk = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n = e.axisLine, r = e.width, i = e.height, a = e.className, o = e.hide, s = e.ticks, c = e.axisType, l = e.axisId, u = Nk(e, Ek), d = Dk((0, P.useState)(""), 2), f = d[0], p = d[1], m = Dk((0, P.useState)(""), 2), h = m[0], g = m[1], _ = (0, P.useRef)(null);
	(0, P.useImperativeHandle)(t, () => ({
		getCalculatedWidth: () => yk({
			ticks: _.current,
			label: e.labelRef?.current,
			labelGapWithTick: 5,
			tickSize: e.tickSize,
			tickMargin: e.tickMargin
		}),
		getCalculatedHeight: () => bk({
			ticks: _.current,
			label: e.labelRef?.current,
			labelGapWithTick: 5,
			tickSize: e.tickSize,
			tickMargin: e.tickMargin
		})
	}));
	var v = (0, P.useCallback)((e) => {
		if (e) {
			var t = e.getElementsByClassName("recharts-cartesian-axis-tick-value");
			_.current = t;
			var n = t[0];
			if (n) {
				var r = window.getComputedStyle(n), i = r.fontSize, a = r.letterSpacing;
				(i !== f || a !== h) && (p(i), g(a));
			}
		}
	}, [f, h]), y = gi((e) => e.axis, e, Vk), b = gi((e) => e.typography, Hk, Hk);
	return o || r != null && r <= 0 || i != null && i <= 0 ? null : /*#__PURE__*/ P.createElement(b7, { zIndex: e.zIndex }, /*#__PURE__*/ P.createElement(Ae, { className: F("recharts-cartesian-axis", a) }, /*#__PURE__*/ P.createElement(Uk, {
		x: e.x,
		y: e.y,
		width: r,
		height: i,
		orientation: e.orientation,
		mirror: e.mirror,
		axisLine: n,
		otherSvgProps: Z(Z({}, ge(e)), {}, {
			stroke: y.stroke,
			strokeWidth: y.strokeWidth,
			strokeOpacity: y.strokeOpacity,
			strokeDasharray: y.strokeDasharray
		})
	}), /*#__PURE__*/ P.createElement(Yk, {
		axisId: l,
		axisType: c,
		events: u,
		fontSize: f,
		getTicksConfig: e,
		height: e.height,
		letterSpacing: h,
		mirror: e.mirror,
		orientation: e.orientation,
		padding: e.padding,
		ref: v,
		stroke: y.stroke,
		strokeDasharray: y.strokeDasharray,
		strokeOpacity: y.strokeOpacity,
		strokeWidth: y.strokeWidth,
		style: Z(Z({}, b), e.style),
		tick: e.tick,
		tickFormatter: e.tickFormatter,
		tickLine: e.tickLine,
		tickMargin: e.tickMargin,
		tickSize: e.tickSize,
		tickTextProps: e.tickTextProps,
		ticks: s,
		unit: e.unit,
		width: e.width,
		x: e.x,
		y: e.y
	}), /*#__PURE__*/ P.createElement(nw, {
		x: e.x,
		y: e.y,
		width: e.width,
		height: e.height,
		lowerWidth: e.width,
		upperWidth: e.width
	}, /*#__PURE__*/ P.createElement(_w, {
		label: e.label,
		labelRef: e.labelRef
	}), e.children)));
}), Zk = /*#__PURE__*/ P.forwardRef((e, t) => {
	var n = mi(e, Bk);
	return /*#__PURE__*/ P.createElement(Xk, Fk({}, n, { ref: t }));
});
Zk.displayName = "CartesianAxis";
// node_modules/recharts/es6/cartesian/CartesianGrid.js
var Qk = [
	"x1",
	"y1",
	"x2",
	"y2",
	"key"
], $k = ["offset"], eA = ["xAxisId", "yAxisId"], tA = ["xAxisId", "yAxisId"];
function nA(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function rA(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? nA(Object(n), !0).forEach(function(t) {
			iA(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : nA(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function iA(e, t, n) {
	return (t = aA(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function aA(e) {
	var t = oA(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function oA(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function sA() {
	return sA = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, sA.apply(null, arguments);
}
function cA(e, t) {
	if (e == null) return {};
	var n, r, i = lA(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function lA(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var uA = (e) => {
	var t = e.fill;
	if (!t || t === "none") return null;
	var n = e.fillOpacity, r = e.x, i = e.y, a = e.width, o = e.height, s = e.ry;
	return /*#__PURE__*/ P.createElement("rect", {
		x: r,
		y: i,
		ry: s,
		width: a,
		height: o,
		stroke: "none",
		fill: t,
		fillOpacity: n,
		className: "recharts-cartesian-grid-bg"
	});
};
function dA(e) {
	var t = e.option, n = e.lineItemProps, r;
	if (/*#__PURE__*/ P.isValidElement(t)) r = /*#__PURE__*/ P.cloneElement(t, n);
	else if (typeof t == "function") r = t(n);
	else {
		var i = n.x1, a = n.y1, o = n.x2, s = n.y2, c = n.key, l = ge(cA(n, Qk)) ?? {};
		l.offset;
		var u = cA(l, $k), d = Array.isArray(u.strokeDasharray) ? u.strokeDasharray.join(",") : u.strokeDasharray;
		r = /*#__PURE__*/ P.createElement("line", sA({}, u, {
			strokeDasharray: d,
			x1: i,
			y1: a,
			x2: o,
			y2: s,
			fill: "none",
			key: c
		}));
	}
	return r;
}
function fA(e) {
	var t = e.x, n = e.width, r = e.horizontal, i = r === void 0 || r, a = e.horizontalPoints;
	if (!i || !a || !a.length) return null;
	e.xAxisId, e.yAxisId;
	var o = cA(e, eA), s = a.map((e, r) => {
		var a = rA(rA({}, o), {}, {
			x1: t,
			y1: e,
			x2: t + n,
			y2: e,
			key: `line-${r}`,
			index: r
		});
		return /*#__PURE__*/ P.createElement(dA, {
			key: `line-${r}`,
			option: i,
			lineItemProps: a
		});
	});
	return /*#__PURE__*/ P.createElement("g", { className: "recharts-cartesian-grid-horizontal" }, s);
}
function pA(e) {
	var t = e.y, n = e.height, r = e.vertical, i = r === void 0 || r, a = e.verticalPoints;
	if (!i || !a || !a.length) return null;
	e.xAxisId, e.yAxisId;
	var o = cA(e, tA), s = a.map((e, r) => {
		var a = rA(rA({}, o), {}, {
			x1: e,
			y1: t,
			x2: e,
			y2: t + n,
			key: `line-${r}`,
			index: r
		});
		return /*#__PURE__*/ P.createElement(dA, {
			option: i,
			lineItemProps: a,
			key: `line-${r}`
		});
	});
	return /*#__PURE__*/ P.createElement("g", { className: "recharts-cartesian-grid-vertical" }, s);
}
function mA(e) {
	var t = e.horizontalFill, n = e.fillOpacity, r = e.x, i = e.y, a = e.width, o = e.height, s = e.horizontalPoints, c = e.horizontal;
	if (!(c === void 0 || c) || !t || !t.length || s == null) return null;
	var l = s.map((e) => Math.round(e + i - i)).sort((e, t) => e - t);
	i !== l[0] && l.unshift(0);
	var u = l.map((e, s) => {
		var c = l[s + 1], u = c == null ? i + o - e : c - e;
		if (u <= 0) return null;
		var d = s % t.length;
		return /*#__PURE__*/ P.createElement("rect", {
			key: `react-${s}`,
			y: e,
			x: r,
			height: u,
			width: a,
			stroke: "none",
			fill: t[d],
			fillOpacity: n,
			className: "recharts-cartesian-grid-bg"
		});
	});
	return /*#__PURE__*/ P.createElement("g", { className: "recharts-cartesian-gridstripes-horizontal" }, u);
}
function hA(e) {
	var t = e.vertical, n = t === void 0 || t, r = e.verticalFill, i = e.fillOpacity, a = e.x, o = e.y, s = e.width, c = e.height, l = e.verticalPoints;
	if (!n || !r || !r.length) return null;
	var u = l.map((e) => Math.round(e + a - a)).sort((e, t) => e - t);
	a !== u[0] && u.unshift(0);
	var d = u.map((e, t) => {
		var n = u[t + 1], l = n == null ? a + s - e : n - e;
		if (l <= 0) return null;
		var d = t % r.length;
		return /*#__PURE__*/ P.createElement("rect", {
			key: `react-${t}`,
			x: e,
			y: o,
			width: l,
			height: c,
			stroke: "none",
			fill: r[d],
			fillOpacity: i,
			className: "recharts-cartesian-grid-bg"
		});
	});
	return /*#__PURE__*/ P.createElement("g", { className: "recharts-cartesian-gridstripes-vertical" }, d);
}
function gA(e) {
	return typeof e != "object" || !e || /*#__PURE__*/ P.isValidElement(e) ? {} : {
		fontSize: "fontSize" in e && e.fontSize != null ? `${e.fontSize}`.replace(/^(\d+(\.\d+)?)$/, "$1px") : void 0,
		letterSpacing: "letterSpacing" in e && e.letterSpacing != null ? String(e.letterSpacing) : void 0
	};
}
var _A = (e, t) => {
	var n = e.xAxis, r = e.width, i = e.height, a = e.offset, o = gA(n?.tick), s = o.fontSize, c = o.letterSpacing;
	return iu(vk(rA(rA(rA({}, Bk), n), {}, {
		ticks: au(n, !0),
		viewBox: {
			x: 0,
			y: 0,
			width: r,
			height: i
		}
	}), s, c), a.left, a.left + a.width, t);
}, vA = (e, t) => {
	var n = e.yAxis, r = e.width, i = e.height, a = e.offset, o = gA(n?.tick), s = o.fontSize, c = o.letterSpacing;
	return iu(vk(rA(rA(rA({}, Bk), n), {}, {
		ticks: au(n, !0),
		viewBox: {
			x: 0,
			y: 0,
			width: r,
			height: i
		}
	}), s, c), a.top, a.top + a.height, t);
};
function yA(e, t, n) {
	return e === t || n != null && mf(e, t);
}
function bA(e, t) {
	return e === t ? !0 : e == null || t == null ? !1 : e.angle === t.angle && e.axisType === t.axisType && e.interval === t.interval && e.isCategorical === t.isCategorical && e.minTickGap === t.minTickGap && e.orientation === t.orientation && e.realScaleType === t.realScaleType && e.tick === t.tick && e.tickCount === t.tickCount && e.tickFormatter === t.tickFormatter && e.type === t.type && e.unit === t.unit && pf(e.categoricalDomain, t.categoricalDomain) && pf(e.duplicateDomain, t.duplicateDomain) && pf(e.niceTicks, t.niceTicks) && pf(e.range, t.range) && pf(e.ticks, t.ticks) && yA(e.scale, t.scale, e.realScaleType);
}
var xA = {
	horizontal: !0,
	vertical: !0,
	horizontalPoints: [],
	verticalPoints: [],
	verticalFill: [],
	horizontalFill: [],
	xAxisId: 0,
	yAxisId: 0,
	syncWithTicks: !1,
	zIndex: i_.grid
}, SA = {
	fill: "none",
	stroke: "#ccc"
};
function CA(e) {
	var t = Dd(), n = Od(), r = Ed(), i = Rr(e.horizontalFill, "recharts-cartesian-grid-horizontal-fill"), a = Rr(e.verticalFill, "recharts-cartesian-grid-vertical-fill"), o = rA(rA({}, e), {}, {
		fill: wr(e.fill).color,
		horizontalFill: e.horizontalFill == null ? void 0 : i.paints,
		verticalFill: e.verticalFill == null ? void 0 : a.paints
	}), s = rA(rA({}, mi(o, xA)), {}, {
		x: I(o.x) ? o.x : r.left,
		y: I(o.y) ? o.y : r.top,
		width: I(o.width) ? o.width : r.width,
		height: I(o.height) ? o.height : r.height
	}), c = s.xAxisId, l = s.yAxisId, u = s.x, d = s.y, f = s.width, p = s.height, m = s.syncWithTicks, h = s.horizontalValues, g = s.verticalValues, _ = Gu(), v = V(ax), y = n7(), b = P.useCallback((e) => d8(e, "xAxis", c, _), [_, c]), x = P.useCallback((e) => d8(e, "yAxis", l, _), [_, l]), S = V(b, bA), C = V(x, bA), w = gi((e) => mr(e.grid), s, SA), T = _r((e) => e.grid), E = Lr(e.fill ?? T, w.fill, "recharts-cartesian-grid-fill");
	if (!Vl(f) || !Vl(p) || !I(u) || !I(d)) return null;
	var D = s.verticalCoordinatesGenerator || _A, O = s.horizontalCoordinatesGenerator || vA, k = s.horizontalPoints, A = s.verticalPoints;
	if ((!k || !k.length) && typeof O == "function") {
		var j = h && h.length, M = O({
			yAxis: C ? rA(rA({}, C), {}, { ticks: j ? h : C.ticks }) : void 0,
			width: t ?? f,
			height: n ?? p,
			offset: r
		}, j ? !0 : m);
		Ju(Array.isArray(M), `horizontalCoordinatesGenerator should return Array but instead it returned [${typeof M}]`), Array.isArray(M) && (k = M);
	}
	if ((!A || !A.length) && typeof D == "function") {
		var N = g && g.length, ee = D({
			xAxis: S ? rA(rA({}, S), {}, { ticks: N ? g : S.ticks }) : void 0,
			width: t ?? f,
			height: n ?? p,
			offset: r
		}, N ? !0 : m);
		Ju(Array.isArray(ee), `verticalCoordinatesGenerator should return Array but instead it returned [${typeof ee}]`), Array.isArray(ee) && (A = ee);
	}
	return v && (k = k?.filter((e) => e >= d - .5 && e <= d + p + .5), A = A?.filter((e) => e >= u - .5 && e <= u + f + .5)), /*#__PURE__*/ P.createElement(b7, { zIndex: s.zIndex }, /*#__PURE__*/ P.createElement("g", {
		className: "recharts-cartesian-grid",
		clipPath: v && y != null ? `url(#${y})` : void 0
	}, (E.definition != null || i.definitions != null || a.definitions != null) && /*#__PURE__*/ P.createElement("defs", null, E.definition, i.definitions, a.definitions), /*#__PURE__*/ P.createElement(uA, {
		fill: E.paint,
		fillOpacity: w.fillOpacity,
		x: s.x,
		y: s.y,
		width: s.width,
		height: s.height,
		ry: s.ry
	}), /*#__PURE__*/ P.createElement(mA, sA({}, s, { horizontalPoints: k })), /*#__PURE__*/ P.createElement(hA, sA({}, s, { verticalPoints: A })), /*#__PURE__*/ P.createElement(fA, sA({}, s, w, {
		offset: r,
		horizontalPoints: k,
		xAxis: S,
		yAxis: C
	})), /*#__PURE__*/ P.createElement(pA, sA({}, s, w, {
		offset: r,
		verticalPoints: A,
		xAxis: S,
		yAxis: C
	}))));
}
CA.displayName = "CartesianGrid";
// node_modules/es-toolkit/dist/function/once.mjs
function wA(e) {
	let t = !1, n;
	return function(...r) {
		return t || (t = !0, n = e(...r)), n;
	};
}
// node_modules/recharts/es6/cartesian/LineDrawShape.js
var TA = [
	"animationElapsedTime",
	"isAnimating",
	"isEntrance",
	"visibleLength",
	"strokeDasharray",
	"connectNulls"
];
function EA() {
	return EA = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, EA.apply(null, arguments);
}
function DA(e, t) {
	if (e == null) return {};
	var n, r, i = OA(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function OA(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function kA(e) {
	try {
		return e && e.getTotalLength && e.getTotalLength() || 0;
	} catch {
		return 0;
	}
}
function AA(e, t) {
	return `${t}px ${e}px`;
}
function jA(e) {
	return e.length % 2 == 0 ? e : [...e, ...e];
}
function MA(e, t) {
	for (var n = [], r = 0; r < t; ++r) n.push(...e);
	return n;
}
function NA(e, t, n) {
	var r = jA(n), i = r.reduce((e, t) => e + t, 0);
	if (!i) return AA(t, e);
	for (var a = Math.floor(e / i), o = e % i, s = [], c = 0, l = 0; c < r.length; l += (u = r[c]) ?? 0, ++c) {
		var u, d = r[c];
		if (d != null && l + d > o) {
			s = [...r.slice(0, c), o - l];
			break;
		}
	}
	var f = s.length % 2 == 0 ? [0, t] : [t];
	return [
		...MA(r, a),
		...s,
		...f
	].map((e) => `${e}px`).join(", ");
}
function PA(e, t, n) {
	return e ? NA(n, t, `${e}`.split(/[,\s]+/gim).map((e) => parseFloat(e))) : AA(t, n);
}
function FA(e) {
	e.animationElapsedTime, e.isAnimating, e.isEntrance;
	var t = e.visibleLength, n = e.strokeDasharray, r = e.connectNulls, i = DA(e, TA), a = r ?? !1, o;
	return t == null ? n != null && (o = String(n)) : o = PA(n, kA(i.pathRef?.current ?? null), t), /*#__PURE__*/ P.createElement(em, EA({}, i, {
		connectNulls: a,
		strokeDasharray: o
	}));
}
// node_modules/recharts/es6/cartesian/useAnimatedLineLength.js
function IA(e) {
	var t = (0, P.useRef)(0), n = (0, P.useRef)(0), r = (0, P.useRef)(!1), i = (0, P.useRef)(e);
	return i.current !== e && (t.current = n.current, i.current = e), (0, P.useCallback)((e, i) => {
		if (r.current) return null;
		var a = Math.min(He(t.current + e * i), i);
		return e > 0 && i > 0 && (n.current = Math.max(n.current, a), e >= 1 || a >= i) ? (r.current = !0, null) : a;
	}, []);
}
// node_modules/recharts/es6/state/errorBarSlice.js
var LA = Gc({
	name: "errorBars",
	initialState: {},
	reducers: {
		addErrorBar: (e, t) => {
			var n = t.payload, r = n.itemId, i = n.errorBar;
			e[r] || (e[r] = []), e[r].push(i);
		},
		replaceErrorBar: (e, t) => {
			var n = t.payload, r = n.itemId, i = n.prev, a = n.next;
			e[r] && (e[r] = e[r].map((e) => e.dataKey === i.dataKey && e.direction === i.direction ? a : e));
		},
		removeErrorBar: (e, t) => {
			var n = t.payload, r = n.itemId, i = n.errorBar;
			e[r] && (e[r] = e[r].filter((e) => e.dataKey !== i.dataKey || e.direction !== i.direction));
		}
	}
}), RA = LA.actions;
RA.addErrorBar, RA.replaceErrorBar, RA.removeErrorBar;
var zA = LA.reducer, BA = ["children"];
function VA(e, t) {
	if (e == null) return {};
	var n, r, i = HA(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function HA(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var UA = /*#__PURE__*/ (0, P.createContext)({
	data: [],
	xAxisId: "xAxis-0",
	yAxisId: "yAxis-0",
	dataPointFormatter: () => ({
		x: 0,
		y: 0,
		value: 0
	}),
	errorBarOffset: 0,
	clipPath: void 0
});
function WA(e) {
	var t = e.children, n = VA(e, BA);
	return /*#__PURE__*/ P.createElement(UA.Provider, { value: n }, t);
}
// node_modules/recharts/es6/state/selectors/lineSelectors.js
var GA = (e, t, n, r) => g8(e, "xAxis", t, r), KA = (e, t, n, r) => h8(e, "xAxis", t, r), qA = (e, t, n, r) => g8(e, "yAxis", n, r), JA = (e, t, n, r) => h8(e, "yAxis", n, r), YA = H([
	q,
	GA,
	qA,
	KA,
	JA
], (e, t, n, r, i) => ru(e, "xAxis") ? yu(t, r, !1) : yu(n, i, !1)), XA = (e, t, n, r, i) => i;
function ZA(e) {
	return e.type === "line";
}
var QA = H([
	q,
	GA,
	qA,
	KA,
	JA,
	H([y6, XA], (e, t) => e.filter(ZA).find((e) => e.id === t)),
	YA,
	ug
], (e, t, n, r, i, a, o, s) => {
	var c = s.chartData, l = s.dataStartIndex, u = s.dataEndIndex;
	if (!(a == null || t == null || n == null || r == null || i == null || r.length === 0 || i.length === 0 || o == null || e !== "horizontal" && e !== "vertical")) {
		var d = a.dataKey, f = a.data, p = f != null && f.length > 0 ? f : c?.slice(l, u + 1);
		if (p != null) return Dj({
			layout: e,
			xAxis: t,
			yAxis: n,
			xAxisTicks: r,
			yAxisTicks: i,
			dataKey: d,
			bandSize: o,
			displayedData: p
		});
	}
});
// node_modules/recharts/es6/util/getRadiusAndStrokeWidthFromDot.js
function $A(e) {
	var t = _e(e), n = 3, r = 2;
	if (t != null) {
		var i = t.r, a = t.strokeWidth, o = Number(i), s = Number(a);
		return (Number.isNaN(o) || o < 0) && (o = n), (Number.isNaN(s) || s < 0) && (s = r), {
			r: o,
			strokeWidth: s
		};
	}
	return {
		r: n,
		strokeWidth: r
	};
}
// node_modules/recharts/es6/cartesian/Line.js
var ej = ["id"], tj = [
	"type",
	"layout",
	"connectNulls",
	"needClip",
	"shape",
	"strokeDasharray"
], nj = [
	"activeDot",
	"animateNewValues",
	"animationBegin",
	"animationDuration",
	"animationEasing",
	"connectNulls",
	"dot",
	"hide",
	"isAnimationActive",
	"label",
	"legendType",
	"xAxisId",
	"yAxisId",
	"id"
];
function rj() {
	return rj = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, rj.apply(null, arguments);
}
function ij(e, t) {
	if (e == null) return {};
	var n, r, i = aj(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function aj(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function oj(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function sj(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? oj(Object(n), !0).forEach(function(t) {
			cj(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : oj(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function cj(e, t, n) {
	return (t = lj(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function lj(e) {
	var t = uj(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function uj(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function dj(e) {
	try {
		return e && e.getTotalLength && e.getTotalLength() || 0;
	} catch {
		return 0;
	}
}
function fj(e) {
	var t = 0, n = 0;
	for (var r of e) r.status === "matched" && r.prev.x != null && r.next.x != null && (t += r.next.x - r.prev.x, n++);
	return n > 0 ? t / n : 0;
}
var pj = (e, t) => {
	if (e == null) return [];
	if (t === 1) return e.flatMap((e) => e.status === "removed" ? [] : [e.next]);
	var n = fj(e), r = [];
	for (var i of e) if (i.status === "matched") r.push(sj(sj({}, i.next), {}, {
		x: L(i.prev.x, i.next.x, t),
		y: L(i.prev.y, i.next.y, t)
	}));
	else if (i.status === "added") {
		if (i.next.x != null) {
			var a = i.next.x - n;
			r.push(sj(sj({}, i.next), {}, {
				x: L(a, i.next.x, t),
				y: i.next.y
			}));
		} else r.push(i.next);
	} else if (i.status === "removed" && i.prev.x != null) {
		var o = i.prev.x + n;
		r.push(sj(sj({}, i.prev), {}, {
			x: L(i.prev.x, o, t),
			y: i.prev.y
		}));
	}
	return r;
}, mj = {
	fill: "#fff",
	stroke: "#3182bd",
	strokeWidth: 1
}, hj = {
	activeDot: !0,
	animateNewValues: !0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	animationInterpolateFn: pj,
	animationMatchBy: RT,
	connectNulls: !1,
	dot: !0,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "line",
	shape: FA,
	xAxisId: 0,
	yAxisId: 0,
	zIndex: i_.line,
	type: "linear"
};
function gj(e, t) {
	return e && e !== "none" ? e : t;
}
var _j = (e, t, n) => {
	var r = e.dataKey, i = e.name, a = e.stroke, o = e.fill, s = e.legendType;
	return [{
		inactive: e.hide,
		dataKey: r,
		type: s,
		dot: rD(e.dot, {
			fill: t ?? o,
			stroke: a
		}, n),
		color: a,
		value: xu(i, r),
		payload: e
	}];
}, vj = /*#__PURE__*/ P.memo((e) => {
	var t = e.dataKey, n = e.data, r = e.stroke, i = e.strokeWidth, a = e.fill, o = e.name, s = e.hide, c = e.unit, l = e.formatter, u = e.tooltipType, d = e.id, f = {
		dataDefinedOnItem: n,
		getPosition: tt,
		settings: {
			stroke: r,
			strokeWidth: i,
			fill: a,
			dataKey: t,
			nameKey: void 0,
			name: xu(o, t),
			hide: s,
			type: u,
			color: r,
			unit: c,
			formatter: l,
			graphicalItemId: d,
			ignoreDataEntryColors: !0
		}
	};
	return /*#__PURE__*/ P.createElement(kT, { tooltipEntrySettings: f });
});
function yj(e) {
	var t = e.clipPathId, n = e.points, r = e.props, i = r.dot, a = r.dataKey, o = r.dotFill, s = r.needClip, c = r.unthemedColors;
	r.id;
	var l = ge(ij(r, ej));
	return /*#__PURE__*/ P.createElement(_D, {
		points: n,
		dot: i,
		className: "recharts-line-dots",
		dotClassName: "recharts-line-dot",
		dataKey: a,
		baseProps: sj(sj({}, l), {}, { fill: o ?? l.fill }),
		unthemedColors: c,
		needClip: s,
		clipPathId: t
	});
}
function bj(e) {
	var t = e.showLabels, n = e.children, r = e.points, i = (0, P.useMemo)(() => wA(() => r?.map((e) => {
		var t = {
			x: e.x ?? 0,
			y: e.y ?? 0,
			width: 0,
			lowerWidth: 0,
			upperWidth: 0,
			height: 0
		};
		return sj(sj({}, t), {}, {
			value: e.value,
			payload: e.payload,
			viewBox: t,
			parentViewBox: void 0,
			fill: void 0
		});
	})), [r]);
	return /*#__PURE__*/ P.createElement(Ow, { value: t ? i : void 0 }, n);
}
function xj(e) {
	var t = e.clipPathId, n = e.pathRef, r = e.points, i = e.props, a = e.animationElapsedTime, o = e.isAnimating, s = e.isEntrance, c = e.visibleLength, l = i.type, u = i.layout, d = i.connectNulls, f = i.needClip, p = i.shape, m = i.strokeDasharray, h = sj(sj({}, ve(ij(i, tj))), {}, {
		fill: "none",
		className: "recharts-line-curve",
		clipPath: f ? `url(#clipPath-${t})` : void 0,
		points: r,
		type: l,
		layout: u,
		connectNulls: d,
		strokeDasharray: m ?? i.strokeDasharray,
		pathRef: n,
		animationElapsedTime: a,
		isAnimating: o,
		isEntrance: i.animateNewValues ? s : !1,
		visibleLength: c
	});
	return /*#__PURE__*/ P.createElement(P.Fragment, null, r?.length > 1 && /*#__PURE__*/ P.createElement(TT, {
		option: p,
		DefaultShape: hj.shape,
		shapeProps: h
	}), /*#__PURE__*/ P.createElement(yj, {
		points: r,
		clipPathId: t,
		props: i
	}));
}
function Sj(e) {
	var t = e.clipPathId, n = e.props, r = e.pathRef, i = e.previousPointsRef, a = n.points, o = n.isAnimationActive, s = n.animationBegin, c = n.animationDuration, l = n.animationEasing, u = n.animationMatchBy, d = n.animationInterpolateFn, f = n.layout, p = dj(r.current), m = $T(n.onAnimationStart, n.onAnimationEnd), h = m.isAnimating, g = m.handleAnimationStart, _ = m.handleAnimationEnd, v = !h, y = IA(a), b = (0, P.useCallback)((e) => e > 0 && p > 0, [p]);
	return /*#__PURE__*/ P.createElement(bj, {
		points: a,
		showLabels: v
	}, n.children, /*#__PURE__*/ P.createElement(eE, {
		animationInput: a,
		animationIdPrefix: "recharts-line-",
		items: a,
		previousItemsRef: i,
		isAnimationActive: o,
		animationBegin: s,
		animationDuration: c,
		animationEasing: l,
		onAnimationStart: g,
		onAnimationEnd: _,
		animationInterpolateFn: d,
		animationMatchBy: u,
		shouldUpdatePreviousRef: b,
		layout: f
	}, (e, i, a) => {
		var o = h || i < 1, s = o || i >= 1 ? y(i, p) : null, c = o ? s : null;
		return /*#__PURE__*/ P.createElement(xj, {
			props: n,
			points: e,
			clipPathId: t,
			pathRef: r,
			animationElapsedTime: i,
			isAnimating: o,
			isEntrance: a,
			visibleLength: c
		});
	}), /*#__PURE__*/ P.createElement(zw, { label: n.label }));
}
function Cj(e) {
	var t = e.clipPathId, n = e.props, r = (0, P.useRef)(null), i = (0, P.useRef)(null);
	return /*#__PURE__*/ P.createElement(Sj, {
		props: n,
		clipPathId: t,
		previousPointsRef: r,
		pathRef: i
	});
}
var wj = (e, t) => ({
	x: e.x ?? void 0,
	y: e.y ?? void 0,
	value: e.value,
	errorVal: K(e.payload, t)
}), Tj = class extends P.Component {
	render() {
		var e = this.props, t = e.hide, n = e.dot, r = e.points, i = e.className, a = e.xAxisId, o = e.yAxisId, s = e.top, c = e.left, l = e.width, u = e.height, d = e.id, f = e.needClip, p = e.zIndex;
		if (t) return null;
		var m = F("recharts-line", i), h = d, g = $A(n), _ = g.r, v = g.strokeWidth, y = mT(n), b = _ * 2 + v, x = f ? `url(#clipPath-${y ? "" : "dots-"}${h})` : void 0;
		return /*#__PURE__*/ P.createElement(b7, { zIndex: p }, /*#__PURE__*/ P.createElement(Ae, { className: m }, f && /*#__PURE__*/ P.createElement("defs", null, /*#__PURE__*/ P.createElement(bw, {
			clipPathId: h,
			xAxisId: a,
			yAxisId: o
		}), !y && /*#__PURE__*/ P.createElement("clipPath", { id: `clipPath-dots-${h}` }, /*#__PURE__*/ P.createElement("rect", {
			x: c - b / 2,
			y: s - b / 2,
			width: l + b,
			height: u + b
		}))), /*#__PURE__*/ P.createElement(WA, {
			xAxisId: a,
			yAxisId: o,
			data: r,
			dataPointFormatter: wj,
			errorBarOffset: 0,
			clipPath: f ? `url(#clipPath-${h})` : void 0
		}, /*#__PURE__*/ P.createElement(Mw, {
			xAxisId: a,
			yAxisId: o
		}, /*#__PURE__*/ P.createElement(Cj, {
			props: this.props,
			clipPathId: h
		})))), /*#__PURE__*/ P.createElement(TD, {
			activeDot: this.props.activeDot,
			points: r,
			mainColor: this.props.stroke,
			itemDataKey: this.props.dataKey,
			clipPath: x,
			themedActiveStyles: this.props.themedActiveStyles
		}));
	}
};
function Ej(e) {
	var t = mi(e, hj), n = t.activeDot, r = t.animateNewValues, i = t.animationBegin, a = t.animationDuration, o = t.animationEasing, s = t.connectNulls, c = t.dot, l = t.hide, u = t.isAnimationActive, d = t.label, f = t.legendType, p = t.xAxisId, m = t.yAxisId, h = t.id, g = ij(t, nj), _ = vw(p, m).needClip, v = K5(), y = Ad(), b = Gu(), x = V((e) => QA(e, p, m, b, h));
	if (y !== "horizontal" && y !== "vertical" || x == null || v == null) return null;
	var S = v.height, C = v.width, w = v.x, T = v.y;
	return /*#__PURE__*/ P.createElement(Tj, rj({}, g, {
		id: h,
		connectNulls: s,
		dot: c,
		activeDot: n,
		animateNewValues: r,
		animationBegin: i,
		animationDuration: a,
		animationEasing: o,
		isAnimationActive: u,
		hide: l,
		label: d,
		legendType: f,
		xAxisId: p,
		yAxisId: m,
		points: x,
		layout: y,
		height: S,
		width: C,
		left: w,
		top: T,
		needClip: _
	}));
}
function Dj(e) {
	var t = e.layout, n = e.xAxis, r = e.yAxis, i = e.xAxisTicks, a = e.yAxisTicks, o = e.dataKey, s = e.bandSize;
	return e.displayedData.map((e, c) => {
		var l = K(e, o);
		if (t === "horizontal") return {
			x: du({
				axis: n,
				ticks: i,
				bandSize: s,
				entry: e,
				index: c
			}),
			y: (R(l) ? null : r.scale.map(l)) ?? null,
			value: l,
			payload: e
		};
		var u = R(l) ? null : n.scale.map(l), d = du({
			axis: r,
			ticks: a,
			bandSize: s,
			entry: e,
			index: c
		});
		return {
			x: u ?? null,
			y: d,
			value: l,
			payload: e
		};
	}).filter(Boolean);
}
function Oj(e) {
	var t = e.fill, n = sj(sj({}, e), {}, { fill: typeof t == "object" && t ? t.color : t }), r = ar(), i = MD({
		dataKey: n.dataKey,
		xAxisId: n.xAxisId ?? hj.xAxisId,
		yAxisId: n.yAxisId ?? hj.yAxisId
	}), a = AD(i, n), o = HC(a), s = gi(a, n, mj), c = s?.strokeDasharray, l = FE(n), u = JE(a, n), d = mi(sj(sj({}, n), {}, {
		dataKey: i,
		activeDot: n.activeDot,
		legendType: n.legendType ?? iD(n.dot ?? hj.dot, r != null),
		fill: n.fill ?? s?.fill,
		fillOpacity: n.fillOpacity ?? s?.fillOpacity,
		stroke: n.stroke ?? s?.stroke,
		strokeOpacity: n.strokeOpacity ?? s?.strokeOpacity,
		strokeWidth: n.strokeWidth ?? s?.strokeWidth,
		strokeDasharray: n.strokeDasharray ?? (Array.isArray(c) ? c.join(",") : c)
	}), hj), f = n.fill ?? (r == null ? d.fill : gj(d.stroke, s?.fill)), p = Gu(), m = PC(d.stroke);
	return /*#__PURE__*/ P.createElement(nE, {
		id: d.id,
		type: "line"
	}, (e) => /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(AT, { legendPayload: _j(d, f, r != null) }), /*#__PURE__*/ P.createElement(vj, {
		dataKey: d.dataKey,
		data: d.data,
		stroke: d.stroke,
		strokeWidth: d.strokeWidth,
		fill: d.fill,
		name: d.name,
		hide: d.hide,
		unit: d.unit,
		formatter: d.formatter,
		tooltipType: d.tooltipType,
		id: e
	}), /*#__PURE__*/ P.createElement(fE, {
		type: "line",
		id: e,
		data: d.data,
		xAxisId: d.xAxisId,
		yAxisId: d.yAxisId,
		zAxisId: 0,
		dataKey: d.dataKey,
		hide: d.hide,
		isPanorama: p
	}), /*#__PURE__*/ P.createElement(BC, { value: o }, /*#__PURE__*/ P.createElement(jC, { value: m }, /*#__PURE__*/ P.createElement(Ej, rj({}, d, {
		id: e,
		dotFill: f,
		unthemedColors: l,
		themedActiveStyles: u
	}))))));
}
var kj = /*#__PURE__*/ P.memo(Oj, lf);
kj.displayName = "Line";
// node_modules/recharts/es6/state/selectors/areaSelectors.js
var Aj = (e, t, n) => g8(e, "xAxis", Q_(e, t), n), jj = (e, t, n) => h8(e, "xAxis", Q_(e, t), n), Mj = (e, t, n) => g8(e, "yAxis", $_(e, t), n), Nj = (e, t, n) => h8(e, "yAxis", $_(e, t), n), Pj = H([
	q,
	Aj,
	Mj,
	jj,
	Nj
], (e, t, n, r, i) => ru(e, "xAxis") ? yu(t, r, !1) : yu(n, i, !1)), Fj = H([y6, (e, t) => t], (e, t) => e.filter((e) => e.type === "area").find((e) => e.id === t)), Ij = (e) => ru(q(e), "xAxis") ? "yAxis" : "xAxis", Lj = (e, t) => Ij(e) === "yAxis" ? $_(e, t) : Q_(e, t), Rj = (e, t, n) => G6(e, Ij(e), Lj(e, t), n), zj = H([
	q,
	Aj,
	Mj,
	jj,
	Nj,
	H([Fj, Rj], (e, t) => {
		if (e != null && t != null) {
			var n = e.stackId, r = O_(e);
			if (n != null && r != null) {
				var i = (t[n]?.stackedData)?.find((e) => e.key === r);
				if (i != null) return i.map((e) => [e[0], e[1]]);
			}
		}
	}),
	dg,
	Pj,
	Fj,
	r_,
	H([Fj, Rj], (e, t) => {
		if (e != null && e.stackId != null && t != null) {
			var n = t[e.stackId];
			if (n != null) return n.graphicalItems.map((e) => e.dataKey).filter(et);
		}
	})
], (e, t, n, r, i, a, o, s, c, l, u) => {
	var d = o.chartData, f = o.dataStartIndex, p = o.dataEndIndex;
	if (!(c == null || e !== "horizontal" && e !== "vertical" || t == null || n == null || r == null || i == null || r.length === 0 || i.length === 0 || s == null)) {
		var m = c.data, h = m && m.length > 0 ? m : d?.slice(f, p + 1);
		if (h != null) return SM({
			layout: e,
			xAxis: t,
			yAxis: n,
			xAxisTicks: r,
			yAxisTicks: i,
			dataStartIndex: f,
			areaSettings: c,
			stackedData: a,
			displayedData: h,
			chartBaseValue: l,
			bandSize: s,
			stackDataKeys: u
		});
	}
}), Bj = [
	"animationElapsedTime",
	"isAnimating",
	"isEntrance",
	"layout",
	"isRange",
	"stroke",
	"connectNulls"
], Vj = ["id", "baseLine"];
function Hj() {
	return Hj = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, Hj.apply(null, arguments);
}
function Uj(e, t) {
	if (e == null) return {};
	var n, r, i = Wj(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function Wj(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var Gj = [];
function Kj(e) {
	var t = e.alpha, n = e.baseLine, r = e.points, i = e.strokeWidth, a = r[0]?.x, o = r[r.length - 1]?.x;
	if (!G(a) || !G(o)) return null;
	var s = t * Math.abs(a - o), c = Math.max(...r.map((e) => e.y || 0));
	return I(n) ? c = Math.max(n, c) : n && Array.isArray(n) && n.length && (c = Math.max(...n.map((e) => e.y || 0), c)), I(c) ? /*#__PURE__*/ P.createElement("rect", {
		x: a < o ? a : a - s,
		y: 0,
		width: s,
		height: Math.floor(c + (i ? parseInt(`${i}`, 10) : 1))
	}) : null;
}
function qj(e) {
	var t = e.alpha, n = e.baseLine, r = e.points, i = e.strokeWidth, a = r[0]?.y, o = r[r.length - 1]?.y;
	if (!G(a) || !G(o)) return null;
	var s = t * Math.abs(a - o), c = Math.max(...r.map((e) => e.x || 0));
	return I(n) ? c = Math.max(n, c) : n && Array.isArray(n) && n.length && (c = Math.max(...n.map((e) => e.x || 0), c)), I(c) ? /*#__PURE__*/ P.createElement("rect", {
		x: 0,
		y: a < o ? a : a - s,
		width: c + (i ? parseInt(`${i}`, 10) : 1),
		height: Math.floor(s)
	}) : null;
}
function Jj(e) {
	var t = e.alpha, n = e.layout, r = e.points, i = e.baseLine, a = e.strokeWidth;
	return n === "vertical" ? /*#__PURE__*/ P.createElement(qj, {
		alpha: t,
		points: r,
		baseLine: i,
		strokeWidth: a
	}) : /*#__PURE__*/ P.createElement(Kj, {
		alpha: t,
		points: r,
		baseLine: i,
		strokeWidth: a
	});
}
function Yj(e) {
	var t = e.animationElapsedTime, n = t === void 0 ? 1 : t, r = e.isAnimating, i = r !== void 0 && r, a = e.isEntrance, o = a !== void 0 && a, s = e.layout, c = e.isRange, l = e.stroke, u = e.connectNulls, d = Uj(e, Bj), f = s === "vertical" ? "vertical" : "horizontal", p = u ?? !1, m = nr(), h = d.id, g = d.baseLine, _ = ge(Uj(d, Vj)), v = /*#__PURE__*/ P.createElement(em, Hj({}, d, {
		id: h,
		baseLine: g,
		connectNulls: p,
		stroke: "none",
		className: "recharts-area-area",
		layout: f
	})), y = l !== "none" && /*#__PURE__*/ P.createElement(em, Hj({}, _, {
		className: "recharts-area-curve",
		layout: f,
		type: d.type,
		connectNulls: p,
		fill: "none",
		stroke: l,
		points: d.points
	})), b = l !== "none" && c && Array.isArray(g) && /*#__PURE__*/ P.createElement(em, Hj({}, _, {
		className: "recharts-area-curve",
		layout: f,
		type: d.type,
		connectNulls: p,
		fill: "none",
		stroke: l,
		points: g
	}));
	return o && (i || n < 1) ? /*#__PURE__*/ P.createElement(Ae, null, /*#__PURE__*/ P.createElement("defs", null, /*#__PURE__*/ P.createElement("clipPath", { id: m }, /*#__PURE__*/ P.createElement(Jj, {
		alpha: n,
		points: d.points ?? Gj,
		baseLine: g,
		layout: f,
		strokeWidth: d.strokeWidth
	}))), /*#__PURE__*/ P.createElement(Ae, { clipPath: `url(#${m})` }, v, y, b)) : /*#__PURE__*/ P.createElement(P.Fragment, null, v, y, b);
}
// node_modules/recharts/es6/cartesian/Area.js
var Xj = [
	"needClip",
	"dot",
	"dataKey",
	"dotFill",
	"unthemedColors"
], Zj = ["id"], Qj = [
	"activeDot",
	"animationBegin",
	"animationDuration",
	"animationEasing",
	"connectNulls",
	"dot",
	"fill",
	"fillOpacity",
	"hide",
	"isAnimationActive",
	"legendType",
	"stroke",
	"xAxisId",
	"yAxisId"
];
function $j() {
	return $j = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, $j.apply(null, arguments);
}
function eM(e, t) {
	if (e == null) return {};
	var n, r, i = tM(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function tM(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function nM(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function rM(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? nM(Object(n), !0).forEach(function(t) {
			iM(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : nM(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function iM(e, t, n) {
	return (t = aM(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function aM(e) {
	var t = oM(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function oM(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var sM = (e, t) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => e.status === "matched" ? [rM(rM({}, e.next), {}, {
	x: L(e.prev.x, e.next.x, t),
	y: L(e.prev.y, e.next.y, t)
})] : e.status === "added" ? [e.next] : []), cM = {
	fill: "#3182bd",
	fillOpacity: .6,
	stroke: "#3182bd",
	strokeWidth: 1
}, lM = {
	activeDot: !0,
	animationBegin: 0,
	animationDuration: 1500,
	animationEasing: "ease",
	animationMatchBy: RT,
	animationInterpolateFn: sM,
	connectNulls: !1,
	dot: !1,
	hide: !1,
	isAnimationActive: "auto",
	legendType: "line",
	type: "linear",
	label: !1,
	shape: Yj,
	xAxisId: 0,
	yAxisId: 0,
	zIndex: i_.area
};
function uM(e, t) {
	return e && e !== "none" ? e : t;
}
var dM = (e, t, n, r) => {
	var i = e.dataKey, a = e.name, o = e.stroke, s = e.fill, c = e.legendType;
	return [{
		inactive: e.hide,
		dataKey: i,
		type: c,
		dot: rD(e.dot, {
			fill: t ?? s,
			stroke: o
		}, n),
		color: uM(o, s),
		fill: r,
		value: xu(a, i),
		payload: e
	}];
}, fM = /*#__PURE__*/ P.memo((e) => {
	var t = e.dataKey, n = e.data, r = e.stroke, i = e.strokeWidth, a = e.fill, o = e.name, s = e.hide, c = e.unit, l = e.formatter, u = e.tooltipType, d = e.id, f = {
		dataDefinedOnItem: n,
		getPosition: tt,
		settings: {
			stroke: r,
			strokeWidth: i,
			fill: a,
			dataKey: t,
			nameKey: void 0,
			name: xu(o, t),
			hide: s,
			type: u,
			color: uM(r, a),
			unit: c,
			formatter: l,
			graphicalItemId: d,
			ignoreDataEntryColors: !0
		}
	};
	return /*#__PURE__*/ P.createElement(kT, { tooltipEntrySettings: f });
});
function pM(e) {
	var t = e.clipPathId, n = e.points, r = e.props, i = r.needClip, a = r.dot, o = r.dataKey, s = r.dotFill, c = r.unthemedColors, l = ge(eM(r, Xj));
	return /*#__PURE__*/ P.createElement(_D, {
		points: n,
		dot: a,
		className: "recharts-area-dots",
		dotClassName: "recharts-area-dot",
		dataKey: o,
		baseProps: rM(rM({}, l), {}, { fill: s ?? l.fill }),
		unthemedColors: c,
		needClip: i,
		clipPathId: t
	});
}
function mM(e) {
	var t = e.showLabels, n = e.children, r = e.points, i = (0, P.useMemo)(() => wA(() => r.map((e) => {
		var t = {
			x: e.x ?? 0,
			y: e.y ?? 0,
			width: 0,
			lowerWidth: 0,
			upperWidth: 0,
			height: 0
		};
		return rM(rM({}, t), {}, {
			value: e.value,
			payload: e.payload,
			parentViewBox: void 0,
			viewBox: t,
			fill: void 0
		});
	})), [r]);
	return /*#__PURE__*/ P.createElement(Ow, { value: t ? i : void 0 }, n);
}
function hM(e) {
	var t = e.points, n = e.baseLine, r = e.needClip, i = e.clipPathId, a = e.props, o = e.animationElapsedTime, s = e.isAnimating, c = e.isEntrance, l = a.layout, u = a.type, d = a.stroke, f = a.connectNulls, p = a.isRange, m = a.shape, h = a.id, g = eM(a, Zj), _ = ve(g), v = rM(rM({}, _), {}, {
		fill: a.fillObject == null ? _.fill : Cr(Tr(h)),
		id: h,
		points: t,
		connectNulls: f,
		type: u,
		baseLine: n,
		layout: l,
		stroke: d,
		isRange: p,
		animationElapsedTime: o,
		isAnimating: s,
		isEntrance: c
	});
	return /*#__PURE__*/ P.createElement(P.Fragment, null, t?.length > 1 && /*#__PURE__*/ P.createElement(Ae, { clipPath: r ? `url(#clipPath-${i})` : void 0 }, /*#__PURE__*/ P.createElement(TT, {
		option: m,
		DefaultShape: lM.shape,
		shapeProps: v
	})), /*#__PURE__*/ P.createElement(pM, {
		points: t,
		props: g,
		clipPathId: i
	}));
}
function gM(e, t, n) {
	return I(e) ? L(I(t) ? t : void 0, e, n) : R(e) || Ge(e) ? L(I(t) ? t : void 0, 0, n) : e;
}
function _M(e) {
	var t = e.needClip, n = e.clipPathId, r = e.props, i = e.previousPointsRef, a = e.previousBaselineRef, o = r.points, s = r.baseLine, c = r.isAnimationActive, l = r.animationBegin, u = r.animationDuration, d = r.animationEasing, f = r.animationMatchBy, p = r.animationInterpolateFn, m = (0, P.useMemo)(() => ({
		points: o,
		baseLine: s
	}), [o, s]), h = KT(m, a), g = jd(), _ = $T(r.onAnimationStart, r.onAnimationEnd), v = _.isAnimating, y = _.handleAnimationStart, b = _.handleAnimationEnd, x = h.startValue;
	if (g == null) return null;
	var S = Array.isArray(s) && Array.isArray(x) ? GT(x, s, f) : Array.isArray(s) ? GT(null, s, f) : null;
	return /*#__PURE__*/ P.createElement(eE, {
		animationInput: m,
		animationIdPrefix: "recharts-area-",
		items: o,
		previousItemsRef: i,
		isAnimationActive: c,
		animationBegin: l,
		animationDuration: u,
		animationEasing: d,
		onAnimationStart: y,
		onAnimationEnd: b,
		animationInterpolateFn: p,
		animationMatchBy: f,
		layout: g
	}, (e, i, a) => {
		var c = i === 1 ? s : Array.isArray(s) ? p(S, i, g) : a ? s : gM(s, x, i);
		return h.syncStepValue(c, i), /*#__PURE__*/ P.createElement(mM, {
			showLabels: !v,
			points: o
		}, r.children, /*#__PURE__*/ P.createElement(hM, {
			points: e,
			baseLine: c,
			needClip: t,
			clipPathId: n,
			props: r,
			animationElapsedTime: i,
			isAnimating: v || i < 1,
			isEntrance: a
		}), /*#__PURE__*/ P.createElement(zw, { label: r.label }));
	});
}
function vM(e) {
	var t = e.needClip, n = e.clipPathId, r = e.props, i = (0, P.useRef)(null), a = (0, P.useRef)();
	return /*#__PURE__*/ P.createElement(_M, {
		needClip: t,
		clipPathId: n,
		props: r,
		previousPointsRef: i,
		previousBaselineRef: a
	});
}
var yM = class extends P.PureComponent {
	render() {
		var e = this.props, t = e.hide, n = e.dot, r = e.points, i = e.className, a = e.top, o = e.left, s = e.needClip, c = e.xAxisId, l = e.yAxisId, u = e.width, d = e.height, f = e.id, p = e.baseLine, m = e.zIndex;
		if (t) return null;
		var h = F("recharts-area", i), g = f, _ = $A(n), v = _.r, y = _.strokeWidth, b = mT(n), x = v * 2 + y, S = s ? `url(#clipPath-${b ? "" : "dots-"}${g})` : void 0, C = this.props, w = C.fillObject, T = C.fill;
		return /*#__PURE__*/ P.createElement(b7, { zIndex: m }, /*#__PURE__*/ P.createElement(Ae, { className: h }, w != null && /*#__PURE__*/ P.createElement("defs", null, /*#__PURE__*/ P.createElement(Er, {
			id: Tr(f),
			fillObject: w,
			color: T
		})), s && /*#__PURE__*/ P.createElement("defs", null, /*#__PURE__*/ P.createElement(bw, {
			clipPathId: g,
			xAxisId: c,
			yAxisId: l
		}), !b && /*#__PURE__*/ P.createElement("clipPath", { id: `clipPath-dots-${g}` }, /*#__PURE__*/ P.createElement("rect", {
			x: o - x / 2,
			y: a - x / 2,
			width: u + x,
			height: d + x
		}))), /*#__PURE__*/ P.createElement(Mw, {
			xAxisId: c,
			yAxisId: l
		}, /*#__PURE__*/ P.createElement(vM, {
			needClip: s,
			clipPathId: g,
			props: this.props
		}))), /*#__PURE__*/ P.createElement(TD, {
			points: r,
			mainColor: uM(this.props.stroke, this.props.fill),
			itemDataKey: this.props.dataKey,
			activeDot: this.props.activeDot,
			clipPath: S,
			themedActiveStyles: this.props.themedActiveStyles
		}), this.props.isRange && Array.isArray(p) && /*#__PURE__*/ P.createElement(TD, {
			points: p,
			mainColor: uM(this.props.stroke, this.props.fill),
			itemDataKey: this.props.dataKey,
			activeDot: this.props.activeDot,
			clipPath: S,
			themedActiveStyles: this.props.themedActiveStyles
		}));
	}
};
function bM(e) {
	var t = e.activeDot, n = e.animationBegin, r = e.animationDuration, i = e.animationEasing, a = e.connectNulls, o = e.dot, s = e.fill, c = e.fillOpacity, l = e.hide, u = e.isAnimationActive, d = e.legendType, f = e.stroke, p = e.xAxisId, m = e.yAxisId, h = eM(e, Qj), g = Ad(), _ = O5(), v = vw(p, m).needClip, y = Gu(), b = V((t) => zj(t, e.id, y)) ?? {}, x = b.points, S = b.isRange, C = b.baseLine, w = K5();
	if (g !== "horizontal" && g !== "vertical" || w == null || _ !== "AreaChart" && _ !== "ComposedChart") return null;
	var T = w.height, E = w.width, D = w.x, O = w.y;
	return !x || !x.length ? null : /*#__PURE__*/ P.createElement(yM, $j({}, h, {
		activeDot: t,
		animationBegin: n,
		animationDuration: r,
		animationEasing: i,
		baseLine: C,
		connectNulls: a,
		dot: o,
		fill: s,
		fillOpacity: c,
		height: T,
		hide: l,
		layout: g,
		isAnimationActive: u,
		isRange: S,
		legendType: d,
		needClip: v,
		points: x,
		stroke: f,
		width: E,
		left: D,
		top: O,
		xAxisId: p,
		yAxisId: m
	}));
}
var xM = (e, t, n, r, i) => {
	var a = n ?? t;
	if (I(a)) return a;
	var o = e === "horizontal" ? i : r, s = o.scale.domain();
	if (o.type === "number") {
		var c = Math.max(s[0], s[1]), l = Math.min(s[0], s[1]);
		return a === "dataMin" ? l : a === "dataMax" || c < 0 ? c : Math.max(Math.min(s[0], s[1]), 0);
	}
	return a === "dataMin" ? s[0] : a === "dataMax" ? s[1] : s[0];
};
function SM(e) {
	var t = e.areaSettings, n = t.connectNulls, r = t.baseValue, i = t.dataKey, a = e.stackedData, o = e.layout, s = e.chartBaseValue, c = e.xAxis, l = e.yAxis, u = e.displayedData, d = e.dataStartIndex, f = e.xAxisTicks, p = e.yAxisTicks, m = e.bandSize, h = e.stackDataKeys, g = a && a.length, _ = xM(o, s, r, c, l), v = o === "horizontal", y = !1, b = u.map((e, t) => {
		var r;
		if (g) r = a[d + t];
		else {
			var o = K(e, i);
			Array.isArray(o) ? (r = o, y = !0) : r = [_, o];
		}
		var s = r?.[1] ?? null, u = K(e, i), b = g && u == null && h != null && h.length > 0 && h.every((t) => K(e, t) == null), x = s == null || g && !n && u == null || b;
		return v ? {
			x: du({
				axis: c,
				ticks: f,
				bandSize: m,
				entry: e,
				index: t
			}),
			y: x ? null : l.scale.map(s) ?? null,
			value: r,
			payload: e
		} : {
			x: x ? null : c.scale.map(s) ?? null,
			y: du({
				axis: l,
				ticks: p,
				bandSize: m,
				entry: e,
				index: t
			}),
			value: r,
			payload: e
		};
	});
	return {
		points: b,
		baseLine: (g || y ? b.map((e) => {
			var t = Array.isArray(e.value) ? e.value[0] : null;
			return v ? {
				x: e.x,
				y: t != null && e.y != null ? l.scale.map(t) ?? null : null,
				payload: e.payload
			} : {
				x: t == null ? null : c.scale.map(t) ?? null,
				y: e.y,
				payload: e.payload
			};
		}) : v ? l.scale.map(_) : c.scale.map(_)) ?? 0,
		isRange: y
	};
}
function CM(e) {
	var t = wr(e.fill), n = t.color, r = t.fillObject, i = rM(rM({}, e), {}, { fill: n }), a = ar(), o = MD({
		dataKey: i.dataKey,
		xAxisId: i.xAxisId ?? lM.xAxisId,
		yAxisId: i.yAxisId ?? lM.yAxisId
	}), s = AD(o, i), c = jD(o, i), l = r ?? c, u = HC(s), d = gi(s, i, cM), f = FE(i), p = JE(s, i), m = mi(rM(rM(rM({}, i), d), {}, {
		dataKey: o,
		activeDot: i.activeDot,
		legendType: i.legendType ?? iD(i.dot ?? lM.dot, a != null)
	}), lM), h = i.fill ?? (a == null ? m.fill : uM(m.stroke, d?.fill)), g = Gu(), _ = PC(uM(m.stroke, m.fill));
	return /*#__PURE__*/ P.createElement(nE, {
		id: m.id,
		type: "area"
	}, (e) => /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(AT, { legendPayload: dM(m, h, a != null, l) }), /*#__PURE__*/ P.createElement(fM, {
		dataKey: m.dataKey,
		data: m.data,
		stroke: m.stroke,
		strokeWidth: m.strokeWidth,
		fill: m.fill,
		name: m.name,
		hide: m.hide,
		unit: m.unit,
		formatter: m.formatter,
		tooltipType: m.tooltipType,
		id: e
	}), /*#__PURE__*/ P.createElement(fE, {
		type: "area",
		id: e,
		data: m.data,
		dataKey: m.dataKey,
		xAxisId: m.xAxisId,
		yAxisId: m.yAxisId,
		zAxisId: 0,
		stackId: lu(m.stackId),
		hide: m.hide,
		barSize: void 0,
		baseValue: m.baseValue,
		isPanorama: g,
		connectNulls: m.connectNulls
	}), /*#__PURE__*/ P.createElement(BC, { value: u }, /*#__PURE__*/ P.createElement(jC, { value: _ }, /*#__PURE__*/ P.createElement(bM, $j({}, m, {
		id: e,
		dotFill: h,
		fillObject: l,
		unthemedColors: f,
		themedActiveStyles: p
	}))))));
}
var wM = /*#__PURE__*/ P.memo(CM, lf);
wM.displayName = "Area";
// node_modules/tiny-invariant/dist/esm/tiny-invariant.js
var TM = "Invariant failed";
function EM(e, t) {
	if (!e) throw Error(TM);
}
// node_modules/recharts/es6/util/BarUtils.js
var DM = ["option"];
function OM(e, t) {
	if (e == null) return {};
	var n, r, i = kM(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function kM(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var AM = Th;
function jM(e) {
	var t = e.option, n = OM(e, DM);
	return /*#__PURE__*/ P.createElement(TT, {
		option: t,
		DefaultShape: AM,
		shapeProps: n,
		activeClassName: "recharts-active-bar",
		inActiveClassName: "recharts-inactive-bar"
	});
}
var MM = function(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
	return (n, r) => {
		if (I(e)) return e;
		var i = I(n) || R(n);
		return i ? e(n, r) : (!i && EM(!1, `minPointSize callback function received a value with type of ${typeof n}. Currently only numbers or null/undefined are supported.`), t);
	};
}, NM = (e, t, n) => n, PM = H([y6, (e, t) => t], (e, t) => e.filter((e) => e.type === "bar").find((e) => e.id === t)), FM = H([PM], (e) => e?.maxBarSize), IM = (e, t, n, r) => r, LM = H([
	q,
	y6,
	Q_,
	$_,
	NM
], (e, t, n, r, i) => t.filter((t) => e === "horizontal" ? t.xAxisId === n : t.yAxisId === r).filter((e) => e.isPanorama === i).filter((e) => e.hide === !1).filter((e) => e.type === "bar")), RM = (e, t, n) => {
	var r = q(e), i = Q_(e, t), a = $_(e, t);
	if (i != null && a != null) return r === "horizontal" ? G6(e, "yAxis", a, n) : G6(e, "xAxis", i, n);
}, zM = H([
	LM,
	Xg,
	(e, t) => {
		var n = q(e), r = Q_(e, t), i = $_(e, t);
		if (r != null && i != null) return n === "horizontal" ? c8(e, "xAxis", r) : c8(e, "yAxis", i);
	}
], oO), BM = (e, t, n) => {
	var r = PM(e, t);
	if (r == null) return 0;
	var i = Q_(e, t), a = $_(e, t);
	if (i == null || a == null) return 0;
	var o = q(e), s = qg(e), c = r.maxBarSize, l = R(c) ? s : c, u, d;
	return o === "horizontal" ? (u = g8(e, "xAxis", i, n), d = h8(e, "xAxis", i, n)) : (u = g8(e, "yAxis", a, n), d = h8(e, "yAxis", a, n)), yu(u, d, !0) ?? l ?? 0;
}, VM = (e, t, n) => {
	var r = q(e), i = Q_(e, t), a = $_(e, t);
	if (i != null && a != null) {
		var o, s;
		return r === "horizontal" ? (o = g8(e, "xAxis", i, n), s = h8(e, "xAxis", i, n)) : (o = g8(e, "yAxis", a, n), s = h8(e, "yAxis", a, n)), yu(o, s);
	}
}, HM = H([
	zM,
	qg,
	Jg,
	Yg,
	BM,
	VM,
	FM
], pO), UM = (e, t, n) => {
	var r = Q_(e, t);
	if (r != null) return g8(e, "xAxis", r, n);
}, WM = (e, t, n) => {
	var r = $_(e, t);
	if (r != null) return g8(e, "yAxis", r, n);
}, GM = H([
	Vu,
	Uu,
	UM,
	WM,
	(e, t, n) => {
		var r = Q_(e, t);
		if (r != null) return h8(e, "xAxis", r, n);
	},
	(e, t, n) => {
		var r = $_(e, t);
		if (r != null) return h8(e, "yAxis", r, n);
	},
	H([HM, PM], hO),
	q,
	dg,
	VM,
	H([RM, PM], mO),
	H([
		RM,
		PM,
		q,
		UM,
		WM
	], (e, t, n, r, i) => {
		if (e != null && t?.stackId != null) {
			var a = e[t.stackId];
			if (a != null) {
				var o = n === "horizontal" ? i : r;
				if (o?.scale != null) {
					var s = a.stackedData, c = a.graphicalItems, l = c.findIndex((e) => e.id === t.id);
					if (!(l <= 0)) {
						for (var u = [], d = function() {
							var e = s[f], t = c[f];
							if (e == null || t == null || t.type !== "bar") return 1;
							var r = t.minPointSize;
							e.forEach((e, t) => {
								if (e != null) {
									var i = o.scale.map(e[0]), a = o.scale.map(e[1]);
									if (i != null && a != null) {
										var s = n === "horizontal" ? i - a : a - i, c = MM(r, 0)(e[1], t);
										if (Math.abs(c) > 0 && Math.abs(s) < Math.abs(c)) {
											var l = We(s || c) * (Math.abs(c) - Math.abs(s));
											u[t] = (u[t] ?? 0) + l;
										}
									}
								}
							});
						}, f = 0; f < l; f++) if (d()) continue;
						return u;
					}
				}
			}
		}
	}),
	PM,
	IM
], (e, t, n, r, i, a, o, s, c, l, u, d, f, p) => {
	var m = c.chartData, h = c.dataStartIndex, g = c.dataEndIndex;
	if (!(f == null || o == null || t == null || s !== "horizontal" && s !== "vertical" || n == null || r == null || i == null || a == null || l == null)) {
		var _ = f.data, v = _ != null && _.length > 0 ? _ : m?.slice(h, g + 1);
		if (v != null) return LN({
			layout: s,
			barSettings: f,
			pos: o,
			parentViewBox: t,
			bandSize: l,
			xAxis: n,
			yAxis: r,
			xAxisTicks: i,
			yAxisTicks: a,
			stackedData: u,
			stackedMinPointSizeShift: d,
			displayedData: v,
			offset: e,
			cells: p,
			dataStartIndex: h
		});
	}
}), KM = [];
function qM(e, t) {
	return e === t || e.length === t.length && e.every((e, n) => {
		var r = t[n];
		return r != null && e.type === r.type && lf(e.props, r.props);
	});
}
function JM(e) {
	var t = (0, P.useRef)(KM), n = pT(e, h9), r = n.length === 0 ? KM : n;
	return qM(t.current, r) ? t.current : (t.current = r, r);
}
// node_modules/recharts/es6/cartesian/BarStack.js
var YM = ["index"];
function XM() {
	return XM = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, XM.apply(null, arguments);
}
function ZM(e, t) {
	if (e == null) return {};
	var n, r, i = QM(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function QM(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var $M = /*#__PURE__*/ (0, P.createContext)(void 0), eN = (e) => {
	var t = (0, P.useContext)($M);
	if (t != null) return t.stackId;
	if (e != null) return lu(e);
}, tN = (e, t) => `recharts-bar-stack-clip-path-${e}-${t}`, nN = (e) => {
	var t = (0, P.useContext)($M);
	if (t != null) return `url(#${tN(t.stackId, e)})`;
}, rN = (e) => {
	var t = e.index, n = ZM(e, YM), r = nN(t);
	return /*#__PURE__*/ P.createElement(Ae, XM({
		className: "recharts-bar-stack-layer",
		clipPath: r
	}, n));
}, iN = [
	"onMouseEnter",
	"onMouseLeave",
	"onClick"
], aN = [
	"value",
	"background",
	"tooltipPosition"
], oN = ["id"], sN = [
	"onMouseEnter",
	"onClick",
	"onMouseLeave"
];
function cN(e, t) {
	return pN(e) || fN(e, t) || uN(e, t) || lN();
}
function lN() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function uN(e, t) {
	if (e) {
		if (typeof e == "string") return dN(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? dN(e, t) : void 0;
	}
}
function dN(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function fN(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function pN(e) {
	if (Array.isArray(e)) return e;
}
function mN() {
	return mN = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, mN.apply(null, arguments);
}
function hN(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Q(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? hN(Object(n), !0).forEach(function(t) {
			gN(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : hN(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function gN(e, t, n) {
	return (t = _N(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function _N(e) {
	var t = vN(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function vN(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function yN(e, t) {
	if (e == null) return {};
	var n, r, i = bN(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function bN(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var xN = (e, t) => {
	var n = e.dataKey, r = e.name, i = e.fill, a = e.legendType;
	return [{
		inactive: e.hide,
		dataKey: n,
		type: a,
		color: i,
		fill: t,
		value: xu(r, n),
		payload: e
	}];
}, SN = /*#__PURE__*/ P.memo((e) => {
	var t = e.dataKey, n = e.stroke, r = e.strokeWidth, i = e.fill, a = e.name, o = e.hide, s = e.unit, c = e.formatter, l = e.tooltipType, u = e.id, d = e.unthemedColors, f = {
		dataDefinedOnItem: void 0,
		getPosition: tt,
		getEntryColor: (e) => BE(e, i, n, d),
		settings: {
			stroke: n,
			strokeWidth: r,
			fill: i,
			dataKey: t,
			nameKey: void 0,
			name: xu(a, t),
			hide: o,
			type: l,
			color: i,
			unit: s,
			formatter: c,
			graphicalItemId: u
		}
	};
	return /*#__PURE__*/ P.createElement(kT, { tooltipEntrySettings: f });
}), CN = { fill: "#eee" };
function wN(e) {
	var t = V(i5), n = e.data, r = e.dataKey, i = e.background, a = e.allOtherBarProps, o = _e(i), s = gi((e) => e.barBackground, o ?? {}, CN), c = a.onMouseEnter, l = a.onMouseLeave, u = a.onClick, d = yN(a, iN), f = ET(c, r, a.id), p = DT(l), m = OT(u, r, a.id);
	return !i || n == null ? null : /*#__PURE__*/ P.createElement(b7, { zIndex: gO(i, i_.barBackground) }, n.map((e, n) => {
		e.value;
		var a = e.background;
		e.tooltipPosition;
		var c = yN(e, aN);
		if (!a) return null;
		var l = f(e, e.originalDataIndex), u = p(e, e.originalDataIndex), h = m(e, e.originalDataIndex), g = Q(Q(Q(Q(Q(Q({
			option: i,
			isActive: String(e.originalDataIndex) === t
		}, VE(c)), s), a), o), ci(d, e, e.originalDataIndex)), {}, {
			onMouseEnter: l,
			onMouseLeave: u,
			onClick: h,
			dataKey: r,
			index: n,
			className: "recharts-bar-background-rectangle"
		});
		return /*#__PURE__*/ P.createElement(jM, mN({ key: `background-bar-${n}` }, g));
	}));
}
function TN(e) {
	var t = e.showLabels, n = e.children, r = e.rects, i = e.fill, a = e.stroke, o = e.unthemedColors, s = P.useMemo(() => ({
		hasFilledShapes: !0,
		getShapeColors: (e) => {
			var t;
			return zE(r == null || (t = r[e]) == null ? void 0 : t.payload, i, a, o);
		}
	}), [
		r,
		i,
		a,
		o
	]), c = r?.map((e) => {
		var t = {
			x: e.x,
			y: e.y,
			width: e.width,
			lowerWidth: e.width,
			upperWidth: e.width,
			height: e.height
		};
		return Q(Q({}, t), {}, {
			value: e.value,
			payload: e.payload,
			parentViewBox: e.parentViewBox,
			viewBox: t,
			fill: e.fill,
			originalDataIndex: e.originalDataIndex
		});
	});
	return /*#__PURE__*/ P.createElement(Ow, { value: t ? c : void 0 }, /*#__PURE__*/ P.createElement(jC, { value: s }, n));
}
function EN(e) {
	var t = e.shape, n = e.activeBar, r = e.baseProps, i = e.entryStyleOverrides, a = e.themedActiveStyles, o = e.entry, s = e.index, c = e.dataKey, l = V(i5), u = V(o5), d = n && String(o.originalDataIndex) === l && (u == null || c === u), f = l != null && (String(o.originalDataIndex) !== l || u != null && c !== u), p = cN((0, P.useState)(!1), 2), m = p[0], h = p[1], g = cN((0, P.useState)(!1), 2), _ = g[0], v = g[1];
	(0, P.useEffect)(() => {
		var e;
		return d ? (h(!0), e = requestAnimationFrame(() => {
			v(!0);
		})) : (v(!1), f && h(!1)), () => {
			cancelAnimationFrame(e);
		};
	}, [d, f]);
	var y = (0, P.useCallback)(() => {
		d || h(!1);
	}, [d]), b = d && _, x = d || m, S = d ? n === !0 ? t : n : t, C = b ? YE(S === AM || S, a, o) : void 0, w = /*#__PURE__*/ P.createElement(jM, mN({}, r, { name: r.name == null ? void 0 : String(r.name) }, i, o, C, {
		isActive: b,
		option: S,
		index: s,
		dataKey: c,
		animationElapsedTime: e.animationElapsedTime,
		isAnimating: e.isAnimating,
		isEntrance: e.isEntrance,
		onTransitionEnd: y
	}));
	return x ? /*#__PURE__*/ P.createElement(b7, { zIndex: i_.activeBar }, /*#__PURE__*/ P.createElement(rN, { index: o.originalDataIndex }, w)) : w;
}
function DN(e) {
	var t = e.shape, n = e.baseProps, r = e.entryStyleOverrides, i = e.entry, a = e.index, o = e.dataKey;
	return /*#__PURE__*/ P.createElement(jM, mN({}, n, { name: n.name == null ? void 0 : String(n.name) }, r, i, {
		isActive: !1,
		option: t,
		index: a,
		dataKey: o,
		animationElapsedTime: e.animationElapsedTime,
		isAnimating: e.isAnimating,
		isEntrance: e.isEntrance
	}));
}
function ON(e) {
	var t = e.data, n = e.props, r = e.animationElapsedTime, i = e.isAnimating, a = e.isEntrance, o = ge(n) ?? {}, s = o.id, c = yN(o, oN), l = n.shape, u = n.dataKey, d = n.activeBar, f = n.unthemedColors, p = n.themedActiveStyles, m = n.paintFill, h = m == null ? c : Q(Q({}, c), {}, { fill: m }), g = n.onMouseEnter, _ = n.onClick, v = n.onMouseLeave, y = yN(n, sN), b = ET(g, u, s), x = DT(v), S = OT(_, u, s);
	return t ? /*#__PURE__*/ P.createElement(P.Fragment, null, t.map((e, t) => {
		var n = kr(e.payload).fillObject == null ? e : Q(Q({}, e), {}, { fill: Cr(Ar(s, e.originalDataIndex)) });
		return /*#__PURE__*/ P.createElement(rN, mN({
			index: e.originalDataIndex,
			key: `rectangle-${t}`,
			className: "recharts-bar-rectangle"
		}, ci(y, e, e.originalDataIndex), {
			onMouseEnter: b(e, e.originalDataIndex),
			onMouseLeave: x(e, e.originalDataIndex),
			onClick: S(e, e.originalDataIndex)
		}), d ? /*#__PURE__*/ P.createElement(EN, {
			shape: l,
			activeBar: d,
			baseProps: h,
			entryStyleOverrides: IE(e, f),
			themedActiveStyles: p,
			entry: n,
			index: t,
			dataKey: u,
			animationElapsedTime: r,
			isAnimating: i,
			isEntrance: a
		}) : /*#__PURE__*/ P.createElement(DN, {
			shape: l,
			baseProps: h,
			entryStyleOverrides: IE(e, f),
			entry: n,
			index: t,
			dataKey: u,
			animationElapsedTime: r,
			isAnimating: i,
			isEntrance: a
		}));
	})) : null;
}
var kN = (e, t, n) => e == null ? [] : t === 1 ? e.flatMap((e) => e.status === "removed" ? [] : [e.next]) : e.flatMap((e) => {
	if (e.status === "removed") return n === "horizontal" ? [Q(Q({}, e.prev), {}, {
		height: L(e.prev.height, 0, t),
		y: L(e.prev.y, e.prev.y + e.prev.height, t)
	})] : [Q(Q({}, e.prev), {}, { width: L(e.prev.width, 0, t) })];
	if (e.status === "matched") return [Q(Q({}, e.next), {}, {
		x: L(e.prev.x, e.next.x, t),
		y: L(e.prev.y, e.next.y, t),
		width: L(e.prev.width, e.next.width, t),
		height: L(e.prev.height, e.next.height, t)
	})];
	var r = e.next;
	return n === "horizontal" ? [Q(Q({}, r), {}, {
		height: L(0, r.height, t),
		y: L(r.stackedBarStart, r.y, t)
	})] : [Q(Q({}, r), {}, {
		width: L(0, r.width, t),
		x: L(r.stackedBarStart, r.x, t)
	})];
});
function AN(e) {
	var t = e.props, n = e.previousRectanglesRef, r = t.data, i = t.isAnimationActive, a = t.animationBegin, o = t.animationDuration, s = t.animationEasing, c = t.animationInterpolateFn, l = t.layout, u = $T(t.onAnimationStart, t.onAnimationEnd), d = u.isAnimating, f = u.handleAnimationStart, p = u.handleAnimationEnd;
	return /*#__PURE__*/ P.createElement(TN, {
		showLabels: !d,
		rects: r,
		fill: t.fill,
		stroke: t.stroke,
		unthemedColors: t.unthemedColors
	}, /*#__PURE__*/ P.createElement(eE, {
		animationInput: r,
		animationIdPrefix: "recharts-bar-",
		items: r,
		previousItemsRef: n,
		isAnimationActive: i,
		animationBegin: a,
		animationDuration: o,
		animationEasing: s,
		onAnimationStart: f,
		onAnimationEnd: p,
		animationInterpolateFn: c,
		animationMatchBy: t.animationMatchBy,
		layout: l
	}, (e, n, r) => /*#__PURE__*/ P.createElement(Ae, null, /*#__PURE__*/ P.createElement(ON, {
		props: t,
		data: e,
		animationElapsedTime: n,
		isAnimating: d || n < 1,
		isEntrance: r
	}))), /*#__PURE__*/ P.createElement(zw, { label: t.label }), t.children);
}
function jN(e) {
	var t = (0, P.useRef)(null);
	return /*#__PURE__*/ P.createElement(AN, {
		previousRectanglesRef: t,
		props: e
	});
}
var MN = 0, NN = (e, t) => {
	var n = Array.isArray(e.value) ? e.value[1] : e.value;
	return {
		x: e.x,
		y: e.y,
		value: n,
		errorVal: K(e, t)
	};
}, PN = class extends P.PureComponent {
	render() {
		var e = this.props, t = e.hide, n = e.data, r = e.dataKey, i = e.className, a = e.xAxisId, o = e.yAxisId, s = e.needClip, c = e.background, l = e.id, u = e.fillObject, d = e.fill, f = e.stroke, p = e.unthemedColors;
		if (t || n == null) return null;
		var m = F("recharts-bar", i), h = l, g = Nr(n.map((e) => e.payload));
		return /*#__PURE__*/ P.createElement(Ae, {
			className: m,
			id: l
		}, (s || u != null || g) && /*#__PURE__*/ P.createElement("defs", null, s && /*#__PURE__*/ P.createElement(bw, {
			clipPathId: h,
			xAxisId: a,
			yAxisId: o
		}), u != null && /*#__PURE__*/ P.createElement(Er, {
			id: Tr(l),
			fillObject: u,
			color: d
		}), g && /*#__PURE__*/ P.createElement(Mr, {
			id: l,
			entries: n.map((e) => ({
				index: e.originalDataIndex,
				payload: e.payload,
				color: zE(e.payload, d, f, p).fill
			}))
		})), /*#__PURE__*/ P.createElement(Ae, {
			className: "recharts-bar-rectangles",
			clipPath: s ? `url(#clipPath-${h})` : void 0
		}, /*#__PURE__*/ P.createElement(wN, {
			data: n,
			dataKey: r,
			background: c,
			allOtherBarProps: this.props
		}), /*#__PURE__*/ P.createElement(Mw, {
			xAxisId: a,
			yAxisId: o
		}, /*#__PURE__*/ P.createElement(jN, this.props))));
	}
}, FN = {
	activeBar: !1,
	animationBegin: 0,
	animationDuration: 400,
	animationEasing: "ease",
	animationInterpolateFn: kN,
	animationMatchBy: zT,
	background: !1,
	hide: !1,
	isAnimationActive: "auto",
	label: !1,
	legendType: "rect",
	minPointSize: MN,
	shape: AM,
	xAxisId: 0,
	yAxisId: 0,
	zIndex: i_.bar
};
function IN(e) {
	var t = e.xAxisId, n = e.yAxisId, r = e.hide, i = e.legendType, a = e.minPointSize, o = e.activeBar, s = e.animationBegin, c = e.animationDuration, l = e.animationEasing, u = e.isAnimationActive, d = vw(t, n).needClip, f = Ad(), p = Gu(), m = JM(e.children), h = V((t) => GM(t, e.id, p, m));
	if (f !== "vertical" && f !== "horizontal") return null;
	var g, _ = h?.[0];
	return g = _ == null || _.height == null || _.width == null ? 0 : f === "vertical" ? _.height / 2 : _.width / 2, /*#__PURE__*/ P.createElement(WA, {
		xAxisId: t,
		yAxisId: n,
		data: h,
		dataPointFormatter: NN,
		errorBarOffset: g,
		clipPath: d ? `url(#clipPath-${e.id})` : void 0
	}, /*#__PURE__*/ P.createElement(PN, mN({}, e, {
		layout: f,
		needClip: d,
		data: h,
		xAxisId: t,
		yAxisId: n,
		hide: r,
		legendType: i,
		minPointSize: a,
		activeBar: o,
		animationBegin: s,
		animationDuration: c,
		animationEasing: l,
		isAnimationActive: u
	})));
}
function LN(e) {
	var t = e.layout, n = e.barSettings, r = n.dataKey, i = n.minPointSize, a = n.hasCustomShape, o = e.pos, s = e.bandSize, c = e.xAxis, l = e.yAxis, u = e.xAxisTicks, d = e.yAxisTicks, f = e.stackedData, p = e.stackedMinPointSizeShift, m = e.displayedData, h = e.offset, g = e.cells, _ = e.parentViewBox, v = e.dataStartIndex, y = t === "horizontal" ? l : c, b = f ? y.scale.domain() : null, x = pu({ numericAxis: y }), S = y.scale.map(x);
	return m.map((e, n) => {
		var m, y, C, w, T, E;
		if (f) {
			var D = f[n + v];
			if (D == null) return null;
			m = ou(D, b);
		} else m = K(e, r), Array.isArray(m) || (m = [x, m]);
		var O = MM(i, MN)(m[1], n);
		if (t === "horizontal") {
			var k = l.scale.map(m[0]), A = l.scale.map(m[1]);
			if (k == null || A == null) return null;
			y = fu({
				axis: c,
				ticks: u,
				bandSize: s,
				offset: o.offset,
				entry: e,
				index: n
			}), C = A ?? k ?? void 0, w = o.size;
			var j = k - A;
			if (T = Ge(j) ? 0 : j, E = {
				x: y,
				y: h.top,
				width: w,
				height: h.height
			}, f && C != null && (C -= p?.[n + v] ?? 0), Math.abs(O) > 0 && Math.abs(T) < Math.abs(O)) {
				var M = We(T || O) * (Math.abs(O) - Math.abs(T));
				C -= M, T += M;
			}
		} else {
			var N = c.scale.map(m[0]), P = c.scale.map(m[1]);
			if (N == null || P == null) return null;
			if (y = N, C = fu({
				axis: l,
				ticks: d,
				bandSize: s,
				offset: o.offset,
				entry: e,
				index: n
			}), w = P - N, T = o.size, E = {
				x: h.left,
				y: C,
				width: h.width,
				height: T
			}, f && (y += p?.[n + v] ?? 0), Math.abs(O) > 0 && Math.abs(w) < Math.abs(O)) {
				var ee = We(w || O) * (Math.abs(O) - Math.abs(w));
				w += ee;
			}
		}
		return y == null || C == null || w == null || T == null || !a && (w === 0 || T === 0) ? null : jr(Q(Q({}, typeof e == "object" && e ? YD(e, ["id"]) : e), {}, {
			stackedBarStart: S,
			x: y,
			y: C,
			width: w,
			height: T,
			value: f ? m : m[1],
			payload: e,
			background: E,
			tooltipPosition: {
				x: y + w / 2,
				y: C + T / 2
			},
			parentViewBox: _,
			originalDataIndex: n
		}, g && g[n] && g[n].props), e);
	}).filter(Boolean);
}
function RN(e) {
	var t = wr(e.fill), n = t.color, r = t.fillObject, i = Q(Q({}, e), {}, { fill: n }), a = MD({
		dataKey: i.dataKey,
		xAxisId: i.xAxisId ?? FN.xAxisId,
		yAxisId: i.yAxisId ?? FN.yAxisId
	}), o = AD(a, i), s = jD(a, i), c = r ?? s, l = HC(o), u = FE(i), d = JE(o, i), f = gi(o, i, void 0), p = mi(Q(Q({}, i), {}, { dataKey: a }), FN), m = eN(p.stackId), h = Gu(), g = i.fill ?? f?.fill, _ = i.stroke ?? f?.stroke, v = i.strokeWidth ?? f?.strokeWidth, y = i.strokeOpacity ?? f?.strokeOpacity, b = i.strokeDasharray ?? f?.strokeDasharray, x = i.fillOpacity ?? f?.fillOpacity, S = {};
	return g !== void 0 && (S.fill = g), _ !== void 0 && (S.stroke = _), v !== void 0 && (S.strokeWidth = v), y !== void 0 && (S.strokeOpacity = y), b !== void 0 && (S.strokeDasharray = b), x !== void 0 && (S.fillOpacity = x), /*#__PURE__*/ P.createElement(nE, {
		id: p.id,
		type: "bar"
	}, (e) => /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(AT, { legendPayload: xN(Q(Q({}, p), S), c) }), /*#__PURE__*/ P.createElement(SN, {
		dataKey: p.dataKey,
		stroke: S.stroke ?? p.stroke,
		strokeWidth: S.strokeWidth ?? p.strokeWidth,
		fill: S.fill ?? p.fill,
		name: p.name,
		hide: p.hide,
		unit: p.unit,
		formatter: p.formatter,
		tooltipType: p.tooltipType,
		id: e,
		unthemedColors: u
	}), /*#__PURE__*/ P.createElement(fE, {
		type: "bar",
		id: e,
		data: p.data,
		xAxisId: p.xAxisId,
		yAxisId: p.yAxisId,
		zAxisId: 0,
		dataKey: p.dataKey,
		stackId: m,
		hide: p.hide,
		barSize: p.barSize,
		minPointSize: p.minPointSize,
		maxBarSize: p.maxBarSize,
		isPanorama: h,
		hasCustomShape: p.shape != null && p.shape !== AM,
		strokeWidth: S.strokeWidth ?? p.strokeWidth
	}), /*#__PURE__*/ P.createElement(b7, { zIndex: p.zIndex }, /*#__PURE__*/ P.createElement(BC, { value: l }, /*#__PURE__*/ P.createElement(IN, mN({}, p, S, {
		id: e,
		unthemedColors: u,
		themedActiveStyles: d,
		fillObject: c,
		paintFill: c == null ? void 0 : Cr(Tr(e))
	}))))));
}
var zN = /*#__PURE__*/ P.memo(RN, lf);
zN.displayName = "Bar";
// node_modules/recharts/es6/util/axisPropsAreEqual.js
var BN = ["domain", "range"], VN = ["domain", "range"];
function HN(e, t) {
	if (e == null) return {};
	var n, r, i = UN(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function UN(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function WN(e, t) {
	return e === t ? !0 : Array.isArray(e) && e.length === 2 && Array.isArray(t) && t.length === 2 ? e[0] === t[0] && e[1] === t[1] : !1;
}
function GN(e, t) {
	if (e === t) return !0;
	var n = e.domain, r = e.range, i = HN(e, BN), a = t.domain, o = t.range, s = HN(t, VN);
	return !WN(n, a) || !WN(r, o) ? !1 : lf(i, s);
}
// node_modules/recharts/es6/cartesian/XAxis.js
var KN = ["type"], qN = [
	"dangerouslySetInnerHTML",
	"ticks",
	"scale"
], JN = ["id", "scale"];
function YN() {
	return YN = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, YN.apply(null, arguments);
}
function XN(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function ZN(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? XN(Object(n), !0).forEach(function(t) {
			QN(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : XN(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function QN(e, t, n) {
	return (t = $N(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function $N(e) {
	var t = eP(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function eP(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function tP(e, t) {
	if (e == null) return {};
	var n, r, i = nP(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function nP(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function rP(e) {
	var t = B(), n = (0, P.useRef)(null), r = jd(), i = e.type, a = tP(e, KN), o = c_(r, "xAxis", i), s = (0, P.useMemo)(() => {
		if (o != null) return ZN(ZN({}, a), {}, { type: o });
	}, [a, o]);
	return (0, P.useLayoutEffect)(() => {
		s != null && (n.current === null ? t(U_(s)) : n.current !== s && t(W_({
			prev: n.current,
			next: s
		})), n.current = s);
	}, [s, t]), (0, P.useLayoutEffect)(() => () => {
		n.current &&= (t(G_(n.current)), null);
	}, [t]), null;
}
var iP = (e) => {
	var t = e.xAxisId, n = e.className, r = e.height, i = e.label, a = (0, P.useRef)(null), o = (0, P.useRef)(null), s = V(Uu), c = Gu(), l = B(), u = "xAxis", d = V((e) => p8(e, u, t, c)), f = V((e) => e8(e, t)), p = V((e) => a8(e, t)), m = V((e) => s6(e, t)), h = V((e) => {
		var t;
		return !((t = e.chartData.chartData) != null && t.length);
	});
	if ((0, P.useLayoutEffect)(() => {
		h === !1 && r === "auto" && l(X_({
			id: t,
			height: 30
		}));
	}, [
		h,
		r,
		l,
		t
	]), (0, P.useLayoutEffect)(() => {
		if (!(r !== "auto" || !f || cw(i) || /*#__PURE__*/ (0, P.isValidElement)(i) || m == null)) {
			var e = a.current;
			if (e) {
				var n = e.getCalculatedHeight();
				Math.round(f.height) !== Math.round(n) && l(X_({
					id: t,
					height: n
				}));
			}
		}
	}, [
		d,
		f,
		l,
		i,
		t,
		r,
		m
	]), f == null || p == null || m == null) return null;
	e.dangerouslySetInnerHTML, e.ticks, e.scale;
	var g = tP(e, qN);
	m.id, m.scale;
	var _ = tP(m, JN);
	return /*#__PURE__*/ P.createElement(Zk, YN({}, g, _, {
		ref: a,
		labelRef: o,
		x: p.x,
		y: p.y,
		width: f.width,
		height: f.height,
		className: F(`recharts-${u} ${u}`, n),
		viewBox: s,
		ticks: d,
		axisType: u,
		axisId: t
	}));
}, aP = {
	allowDataOverflow: o6.allowDataOverflow,
	allowDecimals: o6.allowDecimals,
	allowDuplicatedCategory: o6.allowDuplicatedCategory,
	angle: o6.angle,
	axisLine: Bk.axisLine,
	height: o6.height,
	hide: !1,
	includeHidden: o6.includeHidden,
	interval: o6.interval,
	label: !1,
	minTickGap: o6.minTickGap,
	mirror: o6.mirror,
	orientation: o6.orientation,
	padding: o6.padding,
	reversed: o6.reversed,
	scale: o6.scale,
	tick: o6.tick,
	tickCount: o6.tickCount,
	tickLine: Bk.tickLine,
	tickSize: Bk.tickSize,
	type: o6.type,
	niceTicks: o6.niceTicks,
	xAxisId: 0
}, oP = /*#__PURE__*/ P.memo((e) => {
	var t = mi(e, aP);
	return /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(rP, {
		allowDataOverflow: t.allowDataOverflow,
		allowDecimals: t.allowDecimals,
		allowDuplicatedCategory: t.allowDuplicatedCategory,
		angle: t.angle,
		dataKey: t.dataKey,
		domain: t.domain,
		height: t.height,
		hide: t.hide,
		id: t.xAxisId,
		includeHidden: t.includeHidden,
		interval: t.interval,
		minTickGap: t.minTickGap,
		mirror: t.mirror,
		name: t.name,
		orientation: t.orientation,
		padding: t.padding,
		reversed: t.reversed,
		scale: t.scale,
		tick: t.tick,
		tickCount: t.tickCount,
		tickFormatter: t.tickFormatter,
		ticks: t.ticks,
		type: t.type,
		unit: t.unit,
		niceTicks: t.niceTicks
	}), /*#__PURE__*/ P.createElement(iP, t));
}, GN);
oP.displayName = "XAxis";
// node_modules/recharts/es6/cartesian/YAxis.js
var sP = ["type"], cP = [
	"dangerouslySetInnerHTML",
	"ticks",
	"scale"
], lP = ["id", "scale"];
function uP() {
	return uP = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, uP.apply(null, arguments);
}
function dP(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function fP(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? dP(Object(n), !0).forEach(function(t) {
			pP(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : dP(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function pP(e, t, n) {
	return (t = mP(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function mP(e) {
	var t = hP(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function hP(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function gP(e, t) {
	if (e == null) return {};
	var n, r, i = _P(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function _P(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function vP(e) {
	var t = B(), n = (0, P.useRef)(null), r = jd(), i = e.type, a = gP(e, sP), o = c_(r, "yAxis", i), s = (0, P.useMemo)(() => {
		if (o != null) return fP(fP({}, a), {}, { type: o });
	}, [o, a]);
	return (0, P.useLayoutEffect)(() => {
		s != null && (n.current === null ? t(K_(s)) : n.current !== s && t(q_({
			prev: n.current,
			next: s
		})), n.current = s);
	}, [s, t]), (0, P.useLayoutEffect)(() => () => {
		n.current &&= (t(J_(n.current)), null);
	}, [t]), null;
}
function yP(e) {
	var t = e.yAxisId, n = e.className, r = e.width, i = e.label, a = (0, P.useRef)(null), o = (0, P.useRef)(null), s = V(Uu), c = Gu(), l = B(), u = "yAxis", d = V((e) => s8(e, t)), f = V((e) => o8(e, t)), p = V((e) => p8(e, u, t, c)), m = V((e) => u6(e, t)), h = V((e) => {
		var t;
		return !((t = e.chartData.chartData) != null && t.length);
	}), g = (0, P.useCallback)(() => l(Y_({
		id: t,
		width: 60
	})), [l, t]), _ = (0, P.useRef)(g);
	if (_.current = g, (0, P.useLayoutEffect)(() => {
		h === !1 && r === "auto" && _.current();
	}, [
		h,
		r,
		g
	]), (0, P.useLayoutEffect)(() => {
		if (!(r !== "auto" || !d || cw(i) || /*#__PURE__*/ (0, P.isValidElement)(i) || m == null)) {
			var e = a.current;
			if (e) {
				var n = e.getCalculatedWidth();
				Math.round(d.width) !== Math.round(n) && l(Y_({
					id: t,
					width: n
				}));
			}
		}
	}, [
		p,
		d,
		l,
		i,
		t,
		r,
		m
	]), d == null || f == null || m == null) return null;
	e.dangerouslySetInnerHTML, e.ticks, e.scale;
	var v = gP(e, cP);
	m.id, m.scale;
	var y = gP(m, lP);
	return /*#__PURE__*/ P.createElement(Zk, uP({}, v, y, {
		ref: a,
		labelRef: o,
		x: f.x,
		y: f.y,
		tickTextProps: r === "auto" ? { width: void 0 } : { width: r },
		width: d.width,
		height: d.height,
		className: F(`recharts-${u} ${u}`, n),
		viewBox: s,
		ticks: p,
		axisType: u,
		axisId: t
	}));
}
var bP = {
	allowDataOverflow: l6.allowDataOverflow,
	allowDecimals: l6.allowDecimals,
	allowDuplicatedCategory: l6.allowDuplicatedCategory,
	angle: l6.angle,
	axisLine: Bk.axisLine,
	hide: !1,
	includeHidden: l6.includeHidden,
	interval: l6.interval,
	label: !1,
	minTickGap: l6.minTickGap,
	mirror: l6.mirror,
	orientation: l6.orientation,
	padding: l6.padding,
	reversed: l6.reversed,
	scale: l6.scale,
	tick: l6.tick,
	tickCount: l6.tickCount,
	tickLine: Bk.tickLine,
	tickSize: Bk.tickSize,
	type: l6.type,
	niceTicks: l6.niceTicks,
	width: l6.width,
	yAxisId: 0
}, xP = /*#__PURE__*/ P.memo((e) => {
	var t = mi(e, bP);
	return /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(vP, {
		interval: t.interval,
		id: t.yAxisId,
		scale: t.scale,
		type: t.type,
		domain: t.domain,
		allowDataOverflow: t.allowDataOverflow,
		dataKey: t.dataKey,
		allowDuplicatedCategory: t.allowDuplicatedCategory,
		allowDecimals: t.allowDecimals,
		tickCount: t.tickCount,
		padding: t.padding,
		includeHidden: t.includeHidden,
		reversed: t.reversed,
		ticks: t.ticks,
		width: t.width,
		orientation: t.orientation,
		mirror: t.mirror,
		hide: t.hide,
		unit: t.unit,
		name: t.name,
		angle: t.angle,
		minTickGap: t.minTickGap,
		tick: t.tick,
		tickFormatter: t.tickFormatter,
		niceTicks: t.niceTicks
	}), /*#__PURE__*/ P.createElement(yP, t));
}, GN);
xP.displayName = "YAxis";
var SP = H([
	(e, t) => t,
	q,
	E_,
	F_,
	Zx,
	$x,
	M5,
	Vu
], W5);
// node_modules/recharts/es6/util/getRelativeCoordinate.js
function CP(e) {
	return "getBBox" in e.currentTarget && typeof e.currentTarget.getBBox == "function";
}
function wP(e) {
	var t = e.currentTarget.getBoundingClientRect(), n, r;
	if (CP(e)) {
		var i = e.currentTarget.getBBox();
		n = i.width > 0 ? t.width / i.width : 1, r = i.height > 0 ? t.height / i.height : 1;
	} else {
		var a = e.currentTarget;
		n = a.offsetWidth > 0 ? t.width / a.offsetWidth : 1, r = a.offsetHeight > 0 ? t.height / a.offsetHeight : 1;
	}
	var o = (e, i) => ({
		relativeX: Math.round((e - t.left) / n),
		relativeY: Math.round((i - t.top) / r)
	});
	return "touches" in e ? Array.from(e.touches).map((e) => o(e.clientX, e.clientY)) : o(e.clientX, e.clientY);
}
// node_modules/recharts/es6/state/mouseEventsMiddleware.js
var TP = wc("mouseClick"), EP = jl();
EP.startListening({
	actionCreator: TP,
	effect: (e, t) => {
		var n = e.payload, r = SP(t.getState(), wP(n));
		r?.activeIndex != null && t.dispatch(L8({
			activeIndex: r.activeIndex,
			activeDataKey: void 0,
			activeCoordinate: r.activeCoordinate
		}));
	}
});
var DP = wc("mouseMove");
function OP() {
	var e = jl(), t = null, n = null, r = null;
	return e.startListening({
		actionCreator: P8,
		effect: () => {
			t !== null && (cancelAnimationFrame(t), t = null), n !== null && (clearTimeout(n), n = null), r = null;
		}
	}), e.startListening({
		actionCreator: DP,
		effect: (e, i) => {
			var a = e.payload, o = i.getState().eventSettings, s = o.throttleDelay, c = o.throttledEvents, l = c === "all" || c?.includes("mousemove");
			t !== null && (cancelAnimationFrame(t), t = null), n === null || typeof s == "number" && l || (clearTimeout(n), n = null), r = wP(a);
			var u = () => {
				var e = i.getState(), a = x8(e, e.tooltip.settings.shared);
				if (!r) t = null, n = null;
				else {
					if (a === "axis") {
						var o = SP(e, r);
						o?.activeIndex == null ? i.dispatch(P8()) : i.dispatch(I8({
							activeIndex: o.activeIndex,
							activeDataKey: void 0,
							activeCoordinate: o.activeCoordinate
						}));
					}
					t = null, n = null;
				}
			};
			l ? s === "raf" ? t = requestAnimationFrame(u) : typeof s == "number" && n === null && (n = setTimeout(u, s)) : u();
		}
	}), e;
}
// node_modules/recharts/es6/state/reduxDevtoolsJsonStringifyReplacer.js
function kP(e, t) {
	return t instanceof HTMLElement ? `HTMLElement <${t.tagName} class="${t.className}">` : t === window ? "global.window" : e === "children" && typeof t == "object" && t ? "<<CHILDREN>>" : t;
}
// node_modules/recharts/es6/state/rootPropsSlice.js
var AP = {
	accessibilityLayer: !0,
	barCategoryGap: "10%",
	barGap: 4,
	barSize: void 0,
	className: void 0,
	maxBarSize: void 0,
	stackOffset: "none",
	syncId: void 0,
	syncMethod: "index",
	baseValue: void 0,
	reverseStackOrder: !1
}, jP = Gc({
	name: "rootProps",
	initialState: AP,
	reducers: { updateOptions: (e, t) => {
		e.accessibilityLayer = t.payload.accessibilityLayer, e.barCategoryGap = t.payload.barCategoryGap, e.barGap = t.payload.barGap ?? AP.barGap, e.barSize = t.payload.barSize, e.maxBarSize = t.payload.maxBarSize, e.stackOffset = t.payload.stackOffset, e.syncId = t.payload.syncId, e.syncMethod = t.payload.syncMethod, e.className = t.payload.className, e.baseValue = t.payload.baseValue, e.reverseStackOrder = t.payload.reverseStackOrder;
	} }
}), MP = jP.reducer, NP = jP.actions.updateOptions, PP = Gc({
	name: "polarOptions",
	initialState: null,
	reducers: { updatePolarOptions: (e, t) => e === null ? t.payload : (e.startAngle = t.payload.startAngle, e.endAngle = t.payload.endAngle, e.cx = t.payload.cx, e.cy = t.payload.cy, e.innerRadius = t.payload.innerRadius, e.outerRadius = t.payload.outerRadius, e) }
}), FP = PP.actions.updatePolarOptions, IP = PP.reducer, LP = wc("keyDown"), RP = wc("focus"), zP = wc("blur"), BP = jl(), VP = null, HP = null, UP = null;
BP.startListening({
	actionCreator: LP,
	effect: (e, t) => {
		UP = e.payload, VP !== null && (cancelAnimationFrame(VP), VP = null);
		var n = t.getState().eventSettings, r = n.throttleDelay, i = n.throttledEvents, a = i === "all" || i.includes("keydown");
		HP === null || typeof r == "number" && a || (clearTimeout(HP), HP = null);
		var o = () => {
			try {
				var e = t.getState();
				if (e.rootProps.accessibilityLayer === !1) return;
				var n = e.tooltip.keyboardInteraction, r = UP;
				if (r !== "ArrowRight" && r !== "ArrowLeft" && r !== "Enter") return;
				var i = Q8(n, Bx(e), H6(e), Yx(e)), a = i == null ? -1 : Number(i), o = !Number.isFinite(a) || a < 0, s = $x(e), c = Bx(e), l = x8(e, e.tooltip.settings.shared);
				if (r === "Enter") {
					if (o) return;
					var u = L5(e, l, "hover", String(n.index));
					t.dispatch(z8({
						active: !n.active,
						activeIndex: n.index,
						activeCoordinate: u
					}));
					return;
				}
				var d = _8(e) === "left-to-right" ? 1 : -1, f = r === "ArrowRight" ? 1 : -1, p;
				if (o) {
					var m = H6(e), h = Yx(e), g = f * d, _ = (e) => ({
						active: !1,
						index: String(e),
						dataKey: void 0,
						graphicalItemId: void 0,
						coordinate: void 0
					});
					if (p = -1, g > 0) {
						for (var v = 0; v < c.length; v++) if (Q8(_(v), c, m, h) != null) {
							p = v;
							break;
						}
					} else for (var y = c.length - 1; y >= 0; y--) if (Q8(_(y), c, m, h) != null) {
						p = y;
						break;
					}
					if (p < 0) return;
				} else {
					p = a + f * d;
					var b = s?.length || c.length;
					if (b === 0 || p >= b || p < 0) return;
				}
				var x = L5(e, l, "hover", String(p));
				t.dispatch(z8({
					active: !0,
					activeIndex: p.toString(),
					activeCoordinate: x
				}));
			} finally {
				VP = null, HP = null;
			}
		};
		a ? r === "raf" ? VP = requestAnimationFrame(o) : typeof r == "number" && HP === null && (o(), UP = null, HP = setTimeout(() => {
			UP ? o() : (HP = null, VP = null);
		}, r)) : o();
	}
}), BP.startListening({
	actionCreator: RP,
	effect: (e, t) => {
		var n = t.getState();
		if (n.rootProps.accessibilityLayer !== !1) {
			var r = n.tooltip.keyboardInteraction;
			if (!r.active && r.index == null) {
				var i = "0", a = L5(n, x8(n, n.tooltip.settings.shared), "hover", String(i));
				t.dispatch(z8({
					active: !0,
					activeIndex: i,
					activeCoordinate: a
				}));
			}
		}
	}
}), BP.startListening({
	actionCreator: zP,
	effect: (e, t) => {
		var n = t.getState();
		if (n.rootProps.accessibilityLayer !== !1) {
			var r = n.tooltip.keyboardInteraction;
			r.active && t.dispatch(z8({
				active: !1,
				activeIndex: r.index,
				activeCoordinate: r.coordinate
			}));
		}
	}
});
// node_modules/recharts/es6/util/createEventProxy.js
function WP(e) {
	e.persist();
	var t = e.currentTarget;
	return new Proxy(e, { get: (e, n) => {
		if (n === "currentTarget") return t;
		var r = Reflect.get(e, n);
		return typeof r == "function" ? r.bind(e) : r;
	} });
}
// node_modules/recharts/es6/state/externalEventsMiddleware.js
var GP = wc("externalEvent");
function KP() {
	var e = jl(), t = /* @__PURE__ */ new Map(), n = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map();
	return e.startListening({
		actionCreator: GP,
		effect: (e, i) => {
			var a = e.payload, o = a.handler, s = a.reactEvent;
			if (o != null) {
				var c = s.type, l = WP(s);
				r.set(c, {
					handler: o,
					reactEvent: l
				});
				var u = t.get(c);
				u !== void 0 && (cancelAnimationFrame(u), t.delete(c));
				var d = i.getState().eventSettings, f = d.throttleDelay, p = d.throttledEvents, m = p === "all" || p?.includes(c), h = n.get(c);
				h === void 0 || typeof f == "number" && m || (clearTimeout(h), n.delete(c));
				var g = () => {
					var e = r.get(c);
					try {
						if (!e) return;
						var a = e.handler, o = e.reactEvent, s = i.getState(), l = {
							activeCoordinate: l5(s),
							activeDataKey: o5(s),
							activeIndex: i5(s),
							activeLabel: a5(s),
							activeTooltipIndex: i5(s),
							isTooltipActive: u5(s)
						};
						a && a(l, o);
					} finally {
						t.delete(c), n.delete(c), r.delete(c);
					}
				};
				if (!m) g();
				else if (f === "raf") {
					var _ = requestAnimationFrame(g);
					t.set(c, _);
				} else if (typeof f == "number") {
					if (!n.has(c)) {
						g();
						var v = setTimeout(g, f);
						n.set(c, v);
					}
				} else g();
			}
		}
	}), e;
}
var qP = H([
	H([cx], (e) => e.tooltipItemPayloads),
	(e, t) => t,
	(e, t, n) => n
], (e, t, n) => {
	if (t != null) {
		var r = e.find((e) => e.settings.graphicalItemId === n);
		if (r != null) {
			var i = r.getPosition;
			if (i != null) return i(t);
		}
	}
}), JP = wc("touchMove");
function YP() {
	var e = jl(), t = null, n = null, r = null, i = null;
	return e.startListening({
		actionCreator: JP,
		effect: (e, a) => {
			var o = e.payload;
			if (o.touches != null && o.touches.length !== 0) {
				i = WP(o);
				var s = a.getState().eventSettings, c = s.throttleDelay, l = s.throttledEvents, u = l === "all" || l.includes("touchmove");
				t !== null && (cancelAnimationFrame(t), t = null), n === null || typeof c == "number" && u || (clearTimeout(n), n = null), r = Array.from(o.touches).map((e) => wP({
					clientX: e.clientX,
					clientY: e.clientY,
					currentTarget: o.currentTarget
				}));
				var d = () => {
					try {
						if (i == null) return;
						var e = a.getState(), o = x8(e, e.tooltip.settings.shared);
						if (o === "axis") {
							var s = r?.[0];
							if (s == null) return;
							var c = SP(e, s);
							c?.activeIndex != null && a.dispatch(I8({
								activeIndex: c.activeIndex,
								activeDataKey: void 0,
								activeCoordinate: c.activeCoordinate
							}));
						} else if (o === "item") {
							var l = i.touches[0];
							if (document.elementFromPoint == null || l == null) return;
							var u = document.elementFromPoint(l.clientX, l.clientY);
							if (!u || !u.getAttribute) return;
							var d = u.getAttribute(ku), f = u.getAttribute("data-recharts-item-id") ?? void 0, p = Ix(e).find((e) => e.id === f);
							if (d == null || p == null || f == null) return;
							var m = p.dataKey, h = qP(e, d, f);
							a.dispatch(M8({
								activeDataKey: m,
								activeIndex: d,
								activeCoordinate: h,
								activeGraphicalItemId: f
							}));
						}
					} finally {
						t = null, n = null;
					}
				};
				u ? c === "raf" ? t = requestAnimationFrame(d) : typeof c == "number" && n === null && (d(), i = null, n = setTimeout(() => {
					i ? d() : (n = null, t = null);
				}, c)) : d();
			}
		}
	}), e;
}
// node_modules/recharts/es6/state/eventSettingsSlice.js
var XP = {
	throttleDelay: "raf",
	throttledEvents: [
		"mousemove",
		"touchmove",
		"pointermove",
		"scroll",
		"wheel"
	]
}, ZP = Gc({
	name: "eventSettings",
	initialState: XP,
	reducers: { setEventSettings: (e, t) => {
		t.payload.throttleDelay != null && (e.throttleDelay = t.payload.throttleDelay), t.payload.throttledEvents != null && (e.throttledEvents = U(t.payload.throttledEvents));
	} }
}), QP = ZP.actions.setEventSettings, $P = ZP.reducer, eF = Gc({
	name: "zoom",
	initialState: {
		x: m1,
		y: m1
	},
	reducers: {
		setAxisViewport(e, t) {
			var n = t.payload, r = n.dimension, i = x1(n.viewport);
			b1(e[r], i) || (e[r] = i);
		},
		setZoom(e, t) {
			var n = x1(t.payload.x), r = x1(t.payload.y);
			b1(e.x, n) || (e.x = n), b1(e.y, r) || (e.y = r);
		},
		resetZoom(e) {
			b1(e.x, m1) || (e.x = m1), b1(e.y, m1) || (e.y = m1);
		}
	}
}), tF = eF.actions;
tF.setAxisViewport, tF.setZoom, tF.resetZoom;
var nF = eF.reducer, rF = Gc({
	name: "zoomSettings",
	initialState: {
		limits: null,
		axis: null
	},
	reducers: {
		setZoomLimits(e, t) {
			var n = t.payload;
			(e.limits?.minZoom !== n?.minZoom || e.limits?.maxZoom !== n?.maxZoom) && (e.limits = n);
		},
		setZoomAxis(e, t) {
			e.axis = t.payload;
		}
	}
}), iF = rF.actions;
iF.setZoomAxis, iF.setZoomLimits;
// node_modules/recharts/es6/state/store.js
var aF = Jo({
	brush: bO,
	cartesianAxis: Z_,
	chartData: jg,
	errorBars: zA,
	eventSettings: $P,
	graphicalItems: dE,
	layout: zl,
	legend: Ud,
	options: R7,
	polarAxis: aT,
	polarOptions: IP,
	referenceElements: kO,
	renderedTicks: Tk,
	rootProps: MP,
	tooltip: B8,
	zIndex: y7,
	zoom: nF,
	zoomSettings: rF.reducer
});
function oF(e) {
	typeof window < "u" && window.requestAnimationFrame ? window.requestAnimationFrame(e) : setTimeout(e, 10);
}
var sF = function(e) {
	var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "Chart";
	return Fc({
		reducer: aF,
		preloadedState: e,
		middleware: (e) => e({
			serializableCheck: !1,
			immutableCheck: ![
				"commonjs",
				"es6",
				"production"
			].includes("es6")
		}).concat([
			EP.middleware,
			OP().middleware,
			BP.middleware,
			KP().middleware,
			YP().middleware
		]),
		enhancers: (e) => {
			var t = e;
			return typeof e == "function" && (t = e()), t.concat(Nc({
				type: "callback",
				queueNotification: oF
			}));
		},
		devTools: hp.devToolsEnabled && {
			serialize: { replacer: kP },
			name: `recharts-${t}`
		}
	});
};
// node_modules/recharts/es6/state/RechartsStoreProvider.js
function cF(e) {
	var t = e.preloadedState, n = e.children, r = e.reduxStoreName, i = Gu(), a = (0, P.useRef)(null);
	if (i) return n;
	a.current ??= sF(t, r);
	var o = Ja;
	return /*#__PURE__*/ P.createElement(of, {
		context: o,
		store: a.current
	}, n);
}
// node_modules/recharts/es6/state/ReportMainChartProps.js
function lF(e) {
	var t = e.layout, n = e.margin, r = B(), i = Gu();
	return (0, P.useEffect)(() => {
		i || (r(Il(t)), r(Fl(n)));
	}, [
		r,
		i,
		t,
		n
	]), null;
}
var uF = /*#__PURE__*/ (0, P.memo)(lF, lf);
// node_modules/recharts/es6/state/ReportChartProps.js
function dF(e) {
	var t = B();
	return (0, P.useEffect)(() => {
		t(NP(e));
	}, [t, e]), null;
}
var fF = /*#__PURE__*/ (0, P.memo)((e) => {
	var t = B();
	return (0, P.useEffect)(() => {
		t(QP(e));
	}, [t, e]), null;
}, lf);
// node_modules/recharts/es6/zIndex/ZIndexPortal.js
function pF(e) {
	var t = e.zIndex, n = e.isPanorama, r = (0, P.useRef)(null), i = B();
	return (0, P.useLayoutEffect)(() => (r.current && i(_7({
		zIndex: t,
		element: r.current,
		isPanorama: n
	})), () => {
		i(v7({
			zIndex: t,
			isPanorama: n
		}));
	}), [
		i,
		t,
		n
	]), /*#__PURE__*/ P.createElement("g", {
		ref: r,
		tabIndex: -1,
		style: { outline: "none" },
		className: `recharts-zIndex-layer_${t}`
	});
}
function mF(e) {
	var t = e.children, n = e.isPanorama, r = V(i7);
	if (!r || r.length === 0) return t;
	var i = r.filter((e) => e < 0), a = r.filter((e) => e > 0);
	return /*#__PURE__*/ P.createElement(P.Fragment, null, i.map((e) => /*#__PURE__*/ P.createElement(pF, {
		key: e,
		zIndex: e,
		isPanorama: n
	})), t, a.map((e) => /*#__PURE__*/ P.createElement(pF, {
		key: e,
		zIndex: e,
		isPanorama: n
	})));
}
// node_modules/recharts/es6/container/RootSurface.js
var hF = ["children"];
function gF(e, t) {
	if (e == null) return {};
	var n, r, i = _F(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function _F(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function vF() {
	return vF = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, vF.apply(null, arguments);
}
var yF = {
	width: "100%",
	height: "100%",
	display: "block"
}, bF = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n = Dd(), r = Od(), i = Rp();
	if (!Vl(n) || !Vl(r)) return null;
	var a = e.children, o = e.otherAttributes, s = e.title, c = e.desc, l, u;
	return o != null && (l = typeof o.tabIndex == "number" ? o.tabIndex : i ? 0 : void 0, u = typeof o.role == "string" ? o.role : i ? "application" : void 0), /*#__PURE__*/ P.createElement(we, vF({}, o, {
		title: s,
		desc: c,
		role: u,
		tabIndex: l,
		width: n,
		height: r,
		style: yF,
		ref: t
	}), a);
}), xF = (e) => {
	var t = e.children, n = V(qu);
	if (!n) return null;
	var r = n.width, i = n.height, a = n.y, o = n.x;
	return /*#__PURE__*/ P.createElement(we, {
		width: r,
		height: i,
		x: o,
		y: a
	}, t);
}, SF = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n = e.children, r = gF(e, hF);
	return Gu() ? /*#__PURE__*/ P.createElement(xF, null, /*#__PURE__*/ P.createElement(mF, { isPanorama: !0 }, n)) : /*#__PURE__*/ P.createElement(bF, vF({ ref: t }, r), /*#__PURE__*/ P.createElement(mF, { isPanorama: !1 }, n));
});
// node_modules/recharts/es6/util/useReportScale.js
function CF(e, t) {
	return OF(e) || DF(e, t) || TF(e, t) || wF();
}
function wF() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function TF(e, t) {
	if (e) {
		if (typeof e == "string") return EF(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? EF(e, t) : void 0;
	}
}
function EF(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function DF(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function OF(e) {
	if (Array.isArray(e)) return e;
}
function kF() {
	var e = B(), t = CF((0, P.useState)(null), 2), n = t[0], r = t[1];
	return (0, P.useEffect)(() => {
		if (n != null) {
			var t = n.getBoundingClientRect().width / n.offsetWidth;
			G(t) && e(Rl(t));
		}
	}, [n, e]), r;
}
// node_modules/recharts/es6/chart/RechartsWrapper.js
var AF = [
	"observe",
	"initialWidth",
	"initialHeight"
];
function jF(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function MF(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? jF(Object(n), !0).forEach(function(t) {
			NF(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : jF(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function NF(e, t, n) {
	return (t = PF(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function PF(e) {
	var t = FF(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function FF(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function IF() {
	return IF = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, IF.apply(null, arguments);
}
function LF(e, t) {
	return HF(e) || VF(e, t) || zF(e, t) || RF();
}
function RF() {
	throw TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function zF(e, t) {
	if (e) {
		if (typeof e == "string") return BF(e, t);
		var n = {}.toString.call(e).slice(8, -1);
		return n === "Object" && e.constructor && (n = e.constructor.name), n === "Map" || n === "Set" ? Array.from(e) : n === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n) ? BF(e, t) : void 0;
	}
}
function BF(e, t) {
	(t == null || t > e.length) && (t = e.length);
	for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
	return r;
}
function VF(e, t) {
	var n = e == null ? null : typeof Symbol < "u" && e[Symbol.iterator] || e["@@iterator"];
	if (n != null) {
		var r, i, a, o, s = [], c = !0, l = !1;
		try {
			if (a = (n = n.call(e)).next, t === 0) {
				if (Object(n) !== n) return;
				c = !1;
			} else for (; !(c = (r = a.call(n)).done) && (s.push(r.value), s.length !== t); c = !0);
		} catch (e) {
			l = !0, i = e;
		} finally {
			try {
				if (!c && n.return != null && (o = n.return(), Object(o) !== o)) return;
			} finally {
				if (l) throw i;
			}
		}
		return s;
	}
}
function HF(e) {
	if (Array.isArray(e)) return e;
}
function UF(e, t) {
	if (e == null) return {};
	var n, r, i = WF(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function WF(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var GF = () => (Z7(), null);
function KF(e) {
	if (typeof e == "number") return e;
	if (typeof e == "string") {
		var t = parseFloat(e);
		if (!Number.isNaN(t)) return t;
	}
	return 0;
}
var qF = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n = e.observe, r = e.initialWidth, i = e.initialHeight, a = UF(e, AF), o = LF(Bo({
		box: "content-box",
		initialSize: {
			width: r,
			height: i
		},
		observe: n,
		measureWithoutResizeObserver: !1
	}), 2), s = o[0], c = o[1], l = (0, P.useCallback)((e) => {
		typeof t == "function" && t(e), c(e);
	}, [t, c]);
	return /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(Fd, {
		width: s.width,
		height: s.height
	}), /*#__PURE__*/ P.createElement("div", IF({ ref: l }, a)));
}), JF = /*#__PURE__*/ (0, P.forwardRef)((e, t) => /*#__PURE__*/ P.createElement(qF, IF({}, e, {
	ref: t,
	observe: !0,
	initialWidth: KF(e.style?.width),
	initialHeight: KF(e.style?.height)
}))), YF = /*#__PURE__*/ (0, P.forwardRef)((e, t) => /*#__PURE__*/ P.createElement(qF, IF({}, e, {
	ref: t,
	observe: !1,
	initialWidth: KF(e.width),
	initialHeight: KF(e.height)
})));
function XF(e) {
	return e instanceof Element && e.matches("svg.recharts-surface");
}
var ZF = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n = e.width, r = e.height;
	return /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(Fd, {
		width: n,
		height: r
	}), /*#__PURE__*/ P.createElement("div", IF({ ref: t }, e)));
}), QF = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n = e.width, r = e.height;
	return typeof n == "string" || typeof r == "string" ? /*#__PURE__*/ P.createElement(YF, IF({}, e, { ref: t })) : typeof n == "number" && typeof r == "number" ? /*#__PURE__*/ P.createElement(ZF, IF({}, e, {
		width: n,
		height: r,
		ref: t
	})) : /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(Fd, {
		width: n,
		height: r
	}), /*#__PURE__*/ P.createElement("div", IF({ ref: t }, e)));
});
function $F(e) {
	return e ? JF : QF;
}
var eI = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n, r, i = e.children, a = e.className, o = e.height, s = e.onClick, c = e.onContextMenu, l = e.onDoubleClick, u = e.onMouseDown, d = e.onMouseEnter, f = e.onMouseLeave, p = e.onMouseMove, m = e.onMouseUp, h = e.onTouchEnd, g = e.onTouchMove, _ = e.onTouchStart, v = e.style, y = e.width, b = e.responsive, x = e.dispatchTouchEvents, S = x === void 0 || x, C = (0, P.useRef)(null), w = B(), T = V((e) => e.tooltip.settings.trigger === "hover" && x8(e, e.tooltip.settings.shared) === "axis"), E = (0, P.useRef)(null);
	(0, P.useEffect)(() => () => {
		var e;
		(e = E.current) == null || e.abort(), E.current = null;
	}, []);
	var D = V((e) => e.rootProps.accessibilityLayer !== !1), O = LF((0, P.useState)(null), 2), k = O[0], A = O[1], j = LF((0, P.useState)(null), 2), M = j[0], N = j[1], ee = kF(), te = ar(), ne = xd(), re = ne?.width > 0 ? ne.width : y, ie = ne?.height > 0 ? ne.height : o, ae = (0, P.useCallback)((e) => {
		ee(e), typeof t == "function" && t(e), e != null && (A(e), N(e), C.current = e);
	}, [
		ee,
		t,
		A,
		N
	]), oe = (0, P.useCallback)((e) => {
		if (T && "pointerType" in e.nativeEvent && e.nativeEvent.pointerType === "touch") {
			var t, n = e.currentTarget;
			(t = E.current) == null || t.abort();
			var r = new AbortController();
			E.current = r;
			var i = (e) => {
				e.composedPath().includes(n) || (r.abort(), E.current = null, w(P8()));
			}, a = {
				capture: !0,
				signal: r.signal
			};
			n.ownerDocument.addEventListener("pointerdown", i, a), n.ownerDocument.addEventListener("pointermove", i, a);
		}
		w(TP(e)), w(GP({
			handler: s,
			reactEvent: e
		}));
	}, [
		w,
		s,
		T
	]), se = (0, P.useCallback)((e) => {
		w(DP(e)), w(GP({
			handler: d,
			reactEvent: e
		}));
	}, [w, d]), ce = (0, P.useCallback)((e) => {
		E.current || w(P8()), w(GP({
			handler: f,
			reactEvent: e
		}));
	}, [w, f]), le = (0, P.useCallback)((e) => {
		w(DP(e)), w(GP({
			handler: p,
			reactEvent: e
		}));
	}, [w, p]), ue = (0, P.useCallback)(() => {
		w(RP());
	}, [w]), de = (0, P.useCallback)(() => {
		w(zP());
	}, [w]), fe = (0, P.useCallback)((e) => {
		e.altKey || e.ctrlKey || e.metaKey || (D && XF(e.target) && (e.key === "ArrowLeft" || e.key === "ArrowRight" || e.key === "Enter") && e.preventDefault(), w(LP(e.key)));
	}, [w, D]), pe = (0, P.useCallback)((e) => {
		w(GP({
			handler: c,
			reactEvent: e
		}));
	}, [w, c]), me = (0, P.useCallback)((e) => {
		w(GP({
			handler: l,
			reactEvent: e
		}));
	}, [w, l]), he = (0, P.useCallback)((e) => {
		w(GP({
			handler: u,
			reactEvent: e
		}));
	}, [w, u]), ge = (0, P.useCallback)((e) => {
		w(GP({
			handler: m,
			reactEvent: e
		}));
	}, [w, m]), _e = (0, P.useCallback)((e) => {
		w(GP({
			handler: _,
			reactEvent: e
		}));
	}, [w, _]), ve = (0, P.useCallback)((e) => {
		S && w(JP(e)), w(GP({
			handler: g,
			reactEvent: e
		}));
	}, [
		w,
		S,
		g
	]), ye = (0, P.useCallback)((e) => {
		w(GP({
			handler: h,
			reactEvent: e
		}));
	}, [w, h]), be = $F(b);
	return /*#__PURE__*/ P.createElement(j7.Provider, { value: k }, /*#__PURE__*/ P.createElement(dt.Provider, { value: M }, /*#__PURE__*/ P.createElement(be, {
		width: re ?? v?.width ?? (te == null || (n = te.chart) == null ? void 0 : n.width),
		height: ie ?? v?.height ?? (te == null || (r = te.chart) == null ? void 0 : r.height),
		className: F("recharts-wrapper", a),
		style: MF(MF(MF(MF({
			position: "relative",
			cursor: "default"
		}, te?.chart), re == null ? {} : { width: re }), ie == null ? {} : { height: ie }), v),
		onClick: oe,
		onContextMenu: pe,
		onDoubleClick: me,
		onFocus: ue,
		onBlur: de,
		onKeyDown: fe,
		onMouseDown: he,
		onMouseEnter: se,
		onMouseLeave: ce,
		onMouseMove: le,
		onMouseUp: ge,
		onTouchEnd: ye,
		onTouchMove: ve,
		onTouchStart: _e,
		ref: ae
	}, /*#__PURE__*/ P.createElement(GF, null), i)));
}), tI = [
	"width",
	"height",
	"responsive",
	"children",
	"className",
	"style",
	"compact",
	"title",
	"desc"
];
function nI(e, t) {
	if (e == null) return {};
	var n, r, i = rI(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function rI(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
var iI = /*#__PURE__*/ (0, P.forwardRef)((e, t) => {
	var n = e.width, r = e.height, i = e.responsive, a = e.children, o = e.className, s = e.style, c = e.compact, l = e.title, u = e.desc, d = ge(nI(e, tI));
	return c ? /*#__PURE__*/ P.createElement(P.Fragment, null, /*#__PURE__*/ P.createElement(Fd, {
		width: n,
		height: r
	}), /*#__PURE__*/ P.createElement(SF, {
		otherAttributes: d,
		title: l,
		desc: u
	}, a)) : /*#__PURE__*/ P.createElement(eI, {
		className: o,
		style: s,
		width: n,
		height: r,
		responsive: i ?? !1,
		onClick: e.onClick,
		onMouseLeave: e.onMouseLeave,
		onMouseEnter: e.onMouseEnter,
		onMouseMove: e.onMouseMove,
		onMouseDown: e.onMouseDown,
		onMouseUp: e.onMouseUp,
		onContextMenu: e.onContextMenu,
		onDoubleClick: e.onDoubleClick,
		onTouchStart: e.onTouchStart,
		onTouchMove: e.onTouchMove,
		onTouchEnd: e.onTouchEnd
	}, /*#__PURE__*/ P.createElement(SF, {
		otherAttributes: d,
		title: l,
		desc: u,
		ref: t
	}, /*#__PURE__*/ P.createElement(t7, null, a)));
});
// node_modules/recharts/es6/chart/CartesianChart.js
function aI() {
	return aI = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, aI.apply(null, arguments);
}
function oI(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function sI(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? oI(Object(n), !0).forEach(function(t) {
			cI(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : oI(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function cI(e, t, n) {
	return (t = lI(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function lI(e) {
	var t = uI(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function uI(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var dI = sI({
	accessibilityLayer: !0,
	barCategoryGap: "10%",
	barGap: 4,
	layout: "horizontal",
	margin: {
		top: 5,
		right: 5,
		bottom: 5,
		left: 5
	},
	responsive: !1,
	reverseStackOrder: !1,
	stackOffset: "none",
	syncMethod: "index"
}, XP), fI = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	var n = mi(e.categoricalChartProps, dI), r = e.chartName, i = e.defaultTooltipEventType, a = e.validateTooltipEventTypes, o = e.tooltipPayloadSearcher, s = e.categoricalChartProps, c = {
		chartName: r,
		defaultTooltipEventType: i,
		validateTooltipEventTypes: a,
		tooltipPayloadSearcher: o,
		eventEmitter: void 0
	};
	return /*#__PURE__*/ P.createElement(cF, {
		preloadedState: { options: c },
		reduxStoreName: s.id ?? r
	}, /*#__PURE__*/ P.createElement(_O, { chartData: s.data }), /*#__PURE__*/ P.createElement(uF, {
		layout: n.layout,
		margin: n.margin
	}), /*#__PURE__*/ P.createElement(fF, {
		throttleDelay: n.throttleDelay,
		throttledEvents: n.throttledEvents
	}), /*#__PURE__*/ P.createElement(dF, {
		baseValue: n.baseValue,
		accessibilityLayer: n.accessibilityLayer,
		barCategoryGap: n.barCategoryGap,
		maxBarSize: n.maxBarSize,
		stackOffset: n.stackOffset,
		barGap: n.barGap,
		barSize: n.barSize,
		syncId: n.syncId,
		syncMethod: n.syncMethod,
		className: n.className,
		reverseStackOrder: n.reverseStackOrder
	}), /*#__PURE__*/ P.createElement(iI, aI({}, n, { ref: t })));
}), pI = ["axis"], mI = /*#__PURE__*/ (0, P.forwardRef)((e, t) => /*#__PURE__*/ P.createElement(fI, {
	chartName: "LineChart",
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: pI,
	tooltipPayloadSearcher: I7,
	categoricalChartProps: e,
	ref: t
})), hI = ["axis", "item"], gI = /*#__PURE__*/ (0, P.forwardRef)((e, t) => /*#__PURE__*/ P.createElement(fI, {
	chartName: "BarChart",
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: hI,
	tooltipPayloadSearcher: I7,
	categoricalChartProps: e,
	ref: t
}));
// node_modules/recharts/es6/state/ReportPolarOptions.js
function _I(e) {
	var t = B();
	return (0, P.useEffect)(() => {
		t(FP(e));
	}, [t, e]), null;
}
// node_modules/recharts/es6/chart/PolarChart.js
var vI = ["layout"];
function yI() {
	return yI = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, yI.apply(null, arguments);
}
function bI(e, t) {
	if (e == null) return {};
	var n, r, i = xI(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function xI(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function SI(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function CI(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? SI(Object(n), !0).forEach(function(t) {
			wI(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : SI(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function wI(e, t, n) {
	return (t = TI(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function TI(e) {
	var t = EI(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function EI(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var DI = CI({
	accessibilityLayer: !0,
	stackOffset: "none",
	barCategoryGap: "10%",
	barGap: 4,
	margin: {
		top: 5,
		right: 5,
		bottom: 5,
		left: 5
	},
	reverseStackOrder: !1,
	syncMethod: "index",
	layout: "radial",
	responsive: !1,
	cx: "50%",
	cy: "50%",
	innerRadius: 0,
	outerRadius: "80%"
}, XP), OI = /*#__PURE__*/ (0, P.forwardRef)(function(e, t) {
	var n = mi(e.categoricalChartProps, DI), r = n.layout, i = bI(n, vI), a = e.chartName, o = {
		chartName: a,
		defaultTooltipEventType: e.defaultTooltipEventType,
		validateTooltipEventTypes: e.validateTooltipEventTypes,
		tooltipPayloadSearcher: e.tooltipPayloadSearcher,
		eventEmitter: void 0
	};
	return /*#__PURE__*/ P.createElement(cF, {
		preloadedState: { options: o },
		reduxStoreName: n.id ?? a
	}, /*#__PURE__*/ P.createElement(_O, { chartData: n.data }), /*#__PURE__*/ P.createElement(uF, {
		layout: r,
		margin: n.margin
	}), /*#__PURE__*/ P.createElement(fF, {
		throttleDelay: n.throttleDelay,
		throttledEvents: n.throttledEvents
	}), /*#__PURE__*/ P.createElement(dF, {
		baseValue: void 0,
		accessibilityLayer: n.accessibilityLayer,
		barCategoryGap: n.barCategoryGap,
		maxBarSize: n.maxBarSize,
		stackOffset: n.stackOffset,
		barGap: n.barGap,
		barSize: n.barSize,
		syncId: n.syncId,
		syncMethod: n.syncMethod,
		className: n.className,
		reverseStackOrder: n.reverseStackOrder
	}), /*#__PURE__*/ P.createElement(_I, {
		cx: n.cx,
		cy: n.cy,
		startAngle: n.startAngle,
		endAngle: n.endAngle,
		innerRadius: n.innerRadius,
		outerRadius: n.outerRadius
	}), /*#__PURE__*/ P.createElement(iI, yI({}, i, { ref: t })));
}), kI = ["axis"], AI = /*#__PURE__*/ (0, P.forwardRef)((e, t) => /*#__PURE__*/ P.createElement(fI, {
	chartName: "AreaChart",
	defaultTooltipEventType: "axis",
	validateTooltipEventTypes: kI,
	tooltipPayloadSearcher: I7,
	categoricalChartProps: e,
	ref: t
}));
// src/react/charts/cn.ts
function jI(...e) {
	return d(l(e));
}
// src/react/evilcharts/registry/ui/recharts-chart.tsx
var $ = _(), MI = {
	light: "",
	dark: ".dark"
}, NI = Object.keys(MI);
function PI(e) {
	for (let [t, n] of Object.entries(e)) if (n.colors && !NI.some((e) => n.colors?.[e] !== void 0)) throw Error(`[EvilCharts] Invalid chart config for "${t}": colors object must have at least one theme key (${NI.join(", ")}). Received empty object or invalid keys.`);
}
var FI = P.createContext(null);
function II() {
	let e = P.useContext(FI);
	if (!e) throw Error("useChart must be used within a <ChartContainer />");
	return e;
}
function LI({ id: e, config: t, initialDimension: n = {
	width: 320,
	height: 200
}, className: r, children: i, footer: a, ...o }) {
	let s = P.useId(), c = `chart-${e ?? s.replace(/:/g, "")}`;
	return PI(t), /* @__PURE__ */ (0, $.jsx)(FI.Provider, {
		value: { config: t },
		children: /* @__PURE__ */ (0, $.jsxs)("div", {
			"data-slot": "chart",
			"data-chart": c,
			className: jI("min-h-0 w-full flex-1", "[&_.recharts-cartesian-axis-tick_text]:fill-muted-foreground [&_.recharts-cartesian-grid_line[stroke='#ccc']]:stroke-border/50 [&_.recharts-curve.recharts-tooltip-cursor]:stroke-border [&_.recharts-polar-grid_[stroke='#ccc']]:stroke-border [&_.recharts-radial-bar-background-sector]:fill-muted [&_.recharts-rectangle.recharts-tooltip-cursor]:fill-muted [&_.recharts-reference-line_[stroke='#ccc']]:stroke-border relative flex flex-col justify-center text-xs [&_.recharts-dot[stroke='#fff']]:stroke-transparent [&_.recharts-layer]:outline-hidden [&_.recharts-sector]:outline-hidden [&_.recharts-sector[stroke='#fff']]:stroke-transparent [&_.recharts-surface]:outline-hidden", !a && "aspect-video", r),
			...o,
			children: [
				/* @__PURE__ */ (0, $.jsx)(BI, {
					id: c,
					config: t
				}),
				/* @__PURE__ */ (0, $.jsx)(Cd, {
					className: "min-h-0 w-full flex-1",
					initialDimension: n,
					children: i
				}),
				a
			]
		})
	});
}
function RI({ isLoading: e }) {
	return e ? /* @__PURE__ */ (0, $.jsx)("div", {
		className: "pointer-events-none absolute inset-0 z-20 flex items-center justify-center",
		children: /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "text-primary bg-background flex items-center justify-center gap-2 rounded-md border px-2 py-0.5 text-sm",
			children: [/* @__PURE__ */ (0, $.jsx)("div", { className: "border-border border-t-primary h-3 w-3 animate-spin rounded-full border" }), /* @__PURE__ */ (0, $.jsx)("span", { children: "Loading" })]
		})
	}) : null;
}
function zI(e, t) {
	let n = e.length;
	if (n >= t) return e.slice(0, t);
	let r = [], i = Math.floor(t / n), a = t % n;
	for (let t = 0; t < n; t++) {
		let o = i + +(t >= n - a);
		for (let n = 0; n < o; n++) r.push(e[t]);
	}
	return r;
}
var BI = ({ id: e, config: t }) => {
	let n = Object.entries(t).filter(([, e]) => e.colors);
	if (!n.length) return null;
	let r = (e) => n.flatMap(([t, n]) => {
		let r = n.colors?.[e];
		return !r || !Array.isArray(r) || r.length === 0 ? [] : zI(r, HI(n)).map((e, n) => `  --color-${t}-${n}: ${e};`);
	}).filter(Boolean).join("\n"), i = Object.entries(MI).map(([t, n]) => `${n} [data-chart=${e}] {\n${r(t)}\n}`).join("\n");
	return /* @__PURE__ */ (0, $.jsx)("style", { dangerouslySetInnerHTML: { __html: i } });
};
function VI(e, t, n) {
	if (typeof t != "object" || !t) return;
	let r = "payload" in t && typeof t.payload == "object" && t.payload !== null ? t.payload : void 0, i = n;
	return n in t && typeof t[n] == "string" ? i = t[n] : r && n in r && typeof r[n] == "string" && (i = r[n]), i in e ? e[i] : e[n];
}
function HI(e) {
	if (!e.colors) return 1;
	let t = NI.map((t) => e.colors?.[t]?.length ?? 0);
	return Math.max(...t, 1);
}
var UI = (e = 10, t = 0, n = 70) => {
	let r = n - t;
	return Array.from({ length: e }, () => ({ loading: Math.floor(Math.random() * r) + t }));
}, WI = {
	sm: "rounded-sm",
	md: "rounded-md",
	lg: "rounded-lg",
	xl: "rounded-xl"
}, GI = {
	default: "bg-background",
	"frosted-glass": "bg-background/70 backdrop-blur-sm"
};
function KI({ active: e, payload: t, className: n, indicator: r = "dot", hideLabel: i = !1, hideIndicator: a = !1, label: o, labelFormatter: s, labelClassName: c, formatter: l, nameKey: u, labelKey: d, selected: f, roundness: p = "lg", variant: m = "default" }) {
	let { config: h } = II(), g = P.useMemo(() => {
		if (i || !t?.length) return null;
		let [e] = t, n = `${d ?? e?.dataKey ?? e?.name ?? "value"}`, r = VI(h, e, n), a = !d && typeof o == "string" ? h[o]?.label ?? o : r?.label;
		return s ? /* @__PURE__ */ (0, $.jsx)("div", {
			className: jI("font-medium", c),
			children: s(a, t)
		}) : a ? /* @__PURE__ */ (0, $.jsx)("div", {
			className: jI("font-medium", c),
			children: a
		}) : null;
	}, [
		o,
		s,
		t,
		i,
		c,
		h,
		d
	]);
	if (!e || !t?.length) return /* @__PURE__ */ (0, $.jsx)("span", { className: "p-4" });
	let _ = t.length === 1 && r !== "dot";
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: jI("border-border/50 grid min-w-32 items-start gap-1.5 border px-2.5 py-1.5 text-xs shadow-xl", WI[p], GI[m], n),
		children: [_ ? null : g, /* @__PURE__ */ (0, $.jsx)("div", {
			className: "grid gap-1.5",
			children: t.filter((e) => e.type !== "none").map((e, t) => {
				let n = `${(u && e.payload ? e.payload[u] : void 0) ?? e.name ?? e.dataKey ?? "value"}`, i = VI(h, e, n), o = i ? HI(i) : 1;
				return /* @__PURE__ */ (0, $.jsx)("div", {
					className: jI("[&>svg]:text-muted-foreground flex w-full flex-wrap items-stretch gap-2 [&>svg]:h-2.5 [&>svg]:w-2.5", r === "dot" && "items-center", f != null && f !== e.dataKey && "opacity-30"),
					children: l && e?.value !== void 0 && e.name ? l(e.value, e.name, e, t, e.payload) : /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [i?.icon ? /* @__PURE__ */ (0, $.jsx)(i.icon, {}) : !a && /* @__PURE__ */ (0, $.jsx)("div", {
						className: jI("shrink-0 rounded-[2px]", {
							"h-2.5 w-2.5": r === "dot",
							"w-1": r === "line",
							"w-0 border-[1.5px] border-dashed bg-transparent!": r === "dashed",
							"my-0.5": _ && r === "dashed"
						}),
						style: qI(n, o)
					}), /* @__PURE__ */ (0, $.jsxs)("div", {
						className: jI("flex flex-1 justify-between gap-4 leading-none", _ ? "items-end" : "items-center"),
						children: [/* @__PURE__ */ (0, $.jsxs)("div", {
							className: "grid gap-1.5",
							children: [_ ? g : null, /* @__PURE__ */ (0, $.jsx)("span", {
								className: "text-muted-foreground",
								children: i?.label ?? e.name
							})]
						}), e.value != null && /* @__PURE__ */ (0, $.jsx)("span", {
							className: "text-foreground font-mono font-medium tabular-nums",
							children: typeof e.value == "number" ? e.value.toLocaleString() : String(e.value)
						})]
					})] })
				}, t);
			})
		})]
	});
}
function qI(e, t) {
	return t <= 1 ? { background: `var(--color-${e}-0)` } : { background: `linear-gradient(to right, ${Array.from({ length: t }, (n, r) => `var(--color-${e}-${r}) ${r / (t - 1) * 100}%`).join(", ")})` };
}
var JI = ({ animationDuration: e = 200, ...t }) => /* @__PURE__ */ (0, $.jsx)(m9, {
	animationDuration: e,
	...t
});
// src/react/evilcharts/registry/ui/recharts-legend.tsx
function YI({ className: e, hideIcon: t = !1, nameKey: n, payload: r, verticalAlign: i, align: a = "right", selected: o, onSelectChange: s, isClickable: c, variant: l = "rounded-square" }) {
	let { config: u } = II();
	return r?.length ? /* @__PURE__ */ (0, $.jsx)("div", {
		className: jI("flex items-center gap-4 select-none", a === "left" && "justify-start", a === "center" && "justify-center", a === "right" && "justify-end", i === "top" ? "pb-4" : "pt-4", e),
		children: r.filter((e) => e.type !== "none").map((e) => {
			let r = `${(n && e.payload ? e.payload[n] : void 0) ?? e.value ?? e.dataKey ?? "value"}`, i = VI(u, e, r), a = o === null || o === r, d = i ? HI(i) : 1;
			return /* @__PURE__ */ (0, $.jsxs)("div", {
				className: jI("[&>svg]:text-muted-foreground flex items-center gap-1.5 transition-opacity [&>svg]:h-3 [&>svg]:w-3", !a && "opacity-30", c && "cursor-pointer"),
				onClick: () => {
					c && s?.(o === r ? null : r);
				},
				children: [i?.icon && !t ? /* @__PURE__ */ (0, $.jsx)(i.icon, {}) : /* @__PURE__ */ (0, $.jsx)(XI, {
					variant: l,
					dataKey: r,
					colorsCount: d
				}), i?.label]
			}, r);
		})
	}) : null;
}
function XI({ variant: e, dataKey: t, colorsCount: n }) {
	let r = ZI(t, n), i = QI(t, n);
	switch (e) {
		case "square": return /* @__PURE__ */ (0, $.jsx)("div", {
			className: "h-2 w-2 shrink-0",
			style: r
		});
		case "circle": return /* @__PURE__ */ (0, $.jsx)("div", {
			className: "h-2 w-2 shrink-0 rounded-full",
			style: r
		});
		case "circle-outline": return /* @__PURE__ */ (0, $.jsx)("div", {
			className: "h-2.5 w-2.5 shrink-0 rounded-full p-[1.5px]",
			style: i
		});
		case "vertical-bar": return /* @__PURE__ */ (0, $.jsx)("div", {
			className: "h-3 w-1 shrink-0 rounded-[2px]",
			style: r
		});
		case "horizontal-bar": return /* @__PURE__ */ (0, $.jsx)("div", {
			className: "h-1 w-3 shrink-0 rounded-[2px]",
			style: r
		});
		case "rounded-square-outline": return /* @__PURE__ */ (0, $.jsx)("div", {
			className: "h-2.5 w-2.5 shrink-0 rounded-[3px] p-[1.5px]",
			style: i
		});
		default: return /* @__PURE__ */ (0, $.jsx)("div", {
			className: "h-2 w-2 shrink-0 rounded-[2px]",
			style: r
		});
	}
}
function ZI(e, t) {
	return t <= 1 ? { backgroundColor: `var(--color-${e}-0)` } : { background: `linear-gradient(to right, ${Array.from({ length: t }, (n, r) => `var(--color-${e}-${r}) ${r / (t - 1) * 100}%`).join(", ")})` };
}
function QI(e, t) {
	let n = {
		WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
		WebkitMaskComposite: "xor",
		mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
		maskComposite: "exclude"
	};
	return t <= 1 ? {
		backgroundColor: `var(--color-${e}-0)`,
		...n
	} : {
		background: `linear-gradient(to right, ${Array.from({ length: t }, (n, r) => `var(--color-${e}-${r}) ${r / (t - 1) * 100}%`).join(", ")})`,
		...n
	};
}
var $I = Wf, eL = () => null, tL = {
	stiffness: 300,
	damping: 35,
	mass: .8
};
function nL({ range: e, totalPoints: t, containerRef: n, commit: r }) {
	let i = P.useRef(null), [a, o] = P.useState(!1), s = (0, P.useCallback)((e) => !n.current || t <= 1 ? 0 : Math.round(e / n.current.getBoundingClientRect().width * (t - 1)), [t, n]), c = (0, P.useCallback)((t, n) => {
		t.preventDefault(), t.target.setPointerCapture(t.pointerId), i.current = {
			type: n,
			originX: t.clientX,
			originRange: { ...e }
		}, o(!0);
	}, [e]), l = (0, P.useCallback)((e) => {
		let n = i.current;
		if (!n) return;
		let a = s(e.clientX - n.originX), { type: o, originRange: c } = n;
		if (o === "left") r({
			startIndex: c.startIndex + a,
			endIndex: c.endIndex
		}, "left");
		else if (o === "right") r({
			startIndex: c.startIndex,
			endIndex: c.endIndex + a
		}, "right");
		else {
			let e = c.endIndex - c.startIndex, n = c.startIndex + a, i = n + e;
			n < 0 && (n = 0, i = e), i > t - 1 && (i = t - 1, n = Math.max(0, i - e)), r({
				startIndex: n,
				endIndex: i
			}, "middle");
		}
	}, [
		s,
		t,
		r
	]), u = (0, P.useCallback)((e) => {
		e.target.releasePointerCapture(e.pointerId), i.current = null, o(!1);
	}, []);
	return {
		isDragging: a,
		bind: (0, P.useCallback)((e) => ({
			onPointerDown: (t) => c(t, e),
			onPointerMove: l,
			onPointerUp: u
		}), [
			c,
			l,
			u
		])
	};
}
function rL({ data: e, chartConfig: t, dataKeys: n, xDataKey: r, variant: i = "area", height: a = 56, className: o, stacked: s = !1, strokeVariant: c = "solid", connectNulls: l = !1, barRadius: u, startIndex: d, endIndex: f, defaultStartIndex: p = 0, defaultEndIndex: m, onChange: g, formatLabel: _, curveType: v = "monotone", minSpan: y = 2, showLabels: b = !0, skipStyle: x = !1 }) {
	let S = P.useRef(null), C = P.useMemo(() => n ?? Object.keys(t), [n, t]), w = e.length, T = P.useId().replace(/:/g, ""), E = d !== void 0 && f !== void 0, [D, O] = P.useState(() => ({
		startIndex: Math.max(0, Math.min(p, w - 1)),
		endIndex: Math.max(0, Math.min(m ?? w - 1, w - 1))
	})), k = P.useRef(D);
	(0, P.useEffect)(() => {
		E || O((e) => {
			let t = {
				startIndex: Math.min(e.startIndex, Math.max(0, w - 1)),
				endIndex: Math.min(e.endIndex, Math.max(0, w - 1))
			};
			return k.current = t, t;
		});
	}, [w, E]);
	let A = (0, P.useCallback)((e, t) => {
		let { startIndex: n, endIndex: r } = e, i = Math.max(0, w - 1);
		if (n = Math.max(0, Math.min(n, i)), r = Math.max(0, Math.min(r, i)), t === "left") {
			let e = Math.max(0, r - y);
			return n = Math.min(n, e), {
				startIndex: n,
				endIndex: r
			};
		}
		if (t === "right") {
			let e = Math.min(i, n + y);
			return r = Math.max(r, e), {
				startIndex: n,
				endIndex: r
			};
		}
		return r - n < y && (r = Math.min(n + y, i), r - n < y && (n = Math.max(0, r - y))), {
			startIndex: n,
			endIndex: r
		};
	}, [w, y]), { isDragging: j, bind: M } = nL({
		range: D,
		totalPoints: w,
		containerRef: S,
		commit: (0, P.useCallback)((e, t) => {
			let n = A(e, t), r = k.current;
			(r.startIndex !== n.startIndex || r.endIndex !== n.endIndex) && (k.current = n, O(n), P.startTransition(() => {
				g?.(n);
			}));
		}, [A, g])
	}), N = D;
	(0, P.useEffect)(() => {
		if (E && !j) {
			let e = {
				startIndex: d,
				endIndex: f
			};
			O(e), k.current = e;
		}
	}, [
		E,
		d,
		f,
		j
	]);
	let ne = w > 1 ? N.startIndex / (w - 1) * 100 : 0, re = w > 1 ? N.endIndex / (w - 1) * 100 : 100, ie = te(ne), se = te(re);
	ie.get() !== ne && ie.set(ne), se.get() !== re && se.set(re);
	let ce = ae(ie, tL), le = ae(se, tL), ue = oe(ce, (e) => `${e}%`), F = oe(le, (e) => `${e}%`), de = oe(ce, (e) => `${e}%`), fe = oe(le, (e) => `${Math.max(0, 100 - e)}%`), pe = te(`${Math.max(0, re - ne)}%`), me = (0, P.useCallback)(() => {
		pe.set(`${Math.max(0, le.get() - ce.get())}%`);
	}, [
		ce,
		le,
		pe
	]);
	ee(ce, "change", me), ee(le, "change", me);
	let he = (0, P.useCallback)((t) => {
		if (!r) return String(t);
		let n = e[t]?.[r];
		return _ ? _(n, t) : String(n ?? t);
	}, [
		e,
		r,
		_
	]);
	return w === 0 ? null : /* @__PURE__ */ (0, $.jsxs)("div", {
		ref: S,
		"data-chart": x ? void 0 : T,
		className: jI("group relative select-none", o),
		style: { height: a },
		children: [
			!x && /* @__PURE__ */ (0, $.jsx)(BI, {
				id: T,
				config: t
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				className: "absolute inset-0 overflow-hidden rounded-md",
				children: /* @__PURE__ */ (0, $.jsx)(aL, {
					data: e,
					keys: C,
					chartConfig: t,
					variant: i,
					curveType: v,
					chartId: T,
					stacked: s,
					strokeVariant: c === "animated-dashed" ? "dashed" : c,
					connectNulls: l,
					barRadius: u
				})
			}),
			/* @__PURE__ */ (0, $.jsx)(h.div, {
				className: "bg-background/70 pointer-events-none absolute inset-y-0 left-0 rounded-l-md backdrop-blur-[2px]",
				style: { width: de }
			}),
			/* @__PURE__ */ (0, $.jsx)(h.div, {
				className: "bg-background/70 pointer-events-none absolute inset-y-0 right-0 rounded-r-md backdrop-blur-[2px]",
				style: { width: fe }
			}),
			/* @__PURE__ */ (0, $.jsx)(h.div, {
				className: "absolute inset-y-0 cursor-grab touch-none rounded-sm border active:cursor-grabbing",
				style: {
					left: ue,
					width: pe
				},
				...M("middle")
			}),
			/* @__PURE__ */ (0, $.jsx)(iL, {
				side: "left",
				position: ue,
				label: b ? he(N.startIndex) : void 0,
				bind: M("left")
			}),
			/* @__PURE__ */ (0, $.jsx)(iL, {
				side: "right",
				position: F,
				label: b ? he(N.endIndex) : void 0,
				bind: M("right")
			})
		]
	});
}
function iL({ side: e, position: t, label: n, bind: r }) {
	let i = e === "left";
	return /* @__PURE__ */ (0, $.jsxs)(h.div, {
		className: "absolute inset-y-0 z-10",
		style: { left: t },
		children: [/* @__PURE__ */ (0, $.jsx)("div", {
			className: jI("group absolute inset-y-0 flex w-3 cursor-ew-resize touch-none items-center justify-center after:absolute after:inset-y-0 after:-left-4 after:w-11 after:content-['']", i ? "" : "-translate-x-full"),
			...r,
			children: /* @__PURE__ */ (0, $.jsx)("div", {
				className: jI("bg-muted-foreground group-hover:bg-foreground relative flex h-4 w-1.5 items-center justify-center rounded-md transition-colors", i ? "-left-[5.5px]" : "-right-[5.5px]"),
				children: /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex flex-col gap-[2px]",
					children: [
						/* @__PURE__ */ (0, $.jsx)("div", { className: "bg-background/70 h-[2px] w-[2px] rounded-full" }),
						/* @__PURE__ */ (0, $.jsx)("div", { className: "bg-background/70 h-[2px] w-[2px] rounded-full" }),
						/* @__PURE__ */ (0, $.jsx)("div", { className: "bg-background/70 h-[2px] w-[2px] rounded-full" })
					]
				})
			})
		}), n && /* @__PURE__ */ (0, $.jsx)("div", {
			className: jI("bg-foreground text-background pointer-events-none absolute -bottom-3 -translate-y-1/2 rounded-[3px] px-1 py-px text-[8px] leading-tight font-medium whitespace-nowrap opacity-0 group-hover:opacity-100", i ? "left-1.5" : "right-1.5"),
			children: n
		})]
	});
}
function aL({ data: e, keys: t, chartConfig: n, variant: r, curveType: i, chartId: a, stacked: o, strokeVariant: s = "solid", connectNulls: c = !1, barRadius: l }) {
	let u = P.useMemo(() => Object.entries(n).filter(([e]) => t.includes(e)).map(([e, t]) => ({
		dataKey: e,
		colorsCount: HI(t)
	})), [n, t]), d = s === "dashed" || s === "animated-dashed" ? "4 4" : void 0, f = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [r === "area" && /* @__PURE__ */ (0, $.jsxs)("linearGradient", {
		id: `${a}-zm-vertical-fade`,
		x1: "0",
		y1: "0",
		x2: "0",
		y2: "1",
		children: [/* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "0%",
			stopColor: "white",
			stopOpacity: .15
		}), /* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "100%",
			stopColor: "white",
			stopOpacity: 0
		})]
	}), u.map(({ dataKey: e, colorsCount: t }) => {
		let n = t === 1 ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "0%",
			stopColor: `var(--color-${e}-0)`
		}), /* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "100%",
			stopColor: `var(--color-${e}-0)`
		})] }) : Array.from({ length: t }, (n, r) => /* @__PURE__ */ (0, $.jsx)("stop", {
			offset: `${r / (t - 1) * 100}%`,
			stopColor: `var(--color-${e}-${r}, var(--color-${e}-0))`
		}, r));
		return /* @__PURE__ */ (0, $.jsxs)(P.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("linearGradient", {
			id: `${a}-zm-${e}`,
			x1: "0",
			y1: "0",
			x2: "0",
			y2: "1",
			children: n
		}), r === "area" && /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("mask", {
			id: `${a}-zm-fill-mask-${e}`,
			children: /* @__PURE__ */ (0, $.jsx)("rect", {
				width: "100%",
				height: "100%",
				fill: `url(#${a}-zm-vertical-fade)`
			})
		}), /* @__PURE__ */ (0, $.jsx)("pattern", {
			id: `${a}-zm-fill-${e}`,
			patternUnits: "userSpaceOnUse",
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, $.jsx)("rect", {
				width: "100%",
				height: "100%",
				fill: `url(#${a}-zm-${e})`,
				mask: `url(#${a}-zm-fill-mask-${e})`
			})
		})] })] }, e);
	})] });
	if (r === "line") return /* @__PURE__ */ (0, $.jsx)(Cd, {
		width: "100%",
		height: "100%",
		children: /* @__PURE__ */ (0, $.jsxs)(mI, {
			data: e,
			margin: {
				top: 4,
				right: 0,
				bottom: 0,
				left: 0
			},
			children: [/* @__PURE__ */ (0, $.jsx)("defs", { children: f }), t.map((e) => /* @__PURE__ */ (0, $.jsx)(kj, {
				type: i,
				dataKey: e,
				stroke: `url(#${a}-zm-${e})`,
				strokeWidth: 1,
				strokeOpacity: .5,
				strokeDasharray: d,
				connectNulls: c,
				dot: !1,
				activeDot: !1,
				isAnimationActive: !1
			}, e))]
		})
	});
	if (r === "bar") {
		let n = l ?? 3;
		return /* @__PURE__ */ (0, $.jsx)(Cd, {
			width: "100%",
			height: "100%",
			children: /* @__PURE__ */ (0, $.jsxs)(gI, {
				data: e,
				margin: {
					top: 2,
					right: 0,
					bottom: 0,
					left: 0
				},
				barGap: 2,
				barSize: 14,
				children: [/* @__PURE__ */ (0, $.jsx)("defs", { children: f }), t.map((e) => /* @__PURE__ */ (0, $.jsx)(zN, {
					dataKey: e,
					fill: `url(#${a}-zm-${e})`,
					fillOpacity: .35,
					stackId: o ? "zm-stack" : void 0,
					isAnimationActive: !1,
					radius: [
						n,
						n,
						n,
						n
					]
				}, e))]
			})
		});
	}
	return /* @__PURE__ */ (0, $.jsx)(Cd, {
		width: "100%",
		height: "100%",
		children: /* @__PURE__ */ (0, $.jsxs)(AI, {
			data: e,
			margin: {
				top: 4,
				right: 0,
				bottom: 0,
				left: 0
			},
			children: [/* @__PURE__ */ (0, $.jsx)("defs", { children: f }), t.map((e) => /* @__PURE__ */ (0, $.jsx)(wM, {
				type: i,
				dataKey: e,
				stroke: `url(#${a}-zm-${e})`,
				fill: `url(#${a}-zm-fill-${e})`,
				strokeWidth: 1,
				strokeOpacity: .5,
				strokeDasharray: d,
				connectNulls: c,
				fillOpacity: 1,
				stackId: o ? "zm-stack" : void 0,
				dot: !1,
				activeDot: !1,
				isAnimationActive: !1
			}, e))]
		})
	});
}
function oL({ data: e, defaultStartIndex: t = 0, defaultEndIndex: n }) {
	let [r, i] = P.useState({
		startIndex: t,
		endIndex: n ?? Math.max(0, e.length - 1)
	}), a = P.useDeferredValue(r);
	return (0, P.useEffect)(() => {
		i({
			startIndex: 0,
			endIndex: Math.max(0, e.length - 1)
		});
	}, [e.length]), {
		range: r,
		visibleData: P.useMemo(() => e.slice(a.startIndex, a.endIndex + 1), [
			e,
			a.startIndex,
			a.endIndex
		]),
		brushProps: {
			startIndex: r.startIndex,
			endIndex: r.endIndex,
			onChange: i
		}
	};
}
var sL = {
	dots: ({ id: e }) => /* @__PURE__ */ (0, $.jsx)("pattern", {
		id: e,
		x: "0",
		y: "0",
		width: "20",
		height: "20",
		patternUnits: "userSpaceOnUse",
		children: /* @__PURE__ */ (0, $.jsx)("circle", {
			className: "text-border dark:text-border",
			cx: "2",
			cy: "2",
			r: "1",
			fill: "currentColor"
		})
	}),
	grid: ({ id: e }) => /* @__PURE__ */ (0, $.jsx)("pattern", {
		id: e,
		x: "0",
		y: "0",
		width: "20",
		height: "20",
		patternUnits: "userSpaceOnUse",
		children: /* @__PURE__ */ (0, $.jsx)("path", {
			className: "text-border dark:text-border",
			d: "M 20 0 L 0 0 0 20",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "0.5"
		})
	}),
	plus: ({ id: e }) => /* @__PURE__ */ (0, $.jsx)("pattern", {
		id: e,
		x: "0",
		y: "0",
		width: "16",
		height: "16",
		patternUnits: "userSpaceOnUse",
		children: /* @__PURE__ */ (0, $.jsx)("path", {
			className: "text-border dark:text-border",
			d: "M 8 4 L 8 12 M 4 8 L 12 8",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "0.5",
			strokeLinecap: "round"
		})
	}),
	bubbles: ({ id: e }) => /* @__PURE__ */ (0, $.jsx)("pattern", {
		id: e,
		x: "0",
		y: "0",
		width: "100",
		height: "100",
		patternUnits: "userSpaceOnUse",
		patternTransform: "scale(0.6667)",
		children: /* @__PURE__ */ (0, $.jsx)("path", {
			className: "text-border dark:text-border",
			d: "M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z",
			fill: "currentColor",
			fillOpacity: "0.4",
			fillRule: "evenodd"
		})
	}),
	"cross-hatch": ({ id: e }) => /* @__PURE__ */ (0, $.jsx)("pattern", {
		id: e,
		x: "0",
		y: "0",
		width: "20",
		height: "20",
		patternUnits: "userSpaceOnUse",
		children: /* @__PURE__ */ (0, $.jsx)("path", {
			className: "text-border/60 dark:text-border/50",
			d: "M 0 0 L 20 20 M 20 0 L 0 20",
			fill: "none",
			stroke: "currentColor",
			strokeWidth: "0.5"
		})
	}),
	"diagonal-lines": ({ id: e }) => /* @__PURE__ */ (0, $.jsx)("pattern", {
		id: e,
		x: "0",
		y: "0",
		width: "6",
		height: "6",
		patternUnits: "userSpaceOnUse",
		patternTransform: "rotate(45)",
		children: /* @__PURE__ */ (0, $.jsx)("line", {
			className: "text-border dark:text-border",
			x1: "0",
			y1: "0",
			x2: "0",
			y2: "6",
			stroke: "currentColor",
			strokeWidth: "0.5"
		})
	}),
	"falling-triangles": ({ id: e }) => /* @__PURE__ */ (0, $.jsx)("pattern", {
		id: e,
		x: "0",
		y: "0",
		width: "18",
		height: "36",
		patternUnits: "userSpaceOnUse",
		children: /* @__PURE__ */ (0, $.jsx)("path", {
			className: "text-border dark:text-border",
			d: "M2 6h12L8 18 2 6zm18 36h12l-6 12-6-12z",
			transform: "scale(0.5)",
			fill: "currentColor",
			fillOpacity: "0.4"
		})
	}),
	"4-pointed-star": ({ id: e }) => /* @__PURE__ */ (0, $.jsx)("pattern", {
		id: e,
		x: "0",
		y: "0",
		width: "16",
		height: "16",
		patternUnits: "userSpaceOnUse",
		children: /* @__PURE__ */ (0, $.jsx)("polygon", {
			className: "text-border dark:text-border",
			fillRule: "evenodd",
			points: "5 3 8 4 5 5 4 8 3 5 0 4 3 3 4 0 5 3",
			fill: "currentColor",
			fillOpacity: "0.4"
		})
	}),
	"tiny-checkers": ({ id: e }) => /* @__PURE__ */ (0, $.jsx)("pattern", {
		id: e,
		x: "0",
		y: "0",
		width: "8",
		height: "8",
		patternUnits: "userSpaceOnUse",
		children: /* @__PURE__ */ (0, $.jsx)("path", {
			className: "text-border dark:text-border",
			fillRule: "evenodd",
			d: "M0 0h4v4H0V0zm4 4h4v4H4V4z",
			fill: "currentColor",
			fillOpacity: "0.2"
		})
	}),
	"overlapping-circles": ({ id: e }) => /* @__PURE__ */ (0, $.jsx)("pattern", {
		id: e,
		x: "0",
		y: "0",
		width: "40",
		height: "40",
		patternUnits: "userSpaceOnUse",
		children: /* @__PURE__ */ (0, $.jsx)("path", {
			className: "text-border dark:text-border",
			fillRule: "evenodd",
			d: "M25 25c0-2.762 2.238-5 5-5s5 2.238 5 5-2.238 5-5 5c0 2.762-2.238 5-5 5s-5-2.238-5-5 2.238-5 5-5zM5 5c0-2.762 2.238-5 5-5s5 2.238 5 5-2.238 5-5 5c0 2.762-2.238 5-5 5S0 12.762 0 10s2.238-5 5-5zm5 4c2.209 0 4-1.791 4-4s-1.791-4-4-4-4 1.791-4 4 1.791 4 4 4zm20 20c2.209 0 4-1.791 4-4s-1.791-4-4-4-4 1.791-4 4 1.791 4 4 4z",
			fill: "currentColor",
			fillOpacity: "0.4"
		})
	}),
	"wiggle-lines": ({ id: e }) => /* @__PURE__ */ (0, $.jsx)("pattern", {
		id: e,
		x: "0",
		y: "0",
		width: "52",
		height: "26",
		patternUnits: "userSpaceOnUse",
		patternTransform: "scale(0.6)",
		children: /* @__PURE__ */ (0, $.jsx)("path", {
			className: "text-border dark:text-border",
			d: "M10 10c0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6h2c0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4 3.314 0 6 2.686 6 6 0 2.21 1.79 4 4 4v2c-3.314 0-6-2.686-6-6 0-2.21-1.79-4-4-4-3.314 0-6-2.686-6-6zm25.464-1.95l8.486 8.486-1.414 1.414-8.486-8.486 1.414-1.414z",
			fill: "currentColor",
			fillOpacity: "0.4"
		})
	})
};
function cL({ variant: e }) {
	let t = (0, P.useId)().replace(/:/g, ""), n = `${t}-bg-${e}`, r = `${t}-bg-edge-fade`, i = `${t}-bg-blur`, a = sL[e];
	return /* @__PURE__ */ (0, $.jsxs)(b7, {
		zIndex: -1,
		children: [/* @__PURE__ */ (0, $.jsxs)("defs", { children: [
			/* @__PURE__ */ (0, $.jsx)(a, { id: n }),
			/* @__PURE__ */ (0, $.jsx)("filter", {
				id: i,
				children: /* @__PURE__ */ (0, $.jsx)("feGaussianBlur", { stdDeviation: "25" })
			}),
			/* @__PURE__ */ (0, $.jsx)("mask", {
				id: r,
				maskUnits: "userSpaceOnUse",
				children: /* @__PURE__ */ (0, $.jsx)("rect", {
					x: "8%",
					y: "20%",
					width: "85%",
					height: "60%",
					fill: "white",
					filter: `url(#${i})`
				})
			})
		] }), /* @__PURE__ */ (0, $.jsx)("rect", {
			width: "100%",
			height: "100%",
			fill: `url(#${n})`,
			mask: `url(#${r})`
		})]
	});
}
// src/react/evilcharts/registry/charts/recharts-bar-chart.tsx
var lL = 2, uL = "loading", dL = 2e3, fL = "evil-stacked", pL = .5, mL = .05, hL = [
	0,
	.7,
	.5,
	1
], gL = (0, P.createContext)(null);
function _L() {
	let e = (0, P.use)(gL);
	if (!e) throw Error("Bar chart parts (<Bar />, <XAxis />, …) must be used within <EvilBarChart />");
	return e;
}
function vL({ config: e, data: t, children: n, className: r, chartProps: i, stackType: a = "default", layout: o = "vertical", barRadius: s = lL, animationType: c = "left-to-right", barGap: l, barCategoryGap: u, backgroundVariant: d, defaultSelectedDataKey: f = null, onSelectionChange: p, isLoading: m = !1, loadingBars: h, xDataKey: g }) {
	let _ = (0, P.useId)().replace(/:/g, ""), [v] = (0, P.useState)(() => Date.now()), [y, b] = (0, P.useState)(f), [x, S] = (0, P.useState)(!1), { loadingData: C, onShimmerExit: w } = ML(m, h), { visibleData: T, brushProps: E } = oL({ data: t }), D = (0, P.useMemo)(() => {
		let e = P.Children.toArray(n), t = e.find((e) => (0, P.isValidElement)(e) && e.type === eL), r = (0, P.isValidElement)(t) ? t.props : {};
		return {
			slot: {
				present: (0, P.isValidElement)(t),
				height: r.height,
				formatLabel: r.formatLabel,
				onChange: r.onChange
			},
			chartChildren: e.filter((e) => !((0, P.isValidElement)(e) && e.type === eL))
		};
	}, [n]), O = D.slot.present, k = a === "stacked" || a === "percent", A = o === "horizontal", j = O && !m ? T : t, M = (0, P.useCallback)((e) => {
		b(e), p?.(e);
	}, [p]), N = (0, P.useMemo)(() => ({
		config: e,
		isStacked: k,
		isHorizontal: A,
		isLoading: m,
		barRadius: s,
		animationType: c,
		introStartedAt: v,
		dataLength: j.length,
		selectedDataKey: y,
		selectDataKey: M,
		isMouseInChart: x
	}), [
		e,
		k,
		A,
		m,
		s,
		c,
		v,
		j.length,
		y,
		M,
		x
	]);
	return /* @__PURE__ */ (0, $.jsx)(gL, {
		value: N,
		children: /* @__PURE__ */ (0, $.jsxs)(LI, {
			className: r,
			config: e,
			footer: O && !m && /* @__PURE__ */ (0, $.jsx)(rL, {
				data: t,
				chartConfig: e,
				xDataKey: g,
				variant: "bar",
				barRadius: s,
				height: D.slot.height,
				formatLabel: D.slot.formatLabel,
				stacked: k,
				skipStyle: !0,
				className: "mt-1",
				...E,
				onChange: (e) => {
					E.onChange(e), D.slot.onChange?.(e);
				}
			}),
			children: [/* @__PURE__ */ (0, $.jsx)(RI, { isLoading: m }), /* @__PURE__ */ (0, $.jsxs)(gI, {
				id: _,
				accessibilityLayer: !0,
				layout: A ? "vertical" : "horizontal",
				data: m ? C : j,
				barGap: l,
				barCategoryGap: u,
				stackOffset: a === "percent" ? "expand" : void 0,
				onMouseEnter: () => S(!0),
				onMouseLeave: () => S(!1),
				...i,
				children: [
					d && /* @__PURE__ */ (0, $.jsx)(cL, { variant: d }),
					/* @__PURE__ */ (0, $.jsx)(KO, { color: "white" }),
					D.chartChildren,
					m && /* @__PURE__ */ (0, $.jsx)(NL, {
						chartId: _,
						onShimmerExit: w
					})
				]
			})]
		})
	});
}
var yL = (e) => {
	let { x: t = 0, y: n = 0, width: r = 0, height: i = 0, id: a, dataKey: o, variant: s, barRadius: c, glowing: l, bufferBar: u, isClickable: d, enableHoverHighlight: f, isMouseInChart: p, isHorizontal: m = !1, animationType: g = "none", introStartedAt: _ = 0, selectedDataKey: v, isActive: y, dataLength: b = 0, onClick: x } = e, S = typeof e.index == "number" ? e.index : -1, C = u && b > 0 && S === b - 1, w = s === "stripped", T = bL(g, S, b, m, _), E = C ? `url(#${a}-buffer-hatched-${o})` : xL(s, a, o), D = l ? `url(#${a}-bar-glow-${o})` : void 0, O = SL({
		isClickable: d,
		selectedDataKey: v,
		dataKey: o,
		enableHoverHighlight: f,
		isMouseInChart: p,
		isActive: y
	}), k = d || f ? { cursor: "pointer" } : void 0, A = w ? [
		c,
		c,
		0,
		0
	] : c, j = /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(Th, {
		x: t,
		y: n,
		width: r,
		opacity: O,
		height: Math.max(0, i - 3),
		radius: A,
		fill: E,
		filter: D,
		stroke: C ? `url(#${a}-colors-${o})` : void 0,
		strokeWidth: C ? 1 : void 0
	}), w && /* @__PURE__ */ (0, $.jsx)(Th, {
		x: t,
		y: n - 4,
		width: r,
		height: 2,
		radius: 1,
		fill: `url(#${a}-colors-${o})`
	})] });
	return /* @__PURE__ */ (0, $.jsxs)("g", {
		style: k,
		onClick: x,
		children: [/* @__PURE__ */ (0, $.jsx)(Th, {
			...e,
			fill: "transparent"
		}), T ? /* @__PURE__ */ (0, $.jsx)(h.g, {
			initial: T.initial,
			animate: T.animate,
			transition: T.transition,
			style: T.style,
			children: j
		}) : j]
	});
}, bL = (e, t, n, r, i) => {
	if (e === "none" || t < 0 || n <= 0) return null;
	let a = n - 1, o = a / 2, s;
	switch (e) {
		case "right-to-left":
			s = a - t;
			break;
		case "center-out":
			s = Math.abs(t - o);
			break;
		case "edges-in":
			s = o - Math.abs(t - o);
			break;
		default: s = t;
	}
	let c = s * mL * 1e3, l = pL * 1e3, u = c + l, d = Date.now() - i;
	if (d >= u) return null;
	let f = d <= c ? 0 : (d - c) / l, p = {
		duration: (u - Math.max(d, c)) / 1e3,
		ease: hL,
		delay: Math.max(0, c - d) / 1e3
	};
	return r ? {
		initial: { scaleX: f },
		animate: { scaleX: 1 },
		transition: p,
		style: { originX: 0 }
	} : {
		initial: { scaleY: f },
		animate: { scaleY: 1 },
		transition: p,
		style: { originY: 1 }
	};
}, xL = (e, t, n) => {
	switch (e) {
		case "hatched": return `url(#${t}-hatched-${n})`;
		case "duotone": return `url(#${t}-duotone-${n})`;
		case "duotone-reverse": return `url(#${t}-duotone-reverse-${n})`;
		case "gradient": return `url(#${t}-gradient-${n})`;
		case "stripped": return `url(#${t}-stripped-${n})`;
		default: return `url(#${t}-colors-${n})`;
	}
}, SL = ({ isClickable: e, selectedDataKey: t, dataKey: n, enableHoverHighlight: r, isMouseInChart: i, isActive: a }) => {
	let o = e && t !== null ? t === null || t === n ? 1 : .15 : 1;
	return r && i ? a ? o : o * .3 : o;
}, CL = ({ id: e, dataKey: t, config: n }) => {
	let r = HI(n[t] ?? {});
	return /* @__PURE__ */ (0, $.jsx)("linearGradient", {
		id: `${e}-colors-${t}`,
		x1: "0",
		y1: "0",
		x2: "0",
		y2: "1",
		children: r === 1 ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "0%",
			stopColor: `var(--color-${t}-0)`
		}), /* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "100%",
			stopColor: `var(--color-${t}-0)`
		})] }) : Array.from({ length: r }, (e, n) => {
			let i = `${n / (r - 1) * 100}%`;
			return /* @__PURE__ */ (0, $.jsx)("stop", {
				offset: i,
				stopColor: `var(--color-${t}-${n}, var(--color-${t}-0))`
			}, i);
		})
	});
}, wL = ({ id: e, dataKey: t }) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
	/* @__PURE__ */ (0, $.jsxs)("pattern", {
		id: `${e}-hatched-mask-pattern`,
		x: "0",
		y: "0",
		width: "5",
		height: "5",
		patternUnits: "userSpaceOnUse",
		patternTransform: "rotate(-45)",
		children: [/* @__PURE__ */ (0, $.jsx)("rect", {
			width: "5",
			height: "5",
			fill: "white",
			fillOpacity: .3
		}), /* @__PURE__ */ (0, $.jsx)("rect", {
			width: "1.5",
			height: "5",
			fill: "white",
			fillOpacity: 1
		})]
	}),
	/* @__PURE__ */ (0, $.jsx)("mask", {
		id: `${e}-hatched-mask-${t}`,
		children: /* @__PURE__ */ (0, $.jsx)("rect", {
			width: "100%",
			height: "100%",
			fill: `url(#${e}-hatched-mask-pattern)`
		})
	}),
	/* @__PURE__ */ (0, $.jsx)("pattern", {
		id: `${e}-hatched-${t}`,
		patternUnits: "userSpaceOnUse",
		width: "100%",
		height: "100%",
		children: /* @__PURE__ */ (0, $.jsx)("rect", {
			width: "100%",
			height: "100%",
			fill: `url(#${e}-colors-${t})`,
			mask: `url(#${e}-hatched-mask-${t})`
		})
	})
] }), TL = ({ id: e, dataKey: t }) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
	/* @__PURE__ */ (0, $.jsxs)("pattern", {
		id: `${e}-buffer-hatched-mask-pattern`,
		x: "0",
		y: "0",
		width: "5",
		height: "5",
		patternUnits: "userSpaceOnUse",
		patternTransform: "rotate(-45)",
		children: [/* @__PURE__ */ (0, $.jsx)("rect", {
			width: "5",
			height: "5",
			fill: "black",
			fillOpacity: 0
		}), /* @__PURE__ */ (0, $.jsx)("rect", {
			width: "1",
			height: "5",
			fill: "white",
			fillOpacity: 1
		})]
	}),
	/* @__PURE__ */ (0, $.jsx)("mask", {
		id: `${e}-buffer-hatched-mask-${t}`,
		children: /* @__PURE__ */ (0, $.jsx)("rect", {
			width: "100%",
			height: "100%",
			fill: `url(#${e}-buffer-hatched-mask-pattern)`
		})
	}),
	/* @__PURE__ */ (0, $.jsx)("pattern", {
		id: `${e}-buffer-hatched-${t}`,
		patternUnits: "userSpaceOnUse",
		width: "100%",
		height: "100%",
		children: /* @__PURE__ */ (0, $.jsx)("rect", {
			width: "100%",
			height: "100%",
			fill: `url(#${e}-colors-${t})`,
			mask: `url(#${e}-buffer-hatched-mask-${t})`
		})
	})
] }), EL = ({ id: e, dataKey: t, config: n }) => {
	let r = HI(n[t] ?? {});
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsxs)("linearGradient", {
			id: `${e}-duotone-mask-gradient-${t}`,
			gradientUnits: "objectBoundingBox",
			x1: "0",
			y1: "0",
			x2: "1",
			y2: "0",
			children: [/* @__PURE__ */ (0, $.jsx)("stop", {
				offset: "50%",
				stopColor: "white",
				stopOpacity: .4
			}), /* @__PURE__ */ (0, $.jsx)("stop", {
				offset: "50%",
				stopColor: "white",
				stopOpacity: 1
			})]
		}),
		/* @__PURE__ */ (0, $.jsx)("linearGradient", {
			id: `${e}-duotone-colors-${t}`,
			gradientUnits: "objectBoundingBox",
			x1: "0",
			y1: "0",
			x2: "0",
			y2: "1",
			children: r === 1 ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("stop", {
				offset: "0%",
				stopColor: `var(--color-${t}-0)`
			}), /* @__PURE__ */ (0, $.jsx)("stop", {
				offset: "100%",
				stopColor: `var(--color-${t}-0)`
			})] }) : Array.from({ length: r }, (e, n) => {
				let i = `${n / (r - 1) * 100}%`;
				return /* @__PURE__ */ (0, $.jsx)("stop", {
					offset: i,
					stopColor: `var(--color-${t}-${n}, var(--color-${t}-0))`
				}, i);
			})
		}),
		/* @__PURE__ */ (0, $.jsx)("mask", {
			id: `${e}-duotone-mask-${t}`,
			maskContentUnits: "objectBoundingBox",
			children: /* @__PURE__ */ (0, $.jsx)("rect", {
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				fill: `url(#${e}-duotone-mask-gradient-${t})`
			})
		}),
		/* @__PURE__ */ (0, $.jsx)("pattern", {
			id: `${e}-duotone-${t}`,
			patternUnits: "objectBoundingBox",
			patternContentUnits: "objectBoundingBox",
			width: "1",
			height: "1",
			children: /* @__PURE__ */ (0, $.jsx)("rect", {
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				fill: `url(#${e}-duotone-colors-${t})`,
				mask: `url(#${e}-duotone-mask-${t})`
			})
		})
	] });
}, DL = ({ id: e, dataKey: t, config: n }) => {
	let r = HI(n[t] ?? {});
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsxs)("linearGradient", {
			id: `${e}-duotone-reverse-mask-gradient-${t}`,
			gradientUnits: "objectBoundingBox",
			x1: "0",
			y1: "0",
			x2: "1",
			y2: "0",
			children: [/* @__PURE__ */ (0, $.jsx)("stop", {
				offset: "50%",
				stopColor: "white",
				stopOpacity: 1
			}), /* @__PURE__ */ (0, $.jsx)("stop", {
				offset: "50%",
				stopColor: "white",
				stopOpacity: .4
			})]
		}),
		/* @__PURE__ */ (0, $.jsx)("linearGradient", {
			id: `${e}-duotone-reverse-colors-${t}`,
			gradientUnits: "objectBoundingBox",
			x1: "0",
			y1: "0",
			x2: "0",
			y2: "1",
			children: r === 1 ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)("stop", {
				offset: "0%",
				stopColor: `var(--color-${t}-0)`
			}), /* @__PURE__ */ (0, $.jsx)("stop", {
				offset: "100%",
				stopColor: `var(--color-${t}-0)`
			})] }) : Array.from({ length: r }, (e, n) => {
				let i = `${n / (r - 1) * 100}%`;
				return /* @__PURE__ */ (0, $.jsx)("stop", {
					offset: i,
					stopColor: `var(--color-${t}-${n}, var(--color-${t}-0))`
				}, i);
			})
		}),
		/* @__PURE__ */ (0, $.jsx)("mask", {
			id: `${e}-duotone-reverse-mask-${t}`,
			maskContentUnits: "objectBoundingBox",
			children: /* @__PURE__ */ (0, $.jsx)("rect", {
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				fill: `url(#${e}-duotone-reverse-mask-gradient-${t})`
			})
		}),
		/* @__PURE__ */ (0, $.jsx)("pattern", {
			id: `${e}-duotone-reverse-${t}`,
			patternUnits: "objectBoundingBox",
			patternContentUnits: "objectBoundingBox",
			width: "1",
			height: "1",
			children: /* @__PURE__ */ (0, $.jsx)("rect", {
				x: "0",
				y: "0",
				width: "1",
				height: "1",
				fill: `url(#${e}-duotone-reverse-colors-${t})`,
				mask: `url(#${e}-duotone-reverse-mask-${t})`
			})
		})
	] });
}, OL = ({ id: e, dataKey: t }) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
	/* @__PURE__ */ (0, $.jsxs)("linearGradient", {
		id: `${e}-gradient-mask-gradient`,
		x1: "0",
		y1: "0",
		x2: "0",
		y2: "1",
		children: [/* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "20%",
			stopColor: "white",
			stopOpacity: 1
		}), /* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "90%",
			stopColor: "white",
			stopOpacity: 0
		})]
	}),
	/* @__PURE__ */ (0, $.jsx)("mask", {
		id: `${e}-gradient-mask-${t}`,
		children: /* @__PURE__ */ (0, $.jsx)("rect", {
			width: "100%",
			height: "100%",
			fill: `url(#${e}-gradient-mask-gradient)`
		})
	}),
	/* @__PURE__ */ (0, $.jsx)("pattern", {
		id: `${e}-gradient-${t}`,
		patternUnits: "userSpaceOnUse",
		width: "100%",
		height: "100%",
		children: /* @__PURE__ */ (0, $.jsx)("rect", {
			width: "100%",
			height: "100%",
			fill: `url(#${e}-colors-${t})`,
			mask: `url(#${e}-gradient-mask-${t})`
		})
	})
] }), kL = ({ id: e, dataKey: t }) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
	/* @__PURE__ */ (0, $.jsxs)("linearGradient", {
		id: `${e}-stripped-mask-gradient`,
		x1: "0",
		y1: "0",
		x2: "0",
		y2: "1",
		children: [/* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "0%",
			stopColor: "white",
			stopOpacity: .2
		}), /* @__PURE__ */ (0, $.jsx)("stop", {
			offset: "100%",
			stopColor: "white",
			stopOpacity: .2
		})]
	}),
	/* @__PURE__ */ (0, $.jsx)("mask", {
		id: `${e}-stripped-mask-${t}`,
		children: /* @__PURE__ */ (0, $.jsx)("rect", {
			width: "100%",
			height: "100%",
			fill: `url(#${e}-stripped-mask-gradient)`
		})
	}),
	/* @__PURE__ */ (0, $.jsx)("pattern", {
		id: `${e}-stripped-${t}`,
		patternUnits: "userSpaceOnUse",
		width: "100%",
		height: "100%",
		children: /* @__PURE__ */ (0, $.jsx)("rect", {
			width: "100%",
			height: "100%",
			fill: `url(#${e}-colors-${t})`,
			mask: `url(#${e}-stripped-mask-${t})`
		})
	})
] }), AL = ({ id: e, dataKey: t }) => /* @__PURE__ */ (0, $.jsxs)("filter", {
	id: `${e}-bar-glow-${t}`,
	x: "-100%",
	y: "-100%",
	width: "300%",
	height: "300%",
	children: [
		/* @__PURE__ */ (0, $.jsx)("feGaussianBlur", {
			in: "SourceGraphic",
			stdDeviation: "8",
			result: "blur"
		}),
		/* @__PURE__ */ (0, $.jsx)("feColorMatrix", {
			in: "blur",
			type: "matrix",
			values: "1 0 0 0 0\n                0 1 0 0 0\n                0 0 1 0 0\n                0 0 0 0.5 0",
			result: "glow"
		}),
		/* @__PURE__ */ (0, $.jsxs)("feMerge", { children: [/* @__PURE__ */ (0, $.jsx)("feMergeNode", { in: "glow" }), /* @__PURE__ */ (0, $.jsx)("feMergeNode", { in: "SourceGraphic" })] })
	]
}), jL = (e = 17, t = .05, n = .9) => Array.from({ length: e }, (r, i) => {
	let a = i / (e - 1), o = t + Math.sin(a * Math.PI) ** 2 * (n - t);
	return {
		offset: `${(a * 100).toFixed(0)}%`,
		opacity: Number(o.toFixed(3))
	};
});
function ML(e, t = 12) {
	let [n, r] = (0, P.useState)(!1), i = (0, P.useCallback)(() => {
		e && r((e) => !e);
	}, [e]);
	return {
		loadingData: (0, P.useMemo)(() => UI(t, 20, 80), [t, n]),
		onShimmerExit: i
	};
}
var NL = ({ chartId: e, onShimmerExit: t }) => /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(zN, {
	dataKey: uL,
	fill: "currentColor",
	fillOpacity: .15,
	radius: lL,
	isAnimationActive: !1,
	legendType: "none",
	style: { mask: `url(#${e}-loading-mask)` }
}), /* @__PURE__ */ (0, $.jsx)("defs", { children: /* @__PURE__ */ (0, $.jsx)(PL, {
	chartId: e,
	onShimmerExit: t
}) })] }), PL = ({ chartId: e, onShimmerExit: t }) => {
	let n = jL(), r = (0, P.useRef)(-1);
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsx)("linearGradient", {
			id: `${e}-loading-mask-gradient`,
			x1: "0",
			y1: "0",
			x2: "1",
			y2: "0",
			children: n.map(({ offset: e, opacity: t }) => /* @__PURE__ */ (0, $.jsx)("stop", {
				offset: e,
				stopColor: "white",
				stopOpacity: t
			}, e))
		}),
		/* @__PURE__ */ (0, $.jsx)("pattern", {
			id: `${e}-loading-mask-pattern`,
			patternUnits: "objectBoundingBox",
			patternContentUnits: "objectBoundingBox",
			patternTransform: "rotate(25)",
			width: 3,
			height: "1",
			x: "0",
			y: "0",
			children: /* @__PURE__ */ (0, $.jsx)(h.rect, {
				y: "0",
				width: "1",
				height: "1",
				fill: `url(#${e}-loading-mask-gradient)`,
				initial: { x: -1 },
				animate: { x: 2 },
				transition: {
					duration: dL / 1e3,
					ease: "linear",
					repeat: 1e400,
					repeatType: "loop"
				},
				onUpdate: (e) => {
					let n = typeof e.x == "number" ? e.x : -1, i = r.current;
					n >= 1 && i < 1 && t(), r.current = n;
				}
			})
		}),
		/* @__PURE__ */ (0, $.jsx)("mask", {
			id: `${e}-loading-mask`,
			maskUnits: "userSpaceOnUse",
			children: /* @__PURE__ */ (0, $.jsx)("rect", {
				width: "100%",
				height: "100%",
				fill: `url(#${e}-loading-mask-pattern)`
			})
		})
	] });
};
vL.Bar = function({ dataKey: e, variant: t = "default", radius: n, animationType: r, isClickable: i = !1, enableHoverHighlight: a = !1, glowing: o = !1, bufferBar: s = !1, barProps: c }) {
	let { config: l, isStacked: u, isHorizontal: d, isLoading: f, barRadius: p, animationType: m, introStartedAt: h, dataLength: g, selectedDataKey: _, selectDataKey: v, isMouseInChart: y } = _L(), b = (0, P.useId)().replace(/:/g, ""), x = E();
	if (f) return null;
	let S = n ?? p, C = _ === e, w = x ? "none" : r ?? m, T = {
		id: b,
		dataKey: e,
		variant: t,
		barRadius: S,
		glowing: o,
		bufferBar: s,
		isClickable: i,
		enableHoverHighlight: a,
		isMouseInChart: y,
		isHorizontal: d,
		introStartedAt: h,
		selectedDataKey: _,
		dataLength: g,
		onClick: () => {
			i && v(C ? null : e);
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(zN, {
		dataKey: e,
		stackId: u ? fL : void 0,
		fill: `url(#${b}-colors-${e})`,
		radius: S,
		isAnimationActive: !1,
		style: i || a ? { cursor: "pointer" } : void 0,
		shape: (e) => /* @__PURE__ */ (0, $.jsx)(yL, {
			...e,
			...T,
			animationType: w
		}),
		activeBar: (e) => /* @__PURE__ */ (0, $.jsx)(yL, {
			...e,
			...T,
			animationType: "none"
		}),
		...c
	}), /* @__PURE__ */ (0, $.jsxs)("defs", { children: [
		/* @__PURE__ */ (0, $.jsx)(CL, {
			id: b,
			dataKey: e,
			config: l
		}),
		t === "hatched" && /* @__PURE__ */ (0, $.jsx)(wL, {
			id: b,
			dataKey: e
		}),
		t === "duotone" && /* @__PURE__ */ (0, $.jsx)(EL, {
			id: b,
			dataKey: e,
			config: l
		}),
		t === "duotone-reverse" && /* @__PURE__ */ (0, $.jsx)(DL, {
			id: b,
			dataKey: e,
			config: l
		}),
		t === "gradient" && /* @__PURE__ */ (0, $.jsx)(OL, {
			id: b,
			dataKey: e
		}),
		t === "stripped" && /* @__PURE__ */ (0, $.jsx)(kL, {
			id: b,
			dataKey: e
		}),
		s && /* @__PURE__ */ (0, $.jsx)(TL, {
			id: b,
			dataKey: e
		}),
		o && /* @__PURE__ */ (0, $.jsx)(AL, {
			id: b,
			dataKey: e
		})
	] })] });
}, vL.XAxis = function({ tickLine: e = !1, axisLine: t = !1, tickMargin: n = 8, minTickGap: r = 8, type: i, ...a }) {
	let { isLoading: o, isHorizontal: s } = _L();
	return o ? null : /* @__PURE__ */ (0, $.jsx)(oP, {
		tickLine: e,
		axisLine: t,
		tickMargin: n,
		minTickGap: r,
		type: i ?? (s ? "number" : "category"),
		...a
	});
}, vL.YAxis = function({ tickLine: e = !1, axisLine: t = !1, tickMargin: n = 8, minTickGap: r = 8, width: i = "auto", type: a, ...o }) {
	let { isLoading: s, isHorizontal: c } = _L();
	return s ? null : /* @__PURE__ */ (0, $.jsx)(xP, {
		tickLine: e,
		axisLine: t,
		tickMargin: n,
		minTickGap: r,
		width: i,
		type: a ?? (c ? "category" : "number"),
		...o
	});
}, vL.Grid = function({ strokeDasharray: e = "3 3", vertical: t, horizontal: n, ...r }) {
	let { isHorizontal: i } = _L();
	return /* @__PURE__ */ (0, $.jsx)(CA, {
		strokeDasharray: e,
		vertical: t ?? i,
		horizontal: n ?? !i,
		...r
	});
}, vL.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { isLoading: r, selectedDataKey: i } = _L();
	return r ? null : /* @__PURE__ */ (0, $.jsx)(JI, {
		cursor: !1,
		defaultIndex: n,
		content: /* @__PURE__ */ (0, $.jsx)(KI, {
			selected: i,
			roundness: t,
			variant: e
		})
	});
}, vL.Legend = function({ variant: e, align: t = "right", verticalAlign: n = "top", isClickable: r = !1 }) {
	let { selectedDataKey: i, selectDataKey: a } = _L();
	return /* @__PURE__ */ (0, $.jsx)($I, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, $.jsx)(YI, {
			selected: i,
			onSelectChange: a,
			isClickable: r,
			variant: e
		})
	});
}, vL.Brush = eL;
// src/react/charts/chart-card.tsx
var FL = `${c({ radius: "chart" })} flex flex-col gap-4 max-sm:p-4`;
function IL({ title: e, children: t }) {
	return /* @__PURE__ */ (0, $.jsxs)("section", {
		className: FL,
		"aria-label": e,
		children: [/* @__PURE__ */ (0, $.jsx)("h3", {
			className: "text-title-2-medium text-text-primary",
			children: e
		}), /* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-body-2-regular text-text-secondary",
			children: t
		})]
	});
}
var LL = (e) => (e.codePointAt(0) ?? 0) > 11903 ? 13 : 7, RL = (e) => [...new Intl.Segmenter(void 0, { granularity: "grapheme" }).segment(e)].map((e) => e.segment), zL;
function BL(e) {
	if (zL === void 0) try {
		zL = document.createElement("canvas").getContext("2d"), zL && (zL.font = `12px ${getComputedStyle(document.body).fontFamily || "sans-serif"}`);
	} catch {
		zL = null;
	}
	return zL ? zL.measureText(e).width : null;
}
var VL = (e) => BL(e) ?? RL(e).reduce((e, t) => e + LL(t), 0);
function HL(e, t) {
	if (VL(e) <= t) return e;
	let n = RL(e), r = 0;
	for (; r < n.length && VL(`${n.slice(0, r + 1).join("")}…`) <= t;) r += 1;
	return `${n.slice(0, r).join("")}…`;
}
var UL = (e, t = 104) => Math.min(t, Math.max(24, ...e.map(VL)) + 12);
function WL(e) {
	let { along: t, payload: n, width: r = 0, visibleTicksCount: i = 1, ...a } = e, o = String(n?.value ?? ""), s = t === "x" ? r / Math.max(1, i) - 2 : r - 8;
	return /* @__PURE__ */ (0, $.jsxs)("g", { children: [/* @__PURE__ */ (0, $.jsx)("title", { children: o }), /* @__PURE__ */ (0, $.jsx)(hC, {
		...a,
		children: HL(o, s)
	})] });
}
function GL({ title: e, figure: t, note: n }) {
	return /* @__PURE__ */ (0, $.jsxs)("header", {
		className: "flex flex-wrap items-end justify-between gap-x-4 gap-y-1",
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "flex min-w-0 flex-col gap-1",
			children: [/* @__PURE__ */ (0, $.jsx)("h3", {
				className: "text-title-2-medium text-text-primary",
				children: e
			}), /* @__PURE__ */ (0, $.jsx)("b", {
				className: "text-display-4-medium tabular-nums text-text-primary",
				children: t
			})]
		}), /* @__PURE__ */ (0, $.jsx)("small", {
			className: "min-w-0 text-caption-1-regular break-words text-text-secondary",
			children: n
		})]
	});
}
var KL = [
	"var(--color-chart-1)",
	"var(--color-chart-2)",
	"var(--color-chart-3)",
	"var(--color-chart-4)",
	"var(--color-chart-5)",
	"var(--color-chart-6)"
], qL = (e) => ({ light: [e] }), JL = (e) => `s${e}`;
function YL(e) {
	return Object.fromEntries(e.map((e, t) => [JL(t), {
		label: e,
		colors: qL(KL[t % KL.length])
	}]));
}
// src/react/charts/chart-tip.tsx
var XL = "flex min-w-32 flex-col gap-1.5 rounded-lg border border-border/50 bg-background px-2.5 py-1.5 text-xs shadow-xl";
function ZL({ swatch: e, name: t, value: n, format: r = (e) => e.toLocaleString() }) {
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex w-full items-center gap-2",
		children: [e, /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex flex-1 items-center justify-between gap-4 leading-none",
			children: [/* @__PURE__ */ (0, $.jsx)("span", {
				className: "text-muted-foreground",
				children: t
			}), /* @__PURE__ */ (0, $.jsx)("span", {
				className: "font-mono font-medium tabular-nums text-foreground",
				children: r(n)
			})]
		})]
	});
}
var QL = "size-2.5 shrink-0 rounded-xs";
function $L({ active: e, payload: t, label: n, nameKey: r, valueKey: i, hideLabel: a, format: o }) {
	let { config: s } = II(), c = (t ?? []).filter((e) => e.type !== "none");
	if (!e || !c.length) return /* @__PURE__ */ (0, $.jsx)("span", { className: "p-4" });
	let l = a || typeof n != "string" ? null : s[n]?.label ?? n;
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: XL,
		children: [l ? /* @__PURE__ */ (0, $.jsx)("div", {
			className: "font-medium text-foreground",
			children: l
		}) : null, c.map((e, t) => {
			let n = e.payload ?? {}, a = `${(r ? n[r] : void 0) ?? e.name ?? e.dataKey ?? "value"}`, c = VI(s, e, a), l = i ? n[i] : e.value;
			return /* @__PURE__ */ (0, $.jsx)(ZL, {
				name: c?.label ?? e.name,
				value: Number(l ?? 0),
				format: o,
				swatch: /* @__PURE__ */ (0, $.jsx)("i", {
					className: QL,
					style: { background: `var(--color-${a}-0)` }
				})
			}, a + t);
		})]
	});
}
function eR({ nameKey: e, valueKey: t, hideLabel: n, format: r }) {
	return /* @__PURE__ */ (0, $.jsx)(JI, {
		cursor: !1,
		content: /* @__PURE__ */ (0, $.jsx)($L, {
			nameKey: e,
			valueKey: t,
			hideLabel: n,
			format: r
		})
	});
}
export { eE as AnimatedItems, FL as CHART_CARD, KL as CHART_COLORS, WL as CategoryTick, h9 as Cell, cL as ChartBackground, LI as ChartContainer, IL as ChartEmpty, GL as ChartHead, $I as ChartLegend, YI as ChartLegendContent, eR as ChartTip, JI as ChartTooltip, KI as ChartTooltipContent, em as Curve, Au as DATA_ITEM_GRAPHICAL_ITEM_ID_ATTRIBUTE_NAME, ku as DATA_ITEM_INDEX_ATTRIBUTE_NAME, jC as DataLabelColorsContextProvider, BC as DataLabelThemeContextProvider, i_ as DefaultZIndexes, Hw as Dot, Mr as EntryFillDefinitions, vL as EvilBarChart, Er as FillObjectDefinition, Br as FillObjectPaint, Lw as LabelList, zw as LabelListFromLabelProp, Ae as Layer, RI as LoadingIndicator, OI as PolarChart, aw as PolarLabelContextProvider, Aw as PolarLabelListContextProvider, nE as RegisterGraphicalItemId, rg as Sector, pE as SetPolarGraphicalItem, jT as SetPolarLegendPayload, kT as SetTooltipEntrySettings, TT as Shape, XL as TIP_SURFACE, QL as TIP_SWATCH, hC as Text, ZL as TipRow, b7 as ZIndexLayer, ci as adaptEventsOfChild, rT as addAngleAxis, OC as applyLabelTheme, I7 as arrayTooltipSearcher, UL as categoryAxisWidth, F as clsx, pO as combineAllBarPositions, f8 as combineAxisTicks, hO as combineBarPosition, oO as combineBarSizeList, Wb as combineCategoricalDomain, V3 as combineConfiguredScale, m8 as combineGraphicalItemTicks, mO as combineStackedData, H as createSelector, a_ as defaultPolarAngleAxisProps, DI as defaultPolarChartProps, Mh as degreeToRadian, NC as filledShapeLabelColors, pT as findAllByType, ze as get, YE as getActiveStyleOverrides, c_ as getAxisTypeBasedOnLayout, yu as getBandSizeOfAxis, pu as getBaseValueOfBar, fu as getCateCoordinateOfBar, oT as getClassNameFromUnknown, gr as getColorGraphicalItems, HI as getColorsCount, BE as getEntryColor, Ar as getEntryFillId, Pr as getEntryFillObject, zE as getEntryShapeColors, IE as getEntryStyleOverrides, Cr as getFillUrl, Fr as getIndexedEntryFillObject, Fh as getMaxRadius, lu as getNormalizedStackId, NE as getOwnStyles, Xe as getPercentValue, Tr as getSeriesFillId, xu as getTooltipNameProp, K as getValueByDataKey, gO as getZIndexFromUnknown, Nr as hasEntryFillObjects, AE as hasOwnColors, L as interpolate, ru as isCategoricalAxis, he as isDataAttribute, R as isNullish, I as isNumber, me as isSvgElementPropKey, zT as matchAppend, We as mathSign, tt as noop, YD as omit, VE as omitEntrySvgProps, Y as pickAxisType, Ph as polarToCartesian, kr as readEntryFill, s1 as rechartsScaleFactory, iT as removeAngleAxis, mi as resolveDefaultProps, Ue as roundTemplateLiteral, o5 as selectActiveTooltipDataKey, s5 as selectActiveTooltipGraphicalItemId, i5 as selectActiveTooltipIndex, g_ as selectAngleAxis, C_ as selectAngleAxisRangeWithReversed, Yg as selectBarCategoryGap, Jg as selectBarGap, lg as selectChartDataAndAlwaysIgnoreIndexes, cg as selectChartDataWithIndexes, q as selectChartLayout, Vu as selectChartOffsetInternal, u8 as selectDuplicateDomain, qw as selectPolarAppliedValues, eT as selectPolarAxisCheckedDomain, $w as selectPolarNiceTicks, Xw as selectPolarStackGroups, E_ as selectPolarViewBox, __ as selectRadiusAxis, T_ as selectRadiusAxisRangeWithReversed, Db as selectRealScaleType, g6 as selectRenderableAxisSettings, Xg as selectRootBarSize, qg as selectRootMaxBarSize, Uw as selectUnfilteredPolarItems, YL as sliceConfig, JL as sliceKey, wr as splitFill, ve as svgPropertiesAndEvents, ge as svgPropertiesNoEvents, _e as svgPropertiesNoEventsFromUnknown, qL as tone, ou as truncateByDomain, $T as useAnimationCallbacks, B as useAppDispatch, V as useAppSelector, gi as useBackwardsCompatibleTheme, VC as useDataLabelThemeResolver, MD as useEffectiveDataKey, AD as useGraphicalItemIdentity, jD as useGraphicalItemThemeFill, UC as useIndexedLabelThemeResolver, Gu as useIsPanorama, OT as useMouseClickItemDispatch, ET as useMouseEnterItemDispatch, DT as useMouseLeaveItemDispatch, Nd as usePolarChartLayout, ar as useRechartsTheme, HC as useSeriesLabelThemeResolver, Ir as useThemeFillObjects, JE as useThemedActiveStyles, FE as useUnthemedColors, jr as withEntryFillColor, ME as withoutColors };

//# debugId=7fd816d4-19f8-4c9c-85ae-794cfac4b06d