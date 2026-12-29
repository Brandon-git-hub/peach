(function() {
	try {
		var e = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {}, t = new e.Error().stack;
		t && (e._sentryDebugIds = e._sentryDebugIds || {}, e._sentryDebugIds[t] = "e70c9ba2-6e92-4096-b5e3-e2ab246e9ce6", e._sentryDebugIdIdentifier = "sentry-dbid-e70c9ba2-6e92-4096-b5e3-e2ab246e9ce6");
	} catch {}
})();
import { $03e8ab2d84d7657a$export$4338b53315abf666 as e, $0c4a58759813079a$export$4e328f61c538687f as t, $121970af65029459$export$f8aeda7b10753fa1 as n, $12a3c853105e5a70$export$ad991b66133851cf as r, $191c9b6d48a0a4e2$export$294aa081a6c6f55d as i, $1dfb119a85e764e5$export$cc77c4ff7e8673c5 as a, $1f3c3b1a70cec653$export$ff05c3ac10437e03 as o, $23f2114a1b82827e$export$4282f70798064fe0 as s, $23f2114a1b82827e$export$cd4e5573fbe2b576 as c, $23f2114a1b82827e$export$e58f029f0fbfdb29 as l, $2aaf608024c21ca1$export$680ea196effce5f as u, $2aaf608024c21ca1$export$99faa760c7908e4f as d, $2add3ce32c6007eb$export$fedb369cb70207f1 as f, $2c9edc598a03d523$export$420e68273165f4ec as p, $2eb8e6d23f3d0cb0$export$43bb16f9c6d9e3f7 as m, $2ec61d1d4f780267$export$a8a3e93435678ff9 as h, $3274bf1495747a7b$export$5add1d006293d136 as g, $3578607fe3d4b096$export$cfa2225e87938781 as _, $390e54f620492c70$export$f680877a34711e37 as v, $3a442827418ebe87$export$eb2fcfdbd7ba97d4 as y, $3a442827418ebe87$export$f9c6924e160136d1 as b, $3e6197669829fe11$export$40bfa8c7b0832715 as x, $41fb335299a4a39e$export$37fb8590cf2c088c as S, $41fb335299a4a39e$export$f5b8910cec6cf069 as C, $43a3b93638fe5db9$export$75b6ee27786ba447 as w, $48a7d519b337145d$export$4eaf04e54aa8eed6 as T, $51a3e22a5186a962$export$c826860796309d1b as E, $535772f9d2c1f38d$export$2d6ec8fc375ceafa as D, $535772f9d2c1f38d$export$c5251b9e124bf29 as O, $542a13ca2fa5b484$export$5b6b19405a83ff9d as k, $58246871e4652552$export$c9698ec7f05a07e1 as A, $600b3cf69ae46262$export$90fc3a17d93f704c as ee, $60f33508b4cd9d3b$export$85fd5fdf27bacc79 as te, $673d46fce3e5717d$export$a16aca283550c30d as ne, $7230ffa83bc0c2cf$export$2881499e37b75b9a as re, $7230ffa83bc0c2cf$export$29f1550f4b0d4415 as j, $7230ffa83bc0c2cf$export$4d86445c2cf5e3 as ie, $7230ffa83bc0c2cf$export$9d4c57ee4c6ffdd8 as ae, $7230ffa83bc0c2cf$export$df3a06d6289f983e as oe, $7230ffa83bc0c2cf$export$ef03459518577ad4 as se, $7230ffa83bc0c2cf$export$fabf2dc03a41866e as ce, $72abaeab4d80592f$export$78efe591171d7d45 as le, $8296dad1a4c5e0dc$export$8f71654801c2f7cd as ue, $84102b64e5ca022f$export$dd0bbc9b26defe37 as de, $860f7da480e22816$export$b8473d3665f3a75a as fe, $8e9d2fae0ecb9001$export$457c3d6518dd4c6f as pe, $93635573935797de$export$80ee6245ec4f29ec as me, $a46cf152bb926da5$export$a9b970dcc4ae71a9 as he, $a46cf152bb926da5$export$d10ae4f68404609a as ge, $a747a10fe70a57da$export$c17fa47878dc55b6 as _e, $ad063034c8620db8$export$461939dd4422153 as ve, $ad063034c8620db8$export$aa8b41735afcabd2 as ye, $ad063034c8620db8$export$d0bdf45af03a6ea3 as be, $ad063034c8620db8$export$dbc69fd56b53d5e as xe, $b27c684a33948c64$export$2f817fcdc4b89ae0 as Se, $bbaa08b3cd72f041$export$9d1611c77c2fe928 as Ce, $c4867b2f328c2698$export$e5c5a5f917a5871c as we, $cdaed739b1139372$export$c24727297075ec6a as Te, $cf2482eff2eeeec2$export$87b761675e8eaa10 as Ee, $cf2482eff2eeeec2$export$f12b703ca79dfbb1 as De, $d07e34cce18680fd$export$84c95a83c799e074 as Oe, $d07e34cce18680fd$export$93522d1a439f3617 as ke, $d07e34cce18680fd$export$b21e0b124e224484 as Ae, $d07e34cce18680fd$export$b4a036af3fc0b032 as je, $d07e34cce18680fd$export$d33f79e3ffc3dc83 as Me, $d27d541f9569d26d$export$45712eceda6fad21 as Ne, $e8ac3c3f5d4bae7f$export$d6875122194c7b44 as Pe, $e969f22b6713ca4a$export$ae780daf29e6d456 as Fe, $ea3928288112382f$export$439d29a4e110a164 as Ie, $efe09c6d1c304b50$export$9afb8bc826b033ea as Le, $f2ff30fde7b014be$export$3ddf2d174ce01153 as Re, $fd2148440a13ec26$export$fc1a364ae1f3ff10 as ze, $fe16bffc7a557bf0$export$7f54fc3180508a52 as Be, $fe21c36db05242bb$export$a98f0dcb43a68a25 as Ve, $fe21c36db05242bb$export$d7b12c4107be0d61 as He, ACCENTS as Ue, ActivityStatus as We, AnimatedNumber as Ge, ApiError as Ke, Button as M, ButtonLink as qe, CONFIGURATION_KEY as Je, CONFIGURATION_SECTIONS as Ye, CONFIGURATION_URL as Xe, Checkbox as Ze, Chip as Qe, CommandSteps as $e, Disclosure as et, E3 as tt, ENTRY_LINKS_HELP as nt, ENTRY_LINKS_HINT as rt, ErrorText as N, Eu as it, ExternalLink as at, Fact as P, FactList as ot, Footer as F, Help as I, HintText as st, Input as L, L1 as ct, LIBRARY_FOLDER_HELP as lt, LIBRARY_PROCESSING_KEY as ut, Label as dt, LinkButton as ft, MEDIA_PROCESSING_KEY as pt, MEDIA_PROCESSING_URL as mt, MEDIA_SOURCE_ICONS as ht, MENU_POPOVER_SURFACE as gt, Note as R, PICK_FOLDER_URL as _t, POLICY_COLUMNS as vt, POLICY_COVER_NOTE as yt, POLICY_MATRIX as bt, POLICY_SUMMARY as xt, PathLine as St, ProcessingMode as Ct, Progress as wt, QueryErrorNote as Tt, RELEASE_NOTICE_EVENT as Et, REPAIR_CENTER_PATH as Dt, Rows as z, SCRAPING_KEY as Ot, SCRAPING_SETTINGS_URL as kt, SEGMENT as At, SEGMENTED_TRACK as jt, SETTINGS_KEY as Mt, SETTINGS_URL as Nt, Section as B, SectionSkeleton as Pt, SegmentedControl as Ft, SegmentedControlItem as It, SegmentedRadioGroup as Lt, Select as Rt, Select$1 as zt, SelectItem as Bt, SelectItem$1 as Vt, SettingsCard as Ht, SettingsRow as V, SiteLabel as Ut, SortableBoardTabs as Wt, SourceMark as Gt, Stack as H, StatusLabel as Kt, Switch as qt, THUMBNAIL_JOBS_KEY as Jt, TaskCenterLink as Yt, TaskProgress as Xt, Textarea as Zt, Uz as Qt, __toESM as $t, _p as en, activityKind as tn, apiGet as nn, apiSend as U, bodyFieldErrors as rn, busyProps as W, cardClass as an, checkClientUpdates as on, codedText as G, configurationDescriptionKey as sn, confirmModal as cn, cx as ln, d6 as un, devicesSkeleton as dn, errorMessage as K, fetchConfiguration as fn, fetchLibraryProcessing as pn, fetchMediaProcessing as mn, fetchSettings as hn, fetchSources as gn, fetchThumbnailJobs as _n, fmtSize as vn, gB as yn, h8 as bn, i2 as xn, inputFieldClassName as Sn, interfaceLanguage as Cn, jobText as wn, joinList as Tn, l1 as En, ledgerBackupsSkeleton as Dn, localizedFact as On, motion as kn, overlayHost as An, peachHistory$1 as jn, pickServerFolder as Mn, pollUntil as Nn, previewLibraryColor as Pn, processingActive as Fn, queryClient as q, randomId as In, rememberShape as Ln, require_jsx_runtime as Rn, require_react as zn, restartEffectText as Bn, sectionTitle as Vn, serverLabel as J, serverLabelList as Hn, serverText as Un, settingsPath as Wn, shellNavigate as Gn, sourceDefaultCost as Kn, stageText as qn, t as Y, t3 as Jn, translateWithNodes as Yn, useAction as X, useClientUpdates as Xn, useLibraryTints as Zn, useMutation as Qn, useOrderedLibraries as $n, useQuery as er, useQueryClient as tr, useSaveSettings as nr, useSaveThumbnailMode as rr, we as ir, z3 as ar } from "./peach-app.js";
import { SectionToc as or } from "./peach-app.section-toc-fA1XeL5W.js";
import { useCheckReceipt as sr } from "./peach-app.use-check-receipt-CVw_ZYdx.js";
import { AnimatedItems as cr, Cell as lr, ChartBackground as ur, ChartContainer as dr, ChartLegend as fr, ChartLegendContent as pr, ChartTip as mr, ChartTooltip as hr, ChartTooltipContent as gr, Curve as _r, DATA_ITEM_GRAPHICAL_ITEM_ID_ATTRIBUTE_NAME as vr, DATA_ITEM_INDEX_ATTRIBUTE_NAME as yr, DataLabelColorsContextProvider as br, DataLabelThemeContextProvider as xr, DefaultZIndexes as Sr, EvilBarChart as Cr, FillObjectDefinition as wr, LabelList as Tr, LabelListFromLabelProp as Er, Layer as Dr, LoadingIndicator as Or, PolarChart as kr, PolarLabelContextProvider as Ar, PolarLabelListContextProvider as jr, RegisterGraphicalItemId as Mr, Sector as Nr, SetPolarGraphicalItem as Pr, SetPolarLegendPayload as Fr, SetTooltipEntrySettings as Ir, Shape as Lr, TIP_SWATCH as Rr, Text as zr, ZIndexLayer as Br, adaptEventsOfChild as Vr, applyLabelTheme as Hr, arrayTooltipSearcher as Ur, clsx as Wr, createSelector as Gr, defaultPolarChartProps as Kr, filledShapeLabelColors as qr, findAllByType as Jr, get as Yr, getActiveStyleOverrides as Xr, getClassNameFromUnknown as Zr, getColorGraphicalItems as Qr, getColorsCount as $r, getEntryFillId as ei, getFillUrl as ti, getIndexedEntryFillObject as ni, getMaxRadius as ri, getOwnStyles as ii, getPercentValue as ai, getTooltipNameProp as oi, getValueByDataKey as si, hasOwnColors as ci, interpolate as li, isDataAttribute as ui, isNumber as di, isSvgElementPropKey as fi, matchAppend as pi, mathSign as mi, polarToCartesian as hi, readEntryFill as gi, resolveDefaultProps as _i, selectActiveTooltipDataKey as vi, selectActiveTooltipGraphicalItemId as yi, selectActiveTooltipIndex as bi, selectChartDataAndAlwaysIgnoreIndexes as xi, selectChartOffsetInternal as Si, selectUnfilteredPolarItems as Ci, splitFill as wi, svgPropertiesNoEvents as Ti, svgPropertiesNoEventsFromUnknown as Ei, tone as Di, useAnimationCallbacks as Oi, useAppSelector as ki, useBackwardsCompatibleTheme as Ai, useDataLabelThemeResolver as ji, useIndexedLabelThemeResolver as Mi, useMouseClickItemDispatch as Ni, useMouseEnterItemDispatch as Pi, useMouseLeaveItemDispatch as Fi, usePolarChartLayout as Ii, useThemeFillObjects as Li, withoutColors as Ri } from "./peach-app.chart-tip-7zRK2EFM.js";
import { ConnectionStatus as zi } from "./peach-app.connection-status-BrXhLGSm.js";
import { FolderField as Bi, FolderFieldLine as Vi, FolderRow as Hi, MEDIA_SOURCES as Ui, MediaReadPolicy as Wi, SourceSelect as Gi, sourceMark as Ki, useFolderRows as qi } from "./peach-app.folder-rows-Bi1XC3Wn.js";
// node_modules/@internationalized/number/dist/private/NumberParser.mjs
var Ji = /* @__PURE__ */ RegExp("^.*\\(.*\\).*$"), Yi = [
	"latn",
	"arab",
	"hanidec",
	"deva",
	"beng",
	"fullwide"
], Xi = class {
	constructor(e, t = {}) {
		this.locale = e, this.options = t;
	}
	parse(e) {
		return Qi(this.locale, this.options, e).parse(e);
	}
	isValidPartialNumber(e, t, n) {
		return Qi(this.locale, this.options, e).isValidPartialNumber(e, t, n);
	}
	getNumberingSystem(e) {
		return Qi(this.locale, this.options, e).options.numberingSystem;
	}
}, Zi = /* @__PURE__ */ new Map();
function Qi(e, t, n) {
	let r = $i(e, t);
	if (!e.includes("-nu-") && !r.isValidPartialNumber(n)) {
		for (let i of Yi) if (i !== r.options.numberingSystem) {
			let r = $i(e + (e.includes("-u-") ? "-nu-" : "-u-nu-") + i, t);
			if (r.isValidPartialNumber(n)) return r;
		}
	}
	return r;
}
function $i(e, t) {
	let n = e + (t ? Object.entries(t).sort((e, t) => e[0] < t[0] ? -1 : 1).join() : ""), r = Zi.get(n);
	return r || (r = new ea(e, t), Zi.set(n, r)), r;
}
var ea = class {
	constructor(e, t = {}) {
		this.locale = e, t.roundingIncrement !== 1 && t.roundingIncrement != null && (t.maximumFractionDigits == null && t.minimumFractionDigits == null ? (t.maximumFractionDigits = 0, t.minimumFractionDigits = 0) : t.maximumFractionDigits == null ? t.maximumFractionDigits = t.minimumFractionDigits : t.minimumFractionDigits ??= t.maximumFractionDigits), this.formatter = new Intl.NumberFormat(e, t), this.options = this.formatter.resolvedOptions(), this.symbols = ra(e, this.formatter, this.options, t), this.options.style === "percent" && ((this.options.minimumFractionDigits ?? 0) > 18 || (this.options.maximumFractionDigits ?? 0) > 18) && console.warn("NumberParser cannot handle percentages with greater than 18 decimal places, please reduce the number in your options.");
	}
	parse(e) {
		let t = this.formatter.resolvedOptions().useGrouping, n = this.sanitize(e);
		if (!t && this.symbols.group && n.includes(this.symbols.group)) return NaN;
		if (this.symbols.group && (n = n.replaceAll(this.symbols.group, "")), this.symbols.decimal && (n = n.replace(this.symbols.decimal, ".")), this.symbols.minusSign && (n = n.replace(this.symbols.minusSign, "-")), n = n.replace(this.symbols.numeral, this.symbols.index), this.options.style === "percent") {
			let e = n.indexOf("-");
			n = n.replace("-", ""), n = n.replace("+", "");
			let t = n.indexOf(".");
			t === -1 && (t = n.length), n = n.replace(".", ""), n = t - 2 == 0 ? `0.${n}` : t - 2 == -1 ? `0.0${n}` : t - 2 == -2 ? "0.00" : `${n.slice(0, t - 2)}.${n.slice(t - 2)}`, e > -1 && (n = `-${n}`);
		}
		let r = n ? +n : NaN;
		if (isNaN(r)) return NaN;
		if (this.options.style === "percent") {
			let e = {
				...this.options,
				style: "decimal",
				minimumFractionDigits: Math.min((this.options.minimumFractionDigits ?? 0) + 2, 20),
				maximumFractionDigits: Math.min((this.options.maximumFractionDigits ?? 0) + 2, 20)
			};
			return new Xi(this.locale, e).parse(new a(this.locale, e).format(r));
		}
		return this.options.currencySign === "accounting" && Ji.test(e) && (r = -1 * r), r;
	}
	sanitize(e) {
		let t = this.formatter.resolvedOptions().useGrouping;
		return this.symbols.noNumeralUnits.length > 0 && this.symbols.noNumeralUnits.find((t) => t.unit === e) ? this.symbols.noNumeralUnits.find((t) => t.unit === e).value.toString() : (e = e.replace(this.symbols.literals, ""), this.symbols.minusSign && (e = e.replace("-", this.symbols.minusSign)), this.options.numberingSystem === "arab" && (this.symbols.decimal && (e = ia(e, ",", this.symbols.decimal), e = ia(e, "،", this.symbols.decimal)), this.symbols.group && t && (e = ia(e, ".", this.symbols.group))), this.symbols.group === "’" && e.includes("'") && t && (e = ia(e, "'", this.symbols.group)), this.symbols.group === "'" && e.includes("’") && t && (e = ia(e, "’", this.symbols.group)), this.options.locale === "fr-FR" && this.symbols.group && t && (e = ia(e, " ", this.symbols.group), e = ia(e, /\u00A0/g, this.symbols.group)), e);
	}
	isValidPartialNumber(e, t = -1e400, n = 1e400) {
		let r = this.formatter.resolvedOptions().useGrouping;
		return e = this.sanitize(e), this.symbols.minusSign && e.startsWith(this.symbols.minusSign) && t < 0 ? e = e.slice(this.symbols.minusSign.length) : this.symbols.plusSign && e.startsWith(this.symbols.plusSign) && n > 0 && (e = e.slice(this.symbols.plusSign.length)), this.symbols.decimal && e.indexOf(this.symbols.decimal) > -1 && this.options.maximumFractionDigits === 0 ? !1 : (this.symbols.group && r && (e = ia(e, this.symbols.group, "")), e = e.replace(this.symbols.numeral, ""), this.symbols.decimal && (e = e.replace(this.symbols.decimal, "")), e.length === 0);
	}
}, ta = /* @__PURE__ */ new Set([
	"decimal",
	"fraction",
	"integer",
	"minusSign",
	"plusSign",
	"group"
]), na = [
	0,
	4,
	2,
	1,
	11,
	20,
	3,
	7,
	100,
	21,
	.1,
	1.1
];
function ra(e, t, n, r) {
	let i = new Intl.NumberFormat(e, {
		...n,
		minimumSignificantDigits: 1,
		maximumSignificantDigits: 21,
		roundingIncrement: 1,
		roundingPriority: "auto",
		roundingMode: "halfExpand",
		useGrouping: !0
	}), a = i.formatToParts(-10000.111), o = i.formatToParts(10000.111), s = na.map((e) => i.formatToParts(e)), c = s.map((e, t) => {
		let n = e.find((e) => e.type === "unit");
		return n && !e.some((e) => e.type === "integer" || e.type === "fraction") ? {
			unit: n.value,
			value: na[t]
		} : null;
	}).filter((e) => !!e), l = a.find((e) => e.type === "minusSign")?.value ?? "-", u = o.find((e) => e.type === "plusSign")?.value;
	u || r?.signDisplay !== "exceptZero" && r?.signDisplay !== "always" || (u = "+");
	let d = new Intl.NumberFormat(e, {
		...n,
		minimumFractionDigits: 2,
		maximumFractionDigits: 2
	}).formatToParts(.001).find((e) => e.type === "decimal")?.value, f = a.find((e) => e.type === "group")?.value, p = a.filter((e) => !ta.has(e.type)).map((e) => aa(e.value)), m = s.flatMap((e) => e.filter((e) => !ta.has(e.type)).map((e) => aa(e.value))), h = [.../* @__PURE__ */ new Set([...p, ...m])].sort((e, t) => t.length - e.length), g = h.length === 0 ? /* @__PURE__ */ RegExp("\\p{White_Space}|\\p{Cf}", "gu") : RegExp(`${h.join("|")}|\\p{White_Space}|\\p{Cf}`, "gu"), _ = [...new Intl.NumberFormat(n.locale, { useGrouping: !1 }).format(9876543210)].reverse(), v = new Map(_.map((e, t) => [e, t])), y = RegExp(`[${_.join("")}]`, "g");
	return {
		minusSign: l,
		plusSign: u,
		decimal: d,
		group: f,
		literals: g,
		numeral: y,
		numerals: _,
		index: (e) => String(v.get(e)),
		noNumeralUnits: c
	};
}
function ia(e, t, n) {
	return e.replaceAll ? e.replaceAll(t, n) : e.split(t).join(n);
}
function aa(e) {
	return e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
// node_modules/react-aria/dist/private/intl/spinbutton/ar-AE.mjs
var oa = {};
oa = { Empty: "فارغ" };
// node_modules/react-aria/dist/private/intl/spinbutton/bg-BG.mjs
var sa = {};
sa = { Empty: "Изпразни" };
// node_modules/react-aria/dist/private/intl/spinbutton/cs-CZ.mjs
var ca = {};
ca = { Empty: "Prázdné" };
// node_modules/react-aria/dist/private/intl/spinbutton/da-DK.mjs
var la = {};
la = { Empty: "Tom" };
// node_modules/react-aria/dist/private/intl/spinbutton/de-DE.mjs
var ua = {};
ua = { Empty: "Leer" };
// node_modules/react-aria/dist/private/intl/spinbutton/el-GR.mjs
var da = {};
da = { Empty: "Άδειο" };
// node_modules/react-aria/dist/private/intl/spinbutton/en-US.mjs
var fa = {};
fa = { Empty: "Empty" };
// node_modules/react-aria/dist/private/intl/spinbutton/es-ES.mjs
var pa = {};
pa = { Empty: "Vacío" };
// node_modules/react-aria/dist/private/intl/spinbutton/et-EE.mjs
var ma = {};
ma = { Empty: "Tühjenda" };
// node_modules/react-aria/dist/private/intl/spinbutton/fi-FI.mjs
var ha = {};
ha = { Empty: "Tyhjä" };
// node_modules/react-aria/dist/private/intl/spinbutton/fr-FR.mjs
var ga = {};
ga = { Empty: "Vide" };
// node_modules/react-aria/dist/private/intl/spinbutton/he-IL.mjs
var _a = {};
_a = { Empty: "ריק" };
// node_modules/react-aria/dist/private/intl/spinbutton/hr-HR.mjs
var va = {};
va = { Empty: "Prazno" };
// node_modules/react-aria/dist/private/intl/spinbutton/hu-HU.mjs
var ya = {};
ya = { Empty: "Üres" };
// node_modules/react-aria/dist/private/intl/spinbutton/it-IT.mjs
var ba = {};
ba = { Empty: "Vuoto" };
// node_modules/react-aria/dist/private/intl/spinbutton/ja-JP.mjs
var xa = {};
xa = { Empty: "空" };
// node_modules/react-aria/dist/private/intl/spinbutton/ko-KR.mjs
var Sa = {};
Sa = { Empty: "비어 있음" };
// node_modules/react-aria/dist/private/intl/spinbutton/lt-LT.mjs
var Ca = {};
Ca = { Empty: "Tuščias" };
// node_modules/react-aria/dist/private/intl/spinbutton/lv-LV.mjs
var wa = {};
wa = { Empty: "Tukšs" };
// node_modules/react-aria/dist/private/intl/spinbutton/nb-NO.mjs
var Ta = {};
Ta = { Empty: "Tom" };
// node_modules/react-aria/dist/private/intl/spinbutton/nl-NL.mjs
var Ea = {};
Ea = { Empty: "Leeg" };
// node_modules/react-aria/dist/private/intl/spinbutton/pl-PL.mjs
var Da = {};
Da = { Empty: "Pusty" };
// node_modules/react-aria/dist/private/intl/spinbutton/pt-BR.mjs
var Oa = {};
Oa = { Empty: "Vazio" };
// node_modules/react-aria/dist/private/intl/spinbutton/pt-PT.mjs
var ka = {};
ka = { Empty: "Vazio" };
// node_modules/react-aria/dist/private/intl/spinbutton/ro-RO.mjs
var Aa = {};
Aa = { Empty: "Gol" };
// node_modules/react-aria/dist/private/intl/spinbutton/ru-RU.mjs
var ja = {};
ja = { Empty: "Не заполнено" };
// node_modules/react-aria/dist/private/intl/spinbutton/sk-SK.mjs
var Ma = {};
Ma = { Empty: "Prázdne" };
// node_modules/react-aria/dist/private/intl/spinbutton/sl-SI.mjs
var Na = {};
Na = { Empty: "Prazen" };
// node_modules/react-aria/dist/private/intl/spinbutton/sr-SP.mjs
var Pa = {};
Pa = { Empty: "Prazno" };
// node_modules/react-aria/dist/private/intl/spinbutton/sv-SE.mjs
var Fa = {};
Fa = { Empty: "Tomt" };
// node_modules/react-aria/dist/private/intl/spinbutton/tr-TR.mjs
var Ia = {};
Ia = { Empty: "Boş" };
// node_modules/react-aria/dist/private/intl/spinbutton/uk-UA.mjs
var La = {};
La = { Empty: "Пусто" };
// node_modules/react-aria/dist/private/intl/spinbutton/zh-CN.mjs
var Ra = {};
Ra = { Empty: "空" };
// node_modules/react-aria/dist/private/intl/spinbutton/zh-TW.mjs
var za = {};
za = { Empty: "空白" };
// node_modules/react-aria/dist/private/spinbutton/intlStrings.mjs
var Ba = {};
Ba = {
	"ar-AE": oa,
	"bg-BG": sa,
	"cs-CZ": ca,
	"da-DK": la,
	"de-DE": ua,
	"el-GR": da,
	"en-US": fa,
	"es-ES": pa,
	"et-EE": ma,
	"fi-FI": ha,
	"fr-FR": ga,
	"he-IL": _a,
	"hr-HR": va,
	"hu-HU": ya,
	"it-IT": ba,
	"ja-JP": xa,
	"ko-KR": Sa,
	"lt-LT": Ca,
	"lv-LV": wa,
	"nb-NO": Ta,
	"nl-NL": Ea,
	"pl-PL": Da,
	"pt-BR": Oa,
	"pt-PT": ka,
	"ro-RO": Aa,
	"ru-RU": ja,
	"sk-SK": Ma,
	"sl-SI": Na,
	"sr-SP": Pa,
	"sv-SE": Fa,
	"tr-TR": Ia,
	"uk-UA": La,
	"zh-CN": Ra,
	"zh-TW": za
};
// node_modules/react-aria/dist/private/spinbutton/useSpinButton.mjs
var Z = /* @__PURE__ */ $t(zn(), 1);
function Va(e) {
	return e && e.__esModule ? e.default : e;
}
var Ha = () => {};
function Ua(e) {
	let t = (0, Z.useRef)(void 0), { value: n, textValue: r, minValue: i, maxValue: a, isDisabled: o, isReadOnly: s, isRequired: c, onIncrement: l, onIncrementPage: u, onDecrement: d, onDecrementPage: f, onDecrementToMin: p, onIncrementToMax: m } = e, h = De(Va(Ba), "@react-aria/spinbutton"), g = (0, Z.useRef)(!1), _ = (0, Z.useCallback)(() => {
		clearTimeout(t.current), g.current = !1;
	}, []), v = Be(() => {
		_();
	});
	(0, Z.useEffect)(() => () => v(), []);
	let { keyboardProps: y } = ue({
		isDisabled: o || s,
		shortcuts: {
			PageUp: () => {
				if (u) u();
				else if (l) l();
				else return !1;
			},
			ArrowUp: () => {
				if (l) l();
				else return !1;
			},
			PageDown: () => {
				if (f) f();
				else if (d) d();
				else return !1;
			},
			ArrowDown: () => {
				if (d) d();
				else return !1;
			},
			Home: () => {
				if (p) p();
				else return !1;
			},
			End: () => {
				if (m) m();
				else return !1;
			}
		},
		allowRepeats: !0
	}), b = (0, Z.useRef)(!1), x = () => {
		b.current = !0;
	}, S = () => {
		b.current = !1;
	}, C = r === "" ? h.format("Empty") : (r || `${n}`).replace("-", "−");
	(0, Z.useEffect)(() => {
		b.current && (ge("assertive"), he(C, "assertive"));
	}, [C]);
	let w = (0, Z.useCallback)(() => {
		_();
	}, [_]), E = Be(l ?? Ha), D = Be(d ?? Ha), O = Be(() => {
		(a === void 0 || isNaN(a) || n === void 0 || isNaN(n) || n < a) && (E(), k(60));
	}), k = Be((e) => {
		v(), g.current = !0, t.current = window.setTimeout(O, e);
	}), A = Be(() => {
		(i === void 0 || isNaN(i) || n === void 0 || isNaN(n) || n > i) && (D(), ee(60));
	}), ee = Be((e) => {
		v(), g.current = !0, t.current = window.setTimeout(A, e);
	}), te = (e) => {
		e.preventDefault();
	}, { addGlobalListener: ne, removeAllGlobalListeners: re } = T(), j = (0, Z.useRef)(!1), [ie, ae] = (0, Z.useState)(null);
	(0, Z.useEffect)(() => {
		ie === "touch" ? k(600) : ie ? k(400) : ie || v();
	}, [ie]);
	let [oe, se] = (0, Z.useState)(null);
	return (0, Z.useEffect)(() => {
		oe === "touch" ? ee(600) : oe ? ee(400) : oe || v();
	}, [oe]), {
		spinButtonProps: {
			role: "spinbutton",
			"aria-valuenow": n !== void 0 && !isNaN(n) ? n : void 0,
			"aria-valuetext": C,
			"aria-valuemin": i,
			"aria-valuemax": a,
			"aria-disabled": o || void 0,
			"aria-readonly": s || void 0,
			"aria-required": c || void 0,
			...y,
			onFocus: x,
			onBlur: S
		},
		incrementButtonProps: {
			onPressStart: (e) => {
				_(), e.pointerType === "touch" ? (ne(window, "pointercancel", w, { capture: !0 }), j.current = !1, ae("touch")) : (l?.(), ae("mouse")), ne(window, "contextmenu", te);
			},
			onPressUp: (e) => {
				_(), e.pointerType === "touch" && (j.current = !0), re(), ae(null);
			},
			onPressEnd: (e) => {
				_(), e.pointerType === "touch" && !g.current && j.current && l?.(), j.current = !1, ae(null);
			},
			onFocus: x,
			onBlur: S
		},
		decrementButtonProps: {
			onPressStart: (e) => {
				_(), e.pointerType === "touch" ? (ne(window, "pointercancel", w, { capture: !0 }), j.current = !1, se("touch")) : (d?.(), se("mouse"));
			},
			onPressUp: (e) => {
				_(), e.pointerType === "touch" && (j.current = !0), re(), se(null);
			},
			onPressEnd: (e) => {
				_(), e.pointerType === "touch" && !g.current && j.current && d?.(), j.current = !1, se(null);
			},
			onFocus: x,
			onBlur: S
		}
	};
}
// node_modules/react-aria/dist/private/i18n/useFilter.mjs
function Wa(e) {
	let t = ne({
		usage: "search",
		...e
	}), n = (0, Z.useCallback)((e, n) => n.length === 0 || (e = e.normalize("NFC"), n = n.normalize("NFC"), t.compare(e.slice(0, n.length), n) === 0), [t]), r = (0, Z.useCallback)((e, n) => n.length === 0 || (e = e.normalize("NFC"), n = n.normalize("NFC"), t.compare(e.slice(-n.length), n) === 0), [t]), i = (0, Z.useCallback)((e, n) => {
		if (n.length === 0) return !0;
		e = e.normalize("NFC"), n = n.normalize("NFC");
		let r = 0, i = n.length;
		for (; r + i <= e.length; r++) {
			let a = e.slice(r, r + i);
			if (t.compare(n, a) === 0) return !0;
		}
		return !1;
	}, [t]);
	return (0, Z.useMemo)(() => ({
		startsWith: n,
		endsWith: r,
		contains: i
	}), [
		n,
		r,
		i
	]);
}
// node_modules/react-aria/dist/private/intl/datepicker/ar-AE.mjs
var Ga = {};
Ga = {
	calendar: "التقويم",
	day: "يوم",
	dayPeriod: "ص/م",
	endDate: "تاريخ الانتهاء",
	era: "العصر",
	hour: "الساعات",
	minute: "الدقائق",
	month: "الشهر",
	second: "الثواني",
	selectedDateDescription: (e) => `\u{62A}\u{627}\u{631}\u{64A}\u{62E} \u{645}\u{62D}\u{62F}\u{62F}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{627}\u{644}\u{645}\u{62F}\u{649} \u{627}\u{644}\u{632}\u{645}\u{646}\u{64A} \u{627}\u{644}\u{645}\u{62D}\u{62F}\u{62F}: ${e.startDate} \u{625}\u{644}\u{649} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{627}\u{644}\u{648}\u{642}\u{62A} \u{627}\u{644}\u{645}\u{62D}\u{62F}\u{62F}: ${e.time}`,
	startDate: "تاريخ البدء",
	timeZoneName: "التوقيت",
	weekday: "اليوم",
	year: "السنة"
};
// node_modules/react-aria/dist/private/intl/datepicker/bg-BG.mjs
var Ka = {};
Ka = {
	calendar: "Календар",
	day: "ден",
	dayPeriod: "пр.об./сл.об.",
	endDate: "Крайна дата",
	era: "ера",
	hour: "час",
	minute: "минута",
	month: "месец",
	second: "секунда",
	selectedDateDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{430} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D} \u{434}\u{438}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: ${e.startDate} \u{434}\u{43E} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{418}\u{437}\u{431}\u{440}\u{430}\u{43D}\u{43E} \u{432}\u{440}\u{435}\u{43C}\u{435}: ${e.time}`,
	startDate: "Начална дата",
	timeZoneName: "часова зона",
	weekday: "ден от седмицата",
	year: "година"
};
// node_modules/react-aria/dist/private/intl/datepicker/cs-CZ.mjs
var qa = {};
qa = {
	calendar: "Kalendář",
	day: "den",
	dayPeriod: "část dne",
	endDate: "Konečné datum",
	era: "letopočet",
	hour: "hodina",
	minute: "minuta",
	month: "měsíc",
	second: "sekunda",
	selectedDateDescription: (e) => `Vybran\xe9 datum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybran\xe9 obdob\xed: ${e.startDate} a\u{17E} ${e.endDate}`,
	selectedTimeDescription: (e) => `Vybran\xfd \u{10D}as: ${e.time}`,
	startDate: "Počáteční datum",
	timeZoneName: "časové pásmo",
	weekday: "den v týdnu",
	year: "rok"
};
// node_modules/react-aria/dist/private/intl/datepicker/da-DK.mjs
var Ja = {};
Ja = {
	calendar: "Kalender",
	day: "dag",
	dayPeriod: "AM/PM",
	endDate: "Slutdato",
	era: "æra",
	hour: "time",
	minute: "minut",
	month: "måned",
	second: "sekund",
	selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
	selectedRangeDescription: (e) => `Valgt interval: ${e.startDate} til ${e.endDate}`,
	selectedTimeDescription: (e) => `Valgt tidspunkt: ${e.time}`,
	startDate: "Startdato",
	timeZoneName: "tidszone",
	weekday: "ugedag",
	year: "år"
};
// node_modules/react-aria/dist/private/intl/datepicker/de-DE.mjs
var Ya = {};
Ya = {
	calendar: "Kalender",
	day: "Tag",
	dayPeriod: "Tageshälfte",
	endDate: "Enddatum",
	era: "Epoche",
	hour: "Stunde",
	minute: "Minute",
	month: "Monat",
	second: "Sekunde",
	selectedDateDescription: (e) => `Ausgew\xe4hltes Datum: ${e.date}`,
	selectedRangeDescription: (e) => `Ausgew\xe4hlter Bereich: ${e.startDate} bis ${e.endDate}`,
	selectedTimeDescription: (e) => `Ausgew\xe4hlte Zeit: ${e.time}`,
	startDate: "Startdatum",
	timeZoneName: "Zeitzone",
	weekday: "Wochentag",
	year: "Jahr"
};
// node_modules/react-aria/dist/private/intl/datepicker/el-GR.mjs
var Xa = {};
Xa = {
	calendar: "Ημερολόγιο",
	day: "ημέρα",
	dayPeriod: "π.μ./μ.μ.",
	endDate: "Ημερομηνία λήξης",
	era: "περίοδος",
	hour: "ώρα",
	minute: "λεπτό",
	month: "μήνας",
	second: "δευτερόλεπτο",
	selectedDateDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3B7} \u{3B7}\u{3BC}\u{3B5}\u{3C1}\u{3BF}\u{3BC}\u{3B7}\u{3BD}\u{3AF}\u{3B1}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3BF} \u{3B5}\u{3CD}\u{3C1}\u{3BF}\u{3C2}: ${e.startDate} \u{3AD}\u{3C9}\u{3C2} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{395}\u{3C0}\u{3B9}\u{3BB}\u{3B5}\u{3B3}\u{3BC}\u{3AD}\u{3BD}\u{3B7} \u{3CE}\u{3C1}\u{3B1}: ${e.time}`,
	startDate: "Ημερομηνία έναρξης",
	timeZoneName: "ζώνη ώρας",
	weekday: "καθημερινή",
	year: "έτος"
};
// node_modules/react-aria/dist/private/intl/datepicker/en-US.mjs
var Za = {};
Za = {
	era: "era",
	year: "year",
	month: "month",
	day: "day",
	hour: "hour",
	minute: "minute",
	second: "second",
	dayPeriod: "AM/PM",
	calendar: "Calendar",
	startDate: "Start Date",
	endDate: "End Date",
	weekday: "day of the week",
	timeZoneName: "time zone",
	selectedDateDescription: (e) => `Selected Date: ${e.date}`,
	selectedRangeDescription: (e) => `Selected Range: ${e.startDate} to ${e.endDate}`,
	selectedTimeDescription: (e) => `Selected Time: ${e.time}`
};
// node_modules/react-aria/dist/private/intl/datepicker/es-ES.mjs
var Qa = {};
Qa = {
	calendar: "Calendario",
	day: "día",
	dayPeriod: "a.\xA0m./p.\xA0m.",
	endDate: "Fecha final",
	era: "era",
	hour: "hora",
	minute: "minuto",
	month: "mes",
	second: "segundo",
	selectedDateDescription: (e) => `Fecha seleccionada: ${e.date}`,
	selectedRangeDescription: (e) => `Rango seleccionado: ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Hora seleccionada: ${e.time}`,
	startDate: "Fecha de inicio",
	timeZoneName: "zona horaria",
	weekday: "día de la semana",
	year: "año"
};
// node_modules/react-aria/dist/private/intl/datepicker/et-EE.mjs
var $a = {};
$a = {
	calendar: "Kalender",
	day: "päev",
	dayPeriod: "enne/pärast lõunat",
	endDate: "Lõppkuupäev",
	era: "ajastu",
	hour: "tund",
	minute: "minut",
	month: "kuu",
	second: "sekund",
	selectedDateDescription: (e) => `Valitud kuup\xe4ev: ${e.date}`,
	selectedRangeDescription: (e) => `Valitud vahemik: ${e.startDate} kuni ${e.endDate}`,
	selectedTimeDescription: (e) => `Valitud aeg: ${e.time}`,
	startDate: "Alguskuupäev",
	timeZoneName: "ajavöönd",
	weekday: "nädalapäev",
	year: "aasta"
};
// node_modules/react-aria/dist/private/intl/datepicker/fi-FI.mjs
var eo = {};
eo = {
	calendar: "Kalenteri",
	day: "päivä",
	dayPeriod: "vuorokaudenaika",
	endDate: "Päättymispäivä",
	era: "aikakausi",
	hour: "tunti",
	minute: "minuutti",
	month: "kuukausi",
	second: "sekunti",
	selectedDateDescription: (e) => `Valittu p\xe4iv\xe4m\xe4\xe4r\xe4: ${e.date}`,
	selectedRangeDescription: (e) => `Valittu aikav\xe4li: ${e.startDate} \u{2013} ${e.endDate}`,
	selectedTimeDescription: (e) => `Valittu aika: ${e.time}`,
	startDate: "Alkamispäivä",
	timeZoneName: "aikavyöhyke",
	weekday: "viikonpäivä",
	year: "vuosi"
};
// node_modules/react-aria/dist/private/intl/datepicker/fr-FR.mjs
var to = {};
to = {
	calendar: "Calendrier",
	day: "jour",
	dayPeriod: "cadran",
	endDate: "Date de fin",
	era: "ère",
	hour: "heure",
	minute: "minute",
	month: "mois",
	second: "seconde",
	selectedDateDescription: (e) => `Date s\xe9lectionn\xe9e\xa0: ${e.date}`,
	selectedRangeDescription: (e) => `Plage s\xe9lectionn\xe9e\xa0: ${e.startDate} au ${e.endDate}`,
	selectedTimeDescription: (e) => `Heure choisie\xa0: ${e.time}`,
	startDate: "Date de début",
	timeZoneName: "fuseau horaire",
	weekday: "jour de la semaine",
	year: "année"
};
// node_modules/react-aria/dist/private/intl/datepicker/he-IL.mjs
var no = {};
no = {
	calendar: "לוח שנה",
	day: "יום",
	dayPeriod: "לפנה״צ/אחה״צ",
	endDate: "תאריך סיום",
	era: "תקופה",
	hour: "שעה",
	minute: "דקה",
	month: "חודש",
	second: "שנייה",
	selectedDateDescription: (e) => `\u{5EA}\u{5D0}\u{5E8}\u{5D9}\u{5DA} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{5D8}\u{5D5}\u{5D5}\u{5D7} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.startDate} \u{5E2}\u{5D3} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{5D6}\u{5DE}\u{5DF} \u{5E0}\u{5D1}\u{5D7}\u{5E8}: ${e.time}`,
	startDate: "תאריך התחלה",
	timeZoneName: "אזור זמן",
	weekday: "יום בשבוע",
	year: "שנה"
};
// node_modules/react-aria/dist/private/intl/datepicker/hr-HR.mjs
var ro = {};
ro = {
	calendar: "Kalendar",
	day: "dan",
	dayPeriod: "AM/PM",
	endDate: "Datum završetka",
	era: "era",
	hour: "sat",
	minute: "minuta",
	month: "mjesec",
	second: "sekunda",
	selectedDateDescription: (e) => `Odabrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Odabrani raspon: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Odabrano vrijeme: ${e.time}`,
	startDate: "Datum početka",
	timeZoneName: "vremenska zona",
	weekday: "dan u tjednu",
	year: "godina"
};
// node_modules/react-aria/dist/private/intl/datepicker/hu-HU.mjs
var io = {};
io = {
	calendar: "Naptár",
	day: "nap",
	dayPeriod: "napszak",
	endDate: "Befejező dátum",
	era: "éra",
	hour: "óra",
	minute: "perc",
	month: "hónap",
	second: "másodperc",
	selectedDateDescription: (e) => `Kijel\xf6lt d\xe1tum: ${e.date}`,
	selectedRangeDescription: (e) => `Kijel\xf6lt tartom\xe1ny: ${e.startDate}\u{2013}${e.endDate}`,
	selectedTimeDescription: (e) => `Kijel\xf6lt id\u{151}: ${e.time}`,
	startDate: "Kezdő dátum",
	timeZoneName: "időzóna",
	weekday: "hét napja",
	year: "év"
};
// node_modules/react-aria/dist/private/intl/datepicker/it-IT.mjs
var ao = {};
ao = {
	calendar: "Calendario",
	day: "giorno",
	dayPeriod: "AM/PM",
	endDate: "Data finale",
	era: "era",
	hour: "ora",
	minute: "minuto",
	month: "mese",
	second: "secondo",
	selectedDateDescription: (e) => `Data selezionata: ${e.date}`,
	selectedRangeDescription: (e) => `Intervallo selezionato: da ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Ora selezionata: ${e.time}`,
	startDate: "Data iniziale",
	timeZoneName: "fuso orario",
	weekday: "giorno della settimana",
	year: "anno"
};
// node_modules/react-aria/dist/private/intl/datepicker/ja-JP.mjs
var oo = {};
oo = {
	calendar: "カレンダー",
	day: "日",
	dayPeriod: "午前/午後",
	endDate: "終了日",
	era: "時代",
	hour: "時",
	minute: "分",
	month: "月",
	second: "秒",
	selectedDateDescription: (e) => `\u{9078}\u{629E}\u{3057}\u{305F}\u{65E5}\u{4ED8} : ${e.date}`,
	selectedRangeDescription: (e) => `\u{9078}\u{629E}\u{7BC4}\u{56F2} : ${e.startDate} \u{304B}\u{3089} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{9078}\u{629E}\u{3057}\u{305F}\u{6642}\u{9593} : ${e.time}`,
	startDate: "開始日",
	timeZoneName: "タイムゾーン",
	weekday: "曜日",
	year: "年"
};
// node_modules/react-aria/dist/private/intl/datepicker/ko-KR.mjs
var so = {};
so = {
	calendar: "달력",
	day: "일",
	dayPeriod: "오전/오후",
	endDate: "종료일",
	era: "연호",
	hour: "시",
	minute: "분",
	month: "월",
	second: "초",
	selectedDateDescription: (e) => `\u{C120}\u{D0DD} \u{C77C}\u{C790}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{C120}\u{D0DD} \u{BC94}\u{C704}: ${e.startDate} ~ ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{C120}\u{D0DD} \u{C2DC}\u{AC04}: ${e.time}`,
	startDate: "시작일",
	timeZoneName: "시간대",
	weekday: "요일",
	year: "년"
};
// node_modules/react-aria/dist/private/intl/datepicker/lt-LT.mjs
var co = {};
co = {
	calendar: "Kalendorius",
	day: "diena",
	dayPeriod: "iki pietų / po pietų",
	endDate: "Pabaigos data",
	era: "era",
	hour: "valanda",
	minute: "minutė",
	month: "mėnuo",
	second: "sekundė",
	selectedDateDescription: (e) => `Pasirinkta data: ${e.date}`,
	selectedRangeDescription: (e) => `Pasirinktas intervalas: nuo ${e.startDate} iki ${e.endDate}`,
	selectedTimeDescription: (e) => `Pasirinktas laikas: ${e.time}`,
	startDate: "Pradžios data",
	timeZoneName: "laiko juosta",
	weekday: "savaitės diena",
	year: "metai"
};
// node_modules/react-aria/dist/private/intl/datepicker/lv-LV.mjs
var lo = {};
lo = {
	calendar: "Kalendārs",
	day: "diena",
	dayPeriod: "priekšpusdienā/pēcpusdienā",
	endDate: "Beigu datums",
	era: "ēra",
	hour: "stundas",
	minute: "minūtes",
	month: "mēnesis",
	second: "sekundes",
	selectedDateDescription: (e) => `Atlas\u{12B}tais datums: ${e.date}`,
	selectedRangeDescription: (e) => `Atlas\u{12B}tais diapazons: no ${e.startDate} l\u{12B}dz ${e.endDate}`,
	selectedTimeDescription: (e) => `Atlas\u{12B}tais laiks: ${e.time}`,
	startDate: "Sākuma datums",
	timeZoneName: "laika josla",
	weekday: "nedēļas diena",
	year: "gads"
};
// node_modules/react-aria/dist/private/intl/datepicker/nb-NO.mjs
var uo = {};
uo = {
	calendar: "Kalender",
	day: "dag",
	dayPeriod: "a.m./p.m.",
	endDate: "Sluttdato",
	era: "tidsalder",
	hour: "time",
	minute: "minutt",
	month: "måned",
	second: "sekund",
	selectedDateDescription: (e) => `Valgt dato: ${e.date}`,
	selectedRangeDescription: (e) => `Valgt omr\xe5de: ${e.startDate} til ${e.endDate}`,
	selectedTimeDescription: (e) => `Valgt tid: ${e.time}`,
	startDate: "Startdato",
	timeZoneName: "tidssone",
	weekday: "ukedag",
	year: "år"
};
// node_modules/react-aria/dist/private/intl/datepicker/nl-NL.mjs
var fo = {};
fo = {
	calendar: "Kalender",
	day: "dag",
	dayPeriod: "a.m./p.m.",
	endDate: "Einddatum",
	era: "tijdperk",
	hour: "uur",
	minute: "minuut",
	month: "maand",
	second: "seconde",
	selectedDateDescription: (e) => `Geselecteerde datum: ${e.date}`,
	selectedRangeDescription: (e) => `Geselecteerd bereik: ${e.startDate} tot ${e.endDate}`,
	selectedTimeDescription: (e) => `Geselecteerde tijd: ${e.time}`,
	startDate: "Startdatum",
	timeZoneName: "tijdzone",
	weekday: "dag van de week",
	year: "jaar"
};
// node_modules/react-aria/dist/private/intl/datepicker/pl-PL.mjs
var po = {};
po = {
	calendar: "Kalendarz",
	day: "dzień",
	dayPeriod: "rano / po południu / wieczorem",
	endDate: "Data końcowa",
	era: "era",
	hour: "godzina",
	minute: "minuta",
	month: "miesiąc",
	second: "sekunda",
	selectedDateDescription: (e) => `Wybrana data: ${e.date}`,
	selectedRangeDescription: (e) => `Wybrany zakres: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Wybrany czas: ${e.time}`,
	startDate: "Data początkowa",
	timeZoneName: "strefa czasowa",
	weekday: "dzień tygodnia",
	year: "rok"
};
// node_modules/react-aria/dist/private/intl/datepicker/pt-BR.mjs
var mo = {};
mo = {
	calendar: "Calendário",
	day: "dia",
	dayPeriod: "AM/PM",
	endDate: "Data final",
	era: "era",
	hour: "hora",
	minute: "minuto",
	month: "mês",
	second: "segundo",
	selectedDateDescription: (e) => `Data selecionada: ${e.date}`,
	selectedRangeDescription: (e) => `Intervalo selecionado: ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Hora selecionada: ${e.time}`,
	startDate: "Data inicial",
	timeZoneName: "fuso horário",
	weekday: "dia da semana",
	year: "ano"
};
// node_modules/react-aria/dist/private/intl/datepicker/pt-PT.mjs
var ho = {};
ho = {
	calendar: "Calendário",
	day: "dia",
	dayPeriod: "am/pm",
	endDate: "Data de Término",
	era: "era",
	hour: "hora",
	minute: "minuto",
	month: "mês",
	second: "segundo",
	selectedDateDescription: (e) => `Data selecionada: ${e.date}`,
	selectedRangeDescription: (e) => `Intervalo selecionado: ${e.startDate} a ${e.endDate}`,
	selectedTimeDescription: (e) => `Hora selecionada: ${e.time}`,
	startDate: "Data de Início",
	timeZoneName: "fuso horário",
	weekday: "dia da semana",
	year: "ano"
};
// node_modules/react-aria/dist/private/intl/datepicker/ro-RO.mjs
var go = {};
go = {
	calendar: "Calendar",
	day: "zi",
	dayPeriod: "a.m/p.m.",
	endDate: "Dată final",
	era: "eră",
	hour: "oră",
	minute: "minut",
	month: "lună",
	second: "secundă",
	selectedDateDescription: (e) => `Dat\u{103} selectat\u{103}: ${e.date}`,
	selectedRangeDescription: (e) => `Interval selectat: de la ${e.startDate} p\xe2n\u{103} la ${e.endDate}`,
	selectedTimeDescription: (e) => `Ora selectat\u{103}: ${e.time}`,
	startDate: "Dată început",
	timeZoneName: "fus orar",
	weekday: "ziua din săptămână",
	year: "an"
};
// node_modules/react-aria/dist/private/intl/datepicker/ru-RU.mjs
var _o = {};
_o = {
	calendar: "Календарь",
	day: "день",
	dayPeriod: "AM/PM",
	endDate: "Дата окончания",
	era: "эра",
	hour: "час",
	minute: "минута",
	month: "месяц",
	second: "секунда",
	selectedDateDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{430}\u{44F} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{44B}\u{439} \u{434}\u{438}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: \u{441} ${e.startDate} \u{43F}\u{43E} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{412}\u{44B}\u{431}\u{440}\u{430}\u{43D}\u{43D}\u{43E}\u{435} \u{432}\u{440}\u{435}\u{43C}\u{44F}: ${e.time}`,
	startDate: "Дата начала",
	timeZoneName: "часовой пояс",
	weekday: "день недели",
	year: "год"
};
// node_modules/react-aria/dist/private/intl/datepicker/sk-SK.mjs
var vo = {};
vo = {
	calendar: "Kalendár",
	day: "deň",
	dayPeriod: "AM/PM",
	endDate: "Dátum ukončenia",
	era: "letopočet",
	hour: "hodina",
	minute: "minúta",
	month: "mesiac",
	second: "sekunda",
	selectedDateDescription: (e) => `Vybrat\xfd d\xe1tum: ${e.date}`,
	selectedRangeDescription: (e) => `Vybrat\xfd rozsah: od ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Vybrat\xfd \u{10D}as: ${e.time}`,
	startDate: "Dátum začatia",
	timeZoneName: "časové pásmo",
	weekday: "deň týždňa",
	year: "rok"
};
// node_modules/react-aria/dist/private/intl/datepicker/sl-SI.mjs
var yo = {};
yo = {
	calendar: "Koledar",
	day: "dan",
	dayPeriod: "dop/pop",
	endDate: "Datum konca",
	era: "doba",
	hour: "ura",
	minute: "minuta",
	month: "mesec",
	second: "sekunda",
	selectedDateDescription: (e) => `Izbrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Izbrano obmo\u{10D}je: ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Izbrani \u{10D}as: ${e.time}`,
	startDate: "Datum začetka",
	timeZoneName: "časovni pas",
	weekday: "dan v tednu",
	year: "leto"
};
// node_modules/react-aria/dist/private/intl/datepicker/sr-SP.mjs
var bo = {};
bo = {
	calendar: "Kalendar",
	day: "дан",
	dayPeriod: "пре подне/по подне",
	endDate: "Datum završetka",
	era: "ера",
	hour: "сат",
	minute: "минут",
	month: "месец",
	second: "секунд",
	selectedDateDescription: (e) => `Izabrani datum: ${e.date}`,
	selectedRangeDescription: (e) => `Izabrani opseg: od ${e.startDate} do ${e.endDate}`,
	selectedTimeDescription: (e) => `Izabrano vreme: ${e.time}`,
	startDate: "Datum početka",
	timeZoneName: "временска зона",
	weekday: "дан у недељи",
	year: "година"
};
// node_modules/react-aria/dist/private/intl/datepicker/sv-SE.mjs
var xo = {};
xo = {
	calendar: "Kalender",
	day: "dag",
	dayPeriod: "fm/em",
	endDate: "Slutdatum",
	era: "era",
	hour: "timme",
	minute: "minut",
	month: "månad",
	second: "sekund",
	selectedDateDescription: (e) => `Valt datum: ${e.date}`,
	selectedRangeDescription: (e) => `Valt intervall: ${e.startDate} till ${e.endDate}`,
	selectedTimeDescription: (e) => `Vald tid: ${e.time}`,
	startDate: "Startdatum",
	timeZoneName: "tidszon",
	weekday: "veckodag",
	year: "år"
};
// node_modules/react-aria/dist/private/intl/datepicker/tr-TR.mjs
var So = {};
So = {
	calendar: "Takvim",
	day: "gün",
	dayPeriod: "ÖÖ/ÖS",
	endDate: "Bitiş Tarihi",
	era: "çağ",
	hour: "saat",
	minute: "dakika",
	month: "ay",
	second: "saniye",
	selectedDateDescription: (e) => `Se\xe7ilen Tarih: ${e.date}`,
	selectedRangeDescription: (e) => `Se\xe7ilen Aral\u{131}k: ${e.startDate} - ${e.endDate}`,
	selectedTimeDescription: (e) => `Se\xe7ilen Zaman: ${e.time}`,
	startDate: "Başlangıç Tarihi",
	timeZoneName: "saat dilimi",
	weekday: "haftanın günü",
	year: "yıl"
};
// node_modules/react-aria/dist/private/intl/datepicker/uk-UA.mjs
var Co = {};
Co = {
	calendar: "Календар",
	day: "день",
	dayPeriod: "дп/пп",
	endDate: "Дата завершення",
	era: "ера",
	hour: "година",
	minute: "хвилина",
	month: "місяць",
	second: "секунда",
	selectedDateDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{430} \u{434}\u{430}\u{442}\u{430}: ${e.date}`,
	selectedRangeDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{438}\u{439} \u{434}\u{456}\u{430}\u{43F}\u{430}\u{437}\u{43E}\u{43D}: ${e.startDate} \u{2014} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{412}\u{438}\u{431}\u{440}\u{430}\u{43D}\u{438}\u{439} \u{447}\u{430}\u{441}: ${e.time}`,
	startDate: "Дата початку",
	timeZoneName: "часовий пояс",
	weekday: "день тижня",
	year: "рік"
};
// node_modules/react-aria/dist/private/intl/datepicker/zh-CN.mjs
var wo = {};
wo = {
	calendar: "日历",
	day: "日",
	dayPeriod: "上午/下午",
	endDate: "结束日期",
	era: "纪元",
	hour: "小时",
	minute: "分钟",
	month: "月",
	second: "秒",
	selectedDateDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{65E5}\u{671F}\u{FF1A}${e.date}`,
	selectedRangeDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{8303}\u{56F4}\u{FF1A}${e.startDate} \u{81F3} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{9009}\u{5B9A}\u{7684}\u{65F6}\u{95F4}\u{FF1A}${e.time}`,
	startDate: "开始日期",
	timeZoneName: "时区",
	weekday: "工作日",
	year: "年"
};
// node_modules/react-aria/dist/private/intl/datepicker/zh-TW.mjs
var To = {};
To = {
	calendar: "日曆",
	day: "日",
	dayPeriod: "上午/下午",
	endDate: "結束日期",
	era: "纪元",
	hour: "小时",
	minute: "分钟",
	month: "月",
	second: "秒",
	selectedDateDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{65E5}\u{671F}\u{FF1A}${e.date}`,
	selectedRangeDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{7BC4}\u{570D}\u{FF1A}${e.startDate} \u{81F3} ${e.endDate}`,
	selectedTimeDescription: (e) => `\u{9078}\u{5B9A}\u{7684}\u{6642}\u{9593}\u{FF1A}${e.time}`,
	startDate: "開始日期",
	timeZoneName: "时区",
	weekday: "工作日",
	year: "年"
};
// node_modules/react-aria/dist/private/datepicker/intlStrings.mjs
var Eo = {};
Eo = {
	"ar-AE": Ga,
	"bg-BG": Ka,
	"cs-CZ": qa,
	"da-DK": Ja,
	"de-DE": Ya,
	"el-GR": Xa,
	"en-US": Za,
	"es-ES": Qa,
	"et-EE": $a,
	"fi-FI": eo,
	"fr-FR": to,
	"he-IL": no,
	"hr-HR": ro,
	"hu-HU": io,
	"it-IT": ao,
	"ja-JP": oo,
	"ko-KR": so,
	"lt-LT": co,
	"lv-LV": lo,
	"nb-NO": uo,
	"nl-NL": fo,
	"pl-PL": po,
	"pt-BR": mo,
	"pt-PT": ho,
	"ro-RO": go,
	"ru-RU": _o,
	"sk-SK": vo,
	"sl-SI": yo,
	"sr-SP": bo,
	"sv-SE": xo,
	"tr-TR": So,
	"uk-UA": Co,
	"zh-CN": wo,
	"zh-TW": To
};
// node_modules/react-aria/dist/private/datepicker/useDatePickerGroup.mjs
function Do(e, t, n) {
	let { direction: r } = m(), i = (0, Z.useMemo)(() => O(t), [t]), { keyboardProps: a } = ue({
		shortcuts: {
			"Alt+ArrowDown": () => {
				if ("setOpen" in e) e.setOpen(!0);
				else return !1;
			},
			"Alt+ArrowUp": () => {
				if ("setOpen" in e) e.setOpen(!0);
				else return !1;
			},
			ArrowLeft: (e) => {
				if (n) return !1;
				if (r === "rtl") {
					if (t.current) {
						let n = l(e), r = Oo(t.current, n.getBoundingClientRect().left, -1);
						if (r) {
							r.focus();
							return;
						}
					}
				} else {
					i.focusPrevious();
					return;
				}
				return !1;
			},
			ArrowRight: (e) => {
				if (n) return !1;
				if (r === "rtl") {
					if (t.current) {
						let n = l(e), r = Oo(t.current, n.getBoundingClientRect().left, 1);
						if (r) {
							r.focus();
							return;
						}
					}
				} else {
					i.focusNext();
					return;
				}
				return !1;
			}
		},
		allowRepeats: !0
	}), o = () => {
		if (!t.current) return;
		let e = window.event ? l(window.event) : null, n = D(t.current, { tabbable: !0 });
		if (e &&= (n.currentNode = e, n.previousNode()), !e) {
			let t;
			do
				t = n.lastChild(), t && (e = t);
			while (t);
		}
		for (; e?.hasAttribute("data-placeholder");) {
			let t = n.previousNode();
			if (t && t.hasAttribute("data-placeholder")) e = t;
			else break;
		}
		e && e.focus();
	}, { pressProps: s } = Ne({
		preventFocusOnPress: !0,
		allowTextSelectionOnPress: !0,
		onPressStart(e) {
			e.pointerType === "mouse" && o();
		},
		onPress(e) {
			(e.pointerType === "touch" || e.pointerType === "pen") && o();
		}
	});
	return Ce(s, a);
}
function Oo(e, t, n) {
	let r = D(e, { tabbable: !0 }), i = r.nextNode(), a = null, o = 1e400;
	for (; i;) {
		let e = i.getBoundingClientRect().left - t, s = Math.abs(e);
		Math.sign(e) === n && s < o && (a = i, o = s), i = r.nextNode();
	}
	return a;
}
// node_modules/react-aria/dist/private/datepicker/useDateField.mjs
function ko(e) {
	return e && e.__esModule ? e.default : e;
}
var Ao = /* @__PURE__ */ new WeakMap(), jo = "__reactAriaDateFieldRole", Mo = "__reactAriaDateFieldFocusManager";
function No(e, t, r) {
	let { isInvalid: a, validationErrors: o, validationDetails: s } = t.displayValidation, { labelProps: c, fieldProps: l, descriptionProps: u, errorMessageProps: d } = i({
		...e,
		labelElementType: "span",
		isInvalid: a,
		errorMessage: e.errorMessage || o
	}), f = (0, Z.useRef)(null), { focusWithinProps: m } = p({
		...e,
		onFocusWithin(n) {
			f.current = t.value, e.onFocus?.(n);
		},
		onBlurWithin: (n) => {
			t.confirmPlaceholder(), t.value !== f.current && t.commitValidation(), e.onBlur?.(n);
		},
		onFocusWithinChange: e.onFocusChange
	}), h = De(ko(Eo), "@react-aria/datepicker"), _ = t.maxGranularity === "hour" ? "selectedTimeDescription" : "selectedDateDescription", v = t.maxGranularity === "hour" ? "time" : "date", y = t.value ? h.format(_, { [v]: t.formatValue({ month: "long" }) }) : "", b = n(y), x = e.__reactAriaDateFieldRole === "presentation" ? l["aria-describedby"] : [b["aria-describedby"], l["aria-describedby"]].filter(Boolean).join(" ") || void 0, S = e[Mo], C = (0, Z.useMemo)(() => S || O(r), [S, r]), w = Do(t, r, e[jo] === "presentation");
	Ao.set(t, {
		ariaLabel: e["aria-label"],
		ariaLabelledBy: [c.id, e["aria-labelledby"]].filter(Boolean).join(" ") || void 0,
		ariaDescribedBy: x,
		focusManager: C
	});
	let T = (0, Z.useRef)(e.autoFocus), E;
	E = e.__reactAriaDateFieldRole === "presentation" ? { role: "presentation" } : Ce(l, {
		role: "group",
		"aria-disabled": e.isDisabled || void 0,
		"aria-describedby": x
	}), (0, Z.useEffect)(() => {
		T.current && C.focusFirst(), T.current = !1;
	}, [C]), g(e.inputRef, t.defaultValue, t.setValue), fe({
		...e,
		focus() {
			C.focusFirst();
		}
	}, t, e.inputRef);
	let D = {
		type: "hidden",
		name: e.name,
		form: e.form,
		value: t.value?.toString() || "",
		disabled: e.isDisabled
	};
	e.validationBehavior === "native" && (D.type = "text", D.hidden = !0, D.required = e.isRequired, D.onChange = () => {});
	let k = pe(e);
	return {
		labelProps: {
			...c,
			onClick: () => {
				C.focusFirst();
			}
		},
		fieldProps: Ce(k, E, w, m, {
			onKeyDown: e.onKeyDown,
			onKeyUp: e.onKeyUp,
			style: { unicodeBidi: "isolate" }
		}),
		inputProps: D,
		descriptionProps: u,
		errorMessageProps: d,
		isInvalid: a,
		validationErrors: o,
		validationDetails: s
	};
}
function Po(e, t, n) {
	let r = No(e, t, n);
	return r.inputProps.value = t.timeValue?.toString() || "", r;
}
// node_modules/react-aria/dist/private/datepicker/useDisplayNames.mjs
function Fo(e) {
	return e && e.__esModule ? e.default : e;
}
function Io() {
	let { locale: e } = m(), t = Ee(Fo(Eo), "@react-aria/datepicker");
	return (0, Z.useMemo)(() => {
		try {
			return new Intl.DisplayNames(e, { type: "dateTimeField" });
		} catch {
			return new Lo(e, t);
		}
	}, [e, t]);
}
var Lo = class {
	constructor(e, t) {
		this.locale = e, this.dictionary = t;
	}
	of(e) {
		return this.dictionary.getStringForLocale(e, this.locale);
	}
};
// node_modules/react-aria/dist/private/datepicker/useDateSegment.mjs
function Ro(e, t, n) {
	let r = (0, Z.useRef)(""), { locale: i, direction: a } = m(), o = Io(), { ariaLabel: l, ariaLabelledBy: u, ariaDescribedBy: p, focusManager: h } = Ao.get(t), g = e.isPlaceholder ? "" : e.text, y = (0, Z.useMemo)(() => t.dateFormatter.resolvedOptions(), [t.dateFormatter]), b = te({
		month: "long",
		timeZone: y.timeZone
	}), x = te({
		hour: "numeric",
		hour12: y.hour12,
		timeZone: y.timeZone
	});
	if (e.type === "month" && !e.isPlaceholder) {
		let e = b.format(t.dateValue);
		g = e === g ? e : `${g} \u{2013} ${e}`;
	} else e.type === "hour" && !e.isPlaceholder && (g = x.format(t.dateValue));
	let { spinButtonProps: S } = Ua({
		value: e.value ?? void 0,
		textValue: g,
		minValue: e.minValue,
		maxValue: e.maxValue,
		isDisabled: t.isDisabled,
		isReadOnly: t.isReadOnly || !e.isEditable,
		isRequired: t.isRequired,
		onIncrement: () => {
			r.current = "", t.increment(e.type);
		},
		onDecrement: () => {
			r.current = "", t.decrement(e.type);
		},
		onIncrementPage: () => {
			r.current = "", t.incrementPage(e.type);
		},
		onDecrementPage: () => {
			r.current = "", t.decrementPage(e.type);
		},
		onIncrementToMax: () => {
			r.current = "", t.incrementToMax(e.type);
		},
		onDecrementToMin: () => {
			r.current = "", t.decrementToMin(e.type);
		}
	}), C = (0, Z.useMemo)(() => new Xi(i, { maximumFractionDigits: 0 }), [i]), w = () => {
		if (e.text === e.placeholder && h.focusPrevious(), C.isValidPartialNumber(e.text) && !t.isReadOnly && !e.isPlaceholder) {
			let n = e.text.slice(0, -1), i = C.parse(n);
			n = i === 0 ? "" : n, n.length === 0 || i === 0 ? t.clearSegment(e.type) : t.setSegment(e.type, i), r.current = n;
		} else (e.type === "dayPeriod" || e.type === "era") && t.clearSegment(e.type);
	}, { keyboardProps: T } = ue({
		shortcuts: {
			Backspace: () => {
				w();
			},
			Delete: () => {
				w();
			},
			"Mod+a": () => {}
		},
		allowRepeats: !0
	}), { startsWith: D } = Wa({ sensitivity: "base" }), O = te({
		hour: "numeric",
		hour12: !0
	}), k = (0, Z.useMemo)(() => {
		let e = /* @__PURE__ */ new Date();
		return e.setHours(0), O.formatToParts(e).find((e) => e.type === "dayPeriod").value;
	}, [O]), A = (0, Z.useMemo)(() => {
		let e = /* @__PURE__ */ new Date();
		return e.setHours(12), O.formatToParts(e).find((e) => e.type === "dayPeriod").value;
	}, [O]), ne = te({
		year: "numeric",
		era: "narrow",
		timeZone: "UTC"
	}), re = (0, Z.useMemo)(() => {
		if (e.type !== "era") return [];
		let n = je(new d(1, 1, 1), t.calendar), r = t.calendar.getEras().map((e) => {
			let t = n.set({
				year: 1,
				month: 1,
				day: 1,
				era: e
			}).toDate("UTC");
			return {
				era: e,
				formatted: ne.formatToParts(t).find((e) => e.type === "era")?.value ?? e
			};
		}), i = zo(r.map((e) => e.formatted));
		if (i) for (let e of r) e.formatted = e.formatted.slice(i);
		return r;
	}, [
		ne,
		t.calendar,
		e.type
	]), j = (n) => {
		if (t.isDisabled || t.isReadOnly) return;
		let i = r.current + n;
		switch (e.type) {
			case "dayPeriod":
				if (D(k, n)) t.setSegment("dayPeriod", 0);
				else if (D(A, n)) t.setSegment("dayPeriod", 1);
				else break;
				h.focusNext();
				break;
			case "era": {
				let e = re.find((e) => D(e.formatted, n));
				e && (t.setSegment("era", e.era), h.focusNext());
				break;
			}
			case "day":
			case "hour":
			case "minute":
			case "second":
			case "month":
			case "year": {
				if (!C.isValidPartialNumber(i)) return;
				let a = C.parse(i), o = a;
				if (e.maxValue !== void 0 && a > e.maxValue && (o = C.parse(n)), isNaN(a)) return;
				t.setSegment(e.type, o), e.maxValue !== void 0 && (Number(a + "0") > e.maxValue || i.length >= String(e.maxValue).length) ? (r.current = "", h.focusNext()) : r.current = i;
				break;
			}
		}
	}, ie = () => {
		r.current = "", n.current && E(n.current, { containingElement: _(n.current) }), window.getSelection()?.collapse(n.current);
	}, ae = (0, Z.useRef)(typeof document < "u" ? document : null);
	ee(ae, "selectionchange", () => {
		let e = window.getSelection();
		e?.anchorNode && s(n.current, e?.anchorNode) && c() === n.current && e.collapse(n.current);
	});
	let oe = (0, Z.useRef)("");
	ee(n, "beforeinput", (r) => {
		if (n.current) switch (r.preventDefault(), r.inputType) {
			case "deleteContentBackward":
			case "deleteContentForward":
				C.isValidPartialNumber(e.text) && !t.isReadOnly && w();
				break;
			case "insertCompositionText":
				oe.current = n.current.textContent, n.current.textContent = n.current.textContent;
				break;
			default: r.data != null && j(r.data);
		}
	}), ee(n, "input", (e) => {
		let { inputType: t, data: r } = e;
		t === "insertCompositionText" && (n.current && (n.current.textContent = oe.current), r != null && (D(k, r) || D(A, r)) && j(r));
	}), we(() => {
		let e = n.current;
		return () => {
			c() === e && (h.focusPrevious() || h.focusNext());
		};
	}, [n, h]);
	let se = f() || e.type === "timeZoneName" ? {
		role: "textbox",
		"aria-valuemax": null,
		"aria-valuemin": null,
		"aria-valuetext": null,
		"aria-valuenow": null
	} : {};
	e !== (0, Z.useMemo)(() => t.segments.find((e) => e.isEditable), [t.segments]) && !t.isInvalid && (p = void 0);
	let ce = v(), le = !t.isDisabled && !t.isReadOnly && e.isEditable, de = e.type === "literal" ? "" : o.of(e.type), fe = Pe({
		"aria-label": `${de}${l ? `, ${l}` : ""}${u ? ", " : ""}`,
		"aria-labelledby": u
	});
	if (e.type === "literal") return { segmentProps: { "aria-hidden": !0 } };
	let pe = { caretColor: "transparent" };
	if (a === "rtl") {
		pe.unicodeBidi = "embed";
		let t = y[e.type];
		(t === "numeric" || t === "2-digit") && (pe.direction = "ltr");
	}
	return { segmentProps: Ce(S, fe, {
		id: ce,
		...se,
		...T,
		"aria-invalid": t.isInvalid ? "true" : void 0,
		"aria-describedby": p,
		"aria-readonly": t.isReadOnly || !e.isEditable ? "true" : void 0,
		"data-placeholder": e.isPlaceholder || void 0,
		contentEditable: le,
		suppressContentEditableWarning: le,
		spellCheck: le ? "false" : void 0,
		autoCorrect: le ? "off" : void 0,
		enterKeyHint: le ? "next" : void 0,
		inputMode: t.isDisabled || e.type === "dayPeriod" || e.type === "era" || !le ? void 0 : "numeric",
		tabIndex: t.isDisabled ? void 0 : 0,
		onFocus: ie,
		style: pe,
		onPointerDown(e) {
			e.stopPropagation();
		},
		onMouseDown(e) {
			e.stopPropagation();
		}
	}) };
}
function zo(e) {
	e.sort();
	let t = e[0], n = e[e.length - 1];
	for (let e = 0; e < t.length; e++) if (t[e] !== n[e]) return e;
	return 0;
}
// node_modules/react-stately/dist/private/intl/datepicker/ar-AE.mjs
var Bo = {};
Bo = {
	rangeOverflow: (e) => `\u{64A}\u{62C}\u{628} \u{623}\u{646} \u{62A}\u{643}\u{648}\u{646} \u{627}\u{644}\u{642}\u{64A}\u{645}\u{629} ${e.maxValue} \u{623}\u{648} \u{642}\u{628}\u{644} \u{630}\u{644}\u{643}.`,
	rangeReversed: "تاريخ البدء يجب أن يكون قبل تاريخ الانتهاء.",
	rangeUnderflow: (e) => `\u{64A}\u{62C}\u{628} \u{623}\u{646} \u{62A}\u{643}\u{648}\u{646} \u{627}\u{644}\u{642}\u{64A}\u{645}\u{629} ${e.minValue} \u{623}\u{648} \u{628}\u{639}\u{62F} \u{630}\u{644}\u{643}.`,
	unavailableDate: "البيانات المحددة غير متاحة."
};
// node_modules/react-stately/dist/private/intl/datepicker/bg-BG.mjs
var Vo = {};
Vo = {
	rangeOverflow: (e) => `\u{421}\u{442}\u{43E}\u{439}\u{43D}\u{43E}\u{441}\u{442}\u{442}\u{430} \u{442}\u{440}\u{44F}\u{431}\u{432}\u{430} \u{434}\u{430} \u{435} ${e.maxValue} \u{438}\u{43B}\u{438} \u{43F}\u{43E}-\u{440}\u{430}\u{43D}\u{43D}\u{430}.`,
	rangeReversed: "Началната дата трябва да е преди крайната.",
	rangeUnderflow: (e) => `\u{421}\u{442}\u{43E}\u{439}\u{43D}\u{43E}\u{441}\u{442}\u{442}\u{430} \u{442}\u{440}\u{44F}\u{431}\u{432}\u{430} \u{434}\u{430} \u{435} ${e.minValue} \u{438}\u{43B}\u{438} \u{43F}\u{43E}-\u{43A}\u{44A}\u{441}\u{43D}\u{43E}.`,
	unavailableDate: "Избраната дата не е налична."
};
// node_modules/react-stately/dist/private/intl/datepicker/cs-CZ.mjs
var Ho = {};
Ho = {
	rangeOverflow: (e) => `Hodnota mus\xed b\xfdt ${e.maxValue} nebo d\u{159}\xedv\u{11B}j\u{161}\xed.`,
	rangeReversed: "Datum zahájení musí předcházet datu ukončení.",
	rangeUnderflow: (e) => `Hodnota mus\xed b\xfdt ${e.minValue} nebo pozd\u{11B}j\u{161}\xed.`,
	unavailableDate: "Vybrané datum není k dispozici."
};
// node_modules/react-stately/dist/private/intl/datepicker/da-DK.mjs
var Uo = {};
Uo = {
	rangeOverflow: (e) => `V\xe6rdien skal v\xe6re ${e.maxValue} eller tidligere.`,
	rangeReversed: "Startdatoen skal være før slutdatoen.",
	rangeUnderflow: (e) => `V\xe6rdien skal v\xe6re ${e.minValue} eller nyere.`,
	unavailableDate: "Den valgte dato er ikke tilgængelig."
};
// node_modules/react-stately/dist/private/intl/datepicker/de-DE.mjs
var Wo = {};
Wo = {
	rangeOverflow: (e) => `Der Wert muss ${e.maxValue} oder fr\xfcher sein.`,
	rangeReversed: "Das Startdatum muss vor dem Enddatum liegen.",
	rangeUnderflow: (e) => `Der Wert muss ${e.minValue} oder sp\xe4ter sein.`,
	unavailableDate: "Das ausgewählte Datum ist nicht verfügbar."
};
// node_modules/react-stately/dist/private/intl/datepicker/el-GR.mjs
var Go = {};
Go = {
	rangeOverflow: (e) => `\u{397} \u{3C4}\u{3B9}\u{3BC}\u{3AE} \u{3C0}\u{3C1}\u{3AD}\u{3C0}\u{3B5}\u{3B9} \u{3BD}\u{3B1} \u{3B5}\u{3AF}\u{3BD}\u{3B1}\u{3B9} ${e.maxValue} \u{3AE} \u{3C0}\u{3B1}\u{3BB}\u{3B1}\u{3B9}\u{3CC}\u{3C4}\u{3B5}\u{3C1}\u{3B7}.`,
	rangeReversed: "Η ημερομηνία έναρξης πρέπει να είναι πριν από την ημερομηνία λήξης.",
	rangeUnderflow: (e) => `\u{397} \u{3C4}\u{3B9}\u{3BC}\u{3AE} \u{3C0}\u{3C1}\u{3AD}\u{3C0}\u{3B5}\u{3B9} \u{3BD}\u{3B1} \u{3B5}\u{3AF}\u{3BD}\u{3B1}\u{3B9} ${e.minValue} \u{3AE} \u{3BC}\u{3B5}\u{3C4}\u{3B1}\u{3B3}\u{3B5}\u{3BD}\u{3AD}\u{3C3}\u{3C4}\u{3B5}\u{3C1}\u{3B7}.`,
	unavailableDate: "Η επιλεγμένη ημερομηνία δεν είναι διαθέσιμη."
};
// node_modules/react-stately/dist/private/intl/datepicker/en-US.mjs
var Ko = {};
Ko = {
	rangeUnderflow: (e) => `Value must be ${e.minValue} or later.`,
	rangeOverflow: (e) => `Value must be ${e.maxValue} or earlier.`,
	rangeReversed: "Start date must be before end date.",
	unavailableDate: "Selected date unavailable."
};
// node_modules/react-stately/dist/private/intl/datepicker/es-ES.mjs
var qo = {};
qo = {
	rangeOverflow: (e) => `El valor debe ser ${e.maxValue} o anterior.`,
	rangeReversed: "La fecha de inicio debe ser anterior a la fecha de finalización.",
	rangeUnderflow: (e) => `El valor debe ser ${e.minValue} o posterior.`,
	unavailableDate: "Fecha seleccionada no disponible."
};
// node_modules/react-stately/dist/private/intl/datepicker/et-EE.mjs
var Jo = {};
Jo = {
	rangeOverflow: (e) => `V\xe4\xe4rtus peab olema ${e.maxValue} v\xf5i varasem.`,
	rangeReversed: "Alguskuupäev peab olema enne lõppkuupäeva.",
	rangeUnderflow: (e) => `V\xe4\xe4rtus peab olema ${e.minValue} v\xf5i hilisem.`,
	unavailableDate: "Valitud kuupäev pole saadaval."
};
// node_modules/react-stately/dist/private/intl/datepicker/fi-FI.mjs
var Yo = {};
Yo = {
	rangeOverflow: (e) => `Arvon on oltava ${e.maxValue} tai sit\xe4 aikaisempi.`,
	rangeReversed: "Aloituspäivän on oltava ennen lopetuspäivää.",
	rangeUnderflow: (e) => `Arvon on oltava ${e.minValue} tai sit\xe4 my\xf6h\xe4isempi.`,
	unavailableDate: "Valittu päivämäärä ei ole käytettävissä."
};
// node_modules/react-stately/dist/private/intl/datepicker/fr-FR.mjs
var Xo = {};
Xo = {
	rangeOverflow: (e) => `La valeur doit \xeatre ${e.maxValue} ou ant\xe9rieure.`,
	rangeReversed: "La date de début doit être antérieure à la date de fin.",
	rangeUnderflow: (e) => `La valeur doit \xeatre ${e.minValue} ou ult\xe9rieure.`,
	unavailableDate: "La date sélectionnée n’est pas disponible."
};
// node_modules/react-stately/dist/private/intl/datepicker/he-IL.mjs
var Zo = {};
Zo = {
	rangeOverflow: (e) => `\u{5D4}\u{5E2}\u{5E8}\u{5DA} \u{5D7}\u{5D9}\u{5D9}\u{5D1} \u{5DC}\u{5D4}\u{5D9}\u{5D5}\u{5EA} ${e.maxValue} \u{5D0}\u{5D5} \u{5DE}\u{5D5}\u{5E7}\u{5D3}\u{5DD} \u{5D9}\u{5D5}\u{5EA}\u{5E8}.`,
	rangeReversed: "תאריך ההתחלה חייב להיות לפני תאריך הסיום.",
	rangeUnderflow: (e) => `\u{5D4}\u{5E2}\u{5E8}\u{5DA} \u{5D7}\u{5D9}\u{5D9}\u{5D1} \u{5DC}\u{5D4}\u{5D9}\u{5D5}\u{5EA} ${e.minValue} \u{5D0}\u{5D5} \u{5DE}\u{5D0}\u{5D5}\u{5D7}\u{5E8} \u{5D9}\u{5D5}\u{5EA}\u{5E8}.`,
	unavailableDate: "התאריך הנבחר אינו זמין."
};
// node_modules/react-stately/dist/private/intl/datepicker/hr-HR.mjs
var Qo = {};
Qo = {
	rangeOverflow: (e) => `Vrijednost mora biti ${e.maxValue} ili ranije.`,
	rangeReversed: "Datum početka mora biti prije datuma završetka.",
	rangeUnderflow: (e) => `Vrijednost mora biti ${e.minValue} ili kasnije.`,
	unavailableDate: "Odabrani datum nije dostupan."
};
// node_modules/react-stately/dist/private/intl/datepicker/hu-HU.mjs
var $o = {};
$o = {
	rangeOverflow: (e) => `Az \xe9rt\xe9knek ${e.maxValue} vagy kor\xe1bbinak kell lennie.`,
	rangeReversed: "A kezdő dátumnak a befejező dátumnál korábbinak kell lennie.",
	rangeUnderflow: (e) => `Az \xe9rt\xe9knek ${e.minValue} vagy k\xe9s\u{151}bbinek kell lennie.`,
	unavailableDate: "A kiválasztott dátum nem érhető el."
};
// node_modules/react-stately/dist/private/intl/datepicker/it-IT.mjs
var es = {};
es = {
	rangeOverflow: (e) => `Il valore deve essere ${e.maxValue} o precedente.`,
	rangeReversed: "La data di inizio deve essere antecedente alla data di fine.",
	rangeUnderflow: (e) => `Il valore deve essere ${e.minValue} o successivo.`,
	unavailableDate: "Data selezionata non disponibile."
};
// node_modules/react-stately/dist/private/intl/datepicker/ja-JP.mjs
var ts = {};
ts = {
	rangeOverflow: (e) => `\u{5024}\u{306F} ${e.maxValue} \u{4EE5}\u{4E0B}\u{306B}\u{3059}\u{308B}\u{5FC5}\u{8981}\u{304C}\u{3042}\u{308A}\u{307E}\u{3059}\u{3002}`,
	rangeReversed: "開始日は終了日より前にする必要があります。",
	rangeUnderflow: (e) => `\u{5024}\u{306F} ${e.minValue} \u{4EE5}\u{4E0A}\u{306B}\u{3059}\u{308B}\u{5FC5}\u{8981}\u{304C}\u{3042}\u{308A}\u{307E}\u{3059}\u{3002}`,
	unavailableDate: "選択した日付は使用できません。"
};
// node_modules/react-stately/dist/private/intl/datepicker/ko-KR.mjs
var ns = {};
ns = {
	rangeOverflow: (e) => `\u{AC12}\u{C740} ${e.maxValue} \u{C774}\u{C804}\u{C774}\u{C5B4}\u{C57C} \u{D569}\u{B2C8}\u{B2E4}.`,
	rangeReversed: "시작일은 종료일 이전이어야 합니다.",
	rangeUnderflow: (e) => `\u{AC12}\u{C740} ${e.minValue} \u{C774}\u{D6C4}\u{C5EC}\u{C57C} \u{D569}\u{B2C8}\u{B2E4}.`,
	unavailableDate: "선택한 날짜를 사용할 수 없습니다."
};
// node_modules/react-stately/dist/private/intl/datepicker/lt-LT.mjs
var rs = {};
rs = {
	rangeOverflow: (e) => `Reik\u{161}m\u{117} turi b\u{16B}ti ${e.maxValue} arba ankstesn\u{117}.`,
	rangeReversed: "Pradžios data turi būti ankstesnė nei pabaigos data.",
	rangeUnderflow: (e) => `Reik\u{161}m\u{117} turi b\u{16B}ti ${e.minValue} arba naujesn\u{117}.`,
	unavailableDate: "Pasirinkta data nepasiekiama."
};
// node_modules/react-stately/dist/private/intl/datepicker/lv-LV.mjs
var is = {};
is = {
	rangeOverflow: (e) => `V\u{113}rt\u{12B}bai ir j\u{101}b\u{16B}t ${e.maxValue} vai agr\u{101}kai.`,
	rangeReversed: "Sākuma datumam ir jābūt pirms beigu datuma.",
	rangeUnderflow: (e) => `V\u{113}rt\u{12B}bai ir j\u{101}b\u{16B}t ${e.minValue} vai v\u{113}l\u{101}kai.`,
	unavailableDate: "Atlasītais datums nav pieejams."
};
// node_modules/react-stately/dist/private/intl/datepicker/nb-NO.mjs
var as = {};
as = {
	rangeOverflow: (e) => `Verdien m\xe5 v\xe6re ${e.maxValue} eller tidligere.`,
	rangeReversed: "Startdatoen må være før sluttdatoen.",
	rangeUnderflow: (e) => `Verdien m\xe5 v\xe6re ${e.minValue} eller senere.`,
	unavailableDate: "Valgt dato utilgjengelig."
};
// node_modules/react-stately/dist/private/intl/datepicker/nl-NL.mjs
var os = {};
os = {
	rangeOverflow: (e) => `Waarde moet ${e.maxValue} of eerder zijn.`,
	rangeReversed: "De startdatum moet voor de einddatum liggen.",
	rangeUnderflow: (e) => `Waarde moet ${e.minValue} of later zijn.`,
	unavailableDate: "Geselecteerde datum niet beschikbaar."
};
// node_modules/react-stately/dist/private/intl/datepicker/pl-PL.mjs
var ss = {};
ss = {
	rangeOverflow: (e) => `Warto\u{15B}\u{107} musi mie\u{107} warto\u{15B}\u{107} ${e.maxValue} lub wcze\u{15B}niejsz\u{105}.`,
	rangeReversed: "Data rozpoczęcia musi być wcześniejsza niż data zakończenia.",
	rangeUnderflow: (e) => `Warto\u{15B}\u{107} musi mie\u{107} warto\u{15B}\u{107} ${e.minValue} lub p\xf3\u{17A}niejsz\u{105}.`,
	unavailableDate: "Wybrana data jest niedostępna."
};
// node_modules/react-stately/dist/private/intl/datepicker/pt-BR.mjs
var cs = {};
cs = {
	rangeOverflow: (e) => `O valor deve ser ${e.maxValue} ou anterior.`,
	rangeReversed: "A data inicial deve ser anterior à data final.",
	rangeUnderflow: (e) => `O valor deve ser ${e.minValue} ou posterior.`,
	unavailableDate: "Data selecionada indisponível."
};
// node_modules/react-stately/dist/private/intl/datepicker/pt-PT.mjs
var ls = {};
ls = {
	rangeOverflow: (e) => `O valor tem de ser ${e.maxValue} ou anterior.`,
	rangeReversed: "A data de início deve ser anterior à data de fim.",
	rangeUnderflow: (e) => `O valor tem de ser ${e.minValue} ou posterior.`,
	unavailableDate: "Data selecionada indisponível."
};
// node_modules/react-stately/dist/private/intl/datepicker/ro-RO.mjs
var us = {};
us = {
	rangeOverflow: (e) => `Valoarea trebuie s\u{103} fie ${e.maxValue} sau anterioar\u{103}.`,
	rangeReversed: "Data de început trebuie să fie anterioară datei de sfârșit.",
	rangeUnderflow: (e) => `Valoarea trebuie s\u{103} fie ${e.minValue} sau ulterioar\u{103}.`,
	unavailableDate: "Data selectată nu este disponibilă."
};
// node_modules/react-stately/dist/private/intl/datepicker/ru-RU.mjs
var ds = {};
ds = {
	rangeOverflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{438}\u{435} \u{434}\u{43E}\u{43B}\u{436}\u{43D}\u{43E} \u{431}\u{44B}\u{442}\u{44C} \u{43D}\u{435} \u{43F}\u{43E}\u{437}\u{436}\u{435} ${e.maxValue}.`,
	rangeReversed: "Дата начала должна предшествовать дате окончания.",
	rangeUnderflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{438}\u{435} \u{434}\u{43E}\u{43B}\u{436}\u{43D}\u{43E} \u{431}\u{44B}\u{442}\u{44C} \u{43D}\u{435} \u{440}\u{430}\u{43D}\u{44C}\u{448}\u{435} ${e.minValue}.`,
	unavailableDate: "Выбранная дата недоступна."
};
// node_modules/react-stately/dist/private/intl/datepicker/sk-SK.mjs
var fs = {};
fs = {
	rangeOverflow: (e) => `Hodnota mus\xed by\u{165} ${e.maxValue} alebo skor\u{161}ia.`,
	rangeReversed: "Dátum začiatku musí byť skorší ako dátum konca.",
	rangeUnderflow: (e) => `Hodnota mus\xed by\u{165} ${e.minValue} alebo neskor\u{161}ia.`,
	unavailableDate: "Vybratý dátum je nedostupný."
};
// node_modules/react-stately/dist/private/intl/datepicker/sl-SI.mjs
var ps = {};
ps = {
	rangeOverflow: (e) => `Vrednost mora biti ${e.maxValue} ali starej\u{161}a.`,
	rangeReversed: "Začetni datum mora biti pred končnim datumom.",
	rangeUnderflow: (e) => `Vrednost mora biti ${e.minValue} ali novej\u{161}a.`,
	unavailableDate: "Izbrani datum ni na voljo."
};
// node_modules/react-stately/dist/private/intl/datepicker/sr-SP.mjs
var ms = {};
ms = {
	rangeOverflow: (e) => `Vrednost mora da bude ${e.maxValue} ili starija.`,
	rangeReversed: "Datum početka mora biti pre datuma završetka.",
	rangeUnderflow: (e) => `Vrednost mora da bude ${e.minValue} ili novija.`,
	unavailableDate: "Izabrani datum nije dostupan."
};
// node_modules/react-stately/dist/private/intl/datepicker/sv-SE.mjs
var hs = {};
hs = {
	rangeOverflow: (e) => `V\xe4rdet m\xe5ste vara ${e.maxValue} eller tidigare.`,
	rangeReversed: "Startdatumet måste vara före slutdatumet.",
	rangeUnderflow: (e) => `V\xe4rdet m\xe5ste vara ${e.minValue} eller senare.`,
	unavailableDate: "Det valda datumet är inte tillgängligt."
};
// node_modules/react-stately/dist/private/intl/datepicker/tr-TR.mjs
var gs = {};
gs = {
	rangeOverflow: (e) => `De\u{11F}er, ${e.maxValue} veya \xf6ncesi olmal\u{131}d\u{131}r.`,
	rangeReversed: "Başlangıç tarihi bitiş tarihinden önce olmalıdır.",
	rangeUnderflow: (e) => `De\u{11F}er, ${e.minValue} veya sonras\u{131} olmal\u{131}d\u{131}r.`,
	unavailableDate: "Seçilen tarih kullanılamıyor."
};
// node_modules/react-stately/dist/private/intl/datepicker/uk-UA.mjs
var _s = {};
_s = {
	rangeOverflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{43D}\u{44F} \u{43C}\u{430}\u{454} \u{431}\u{443}\u{442}\u{438} \u{43D}\u{435} \u{43F}\u{456}\u{437}\u{43D}\u{456}\u{448}\u{435} ${e.maxValue}.`,
	rangeReversed: "Дата початку має передувати даті завершення.",
	rangeUnderflow: (e) => `\u{417}\u{43D}\u{430}\u{447}\u{435}\u{43D}\u{43D}\u{44F} \u{43C}\u{430}\u{454} \u{431}\u{443}\u{442}\u{438} \u{43D}\u{435} \u{440}\u{430}\u{43D}\u{456}\u{448}\u{435} ${e.minValue}.`,
	unavailableDate: "Вибрана дата недоступна."
};
// node_modules/react-stately/dist/private/intl/datepicker/zh-CN.mjs
var vs = {};
vs = {
	rangeOverflow: (e) => `\u{503C}\u{5FC5}\u{987B}\u{662F} ${e.maxValue} \u{6216}\u{66F4}\u{65E9}\u{65E5}\u{671F}\u{3002}`,
	rangeReversed: "开始日期必须早于结束日期。",
	rangeUnderflow: (e) => `\u{503C}\u{5FC5}\u{987B}\u{662F} ${e.minValue} \u{6216}\u{66F4}\u{665A}\u{65E5}\u{671F}\u{3002}`,
	unavailableDate: "所选日期不可用。"
};
// node_modules/react-stately/dist/private/intl/datepicker/zh-TW.mjs
var ys = {};
ys = {
	rangeOverflow: (e) => `\u{503C}\u{5FC5}\u{9808}\u{662F} ${e.maxValue} \u{6216}\u{66F4}\u{65E9}\u{3002}`,
	rangeReversed: "開始日期必須在結束日期之前。",
	rangeUnderflow: (e) => `\u{503C}\u{5FC5}\u{9808}\u{662F} ${e.minValue} \u{6216}\u{66F4}\u{665A}\u{3002}`,
	unavailableDate: "所選日期無法使用。"
};
// node_modules/react-stately/dist/private/datepicker/intlStrings.mjs
var bs = {};
bs = {
	"ar-AE": Bo,
	"bg-BG": Vo,
	"cs-CZ": Ho,
	"da-DK": Uo,
	"de-DE": Wo,
	"el-GR": Go,
	"en-US": Ko,
	"es-ES": qo,
	"et-EE": Jo,
	"fi-FI": Yo,
	"fr-FR": Xo,
	"he-IL": Zo,
	"hr-HR": Qo,
	"hu-HU": $o,
	"it-IT": es,
	"ja-JP": ts,
	"ko-KR": ns,
	"lt-LT": rs,
	"lv-LV": is,
	"nb-NO": as,
	"nl-NL": os,
	"pl-PL": ss,
	"pt-BR": cs,
	"pt-PT": ls,
	"ro-RO": us,
	"ru-RU": ds,
	"sk-SK": fs,
	"sl-SI": ps,
	"sr-SP": ms,
	"sv-SE": hs,
	"tr-TR": gs,
	"uk-UA": _s,
	"zh-CN": vs,
	"zh-TW": ys
};
// node_modules/react-stately/dist/private/datepicker/utils.mjs
function xs(e) {
	return e && e.__esModule ? e.default : e;
}
var Ss = new _e(xs(bs));
function Cs() {
	let e = typeof navigator < "u" && (navigator.language || navigator.userLanguage) || "en-US";
	try {
		Intl.DateTimeFormat.supportedLocalesOf([e]);
	} catch {
		e = "en-US";
	}
	return e;
}
function ws(e, t, n, i, a) {
	let o = e != null && n != null && e.compare(n) > 0, s = e != null && t != null && e.compare(t) < 0, c = e != null && i?.(e) || !1, l = o || s || c, u = [];
	if (l) {
		let e = Cs(), i = _e.getGlobalDictionaryForPackage("@react-stately/datepicker") || Ss, l = new Se(e, i), d = new r(e, Ds({}, a)), f = d.resolvedOptions().timeZone;
		s && t != null && u.push(l.format("rangeUnderflow", { minValue: d.format(t.toDate(f)) })), o && n != null && u.push(l.format("rangeOverflow", { maxValue: d.format(n.toDate(f)) })), c && u.push(l.format("unavailableDate"));
	}
	return {
		isInvalid: l,
		validationErrors: u,
		validationDetails: {
			badInput: c,
			customError: !1,
			patternMismatch: !1,
			rangeOverflow: o,
			rangeUnderflow: s,
			stepMismatch: !1,
			tooLong: !1,
			tooShort: !1,
			typeMismatch: !1,
			valueMissing: !1,
			valid: !l
		}
	};
}
var Ts = {
	year: "numeric",
	month: "numeric",
	day: "numeric",
	hour: "numeric",
	minute: "2-digit",
	second: "2-digit"
}, Es = {
	year: "numeric",
	month: "2-digit",
	day: "2-digit",
	hour: "2-digit",
	minute: "2-digit",
	second: "2-digit"
};
function Ds(e, t) {
	e = {
		...t.shouldForceLeadingZeros ? Es : Ts,
		...e
	};
	let n = t.granularity || "minute", r = Object.keys(e), i = r.indexOf(t.maxGranularity ?? "year");
	i < 0 && (i = 0);
	let a = r.indexOf(n);
	if (a < 0 && (a = 2), i > a) throw Error("maxGranularity must be greater than granularity");
	let o = r.slice(i, a + 1).reduce((t, n) => (t[n] = e[n], t), {});
	return t.hourCycle != null && (o.hour12 = t.hourCycle === 12), o.timeZone = t.timeZone || "UTC", (n === "hour" || n === "minute" || n === "second") && t.timeZone && !t.hideTimeZone && (o.timeZoneName = "short"), t.showEra && i === 0 && (o.era = "short"), o;
}
function Os(e, t) {
	if (e === null) return null;
	if (e) return je(e, t);
}
function ks(e, t, n, r) {
	if (e) return Os(e, n);
	let i = je(ve(r ?? ye()).set({
		hour: 0,
		minute: 0,
		second: 0,
		millisecond: 0
	}), n);
	return t === "year" || t === "month" || t === "day" ? ke(i) : r ? i : Ae(i);
}
function As(e, t) {
	let n = e && "timeZone" in e ? e.timeZone : void 0, r = e && "minute" in e ? "minute" : "day";
	if (e && t && !(t in e)) throw Error("Invalid granularity " + t + " for value " + e.toString());
	let [i, a] = (0, Z.useState)([r, n]);
	e && (i[0] !== r || i[1] !== n) && a([r, n]), t ||= e ? r : i[0];
	let o = e ? n : i[1];
	return [t, o];
}
// node_modules/react-stately/dist/private/datepicker/placeholders.mjs
var js = new _e({
	ach: {
		year: "mwaka",
		month: "dwe",
		day: "nino"
	},
	af: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	am: {
		year: "ዓዓዓዓ",
		month: "ሚሜ",
		day: "ቀቀ"
	},
	an: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	ar: {
		year: "سنة",
		month: "شهر",
		day: "يوم"
	},
	ast: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	az: {
		year: "iiii",
		month: "aa",
		day: "gg"
	},
	be: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	bg: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	bn: {
		year: "yyyy",
		month: "মিমি",
		day: "dd"
	},
	br: {
		year: "bbbb",
		month: "mm",
		day: "dd"
	},
	bs: {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	ca: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	cak: {
		year: "jjjj",
		month: "ii",
		day: "q'q'"
	},
	ckb: {
		year: "ساڵ",
		month: "مانگ",
		day: "ڕۆژ"
	},
	cs: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	cy: {
		year: "bbbb",
		month: "mm",
		day: "dd"
	},
	da: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	de: {
		year: "jjjj",
		month: "mm",
		day: "tt"
	},
	dsb: {
		year: "llll",
		month: "mm",
		day: "źź"
	},
	el: {
		year: "εεεε",
		month: "μμ",
		day: "ηη"
	},
	en: {
		year: "yyyy",
		month: "mm",
		day: "dd"
	},
	eo: {
		year: "jjjj",
		month: "mm",
		day: "tt"
	},
	es: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	et: {
		year: "aaaa",
		month: "kk",
		day: "pp"
	},
	eu: {
		year: "uuuu",
		month: "hh",
		day: "ee"
	},
	fa: {
		year: "سال",
		month: "ماه",
		day: "روز"
	},
	ff: {
		year: "hhhh",
		month: "ll",
		day: "ññ"
	},
	fi: {
		year: "vvvv",
		month: "kk",
		day: "pp"
	},
	fr: {
		year: "aaaa",
		month: "mm",
		day: "jj"
	},
	fy: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	ga: {
		year: "bbbb",
		month: "mm",
		day: "ll"
	},
	gd: {
		year: "bbbb",
		month: "mm",
		day: "ll"
	},
	gl: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	he: {
		year: "שנה",
		month: "חודש",
		day: "יום"
	},
	hr: {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	hsb: {
		year: "llll",
		month: "mm",
		day: "dd"
	},
	hu: {
		year: "éééé",
		month: "hh",
		day: "nn"
	},
	ia: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	id: {
		year: "tttt",
		month: "bb",
		day: "hh"
	},
	is: {
		year: "áááá",
		month: "mm",
		day: "dd"
	},
	it: {
		year: "aaaa",
		month: "mm",
		day: "gg"
	},
	ja: {
		year: "年",
		month: "月",
		day: "日"
	},
	ka: {
		year: "წწწწ",
		month: "თთ",
		day: "რრ"
	},
	kk: {
		year: "жжжж",
		month: "аа",
		day: "кк"
	},
	kn: {
		year: "ವವವವ",
		month: "ಮಿಮೀ",
		day: "ದಿದಿ"
	},
	ko: {
		year: "연도",
		month: "월",
		day: "일"
	},
	lb: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	lo: {
		year: "ປປປປ",
		month: "ດດ",
		day: "ວວ"
	},
	lt: {
		year: "mmmm",
		month: "mm",
		day: "dd"
	},
	lv: {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	meh: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	ml: {
		year: "വർഷം",
		month: "മാസം",
		day: "തീയതി"
	},
	ms: {
		year: "tttt",
		month: "mm",
		day: "hh"
	},
	nb: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	nl: {
		year: "jjjj",
		month: "mm",
		day: "dd"
	},
	nn: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	no: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	oc: {
		year: "aaaa",
		month: "mm",
		day: "jj"
	},
	pl: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	pt: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	rm: {
		year: "oooo",
		month: "mm",
		day: "dd"
	},
	ro: {
		year: "aaaa",
		month: "ll",
		day: "zz"
	},
	ru: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	sc: {
		year: "aaaa",
		month: "mm",
		day: "dd"
	},
	scn: {
		year: "aaaa",
		month: "mm",
		day: "jj"
	},
	sk: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	sl: {
		year: "llll",
		month: "mm",
		day: "dd"
	},
	sr: {
		year: "гггг",
		month: "мм",
		day: "дд"
	},
	"sr-Latn": {
		year: "gggg",
		month: "mm",
		day: "dd"
	},
	sv: {
		year: "åååå",
		month: "mm",
		day: "dd"
	},
	szl: {
		year: "rrrr",
		month: "mm",
		day: "dd"
	},
	tg: {
		year: "сссс",
		month: "мм",
		day: "рр"
	},
	th: {
		year: "ปปปป",
		month: "ดด",
		day: "วว"
	},
	tr: {
		year: "yyyy",
		month: "aa",
		day: "gg"
	},
	uk: {
		year: "рррр",
		month: "мм",
		day: "дд"
	},
	"zh-CN": {
		year: "年",
		month: "月",
		day: "日"
	},
	"zh-TW": {
		year: "年",
		month: "月",
		day: "日"
	}
}, "en");
function Ms(e, t, n) {
	return e === "era" || e === "dayPeriod" ? t : e === "year" || e === "month" || e === "day" ? js.getStringForLocale(e, n) : "––";
}
// node_modules/react-stately/dist/private/datepicker/IncompleteDate.mjs
var Ns = class e {
	constructor(e, t, n) {
		if (this.era = n?.era ?? null, this.calendar = e, this.year = n?.year ?? null, this.month = n?.month ?? null, this.day = n?.day ?? null, this.hour = n?.hour ?? null, this.hourCycle = t, this.dayPeriod = null, this.minute = n?.minute ?? null, this.second = n?.second ?? null, this.millisecond = n?.millisecond ?? null, this.offset = "offset" in (n ?? {}) ? n.offset : null, this.hour != null) {
			let [e, n] = Fs(this.hour, t);
			this.dayPeriod = e, this.hour = n;
		}
	}
	copy() {
		let t = new e(this.calendar, this.hourCycle);
		return t.era = this.era, t.year = this.year, t.month = this.month, t.day = this.day, t.hour = this.hour, t.dayPeriod = this.dayPeriod, t.minute = this.minute, t.second = this.second, t.millisecond = this.millisecond, t.offset = this.offset, t;
	}
	isComplete(e) {
		return e.every((e) => this[e] != null);
	}
	validate(e, t) {
		return t.every((t) => {
			if ((t === "hour" || t === "dayPeriod") && "hour" in e) {
				let [t, n] = Fs(e.hour, this.hourCycle);
				return this.dayPeriod === t && this.hour === n;
			}
			return this[t] === e[t];
		});
	}
	isCleared(e) {
		return e.every((e) => this[e] === null);
	}
	set(e, t, n) {
		let r = this.copy();
		return r[e] = t, e === "hour" && r.dayPeriod == null && "hour" in n && (r.dayPeriod = Fs(n.hour, this.hourCycle)[0]), e === "year" && r.era == null && (r.era = n.era), e !== "second" && e !== "literal" && e !== "timeZoneName" && (r.offset = null), r;
	}
	clear(e) {
		let t = this.copy();
		return t[e] = null, e === "year" && (t.era = null), t.offset = null, t;
	}
	cycle(e, t, n, r) {
		let i = this.copy();
		if (i[e] == null && e !== "dayPeriod" && e !== "era") {
			if (e === "hour" && "hour" in n) {
				let [e, t] = Fs(n.hour, this.hourCycle);
				i.dayPeriod = e, i.hour = t;
			} else i[e] = n[e];
			return e === "year" && i.era == null && (i.era = n.era), i;
		}
		switch (e) {
			case "era": {
				let e = this.calendar.getEras(), n = e.indexOf(i.era);
				n = Ps(n, t, 0, e.length - 1), i.era = e[n];
				break;
			}
			case "year": {
				let r = new d(this.calendar, this.era ?? n.era, this.year ?? n.year, this.month ?? 1, this.day ?? 1);
				r = r.cycle(e, t, { round: e === "year" }), i.era = r.era, i.year = r.year;
				break;
			}
			case "month":
				i.month = Ps(i.month ?? 1, t, 1, this.calendar.getMaximumMonthsInYear());
				break;
			case "day":
				i.day = Ps(i.day ?? 1, t, 1, this.calendar.getMaximumDaysInMonth());
				break;
			case "hour": {
				let e = r.some((e) => [
					"year",
					"month",
					"day"
				].includes(e));
				if ("timeZone" in n && (!e || i.year != null && i.month != null && i.day != null)) {
					let e = this.toValue(n);
					e = e.cycle("hour", t, {
						hourCycle: this.hourCycle === "h12" ? 12 : 24,
						round: !1
					});
					let [r, a] = Fs(e.hour, this.hourCycle);
					i.hour = a, i.dayPeriod = r, i.offset = e.offset;
				} else {
					let e = i.hour ?? 0, r = this.getSegmentLimits("hour");
					i.hour = Ps(e, t, r.minValue, r.maxValue), i.dayPeriod == null && "hour" in n && (i.dayPeriod = Fs(n.hour, this.hourCycle)[0]);
				}
				break;
			}
			case "dayPeriod":
				i.dayPeriod = Ps(i.dayPeriod ?? 0, t, 0, 1);
				break;
			case "minute":
				i.minute = Ps(i.minute ?? 0, t, 0, 59, !0);
				break;
			case "second": i.second = Ps(i.second ?? 0, t, 0, 59, !0);
		}
		return i;
	}
	toValue(e) {
		if ("hour" in e) {
			let t = this.hour;
			t == null ? (this.hourCycle === "h12" || this.hourCycle === "h11") && (t = this.dayPeriod === 1 ? 12 : 0) : t = Is(t, this.dayPeriod ?? 0, this.hourCycle);
			let n = e.set({
				era: this.era ?? e.era,
				year: this.year ?? e.year,
				month: this.month ?? e.month,
				day: this.day ?? e.day,
				hour: t ?? e.hour,
				minute: this.minute ?? e.minute,
				second: this.second ?? e.second,
				millisecond: this.millisecond ?? e.millisecond
			});
			return "offset" in n && this.offset != null && n.offset !== this.offset && (n = n.add({ milliseconds: n.offset - this.offset })), n;
		}
		return e.set({
			era: this.era ?? e.era,
			year: this.year ?? e.year,
			month: this.month ?? e.month,
			day: this.day ?? e.day
		});
	}
	getSegmentLimits(e) {
		switch (e) {
			case "era": {
				let e = this.calendar.getEras();
				return {
					value: this.era == null ? e.length - 1 : e.indexOf(this.era),
					minValue: 0,
					maxValue: e.length - 1
				};
			}
			case "year": return {
				value: this.year,
				minValue: 1,
				maxValue: 9999
			};
			case "month": return {
				value: this.month,
				minValue: 1,
				maxValue: this.calendar.getMaximumMonthsInYear()
			};
			case "day": return {
				value: this.day,
				minValue: 1,
				maxValue: this.calendar.getMaximumDaysInMonth()
			};
			case "dayPeriod": return {
				value: this.dayPeriod,
				minValue: 0,
				maxValue: 1
			};
			case "hour": {
				let e = 0, t = 23;
				return this.hourCycle === "h12" ? (e = 1, t = 12) : this.hourCycle === "h11" && (e = 0, t = 11), {
					value: this.hour,
					minValue: e,
					maxValue: t
				};
			}
			case "minute": return {
				value: this.minute,
				minValue: 0,
				maxValue: 59
			};
			case "second": return {
				value: this.second,
				minValue: 0,
				maxValue: 59
			};
		}
	}
};
function Ps(e, t, n, r, i = !1) {
	if (i) {
		e += Math.sign(t), e < n && (e = r);
		let i = Math.abs(t);
		e = t > 0 ? Math.ceil(e / i) * i : Math.floor(e / i) * i, e > r && (e = n);
	} else e += t, e < n ? e = r - (n - e - 1) : e > r && (e = n + (e - r - 1));
	return e;
}
function Fs(e, t) {
	let n = +(e >= 12);
	switch (t) {
		case "h11":
			e >= 12 && (e -= 12);
			break;
		case "h12":
			e === 0 ? e = 12 : e > 12 && (e -= 12);
			break;
		case "h23":
			n = null;
			break;
		case "h24": e += 1, n = null;
	}
	return [n, e];
}
function Is(e, t, n) {
	switch (n) {
		case "h11":
			t === 1 && (e += 12);
			break;
		case "h12":
			e === 12 && (e = 0), t === 1 && (e += 12);
			break;
		case "h24": --e;
	}
	return e;
}
// node_modules/react-stately/dist/private/datepicker/useDateFieldState.mjs
var Ls = {
	year: !0,
	month: !0,
	day: !0,
	hour: !0,
	minute: !0,
	second: !0,
	dayPeriod: !0,
	era: !0
}, Rs = {
	year: 5,
	month: 2,
	day: 7,
	hour: 2,
	minute: 15,
	second: 15
}, zs = {
	dayperiod: "dayPeriod",
	relatedYear: "year",
	yearName: "literal",
	unknown: "literal"
};
function Bs(e) {
	let { locale: t, createCalendar: n, hideTimeZone: i, isDisabled: a = !1, isReadOnly: o = !1, isRequired: s = !1, minValue: c, maxValue: l, isDateUnavailable: u } = e, d = e.value || e.defaultValue || e.placeholderValue || null, [f, p] = As(d, e.granularity), m = p || "UTC";
	if (d && !(f in d)) throw Error("Invalid granularity " + f + " for value " + d.toString());
	let [h, g] = (0, Z.useMemo)(() => {
		let i = new r(t, {
			dateStyle: "short",
			timeStyle: "short",
			hour12: e.hourCycle == null ? void 0 : e.hourCycle === 12
		}).resolvedOptions();
		return [n(i.calendar), i.hourCycle];
	}, [
		t,
		e.hourCycle,
		n
	]), [_, v] = x(e.value, e.defaultValue ?? null, e.onChange), [y] = (0, Z.useState)(_), b = (0, Z.useMemo)(() => Os(_, h) ?? null, [_, h]), [S, C] = (0, Z.useState)(() => new Ns(h, g, b)), w = h.identifier === "gregory" && S.era === "BC", T = (0, Z.useMemo)(() => ({
		granularity: f,
		maxGranularity: e.maxGranularity ?? "year",
		timeZone: p,
		hideTimeZone: i,
		hourCycle: e.hourCycle,
		showEra: w,
		shouldForceLeadingZeros: e.shouldForceLeadingZeros
	}), [
		e.maxGranularity,
		f,
		e.hourCycle,
		e.shouldForceLeadingZeros,
		p,
		i,
		w
	]), E = (0, Z.useMemo)(() => Ds({}, T), [T]), D = (0, Z.useMemo)(() => new r(t, E), [t, E]), O = (0, Z.useMemo)(() => D.resolvedOptions(), [D]), k = (0, Z.useMemo)(() => ks(e.placeholderValue, f, h, p), [
		e.placeholderValue,
		f,
		h,
		p
	]), A = (0, Z.useMemo)(() => {
		let t = g === "h11" || g === "h12", n = [
			"era",
			"year",
			"month",
			"day",
			"hour",
			...t ? ["dayPeriod"] : [],
			"minute",
			"second"
		], r = n.indexOf(e.maxGranularity || "era"), i = n.indexOf(f === "hour" && t ? "dayPeriod" : f);
		return n.slice(r, i + 1);
	}, [
		e.maxGranularity,
		f,
		g
	]), [ee, te] = (0, Z.useState)(b), [ne, re] = (0, Z.useState)(h), [j, ie] = (0, Z.useState)(g);
	b === ee && g === j && xe(h, ne) || (S = new Ns(h, g, b), te(b), re(h), ie(g), C(S));
	let ae = (t) => {
		if (!(e.isDisabled || e.isReadOnly)) {
			if (t == null || t instanceof Ns && t.isCleared(A)) C(new Ns(h, g, b)), v(null);
			else if (!(t instanceof Ns)) t = je(t, d?.calendar || new me()), C(new Ns(h, g, b)), v(t);
			else {
				if (t.isComplete(A)) {
					let e = t.toValue(b ?? k);
					if (t.validate(e, A)) {
						let t = je(e, d?.calendar || new me());
						if (!_ || t.compare(_) !== 0) {
							C(new Ns(h, g, b)), v(t);
							return;
						}
					}
				}
				C(t);
			}
		}
	}, oe = (0, Z.useMemo)(() => S.toValue(b ?? k).toDate(m), [
		S,
		m,
		b,
		k
	]), se = (0, Z.useMemo)(() => Vs(oe, S, D, O, h, t, f), [
		oe,
		D,
		O,
		S,
		h,
		t,
		f
	]), ce = (e, t) => {
		ae(S.cycle(e, t, k, A));
	}, le = (0, Z.useMemo)(() => ws(_, c, l, u, T), [
		_,
		c,
		l,
		u,
		T
	]), ue = ze({
		...e,
		value: _,
		builtinValidation: le
	}), de = ue.displayValidation.isInvalid, fe = e.validationState || (de ? "invalid" : null);
	return {
		...ue,
		value: b,
		defaultValue: e.defaultValue ?? y,
		dateValue: oe,
		calendar: h,
		setValue: ae,
		segments: se,
		dateFormatter: D,
		validationState: fe,
		isInvalid: de,
		granularity: f,
		maxGranularity: e.maxGranularity ?? "year",
		isDisabled: a,
		isReadOnly: o,
		isRequired: s,
		increment(e) {
			ce(e, 1);
		},
		decrement(e) {
			ce(e, -1);
		},
		incrementPage(e) {
			ce(e, Rs[e] || 1);
		},
		decrementPage(e) {
			ce(e, -(Rs[e] || 1));
		},
		incrementToMax(e) {
			let t = e === "hour" && g === "h12" ? 11 : S.getSegmentLimits(e).maxValue;
			ae(S.set(e, t, k));
		},
		decrementToMin(e) {
			let t = e === "hour" && g === "h12" ? 12 : S.getSegmentLimits(e).minValue;
			ae(S.set(e, t, k));
		},
		setSegment(e, t) {
			ae(S.set(e, t, k));
		},
		confirmPlaceholder() {
			if (!(e.isDisabled || e.isReadOnly) && S.isComplete(A)) {
				let e = S.toValue(b ?? k), t = je(e, d?.calendar || new me());
				_ && t.compare(_) === 0 || v(t), C(new Ns(h, g, b));
			}
		},
		clearSegment(e) {
			let t = S;
			e !== "timeZoneName" && e !== "literal" && (t = S.clear(e)), ae(t);
		},
		formatValue(e) {
			if (!b) return "";
			let n = Ds(e, T);
			return new r(t, n).format(oe);
		},
		getDateFormatter(e, t) {
			let n = Ds({}, {
				...T,
				...t
			});
			return new r(e, n);
		}
	};
}
function Vs(e, t, n, r, i, o, s) {
	let c = [
		"hour",
		"minute",
		"second"
	], l = n.formatToParts(e), u = new a(o, { useGrouping: !1 }), d = new a(o, {
		useGrouping: !1,
		minimumIntegerDigits: 2
	});
	for (let e of l) if (e.type === "year" || e.type === "month" || e.type === "day" || e.type === "hour") {
		let n = t[e.type] ?? 0;
		e.value = r[e.type] === "2-digit" ? d.format(n) : u.format(n);
	}
	let f = [];
	for (let e of l) {
		let n = zs[e.type] || e.type, r = Ls[n];
		n === "era" && i.getEras().length === 1 && (r = !1);
		let a = Ls[n] && t[e.type] == null, l = Ls[n] ? Ms(n, e.value, o) : null, u = {
			type: n,
			text: a ? l : e.value,
			...t.getSegmentLimits(n),
			isPlaceholder: a,
			placeholder: l,
			isEditable: r
		};
		n === "hour" ? (f.push({
			type: "literal",
			text: "⁦",
			isPlaceholder: !1,
			placeholder: "",
			isEditable: !1
		}), f.push(u), n === s && f.push({
			type: "literal",
			text: "⁩",
			isPlaceholder: !1,
			placeholder: "",
			isEditable: !1
		})) : c.includes(n) && n === s ? (f.push(u), f.push({
			type: "literal",
			text: "⁩",
			isPlaceholder: !1,
			placeholder: "",
			isEditable: !1
		})) : f.push(u);
	}
	return f;
}
// node_modules/react-stately/dist/private/datepicker/useTimeFieldState.mjs
function Hs(e) {
	let { placeholderValue: t = new u(), minValue: n, maxValue: r, defaultValue: i, granularity: a, validate: o } = e, [s, c] = x(e.value, i ?? null, e.onChange), l = s || t, d = l && "day" in l ? l : void 0, f = i && "timeZone" in i ? i.timeZone : void 0, p = (0, Z.useMemo)(() => {
		let e = l && "timeZone" in l ? l.timeZone : void 0;
		return (e || f) && t ? Oe(Us(t), e || f) : Us(t);
	}, [
		t,
		l,
		f
	]), m = (0, Z.useMemo)(() => Us(n, d), [n, d]), h = (0, Z.useMemo)(() => Us(r, d), [r, d]), g = (0, Z.useMemo)(() => s && "day" in s ? Me(s) : s, [s]), _ = (0, Z.useMemo)(() => s == null ? null : Us(s), [s]), v = (0, Z.useMemo)(() => i == null ? null : Us(i), [i]), y = (e) => {
		c(d || f ? e : e && Me(e));
	};
	return {
		...Bs({
			...e,
			value: _,
			defaultValue: v,
			minValue: m,
			maxValue: h,
			onChange: y,
			granularity: a || "minute",
			maxGranularity: "hour",
			placeholderValue: p ?? void 0,
			createCalendar: () => new me(),
			validate: (0, Z.useCallback)(() => o?.(s), [o, s])
		}),
		timeValue: g
	};
}
function Us(e, t = be(ye())) {
	return e ? "day" in e ? e : Ae(t, e) : null;
}
// node_modules/react-aria-components/dist/private/DateField.mjs
var Ws = /*#__PURE__*/ (0, Z.createContext)(null), Gs = /*#__PURE__*/ (0, Z.createContext)(null), Ks = /*#__PURE__*/ (0, Z.createContext)(null), qs = /*#__PURE__*/ (0, Z.createContext)(null), Js = /*#__PURE__*/ (0, Z.forwardRef)(function(e, t) {
	[e, t] = j(e, t, Gs);
	let { validationBehavior: n } = ce(Te) || {}, r = e.validationBehavior ?? n ?? "native", { locale: i } = m(), a = Hs({
		...e,
		locale: i,
		validationBehavior: r
	}), s = (0, Z.useRef)(null), [c, l] = ae(!e["aria-label"] && !e["aria-labelledby"]), u = (0, Z.useRef)(null), { labelProps: d, fieldProps: f, inputProps: p, descriptionProps: h, errorMessageProps: g, ..._ } = Po({
		...se(e),
		label: l,
		inputRef: u,
		validationBehavior: r
	}, a, s), v = ie({
		...e,
		values: {
			state: a,
			isInvalid: a.isInvalid,
			isDisabled: a.isDisabled,
			isReadOnly: a.isReadOnly,
			isRequired: e.isRequired || !1
		},
		defaultClassName: "react-aria-TimeField"
	}), y = pe(e, { global: !0 });
	return delete y.id, /*#__PURE__*/ Z.createElement(re, { values: [
		[qs, a],
		[b, {
			...f,
			ref: s,
			isInvalid: a.isInvalid,
			isDisabled: a.isDisabled
		}],
		[S, {
			...p,
			ref: u
		}],
		[w, {
			...d,
			ref: c,
			elementType: "span"
		}],
		[Le, { slots: {
			description: h,
			errorMessage: g
		} }],
		[o, _]
	] }, /*#__PURE__*/ Z.createElement(oe.div, {
		...y,
		...v,
		ref: t,
		slot: e.slot || void 0,
		"data-invalid": a.isInvalid || void 0,
		"data-disabled": a.isDisabled || void 0,
		"data-readonly": a.isReadOnly || void 0,
		"data-required": e.isRequired || void 0
	}));
}), Ys = /*#__PURE__*/ (0, Z.forwardRef)(function(e, t) {
	let n = (0, Z.useContext)(Ks), r = (0, Z.useContext)(qs);
	return n || r ? /*#__PURE__*/ Z.createElement(Zs, {
		...e,
		ref: t
	}) : /*#__PURE__*/ Z.createElement(Xs, {
		...e,
		ref: t
	});
}), Xs = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
	let [n, r] = j({ slot: e.slot }, t, Ws), { locale: i } = m(), a = Bs({
		...n,
		locale: i,
		createCalendar: de
	}), o = (0, Z.useRef)(null), { fieldProps: s, inputProps: c } = No({
		...n,
		inputRef: o
	}, a, r);
	return /*#__PURE__*/ Z.createElement(re, { values: [
		[Ks, a],
		[S, {
			...c,
			ref: o
		}],
		[b, {
			...s,
			ref: r,
			isInvalid: a.isInvalid,
			isDisabled: a.isDisabled
		}]
	] }, /*#__PURE__*/ Z.createElement(Zs, e));
}), Zs = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
	let { className: n, children: r } = e, i = (0, Z.useContext)(Ks), a = (0, Z.useContext)(qs), o = i ?? a;
	return /*#__PURE__*/ Z.createElement(Z.Fragment, null, /*#__PURE__*/ Z.createElement(y, {
		...e,
		ref: t,
		slot: e.slot || void 0,
		className: n ?? "react-aria-DateInput",
		isReadOnly: o.isReadOnly,
		isInvalid: o.isInvalid,
		isDisabled: o.isDisabled
	}, o.segments.map((e, t) => /*#__PURE__*/ (0, Z.cloneElement)(r(e), { key: t }))), /*#__PURE__*/ Z.createElement(C, { className: "" }));
}), Qs = /*#__PURE__*/ (0, Z.forwardRef)(function({ segment: n, ...r }, i) {
	let a = (0, Z.useContext)(Ks), o = (0, Z.useContext)(qs), s = a ?? o, c = e(i), { segmentProps: l } = Ro(n, s, c), { focusProps: u, isFocused: d, isFocusVisible: f } = t(), { hoverProps: p, isHovered: m } = Fe({
		...r,
		isDisabled: s.isDisabled || n.type === "literal"
	}), h = ie({
		...r,
		values: {
			...n,
			isReadOnly: s.isReadOnly,
			isInvalid: s.isInvalid,
			isDisabled: s.isDisabled,
			isHovered: m,
			isFocused: d,
			isFocusVisible: f
		},
		defaultChildren: n.text,
		defaultClassName: "react-aria-DateSegment"
	});
	return /*#__PURE__*/ Z.createElement(oe.span, {
		...Ce(pe(r, { global: !0 }), l, u, p),
		...h,
		style: l.style,
		ref: c,
		"data-placeholder": n.isPlaceholder || void 0,
		"data-invalid": s.isInvalid || void 0,
		"data-readonly": s.isReadOnly || void 0,
		"data-disabled": s.isDisabled || void 0,
		"data-type": n.type,
		"data-hovered": m || void 0,
		"data-focused": d || void 0,
		"data-focus-visible": f || void 0
	});
}), Q = Rn(), $s = "/api/configuration/startup";
function ec({ active: e, initial: t, receipt: n }) {
	let r = er({
		queryKey: ["configuration", "startup"],
		queryFn: ({ signal: e }) => nn($s, e),
		enabled: e,
		initialData: t
	});
	return r.data ? /* @__PURE__ */ (0, Q.jsx)(tc, {
		startup: r.data,
		receipt: n
	}) : e ? /* @__PURE__ */ (0, Q.jsx)(B, {
		guide: "startup",
		title: Y("settings:startup.title"),
		children: r.isError ? /* @__PURE__ */ (0, Q.jsx)(R, {
			tone: "error",
			action: /* @__PURE__ */ (0, Q.jsx)(M, {
				variant: "secondary",
				size: "small",
				...W(r.isFetching),
				onClick: () => void r.refetch(),
				children: Y("settings:shared.reload")
			}),
			children: K(r.error)
		}) : /* @__PURE__ */ (0, Q.jsx)("div", {
			role: "status",
			"aria-busy": "true",
			className: "px-4 py-3",
			children: /* @__PURE__ */ (0, Q.jsx)("span", { className: "block h-4 w-36 rounded-md bg-background-tertiary-default" })
		})
	}) : null;
}
function tc({ startup: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.enabled), [i, a] = (0, Z.useState)(e.silent), [o, s] = (0, Z.useState)(e.desktop), c = X(), l = e.available && !e.desktop_message, u = G(e, "desktop_message"), d = G(e, "message");
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		guide: "startup",
		title: Y("settings:startup.title"),
		onSubmit: (r) => {
			r.preventDefault(), e.available && c.run("save", (e) => U($s, {
				enabled: n,
				silent: i,
				desktop: o
			}, "POST", e), () => t(Y("settings:shared.settingsSaved")));
		},
		children: [
			/* @__PURE__ */ (0, Q.jsxs)(z, { children: [
				/* @__PURE__ */ (0, Q.jsx)(V, {
					label: Y("settings:startup.launchAtStartup"),
					description: Y("settings:startup.launchAtStartupHelp"),
					children: /* @__PURE__ */ (0, Q.jsx)(qt, {
						"aria-label": Y("settings:startup.launchAtStartup"),
						isSelected: n,
						isDisabled: !e.available,
						onChange: r
					})
				}),
				/* @__PURE__ */ (0, Q.jsx)(V, {
					label: Y("settings:startup.trayOnly"),
					description: Y("settings:startup.trayOnlyHelp"),
					children: /* @__PURE__ */ (0, Q.jsx)(qt, {
						"aria-label": Y("settings:startup.trayOnly"),
						isSelected: i,
						isDisabled: !e.available || !n,
						onChange: a
					})
				}),
				/* @__PURE__ */ (0, Q.jsx)(V, {
					label: Y("settings:startup.desktopShortcut"),
					description: u || void 0,
					children: /* @__PURE__ */ (0, Q.jsx)(qt, {
						"aria-label": Y("settings:startup.desktopShortcut"),
						isSelected: o,
						isDisabled: !l,
						onChange: s
					})
				})
			] }),
			d || c.error ? /* @__PURE__ */ (0, Q.jsxs)(H, {
				divided: !0,
				children: [d ? /* @__PURE__ */ (0, Q.jsx)(I, { children: d }) : null, c.error ? /* @__PURE__ */ (0, Q.jsx)(N, { children: c.error }) : null]
			}) : null,
			/* @__PURE__ */ (0, Q.jsx)(F, { children: /* @__PURE__ */ (0, Q.jsx)(M, {
				type: "submit",
				disabled: !e.available,
				...W(c.busy === "save"),
				children: Y("settings:shared.saveSettings")
			}) })
		]
	});
}
// src/react/settings/ledger-backup-settings.tsx
var nc = "/api/configuration/ledger-backups", rc = 1500, ic = 36e5, ac = (e) => (/* @__PURE__ */ new Date(e.modified_at * 1e3)).toLocaleString(Cn);
function oc(e) {
	return [e.source === "manual" ? Y("settings:databaseBackups.manual") : Y("settings:databaseBackups.automatic", { purpose: J(`ledgerBackup.purpose.${e.purpose_code}`, e.purpose) }), vn(e.bytes)].join(" · ");
}
function sc({ job: e, task: t, label: n }) {
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"aria-live": "polite",
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, Q.jsx)(Xt, {
			embedded: !0,
			kind: tn(t, e.stage_code),
			label: [n, qn(e)].filter(Boolean).join(" · "),
			value: e.done || 0,
			total: e.total
		}), /* @__PURE__ */ (0, Q.jsx)(Yt, {})]
	});
}
function cc({ receipt: e }) {
	let [t, n] = (0, Z.useState)(null), [r, i] = (0, Z.useState)(""), a = X(), o = t?.backup.status === "running", s = t?.restore.status === "running", c = o || s, l = (0, Z.useRef)({
		backup: !1,
		restore: !1
	});
	if ((0, Z.useEffect)(() => {
		let e = new AbortController();
		return nn(nc, e.signal).then(n, (t) => {
			e.signal.aborted || i(String(t?.message || t));
		}), () => e.abort();
	}, []), (0, Z.useEffect)(() => {
		if (!c) return;
		let e = new AbortController();
		return Nn({
			signal: e.signal,
			everyMs: rc,
			limitMs: ic,
			read: (e) => nn(nc, e),
			apply: n,
			done: (e) => e.backup.status !== "running" && e.restore.status !== "running"
		}), () => e.abort();
	}, [c]), (0, Z.useEffect)(() => {
		if (t) for (let n of ["backup", "restore"]) {
			let r = t[n];
			r.status === "running" ? l.current[n] = !0 : l.current[n] && (l.current[n] = !1, r.status === "complete" && e(n === "backup" ? Y("settings:databaseBackups.backedUp", { name: r.name }) : Y("settings:databaseBackups.restored", { name: r.saved })));
		}
	}, [t]), !t && !r) return /* @__PURE__ */ (0, Q.jsx)(Pt, {
		label: Y("settings:databaseBackups.loading"),
		html: Dn
	});
	if (!t) return /* @__PURE__ */ (0, Q.jsx)(B, {
		id: "ledgerBackups",
		guide: "ledger-backups",
		title: Y("settings:databaseBackups.title"),
		children: /* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsx)(N, { children: r }) })
	});
	let u = () => void a.run("backup", (e) => U(`${nc}/backup`, {}, "POST", e), n), d = (e) => void cn({
		title: Y("settings:databaseBackups.restoreTitle"),
		danger: !0,
		body: Y("settings:databaseBackups.restoreBody", {
			time: ac(e),
			details: oc(e)
		}),
		confirmLabel: Y("settings:databaseBackups.replaceCurrent"),
		onConfirm: async () => {
			l.current.restore = !0, n(await U(`${nc}/restore`, {
				id: e.id,
				confirm: !0
			}));
		}
	}), f = [t.backup, t.restore].find((e) => e.status === "failed"), p = t.last_restore, m = o ? Y("settings:databaseBackups.backingUp") : s ? Y("settings:databaseBackups.restoring") : t.backups.length ? Y("settings:databaseBackups.count", { count: t.backups.length }) : Y("settings:databaseBackups.empty");
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		id: "ledgerBackups",
		guide: "ledger-backups",
		title: Y("settings:databaseBackups.title"),
		children: [
			/* @__PURE__ */ (0, Q.jsxs)(H, { children: [
				/* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:databaseBackups.help") }),
				t.writer ? null : /* @__PURE__ */ (0, Q.jsxs)(I, { children: [Y("settings:databaseBackups.notPrimary"), G(t, "writer_reason")] }),
				o ? /* @__PURE__ */ (0, Q.jsx)(sc, {
					job: t.backup,
					task: "ledger-backup",
					label: Y("settings:databaseBackups.backupProgress")
				}) : null,
				s ? /* @__PURE__ */ (0, Q.jsx)(sc, {
					job: t.restore,
					task: "ledger-restore",
					label: Y("settings:databaseBackups.restoreProgress")
				}) : null,
				f ? /* @__PURE__ */ (0, Q.jsx)(N, { children: wn(f, "error") || Y("settings:databaseBackups.jobIncomplete") }) : null,
				p ? p.outcome === "kept" || p.outcome === "completed" ? /* @__PURE__ */ (0, Q.jsx)(I, { children: G(p, "message") }) : /* @__PURE__ */ (0, Q.jsx)(N, { children: G(p, "message") }) : null,
				a.error ? /* @__PURE__ */ (0, Q.jsx)(N, { children: a.error }) : null
			] }),
			t.backups.length ? /* @__PURE__ */ (0, Q.jsx)("div", {
				className: "border-t border-separator-border",
				"data-ledger-backups": "",
				children: /* @__PURE__ */ (0, Q.jsx)(z, { children: t.backups.map((e) => /* @__PURE__ */ (0, Q.jsx)(V, {
					label: ac(e),
					description: oc(e),
					children: /* @__PURE__ */ (0, Q.jsx)(M, {
						variant: "secondary",
						disabled: !t.writer || c,
						onClick: () => d(e),
						children: Y("settings:databaseBackups.restore")
					})
				}, e.id)) })
			}) : null,
			/* @__PURE__ */ (0, Q.jsx)(F, {
				status: /* @__PURE__ */ (0, Q.jsx)("p", { children: m }),
				children: /* @__PURE__ */ (0, Q.jsx)(M, {
					disabled: c,
					onClick: u,
					...W(a.busy === "backup" || o),
					children: Y("settings:databaseBackups.backUpNow")
				})
			})
		]
	});
}
// src/react/boardui/components/base/time-field/time-field.tsx
var lc = "rounded-md px-0.5 text-body-regular text-text-primary tabular-nums caret-transparent outline-none transition-colors duration-100 ease-out data-[placeholder]:text-text-tertiary data-[type=literal]:px-0 data-[type=literal]:text-text-tertiary data-[focused]:bg-accent-500 data-[focused]:text-white data-[disabled]:text-input-disabled-text";
function uc({ label: e, hint: t, tooltip: n, size: r = "medium", icon: i = yn, className: a, fieldClassName: o, ...s }) {
	return /* @__PURE__ */ (0, Q.jsx)(Js, {
		...s,
		className: ln("group flex w-full flex-col items-start gap-1", a),
		children: ({ isInvalid: a }) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
			e ? /* @__PURE__ */ (0, Q.jsx)(dt, {
				isRequired: s.isRequired,
				isInvalid: a,
				tooltip: n,
				children: e
			}) : null,
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "relative w-full",
				children: [/* @__PURE__ */ (0, Q.jsx)(Ys, {
					className: (e) => ln(Sn(e, r), "peer block cursor-text whitespace-nowrap text-body-regular", i ? "ps-[34px]" : "ps-3", o),
					children: (e) => /* @__PURE__ */ (0, Q.jsx)(Qs, {
						segment: e,
						className: lc
					})
				}), i ? /* @__PURE__ */ (0, Q.jsx)(i, {
					"aria-hidden": !0,
					className: ln("pointer-events-none absolute start-2 top-1/2 size-5 -translate-y-1/2 text-foreground-icon-tertiary", "peer-data-[invalid]:text-foreground-icon-error peer-data-[disabled]:text-input-disabled-foreground")
				}) : null]
			}),
			t ? /* @__PURE__ */ (0, Q.jsx)(st, {
				isInvalid: a,
				children: t
			}) : null
		] })
	});
}
// src/react/settings/background-work-settings.tsx
var dc = "/api/configuration/background-work", fc = ["background-work-settings"], pc = {
	loudness_idle: "loudness",
	previews_idle: "previews",
	timeline_idle: "timeline",
	images_idle: "images",
	precompute_idle: "idlePages",
	precompute: "precompute"
}, mc = (e) => Y("settings:backgroundWork." + e);
function hc({ name: e, control: t = !1 }) {
	return /* @__PURE__ */ (0, Q.jsx)("span", {
		"data-copy-key": "settings.backgroundWork." + e,
		"data-copy-interact": t ? "" : void 0,
		children: mc(e)
	});
}
function gc({ saved: e, ready: t, disabled: n, save: r }) {
	let [i, a] = (0, Z.useState)(!!e), [o, s] = (0, Z.useState)(() => A(e?.start ?? "01:00")), [c, l] = (0, Z.useState)(() => A(e?.end ?? "06:00"));
	(0, Z.useEffect)(() => {
		a(!!e), s(A(e?.start ?? "01:00")), l(A(e?.end ?? "06:00"));
	}, [e?.start, e?.end]);
	let u = o?.toString().slice(0, 5), d = c?.toString().slice(0, 5), f = i && (!u || !d || u === d), p = i ? u !== e?.start || d !== e?.end : e !== null;
	return /* @__PURE__ */ (0, Q.jsxs)("form", {
		"aria-label": mc("windowLabel"),
		noValidate: !0,
		className: "border-b border-separator-border",
		onSubmit: (e) => {
			e.preventDefault(), t && !n && p && (i ? u && d && !f && r({
				start: u,
				end: d
			}) : r(null));
		},
		children: [
			/* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex flex-wrap items-start justify-between gap-3",
				children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "min-w-40 flex-1",
					children: [/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-body-regular text-text-primary",
						children: /* @__PURE__ */ (0, Q.jsx)(hc, { name: "windowLabel" })
					}), /* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: /* @__PURE__ */ (0, Q.jsx)(hc, { name: "windowHelp" })
					})]
				}), /* @__PURE__ */ (0, Q.jsxs)(Ft, {
					"aria-label": mc("windowLabel"),
					selectedKeys: [i ? "range" : "all"],
					isDisabled: !t || n,
					onSelectionChange: (e) => a(e.has("range")),
					children: [/* @__PURE__ */ (0, Q.jsx)(It, {
						id: "all",
						"data-copy-interact": "",
						children: /* @__PURE__ */ (0, Q.jsx)(hc, { name: "allHours" })
					}), /* @__PURE__ */ (0, Q.jsx)(It, {
						id: "range",
						"data-copy-interact": "",
						children: /* @__PURE__ */ (0, Q.jsx)(hc, { name: "setHours" })
					})]
				})]
			}) }),
			i ? /* @__PURE__ */ (0, Q.jsxs)(H, {
				divided: !0,
				children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex max-w-xs gap-3",
					children: [/* @__PURE__ */ (0, Q.jsx)(uc, {
						className: "min-w-0 flex-1",
						label: /* @__PURE__ */ (0, Q.jsx)(hc, {
							name: "startTime",
							control: !0
						}),
						hourCycle: 24,
						value: o,
						onChange: s,
						isDisabled: n
					}), /* @__PURE__ */ (0, Q.jsx)(uc, {
						className: "min-w-0 flex-1",
						label: /* @__PURE__ */ (0, Q.jsx)(hc, {
							name: "endTime",
							control: !0
						}),
						hourCycle: 24,
						value: c,
						onChange: l,
						isDisabled: n
					})]
				}), u && u === d ? /* @__PURE__ */ (0, Q.jsx)(N, { children: mc("differentTimes") }) : null]
			}) : null,
			p ? /* @__PURE__ */ (0, Q.jsx)(F, {
				className: "rounded-b-none",
				children: /* @__PURE__ */ (0, Q.jsx)(M, {
					type: "submit",
					size: "small",
					disabled: !t || n || f,
					children: /* @__PURE__ */ (0, Q.jsx)(hc, {
						name: "saveWindow",
						control: !0
					})
				})
			}) : null
		]
	});
}
function _c({ receipt: e }) {
	let t = er({
		queryKey: fc,
		queryFn: ({ signal: e }) => nn(dc, e)
	}), n = X(), r = (t) => void n.run("save", (e) => U(dc, t, "POST", e), (t) => {
		q.setQueryData(fc, t), e(Y("settings:shared.settingsSaved"));
	});
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		id: "backgroundWork",
		title: mc("title"),
		children: [
			/* @__PURE__ */ (0, Q.jsx)(gc, {
				saved: t.data?.window ?? null,
				ready: !!t.data,
				disabled: !!n.busy,
				save: (e) => r({ window: e })
			}),
			/* @__PURE__ */ (0, Q.jsx)(z, { children: Object.keys(pc).map((e) => /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex min-h-13 w-full items-center justify-between gap-4 border-b border-separator-border py-2.5 pr-2.5 last:border-b-0",
				children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex min-w-0 flex-col",
					children: [/* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-body-regular text-text-primary",
						children: /* @__PURE__ */ (0, Q.jsx)(hc, {
							name: pc[e],
							control: !0
						})
					}), /* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-body-2-regular text-text-secondary",
						children: /* @__PURE__ */ (0, Q.jsx)(hc, { name: pc[e] + "Help" })
					})]
				}), /* @__PURE__ */ (0, Q.jsx)(qt, {
					"aria-label": mc(pc[e]),
					isSelected: t.data?.[e] ?? !1,
					isDisabled: !t.data || !!n.busy,
					onChange: (t) => r({ [e]: t })
				})]
			}, e)) }),
			t.error ? /* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(Tt, {
					titleKey: "settings:backgroundWork.loadFailed",
					query: t
				})
			}) : null,
			n.error ? /* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(N, { children: n.error })
			}) : null
		]
	});
}
// src/react/settings/docker-update.tsx
var vc = 3e3, yc = 9e5;
async function bc(e, t, n) {
	let r = "";
	return await Nn({
		read: n.read || ((e) => nn("/api/client-updates", e)),
		apply: (t) => {
			let n = t.runtime?.version;
			n && n !== e && (r = n);
		},
		done: () => !!r,
		signal: t,
		everyMs: vc,
		limitMs: Math.max(1, n.limitMs),
		pause: n.pause
	}), t.aborted ? null : r ? {
		state: "done",
		version: r
	} : { state: "timeout" };
}
function xc(e) {
	let [t, n] = (0, Z.useState)({ state: "idle" }), r = X(), i = (0, Z.useRef)(0);
	return (0, Z.useEffect)(() => {
		if (t.state !== "updating") return;
		let r = new AbortController();
		return bc(e, r.signal, { limitMs: yc - (Date.now() - i.current) }).then((e) => {
			e && n(e);
		}), () => r.abort();
	}, [t.state, e]), {
		job: t,
		run: () => r.run("docker-update", (e) => U("/api/configuration/docker-update", {}, "POST", e), () => {
			i.current = Date.now(), n({ state: "updating" });
		}),
		busy: r.busy === "docker-update",
		error: r.error
	};
}
function Sc({ job: e }) {
	return e.state === "updating" ? /* @__PURE__ */ (0, Q.jsx)(Xt, {
		embedded: !0,
		kind: "clock",
		label: Y("settings:dockerUpdate.updating")
	}) : e.state === "done" ? /* @__PURE__ */ (0, Q.jsx)(I, {
		role: "status",
		children: Y("settings:dockerUpdate.done", { version: e.version })
	}) : e.state === "timeout" ? /* @__PURE__ */ (0, Q.jsxs)(H, { children: [/* @__PURE__ */ (0, Q.jsx)(N, { children: Y("settings:dockerUpdate.timeout") }), /* @__PURE__ */ (0, Q.jsx)($e, {
		label: Y("settings:dockerUpdate.logsLabel"),
		steps: [{
			text: Y("settings:dockerUpdate.watchtowerLog"),
			command: "docker compose logs watchtower"
		}, {
			text: Y("settings:dockerUpdate.peachLog"),
			command: "docker compose logs peach"
		}]
	})] }) : null;
}
// src/react/settings/release-updates.tsx
var Cc = /* @__PURE__ */ new Set([
	"downloading",
	"verifying",
	"extracting",
	"preparing",
	"restarting",
	"installing"
]), wc = [
	65,
	75,
	90
], Tc = 7, Ec = "https://github.com/peach-mitao/peach/releases", Dc = /((?:[\w.-]+\/[\w.-]+)?#\d+)/;
function Oc(e) {
	let [t, n] = e.split("#");
	return `https://github.com/${t || "peach-mitao/peach"}/issues/${n}`;
}
function kc({ text: e }) {
	return /* @__PURE__ */ (0, Q.jsx)(Q.Fragment, { children: e.split("`").map((e, t) => t % 2 ? /* @__PURE__ */ (0, Q.jsx)("code", { children: e }, t) : e.split(Dc).map((e, n) => n % 2 ? /* @__PURE__ */ (0, Q.jsx)("a", {
		href: Oc(e),
		target: "_blank",
		rel: "noopener noreferrer",
		className: "text-accent-600 hover:underline",
		children: e
	}, `${t}-${n}`) : e)) });
}
function Ac({ notes: e }) {
	let t = Cn === "zh-CN" ? "zh-CN" : "en";
	return /* @__PURE__ */ (0, Q.jsx)(et, {
		summary: Y("settings:releaseUpdates.changelogTitle", { versions: Tn(e.map((e) => e.version)) }),
		children: /* @__PURE__ */ (0, Q.jsx)("div", {
			className: "flex flex-col gap-5 pt-3",
			children: e.map((e) => /* @__PURE__ */ (0, Q.jsxs)("section", {
				className: "flex flex-col gap-2",
				children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex items-baseline justify-between gap-3",
					children: [/* @__PURE__ */ (0, Q.jsx)("h3", {
						className: "text-body-2-medium text-text-primary",
						children: e.version
					}), /* @__PURE__ */ (0, Q.jsx)(at, {
						href: e.url,
						children: Y("settings:releaseUpdates.releasePage")
					})]
				}), /* @__PURE__ */ (0, Q.jsx)("ul", {
					className: "flex list-disc flex-col gap-1 ps-5 text-body-2-regular text-text-primary",
					children: e[t].map((e, t) => /* @__PURE__ */ (0, Q.jsxs)("li", { children: [e.title ? /* @__PURE__ */ (0, Q.jsx)("span", {
						className: "text-body-2-medium",
						children: Y("settings:releaseUpdates.highlightTitle", { title: e.title })
					}) : null, /* @__PURE__ */ (0, Q.jsx)(kc, { text: e.text })] }, t))
				})]
			}, e.version))
		})
	});
}
function jc({ initial: e, initialJob: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(t || {
		state: "idle",
		progress: 0
	}), { snapshot: o, failures: s } = Xn(), c = (0, Z.useRef)(o), l = X(), { checked: u, checkFailed: d } = sr(), f = (0, Z.useRef)(!1), p = (0, Z.useRef)(!0), m = Cc.has(i.state), h = xc(e.current_version), g = n.state === "available" && !!n.one_click?.available, _ = h.job.state === "updating", v = n.installation_code === "standalone", y = () => void cn({
		title: Y("settings:releaseUpdates.oneClickUpdate"),
		body: Y("settings:releaseUpdates.dockerUpdateBody", { version: n.latest_version || "" }),
		confirmLabel: Y("settings:releaseUpdates.startUpdate"),
		cancelLabel: Y("settings:shared.cancel"),
		onConfirm: h.run
	});
	(0, Z.useEffect)(() => (p.current = !0, () => {
		p.current = !1;
	}), []);
	let b = async () => {
		let e = await U("/api/configuration/update-restart", {});
		p.current && a(e), on();
	}, x = () => void cn({
		title: Y("settings:releaseUpdates.updateReady"),
		body: Y("settings:releaseUpdates.installAfterRestart", { version: i.version || "" }),
		confirmLabel: Y("settings:releaseUpdates.restartNow"),
		cancelLabel: Y("settings:shared.later"),
		onConfirm: b
	});
	(0, Z.useEffect)(() => {
		i.state !== "ready" || f.current || (f.current = !0, x());
	}, [i.state]), (0, Z.useEffect)(() => {
		if (!o || o === c.current) return;
		let e = o.update_job;
		a(e), o.release.checked_at && r(o.release), e.state === "complete" && r((t) => ({
			...t,
			current_version: e.version || t.current_version,
			state: "current",
			message: Y("settings:releaseUpdates.latestTestBuild")
		}));
	}, [o]);
	let S = () => {
		m || (f.current = !1, l.run("download", (e) => U("/api/configuration/update", {}, "POST", e), (e) => {
			a(e), on();
		}));
	}, C = () => void l.run("check", (e) => nn("/api/configuration/updates", e), (e) => {
		r(e);
		let t = Un(e);
		e.state === "error" ? d(Y("settings:releaseUpdates.check"), t) : u(t || Y("settings:releaseUpdates.checkDone"));
	}, (t) => {
		let n = K(t);
		r({
			...e,
			state: "error"
		}), l.setError(n), d(Y("settings:releaseUpdates.check"), n);
	}), w = s >= Tc ? Y("settings:releaseUpdates.connectionLost") : "", T = l.error || w || h.error, E = Un(n), D = n.installation_code === "standalone" && (n.state === "available" || i.state !== "idle") ? n.package_kind : void 0, O = D === "update" ? Y("settings:releaseUpdates.updatePackageHelp") : D === "full" ? Y("settings:releaseUpdates.includesMediaTools") : D === "installer" ? Y("settings:releaseUpdates.installerHelp") : "", k = i.state === "downloading" && i.total ? `${((i.downloaded || 0) / 1048576).toFixed(1)} / ${(i.total / 1048576).toFixed(1)} MB` : `${i.progress}%`;
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		id: "releaseUpdates",
		guide: "updates",
		title: Y("settings:releaseUpdates.check"),
		aside: /* @__PURE__ */ (0, Q.jsx)(Kt, {
			tone: T || n.state === "error" || i.state === "error" || h.job.state === "timeout" ? "error" : m || _ ? "progress" : h.job.state === "done" ? "success" : n.state === "available" ? "warning" : n.state === "unchecked" ? "neutral" : "success",
			children: T || n.state === "error" || i.state === "error" ? Y("settings:releaseUpdates.checkIncomplete") : h.job.state === "timeout" ? Y("settings:releaseUpdates.updateIncomplete") : m ? Y("settings:releaseUpdates.preparing") : _ ? Y("settings:releaseUpdates.updating") : h.job.state === "done" ? Y("settings:releaseUpdates.updated") : i.state === "ready" ? Y("settings:releaseUpdates.readyToInstall") : n.state === "available" ? Y("settings:releaseUpdates.updateAvailable") : n.state === "unchecked" ? Y("settings:releaseUpdates.notChecked") : Y("settings:releaseUpdates.checkDone")
		}),
		children: [
			/* @__PURE__ */ (0, Q.jsxs)(ot, { children: [
				/* @__PURE__ */ (0, Q.jsx)(P, {
					term: Y("settings:releaseUpdates.currentVersion"),
					children: h.job.state === "done" ? h.job.version : n.current_version
				}),
				/* @__PURE__ */ (0, Q.jsx)(P, {
					term: Y("settings:releaseUpdates.installation"),
					children: J(`release.installation.${n.installation_code}`, n.installation)
				}),
				/* @__PURE__ */ (0, Q.jsx)(P, {
					term: Y("settings:releaseUpdates.channel"),
					children: J(`release.channel.${n.channel_code}`, n.channel)
				}),
				/* @__PURE__ */ (0, Q.jsx)(P, {
					term: Y("settings:releaseUpdates.latestVersion"),
					children: n.latest_version || Y("settings:shared.notFound")
				}),
				D ? /* @__PURE__ */ (0, Q.jsxs)(P, {
					term: Y("settings:releaseUpdates.package"),
					children: [Y(D === "update" ? "settings:releaseUpdates.appUpdatePackage" : D === "installer" ? "settings:releaseUpdates.macosDiskImage" : "settings:releaseUpdates.appAndTools"), n.asset_size ? ` · ${(n.asset_size / 1048576).toFixed(1)} MB` : ""]
				}) : null
			] }),
			O ? /* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsx)(I, { children: O }) }) : null,
			n.state === "unchecked" && !n.checked_at && !T && i.state === "idle" ? null : /* @__PURE__ */ (0, Q.jsxs)(H, {
				divided: !0,
				children: [
					n.checked_at ? /* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:releaseUpdates.checkedAt", { time: (/* @__PURE__ */ new Date(n.checked_at * 1e3)).toLocaleString(Cn) }) }) : null,
					h.job.state === "done" ? null : n.state === "available" && !T ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "info",
						title: Y("settings:releaseUpdates.updateAvailable"),
						children: E
					}), n.notes?.length ? /* @__PURE__ */ (0, Q.jsx)(Ac, { notes: n.notes }) : null] }) : T || n.state === "error" ? /* @__PURE__ */ (0, Q.jsx)(N, { children: T || E }) : n.state === "unchecked" ? null : /* @__PURE__ */ (0, Q.jsx)(I, {
						role: "status",
						children: E
					}),
					n.state === "available" && !T && !g && h.job.state === "idle" && n.steps?.length ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)($e, {
						label: Y("settings:releaseUpdates.updateOnHost"),
						steps: n.steps.map((e) => ({
							...e,
							text: J(`release.dockerStep.${e.id}`, e.text)
						}))
					}), /* @__PURE__ */ (0, Q.jsx)(I, { children: (n.one_click?.reason ? G(n.one_click, "reason") : "") || Y("settings:releaseUpdates.watchtowerHint") })] }) : null,
					/* @__PURE__ */ (0, Q.jsx)(Sc, { job: h.job }),
					i.state === "error" ? /* @__PURE__ */ (0, Q.jsx)(N, { children: wn(i) }) : null,
					i.state !== "idle" && i.state !== "error" ? /* @__PURE__ */ (0, Q.jsxs)("div", {
						"aria-live": "polite",
						className: "flex flex-col gap-2",
						children: [
							/* @__PURE__ */ (0, Q.jsx)(wt, {
								label: Y("settings:releaseUpdates.progressLabel"),
								value: i.progress,
								stops: wc
							}),
							/* @__PURE__ */ (0, Q.jsxs)(I, { children: [
								Y("settings:releaseUpdates.progressSteps"),
								" ",
								wn(i)
							] }),
							/* @__PURE__ */ (0, Q.jsx)(I, { children: /* @__PURE__ */ (0, Q.jsx)(Ge, { value: k }) })
						]
					}) : null
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)(F, {
				status: /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex flex-wrap items-center gap-3",
					children: [
						/* @__PURE__ */ (0, Q.jsx)(at, {
							href: "https://peach.video/#download",
							children: Y("settings:shared.officialSite")
						}),
						/* @__PURE__ */ (0, Q.jsx)(at, {
							href: "https://github.com/peach-mitao/peach",
							children: "GitHub"
						}),
						/* @__PURE__ */ (0, Q.jsx)(at, {
							href: n.release_url || Ec,
							children: Y("settings:releaseUpdates.releasePage")
						})
					]
				}),
				children: [
					/* @__PURE__ */ (0, Q.jsx)(M, {
						variant: "ghost",
						onClick: () => document.dispatchEvent(new Event(Et)),
						children: Y("settings:releaseUpdates.whatsNew")
					}),
					/* @__PURE__ */ (0, Q.jsx)(M, {
						variant: i.state === "ready" || g || n.state === "available" && v ? "secondary" : "primary",
						disabled: m || _,
						onClick: C,
						...W(l.busy === "check"),
						children: Y("settings:releaseUpdates.check")
					}),
					h.job.state === "done" ? /* @__PURE__ */ (0, Q.jsx)(M, {
						variant: "primary",
						onClick: () => window.location.reload(),
						children: Y("settings:releaseUpdates.refreshPage")
					}) : g ? /* @__PURE__ */ (0, Q.jsx)(M, {
						variant: "primary",
						onClick: y,
						...W(_ || h.busy),
						children: Y("settings:releaseUpdates.oneClickUpdate")
					}) : null,
					n.state === "available" && n.in_app_update && i.state !== "ready" ? /* @__PURE__ */ (0, Q.jsx)(M, {
						variant: "primary",
						onClick: S,
						...W(m || l.busy === "download"),
						children: Y("settings:releaseUpdates.downloadAndInstall")
					}) : n.state === "available" && v && n.asset_url ? /* @__PURE__ */ (0, Q.jsx)(qe, {
						variant: "primary",
						href: n.asset_url,
						children: Y("settings:releaseUpdates.downloadNewVersion")
					}) : null,
					i.state === "ready" ? /* @__PURE__ */ (0, Q.jsx)(M, {
						variant: "primary",
						onClick: x,
						children: Y("settings:releaseUpdates.restartToInstall")
					}) : null
				]
			})
		]
	});
}
// src/react/settings/retention-settings.tsx
var Mc = "/api/configuration/retention", Nc = ["retention-settings"], Pc = [
	2,
	5,
	10,
	20
], Fc = [
	30,
	90,
	183,
	365
], Ic = (e) => e === 183 ? Y("settings:retention.halfYear") : e === 365 ? Y("settings:retention.oneYear") : Y("settings:retention.days", { count: e });
function Lc({ receipt: e }) {
	let t = er({
		queryKey: Nc,
		queryFn: ({ signal: e }) => nn(Mc, e)
	}), n = X(), r = !t.data || !!n.busy, i = (t) => void n.run("save", (e) => U(Mc, t, "POST", e), (t) => {
		q.setQueryData(Nc, t), e(Y("settings:shared.settingsSaved"));
	});
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		title: Y("settings:retention.title"),
		children: [
			/* @__PURE__ */ (0, Q.jsxs)(z, { children: [/* @__PURE__ */ (0, Q.jsx)(V, {
				label: Y("settings:retention.backups"),
				description: Y("settings:retention.backupsHelp"),
				children: /* @__PURE__ */ (0, Q.jsx)("div", {
					id: "backupKeepSetting",
					className: "shrink-0",
					children: /* @__PURE__ */ (0, Q.jsx)(zt, {
						"aria-label": Y("settings:retention.backups"),
						selectedKey: String(t.data?.backup_keep ?? 5),
						isDisabled: r,
						onSelectionChange: (e) => {
							e !== null && i({ backup_keep: Number(e) });
						},
						children: Pc.map((e) => /* @__PURE__ */ (0, Q.jsx)(Vt, {
							id: String(e),
							children: Y("settings:retention.copies", { count: e })
						}, e))
					})
				})
			}), /* @__PURE__ */ (0, Q.jsx)(V, {
				label: Y("settings:retention.logs"),
				description: Y("settings:retention.logsHelp"),
				children: /* @__PURE__ */ (0, Q.jsx)("div", {
					id: "logDaysSetting",
					className: "shrink-0",
					children: /* @__PURE__ */ (0, Q.jsx)(zt, {
						"aria-label": Y("settings:retention.logs"),
						selectedKey: String(t.data?.log_days ?? 183),
						isDisabled: r,
						onSelectionChange: (e) => {
							e !== null && i({ log_days: Number(e) });
						},
						children: Fc.map((e) => /* @__PURE__ */ (0, Q.jsx)(Vt, {
							id: String(e),
							children: Ic(e)
						}, e))
					})
				})
			})] }),
			t.error ? /* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(Tt, {
					titleKey: "settings:retention.loadFailed",
					query: t
				})
			}) : null,
			n.error ? /* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(N, { children: n.error })
			}) : null
		]
	});
}
// src/react/settings/sharing-choice.tsx
function Rc({ label: e, description: t, selected: n, available: r, disabled: i, busy: a = !1, onChange: o }) {
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(z, { children: /* @__PURE__ */ (0, Q.jsx)(V, {
		label: e,
		description: t,
		children: /* @__PURE__ */ (0, Q.jsx)(qt, {
			"aria-label": e,
			isSelected: n,
			isDisabled: i,
			onChange: o,
			...W(a)
		})
	}) }), r === !1 ? /* @__PURE__ */ (0, Q.jsx)(H, {
		divided: !0,
		children: /* @__PURE__ */ (0, Q.jsx)(Kt, {
			className: "self-start",
			children: Y("settings:diagnosticsReporting.unavailable")
		})
	}) : null] });
}
// src/react/settings/remote-reporting-settings.tsx
function zc({ value: e, onChange: t, busy: n = !1 }) {
	return /* @__PURE__ */ (0, Q.jsx)(Rc, {
		label: Y("settings:dataSharing.reportErrors"),
		description: Y("settings:dataSharing.reportErrorsHelp"),
		selected: e.usage && e.errors,
		available: e.available,
		busy: n,
		onChange: (n) => t({
			...e,
			usage: n,
			errors: n
		})
	});
}
function Bc({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), i = X(), a = Object.values(n.delivery ?? {}).flatMap((e) => e.last_sent_at ? [Date.parse(e.last_sent_at)] : []).filter(Number.isFinite), o = a.length ? Math.max(...a) : null;
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
		/* @__PURE__ */ (0, Q.jsx)(zc, {
			value: n,
			busy: i.busy === "save",
			onChange: (e) => {
				i.run("save", (t) => U("/api/configuration/remote-reporting", {
					usage: e.usage,
					errors: e.errors
				}, "POST", t), (e) => {
					r(e), t(Y("settings:diagnosticsReporting.saved"));
				});
			}
		}),
		/* @__PURE__ */ (0, Q.jsxs)(H, {
			divided: !0,
			children: [/* @__PURE__ */ (0, Q.jsxs)(et, {
				summary: Y("settings:diagnosticsReporting.fieldsAndRules"),
				children: [
					/* @__PURE__ */ (0, Q.jsx)(I, { children: J(n.field_codes?.usage ?? "", n.fields.usage) }),
					/* @__PURE__ */ (0, Q.jsx)(I, { children: J(n.field_codes?.errors ?? "", n.fields.errors) }),
					/* @__PURE__ */ (0, Q.jsx)(I, { children: G(n, "notice") })
				]
			}), o === null ? null : /* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:diagnosticsReporting.lastSentAt", { date: new Date(o).toLocaleDateString(Cn) }) })]
		}),
		i.error ? /* @__PURE__ */ (0, Q.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, Q.jsx)(N, { children: i.error })
		}) : null
	] });
}
// node_modules/recharts/es6/state/selectors/pieSelectors.js
function Vc(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Hc(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Vc(Object(n), !0).forEach(function(t) {
			Uc(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Vc(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function Uc(e, t, n) {
	return (t = Wc(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Wc(e) {
	var t = Gc(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Gc(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Kc = Gr([Ci, (e, t) => t], (e, t) => e.filter((e) => e.type === "pie").find((e) => e.id === t)), qc = [], Jc = (e, t, n) => n?.length === 0 ? qc : n, Yc = Gr([
	xi,
	Kc,
	Jc
], (e, t, n) => {
	var r = e.chartData;
	if (t != null) {
		var i = t?.data != null && t.data.length > 0 ? t.data : r;
		if (i && i.length || n == null || (i = n.map((e) => Hc(Hc({}, t.presentationProps), e.props))), i != null) return i;
	}
}), Xc = Gr([
	Yc,
	Kc,
	Jc
], (e, t, n) => {
	if (e != null && t != null) return e.map((e, r) => {
		var i, a = si(e, t.nameKey, t.name), o = gi(n == null || (i = n[r]) == null ? void 0 : i.props).color ?? gi(e).color ?? t.fill;
		return {
			value: oi(a, t.dataKey),
			dataKey: t.dataKey,
			color: o,
			payload: e,
			type: t.legendType
		};
	});
}), Zc = Gr([
	Yc,
	Kc,
	Jc,
	Si
], (e, t, n, r) => {
	if (t != null && e != null) return kl({
		offset: r,
		pieSettings: t,
		displayedData: e,
		cells: n
	});
}), Qc = ["key"], $c = [
	"onMouseEnter",
	"onClick",
	"onMouseLeave"
], el = [
	"id",
	"graphicalItems",
	"explicitStyleProps",
	"pieFillObject"
], tl = ["id"];
function nl() {
	return nl = Object.assign ? Object.assign.bind() : function(e) {
		for (var t = 1; t < arguments.length; t++) {
			var n = arguments[t];
			for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
		}
		return e;
	}, nl.apply(null, arguments);
}
function rl(e, t) {
	if (e == null) return {};
	var n, r, i = il(e, t);
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (r = 0; r < a.length; r++) n = a[r], t.indexOf(n) === -1 && {}.propertyIsEnumerable.call(e, n) && (i[n] = e[n]);
	}
	return i;
}
function il(e, t) {
	if (e == null) return {};
	var n = {};
	for (var r in e) if ({}.hasOwnProperty.call(e, r)) {
		if (t.indexOf(r) !== -1) continue;
		n[r] = e[r];
	}
	return n;
}
function al(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function $(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? al(Object(n), !0).forEach(function(t) {
			ol(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : al(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function ol(e, t, n) {
	return (t = sl(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function sl(e) {
	var t = cl(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function cl(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var ll = /* @__PURE__ */ new Set([
	"cx",
	"cy",
	"r",
	"name"
]);
function ul(e) {
	var t = {};
	for (var n in e) Object.prototype.hasOwnProperty.call(e, n) && (n === "id" || ui(n) || (!fi(n) || ll.has(n)) && (t[n] = e[n]));
	return t;
}
var dl = Nr;
function fl(e, t, n, r) {
	var i = n[t % n.length];
	if (i != null) {
		var a = typeof e == "object" && e ? $($({}, e), {}, { fill: gi(e).color }) : {}, o = $($({}, ii(r)), ii(a)), s = ci(a) || ci(r);
		return {
			fill: s ? o.fill : i.fill,
			fillOpacity: o.fillOpacity ?? i.fillOpacity,
			stroke: s ? o.stroke : i.stroke,
			strokeOpacity: o.strokeOpacity ?? i.strokeOpacity,
			strokeWidth: o.strokeWidth ?? i.strokeWidth,
			strokeDasharray: o.strokeDasharray ?? i.strokeDasharray
		};
	}
}
function pl(e) {
	return e.fill && e.fill !== "none" ? e.fill : e.stroke;
}
function ml(e, t, n, r) {
	var i = fl(e.payload, t, n, r);
	return i == null ? e : $($($({}, e), i), {}, { tooltipPayload: e.tooltipPayload?.map((e) => $($({}, e), {}, {
		color: pl(i),
		fill: i.fill
	})) });
}
function hl(e) {
	var t = (0, Z.useMemo)(() => Jr(e.children, lr), [e.children]), n = Li(), r = ki((n) => Xc(n, e.id, t));
	if (r == null) return null;
	var i = r.map((r, i) => {
		var a, o = $($({}, r.payload), t == null || (a = t[i]) == null ? void 0 : a.props), s = ni(o, i, e.pieFillObject, n, ci(e.explicitStyleProps)), c = fl(o, i, e.graphicalItems, e.explicitStyleProps);
		return c == null ? s == null ? r : $($({}, r), {}, { fill: s }) : $($({}, r), {}, {
			color: pl(c),
			fill: s
		});
	});
	return /*#__PURE__*/ Z.createElement(Fr, { legendPayload: i });
}
function gl(e) {
	if (e != null && typeof e != "boolean" && typeof e != "function") {
		if (/*#__PURE__*/ Z.isValidElement(e)) {
			var t = e.props?.fill;
			return typeof t == "string" ? t : void 0;
		}
		var n = e.fill;
		return typeof n == "string" ? n : void 0;
	}
}
var _l = /*#__PURE__*/ Z.memo((e) => {
	var t = e.dataKey, n = e.nameKey, r = e.sectors, i = e.stroke, a = e.strokeWidth, o = e.fill, s = e.name, c = e.hide, l = e.tooltipType, u = e.formatter, d = e.id, f = gl(e.activeShape), p = {
		dataDefinedOnItem: r.map((e) => {
			var t = e.tooltipPayload;
			return f == null || t == null ? t : t.map((e) => $($({}, e), {}, {
				color: f,
				fill: f
			}));
		}),
		getPosition: (e) => r[Number(e)]?.tooltipPosition,
		settings: {
			stroke: i,
			strokeWidth: a,
			fill: o,
			dataKey: t,
			nameKey: n,
			name: oi(s, t),
			hide: c,
			type: l,
			color: o,
			unit: "",
			formatter: u,
			graphicalItemId: d
		}
	};
	return /*#__PURE__*/ Z.createElement(Ir, { tooltipEntrySettings: p });
}), vl = (e, t) => e > t ? "start" : e < t ? "end" : "middle", yl = (e, t, n) => ai(typeof t == "function" ? t(e) : t, n, n * .8), bl = (e, t, n) => {
	var r = t.top, i = t.left, a = t.width, o = t.height, s = e.maxRadius ?? ri(a, o);
	return {
		cx: i + ai(e.cx, a, a / 2),
		cy: r + ai(e.cy, o, o / 2),
		innerRadius: ai(e.innerRadius, s, 0),
		outerRadius: yl(n, e.outerRadius, s),
		maxRadius: e.maxRadius ?? Math.sqrt(a * a + o * o) / 2
	};
}, xl = (e, t) => mi(t - e) * Math.min(Math.abs(t - e), 360), Sl = (e, t) => {
	if (/*#__PURE__*/ Z.isValidElement(e)) return /*#__PURE__*/ Z.cloneElement(e, t);
	if (typeof e == "function") return e(t);
	var n = Wr("recharts-pie-label-line", typeof e == "boolean" ? "" : e.className);
	t.key;
	var r = rl(t, Qc);
	return /*#__PURE__*/ Z.createElement(_r, nl({}, r, {
		type: "linear",
		className: n
	}));
}, Cl = (e, t, n, r) => {
	if (/*#__PURE__*/ Z.isValidElement(e)) return /*#__PURE__*/ Z.cloneElement(e, t);
	var i = n;
	if (typeof e == "function" && (i = e(t), /*#__PURE__*/ Z.isValidElement(i))) return i;
	var a = Wr("recharts-pie-label-text", Zr(e));
	return /*#__PURE__*/ Z.createElement(zr, nl({}, t, {
		alignmentBaseline: "middle",
		className: a,
		background: r
	}), i);
};
function wl(e) {
	if (!(typeof e != "object" || !e || /*#__PURE__*/ Z.isValidElement(e) || "position" in e)) return e;
}
function Tl(e) {
	var t = e.sectors, n = e.props, r = e.showLabels, i = ji(), a = n.label, o = n.labelLine, s = n.dataKey;
	if (!r || !a || !t) return null;
	var c = Ti(n), l = Ei(a), u = wl(a), d = Ei(o), f = typeof a == "object" && "offsetRadius" in a && typeof a.offsetRadius == "number" && a.offsetRadius || 20, p = t.map((e, t) => {
		var n = (e.startAngle + e.endAngle) / 2, r = hi(e.cx, e.cy, e.outerRadius + f, n), p = ul(e), m = $($($($({}, c), p), {}, {
			fill: e.fill,
			stroke: "none"
		}, l), {}, {
			index: t,
			textAnchor: vl(r.x, e.cx)
		}, r), h = Hr(i?.(t), {
			fill: u?.fill,
			style: u?.style ?? m.style,
			background: u?.background
		}, m.fill), g = $($({}, m), h), _ = $($($($({}, c), p), {}, {
			fill: "none",
			stroke: e.fill
		}, d), {}, {
			index: t,
			points: [hi(e.cx, e.cy, e.outerRadius, n), r],
			key: "line"
		});
		return /*#__PURE__*/ Z.createElement(Br, {
			zIndex: Sr.label,
			key: `label-${e.startAngle}-${e.endAngle}-${e.midAngle}-${t}`
		}, /*#__PURE__*/ Z.createElement(Dr, null, o && Sl(o, _), Cl(a, g, si(e.payload, s, e.value), h.background)));
	});
	return /*#__PURE__*/ Z.createElement(Dr, { className: "recharts-pie-labels" }, p);
}
function El(e) {
	var t = e.sectors, n = e.props, r = e.showLabels, i = n.label;
	return typeof i == "object" && i && "position" in i ? /*#__PURE__*/ Z.createElement(Er, { label: i }) : /*#__PURE__*/ Z.createElement(Tl, {
		sectors: t,
		props: n,
		showLabels: r
	});
}
function Dl(e) {
	var t = e.sectors, n = e.activeShape, r = e.inactiveShape, i = e.allOtherPieProps, a = e.shape, o = e.id, s = e.animationElapsedTime, c = e.isAnimating, l = e.isEntrance, u = e.indexedActiveStyles, d = ki(bi), f = ki(vi), p = ki(yi), m = i.onMouseEnter, h = i.onClick, g = i.onMouseLeave, _ = rl(i, $c), v = Pi(m, i.dataKey, o), y = Fi(g), b = Ni(h, i.dataKey, o);
	return t == null || t.length === 0 ? null : /*#__PURE__*/ Z.createElement(Z.Fragment, null, t.map((e, m) => {
		if (e?.startAngle === 0 && e?.endAngle === 0 && t.length !== 1) return null;
		var h = p == null || p === o, g = String(m) === d && (f == null || i.dataKey === f) && h, x = d ? r : null, S, C = !1;
		g && n ? S = n === !0 ? a : n : x == null ? S = a : (S = x, C = !0);
		var w = $($({}, e), {}, {
			fill: i.sectorPaintFills?.[m] ?? e.fill,
			stroke: e.stroke,
			tabIndex: -1,
			index: m,
			isActive: g,
			animationElapsedTime: s,
			isAnimating: c,
			isEntrance: l,
			[yr]: m,
			[vr]: o
		}), T = g && !C ? Xr(S === dl || S, u[m % u.length], e.payload) : void 0, E = T == null ? w : $($({}, w), T);
		return /*#__PURE__*/ Z.createElement(Dr, nl({
			key: `sector-${e?.startAngle}-${e?.endAngle}-${e.midAngle}-${m}`,
			tabIndex: -1,
			className: "recharts-pie-sector"
		}, Vr(_, e, m), {
			onMouseEnter: v(e, m),
			onMouseLeave: y(e, m),
			onClick: b(e, m)
		}), /*#__PURE__*/ Z.createElement(Lr, {
			option: S,
			DefaultShape: dl,
			shapeProps: E
		}));
	}));
}
function Ol(e) {
	return di(e) && e !== 0;
}
function kl(e) {
	var t = e.pieSettings, n = e.displayedData, r = e.cells, i = e.offset, a = t.cornerRadius, o = t.startAngle, s = t.endAngle, c = t.dataKey, l = t.nameKey, u = t.tooltipType, d = Math.abs(t.minAngle), f = xl(o, s), p = Math.abs(f), m = n.filter((e) => Ol(si(e, c, 0))).length, h = m <= 1 ? 0 : t.paddingAngle ?? 0, g = n.findIndex((e) => Ol(si(e, c, 0))), _ = (p >= 360 ? m : m - 1) * h, v = n.reduce((e, t) => {
		var n = si(t, c, 0);
		return e + (di(n) ? n : 0);
	}, 0), y = d > 0 && v > 0 && n.some((e) => {
		var t = si(e, c, 0), n = (di(t) ? t : 0) / v;
		return Ol(t) && n * p < d;
	}) ? d : 0, b = p - m * y - _, x;
	if (v > 0) {
		var S;
		x = n.map((e, n) => {
			var s = si(e, c, 0), d = si(e, l, n), p = bl(t, i, e), m = (di(s) ? s : 0) / v, _, x = $($({}, e), r && r[n] && r[n].props), C = $({}, x);
			delete C.id;
			var w = gi(x), T = w.color ?? t.fill, E = n > 0 && n === g, D = Ol(s) && !E;
			_ = n ? S.endAngle + mi(f) * h * +!!D : o;
			var O = _ + mi(f) * ((Ol(s) ? y : 0) + m * b), k = (_ + O) / 2, A = (p.innerRadius + p.outerRadius) / 2, ee = [{
				name: d,
				value: s,
				payload: x,
				dataKey: c,
				type: u,
				color: T,
				fill: T,
				graphicalItemId: t.id
			}], te = hi(p.cx, p.cy, A, k);
			return S = $($($($($({}, t.presentationProps), {}, {
				percent: m,
				cornerRadius: typeof a == "string" ? parseFloat(a) : a,
				name: d,
				tooltipPayload: ee,
				midAngle: k,
				middleRadius: A,
				tooltipPosition: te
			}, C), w.fillObject == null ? void 0 : { fill: T }), p), {}, {
				value: s,
				dataKey: c,
				startAngle: _,
				endAngle: O,
				payload: x,
				paddingAngle: D ? mi(f) * h : 0
			}), S;
		});
	}
	return x;
}
function Al(e) {
	var t = e.showLabels, n = e.sectors, r = e.children, i = (0, Z.useMemo)(() => !t || !n ? [] : n.map((e) => ({
		value: e.value,
		payload: e.payload,
		clockWise: !1,
		parentViewBox: void 0,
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
	})), [n, t]);
	return /*#__PURE__*/ Z.createElement(jr, { value: t ? i : void 0 }, r);
}
var jl = (e, t) => {
	if (e == null) return [];
	var n = [], r = e.find((e) => e.status !== "removed"), i = r ? r.next.startAngle : 0;
	return e.forEach((e, r) => {
		if (e.status !== "removed") {
			if (e.status === "matched") {
				var a = r > 0 ? li(Yr(e.prev, "paddingAngle", 0), Yr(e.next, "paddingAngle", 0), t) : 0, o = li(e.prev.endAngle - e.prev.startAngle, e.next.endAngle - e.next.startAngle, t), s = $($({}, e.next), {}, {
					startAngle: i + a,
					endAngle: i + o + a
				});
				n.push(s), i = s.endAngle;
			} else {
				var c = r > 0 ? Yr(e.next, "paddingAngle", 0) : 0, l = li(0, e.next.endAngle - e.next.startAngle, t), u = $($({}, e.next), {}, {
					startAngle: i + c,
					endAngle: i + l + c
				});
				n.push(u), i = u.endAngle;
			}
		}
	}), n;
};
function Ml(e) {
	var t = e.props, n = e.previousSectorsRef, r = e.id, i = e.graphicalItems, a = e.indexedActiveStyles, o = t.sectors, s = t.activeShape, c = t.inactiveShape, l = t.animationInterpolateFn, u = Mi(i), d = Oi(t.onAnimationStart, t.onAnimationEnd), f = d.isAnimating, p = d.handleAnimationStart, m = d.handleAnimationEnd, h = Ii();
	if (h == null) return null;
	var g = o[0];
	return /*#__PURE__*/ Z.createElement(xr, { value: u }, /*#__PURE__*/ Z.createElement(br, { value: qr }, /*#__PURE__*/ Z.createElement(Al, {
		showLabels: !f,
		sectors: o
	}, /*#__PURE__*/ Z.createElement(cr, {
		animationInput: t,
		animationIdPrefix: "recharts-pie-",
		items: o,
		previousItemsRef: n,
		isAnimationActive: t.isAnimationActive,
		animationBegin: t.animationBegin,
		animationDuration: t.animationDuration,
		animationEasing: t.animationEasing,
		onAnimationStart: p,
		onAnimationEnd: m,
		animationInterpolateFn: l,
		animationMatchBy: t.animationMatchBy,
		layout: h
	}, (e, n, i) => /*#__PURE__*/ Z.createElement(Dr, null, /*#__PURE__*/ Z.createElement(Dl, {
		sectors: e,
		activeShape: s,
		inactiveShape: c,
		allOtherPieProps: t,
		shape: t.shape,
		id: r,
		indexedActiveStyles: a,
		animationElapsedTime: n,
		isAnimating: f || n < 1,
		isEntrance: i
	}))), /*#__PURE__*/ Z.createElement(El, {
		showLabels: !f,
		sectors: o,
		props: t
	}), /*#__PURE__*/ Z.createElement(Ar, {
		cx: g?.cx ?? 0,
		cy: g?.cy ?? 0,
		innerRadius: g?.innerRadius ?? 0,
		outerRadius: g?.outerRadius ?? 0,
		startAngle: t.startAngle,
		endAngle: t.endAngle,
		clockWise: !1
	}, t.children))));
}
var Nl = {
	animationBegin: 400,
	animationDuration: 1500,
	animationEasing: "ease",
	animationInterpolateFn: jl,
	animationMatchBy: pi,
	cx: "50%",
	cy: "50%",
	dataKey: "value",
	endAngle: 360,
	fill: "#808080",
	hide: !1,
	innerRadius: 0,
	isAnimationActive: "auto",
	label: !1,
	labelLine: !0,
	legendType: "rect",
	minAngle: 0,
	nameKey: "name",
	outerRadius: "80%",
	paddingAngle: 0,
	rootTabIndex: 0,
	shape: dl,
	startAngle: 0,
	stroke: "#fff",
	zIndex: Sr.area
};
function Pl(e) {
	var t = e.id, n = e.graphicalItems, r = e.explicitStyleProps, i = e.pieFillObject, a = rl(e, el), o = e.hide, s = e.className, c = e.rootTabIndex, l = Li(), u = (0, Z.useMemo)(() => Jr(e.children, lr), [e.children]), d = ci(r), f = (0, Z.useMemo)(() => n.map((e) => d ? Ri(e.active) : e.active), [n, d]), p = ki((e) => Zc(e, t, u)), m = (0, Z.useRef)(null), h = Wr("recharts-pie", s);
	if (o || p == null) return m.current = null, /*#__PURE__*/ Z.createElement(Dr, {
		tabIndex: c,
		className: h
	});
	var g = p.map((e, t) => ml(e, t, n, r)), _ = g.map((e, t) => ni(e.payload, t, i, l, d)), v = _.map((e, n) => e == null ? void 0 : ti(ei(t, n))), y = n.length > 0;
	return /*#__PURE__*/ Z.createElement(Br, { zIndex: e.zIndex }, /*#__PURE__*/ Z.createElement(_l, {
		dataKey: e.dataKey,
		nameKey: e.nameKey,
		sectors: g,
		stroke: y ? r.stroke : e.stroke,
		strokeWidth: y ? r.strokeWidth : e.strokeWidth,
		fill: y ? r.fill : e.fill,
		name: e.name,
		hide: e.hide,
		tooltipType: e.tooltipType,
		formatter: e.formatter,
		id: t,
		activeShape: e.activeShape
	}), /*#__PURE__*/ Z.createElement(Dr, {
		tabIndex: c,
		className: h
	}, _.some((e) => e != null) && /*#__PURE__*/ Z.createElement("defs", null, _.map((e, n) => e == null ? null : /*#__PURE__*/ Z.createElement(wr, {
		key: n,
		id: ei(t, n),
		fillObject: e,
		color: g[n]?.fill
	}))), /*#__PURE__*/ Z.createElement(Ml, {
		props: $($({}, a), {}, {
			sectors: g,
			sectorPaintFills: v
		}),
		previousSectorsRef: m,
		id: t,
		graphicalItems: n,
		indexedActiveStyles: f
	})));
}
function Fl(e) {
	var t = wi(e.fill), n = t.color, r = t.fillObject, i = $($({}, e), {}, { fill: n }), a = _i(i, Nl), o = Ai((e) => ({ graphicalItems: e.graphicalItems }), {}, void 0), s = {
		fill: i.fill,
		fillOpacity: i.fillOpacity,
		stroke: i.stroke,
		strokeOpacity: i.strokeOpacity,
		strokeWidth: i.strokeWidth,
		strokeDasharray: i.strokeDasharray
	}, c = a.id, l = rl(a, tl), u = Ti(l);
	return /*#__PURE__*/ Z.createElement(Mr, {
		id: c,
		type: "pie"
	}, (e) => /*#__PURE__*/ Z.createElement(Z.Fragment, null, /*#__PURE__*/ Z.createElement(Pr, {
		type: "pie",
		id: e,
		data: l.data,
		dataKey: l.dataKey,
		hide: l.hide,
		angleAxisId: 0,
		radiusAxisId: 0,
		name: l.name,
		nameKey: l.nameKey,
		tooltipType: l.tooltipType,
		legendType: l.legendType,
		fill: l.fill,
		cx: l.cx,
		cy: l.cy,
		startAngle: l.startAngle,
		endAngle: l.endAngle,
		paddingAngle: l.paddingAngle,
		minAngle: l.minAngle,
		innerRadius: l.innerRadius,
		outerRadius: l.outerRadius,
		cornerRadius: l.cornerRadius,
		presentationProps: u,
		maxRadius: a.maxRadius
	}), /*#__PURE__*/ Z.createElement(hl, nl({}, l, {
		id: e,
		graphicalItems: Qr(o?.graphicalItems) ?? [],
		explicitStyleProps: s,
		pieFillObject: r
	})), /*#__PURE__*/ Z.createElement(Pl, nl({}, l, {
		id: e,
		graphicalItems: Qr(o?.graphicalItems) ?? [],
		explicitStyleProps: s,
		pieFillObject: r
	}))));
}
var Il = Fl;
Il.displayName = "Pie";
// node_modules/recharts/es6/chart/PieChart.js
function Ll(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function Rl(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? Ll(Object(n), !0).forEach(function(t) {
			zl(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : Ll(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
function zl(e, t, n) {
	return (t = Bl(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function Bl(e) {
	var t = Vl(e, "string");
	return typeof t == "symbol" ? t : t + "";
}
function Vl(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
var Hl = ["item"], Ul = Rl(Rl({}, Kr), {}, {
	layout: "centric",
	startAngle: 0,
	endAngle: 360
}), Wl = /*#__PURE__*/ (0, Z.forwardRef)((e, t) => {
	var n = _i(e, Ul);
	return /*#__PURE__*/ Z.createElement(kr, {
		chartName: "PieChart",
		defaultTooltipEventType: "item",
		validateTooltipEventTypes: Hl,
		tooltipPayloadSearcher: Ur,
		categoricalChartProps: n,
		ref: t
	});
}), Gl = 5, Kl = 2e3, ql = 0, Jl = "80%", Yl = 0, Xl = 0, Zl = 0, Ql = 360, $l = [], eu = (0, Z.createContext)(null);
function tu() {
	let e = (0, Z.use)(eu);
	if (!e) throw Error("Pie chart parts (<Pie />, <Tooltip />, …) must be used within <EvilPieChart />");
	return e;
}
function nu({ config: e, data: t, dataKey: n, nameKey: r, children: i, className: a, chartProps: o, defaultSelectedSector: s = null, onSelectionChange: c, isLoading: l = !1 }) {
	let [u, d] = (0, Z.useState)(s), f = (0, Z.useCallback)((e) => {
		if (d(e), e === null) {
			c?.(null);
			return;
		}
		let i = t.find((t) => t[r] === e);
		i && c?.({
			dataKey: e,
			value: i[n]
		});
	}, [
		t,
		n,
		r,
		c
	]), p = (0, Z.useMemo)(() => ({
		config: e,
		data: t,
		dataKey: n,
		nameKey: r,
		isLoading: l,
		selectedSector: u,
		selectSector: f
	}), [
		e,
		t,
		n,
		r,
		l,
		u,
		f
	]);
	return /* @__PURE__ */ (0, Q.jsx)(eu, {
		value: p,
		children: /* @__PURE__ */ (0, Q.jsxs)(dr, {
			className: a,
			config: e,
			children: [/* @__PURE__ */ (0, Q.jsx)(Or, { isLoading: l }), /* @__PURE__ */ (0, Q.jsx)(Wl, {
				id: "evil-charts-pie-chart",
				accessibilityLayer: !0,
				...o,
				children: i
			})]
		})
	});
}
var ru = () => null, iu = (e, t) => {
	let n = null;
	return Z.Children.forEach(e, (e) => {
		if (!(0, Z.isValidElement)(e) || e.type !== ru) return;
		let { dataKey: r, labelListProps: i } = e.props;
		n = /* @__PURE__ */ (0, Q.jsx)(Tr, {
			dataKey: r ?? t,
			stroke: "none",
			fontSize: 12,
			fontWeight: 500,
			fill: "currentColor",
			className: "fill-background",
			...i
		});
	}), n;
}, au = ({ id: e, config: t }) => /* @__PURE__ */ (0, Q.jsx)(Q.Fragment, { children: Object.entries(t).map(([t, n]) => {
	let r = $r(n);
	return /* @__PURE__ */ (0, Q.jsx)("linearGradient", {
		id: `${e}-colors-${t}`,
		x1: "0",
		y1: "0",
		x2: "1",
		y2: "1",
		children: r === 1 ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)("stop", {
			offset: "0%",
			stopColor: `var(--color-${t}-0)`
		}), /* @__PURE__ */ (0, Q.jsx)("stop", {
			offset: "100%",
			stopColor: `var(--color-${t}-0)`
		})] }) : Array.from({ length: r }, (e, n) => {
			let i = `${n / (r - 1) * 100}%`;
			return /* @__PURE__ */ (0, Q.jsx)("stop", {
				offset: i,
				stopColor: `var(--color-${t}-${n}, var(--color-${t}-0))`
			}, i);
		})
	}, `${e}-colors-${t}`);
}) }), ou = ({ id: e, glowingSectors: t }) => /* @__PURE__ */ (0, Q.jsx)(Q.Fragment, { children: t.map((t) => /* @__PURE__ */ (0, Q.jsxs)("filter", {
	id: `${e}-glow-${t}`,
	x: "-100%",
	y: "-100%",
	width: "300%",
	height: "300%",
	children: [
		/* @__PURE__ */ (0, Q.jsx)("feGaussianBlur", {
			in: "SourceGraphic",
			stdDeviation: "8",
			result: "blur"
		}),
		/* @__PURE__ */ (0, Q.jsx)("feColorMatrix", {
			in: "blur",
			type: "matrix",
			values: "1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 0.5 0",
			result: "glow"
		}),
		/* @__PURE__ */ (0, Q.jsxs)("feMerge", { children: [/* @__PURE__ */ (0, Q.jsx)("feMergeNode", { in: "glow" }), /* @__PURE__ */ (0, Q.jsx)("feMergeNode", { in: "SourceGraphic" })] })
	]
}, `${e}-glow-${t}`)) }), su = Array.from({ length: Gl }, (e, t) => ({
	name: `loading${t}`,
	value: 100 / Gl
})), cu = (e) => {
	let { index: t = 0, ...n } = e, r = t / Gl * (Kl / 1e3);
	return /* @__PURE__ */ (0, Q.jsx)(kn.g, {
		initial: { opacity: .15 },
		animate: { opacity: [
			.15,
			.5,
			.15
		] },
		transition: {
			duration: Kl / 1e3,
			delay: r,
			repeat: 1e400,
			ease: "easeInOut"
		},
		children: /* @__PURE__ */ (0, Q.jsx)(Nr, {
			...n,
			fill: "currentColor"
		})
	});
};
nu.Pie = function({ variant: e = "gradient", innerRadius: t = ql, outerRadius: n = Jl, cornerRadius: r = Yl, paddingAngle: i = Xl, startAngle: a = Zl, endAngle: o = Ql, isClickable: s = !1, glowingSectors: c = $l, children: l, pieProps: u }) {
	let { config: d, data: f, dataKey: p, nameKey: m, isLoading: h, selectedSector: g, selectSector: _ } = tu(), v = (0, Z.useId)().replace(/:/g, "");
	if (h) return /* @__PURE__ */ (0, Q.jsx)(Il, {
		data: su,
		dataKey: "value",
		nameKey: "name",
		innerRadius: t,
		outerRadius: n,
		cornerRadius: r,
		paddingAngle: i,
		startAngle: a,
		endAngle: o,
		strokeWidth: 0,
		isAnimationActive: !1,
		shape: (e) => /* @__PURE__ */ (0, Q.jsx)(cu, { ...e })
	});
	let y = iu(l, p), b = f.map((e) => ({
		...e,
		fill: `url(#${v}-colors-${e[m]})`
	}));
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(Il, {
		data: b,
		dataKey: p,
		nameKey: m,
		innerRadius: t,
		outerRadius: n,
		cornerRadius: r,
		paddingAngle: i,
		startAngle: a,
		endAngle: o,
		strokeWidth: 0,
		isAnimationActive: !0,
		style: s ? { cursor: "pointer" } : void 0,
		onClick: (e, t) => {
			if (!s) return;
			let n = f[t]?.[m];
			_(g === n ? null : n);
		},
		shape: (e) => {
			let t = f[e.index ?? 0]?.[m], n = c.includes(t), r = s && g !== null && g !== t;
			return /* @__PURE__ */ (0, Q.jsx)(Nr, {
				...e,
				fill: `url(#${v}-colors-${t})`,
				filter: n ? `url(#${v}-glow-${t})` : void 0,
				stroke: i < 0 ? "var(--background)" : "none",
				strokeWidth: i < 0 ? 5 : 0,
				opacity: r ? .15 : 1,
				className: "transition-opacity duration-200"
			});
		},
		...u,
		children: y
	}), /* @__PURE__ */ (0, Q.jsxs)("defs", { children: [/* @__PURE__ */ (0, Q.jsx)(au, {
		id: v,
		config: d,
		variant: e
	}), c.length > 0 && /* @__PURE__ */ (0, Q.jsx)(ou, {
		id: v,
		glowingSectors: c
	})] })] });
}, nu.Label = ru, nu.Tooltip = function({ variant: e, roundness: t, defaultIndex: n }) {
	let { isLoading: r, nameKey: i } = tu();
	return r ? null : /* @__PURE__ */ (0, Q.jsx)(hr, {
		defaultIndex: n,
		content: /* @__PURE__ */ (0, Q.jsx)(gr, {
			nameKey: i,
			hideLabel: !0,
			roundness: t,
			variant: e
		})
	});
}, nu.Legend = function({ variant: e, align: t = "center", verticalAlign: n = "bottom", isClickable: r = !1 }) {
	let { nameKey: i, selectedSector: a, selectSector: o } = tu();
	return /* @__PURE__ */ (0, Q.jsx)(fr, {
		verticalAlign: n,
		align: t,
		content: /* @__PURE__ */ (0, Q.jsx)(pr, {
			selected: a,
			onSelectChange: o,
			isClickable: r,
			nameKey: i,
			variant: e
		})
	});
}, nu.Background = function({ variant: e = "dots" }) {
	return /* @__PURE__ */ (0, Q.jsx)(ur, { variant: e });
};
// src/react/settings/storage-charts.tsx
var lu = {
	database: "var(--color-chart-1)",
	backups: "var(--color-chart-2)",
	playback: "var(--color-chart-3)",
	thumbnails: "var(--color-chart-4)",
	previews: "var(--color-chart-5)",
	downloads: "var(--color-chart-6)",
	follow_snapshots: "var(--color-chart-7)",
	records: "var(--color-chart-8)",
	project_archives: "var(--color-chart-9)"
}, uu = "var(--color-text-tertiary)", du = {
	database: "bg-chart-1",
	backups: "bg-chart-2",
	playback: "bg-chart-3",
	thumbnails: "bg-chart-4",
	previews: "bg-chart-5",
	downloads: "bg-chart-6",
	follow_snapshots: "bg-chart-7",
	records: "bg-chart-8",
	project_archives: "bg-chart-9"
}, fu = (e) => vn(e);
function pu(e) {
	let t = e.filter((e) => lu[e.key] && e.bytes > 0).map((e) => ({
		key: e.key,
		label: e.label,
		bytes: e.bytes,
		color: lu[e.key]
	})), n = e.filter((e) => !lu[e.key]).reduce((e, t) => e + t.bytes, 0);
	return n > 0 ? [...t, {
		key: "rest",
		label: Y("settings:storageCharts.rest"),
		bytes: n,
		color: uu
	}] : t;
}
function mu({ storage: e }) {
	let t = e.usage, n = pu(t.categories), r = Object.fromEntries(n.map((e) => [e.key, {
		label: e.label,
		colors: Di(e.color)
	}])), i = n.map((e) => ({
		slice: e.key,
		value: e.bytes
	}));
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex flex-col gap-5 md:flex-row md:items-center",
		children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "relative mx-auto size-48 flex-none",
			role: "img",
			"aria-label": Y("settings:storageCharts.categoryShare", { size: fu(t.total_bytes) }),
			children: [/* @__PURE__ */ (0, Q.jsxs)(nu, {
				data: i,
				dataKey: "value",
				nameKey: "slice",
				config: r,
				className: "aspect-square size-48 flex-none",
				children: [/* @__PURE__ */ (0, Q.jsx)(nu.Pie, {
					innerRadius: "68%",
					outerRadius: "100%",
					paddingAngle: 1,
					cornerRadius: 3
				}), /* @__PURE__ */ (0, Q.jsx)(mr, {
					nameKey: "slice",
					hideLabel: !0,
					format: fu
				})]
			}), /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "pointer-events-none absolute inset-0 flex flex-col items-center justify-center",
				children: [/* @__PURE__ */ (0, Q.jsx)("b", {
					className: "text-title-2-medium tabular-nums text-text-primary",
					children: fu(t.total_bytes)
				}), /* @__PURE__ */ (0, Q.jsx)("small", {
					className: "text-caption-1-regular tabular-nums text-text-secondary",
					children: Y("settings:storageCharts.fileCount", { count: t.total_files })
				})]
			})]
		}), /* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "flex min-w-0 flex-1 flex-col gap-4",
			children: [/* @__PURE__ */ (0, Q.jsx)("ul", {
				className: "flex flex-wrap gap-x-4 gap-y-1.5",
				"aria-label": Y("settings:storageCharts.legend"),
				children: n.map((e) => /* @__PURE__ */ (0, Q.jsxs)("li", {
					className: "flex items-center gap-1.5 text-caption-1-regular text-text-secondary",
					children: [
						/* @__PURE__ */ (0, Q.jsx)("i", {
							"aria-hidden": !0,
							className: `${Rr} ${du[e.key] || "bg-text-tertiary"}`
						}),
						e.label,
						/* @__PURE__ */ (0, Q.jsx)("span", {
							className: "tabular-nums text-text-primary",
							children: fu(e.bytes)
						})
					]
				}, e.key))
			}), /* @__PURE__ */ (0, Q.jsx)(hu, { storage: e })]
		})]
	});
}
function hu({ storage: e }) {
	if (e.total_bytes === null || e.free_bytes === null || !e.usage) return null;
	let t = Math.min(e.usage.total_bytes, e.total_bytes), n = e.free_bytes, r = Math.max(0, e.total_bytes - n - t), i = {
		peach: {
			label: Y("settings:storageCharts.peachData"),
			colors: Di("var(--color-border-focus-ring)")
		},
		others: {
			label: Y("settings:storageCharts.otherFiles"),
			colors: Di(uu)
		},
		free: {
			label: Y("settings:storageCharts.free"),
			colors: Di("var(--color-background-tertiary-default)")
		}
	};
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex flex-col gap-2",
		children: [/* @__PURE__ */ (0, Q.jsx)("p", {
			className: "text-caption-1-regular text-text-secondary",
			children: Y("settings:storageCharts.diskSummary", {
				total: fu(e.total_bytes),
				systemDrive: e.system_drive ? Y("settings:storageCharts.systemDrive") : "",
				share: ((t) => {
					let n = t / e.total_bytes * 100;
					return n < .1 ? Y("settings:storageCharts.underTenthPercent") : `${n.toFixed(+(n < 10))}%`;
				})(t),
				free: fu(n)
			})
		}), /* @__PURE__ */ (0, Q.jsxs)(Cr, {
			data: [{
				disk: Y("settings:libraryIcons.hardDrive"),
				peach: t,
				others: r,
				free: n
			}],
			config: i,
			layout: "horizontal",
			stackType: "percent",
			barRadius: 4,
			chartProps: { margin: {
				top: 0,
				right: 0,
				bottom: 0,
				left: 0
			} },
			className: "aspect-auto h-6 flex-none",
			children: [
				/* @__PURE__ */ (0, Q.jsx)(Cr.YAxis, {
					dataKey: "disk",
					hide: !0
				}),
				/* @__PURE__ */ (0, Q.jsx)(Cr.XAxis, { hide: !0 }),
				/* @__PURE__ */ (0, Q.jsx)(Cr.Bar, { dataKey: "peach" }),
				/* @__PURE__ */ (0, Q.jsx)(Cr.Bar, { dataKey: "others" }),
				/* @__PURE__ */ (0, Q.jsx)(Cr.Bar, { dataKey: "free" }),
				/* @__PURE__ */ (0, Q.jsx)(mr, {
					hideLabel: !0,
					format: fu
				})
			]
		})]
	});
}
// src/react/components/configuration-fields.tsx
function gu({ id: e, label: t, value: n, onChange: r, options: i, isDisabled: a, isInvalid: o, children: s }) {
	let c = `${e}-label`;
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex flex-col gap-1.5",
		children: [
			/* @__PURE__ */ (0, Q.jsx)(dt, {
				id: c,
				elementType: "span",
				children: t
			}),
			/* @__PURE__ */ (0, Q.jsx)(Lt, {
				id: e,
				"aria-labelledby": c,
				orientation: "horizontal",
				className: jt,
				value: n,
				onChange: r,
				isDisabled: a,
				isInvalid: o,
				children: i.map((e) => /* @__PURE__ */ (0, Q.jsx)(He, {
					value: e.value,
					className: At,
					children: e.label
				}, e.value))
			}),
			s
		]
	});
}
function _u({ prefix: e, suffix: t, unit: n, fieldClassName: r, ...i }) {
	let a = () => /* @__PURE__ */ (0, Q.jsx)("span", {
		"aria-hidden": n ? !0 : void 0,
		className: ln("shrink-0 text-body-regular text-text-secondary", n ? "w-10" : "pr-1"),
		children: n ? /* @__PURE__ */ (0, Q.jsx)("span", {
			className: "absolute inset-y-0 right-0 flex items-center border-l border-border-button-default px-2",
			children: n
		}) : t
	});
	return /* @__PURE__ */ (0, Q.jsx)(L, {
		...i,
		fieldClassName: r,
		leadingAddon: e ? /* @__PURE__ */ (0, Q.jsx)("span", {
			className: "shrink-0 pl-1 text-body-regular text-text-secondary",
			children: e
		}) : void 0,
		trailingIcon: n || t ? a : void 0
	});
}
// src/react/settings/field-validation.ts
var vu = "input:not([type=\"hidden\"]), textarea, button[aria-haspopup=\"listbox\"]";
function yu() {
	let [e, t] = (0, Z.useState)({});
	return {
		errors: e,
		clear() {
			t({});
		},
		update(e, n) {
			t((t) => t[e] === n ? t : {
				...t,
				[e]: n
			});
		},
		check(e, n) {
			t(n);
			let r = Object.keys(n).filter((e) => n[e]);
			return !r.length || (requestAnimationFrame(() => {
				let t = [...e?.querySelectorAll("[data-settings-field]") ?? []].filter((e) => r.includes(e.dataset.settingsField ?? "")).map((e) => e.querySelector(vu)).filter((e) => !(!e || e.matches(":disabled")));
				t[0]?.focus();
				let n = t.map((e) => e.closest("[data-input-size]>div") ?? e).filter((e) => getComputedStyle(e).animationName === "field-shake");
				for (let e of n) e.style.animationName = "none";
				n[0]?.offsetWidth;
				for (let e of n) e.style.removeProperty("animation-name");
			}), !1);
		}
	};
}
// src/react/settings/storage-budget-settings.tsx
var bu = [
	[
		"minimum_free_gib",
		Y("settings:storageLimits.reservedSpace"),
		Y("settings:storageLimits.reservedSpaceHelp")
	],
	[
		"data_max_gib",
		Y("settings:storageLimits.dataLimit"),
		Y("settings:storageLimits.dataLimitHelp")
	],
	[
		"cache_max_gib",
		Y("settings:storageLimits.cacheLimit"),
		Y("settings:storageLimits.cacheLimitHelp")
	]
], xu = (e) => !e.trim() || /^\d+$/.test(e.trim()) && Number(e) <= 1048576 ? "" : Y("settings:storageLimits.invalidLimit"), Su = (e) => Hn(e.reasons, e.reason_codes?.map((e) => e?.code ?? null), e.reason_codes?.map((e) => e?.params ?? null));
function Cu({ initial: e, after: t, receipt: n }) {
	let [r, i] = (0, Z.useState)(e.policy), a = X(G(e, "error")), [o, s] = (0, Z.useState)({}), c = yu(), l = (e, t) => i((n) => n && {
		...n,
		[e]: t
	}), u = e.last_check;
	if (!r) return /* @__PURE__ */ (0, Q.jsx)(B, {
		title: Y("settings:storageLimits.title"),
		children: /* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsx)(N, { children: a.error || Y("settings:storageLimits.loadFailed") }) })
	});
	let d = (e) => {
		let t = o[e] ?? (r[e] ? String(r[e]) : "");
		return {
			"data-settings-field": e,
			value: t,
			validationBehavior: "aria",
			isInvalid: !!c.errors[e],
			hint: c.errors[e],
			onBlur: () => c.update(e, xu(t)),
			onChange: (t) => {
				s((n) => ({
					...n,
					[e]: t
				})), c.update(e);
			}
		};
	};
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		id: "storageBudgetSettings",
		title: Y("settings:storageLimits.title"),
		onSubmit: (e) => {
			e.preventDefault();
			let o = r.enabled ? bu.map(([e]) => e) : [];
			r.enabled && r.external_cache_path && o.push("external_cache_max_gib");
			let l = Object.fromEntries(o.map((e) => [e, xu(d(e).value)]));
			if (!c.check(e.currentTarget, l)) return;
			let u = {
				...r,
				...Object.fromEntries(o.map((e) => [e, Number(d(e).value)]))
			};
			a.run("save", (e) => U("/api/configuration/storage/policy", u, "POST", e), (e) => {
				s({}), i(e.budget?.policy ?? u), t(e), n(Y("settings:storageLimits.saved"));
			});
		},
		children: [
			/* @__PURE__ */ (0, Q.jsxs)(z, { children: [/* @__PURE__ */ (0, Q.jsx)(V, {
				label: Y("settings:storageLimits.enable"),
				description: Y("settings:storageLimits.enableHelp"),
				children: /* @__PURE__ */ (0, Q.jsx)(qt, {
					"aria-label": Y("settings:storageLimits.enable"),
					isSelected: r.enabled,
					isDisabled: !!a.busy,
					onChange: (e) => l("enabled", e)
				})
			}), r.enabled ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [bu.map(([e, t, n]) => /* @__PURE__ */ (0, Q.jsx)(V, {
				label: t,
				description: n,
				children: /* @__PURE__ */ (0, Q.jsx)(_u, {
					"aria-label": Y("settings:storageLimits.limitGib", { label: t }),
					unit: "GiB",
					inputMode: "numeric",
					pattern: "[0-9]*",
					size: "small",
					className: "w-32 shrink-0",
					placeholder: Y(e === "minimum_free_gib" ? "settings:shared.auto" : "settings:shared.noLimit"),
					...d(e),
					isDisabled: !!a.busy
				})
			}, e)), /* @__PURE__ */ (0, Q.jsx)(V, {
				label: Y("settings:storageLimits.autoClean"),
				description: Y("settings:storageLimits.autoCleanHelp"),
				children: /* @__PURE__ */ (0, Q.jsx)(qt, {
					"aria-label": Y("settings:storageLimits.autoClean"),
					isSelected: r.auto_clean,
					isDisabled: !!a.busy,
					onChange: (e) => l("auto_clean", e)
				})
			})] }) : null] }),
			r.enabled ? /* @__PURE__ */ (0, Q.jsxs)(H, {
				divided: !0,
				children: [
					/* @__PURE__ */ (0, Q.jsx)(L, {
						label: Y("settings:storageLimits.externalCache"),
						hint: Y("settings:storageLimits.externalCacheHelp"),
						value: r.external_cache_path,
						size: "small",
						className: "w-full",
						placeholder: Y("settings:shared.notSet"),
						onChange: (e) => l("external_cache_path", e),
						isDisabled: !!a.busy
					}),
					r.external_cache_path ? /* @__PURE__ */ (0, Q.jsx)(z, { children: /* @__PURE__ */ (0, Q.jsx)(V, {
						label: Y("settings:storageLimits.externalCacheLimit"),
						description: Y("settings:storageLimits.externalCacheLimitHelp"),
						children: /* @__PURE__ */ (0, Q.jsx)(_u, {
							"aria-label": Y("settings:storageLimits.externalCacheLimitGib"),
							unit: "GiB",
							size: "small",
							className: "w-32 shrink-0",
							placeholder: Y("settings:shared.noLimit"),
							inputMode: "numeric",
							pattern: "[0-9]*",
							...d("external_cache_max_gib"),
							isDisabled: !!a.busy
						})
					}) }) : null,
					/* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:storageLimits.limitsHelp") }),
					u?.paused ? /* @__PURE__ */ (0, Q.jsx)(N, { children: Y("settings:storageLimits.pausedWithReasons", { reasons: Su(u).join(Y("shell:format.semicolonSeparator")) }) }) : null,
					a.error ? /* @__PURE__ */ (0, Q.jsx)(N, { children: a.error }) : null
				]
			}) : a.error ? /* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsx)(N, { children: a.error }) }) : null,
			/* @__PURE__ */ (0, Q.jsx)(F, { children: /* @__PURE__ */ (0, Q.jsx)(M, {
				type: "submit",
				...W(a.busy === "save"),
				children: Y("settings:shared.saveSettings")
			}) })
		]
	});
}
// src/react/settings/storage-settings.tsx
var wu = "/api/configuration/storage", Tu = 1500, Eu = 36e5, Du = 864e5, Ou = (e) => e instanceof Ke && rn(e.body)?.target || K(e);
function ku(e) {
	if (e.free_bytes === null || e.total_bytes === null) return Y("settings:shared.notFound");
	let t = Y("settings:storageSpace.diskFreeOfTotal", {
		free: vn(e.free_bytes),
		total: vn(e.total_bytes)
	});
	return e.system_drive ? Y("settings:storageSpace.systemDriveSuffix", { summary: t }) : t;
}
var Au = (e) => e.cleanable && e.reclaimable > 0, ju = (e) => ({
	...e,
	label: J(`storage.category.${e.key}.label`, e.label),
	description: J(`storage.category.${e.key}.description`, e.description),
	note: J(`storage.category.${e.key}.note`, e.note)
}), Mu = (e) => [G(e, "message"), ...(e.notes ?? []).map((t, n) => J(e.note_codes?.[n]?.code ?? "", t, e.note_codes?.[n]?.params))], Nu = (e) => ({
	text: G(e, "text"),
	command: G(e, "command")
});
function Pu({ job: e }) {
	let t = e.files || 0, n = e.expected_files || 0, r = {
		files: /* @__PURE__ */ (0, Q.jsx)(Ge, { value: t }),
		size: /* @__PURE__ */ (0, Q.jsx)(Ge, {
			value: e.bytes || 0,
			format: vn
		})
	};
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"aria-live": "polite",
		className: "flex flex-col gap-2",
		children: [n ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(wt, {
			label: Y("settings:storageSpace.measureProgress"),
			value: Math.min(t, n * .99),
			max: n
		}), /* @__PURE__ */ (0, Q.jsx)(I, { children: Yn("settings:storageSpace.measuringOfLast", {
			count: t,
			expected: n
		}, r) })] }) : /* @__PURE__ */ (0, Q.jsx)(We, {
			kind: "radar",
			label: Y("settings:storageSpace.measuringLabel")
		}), n ? null : /* @__PURE__ */ (0, Q.jsx)(I, { children: Yn("settings:storageSpace.measuring", { count: t }, r) })]
	});
}
var Fu = /* @__PURE__ */ new Set([
	"follow_snapshots",
	"source_snapshots",
	"project_archives"
]);
function Iu({ category: e, selected: t, disabled: n, onToggle: r }) {
	let i = Au(e), a = e.key === "follow_snapshots", o = a || e.key === "project_archives", s = e.cleanable ? e.reclaimable > 0 ? Y("settings:storageSpace.afterCleanup", { effect: e.note }) : Y("settings:storageSpace.nothingToClean") : o ? e.note : Y("settings:storageSpace.cannotClean", { reason: e.note });
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-category": e.key,
		className: "flex min-h-13 w-full items-start gap-3 border-b border-separator-border py-2.5 pr-3 last:border-b-0",
		children: [
			e.cleanable ? /* @__PURE__ */ (0, Q.jsx)(Ze, {
				"aria-label": Y("settings:storageSpace.cleanCategory", { category: e.label }),
				isSelected: t,
				isDisabled: !i || n,
				onChange: r,
				className: "mt-0.5"
			}) : /* @__PURE__ */ (0, Q.jsx)("span", {
				"aria-hidden": !0,
				className: "w-4 shrink-0"
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex min-w-0 flex-1 flex-col gap-0.5",
				children: [
					/* @__PURE__ */ (0, Q.jsxs)("p", {
						className: "flex items-center gap-2 text-body-regular text-text-primary",
						children: [/* @__PURE__ */ (0, Q.jsx)("i", {
							"aria-hidden": !0,
							className: `size-2.5 shrink-0 rounded-xs ${du[e.key] || "bg-text-tertiary"}`
						}), /* @__PURE__ */ (0, Q.jsx)("span", {
							"data-copy-key": `storage.category.${e.key}.label`,
							children: e.label
						})]
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						"data-copy-key": `storage.category.${e.key}.description`,
						className: "text-body-2-regular text-text-secondary",
						children: e.description
					}),
					/* @__PURE__ */ (0, Q.jsx)("p", {
						"data-copy-key": `storage.category.${e.key}.${e.cleanable && !i ? "empty" : "note"}`,
						className: "text-caption-1-regular text-text-tertiary",
						children: s
					}),
					a ? /* @__PURE__ */ (0, Q.jsx)(ft, {
						href: `${Dt}#repair-item-follow-evidence`,
						size: "xs",
						trailingIcon: xn,
						className: "mt-1 self-start whitespace-normal",
						children: /* @__PURE__ */ (0, Q.jsx)("span", {
							"data-copy-key": "storageSpace.reviewFollowSnapshots",
							children: Y("settings:storageSpace.reviewFollowSnapshots")
						})
					}) : null
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex shrink-0 flex-col items-end gap-0.5 text-right",
				children: [/* @__PURE__ */ (0, Q.jsx)(Ge, {
					value: e.bytes,
					format: vn,
					className: "text-body-regular text-text-primary"
				}), i ? /* @__PURE__ */ (0, Q.jsxs)("span", {
					className: "text-caption-1-regular text-text-secondary",
					children: [
						Y("settings:storageSpace.canFree"),
						" ",
						vn(e.reclaimable)
					]
				}) : null]
			})
		]
	});
}
function Lu({ initial: e, receipt: t, active: n = !0 }) {
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)(""), [s, c] = (0, Z.useState)(/* @__PURE__ */ new Set()), l = X(), u = r.job.state !== "idle", d = (0, Z.useRef)(u), f = (0, Z.useRef)(!1);
	(0, Z.useEffect)(() => {
		n && !f.current && (f.current = !0, e.usage || e.job.state !== "idle" || document.body.classList.contains("peach-guiding") || l.run("measure", (e) => U(`${wu}/measure`, {}, "POST", e), i));
	}, [
		n,
		e,
		l.run
	]), (0, Z.useEffect)(() => {
		if (!u) return;
		let e = new AbortController();
		return Nn({
			signal: e.signal,
			everyMs: Tu,
			limitMs: Eu,
			read: (e) => nn(wu, e),
			apply: i,
			done: (e) => e.job.state === "idle"
		}), () => e.abort();
	}, [u]), (0, Z.useEffect)(() => {
		u ? d.current = !0 : d.current && (d.current = !1, c(/* @__PURE__ */ new Set()), r.job.error || t(G(r.job, "message") || Y("settings:storageSpace.measured")));
	}, [u]);
	let p = () => void l.run("measure", (e) => U(`${wu}/measure`, {}, "POST", e), i), m = r.usage && {
		...r.usage,
		categories: r.usage.categories.map(ju)
	}, h = m?.categories.filter(Au) ?? [], g = h.filter((e) => s.has(e.key)), _ = (e, t) => {
		if (!e.length) return;
		let n = e.reduce((e, t) => e + t.reclaimable, 0);
		cn({
			title: t,
			body: Y("settings:storageSpace.cleanBody", {
				size: vn(n),
				items: Tn(e.map((e) => Y("settings:storageSpace.cleanItem", {
					label: e.label,
					size: vn(e.reclaimable),
					effect: e.note
				})))
			}),
			confirmLabel: Y("settings:storageSpace.cleanSize", { size: vn(n) }),
			holdToConfirm: !0,
			danger: e.some((e) => e.key === "backups"),
			onConfirm: async () => i(await U(`${wu}/clean`, { categories: e.map((e) => e.key) }))
		});
	}, v = () => void l.run("relocate", async (e) => {
		let t = await Mn(r.data_root, (t) => U(_t, t, "POST", e), "data");
		if (!t) return;
		let n = r.usage ? vn(r.usage.total_bytes) : "";
		await cn({
			title: Y("settings:storageSpace.moveDataDirectory"),
			body: Y("settings:storageSpace.moveConfirm", {
				size: n,
				from: r.data_root,
				to: t
			}),
			confirmLabel: Y("settings:storageSpace.moveDataDirectory"),
			onConfirm: async () => {
				try {
					o(Un(await U(`${wu}/relocate`, { target: t })));
				} catch (e) {
					throw Error(Ou(e));
				}
			}
		});
	}, () => void 0), y = r.relocation.last, b = y && (y.state === "error" || (y.notes?.length ?? 0) > 0 || Date.now() - y.finished_at * 1e3 < Du), x = m?.categories.find((e) => e.key === r.job.category)?.label, S = a || (r.job.state === "cleaning" ? Y("settings:storageSpace.cleaningCategory", { category: x || "" }) : r.job.state === "measuring" ? Y("settings:storageSpace.measuringStatus") : g.length ? Y("settings:storageSpace.selectedSummary", {
		count: g.length,
		size: vn(g.reduce((e, t) => e + t.reclaimable, 0))
	}) : m ? Y("settings:storageSpace.measuredAt", { time: (/* @__PURE__ */ new Date(m.measured_at * 1e3)).toLocaleString(Cn) }) : ""), C = u || !!a, w = (e) => (t) => c((n) => {
		let r = new Set(n);
		return t ? r.add(e) : r.delete(e), r;
	});
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)(B, {
		id: "storageSettings",
		guide: "storage",
		title: Y("settings:diskUsage.title"),
		children: [
			/* @__PURE__ */ (0, Q.jsxs)(ot, { children: [/* @__PURE__ */ (0, Q.jsx)(P, {
				term: Y("settings:shared.dataDirectory"),
				children: /* @__PURE__ */ (0, Q.jsx)(St, {
					path: r.data_root,
					className: "text-body-regular text-text-primary",
					onRevealed: t
				})
			}), /* @__PURE__ */ (0, Q.jsx)(P, {
				term: Y("settings:diskUsage.disk"),
				children: ku(r)
			})] }),
			/* @__PURE__ */ (0, Q.jsxs)(H, {
				divided: !0,
				children: [
					r.job.state === "measuring" ? /* @__PURE__ */ (0, Q.jsx)(Pu, { job: r.job }) : null,
					m?.capacity_error ? /* @__PURE__ */ (0, Q.jsxs)(N, { children: [Y("settings:storageSpace.capacityIncomplete"), m.capacity_error] }) : null,
					m?.allocated_bytes == null ? null : /* @__PURE__ */ (0, Q.jsxs)(I, { children: [
						Y("settings:storageSpace.allocatedOnDisk"),
						" ",
						vn(m.allocated_bytes)
					] }),
					m ? /* @__PURE__ */ (0, Q.jsxs)("div", {
						"data-storage-result": "",
						className: an({
							variant: "outlined",
							padding: "none",
							className: "flex flex-col"
						}),
						children: [/* @__PURE__ */ (0, Q.jsx)("div", {
							className: "border-b border-separator-border p-4",
							children: /* @__PURE__ */ (0, Q.jsx)(mu, { storage: m ? {
								...r,
								usage: m
							} : r })
						}), /* @__PURE__ */ (0, Q.jsx)("div", {
							className: "flex flex-col pl-4",
							children: m.categories.filter((e) => e.files > 0 || !Fu.has(e.key)).map((e) => /* @__PURE__ */ (0, Q.jsx)(Iu, {
								category: e,
								selected: s.has(e.key),
								disabled: C,
								onToggle: w(e.key)
							}, e.key))
						})]
					}) : r.job.state === "measuring" ? null : /* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:diskUsage.emptyHelp") }),
					r.relocation.available ? null : /* @__PURE__ */ (0, Q.jsx)(I, { children: G(r.relocation, "message") }),
					!r.relocation.available && r.relocation.steps?.length ? /* @__PURE__ */ (0, Q.jsx)($e, {
						label: Y("settings:storageSpace.moveOnHost"),
						steps: r.relocation.steps.map(Nu)
					}) : null,
					r.job.error ? /* @__PURE__ */ (0, Q.jsx)(N, { children: G(r.job, "message") }) : null,
					l.error ? /* @__PURE__ */ (0, Q.jsx)(N, { children: l.error }) : null,
					b && y ? y.state === "error" ? /* @__PURE__ */ (0, Q.jsx)(N, { children: Mu(y).join(Y("shell:format.semicolonSeparator")) }) : /* @__PURE__ */ (0, Q.jsx)(I, { children: Mu(y).join(Y("shell:format.semicolonSeparator")) }) : null
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)(F, {
				status: S ? /* @__PURE__ */ (0, Q.jsx)("p", {
					role: a ? "status" : void 0,
					children: S
				}) : null,
				children: [
					m ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(M, {
						variant: "secondary",
						disabled: C || !g.length,
						...W(r.job.state === "cleaning" && g.length > 0),
						onClick: () => _(g, Y("settings:storageSpace.cleanSelectedTitle")),
						children: Y("settings:storageSpace.cleanSelected")
					}), /* @__PURE__ */ (0, Q.jsx)(M, {
						variant: "secondary",
						disabled: C || !h.length,
						onClick: () => _(h, Y("settings:storageSpace.cleanAllTitle")),
						children: Y("settings:storageSpace.cleanAll")
					})] }) : null,
					/* @__PURE__ */ (0, Q.jsx)(M, {
						variant: "secondary",
						disabled: C || !r.relocation.available || !m,
						onClick: v,
						...W(l.busy === "relocate"),
						children: Y("settings:diskUsage.changeLocation")
					}),
					/* @__PURE__ */ (0, Q.jsx)(M, {
						disabled: !!a || r.job.state === "cleaning",
						onClick: p,
						...W(l.busy === "measure" || r.job.state === "measuring"),
						children: Y(m ? "settings:diskUsage.measureAgain" : "settings:diskUsage.measure")
					})
				]
			})
		]
	}), r.budget ? /* @__PURE__ */ (0, Q.jsx)(Cu, {
		initial: r.budget,
		after: i,
		receipt: t
	}) : null] });
}
// src/react/settings/upgrade-repairs.tsx
var Ru = {
	pending: Y("settings:upgradeRepairs.pending"),
	running: Y("settings:upgradeRepairs.repairing"),
	failed: Y("settings:repairCenter.needsRetry"),
	deferred: Y("settings:repairCenter.deferred"),
	review: Y("settings:upgradeRepairs.needsReview"),
	complete: Y("settings:shared.completed"),
	unavailable: Y("settings:upgradeRepairs.unavailable")
}, zu = (e) => Yn("settings:upgradeRepairs.itemCount", { count: e }, { value: /* @__PURE__ */ (0, Q.jsx)(Ge, { value: e }) });
function Bu({ lastCapacityCheckPassed: e = !1 } = {}) {
	let { snapshot: t } = Xn(), [n, r] = (0, Z.useState)(null), i = X();
	(0, Z.useEffect)(() => r(null), [t]);
	let a = n ?? t?.repairs, o = a?.state || "pending", s = a?.message_code === "labels.upgradeRepairs.mediaPaused" && e, c = a?.items.reduce((e, t) => e + (t.pending || 0), 0) || 0, l = a?.items.reduce((e, t) => e + (t.failed || 0), 0) || 0, u = a?.items.reduce((e, t) => e + (t.deferred || 0), 0) || 0, d = a?.items.reduce((e, t) => e + (t.review_count || 0), 0) || 0;
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		id: "upgradeRepairs",
		title: Y("settings:upgradeRepairs.title"),
		aside: /* @__PURE__ */ (0, Q.jsx)(Kt, {
			tone: o === "failed" ? "error" : o === "running" ? "progress" : o === "review" ? "warning" : o === "complete" ? "success" : "neutral",
			children: /* @__PURE__ */ (0, Q.jsx)("span", {
				"data-copy-key": `upgradeRepairs.${o}.status`,
				children: Ru[o] || Y("settings:shared.notFound")
			}, o)
		}),
		children: [
			/* @__PURE__ */ (0, Q.jsxs)(ot, { children: [
				/* @__PURE__ */ (0, Q.jsx)(P, {
					term: Y("settings:upgradeRepairs.toDo"),
					children: /* @__PURE__ */ (0, Q.jsx)("span", { children: zu(c) })
				}),
				/* @__PURE__ */ (0, Q.jsx)(P, {
					term: Y("settings:shared.failed"),
					children: /* @__PURE__ */ (0, Q.jsx)("span", { children: zu(l) })
				}),
				u ? /* @__PURE__ */ (0, Q.jsx)(P, {
					term: Y("settings:upgradeRepairs.deferred"),
					children: /* @__PURE__ */ (0, Q.jsx)("span", { children: zu(u) })
				}) : null,
				/* @__PURE__ */ (0, Q.jsx)(P, {
					term: Y("settings:upgradeRepairs.toReview"),
					children: /* @__PURE__ */ (0, Q.jsx)("span", { children: zu(d) })
				})
			] }),
			s && !i.error ? /* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:upgradeRepairs.capacityReady") }) }) : a?.message || i.error ? /* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsx)(N, { children: i.error || G(a, "message") }) }) : null,
			o === "running" ? /* @__PURE__ */ (0, Q.jsxs)(H, { children: [/* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:upgradeRepairs.runningHelp") }), /* @__PURE__ */ (0, Q.jsx)(Yt, {})] }) : null,
			o === "deferred" ? /* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:upgradeRepairs.deferredHelp") }) }) : null,
			/* @__PURE__ */ (0, Q.jsxs)(F, {
				status: d ? /* @__PURE__ */ (0, Q.jsx)(at, {
					href: "/api/configuration/upgrade-repairs/review",
					children: Y("settings:upgradeRepairs.downloadReviewLog")
				}) : null,
				children: [/* @__PURE__ */ (0, Q.jsx)(ft, {
					href: Dt,
					size: "small",
					trailingIcon: xn,
					children: Y("settings:upgradeRepairs.repairCenterLink")
				}), /* @__PURE__ */ (0, Q.jsx)(M, {
					size: "small",
					variant: "secondary",
					disabled: !a?.available || o === "running" || !!i.busy || !l && o !== "failed",
					onClick: () => void i.run("retry", (e) => U("/api/configuration/upgrade-repairs/retry", {}, "POST", e), (e) => {
						r(e), on();
					}),
					children: Y("settings:upgradeRepairs.retryFailed")
				})]
			})
		]
	});
}
// src/react/settings/maintenance-settings.tsx
var Vu = [
	["6", Y("settings:automaticUpdates.every6Hours")],
	["24", Y("settings:automaticUpdates.daily")],
	["168", Y("settings:automaticUpdates.weekly")]
];
function Hu({ entry: e, children: t }) {
	return /* @__PURE__ */ (0, Q.jsxs)("section", {
		id: e.id,
		"aria-labelledby": `${e.id}-title`,
		className: "flex min-w-0 flex-col gap-3",
		children: [/* @__PURE__ */ (0, Q.jsx)("h3", {
			id: `${e.id}-title`,
			className: "px-3 text-title-3-medium text-text-primary",
			children: /* @__PURE__ */ (0, Q.jsx)("span", { children: e.label })
		}), /* @__PURE__ */ (0, Q.jsx)("div", {
			className: "flex min-w-0 flex-col gap-6",
			children: t
		})]
	});
}
function Uu({ data: e, receipt: t, reopenTutorial: n, active: r }) {
	let i = {
		id: "maintenance-updates",
		label: Y("settings:maintenanceGroups.updates")
	}, a = {
		id: "maintenance-runtime",
		label: Y("settings:maintenanceGroups.runtime")
	}, o = {
		id: "maintenance-backups",
		label: Y("settings:maintenanceGroups.backups")
	}, s = {
		id: "maintenance-privacy",
		label: Y("settings:maintenanceGroups.privacy")
	}, c = [
		i,
		a,
		...e.storage ? [o] : [],
		s,
		...e.uninstall ? [{
			id: "uninstallPeach",
			label: Y("settings:uninstall.title")
		}] : []
	];
	return /* @__PURE__ */ (0, Q.jsxs)(or, {
		inline: !0,
		label: Y("settings:configurationPage.contents"),
		entries: c,
		children: [
			/* @__PURE__ */ (0, Q.jsxs)(Hu, {
				entry: i,
				children: [
					e.updates ? /* @__PURE__ */ (0, Q.jsx)(jc, {
						initial: e.updates,
						initialJob: e.update_job
					}) : null,
					e.automatic_updates ? /* @__PURE__ */ (0, Q.jsx)(Gu, {
						initial: e.automatic_updates,
						receipt: t
					}) : null,
					/* @__PURE__ */ (0, Q.jsx)(Bu, { lastCapacityCheckPassed: e.storage?.budget?.last_check?.paused === !1 })
				]
			}),
			/* @__PURE__ */ (0, Q.jsxs)(Hu, {
				entry: a,
				children: [
					/* @__PURE__ */ (0, Q.jsx)(ec, {
						active: r,
						initial: e.startup,
						receipt: t
					}),
					e.storage ? /* @__PURE__ */ (0, Q.jsx)(_c, { receipt: t }) : null,
					e.storage ? /* @__PURE__ */ (0, Q.jsx)(Lu, {
						initial: e.storage,
						receipt: t,
						active: r
					}) : null,
					/* @__PURE__ */ (0, Q.jsx)(Ku, {
						facts: e.facts,
						receipt: t
					}),
					/* @__PURE__ */ (0, Q.jsx)(Wu, {
						receipt: t,
						reopenTutorial: n
					})
				]
			}),
			e.storage ? /* @__PURE__ */ (0, Q.jsxs)(Hu, {
				entry: o,
				children: [/* @__PURE__ */ (0, Q.jsx)(cc, { receipt: t }), /* @__PURE__ */ (0, Q.jsx)(Lc, { receipt: t })]
			}) : null,
			e.remote_reporting ? /* @__PURE__ */ (0, Q.jsx)(Hu, {
				entry: s,
				children: /* @__PURE__ */ (0, Q.jsx)(B, {
					guide: "diagnostics-reporting",
					title: Y("settings:dataSharing.diagnosticsTitle"),
					children: /* @__PURE__ */ (0, Q.jsx)(Bc, {
						initial: e.remote_reporting,
						receipt: t
					})
				})
			}) : null,
			e.uninstall ? /* @__PURE__ */ (0, Q.jsx)(qu, {
				uninstall: e.uninstall,
				receipt: t
			}) : null
		]
	});
}
function Wu({ reopenTutorial: e }) {
	return /* @__PURE__ */ (0, Q.jsx)("section", {
		"aria-label": Y("settings:tour.guidedTour"),
		className: "w-full",
		children: /* @__PURE__ */ (0, Q.jsx)(Ht, { children: /* @__PURE__ */ (0, Q.jsx)(z, { children: /* @__PURE__ */ (0, Q.jsx)(V, {
			label: Y("settings:tour.guidedTour"),
			description: Y("settings:tour.reopenDescription"),
			children: /* @__PURE__ */ (0, Q.jsx)(M, {
				variant: "secondary",
				onClick: () => void e(),
				children: Y("settings:tour.reopen")
			})
		}) }) })
	});
}
function Gu({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.mode), [i, a] = (0, Z.useState)(e.interval_hours), o = X(e.error ? G(e, "error") : e.error), s = (r) => {
		r.preventDefault(), e.available && o.run("save", (e) => U("/api/configuration/automatic-updates", {
			mode: n,
			interval_hours: i
		}, "POST", e), () => t(Y("settings:shared.settingsSaved")));
	}, c = Y(e.available ? "settings:autoUpdate.autoCheckHelp" : "settings:automaticUpdates.needsTray");
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		id: "automaticUpdates",
		guide: "automatic-updates",
		title: Y("settings:autoUpdate.title"),
		onSubmit: s,
		children: [
			/* @__PURE__ */ (0, Q.jsxs)(z, { children: [
				/* @__PURE__ */ (0, Q.jsx)(V, {
					label: Y("settings:autoUpdate.autoCheck"),
					description: c,
					children: /* @__PURE__ */ (0, Q.jsx)(qt, {
						"aria-label": Y("settings:autoUpdate.autoCheck"),
						isSelected: n !== "off",
						isDisabled: !e.available,
						onChange: (e) => r(e ? "check" : "off")
					})
				}),
				/* @__PURE__ */ (0, Q.jsx)(V, {
					label: Y("settings:autoUpdate.frequency"),
					children: /* @__PURE__ */ (0, Q.jsx)(zt, {
						"aria-label": Y("settings:autoUpdate.frequency"),
						selectedKey: String(i),
						isDisabled: !e.available || n === "off",
						onSelectionChange: (e) => {
							e !== null && a(Number(e));
						},
						children: Vu.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(Vt, {
							id: e,
							children: t
						}, e))
					})
				}),
				/* @__PURE__ */ (0, Q.jsx)(V, {
					label: Y("settings:autoUpdate.autoDownload"),
					description: Y("settings:autoUpdate.autoDownloadHelp"),
					children: /* @__PURE__ */ (0, Q.jsx)(qt, {
						"aria-label": Y("settings:autoUpdate.autoDownload"),
						isSelected: n === "download",
						isDisabled: !e.available || !e.download_available || n === "off",
						onChange: (e) => r(e ? "download" : "check")
					})
				})
			] }),
			o.error ? /* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(N, { children: o.error })
			}) : null,
			/* @__PURE__ */ (0, Q.jsx)(F, { children: /* @__PURE__ */ (0, Q.jsx)(M, {
				type: "submit",
				disabled: !e.available,
				...W(o.busy === "save"),
				children: Y("settings:shared.saveSettings")
			}) })
		]
	});
}
function Ku({ facts: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(null), i = n ?? e, a = X(), o = (e) => void a.run(e, (t) => U("/api/configuration/media-tools", { tool: e }, "POST", t), (e) => {
		r(e.facts.map(On)), t(Un(e) || e.message);
	});
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		guide: "facts",
		title: Y("settings:runtimeInfo.title"),
		children: [/* @__PURE__ */ (0, Q.jsx)(ot, { children: i.map(({ term: e, value: t, install_tool: n, download_url: r, download_label: i }) => /* @__PURE__ */ (0, Q.jsx)(P, {
			term: e,
			children: n ? /* @__PURE__ */ (0, Q.jsxs)("span", {
				className: "flex min-w-0 items-center gap-3",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", {
					className: "min-w-0",
					children: t
				}), /* @__PURE__ */ (0, Q.jsx)(M, {
					size: "small",
					className: "shrink-0",
					onClick: () => o(n),
					...W(a.busy === n),
					children: Y("settings:shared.install")
				})]
			}) : /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [t, r ? /* @__PURE__ */ (0, Q.jsx)(at, {
				href: r,
				children: i
			}) : null] })
		}, e)) }), a.error ? /* @__PURE__ */ (0, Q.jsx)(N, { children: a.error }) : null]
	});
}
function qu({ uninstall: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(!1), [i, a] = (0, Z.useState)(""), o = () => void cn({
		title: Y("settings:uninstall.title"),
		holdToConfirm: !0,
		danger: !0,
		body: Y(n ? "settings:uninstall.confirmFull" : "settings:uninstall.confirmAppOnly"),
		confirmLabel: Y("settings:uninstall.title"),
		onConfirm: async () => {
			let e = await U("/api/configuration/uninstall", {
				delete_data: n,
				confirmation: "uninstall-peach"
			});
			a(Un(e) || e.message);
		}
	}), s = i || G(e, "message"), c = [.../* @__PURE__ */ new Set([e.data_root, ...e.directories])];
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		id: "uninstallPeach",
		guide: "uninstall",
		title: Y("settings:uninstall.title"),
		children: [
			e.available ? /* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:uninstall.help") }) }) : null,
			/* @__PURE__ */ (0, Q.jsx)(z, { children: /* @__PURE__ */ (0, Q.jsx)(V, {
				label: Y("settings:uninstall.full"),
				description: Y("settings:uninstall.fullHelp"),
				children: /* @__PURE__ */ (0, Q.jsx)(qt, {
					"aria-label": Y("settings:uninstall.full"),
					isSelected: n,
					isDisabled: !e.full_available || !!i,
					onChange: r
				})
			}) }),
			/* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(et, {
					summary: Y("settings:shared.dataDirectory"),
					children: c.map((e) => /* @__PURE__ */ (0, Q.jsx)(St, {
						path: e,
						className: "text-body-2-regular text-text-secondary",
						onRevealed: t
					}, e))
				})
			}),
			/* @__PURE__ */ (0, Q.jsx)(F, {
				status: s ? /* @__PURE__ */ (0, Q.jsx)("p", {
					role: i ? "status" : void 0,
					children: s
				}) : null,
				children: /* @__PURE__ */ (0, Q.jsx)(M, {
					variant: "secondary",
					disabled: !e.available || !!i,
					onClick: o,
					children: Y("settings:uninstall.title")
				})
			})
		]
	});
}
// src/react/restart-redirect.ts
var Ju = 8e3;
// src/react/settings/configuration-contents.tsx
function Yu({ entries: e }) {
	let t = e.filter((e) => !!e);
	return t.length ? /* @__PURE__ */ (0, Q.jsx)(or, {
		inline: !0,
		label: Y("settings:configurationPage.contents"),
		entries: t,
		children: t.map(({ id: e, content: t }) => /* @__PURE__ */ (0, Q.jsx)("div", {
			id: e,
			className: "flex min-w-0 flex-col gap-6",
			children: t
		}, e))
	}) : null;
}
// src/react/settings/code-pattern-settings.tsx
var Xu = "^\\+{3}\\s*(?<code>FC2-PPV-\\d+)\n\\[(?<code>[A-Z]+-\\d+)\\]";
function Zu({ receipt: e }) {
	let t = er({
		queryKey: Mt,
		queryFn: ({ signal: e }) => hn(e)
	}), [n, r] = (0, Z.useState)(null), i = X(), a = n ?? (t.data?.codePatterns ?? []).join("\n"), o = i.error || (t.error ? K(t.error) : "");
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		guide: "codes",
		title: Y("settings:codePatterns.title"),
		onSubmit: (t) => {
			t.preventDefault();
			let n = a.split("\n").map((e) => e.trim()).filter(Boolean);
			i.run("save", (e) => U(Nt, { codePatterns: n }, "POST", e), (t) => {
				q.setQueryData(Mt, t), r(null), e(Y("settings:shared.settingsSaved"));
			});
		},
		children: [/* @__PURE__ */ (0, Q.jsxs)(H, { children: [/* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:codePatterns.help") }), /* @__PURE__ */ (0, Q.jsx)(Zt, {
			id: "codePatternSetting",
			"aria-label": Y("settings:codePatterns.title"),
			rows: 3,
			autoResize: !0,
			maxRows: 12,
			spellCheck: "false",
			autoComplete: "off",
			placeholder: Xu,
			value: a,
			isDisabled: !t.data,
			isInvalid: !!o,
			hint: o || void 0,
			onChange: r
		})] }), /* @__PURE__ */ (0, Q.jsx)(F, { children: /* @__PURE__ */ (0, Q.jsx)(M, {
			type: "submit",
			...W(i.busy === "save"),
			children: Y("settings:shared.saveSettings")
		}) })]
	});
}
// src/react/settings/service-preferences.tsx
var Qu = [
	["off", Y("settings:timelineThumbnails.off")],
	["precise", Y("settings:timelineThumbnails.precise")],
	["coarse", Y("settings:timelineThumbnails.coarse")]
], $u = [
	{
		key: "sourceBudgetRequests",
		fallback: 6e3,
		choices: [
			1500,
			3e3,
			6e3,
			12e3,
			24e3,
			48e3
		],
		label: () => Y("settings:sourceBudget.requests"),
		help: () => Y("settings:sourceBudget.requestsHelp"),
		option: (e) => Y("settings:sourceBudget.requestCount", { count: e })
	},
	{
		key: "sourceBudgetHours",
		fallback: 4,
		choices: [
			1,
			2,
			4,
			8,
			12,
			24
		],
		label: () => Y("settings:sourceBudget.hours"),
		help: () => void 0,
		option: (e) => Y("settings:sourceBudget.hourCount", { count: e })
	},
	{
		key: "sourceBudgetGigabytes",
		fallback: 1,
		choices: [
			1,
			2,
			4,
			8,
			16
		],
		label: () => Y("settings:sourceBudget.gigabytes"),
		help: () => void 0,
		option: (e) => Y("settings:sourceBudget.gigabyteCount", { count: e })
	}
];
function ed({ receipt: e }) {
	let t = er({
		queryKey: Mt,
		queryFn: ({ signal: e }) => hn(e)
	}), n = nr(), r = n.error || t.error, i = !t.data || n.isPending;
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		title: Y("settings:taskSpeed.title"),
		children: [/* @__PURE__ */ (0, Q.jsxs)(z, { children: [/* @__PURE__ */ (0, Q.jsx)(V, {
			label: Y("settings:taskSpeed.defaultSpeed"),
			description: Y("settings:taskSpeed.defaultSpeedHelp"),
			children: /* @__PURE__ */ (0, Q.jsx)(Ct, {
				value: t.data?.taskSpeedMode || "standard",
				busy: i,
				onChange: (t) => n.mutate({ taskSpeedMode: t }, { onSuccess: () => e(Y("settings:taskSpeed.saved")) })
			})
		}), $u.map((r) => /* @__PURE__ */ (0, Q.jsx)(V, {
			label: r.label(),
			description: r.help(),
			children: /* @__PURE__ */ (0, Q.jsx)("div", {
				id: `${r.key}Setting`,
				className: "shrink-0",
				children: /* @__PURE__ */ (0, Q.jsx)(zt, {
					"aria-label": r.label(),
					selectedKey: String(t.data?.[r.key] ?? r.fallback),
					isDisabled: i,
					onSelectionChange: (t) => {
						t !== null && n.mutate({ [r.key]: Number(t) }, { onSuccess: () => e(Y("settings:sourceBudget.saved")) });
					},
					children: r.choices.map((e) => /* @__PURE__ */ (0, Q.jsx)(Vt, {
						id: String(e),
						children: r.option(e)
					}, e))
				})
			})
		}, r.key))] }), r ? /* @__PURE__ */ (0, Q.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, Q.jsx)(N, { children: K(r) })
		}) : null]
	});
}
function td({ epoch: e = 0, disabled: t = !1 }) {
	let n = er({
		queryKey: Jt,
		queryFn: ({ signal: e }) => _n(e),
		refetchOnMount: "always"
	}), r = rr(), i = r.reset;
	(0, Z.useEffect)(() => {
		i();
	}, [e, i]);
	let a = n.data, o = r.error || n.error;
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
		/* @__PURE__ */ (0, Q.jsx)(z, { children: /* @__PURE__ */ (0, Q.jsx)(V, {
			label: Y("settings:videoPreviews.timeline"),
			description: Y("settings:videoPreviews.timelineHelp"),
			children: /* @__PURE__ */ (0, Q.jsx)("div", {
				id: "videoThumbnailSetting",
				children: /* @__PURE__ */ (0, Q.jsx)(zt, {
					"aria-label": Y("settings:timelineThumbnails.interval"),
					selectedKey: a?.mode || "off",
					isDisabled: t || !a || n.isFetching || r.isPending,
					onSelectionChange: (e) => {
						e !== null && r.mutate(String(e));
					},
					children: Qu.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(Vt, {
						id: e,
						children: t
					}, e))
				})
			})
		}) }),
		r.isPending || a?.status === "running" ? /* @__PURE__ */ (0, Q.jsxs)(H, {
			divided: !0,
			children: [r.isPending ? /* @__PURE__ */ (0, Q.jsx)(Xt, {
				embedded: !0,
				kind: "gather",
				label: Y("settings:shared.saving")
			}) : /* @__PURE__ */ (0, Q.jsx)(Xt, {
				embedded: !0,
				kind: tn("timeline-thumbnails"),
				label: Y("settings:timelineThumbnails.generating")
			}), r.isPending ? null : /* @__PURE__ */ (0, Q.jsx)(Yt, {})]
		}) : null,
		o ? /* @__PURE__ */ (0, Q.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, Q.jsx)(N, { children: K(o) })
		}) : null
	] });
}
// src/react/settings/media-processing-settings.tsx
function nd({ receipt: e }) {
	let t = er({
		queryKey: pt,
		queryFn: ({ signal: e }) => mn(e)
	}), n = X(), r = n.error || (t.error ? K(t.error) : ""), i = !t.data || t.isFetching || !!n.busy;
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		guide: "preview",
		title: Y("settings:videoPreviews.title"),
		children: [
			/* @__PURE__ */ (0, Q.jsx)(z, { children: /* @__PURE__ */ (0, Q.jsx)(V, {
				label: Y("settings:videoPreviews.generate"),
				description: Y("settings:videoPreviews.generateHelp"),
				children: /* @__PURE__ */ (0, Q.jsx)(qt, {
					"aria-label": Y("settings:videoPreviews.generate"),
					isSelected: !!t.data && !t.data.metadata_only,
					isDisabled: i,
					onChange: (t) => void n.run("save", (e) => U(mt, { metadata_only: !t }, "POST", e), (t) => {
						q.setQueryData(pt, t), q.invalidateQueries({ queryKey: Jt }), q.invalidateQueries({ queryKey: ut }), e(t.metadata_only ? Y("settings:videoPreview.turnedOff") : Y("settings:videoPreview.turnedOn"));
					})
				})
			}) }),
			/* @__PURE__ */ (0, Q.jsx)(td, { disabled: !t.data || t.data.metadata_only || !!n.busy }),
			/* @__PURE__ */ (0, Q.jsx)(z, { children: /* @__PURE__ */ (0, Q.jsx)(V, {
				label: Y("settings:videoPreviews.decoder"),
				description: Y("settings:videoPreviews.decoderHelp"),
				children: /* @__PURE__ */ (0, Q.jsx)("div", {
					id: "previewAccelerationSetting",
					children: /* @__PURE__ */ (0, Q.jsxs)(Rt, {
						"aria-label": Y("settings:videoPreviews.decoder"),
						selectedKey: t.data?.preview_acceleration || "auto",
						isDisabled: i || !!t.data?.metadata_only,
						onSelectionChange: (t) => {
							t !== null && n.run("preview_acceleration", (e) => U(mt, { preview_acceleration: String(t) }, "POST", e), (t) => {
								q.setQueryData(pt, t), e(Y("settings:videoPreview.decodingSaved"));
							});
						},
						children: [/* @__PURE__ */ (0, Q.jsx)(Bt, {
							id: "auto",
							glyph: bn,
							children: Y("settings:videoProcessing.autoHardwareFirst")
						}), /* @__PURE__ */ (0, Q.jsx)(Bt, {
							id: "software",
							glyph: Jn,
							children: Y("settings:videoPreview.softwareDecoding")
						})]
					})
				})
			}) }),
			n.busy ? /* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(Xt, {
					embedded: !0,
					kind: "gather",
					label: Y("settings:shared.saving")
				})
			}) : null,
			r ? /* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(N, { children: r })
			}) : null
		]
	});
}
var rd = [
	0,
	1080,
	720,
	480
];
function id({ receipt: e }) {
	let t = er({
		queryKey: pt,
		queryFn: ({ signal: e }) => mn(e)
	}), n = X(), r = n.error || (t.error ? K(t.error) : ""), i = !t.data || t.isFetching || !!n.busy;
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		guide: "transcode",
		title: Y("settings:transcoding.title"),
		children: [
			/* @__PURE__ */ (0, Q.jsxs)(z, { children: [/* @__PURE__ */ (0, Q.jsx)(V, {
				label: Y("settings:transcoding.mode"),
				children: /* @__PURE__ */ (0, Q.jsx)("div", {
					id: "playbackAccelerationSetting",
					children: /* @__PURE__ */ (0, Q.jsxs)(Rt, {
						"aria-label": Y("settings:transcoding.mode"),
						selectedKey: t.data?.playback_acceleration || "auto",
						isDisabled: i,
						onSelectionChange: (t) => {
							t !== null && n.run("playback_acceleration", (e) => U(mt, { playback_acceleration: String(t) }, "POST", e), (t) => {
								q.setQueryData(pt, t), e(Y("settings:playbackTranscode.saved"));
							});
						},
						children: [/* @__PURE__ */ (0, Q.jsx)(Bt, {
							id: "auto",
							glyph: bn,
							children: Y("settings:videoProcessing.autoHardwareFirst")
						}), /* @__PURE__ */ (0, Q.jsx)(Bt, {
							id: "software",
							glyph: Jn,
							children: Y("settings:playbackTranscode.software")
						})]
					})
				})
			}), /* @__PURE__ */ (0, Q.jsx)(V, {
				label: Y("settings:transcoding.quality"),
				description: Y("settings:transcoding.qualityHelp"),
				children: /* @__PURE__ */ (0, Q.jsx)("div", {
					id: "playbackQualitySetting",
					children: /* @__PURE__ */ (0, Q.jsx)(Rt, {
						"aria-label": Y("settings:transcoding.quality"),
						selectedKey: String(t.data?.playback_max_height ?? 0),
						isDisabled: i,
						onSelectionChange: (t) => {
							t !== null && n.run("playback_max_height", (e) => U(mt, { playback_max_height: Number(t) }, "POST", e), (t) => {
								q.setQueryData(pt, t), e(Y("settings:playbackTranscode.qualitySaved"));
							});
						},
						children: rd.map((e) => /* @__PURE__ */ (0, Q.jsx)(Bt, {
							id: String(e),
							children: e ? Y("settings:transcoding.qualityHeight", { height: e }) : Y("settings:transcoding.original")
						}, e))
					})
				})
			})] }),
			n.busy ? /* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(Xt, {
					embedded: !0,
					kind: "gather",
					label: Y("settings:shared.saving")
				})
			}) : null,
			r ? /* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(N, { children: r })
			}) : null
		]
	});
}
// src/react/settings/library-icon-picker.tsx
var ad = [
	["", Y("settings:libraryIcons.auto")],
	["hard-drive", Y("settings:libraryIcons.hardDrive")],
	["database", Y("settings:libraryIcons.database")],
	["heart", Y("settings:libraryIcons.crush")],
	["heart-hand", Y("settings:libraryIcons.intimate")],
	["flame", Y("settings:libraryIcons.passion")],
	["cherry", Y("settings:libraryIcons.cherry")],
	["lollipop", Y("settings:libraryIcons.sweetie")],
	["candy", Y("settings:libraryIcons.candy")],
	["banana", Y("settings:libraryIcons.banana")],
	["droplets", Y("settings:libraryIcons.wet")],
	["venus", Y("settings:libraryIcons.female")],
	["mars", Y("settings:libraryIcons.male")],
	["venus-and-mars", Y("settings:libraryIcons.couple")],
	["gem", Y("settings:libraryIcons.featured")],
	["crown", Y("settings:libraryIcons.queen")],
	["ribbon", Y("settings:libraryIcons.ribbon")],
	["shirt", Y("settings:libraryIcons.uniform")],
	["graduation-cap", Y("settings:libraryIcons.student")],
	["stethoscope", Y("settings:libraryIcons.nurse")],
	["glasses", Y("settings:libraryIcons.glasses")],
	["footprints", Y("settings:libraryIcons.footprints")],
	["hand", Y("settings:libraryIcons.hands")],
	["flower", Y("settings:libraryIcons.flower")],
	["venetian-mask", Y("settings:libraryIcons.cosplay")],
	["rabbit", Y("settings:libraryIcons.bunnyGirl")],
	["paw-print", Y("settings:libraryIcons.animalEars")],
	["dumbbell", Y("settings:libraryIcons.fitness")],
	["bed-double", Y("settings:libraryIcons.bedroom")],
	["bath", Y("settings:libraryIcons.bathroom")],
	["key-round", Y("settings:libraryIcons.private")],
	["wine", Y("settings:libraryIcons.tipsy")],
	["cigarette", Y("settings:libraryIcons.smoking")],
	["moon", Y("settings:libraryIcons.night")],
	["sparkles", Y("settings:libraryIcons.fantasy")],
	["camera", Y("settings:libraryIcons.photoShoot")],
	["video", Y("settings:libraryIcons.videos")],
	["film", Y("settings:libraryIcons.movies")],
	["image", Y("settings:libraryIcons.imageSets")],
	["gamepad-2", Y("settings:libraryIcons.games")],
	["star", Y("settings:libraryIcons.favorites")],
	["tags", Y("settings:libraryIcons.topics")]
];
function od(e) {
	let t = e === "local" ? "" : ht[e];
	return t ? [t, Y("settings:libraryIcons.auto")] : ["hard-drive", Y("settings:libraryIcons.default")];
}
var sd = "auto";
function cd({ value: e, label: t, kind: n = "local", onChange: r }) {
	let i = (0, Z.useRef)(null), [a, o] = (0, Z.useState)(!1), [s, c] = (0, Z.useState)(e), [l, u] = od(n);
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(M, {
		ref: i,
		variant: "secondary",
		className: "self-start",
		"aria-label": t,
		"aria-haspopup": "dialog",
		"aria-expanded": a,
		onClick: () => {
			c(e), o(!0);
		},
		children: /* @__PURE__ */ (0, Q.jsxs)("span", {
			"data-icon-choice": !0,
			className: "flex items-center gap-2",
			children: [/* @__PURE__ */ (0, Q.jsx)(Gt, { mark: e || l }), ((e) => e && ad.find(([t]) => t === e)?.[1] || u)(e)]
		})
	}), /* @__PURE__ */ (0, Q.jsx)(k, {
		triggerRef: i,
		isOpen: a,
		onOpenChange: o,
		placement: "bottom start",
		offset: 4,
		className: gt,
		children: /* @__PURE__ */ (0, Q.jsxs)(Re, {
			"aria-label": Y("settings:libraryIcons.dialogLabel", { label: t }),
			className: "flex w-72 flex-col gap-3 outline-none",
			children: [
				/* @__PURE__ */ (0, Q.jsx)(h, {
					slot: "title",
					className: "px-1 text-body-medium text-text-primary",
					children: Y("settings:libraryIcons.title")
				}),
				/* @__PURE__ */ (0, Q.jsx)(Ve, {
					"aria-label": Y("settings:libraryIcons.choices"),
					value: s || sd,
					onChange: (e) => c(e === sd ? "" : e),
					className: "inline-grid grid-cols-7 gap-1",
					children: ad.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(He, {
						value: e || sd,
						"aria-label": e ? t : u,
						className: "flex h-10 cursor-pointer items-center justify-center rounded-lg text-foreground-icon-secondary outline-none hover:bg-dropdown-item-hover-background focus-visible:ring-2 focus-visible:ring-border-focus-ring data-selected:bg-dropdown-item-hover-background data-selected:text-text-primary",
						children: /* @__PURE__ */ (0, Q.jsx)(Gt, { mark: e || l })
					}, e || sd))
				}),
				/* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex justify-end gap-2 border-t border-separator-border pt-2.5",
					children: [/* @__PURE__ */ (0, Q.jsx)(M, {
						variant: "secondary",
						onClick: () => o(!1),
						children: Y("settings:shared.cancel")
					}), /* @__PURE__ */ (0, Q.jsx)(M, {
						disabled: s === e,
						onClick: () => {
							r(s), o(!1);
						},
						children: Y("settings:shared.apply")
					})]
				})
			]
		})
	})] });
}
// src/react/settings/library-policy-settings.tsx
var ld = [
	["probe", Y("settings:libraryPolicy.stepProbe")],
	["metadata", Y("settings:libraryPolicy.stepMetadata")],
	["cover", Y("settings:libraryPolicy.stepCovers")],
	["people", Y("settings:libraryPolicy.stepAvatars")],
	["preview", Y("settings:libraryPolicy.stepContactSheet")]
], ud = [
	"probe",
	"metadata",
	"cover",
	"people",
	"preview"
], dd = [
	[
		"auto",
		Y("settings:libraryPolicy.auto"),
		Y("settings:libraryPolicy.autoHint")
	],
	[
		"local",
		Y("settings:libraryPolicy.localOnly"),
		Y("settings:libraryPolicy.localHint")
	],
	[
		"custom",
		Y("settings:shared.custom"),
		Y("settings:libraryPolicy.customHint")
	]
];
function fd() {
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		"data-policy-legend": "",
		className: "flex flex-col gap-1",
		children: [/* @__PURE__ */ (0, Q.jsx)(I, { children: xt }), /* @__PURE__ */ (0, Q.jsxs)(et, {
			summary: Y("settings:libraryPolicy.compare"),
			children: [/* @__PURE__ */ (0, Q.jsxs)("table", {
				"data-policy-matrix": "",
				className: "text-body-2-regular",
				children: [/* @__PURE__ */ (0, Q.jsx)("thead", { children: /* @__PURE__ */ (0, Q.jsxs)("tr", { children: [/* @__PURE__ */ (0, Q.jsx)("th", {
					scope: "col",
					children: /* @__PURE__ */ (0, Q.jsx)(Ie, { children: Y("settings:libraryPolicy.step") })
				}), vt.map((e) => /* @__PURE__ */ (0, Q.jsx)("th", {
					scope: "col",
					children: e
				}, e))] }) }), /* @__PURE__ */ (0, Q.jsx)("tbody", { children: bt.map(([e, ...t]) => /* @__PURE__ */ (0, Q.jsxs)("tr", { children: [/* @__PURE__ */ (0, Q.jsx)("th", {
					scope: "row",
					children: e
				}), t.map((e, t) => /* @__PURE__ */ (0, Q.jsx)("td", {
					"data-policy-cell": e === "✓" ? "on" : e === "—" ? "off" : "choice",
					children: e === "✓" ? /* @__PURE__ */ (0, Q.jsx)("span", {
						"aria-label": Y("settings:libraryPolicy.included"),
						children: "✓"
					}) : e === "—" ? /* @__PURE__ */ (0, Q.jsx)("span", {
						"aria-label": Y("settings:libraryPolicy.notIncluded"),
						children: "—"
					}) : e
				}, vt[t]))] }, e)) })]
			}), /* @__PURE__ */ (0, Q.jsx)(I, { children: yt })]
		})]
	});
}
function pd({ name: e, value: t, onChange: n }) {
	return /* @__PURE__ */ (0, Q.jsx)(Rt, {
		"data-guide-target": "library-policy",
		className: "w-full",
		"aria-label": Y("settings:libraryPolicy.modeLabel", { name: e }),
		selectedKey: t,
		prefix: Y("settings:libraryPolicy.mode"),
		renderValue: /* @__PURE__ */ (0, Q.jsx)("span", {
			className: "truncate",
			children: dd.find(([e]) => e === t)?.[1]
		}),
		onSelectionChange: (e) => n(String(e)),
		children: dd.map(([e, t, n]) => /* @__PURE__ */ (0, Q.jsx)(Bt, {
			id: e,
			textValue: t,
			children: /* @__PURE__ */ (0, Q.jsxs)("span", {
				className: "flex min-w-0 flex-col",
				children: [/* @__PURE__ */ (0, Q.jsx)("span", { children: t }), /* @__PURE__ */ (0, Q.jsx)("span", {
					className: "text-body-2-regular text-text-secondary whitespace-normal",
					children: n
				})]
			})
		}, e))
	});
}
function md({ name: e, value: t, onChange: n, previewsOff: r = !1 }) {
	return /* @__PURE__ */ (0, Q.jsxs)(et, {
		defaultOpen: !0,
		summary: Y("settings:libraryPolicy.stepsSummary", {
			name: e,
			selected: t.length,
			total: ld.length
		}),
		children: [/* @__PURE__ */ (0, Q.jsx)("div", {
			className: "flex flex-wrap gap-x-6 gap-y-2",
			role: "group",
			"aria-label": Y("settings:libraryPolicy.stepsLabel", { name: e }),
			children: ld.map(([e, i]) => /* @__PURE__ */ (0, Q.jsx)(Ze, {
				isSelected: t.includes(e),
				isDisabled: r && e === "preview",
				onChange: (r) => n(r ? [...t, e] : t.filter((t) => t !== e)),
				children: i
			}, e))
		}), r ? /* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:libraryPolicy.previewsOff") }) : null]
	});
}
function hd({ id: e, name: t, value: n, onChange: r }) {
	let i = (0, Z.useRef)(null), [a, o] = (0, Z.useState)(!1), s = Ue.find(([e]) => e === n)?.[1] || Y("settings:libraryColor.none"), c = (t) => {
		r(t), Pn(e, t), o(!1);
	};
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsxs)("button", {
		ref: i,
		type: "button",
		className: "text-body-medium",
		"data-glow-chip": "",
		"data-library-color-trigger": "",
		"aria-haspopup": "dialog",
		"aria-expanded": a,
		"aria-label": Y("settings:libraryColor.triggerLabel", {
			name: t || Y("settings:mediaLibraries.untitled"),
			color: s
		}),
		title: s,
		onClick: () => o(!0),
		children: [
			/* @__PURE__ */ (0, Q.jsx)("span", {
				"aria-hidden": !0,
				className: "text-text-tertiary",
				children: Y("settings:libraryColor.label")
			}),
			n ? /* @__PURE__ */ (0, Q.jsx)("span", {
				"data-glow-ball": "",
				"aria-hidden": "true",
				"data-accent-ball": n
			}) : /* @__PURE__ */ (0, Q.jsx)("span", {
				"data-glow-ball": "",
				"data-library-none": "",
				"aria-hidden": "true"
			}),
			/* @__PURE__ */ (0, Q.jsx)("span", { children: s })
		]
	}), /* @__PURE__ */ (0, Q.jsx)(le, {
		getContainer: () => An(i.current),
		children: /* @__PURE__ */ (0, Q.jsx)(k, {
			triggerRef: i,
			isOpen: a,
			onOpenChange: o,
			placement: "bottom start",
			offset: 8,
			containerPadding: 12,
			className: gt,
			children: /* @__PURE__ */ (0, Q.jsxs)(Re, {
				"aria-label": Y("settings:libraryColor.dialogLabel", { name: t || Y("settings:mediaLibraries.untitled") }),
				className: "outline-none",
				children: [/* @__PURE__ */ (0, Q.jsx)("p", {
					className: "px-1 pb-2 text-body-medium text-text-primary",
					children: Y("settings:libraryColor.choose")
				}), /* @__PURE__ */ (0, Q.jsxs)("div", {
					"data-accent-grid": "",
					"data-library-colors": "",
					role: "group",
					children: [/* @__PURE__ */ (0, Q.jsx)("button", {
						type: "button",
						"data-glow-chip": "",
						"aria-pressed": !n,
						title: Y("settings:libraryColor.none"),
						"aria-label": Y("settings:libraryColor.none"),
						onClick: () => c(""),
						children: /* @__PURE__ */ (0, Q.jsx)("span", {
							"data-glow-ball": "",
							"data-library-none": "",
							"aria-hidden": "true"
						})
					}), Ue.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)("button", {
						type: "button",
						"data-glow-chip": "",
						"aria-pressed": e === n,
						title: t,
						"aria-label": t,
						onClick: () => c(e),
						children: /* @__PURE__ */ (0, Q.jsx)("span", {
							"data-glow-ball": "",
							"aria-hidden": "true",
							"data-accent-ball": e
						})
					}, e))]
				})]
			})
		})
	})] });
}
// src/react/settings/media-settings.tsx
async function gd(e) {
	let t;
	try {
		t = await pn();
	} catch {
		return !0;
	}
	if (!Fn(t)) return !0;
	let { confirmed: n } = await cn({
		title: Y("settings:mediaLibraries.processingRunning"),
		body: Bn(t, e),
		confirmLabel: Y("settings:mediaLibraries.saveAnyway")
	});
	return n;
}
var _d = (e) => Ui.find(([t]) => t === e)?.[1] ?? e, vd = [...Ui, ["smb", Y("settings:mediaLibraries.smbShare")]], yd = (e) => e.library_icon || od(e.transport === "smb" ? "smb" : e.location)[0], bd = async (e) => Mn(e, (e) => U(_t, e)), xd = (e) => ({
	library_id: e.library_id,
	library: e.library,
	library_icon: e.library_icon,
	library_color: e.library_color,
	library_policy: e.library_policy,
	library_stages: e.library_stages
}), Sd = (e) => e.library_stages ? ud.filter((t) => e.library_stages.split(",").includes(t)) : [], Cd = (e = "") => ({
	path: e,
	transport: e.startsWith("smb://") ? "smb" : "filesystem",
	location: "local",
	root: "",
	library_id: In(),
	library: "",
	library_icon: "",
	library_color: "",
	library_policy: "auto",
	library_stages: "",
	cost: "free"
});
function wd(e) {
	let t = e.media_sources?.filter((e) => Ui.some(([t]) => t === e.location));
	return t?.length ? t.map((e) => ({
		transport: e.transport === "smb" || e.path.startsWith("smb://") ? "smb" : "filesystem",
		smb_username: e.smb_username,
		smb_password: "",
		smb_encrypt: e.smb_encrypt,
		path: e.path,
		location: e.location,
		root: e.root,
		library: e.library || "",
		library_icon: e.library_icon || "",
		library_color: e.library_color || "",
		library_policy: e.library_policy || "auto",
		library_stages: e.library_stages || "",
		root_id: e.root_id,
		library_id: e.library_id || In(),
		cost: e.cost ?? Kn(e.location)
	})) : (e.media_dirs.length ? e.media_dirs : [""]).map((e) => Cd(e));
}
var Td = (e) => !(e instanceof Ke) || e.status !== 400 ? null : rn(e.body) ?? null;
function Ed({ data: e, receipt: t }) {
	let n = !e.section_errors?.media_sources && !e.section_errors?.library_count;
	return (0, Z.useEffect)(() => {
		if (n && e.editable) {
			let t = /* @__PURE__ */ new Map();
			for (let n of wd(e)) t.set(n.library_id, (t.get(n.library_id) ?? 0) + 1);
			Ln("media", { folders: [...t.values()] });
		}
	}, [e, n]), /* @__PURE__ */ (0, Q.jsx)(Yu, { entries: [
		n && {
			id: "library-folders",
			label: Y("settings:libraryFolders.title"),
			content: e.editable ? /* @__PURE__ */ (0, Q.jsx)(Dd, {
				data: e,
				receipt: t
			}) : /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "neutral",
				title: Y("settings:mediaLibraries.readOnly"),
				children: e.notice
			})
		},
		n && !e.editable && !!e.media_sources && {
			id: "library-mounts",
			label: Y("settings:mountStatus.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(kd, { data: e })
		},
		{
			id: "library-code-patterns",
			label: Y("settings:codePatterns.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(Zu, { receipt: t })
		},
		{
			id: "library-video-previews",
			label: Y("settings:videoPreviews.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(nd, { receipt: t })
		},
		{
			id: "library-transcoding",
			label: Y("settings:transcoding.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(id, { receipt: t })
		},
		{
			id: "library-task-speed",
			label: Y("settings:taskSpeed.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(ed, { receipt: t })
		}
	] });
}
function Dd({ data: e, receipt: t }) {
	let { checked: n, checkFailed: r } = sr(), { rows: i, edit: a, add: o, remove: s, errors: c, setErrors: l, picking: u, pick: d, inputRef: f } = qi({
		initial: () => wd(e),
		blank: () => Cd(),
		pickFolder: bd,
		describe: K
	}), [p, m] = (0, Z.useState)(!1), h = er({
		queryKey: pt,
		queryFn: ({ signal: e }) => mn(e)
	}, q).data?.metadata_only === !0, [g, _] = (0, Z.useState)(!1), [v, y] = (0, Z.useState)(""), [b, x] = (0, Z.useState)({}), [S, C] = (0, Z.useState)(null), w = (0, Z.useRef)(e.revision), T = (0, Z.useRef)(!1), E = X();
	Zn();
	let D = (e, t) => {
		i.forEach((n, r) => {
			n.library_id === i[e].library_id && a(r, t);
		});
	}, O = $n([...i.reduce((e, t) => e.has(t.library_id) ? e : e.set(t.library_id, t), /* @__PURE__ */ new Map()).values()], (e) => e.library_id), [k, A] = (0, Z.useState)(null);
	(0, Z.useEffect)(() => {
		if (!k) return;
		let e = document.querySelector(`[data-library-key="${CSS.escape(k)}"] [data-library-head] input`);
		e?.scrollIntoView({ block: "center" }), e?.focus(), A(null);
	}, [k]);
	let ee = (e, t) => {
		let n = i.find((e) => e.library_id === t);
		if (n) {
			a(e, xd(n));
			return;
		}
		let r = In();
		a(e, {
			library_id: r,
			library: "",
			library_icon: "",
			library_color: "",
			library_policy: "auto",
			library_stages: ""
		}), A(r);
	};
	(0, Z.useEffect)(() => {
		if (!S) return;
		let e = setTimeout(() => location.assign(S.url), Ju);
		return () => clearTimeout(e);
	}, [S]);
	let te = (e) => {
		e.preventDefault();
		let t = i.findIndex((e) => !e.cost);
		if (t >= 0) {
			_(!0);
			let n = e.currentTarget;
			requestAnimationFrame(() => n.querySelector(`[data-media-read-policy="${t}"] button`)?.focus());
		} else E.busy || T.current || (y(""), T.current = !0, gd(p).then((e) => {
			T.current = !1, e && j();
		}));
	}, ne = (t) => e.media_sources?.find((e) => e.root_id === t.root_id && e.path === t.path), re = (e) => {
		let t = e.transport === "smb" ? ne(e) : void 0;
		return t?.smb_username || t?.smb_password_saved ? t : void 0;
	}, j = () => {
		E.run("save", (t) => U(Xe, {
			revision: w.current,
			media_dirs: i.map((e) => e.path),
			...e.media_sources ? { media_sources: i.map((e) => e.smb_clear && !re(e) ? {
				...e,
				smb_clear: !1
			} : e) } : {},
			port: String(e.port),
			scan_now: p
		}, "POST", t), (e) => {
			w.current = e.revision, l([]), t(Y("settings:shared.settingsSaved")), C(e);
		}, (e) => {
			let t = Td(e);
			l(t?.media_dirs ?? []), (!t || t.port) && y(t?.port || K(e));
		});
	};
	return S ? /* @__PURE__ */ (0, Q.jsx)(B, {
		guide: "media",
		title: Y("settings:libraryFolders.title"),
		children: /* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsxs)(R, {
			tone: "success",
			title: Y("settings:shared.configSaved"),
			children: [
				Y("settings:mediaLibraries.restartingRedirect"),
				/* @__PURE__ */ (0, Q.jsx)(ft, {
					href: S.url,
					size: "small",
					children: Y("settings:mediaLibraries.goToCollection")
				}),
				Y("shell:format.period")
			]
		}) })
	}) : /* @__PURE__ */ (0, Q.jsxs)(B, {
		guide: "media",
		title: Y("settings:libraryFolders.title"),
		onSubmit: te,
		children: [/* @__PURE__ */ (0, Q.jsxs)(H, { children: [
			/* @__PURE__ */ (0, Q.jsx)(fd, {}),
			/* @__PURE__ */ (0, Q.jsx)("div", {
				role: "group",
				"aria-label": Y("settings:libraryFolders.title"),
				className: "flex flex-col gap-4",
				children: O.map((e) => {
					let t = i.findIndex((t) => t.library_id === e.library_id), l = i.map((e, t) => ({
						row: e,
						index: t
					})).filter(({ row: t }) => t.library_id === e.library_id), p = e.library_policy, m = e.library || Y("settings:mediaLibraries.untitled");
					return /* @__PURE__ */ (0, Q.jsxs)("div", {
						"data-library-block": "",
						"data-library-key": e.library_id,
						className: an({
							variant: "raised",
							padding: "none",
							className: "flex flex-col p-2"
						}),
						"data-library": e.library_color ? e.library_id : void 0,
						children: [
							/* @__PURE__ */ (0, Q.jsxs)("div", {
								"data-library-head": "",
								children: [
									/* @__PURE__ */ (0, Q.jsx)(cd, {
										label: Y("settings:mediaLibraries.iconLabel", { name: m }),
										value: e.library_icon,
										kind: e.transport === "smb" ? "smb" : e.location,
										onChange: (e) => D(t, { library_icon: e })
									}),
									/* @__PURE__ */ (0, Q.jsx)(L, {
										className: "w-full",
										"aria-label": Y("settings:mediaLibraries.nameLabel", { name: m }),
										maxLength: 80,
										placeholder: Y("settings:mediaLibraries.namePlaceholder"),
										value: e.library,
										onChange: (e) => D(t, { library: e })
									}),
									/* @__PURE__ */ (0, Q.jsx)(hd, {
										id: e.library_id,
										name: e.library,
										value: e.library_color,
										onChange: (e) => D(t, { library_color: e })
									}),
									/* @__PURE__ */ (0, Q.jsx)(pd, {
										name: m,
										value: p,
										onChange: (n) => D(t, {
											library_policy: n,
											library_stages: n === "custom" ? e.library_stages || ud.join(",") : ""
										})
									})
								]
							}),
							p === "custom" ? /* @__PURE__ */ (0, Q.jsx)(md, {
								name: m,
								value: Sd(e),
								previewsOff: h,
								onChange: (e) => D(t, { library_stages: ud.filter((t) => e.includes(t)).join(",") })
							}) : null,
							/* @__PURE__ */ (0, Q.jsxs)("div", {
								"data-library-folders": "",
								role: "group",
								"aria-label": Y("settings:mediaLibraries.directoriesLabel", { name: m }),
								children: [l.map(({ row: t, index: o }) => {
									let p = re(t), h = !!(p && t.smb_clear);
									return /* @__PURE__ */ (0, Q.jsxs)(Hi, {
										label: Y("settings:mediaLibraries.directoryLabel", { index: o + 1 }),
										path: t.path,
										onPath: (e) => a(o, {
											path: e,
											transport: e.startsWith("smb://") ? "smb" : t.transport,
											smb_clear: !1
										}),
										error: c[o],
										inputRef: f(o),
										picking: u === o,
										onPick: () => void d(o),
										onRemove: i.length > 1 ? () => s(o) : void 0,
										status: ne(t) ? /* @__PURE__ */ (0, Q.jsx)(Od, { online: ne(t)?.online }) : null,
										children: [/* @__PURE__ */ (0, Q.jsxs)(Vi, { children: [
											/* @__PURE__ */ (0, Q.jsx)(Gi, {
												index: o,
												value: t.transport === "smb" ? "smb" : t.location,
												options: vd,
												onChange: (e) => {
													let n = e === "smb";
													a(o, {
														transport: n ? "smb" : "filesystem",
														location: n ? "local" : e,
														cost: n || e === "local" ? "free" : "",
														smb_clear: !1,
														path: n ? t.path.startsWith("smb://") ? t.path : "smb://" : t.path.startsWith("smb://") ? "" : t.path
													}), x((e) => {
														let t = { ...e };
														return delete t[o], t;
													});
												}
											}),
											/* @__PURE__ */ (0, Q.jsx)(Wi, {
												index: o,
												cost: t.cost,
												onChange: (e) => a(o, { cost: e }),
												error: g && !t.cost ? Y("settings:mediaLibraries.readPolicyRequired") : void 0
											}),
											t.root_id && !ne(t) ? /* @__PURE__ */ (0, Q.jsx)(Bi, {
												label: Y("settings:mediaLibraries.changeType"),
												className: "w-full @lg:w-auto @lg:flex-1",
												children: /* @__PURE__ */ (0, Q.jsxs)(Rt, {
													className: "w-full",
													"aria-label": Y("settings:mediaLibraries.changeTypeLabel", { index: o + 1 }),
													placeholder: Y("settings:mediaLibraries.changeTypePlaceholder"),
													selectedKey: t.change_mode || null,
													onSelectionChange: (e) => {
														e === "add" ? a(o, {
															root_id: void 0,
															root: "",
															change_mode: ""
														}) : a(o, { change_mode: "relocate" });
													},
													children: [/* @__PURE__ */ (0, Q.jsx)(Bt, {
														id: "relocate",
														glyph: "folder-sync",
														children: Y("settings:mediaLibraries.relocate")
													}), /* @__PURE__ */ (0, Q.jsx)(Bt, {
														id: "add",
														glyph: "plus",
														children: Y("settings:mediaLibraries.addAnother")
													})]
												})
											}) : null,
											O.length > 1 ? /* @__PURE__ */ (0, Q.jsx)(Bi, {
												label: Y("settings:mediaLibraries.moveTo"),
												className: "w-full @lg:w-48",
												children: /* @__PURE__ */ (0, Q.jsxs)(Rt, {
													className: "w-full",
													"aria-label": Y("settings:mediaLibraries.moveToLabel", { index: o + 1 }),
													selectedKey: t.library_id,
													renderValue: /* @__PURE__ */ (0, Q.jsxs)("span", {
														className: "flex min-w-0 items-center gap-2",
														children: [/* @__PURE__ */ (0, Q.jsx)(Gt, { mark: yd(e) }), /* @__PURE__ */ (0, Q.jsx)("span", {
															className: "truncate",
															children: m
														})]
													}),
													onSelectionChange: (e) => {
														e && ee(o, String(e));
													},
													children: [O.map((e) => /* @__PURE__ */ (0, Q.jsx)(Bt, {
														id: e.library_id,
														textValue: e.library || Y("settings:mediaLibraries.untitled"),
														children: /* @__PURE__ */ (0, Q.jsxs)("span", {
															className: "flex min-w-0 items-center gap-2",
															children: [/* @__PURE__ */ (0, Q.jsx)(Gt, { mark: yd(e) }), /* @__PURE__ */ (0, Q.jsx)("span", {
																className: "truncate",
																children: e.library || Y("settings:mediaLibraries.untitled")
															})]
														})
													}, e.library_id)), l.length > 1 ? /* @__PURE__ */ (0, Q.jsx)(Bt, {
														id: "new",
														textValue: Y("settings:mediaLibraries.newLibrary"),
														children: /* @__PURE__ */ (0, Q.jsxs)("span", {
															className: "flex min-w-0 items-center gap-2",
															children: [/* @__PURE__ */ (0, Q.jsx)(Gt, { mark: "plus" }), /* @__PURE__ */ (0, Q.jsx)("span", { children: Y("settings:mediaLibraries.newLibrary") })]
														})
													}) : null]
												})
											}) : null
										] }), t.transport === "smb" ? /* @__PURE__ */ (0, Q.jsxs)("div", {
											className: "flex w-full flex-col gap-2",
											children: [
												/* @__PURE__ */ (0, Q.jsxs)(Vi, { children: [/* @__PURE__ */ (0, Q.jsx)(Bi, {
													label: Y("settings:smbShare.account"),
													className: "w-full @lg:flex-1",
													children: /* @__PURE__ */ (0, Q.jsx)(L, {
														"aria-label": Y("settings:smbShare.accountLabel", { index: o + 1 }),
														value: t.smb_username || "",
														autoComplete: "off",
														isDisabled: h,
														onChange: (e) => a(o, { smb_username: e })
													})
												}), /* @__PURE__ */ (0, Q.jsx)(Bi, {
													label: Y("settings:smbShare.password"),
													className: "w-full @lg:flex-1",
													children: /* @__PURE__ */ (0, Q.jsx)(L, {
														"aria-label": Y("settings:smbShare.passwordLabel", { index: o + 1 }),
														type: "password",
														value: t.smb_password || "",
														autoComplete: "new-password",
														placeholder: p?.smb_password_saved ? Y("settings:smbShare.keepPassword") : "",
														isDisabled: h,
														onChange: (e) => a(o, { smb_password: e })
													})
												})] }),
												p ? /* @__PURE__ */ (0, Q.jsx)(Ze, {
													isSelected: h,
													onChange: (e) => a(o, { smb_clear: e }),
													children: Y("settings:smbShare.removeAccount")
												}) : null,
												/* @__PURE__ */ (0, Q.jsxs)("div", {
													className: "flex flex-wrap items-center justify-between gap-3",
													children: [/* @__PURE__ */ (0, Q.jsx)(qt, {
														"data-smb-encryption": "",
														isSelected: t.smb_encrypt || !1,
														isDisabled: h,
														onChange: (e) => a(o, { smb_encrypt: e }),
														children: Y("settings:smbShare.requireEncryption")
													}), /* @__PURE__ */ (0, Q.jsx)(M, {
														className: "ml-auto",
														variant: "secondary",
														...W(E.busy === `smb-${o}`),
														onClick: () => void E.run(`smb-${o}`, (e) => U("/api/configuration/smb/test", t, "POST", e), (e) => {
															let t = Y("settings:smbShare.readable");
															x((n) => ({
																...n,
																[o]: {
																	message: t,
																	directories: e.directories
																}
															})), n(t);
														}, (e) => {
															let t = K(e);
															x((e) => ({
																...e,
																[o]: {
																	message: t,
																	directories: []
																}
															})), r(Y("settings:connectionCheck.action", { service: "SMB" }), t);
														}),
														children: Y("settings:smbShare.testConnection")
													})]
												}),
												b[o] ? /* @__PURE__ */ (0, Q.jsx)(I, { children: b[o].message }) : null,
												b[o]?.directories.length ? /* @__PURE__ */ (0, Q.jsx)(Rt, {
													"aria-label": Y("settings:smbShare.subdirectoryLabel", { index: o + 1 }),
													placeholder: Y("settings:smbShare.openSubdirectory"),
													selectedKey: null,
													onSelectionChange: (e) => {
														e && (a(o, {
															path: t.path.replace(/\/$/, "") + "/" + encodeURIComponent(String(e)),
															smb_clear: !1
														}), x((e) => ({
															...e,
															[o]: {
																message: Y("settings:smbShare.testSubdirectory"),
																directories: []
															}
														})));
													},
													children: b[o].directories.map((e) => /* @__PURE__ */ (0, Q.jsx)(Bt, {
														id: e,
														glyph: "folder-open",
														children: e
													}, e))
												}) : null,
												/* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:smbShare.help") })
											]
										}) : null]
									}, o);
								}), /* @__PURE__ */ (0, Q.jsx)("div", {
									className: "flex",
									children: /* @__PURE__ */ (0, Q.jsx)(M, {
										variant: "secondary",
										"aria-label": Y("settings:mediaLibraries.addDirectoryLabel", { name: m }),
										onClick: () => {
											o(), a(i.length, {
												...xd(e),
												location: e.location,
												cost: e.cost
											});
										},
										children: Y("settings:mediaLibraries.addDirectory")
									})
								})]
							})
						]
					}, e.library_id);
				})
			}),
			/* @__PURE__ */ (0, Q.jsx)(M, {
				variant: "secondary",
				className: "self-start",
				onClick: o,
				children: Y("settings:mediaLibraries.addLibrary")
			}),
			/* @__PURE__ */ (0, Q.jsx)(I, { children: lt }),
			/* @__PURE__ */ (0, Q.jsx)(Ze, {
				isSelected: p,
				onChange: m,
				children: Y("settings:mediaLibraries.scanAfterSave")
			}),
			v ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: Y("settings:shared.notSaved"),
				children: v
			}) : null
		] }), /* @__PURE__ */ (0, Q.jsx)(F, {
			status: Y("settings:libraryFolders.restartNotice"),
			children: /* @__PURE__ */ (0, Q.jsx)(M, {
				type: "submit",
				...W(E.busy === "save"),
				children: Y("settings:shared.saveSettings")
			})
		})]
	});
}
function Od({ online: e }) {
	return /* @__PURE__ */ (0, Q.jsx)(zi, { online: e });
}
function kd({ data: e }) {
	let t = e.media_sources, n = X(), { checked: r, checkFailed: i } = sr();
	return t ? /* @__PURE__ */ (0, Q.jsxs)(B, {
		guide: "mounts",
		title: Y("settings:mountStatus.title"),
		children: [
			/* @__PURE__ */ (0, Q.jsx)(ot, { children: t.map((e, t) => /* @__PURE__ */ (0, Q.jsxs)(P, {
				term: /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(Gt, { mark: Ki(e.location) }), _d(e.location)] }),
				children: [e.path || Y("settings:mountStatus.notConfigured"), /* @__PURE__ */ (0, Q.jsx)(Od, { online: e.online })]
			}, t)) }),
			n.error ? /* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(N, { children: n.error })
			}) : null,
			/* @__PURE__ */ (0, Q.jsx)(F, { children: /* @__PURE__ */ (0, Q.jsx)(M, {
				variant: "secondary",
				onClick: () => void n.run("refresh", (e) => fn(e), (e) => {
					q.setQueryData(Je, e), !e.section_errors?.media_sources && e.media_sources ? r(Y("settings:mountStatus.refreshed")) : i(Y("settings:mountStatus.refresh"), e.section_errors?.media_sources?.message || Y("settings:shared.notFound"));
				}, (e) => {
					let t = K(e);
					n.setError(t), i(Y("settings:mountStatus.refresh"), t);
				}),
				...W(n.busy === "refresh"),
				children: Y("settings:mountStatus.refresh")
			}) })
		]
	}) : null;
}
// src/react/settings/password-pair.tsx
function Ad({ label: e, password: t, confirmation: n, onPassword: r, onConfirmation: i, disabled: a = !1, passwordError: o, passwordHint: s, confirmationError: c, confirmationInvalid: l = !1 }) {
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(L, {
		id: "access-password",
		type: "password",
		label: e,
		autoComplete: "new-password",
		maxLength: 256,
		value: t,
		onChange: r,
		isDisabled: a,
		isRequired: !a,
		validationBehavior: "aria",
		isInvalid: !a && !!o,
		hint: a ? s : o || s
	}), /* @__PURE__ */ (0, Q.jsx)(L, {
		id: "access-confirm",
		type: "password",
		label: Y("settings:accessPassword.confirm"),
		autoComplete: "new-password",
		maxLength: 256,
		value: n,
		onChange: i,
		isDisabled: a,
		isRequired: !a,
		validationBehavior: "aria",
		isInvalid: !a && (!!c || l),
		hint: a ? void 0 : c
	})] });
}
// src/react/settings/access-settings.tsx
var jd = {
	legacy: Y("settings:accessPassword.legacyHelp"),
	locked: Y("settings:accessPassword.lockedHelp"),
	password: Y("settings:accessPassword.passwordHelp")
};
function Md({ initial: e, receipt: t, onSaved: n }) {
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)(""), [s, c] = (0, Z.useState)(""), [l, u] = (0, Z.useState)(""), [d, f] = (0, Z.useState)(!1), [p, m] = (0, Z.useState)({}), h = (0, Z.useRef)(null), g = X(), _ = (e) => {
		e.preventDefault();
		let p = {};
		r.mode === "password" && !a && (p.current_password = Y("settings:accessPassword.enterCurrent")), d || ((s.length < 8 || s.length > 256) && (p.password = Y("settings:accessPassword.lengthError")), s !== l && (p.confirmation = Y("settings:accessPassword.mismatch"))), m(p), Object.keys(p).length ? requestAnimationFrame(() => h.current?.querySelector("input[aria-invalid=\"true\"]")?.focus()) : g.run("save", (e) => U("/api/configuration/access", {
			revision: r.revision,
			action: d ? "disable" : "set",
			confirm_disable: d,
			current_password: a,
			password: d ? "" : s,
			confirmation: d ? "" : l
		}, "POST", e), (e) => {
			i(e), o(""), c(""), u(""), f(!1), m({}), n?.(e), t(e.mode === "open" ? Y("settings:accessPassword.turnedOff") : Y("settings:shared.settingsSaved"));
		}, (e) => {
			let t = e instanceof Ke ? e.body : null, n = rn(t) || rn(t?.detail);
			n ? m(n) : g.setError(K(e));
		});
	}, v = jd[r.mode], y = r.mode !== "locked";
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		guide: "access",
		title: Y("settings:accessPassword.title"),
		onSubmit: _,
		children: [/* @__PURE__ */ (0, Q.jsx)("div", {
			ref: h,
			children: /* @__PURE__ */ (0, Q.jsxs)(H, { children: [
				v ? /* @__PURE__ */ (0, Q.jsx)(I, { children: v }) : null,
				r.mode === "open" ? /* @__PURE__ */ (0, Q.jsx)(R, {
					tone: "warning",
					title: Y("settings:accessPassword.notSet"),
					children: Y("settings:accessPassword.openWarning")
				}) : null,
				r.mode === "password" || r.mode === "legacy" ? /* @__PURE__ */ (0, Q.jsx)(Ze, {
					isSelected: d,
					onChange: f,
					children: Y("settings:accessPassword.turnOff")
				}) : null,
				r.mode === "password" ? /* @__PURE__ */ (0, Q.jsx)(L, {
					id: "access-current",
					type: "password",
					label: Y("settings:accessPassword.current"),
					autoComplete: "current-password",
					maxLength: 256,
					value: a,
					onChange: o,
					isRequired: !0,
					validationBehavior: "aria",
					isInvalid: !!p.current_password,
					hint: p.current_password
				}) : null,
				y && !d ? /* @__PURE__ */ (0, Q.jsx)(Ad, {
					label: r.mode === "password" ? Y("settings:accessPassword.new") : Y("settings:accessPassword.set"),
					password: s,
					confirmation: l,
					onPassword: c,
					onConfirmation: u,
					passwordError: p.password,
					confirmationError: p.confirmation,
					passwordHint: Y("settings:accessPassword.newHelp")
				}) : null,
				d ? /* @__PURE__ */ (0, Q.jsx)(R, {
					tone: "warning",
					title: Y("settings:accessPassword.scope"),
					children: Y("settings:accessPassword.disableWarning")
				}) : null,
				g.error ? /* @__PURE__ */ (0, Q.jsx)(N, { children: g.error }) : null
			] })
		}), y ? /* @__PURE__ */ (0, Q.jsx)(F, { children: /* @__PURE__ */ (0, Q.jsx)(M, {
			type: "submit",
			...W(g.busy === "save"),
			children: Y("settings:shared.saveSettings")
		}) }) : null]
	});
}
// src/react/settings/api-token-settings.tsx
var Nd = "/api/configuration/access/token/rotate";
function Pd(e, t) {
	let n = Y("settings:accessToken.scriptsInvalidated"), r = Y(e === "legacy" ? "settings:accessToken.rotateEffectLegacy" : e === "open" ? "settings:accessToken.rotateEffectOpen" : "settings:accessToken.rotateEffectPassword", { scripts: n });
	return t ? Y("settings:accessToken.rotateEffectPaired", { sentence: r }) : r;
}
function Fd({ initial: e, mode: t, receipt: n }) {
	let [r, i] = (0, Z.useState)(e), [a, o] = (0, Z.useState)(null), s = X(), c = tr();
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		title: Y("settings:accessToken.title"),
		children: [/* @__PURE__ */ (0, Q.jsxs)(H, { children: [
			/* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:accessToken.help") }),
			a ? /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex min-w-0 flex-col gap-2",
				children: [
					/* @__PURE__ */ (0, Q.jsxs)("div", {
						className: "flex min-w-0 flex-wrap items-end gap-2",
						children: [/* @__PURE__ */ (0, Q.jsx)(L, {
							className: "min-w-0 flex-1",
							label: Y("settings:accessToken.newToken"),
							value: a.token,
							isReadOnly: !0,
							autoComplete: "off"
						}), /* @__PURE__ */ (0, Q.jsx)(M, {
							variant: "secondary",
							"aria-label": Y("settings:accessToken.copyNew"),
							onClick: () => void s.run("copy", () => navigator.clipboard.writeText(a.token), () => n(Y("settings:accessToken.copied"))),
							children: Y("settings:accessToken.copy")
						})]
					}),
					s.error ? /* @__PURE__ */ (0, Q.jsx)(I, {
						role: "status",
						children: Y("settings:accessToken.copyFailed")
					}) : null,
					/* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "info",
						title: Y("settings:accessToken.shownOnce"),
						children: Y("settings:accessToken.shownOnceHelp")
					})
				]
			}) : null,
			a?.relogin ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "warning",
				title: Y("settings:accessToken.reloginTitle"),
				children: Y("settings:accessToken.reloginHelp")
			}) : null,
			r.rotatable ? null : /* @__PURE__ */ (0, Q.jsx)(I, { children: r.reason })
		] }), r.rotatable ? /* @__PURE__ */ (0, Q.jsx)(F, {
			status: Y("settings:accessToken.immediate"),
			children: /* @__PURE__ */ (0, Q.jsx)(M, {
				variant: "secondary",
				onClick: () => void cn({
					title: Y("settings:accessToken.rotateTitle"),
					body: Pd(t, r.paired),
					confirmLabel: Y("settings:accessToken.rotate"),
					onConfirm: async () => {
						let e = await U(Nd, {});
						i(e), o(e), e.mode === "legacy" && c.invalidateQueries({ queryKey: ["access-sessions"] }), n(e.signed_out ? Y("settings:accessToken.rotatedSignedOut", { count: e.signed_out }) : Y("settings:accessToken.rotated"));
					}
				}),
				children: Y("settings:accessToken.rotate")
			})
		}) : null]
	});
}
// src/react/settings/certificate-trust.tsx
function Id({ rows: e, label: t }) {
	let n = e.length + 8, r = e.flatMap((e, t) => [...e].flatMap((e, n) => e === "1" ? [`M${n + 4} ${t + 4}h1v1h-1z`] : [])).join("");
	return /* @__PURE__ */ (0, Q.jsx)("svg", {
		role: "img",
		"aria-label": t,
		viewBox: `0 0 ${n} ${n}`,
		shapeRendering: "crispEdges",
		className: "size-40 shrink-0 rounded-lg bg-white text-black",
		children: /* @__PURE__ */ (0, Q.jsx)("path", {
			d: r,
			fill: "currentColor"
		})
	});
}
var Ld = [
	[Y("settings:certificateTrust.iosDevices"), Y("settings:certificateTrust.iosSteps")],
	["Android", Y("settings:certificateTrust.androidSteps")],
	[Y("settings:certificateTrust.computer"), Y("settings:certificateTrust.computerSteps")]
];
function Rd({ initial: e }) {
	let t = Math.max(60, e.expires_in - 60) * 1e3, n = er({
		queryKey: ["ca-certificate"],
		initialData: e,
		queryFn: ({ signal: e }) => nn("/api/configuration/certificate", e),
		staleTime: t,
		refetchInterval: t,
		refetchOnMount: !0,
		refetchOnWindowFocus: !0
	}), r = n.data, i = n.isError, a = r.fingerprint.split(":"), o = [
		0,
		8,
		16,
		24
	].map((e) => a.slice(e, e + 8).join(":"));
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		title: Y("settings:certificateTrust.title"),
		children: [
			/* @__PURE__ */ (0, Q.jsxs)(H, { children: [/* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:certificateTrust.help") }), /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex min-w-0 flex-wrap items-start gap-4",
				children: [i ? /* @__PURE__ */ (0, Q.jsx)(R, {
					tone: "error",
					title: /* @__PURE__ */ (0, Q.jsx)("span", {
						"data-copy-key": "settings.certificateTrust.qrRefreshFailed",
						children: Y("settings:certificateTrust.qrRefreshFailed")
					}),
					action: /* @__PURE__ */ (0, Q.jsx)(M, {
						size: "small",
						variant: "secondary",
						disabled: n.isFetching,
						onClick: () => void n.refetch(),
						children: /* @__PURE__ */ (0, Q.jsx)("span", {
							"data-copy-key": "settings.certificateTrust.qrRetry",
							children: Y("settings:certificateTrust.qrRetry")
						})
					}),
					children: K(n.error)
				}) : n.isStale ? /* @__PURE__ */ (0, Q.jsx)(I, {
					role: "status",
					children: Y("settings:certificateTrust.qrRefreshing")
				}) : /* @__PURE__ */ (0, Q.jsx)(Id, {
					rows: r.qr,
					label: Y("settings:certificateTrust.qrLabel")
				}), /* @__PURE__ */ (0, Q.jsxs)("div", {
					className: "flex min-w-0 flex-1 basis-64 flex-col gap-2",
					children: [/* @__PURE__ */ (0, Q.jsxs)(ot, { children: [/* @__PURE__ */ (0, Q.jsx)(P, {
						term: Y("settings:certificateTrust.fingerprint"),
						children: /* @__PURE__ */ (0, Q.jsx)("span", {
							className: "flex max-w-sm flex-wrap justify-end gap-x-2 font-mono text-caption-1-regular",
							children: o.map((e, t) => /* @__PURE__ */ (0, Q.jsx)("span", {
								className: "whitespace-nowrap",
								children: e
							}, t))
						})
					}), /* @__PURE__ */ (0, Q.jsx)(P, {
						term: Y("settings:certificateTrust.validUntil"),
						children: r.not_after
					})] }), !i && !n.isStale ? /* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:certificateTrust.qrHelp") }) : null]
				})]
			})] }),
			/* @__PURE__ */ (0, Q.jsx)(z, { children: Ld.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(V, {
				label: e,
				description: t
			}, e)) }),
			/* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:certificateTrust.verifyHelp") })
			}),
			/* @__PURE__ */ (0, Q.jsx)(F, { children: /* @__PURE__ */ (0, Q.jsx)(qe, {
				href: r.download,
				download: "peach-local-ca.crt",
				leadingIcon: ir,
				children: Y("settings:certificateTrust.download")
			}) })
		]
	});
}
var zd = {
	version: 1,
	note: "浏览器品牌标识仅用于识别相应数据源；商标归各自所有者。",
	icons: [
		{
			id: "chrome",
			aliases: [
				"chrome",
				"Google Chrome",
				"谷歌浏览器"
			],
			file: "chrome.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/chrome/chrome_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "eccdfe9d867373e2da66eedfcaaab40cbcdf6a221b83d6ee1400895a3e4c8046",
			bytes: 3166
		},
		{
			id: "chrome-beta",
			aliases: ["chrome-beta", "chrome beta"],
			file: "chrome-beta.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/chrome-beta/chrome-beta_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "34d7c73511f666e282e6ffca64315b53c287402de0e594976574a20e9031434f",
			bytes: 3731
		},
		{
			id: "chrome-dev",
			aliases: ["chrome-dev", "chrome dev"],
			file: "chrome-dev.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/chrome-dev/chrome-dev_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "3cc498eae83afeefb6f3ab5d24f4edead0ce6597e3afb91e4dcdaff923bb5a0a",
			bytes: 3706
		},
		{
			id: "chrome-canary",
			aliases: ["chrome-canary", "chrome canary"],
			file: "chrome-canary.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/chrome-canary/chrome-canary_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "590d38919b0c3df5dffeb1d4cbe9a24b211920932bcc367778f4962270e0997c",
			bytes: 1858
		},
		{
			id: "chromium",
			aliases: ["chromium", "Chromium浏览器"],
			file: "chromium.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/chromium/chromium_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "9fc23dba1ec6765aee3e6c200ee1b77a7e4ac56a25dd5a89027d3b01f3389d21",
			bytes: 2035
		},
		{
			id: "edge",
			aliases: [
				"edge",
				"Microsoft Edge",
				"微软Edge"
			],
			file: "edge.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/edge/edge_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "a189a6054451f74073ba27c9e0ff35f46402263a2f883a74b9f6a89bb42b7975",
			bytes: 3574
		},
		{
			id: "edge-beta",
			aliases: ["edge-beta", "edge beta"],
			file: "edge-beta.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/edge-beta/edge-beta_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "074d4b135e89f1621d55a48831196b5c95b27084e15ffeee7bd3ef869a06e394",
			bytes: 3820
		},
		{
			id: "edge-dev",
			aliases: ["edge-dev", "edge dev"],
			file: "edge-dev.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/edge-dev/edge-dev_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "70df54bb62d68ae61f042b54bced912ba87f334675b625963fa82bba172e2501",
			bytes: 3671
		},
		{
			id: "edge-canary",
			aliases: ["edge-canary", "edge canary"],
			file: "edge-canary.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/edge-canary/edge-canary_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "b0ec80dc2b855f7dc6b4ecee8735c3a397d5803a7a4801011c545d765e5ac705",
			bytes: 3728
		},
		{
			id: "firefox",
			aliases: [
				"firefox",
				"Mozilla Firefox",
				"火狐浏览器"
			],
			file: "firefox.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/firefox/firefox_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "98c4837a6cdce28d66cd51ea1e13cf130a5ac7bd097579a6714ad8345c16d3c9",
			bytes: 3943
		},
		{
			id: "firefox-beta",
			aliases: ["firefox-beta", "firefox beta"],
			file: "firefox-beta.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/firefox-beta/firefox-beta_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "2f25600de1c538cdf5965541c1f4960ef0a0da76fc0030b5a36af8288b9dac94",
			bytes: 4365
		},
		{
			id: "firefox-developer-edition",
			aliases: [
				"firefox-developer-edition",
				"firefox developer edition",
				"Firefox Developer Edition",
				"Firefox Dev"
			],
			file: "firefox-developer-edition.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/firefox-developer-edition/firefox-developer-edition_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "482ee0acf9deccbaf0253801f0a2ded2798b33166e3696fc1ae97f15788a335c",
			bytes: 4463
		},
		{
			id: "firefox-nightly",
			aliases: ["firefox-nightly", "firefox nightly"],
			file: "firefox-nightly.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/firefox-nightly/firefox-nightly_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "4082cba90a03962cd7be1ef6a8e7b3915d8b8e5411f919fbeb4d4f62684aa4cb",
			bytes: 4124
		},
		{
			id: "brave",
			aliases: ["brave"],
			file: "brave.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/brave/brave_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "fc67ee59d32612dc08eac9461fae8840441e888cceae7c07465ebdbfa58c5d63",
			bytes: 2416
		},
		{
			id: "brave-beta",
			aliases: ["brave-beta", "brave beta"],
			file: "brave-beta.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/brave-beta/brave-beta_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "fb029b4501f68c803429385b496bee9c3ce16710f8f12f9bae9f7db74bce2e1a",
			bytes: 3085
		},
		{
			id: "brave-dev",
			aliases: ["brave-dev", "brave dev"],
			file: "brave-dev.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/brave-dev/brave-dev_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "1797ab7fc86b1952851082f1dbeb7ff6816525d2654cdc0e455f7dd6d109a0da",
			bytes: 3837
		},
		{
			id: "brave-nightly",
			aliases: ["brave-nightly", "brave nightly"],
			file: "brave-nightly.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/brave-nightly/brave-nightly_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "e2f0e7506642d7491521f10250d0ede60c2a1e89ea7fdb6f8a2a366189643de4",
			bytes: 3929
		},
		{
			id: "vivaldi",
			aliases: ["vivaldi"],
			file: "vivaldi.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/vivaldi/vivaldi_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "2cef8b72a605bfd4b3a665e88773ff6e915972db1e874fd3373f34d8e43c03d1",
			bytes: 2657
		},
		{
			id: "vivaldi-snapshot",
			aliases: ["vivaldi-snapshot", "vivaldi snapshot"],
			file: "vivaldi-snapshot.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/vivaldi-snapshot/vivaldi-snapshot_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "d7adcb47765e5982d50565a4db328c6656d19503252f49855ae891dc655df22e",
			bytes: 2286
		},
		{
			id: "opera",
			aliases: ["opera"],
			file: "opera.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/opera/opera_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "907f47f584ca0f83446680a2ce1b4dc4dc81ac2e2bec0090e5b4ac98ccade4d4",
			bytes: 2152
		},
		{
			id: "opera-beta",
			aliases: ["opera-beta", "opera beta"],
			file: "opera-beta.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/opera-beta/opera-beta_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "1a5164ba569241ac87ceb2878190a261d52a63e4218ee16290f6adde7fe1380e",
			bytes: 4225
		},
		{
			id: "opera-developer",
			aliases: ["opera-developer", "opera developer"],
			file: "opera-developer.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/opera-developer/opera-developer_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "b5f0fbb90b11daa64b1642beddb00ae73120f46184f6a31e83584a6d2c91efc2",
			bytes: 3854
		},
		{
			id: "opera-gx",
			aliases: ["opera-gx", "opera gx"],
			file: "opera-gx.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/opera-gx/opera-gx_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "d92a6e2dbecfdbc0e4986d6eabce5f7c75804699fe8a7b64fe0c0167617a7d0e",
			bytes: 1504
		},
		{
			id: "opera-neon",
			aliases: ["opera-neon", "opera neon"],
			file: "opera-neon.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/opera-neon/opera-neon_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "12d0a029aa3f3b5e70805bb2c39304efdb1db75e59e9ba89f05f880dc0b6aa1a",
			bytes: 3385
		},
		{
			id: "opera-mini",
			aliases: ["opera-mini", "opera mini"],
			file: "opera-mini.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/opera-mini/opera-mini_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "2509f1615ead4c8ddb25dfcc6024ba2e2b98f4da2a012a4039882597903646f9",
			bytes: 3009
		},
		{
			id: "safari",
			aliases: ["safari", "Apple Safari"],
			file: "safari.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/safari/safari_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "5a4608283c36615ebcfb0762f64cfe5706b03bfdcedc5810fe10ee883ca4fff0",
			bytes: 4497
		},
		{
			id: "safari-technology-preview",
			aliases: ["safari-technology-preview", "safari technology preview"],
			file: "safari-technology-preview.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/safari-technology-preview/safari-technology-preview_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "29a6403e566b4b53f125bcdb7381d86eb14558e84d7ff4eb9f74e559fd4d8c72",
			bytes: 4404
		},
		{
			id: "samsung-internet",
			aliases: [
				"samsung-internet",
				"samsung internet",
				"Samsung Internet Browser"
			],
			file: "samsung-internet.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/samsung-internet/samsung-internet_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "239c8d26b38cba9fa9468555a93637b29de64d2f0f2769ddd007d78c564288b0",
			bytes: 1814
		},
		{
			id: "tor",
			aliases: ["tor"],
			file: "tor.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/tor/tor_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "54bae0a77f813c2c9bf7594b52e98931630a450a5ea42dced26e0df3f432fe01",
			bytes: 3685
		},
		{
			id: "tor-alpha",
			aliases: ["tor-alpha", "tor alpha"],
			file: "tor-alpha.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/tor-alpha/tor-alpha_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "9b8b2dfae28ac7fcb452e25225ce337b954ab9c8dc7939364ed1219c9c42864a",
			bytes: 3643
		},
		{
			id: "yandex",
			aliases: ["yandex"],
			file: "yandex.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/yandex/yandex_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "803d73b46b135e783ef9984a35ffcb0b43f31cfe8d6be4a1371598ebdc549f89",
			bytes: 3139
		},
		{
			id: "uc",
			aliases: ["uc", "UC浏览器"],
			file: "uc.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/uc/uc_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "7bfd919258b12a5900a8d19eabe1a16a0f7f50eaebe872fb7f13f6929cdf4c1e",
			bytes: 2853
		},
		{
			id: "dolphin",
			aliases: ["dolphin"],
			file: "dolphin.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/dolphin/dolphin_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "2c796d4a3ac4303edc73e33c3a36d709fbaa644b701d98ca1460aa6679c19aa9",
			bytes: 2018
		},
		{
			id: "maxthon",
			aliases: [
				"maxthon",
				"傲游",
				"傲游浏览器"
			],
			file: "maxthon.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/maxthon/maxthon_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "f807f58b4a0550a5470a713a4737054c5d5ecebe61687c77e77b2bfab1c544c5",
			bytes: 1375
		},
		{
			id: "midori",
			aliases: ["midori"],
			file: "midori.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/midori/midori_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "b3149a3d9dcbe8158078f8c47a39e839c2609f2dbce574e6175d4ef7f381f0d4",
			bytes: 4288
		},
		{
			id: "falkon",
			aliases: ["falkon"],
			file: "falkon.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/falkon/falkon_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "93992beb736d43622ddc085b41955aea13a735c011928c56076b5ed5c74d694c",
			bytes: 4285
		},
		{
			id: "pale-moon",
			aliases: ["pale-moon", "pale moon"],
			file: "pale-moon.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/pale-moon/pale-moon_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "6ffacc33960787e0411897a33524bb03c78df9204cf7dbfc5f063f4b5e73d5e1",
			bytes: 4771
		},
		{
			id: "seamonkey",
			aliases: ["seamonkey"],
			file: "seamonkey.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/seamonkey/seamonkey_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "37dd8ccb6700d83b030614329253af2ac68c44084c887a2d5ca10ea91aa066a5",
			bytes: 4525
		},
		{
			id: "web",
			aliases: [
				"web",
				"Epiphany",
				"GNOME Web"
			],
			file: "web.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/web/web_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "3f149719ecd35cefa8dae87a699550fbfa44b4d2d3b4b4c90ade545c3b9754a8",
			bytes: 2678
		},
		{
			id: "qutebrowser",
			aliases: ["qutebrowser"],
			file: "qutebrowser.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/qutebrowser/qutebrowser_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "8134a7f55a2ca191361ba3ecc5219e3d707a945c7e91e38da310ee12ffeee3eb",
			bytes: 3818
		},
		{
			id: "epic",
			aliases: ["epic"],
			file: "epic.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/epic/epic_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "53dfd851e21ab4f0727891cb2e330503cc250c05216d825be016e84e98ea4dd4",
			bytes: 5534
		},
		{
			id: "icecat",
			aliases: ["icecat"],
			file: "icecat.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/icecat/icecat_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "828718a56d67123abe3526fd42835ffbbb05769791922c2a0564dae92762ecc9",
			bytes: 5700
		},
		{
			id: "basilisk",
			aliases: ["basilisk"],
			file: "basilisk.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/basilisk/basilisk_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "9a0b3f467fe972e7a3e805fcc4b719eccfb1bb1d29d9a9f3afec7cc9dc2349f3",
			bytes: 2331
		},
		{
			id: "avant",
			aliases: ["avant"],
			file: "avant.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/avant/avant_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "a4c66ad8bc25ce59f71713f7c93629cd17b989d886cb8beacf178730631b01a5",
			bytes: 4586
		},
		{
			id: "otter",
			aliases: ["otter"],
			file: "otter.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/otter/otter_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "8fea2736a78b36e8c9eabfd5c47e7b46f28209aa9f1e2a199a54cfeeac290812",
			bytes: 5220
		},
		{
			id: "netsurf",
			aliases: ["netsurf"],
			file: "netsurf.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/netsurf/netsurf_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "d57d4ff6fb7052d5228932da17955232ecc5051908cf6580d73c6db3d2b248bd",
			bytes: 4003
		},
		{
			id: "puffin",
			aliases: ["puffin"],
			file: "puffin.png",
			content_type: "image/png",
			source_url: "https://raw.githubusercontent.com/alrra/browser-logos/58881b84c4d73adc03c06fa2c275a7abee02d935/src/puffin/puffin_48x48.png",
			source_page: "https://github.com/alrra/browser-logos",
			revision: "58881b84c4d73adc03c06fa2c275a7abee02d935",
			license: "Logo and trademark belong to the browser owner",
			sha256: "e182c2f54a37e0e1ff6a9469f1cb65bb8299f9b5eaca162c29b7cb9f6cc79768",
			bytes: 3697
		},
		{
			id: "aside",
			aliases: ["aside", "Aside Browser"],
			file: "aside.png",
			content_type: "image/png",
			source_url: "https://aside.com/icon.png?icon.0lfc1q-r_ms2e.png",
			source_page: "https://aside.com/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "949971a69f8643358bd52875a02a53e60136a88790487c83e42a24cb39f0adea",
			bytes: 27423
		},
		{
			id: "zen",
			aliases: ["zen", "Zen Browser"],
			file: "zen.svg",
			content_type: "image/svg+xml",
			source_url: "https://zen-browser.app/favicon.svg",
			source_page: "https://zen-browser.app/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "090a9ce0283dc66359be584bd1db9227faf4f15fc666f261759852e2519c7c68",
			bytes: 531
		},
		{
			id: "qq",
			aliases: [
				"qq",
				"QQBrowser",
				"QQ浏览器"
			],
			file: "qq.ico",
			content_type: "image/x-icon",
			source_url: "https://browser.qq.com/favicon.ico",
			source_page: "https://browser.qq.com/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "0c4cfdc5683b15f0b3b1019db71edfa975cadccbd61ce2f340acbdc4b114dbed",
			bytes: 2047
		},
		{
			id: "360se",
			aliases: ["360se", "360安全浏览器"],
			file: "360se.png",
			content_type: "image/png",
			source_url: "https://p4.ssl.qhimg.com/t110b9a93016f838be146a5b14d.png",
			source_page: "https://browser.360.cn/se/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "3363c9c2dd239ab6ac3a59501bf609cc2a94664ab5a1b8f0f0a2bec21aaab34a",
			bytes: 2219
		},
		{
			id: "360chrome",
			aliases: ["360chrome", "360极速浏览器"],
			file: "360chrome.ico",
			content_type: "image/x-icon",
			source_url: "https://browser.360.cn/ee/favicon.ico",
			source_page: "https://browser.360.cn/ee/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "eb11e02318a389cf4b9e06a8ca66694d2d544fbe8bfd28555e2189727675bd8e",
			bytes: 5430
		},
		{
			id: "sogou",
			aliases: [
				"sogou",
				"搜狗",
				"搜狗浏览器",
				"Sogou Explorer"
			],
			file: "sogou.ico",
			content_type: "image/x-icon",
			source_url: "https://sogou.browser.qq.com/favicon.ico",
			source_page: "https://ie.sogou.com/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "d9b78205c61561e23594886cc7bd24a5842a36602384f059efe670455c40c74f",
			bytes: 5430
		},
		{
			id: "arc",
			aliases: ["arc"],
			file: "arc.png",
			content_type: "image/png",
			source_url: "https://arc.net/favicon.png",
			source_page: "https://arc.net/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "2e6881ee4ea7b22e3bdd97f2432b7ce5bb3e3d5bbbdb5457a4a4f8b69a43e7bd",
			bytes: 1586
		},
		{
			id: "librewolf",
			aliases: ["librewolf"],
			file: "librewolf.svg",
			content_type: "image/svg+xml",
			source_url: "https://librewolf.net/icon.svg",
			source_page: "https://librewolf.net/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "b85d68f1b5b47b9b2c3a3e6b5f5a0f887577e0eb6ee8387fb7b81f5f8e4017c4",
			bytes: 5916
		},
		{
			id: "floorp",
			aliases: ["floorp"],
			file: "floorp.svg",
			content_type: "image/svg+xml",
			source_url: "https://floorp.app/icon.svg?51b46abeef3fc9d9",
			source_page: "https://floorp.app/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "15cf85f15cd722524008cb621763eb8560561048df210cf3a6180732c254f49b",
			bytes: 2199
		},
		{
			id: "waterfox",
			aliases: ["waterfox"],
			file: "waterfox.svg",
			content_type: "image/svg+xml",
			source_url: "https://www.waterfox.com/favicons/favicon.svg",
			source_page: "https://www.waterfox.net/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "05294e9a22b85b32fa632657ac3c2258f56d37f30931ababc494fe8a4b86ea7a",
			bytes: 9266
		},
		{
			id: "duckduckgo",
			aliases: ["duckduckgo"],
			file: "duckduckgo.png",
			content_type: "image/png",
			source_url: "https://duckduckgo.com/static-assets/favicons/DDG-iOS-icon_152x152.png",
			source_page: "https://duckduckgo.com/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "f6e52a35e8854ebf14c9b8442302f6f7d5d0063f0215b7210edf4676d7fd7369",
			bytes: 3576
		},
		{
			id: "115",
			aliases: [
				"115",
				"115浏览器",
				"115 Browser"
			],
			file: "115.ico",
			content_type: "image/x-icon",
			source_url: "https://115.com/",
			source_page: "https://115.com/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "fba0c364bb745bef18683be03f08b086cb5e46498b8c1dbd32ecdee6624303fe",
			bytes: 63051,
			extraction: {
				method: "PE resource extraction",
				executable: "115chrome.exe",
				executable_sha256: "31d3c29ffade6eb30504173b299d396a42758b2093c442b2adebe83f03750ae9",
				resource_group: "IDR_MAINFRAME"
			}
		},
		{
			id: "360chromex",
			aliases: [
				"360chromex",
				"360极速X",
				"360极速浏览器X"
			],
			file: "360chrome.ico",
			content_type: "image/x-icon",
			source_url: "https://browser.360.cn/ee/favicon.ico",
			source_page: "https://browser.360.cn/ee/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "eb11e02318a389cf4b9e06a8ca66694d2d544fbe8bfd28555e2189727675bd8e",
			bytes: 5430
		},
		{
			id: "quark",
			aliases: [
				"quark",
				"夸克",
				"夸克浏览器"
			],
			file: "quark.png",
			content_type: "image/png",
			source_url: "https://gw.alicdn.com/imgextra/i3/O1CN018r2tKf28YP7ev0fPF_!!6000000007944-2-tps-48-48.png",
			source_page: "https://www.quark.cn/",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "824e079d7d987305f2a0d15de5b1dfe0dc8cb7131afe1dbdaf1ea3ae3dd2d740",
			bytes: 1210
		},
		{
			id: "2345",
			aliases: [
				"2345",
				"2345浏览器",
				"2345加速浏览器"
			],
			file: "2345.png",
			content_type: "image/png",
			source_url: "https://img.onlinedown.net/download/202306/190435-649ac2436780c.png",
			source_page: "https://www.onlinedown.net/soft/111609.htm",
			revision: "",
			license: "Logo and trademark belong to the browser owner",
			sha256: "4c7a1b786d1208c89e00027c46544debe27a6f684b859cfd116b4e796703d38e",
			bytes: 29648
		}
	]
}, Bd = (e) => e.normalize("NFKC").toLowerCase().replace(/[\s_-]/g, ""), Vd = new Map(zd.icons.flatMap((e) => e.aliases.map((t) => [Bd(t), e.id])));
function Hd(e) {
	return Vd.get(Bd(e));
}
function Ud({ name: e, className: t }) {
	let [n, r] = (0, Z.useState)(""), i = Hd(e);
	return i && n !== i ? /* @__PURE__ */ (0, Q.jsx)("img", {
		src: `/browser-icon/${i}`,
		width: 24,
		height: 24,
		alt: "",
		"aria-hidden": !0,
		loading: "lazy",
		className: `${t ?? "size-6 shrink-0"} object-contain`,
		onError: () => r(i)
	}) : /* @__PURE__ */ (0, Q.jsx)(tt, {
		"aria-hidden": !0,
		className: `${t ?? "size-5 shrink-0"} text-foreground-icon-secondary`
	});
}
// src/react/settings/device-sessions.tsx
var Wd = "/api/configuration/access/sessions", Gd = (e) => e.device || Y("settings:deviceSessions.unknownBrowser"), Kd = {
	glyph: ct,
	brand: "apple"
}, qd = {
	glyph: En,
	brand: "android"
}, Jd = {
	iPhone: {
		platform: Kd,
		terminal: en
	},
	iPad: {
		platform: Kd,
		terminal: it
	},
	Android: {
		platform: qd,
		terminal: en
	},
	"Android tablet": {
		platform: qd,
		terminal: it,
		label: () => Y("settings:deviceSessions.androidTablet")
	},
	ChromeOS: {
		platform: { browser: "chrome" },
		terminal: ar
	},
	Windows: {
		platform: {
			glyph: Qt,
			brand: "windows"
		},
		terminal: ar
	},
	macOS: {
		platform: Kd,
		terminal: ar
	},
	Linux: { terminal: ar }
}, Yd = "inline size-4 -mt-0.5 mr-1 align-middle";
function Xd({ platform: e }) {
	if ("browser" in e) return /* @__PURE__ */ (0, Q.jsx)(Ud, {
		name: e.browser,
		className: Yd
	});
	let { glyph: t, brand: n } = e;
	return /* @__PURE__ */ (0, Q.jsx)(t, {
		"aria-hidden": !0,
		"data-platform-mark": n,
		className: Yd
	});
}
function Zd({ row: e }) {
	if (!e.device) return Gd(e);
	let t = e.device.split(" · "), n = Jd[t.at(-1) ?? ""] ? t.pop() : "", r = t.join(" · "), i = n ? Jd[n].platform : void 0;
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
		r ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [Hd(r) ? /* @__PURE__ */ (0, Q.jsx)(Ud, {
			name: r,
			className: Yd
		}) : null, r] }) : null,
		r && n ? " · " : null,
		n ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [i ? /* @__PURE__ */ (0, Q.jsx)(Xd, { platform: i }) : null, Jd[n].label?.() ?? n] }) : null
	] });
}
function Qd({ row: e }) {
	let t = Jd[e.device.split(" · ").at(-1) ?? ""]?.terminal ?? un;
	return /* @__PURE__ */ (0, Q.jsx)(t, {
		"aria-hidden": !0,
		className: "size-5 shrink-0 text-foreground-icon-secondary"
	});
}
function $d({ row: e, children: t }) {
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex min-h-13 w-full items-center justify-between gap-4 border-b border-separator-border py-2.5 pr-2.5 last:border-b-0",
		children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "flex min-w-0 items-center gap-3",
			children: [/* @__PURE__ */ (0, Q.jsx)(Qd, { row: e }), /* @__PURE__ */ (0, Q.jsxs)("div", {
				className: "flex min-w-0 flex-col",
				children: [/* @__PURE__ */ (0, Q.jsx)("p", {
					className: "text-body-regular text-text-primary",
					children: /* @__PURE__ */ (0, Q.jsx)(Zd, { row: e })
				}), /* @__PURE__ */ (0, Q.jsx)("p", {
					className: "text-body-2-regular text-text-secondary",
					children: nf(e)
				})]
			})]
		}), t]
	});
}
function ef(e, t = Date.now() / 1e3) {
	let n = Math.max(0, t - e);
	return n < 60 ? Y("settings:deviceSessions.justNow") : n < 3600 ? Y("settings:deviceSessions.minutesAgo", { count: Math.floor(n / 60) }) : n < 86400 ? Y("settings:deviceSessions.hoursAgo", { count: Math.floor(n / 3600) }) : n < 2592e3 ? Y("settings:deviceSessions.daysAgo", { count: Math.floor(n / 86400) }) : (/* @__PURE__ */ new Date(e * 1e3)).toLocaleDateString(Cn);
}
function tf(e) {
	return e.network === "loopback" ? Y("settings:deviceSessions.loopback") : e.network ? e.remote ? Y("settings:deviceSessions.viaRemoteAccess", { network: e.network }) : e.network : "";
}
var nf = (e) => [Y("settings:deviceSessions.lastActive", { time: ef(e.last_seen) }), tf(e)].filter(Boolean).join(" · ");
function rf({ revision: e, receipt: t }) {
	let n = er({
		queryKey: ["access-sessions", e],
		refetchOnMount: "always",
		queryFn: ({ signal: e }) => nn(Wd, e)
	});
	return n.error ? /* @__PURE__ */ (0, Q.jsx)(B, {
		title: Y("settings:signedInDevices.title"),
		children: /* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsx)(Tt, {
			titleKey: "settings:deviceSessions.loadFailed",
			query: n
		}) })
	}) : n.isFetching || !n.data ? /* @__PURE__ */ (0, Q.jsx)(Pt, {
		label: Y("settings:deviceSessions.loading"),
		html: dn
	}) : /* @__PURE__ */ (0, Q.jsx)(af, {
		initial: n.data,
		receipt: t
	});
}
function af({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e);
	(0, Z.useEffect)(() => r(e), [e]);
	let i = n.sessions.filter((e) => !e.current);
	(0, Z.useEffect)(() => {
		Ln("devices", {
			rows: Math.min(n.sessions.length, 8),
			manageable: n.manageable && i.length > 0
		});
	}, [n, i.length]);
	let a = (e) => void cn({
		title: Y("settings:deviceSessions.revokeTitle"),
		body: Y("settings:deviceSessions.revokeBody", {
			device: Gd(e),
			details: nf(e)
		}),
		confirmLabel: Y("settings:deviceSessions.revokeConfirm"),
		onConfirm: async () => {
			r(await U(`${Wd}/revoke`, {
				revision: n.revision,
				id: e.id
			})), t(Y("settings:deviceSessions.revoked"));
		}
	});
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		title: Y("settings:signedInDevices.title"),
		children: [
			n.sessions.length ? /* @__PURE__ */ (0, Q.jsx)(z, { children: n.sessions.map((e) => /* @__PURE__ */ (0, Q.jsx)($d, {
				row: e,
				children: e.current ? /* @__PURE__ */ (0, Q.jsx)(Qe, {
					color: "blue",
					variant: "caption",
					children: Y("settings:deviceSessions.thisDevice")
				}) : n.manageable ? /* @__PURE__ */ (0, Q.jsx)(M, {
					size: "small",
					variant: "secondary",
					"aria-label": Y("settings:deviceSessions.revokeDevice", { device: Gd(e) }),
					onClick: () => a(e),
					children: Y("settings:deviceSessions.revoke")
				}) : null
			}, e.id)) }) : /* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:deviceSessions.empty") }) }),
			!n.manageable && i.length ? /* @__PURE__ */ (0, Q.jsx)(H, {
				divided: !0,
				children: /* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:deviceSessions.serverOnly") })
			}) : null,
			n.manageable && i.length ? /* @__PURE__ */ (0, Q.jsx)(F, {
				status: Y("settings:signedInDevices.passwordChangeNotice"),
				children: /* @__PURE__ */ (0, Q.jsx)(M, {
					variant: "secondary",
					onClick: () => void cn({
						title: Y("settings:deviceSessions.revokeOthersTitle"),
						body: Y("settings:deviceSessions.revokeOthersBody", { count: i.length }),
						confirmLabel: Y("settings:deviceSessions.revokeConfirm"),
						onConfirm: async () => {
							let e = await U(`${Wd}/revoke`, {
								revision: n.revision,
								scope: "others"
							});
							r(e), t(Y("settings:deviceSessions.revokedCount", { count: e.removed }));
						}
					}),
					children: Y("settings:signedInDevices.revokeOthers")
				})
			}) : null
		]
	});
}
// src/react/settings/port-settings.tsx
var of = [{
	value: "0.0.0.0",
	label: Y("settings:accessAddress.lanDevices")
}, {
	value: "127.0.0.1",
	label: Y("settings:accessAddress.thisComputerOnly")
}], sf = (e) => /^\d+$/.test(e.trim()) && Number(e) >= 1 && Number(e) <= 65535 ? "" : J("errors.onboarding.portInvalid", ""), cf = (e) => /^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?$/i.test(e.trim()) ? "" : J("errors.onboarding.mdnsNameInvalid", "");
function lf({ data: e, receipt: t }) {
	let n = e.network, r = n ? n.editable : e.editable && e.port_editable !== !1, [i, a] = (0, Z.useState)(n?.host ?? "127.0.0.1"), [o, s] = (0, Z.useState)(n?.mdns_name ?? "peach"), [c, l] = (0, Z.useState)(String(e.port)), u = yu(), d = u.errors, [f, p] = (0, Z.useState)(null), m = X();
	return (0, Z.useEffect)(() => {
		if (!f) return;
		let e = setTimeout(() => location.assign(f.url), Ju);
		return () => clearTimeout(e);
	}, [f]), f ? /* @__PURE__ */ (0, Q.jsx)(B, {
		guide: "port",
		title: Y("settings:accessUrls.title"),
		children: /* @__PURE__ */ (0, Q.jsx)(H, { children: /* @__PURE__ */ (0, Q.jsxs)(R, {
			tone: "success",
			title: Y("settings:shared.configSaved"),
			children: [Y("settings:accessAddress.restarting"), /* @__PURE__ */ (0, Q.jsx)(ft, {
				href: f.url,
				size: "small",
				children: Y("settings:accessAddress.backToNetwork")
			})]
		}) })
	}) : /* @__PURE__ */ (0, Q.jsxs)(B, {
		guide: "port",
		title: Y("settings:accessUrls.title"),
		onSubmit: r ? (r) => {
			r.preventDefault();
			let a = r.currentTarget;
			u.check(a, {
				port: sf(c),
				mdns_name: n?.editable && i === "0.0.0.0" ? cf(o) : ""
			}) && m.run("save", (t) => U(Xe, {
				revision: e.revision,
				media_dirs: e.media_dirs,
				...e.media_sources ? { media_sources: e.media_sources } : {},
				port: c,
				scan_now: !1,
				...n?.editable ? {
					host: i,
					...i === "0.0.0.0" ? { mdns_name: o } : {}
				} : {}
			}, "POST", t), (e) => {
				p({ url: new URL("/settings/network", e.url).href }), t(Y("settings:shared.settingsSaved"));
			}, (e) => {
				let t = e instanceof Ke && e.status === 400 ? rn(e.body) : null;
				t && (t.port || t.host || t.mdns_name) ? u.check(a, t) : m.setError(K(e));
			});
		} : void 0,
		children: [/* @__PURE__ */ (0, Q.jsxs)(H, { children: [
			n ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(uf, {
				label: Y("settings:accessAddress.localUrl"),
				value: n.local_url,
				receipt: t
			}), n.lan_url || n.ip_url ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [
				/* @__PURE__ */ (0, Q.jsx)(uf, {
					label: Y("settings:accessAddress.phoneUrl"),
					value: n.lan_url || n.ip_url,
					receipt: t
				}),
				n.lan_url && n.ip_url ? /* @__PURE__ */ (0, Q.jsx)(uf, {
					label: Y("settings:accessAddress.alternateIp"),
					value: n.ip_url,
					receipt: t
				}) : null,
				/* @__PURE__ */ (0, Q.jsxs)(I, { children: [Y("settings:accessAddress.sameWifi"), n.ip_url && n.lan_url ? Y("settings:accessAddress.tryIp") : ""] })
			] }) : /* @__PURE__ */ (0, Q.jsx)(I, { children: n.scope === "local" ? Y("settings:accessAddress.localOnly") : Y("settings:accessAddress.lanUnavailable") })] }) : null,
			r ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [n?.editable ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(gu, {
				id: "configHost",
				label: Y("settings:accessAddress.whoCanConnect"),
				value: i,
				onChange: a,
				options: of,
				isDisabled: !!m.busy,
				isInvalid: !!d.host,
				children: d.host ? /* @__PURE__ */ (0, Q.jsx)(N, { children: d.host }) : null
			}), i === "0.0.0.0" ? /* @__PURE__ */ (0, Q.jsx)(_u, {
				id: "configMdnsName",
				"data-settings-field": "mdns_name",
				label: Y("settings:accessUrls.lanUrl"),
				value: o,
				onChange: (e) => {
					s(e), u.update("mdns_name");
				},
				onBlur: () => u.update("mdns_name", cf(o)),
				prefix: n.local_url.startsWith("https:") ? "https://" : "http://",
				suffix: ".local",
				autoComplete: "off",
				spellCheck: "false",
				maxLength: 63,
				isDisabled: !!m.busy,
				validationBehavior: "aria",
				isInvalid: !!d.mdns_name,
				hint: d.mdns_name || void 0
			}) : null] }) : null, /* @__PURE__ */ (0, Q.jsx)(_u, {
				id: "configPort",
				"data-settings-field": "port",
				label: Y("settings:accessUrls.port"),
				prefix: "localhost:",
				inputMode: "numeric",
				value: c,
				onChange: (e) => {
					l(e), u.update("port");
				},
				onBlur: () => u.update("port", sf(c)),
				isDisabled: !!m.busy,
				validationBehavior: "aria",
				isInvalid: !!d.port,
				hint: d.port
			})] }) : /* @__PURE__ */ (0, Q.jsx)(I, { children: e.notice || Y("settings:accessAddress.managedByStartup") }),
			n?.editable && i === "0.0.0.0" && n.scope === "local" ? /* @__PURE__ */ (0, Q.jsx)(I, { children: Y("settings:accessAddress.phoneUrlAfterRestart") }) : null,
			m.error ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "error",
				title: Y("settings:shared.notSaved"),
				children: m.error
			}) : null
		] }), r ? /* @__PURE__ */ (0, Q.jsx)(F, {
			status: Y("settings:accessUrls.restartNotice"),
			children: /* @__PURE__ */ (0, Q.jsx)(M, {
				type: "submit",
				...W(m.busy === "save"),
				children: Y("settings:shared.saveSettings")
			})
		}) : null]
	});
}
function uf({ label: e, value: t, receipt: n }) {
	let r = X();
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-2",
		children: [/* @__PURE__ */ (0, Q.jsxs)("div", {
			className: "flex min-w-0 flex-wrap items-end gap-2",
			children: [/* @__PURE__ */ (0, Q.jsx)(L, {
				className: "min-w-0 flex-1",
				label: e,
				value: t,
				isReadOnly: !0,
				autoComplete: "off"
			}), /* @__PURE__ */ (0, Q.jsx)(M, {
				variant: "secondary",
				"aria-label": Y("settings:accessAddress.copyLabel", { label: e }),
				onClick: () => void r.run("copy", () => navigator.clipboard.writeText(t), () => n(Y("settings:accessAddress.copied"))),
				children: Y("settings:accessAddress.copyUrl")
			})]
		}), r.error ? /* @__PURE__ */ (0, Q.jsx)(I, {
			role: "status",
			children: Y("settings:accessAddress.copyFailed")
		}) : null]
	});
}
// src/react/settings/peach-proxy-fields.tsx
var df = [
	[
		"environment",
		Y("settings:peachProxy.environment"),
		"monitor"
	],
	[
		"direct",
		Y("settings:cloudProxy.direct"),
		"globe"
	],
	[
		"proxy",
		Y("settings:shared.custom"),
		"settings"
	]
], ff = [
	df[0],
	df[1],
	[
		"peach",
		Y("settings:peachProxy.usePeachProxy"),
		"settings"
	]
];
function pf({ mode: e, onChange: t, labelledBy: n, website: r = !1 }) {
	return /* @__PURE__ */ (0, Q.jsx)(Rt, {
		"aria-label": n ? void 0 : Y(r ? "settings:peachProxy.website" : "settings:peachProxy.mode"),
		"aria-labelledby": n,
		selectedKey: e,
		onSelectionChange: (e) => {
			e !== null && t(String(e));
		},
		children: (r ? ff : df).map(([e, t, n]) => /* @__PURE__ */ (0, Q.jsx)(Bt, {
			id: e,
			glyph: n,
			children: t
		}, e))
	});
}
function mf({ id: e, value: t, onChange: n, saved: r = !1, required: i, error: a, onBlur: o }) {
	return /* @__PURE__ */ (0, Q.jsx)(L, {
		id: e,
		type: "password",
		label: Y("settings:peachProxy.url"),
		autoComplete: "off",
		spellCheck: "false",
		"data-settings-field": e,
		value: t,
		onChange: n,
		onBlur: o,
		placeholder: r ? Y("settings:peachProxy.savedPlaceholder") : "http://127.0.0.1:7890",
		validationBehavior: "aria",
		isRequired: i,
		isInvalid: !!a,
		hint: a
	});
}
// src/react/settings/tunnel-settings.tsx
var hf = 2e3, gf = 3e5, _f = [["quick", Y("settings:cloudflareTunnel.quick")], ["named", Y("settings:cloudflareTunnel.named")]], vf = {
	quick: Y("settings:remoteAccess.quickHelp"),
	named: Y("settings:remoteAccess.namedHelp")
};
function yf(e, t = !1) {
	if (!e.trim() && !t) return "";
	let n = e.trim().replace(/\.+$/, "").replace(/^https?:\/\//i, "").replace(/\/+$/, "").replace(/\.+$/, "");
	return n ? n.length > 253 || !/^[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]{0,61}[a-z\d])?)+$/i.test(n) ? J("errors.tunnel.invalidHostname", "", { value: e }) : "" : J("errors.tunnel.hostnameRequired", "");
}
function bf({ revision: e, initial: t, receipt: n, blocked: r = !1 }) {
	let [i, a] = (0, Z.useState)(t);
	(0, Z.useEffect)(() => {
		r && a((e) => e.state === "stopped" ? e : {
			...e,
			enabled: !1,
			state: "stopped",
			url: ""
		});
	}, [r]);
	let [o, s] = (0, Z.useState)(e), [c, l] = (0, Z.useState)(t.mode), [u, d] = (0, Z.useState)(t.hostname), [f, p] = (0, Z.useState)(""), m = yu(), h = m.errors, g = X(), _ = i.state === "starting" || i.state === "running", v = i.named_available && c === "named";
	(0, Z.useEffect)(() => {
		if (i.state !== "starting") return;
		let e = new AbortController();
		return Nn({
			signal: e.signal,
			everyMs: hf,
			limitMs: gf,
			read: (e) => fn(e),
			apply: (e) => {
				e.tunnel && (q.setQueryData(Je, e), a(e.tunnel), s(e.revision));
			},
			done: (e) => !!e.tunnel && e.tunnel.state !== "starting"
		}), () => e.abort();
	}, [i.state]);
	let y = (e, t, n, r) => {
		m.check(e, {
			hostname: v && !_ ? yf(u, n && !i.hostname) : "",
			token: v && n && !_ && !i.token_set && !f.trim() ? J("errors.tunnel.tokenRequired", "") : ""
		}) && g.run(t, (e) => U("/api/configuration/tunnel", {
			revision: o,
			enabled: n,
			mode: c,
			hostname: u,
			token: f
		}, "POST", e), (e) => {
			a(e), s(e.revision), l(e.mode), d(e.hostname), p(""), r(e);
		}, (t) => {
			let n = t instanceof Ke ? t.body : null, r = rn(n) || rn(n?.detail);
			r ? m.check(e, r) : g.setError(K(t));
		});
	};
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		id: "tunnel",
		guide: "tunnel",
		title: Y("settings:remoteAccess.title"),
		onSubmit: (e) => {
			e.preventDefault(), y(e.currentTarget, "save", _, () => n(Y("settings:shared.settingsSaved")));
		},
		aside: /* @__PURE__ */ (0, Q.jsx)(Kt, {
			tone: i.error ? "error" : _ ? "progress" : "neutral",
			children: i.error ? Y("settings:cloudflareTunnel.connectionFailed") : i.state === "running" ? Y("settings:shared.running") : i.state === "starting" ? Y("settings:cloudflareTunnel.connectingStatus") : Y("settings:shared.stopped")
		}),
		children: [/* @__PURE__ */ (0, Q.jsxs)(H, { children: [
			i.named_available ? /* @__PURE__ */ (0, Q.jsx)(Lt, {
				"aria-label": Y("settings:cloudflareTunnel.modeLabel"),
				value: c,
				isDisabled: _ || r,
				onChange: (e) => {
					l(e), m.clear();
				},
				className: jt,
				children: _f.map(([e, t]) => /* @__PURE__ */ (0, Q.jsx)(He, {
					value: e,
					className: At,
					children: t
				}, e))
			}) : null,
			/* @__PURE__ */ (0, Q.jsx)(I, { children: vf[v ? "named" : "quick"] }),
			v ? /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [/* @__PURE__ */ (0, Q.jsx)(L, {
				id: "tunnel-hostname",
				"data-settings-field": "hostname",
				label: Y("settings:remoteAccess.hostname"),
				autoComplete: "off",
				maxLength: 253,
				value: u,
				onChange: (e) => {
					d(e), m.update("hostname");
				},
				isDisabled: _ || r,
				validationBehavior: "aria",
				onBlur: () => {
					u.trim() && m.update("hostname", yf(u));
				},
				isInvalid: !!h.hostname,
				hint: h.hostname || Y("settings:remoteAccess.hostnameHelp")
			}), /* @__PURE__ */ (0, Q.jsx)(L, {
				id: "tunnel-token",
				"data-settings-field": "token",
				type: "password",
				label: Y("settings:remoteAccess.tunnelToken"),
				autoComplete: "off",
				maxLength: 2048,
				value: f,
				onChange: (e) => {
					p(e), m.update("token");
				},
				isDisabled: _ || r,
				validationBehavior: "aria",
				isInvalid: !!h.token,
				hint: h.token || (i.token_set ? Y("settings:cloudflareTunnel.tokenSaved") : Y("settings:cloudflareTunnel.tokenHint"))
			})] }) : null,
			i.available ? null : /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "warning",
				title: Y("settings:cloudflareTunnel.binaryMissing"),
				children: Y("settings:cloudflareTunnel.binaryMissingHelp")
			}),
			i.state === "running" && i.url ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "info",
				title: Y("settings:cloudflareTunnel.publicUrl"),
				children: /* @__PURE__ */ (0, Q.jsx)(at, {
					href: i.url,
					children: i.url
				})
			}) : null,
			i.state === "starting" ? /* @__PURE__ */ (0, Q.jsx)(R, {
				tone: "info",
				title: Y("settings:cloudflareTunnel.connectingTitle"),
				children: Y("settings:cloudflareTunnel.connectingHelp")
			}) : null,
			i.error ? /* @__PURE__ */ (0, Q.jsx)(N, { children: G(i, "error") }) : null,
			g.error ? /* @__PURE__ */ (0, Q.jsx)(N, { children: g.error }) : null
		] }), /* @__PURE__ */ (0, Q.jsxs)(F, { children: [/* @__PURE__ */ (0, Q.jsx)(M, {
			variant: i.named_available ? "secondary" : "primary",
			onClick: (e) => y(e.currentTarget.form, "toggle", !_, (e) => n(e.enabled ? Y("settings:cloudflareTunnel.started") : Y("settings:cloudflareTunnel.stopped"))),
			...W(g.busy === "toggle"),
			disabled: r && !_,
			children: Y(_ ? "settings:cloudflareTunnel.stop" : "settings:remoteAccess.start")
		}), i.named_available ? /* @__PURE__ */ (0, Q.jsx)(M, {
			type: "submit",
			...W(g.busy === "save"),
			children: Y("settings:shared.saveSettings")
		}) : null] })]
	});
}
// src/react/settings/network-settings.tsx
function xf({ data: e, receipt: t, issues: n }) {
	let [r, i] = (0, Z.useState)(e.access), a = r?.mode === "open" || r?.mode === "locked";
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [n, /* @__PURE__ */ (0, Q.jsx)(Yu, { entries: [
		(!!e.network || e.editable && e.port_editable !== !1 && !e.section_errors?.media_sources) && {
			id: "network-addresses",
			label: Y("settings:accessUrls.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(lf, {
				data: e,
				receipt: t
			})
		},
		e.access && {
			id: "network-access",
			label: Y("settings:accessPassword.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(Md, {
				initial: e.access,
				receipt: t,
				onSaved: i
			})
		},
		r && (r.mode === "password" || r.mode === "legacy") && {
			id: "network-devices",
			label: Y("settings:signedInDevices.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(rf, {
				revision: r.revision,
				receipt: t
			})
		},
		r && e.api_token && {
			id: "network-api-token",
			label: Y("settings:accessToken.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(Fd, {
				initial: e.api_token,
				mode: r.mode,
				receipt: t
			})
		},
		e.certificate && {
			id: "network-certificate",
			label: Y("settings:certificateTrust.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(Rd, { initial: e.certificate })
		},
		e.tunnel && {
			id: "network-tunnel",
			label: Y("settings:remoteAccess.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(bf, {
				revision: e.revision,
				initial: e.tunnel,
				receipt: t,
				blocked: a
			})
		},
		e.peach_proxy && {
			id: "peachProxy",
			label: Y("settings:peachProxy.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(Sf, {
				initial: e.peach_proxy,
				receipt: t
			})
		}
	] })] });
}
function Sf({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e), [i, a] = (0, Z.useState)(e.mode), [o, s] = (0, Z.useState)(e.website_mode ?? "environment"), [c, l] = (0, Z.useState)(""), u = X(), d = yu(), f = () => {
		if (i !== "proxy" || !c && n.proxy_saved) return "";
		let e = c.trim(), t = /^(?:https?|socks5h?):\/\/([^/?#\s]+)\/?$/i.exec(e)?.[1];
		if (t && /:\d+$/.test(t)) try {
			if (new URL(e).hostname && Number(t.split(":").at(-1)) > 0) return "";
		} catch {}
		return J("errors.peachProxy.addressInvalid", "");
	};
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		guide: "proxy",
		title: Y("settings:peachProxy.title"),
		onSubmit: (e) => {
			e.preventDefault(), d.check(e.currentTarget, { peachProxyAddress: f() }) && u.run("save", (e) => U("/api/configuration/peach-proxy", {
				mode: i,
				proxy: c,
				website_mode: o
			}, "POST", e), (e) => {
				r(e), l(""), t(Y("settings:shared.settingsSaved"));
			});
		},
		children: [
			/* @__PURE__ */ (0, Q.jsxs)(z, { children: [/* @__PURE__ */ (0, Q.jsx)(V, {
				label: Y("settings:peachProxy.mode"),
				description: Y("settings:peachProxy.modeHelp"),
				children: /* @__PURE__ */ (0, Q.jsx)(pf, {
					mode: i,
					onChange: (e) => {
						a(e), d.clear();
					}
				})
			}), /* @__PURE__ */ (0, Q.jsx)(V, {
				label: Y("settings:peachProxy.website"),
				description: Y("settings:peachProxy.websiteHelp"),
				children: /* @__PURE__ */ (0, Q.jsx)(pf, {
					website: !0,
					mode: o,
					onChange: s
				})
			})] }),
			i === "proxy" || n.needs_selection || u.error ? /* @__PURE__ */ (0, Q.jsxs)(H, {
				divided: !0,
				children: [
					i === "proxy" ? /* @__PURE__ */ (0, Q.jsx)(mf, {
						id: "peachProxyAddress",
						value: c,
						saved: n.proxy_saved,
						error: d.errors.peachProxyAddress,
						onBlur: () => {
							c && d.update("peachProxyAddress", f());
						},
						onChange: (e) => {
							l(e), d.update("peachProxyAddress");
						}
					}) : null,
					n.needs_selection ? /* @__PURE__ */ (0, Q.jsx)(R, {
						tone: "warning",
						title: Y("settings:peachProxy.chooseMode"),
						children: Y("settings:peachProxy.modeConflict")
					}) : null,
					u.error ? /* @__PURE__ */ (0, Q.jsx)(N, { children: u.error }) : null
				]
			}) : null,
			/* @__PURE__ */ (0, Q.jsx)(F, { children: /* @__PURE__ */ (0, Q.jsx)(M, {
				type: "submit",
				...W(u.busy === "save"),
				children: Y("settings:shared.saveSettings")
			}) })
		]
	});
}
// src/react/settings/entry-links-settings.tsx
function Cf(e) {
	let t = e.host.trim().replace(/^https?:\/\//i, "").replace(/\/+$/, "");
	if (!t) return "";
	let n = t.length > 100 ? "errors.entryLinks.hostTooLong" : /^[a-z\d](?:[a-z\d-]*[a-z\d])?(?:\.[a-z\d](?:[a-z\d-]*[a-z\d])?)+$/i.test(t) ? "" : "errors.entryLinks.hostShape";
	return n ? J(n, "", {
		site: e.label,
		limit: 100,
		example: e.default_host
	}) : "";
}
function wf({ initial: e, receipt: t }) {
	let [n, r] = (0, Z.useState)(e.sites), i = X(), a = yu(), o = (e, t) => r((n) => n.map((n) => n.key === e ? {
		...n,
		host: t
	} : n));
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		guide: "entry-links",
		title: Y("settings:entryLinks.title"),
		onSubmit: (e) => {
			if (e.preventDefault(), !a.check(e.currentTarget, Object.fromEntries(n.map((e) => [e.key, Cf(e)])))) return;
			let o = { sites: Object.fromEntries(n.map((e) => [e.key, { host: e.host }])) };
			i.run("save", (e) => U("/api/configuration/entry-links", o, "POST", e), (e) => {
				r(e.sites), t(Y("settings:shared.settingsSaved"));
			});
		},
		children: [/* @__PURE__ */ (0, Q.jsxs)(H, { children: [
			/* @__PURE__ */ (0, Q.jsx)(I, { children: nt }),
			n.map((e) => /* @__PURE__ */ (0, Q.jsx)(L, {
				id: `entry-link-${e.key}`,
				label: /* @__PURE__ */ (0, Q.jsx)(Ut, {
					site: e.key,
					label: Y("settings:entryLinks.siteAddress", { site: e.label })
				}),
				autoComplete: "off",
				maxLength: 100,
				value: e.host,
				placeholder: e.default_host,
				"data-settings-field": e.key,
				isInvalid: !!a.errors[e.key],
				onChange: (t) => {
					o(e.key, t), a.update(e.key);
				},
				onBlur: () => a.update(e.key, Cf(e)),
				validationBehavior: "aria",
				hint: a.errors[e.key] || rt
			}, e.key)),
			i.error ? /* @__PURE__ */ (0, Q.jsx)(N, { children: i.error }) : null
		] }), /* @__PURE__ */ (0, Q.jsx)(F, { children: /* @__PURE__ */ (0, Q.jsx)(M, {
			type: "submit",
			...W(i.busy === "save"),
			children: Y("settings:shared.saveSettings")
		}) })]
	});
}
// src/react/settings/scraping-browser-settings.tsx
var Tf = ["window", "headless"], Ef = (e) => Y(e === "headless" ? "settings:scrapingBrowser.headless" : "settings:scrapingBrowser.window");
function Df({ receipt: e }) {
	let t = er({
		queryKey: Ot,
		queryFn: ({ signal: e }) => gn(e),
		refetchOnMount: "always"
	}), n = Qn({
		mutationFn: (e) => U(kt, { browser_mode: e }),
		onSuccess: (t) => {
			q.setQueryData(Ot, (e) => e && {
				...e,
				browser_mode: t.browser_mode
			}), e(Y("settings:shared.settingsSaved"));
		}
	}, q), r = n.error || t.error;
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		title: Y("settings:scrapingBrowser.title"),
		children: [/* @__PURE__ */ (0, Q.jsx)(z, { children: /* @__PURE__ */ (0, Q.jsx)(V, {
			label: Y("settings:scrapingBrowser.mode"),
			description: Y("settings:scrapingBrowser.modeHelp"),
			children: /* @__PURE__ */ (0, Q.jsx)("div", {
				id: "scrapingBrowserModeSetting",
				className: "shrink-0",
				children: /* @__PURE__ */ (0, Q.jsx)(zt, {
					"aria-label": Y("settings:scrapingBrowser.mode"),
					selectedKey: t.data?.browser_mode ?? "window",
					isDisabled: !t.data || n.isPending,
					onSelectionChange: (e) => {
						e !== null && n.mutate(String(e));
					},
					children: Tf.map((e) => /* @__PURE__ */ (0, Q.jsx)(Vt, {
						id: e,
						children: Ef(e)
					}, e))
				})
			})
		}) }), r ? /* @__PURE__ */ (0, Q.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, Q.jsx)(N, { children: K(r) })
		}) : null]
	});
}
// src/react/settings/cover-fallback-settings.tsx
function Of({ receipt: e }) {
	let t = er({
		queryKey: Mt,
		queryFn: ({ signal: e }) => hn(e),
		refetchOnMount: "always"
	}), n = nr("cover-fallback"), r = n.error || t.error;
	return /* @__PURE__ */ (0, Q.jsxs)(B, {
		title: Y("settings:coverFallback.title"),
		children: [/* @__PURE__ */ (0, Q.jsx)(z, { children: /* @__PURE__ */ (0, Q.jsx)(V, {
			label: Y("settings:coverFallback.javdb"),
			description: Y("settings:coverFallback.javdbHelp"),
			children: /* @__PURE__ */ (0, Q.jsx)(qt, {
				"aria-label": Y("settings:coverFallback.javdb"),
				isSelected: t.data?.javdbCoverFallback === !0,
				isDisabled: !t.data || n.isPending,
				onChange: (t) => n.mutate({ javdbCoverFallback: t }, { onSuccess: () => e(Y("settings:shared.settingsSaved")) })
			})
		}) }), r ? /* @__PURE__ */ (0, Q.jsx)(H, {
			divided: !0,
			children: /* @__PURE__ */ (0, Q.jsx)(N, { children: K(r) })
		}) : null]
	});
}
// src/react/settings/source-settings.tsx
function kf({ data: e, receipt: t, issues: n }) {
	return /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [n, /* @__PURE__ */ (0, Q.jsx)(Yu, { entries: [
		{
			id: "sources-link",
			label: Y("settings:sourceSettings.sourcesLink"),
			content: /* @__PURE__ */ (0, Q.jsx)("div", {
				"data-guide-target": "sources",
				children: /* @__PURE__ */ (0, Q.jsx)(qe, {
					href: "/sources",
					variant: "secondary",
					children: Y("settings:sourceSettings.sourcesLink")
				})
			})
		},
		{
			id: "sources-scraping-browser",
			label: Y("settings:scrapingBrowser.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(Df, { receipt: t })
		},
		{
			id: "sources-covers",
			label: Y("settings:coverFallback.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(Of, { receipt: t })
		},
		e.entry_links && {
			id: "sources-entry-links",
			label: Y("settings:entryLinks.title"),
			content: /* @__PURE__ */ (0, Q.jsx)(wf, {
				initial: e.entry_links,
				receipt: t
			})
		}
	] })] });
}
// src/react/settings/configuration-panel.ts
var Af = "flex flex-col gap-6";
function jf(e) {
	return {
		className: e.active ? `${Af} ui-board-group-active` : Af,
		"data-board-group": String(e.index),
		id: e.id,
		role: "tabpanel",
		"aria-labelledby": e.labelledBy
	};
}
// src/react/settings/configuration-shape.ts
function Mf(e) {
	let t = e.tunnel;
	return {
		port: !!(e.editable && e.port_editable !== !1),
		addresses: e.network ? 1 + Number(!!(e.network.lan_url || e.network.ip_url)) + Number(!!(e.network.lan_url && e.network.ip_url)) : 0,
		networkEditable: !!e.network?.editable,
		lan: e.network?.host === "0.0.0.0",
		proxyAddress: e.peach_proxy?.mode === "proxy" || !!e.peach_proxy?.needs_selection,
		access: e.access?.mode ?? "",
		apiToken: !!(e.access && e.api_token),
		tunnelNamed: !!t?.named_available,
		tunnelNamedMode: !!(t?.named_available && t.mode === "named"),
		tunnelNote: !!(t && (!t.available || t.state === "starting" || t.state === "running" && t.url))
	};
}
function Nf(e) {
	let t = e.updates, n = e.update_job?.state ?? "idle", r = !t || t.state === "unchecked" && !t.checked_at && n === "idle", i = +!!t?.package_kind + (r ? 0 : +!!t?.checked_at + (t?.state === "unchecked" ? 0 : 1) + (n === "idle" ? 0 : 1)), a = e.storage;
	return {
		releaseFacts: t?.package_kind ? 5 : 4,
		releaseNotes: i,
		startupNote: !!e.startup?.message,
		desktopNote: !!e.startup?.desktop_message,
		storage: !!a,
		storageRows: a?.usage?.categories.length ?? 0,
		storageNotes: a && !a.relocation.available ? 1 : 0,
		reporting: !!e.remote_reporting,
		reportingIdle: !(!e.remote_reporting || e.remote_reporting.available),
		facts: e.facts.map((e) => e.term),
		uninstall: !!e.uninstall,
		uninstallHelp: !!e.uninstall?.available
	};
}
// src/react/settings/configuration-page.tsx
function Pf({ receipt: e, reopenTutorial: t, section: n = "", diagnostics: r }) {
	let i = er({
		queryKey: Je,
		queryFn: ({ signal: e }) => fn(e)
	}), a = i.data;
	return a ? /* @__PURE__ */ (0, Q.jsx)(Rf, {
		data: a,
		receipt: e,
		reopenTutorial: t,
		section: n,
		diagnostics: r,
		refreshing: i.isFetching,
		reload: () => {
			i.refetch({ cancelRefetch: !1 });
		}
	}) : /* @__PURE__ */ (0, Q.jsx)("div", {
		className: "ui-configpage",
		children: /* @__PURE__ */ (0, Q.jsx)(R, {
			tone: "error",
			title: Y("settings:configurationPage.loadFailedTitle"),
			children: i.error ? K(i.error) : Y("settings:configurationPage.loadFailed")
		})
	});
}
function Ff({ data: e, sections: t, reload: n, refreshing: r }) {
	return /* @__PURE__ */ (0, Q.jsx)(Q.Fragment, { children: t.map((t) => {
		let i = e.section_errors?.[t];
		return i ? /* @__PURE__ */ (0, Q.jsx)(R, {
			tone: "error",
			title: i.title,
			action: /* @__PURE__ */ (0, Q.jsx)(M, {
				variant: "secondary",
				size: "small",
				onClick: n,
				...W(r),
				children: Y("settings:shared.reload")
			}),
			children: i.message
		}, t) : null;
	}) });
}
var If = "(max-width:1100px)", Lf = 0;
function Rf({ data: e, receipt: t, reopenTutorial: n, section: r, diagnostics: i, reload: a, refreshing: o }) {
	let [s] = (0, Z.useState)(() => `board-tabs-${++Lf}`), [c, l] = (0, Z.useState)(r), u = (0, Z.useRef)(null), d = (0, Z.useRef)(null), f = (0, Z.useRef)(c);
	(0, Z.useEffect)(() => {
		l(r);
	}, [r]), (0, Z.useEffect)(() => {
		Ln("network", Mf(e)), Ln("maintenance", Nf(e));
	}, [e]), (0, Z.useLayoutEffect)(() => {
		let e = d.current, t = u.current, n = () => t.style.setProperty("--settings-nav-height", `${e.offsetHeight}px`);
		n();
		let r = new ResizeObserver(n);
		return r.observe(e), () => r.disconnect();
	}, []), (0, Z.useLayoutEffect)(() => {
		if (f.current === c) return;
		f.current = c;
		let e = u.current?.querySelector(".ui-board-local-nav"), t = u.current?.querySelector(".ui-board-group-active");
		if (!e || !t) return;
		let n = parseFloat(getComputedStyle(e).top);
		if (!Number.isFinite(n) || e.getBoundingClientRect().top > n + 1) return;
		let r = matchMedia(If).matches ? e.getBoundingClientRect().bottom + 8 : n;
		window.scrollTo(0, Math.max(0, window.scrollY + t.getBoundingClientRect().top - r));
	}, [c]);
	let p = (e) => {
		l(e), Gn(Wn(e), {
			replace: !0,
			state: jn.navigation.location.state
		});
	}, [m, h] = (0, Z.useState)(() => matchMedia(If).matches);
	(0, Z.useEffect)(() => {
		let e = matchMedia(If), t = () => h(e.matches);
		return e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, []);
	let g = {
		data: e,
		receipt: t
	}, _ = (t) => /* @__PURE__ */ (0, Q.jsx)(Ff, {
		data: e,
		sections: t,
		reload: a,
		refreshing: o
	}), v = [
		"peach_proxy",
		"access",
		"tunnel",
		...e.editable && e.port_editable !== !1 ? ["media_sources"] : []
	], y = !!(e.peach_proxy || e.access || e.tunnel || e.editable && e.port_editable !== !1 || v.some((t) => e.section_errors?.[t])), b = [
		{
			id: "library",
			title: Ye.library,
			body: () => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [_(["media_sources", "library_count"]), /* @__PURE__ */ (0, Q.jsx)(Ed, { ...g })] })
		},
		{
			id: "sources",
			title: Ye.subscriptions,
			body: (e) => /* @__PURE__ */ (0, Q.jsx)(kf, {
				...g,
				active: e,
				issues: _(["entry_links"])
			})
		},
		...y ? [{
			id: "network",
			title: Ye.network,
			body: () => /* @__PURE__ */ (0, Q.jsx)(xf, {
				...g,
				issues: _(v)
			})
		}] : [],
		{
			id: "maintenance",
			title: Ye.maintenance,
			body: (e) => /* @__PURE__ */ (0, Q.jsxs)(Q.Fragment, { children: [_([
				"startup",
				"uninstall",
				"storage",
				"remote_reporting",
				"updates",
				"update_job",
				"automatic_updates",
				"facts"
			]), /* @__PURE__ */ (0, Q.jsx)(Uu, {
				...g,
				active: e,
				reopenTutorial: n
			})] })
		},
		{
			id: "diagnostics",
			title: Ye.diagnostics,
			body: (e) => e ? i : void 0
		}
	], x = Math.max(0, b.findIndex((e) => e.title === Vn(c)));
	return /* @__PURE__ */ (0, Q.jsxs)("div", {
		ref: u,
		className: "ui-configpage",
		children: [/* @__PURE__ */ (0, Q.jsx)("div", {
			ref: d,
			className: "ui-board-local-nav",
			"data-section-nav": "",
			children: /* @__PURE__ */ (0, Q.jsx)(Wt, {
				group: "configuration",
				label: Y("settings:configurationPage.sectionsLabel"),
				value: b[x].id,
				tabs: b.map(({ id: e, title: t }) => ({
					value: e,
					label: t
				})),
				sectionItems: !0,
				panelPrefix: s,
				orientation: m ? "horizontal" : "vertical",
				className: "",
				onChange: (e) => p(b.find((t) => t.id === e).title)
			})
		}), b.map(({ id: e, title: t, body: n }, r) => {
			let i = {
				index: r,
				id: `${s}-panel-${e}`,
				labelledBy: `${s}-tab-${e}`,
				active: r === x
			}, a = sn(e);
			return /* @__PURE__ */ (0, Q.jsxs)("div", {
				...jf(i),
				children: [/* @__PURE__ */ (0, Q.jsxs)("header", {
					className: "flex min-w-0 flex-col gap-1",
					children: [/* @__PURE__ */ (0, Q.jsx)("h2", {
						className: "text-title-2-medium text-text-primary",
						"data-copy-key": `navigation.configurationSections.${e === "sources" ? "feeds" : e}`,
						children: t
					}), /* @__PURE__ */ (0, Q.jsx)("p", {
						className: "text-body-2-regular text-text-secondary select-text",
						"data-copy-key": "settings." + a,
						children: Y("settings:" + a)
					})]
				}), n(i.active)]
			}, e);
		})]
	});
}
export { Pf as ConfigurationPage };

//# debugId=e70c9ba2-6e92-4096-b5e3-e2ab246e9ce6