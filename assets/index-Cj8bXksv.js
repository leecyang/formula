import {
    formulasAreEquivalent
} from "./formula-equivalence.js";
var e = (e, t) => () => (t || (e((t = {
    exports: {}
}).exports, t), e = null), t.exports);
(function() {
    let e = document.createElement(`link`).relList;
    if (e && e.supports && e.supports(`modulepreload`)) return;
    for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
    new MutationObserver(e => {
        for (let t of e)
            if (t.type === `childList`)
                for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function t(e) {
        let t = {};
        return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), e.crossOrigin === `use-credentials` ? t.credentials = `include` : e.crossOrigin === `anonymous` ? t.credentials = `omit` : t.credentials = `same-origin`, t
    }

    function n(e) {
        if (e.ep) return;
        e.ep = !0;
        let n = t(e);
        fetch(e.href, n)
    }
})();
var t = e((e => {
        var t = Symbol.for(`react.transitional.element`),
            n = Symbol.for(`react.portal`),
            r = Symbol.for(`react.fragment`),
            i = Symbol.for(`react.strict_mode`),
            a = Symbol.for(`react.profiler`),
            o = Symbol.for(`react.consumer`),
            s = Symbol.for(`react.context`),
            c = Symbol.for(`react.forward_ref`),
            l = Symbol.for(`react.suspense`),
            u = Symbol.for(`react.memo`),
            d = Symbol.for(`react.lazy`),
            f = Symbol.for(`react.activity`),
            p = Symbol.iterator;

        function m(e) {
            return typeof e != `object` || !e ? null : (e = p && e[p] || e[`@@iterator`], typeof e == `function` ? e : null)
        }
        var h = {
                isMounted: function() {
                    return !1
                },
                enqueueForceUpdate: function() {},
                enqueueReplaceState: function() {},
                enqueueSetState: function() {}
            },
            g = Object.assign,
            _ = {};

        function v(e, t, n) {
            this.props = e, this.context = t, this.refs = _, this.updater = n || h
        }
        v.prototype.isReactComponent = {}, v.prototype.setState = function(e, t) {
            if (typeof e != `object` && typeof e != `function` && e != null) throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);
            this.updater.enqueueSetState(this, e, t, `setState`)
        }, v.prototype.forceUpdate = function(e) {
            this.updater.enqueueForceUpdate(this, e, `forceUpdate`)
        };

        function y() {}
        y.prototype = v.prototype;

        function b(e, t, n) {
            this.props = e, this.context = t, this.refs = _, this.updater = n || h
        }
        var x = b.prototype = new y;
        x.constructor = b, g(x, v.prototype), x.isPureReactComponent = !0;
        var S = Array.isArray;

        function C() {}
        var w = {
                H: null,
                A: null,
                T: null,
                S: null
            },
            ee = Object.prototype.hasOwnProperty;

        function te(e, n, r) {
            var i = r.ref;
            return {
                $$typeof: t,
                type: e,
                key: n,
                ref: i === void 0 ? null : i,
                props: r
            }
        }

        function ne(e, t) {
            return te(e.type, t, e.props)
        }

        function re(e) {
            return typeof e == `object` && !!e && e.$$typeof === t
        }

        function ie(e) {
            var t = {
                "=": `=0`,
                ":": `=2`
            };
            return `$` + e.replace(/[=:]/g, function(e) {
                return t[e]
            })
        }
        var ae = /\/+/g;

        function oe(e, t) {
            return typeof e == `object` && e && e.key != null ? ie(`` + e.key) : t.toString(36)
        }

        function se(e) {
            switch (e.status) {
                case `fulfilled`:
                    return e.value;
                case `rejected`:
                    throw e.reason;
                default:
                    switch (typeof e.status == `string` ? e.then(C, C) : (e.status = `pending`, e.then(function(t) {
                            e.status === `pending` && (e.status = `fulfilled`, e.value = t)
                        }, function(t) {
                            e.status === `pending` && (e.status = `rejected`, e.reason = t)
                        })), e.status) {
                        case `fulfilled`:
                            return e.value;
                        case `rejected`:
                            throw e.reason
                    }
            }
            throw e
        }

        function ce(e, r, i, a, o) {
            var s = typeof e;
            (s === `undefined` || s === `boolean`) && (e = null);
            var c = !1;
            if (e === null) c = !0;
            else switch (s) {
                case `bigint`:
                case `string`:
                case `number`:
                    c = !0;
                    break;
                case `object`:
                    switch (e.$$typeof) {
                        case t:
                        case n:
                            c = !0;
                            break;
                        case d:
                            return c = e._init, ce(c(e._payload), r, i, a, o)
                    }
            }
            if (c) return o = o(e), c = a === `` ? `.` + oe(e, 0) : a, S(o) ? (i = ``, c != null && (i = c.replace(ae, `$&/`) + `/`), ce(o, r, i, ``, function(e) {
                return e
            })) : o != null && (re(o) && (o = ne(o, i + (o.key == null || e && e.key === o.key ? `` : (`` + o.key).replace(ae, `$&/`) + `/`) + c)), r.push(o)), 1;
            c = 0;
            var l = a === `` ? `.` : a + `:`;
            if (S(e))
                for (var u = 0; u < e.length; u++) a = e[u], s = l + oe(a, u), c += ce(a, r, i, s, o);
            else if (u = m(e), typeof u == `function`)
                for (e = u.call(e), u = 0; !(a = e.next()).done;) a = a.value, s = l + oe(a, u++), c += ce(a, r, i, s, o);
            else if (s === `object`) {
                if (typeof e.then == `function`) return ce(se(e), r, i, a, o);
                throw r = String(e), Error(`Objects are not valid as a React child (found: ` + (r === `[object Object]` ? `object with keys {` + Object.keys(e).join(`, `) + `}` : r) + `). If you meant to render a collection of children, use an array instead.`)
            }
            return c
        }

        function le(e, t, n) {
            if (e == null) return e;
            var r = [],
                i = 0;
            return ce(e, r, ``, ``, function(e) {
                return t.call(n, e, i++)
            }), r
        }

        function ue(e) {
            if (e._status === -1) {
                var t = e._result;
                t = t(), t.then(function(t) {
                    (e._status === 0 || e._status === -1) && (e._status = 1, e._result = t)
                }, function(t) {
                    (e._status === 0 || e._status === -1) && (e._status = 2, e._result = t)
                }), e._status === -1 && (e._status = 0, e._result = t)
            }
            if (e._status === 1) return e._result.default;
            throw e._result
        }
        var T = typeof reportError == `function` ? reportError : function(e) {
                if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
                    var t = new window.ErrorEvent(`error`, {
                        bubbles: !0,
                        cancelable: !0,
                        message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
                        error: e
                    });
                    if (!window.dispatchEvent(t)) return
                } else if (typeof process == `object` && typeof process.emit == `function`) {
                    process.emit(`uncaughtException`, e);
                    return
                }
                console.error(e)
            },
            E = {
                map: le,
                forEach: function(e, t, n) {
                    le(e, function() {
                        t.apply(this, arguments)
                    }, n)
                },
                count: function(e) {
                    var t = 0;
                    return le(e, function() {
                        t++
                    }), t
                },
                toArray: function(e) {
                    return le(e, function(e) {
                        return e
                    }) || []
                },
                only: function(e) {
                    if (!re(e)) throw Error(`React.Children.only expected to receive a single React element child.`);
                    return e
                }
            };
        e.Activity = f, e.Children = E, e.Component = v, e.Fragment = r, e.Profiler = a, e.PureComponent = b, e.StrictMode = i, e.Suspense = l, e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = w, e.__COMPILER_RUNTIME = {
            __proto__: null,
            c: function(e) {
                return w.H.useMemoCache(e)
            }
        }, e.cache = function(e) {
            return function() {
                return e.apply(null, arguments)
            }
        }, e.cacheSignal = function() {
            return null
        }, e.cloneElement = function(e, t, n) {
            if (e == null) throw Error(`The argument must be a React element, but you passed ` + e + `.`);
            var r = g({}, e.props),
                i = e.key;
            if (t != null)
                for (a in t.key !== void 0 && (i = `` + t.key), t) !ee.call(t, a) || a === `key` || a === `__self` || a === `__source` || a === `ref` && t.ref === void 0 || (r[a] = t[a]);
            var a = arguments.length - 2;
            if (a === 1) r.children = n;
            else if (1 < a) {
                for (var o = Array(a), s = 0; s < a; s++) o[s] = arguments[s + 2];
                r.children = o
            }
            return te(e.type, i, r)
        }, e.createContext = function(e) {
            return e = {
                $$typeof: s,
                _currentValue: e,
                _currentValue2: e,
                _threadCount: 0,
                Provider: null,
                Consumer: null
            }, e.Provider = e, e.Consumer = {
                $$typeof: o,
                _context: e
            }, e
        }, e.createElement = function(e, t, n) {
            var r, i = {},
                a = null;
            if (t != null)
                for (r in t.key !== void 0 && (a = `` + t.key), t) ee.call(t, r) && r !== `key` && r !== `__self` && r !== `__source` && (i[r] = t[r]);
            var o = arguments.length - 2;
            if (o === 1) i.children = n;
            else if (1 < o) {
                for (var s = Array(o), c = 0; c < o; c++) s[c] = arguments[c + 2];
                i.children = s
            }
            if (e && e.defaultProps)
                for (r in o = e.defaultProps, o) i[r] === void 0 && (i[r] = o[r]);
            return te(e, a, i)
        }, e.createRef = function() {
            return {
                current: null
            }
        }, e.forwardRef = function(e) {
            return {
                $$typeof: c,
                render: e
            }
        }, e.isValidElement = re, e.lazy = function(e) {
            return {
                $$typeof: d,
                _payload: {
                    _status: -1,
                    _result: e
                },
                _init: ue
            }
        }, e.memo = function(e, t) {
            return {
                $$typeof: u,
                type: e,
                compare: t === void 0 ? null : t
            }
        }, e.startTransition = function(e) {
            var t = w.T,
                n = {};
            w.T = n;
            try {
                var r = e(),
                    i = w.S;
                i !== null && i(n, r), typeof r == `object` && r && typeof r.then == `function` && r.then(C, T)
            } catch (e) {
                T(e)
            } finally {
                t !== null && n.types !== null && (t.types = n.types), w.T = t
            }
        }, e.unstable_useCacheRefresh = function() {
            return w.H.useCacheRefresh()
        }, e.use = function(e) {
            return w.H.use(e)
        }, e.useActionState = function(e, t, n) {
            return w.H.useActionState(e, t, n)
        }, e.useCallback = function(e, t) {
            return w.H.useCallback(e, t)
        }, e.useContext = function(e) {
            return w.H.useContext(e)
        }, e.useDebugValue = function() {}, e.useDeferredValue = function(e, t) {
            return w.H.useDeferredValue(e, t)
        }, e.useEffect = function(e, t) {
            return w.H.useEffect(e, t)
        }, e.useEffectEvent = function(e) {
            return w.H.useEffectEvent(e)
        }, e.useId = function() {
            return w.H.useId()
        }, e.useImperativeHandle = function(e, t, n) {
            return w.H.useImperativeHandle(e, t, n)
        }, e.useInsertionEffect = function(e, t) {
            return w.H.useInsertionEffect(e, t)
        }, e.useLayoutEffect = function(e, t) {
            return w.H.useLayoutEffect(e, t)
        }, e.useMemo = function(e, t) {
            return w.H.useMemo(e, t)
        }, e.useOptimistic = function(e, t) {
            return w.H.useOptimistic(e, t)
        }, e.useReducer = function(e, t, n) {
            return w.H.useReducer(e, t, n)
        }, e.useRef = function(e) {
            return w.H.useRef(e)
        }, e.useState = function(e) {
            return w.H.useState(e)
        }, e.useSyncExternalStore = function(e, t, n) {
            return w.H.useSyncExternalStore(e, t, n)
        }, e.useTransition = function() {
            return w.H.useTransition()
        }, e.version = `19.2.6`
    })),
    n = e(((e, n) => {
        n.exports = t()
    })),
    r = e((e => {
        function t(e, t) {
            var n = e.length;
            e.push(t);
            a: for (; 0 < n;) {
                var r = n - 1 >>> 1,
                    a = e[r];
                if (0 < i(a, t)) e[r] = t, e[n] = a, n = r;
                else break a
            }
        }

        function n(e) {
            return e.length === 0 ? null : e[0]
        }

        function r(e) {
            if (e.length === 0) return null;
            var t = e[0],
                n = e.pop();
            if (n !== t) {
                e[0] = n;
                a: for (var r = 0, a = e.length, o = a >>> 1; r < o;) {
                    var s = 2 * (r + 1) - 1,
                        c = e[s],
                        l = s + 1,
                        u = e[l];
                    if (0 > i(c, n)) l < a && 0 > i(u, c) ? (e[r] = u, e[l] = n, r = l) : (e[r] = c, e[s] = n, r = s);
                    else if (l < a && 0 > i(u, n)) e[r] = u, e[l] = n, r = l;
                    else break a
                }
            }
            return t
        }

        function i(e, t) {
            var n = e.sortIndex - t.sortIndex;
            return n === 0 ? e.id - t.id : n
        }
        if (e.unstable_now = void 0, typeof performance == `object` && typeof performance.now == `function`) {
            var a = performance;
            e.unstable_now = function() {
                return a.now()
            }
        } else {
            var o = Date,
                s = o.now();
            e.unstable_now = function() {
                return o.now() - s
            }
        }
        var c = [],
            l = [],
            u = 1,
            d = null,
            f = 3,
            p = !1,
            m = !1,
            h = !1,
            g = !1,
            _ = typeof setTimeout == `function` ? setTimeout : null,
            v = typeof clearTimeout == `function` ? clearTimeout : null,
            y = typeof setImmediate < `u` ? setImmediate : null;

        function b(e) {
            for (var i = n(l); i !== null;) {
                if (i.callback === null) r(l);
                else if (i.startTime <= e) r(l), i.sortIndex = i.expirationTime, t(c, i);
                else break;
                i = n(l)
            }
        }

        function x(e) {
            if (h = !1, b(e), !m)
                if (n(c) !== null) m = !0, S || (S = !0, re());
                else {
                    var t = n(l);
                    t !== null && oe(x, t.startTime - e)
                }
        }
        var S = !1,
            C = -1,
            w = 5,
            ee = -1;

        function te() {
            return g ? !0 : !(e.unstable_now() - ee < w)
        }

        function ne() {
            if (g = !1, S) {
                var t = e.unstable_now();
                ee = t;
                var i = !0;
                try {
                    a: {
                        m = !1,
                        h && (h = !1, v(C), C = -1),
                        p = !0;
                        var a = f;
                        try {
                            b: {
                                for (b(t), d = n(c); d !== null && !(d.expirationTime > t && te());) {
                                    var o = d.callback;
                                    if (typeof o == `function`) {
                                        d.callback = null, f = d.priorityLevel;
                                        var s = o(d.expirationTime <= t);
                                        if (t = e.unstable_now(), typeof s == `function`) {
                                            d.callback = s, b(t), i = !0;
                                            break b
                                        }
                                        d === n(c) && r(c), b(t)
                                    } else r(c);
                                    d = n(c)
                                }
                                if (d !== null) i = !0;
                                else {
                                    var u = n(l);
                                    u !== null && oe(x, u.startTime - t), i = !1
                                }
                            }
                            break a
                        }
                        finally {
                            d = null, f = a, p = !1
                        }
                        i = void 0
                    }
                }
                finally {
                    i ? re() : S = !1
                }
            }
        }
        var re;
        if (typeof y == `function`) re = function() {
            y(ne)
        };
        else if (typeof MessageChannel < `u`) {
            var ie = new MessageChannel,
                ae = ie.port2;
            ie.port1.onmessage = ne, re = function() {
                ae.postMessage(null)
            }
        } else re = function() {
            _(ne, 0)
        };

        function oe(t, n) {
            C = _(function() {
                t(e.unstable_now())
            }, n)
        }
        e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(e) {
            e.callback = null
        }, e.unstable_forceFrameRate = function(e) {
            0 > e || 125 < e ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : w = 0 < e ? Math.floor(1e3 / e) : 5
        }, e.unstable_getCurrentPriorityLevel = function() {
            return f
        }, e.unstable_next = function(e) {
            switch (f) {
                case 1:
                case 2:
                case 3:
                    var t = 3;
                    break;
                default:
                    t = f
            }
            var n = f;
            f = t;
            try {
                return e()
            } finally {
                f = n
            }
        }, e.unstable_requestPaint = function() {
            g = !0
        }, e.unstable_runWithPriority = function(e, t) {
            switch (e) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    e = 3
            }
            var n = f;
            f = e;
            try {
                return t()
            } finally {
                f = n
            }
        }, e.unstable_scheduleCallback = function(r, i, a) {
            var o = e.unstable_now();
            switch (typeof a == `object` && a ? (a = a.delay, a = typeof a == `number` && 0 < a ? o + a : o) : a = o, r) {
                case 1:
                    var s = -1;
                    break;
                case 2:
                    s = 250;
                    break;
                case 5:
                    s = 1073741823;
                    break;
                case 4:
                    s = 1e4;
                    break;
                default:
                    s = 5e3
            }
            return s = a + s, r = {
                id: u++,
                callback: i,
                priorityLevel: r,
                startTime: a,
                expirationTime: s,
                sortIndex: -1
            }, a > o ? (r.sortIndex = a, t(l, r), n(c) === null && r === n(l) && (h ? (v(C), C = -1) : h = !0, oe(x, a - o))) : (r.sortIndex = s, t(c, r), m || p || (m = !0, S || (S = !0, re()))), r
        }, e.unstable_shouldYield = te, e.unstable_wrapCallback = function(e) {
            var t = f;
            return function() {
                var n = f;
                f = t;
                try {
                    return e.apply(this, arguments)
                } finally {
                    f = n
                }
            }
        }
    })),
    i = e(((e, t) => {
        t.exports = r()
    })),
    a = e((e => {
        var t = n();

        function r(e) {
            var t = `https://react.dev/errors/` + e;
            if (1 < arguments.length) {
                t += `?args[]=` + encodeURIComponent(arguments[1]);
                for (var n = 2; n < arguments.length; n++) t += `&args[]=` + encodeURIComponent(arguments[n])
            }
            return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
        }

        function i() {}
        var a = {
                d: {
                    f: i,
                    r: function() {
                        throw Error(r(522))
                    },
                    D: i,
                    C: i,
                    L: i,
                    m: i,
                    X: i,
                    S: i,
                    M: i
                },
                p: 0,
                findDOMNode: null
            },
            o = Symbol.for(`react.portal`);

        function s(e, t, n) {
            var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
            return {
                $$typeof: o,
                key: r == null ? null : `` + r,
                children: e,
                containerInfo: t,
                implementation: n
            }
        }
        var c = t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;

        function l(e, t) {
            if (e === `font`) return ``;
            if (typeof t == `string`) return t === `use-credentials` ? t : ``
        }
        e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, e.createPortal = function(e, t) {
            var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
            if (!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11) throw Error(r(299));
            return s(e, t, null, n)
        }, e.flushSync = function(e) {
            var t = c.T,
                n = a.p;
            try {
                if (c.T = null, a.p = 2, e) return e()
            } finally {
                c.T = t, a.p = n, a.d.f()
            }
        }, e.preconnect = function(e, t) {
            typeof e == `string` && (t ? (t = t.crossOrigin, t = typeof t == `string` ? t === `use-credentials` ? t : `` : void 0) : t = null, a.d.C(e, t))
        }, e.prefetchDNS = function(e) {
            typeof e == `string` && a.d.D(e)
        }, e.preinit = function(e, t) {
            if (typeof e == `string` && t && typeof t.as == `string`) {
                var n = t.as,
                    r = l(n, t.crossOrigin),
                    i = typeof t.integrity == `string` ? t.integrity : void 0,
                    o = typeof t.fetchPriority == `string` ? t.fetchPriority : void 0;
                n === `style` ? a.d.S(e, typeof t.precedence == `string` ? t.precedence : void 0, {
                    crossOrigin: r,
                    integrity: i,
                    fetchPriority: o
                }) : n === `script` && a.d.X(e, {
                    crossOrigin: r,
                    integrity: i,
                    fetchPriority: o,
                    nonce: typeof t.nonce == `string` ? t.nonce : void 0
                })
            }
        }, e.preinitModule = function(e, t) {
            if (typeof e == `string`)
                if (typeof t == `object` && t) {
                    if (t.as == null || t.as === `script`) {
                        var n = l(t.as, t.crossOrigin);
                        a.d.M(e, {
                            crossOrigin: n,
                            integrity: typeof t.integrity == `string` ? t.integrity : void 0,
                            nonce: typeof t.nonce == `string` ? t.nonce : void 0
                        })
                    }
                } else t ?? a.d.M(e)
        }, e.preload = function(e, t) {
            if (typeof e == `string` && typeof t == `object` && t && typeof t.as == `string`) {
                var n = t.as,
                    r = l(n, t.crossOrigin);
                a.d.L(e, n, {
                    crossOrigin: r,
                    integrity: typeof t.integrity == `string` ? t.integrity : void 0,
                    nonce: typeof t.nonce == `string` ? t.nonce : void 0,
                    type: typeof t.type == `string` ? t.type : void 0,
                    fetchPriority: typeof t.fetchPriority == `string` ? t.fetchPriority : void 0,
                    referrerPolicy: typeof t.referrerPolicy == `string` ? t.referrerPolicy : void 0,
                    imageSrcSet: typeof t.imageSrcSet == `string` ? t.imageSrcSet : void 0,
                    imageSizes: typeof t.imageSizes == `string` ? t.imageSizes : void 0,
                    media: typeof t.media == `string` ? t.media : void 0
                })
            }
        }, e.preloadModule = function(e, t) {
            if (typeof e == `string`)
                if (t) {
                    var n = l(t.as, t.crossOrigin);
                    a.d.m(e, {
                        as: typeof t.as == `string` && t.as !== `script` ? t.as : void 0,
                        crossOrigin: n,
                        integrity: typeof t.integrity == `string` ? t.integrity : void 0
                    })
                } else a.d.m(e)
        }, e.requestFormReset = function(e) {
            a.d.r(e)
        }, e.unstable_batchedUpdates = function(e, t) {
            return e(t)
        }, e.useFormState = function(e, t, n) {
            return c.H.useFormState(e, t, n)
        }, e.useFormStatus = function() {
            return c.H.useHostTransitionStatus()
        }, e.version = `19.2.6`
    })),
    o = e(((e, t) => {
        function n() {
            if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`)) try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
            } catch (e) {
                console.error(e)
            }
        }
        n(), t.exports = a()
    })),
    s = e((e => {
        var t = i(),
            r = n(),
            a = o();

        function s(e) {
            var t = `https://react.dev/errors/` + e;
            if (1 < arguments.length) {
                t += `?args[]=` + encodeURIComponent(arguments[1]);
                for (var n = 2; n < arguments.length; n++) t += `&args[]=` + encodeURIComponent(arguments[n])
            }
            return `Minified React error #` + e + `; visit ` + t + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`
        }

        function c(e) {
            return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
        }

        function l(e) {
            var t = e,
                n = e;
            if (e.alternate)
                for (; t.return;) t = t.return;
            else {
                e = t;
                do t = e, t.flags & 4098 && (n = t.return), e = t.return; while (e)
            }
            return t.tag === 3 ? n : null
        }

        function u(e) {
            if (e.tag === 13) {
                var t = e.memoizedState;
                if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
            }
            return null
        }

        function d(e) {
            if (e.tag === 31) {
                var t = e.memoizedState;
                if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated
            }
            return null
        }

        function f(e) {
            if (l(e) !== e) throw Error(s(188))
        }

        function p(e) {
            var t = e.alternate;
            if (!t) {
                if (t = l(e), t === null) throw Error(s(188));
                return t === e ? e : null
            }
            for (var n = e, r = t;;) {
                var i = n.return;
                if (i === null) break;
                var a = i.alternate;
                if (a === null) {
                    if (r = i.return, r !== null) {
                        n = r;
                        continue
                    }
                    break
                }
                if (i.child === a.child) {
                    for (a = i.child; a;) {
                        if (a === n) return f(i), e;
                        if (a === r) return f(i), t;
                        a = a.sibling
                    }
                    throw Error(s(188))
                }
                if (n.return !== r.return) n = i, r = a;
                else {
                    for (var o = !1, c = i.child; c;) {
                        if (c === n) {
                            o = !0, n = i, r = a;
                            break
                        }
                        if (c === r) {
                            o = !0, r = i, n = a;
                            break
                        }
                        c = c.sibling
                    }
                    if (!o) {
                        for (c = a.child; c;) {
                            if (c === n) {
                                o = !0, n = a, r = i;
                                break
                            }
                            if (c === r) {
                                o = !0, r = a, n = i;
                                break
                            }
                            c = c.sibling
                        }
                        if (!o) throw Error(s(189))
                    }
                }
                if (n.alternate !== r) throw Error(s(190))
            }
            if (n.tag !== 3) throw Error(s(188));
            return n.stateNode.current === n ? e : t
        }

        function m(e) {
            var t = e.tag;
            if (t === 5 || t === 26 || t === 27 || t === 6) return e;
            for (e = e.child; e !== null;) {
                if (t = m(e), t !== null) return t;
                e = e.sibling
            }
            return null
        }
        var h = Object.assign,
            g = Symbol.for(`react.element`),
            _ = Symbol.for(`react.transitional.element`),
            v = Symbol.for(`react.portal`),
            y = Symbol.for(`react.fragment`),
            b = Symbol.for(`react.strict_mode`),
            x = Symbol.for(`react.profiler`),
            S = Symbol.for(`react.consumer`),
            C = Symbol.for(`react.context`),
            w = Symbol.for(`react.forward_ref`),
            ee = Symbol.for(`react.suspense`),
            te = Symbol.for(`react.suspense_list`),
            ne = Symbol.for(`react.memo`),
            re = Symbol.for(`react.lazy`),
            ie = Symbol.for(`react.activity`),
            ae = Symbol.for(`react.memo_cache_sentinel`),
            oe = Symbol.iterator;

        function se(e) {
            return typeof e != `object` || !e ? null : (e = oe && e[oe] || e[`@@iterator`], typeof e == `function` ? e : null)
        }
        var ce = Symbol.for(`react.client.reference`);

        function le(e) {
            if (e == null) return null;
            if (typeof e == `function`) return e.$$typeof === ce ? null : e.displayName || e.name || null;
            if (typeof e == `string`) return e;
            switch (e) {
                case y:
                    return `Fragment`;
                case x:
                    return `Profiler`;
                case b:
                    return `StrictMode`;
                case ee:
                    return `Suspense`;
                case te:
                    return `SuspenseList`;
                case ie:
                    return `Activity`
            }
            if (typeof e == `object`) switch (e.$$typeof) {
                case v:
                    return `Portal`;
                case C:
                    return e.displayName || `Context`;
                case S:
                    return (e._context.displayName || `Context`) + `.Consumer`;
                case w:
                    var t = e.render;
                    return e = e.displayName, e ||= (e = t.displayName || t.name || ``, e === `` ? `ForwardRef` : `ForwardRef(` + e + `)`), e;
                case ne:
                    return t = e.displayName || null, t === null ? le(e.type) || `Memo` : t;
                case re:
                    t = e._payload, e = e._init;
                    try {
                        return le(e(t))
                    } catch {}
            }
            return null
        }
        var ue = Array.isArray,
            T = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
            E = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
            de = {
                pending: !1,
                data: null,
                method: null,
                action: null
            },
            fe = [],
            pe = -1;

        function me(e) {
            return {
                current: e
            }
        }

        function he(e) {
            0 > pe || (e.current = fe[pe], fe[pe] = null, pe--)
        }

        function ge(e, t) {
            pe++, fe[pe] = e.current, e.current = t
        }
        var D = me(null),
            _e = me(null),
            ve = me(null),
            ye = me(null);

        function be(e, t) {
            switch (ge(ve, t), ge(_e, e), ge(D, null), t.nodeType) {
                case 9:
                case 11:
                    e = (e = t.documentElement) && (e = e.namespaceURI) ? Vd(e) : 0;
                    break;
                default:
                    if (e = t.tagName, t = t.namespaceURI) t = Vd(t), e = Hd(t, e);
                    else switch (e) {
                        case `svg`:
                            e = 1;
                            break;
                        case `math`:
                            e = 2;
                            break;
                        default:
                            e = 0
                    }
            }
            he(D), ge(D, e)
        }

        function xe() {
            he(D), he(_e), he(ve)
        }

        function Se(e) {
            e.memoizedState !== null && ge(ye, e);
            var t = D.current,
                n = Hd(t, e.type);
            t !== n && (ge(_e, e), ge(D, n))
        }

        function Ce(e) {
            _e.current === e && (he(D), he(_e)), ye.current === e && (he(ye), Qf._currentValue = de)
        }
        var we, Te;

        function Ee(e) {
            if (we === void 0) try {
                throw Error()
            } catch (e) {
                var t = e.stack.trim().match(/\n( *(at )?)/);
                we = t && t[1] || ``, Te = -1 < e.stack.indexOf(`
    at`) ? ` (<anonymous>)` : -1 < e.stack.indexOf(`@`) ? `@unknown:0:0` : ``
            }
            return `
` + we + e + Te
        }
        var De = !1;

        function Oe(e, t) {
            if (!e || De) return ``;
            De = !0;
            var n = Error.prepareStackTrace;
            Error.prepareStackTrace = void 0;
            try {
                var r = {
                    DetermineComponentFrameRoot: function() {
                        try {
                            if (t) {
                                var n = function() {
                                    throw Error()
                                };
                                if (Object.defineProperty(n.prototype, `props`, {
                                        set: function() {
                                            throw Error()
                                        }
                                    }), typeof Reflect == `object` && Reflect.construct) {
                                    try {
                                        Reflect.construct(n, [])
                                    } catch (e) {
                                        var r = e
                                    }
                                    Reflect.construct(e, [], n)
                                } else {
                                    try {
                                        n.call()
                                    } catch (e) {
                                        r = e
                                    }
                                    e.call(n.prototype)
                                }
                            } else {
                                try {
                                    throw Error()
                                } catch (e) {
                                    r = e
                                }(n = e()) && typeof n.catch == `function` && n.catch(function() {})
                            }
                        } catch (e) {
                            if (e && r && typeof e.stack == `string`) return [e.stack, r.stack]
                        }
                        return [null, null]
                    }
                };
                r.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
                var i = Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot, `name`);
                i && i.configurable && Object.defineProperty(r.DetermineComponentFrameRoot, `name`, {
                    value: `DetermineComponentFrameRoot`
                });
                var a = r.DetermineComponentFrameRoot(),
                    o = a[0],
                    s = a[1];
                if (o && s) {
                    var c = o.split(`
`),
                        l = s.split(`
`);
                    for (i = r = 0; r < c.length && !c[r].includes(`DetermineComponentFrameRoot`);) r++;
                    for (; i < l.length && !l[i].includes(`DetermineComponentFrameRoot`);) i++;
                    if (r === c.length || i === l.length)
                        for (r = c.length - 1, i = l.length - 1; 1 <= r && 0 <= i && c[r] !== l[i];) i--;
                    for (; 1 <= r && 0 <= i; r--, i--)
                        if (c[r] !== l[i]) {
                            if (r !== 1 || i !== 1)
                                do
                                    if (r--, i--, 0 > i || c[r] !== l[i]) {
                                        var u = `
` + c[r].replace(` at new `, ` at `);
                                        return e.displayName && u.includes(`<anonymous>`) && (u = u.replace(`<anonymous>`, e.displayName)), u
                                    } while (1 <= r && 0 <= i);
                            break
                        }
                }
            } finally {
                De = !1, Error.prepareStackTrace = n
            }
            return (n = e ? e.displayName || e.name : ``) ? Ee(n) : ``
        }

        function ke(e, t) {
            switch (e.tag) {
                case 26:
                case 27:
                case 5:
                    return Ee(e.type);
                case 16:
                    return Ee(`Lazy`);
                case 13:
                    return e.child !== t && t !== null ? Ee(`Suspense Fallback`) : Ee(`Suspense`);
                case 19:
                    return Ee(`SuspenseList`);
                case 0:
                case 15:
                    return Oe(e.type, !1);
                case 11:
                    return Oe(e.type.render, !1);
                case 1:
                    return Oe(e.type, !0);
                case 31:
                    return Ee(`Activity`);
                default:
                    return ``
            }
        }

        function Ae(e) {
            try {
                var t = ``,
                    n = null;
                do t += ke(e, n), n = e, e = e.return; while (e);
                return t
            } catch (e) {
                return `
Error generating stack: ` + e.message + `
` + e.stack
            }
        }
        var je = Object.prototype.hasOwnProperty,
            Me = t.unstable_scheduleCallback,
            Ne = t.unstable_cancelCallback,
            Pe = t.unstable_shouldYield,
            Fe = t.unstable_requestPaint,
            Ie = t.unstable_now,
            Le = t.unstable_getCurrentPriorityLevel,
            Re = t.unstable_ImmediatePriority,
            ze = t.unstable_UserBlockingPriority,
            Be = t.unstable_NormalPriority,
            Ve = t.unstable_LowPriority,
            He = t.unstable_IdlePriority,
            Ue = t.log,
            We = t.unstable_setDisableYieldValue,
            Ge = null,
            Ke = null;

        function qe(e) {
            if (typeof Ue == `function` && We(e), Ke && typeof Ke.setStrictMode == `function`) try {
                Ke.setStrictMode(Ge, e)
            } catch {}
        }
        var O = Math.clz32 ? Math.clz32 : Ye,
            k = Math.log,
            Je = Math.LN2;

        function Ye(e) {
            return e >>>= 0, e === 0 ? 32 : 31 - (k(e) / Je | 0) | 0
        }
        var Xe = 256,
            Ze = 262144,
            Qe = 4194304;

        function $e(e) {
            var t = e & 42;
            if (t !== 0) return t;
            switch (e & -e) {
                case 1:
                    return 1;
                case 2:
                    return 2;
                case 4:
                    return 4;
                case 8:
                    return 8;
                case 16:
                    return 16;
                case 32:
                    return 32;
                case 64:
                    return 64;
                case 128:
                    return 128;
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                    return e & 261888;
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                    return e & 3932160;
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                    return e & 62914560;
                case 67108864:
                    return 67108864;
                case 134217728:
                    return 134217728;
                case 268435456:
                    return 268435456;
                case 536870912:
                    return 536870912;
                case 1073741824:
                    return 0;
                default:
                    return e
            }
        }

        function et(e, t, n) {
            var r = e.pendingLanes;
            if (r === 0) return 0;
            var i = 0,
                a = e.suspendedLanes,
                o = e.pingedLanes;
            e = e.warmLanes;
            var s = r & 134217727;
            return s === 0 ? (s = r & ~a, s === 0 ? o === 0 ? n || (n = r & ~e, n !== 0 && (i = $e(n))) : i = $e(o) : i = $e(s)) : (r = s & ~a, r === 0 ? (o &= s, o === 0 ? n || (n = s & ~e, n !== 0 && (i = $e(n))) : i = $e(o)) : i = $e(r)), i === 0 ? 0 : t !== 0 && t !== i && (t & a) === 0 && (a = i & -i, n = t & -t, a >= n || a === 32 && n & 4194048) ? t : i
        }

        function tt(e, t) {
            return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0
        }

        function nt(e, t) {
            switch (e) {
                case 1:
                case 2:
                case 4:
                case 8:
                case 64:
                    return t + 250;
                case 16:
                case 32:
                case 128:
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                    return t + 5e3;
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                    return -1;
                case 67108864:
                case 134217728:
                case 268435456:
                case 536870912:
                case 1073741824:
                    return -1;
                default:
                    return -1
            }
        }

        function rt() {
            var e = Qe;
            return Qe <<= 1, !(Qe & 62914560) && (Qe = 4194304), e
        }

        function it(e) {
            for (var t = [], n = 0; 31 > n; n++) t.push(e);
            return t
        }

        function at(e, t) {
            e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0)
        }

        function ot(e, t, n, r, i, a) {
            var o = e.pendingLanes;
            e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
            var s = e.entanglements,
                c = e.expirationTimes,
                l = e.hiddenUpdates;
            for (n = o & ~n; 0 < n;) {
                var u = 31 - O(n),
                    d = 1 << u;
                s[u] = 0, c[u] = -1;
                var f = l[u];
                if (f !== null)
                    for (l[u] = null, u = 0; u < f.length; u++) {
                        var p = f[u];
                        p !== null && (p.lane &= -536870913)
                    }
                n &= ~d
            }
            r !== 0 && st(e, r, 0), a !== 0 && i === 0 && e.tag !== 0 && (e.suspendedLanes |= a & ~(o & ~t))
        }

        function st(e, t, n) {
            e.pendingLanes |= t, e.suspendedLanes &= ~t;
            var r = 31 - O(t);
            e.entangledLanes |= t, e.entanglements[r] = e.entanglements[r] | 1073741824 | n & 261930
        }

        function ct(e, t) {
            var n = e.entangledLanes |= t;
            for (e = e.entanglements; n;) {
                var r = 31 - O(n),
                    i = 1 << r;
                i & t | e[r] & t && (e[r] |= t), n &= ~i
            }
        }

        function lt(e, t) {
            var n = t & -t;
            return n = n & 42 ? 1 : ut(n), (n & (e.suspendedLanes | t)) === 0 ? n : 0
        }

        function ut(e) {
            switch (e) {
                case 2:
                    e = 1;
                    break;
                case 8:
                    e = 4;
                    break;
                case 32:
                    e = 16;
                    break;
                case 256:
                case 512:
                case 1024:
                case 2048:
                case 4096:
                case 8192:
                case 16384:
                case 32768:
                case 65536:
                case 131072:
                case 262144:
                case 524288:
                case 1048576:
                case 2097152:
                case 4194304:
                case 8388608:
                case 16777216:
                case 33554432:
                    e = 128;
                    break;
                case 268435456:
                    e = 134217728;
                    break;
                default:
                    e = 0
            }
            return e
        }

        function dt(e) {
            return e &= -e, 2 < e ? 8 < e ? e & 134217727 ? 32 : 268435456 : 8 : 2
        }

        function A() {
            var e = E.p;
            return e === 0 ? (e = window.event, e === void 0 ? 32 : mp(e.type)) : e
        }

        function j(e, t) {
            var n = E.p;
            try {
                return E.p = e, t()
            } finally {
                E.p = n
            }
        }
        var M = Math.random().toString(36).slice(2),
            N = `__reactFiber$` + M,
            P = `__reactProps$` + M,
            ft = `__reactContainer$` + M,
            F = `__reactEvents$` + M,
            pt = `__reactListeners$` + M,
            mt = `__reactHandles$` + M,
            I = `__reactResources$` + M,
            ht = `__reactMarker$` + M;

        function gt(e) {
            delete e[N], delete e[P], delete e[F], delete e[pt], delete e[mt]
        }

        function _t(e) {
            var t = e[N];
            if (t) return t;
            for (var n = e.parentNode; n;) {
                if (t = n[ft] || n[N]) {
                    if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
                        for (e = df(e); e !== null;) {
                            if (n = e[N]) return n;
                            e = df(e)
                        }
                    return t
                }
                e = n, n = e.parentNode
            }
            return null
        }

        function L(e) {
            if (e = e[N] || e[ft]) {
                var t = e.tag;
                if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3) return e
            }
            return null
        }

        function vt(e) {
            var t = e.tag;
            if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
            throw Error(s(33))
        }

        function R(e) {
            var t = e[I];
            return t ||= e[I] = {
                hoistableStyles: new Map,
                hoistableScripts: new Map
            }, t
        }

        function yt(e) {
            e[ht] = !0
        }
        var bt = new Set,
            xt = {};

        function St(e, t) {
            Ct(e, t), Ct(e + `Capture`, t)
        }

        function Ct(e, t) {
            for (xt[e] = t, e = 0; e < t.length; e++) bt.add(t[e])
        }
        var wt = RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),
            Tt = {},
            Et = {};

        function Dt(e) {
            return je.call(Et, e) ? !0 : je.call(Tt, e) ? !1 : wt.test(e) ? Et[e] = !0 : (Tt[e] = !0, !1)
        }

        function Ot(e, t, n) {
            if (Dt(t))
                if (n === null) e.removeAttribute(t);
                else {
                    switch (typeof n) {
                        case `undefined`:
                        case `function`:
                        case `symbol`:
                            e.removeAttribute(t);
                            return;
                        case `boolean`:
                            var r = t.toLowerCase().slice(0, 5);
                            if (r !== `data-` && r !== `aria-`) {
                                e.removeAttribute(t);
                                return
                            }
                    }
                    e.setAttribute(t, `` + n)
                }
        }

        function z(e, t, n) {
            if (n === null) e.removeAttribute(t);
            else {
                switch (typeof n) {
                    case `undefined`:
                    case `function`:
                    case `symbol`:
                    case `boolean`:
                        e.removeAttribute(t);
                        return
                }
                e.setAttribute(t, `` + n)
            }
        }

        function kt(e, t, n, r) {
            if (r === null) e.removeAttribute(n);
            else {
                switch (typeof r) {
                    case `undefined`:
                    case `function`:
                    case `symbol`:
                    case `boolean`:
                        e.removeAttribute(n);
                        return
                }
                e.setAttributeNS(t, n, `` + r)
            }
        }

        function B(e) {
            switch (typeof e) {
                case `bigint`:
                case `boolean`:
                case `number`:
                case `string`:
                case `undefined`:
                    return e;
                case `object`:
                    return e;
                default:
                    return ``
            }
        }

        function At(e) {
            var t = e.type;
            return (e = e.nodeName) && e.toLowerCase() === `input` && (t === `checkbox` || t === `radio`)
        }

        function jt(e, t, n) {
            var r = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
            if (!e.hasOwnProperty(t) && r !== void 0 && typeof r.get == `function` && typeof r.set == `function`) {
                var i = r.get,
                    a = r.set;
                return Object.defineProperty(e, t, {
                    configurable: !0,
                    get: function() {
                        return i.call(this)
                    },
                    set: function(e) {
                        n = `` + e, a.call(this, e)
                    }
                }), Object.defineProperty(e, t, {
                    enumerable: r.enumerable
                }), {
                    getValue: function() {
                        return n
                    },
                    setValue: function(e) {
                        n = `` + e
                    },
                    stopTracking: function() {
                        e._valueTracker = null, delete e[t]
                    }
                }
            }
        }

        function Mt(e) {
            if (!e._valueTracker) {
                var t = At(e) ? `checked` : `value`;
                e._valueTracker = jt(e, t, `` + e[t])
            }
        }

        function Nt(e) {
            if (!e) return !1;
            var t = e._valueTracker;
            if (!t) return !0;
            var n = t.getValue(),
                r = ``;
            return e && (r = At(e) ? e.checked ? `true` : `false` : e.value), e = r, e === n ? !1 : (t.setValue(e), !0)
        }

        function Pt(e) {
            if (e ||= typeof document < `u` ? document : void 0, e === void 0) return null;
            try {
                return e.activeElement || e.body
            } catch {
                return e.body
            }
        }
        var Ft = /[\n"\\]/g;

        function It(e) {
            return e.replace(Ft, function(e) {
                return `\\` + e.charCodeAt(0).toString(16) + ` `
            })
        }

        function Lt(e, t, n, r, i, a, o, s) {
            e.name = ``, o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean` ? e.type = o : e.removeAttribute(`type`), t == null ? o !== `submit` && o !== `reset` || e.removeAttribute(`value`) : o === `number` ? (t === 0 && e.value === `` || e.value != t) && (e.value = `` + B(t)) : e.value !== `` + B(t) && (e.value = `` + B(t)), t == null ? n == null ? r != null && e.removeAttribute(`value`) : zt(e, o, B(n)) : zt(e, o, B(t)), i == null && a != null && (e.defaultChecked = !!a), i != null && (e.checked = i && typeof i != `function` && typeof i != `symbol`), s != null && typeof s != `function` && typeof s != `symbol` && typeof s != `boolean` ? e.name = `` + B(s) : e.removeAttribute(`name`)
        }

        function Rt(e, t, n, r, i, a, o, s) {
            if (a != null && typeof a != `function` && typeof a != `symbol` && typeof a != `boolean` && (e.type = a), t != null || n != null) {
                if (!(a !== `submit` && a !== `reset` || t != null)) {
                    Mt(e);
                    return
                }
                n = n == null ? `` : `` + B(n), t = t == null ? n : `` + B(t), s || t === e.value || (e.value = t), e.defaultValue = t
            }
            r ??= i, r = typeof r != `function` && typeof r != `symbol` && !!r, e.checked = s ? e.checked : !!r, e.defaultChecked = !!r, o != null && typeof o != `function` && typeof o != `symbol` && typeof o != `boolean` && (e.name = o), Mt(e)
        }

        function zt(e, t, n) {
            t === `number` && Pt(e.ownerDocument) === e || e.defaultValue === `` + n || (e.defaultValue = `` + n)
        }

        function Bt(e, t, n, r) {
            if (e = e.options, t) {
                t = {};
                for (var i = 0; i < n.length; i++) t[`$` + n[i]] = !0;
                for (n = 0; n < e.length; n++) i = t.hasOwnProperty(`$` + e[n].value), e[n].selected !== i && (e[n].selected = i), i && r && (e[n].defaultSelected = !0)
            } else {
                for (n = `` + B(n), t = null, i = 0; i < e.length; i++) {
                    if (e[i].value === n) {
                        e[i].selected = !0, r && (e[i].defaultSelected = !0);
                        return
                    }
                    t !== null || e[i].disabled || (t = e[i])
                }
                t !== null && (t.selected = !0)
            }
        }

        function Vt(e, t, n) {
            if (t != null && (t = `` + B(t), t !== e.value && (e.value = t), n == null)) {
                e.defaultValue !== t && (e.defaultValue = t);
                return
            }
            e.defaultValue = n == null ? `` : `` + B(n)
        }

        function Ht(e, t, n, r) {
            if (t == null) {
                if (r != null) {
                    if (n != null) throw Error(s(92));
                    if (ue(r)) {
                        if (1 < r.length) throw Error(s(93));
                        r = r[0]
                    }
                    n = r
                }
                n ??= ``, t = n
            }
            n = B(t), e.defaultValue = n, r = e.textContent, r === n && r !== `` && r !== null && (e.value = r), Mt(e)
        }

        function Ut(e, t) {
            if (t) {
                var n = e.firstChild;
                if (n && n === e.lastChild && n.nodeType === 3) {
                    n.nodeValue = t;
                    return
                }
            }
            e.textContent = t
        }
        var Wt = new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));

        function Gt(e, t, n) {
            var r = t.indexOf(`--`) === 0;
            n == null || typeof n == `boolean` || n === `` ? r ? e.setProperty(t, ``) : t === `float` ? e.cssFloat = `` : e[t] = `` : r ? e.setProperty(t, n) : typeof n != `number` || n === 0 || Wt.has(t) ? t === `float` ? e.cssFloat = n : e[t] = (`` + n).trim() : e[t] = n + `px`
        }

        function Kt(e, t, n) {
            if (t != null && typeof t != `object`) throw Error(s(62));
            if (e = e.style, n != null) {
                for (var r in n) !n.hasOwnProperty(r) || t != null && t.hasOwnProperty(r) || (r.indexOf(`--`) === 0 ? e.setProperty(r, ``) : r === `float` ? e.cssFloat = `` : e[r] = ``);
                for (var i in t) r = t[i], t.hasOwnProperty(i) && n[i] !== r && Gt(e, i, r)
            } else
                for (var a in t) t.hasOwnProperty(a) && Gt(e, a, t[a])
        }

        function qt(e) {
            if (e.indexOf(`-`) === -1) return !1;
            switch (e) {
                case `annotation-xml`:
                case `color-profile`:
                case `font-face`:
                case `font-face-src`:
                case `font-face-uri`:
                case `font-face-format`:
                case `font-face-name`:
                case `missing-glyph`:
                    return !1;
                default:
                    return !0
            }
        }
        var Jt = new Map([
                [`acceptCharset`, `accept-charset`],
                [`htmlFor`, `for`],
                [`httpEquiv`, `http-equiv`],
                [`crossOrigin`, `crossorigin`],
                [`accentHeight`, `accent-height`],
                [`alignmentBaseline`, `alignment-baseline`],
                [`arabicForm`, `arabic-form`],
                [`baselineShift`, `baseline-shift`],
                [`capHeight`, `cap-height`],
                [`clipPath`, `clip-path`],
                [`clipRule`, `clip-rule`],
                [`colorInterpolation`, `color-interpolation`],
                [`colorInterpolationFilters`, `color-interpolation-filters`],
                [`colorProfile`, `color-profile`],
                [`colorRendering`, `color-rendering`],
                [`dominantBaseline`, `dominant-baseline`],
                [`enableBackground`, `enable-background`],
                [`fillOpacity`, `fill-opacity`],
                [`fillRule`, `fill-rule`],
                [`floodColor`, `flood-color`],
                [`floodOpacity`, `flood-opacity`],
                [`fontFamily`, `font-family`],
                [`fontSize`, `font-size`],
                [`fontSizeAdjust`, `font-size-adjust`],
                [`fontStretch`, `font-stretch`],
                [`fontStyle`, `font-style`],
                [`fontVariant`, `font-variant`],
                [`fontWeight`, `font-weight`],
                [`glyphName`, `glyph-name`],
                [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`],
                [`glyphOrientationVertical`, `glyph-orientation-vertical`],
                [`horizAdvX`, `horiz-adv-x`],
                [`horizOriginX`, `horiz-origin-x`],
                [`imageRendering`, `image-rendering`],
                [`letterSpacing`, `letter-spacing`],
                [`lightingColor`, `lighting-color`],
                [`markerEnd`, `marker-end`],
                [`markerMid`, `marker-mid`],
                [`markerStart`, `marker-start`],
                [`overlinePosition`, `overline-position`],
                [`overlineThickness`, `overline-thickness`],
                [`paintOrder`, `paint-order`],
                [`panose-1`, `panose-1`],
                [`pointerEvents`, `pointer-events`],
                [`renderingIntent`, `rendering-intent`],
                [`shapeRendering`, `shape-rendering`],
                [`stopColor`, `stop-color`],
                [`stopOpacity`, `stop-opacity`],
                [`strikethroughPosition`, `strikethrough-position`],
                [`strikethroughThickness`, `strikethrough-thickness`],
                [`strokeDasharray`, `stroke-dasharray`],
                [`strokeDashoffset`, `stroke-dashoffset`],
                [`strokeLinecap`, `stroke-linecap`],
                [`strokeLinejoin`, `stroke-linejoin`],
                [`strokeMiterlimit`, `stroke-miterlimit`],
                [`strokeOpacity`, `stroke-opacity`],
                [`strokeWidth`, `stroke-width`],
                [`textAnchor`, `text-anchor`],
                [`textDecoration`, `text-decoration`],
                [`textRendering`, `text-rendering`],
                [`transformOrigin`, `transform-origin`],
                [`underlinePosition`, `underline-position`],
                [`underlineThickness`, `underline-thickness`],
                [`unicodeBidi`, `unicode-bidi`],
                [`unicodeRange`, `unicode-range`],
                [`unitsPerEm`, `units-per-em`],
                [`vAlphabetic`, `v-alphabetic`],
                [`vHanging`, `v-hanging`],
                [`vIdeographic`, `v-ideographic`],
                [`vMathematical`, `v-mathematical`],
                [`vectorEffect`, `vector-effect`],
                [`vertAdvY`, `vert-adv-y`],
                [`vertOriginX`, `vert-origin-x`],
                [`vertOriginY`, `vert-origin-y`],
                [`wordSpacing`, `word-spacing`],
                [`writingMode`, `writing-mode`],
                [`xmlnsXlink`, `xmlns:xlink`],
                [`xHeight`, `x-height`]
            ]),
            Yt = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;

        function Xt(e) {
            return Yt.test(`` + e) ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')` : e
        }

        function Zt() {}
        var Qt = null;

        function $t(e) {
            return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e
        }
        var en = null,
            tn = null;

        function nn(e) {
            var t = L(e);
            if (t && (e = t.stateNode)) {
                var n = e[P] || null;
                a: switch (e = t.stateNode, t.type) {
                    case `input`:
                        if (Lt(e, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), t = n.name, n.type === `radio` && t != null) {
                            for (n = e; n.parentNode;) n = n.parentNode;
                            for (n = n.querySelectorAll(`input[name="` + It(`` + t) + `"][type="radio"]`), t = 0; t < n.length; t++) {
                                var r = n[t];
                                if (r !== e && r.form === e.form) {
                                    var i = r[P] || null;
                                    if (!i) throw Error(s(90));
                                    Lt(r, i.value, i.defaultValue, i.defaultValue, i.checked, i.defaultChecked, i.type, i.name)
                                }
                            }
                            for (t = 0; t < n.length; t++) r = n[t], r.form === e.form && Nt(r)
                        }
                        break a;
                    case `textarea`:
                        Vt(e, n.value, n.defaultValue);
                        break a;
                    case `select`:
                        t = n.value, t != null && Bt(e, !!n.multiple, t, !1)
                }
            }
        }
        var rn = !1;

        function V(e, t, n) {
            if (rn) return e(t, n);
            rn = !0;
            try {
                return e(t)
            } finally {
                if (rn = !1, (en !== null || tn !== null) && (vu(), en && (t = en, e = tn, tn = en = null, nn(t), e)))
                    for (t = 0; t < e.length; t++) nn(e[t])
            }
        }

        function an(e, t) {
            var n = e.stateNode;
            if (n === null) return null;
            var r = n[P] || null;
            if (r === null) return null;
            n = r[t];
            a: switch (t) {
                case `onClick`:
                case `onClickCapture`:
                case `onDoubleClick`:
                case `onDoubleClickCapture`:
                case `onMouseDown`:
                case `onMouseDownCapture`:
                case `onMouseMove`:
                case `onMouseMoveCapture`:
                case `onMouseUp`:
                case `onMouseUpCapture`:
                case `onMouseEnter`:
                    (r = !r.disabled) || (e = e.type, r = !(e === `button` || e === `input` || e === `select` || e === `textarea`)), e = !r;
                    break a;
                default:
                    e = !1
            }
            if (e) return null;
            if (n && typeof n != `function`) throw Error(s(231, t, typeof n));
            return n
        }
        var on = !(typeof window > `u` || window.document === void 0 || window.document.createElement === void 0),
            sn = !1;
        if (on) try {
            var cn = {};
            Object.defineProperty(cn, `passive`, {
                get: function() {
                    sn = !0
                }
            }), window.addEventListener(`test`, cn, cn), window.removeEventListener(`test`, cn, cn)
        } catch {
            sn = !1
        }
        var ln = null,
            un = null,
            dn = null;

        function fn() {
            if (dn) return dn;
            var e, t = un,
                n = t.length,
                r, i = `value` in ln ? ln.value : ln.textContent,
                a = i.length;
            for (e = 0; e < n && t[e] === i[e]; e++);
            var o = n - e;
            for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
            return dn = i.slice(e, 1 < r ? 1 - r : void 0)
        }

        function H(e) {
            var t = e.keyCode;
            return `charCode` in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0
        }

        function pn() {
            return !0
        }

        function mn() {
            return !1
        }

        function U(e) {
            function t(t, n, r, i, a) {
                for (var o in this._reactName = t, this._targetInst = r, this.type = n, this.nativeEvent = i, this.target = a, this.currentTarget = null, e) e.hasOwnProperty(o) && (t = e[o], this[o] = t ? t(i) : i[o]);
                return this.isDefaultPrevented = (i.defaultPrevented == null ? !1 === i.returnValue : i.defaultPrevented) ? pn : mn, this.isPropagationStopped = mn, this
            }
            return h(t.prototype, {
                preventDefault: function() {
                    this.defaultPrevented = !0;
                    var e = this.nativeEvent;
                    e && (e.preventDefault ? e.preventDefault() : typeof e.returnValue != `unknown` && (e.returnValue = !1), this.isDefaultPrevented = pn)
                },
                stopPropagation: function() {
                    var e = this.nativeEvent;
                    e && (e.stopPropagation ? e.stopPropagation() : typeof e.cancelBubble != `unknown` && (e.cancelBubble = !0), this.isPropagationStopped = pn)
                },
                persist: function() {},
                isPersistent: pn
            }), t
        }
        var hn = {
                eventPhase: 0,
                bubbles: 0,
                cancelable: 0,
                timeStamp: function(e) {
                    return e.timeStamp || Date.now()
                },
                defaultPrevented: 0,
                isTrusted: 0
            },
            gn = U(hn),
            _n = h({}, hn, {
                view: 0,
                detail: 0
            }),
            vn = U(_n),
            yn, bn, xn, Sn = h({}, _n, {
                screenX: 0,
                screenY: 0,
                clientX: 0,
                clientY: 0,
                pageX: 0,
                pageY: 0,
                ctrlKey: 0,
                shiftKey: 0,
                altKey: 0,
                metaKey: 0,
                getModifierState: jn,
                button: 0,
                buttons: 0,
                relatedTarget: function(e) {
                    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
                },
                movementX: function(e) {
                    return `movementX` in e ? e.movementX : (e !== xn && (xn && e.type === `mousemove` ? (yn = e.screenX - xn.screenX, bn = e.screenY - xn.screenY) : bn = yn = 0, xn = e), yn)
                },
                movementY: function(e) {
                    return `movementY` in e ? e.movementY : bn
                }
            }),
            Cn = U(Sn),
            wn = U(h({}, Sn, {
                dataTransfer: 0
            })),
            Tn = U(h({}, _n, {
                relatedTarget: 0
            })),
            W = U(h({}, hn, {
                animationName: 0,
                elapsedTime: 0,
                pseudoElement: 0
            })),
            En = U(h({}, hn, {
                clipboardData: function(e) {
                    return `clipboardData` in e ? e.clipboardData : window.clipboardData
                }
            })),
            Dn = U(h({}, hn, {
                data: 0
            })),
            On = {
                Esc: `Escape`,
                Spacebar: ` `,
                Left: `ArrowLeft`,
                Up: `ArrowUp`,
                Right: `ArrowRight`,
                Down: `ArrowDown`,
                Del: `Delete`,
                Win: `OS`,
                Menu: `ContextMenu`,
                Apps: `ContextMenu`,
                Scroll: `ScrollLock`,
                MozPrintableKey: `Unidentified`
            },
            kn = {
                8: `Backspace`,
                9: `Tab`,
                12: `Clear`,
                13: `Enter`,
                16: `Shift`,
                17: `Control`,
                18: `Alt`,
                19: `Pause`,
                20: `CapsLock`,
                27: `Escape`,
                32: ` `,
                33: `PageUp`,
                34: `PageDown`,
                35: `End`,
                36: `Home`,
                37: `ArrowLeft`,
                38: `ArrowUp`,
                39: `ArrowRight`,
                40: `ArrowDown`,
                45: `Insert`,
                46: `Delete`,
                112: `F1`,
                113: `F2`,
                114: `F3`,
                115: `F4`,
                116: `F5`,
                117: `F6`,
                118: `F7`,
                119: `F8`,
                120: `F9`,
                121: `F10`,
                122: `F11`,
                123: `F12`,
                144: `NumLock`,
                145: `ScrollLock`,
                224: `Meta`
            },
            An = {
                Alt: `altKey`,
                Control: `ctrlKey`,
                Meta: `metaKey`,
                Shift: `shiftKey`
            };

        function G(e) {
            var t = this.nativeEvent;
            return t.getModifierState ? t.getModifierState(e) : (e = An[e]) ? !!t[e] : !1
        }

        function jn() {
            return G
        }
        var Mn = U(h({}, _n, {
                key: function(e) {
                    if (e.key) {
                        var t = On[e.key] || e.key;
                        if (t !== `Unidentified`) return t
                    }
                    return e.type === `keypress` ? (e = H(e), e === 13 ? `Enter` : String.fromCharCode(e)) : e.type === `keydown` || e.type === `keyup` ? kn[e.keyCode] || `Unidentified` : ``
                },
                code: 0,
                location: 0,
                ctrlKey: 0,
                shiftKey: 0,
                altKey: 0,
                metaKey: 0,
                repeat: 0,
                locale: 0,
                getModifierState: jn,
                charCode: function(e) {
                    return e.type === `keypress` ? H(e) : 0
                },
                keyCode: function(e) {
                    return e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0
                },
                which: function(e) {
                    return e.type === `keypress` ? H(e) : e.type === `keydown` || e.type === `keyup` ? e.keyCode : 0
                }
            })),
            Nn = U(h({}, Sn, {
                pointerId: 0,
                width: 0,
                height: 0,
                pressure: 0,
                tangentialPressure: 0,
                tiltX: 0,
                tiltY: 0,
                twist: 0,
                pointerType: 0,
                isPrimary: 0
            })),
            Pn = U(h({}, _n, {
                touches: 0,
                targetTouches: 0,
                changedTouches: 0,
                altKey: 0,
                metaKey: 0,
                ctrlKey: 0,
                shiftKey: 0,
                getModifierState: jn
            })),
            Fn = U(h({}, hn, {
                propertyName: 0,
                elapsedTime: 0,
                pseudoElement: 0
            })),
            In = U(h({}, Sn, {
                deltaX: function(e) {
                    return `deltaX` in e ? e.deltaX : `wheelDeltaX` in e ? -e.wheelDeltaX : 0
                },
                deltaY: function(e) {
                    return `deltaY` in e ? e.deltaY : `wheelDeltaY` in e ? -e.wheelDeltaY : `wheelDelta` in e ? -e.wheelDelta : 0
                },
                deltaZ: 0,
                deltaMode: 0
            })),
            Ln = U(h({}, hn, {
                newState: 0,
                oldState: 0
            })),
            Rn = [9, 13, 27, 32],
            zn = on && `CompositionEvent` in window,
            Bn = null;
        on && `documentMode` in document && (Bn = document.documentMode);
        var Vn = on && `TextEvent` in window && !Bn,
            Hn = on && (!zn || Bn && 8 < Bn && 11 >= Bn),
            Un = ` `,
            Wn = !1;

        function Gn(e, t) {
            switch (e) {
                case `keyup`:
                    return Rn.indexOf(t.keyCode) !== -1;
                case `keydown`:
                    return t.keyCode !== 229;
                case `keypress`:
                case `mousedown`:
                case `focusout`:
                    return !0;
                default:
                    return !1
            }
        }

        function Kn(e) {
            return e = e.detail, typeof e == `object` && `data` in e ? e.data : null
        }
        var qn = !1;

        function K(e, t) {
            switch (e) {
                case `compositionend`:
                    return Kn(t);
                case `keypress`:
                    return t.which === 32 ? (Wn = !0, Un) : null;
                case `textInput`:
                    return e = t.data, e === Un && Wn ? null : e;
                default:
                    return null
            }
        }

        function Jn(e, t) {
            if (qn) return e === `compositionend` || !zn && Gn(e, t) ? (e = fn(), dn = un = ln = null, qn = !1, e) : null;
            switch (e) {
                case `paste`:
                    return null;
                case `keypress`:
                    if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
                        if (t.char && 1 < t.char.length) return t.char;
                        if (t.which) return String.fromCharCode(t.which)
                    }
                    return null;
                case `compositionend`:
                    return Hn && t.locale !== `ko` ? null : t.data;
                default:
                    return null
            }
        }
        var Yn = {
            color: !0,
            date: !0,
            datetime: !0,
            "datetime-local": !0,
            email: !0,
            month: !0,
            number: !0,
            password: !0,
            range: !0,
            search: !0,
            tel: !0,
            text: !0,
            time: !0,
            url: !0,
            week: !0
        };

        function Xn(e) {
            var t = e && e.nodeName && e.nodeName.toLowerCase();
            return t === `input` ? !!Yn[e.type] : t === `textarea`
        }

        function Zn(e, t, n, r) {
            en ? tn ? tn.push(r) : tn = [r] : en = r, t = Td(t, `onChange`), 0 < t.length && (n = new gn(`onChange`, `change`, null, n, r), e.push({
                event: n,
                listeners: t
            }))
        }
        var Qn = null,
            $n = null;

        function er(e) {
            vd(e, 0)
        }

        function tr(e) {
            if (Nt(vt(e))) return e
        }

        function nr(e, t) {
            if (e === `change`) return t
        }
        var rr = !1;
        if (on) {
            var ir;
            if (on) {
                var ar = `oninput` in document;
                if (!ar) {
                    var or = document.createElement(`div`);
                    or.setAttribute(`oninput`, `return;`), ar = typeof or.oninput == `function`
                }
                ir = ar
            } else ir = !1;
            rr = ir && (!document.documentMode || 9 < document.documentMode)
        }

        function sr() {
            Qn && (Qn.detachEvent(`onpropertychange`, cr), $n = Qn = null)
        }

        function cr(e) {
            if (e.propertyName === `value` && tr($n)) {
                var t = [];
                Zn(t, $n, e, $t(e)), V(er, t)
            }
        }

        function lr(e, t, n) {
            e === `focusin` ? (sr(), Qn = t, $n = n, Qn.attachEvent(`onpropertychange`, cr)) : e === `focusout` && sr()
        }

        function ur(e) {
            if (e === `selectionchange` || e === `keyup` || e === `keydown`) return tr($n)
        }

        function dr(e, t) {
            if (e === `click`) return tr(t)
        }

        function fr(e, t) {
            if (e === `input` || e === `change`) return tr(t)
        }

        function pr(e, t) {
            return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t
        }
        var mr = typeof Object.is == `function` ? Object.is : pr;

        function hr(e, t) {
            if (mr(e, t)) return !0;
            if (typeof e != `object` || !e || typeof t != `object` || !t) return !1;
            var n = Object.keys(e),
                r = Object.keys(t);
            if (n.length !== r.length) return !1;
            for (r = 0; r < n.length; r++) {
                var i = n[r];
                if (!je.call(t, i) || !mr(e[i], t[i])) return !1
            }
            return !0
        }

        function gr(e) {
            for (; e && e.firstChild;) e = e.firstChild;
            return e
        }

        function _r(e, t) {
            var n = gr(e);
            e = 0;
            for (var r; n;) {
                if (n.nodeType === 3) {
                    if (r = e + n.textContent.length, e <= t && r >= t) return {
                        node: n,
                        offset: t - e
                    };
                    e = r
                }
                a: {
                    for (; n;) {
                        if (n.nextSibling) {
                            n = n.nextSibling;
                            break a
                        }
                        n = n.parentNode
                    }
                    n = void 0
                }
                n = gr(n)
            }
        }

        function vr(e, t) {
            return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? vr(e, t.parentNode) : `contains` in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
        }

        function yr(e) {
            e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
            for (var t = Pt(e.document); t instanceof e.HTMLIFrameElement;) {
                try {
                    var n = typeof t.contentWindow.location.href == `string`
                } catch {
                    n = !1
                }
                if (n) e = t.contentWindow;
                else break;
                t = Pt(e.document)
            }
            return t
        }

        function br(e) {
            var t = e && e.nodeName && e.nodeName.toLowerCase();
            return t && (t === `input` && (e.type === `text` || e.type === `search` || e.type === `tel` || e.type === `url` || e.type === `password`) || t === `textarea` || e.contentEditable === `true`)
        }
        var xr = on && `documentMode` in document && 11 >= document.documentMode,
            Sr = null,
            Cr = null,
            wr = null,
            Tr = !1;

        function Er(e, t, n) {
            var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
            Tr || Sr == null || Sr !== Pt(r) || (r = Sr, `selectionStart` in r && br(r) ? r = {
                start: r.selectionStart,
                end: r.selectionEnd
            } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = {
                anchorNode: r.anchorNode,
                anchorOffset: r.anchorOffset,
                focusNode: r.focusNode,
                focusOffset: r.focusOffset
            }), wr && hr(wr, r) || (wr = r, r = Td(Cr, `onSelect`), 0 < r.length && (t = new gn(`onSelect`, `select`, null, t, n), e.push({
                event: t,
                listeners: r
            }), t.target = Sr)))
        }

        function Dr(e, t) {
            var n = {};
            return n[e.toLowerCase()] = t.toLowerCase(), n[`Webkit` + e] = `webkit` + t, n[`Moz` + e] = `moz` + t, n
        }
        var Or = {
                animationend: Dr(`Animation`, `AnimationEnd`),
                animationiteration: Dr(`Animation`, `AnimationIteration`),
                animationstart: Dr(`Animation`, `AnimationStart`),
                transitionrun: Dr(`Transition`, `TransitionRun`),
                transitionstart: Dr(`Transition`, `TransitionStart`),
                transitioncancel: Dr(`Transition`, `TransitionCancel`),
                transitionend: Dr(`Transition`, `TransitionEnd`)
            },
            kr = {},
            Ar = {};
        on && (Ar = document.createElement(`div`).style, `AnimationEvent` in window || (delete Or.animationend.animation, delete Or.animationiteration.animation, delete Or.animationstart.animation), `TransitionEvent` in window || delete Or.transitionend.transition);

        function jr(e) {
            if (kr[e]) return kr[e];
            if (!Or[e]) return e;
            var t = Or[e],
                n;
            for (n in t)
                if (t.hasOwnProperty(n) && n in Ar) return kr[e] = t[n];
            return e
        }
        var Mr = jr(`animationend`),
            Nr = jr(`animationiteration`),
            Pr = jr(`animationstart`),
            Fr = jr(`transitionrun`),
            Ir = jr(`transitionstart`),
            Lr = jr(`transitioncancel`),
            Rr = jr(`transitionend`),
            zr = new Map,
            Br = `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
        Br.push(`scrollEnd`);

        function Vr(e, t) {
            zr.set(e, t), St(t, [e])
        }
        var Hr = typeof reportError == `function` ? reportError : function(e) {
                if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
                    var t = new window.ErrorEvent(`error`, {
                        bubbles: !0,
                        cancelable: !0,
                        message: typeof e == `object` && e && typeof e.message == `string` ? String(e.message) : String(e),
                        error: e
                    });
                    if (!window.dispatchEvent(t)) return
                } else if (typeof process == `object` && typeof process.emit == `function`) {
                    process.emit(`uncaughtException`, e);
                    return
                }
                console.error(e)
            },
            Ur = [],
            Wr = 0,
            Gr = 0;

        function Kr() {
            for (var e = Wr, t = Gr = Wr = 0; t < e;) {
                var n = Ur[t];
                Ur[t++] = null;
                var r = Ur[t];
                Ur[t++] = null;
                var i = Ur[t];
                Ur[t++] = null;
                var a = Ur[t];
                if (Ur[t++] = null, r !== null && i !== null) {
                    var o = r.pending;
                    o === null ? i.next = i : (i.next = o.next, o.next = i), r.pending = i
                }
                a !== 0 && Xr(n, i, a)
            }
        }

        function qr(e, t, n, r) {
            Ur[Wr++] = e, Ur[Wr++] = t, Ur[Wr++] = n, Ur[Wr++] = r, Gr |= r, e.lanes |= r, e = e.alternate, e !== null && (e.lanes |= r)
        }

        function Jr(e, t, n, r) {
            return qr(e, t, n, r), Zr(e)
        }

        function Yr(e, t) {
            return qr(e, null, null, t), Zr(e)
        }

        function Xr(e, t, n) {
            e.lanes |= n;
            var r = e.alternate;
            r !== null && (r.lanes |= n);
            for (var i = !1, a = e.return; a !== null;) a.childLanes |= n, r = a.alternate, r !== null && (r.childLanes |= n), a.tag === 22 && (e = a.stateNode, e === null || e._visibility & 1 || (i = !0)), e = a, a = a.return;
            return e.tag === 3 ? (a = e.stateNode, i && t !== null && (i = 31 - O(n), e = a.hiddenUpdates, r = e[i], r === null ? e[i] = [t] : r.push(t), t.lane = n | 536870912), a) : null
        }

        function Zr(e) {
            if (50 < lu) throw lu = 0, uu = null, Error(s(185));
            for (var t = e.return; t !== null;) e = t, t = e.return;
            return e.tag === 3 ? e.stateNode : null
        }
        var Qr = {};

        function $r(e, t, n, r) {
            this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
        }

        function q(e, t, n, r) {
            return new $r(e, t, n, r)
        }

        function ei(e) {
            return e = e.prototype, !(!e || !e.isReactComponent)
        }

        function ti(e, t) {
            var n = e.alternate;
            return n === null ? (n = q(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 65011712, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : {
                lanes: t.lanes,
                firstContext: t.firstContext
            }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n
        }

        function ni(e, t) {
            e.flags &= 65011714;
            var n = e.alternate;
            return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
                lanes: t.lanes,
                firstContext: t.firstContext
            }), e
        }

        function ri(e, t, n, r, i, a) {
            var o = 0;
            if (r = e, typeof e == `function`) ei(e) && (o = 1);
            else if (typeof e == `string`) o = Uf(e, n, D.current) ? 26 : e === `html` || e === `head` || e === `body` ? 27 : 5;
            else a: switch (e) {
                case ie:
                    return e = q(31, n, t, i), e.elementType = ie, e.lanes = a, e;
                case y:
                    return ii(n.children, i, a, t);
                case b:
                    o = 8, i |= 24;
                    break;
                case x:
                    return e = q(12, n, t, i | 2), e.elementType = x, e.lanes = a, e;
                case ee:
                    return e = q(13, n, t, i), e.elementType = ee, e.lanes = a, e;
                case te:
                    return e = q(19, n, t, i), e.elementType = te, e.lanes = a, e;
                default:
                    if (typeof e == `object` && e) switch (e.$$typeof) {
                        case C:
                            o = 10;
                            break a;
                        case S:
                            o = 9;
                            break a;
                        case w:
                            o = 11;
                            break a;
                        case ne:
                            o = 14;
                            break a;
                        case re:
                            o = 16, r = null;
                            break a
                    }
                    o = 29, n = Error(s(130, e === null ? `null` : typeof e, ``)), r = null
            }
            return t = q(o, n, t, i), t.elementType = e, t.type = r, t.lanes = a, t
        }

        function ii(e, t, n, r) {
            return e = q(7, e, r, t), e.lanes = n, e
        }

        function ai(e, t, n) {
            return e = q(6, e, null, t), e.lanes = n, e
        }

        function oi(e) {
            var t = q(18, null, null, 0);
            return t.stateNode = e, t
        }

        function si(e, t, n) {
            return t = q(4, e.children === null ? [] : e.children, e.key, t), t.lanes = n, t.stateNode = {
                containerInfo: e.containerInfo,
                pendingChildren: null,
                implementation: e.implementation
            }, t
        }
        var ci = new WeakMap;

        function li(e, t) {
            if (typeof e == `object` && e) {
                var n = ci.get(e);
                return n === void 0 ? (t = {
                    value: e,
                    source: t,
                    stack: Ae(t)
                }, ci.set(e, t), t) : n
            }
            return {
                value: e,
                source: t,
                stack: Ae(t)
            }
        }
        var ui = [],
            di = 0,
            fi = null,
            pi = 0,
            mi = [],
            hi = 0,
            gi = null,
            _i = 1,
            vi = ``;

        function yi(e, t) {
            ui[di++] = pi, ui[di++] = fi, fi = e, pi = t
        }

        function bi(e, t, n) {
            mi[hi++] = _i, mi[hi++] = vi, mi[hi++] = gi, gi = e;
            var r = _i;
            e = vi;
            var i = 32 - O(r) - 1;
            r &= ~(1 << i), n += 1;
            var a = 32 - O(t) + i;
            if (30 < a) {
                var o = i - i % 5;
                a = (r & (1 << o) - 1).toString(32), r >>= o, i -= o, _i = 1 << 32 - O(t) + i | n << i | r, vi = a + e
            } else _i = 1 << a | n << i | r, vi = e
        }

        function xi(e) {
            e.return !== null && (yi(e, 1), bi(e, 1, 0))
        }

        function Si(e) {
            for (; e === fi;) fi = ui[--di], ui[di] = null, pi = ui[--di], ui[di] = null;
            for (; e === gi;) gi = mi[--hi], mi[hi] = null, vi = mi[--hi], mi[hi] = null, _i = mi[--hi], mi[hi] = null
        }

        function Ci(e, t) {
            mi[hi++] = _i, mi[hi++] = vi, mi[hi++] = gi, _i = t.id, vi = t.overflow, gi = e
        }
        var wi = null,
            Ti = null,
            J = !1,
            Ei = null,
            Di = !1,
            Oi = Error(s(519));

        function ki(e) {
            throw Fi(li(Error(s(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? `text` : `HTML`, ``)), e)), Oi
        }

        function Ai(e) {
            var t = e.stateNode,
                n = e.type,
                r = e.memoizedProps;
            switch (t[N] = e, t[P] = r, n) {
                case `dialog`:
                    $(`cancel`, t), $(`close`, t);
                    break;
                case `iframe`:
                case `object`:
                case `embed`:
                    $(`load`, t);
                    break;
                case `video`:
                case `audio`:
                    for (n = 0; n < gd.length; n++) $(gd[n], t);
                    break;
                case `source`:
                    $(`error`, t);
                    break;
                case `img`:
                case `image`:
                case `link`:
                    $(`error`, t), $(`load`, t);
                    break;
                case `details`:
                    $(`toggle`, t);
                    break;
                case `input`:
                    $(`invalid`, t), Rt(t, r.value, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name, !0);
                    break;
                case `select`:
                    $(`invalid`, t);
                    break;
                case `textarea`:
                    $(`invalid`, t), Ht(t, r.value, r.defaultValue, r.children)
            }
            n = r.children, typeof n != `string` && typeof n != `number` && typeof n != `bigint` || t.textContent === `` + n || !0 === r.suppressHydrationWarning || jd(t.textContent, n) ? (r.popover != null && ($(`beforetoggle`, t), $(`toggle`, t)), r.onScroll != null && $(`scroll`, t), r.onScrollEnd != null && $(`scrollend`, t), r.onClick != null && (t.onclick = Zt), t = !0) : t = !1, t || ki(e, !0)
        }

        function ji(e) {
            for (wi = e.return; wi;) switch (wi.tag) {
                case 5:
                case 31:
                case 13:
                    Di = !1;
                    return;
                case 27:
                case 3:
                    Di = !0;
                    return;
                default:
                    wi = wi.return
            }
        }

        function Mi(e) {
            if (e !== wi) return !1;
            if (!J) return ji(e), J = !0, !1;
            var t = e.tag,
                n;
            if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== `form` && n !== `button`) || Ud(e.type, e.memoizedProps)), n = !n), n && Ti && ki(e), ji(e), t === 13) {
                if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(317));
                Ti = uf(e)
            } else if (t === 31) {
                if (e = e.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(317));
                Ti = uf(e)
            } else t === 27 ? (t = Ti, Zd(e.type) ? (e = lf, lf = null, Ti = e) : Ti = t) : Ti = wi ? cf(e.stateNode.nextSibling) : null;
            return !0
        }

        function Ni() {
            Ti = wi = null, J = !1
        }

        function Pi() {
            var e = Ei;
            return e !== null && (Yl === null ? Yl = e : Yl.push.apply(Yl, e), Ei = null), e
        }

        function Fi(e) {
            Ei === null ? Ei = [e] : Ei.push(e)
        }
        var Ii = me(null),
            Li = null,
            Ri = null;

        function zi(e, t, n) {
            ge(Ii, t._currentValue), t._currentValue = n
        }

        function Bi(e) {
            e._currentValue = Ii.current, he(Ii)
        }

        function Vi(e, t, n) {
            for (; e !== null;) {
                var r = e.alternate;
                if ((e.childLanes & t) === t ? r !== null && (r.childLanes & t) !== t && (r.childLanes |= t) : (e.childLanes |= t, r !== null && (r.childLanes |= t)), e === n) break;
                e = e.return
            }
        }

        function Hi(e, t, n, r) {
            var i = e.child;
            for (i !== null && (i.return = e); i !== null;) {
                var a = i.dependencies;
                if (a !== null) {
                    var o = i.child;
                    a = a.firstContext;
                    a: for (; a !== null;) {
                        var c = a;
                        a = i;
                        for (var l = 0; l < t.length; l++)
                            if (c.context === t[l]) {
                                a.lanes |= n, c = a.alternate, c !== null && (c.lanes |= n), Vi(a.return, n, e), r || (o = null);
                                break a
                            } a = c.next
                    }
                } else if (i.tag === 18) {
                    if (o = i.return, o === null) throw Error(s(341));
                    o.lanes |= n, a = o.alternate, a !== null && (a.lanes |= n), Vi(o, n, e), o = null
                } else o = i.child;
                if (o !== null) o.return = i;
                else
                    for (o = i; o !== null;) {
                        if (o === e) {
                            o = null;
                            break
                        }
                        if (i = o.sibling, i !== null) {
                            i.return = o.return, o = i;
                            break
                        }
                        o = o.return
                    }
                i = o
            }
        }

        function Ui(e, t, n, r) {
            e = null;
            for (var i = t, a = !1; i !== null;) {
                if (!a) {
                    if (i.flags & 524288) a = !0;
                    else if (i.flags & 262144) break
                }
                if (i.tag === 10) {
                    var o = i.alternate;
                    if (o === null) throw Error(s(387));
                    if (o = o.memoizedProps, o !== null) {
                        var c = i.type;
                        mr(i.pendingProps.value, o.value) || (e === null ? e = [c] : e.push(c))
                    }
                } else if (i === ye.current) {
                    if (o = i.alternate, o === null) throw Error(s(387));
                    o.memoizedState.memoizedState !== i.memoizedState.memoizedState && (e === null ? e = [Qf] : e.push(Qf))
                }
                i = i.return
            }
            e !== null && Hi(t, e, n, r), t.flags |= 262144
        }

        function Wi(e) {
            for (e = e.firstContext; e !== null;) {
                if (!mr(e.context._currentValue, e.memoizedValue)) return !0;
                e = e.next
            }
            return !1
        }

        function Gi(e) {
            Li = e, Ri = null, e = e.dependencies, e !== null && (e.firstContext = null)
        }

        function Ki(e) {
            return Ji(Li, e)
        }

        function qi(e, t) {
            return Li === null && Gi(e), Ji(e, t)
        }

        function Ji(e, t) {
            var n = t._currentValue;
            if (t = {
                    context: t,
                    memoizedValue: n,
                    next: null
                }, Ri === null) {
                if (e === null) throw Error(s(308));
                Ri = t, e.dependencies = {
                    lanes: 0,
                    firstContext: t
                }, e.flags |= 524288
            } else Ri = Ri.next = t;
            return n
        }
        var Yi = typeof AbortController < `u` ? AbortController : function() {
                var e = [],
                    t = this.signal = {
                        aborted: !1,
                        addEventListener: function(t, n) {
                            e.push(n)
                        }
                    };
                this.abort = function() {
                    t.aborted = !0, e.forEach(function(e) {
                        return e()
                    })
                }
            },
            Xi = t.unstable_scheduleCallback,
            Zi = t.unstable_NormalPriority,
            Qi = {
                $$typeof: C,
                Consumer: null,
                Provider: null,
                _currentValue: null,
                _currentValue2: null,
                _threadCount: 0
            };

        function $i() {
            return {
                controller: new Yi,
                data: new Map,
                refCount: 0
            }
        }

        function ea(e) {
            e.refCount--, e.refCount === 0 && Xi(Zi, function() {
                e.controller.abort()
            })
        }
        var ta = null,
            na = 0,
            ra = 0,
            ia = null;

        function aa(e, t) {
            if (ta === null) {
                var n = ta = [];
                na = 0, ra = ud(), ia = {
                    status: `pending`,
                    value: void 0,
                    then: function(e) {
                        n.push(e)
                    }
                }
            }
            return na++, t.then(oa, oa), t
        }

        function oa() {
            if (--na === 0 && ta !== null) {
                ia !== null && (ia.status = `fulfilled`);
                var e = ta;
                ta = null, ra = 0, ia = null;
                for (var t = 0; t < e.length; t++)(0, e[t])()
            }
        }

        function sa(e, t) {
            var n = [],
                r = {
                    status: `pending`,
                    value: null,
                    reason: null,
                    then: function(e) {
                        n.push(e)
                    }
                };
            return e.then(function() {
                r.status = `fulfilled`, r.value = t;
                for (var e = 0; e < n.length; e++)(0, n[e])(t)
            }, function(e) {
                for (r.status = `rejected`, r.reason = e, e = 0; e < n.length; e++)(0, n[e])(void 0)
            }), r
        }
        var ca = T.S;
        T.S = function(e, t) {
            Ql = Ie(), typeof t == `object` && t && typeof t.then == `function` && aa(e, t), ca !== null && ca(e, t)
        };
        var la = me(null);

        function ua() {
            var e = la.current;
            return e === null ? Fl.pooledCache : e
        }

        function da(e, t) {
            t === null ? ge(la, la.current) : ge(la, t.pool)
        }

        function fa() {
            var e = ua();
            return e === null ? null : {
                parent: Qi._currentValue,
                pool: e
            }
        }
        var pa = Error(s(460)),
            ma = Error(s(474)),
            ha = Error(s(542)),
            ga = {
                then: function() {}
            };

        function _a(e) {
            return e = e.status, e === `fulfilled` || e === `rejected`
        }

        function va(e, t, n) {
            switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(Zt, Zt), t = n), t.status) {
                case `fulfilled`:
                    return t.value;
                case `rejected`:
                    throw e = t.reason, Sa(e), e;
                default:
                    if (typeof t.status == `string`) t.then(Zt, Zt);
                    else {
                        if (e = Fl, e !== null && 100 < e.shellSuspendCounter) throw Error(s(482));
                        e = t, e.status = `pending`, e.then(function(e) {
                            if (t.status === `pending`) {
                                var n = t;
                                n.status = `fulfilled`, n.value = e
                            }
                        }, function(e) {
                            if (t.status === `pending`) {
                                var n = t;
                                n.status = `rejected`, n.reason = e
                            }
                        })
                    }
                    switch (t.status) {
                        case `fulfilled`:
                            return t.value;
                        case `rejected`:
                            throw e = t.reason, Sa(e), e
                    }
                    throw ba = t, pa
            }
        }

        function ya(e) {
            try {
                var t = e._init;
                return t(e._payload)
            } catch (e) {
                throw typeof e == `object` && e && typeof e.then == `function` ? (ba = e, pa) : e
            }
        }
        var ba = null;

        function xa() {
            if (ba === null) throw Error(s(459));
            var e = ba;
            return ba = null, e
        }

        function Sa(e) {
            if (e === pa || e === ha) throw Error(s(483))
        }
        var Ca = null,
            wa = 0;

        function Ta(e) {
            var t = wa;
            return wa += 1, Ca === null && (Ca = []), va(Ca, e, t)
        }

        function Ea(e, t) {
            t = t.props.ref, e.ref = t === void 0 ? null : t
        }

        function Y(e, t) {
            throw t.$$typeof === g ? Error(s(525)) : (e = Object.prototype.toString.call(t), Error(s(31, e === `[object Object]` ? `object with keys {` + Object.keys(t).join(`, `) + `}` : e)))
        }

        function Da(e) {
            function t(t, n) {
                if (e) {
                    var r = t.deletions;
                    r === null ? (t.deletions = [n], t.flags |= 16) : r.push(n)
                }
            }

            function n(n, r) {
                if (!e) return null;
                for (; r !== null;) t(n, r), r = r.sibling;
                return null
            }

            function r(e) {
                for (var t = new Map; e !== null;) e.key === null ? t.set(e.index, e) : t.set(e.key, e), e = e.sibling;
                return t
            }

            function i(e, t) {
                return e = ti(e, t), e.index = 0, e.sibling = null, e
            }

            function a(t, n, r) {
                return t.index = r, e ? (r = t.alternate, r === null ? (t.flags |= 67108866, n) : (r = r.index, r < n ? (t.flags |= 67108866, n) : r)) : (t.flags |= 1048576, n)
            }

            function o(t) {
                return e && t.alternate === null && (t.flags |= 67108866), t
            }

            function c(e, t, n, r) {
                return t === null || t.tag !== 6 ? (t = ai(n, e.mode, r), t.return = e, t) : (t = i(t, n), t.return = e, t)
            }

            function l(e, t, n, r) {
                var a = n.type;
                return a === y ? d(e, t, n.props.children, r, n.key) : t !== null && (t.elementType === a || typeof a == `object` && a && a.$$typeof === re && ya(a) === t.type) ? (t = i(t, n.props), Ea(t, n), t.return = e, t) : (t = ri(n.type, n.key, n.props, null, e.mode, r), Ea(t, n), t.return = e, t)
            }

            function u(e, t, n, r) {
                return t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation ? (t = si(n, e.mode, r), t.return = e, t) : (t = i(t, n.children || []), t.return = e, t)
            }

            function d(e, t, n, r, a) {
                return t === null || t.tag !== 7 ? (t = ii(n, e.mode, r, a), t.return = e, t) : (t = i(t, n), t.return = e, t)
            }

            function f(e, t, n) {
                if (typeof t == `string` && t !== `` || typeof t == `number` || typeof t == `bigint`) return t = ai(`` + t, e.mode, n), t.return = e, t;
                if (typeof t == `object` && t) {
                    switch (t.$$typeof) {
                        case _:
                            return n = ri(t.type, t.key, t.props, null, e.mode, n), Ea(n, t), n.return = e, n;
                        case v:
                            return t = si(t, e.mode, n), t.return = e, t;
                        case re:
                            return t = ya(t), f(e, t, n)
                    }
                    if (ue(t) || se(t)) return t = ii(t, e.mode, n, null), t.return = e, t;
                    if (typeof t.then == `function`) return f(e, Ta(t), n);
                    if (t.$$typeof === C) return f(e, qi(e, t), n);
                    Y(e, t)
                }
                return null
            }

            function p(e, t, n, r) {
                var i = t === null ? null : t.key;
                if (typeof n == `string` && n !== `` || typeof n == `number` || typeof n == `bigint`) return i === null ? c(e, t, `` + n, r) : null;
                if (typeof n == `object` && n) {
                    switch (n.$$typeof) {
                        case _:
                            return n.key === i ? l(e, t, n, r) : null;
                        case v:
                            return n.key === i ? u(e, t, n, r) : null;
                        case re:
                            return n = ya(n), p(e, t, n, r)
                    }
                    if (ue(n) || se(n)) return i === null ? d(e, t, n, r, null) : null;
                    if (typeof n.then == `function`) return p(e, t, Ta(n), r);
                    if (n.$$typeof === C) return p(e, t, qi(e, n), r);
                    Y(e, n)
                }
                return null
            }

            function m(e, t, n, r, i) {
                if (typeof r == `string` && r !== `` || typeof r == `number` || typeof r == `bigint`) return e = e.get(n) || null, c(t, e, `` + r, i);
                if (typeof r == `object` && r) {
                    switch (r.$$typeof) {
                        case _:
                            return e = e.get(r.key === null ? n : r.key) || null, l(t, e, r, i);
                        case v:
                            return e = e.get(r.key === null ? n : r.key) || null, u(t, e, r, i);
                        case re:
                            return r = ya(r), m(e, t, n, r, i)
                    }
                    if (ue(r) || se(r)) return e = e.get(n) || null, d(t, e, r, i, null);
                    if (typeof r.then == `function`) return m(e, t, n, Ta(r), i);
                    if (r.$$typeof === C) return m(e, t, n, qi(t, r), i);
                    Y(t, r)
                }
                return null
            }

            function h(i, o, s, c) {
                for (var l = null, u = null, d = o, h = o = 0, g = null; d !== null && h < s.length; h++) {
                    d.index > h ? (g = d, d = null) : g = d.sibling;
                    var _ = p(i, d, s[h], c);
                    if (_ === null) {
                        d === null && (d = g);
                        break
                    }
                    e && d && _.alternate === null && t(i, d), o = a(_, o, h), u === null ? l = _ : u.sibling = _, u = _, d = g
                }
                if (h === s.length) return n(i, d), J && yi(i, h), l;
                if (d === null) {
                    for (; h < s.length; h++) d = f(i, s[h], c), d !== null && (o = a(d, o, h), u === null ? l = d : u.sibling = d, u = d);
                    return J && yi(i, h), l
                }
                for (d = r(d); h < s.length; h++) g = m(d, i, h, s[h], c), g !== null && (e && g.alternate !== null && d.delete(g.key === null ? h : g.key), o = a(g, o, h), u === null ? l = g : u.sibling = g, u = g);
                return e && d.forEach(function(e) {
                    return t(i, e)
                }), J && yi(i, h), l
            }

            function g(i, o, c, l) {
                if (c == null) throw Error(s(151));
                for (var u = null, d = null, h = o, g = o = 0, _ = null, v = c.next(); h !== null && !v.done; g++, v = c.next()) {
                    h.index > g ? (_ = h, h = null) : _ = h.sibling;
                    var y = p(i, h, v.value, l);
                    if (y === null) {
                        h === null && (h = _);
                        break
                    }
                    e && h && y.alternate === null && t(i, h), o = a(y, o, g), d === null ? u = y : d.sibling = y, d = y, h = _
                }
                if (v.done) return n(i, h), J && yi(i, g), u;
                if (h === null) {
                    for (; !v.done; g++, v = c.next()) v = f(i, v.value, l), v !== null && (o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
                    return J && yi(i, g), u
                }
                for (h = r(h); !v.done; g++, v = c.next()) v = m(h, i, g, v.value, l), v !== null && (e && v.alternate !== null && h.delete(v.key === null ? g : v.key), o = a(v, o, g), d === null ? u = v : d.sibling = v, d = v);
                return e && h.forEach(function(e) {
                    return t(i, e)
                }), J && yi(i, g), u
            }

            function b(e, r, a, c) {
                if (typeof a == `object` && a && a.type === y && a.key === null && (a = a.props.children), typeof a == `object` && a) {
                    switch (a.$$typeof) {
                        case _:
                            a: {
                                for (var l = a.key; r !== null;) {
                                    if (r.key === l) {
                                        if (l = a.type, l === y) {
                                            if (r.tag === 7) {
                                                n(e, r.sibling), c = i(r, a.props.children), c.return = e, e = c;
                                                break a
                                            }
                                        } else if (r.elementType === l || typeof l == `object` && l && l.$$typeof === re && ya(l) === r.type) {
                                            n(e, r.sibling), c = i(r, a.props), Ea(c, a), c.return = e, e = c;
                                            break a
                                        }
                                        n(e, r);
                                        break
                                    } else t(e, r);
                                    r = r.sibling
                                }
                                a.type === y ? (c = ii(a.props.children, e.mode, c, a.key), c.return = e, e = c) : (c = ri(a.type, a.key, a.props, null, e.mode, c), Ea(c, a), c.return = e, e = c)
                            }
                            return o(e);
                        case v:
                            a: {
                                for (l = a.key; r !== null;) {
                                    if (r.key === l)
                                        if (r.tag === 4 && r.stateNode.containerInfo === a.containerInfo && r.stateNode.implementation === a.implementation) {
                                            n(e, r.sibling), c = i(r, a.children || []), c.return = e, e = c;
                                            break a
                                        } else {
                                            n(e, r);
                                            break
                                        }
                                    else t(e, r);
                                    r = r.sibling
                                }
                                c = si(a, e.mode, c),
                                c.return = e,
                                e = c
                            }
                            return o(e);
                        case re:
                            return a = ya(a), b(e, r, a, c)
                    }
                    if (ue(a)) return h(e, r, a, c);
                    if (se(a)) {
                        if (l = se(a), typeof l != `function`) throw Error(s(150));
                        return a = l.call(a), g(e, r, a, c)
                    }
                    if (typeof a.then == `function`) return b(e, r, Ta(a), c);
                    if (a.$$typeof === C) return b(e, r, qi(e, a), c);
                    Y(e, a)
                }
                return typeof a == `string` && a !== `` || typeof a == `number` || typeof a == `bigint` ? (a = `` + a, r !== null && r.tag === 6 ? (n(e, r.sibling), c = i(r, a), c.return = e, e = c) : (n(e, r), c = ai(a, e.mode, c), c.return = e, e = c), o(e)) : n(e, r)
            }
            return function(e, t, n, r) {
                try {
                    wa = 0;
                    var i = b(e, t, n, r);
                    return Ca = null, i
                } catch (t) {
                    if (t === pa || t === ha) throw t;
                    var a = q(29, t, null, e.mode);
                    return a.lanes = r, a.return = e, a
                }
            }
        }
        var Oa = Da(!0),
            ka = Da(!1),
            Aa = !1;

        function ja(e) {
            e.updateQueue = {
                baseState: e.memoizedState,
                firstBaseUpdate: null,
                lastBaseUpdate: null,
                shared: {
                    pending: null,
                    lanes: 0,
                    hiddenCallbacks: null
                },
                callbacks: null
            }
        }

        function Ma(e, t) {
            e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
                baseState: e.baseState,
                firstBaseUpdate: e.firstBaseUpdate,
                lastBaseUpdate: e.lastBaseUpdate,
                shared: e.shared,
                callbacks: null
            })
        }

        function Na(e) {
            return {
                lane: e,
                tag: 0,
                payload: null,
                callback: null,
                next: null
            }
        }

        function Pa(e, t, n) {
            var r = e.updateQueue;
            if (r === null) return null;
            if (r = r.shared, Pl & 2) {
                var i = r.pending;
                return i === null ? t.next = t : (t.next = i.next, i.next = t), r.pending = t, t = Zr(e), Xr(e, null, n), t
            }
            return qr(e, r, t, n), Zr(e)
        }

        function Fa(e, t, n) {
            if (t = t.updateQueue, t !== null && (t = t.shared, n & 4194048)) {
                var r = t.lanes;
                r &= e.pendingLanes, n |= r, t.lanes = n, ct(e, n)
            }
        }

        function Ia(e, t) {
            var n = e.updateQueue,
                r = e.alternate;
            if (r !== null && (r = r.updateQueue, n === r)) {
                var i = null,
                    a = null;
                if (n = n.firstBaseUpdate, n !== null) {
                    do {
                        var o = {
                            lane: n.lane,
                            tag: n.tag,
                            payload: n.payload,
                            callback: null,
                            next: null
                        };
                        a === null ? i = a = o : a = a.next = o, n = n.next
                    } while (n !== null);
                    a === null ? i = a = t : a = a.next = t
                } else i = a = t;
                n = {
                    baseState: r.baseState,
                    firstBaseUpdate: i,
                    lastBaseUpdate: a,
                    shared: r.shared,
                    callbacks: r.callbacks
                }, e.updateQueue = n;
                return
            }
            e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t
        }
        var La = !1;

        function Ra() {
            if (La) {
                var e = ia;
                if (e !== null) throw e
            }
        }

        function za(e, t, n, r) {
            La = !1;
            var i = e.updateQueue;
            Aa = !1;
            var a = i.firstBaseUpdate,
                o = i.lastBaseUpdate,
                s = i.shared.pending;
            if (s !== null) {
                i.shared.pending = null;
                var c = s,
                    l = c.next;
                c.next = null, o === null ? a = l : o.next = l, o = c;
                var u = e.alternate;
                u !== null && (u = u.updateQueue, s = u.lastBaseUpdate, s !== o && (s === null ? u.firstBaseUpdate = l : s.next = l, u.lastBaseUpdate = c))
            }
            if (a !== null) {
                var d = i.baseState;
                o = 0, u = l = c = null, s = a;
                do {
                    var f = s.lane & -536870913,
                        p = f !== s.lane;
                    if (p ? (Q & f) === f : (r & f) === f) {
                        f !== 0 && f === ra && (La = !0), u !== null && (u = u.next = {
                            lane: 0,
                            tag: s.tag,
                            payload: s.payload,
                            callback: null,
                            next: null
                        });
                        a: {
                            var m = e,
                                g = s;f = t;
                            var _ = n;
                            switch (g.tag) {
                                case 1:
                                    if (m = g.payload, typeof m == `function`) {
                                        d = m.call(_, d, f);
                                        break a
                                    }
                                    d = m;
                                    break a;
                                case 3:
                                    m.flags = m.flags & -65537 | 128;
                                case 0:
                                    if (m = g.payload, f = typeof m == `function` ? m.call(_, d, f) : m, f == null) break a;
                                    d = h({}, d, f);
                                    break a;
                                case 2:
                                    Aa = !0
                            }
                        }
                        f = s.callback, f !== null && (e.flags |= 64, p && (e.flags |= 8192), p = i.callbacks, p === null ? i.callbacks = [f] : p.push(f))
                    } else p = {
                        lane: f,
                        tag: s.tag,
                        payload: s.payload,
                        callback: s.callback,
                        next: null
                    }, u === null ? (l = u = p, c = d) : u = u.next = p, o |= f;
                    if (s = s.next, s === null) {
                        if (s = i.shared.pending, s === null) break;
                        p = s, s = p.next, p.next = null, i.lastBaseUpdate = p, i.shared.pending = null
                    }
                } while (1);
                u === null && (c = d), i.baseState = c, i.firstBaseUpdate = l, i.lastBaseUpdate = u, a === null && (i.shared.lanes = 0), Ul |= o, e.lanes = o, e.memoizedState = d
            }
        }

        function Ba(e, t) {
            if (typeof e != `function`) throw Error(s(191, e));
            e.call(t)
        }

        function Va(e, t) {
            var n = e.callbacks;
            if (n !== null)
                for (e.callbacks = null, e = 0; e < n.length; e++) Ba(n[e], t)
        }
        var Ha = me(null),
            Ua = me(0);

        function Wa(e, t) {
            e = Vl, ge(Ua, e), ge(Ha, t), Vl = e | t.baseLanes
        }

        function Ga() {
            ge(Ua, Vl), ge(Ha, Ha.current)
        }

        function Ka() {
            Vl = Ua.current, he(Ha), he(Ua)
        }
        var qa = me(null),
            Ja = null;

        function Ya(e) {
            var t = e.alternate;
            ge(eo, eo.current & 1), ge(qa, e), Ja === null && (t === null || Ha.current !== null || t.memoizedState !== null) && (Ja = e)
        }

        function Xa(e) {
            ge(eo, eo.current), ge(qa, e), Ja === null && (Ja = e)
        }

        function Za(e) {
            e.tag === 22 ? (ge(eo, eo.current), ge(qa, e), Ja === null && (Ja = e)) : Qa(e)
        }

        function Qa() {
            ge(eo, eo.current), ge(qa, qa.current)
        }

        function $a(e) {
            he(qa), Ja === e && (Ja = null), he(eo)
        }
        var eo = me(0);

        function to(e) {
            for (var t = e; t !== null;) {
                if (t.tag === 13) {
                    var n = t.memoizedState;
                    if (n !== null && (n = n.dehydrated, n === null || af(n) || of(n))) return t
                } else if (t.tag === 19 && (t.memoizedProps.revealOrder === `forwards` || t.memoizedProps.revealOrder === `backwards` || t.memoizedProps.revealOrder === `unstable_legacy-backwards` || t.memoizedProps.revealOrder === `together`)) {
                    if (t.flags & 128) return t
                } else if (t.child !== null) {
                    t.child.return = t, t = t.child;
                    continue
                }
                if (t === e) break;
                for (; t.sibling === null;) {
                    if (t.return === null || t.return === e) return null;
                    t = t.return
                }
                t.sibling.return = t.return, t = t.sibling
            }
            return null
        }
        var no = 0,
            X = null,
            ro = null,
            io = null,
            ao = !1,
            oo = !1,
            so = !1,
            co = 0,
            lo = 0,
            uo = null,
            fo = 0;

        function po() {
            throw Error(s(321))
        }

        function mo(e, t) {
            if (t === null) return !1;
            for (var n = 0; n < t.length && n < e.length; n++)
                if (!mr(e[n], t[n])) return !1;
            return !0
        }

        function ho(e, t, n, r, i, a) {
            return no = a, X = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, T.H = e === null || e.memoizedState === null ? Ms : Ns, so = !1, a = n(r, i), so = !1, oo && (a = _o(t, n, r, i)), go(e), a
        }

        function go(e) {
            T.H = js;
            var t = ro !== null && ro.next !== null;
            if (no = 0, io = ro = X = null, ao = !1, lo = 0, uo = null, t) throw Error(s(300));
            e === null || Xs || (e = e.dependencies, e !== null && Wi(e) && (Xs = !0))
        }

        function _o(e, t, n, r) {
            X = e;
            var i = 0;
            do {
                if (oo && (uo = null), lo = 0, oo = !1, 25 <= i) throw Error(s(301));
                if (i += 1, io = ro = null, e.updateQueue != null) {
                    var a = e.updateQueue;
                    a.lastEffect = null, a.events = null, a.stores = null, a.memoCache != null && (a.memoCache.index = 0)
                }
                T.H = Ps, a = t(n, r)
            } while (oo);
            return a
        }

        function vo() {
            var e = T.H,
                t = e.useState()[0];
            return t = typeof t.then == `function` ? To(t) : t, e = e.useState()[0], (ro === null ? null : ro.memoizedState) !== e && (X.flags |= 1024), t
        }

        function yo() {
            var e = co !== 0;
            return co = 0, e
        }

        function bo(e, t, n) {
            t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n
        }

        function xo(e) {
            if (ao) {
                for (e = e.memoizedState; e !== null;) {
                    var t = e.queue;
                    t !== null && (t.pending = null), e = e.next
                }
                ao = !1
            }
            no = 0, io = ro = X = null, oo = !1, lo = co = 0, uo = null
        }

        function So() {
            var e = {
                memoizedState: null,
                baseState: null,
                baseQueue: null,
                queue: null,
                next: null
            };
            return io === null ? X.memoizedState = io = e : io = io.next = e, io
        }

        function Co() {
            if (ro === null) {
                var e = X.alternate;
                e = e === null ? null : e.memoizedState
            } else e = ro.next;
            var t = io === null ? X.memoizedState : io.next;
            if (t !== null) io = t, ro = e;
            else {
                if (e === null) throw X.alternate === null ? Error(s(467)) : Error(s(310));
                ro = e, e = {
                    memoizedState: ro.memoizedState,
                    baseState: ro.baseState,
                    baseQueue: ro.baseQueue,
                    queue: ro.queue,
                    next: null
                }, io === null ? X.memoizedState = io = e : io = io.next = e
            }
            return io
        }

        function wo() {
            return {
                lastEffect: null,
                events: null,
                stores: null,
                memoCache: null
            }
        }

        function To(e) {
            var t = lo;
            return lo += 1, uo === null && (uo = []), e = va(uo, e, t), t = X, (io === null ? t.memoizedState : io.next) === null && (t = t.alternate, T.H = t === null || t.memoizedState === null ? Ms : Ns), e
        }

        function Eo(e) {
            if (typeof e == `object` && e) {
                if (typeof e.then == `function`) return To(e);
                if (e.$$typeof === C) return Ki(e)
            }
            throw Error(s(438, String(e)))
        }

        function Do(e) {
            var t = null,
                n = X.updateQueue;
            if (n !== null && (t = n.memoCache), t == null) {
                var r = X.alternate;
                r !== null && (r = r.updateQueue, r !== null && (r = r.memoCache, r != null && (t = {
                    data: r.data.map(function(e) {
                        return e.slice()
                    }),
                    index: 0
                })))
            }
            if (t ??= {
                    data: [],
                    index: 0
                }, n === null && (n = wo(), X.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
                for (n = t.data[t.index] = Array(e), r = 0; r < e; r++) n[r] = ae;
            return t.index++, n
        }

        function Oo(e, t) {
            return typeof t == `function` ? t(e) : t
        }

        function ko(e) {
            return Ao(Co(), ro, e)
        }

        function Ao(e, t, n) {
            var r = e.queue;
            if (r === null) throw Error(s(311));
            r.lastRenderedReducer = n;
            var i = e.baseQueue,
                a = r.pending;
            if (a !== null) {
                if (i !== null) {
                    var o = i.next;
                    i.next = a.next, a.next = o
                }
                t.baseQueue = i = a, r.pending = null
            }
            if (a = e.baseState, i === null) e.memoizedState = a;
            else {
                t = i.next;
                var c = o = null,
                    l = null,
                    u = t,
                    d = !1;
                do {
                    var f = u.lane & -536870913;
                    if (f === u.lane ? (no & f) === f : (Q & f) === f) {
                        var p = u.revertLane;
                        if (p === 0) l !== null && (l = l.next = {
                            lane: 0,
                            revertLane: 0,
                            gesture: null,
                            action: u.action,
                            hasEagerState: u.hasEagerState,
                            eagerState: u.eagerState,
                            next: null
                        }), f === ra && (d = !0);
                        else if ((no & p) === p) {
                            u = u.next, p === ra && (d = !0);
                            continue
                        } else f = {
                            lane: 0,
                            revertLane: u.revertLane,
                            gesture: null,
                            action: u.action,
                            hasEagerState: u.hasEagerState,
                            eagerState: u.eagerState,
                            next: null
                        }, l === null ? (c = l = f, o = a) : l = l.next = f, X.lanes |= p, Ul |= p;
                        f = u.action, so && n(a, f), a = u.hasEagerState ? u.eagerState : n(a, f)
                    } else p = {
                        lane: f,
                        revertLane: u.revertLane,
                        gesture: u.gesture,
                        action: u.action,
                        hasEagerState: u.hasEagerState,
                        eagerState: u.eagerState,
                        next: null
                    }, l === null ? (c = l = p, o = a) : l = l.next = p, X.lanes |= f, Ul |= f;
                    u = u.next
                } while (u !== null && u !== t);
                if (l === null ? o = a : l.next = c, !mr(a, e.memoizedState) && (Xs = !0, d && (n = ia, n !== null))) throw n;
                e.memoizedState = a, e.baseState = o, e.baseQueue = l, r.lastRenderedState = a
            }
            return i === null && (r.lanes = 0), [e.memoizedState, r.dispatch]
        }

        function jo(e) {
            var t = Co(),
                n = t.queue;
            if (n === null) throw Error(s(311));
            n.lastRenderedReducer = e;
            var r = n.dispatch,
                i = n.pending,
                a = t.memoizedState;
            if (i !== null) {
                n.pending = null;
                var o = i = i.next;
                do a = e(a, o.action), o = o.next; while (o !== i);
                mr(a, t.memoizedState) || (Xs = !0), t.memoizedState = a, t.baseQueue === null && (t.baseState = a), n.lastRenderedState = a
            }
            return [a, r]
        }

        function Mo(e, t, n) {
            var r = X,
                i = Co(),
                a = J;
            if (a) {
                if (n === void 0) throw Error(s(407));
                n = n()
            } else n = t();
            var o = !mr((ro || i).memoizedState, n);
            if (o && (i.memoizedState = n, Xs = !0), i = i.queue, rs(Fo.bind(null, r, i, e), [e]), i.getSnapshot !== t || o || io !== null && io.memoizedState.tag & 1) {
                if (r.flags |= 2048, Qo(9, {
                        destroy: void 0
                    }, Po.bind(null, r, i, n, t), null), Fl === null) throw Error(s(349));
                a || no & 127 || No(r, t, n)
            }
            return n
        }

        function No(e, t, n) {
            e.flags |= 16384, e = {
                getSnapshot: t,
                value: n
            }, t = X.updateQueue, t === null ? (t = wo(), X.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e))
        }

        function Po(e, t, n, r) {
            t.value = n, t.getSnapshot = r, Io(t) && Lo(e)
        }

        function Fo(e, t, n) {
            return n(function() {
                Io(t) && Lo(e)
            })
        }

        function Io(e) {
            var t = e.getSnapshot;
            e = e.value;
            try {
                var n = t();
                return !mr(e, n)
            } catch {
                return !0
            }
        }

        function Lo(e) {
            var t = Yr(e, 2);
            t !== null && pu(t, e, 2)
        }

        function Ro(e) {
            var t = So();
            if (typeof e == `function`) {
                var n = e;
                if (e = n(), so) {
                    qe(!0);
                    try {
                        n()
                    } finally {
                        qe(!1)
                    }
                }
            }
            return t.memoizedState = t.baseState = e, t.queue = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Oo,
                lastRenderedState: e
            }, t
        }

        function zo(e, t, n, r) {
            return e.baseState = n, Ao(e, ro, typeof r == `function` ? r : Oo)
        }

        function Bo(e, t, n, r, i) {
            if (Os(e)) throw Error(s(485));
            if (e = t.action, e !== null) {
                var a = {
                    payload: i,
                    action: e,
                    next: null,
                    isTransition: !0,
                    status: `pending`,
                    value: null,
                    reason: null,
                    listeners: [],
                    then: function(e) {
                        a.listeners.push(e)
                    }
                };
                T.T === null ? a.isTransition = !1 : n(!0), r(a), n = t.pending, n === null ? (a.next = t.pending = a, Vo(t, a)) : (a.next = n.next, t.pending = n.next = a)
            }
        }

        function Vo(e, t) {
            var n = t.action,
                r = t.payload,
                i = e.state;
            if (t.isTransition) {
                var a = T.T,
                    o = {};
                T.T = o;
                try {
                    var s = n(i, r),
                        c = T.S;
                    c !== null && c(o, s), Ho(e, t, s)
                } catch (n) {
                    Wo(e, t, n)
                } finally {
                    a !== null && o.types !== null && (a.types = o.types), T.T = a
                }
            } else try {
                a = n(i, r), Ho(e, t, a)
            } catch (n) {
                Wo(e, t, n)
            }
        }

        function Ho(e, t, n) {
            typeof n == `object` && n && typeof n.then == `function` ? n.then(function(n) {
                Uo(e, t, n)
            }, function(n) {
                return Wo(e, t, n)
            }) : Uo(e, t, n)
        }

        function Uo(e, t, n) {
            t.status = `fulfilled`, t.value = n, Go(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, Vo(e, n)))
        }

        function Wo(e, t, n) {
            var r = e.pending;
            if (e.pending = null, r !== null) {
                r = r.next;
                do t.status = `rejected`, t.reason = n, Go(t), t = t.next; while (t !== r)
            }
            e.action = null
        }

        function Go(e) {
            e = e.listeners;
            for (var t = 0; t < e.length; t++)(0, e[t])()
        }

        function Ko(e, t) {
            return t
        }

        function qo(e, t) {
            if (J) {
                var n = Fl.formState;
                if (n !== null) {
                    a: {
                        var r = X;
                        if (J) {
                            if (Ti) {
                                b: {
                                    for (var i = Ti, a = Di; i.nodeType !== 8;) {
                                        if (!a) {
                                            i = null;
                                            break b
                                        }
                                        if (i = cf(i.nextSibling), i === null) {
                                            i = null;
                                            break b
                                        }
                                    }
                                    a = i.data,
                                    i = a === `F!` || a === `F` ? i : null
                                }
                                if (i) {
                                    Ti = cf(i.nextSibling), r = i.data === `F!`;
                                    break a
                                }
                            }
                            ki(r)
                        }
                        r = !1
                    }
                    r && (t = n[0])
                }
            }
            return n = So(), n.memoizedState = n.baseState = t, r = {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: Ko,
                lastRenderedState: t
            }, n.queue = r, n = Ts.bind(null, X, r), r.dispatch = n, r = Ro(!1), a = Ds.bind(null, X, !1, r.queue), r = So(), i = {
                state: t,
                dispatch: null,
                action: e,
                pending: null
            }, r.queue = i, n = Bo.bind(null, X, i, a, n), i.dispatch = n, r.memoizedState = e, [t, n, !1]
        }

        function Jo(e) {
            return Yo(Co(), ro, e)
        }

        function Yo(e, t, n) {
            if (t = Ao(e, t, Ko)[0], e = ko(Oo)[0], typeof t == `object` && t && typeof t.then == `function`) try {
                var r = To(t)
            } catch (e) {
                throw e === pa ? ha : e
            } else r = t;
            t = Co();
            var i = t.queue,
                a = i.dispatch;
            return n !== t.memoizedState && (X.flags |= 2048, Qo(9, {
                destroy: void 0
            }, Xo.bind(null, i, n), null)), [r, a, e]
        }

        function Xo(e, t) {
            e.action = t
        }

        function Zo(e) {
            var t = Co(),
                n = ro;
            if (n !== null) return Yo(t, n, e);
            Co(), t = t.memoizedState, n = Co();
            var r = n.queue.dispatch;
            return n.memoizedState = e, [t, r, !1]
        }

        function Qo(e, t, n, r) {
            return e = {
                tag: e,
                create: n,
                deps: r,
                inst: t,
                next: null
            }, t = X.updateQueue, t === null && (t = wo(), X.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e), e
        }

        function $o() {
            return Co().memoizedState
        }

        function es(e, t, n, r) {
            var i = So();
            X.flags |= e, i.memoizedState = Qo(1 | t, {
                destroy: void 0
            }, n, r === void 0 ? null : r)
        }

        function ts(e, t, n, r) {
            var i = Co();
            r = r === void 0 ? null : r;
            var a = i.memoizedState.inst;
            ro !== null && r !== null && mo(r, ro.memoizedState.deps) ? i.memoizedState = Qo(t, a, n, r) : (X.flags |= e, i.memoizedState = Qo(1 | t, a, n, r))
        }

        function ns(e, t) {
            es(8390656, 8, e, t)
        }

        function rs(e, t) {
            ts(2048, 8, e, t)
        }

        function is(e) {
            X.flags |= 4;
            var t = X.updateQueue;
            if (t === null) t = wo(), X.updateQueue = t, t.events = [e];
            else {
                var n = t.events;
                n === null ? t.events = [e] : n.push(e)
            }
        }

        function as(e) {
            var t = Co().memoizedState;
            return is({
                    ref: t,
                    nextImpl: e
                }),
                function() {
                    if (Pl & 2) throw Error(s(440));
                    return t.impl.apply(void 0, arguments)
                }
        }

        function os(e, t) {
            return ts(4, 2, e, t)
        }

        function ss(e, t) {
            return ts(4, 4, e, t)
        }

        function cs(e, t) {
            if (typeof t == `function`) {
                e = e();
                var n = t(e);
                return function() {
                    typeof n == `function` ? n() : t(null)
                }
            }
            if (t != null) return e = e(), t.current = e,
                function() {
                    t.current = null
                }
        }

        function ls(e, t, n) {
            n = n == null ? null : n.concat([e]), ts(4, 4, cs.bind(null, t, e), n)
        }

        function us() {}

        function ds(e, t) {
            var n = Co();
            t = t === void 0 ? null : t;
            var r = n.memoizedState;
            return t !== null && mo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e)
        }

        function fs(e, t) {
            var n = Co();
            t = t === void 0 ? null : t;
            var r = n.memoizedState;
            if (t !== null && mo(t, r[1])) return r[0];
            if (r = e(), so) {
                qe(!0);
                try {
                    e()
                } finally {
                    qe(!1)
                }
            }
            return n.memoizedState = [r, t], r
        }

        function ps(e, t, n) {
            return n === void 0 || no & 1073741824 && !(Q & 261930) ? e.memoizedState = t : (e.memoizedState = n, e = fu(), X.lanes |= e, Ul |= e, n)
        }

        function ms(e, t, n, r) {
            return mr(n, t) ? n : Ha.current === null ? !(no & 42) || no & 1073741824 && !(Q & 261930) ? (Xs = !0, e.memoizedState = n) : (e = fu(), X.lanes |= e, Ul |= e, t) : (e = ps(e, n, r), mr(e, t) || (Xs = !0), e)
        }

        function hs(e, t, n, r, i) {
            var a = E.p;
            E.p = a !== 0 && 8 > a ? a : 8;
            var o = T.T,
                s = {};
            T.T = s, Ds(e, !1, t, n);
            try {
                var c = i(),
                    l = T.S;
                l !== null && l(s, c), typeof c == `object` && c && typeof c.then == `function` ? Es(e, t, sa(c, r), du(e)) : Es(e, t, r, du(e))
            } catch (n) {
                Es(e, t, {
                    then: function() {},
                    status: `rejected`,
                    reason: n
                }, du())
            } finally {
                E.p = a, o !== null && s.types !== null && (o.types = s.types), T.T = o
            }
        }

        function gs() {}

        function _s(e, t, n, r) {
            if (e.tag !== 5) throw Error(s(476));
            var i = vs(e).queue;
            hs(e, i, t, de, n === null ? gs : function() {
                return ys(e), n(r)
            })
        }

        function vs(e) {
            var t = e.memoizedState;
            if (t !== null) return t;
            t = {
                memoizedState: de,
                baseState: de,
                baseQueue: null,
                queue: {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: Oo,
                    lastRenderedState: de
                },
                next: null
            };
            var n = {};
            return t.next = {
                memoizedState: n,
                baseState: n,
                baseQueue: null,
                queue: {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: Oo,
                    lastRenderedState: n
                },
                next: null
            }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t
        }

        function ys(e) {
            var t = vs(e);
            t.next === null && (t = e.alternate.memoizedState), Es(e, t.next.queue, {}, du())
        }

        function bs() {
            return Ki(Qf)
        }

        function xs() {
            return Co().memoizedState
        }

        function Ss() {
            return Co().memoizedState
        }

        function Cs(e) {
            for (var t = e.return; t !== null;) {
                switch (t.tag) {
                    case 24:
                    case 3:
                        var n = du();
                        e = Na(n);
                        var r = Pa(t, e, n);
                        r !== null && (pu(r, t, n), Fa(r, t, n)), t = {
                            cache: $i()
                        }, e.payload = t;
                        return
                }
                t = t.return
            }
        }

        function ws(e, t, n) {
            var r = du();
            n = {
                lane: r,
                revertLane: 0,
                gesture: null,
                action: n,
                hasEagerState: !1,
                eagerState: null,
                next: null
            }, Os(e) ? ks(t, n) : (n = Jr(e, t, n, r), n !== null && (pu(n, e, r), As(n, t, r)))
        }

        function Ts(e, t, n) {
            Es(e, t, n, du())
        }

        function Es(e, t, n, r) {
            var i = {
                lane: r,
                revertLane: 0,
                gesture: null,
                action: n,
                hasEagerState: !1,
                eagerState: null,
                next: null
            };
            if (Os(e)) ks(t, i);
            else {
                var a = e.alternate;
                if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) try {
                    var o = t.lastRenderedState,
                        s = a(o, n);
                    if (i.hasEagerState = !0, i.eagerState = s, mr(s, o)) return qr(e, t, i, 0), Fl === null && Kr(), !1
                } catch {}
                if (n = Jr(e, t, i, r), n !== null) return pu(n, e, r), As(n, t, r), !0
            }
            return !1
        }

        function Ds(e, t, n, r) {
            if (r = {
                    lane: 2,
                    revertLane: ud(),
                    gesture: null,
                    action: r,
                    hasEagerState: !1,
                    eagerState: null,
                    next: null
                }, Os(e)) {
                if (t) throw Error(s(479))
            } else t = Jr(e, n, r, 2), t !== null && pu(t, e, 2)
        }

        function Os(e) {
            var t = e.alternate;
            return e === X || t !== null && t === X
        }

        function ks(e, t) {
            oo = ao = !0;
            var n = e.pending;
            n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t
        }

        function As(e, t, n) {
            if (n & 4194048) {
                var r = t.lanes;
                r &= e.pendingLanes, n |= r, t.lanes = n, ct(e, n)
            }
        }
        var js = {
            readContext: Ki,
            use: Eo,
            useCallback: po,
            useContext: po,
            useEffect: po,
            useImperativeHandle: po,
            useLayoutEffect: po,
            useInsertionEffect: po,
            useMemo: po,
            useReducer: po,
            useRef: po,
            useState: po,
            useDebugValue: po,
            useDeferredValue: po,
            useTransition: po,
            useSyncExternalStore: po,
            useId: po,
            useHostTransitionStatus: po,
            useFormState: po,
            useActionState: po,
            useOptimistic: po,
            useMemoCache: po,
            useCacheRefresh: po
        };
        js.useEffectEvent = po;
        var Ms = {
                readContext: Ki,
                use: Eo,
                useCallback: function(e, t) {
                    return So().memoizedState = [e, t === void 0 ? null : t], e
                },
                useContext: Ki,
                useEffect: ns,
                useImperativeHandle: function(e, t, n) {
                    n = n == null ? null : n.concat([e]), es(4194308, 4, cs.bind(null, t, e), n)
                },
                useLayoutEffect: function(e, t) {
                    return es(4194308, 4, e, t)
                },
                useInsertionEffect: function(e, t) {
                    es(4, 2, e, t)
                },
                useMemo: function(e, t) {
                    var n = So();
                    t = t === void 0 ? null : t;
                    var r = e();
                    if (so) {
                        qe(!0);
                        try {
                            e()
                        } finally {
                            qe(!1)
                        }
                    }
                    return n.memoizedState = [r, t], r
                },
                useReducer: function(e, t, n) {
                    var r = So();
                    if (n !== void 0) {
                        var i = n(t);
                        if (so) {
                            qe(!0);
                            try {
                                n(t)
                            } finally {
                                qe(!1)
                            }
                        }
                    } else i = t;
                    return r.memoizedState = r.baseState = i, e = {
                        pending: null,
                        lanes: 0,
                        dispatch: null,
                        lastRenderedReducer: e,
                        lastRenderedState: i
                    }, r.queue = e, e = e.dispatch = ws.bind(null, X, e), [r.memoizedState, e]
                },
                useRef: function(e) {
                    var t = So();
                    return e = {
                        current: e
                    }, t.memoizedState = e
                },
                useState: function(e) {
                    e = Ro(e);
                    var t = e.queue,
                        n = Ts.bind(null, X, t);
                    return t.dispatch = n, [e.memoizedState, n]
                },
                useDebugValue: us,
                useDeferredValue: function(e, t) {
                    return ps(So(), e, t)
                },
                useTransition: function() {
                    var e = Ro(!1);
                    return e = hs.bind(null, X, e.queue, !0, !1), So().memoizedState = e, [!1, e]
                },
                useSyncExternalStore: function(e, t, n) {
                    var r = X,
                        i = So();
                    if (J) {
                        if (n === void 0) throw Error(s(407));
                        n = n()
                    } else {
                        if (n = t(), Fl === null) throw Error(s(349));
                        Q & 127 || No(r, t, n)
                    }
                    i.memoizedState = n;
                    var a = {
                        value: n,
                        getSnapshot: t
                    };
                    return i.queue = a, ns(Fo.bind(null, r, a, e), [e]), r.flags |= 2048, Qo(9, {
                        destroy: void 0
                    }, Po.bind(null, r, a, n, t), null), n
                },
                useId: function() {
                    var e = So(),
                        t = Fl.identifierPrefix;
                    if (J) {
                        var n = vi,
                            r = _i;
                        n = (r & ~(1 << 32 - O(r) - 1)).toString(32) + n, t = `_` + t + `R_` + n, n = co++, 0 < n && (t += `H` + n.toString(32)), t += `_`
                    } else n = fo++, t = `_` + t + `r_` + n.toString(32) + `_`;
                    return e.memoizedState = t
                },
                useHostTransitionStatus: bs,
                useFormState: qo,
                useActionState: qo,
                useOptimistic: function(e) {
                    var t = So();
                    t.memoizedState = t.baseState = e;
                    var n = {
                        pending: null,
                        lanes: 0,
                        dispatch: null,
                        lastRenderedReducer: null,
                        lastRenderedState: null
                    };
                    return t.queue = n, t = Ds.bind(null, X, !0, n), n.dispatch = t, [e, t]
                },
                useMemoCache: Do,
                useCacheRefresh: function() {
                    return So().memoizedState = Cs.bind(null, X)
                },
                useEffectEvent: function(e) {
                    var t = So(),
                        n = {
                            impl: e
                        };
                    return t.memoizedState = n,
                        function() {
                            if (Pl & 2) throw Error(s(440));
                            return n.impl.apply(void 0, arguments)
                        }
                }
            },
            Ns = {
                readContext: Ki,
                use: Eo,
                useCallback: ds,
                useContext: Ki,
                useEffect: rs,
                useImperativeHandle: ls,
                useInsertionEffect: os,
                useLayoutEffect: ss,
                useMemo: fs,
                useReducer: ko,
                useRef: $o,
                useState: function() {
                    return ko(Oo)
                },
                useDebugValue: us,
                useDeferredValue: function(e, t) {
                    return ms(Co(), ro.memoizedState, e, t)
                },
                useTransition: function() {
                    var e = ko(Oo)[0],
                        t = Co().memoizedState;
                    return [typeof e == `boolean` ? e : To(e), t]
                },
                useSyncExternalStore: Mo,
                useId: xs,
                useHostTransitionStatus: bs,
                useFormState: Jo,
                useActionState: Jo,
                useOptimistic: function(e, t) {
                    return zo(Co(), ro, e, t)
                },
                useMemoCache: Do,
                useCacheRefresh: Ss
            };
        Ns.useEffectEvent = as;
        var Ps = {
            readContext: Ki,
            use: Eo,
            useCallback: ds,
            useContext: Ki,
            useEffect: rs,
            useImperativeHandle: ls,
            useInsertionEffect: os,
            useLayoutEffect: ss,
            useMemo: fs,
            useReducer: jo,
            useRef: $o,
            useState: function() {
                return jo(Oo)
            },
            useDebugValue: us,
            useDeferredValue: function(e, t) {
                var n = Co();
                return ro === null ? ps(n, e, t) : ms(n, ro.memoizedState, e, t)
            },
            useTransition: function() {
                var e = jo(Oo)[0],
                    t = Co().memoizedState;
                return [typeof e == `boolean` ? e : To(e), t]
            },
            useSyncExternalStore: Mo,
            useId: xs,
            useHostTransitionStatus: bs,
            useFormState: Zo,
            useActionState: Zo,
            useOptimistic: function(e, t) {
                var n = Co();
                return ro === null ? (n.baseState = e, [e, n.queue.dispatch]) : zo(n, ro, e, t)
            },
            useMemoCache: Do,
            useCacheRefresh: Ss
        };
        Ps.useEffectEvent = as;

        function Fs(e, t, n, r) {
            t = e.memoizedState, n = n(r, t), n = n == null ? t : h({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n)
        }
        var Is = {
            enqueueSetState: function(e, t, n) {
                e = e._reactInternals;
                var r = du(),
                    i = Na(r);
                i.payload = t, n != null && (i.callback = n), t = Pa(e, i, r), t !== null && (pu(t, e, r), Fa(t, e, r))
            },
            enqueueReplaceState: function(e, t, n) {
                e = e._reactInternals;
                var r = du(),
                    i = Na(r);
                i.tag = 1, i.payload = t, n != null && (i.callback = n), t = Pa(e, i, r), t !== null && (pu(t, e, r), Fa(t, e, r))
            },
            enqueueForceUpdate: function(e, t) {
                e = e._reactInternals;
                var n = du(),
                    r = Na(n);
                r.tag = 2, t != null && (r.callback = t), t = Pa(e, r, n), t !== null && (pu(t, e, n), Fa(t, e, n))
            }
        };

        function Ls(e, t, n, r, i, a, o) {
            return e = e.stateNode, typeof e.shouldComponentUpdate == `function` ? e.shouldComponentUpdate(r, a, o) : t.prototype && t.prototype.isPureReactComponent ? !hr(n, r) || !hr(i, a) : !0
        }

        function Rs(e, t, n, r) {
            e = t.state, typeof t.componentWillReceiveProps == `function` && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == `function` && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && Is.enqueueReplaceState(t, t.state, null)
        }

        function zs(e, t) {
            var n = t;
            if (`ref` in t)
                for (var r in n = {}, t) r !== `ref` && (n[r] = t[r]);
            if (e = e.defaultProps)
                for (var i in n === t && (n = h({}, n)), e) n[i] === void 0 && (n[i] = e[i]);
            return n
        }

        function Bs(e) {
            Hr(e)
        }

        function Vs(e) {
            console.error(e)
        }

        function Hs(e) {
            Hr(e)
        }

        function Us(e, t) {
            try {
                var n = e.onUncaughtError;
                n(t.value, {
                    componentStack: t.stack
                })
            } catch (e) {
                setTimeout(function() {
                    throw e
                })
            }
        }

        function Ws(e, t, n) {
            try {
                var r = e.onCaughtError;
                r(n.value, {
                    componentStack: n.stack,
                    errorBoundary: t.tag === 1 ? t.stateNode : null
                })
            } catch (e) {
                setTimeout(function() {
                    throw e
                })
            }
        }

        function Gs(e, t, n) {
            return n = Na(n), n.tag = 3, n.payload = {
                element: null
            }, n.callback = function() {
                Us(e, t)
            }, n
        }

        function Ks(e) {
            return e = Na(e), e.tag = 3, e
        }

        function qs(e, t, n, r) {
            var i = n.type.getDerivedStateFromError;
            if (typeof i == `function`) {
                var a = r.value;
                e.payload = function() {
                    return i(a)
                }, e.callback = function() {
                    Ws(t, n, r)
                }
            }
            var o = n.stateNode;
            o !== null && typeof o.componentDidCatch == `function` && (e.callback = function() {
                Ws(t, n, r), typeof i != `function` && (tu === null ? tu = new Set([this]) : tu.add(this));
                var e = r.stack;
                this.componentDidCatch(r.value, {
                    componentStack: e === null ? `` : e
                })
            })
        }

        function Js(e, t, n, r, i) {
            if (n.flags |= 32768, typeof r == `object` && r && typeof r.then == `function`) {
                if (t = n.alternate, t !== null && Ui(t, n, i, !0), n = qa.current, n !== null) {
                    switch (n.tag) {
                        case 31:
                        case 13:
                            return Ja === null ? Tu() : n.alternate === null && Hl === 0 && (Hl = 3), n.flags &= -257, n.flags |= 65536, n.lanes = i, r === ga ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = new Set([r]) : t.add(r), Wu(e, r, i)), !1;
                        case 22:
                            return n.flags |= 65536, r === ga ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
                                transitions: null,
                                markerInstances: null,
                                retryQueue: new Set([r])
                            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = new Set([r]) : n.add(r)), Wu(e, r, i)), !1
                    }
                    throw Error(s(435, n.tag))
                }
                return Wu(e, r, i), Tu(), !1
            }
            if (J) return t = qa.current, t === null ? (r !== Oi && (t = Error(s(423), {
                cause: r
            }), Fi(li(t, n))), e = e.current.alternate, e.flags |= 65536, i &= -i, e.lanes |= i, r = li(r, n), i = Gs(e.stateNode, r, i), Ia(e, i), Hl !== 4 && (Hl = 2)) : (!(t.flags & 65536) && (t.flags |= 256), t.flags |= 65536, t.lanes = i, r !== Oi && (e = Error(s(422), {
                cause: r
            }), Fi(li(e, n)))), !1;
            var a = Error(s(520), {
                cause: r
            });
            if (a = li(a, n), Jl === null ? Jl = [a] : Jl.push(a), Hl !== 4 && (Hl = 2), t === null) return !0;
            r = li(r, n), n = t;
            do {
                switch (n.tag) {
                    case 3:
                        return n.flags |= 65536, e = i & -i, n.lanes |= e, e = Gs(n.stateNode, r, e), Ia(n, e), !1;
                    case 1:
                        if (t = n.type, a = n.stateNode, !(n.flags & 128) && (typeof t.getDerivedStateFromError == `function` || a !== null && typeof a.componentDidCatch == `function` && (tu === null || !tu.has(a)))) return n.flags |= 65536, i &= -i, n.lanes |= i, i = Ks(i), qs(i, e, n, r), Ia(n, i), !1
                }
                n = n.return
            } while (n !== null);
            return !1
        }
        var Ys = Error(s(461)),
            Xs = !1;

        function Zs(e, t, n, r) {
            t.child = e === null ? ka(t, null, n, r) : Oa(t, e.child, n, r)
        }

        function Qs(e, t, n, r, i) {
            n = n.render;
            var a = t.ref;
            if (`ref` in r) {
                var o = {};
                for (var s in r) s !== `ref` && (o[s] = r[s])
            } else o = r;
            return Gi(t), r = ho(e, t, n, o, a, i), s = yo(), e !== null && !Xs ? (bo(e, t, i), Sc(e, t, i)) : (J && s && xi(t), t.flags |= 1, Zs(e, t, r, i), t.child)
        }

        function $s(e, t, n, r, i) {
            if (e === null) {
                var a = n.type;
                return typeof a == `function` && !ei(a) && a.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = a, ec(e, t, a, r, i)) : (e = ri(n.type, null, r, t, t.mode, i), e.ref = t.ref, e.return = t, t.child = e)
            }
            if (a = e.child, !Cc(e, i)) {
                var o = a.memoizedProps;
                if (n = n.compare, n = n === null ? hr : n, n(o, r) && e.ref === t.ref) return Sc(e, t, i)
            }
            return t.flags |= 1, e = ti(a, r), e.ref = t.ref, e.return = t, t.child = e
        }

        function ec(e, t, n, r, i) {
            if (e !== null) {
                var a = e.memoizedProps;
                if (hr(a, r) && e.ref === t.ref)
                    if (Xs = !1, t.pendingProps = r = a, Cc(e, i)) e.flags & 131072 && (Xs = !0);
                    else return t.lanes = e.lanes, Sc(e, t, i)
            }
            return cc(e, t, n, r, i)
        }

        function tc(e, t, n, r) {
            var i = r.children,
                a = e === null ? null : e.memoizedState;
            if (e === null && t.stateNode === null && (t.stateNode = {
                    _visibility: 1,
                    _pendingMarkers: null,
                    _retryCache: null,
                    _transitions: null
                }), r.mode === `hidden`) {
                if (t.flags & 128) {
                    if (a = a === null ? n : a.baseLanes | n, e !== null) {
                        for (r = t.child = e.child, i = 0; r !== null;) i = i | r.lanes | r.childLanes, r = r.sibling;
                        r = i & ~a
                    } else r = 0, t.child = null;
                    return rc(e, t, a, n, r)
                }
                if (n & 536870912) t.memoizedState = {
                    baseLanes: 0,
                    cachePool: null
                }, e !== null && da(t, a === null ? null : a.cachePool), a === null ? Ga() : Wa(t, a), Za(t);
                else return r = t.lanes = 536870912, rc(e, t, a === null ? n : a.baseLanes | n, n, r)
            } else a === null ? (e !== null && da(t, null), Ga(), Qa(t)) : (da(t, a.cachePool), Wa(t, a), Qa(t), t.memoizedState = null);
            return Zs(e, t, i, n), t.child
        }

        function nc(e, t) {
            return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
                _visibility: 1,
                _pendingMarkers: null,
                _retryCache: null,
                _transitions: null
            }), t.sibling
        }

        function rc(e, t, n, r, i) {
            var a = ua();
            return a = a === null ? null : {
                parent: Qi._currentValue,
                pool: a
            }, t.memoizedState = {
                baseLanes: n,
                cachePool: a
            }, e !== null && da(t, null), Ga(), Za(t), e !== null && Ui(e, t, r, !0), t.childLanes = i, null
        }

        function ic(e, t) {
            return t = _c({
                mode: t.mode,
                children: t.children
            }, e.mode), t.ref = e.ref, e.child = t, t.return = e, t
        }

        function ac(e, t, n) {
            return Oa(t, e.child, null, n), e = ic(t, t.pendingProps), e.flags |= 2, $a(t), t.memoizedState = null, e
        }

        function oc(e, t, n) {
            var r = t.pendingProps,
                i = (t.flags & 128) != 0;
            if (t.flags &= -129, e === null) {
                if (J) {
                    if (r.mode === `hidden`) return e = ic(t, r), t.lanes = 536870912, nc(null, e);
                    if (Xa(t), (e = Ti) ? (e = rf(e, Di), e = e !== null && e.data === `&` ? e : null, e !== null && (t.memoizedState = {
                            dehydrated: e,
                            treeContext: gi === null ? null : {
                                id: _i,
                                overflow: vi
                            },
                            retryLane: 536870912,
                            hydrationErrors: null
                        }, n = oi(e), n.return = t, t.child = n, wi = t, Ti = null)) : e = null, e === null) throw ki(t);
                    return t.lanes = 536870912, null
                }
                return ic(t, r)
            }
            var a = e.memoizedState;
            if (a !== null) {
                var o = a.dehydrated;
                if (Xa(t), i)
                    if (t.flags & 256) t.flags &= -257, t = ac(e, t, n);
                    else if (t.memoizedState !== null) t.child = e.child, t.flags |= 128, t = null;
                else throw Error(s(558));
                else if (Xs || Ui(e, t, n, !1), i = (n & e.childLanes) !== 0, Xs || i) {
                    if (r = Fl, r !== null && (o = lt(r, n), o !== 0 && o !== a.retryLane)) throw a.retryLane = o, Yr(e, o), pu(r, e, o), Ys;
                    Tu(), t = ac(e, t, n)
                } else e = a.treeContext, Ti = cf(o.nextSibling), wi = t, J = !0, Ei = null, Di = !1, e !== null && Ci(t, e), t = ic(t, r), t.flags |= 4096;
                return t
            }
            return e = ti(e.child, {
                mode: r.mode,
                children: r.children
            }), e.ref = t.ref, t.child = e, e.return = t, e
        }

        function sc(e, t) {
            var n = t.ref;
            if (n === null) e !== null && e.ref !== null && (t.flags |= 4194816);
            else {
                if (typeof n != `function` && typeof n != `object`) throw Error(s(284));
                (e === null || e.ref !== n) && (t.flags |= 4194816)
            }
        }

        function cc(e, t, n, r, i) {
            return Gi(t), n = ho(e, t, n, r, void 0, i), r = yo(), e !== null && !Xs ? (bo(e, t, i), Sc(e, t, i)) : (J && r && xi(t), t.flags |= 1, Zs(e, t, n, i), t.child)
        }

        function lc(e, t, n, r, i, a) {
            return Gi(t), t.updateQueue = null, n = _o(t, r, n, i), go(e), r = yo(), e !== null && !Xs ? (bo(e, t, a), Sc(e, t, a)) : (J && r && xi(t), t.flags |= 1, Zs(e, t, n, a), t.child)
        }

        function uc(e, t, n, r, i) {
            if (Gi(t), t.stateNode === null) {
                var a = Qr,
                    o = n.contextType;
                typeof o == `object` && o && (a = Ki(o)), a = new n(r, a), t.memoizedState = a.state !== null && a.state !== void 0 ? a.state : null, a.updater = Is, t.stateNode = a, a._reactInternals = t, a = t.stateNode, a.props = r, a.state = t.memoizedState, a.refs = {}, ja(t), o = n.contextType, a.context = typeof o == `object` && o ? Ki(o) : Qr, a.state = t.memoizedState, o = n.getDerivedStateFromProps, typeof o == `function` && (Fs(t, n, o, r), a.state = t.memoizedState), typeof n.getDerivedStateFromProps == `function` || typeof a.getSnapshotBeforeUpdate == `function` || typeof a.UNSAFE_componentWillMount != `function` && typeof a.componentWillMount != `function` || (o = a.state, typeof a.componentWillMount == `function` && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount(), o !== a.state && Is.enqueueReplaceState(a, a.state, null), za(t, r, a, i), Ra(), a.state = t.memoizedState), typeof a.componentDidMount == `function` && (t.flags |= 4194308), r = !0
            } else if (e === null) {
                a = t.stateNode;
                var s = t.memoizedProps,
                    c = zs(n, s);
                a.props = c;
                var l = a.context,
                    u = n.contextType;
                o = Qr, typeof u == `object` && u && (o = Ki(u));
                var d = n.getDerivedStateFromProps;
                u = typeof d == `function` || typeof a.getSnapshotBeforeUpdate == `function`, s = t.pendingProps !== s, u || typeof a.UNSAFE_componentWillReceiveProps != `function` && typeof a.componentWillReceiveProps != `function` || (s || l !== o) && Rs(t, a, r, o), Aa = !1;
                var f = t.memoizedState;
                a.state = f, za(t, r, a, i), Ra(), l = t.memoizedState, s || f !== l || Aa ? (typeof d == `function` && (Fs(t, n, d, r), l = t.memoizedState), (c = Aa || Ls(t, n, c, r, f, l, o)) ? (u || typeof a.UNSAFE_componentWillMount != `function` && typeof a.componentWillMount != `function` || (typeof a.componentWillMount == `function` && a.componentWillMount(), typeof a.UNSAFE_componentWillMount == `function` && a.UNSAFE_componentWillMount()), typeof a.componentDidMount == `function` && (t.flags |= 4194308)) : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = l), a.props = r, a.state = l, a.context = o, r = c) : (typeof a.componentDidMount == `function` && (t.flags |= 4194308), r = !1)
            } else {
                a = t.stateNode, Ma(e, t), o = t.memoizedProps, u = zs(n, o), a.props = u, d = t.pendingProps, f = a.context, l = n.contextType, c = Qr, typeof l == `object` && l && (c = Ki(l)), s = n.getDerivedStateFromProps, (l = typeof s == `function` || typeof a.getSnapshotBeforeUpdate == `function`) || typeof a.UNSAFE_componentWillReceiveProps != `function` && typeof a.componentWillReceiveProps != `function` || (o !== d || f !== c) && Rs(t, a, r, c), Aa = !1, f = t.memoizedState, a.state = f, za(t, r, a, i), Ra();
                var p = t.memoizedState;
                o !== d || f !== p || Aa || e !== null && e.dependencies !== null && Wi(e.dependencies) ? (typeof s == `function` && (Fs(t, n, s, r), p = t.memoizedState), (u = Aa || Ls(t, n, u, r, f, p, c) || e !== null && e.dependencies !== null && Wi(e.dependencies)) ? (l || typeof a.UNSAFE_componentWillUpdate != `function` && typeof a.componentWillUpdate != `function` || (typeof a.componentWillUpdate == `function` && a.componentWillUpdate(r, p, c), typeof a.UNSAFE_componentWillUpdate == `function` && a.UNSAFE_componentWillUpdate(r, p, c)), typeof a.componentDidUpdate == `function` && (t.flags |= 4), typeof a.getSnapshotBeforeUpdate == `function` && (t.flags |= 1024)) : (typeof a.componentDidUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = p), a.props = r, a.state = p, a.context = c, r = u) : (typeof a.componentDidUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 4), typeof a.getSnapshotBeforeUpdate != `function` || o === e.memoizedProps && f === e.memoizedState || (t.flags |= 1024), r = !1)
            }
            return a = r, sc(e, t), r = (t.flags & 128) != 0, a || r ? (a = t.stateNode, n = r && typeof n.getDerivedStateFromError != `function` ? null : a.render(), t.flags |= 1, e !== null && r ? (t.child = Oa(t, e.child, null, i), t.child = Oa(t, null, n, i)) : Zs(e, t, n, i), t.memoizedState = a.state, e = t.child) : e = Sc(e, t, i), e
        }

        function dc(e, t, n, r) {
            return Ni(), t.flags |= 256, Zs(e, t, n, r), t.child
        }
        var fc = {
            dehydrated: null,
            treeContext: null,
            retryLane: 0,
            hydrationErrors: null
        };

        function pc(e) {
            return {
                baseLanes: e,
                cachePool: fa()
            }
        }

        function mc(e, t, n) {
            return e = e === null ? 0 : e.childLanes & ~n, t && (e |= Kl), e
        }

        function hc(e, t, n) {
            var r = t.pendingProps,
                i = !1,
                a = (t.flags & 128) != 0,
                o;
            if ((o = a) || (o = e !== null && e.memoizedState === null ? !1 : (eo.current & 2) != 0), o && (i = !0, t.flags &= -129), o = (t.flags & 32) != 0, t.flags &= -33, e === null) {
                if (J) {
                    if (i ? Ya(t) : Qa(t), (e = Ti) ? (e = rf(e, Di), e = e !== null && e.data !== `&` ? e : null, e !== null && (t.memoizedState = {
                            dehydrated: e,
                            treeContext: gi === null ? null : {
                                id: _i,
                                overflow: vi
                            },
                            retryLane: 536870912,
                            hydrationErrors: null
                        }, n = oi(e), n.return = t, t.child = n, wi = t, Ti = null)) : e = null, e === null) throw ki(t);
                    return of(e) ? t.lanes = 32 : t.lanes = 536870912, null
                }
                var c = r.children;
                return r = r.fallback, i ? (Qa(t), i = t.mode, c = _c({
                    mode: `hidden`,
                    children: c
                }, i), r = ii(r, i, n, null), c.return = t, r.return = t, c.sibling = r, t.child = c, r = t.child, r.memoizedState = pc(n), r.childLanes = mc(e, o, n), t.memoizedState = fc, nc(null, r)) : (Ya(t), gc(t, c))
            }
            var l = e.memoizedState;
            if (l !== null && (c = l.dehydrated, c !== null)) {
                if (a) t.flags & 256 ? (Ya(t), t.flags &= -257, t = vc(e, t, n)) : t.memoizedState === null ? (Qa(t), c = r.fallback, i = t.mode, r = _c({
                    mode: `visible`,
                    children: r.children
                }, i), c = ii(c, i, n, null), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Oa(t, e.child, null, n), r = t.child, r.memoizedState = pc(n), r.childLanes = mc(e, o, n), t.memoizedState = fc, t = nc(null, r)) : (Qa(t), t.child = e.child, t.flags |= 128, t = null);
                else if (Ya(t), of(c)) {
                    if (o = c.nextSibling && c.nextSibling.dataset, o) var u = o.dgst;
                    o = u, r = Error(s(419)), r.stack = ``, r.digest = o, Fi({
                        value: r,
                        source: null,
                        stack: null
                    }), t = vc(e, t, n)
                } else if (Xs || Ui(e, t, n, !1), o = (n & e.childLanes) !== 0, Xs || o) {
                    if (o = Fl, o !== null && (r = lt(o, n), r !== 0 && r !== l.retryLane)) throw l.retryLane = r, Yr(e, r), pu(o, e, r), Ys;
                    af(c) || Tu(), t = vc(e, t, n)
                } else af(c) ? (t.flags |= 192, t.child = e.child, t = null) : (e = l.treeContext, Ti = cf(c.nextSibling), wi = t, J = !0, Ei = null, Di = !1, e !== null && Ci(t, e), t = gc(t, r.children), t.flags |= 4096);
                return t
            }
            return i ? (Qa(t), c = r.fallback, i = t.mode, l = e.child, u = l.sibling, r = ti(l, {
                mode: `hidden`,
                children: r.children
            }), r.subtreeFlags = l.subtreeFlags & 65011712, u === null ? (c = ii(c, i, n, null), c.flags |= 2) : c = ti(u, c), c.return = t, r.return = t, r.sibling = c, t.child = r, nc(null, r), r = t.child, c = e.child.memoizedState, c === null ? c = pc(n) : (i = c.cachePool, i === null ? i = fa() : (l = Qi._currentValue, i = i.parent === l ? i : {
                parent: l,
                pool: l
            }), c = {
                baseLanes: c.baseLanes | n,
                cachePool: i
            }), r.memoizedState = c, r.childLanes = mc(e, o, n), t.memoizedState = fc, nc(e.child, r)) : (Ya(t), n = e.child, e = n.sibling, n = ti(n, {
                mode: `visible`,
                children: r.children
            }), n.return = t, n.sibling = null, e !== null && (o = t.deletions, o === null ? (t.deletions = [e], t.flags |= 16) : o.push(e)), t.child = n, t.memoizedState = null, n)
        }

        function gc(e, t) {
            return t = _c({
                mode: `visible`,
                children: t
            }, e.mode), t.return = e, e.child = t
        }

        function _c(e, t) {
            return e = q(22, e, null, t), e.lanes = 0, e
        }

        function vc(e, t, n) {
            return Oa(t, e.child, null, n), e = gc(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e
        }

        function yc(e, t, n) {
            e.lanes |= t;
            var r = e.alternate;
            r !== null && (r.lanes |= t), Vi(e.return, t, n)
        }

        function bc(e, t, n, r, i, a) {
            var o = e.memoizedState;
            o === null ? e.memoizedState = {
                isBackwards: t,
                rendering: null,
                renderingStartTime: 0,
                last: r,
                tail: n,
                tailMode: i,
                treeForkCount: a
            } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = i, o.treeForkCount = a)
        }

        function xc(e, t, n) {
            var r = t.pendingProps,
                i = r.revealOrder,
                a = r.tail;
            r = r.children;
            var o = eo.current,
                s = (o & 2) != 0;
            if (s ? (o = o & 1 | 2, t.flags |= 128) : o &= 1, ge(eo, o), Zs(e, t, r, n), r = J ? pi : 0, !s && e !== null && e.flags & 128) a: for (e = t.child; e !== null;) {
                if (e.tag === 13) e.memoizedState !== null && yc(e, n, t);
                else if (e.tag === 19) yc(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e, e = e.child;
                    continue
                }
                if (e === t) break a;
                for (; e.sibling === null;) {
                    if (e.return === null || e.return === t) break a;
                    e = e.return
                }
                e.sibling.return = e.return, e = e.sibling
            }
            switch (i) {
                case `forwards`:
                    for (n = t.child, i = null; n !== null;) e = n.alternate, e !== null && to(e) === null && (i = n), n = n.sibling;
                    n = i, n === null ? (i = t.child, t.child = null) : (i = n.sibling, n.sibling = null), bc(t, !1, i, n, a, r);
                    break;
                case `backwards`:
                case `unstable_legacy-backwards`:
                    for (n = null, i = t.child, t.child = null; i !== null;) {
                        if (e = i.alternate, e !== null && to(e) === null) {
                            t.child = i;
                            break
                        }
                        e = i.sibling, i.sibling = n, n = i, i = e
                    }
                    bc(t, !0, n, null, a, r);
                    break;
                case `together`:
                    bc(t, !1, null, null, void 0, r);
                    break;
                default:
                    t.memoizedState = null
            }
            return t.child
        }

        function Sc(e, t, n) {
            if (e !== null && (t.dependencies = e.dependencies), Ul |= t.lanes, (n & t.childLanes) === 0)
                if (e !== null) {
                    if (Ui(e, t, n, !1), (n & t.childLanes) === 0) return null
                } else return null;
            if (e !== null && t.child !== e.child) throw Error(s(153));
            if (t.child !== null) {
                for (e = t.child, n = ti(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;) e = e.sibling, n = n.sibling = ti(e, e.pendingProps), n.return = t;
                n.sibling = null
            }
            return t.child
        }

        function Cc(e, t) {
            return (e.lanes & t) === 0 ? (e = e.dependencies, !!(e !== null && Wi(e))) : !0
        }

        function wc(e, t, n) {
            switch (t.tag) {
                case 3:
                    be(t, t.stateNode.containerInfo), zi(t, Qi, e.memoizedState.cache), Ni();
                    break;
                case 27:
                case 5:
                    Se(t);
                    break;
                case 4:
                    be(t, t.stateNode.containerInfo);
                    break;
                case 10:
                    zi(t, t.type, t.memoizedProps.value);
                    break;
                case 31:
                    if (t.memoizedState !== null) return t.flags |= 128, Xa(t), null;
                    break;
                case 13:
                    var r = t.memoizedState;
                    if (r !== null) return r.dehydrated === null ? (n & t.child.childLanes) === 0 ? (Ya(t), e = Sc(e, t, n), e === null ? null : e.sibling) : hc(e, t, n) : (Ya(t), t.flags |= 128, null);
                    Ya(t);
                    break;
                case 19:
                    var i = (e.flags & 128) != 0;
                    if (r = (n & t.childLanes) !== 0, r ||= (Ui(e, t, n, !1), (n & t.childLanes) !== 0), i) {
                        if (r) return xc(e, t, n);
                        t.flags |= 128
                    }
                    if (i = t.memoizedState, i !== null && (i.rendering = null, i.tail = null, i.lastEffect = null), ge(eo, eo.current), r) break;
                    return null;
                case 22:
                    return t.lanes = 0, tc(e, t, n, t.pendingProps);
                case 24:
                    zi(t, Qi, e.memoizedState.cache)
            }
            return Sc(e, t, n)
        }

        function Tc(e, t, n) {
            if (e !== null)
                if (e.memoizedProps !== t.pendingProps) Xs = !0;
                else {
                    if (!Cc(e, n) && !(t.flags & 128)) return Xs = !1, wc(e, t, n);
                    Xs = !!(e.flags & 131072)
                }
            else Xs = !1, J && t.flags & 1048576 && bi(t, pi, t.index);
            switch (t.lanes = 0, t.tag) {
                case 16:
                    a: {
                        var r = t.pendingProps;
                        if (e = ya(t.elementType), t.type = e, typeof e == `function`) ei(e) ? (r = zs(e, r), t.tag = 1, t = uc(null, t, e, r, n)) : (t.tag = 0, t = cc(null, t, e, r, n));
                        else {
                            if (e != null) {
                                var i = e.$$typeof;
                                if (i === w) {
                                    t.tag = 11, t = Qs(null, t, e, r, n);
                                    break a
                                } else if (i === ne) {
                                    t.tag = 14, t = $s(null, t, e, r, n);
                                    break a
                                }
                            }
                            throw t = le(e) || e, Error(s(306, t, ``))
                        }
                    }
                    return t;
                case 0:
                    return cc(e, t, t.type, t.pendingProps, n);
                case 1:
                    return r = t.type, i = zs(r, t.pendingProps), uc(e, t, r, i, n);
                case 3:
                    a: {
                        if (be(t, t.stateNode.containerInfo), e === null) throw Error(s(387));r = t.pendingProps;
                        var a = t.memoizedState;i = a.element,
                        Ma(e, t),
                        za(t, r, null, n);
                        var o = t.memoizedState;
                        if (r = o.cache, zi(t, Qi, r), r !== a.cache && Hi(t, [Qi], n, !0), Ra(), r = o.element, a.isDehydrated)
                            if (a = {
                                    element: r,
                                    isDehydrated: !1,
                                    cache: o.cache
                                }, t.updateQueue.baseState = a, t.memoizedState = a, t.flags & 256) {
                                t = dc(e, t, r, n);
                                break a
                            } else if (r !== i) {
                            i = li(Error(s(424)), t), Fi(i), t = dc(e, t, r, n);
                            break a
                        } else {
                            switch (e = t.stateNode.containerInfo, e.nodeType) {
                                case 9:
                                    e = e.body;
                                    break;
                                default:
                                    e = e.nodeName === `HTML` ? e.ownerDocument.body : e
                            }
                            for (Ti = cf(e.firstChild), wi = t, J = !0, Ei = null, Di = !0, n = ka(t, null, r, n), t.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling
                        } else {
                            if (Ni(), r === i) {
                                t = Sc(e, t, n);
                                break a
                            }
                            Zs(e, t, r, n)
                        }
                        t = t.child
                    }
                    return t;
                case 26:
                    return sc(e, t), e === null ? (n = kf(t.type, null, t.pendingProps, null)) ? t.memoizedState = n : J || (n = t.type, e = t.pendingProps, r = Bd(ve.current).createElement(n), r[N] = t, r[P] = e, Pd(r, n, e), yt(r), t.stateNode = r) : t.memoizedState = kf(t.type, e.memoizedProps, t.pendingProps, e.memoizedState), null;
                case 27:
                    return Se(t), e === null && J && (r = t.stateNode = ff(t.type, t.pendingProps, ve.current), wi = t, Di = !0, i = Ti, Zd(t.type) ? (lf = i, Ti = cf(r.firstChild)) : Ti = i), Zs(e, t, t.pendingProps.children, n), sc(e, t), e === null && (t.flags |= 4194304), t.child;
                case 5:
                    return e === null && J && ((i = r = Ti) && (r = tf(r, t.type, t.pendingProps, Di), r === null ? i = !1 : (t.stateNode = r, wi = t, Ti = cf(r.firstChild), Di = !1, i = !0)), i || ki(t)), Se(t), i = t.type, a = t.pendingProps, o = e === null ? null : e.memoizedProps, r = a.children, Ud(i, a) ? r = null : o !== null && Ud(i, o) && (t.flags |= 32), t.memoizedState !== null && (i = ho(e, t, vo, null, null, n), Qf._currentValue = i), sc(e, t), Zs(e, t, r, n), t.child;
                case 6:
                    return e === null && J && ((e = n = Ti) && (n = nf(n, t.pendingProps, Di), n === null ? e = !1 : (t.stateNode = n, wi = t, Ti = null, e = !0)), e || ki(t)), null;
                case 13:
                    return hc(e, t, n);
                case 4:
                    return be(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = Oa(t, null, r, n) : Zs(e, t, r, n), t.child;
                case 11:
                    return Qs(e, t, t.type, t.pendingProps, n);
                case 7:
                    return Zs(e, t, t.pendingProps, n), t.child;
                case 8:
                    return Zs(e, t, t.pendingProps.children, n), t.child;
                case 12:
                    return Zs(e, t, t.pendingProps.children, n), t.child;
                case 10:
                    return r = t.pendingProps, zi(t, t.type, r.value), Zs(e, t, r.children, n), t.child;
                case 9:
                    return i = t.type._context, r = t.pendingProps.children, Gi(t), i = Ki(i), r = r(i), t.flags |= 1, Zs(e, t, r, n), t.child;
                case 14:
                    return $s(e, t, t.type, t.pendingProps, n);
                case 15:
                    return ec(e, t, t.type, t.pendingProps, n);
                case 19:
                    return xc(e, t, n);
                case 31:
                    return oc(e, t, n);
                case 22:
                    return tc(e, t, n, t.pendingProps);
                case 24:
                    return Gi(t), r = Ki(Qi), e === null ? (i = ua(), i === null && (i = Fl, a = $i(), i.pooledCache = a, a.refCount++, a !== null && (i.pooledCacheLanes |= n), i = a), t.memoizedState = {
                        parent: r,
                        cache: i
                    }, ja(t), zi(t, Qi, i)) : ((e.lanes & n) !== 0 && (Ma(e, t), za(t, null, null, n), Ra()), i = e.memoizedState, a = t.memoizedState, i.parent === r ? (r = a.cache, zi(t, Qi, r), r !== i.cache && Hi(t, [Qi], n, !0)) : (i = {
                        parent: r,
                        cache: r
                    }, t.memoizedState = i, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = i), zi(t, Qi, r))), Zs(e, t, t.pendingProps.children, n), t.child;
                case 29:
                    throw t.pendingProps
            }
            throw Error(s(156, t.tag))
        }

        function Ec(e) {
            e.flags |= 4
        }

        function Dc(e, t, n, r, i) {
            if ((t = (e.mode & 32) != 0) && (t = !1), t) {
                if (e.flags |= 16777216, (i & 335544128) === i)
                    if (e.stateNode.complete) e.flags |= 8192;
                    else if (Su()) e.flags |= 8192;
                else throw ba = ga, ma
            } else e.flags &= -16777217
        }

        function Oc(e, t) {
            if (t.type !== `stylesheet` || t.state.loading & 4) e.flags &= -16777217;
            else if (e.flags |= 16777216, !Wf(t))
                if (Su()) e.flags |= 8192;
                else throw ba = ga, ma
        }

        function kc(e, t) {
            t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag === 22 ? 536870912 : rt(), e.lanes |= t, ql |= t)
        }

        function Ac(e, t) {
            if (!J) switch (e.tailMode) {
                case `hidden`:
                    t = e.tail;
                    for (var n = null; t !== null;) t.alternate !== null && (n = t), t = t.sibling;
                    n === null ? e.tail = null : n.sibling = null;
                    break;
                case `collapsed`:
                    n = e.tail;
                    for (var r = null; n !== null;) n.alternate !== null && (r = n), n = n.sibling;
                    r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
            }
        }

        function jc(e) {
            var t = e.alternate !== null && e.alternate.child === e.child,
                n = 0,
                r = 0;
            if (t)
                for (var i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags & 65011712, r |= i.flags & 65011712, i.return = e, i = i.sibling;
            else
                for (i = e.child; i !== null;) n |= i.lanes | i.childLanes, r |= i.subtreeFlags, r |= i.flags, i.return = e, i = i.sibling;
            return e.subtreeFlags |= r, e.childLanes = n, t
        }

        function Mc(e, t, n) {
            var r = t.pendingProps;
            switch (Si(t), t.tag) {
                case 16:
                case 15:
                case 0:
                case 11:
                case 7:
                case 8:
                case 12:
                case 9:
                case 14:
                    return jc(t), null;
                case 1:
                    return jc(t), null;
                case 3:
                    return n = t.stateNode, r = null, e !== null && (r = e.memoizedState.cache), t.memoizedState.cache !== r && (t.flags |= 2048), Bi(Qi), xe(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Mi(t) ? Ec(t) : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024, Pi())), jc(t), null;
                case 26:
                    var i = t.type,
                        a = t.memoizedState;
                    return e === null ? (Ec(t), a === null ? (jc(t), Dc(t, i, null, r, n)) : (jc(t), Oc(t, a))) : a ? a === e.memoizedState ? (jc(t), t.flags &= -16777217) : (Ec(t), jc(t), Oc(t, a)) : (e = e.memoizedProps, e !== r && Ec(t), jc(t), Dc(t, i, e, r, n)), null;
                case 27:
                    if (Ce(t), n = ve.current, i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ec(t);
                    else {
                        if (!r) {
                            if (t.stateNode === null) throw Error(s(166));
                            return jc(t), null
                        }
                        e = D.current, Mi(t) ? Ai(t, e) : (e = ff(i, r, n), t.stateNode = e, Ec(t))
                    }
                    return jc(t), null;
                case 5:
                    if (Ce(t), i = t.type, e !== null && t.stateNode != null) e.memoizedProps !== r && Ec(t);
                    else {
                        if (!r) {
                            if (t.stateNode === null) throw Error(s(166));
                            return jc(t), null
                        }
                        if (a = D.current, Mi(t)) Ai(t, a);
                        else {
                            var o = Bd(ve.current);
                            switch (a) {
                                case 1:
                                    a = o.createElementNS(`http://www.w3.org/2000/svg`, i);
                                    break;
                                case 2:
                                    a = o.createElementNS(`http://www.w3.org/1998/Math/MathML`, i);
                                    break;
                                default:
                                    switch (i) {
                                        case `svg`:
                                            a = o.createElementNS(`http://www.w3.org/2000/svg`, i);
                                            break;
                                        case `math`:
                                            a = o.createElementNS(`http://www.w3.org/1998/Math/MathML`, i);
                                            break;
                                        case `script`:
                                            a = o.createElement(`div`), a.innerHTML = `<script><\/script>`, a = a.removeChild(a.firstChild);
                                            break;
                                        case `select`:
                                            a = typeof r.is == `string` ? o.createElement(`select`, {
                                                is: r.is
                                            }) : o.createElement(`select`), r.multiple ? a.multiple = !0 : r.size && (a.size = r.size);
                                            break;
                                        default:
                                            a = typeof r.is == `string` ? o.createElement(i, {
                                                is: r.is
                                            }) : o.createElement(i)
                                    }
                            }
                            a[N] = t, a[P] = r;
                            a: for (o = t.child; o !== null;) {
                                if (o.tag === 5 || o.tag === 6) a.appendChild(o.stateNode);
                                else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                                    o.child.return = o, o = o.child;
                                    continue
                                }
                                if (o === t) break a;
                                for (; o.sibling === null;) {
                                    if (o.return === null || o.return === t) break a;
                                    o = o.return
                                }
                                o.sibling.return = o.return, o = o.sibling
                            }
                            t.stateNode = a;
                            a: switch (Pd(a, i, r), i) {
                                case `button`:
                                case `input`:
                                case `select`:
                                case `textarea`:
                                    r = !!r.autoFocus;
                                    break a;
                                case `img`:
                                    r = !0;
                                    break a;
                                default:
                                    r = !1
                            }
                            r && Ec(t)
                        }
                    }
                    return jc(t), Dc(t, t.type, e === null ? null : e.memoizedProps, t.pendingProps, n), null;
                case 6:
                    if (e && t.stateNode != null) e.memoizedProps !== r && Ec(t);
                    else {
                        if (typeof r != `string` && t.stateNode === null) throw Error(s(166));
                        if (e = ve.current, Mi(t)) {
                            if (e = t.stateNode, n = t.memoizedProps, r = null, i = wi, i !== null) switch (i.tag) {
                                case 27:
                                case 5:
                                    r = i.memoizedProps
                            }
                            e[N] = t, e = !!(e.nodeValue === n || r !== null && !0 === r.suppressHydrationWarning || jd(e.nodeValue, n)), e || ki(t, !0)
                        } else e = Bd(e).createTextNode(r), e[N] = t, t.stateNode = e
                    }
                    return jc(t), null;
                case 31:
                    if (n = t.memoizedState, e === null || e.memoizedState !== null) {
                        if (r = Mi(t), n !== null) {
                            if (e === null) {
                                if (!r) throw Error(s(318));
                                if (e = t.memoizedState, e = e === null ? null : e.dehydrated, !e) throw Error(s(557));
                                e[N] = t
                            } else Ni(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                            jc(t), e = !1
                        } else n = Pi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
                        if (!e) return t.flags & 256 ? ($a(t), t) : ($a(t), null);
                        if (t.flags & 128) throw Error(s(558))
                    }
                    return jc(t), null;
                case 13:
                    if (r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
                        if (i = Mi(t), r !== null && r.dehydrated !== null) {
                            if (e === null) {
                                if (!i) throw Error(s(318));
                                if (i = t.memoizedState, i = i === null ? null : i.dehydrated, !i) throw Error(s(317));
                                i[N] = t
                            } else Ni(), !(t.flags & 128) && (t.memoizedState = null), t.flags |= 4;
                            jc(t), i = !1
                        } else i = Pi(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = i), i = !0;
                        if (!i) return t.flags & 256 ? ($a(t), t) : ($a(t), null)
                    }
                    return $a(t), t.flags & 128 ? (t.lanes = n, t) : (n = r !== null, e = e !== null && e.memoizedState !== null, n && (r = t.child, i = null, r.alternate !== null && r.alternate.memoizedState !== null && r.alternate.memoizedState.cachePool !== null && (i = r.alternate.memoizedState.cachePool.pool), a = null, r.memoizedState !== null && r.memoizedState.cachePool !== null && (a = r.memoizedState.cachePool.pool), a !== i && (r.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), kc(t, t.updateQueue), jc(t), null);
                case 4:
                    return xe(), e === null && xd(t.stateNode.containerInfo), jc(t), null;
                case 10:
                    return Bi(t.type), jc(t), null;
                case 19:
                    if (he(eo), r = t.memoizedState, r === null) return jc(t), null;
                    if (i = (t.flags & 128) != 0, a = r.rendering, a === null)
                        if (i) Ac(r, !1);
                        else {
                            if (Hl !== 0 || e !== null && e.flags & 128)
                                for (e = t.child; e !== null;) {
                                    if (a = to(e), a !== null) {
                                        for (t.flags |= 128, Ac(r, !1), e = a.updateQueue, t.updateQueue = e, kc(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null;) ni(n, e), n = n.sibling;
                                        return ge(eo, eo.current & 1 | 2), J && yi(t, r.treeForkCount), t.child
                                    }
                                    e = e.sibling
                                }
                            r.tail !== null && Ie() > $l && (t.flags |= 128, i = !0, Ac(r, !1), t.lanes = 4194304)
                        }
                    else {
                        if (!i)
                            if (e = to(a), e !== null) {
                                if (t.flags |= 128, i = !0, e = e.updateQueue, t.updateQueue = e, kc(t, e), Ac(r, !0), r.tail === null && r.tailMode === `hidden` && !a.alternate && !J) return jc(t), null
                            } else 2 * Ie() - r.renderingStartTime > $l && n !== 536870912 && (t.flags |= 128, i = !0, Ac(r, !1), t.lanes = 4194304);
                        r.isBackwards ? (a.sibling = t.child, t.child = a) : (e = r.last, e === null ? t.child = a : e.sibling = a, r.last = a)
                    }
                    return r.tail === null ? (jc(t), null) : (e = r.tail, r.rendering = e, r.tail = e.sibling, r.renderingStartTime = Ie(), e.sibling = null, n = eo.current, ge(eo, i ? n & 1 | 2 : n & 1), J && yi(t, r.treeForkCount), e);
                case 22:
                case 23:
                    return $a(t), Ka(), r = t.memoizedState !== null, e === null ? r && (t.flags |= 8192) : e.memoizedState !== null !== r && (t.flags |= 8192), r ? n & 536870912 && !(t.flags & 128) && (jc(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : jc(t), n = t.updateQueue, n !== null && kc(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), r = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (r = t.memoizedState.cachePool.pool), r !== n && (t.flags |= 2048), e !== null && he(la), null;
                case 24:
                    return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Bi(Qi), jc(t), null;
                case 25:
                    return null;
                case 30:
                    return null
            }
            throw Error(s(156, t.tag))
        }

        function Nc(e, t) {
            switch (Si(t), t.tag) {
                case 1:
                    return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
                case 3:
                    return Bi(Qi), xe(), e = t.flags, e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128, t) : null;
                case 26:
                case 27:
                case 5:
                    return Ce(t), null;
                case 31:
                    if (t.memoizedState !== null) {
                        if ($a(t), t.alternate === null) throw Error(s(340));
                        Ni()
                    }
                    return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
                case 13:
                    if ($a(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
                        if (t.alternate === null) throw Error(s(340));
                        Ni()
                    }
                    return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
                case 19:
                    return he(eo), null;
                case 4:
                    return xe(), null;
                case 10:
                    return Bi(t.type), null;
                case 22:
                case 23:
                    return $a(t), Ka(), e !== null && he(la), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
                case 24:
                    return Bi(Qi), null;
                case 25:
                    return null;
                default:
                    return null
            }
        }

        function Pc(e, t) {
            switch (Si(t), t.tag) {
                case 3:
                    Bi(Qi), xe();
                    break;
                case 26:
                case 27:
                case 5:
                    Ce(t);
                    break;
                case 4:
                    xe();
                    break;
                case 31:
                    t.memoizedState !== null && $a(t);
                    break;
                case 13:
                    $a(t);
                    break;
                case 19:
                    he(eo);
                    break;
                case 10:
                    Bi(t.type);
                    break;
                case 22:
                case 23:
                    $a(t), Ka(), e !== null && he(la);
                    break;
                case 24:
                    Bi(Qi)
            }
        }

        function Fc(e, t) {
            try {
                var n = t.updateQueue,
                    r = n === null ? null : n.lastEffect;
                if (r !== null) {
                    var i = r.next;
                    n = i;
                    do {
                        if ((n.tag & e) === e) {
                            r = void 0;
                            var a = n.create,
                                o = n.inst;
                            r = a(), o.destroy = r
                        }
                        n = n.next
                    } while (n !== i)
                }
            } catch (e) {
                Uu(t, t.return, e)
            }
        }

        function Ic(e, t, n) {
            try {
                var r = t.updateQueue,
                    i = r === null ? null : r.lastEffect;
                if (i !== null) {
                    var a = i.next;
                    r = a;
                    do {
                        if ((r.tag & e) === e) {
                            var o = r.inst,
                                s = o.destroy;
                            if (s !== void 0) {
                                o.destroy = void 0, i = t;
                                var c = n,
                                    l = s;
                                try {
                                    l()
                                } catch (e) {
                                    Uu(i, c, e)
                                }
                            }
                        }
                        r = r.next
                    } while (r !== a)
                }
            } catch (e) {
                Uu(t, t.return, e)
            }
        }

        function Lc(e) {
            var t = e.updateQueue;
            if (t !== null) {
                var n = e.stateNode;
                try {
                    Va(t, n)
                } catch (t) {
                    Uu(e, e.return, t)
                }
            }
        }

        function Rc(e, t, n) {
            n.props = zs(e.type, e.memoizedProps), n.state = e.memoizedState;
            try {
                n.componentWillUnmount()
            } catch (n) {
                Uu(e, t, n)
            }
        }

        function zc(e, t) {
            try {
                var n = e.ref;
                if (n !== null) {
                    switch (e.tag) {
                        case 26:
                        case 27:
                        case 5:
                            var r = e.stateNode;
                            break;
                        case 30:
                            r = e.stateNode;
                            break;
                        default:
                            r = e.stateNode
                    }
                    typeof n == `function` ? e.refCleanup = n(r) : n.current = r
                }
            } catch (n) {
                Uu(e, t, n)
            }
        }

        function Bc(e, t) {
            var n = e.ref,
                r = e.refCleanup;
            if (n !== null)
                if (typeof r == `function`) try {
                    r()
                } catch (n) {
                    Uu(e, t, n)
                } finally {
                    e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null)
                } else if (typeof n == `function`) try {
                    n(null)
                } catch (n) {
                    Uu(e, t, n)
                } else n.current = null
        }

        function Vc(e) {
            var t = e.type,
                n = e.memoizedProps,
                r = e.stateNode;
            try {
                a: switch (t) {
                    case `button`:
                    case `input`:
                    case `select`:
                    case `textarea`:
                        n.autoFocus && r.focus();
                        break a;
                    case `img`:
                        n.src ? r.src = n.src : n.srcSet && (r.srcset = n.srcSet)
                }
            }
            catch (t) {
                Uu(e, e.return, t)
            }
        }

        function Hc(e, t, n) {
            try {
                var r = e.stateNode;
                Fd(r, e.type, n, t), r[P] = t
            } catch (t) {
                Uu(e, e.return, t)
            }
        }

        function Uc(e) {
            return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Zd(e.type) || e.tag === 4
        }

        function Wc(e) {
            a: for (;;) {
                for (; e.sibling === null;) {
                    if (e.return === null || Uc(e.return)) return null;
                    e = e.return
                }
                for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
                    if (e.tag === 27 && Zd(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue a;
                    e.child.return = e, e = e.child
                }
                if (!(e.flags & 2)) return e.stateNode
            }
        }

        function Gc(e, t, n) {
            var r = e.tag;
            if (r === 5 || r === 6) e = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n).insertBefore(e, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === `HTML` ? n.ownerDocument.body : n, t.appendChild(e), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Zt));
            else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode, t = null), e = e.child, e !== null))
                for (Gc(e, t, n), e = e.sibling; e !== null;) Gc(e, t, n), e = e.sibling
        }

        function Kc(e, t, n) {
            var r = e.tag;
            if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
            else if (r !== 4 && (r === 27 && Zd(e.type) && (n = e.stateNode), e = e.child, e !== null))
                for (Kc(e, t, n), e = e.sibling; e !== null;) Kc(e, t, n), e = e.sibling
        }

        function qc(e) {
            var t = e.stateNode,
                n = e.memoizedProps;
            try {
                for (var r = e.type, i = t.attributes; i.length;) t.removeAttributeNode(i[0]);
                Pd(t, r, n), t[N] = e, t[P] = n
            } catch (t) {
                Uu(e, e.return, t)
            }
        }
        var Jc = !1,
            Yc = !1,
            Xc = !1,
            Zc = typeof WeakSet == `function` ? WeakSet : Set,
            Qc = null;

        function $c(e, t) {
            if (e = e.containerInfo, Rd = sp, e = yr(e), br(e)) {
                if (`selectionStart` in e) var n = {
                    start: e.selectionStart,
                    end: e.selectionEnd
                };
                else a: {
                    n = (n = e.ownerDocument) && n.defaultView || window;
                    var r = n.getSelection && n.getSelection();
                    if (r && r.rangeCount !== 0) {
                        n = r.anchorNode;
                        var i = r.anchorOffset,
                            a = r.focusNode;
                        r = r.focusOffset;
                        try {
                            n.nodeType, a.nodeType
                        } catch {
                            n = null;
                            break a
                        }
                        var o = 0,
                            c = -1,
                            l = -1,
                            u = 0,
                            d = 0,
                            f = e,
                            p = null;
                        b: for (;;) {
                            for (var m; f !== n || i !== 0 && f.nodeType !== 3 || (c = o + i), f !== a || r !== 0 && f.nodeType !== 3 || (l = o + r), f.nodeType === 3 && (o += f.nodeValue.length), (m = f.firstChild) !== null;) p = f, f = m;
                            for (;;) {
                                if (f === e) break b;
                                if (p === n && ++u === i && (c = o), p === a && ++d === r && (l = o), (m = f.nextSibling) !== null) break;
                                f = p, p = f.parentNode
                            }
                            f = m
                        }
                        n = c === -1 || l === -1 ? null : {
                            start: c,
                            end: l
                        }
                    } else n = null
                }
                n ||= {
                    start: 0,
                    end: 0
                }
            } else n = null;
            for (zd = {
                    focusedElem: e,
                    selectionRange: n
                }, sp = !1, Qc = t; Qc !== null;)
                if (t = Qc, e = t.child, t.subtreeFlags & 1028 && e !== null) e.return = t, Qc = e;
                else
                    for (; Qc !== null;) {
                        switch (t = Qc, a = t.alternate, e = t.flags, t.tag) {
                            case 0:
                                if (e & 4 && (e = t.updateQueue, e = e === null ? null : e.events, e !== null))
                                    for (n = 0; n < e.length; n++) i = e[n], i.ref.impl = i.nextImpl;
                                break;
                            case 11:
                            case 15:
                                break;
                            case 1:
                                if (e & 1024 && a !== null) {
                                    e = void 0, n = t, i = a.memoizedProps, a = a.memoizedState, r = n.stateNode;
                                    try {
                                        var h = zs(n.type, i);
                                        e = r.getSnapshotBeforeUpdate(h, a), r.__reactInternalSnapshotBeforeUpdate = e
                                    } catch (e) {
                                        Uu(n, n.return, e)
                                    }
                                }
                                break;
                            case 3:
                                if (e & 1024) {
                                    if (e = t.stateNode.containerInfo, n = e.nodeType, n === 9) ef(e);
                                    else if (n === 1) switch (e.nodeName) {
                                        case `HEAD`:
                                        case `HTML`:
                                        case `BODY`:
                                            ef(e);
                                            break;
                                        default:
                                            e.textContent = ``
                                    }
                                }
                                break;
                            case 5:
                            case 26:
                            case 27:
                            case 6:
                            case 4:
                            case 17:
                                break;
                            default:
                                if (e & 1024) throw Error(s(163))
                        }
                        if (e = t.sibling, e !== null) {
                            e.return = t.return, Qc = e;
                            break
                        }
                        Qc = t.return
                    }
        }

        function el(e, t, n) {
            var r = n.flags;
            switch (n.tag) {
                case 0:
                case 11:
                case 15:
                    hl(e, n), r & 4 && Fc(5, n);
                    break;
                case 1:
                    if (hl(e, n), r & 4)
                        if (e = n.stateNode, t === null) try {
                            e.componentDidMount()
                        } catch (e) {
                            Uu(n, n.return, e)
                        } else {
                            var i = zs(n.type, t.memoizedProps);
                            t = t.memoizedState;
                            try {
                                e.componentDidUpdate(i, t, e.__reactInternalSnapshotBeforeUpdate)
                            } catch (e) {
                                Uu(n, n.return, e)
                            }
                        }
                    r & 64 && Lc(n), r & 512 && zc(n, n.return);
                    break;
                case 3:
                    if (hl(e, n), r & 64 && (e = n.updateQueue, e !== null)) {
                        if (t = null, n.child !== null) switch (n.child.tag) {
                            case 27:
                            case 5:
                                t = n.child.stateNode;
                                break;
                            case 1:
                                t = n.child.stateNode
                        }
                        try {
                            Va(e, t)
                        } catch (e) {
                            Uu(n, n.return, e)
                        }
                    }
                    break;
                case 27:
                    t === null && r & 4 && qc(n);
                case 26:
                case 5:
                    hl(e, n), t === null && r & 4 && Vc(n), r & 512 && zc(n, n.return);
                    break;
                case 12:
                    hl(e, n);
                    break;
                case 31:
                    hl(e, n), r & 4 && ol(e, n);
                    break;
                case 13:
                    hl(e, n), r & 4 && sl(e, n), r & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = qu.bind(null, n), sf(e, n))));
                    break;
                case 22:
                    if (r = n.memoizedState !== null || Jc, !r) {
                        t = t !== null && t.memoizedState !== null || Yc, i = Jc;
                        var a = Yc;
                        Jc = r, (Yc = t) && !a ? _l(e, n, (n.subtreeFlags & 8772) != 0) : hl(e, n), Jc = i, Yc = a
                    }
                    break;
                case 30:
                    break;
                default:
                    hl(e, n)
            }
        }

        function tl(e) {
            var t = e.alternate;
            t !== null && (e.alternate = null, tl(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && gt(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null
        }
        var nl = null,
            rl = !1;

        function il(e, t, n) {
            for (n = n.child; n !== null;) al(e, t, n), n = n.sibling
        }

        function al(e, t, n) {
            if (Ke && typeof Ke.onCommitFiberUnmount == `function`) try {
                Ke.onCommitFiberUnmount(Ge, n)
            } catch {}
            switch (n.tag) {
                case 26:
                    Yc || Bc(n, t), il(e, t, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
                    break;
                case 27:
                    Yc || Bc(n, t);
                    var r = nl,
                        i = rl;
                    Zd(n.type) && (nl = n.stateNode, rl = !1), il(e, t, n), pf(n.stateNode), nl = r, rl = i;
                    break;
                case 5:
                    Yc || Bc(n, t);
                case 6:
                    if (r = nl, i = rl, nl = null, il(e, t, n), nl = r, rl = i, nl !== null)
                        if (rl) try {
                            (nl.nodeType === 9 ? nl.body : nl.nodeName === `HTML` ? nl.ownerDocument.body : nl).removeChild(n.stateNode)
                        } catch (e) {
                            Uu(n, t, e)
                        } else try {
                            nl.removeChild(n.stateNode)
                        } catch (e) {
                            Uu(n, t, e)
                        }
                    break;
                case 18:
                    nl !== null && (rl ? (e = nl, Qd(e.nodeType === 9 ? e.body : e.nodeName === `HTML` ? e.ownerDocument.body : e, n.stateNode), Np(e)) : Qd(nl, n.stateNode));
                    break;
                case 4:
                    r = nl, i = rl, nl = n.stateNode.containerInfo, rl = !0, il(e, t, n), nl = r, rl = i;
                    break;
                case 0:
                case 11:
                case 14:
                case 15:
                    Ic(2, n, t), Yc || Ic(4, n, t), il(e, t, n);
                    break;
                case 1:
                    Yc || (Bc(n, t), r = n.stateNode, typeof r.componentWillUnmount == `function` && Rc(n, t, r)), il(e, t, n);
                    break;
                case 21:
                    il(e, t, n);
                    break;
                case 22:
                    Yc = (r = Yc) || n.memoizedState !== null, il(e, t, n), Yc = r;
                    break;
                default:
                    il(e, t, n)
            }
        }

        function ol(e, t) {
            if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
                e = e.dehydrated;
                try {
                    Np(e)
                } catch (e) {
                    Uu(t, t.return, e)
                }
            }
        }

        function sl(e, t) {
            if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null)))) try {
                Np(e)
            } catch (e) {
                Uu(t, t.return, e)
            }
        }

        function cl(e) {
            switch (e.tag) {
                case 31:
                case 13:
                case 19:
                    var t = e.stateNode;
                    return t === null && (t = e.stateNode = new Zc), t;
                case 22:
                    return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Zc), t;
                default:
                    throw Error(s(435, e.tag))
            }
        }

        function ll(e, t) {
            var n = cl(e);
            t.forEach(function(t) {
                if (!n.has(t)) {
                    n.add(t);
                    var r = Ju.bind(null, e, t);
                    t.then(r, r)
                }
            })
        }

        function ul(e, t) {
            var n = t.deletions;
            if (n !== null)
                for (var r = 0; r < n.length; r++) {
                    var i = n[r],
                        a = e,
                        o = t,
                        c = o;
                    a: for (; c !== null;) {
                        switch (c.tag) {
                            case 27:
                                if (Zd(c.type)) {
                                    nl = c.stateNode, rl = !1;
                                    break a
                                }
                                break;
                            case 5:
                                nl = c.stateNode, rl = !1;
                                break a;
                            case 3:
                            case 4:
                                nl = c.stateNode.containerInfo, rl = !0;
                                break a
                        }
                        c = c.return
                    }
                    if (nl === null) throw Error(s(160));
                    al(a, o, i), nl = null, rl = !1, a = i.alternate, a !== null && (a.return = null), i.return = null
                }
            if (t.subtreeFlags & 13886)
                for (t = t.child; t !== null;) fl(t, e), t = t.sibling
        }
        var dl = null;

        function fl(e, t) {
            var n = e.alternate,
                r = e.flags;
            switch (e.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                    ul(t, e), pl(e), r & 4 && (Ic(3, e, e.return), Fc(3, e), Ic(5, e, e.return));
                    break;
                case 1:
                    ul(t, e), pl(e), r & 512 && (Yc || n === null || Bc(n, n.return)), r & 64 && Jc && (e = e.updateQueue, e !== null && (r = e.callbacks, r !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? r : n.concat(r))));
                    break;
                case 26:
                    var i = dl;
                    if (ul(t, e), pl(e), r & 512 && (Yc || n === null || Bc(n, n.return)), r & 4) {
                        var a = n === null ? null : n.memoizedState;
                        if (r = e.memoizedState, n === null)
                            if (r === null)
                                if (e.stateNode === null) {
                                    a: {
                                        r = e.type,
                                        n = e.memoizedProps,
                                        i = i.ownerDocument || i;b: switch (r) {
                                            case `title`:
                                                a = i.getElementsByTagName(`title`)[0], (!a || a[ht] || a[N] || a.namespaceURI === `http://www.w3.org/2000/svg` || a.hasAttribute(`itemprop`)) && (a = i.createElement(r), i.head.insertBefore(a, i.querySelector(`head > title`))), Pd(a, r, n), a[N] = e, yt(a), r = a;
                                                break a;
                                            case `link`:
                                                var o = Vf(`link`, `href`, i).get(r + (n.href || ``));
                                                if (o) {
                                                    for (var c = 0; c < o.length; c++)
                                                        if (a = o[c], a.getAttribute(`href`) === (n.href == null || n.href === `` ? null : n.href) && a.getAttribute(`rel`) === (n.rel == null ? null : n.rel) && a.getAttribute(`title`) === (n.title == null ? null : n.title) && a.getAttribute(`crossorigin`) === (n.crossOrigin == null ? null : n.crossOrigin)) {
                                                            o.splice(c, 1);
                                                            break b
                                                        }
                                                }
                                                a = i.createElement(r), Pd(a, r, n), i.head.appendChild(a);
                                                break;
                                            case `meta`:
                                                if (o = Vf(`meta`, `content`, i).get(r + (n.content || ``))) {
                                                    for (c = 0; c < o.length; c++)
                                                        if (a = o[c], a.getAttribute(`content`) === (n.content == null ? null : `` + n.content) && a.getAttribute(`name`) === (n.name == null ? null : n.name) && a.getAttribute(`property`) === (n.property == null ? null : n.property) && a.getAttribute(`http-equiv`) === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute(`charset`) === (n.charSet == null ? null : n.charSet)) {
                                                            o.splice(c, 1);
                                                            break b
                                                        }
                                                }
                                                a = i.createElement(r), Pd(a, r, n), i.head.appendChild(a);
                                                break;
                                            default:
                                                throw Error(s(468, r))
                                        }
                                        a[N] = e,
                                        yt(a),
                                        r = a
                                    }
                                    e.stateNode = r
                                }
                        else Hf(i, e.type, e.stateNode);
                        else e.stateNode = If(i, r, e.memoizedProps);
                        else a === r ? r === null && e.stateNode !== null && Hc(e, e.memoizedProps, n.memoizedProps) : (a === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : a.count--, r === null ? Hf(i, e.type, e.stateNode) : If(i, r, e.memoizedProps))
                    }
                    break;
                case 27:
                    ul(t, e), pl(e), r & 512 && (Yc || n === null || Bc(n, n.return)), n !== null && r & 4 && Hc(e, e.memoizedProps, n.memoizedProps);
                    break;
                case 5:
                    if (ul(t, e), pl(e), r & 512 && (Yc || n === null || Bc(n, n.return)), e.flags & 32) {
                        i = e.stateNode;
                        try {
                            Ut(i, ``)
                        } catch (t) {
                            Uu(e, e.return, t)
                        }
                    }
                    r & 4 && e.stateNode != null && (i = e.memoizedProps, Hc(e, i, n === null ? i : n.memoizedProps)), r & 1024 && (Xc = !0);
                    break;
                case 6:
                    if (ul(t, e), pl(e), r & 4) {
                        if (e.stateNode === null) throw Error(s(162));
                        r = e.memoizedProps, n = e.stateNode;
                        try {
                            n.nodeValue = r
                        } catch (t) {
                            Uu(e, e.return, t)
                        }
                    }
                    break;
                case 3:
                    if (Bf = null, i = dl, dl = gf(t.containerInfo), ul(t, e), dl = i, pl(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
                        Np(t.containerInfo)
                    } catch (t) {
                        Uu(e, e.return, t)
                    }
                    Xc && (Xc = !1, ml(e));
                    break;
                case 4:
                    r = dl, dl = gf(e.stateNode.containerInfo), ul(t, e), pl(e), dl = r;
                    break;
                case 12:
                    ul(t, e), pl(e);
                    break;
                case 31:
                    ul(t, e), pl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ll(e, r)));
                    break;
                case 13:
                    ul(t, e), pl(e), e.child.flags & 8192 && e.memoizedState !== null != (n !== null && n.memoizedState !== null) && (Zl = Ie()), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ll(e, r)));
                    break;
                case 22:
                    i = e.memoizedState !== null;
                    var l = n !== null && n.memoizedState !== null,
                        u = Jc,
                        d = Yc;
                    if (Jc = u || i, Yc = d || l, ul(t, e), Yc = d, Jc = u, pl(e), r & 8192) a: for (t = e.stateNode, t._visibility = i ? t._visibility & -2 : t._visibility | 1, i && (n === null || l || Jc || Yc || gl(e)), n = null, t = e;;) {
                        if (t.tag === 5 || t.tag === 26) {
                            if (n === null) {
                                l = n = t;
                                try {
                                    if (a = l.stateNode, i) o = a.style, typeof o.setProperty == `function` ? o.setProperty(`display`, `none`, `important`) : o.display = `none`;
                                    else {
                                        c = l.stateNode;
                                        var f = l.memoizedProps.style,
                                            p = f != null && f.hasOwnProperty(`display`) ? f.display : null;
                                        c.style.display = p == null || typeof p == `boolean` ? `` : (`` + p).trim()
                                    }
                                } catch (e) {
                                    Uu(l, l.return, e)
                                }
                            }
                        } else if (t.tag === 6) {
                            if (n === null) {
                                l = t;
                                try {
                                    l.stateNode.nodeValue = i ? `` : l.memoizedProps
                                } catch (e) {
                                    Uu(l, l.return, e)
                                }
                            }
                        } else if (t.tag === 18) {
                            if (n === null) {
                                l = t;
                                try {
                                    var m = l.stateNode;
                                    i ? $d(m, !0) : $d(l.stateNode, !1)
                                } catch (e) {
                                    Uu(l, l.return, e)
                                }
                            }
                        } else if ((t.tag !== 22 && t.tag !== 23 || t.memoizedState === null || t === e) && t.child !== null) {
                            t.child.return = t, t = t.child;
                            continue
                        }
                        if (t === e) break a;
                        for (; t.sibling === null;) {
                            if (t.return === null || t.return === e) break a;
                            n === t && (n = null), t = t.return
                        }
                        n === t && (n = null), t.sibling.return = t.return, t = t.sibling
                    }
                    r & 4 && (r = e.updateQueue, r !== null && (n = r.retryQueue, n !== null && (r.retryQueue = null, ll(e, n))));
                    break;
                case 19:
                    ul(t, e), pl(e), r & 4 && (r = e.updateQueue, r !== null && (e.updateQueue = null, ll(e, r)));
                    break;
                case 30:
                    break;
                case 21:
                    break;
                default:
                    ul(t, e), pl(e)
            }
        }

        function pl(e) {
            var t = e.flags;
            if (t & 2) {
                try {
                    for (var n, r = e.return; r !== null;) {
                        if (Uc(r)) {
                            n = r;
                            break
                        }
                        r = r.return
                    }
                    if (n == null) throw Error(s(160));
                    switch (n.tag) {
                        case 27:
                            var i = n.stateNode;
                            Kc(e, Wc(e), i);
                            break;
                        case 5:
                            var a = n.stateNode;
                            n.flags & 32 && (Ut(a, ``), n.flags &= -33), Kc(e, Wc(e), a);
                            break;
                        case 3:
                        case 4:
                            var o = n.stateNode.containerInfo;
                            Gc(e, Wc(e), o);
                            break;
                        default:
                            throw Error(s(161))
                    }
                } catch (t) {
                    Uu(e, e.return, t)
                }
                e.flags &= -3
            }
            t & 4096 && (e.flags &= -4097)
        }

        function ml(e) {
            if (e.subtreeFlags & 1024)
                for (e = e.child; e !== null;) {
                    var t = e;
                    ml(t), t.tag === 5 && t.flags & 1024 && t.stateNode.reset(), e = e.sibling
                }
        }

        function hl(e, t) {
            if (t.subtreeFlags & 8772)
                for (t = t.child; t !== null;) el(e, t.alternate, t), t = t.sibling
        }

        function gl(e) {
            for (e = e.child; e !== null;) {
                var t = e;
                switch (t.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                        Ic(4, t, t.return), gl(t);
                        break;
                    case 1:
                        Bc(t, t.return);
                        var n = t.stateNode;
                        typeof n.componentWillUnmount == `function` && Rc(t, t.return, n), gl(t);
                        break;
                    case 27:
                        pf(t.stateNode);
                    case 26:
                    case 5:
                        Bc(t, t.return), gl(t);
                        break;
                    case 22:
                        t.memoizedState === null && gl(t);
                        break;
                    case 30:
                        gl(t);
                        break;
                    default:
                        gl(t)
                }
                e = e.sibling
            }
        }

        function _l(e, t, n) {
            for (n &&= (t.subtreeFlags & 8772) != 0, t = t.child; t !== null;) {
                var r = t.alternate,
                    i = e,
                    a = t,
                    o = a.flags;
                switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                        _l(i, a, n), Fc(4, a);
                        break;
                    case 1:
                        if (_l(i, a, n), r = a, i = r.stateNode, typeof i.componentDidMount == `function`) try {
                            i.componentDidMount()
                        } catch (e) {
                            Uu(r, r.return, e)
                        }
                        if (r = a, i = r.updateQueue, i !== null) {
                            var s = r.stateNode;
                            try {
                                var c = i.shared.hiddenCallbacks;
                                if (c !== null)
                                    for (i.shared.hiddenCallbacks = null, i = 0; i < c.length; i++) Ba(c[i], s)
                            } catch (e) {
                                Uu(r, r.return, e)
                            }
                        }
                        n && o & 64 && Lc(a), zc(a, a.return);
                        break;
                    case 27:
                        qc(a);
                    case 26:
                    case 5:
                        _l(i, a, n), n && r === null && o & 4 && Vc(a), zc(a, a.return);
                        break;
                    case 12:
                        _l(i, a, n);
                        break;
                    case 31:
                        _l(i, a, n), n && o & 4 && ol(i, a);
                        break;
                    case 13:
                        _l(i, a, n), n && o & 4 && sl(i, a);
                        break;
                    case 22:
                        a.memoizedState === null && _l(i, a, n), zc(a, a.return);
                        break;
                    case 30:
                        break;
                    default:
                        _l(i, a, n)
                }
                t = t.sibling
            }
        }

        function vl(e, t) {
            var n = null;
            e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && ea(n))
        }

        function yl(e, t) {
            e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ea(e))
        }

        function bl(e, t, n, r) {
            if (t.subtreeFlags & 10256)
                for (t = t.child; t !== null;) xl(e, t, n, r), t = t.sibling
        }

        function xl(e, t, n, r) {
            var i = t.flags;
            switch (t.tag) {
                case 0:
                case 11:
                case 15:
                    bl(e, t, n, r), i & 2048 && Fc(9, t);
                    break;
                case 1:
                    bl(e, t, n, r);
                    break;
                case 3:
                    bl(e, t, n, r), i & 2048 && (e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ea(e)));
                    break;
                case 12:
                    if (i & 2048) {
                        bl(e, t, n, r), e = t.stateNode;
                        try {
                            var a = t.memoizedProps,
                                o = a.id,
                                s = a.onPostCommit;
                            typeof s == `function` && s(o, t.alternate === null ? `mount` : `update`, e.passiveEffectDuration, -0)
                        } catch (e) {
                            Uu(t, t.return, e)
                        }
                    } else bl(e, t, n, r);
                    break;
                case 31:
                    bl(e, t, n, r);
                    break;
                case 13:
                    bl(e, t, n, r);
                    break;
                case 23:
                    break;
                case 22:
                    a = t.stateNode, o = t.alternate, t.memoizedState === null ? a._visibility & 2 ? bl(e, t, n, r) : (a._visibility |= 2, Sl(e, t, n, r, (t.subtreeFlags & 10256) != 0 || !1)) : a._visibility & 2 ? bl(e, t, n, r) : Cl(e, t), i & 2048 && vl(o, t);
                    break;
                case 24:
                    bl(e, t, n, r), i & 2048 && yl(t.alternate, t);
                    break;
                default:
                    bl(e, t, n, r)
            }
        }

        function Sl(e, t, n, r, i) {
            for (i &&= (t.subtreeFlags & 10256) != 0 || !1, t = t.child; t !== null;) {
                var a = e,
                    o = t,
                    s = n,
                    c = r,
                    l = o.flags;
                switch (o.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Sl(a, o, s, c, i), Fc(8, o);
                        break;
                    case 23:
                        break;
                    case 22:
                        var u = o.stateNode;
                        o.memoizedState === null ? (u._visibility |= 2, Sl(a, o, s, c, i)) : u._visibility & 2 ? Sl(a, o, s, c, i) : Cl(a, o), i && l & 2048 && vl(o.alternate, o);
                        break;
                    case 24:
                        Sl(a, o, s, c, i), i && l & 2048 && yl(o.alternate, o);
                        break;
                    default:
                        Sl(a, o, s, c, i)
                }
                t = t.sibling
            }
        }

        function Cl(e, t) {
            if (t.subtreeFlags & 10256)
                for (t = t.child; t !== null;) {
                    var n = e,
                        r = t,
                        i = r.flags;
                    switch (r.tag) {
                        case 22:
                            Cl(n, r), i & 2048 && vl(r.alternate, r);
                            break;
                        case 24:
                            Cl(n, r), i & 2048 && yl(r.alternate, r);
                            break;
                        default:
                            Cl(n, r)
                    }
                    t = t.sibling
                }
        }
        var wl = 8192;

        function Tl(e, t, n) {
            if (e.subtreeFlags & wl)
                for (e = e.child; e !== null;) El(e, t, n), e = e.sibling
        }

        function El(e, t, n) {
            switch (e.tag) {
                case 26:
                    Tl(e, t, n), e.flags & wl && e.memoizedState !== null && Gf(n, dl, e.memoizedState, e.memoizedProps);
                    break;
                case 5:
                    Tl(e, t, n);
                    break;
                case 3:
                case 4:
                    var r = dl;
                    dl = gf(e.stateNode.containerInfo), Tl(e, t, n), dl = r;
                    break;
                case 22:
                    e.memoizedState === null && (r = e.alternate, r !== null && r.memoizedState !== null ? (r = wl, wl = 16777216, Tl(e, t, n), wl = r) : Tl(e, t, n));
                    break;
                default:
                    Tl(e, t, n)
            }
        }

        function Dl(e) {
            var t = e.alternate;
            if (t !== null && (e = t.child, e !== null)) {
                t.child = null;
                do t = e.sibling, e.sibling = null, e = t; while (e !== null)
            }
        }

        function Ol(e) {
            var t = e.deletions;
            if (e.flags & 16) {
                if (t !== null)
                    for (var n = 0; n < t.length; n++) {
                        var r = t[n];
                        Qc = r, jl(r, e)
                    }
                Dl(e)
            }
            if (e.subtreeFlags & 10256)
                for (e = e.child; e !== null;) kl(e), e = e.sibling
        }

        function kl(e) {
            switch (e.tag) {
                case 0:
                case 11:
                case 15:
                    Ol(e), e.flags & 2048 && Ic(9, e, e.return);
                    break;
                case 3:
                    Ol(e);
                    break;
                case 12:
                    Ol(e);
                    break;
                case 22:
                    var t = e.stateNode;
                    e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Al(e)) : Ol(e);
                    break;
                default:
                    Ol(e)
            }
        }

        function Al(e) {
            var t = e.deletions;
            if (e.flags & 16) {
                if (t !== null)
                    for (var n = 0; n < t.length; n++) {
                        var r = t[n];
                        Qc = r, jl(r, e)
                    }
                Dl(e)
            }
            for (e = e.child; e !== null;) {
                switch (t = e, t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Ic(8, t, t.return), Al(t);
                        break;
                    case 22:
                        n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Al(t));
                        break;
                    default:
                        Al(t)
                }
                e = e.sibling
            }
        }

        function jl(e, t) {
            for (; Qc !== null;) {
                var n = Qc;
                switch (n.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Ic(8, n, t);
                        break;
                    case 23:
                    case 22:
                        if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
                            var r = n.memoizedState.cachePool.pool;
                            r != null && r.refCount++
                        }
                        break;
                    case 24:
                        ea(n.memoizedState.cache)
                }
                if (r = n.child, r !== null) r.return = n, Qc = r;
                else a: for (n = e; Qc !== null;) {
                    r = Qc;
                    var i = r.sibling,
                        a = r.return;
                    if (tl(r), r === n) {
                        Qc = null;
                        break a
                    }
                    if (i !== null) {
                        i.return = a, Qc = i;
                        break a
                    }
                    Qc = a
                }
            }
        }
        var Ml = {
                getCacheForType: function(e) {
                    var t = Ki(Qi),
                        n = t.data.get(e);
                    return n === void 0 && (n = e(), t.data.set(e, n)), n
                },
                cacheSignal: function() {
                    return Ki(Qi).controller.signal
                }
            },
            Nl = typeof WeakMap == `function` ? WeakMap : Map,
            Pl = 0,
            Fl = null,
            Z = null,
            Q = 0,
            Il = 0,
            Ll = null,
            Rl = !1,
            zl = !1,
            Bl = !1,
            Vl = 0,
            Hl = 0,
            Ul = 0,
            Wl = 0,
            Gl = 0,
            Kl = 0,
            ql = 0,
            Jl = null,
            Yl = null,
            Xl = !1,
            Zl = 0,
            Ql = 0,
            $l = 1 / 0,
            eu = null,
            tu = null,
            nu = 0,
            ru = null,
            iu = null,
            au = 0,
            ou = 0,
            su = null,
            cu = null,
            lu = 0,
            uu = null;

        function du() {
            return Pl & 2 && Q !== 0 ? Q & -Q : T.T === null ? A() : ud()
        }

        function fu() {
            if (Kl === 0)
                if (!(Q & 536870912) || J) {
                    var e = Ze;
                    Ze <<= 1, !(Ze & 3932160) && (Ze = 262144), Kl = e
                } else Kl = 536870912;
            return e = qa.current, e !== null && (e.flags |= 32), Kl
        }

        function pu(e, t, n) {
            (e === Fl && (Il === 2 || Il === 9) || e.cancelPendingCommit !== null) && (bu(e, 0), _u(e, Q, Kl, !1)), at(e, n), (!(Pl & 2) || e !== Fl) && (e === Fl && (!(Pl & 2) && (Wl |= n), Hl === 4 && _u(e, Q, Kl, !1)), nd(e))
        }

        function mu(e, t, n) {
            if (Pl & 6) throw Error(s(327));
            var r = !n && (t & 127) == 0 && (t & e.expiredLanes) === 0 || tt(e, t),
                i = r ? Ou(e, t) : Eu(e, t, !0),
                a = r;
            do {
                if (i === 0) {
                    zl && !r && _u(e, t, 0, !1);
                    break
                } else {
                    if (n = e.current.alternate, a && !gu(n)) {
                        i = Eu(e, t, !1), a = !1;
                        continue
                    }
                    if (i === 2) {
                        if (a = t, e.errorRecoveryDisabledLanes & a) var o = 0;
                        else o = e.pendingLanes & -536870913, o = o === 0 ? o & 536870912 ? 536870912 : 0 : o;
                        if (o !== 0) {
                            t = o;
                            a: {
                                var c = e;i = Jl;
                                var l = c.current.memoizedState.isDehydrated;
                                if (l && (bu(c, o).flags |= 256), o = Eu(c, o, !1), o !== 2) {
                                    if (Bl && !l) {
                                        c.errorRecoveryDisabledLanes |= a, Wl |= a, i = 4;
                                        break a
                                    }
                                    a = Yl, Yl = i, a !== null && (Yl === null ? Yl = a : Yl.push.apply(Yl, a))
                                }
                                i = o
                            }
                            if (a = !1, i !== 2) continue
                        }
                    }
                    if (i === 1) {
                        bu(e, 0), _u(e, t, 0, !0);
                        break
                    }
                    a: {
                        switch (r = e, a = i, a) {
                            case 0:
                            case 1:
                                throw Error(s(345));
                            case 4:
                                if ((t & 4194048) !== t) break;
                            case 6:
                                _u(r, t, Kl, !Rl);
                                break a;
                            case 2:
                                Yl = null;
                                break;
                            case 3:
                            case 5:
                                break;
                            default:
                                throw Error(s(329))
                        }
                        if ((t & 62914560) === t && (i = Zl + 300 - Ie(), 10 < i)) {
                            if (_u(r, t, Kl, !Rl), et(r, 0, !0) !== 0) break a;
                            au = t, r.timeoutHandle = Kd(hu.bind(null, r, n, Yl, eu, Xl, t, Kl, Wl, ql, Rl, a, `Throttled`, -0, 0), i);
                            break a
                        }
                        hu(r, n, Yl, eu, Xl, t, Kl, Wl, ql, Rl, a, null, -0, 0)
                    }
                }
                break
            } while (1);
            nd(e)
        }

        function hu(e, t, n, r, i, a, o, s, c, l, u, d, f, p) {
            if (e.timeoutHandle = -1, d = t.subtreeFlags, d & 8192 || (d & 16785408) == 16785408) {
                d = {
                    stylesheets: null,
                    count: 0,
                    imgCount: 0,
                    imgBytes: 0,
                    suspenseyImages: [],
                    waitingForImages: !0,
                    waitingForViewTransition: !1,
                    unsuspend: Zt
                }, El(t, a, d);
                var m = (a & 62914560) === a ? Zl - Ie() : (a & 4194048) === a ? Ql - Ie() : 0;
                if (m = qf(d, m), m !== null) {
                    au = a, e.cancelPendingCommit = m(Fu.bind(null, e, t, a, n, r, i, o, s, c, u, d, null, f, p)), _u(e, a, o, !l);
                    return
                }
            }
            Fu(e, t, a, n, r, i, o, s, c)
        }

        function gu(e) {
            for (var t = e;;) {
                var n = t.tag;
                if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
                    for (var r = 0; r < n.length; r++) {
                        var i = n[r],
                            a = i.getSnapshot;
                        i = i.value;
                        try {
                            if (!mr(a(), i)) return !1
                        } catch {
                            return !1
                        }
                    }
                if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
                else {
                    if (t === e) break;
                    for (; t.sibling === null;) {
                        if (t.return === null || t.return === e) return !0;
                        t = t.return
                    }
                    t.sibling.return = t.return, t = t.sibling
                }
            }
            return !0
        }

        function _u(e, t, n, r) {
            t &= ~Gl, t &= ~Wl, e.suspendedLanes |= t, e.pingedLanes &= ~t, r && (e.warmLanes |= t), r = e.expirationTimes;
            for (var i = t; 0 < i;) {
                var a = 31 - O(i),
                    o = 1 << a;
                r[a] = -1, i &= ~o
            }
            n !== 0 && st(e, n, t)
        }

        function vu() {
            return Pl & 6 ? !0 : (rd(0, !1), !1)
        }

        function yu() {
            if (Z !== null) {
                if (Il === 0) var e = Z.return;
                else e = Z, Ri = Li = null, xo(e), Ca = null, wa = 0, e = Z;
                for (; e !== null;) Pc(e.alternate, e), e = e.return;
                Z = null
            }
        }

        function bu(e, t) {
            var n = e.timeoutHandle;
            n !== -1 && (e.timeoutHandle = -1, qd(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), au = 0, yu(), Fl = e, Z = n = ti(e.current, null), Q = t, Il = 0, Ll = null, Rl = !1, zl = tt(e, t), Bl = !1, ql = Kl = Gl = Wl = Ul = Hl = 0, Yl = Jl = null, Xl = !1, t & 8 && (t |= t & 32);
            var r = e.entangledLanes;
            if (r !== 0)
                for (e = e.entanglements, r &= t; 0 < r;) {
                    var i = 31 - O(r),
                        a = 1 << i;
                    t |= e[i], r &= ~a
                }
            return Vl = t, Kr(), n
        }

        function xu(e, t) {
            X = null, T.H = js, t === pa || t === ha ? (t = xa(), Il = 3) : t === ma ? (t = xa(), Il = 4) : Il = t === Ys ? 8 : typeof t == `object` && t && typeof t.then == `function` ? 6 : 1, Ll = t, Z === null && (Hl = 1, Us(e, li(t, e.current)))
        }

        function Su() {
            var e = qa.current;
            return e === null ? !0 : (Q & 4194048) === Q ? Ja === null : (Q & 62914560) === Q || Q & 536870912 ? e === Ja : !1
        }

        function Cu() {
            var e = T.H;
            return T.H = js, e === null ? js : e
        }

        function wu() {
            var e = T.A;
            return T.A = Ml, e
        }

        function Tu() {
            Hl = 4, Rl || (Q & 4194048) !== Q && qa.current !== null || (zl = !0), !(Ul & 134217727) && !(Wl & 134217727) || Fl === null || _u(Fl, Q, Kl, !1)
        }

        function Eu(e, t, n) {
            var r = Pl;
            Pl |= 2;
            var i = Cu(),
                a = wu();
            (Fl !== e || Q !== t) && (eu = null, bu(e, t)), t = !1;
            var o = Hl;
            a: do try {
                    if (Il !== 0 && Z !== null) {
                        var s = Z,
                            c = Ll;
                        switch (Il) {
                            case 8:
                                yu(), o = 6;
                                break a;
                            case 3:
                            case 2:
                            case 9:
                            case 6:
                                qa.current === null && (t = !0);
                                var l = Il;
                                if (Il = 0, Ll = null, Mu(e, s, c, l), n && zl) {
                                    o = 0;
                                    break a
                                }
                                break;
                            default:
                                l = Il, Il = 0, Ll = null, Mu(e, s, c, l)
                        }
                    }
                    Du(), o = Hl;
                    break
                } catch (t) {
                    xu(e, t)
                }
                while (1);
                return t && e.shellSuspendCounter++, Ri = Li = null, Pl = r, T.H = i, T.A = a, Z === null && (Fl = null, Q = 0, Kr()), o
        }

        function Du() {
            for (; Z !== null;) Au(Z)
        }

        function Ou(e, t) {
            var n = Pl;
            Pl |= 2;
            var r = Cu(),
                i = wu();
            Fl !== e || Q !== t ? (eu = null, $l = Ie() + 500, bu(e, t)) : zl = tt(e, t);
            a: do try {
                    if (Il !== 0 && Z !== null) {
                        t = Z;
                        var a = Ll;
                        b: switch (Il) {
                            case 1:
                                Il = 0, Ll = null, Mu(e, t, a, 1);
                                break;
                            case 2:
                            case 9:
                                if (_a(a)) {
                                    Il = 0, Ll = null, ju(t);
                                    break
                                }
                                t = function() {
                                    Il !== 2 && Il !== 9 || Fl !== e || (Il = 7), nd(e)
                                }, a.then(t, t);
                                break a;
                            case 3:
                                Il = 7;
                                break a;
                            case 4:
                                Il = 5;
                                break a;
                            case 7:
                                _a(a) ? (Il = 0, Ll = null, ju(t)) : (Il = 0, Ll = null, Mu(e, t, a, 7));
                                break;
                            case 5:
                                var o = null;
                                switch (Z.tag) {
                                    case 26:
                                        o = Z.memoizedState;
                                    case 5:
                                    case 27:
                                        var c = Z;
                                        if (o ? Wf(o) : c.stateNode.complete) {
                                            Il = 0, Ll = null;
                                            var l = c.sibling;
                                            if (l !== null) Z = l;
                                            else {
                                                var u = c.return;
                                                u === null ? Z = null : (Z = u, Nu(u))
                                            }
                                            break b
                                        }
                                }
                                Il = 0, Ll = null, Mu(e, t, a, 5);
                                break;
                            case 6:
                                Il = 0, Ll = null, Mu(e, t, a, 6);
                                break;
                            case 8:
                                yu(), Hl = 6;
                                break a;
                            default:
                                throw Error(s(462))
                        }
                    }
                    ku();
                    break
                } catch (t) {
                    xu(e, t)
                }
                while (1);
                return Ri = Li = null, T.H = r, T.A = i, Pl = n, Z === null ? (Fl = null, Q = 0, Kr(), Hl) : 0
        }

        function ku() {
            for (; Z !== null && !Pe();) Au(Z)
        }

        function Au(e) {
            var t = Tc(e.alternate, e, Vl);
            e.memoizedProps = e.pendingProps, t === null ? Nu(e) : Z = t
        }

        function ju(e) {
            var t = e,
                n = t.alternate;
            switch (t.tag) {
                case 15:
                case 0:
                    t = lc(n, t, t.pendingProps, t.type, void 0, Q);
                    break;
                case 11:
                    t = lc(n, t, t.pendingProps, t.type.render, t.ref, Q);
                    break;
                case 5:
                    xo(t);
                default:
                    Pc(n, t), t = Z = ni(t, Vl), t = Tc(n, t, Vl)
            }
            e.memoizedProps = e.pendingProps, t === null ? Nu(e) : Z = t
        }

        function Mu(e, t, n, r) {
            Ri = Li = null, xo(t), Ca = null, wa = 0;
            var i = t.return;
            try {
                if (Js(e, i, t, n, Q)) {
                    Hl = 1, Us(e, li(n, e.current)), Z = null;
                    return
                }
            } catch (t) {
                if (i !== null) throw Z = i, t;
                Hl = 1, Us(e, li(n, e.current)), Z = null;
                return
            }
            t.flags & 32768 ? (J || r === 1 ? e = !0 : zl || Q & 536870912 ? e = !1 : (Rl = e = !0, (r === 2 || r === 9 || r === 3 || r === 6) && (r = qa.current, r !== null && r.tag === 13 && (r.flags |= 16384))), Pu(t, e)) : Nu(t)
        }

        function Nu(e) {
            var t = e;
            do {
                if (t.flags & 32768) {
                    Pu(t, Rl);
                    return
                }
                e = t.return;
                var n = Mc(t.alternate, t, Vl);
                if (n !== null) {
                    Z = n;
                    return
                }
                if (t = t.sibling, t !== null) {
                    Z = t;
                    return
                }
                Z = t = e
            } while (t !== null);
            Hl === 0 && (Hl = 5)
        }

        function Pu(e, t) {
            do {
                var n = Nc(e.alternate, e);
                if (n !== null) {
                    n.flags &= 32767, Z = n;
                    return
                }
                if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
                    Z = e;
                    return
                }
                Z = e = n
            } while (e !== null);
            Hl = 6, Z = null
        }

        function Fu(e, t, n, r, i, a, o, c, l) {
            e.cancelPendingCommit = null;
            do Bu(); while (nu !== 0);
            if (Pl & 6) throw Error(s(327));
            if (t !== null) {
                if (t === e.current) throw Error(s(177));
                if (a = t.lanes | t.childLanes, a |= Gr, ot(e, n, a, o, c, l), e === Fl && (Z = Fl = null, Q = 0), iu = t, ru = e, au = n, ou = a, su = i, cu = r, t.subtreeFlags & 10256 || t.flags & 10256 ? (e.callbackNode = null, e.callbackPriority = 0, Yu(Be, function() {
                        return Vu(), null
                    })) : (e.callbackNode = null, e.callbackPriority = 0), r = (t.flags & 13878) != 0, t.subtreeFlags & 13878 || r) {
                    r = T.T, T.T = null, i = E.p, E.p = 2, o = Pl, Pl |= 4;
                    try {
                        $c(e, t, n)
                    } finally {
                        Pl = o, E.p = i, T.T = r
                    }
                }
                nu = 1, Iu(), Lu(), Ru()
            }
        }

        function Iu() {
            if (nu === 1) {
                nu = 0;
                var e = ru,
                    t = iu,
                    n = (t.flags & 13878) != 0;
                if (t.subtreeFlags & 13878 || n) {
                    n = T.T, T.T = null;
                    var r = E.p;
                    E.p = 2;
                    var i = Pl;
                    Pl |= 4;
                    try {
                        fl(t, e);
                        var a = zd,
                            o = yr(e.containerInfo),
                            s = a.focusedElem,
                            c = a.selectionRange;
                        if (o !== s && s && s.ownerDocument && vr(s.ownerDocument.documentElement, s)) {
                            if (c !== null && br(s)) {
                                var l = c.start,
                                    u = c.end;
                                if (u === void 0 && (u = l), `selectionStart` in s) s.selectionStart = l, s.selectionEnd = Math.min(u, s.value.length);
                                else {
                                    var d = s.ownerDocument || document,
                                        f = d && d.defaultView || window;
                                    if (f.getSelection) {
                                        var p = f.getSelection(),
                                            m = s.textContent.length,
                                            h = Math.min(c.start, m),
                                            g = c.end === void 0 ? h : Math.min(c.end, m);
                                        !p.extend && h > g && (o = g, g = h, h = o);
                                        var _ = _r(s, h),
                                            v = _r(s, g);
                                        if (_ && v && (p.rangeCount !== 1 || p.anchorNode !== _.node || p.anchorOffset !== _.offset || p.focusNode !== v.node || p.focusOffset !== v.offset)) {
                                            var y = d.createRange();
                                            y.setStart(_.node, _.offset), p.removeAllRanges(), h > g ? (p.addRange(y), p.extend(v.node, v.offset)) : (y.setEnd(v.node, v.offset), p.addRange(y))
                                        }
                                    }
                                }
                            }
                            for (d = [], p = s; p = p.parentNode;) p.nodeType === 1 && d.push({
                                element: p,
                                left: p.scrollLeft,
                                top: p.scrollTop
                            });
                            for (typeof s.focus == `function` && s.focus(), s = 0; s < d.length; s++) {
                                var b = d[s];
                                b.element.scrollLeft = b.left, b.element.scrollTop = b.top
                            }
                        }
                        sp = !!Rd, zd = Rd = null
                    } finally {
                        Pl = i, E.p = r, T.T = n
                    }
                }
                e.current = t, nu = 2
            }
        }

        function Lu() {
            if (nu === 2) {
                nu = 0;
                var e = ru,
                    t = iu,
                    n = (t.flags & 8772) != 0;
                if (t.subtreeFlags & 8772 || n) {
                    n = T.T, T.T = null;
                    var r = E.p;
                    E.p = 2;
                    var i = Pl;
                    Pl |= 4;
                    try {
                        el(e, t.alternate, t)
                    } finally {
                        Pl = i, E.p = r, T.T = n
                    }
                }
                nu = 3
            }
        }

        function Ru() {
            if (nu === 4 || nu === 3) {
                nu = 0, Fe();
                var e = ru,
                    t = iu,
                    n = au,
                    r = cu;
                t.subtreeFlags & 10256 || t.flags & 10256 ? nu = 5 : (nu = 0, iu = ru = null, zu(e, e.pendingLanes));
                var i = e.pendingLanes;
                if (i === 0 && (tu = null), dt(n), t = t.stateNode, Ke && typeof Ke.onCommitFiberRoot == `function`) try {
                    Ke.onCommitFiberRoot(Ge, t, void 0, (t.current.flags & 128) == 128)
                } catch {}
                if (r !== null) {
                    t = T.T, i = E.p, E.p = 2, T.T = null;
                    try {
                        for (var a = e.onRecoverableError, o = 0; o < r.length; o++) {
                            var s = r[o];
                            a(s.value, {
                                componentStack: s.stack
                            })
                        }
                    } finally {
                        T.T = t, E.p = i
                    }
                }
                au & 3 && Bu(), nd(e), i = e.pendingLanes, n & 261930 && i & 42 ? e === uu ? lu++ : (lu = 0, uu = e) : lu = 0, rd(0, !1)
            }
        }

        function zu(e, t) {
            (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ea(t)))
        }

        function Bu() {
            return Iu(), Lu(), Ru(), Vu()
        }

        function Vu() {
            if (nu !== 5) return !1;
            var e = ru,
                t = ou;
            ou = 0;
            var n = dt(au),
                r = T.T,
                i = E.p;
            try {
                E.p = 32 > n ? 32 : n, T.T = null, n = su, su = null;
                var a = ru,
                    o = au;
                if (nu = 0, iu = ru = null, au = 0, Pl & 6) throw Error(s(331));
                var c = Pl;
                if (Pl |= 4, kl(a.current), xl(a, a.current, o, n), Pl = c, rd(0, !1), Ke && typeof Ke.onPostCommitFiberRoot == `function`) try {
                    Ke.onPostCommitFiberRoot(Ge, a)
                } catch {}
                return !0
            } finally {
                E.p = i, T.T = r, zu(e, t)
            }
        }

        function Hu(e, t, n) {
            t = li(n, t), t = Gs(e.stateNode, t, 2), e = Pa(e, t, 2), e !== null && (at(e, 2), nd(e))
        }

        function Uu(e, t, n) {
            if (e.tag === 3) Hu(e, e, n);
            else
                for (; t !== null;) {
                    if (t.tag === 3) {
                        Hu(t, e, n);
                        break
                    } else if (t.tag === 1) {
                        var r = t.stateNode;
                        if (typeof t.type.getDerivedStateFromError == `function` || typeof r.componentDidCatch == `function` && (tu === null || !tu.has(r))) {
                            e = li(n, e), n = Ks(2), r = Pa(t, n, 2), r !== null && (qs(n, r, t, e), at(r, 2), nd(r));
                            break
                        }
                    }
                    t = t.return
                }
        }

        function Wu(e, t, n) {
            var r = e.pingCache;
            if (r === null) {
                r = e.pingCache = new Nl;
                var i = new Set;
                r.set(t, i)
            } else i = r.get(t), i === void 0 && (i = new Set, r.set(t, i));
            i.has(n) || (Bl = !0, i.add(n), e = Gu.bind(null, e, t, n), t.then(e, e))
        }

        function Gu(e, t, n) {
            var r = e.pingCache;
            r !== null && r.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, Fl === e && (Q & n) === n && (Hl === 4 || Hl === 3 && (Q & 62914560) === Q && 300 > Ie() - Zl ? !(Pl & 2) && bu(e, 0) : Gl |= n, ql === Q && (ql = 0)), nd(e)
        }

        function Ku(e, t) {
            t === 0 && (t = rt()), e = Yr(e, t), e !== null && (at(e, t), nd(e))
        }

        function qu(e) {
            var t = e.memoizedState,
                n = 0;
            t !== null && (n = t.retryLane), Ku(e, n)
        }

        function Ju(e, t) {
            var n = 0;
            switch (e.tag) {
                case 31:
                case 13:
                    var r = e.stateNode,
                        i = e.memoizedState;
                    i !== null && (n = i.retryLane);
                    break;
                case 19:
                    r = e.stateNode;
                    break;
                case 22:
                    r = e.stateNode._retryCache;
                    break;
                default:
                    throw Error(s(314))
            }
            r !== null && r.delete(t), Ku(e, n)
        }

        function Yu(e, t) {
            return Me(e, t)
        }
        var Xu = null,
            Zu = null,
            Qu = !1,
            $u = !1,
            ed = !1,
            td = 0;

        function nd(e) {
            e !== Zu && e.next === null && (Zu === null ? Xu = Zu = e : Zu = Zu.next = e), $u = !0, Qu || (Qu = !0, ld())
        }

        function rd(e, t) {
            if (!ed && $u) {
                ed = !0;
                do
                    for (var n = !1, r = Xu; r !== null;) {
                        if (!t)
                            if (e !== 0) {
                                var i = r.pendingLanes;
                                if (i === 0) var a = 0;
                                else {
                                    var o = r.suspendedLanes,
                                        s = r.pingedLanes;
                                    a = (1 << 31 - O(42 | e) + 1) - 1, a &= i & ~(o & ~s), a = a & 201326741 ? a & 201326741 | 1 : a ? a | 2 : 0
                                }
                                a !== 0 && (n = !0, cd(r, a))
                            } else a = Q, a = et(r, r === Fl ? a : 0, r.cancelPendingCommit !== null || r.timeoutHandle !== -1), !(a & 3) || tt(r, a) || (n = !0, cd(r, a));
                        r = r.next
                    }
                while (n);
                ed = !1
            }
        }

        function id() {
            ad()
        }

        function ad() {
            $u = Qu = !1;
            var e = 0;
            td !== 0 && Gd() && (e = td);
            for (var t = Ie(), n = null, r = Xu; r !== null;) {
                var i = r.next,
                    a = od(r, t);
                a === 0 ? (r.next = null, n === null ? Xu = i : n.next = i, i === null && (Zu = n)) : (n = r, (e !== 0 || a & 3) && ($u = !0)), r = i
            }
            nu !== 0 && nu !== 5 || rd(e, !1), td !== 0 && (td = 0)
        }

        function od(e, t) {
            for (var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes & -62914561; 0 < a;) {
                var o = 31 - O(a),
                    s = 1 << o,
                    c = i[o];
                c === -1 ? ((s & n) === 0 || (s & r) !== 0) && (i[o] = nt(s, t)) : c <= t && (e.expiredLanes |= s), a &= ~s
            }
            if (t = Fl, n = Q, n = et(e, e === t ? n : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r = e.callbackNode, n === 0 || e === t && (Il === 2 || Il === 9) || e.cancelPendingCommit !== null) return r !== null && r !== null && Ne(r), e.callbackNode = null, e.callbackPriority = 0;
            if (!(n & 3) || tt(e, n)) {
                if (t = n & -n, t === e.callbackPriority) return t;
                switch (r !== null && Ne(r), dt(n)) {
                    case 2:
                    case 8:
                        n = ze;
                        break;
                    case 32:
                        n = Be;
                        break;
                    case 268435456:
                        n = He;
                        break;
                    default:
                        n = Be
                }
                return r = sd.bind(null, e), n = Me(n, r), e.callbackPriority = t, e.callbackNode = n, t
            }
            return r !== null && r !== null && Ne(r), e.callbackPriority = 2, e.callbackNode = null, 2
        }

        function sd(e, t) {
            if (nu !== 0 && nu !== 5) return e.callbackNode = null, e.callbackPriority = 0, null;
            var n = e.callbackNode;
            if (Bu() && e.callbackNode !== n) return null;
            var r = Q;
            return r = et(e, e === Fl ? r : 0, e.cancelPendingCommit !== null || e.timeoutHandle !== -1), r === 0 ? null : (mu(e, r, t), od(e, Ie()), e.callbackNode != null && e.callbackNode === n ? sd.bind(null, e) : null)
        }

        function cd(e, t) {
            if (Bu()) return null;
            mu(e, t, !0)
        }

        function ld() {
            Yd(function() {
                Pl & 6 ? Me(Re, id) : ad()
            })
        }

        function ud() {
            if (td === 0) {
                var e = ra;
                e === 0 && (e = Xe, Xe <<= 1, !(Xe & 261888) && (Xe = 256)), td = e
            }
            return td
        }

        function dd(e) {
            return e == null || typeof e == `symbol` || typeof e == `boolean` ? null : typeof e == `function` ? e : Xt(`` + e)
        }

        function fd(e, t) {
            var n = t.ownerDocument.createElement(`input`);
            return n.name = t.name, n.value = t.value, e.id && n.setAttribute(`form`, e.id), t.parentNode.insertBefore(n, t), e = new FormData(e), n.parentNode.removeChild(n), e
        }

        function pd(e, t, n, r, i) {
            if (t === `submit` && n && n.stateNode === i) {
                var a = dd((i[P] || null).action),
                    o = r.submitter;
                o && (t = (t = o[P] || null) ? dd(t.formAction) : o.getAttribute(`formAction`), t !== null && (a = t, o = null));
                var s = new gn(`action`, `action`, null, r, i);
                e.push({
                    event: s,
                    listeners: [{
                        instance: null,
                        listener: function() {
                            if (r.defaultPrevented) {
                                if (td !== 0) {
                                    var e = o ? fd(i, o) : new FormData(i);
                                    _s(n, {
                                        pending: !0,
                                        data: e,
                                        method: i.method,
                                        action: a
                                    }, null, e)
                                }
                            } else typeof a == `function` && (s.preventDefault(), e = o ? fd(i, o) : new FormData(i), _s(n, {
                                pending: !0,
                                data: e,
                                method: i.method,
                                action: a
                            }, a, e))
                        },
                        currentTarget: i
                    }]
                })
            }
        }
        for (var md = 0; md < Br.length; md++) {
            var hd = Br[md];
            Vr(hd.toLowerCase(), `on` + (hd[0].toUpperCase() + hd.slice(1)))
        }
        Vr(Mr, `onAnimationEnd`), Vr(Nr, `onAnimationIteration`), Vr(Pr, `onAnimationStart`), Vr(`dblclick`, `onDoubleClick`), Vr(`focusin`, `onFocus`), Vr(`focusout`, `onBlur`), Vr(Fr, `onTransitionRun`), Vr(Ir, `onTransitionStart`), Vr(Lr, `onTransitionCancel`), Vr(Rr, `onTransitionEnd`), Ct(`onMouseEnter`, [`mouseout`, `mouseover`]), Ct(`onMouseLeave`, [`mouseout`, `mouseover`]), Ct(`onPointerEnter`, [`pointerout`, `pointerover`]), Ct(`onPointerLeave`, [`pointerout`, `pointerover`]), St(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)), St(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)), St(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]), St(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)), St(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)), St(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
        var gd = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),
            _d = new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(gd));

        function vd(e, t) {
            t = (t & 4) != 0;
            for (var n = 0; n < e.length; n++) {
                var r = e[n],
                    i = r.event;
                r = r.listeners;
                a: {
                    var a = void 0;
                    if (t)
                        for (var o = r.length - 1; 0 <= o; o--) {
                            var s = r[o],
                                c = s.instance,
                                l = s.currentTarget;
                            if (s = s.listener, c !== a && i.isPropagationStopped()) break a;
                            a = s, i.currentTarget = l;
                            try {
                                a(i)
                            } catch (e) {
                                Hr(e)
                            }
                            i.currentTarget = null, a = c
                        } else
                            for (o = 0; o < r.length; o++) {
                                if (s = r[o], c = s.instance, l = s.currentTarget, s = s.listener, c !== a && i.isPropagationStopped()) break a;
                                a = s, i.currentTarget = l;
                                try {
                                    a(i)
                                } catch (e) {
                                    Hr(e)
                                }
                                i.currentTarget = null, a = c
                            }
                }
            }
        }

        function $(e, t) {
            var n = t[F];
            n === void 0 && (n = t[F] = new Set);
            var r = e + `__bubble`;
            n.has(r) || (Sd(t, e, 2, !1), n.add(r))
        }

        function yd(e, t, n) {
            var r = 0;
            t && (r |= 4), Sd(n, e, r, t)
        }
        var bd = `_reactListening` + Math.random().toString(36).slice(2);

        function xd(e) {
            if (!e[bd]) {
                e[bd] = !0, bt.forEach(function(t) {
                    t !== `selectionchange` && (_d.has(t) || yd(t, !1, e), yd(t, !0, e))
                });
                var t = e.nodeType === 9 ? e : e.ownerDocument;
                t === null || t[bd] || (t[bd] = !0, yd(`selectionchange`, !1, t))
            }
        }

        function Sd(e, t, n, r) {
            switch (mp(t)) {
                case 2:
                    var i = cp;
                    break;
                case 8:
                    i = lp;
                    break;
                default:
                    i = up
            }
            n = i.bind(null, t, n, e), i = void 0, !sn || t !== `touchstart` && t !== `touchmove` && t !== `wheel` || (i = !0), r ? i === void 0 ? e.addEventListener(t, n, !0) : e.addEventListener(t, n, {
                capture: !0,
                passive: i
            }) : i === void 0 ? e.addEventListener(t, n, !1) : e.addEventListener(t, n, {
                passive: i
            })
        }

        function Cd(e, t, n, r, i) {
            var a = r;
            if (!(t & 1) && !(t & 2) && r !== null) a: for (;;) {
                if (r === null) return;
                var o = r.tag;
                if (o === 3 || o === 4) {
                    var s = r.stateNode.containerInfo;
                    if (s === i) break;
                    if (o === 4)
                        for (o = r.return; o !== null;) {
                            var c = o.tag;
                            if ((c === 3 || c === 4) && o.stateNode.containerInfo === i) return;
                            o = o.return
                        }
                    for (; s !== null;) {
                        if (o = _t(s), o === null) return;
                        if (c = o.tag, c === 5 || c === 6 || c === 26 || c === 27) {
                            r = a = o;
                            continue a
                        }
                        s = s.parentNode
                    }
                }
                r = r.return
            }
            V(function() {
                var r = a,
                    i = $t(n),
                    o = [];
                a: {
                    var s = zr.get(e);
                    if (s !== void 0) {
                        var c = gn,
                            u = e;
                        switch (e) {
                            case `keypress`:
                                if (H(n) === 0) break a;
                            case `keydown`:
                            case `keyup`:
                                c = Mn;
                                break;
                            case `focusin`:
                                u = `focus`, c = Tn;
                                break;
                            case `focusout`:
                                u = `blur`, c = Tn;
                                break;
                            case `beforeblur`:
                            case `afterblur`:
                                c = Tn;
                                break;
                            case `click`:
                                if (n.button === 2) break a;
                            case `auxclick`:
                            case `dblclick`:
                            case `mousedown`:
                            case `mousemove`:
                            case `mouseup`:
                            case `mouseout`:
                            case `mouseover`:
                            case `contextmenu`:
                                c = Cn;
                                break;
                            case `drag`:
                            case `dragend`:
                            case `dragenter`:
                            case `dragexit`:
                            case `dragleave`:
                            case `dragover`:
                            case `dragstart`:
                            case `drop`:
                                c = wn;
                                break;
                            case `touchcancel`:
                            case `touchend`:
                            case `touchmove`:
                            case `touchstart`:
                                c = Pn;
                                break;
                            case Mr:
                            case Nr:
                            case Pr:
                                c = W;
                                break;
                            case Rr:
                                c = Fn;
                                break;
                            case `scroll`:
                            case `scrollend`:
                                c = vn;
                                break;
                            case `wheel`:
                                c = In;
                                break;
                            case `copy`:
                            case `cut`:
                            case `paste`:
                                c = En;
                                break;
                            case `gotpointercapture`:
                            case `lostpointercapture`:
                            case `pointercancel`:
                            case `pointerdown`:
                            case `pointermove`:
                            case `pointerout`:
                            case `pointerover`:
                            case `pointerup`:
                                c = Nn;
                                break;
                            case `toggle`:
                            case `beforetoggle`:
                                c = Ln
                        }
                        var d = (t & 4) != 0,
                            f = !d && (e === `scroll` || e === `scrollend`),
                            p = d ? s === null ? null : s + `Capture` : s;
                        d = [];
                        for (var m = r, h; m !== null;) {
                            var g = m;
                            if (h = g.stateNode, g = g.tag, g !== 5 && g !== 26 && g !== 27 || h === null || p === null || (g = an(m, p), g != null && d.push(wd(m, g, h))), f) break;
                            m = m.return
                        }
                        0 < d.length && (s = new c(s, u, null, n, i), o.push({
                            event: s,
                            listeners: d
                        }))
                    }
                }
                if (!(t & 7)) {
                    a: {
                        if (s = e === `mouseover` || e === `pointerover`, c = e === `mouseout` || e === `pointerout`, s && n !== Qt && (u = n.relatedTarget || n.fromElement) && (_t(u) || u[ft])) break a;
                        if ((c || s) && (s = i.window === i ? i : (s = i.ownerDocument) ? s.defaultView || s.parentWindow : window, c ? (u = n.relatedTarget || n.toElement, c = r, u = u ? _t(u) : null, u !== null && (f = l(u), d = u.tag, u !== f || d !== 5 && d !== 27 && d !== 6) && (u = null)) : (c = null, u = r), c !== u)) {
                            if (d = Cn, g = `onMouseLeave`, p = `onMouseEnter`, m = `mouse`, (e === `pointerout` || e === `pointerover`) && (d = Nn, g = `onPointerLeave`, p = `onPointerEnter`, m = `pointer`), f = c == null ? s : vt(c), h = u == null ? s : vt(u), s = new d(g, m + `leave`, c, n, i), s.target = f, s.relatedTarget = h, g = null, _t(i) === r && (d = new d(p, m + `enter`, u, n, i), d.target = h, d.relatedTarget = f, g = d), f = g, c && u) b: {
                                for (d = Ed, p = c, m = u, h = 0, g = p; g; g = d(g)) h++;g = 0;
                                for (var _ = m; _; _ = d(_)) g++;
                                for (; 0 < h - g;) p = d(p),
                                h--;
                                for (; 0 < g - h;) m = d(m),
                                g--;
                                for (; h--;) {
                                    if (p === m || m !== null && p === m.alternate) {
                                        d = p;
                                        break b
                                    }
                                    p = d(p), m = d(m)
                                }
                                d = null
                            }
                            else d = null;
                            c !== null && Dd(o, s, c, d, !1), u !== null && f !== null && Dd(o, f, u, d, !0)
                        }
                    }
                    a: {
                        if (s = r ? vt(r) : window, c = s.nodeName && s.nodeName.toLowerCase(), c === `select` || c === `input` && s.type === `file`) var v = nr;
                        else if (Xn(s))
                            if (rr) v = fr;
                            else {
                                v = ur;
                                var y = lr
                            }
                        else c = s.nodeName,
                        !c || c.toLowerCase() !== `input` || s.type !== `checkbox` && s.type !== `radio` ? r && qt(r.elementType) && (v = nr) : v = dr;
                        if (v &&= v(e, r)) {
                            Zn(o, v, n, i);
                            break a
                        }
                        y && y(e, s, r),
                        e === `focusout` && r && s.type === `number` && r.memoizedProps.value != null && zt(s, `number`, s.value)
                    }
                    switch (y = r ? vt(r) : window, e) {
                        case `focusin`:
                            (Xn(y) || y.contentEditable === `true`) && (Sr = y, Cr = r, wr = null);
                            break;
                        case `focusout`:
                            wr = Cr = Sr = null;
                            break;
                        case `mousedown`:
                            Tr = !0;
                            break;
                        case `contextmenu`:
                        case `mouseup`:
                        case `dragend`:
                            Tr = !1, Er(o, n, i);
                            break;
                        case `selectionchange`:
                            if (xr) break;
                        case `keydown`:
                        case `keyup`:
                            Er(o, n, i)
                    }
                    var b;
                    if (zn) b: {
                        switch (e) {
                            case `compositionstart`:
                                var x = `onCompositionStart`;
                                break b;
                            case `compositionend`:
                                x = `onCompositionEnd`;
                                break b;
                            case `compositionupdate`:
                                x = `onCompositionUpdate`;
                                break b
                        }
                        x = void 0
                    }
                    else qn ? Gn(e, n) && (x = `onCompositionEnd`) : e === `keydown` && n.keyCode === 229 && (x = `onCompositionStart`);x && (Hn && n.locale !== `ko` && (qn || x !== `onCompositionStart` ? x === `onCompositionEnd` && qn && (b = fn()) : (ln = i, un = `value` in ln ? ln.value : ln.textContent, qn = !0)), y = Td(r, x), 0 < y.length && (x = new Dn(x, e, null, n, i), o.push({
                        event: x,
                        listeners: y
                    }), b ? x.data = b : (b = Kn(n), b !== null && (x.data = b)))),
                    (b = Vn ? K(e, n) : Jn(e, n)) && (x = Td(r, `onBeforeInput`), 0 < x.length && (y = new Dn(`onBeforeInput`, `beforeinput`, null, n, i), o.push({
                        event: y,
                        listeners: x
                    }), y.data = b)),
                    pd(o, e, r, n, i)
                }
                vd(o, t)
            })
        }

        function wd(e, t, n) {
            return {
                instance: e,
                listener: t,
                currentTarget: n
            }
        }

        function Td(e, t) {
            for (var n = t + `Capture`, r = []; e !== null;) {
                var i = e,
                    a = i.stateNode;
                if (i = i.tag, i !== 5 && i !== 26 && i !== 27 || a === null || (i = an(e, n), i != null && r.unshift(wd(e, i, a)), i = an(e, t), i != null && r.push(wd(e, i, a))), e.tag === 3) return r;
                e = e.return
            }
            return []
        }

        function Ed(e) {
            if (e === null) return null;
            do e = e.return; while (e && e.tag !== 5 && e.tag !== 27);
            return e || null
        }

        function Dd(e, t, n, r, i) {
            for (var a = t._reactName, o = []; n !== null && n !== r;) {
                var s = n,
                    c = s.alternate,
                    l = s.stateNode;
                if (s = s.tag, c !== null && c === r) break;
                s !== 5 && s !== 26 && s !== 27 || l === null || (c = l, i ? (l = an(n, a), l != null && o.unshift(wd(n, l, c))) : i || (l = an(n, a), l != null && o.push(wd(n, l, c)))), n = n.return
            }
            o.length !== 0 && e.push({
                event: t,
                listeners: o
            })
        }
        var Od = /\r\n?/g,
            kd = /\u0000|\uFFFD/g;

        function Ad(e) {
            return (typeof e == `string` ? e : `` + e).replace(Od, `
`).replace(kd, ``)
        }

        function jd(e, t) {
            return t = Ad(t), Ad(e) === t
        }

        function Md(e, t, n, r, i, a) {
            switch (n) {
                case `children`:
                    typeof r == `string` ? t === `body` || t === `textarea` && r === `` || Ut(e, r) : (typeof r == `number` || typeof r == `bigint`) && t !== `body` && Ut(e, `` + r);
                    break;
                case `className`:
                    z(e, `class`, r);
                    break;
                case `tabIndex`:
                    z(e, `tabindex`, r);
                    break;
                case `dir`:
                case `role`:
                case `viewBox`:
                case `width`:
                case `height`:
                    z(e, n, r);
                    break;
                case `style`:
                    Kt(e, r, a);
                    break;
                case `data`:
                    if (t !== `object`) {
                        z(e, `data`, r);
                        break
                    }
                case `src`:
                case `href`:
                    if (r === `` && (t !== `a` || n !== `href`)) {
                        e.removeAttribute(n);
                        break
                    }
                    if (r == null || typeof r == `function` || typeof r == `symbol` || typeof r == `boolean`) {
                        e.removeAttribute(n);
                        break
                    }
                    r = Xt(`` + r), e.setAttribute(n, r);
                    break;
                case `action`:
                case `formAction`:
                    if (typeof r == `function`) {
                        e.setAttribute(n, `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);
                        break
                    } else typeof a == `function` && (n === `formAction` ? (t !== `input` && Md(e, t, `name`, i.name, i, null), Md(e, t, `formEncType`, i.formEncType, i, null), Md(e, t, `formMethod`, i.formMethod, i, null), Md(e, t, `formTarget`, i.formTarget, i, null)) : (Md(e, t, `encType`, i.encType, i, null), Md(e, t, `method`, i.method, i, null), Md(e, t, `target`, i.target, i, null)));
                    if (r == null || typeof r == `symbol` || typeof r == `boolean`) {
                        e.removeAttribute(n);
                        break
                    }
                    r = Xt(`` + r), e.setAttribute(n, r);
                    break;
                case `onClick`:
                    r != null && (e.onclick = Zt);
                    break;
                case `onScroll`:
                    r != null && $(`scroll`, e);
                    break;
                case `onScrollEnd`:
                    r != null && $(`scrollend`, e);
                    break;
                case `dangerouslySetInnerHTML`:
                    if (r != null) {
                        if (typeof r != `object` || !(`__html` in r)) throw Error(s(61));
                        if (n = r.__html, n != null) {
                            if (i.children != null) throw Error(s(60));
                            e.innerHTML = n
                        }
                    }
                    break;
                case `multiple`:
                    e.multiple = r && typeof r != `function` && typeof r != `symbol`;
                    break;
                case `muted`:
                    e.muted = r && typeof r != `function` && typeof r != `symbol`;
                    break;
                case `suppressContentEditableWarning`:
                case `suppressHydrationWarning`:
                case `defaultValue`:
                case `defaultChecked`:
                case `innerHTML`:
                case `ref`:
                    break;
                case `autoFocus`:
                    break;
                case `xlinkHref`:
                    if (r == null || typeof r == `function` || typeof r == `boolean` || typeof r == `symbol`) {
                        e.removeAttribute(`xlink:href`);
                        break
                    }
                    n = Xt(`` + r), e.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n);
                    break;
                case `contentEditable`:
                case `spellCheck`:
                case `draggable`:
                case `value`:
                case `autoReverse`:
                case `externalResourcesRequired`:
                case `focusable`:
                case `preserveAlpha`:
                    r != null && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, `` + r) : e.removeAttribute(n);
                    break;
                case `inert`:
                case `allowFullScreen`:
                case `async`:
                case `autoPlay`:
                case `controls`:
                case `default`:
                case `defer`:
                case `disabled`:
                case `disablePictureInPicture`:
                case `disableRemotePlayback`:
                case `formNoValidate`:
                case `hidden`:
                case `loop`:
                case `noModule`:
                case `noValidate`:
                case `open`:
                case `playsInline`:
                case `readOnly`:
                case `required`:
                case `reversed`:
                case `scoped`:
                case `seamless`:
                case `itemScope`:
                    r && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, ``) : e.removeAttribute(n);
                    break;
                case `capture`:
                case `download`:
                    !0 === r ? e.setAttribute(n, ``) : !1 !== r && r != null && typeof r != `function` && typeof r != `symbol` ? e.setAttribute(n, r) : e.removeAttribute(n);
                    break;
                case `cols`:
                case `rows`:
                case `size`:
                case `span`:
                    r != null && typeof r != `function` && typeof r != `symbol` && !isNaN(r) && 1 <= r ? e.setAttribute(n, r) : e.removeAttribute(n);
                    break;
                case `rowSpan`:
                case `start`:
                    r == null || typeof r == `function` || typeof r == `symbol` || isNaN(r) ? e.removeAttribute(n) : e.setAttribute(n, r);
                    break;
                case `popover`:
                    $(`beforetoggle`, e), $(`toggle`, e), Ot(e, `popover`, r);
                    break;
                case `xlinkActuate`:
                    kt(e, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r);
                    break;
                case `xlinkArcrole`:
                    kt(e, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r);
                    break;
                case `xlinkRole`:
                    kt(e, `http://www.w3.org/1999/xlink`, `xlink:role`, r);
                    break;
                case `xlinkShow`:
                    kt(e, `http://www.w3.org/1999/xlink`, `xlink:show`, r);
                    break;
                case `xlinkTitle`:
                    kt(e, `http://www.w3.org/1999/xlink`, `xlink:title`, r);
                    break;
                case `xlinkType`:
                    kt(e, `http://www.w3.org/1999/xlink`, `xlink:type`, r);
                    break;
                case `xmlBase`:
                    kt(e, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r);
                    break;
                case `xmlLang`:
                    kt(e, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r);
                    break;
                case `xmlSpace`:
                    kt(e, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r);
                    break;
                case `is`:
                    Ot(e, `is`, r);
                    break;
                case `innerText`:
                case `textContent`:
                    break;
                default:
                    (!(2 < n.length) || n[0] !== `o` && n[0] !== `O` || n[1] !== `n` && n[1] !== `N`) && (n = Jt.get(n) || n, Ot(e, n, r))
            }
        }

        function Nd(e, t, n, r, i, a) {
            switch (n) {
                case `style`:
                    Kt(e, r, a);
                    break;
                case `dangerouslySetInnerHTML`:
                    if (r != null) {
                        if (typeof r != `object` || !(`__html` in r)) throw Error(s(61));
                        if (n = r.__html, n != null) {
                            if (i.children != null) throw Error(s(60));
                            e.innerHTML = n
                        }
                    }
                    break;
                case `children`:
                    typeof r == `string` ? Ut(e, r) : (typeof r == `number` || typeof r == `bigint`) && Ut(e, `` + r);
                    break;
                case `onScroll`:
                    r != null && $(`scroll`, e);
                    break;
                case `onScrollEnd`:
                    r != null && $(`scrollend`, e);
                    break;
                case `onClick`:
                    r != null && (e.onclick = Zt);
                    break;
                case `suppressContentEditableWarning`:
                case `suppressHydrationWarning`:
                case `innerHTML`:
                case `ref`:
                    break;
                case `innerText`:
                case `textContent`:
                    break;
                default:
                    if (!xt.hasOwnProperty(n)) a: {
                        if (n[0] === `o` && n[1] === `n` && (i = n.endsWith(`Capture`), t = n.slice(2, i ? n.length - 7 : void 0), a = e[P] || null, a = a == null ? null : a[n], typeof a == `function` && e.removeEventListener(t, a, i), typeof r == `function`)) {
                            typeof a != `function` && a !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(t, r, i);
                            break a
                        }
                        n in e ? e[n] = r : !0 === r ? e.setAttribute(n, ``) : Ot(e, n, r)
                    }
            }
        }

        function Pd(e, t, n) {
            switch (t) {
                case `div`:
                case `span`:
                case `svg`:
                case `path`:
                case `a`:
                case `g`:
                case `p`:
                case `li`:
                    break;
                case `img`:
                    $(`error`, e), $(`load`, e);
                    var r = !1,
                        i = !1,
                        a;
                    for (a in n)
                        if (n.hasOwnProperty(a)) {
                            var o = n[a];
                            if (o != null) switch (a) {
                                case `src`:
                                    r = !0;
                                    break;
                                case `srcSet`:
                                    i = !0;
                                    break;
                                case `children`:
                                case `dangerouslySetInnerHTML`:
                                    throw Error(s(137, t));
                                default:
                                    Md(e, t, a, o, n, null)
                            }
                        } i && Md(e, t, `srcSet`, n.srcSet, n, null), r && Md(e, t, `src`, n.src, n, null);
                    return;
                case `input`:
                    $(`invalid`, e);
                    var c = a = o = i = null,
                        l = null,
                        u = null;
                    for (r in n)
                        if (n.hasOwnProperty(r)) {
                            var d = n[r];
                            if (d != null) switch (r) {
                                case `name`:
                                    i = d;
                                    break;
                                case `type`:
                                    o = d;
                                    break;
                                case `checked`:
                                    l = d;
                                    break;
                                case `defaultChecked`:
                                    u = d;
                                    break;
                                case `value`:
                                    a = d;
                                    break;
                                case `defaultValue`:
                                    c = d;
                                    break;
                                case `children`:
                                case `dangerouslySetInnerHTML`:
                                    if (d != null) throw Error(s(137, t));
                                    break;
                                default:
                                    Md(e, t, r, d, n, null)
                            }
                        } Rt(e, a, c, l, u, o, i, !1);
                    return;
                case `select`:
                    for (i in $(`invalid`, e), r = o = a = null, n)
                        if (n.hasOwnProperty(i) && (c = n[i], c != null)) switch (i) {
                            case `value`:
                                a = c;
                                break;
                            case `defaultValue`:
                                o = c;
                                break;
                            case `multiple`:
                                r = c;
                            default:
                                Md(e, t, i, c, n, null)
                        }
                    t = a, n = o, e.multiple = !!r, t == null ? n != null && Bt(e, !!r, n, !0) : Bt(e, !!r, t, !1);
                    return;
                case `textarea`:
                    for (o in $(`invalid`, e), a = i = r = null, n)
                        if (n.hasOwnProperty(o) && (c = n[o], c != null)) switch (o) {
                            case `value`:
                                r = c;
                                break;
                            case `defaultValue`:
                                i = c;
                                break;
                            case `children`:
                                a = c;
                                break;
                            case `dangerouslySetInnerHTML`:
                                if (c != null) throw Error(s(91));
                                break;
                            default:
                                Md(e, t, o, c, n, null)
                        }
                    Ht(e, r, i, a);
                    return;
                case `option`:
                    for (l in n)
                        if (n.hasOwnProperty(l) && (r = n[l], r != null)) switch (l) {
                            case `selected`:
                                e.selected = r && typeof r != `function` && typeof r != `symbol`;
                                break;
                            default:
                                Md(e, t, l, r, n, null)
                        }
                    return;
                case `dialog`:
                    $(`beforetoggle`, e), $(`toggle`, e), $(`cancel`, e), $(`close`, e);
                    break;
                case `iframe`:
                case `object`:
                    $(`load`, e);
                    break;
                case `video`:
                case `audio`:
                    for (r = 0; r < gd.length; r++) $(gd[r], e);
                    break;
                case `image`:
                    $(`error`, e), $(`load`, e);
                    break;
                case `details`:
                    $(`toggle`, e);
                    break;
                case `embed`:
                case `source`:
                case `link`:
                    $(`error`, e), $(`load`, e);
                case `area`:
                case `base`:
                case `br`:
                case `col`:
                case `hr`:
                case `keygen`:
                case `meta`:
                case `param`:
                case `track`:
                case `wbr`:
                case `menuitem`:
                    for (u in n)
                        if (n.hasOwnProperty(u) && (r = n[u], r != null)) switch (u) {
                            case `children`:
                            case `dangerouslySetInnerHTML`:
                                throw Error(s(137, t));
                            default:
                                Md(e, t, u, r, n, null)
                        }
                    return;
                default:
                    if (qt(t)) {
                        for (d in n) n.hasOwnProperty(d) && (r = n[d], r !== void 0 && Nd(e, t, d, r, n, void 0));
                        return
                    }
            }
            for (c in n) n.hasOwnProperty(c) && (r = n[c], r != null && Md(e, t, c, r, n, null))
        }

        function Fd(e, t, n, r) {
            switch (t) {
                case `div`:
                case `span`:
                case `svg`:
                case `path`:
                case `a`:
                case `g`:
                case `p`:
                case `li`:
                    break;
                case `input`:
                    var i = null,
                        a = null,
                        o = null,
                        c = null,
                        l = null,
                        u = null,
                        d = null;
                    for (m in n) {
                        var f = n[m];
                        if (n.hasOwnProperty(m) && f != null) switch (m) {
                            case `checked`:
                                break;
                            case `value`:
                                break;
                            case `defaultValue`:
                                l = f;
                            default:
                                r.hasOwnProperty(m) || Md(e, t, m, null, r, f)
                        }
                    }
                    for (var p in r) {
                        var m = r[p];
                        if (f = n[p], r.hasOwnProperty(p) && (m != null || f != null)) switch (p) {
                            case `type`:
                                a = m;
                                break;
                            case `name`:
                                i = m;
                                break;
                            case `checked`:
                                u = m;
                                break;
                            case `defaultChecked`:
                                d = m;
                                break;
                            case `value`:
                                o = m;
                                break;
                            case `defaultValue`:
                                c = m;
                                break;
                            case `children`:
                            case `dangerouslySetInnerHTML`:
                                if (m != null) throw Error(s(137, t));
                                break;
                            default:
                                m !== f && Md(e, t, p, m, r, f)
                        }
                    }
                    Lt(e, o, c, l, u, d, a, i);
                    return;
                case `select`:
                    for (a in m = o = c = p = null, n)
                        if (l = n[a], n.hasOwnProperty(a) && l != null) switch (a) {
                            case `value`:
                                break;
                            case `multiple`:
                                m = l;
                            default:
                                r.hasOwnProperty(a) || Md(e, t, a, null, r, l)
                        }
                    for (i in r)
                        if (a = r[i], l = n[i], r.hasOwnProperty(i) && (a != null || l != null)) switch (i) {
                            case `value`:
                                p = a;
                                break;
                            case `defaultValue`:
                                c = a;
                                break;
                            case `multiple`:
                                o = a;
                            default:
                                a !== l && Md(e, t, i, a, r, l)
                        }
                    t = c, n = o, r = m, p == null ? !!r != !!n && (t == null ? Bt(e, !!n, n ? [] : ``, !1) : Bt(e, !!n, t, !0)) : Bt(e, !!n, p, !1);
                    return;
                case `textarea`:
                    for (c in m = p = null, n)
                        if (i = n[c], n.hasOwnProperty(c) && i != null && !r.hasOwnProperty(c)) switch (c) {
                            case `value`:
                                break;
                            case `children`:
                                break;
                            default:
                                Md(e, t, c, null, r, i)
                        }
                    for (o in r)
                        if (i = r[o], a = n[o], r.hasOwnProperty(o) && (i != null || a != null)) switch (o) {
                            case `value`:
                                p = i;
                                break;
                            case `defaultValue`:
                                m = i;
                                break;
                            case `children`:
                                break;
                            case `dangerouslySetInnerHTML`:
                                if (i != null) throw Error(s(91));
                                break;
                            default:
                                i !== a && Md(e, t, o, i, r, a)
                        }
                    Vt(e, p, m);
                    return;
                case `option`:
                    for (var h in n)
                        if (p = n[h], n.hasOwnProperty(h) && p != null && !r.hasOwnProperty(h)) switch (h) {
                            case `selected`:
                                e.selected = !1;
                                break;
                            default:
                                Md(e, t, h, null, r, p)
                        }
                    for (l in r)
                        if (p = r[l], m = n[l], r.hasOwnProperty(l) && p !== m && (p != null || m != null)) switch (l) {
                            case `selected`:
                                e.selected = p && typeof p != `function` && typeof p != `symbol`;
                                break;
                            default:
                                Md(e, t, l, p, r, m)
                        }
                    return;
                case `img`:
                case `link`:
                case `area`:
                case `base`:
                case `br`:
                case `col`:
                case `embed`:
                case `hr`:
                case `keygen`:
                case `meta`:
                case `param`:
                case `source`:
                case `track`:
                case `wbr`:
                case `menuitem`:
                    for (var g in n) p = n[g], n.hasOwnProperty(g) && p != null && !r.hasOwnProperty(g) && Md(e, t, g, null, r, p);
                    for (u in r)
                        if (p = r[u], m = n[u], r.hasOwnProperty(u) && p !== m && (p != null || m != null)) switch (u) {
                            case `children`:
                            case `dangerouslySetInnerHTML`:
                                if (p != null) throw Error(s(137, t));
                                break;
                            default:
                                Md(e, t, u, p, r, m)
                        }
                    return;
                default:
                    if (qt(t)) {
                        for (var _ in n) p = n[_], n.hasOwnProperty(_) && p !== void 0 && !r.hasOwnProperty(_) && Nd(e, t, _, void 0, r, p);
                        for (d in r) p = r[d], m = n[d], !r.hasOwnProperty(d) || p === m || p === void 0 && m === void 0 || Nd(e, t, d, p, r, m);
                        return
                    }
            }
            for (var v in n) p = n[v], n.hasOwnProperty(v) && p != null && !r.hasOwnProperty(v) && Md(e, t, v, null, r, p);
            for (f in r) p = r[f], m = n[f], !r.hasOwnProperty(f) || p === m || p == null && m == null || Md(e, t, f, p, r, m)
        }

        function Id(e) {
            switch (e) {
                case `css`:
                case `script`:
                case `font`:
                case `img`:
                case `image`:
                case `input`:
                case `link`:
                    return !0;
                default:
                    return !1
            }
        }

        function Ld() {
            if (typeof performance.getEntriesByType == `function`) {
                for (var e = 0, t = 0, n = performance.getEntriesByType(`resource`), r = 0; r < n.length; r++) {
                    var i = n[r],
                        a = i.transferSize,
                        o = i.initiatorType,
                        s = i.duration;
                    if (a && s && Id(o)) {
                        for (o = 0, s = i.responseEnd, r += 1; r < n.length; r++) {
                            var c = n[r],
                                l = c.startTime;
                            if (l > s) break;
                            var u = c.transferSize,
                                d = c.initiatorType;
                            u && Id(d) && (c = c.responseEnd, o += u * (c < s ? 1 : (s - l) / (c - l)))
                        }
                        if (--r, t += 8 * (a + o) / (i.duration / 1e3), e++, 10 < e) break
                    }
                }
                if (0 < e) return t / e / 1e6
            }
            return navigator.connection && (e = navigator.connection.downlink, typeof e == `number`) ? e : 5
        }
        var Rd = null,
            zd = null;

        function Bd(e) {
            return e.nodeType === 9 ? e : e.ownerDocument
        }

        function Vd(e) {
            switch (e) {
                case `http://www.w3.org/2000/svg`:
                    return 1;
                case `http://www.w3.org/1998/Math/MathML`:
                    return 2;
                default:
                    return 0
            }
        }

        function Hd(e, t) {
            if (e === 0) switch (t) {
                case `svg`:
                    return 1;
                case `math`:
                    return 2;
                default:
                    return 0
            }
            return e === 1 && t === `foreignObject` ? 0 : e
        }

        function Ud(e, t) {
            return e === `textarea` || e === `noscript` || typeof t.children == `string` || typeof t.children == `number` || typeof t.children == `bigint` || typeof t.dangerouslySetInnerHTML == `object` && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
        }
        var Wd = null;

        function Gd() {
            var e = window.event;
            return e && e.type === `popstate` ? e === Wd ? !1 : (Wd = e, !0) : (Wd = null, !1)
        }
        var Kd = typeof setTimeout == `function` ? setTimeout : void 0,
            qd = typeof clearTimeout == `function` ? clearTimeout : void 0,
            Jd = typeof Promise == `function` ? Promise : void 0,
            Yd = typeof queueMicrotask == `function` ? queueMicrotask : Jd === void 0 ? Kd : function(e) {
                return Jd.resolve(null).then(e).catch(Xd)
            };

        function Xd(e) {
            setTimeout(function() {
                throw e
            })
        }

        function Zd(e) {
            return e === `head`
        }

        function Qd(e, t) {
            var n = t,
                r = 0;
            do {
                var i = n.nextSibling;
                if (e.removeChild(n), i && i.nodeType === 8)
                    if (n = i.data, n === `/$` || n === `/&`) {
                        if (r === 0) {
                            e.removeChild(i), Np(t);
                            return
                        }
                        r--
                    } else if (n === `$` || n === `$?` || n === `$~` || n === `$!` || n === `&`) r++;
                else if (n === `html`) pf(e.ownerDocument.documentElement);
                else if (n === `head`) {
                    n = e.ownerDocument.head, pf(n);
                    for (var a = n.firstChild; a;) {
                        var o = a.nextSibling,
                            s = a.nodeName;
                        a[ht] || s === `SCRIPT` || s === `STYLE` || s === `LINK` && a.rel.toLowerCase() === `stylesheet` || n.removeChild(a), a = o
                    }
                } else n === `body` && pf(e.ownerDocument.body);
                n = i
            } while (n);
            Np(t)
        }

        function $d(e, t) {
            var n = e;
            e = 0;
            do {
                var r = n.nextSibling;
                if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = `none`) : (n.style.display = n._stashedDisplay || ``, n.getAttribute(`style`) === `` && n.removeAttribute(`style`)) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = ``) : n.nodeValue = n._stashedText || ``), r && r.nodeType === 8)
                    if (n = r.data, n === `/$`) {
                        if (e === 0) break;
                        e--
                    } else n !== `$` && n !== `$?` && n !== `$~` && n !== `$!` || e++;
                n = r
            } while (n)
        }

        function ef(e) {
            var t = e.firstChild;
            for (t && t.nodeType === 10 && (t = t.nextSibling); t;) {
                var n = t;
                switch (t = t.nextSibling, n.nodeName) {
                    case `HTML`:
                    case `HEAD`:
                    case `BODY`:
                        ef(n), gt(n);
                        continue;
                    case `SCRIPT`:
                    case `STYLE`:
                        continue;
                    case `LINK`:
                        if (n.rel.toLowerCase() === `stylesheet`) continue
                }
                e.removeChild(n)
            }
        }

        function tf(e, t, n, r) {
            for (; e.nodeType === 1;) {
                var i = n;
                if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
                    if (!r && (e.nodeName !== `INPUT` || e.type !== `hidden`)) break
                } else if (!r)
                    if (t === `input` && e.type === `hidden`) {
                        var a = i.name == null ? null : `` + i.name;
                        if (i.type === `hidden` && e.getAttribute(`name`) === a) return e
                    } else return e;
                else if (!e[ht]) switch (t) {
                    case `meta`:
                        if (!e.hasAttribute(`itemprop`)) break;
                        return e;
                    case `link`:
                        if (a = e.getAttribute(`rel`), a === `stylesheet` && e.hasAttribute(`data-precedence`) || a !== i.rel || e.getAttribute(`href`) !== (i.href == null || i.href === `` ? null : i.href) || e.getAttribute(`crossorigin`) !== (i.crossOrigin == null ? null : i.crossOrigin) || e.getAttribute(`title`) !== (i.title == null ? null : i.title)) break;
                        return e;
                    case `style`:
                        if (e.hasAttribute(`data-precedence`)) break;
                        return e;
                    case `script`:
                        if (a = e.getAttribute(`src`), (a !== (i.src == null ? null : i.src) || e.getAttribute(`type`) !== (i.type == null ? null : i.type) || e.getAttribute(`crossorigin`) !== (i.crossOrigin == null ? null : i.crossOrigin)) && a && e.hasAttribute(`async`) && !e.hasAttribute(`itemprop`)) break;
                        return e;
                    default:
                        return e
                }
                if (e = cf(e.nextSibling), e === null) break
            }
            return null
        }

        function nf(e, t, n) {
            if (t === ``) return null;
            for (; e.nodeType !== 3;)
                if ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !n || (e = cf(e.nextSibling), e === null)) return null;
            return e
        }

        function rf(e, t) {
            for (; e.nodeType !== 8;)
                if ((e.nodeType !== 1 || e.nodeName !== `INPUT` || e.type !== `hidden`) && !t || (e = cf(e.nextSibling), e === null)) return null;
            return e
        }

        function af(e) {
            return e.data === `$?` || e.data === `$~`
        }

        function of(e) {
            return e.data === `$!` || e.data === `$?` && e.ownerDocument.readyState !== `loading`
        }

        function sf(e, t) {
            var n = e.ownerDocument;
            if (e.data === `$~`) e._reactRetry = t;
            else if (e.data !== `$?` || n.readyState !== `loading`) t();
            else {
                var r = function() {
                    t(), n.removeEventListener(`DOMContentLoaded`, r)
                };
                n.addEventListener(`DOMContentLoaded`, r), e._reactRetry = r
            }
        }

        function cf(e) {
            for (; e != null; e = e.nextSibling) {
                var t = e.nodeType;
                if (t === 1 || t === 3) break;
                if (t === 8) {
                    if (t = e.data, t === `$` || t === `$!` || t === `$?` || t === `$~` || t === `&` || t === `F!` || t === `F`) break;
                    if (t === `/$` || t === `/&`) return null
                }
            }
            return e
        }
        var lf = null;

        function uf(e) {
            e = e.nextSibling;
            for (var t = 0; e;) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === `/$` || n === `/&`) {
                        if (t === 0) return cf(e.nextSibling);
                        t--
                    } else n !== `$` && n !== `$!` && n !== `$?` && n !== `$~` && n !== `&` || t++
                }
                e = e.nextSibling
            }
            return null
        }

        function df(e) {
            e = e.previousSibling;
            for (var t = 0; e;) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === `$` || n === `$!` || n === `$?` || n === `$~` || n === `&`) {
                        if (t === 0) return e;
                        t--
                    } else n !== `/$` && n !== `/&` || t++
                }
                e = e.previousSibling
            }
            return null
        }

        function ff(e, t, n) {
            switch (t = Bd(n), e) {
                case `html`:
                    if (e = t.documentElement, !e) throw Error(s(452));
                    return e;
                case `head`:
                    if (e = t.head, !e) throw Error(s(453));
                    return e;
                case `body`:
                    if (e = t.body, !e) throw Error(s(454));
                    return e;
                default:
                    throw Error(s(451))
            }
        }

        function pf(e) {
            for (var t = e.attributes; t.length;) e.removeAttributeNode(t[0]);
            gt(e)
        }
        var mf = new Map,
            hf = new Set;

        function gf(e) {
            return typeof e.getRootNode == `function` ? e.getRootNode() : e.nodeType === 9 ? e : e.ownerDocument
        }
        var _f = E.d;
        E.d = {
            f: vf,
            r: yf,
            D: Sf,
            C: Cf,
            L: wf,
            m: Tf,
            X: Df,
            S: Ef,
            M: Of
        };

        function vf() {
            var e = _f.f(),
                t = vu();
            return e || t
        }

        function yf(e) {
            var t = L(e);
            t !== null && t.tag === 5 && t.type === `form` ? ys(t) : _f.r(e)
        }
        var bf = typeof document > `u` ? null : document;

        function xf(e, t, n) {
            var r = bf;
            if (r && typeof t == `string` && t) {
                var i = It(t);
                i = `link[rel="` + e + `"][href="` + i + `"]`, typeof n == `string` && (i += `[crossorigin="` + n + `"]`), hf.has(i) || (hf.add(i), e = {
                    rel: e,
                    crossOrigin: n,
                    href: t
                }, r.querySelector(i) === null && (t = r.createElement(`link`), Pd(t, `link`, e), yt(t), r.head.appendChild(t)))
            }
        }

        function Sf(e) {
            _f.D(e), xf(`dns-prefetch`, e, null)
        }

        function Cf(e, t) {
            _f.C(e, t), xf(`preconnect`, e, t)
        }

        function wf(e, t, n) {
            _f.L(e, t, n);
            var r = bf;
            if (r && e && t) {
                var i = `link[rel="preload"][as="` + It(t) + `"]`;
                t === `image` && n && n.imageSrcSet ? (i += `[imagesrcset="` + It(n.imageSrcSet) + `"]`, typeof n.imageSizes == `string` && (i += `[imagesizes="` + It(n.imageSizes) + `"]`)) : i += `[href="` + It(e) + `"]`;
                var a = i;
                switch (t) {
                    case `style`:
                        a = Af(e);
                        break;
                    case `script`:
                        a = Pf(e)
                }
                mf.has(a) || (e = h({
                    rel: `preload`,
                    href: t === `image` && n && n.imageSrcSet ? void 0 : e,
                    as: t
                }, n), mf.set(a, e), r.querySelector(i) !== null || t === `style` && r.querySelector(jf(a)) || t === `script` && r.querySelector(Ff(a)) || (t = r.createElement(`link`), Pd(t, `link`, e), yt(t), r.head.appendChild(t)))
            }
        }

        function Tf(e, t) {
            _f.m(e, t);
            var n = bf;
            if (n && e) {
                var r = t && typeof t.as == `string` ? t.as : `script`,
                    i = `link[rel="modulepreload"][as="` + It(r) + `"][href="` + It(e) + `"]`,
                    a = i;
                switch (r) {
                    case `audioworklet`:
                    case `paintworklet`:
                    case `serviceworker`:
                    case `sharedworker`:
                    case `worker`:
                    case `script`:
                        a = Pf(e)
                }
                if (!mf.has(a) && (e = h({
                        rel: `modulepreload`,
                        href: e
                    }, t), mf.set(a, e), n.querySelector(i) === null)) {
                    switch (r) {
                        case `audioworklet`:
                        case `paintworklet`:
                        case `serviceworker`:
                        case `sharedworker`:
                        case `worker`:
                        case `script`:
                            if (n.querySelector(Ff(a))) return
                    }
                    r = n.createElement(`link`), Pd(r, `link`, e), yt(r), n.head.appendChild(r)
                }
            }
        }

        function Ef(e, t, n) {
            _f.S(e, t, n);
            var r = bf;
            if (r && e) {
                var i = R(r).hoistableStyles,
                    a = Af(e);
                t ||= `default`;
                var o = i.get(a);
                if (!o) {
                    var s = {
                        loading: 0,
                        preload: null
                    };
                    if (o = r.querySelector(jf(a))) s.loading = 5;
                    else {
                        e = h({
                            rel: `stylesheet`,
                            href: e,
                            "data-precedence": t
                        }, n), (n = mf.get(a)) && Rf(e, n);
                        var c = o = r.createElement(`link`);
                        yt(c), Pd(c, `link`, e), c._p = new Promise(function(e, t) {
                            c.onload = e, c.onerror = t
                        }), c.addEventListener(`load`, function() {
                            s.loading |= 1
                        }), c.addEventListener(`error`, function() {
                            s.loading |= 2
                        }), s.loading |= 4, Lf(o, t, r)
                    }
                    o = {
                        type: `stylesheet`,
                        instance: o,
                        count: 1,
                        state: s
                    }, i.set(a, o)
                }
            }
        }

        function Df(e, t) {
            _f.X(e, t);
            var n = bf;
            if (n && e) {
                var r = R(n).hoistableScripts,
                    i = Pf(e),
                    a = r.get(i);
                a || (a = n.querySelector(Ff(i)), a || (e = h({
                    src: e,
                    async: !0
                }, t), (t = mf.get(i)) && zf(e, t), a = n.createElement(`script`), yt(a), Pd(a, `link`, e), n.head.appendChild(a)), a = {
                    type: `script`,
                    instance: a,
                    count: 1,
                    state: null
                }, r.set(i, a))
            }
        }

        function Of(e, t) {
            _f.M(e, t);
            var n = bf;
            if (n && e) {
                var r = R(n).hoistableScripts,
                    i = Pf(e),
                    a = r.get(i);
                a || (a = n.querySelector(Ff(i)), a || (e = h({
                    src: e,
                    async: !0,
                    type: `module`
                }, t), (t = mf.get(i)) && zf(e, t), a = n.createElement(`script`), yt(a), Pd(a, `link`, e), n.head.appendChild(a)), a = {
                    type: `script`,
                    instance: a,
                    count: 1,
                    state: null
                }, r.set(i, a))
            }
        }

        function kf(e, t, n, r) {
            var i = (i = ve.current) ? gf(i) : null;
            if (!i) throw Error(s(446));
            switch (e) {
                case `meta`:
                case `title`:
                    return null;
                case `style`:
                    return typeof n.precedence == `string` && typeof n.href == `string` ? (t = Af(n.href), n = R(i).hoistableStyles, r = n.get(t), r || (r = {
                        type: `style`,
                        instance: null,
                        count: 0,
                        state: null
                    }, n.set(t, r)), r) : {
                        type: `void`,
                        instance: null,
                        count: 0,
                        state: null
                    };
                case `link`:
                    if (n.rel === `stylesheet` && typeof n.href == `string` && typeof n.precedence == `string`) {
                        e = Af(n.href);
                        var a = R(i).hoistableStyles,
                            o = a.get(e);
                        if (o || (i = i.ownerDocument || i, o = {
                                type: `stylesheet`,
                                instance: null,
                                count: 0,
                                state: {
                                    loading: 0,
                                    preload: null
                                }
                            }, a.set(e, o), (a = i.querySelector(jf(e))) && !a._p && (o.instance = a, o.state.loading = 5), mf.has(e) || (n = {
                                rel: `preload`,
                                as: `style`,
                                href: n.href,
                                crossOrigin: n.crossOrigin,
                                integrity: n.integrity,
                                media: n.media,
                                hrefLang: n.hrefLang,
                                referrerPolicy: n.referrerPolicy
                            }, mf.set(e, n), a || Nf(i, e, n, o.state))), t && r === null) throw Error(s(528, ``));
                        return o
                    }
                    if (t && r !== null) throw Error(s(529, ``));
                    return null;
                case `script`:
                    return t = n.async, n = n.src, typeof n == `string` && t && typeof t != `function` && typeof t != `symbol` ? (t = Pf(n), n = R(i).hoistableScripts, r = n.get(t), r || (r = {
                        type: `script`,
                        instance: null,
                        count: 0,
                        state: null
                    }, n.set(t, r)), r) : {
                        type: `void`,
                        instance: null,
                        count: 0,
                        state: null
                    };
                default:
                    throw Error(s(444, e))
            }
        }

        function Af(e) {
            return `href="` + It(e) + `"`
        }

        function jf(e) {
            return `link[rel="stylesheet"][` + e + `]`
        }

        function Mf(e) {
            return h({}, e, {
                "data-precedence": e.precedence,
                precedence: null
            })
        }

        function Nf(e, t, n, r) {
            e.querySelector(`link[rel="preload"][as="style"][` + t + `]`) ? r.loading = 1 : (t = e.createElement(`link`), r.preload = t, t.addEventListener(`load`, function() {
                return r.loading |= 1
            }), t.addEventListener(`error`, function() {
                return r.loading |= 2
            }), Pd(t, `link`, n), yt(t), e.head.appendChild(t))
        }

        function Pf(e) {
            return `[src="` + It(e) + `"]`
        }

        function Ff(e) {
            return `script[async]` + e
        }

        function If(e, t, n) {
            if (t.count++, t.instance === null) switch (t.type) {
                case `style`:
                    var r = e.querySelector(`style[data-href~="` + It(n.href) + `"]`);
                    if (r) return t.instance = r, yt(r), r;
                    var i = h({}, n, {
                        "data-href": n.href,
                        "data-precedence": n.precedence,
                        href: null,
                        precedence: null
                    });
                    return r = (e.ownerDocument || e).createElement(`style`), yt(r), Pd(r, `style`, i), Lf(r, n.precedence, e), t.instance = r;
                case `stylesheet`:
                    i = Af(n.href);
                    var a = e.querySelector(jf(i));
                    if (a) return t.state.loading |= 4, t.instance = a, yt(a), a;
                    r = Mf(n), (i = mf.get(i)) && Rf(r, i), a = (e.ownerDocument || e).createElement(`link`), yt(a);
                    var o = a;
                    return o._p = new Promise(function(e, t) {
                        o.onload = e, o.onerror = t
                    }), Pd(a, `link`, r), t.state.loading |= 4, Lf(a, n.precedence, e), t.instance = a;
                case `script`:
                    return a = Pf(n.src), (i = e.querySelector(Ff(a))) ? (t.instance = i, yt(i), i) : (r = n, (i = mf.get(a)) && (r = h({}, n), zf(r, i)), e = e.ownerDocument || e, i = e.createElement(`script`), yt(i), Pd(i, `link`, r), e.head.appendChild(i), t.instance = i);
                case `void`:
                    return null;
                default:
                    throw Error(s(443, t.type))
            } else t.type === `stylesheet` && !(t.state.loading & 4) && (r = t.instance, t.state.loading |= 4, Lf(r, n.precedence, e));
            return t.instance
        }

        function Lf(e, t, n) {
            for (var r = n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`), i = r.length ? r[r.length - 1] : null, a = i, o = 0; o < r.length; o++) {
                var s = r[o];
                if (s.dataset.precedence === t) a = s;
                else if (a !== i) break
            }
            a ? a.parentNode.insertBefore(e, a.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild))
        }

        function Rf(e, t) {
            e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.title ??= t.title
        }

        function zf(e, t) {
            e.crossOrigin ??= t.crossOrigin, e.referrerPolicy ??= t.referrerPolicy, e.integrity ??= t.integrity
        }
        var Bf = null;

        function Vf(e, t, n) {
            if (Bf === null) {
                var r = new Map,
                    i = Bf = new Map;
                i.set(n, r)
            } else i = Bf, r = i.get(n), r || (r = new Map, i.set(n, r));
            if (r.has(e)) return r;
            for (r.set(e, null), n = n.getElementsByTagName(e), i = 0; i < n.length; i++) {
                var a = n[i];
                if (!(a[ht] || a[N] || e === `link` && a.getAttribute(`rel`) === `stylesheet`) && a.namespaceURI !== `http://www.w3.org/2000/svg`) {
                    var o = a.getAttribute(t) || ``;
                    o = e + o;
                    var s = r.get(o);
                    s ? s.push(a) : r.set(o, [a])
                }
            }
            return r
        }

        function Hf(e, t, n) {
            e = e.ownerDocument || e, e.head.insertBefore(n, t === `title` ? e.querySelector(`head > title`) : null)
        }

        function Uf(e, t, n) {
            if (n === 1 || t.itemProp != null) return !1;
            switch (e) {
                case `meta`:
                case `title`:
                    return !0;
                case `style`:
                    if (typeof t.precedence != `string` || typeof t.href != `string` || t.href === ``) break;
                    return !0;
                case `link`:
                    if (typeof t.rel != `string` || typeof t.href != `string` || t.href === `` || t.onLoad || t.onError) break;
                    switch (t.rel) {
                        case `stylesheet`:
                            return e = t.disabled, typeof t.precedence == `string` && e == null;
                        default:
                            return !0
                    }
                case `script`:
                    if (t.async && typeof t.async != `function` && typeof t.async != `symbol` && !t.onLoad && !t.onError && t.src && typeof t.src == `string`) return !0
            }
            return !1
        }

        function Wf(e) {
            return !(e.type === `stylesheet` && !(e.state.loading & 3))
        }

        function Gf(e, t, n, r) {
            if (n.type === `stylesheet` && (typeof r.media != `string` || !1 !== matchMedia(r.media).matches) && !(n.state.loading & 4)) {
                if (n.instance === null) {
                    var i = Af(r.href),
                        a = t.querySelector(jf(i));
                    if (a) {
                        t = a._p, typeof t == `object` && t && typeof t.then == `function` && (e.count++, e = Jf.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = a, yt(a);
                        return
                    }
                    a = t.ownerDocument || t, r = Mf(r), (i = mf.get(i)) && Rf(r, i), a = a.createElement(`link`), yt(a);
                    var o = a;
                    o._p = new Promise(function(e, t) {
                        o.onload = e, o.onerror = t
                    }), Pd(a, `link`, r), n.instance = a
                }
                e.stylesheets === null && (e.stylesheets = new Map), e.stylesheets.set(n, t), (t = n.state.preload) && !(n.state.loading & 3) && (e.count++, n = Jf.bind(e), t.addEventListener(`load`, n), t.addEventListener(`error`, n))
            }
        }
        var Kf = 0;

        function qf(e, t) {
            return e.stylesheets && e.count === 0 && Xf(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
                var r = setTimeout(function() {
                    if (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend) {
                        var t = e.unsuspend;
                        e.unsuspend = null, t()
                    }
                }, 6e4 + t);
                0 < e.imgBytes && Kf === 0 && (Kf = 62500 * Ld());
                var i = setTimeout(function() {
                    if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Xf(e, e.stylesheets), e.unsuspend)) {
                        var t = e.unsuspend;
                        e.unsuspend = null, t()
                    }
                }, (e.imgBytes > Kf ? 50 : 800) + t);
                return e.unsuspend = n,
                    function() {
                        e.unsuspend = null, clearTimeout(r), clearTimeout(i)
                    }
            } : null
        }

        function Jf() {
            if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
                if (this.stylesheets) Xf(this, this.stylesheets);
                else if (this.unsuspend) {
                    var e = this.unsuspend;
                    this.unsuspend = null, e()
                }
            }
        }
        var Yf = null;

        function Xf(e, t) {
            e.stylesheets = null, e.unsuspend !== null && (e.count++, Yf = new Map, t.forEach(Zf, e), Yf = null, Jf.call(e))
        }

        function Zf(e, t) {
            if (!(t.state.loading & 4)) {
                var n = Yf.get(e);
                if (n) var r = n.get(null);
                else {
                    n = new Map, Yf.set(e, n);
                    for (var i = e.querySelectorAll(`link[data-precedence],style[data-precedence]`), a = 0; a < i.length; a++) {
                        var o = i[a];
                        (o.nodeName === `LINK` || o.getAttribute(`media`) !== `not all`) && (n.set(o.dataset.precedence, o), r = o)
                    }
                    r && n.set(null, r)
                }
                i = t.instance, o = i.getAttribute(`data-precedence`), a = n.get(o) || r, a === r && n.set(null, i), n.set(o, i), this.count++, r = Jf.bind(this), i.addEventListener(`load`, r), i.addEventListener(`error`, r), a ? a.parentNode.insertBefore(i, a.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(i, e.firstChild)), t.state.loading |= 4
            }
        }
        var Qf = {
            $$typeof: C,
            Provider: null,
            Consumer: null,
            _currentValue: de,
            _currentValue2: de,
            _threadCount: 0
        };

        function $f(e, t, n, r, i, a, o, s, c) {
            this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = it(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = it(0), this.hiddenUpdates = it(null), this.identifierPrefix = r, this.onUncaughtError = i, this.onCaughtError = a, this.onRecoverableError = o, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c, this.incompleteTransitions = new Map
        }

        function ep(e, t, n, r, i, a, o, s, c, l, u, d) {
            return e = new $f(e, t, n, o, c, l, u, d, s), t = 1, !0 === a && (t |= 24), a = q(3, null, null, t), e.current = a, a.stateNode = e, t = $i(), t.refCount++, e.pooledCache = t, t.refCount++, a.memoizedState = {
                element: r,
                isDehydrated: n,
                cache: t
            }, ja(a), e
        }

        function tp(e) {
            return e ? (e = Qr, e) : Qr
        }

        function np(e, t, n, r, i, a) {
            i = tp(i), r.context === null ? r.context = i : r.pendingContext = i, r = Na(t), r.payload = {
                element: n
            }, a = a === void 0 ? null : a, a !== null && (r.callback = a), n = Pa(e, r, t), n !== null && (pu(n, e, t), Fa(n, e, t))
        }

        function rp(e, t) {
            if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
                var n = e.retryLane;
                e.retryLane = n !== 0 && n < t ? n : t
            }
        }

        function ip(e, t) {
            rp(e, t), (e = e.alternate) && rp(e, t)
        }

        function ap(e) {
            if (e.tag === 13 || e.tag === 31) {
                var t = Yr(e, 67108864);
                t !== null && pu(t, e, 67108864), ip(e, 67108864)
            }
        }

        function op(e) {
            if (e.tag === 13 || e.tag === 31) {
                var t = du();
                t = ut(t);
                var n = Yr(e, t);
                n !== null && pu(n, e, t), ip(e, t)
            }
        }
        var sp = !0;

        function cp(e, t, n, r) {
            var i = T.T;
            T.T = null;
            var a = E.p;
            try {
                E.p = 2, up(e, t, n, r)
            } finally {
                E.p = a, T.T = i
            }
        }

        function lp(e, t, n, r) {
            var i = T.T;
            T.T = null;
            var a = E.p;
            try {
                E.p = 8, up(e, t, n, r)
            } finally {
                E.p = a, T.T = i
            }
        }

        function up(e, t, n, r) {
            if (sp) {
                var i = dp(r);
                if (i === null) Cd(e, t, r, fp, n), Cp(e, r);
                else if (Tp(i, e, t, n, r)) r.stopPropagation();
                else if (Cp(e, r), t & 4 && -1 < Sp.indexOf(e)) {
                    for (; i !== null;) {
                        var a = L(i);
                        if (a !== null) switch (a.tag) {
                            case 3:
                                if (a = a.stateNode, a.current.memoizedState.isDehydrated) {
                                    var o = $e(a.pendingLanes);
                                    if (o !== 0) {
                                        var s = a;
                                        for (s.pendingLanes |= 2, s.entangledLanes |= 2; o;) {
                                            var c = 1 << 31 - O(o);
                                            s.entanglements[1] |= c, o &= ~c
                                        }
                                        nd(a), !(Pl & 6) && ($l = Ie() + 500, rd(0, !1))
                                    }
                                }
                                break;
                            case 31:
                            case 13:
                                s = Yr(a, 2), s !== null && pu(s, a, 2), vu(), ip(a, 2)
                        }
                        if (a = dp(r), a === null && Cd(e, t, r, fp, n), a === i) break;
                        i = a
                    }
                    i !== null && r.stopPropagation()
                } else Cd(e, t, r, null, n)
            }
        }

        function dp(e) {
            return e = $t(e), pp(e)
        }
        var fp = null;

        function pp(e) {
            if (fp = null, e = _t(e), e !== null) {
                var t = l(e);
                if (t === null) e = null;
                else {
                    var n = t.tag;
                    if (n === 13) {
                        if (e = u(t), e !== null) return e;
                        e = null
                    } else if (n === 31) {
                        if (e = d(t), e !== null) return e;
                        e = null
                    } else if (n === 3) {
                        if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
                        e = null
                    } else t !== e && (e = null)
                }
            }
            return fp = e, null
        }

        function mp(e) {
            switch (e) {
                case `beforetoggle`:
                case `cancel`:
                case `click`:
                case `close`:
                case `contextmenu`:
                case `copy`:
                case `cut`:
                case `auxclick`:
                case `dblclick`:
                case `dragend`:
                case `dragstart`:
                case `drop`:
                case `focusin`:
                case `focusout`:
                case `input`:
                case `invalid`:
                case `keydown`:
                case `keypress`:
                case `keyup`:
                case `mousedown`:
                case `mouseup`:
                case `paste`:
                case `pause`:
                case `play`:
                case `pointercancel`:
                case `pointerdown`:
                case `pointerup`:
                case `ratechange`:
                case `reset`:
                case `resize`:
                case `seeked`:
                case `submit`:
                case `toggle`:
                case `touchcancel`:
                case `touchend`:
                case `touchstart`:
                case `volumechange`:
                case `change`:
                case `selectionchange`:
                case `textInput`:
                case `compositionstart`:
                case `compositionend`:
                case `compositionupdate`:
                case `beforeblur`:
                case `afterblur`:
                case `beforeinput`:
                case `blur`:
                case `fullscreenchange`:
                case `focus`:
                case `hashchange`:
                case `popstate`:
                case `select`:
                case `selectstart`:
                    return 2;
                case `drag`:
                case `dragenter`:
                case `dragexit`:
                case `dragleave`:
                case `dragover`:
                case `mousemove`:
                case `mouseout`:
                case `mouseover`:
                case `pointermove`:
                case `pointerout`:
                case `pointerover`:
                case `scroll`:
                case `touchmove`:
                case `wheel`:
                case `mouseenter`:
                case `mouseleave`:
                case `pointerenter`:
                case `pointerleave`:
                    return 8;
                case `message`:
                    switch (Le()) {
                        case Re:
                            return 2;
                        case ze:
                            return 8;
                        case Be:
                        case Ve:
                            return 32;
                        case He:
                            return 268435456;
                        default:
                            return 32
                    }
                default:
                    return 32
            }
        }
        var hp = !1,
            gp = null,
            _p = null,
            vp = null,
            yp = new Map,
            bp = new Map,
            xp = [],
            Sp = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);

        function Cp(e, t) {
            switch (e) {
                case `focusin`:
                case `focusout`:
                    gp = null;
                    break;
                case `dragenter`:
                case `dragleave`:
                    _p = null;
                    break;
                case `mouseover`:
                case `mouseout`:
                    vp = null;
                    break;
                case `pointerover`:
                case `pointerout`:
                    yp.delete(t.pointerId);
                    break;
                case `gotpointercapture`:
                case `lostpointercapture`:
                    bp.delete(t.pointerId)
            }
        }

        function wp(e, t, n, r, i, a) {
            return e === null || e.nativeEvent !== a ? (e = {
                blockedOn: t,
                domEventName: n,
                eventSystemFlags: r,
                nativeEvent: a,
                targetContainers: [i]
            }, t !== null && (t = L(t), t !== null && ap(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, i !== null && t.indexOf(i) === -1 && t.push(i), e)
        }

        function Tp(e, t, n, r, i) {
            switch (t) {
                case `focusin`:
                    return gp = wp(gp, e, t, n, r, i), !0;
                case `dragenter`:
                    return _p = wp(_p, e, t, n, r, i), !0;
                case `mouseover`:
                    return vp = wp(vp, e, t, n, r, i), !0;
                case `pointerover`:
                    var a = i.pointerId;
                    return yp.set(a, wp(yp.get(a) || null, e, t, n, r, i)), !0;
                case `gotpointercapture`:
                    return a = i.pointerId, bp.set(a, wp(bp.get(a) || null, e, t, n, r, i)), !0
            }
            return !1
        }

        function Ep(e) {
            var t = _t(e.target);
            if (t !== null) {
                var n = l(t);
                if (n !== null) {
                    if (t = n.tag, t === 13) {
                        if (t = u(n), t !== null) {
                            e.blockedOn = t, j(e.priority, function() {
                                op(n)
                            });
                            return
                        }
                    } else if (t === 31) {
                        if (t = d(n), t !== null) {
                            e.blockedOn = t, j(e.priority, function() {
                                op(n)
                            });
                            return
                        }
                    } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                        return
                    }
                }
            }
            e.blockedOn = null
        }

        function Dp(e) {
            if (e.blockedOn !== null) return !1;
            for (var t = e.targetContainers; 0 < t.length;) {
                var n = dp(e.nativeEvent);
                if (n === null) {
                    n = e.nativeEvent;
                    var r = new n.constructor(n.type, n);
                    Qt = r, n.target.dispatchEvent(r), Qt = null
                } else return t = L(n), t !== null && ap(t), e.blockedOn = n, !1;
                t.shift()
            }
            return !0
        }

        function Op(e, t, n) {
            Dp(e) && n.delete(t)
        }

        function kp() {
            hp = !1, gp !== null && Dp(gp) && (gp = null), _p !== null && Dp(_p) && (_p = null), vp !== null && Dp(vp) && (vp = null), yp.forEach(Op), bp.forEach(Op)
        }

        function Ap(e, n) {
            e.blockedOn === n && (e.blockedOn = null, hp || (hp = !0, t.unstable_scheduleCallback(t.unstable_NormalPriority, kp)))
        }
        var jp = null;

        function Mp(e) {
            jp !== e && (jp = e, t.unstable_scheduleCallback(t.unstable_NormalPriority, function() {
                jp === e && (jp = null);
                for (var t = 0; t < e.length; t += 3) {
                    var n = e[t],
                        r = e[t + 1],
                        i = e[t + 2];
                    if (typeof r != `function`) {
                        if (pp(r || n) === null) continue;
                        break
                    }
                    var a = L(n);
                    a !== null && (e.splice(t, 3), t -= 3, _s(a, {
                        pending: !0,
                        data: i,
                        method: n.method,
                        action: r
                    }, r, i))
                }
            }))
        }

        function Np(e) {
            function t(t) {
                return Ap(t, e)
            }
            gp !== null && Ap(gp, e), _p !== null && Ap(_p, e), vp !== null && Ap(vp, e), yp.forEach(t), bp.forEach(t);
            for (var n = 0; n < xp.length; n++) {
                var r = xp[n];
                r.blockedOn === e && (r.blockedOn = null)
            }
            for (; 0 < xp.length && (n = xp[0], n.blockedOn === null);) Ep(n), n.blockedOn === null && xp.shift();
            if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
                for (r = 0; r < n.length; r += 3) {
                    var i = n[r],
                        a = n[r + 1],
                        o = i[P] || null;
                    if (typeof a == `function`) o || Mp(n);
                    else if (o) {
                        var s = null;
                        if (a && a.hasAttribute(`formAction`)) {
                            if (i = a, o = a[P] || null) s = o.formAction;
                            else if (pp(i) !== null) continue
                        } else s = o.action;
                        typeof s == `function` ? n[r + 1] = s : (n.splice(r, 3), r -= 3), Mp(n)
                    }
                }
        }

        function Pp() {
            function e(e) {
                e.canIntercept && e.info === `react-transition` && e.intercept({
                    handler: function() {
                        return new Promise(function(e) {
                            return i = e
                        })
                    },
                    focusReset: `manual`,
                    scroll: `manual`
                })
            }

            function t() {
                i !== null && (i(), i = null), r || setTimeout(n, 20)
            }

            function n() {
                if (!r && !navigation.transition) {
                    var e = navigation.currentEntry;
                    e && e.url != null && navigation.navigate(e.url, {
                        state: e.getState(),
                        info: `react-transition`,
                        history: `replace`
                    })
                }
            }
            if (typeof navigation == `object`) {
                var r = !1,
                    i = null;
                return navigation.addEventListener(`navigate`, e), navigation.addEventListener(`navigatesuccess`, t), navigation.addEventListener(`navigateerror`, t), setTimeout(n, 100),
                    function() {
                        r = !0, navigation.removeEventListener(`navigate`, e), navigation.removeEventListener(`navigatesuccess`, t), navigation.removeEventListener(`navigateerror`, t), i !== null && (i(), i = null)
                    }
            }
        }

        function Fp(e) {
            this._internalRoot = e
        }
        Ip.prototype.render = Fp.prototype.render = function(e) {
            var t = this._internalRoot;
            if (t === null) throw Error(s(409));
            var n = t.current;
            np(n, du(), e, t, null, null)
        }, Ip.prototype.unmount = Fp.prototype.unmount = function() {
            var e = this._internalRoot;
            if (e !== null) {
                this._internalRoot = null;
                var t = e.containerInfo;
                np(e.current, 2, null, e, null, null), vu(), t[ft] = null
            }
        };

        function Ip(e) {
            this._internalRoot = e
        }
        Ip.prototype.unstable_scheduleHydration = function(e) {
            if (e) {
                var t = A();
                e = {
                    blockedOn: null,
                    target: e,
                    priority: t
                };
                for (var n = 0; n < xp.length && t !== 0 && t < xp[n].priority; n++);
                xp.splice(n, 0, e), n === 0 && Ep(e)
            }
        };
        var Lp = r.version;
        if (Lp !== `19.2.6`) throw Error(s(527, Lp, `19.2.6`));
        E.findDOMNode = function(e) {
            var t = e._reactInternals;
            if (t === void 0) throw typeof e.render == `function` ? Error(s(188)) : (e = Object.keys(e).join(`,`), Error(s(268, e)));
            return e = p(t), e = e === null ? null : m(e), e = e === null ? null : e.stateNode, e
        };
        var Rp = {
            bundleType: 0,
            version: `19.2.6`,
            rendererPackageName: `react-dom`,
            currentDispatcherRef: T,
            reconcilerVersion: `19.2.6`
        };
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
            var zp = __REACT_DEVTOOLS_GLOBAL_HOOK__;
            if (!zp.isDisabled && zp.supportsFiber) try {
                Ge = zp.inject(Rp), Ke = zp
            } catch {}
        }
        e.createRoot = function(e, t) {
            if (!c(e)) throw Error(s(299));
            var n = !1,
                r = ``,
                i = Bs,
                a = Vs,
                o = Hs;
            return t != null && (!0 === t.unstable_strictMode && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onUncaughtError !== void 0 && (i = t.onUncaughtError), t.onCaughtError !== void 0 && (a = t.onCaughtError), t.onRecoverableError !== void 0 && (o = t.onRecoverableError)), t = ep(e, 1, !1, null, null, n, r, null, i, a, o, Pp), e[ft] = t.current, xd(e), new Fp(t)
        }
    })),
    c = e(((e, t) => {
        function n() {
            if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > `u` || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != `function`)) try {
                __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
            } catch (e) {
                console.error(e)
            }
        }
        n(), t.exports = s()
    })),
    l = n(),
    u = c(),
    d = class e {
        constructor(e, t, n) {
            this.lexer = void 0, this.start = void 0, this.end = void 0, this.lexer = e, this.start = t, this.end = n
        }
        static range(t, n) {
            return n ? !t || !t.loc || !n.loc || t.loc.lexer !== n.loc.lexer ? null : new e(t.loc.lexer, t.loc.start, n.loc.end) : t && t.loc
        }
    },
    f = class e {
        constructor(e, t) {
            this.text = void 0, this.loc = void 0, this.noexpand = void 0, this.treatAsRelax = void 0, this.text = e, this.loc = t
        }
        range(t, n) {
            return new e(n, d.range(this, t))
        }
    },
    p = class e {
        constructor(t, n) {
            this.name = void 0, this.position = void 0, this.length = void 0, this.rawMessage = void 0;
            var r = `KaTeX parse error: ` + t,
                i, a, o = n && n.loc;
            if (o && o.start <= o.end) {
                var s = o.lexer.input;
                i = o.start, a = o.end, i === s.length ? r += ` at end of input: ` : r += ` at position ` + (i + 1) + `: `;
                var c = s.slice(i, a).replace(/[^]/g, `$&̲`),
                    l = i > 15 ? `…` + s.slice(i - 15, i) : s.slice(0, i),
                    u = a + 15 < s.length ? s.slice(a, a + 15) + `…` : s.slice(a);
                r += l + c + u
            }
            var d = Error(r);
            return d.name = `ParseError`, d.__proto__ = e.prototype, d.position = i, i != null && a != null && (d.length = a - i), d.rawMessage = t, d
        }
    };
p.prototype.__proto__ = Error.prototype;
var m = function(e, t) {
        return e.indexOf(t) !== -1
    },
    h = function(e, t) {
        return e === void 0 ? t : e
    },
    g = /([A-Z])/g,
    _ = function(e) {
        return e.replace(g, `-$1`).toLowerCase()
    },
    v = {
        "&": `&amp;`,
        ">": `&gt;`,
        "<": `&lt;`,
        '"': `&quot;`,
        "'": `&#x27;`
    },
    y = /[&><"']/g;

function b(e) {
    return String(e).replace(y, e => v[e])
}
var x = function e(t) {
        return t.type === `ordgroup` || t.type === `color` ? t.body.length === 1 ? e(t.body[0]) : t : t.type === `font` ? e(t.body) : t
    },
    S = function(e) {
        var t = x(e);
        return t.type === `mathord` || t.type === `textord` || t.type === `atom`
    },
    C = function(e) {
        if (!e) throw Error(`Expected non-null, but got ` + String(e));
        return e
    },
    w = {
        contains: m,
        deflt: h,
        escape: b,
        hyphenate: _,
        getBaseElem: x,
        isCharacterBox: S,
        protocolFromUrl: function(e) {
            var t = /^[\x00-\x20]*([^\\/#?]*?)(:|&#0*58|&#x0*3a|&colon)/i.exec(e);
            return t ? t[2] !== `:` || !/^[a-zA-Z][a-zA-Z0-9+\-.]*$/.test(t[1]) ? null : t[1].toLowerCase() : `_relative`
        }
    },
    ee = {
        displayMode: {
            type: `boolean`,
            description: `Render math in display mode, which puts the math in display style (so \\int and \\sum are large, for example), and centers the math on the page on its own line.`,
            cli: `-d, --display-mode`
        },
        output: {
            type: {
                enum: [`htmlAndMathml`, `html`, `mathml`]
            },
            description: `Determines the markup language of the output.`,
            cli: `-F, --format <type>`
        },
        leqno: {
            type: `boolean`,
            description: `Render display math in leqno style (left-justified tags).`
        },
        fleqn: {
            type: `boolean`,
            description: `Render display math flush left.`
        },
        throwOnError: {
            type: `boolean`,
            default: !0,
            cli: `-t, --no-throw-on-error`,
            cliDescription: `Render errors (in the color given by --error-color) instead of throwing a ParseError exception when encountering an error.`
        },
        errorColor: {
            type: `string`,
            default: `#cc0000`,
            cli: `-c, --error-color <color>`,
            cliDescription: `A color string given in the format 'rgb' or 'rrggbb' (no #). This option determines the color of errors rendered by the -t option.`,
            cliProcessor: e => `#` + e
        },
        macros: {
            type: `object`,
            cli: `-m, --macro <def>`,
            cliDescription: `Define custom macro of the form '\\foo:expansion' (use multiple -m arguments for multiple macros).`,
            cliDefault: [],
            cliProcessor: (e, t) => (t.push(e), t)
        },
        minRuleThickness: {
            type: `number`,
            description: "Specifies a minimum thickness, in ems, for fraction lines, `\\sqrt` top lines, `{array}` vertical lines, `\\hline`, `\\hdashline`, `\\underline`, `\\overline`, and the borders of `\\fbox`, `\\boxed`, and `\\fcolorbox`.",
            processor: e => Math.max(0, e),
            cli: `--min-rule-thickness <size>`,
            cliProcessor: parseFloat
        },
        colorIsTextColor: {
            type: `boolean`,
            description: `Makes \\color behave like LaTeX's 2-argument \\textcolor, instead of LaTeX's one-argument \\color mode change.`,
            cli: `-b, --color-is-text-color`
        },
        strict: {
            type: [{
                enum: [`warn`, `ignore`, `error`]
            }, `boolean`, `function`],
            description: `Turn on strict / LaTeX faithfulness mode, which throws an error if the input uses features that are not supported by LaTeX.`,
            cli: `-S, --strict`,
            cliDefault: !1
        },
        trust: {
            type: [`boolean`, `function`],
            description: `Trust the input, enabling all HTML features such as \\url.`,
            cli: `-T, --trust`
        },
        maxSize: {
            type: `number`,
            default: 1 / 0,
            description: `If non-zero, all user-specified sizes, e.g. in \\rule{500em}{500em}, will be capped to maxSize ems. Otherwise, elements and spaces can be arbitrarily large`,
            processor: e => Math.max(0, e),
            cli: `-s, --max-size <n>`,
            cliProcessor: parseInt
        },
        maxExpand: {
            type: `number`,
            default: 1e3,
            description: `Limit the number of macro expansions to the specified number, to prevent e.g. infinite macro loops. If set to Infinity, the macro expander will try to fully expand as in LaTeX.`,
            processor: e => Math.max(0, e),
            cli: `-e, --max-expand <n>`,
            cliProcessor: e => e === `Infinity` ? 1 / 0 : parseInt(e)
        },
        globalGroup: {
            type: `boolean`,
            cli: !1
        }
    };

function te(e) {
    if (e.default) return e.default;
    var t = e.type,
        n = Array.isArray(t) ? t[0] : t;
    if (typeof n != `string`) return n.enum[0];
    switch (n) {
        case `boolean`:
            return !1;
        case `string`:
            return ``;
        case `number`:
            return 0;
        case `object`:
            return {}
    }
}
var ne = class {
        constructor(e) {
            for (var t in this.displayMode = void 0, this.output = void 0, this.leqno = void 0, this.fleqn = void 0, this.throwOnError = void 0, this.errorColor = void 0, this.macros = void 0, this.minRuleThickness = void 0, this.colorIsTextColor = void 0, this.strict = void 0, this.trust = void 0, this.maxSize = void 0, this.maxExpand = void 0, this.globalGroup = void 0, e ||= {}, ee)
                if (ee.hasOwnProperty(t)) {
                    var n = ee[t];
                    this[t] = e[t] === void 0 ? te(n) : n.processor ? n.processor(e[t]) : e[t]
                }
        }
        reportNonstrict(e, t, n) {
            var r = this.strict;
            if (typeof r == `function` && (r = r(e, t, n)), !(!r || r === `ignore`)) {
                if (r === !0 || r === `error`) throw new p(`LaTeX-incompatible input and strict mode is set to 'error': ` + (t + ` [` + e + `]`), n);
                r === `warn` ? typeof console < `u` && console.warn(`LaTeX-incompatible input and strict mode is set to 'warn': ` + (t + ` [` + e + `]`)) : typeof console < `u` && console.warn(`LaTeX-incompatible input and strict mode is set to ` + (`unrecognized '` + r + `': ` + t + ` [` + e + `]`))
            }
        }
        useStrictBehavior(e, t, n) {
            var r = this.strict;
            if (typeof r == `function`) try {
                r = r(e, t, n)
            } catch {
                r = `error`
            }
            return !r || r === `ignore` ? !1 : r === !0 || r === `error` ? !0 : r === `warn` ? (typeof console < `u` && console.warn(`LaTeX-incompatible input and strict mode is set to 'warn': ` + (t + ` [` + e + `]`)), !1) : (typeof console < `u` && console.warn(`LaTeX-incompatible input and strict mode is set to ` + (`unrecognized '` + r + `': ` + t + ` [` + e + `]`)), !1)
        }
        isTrusted(e) {
            if (e.url && !e.protocol) {
                var t = w.protocolFromUrl(e.url);
                if (t == null) return !1;
                e.protocol = t
            }
            return !!(typeof this.trust == `function` ? this.trust(e) : this.trust)
        }
    },
    re = class {
        constructor(e, t, n) {
            this.id = void 0, this.size = void 0, this.cramped = void 0, this.id = e, this.size = t, this.cramped = n
        }
        sup() {
            return E[de[this.id]]
        }
        sub() {
            return E[fe[this.id]]
        }
        fracNum() {
            return E[pe[this.id]]
        }
        fracDen() {
            return E[me[this.id]]
        }
        cramp() {
            return E[he[this.id]]
        }
        text() {
            return E[ge[this.id]]
        }
        isTight() {
            return this.size >= 2
        }
    },
    ie = 0,
    ae = 1,
    oe = 2,
    se = 3,
    ce = 4,
    le = 5,
    ue = 6,
    T = 7,
    E = [new re(ie, 0, !1), new re(ae, 0, !0), new re(oe, 1, !1), new re(se, 1, !0), new re(ce, 2, !1), new re(le, 2, !0), new re(ue, 3, !1), new re(T, 3, !0)],
    de = [ce, le, ce, le, ue, T, ue, T],
    fe = [le, le, le, le, T, T, T, T],
    pe = [oe, se, ce, le, ue, T, ue, T],
    me = [se, se, le, le, T, T, T, T],
    he = [ae, ae, se, se, le, le, T, T],
    ge = [ie, ae, oe, se, oe, se, oe, se],
    D = {
        DISPLAY: E[ie],
        TEXT: E[oe],
        SCRIPT: E[ce],
        SCRIPTSCRIPT: E[ue]
    },
    _e = [{
        name: `latin`,
        blocks: [
            [256, 591],
            [768, 879]
        ]
    }, {
        name: `cyrillic`,
        blocks: [
            [1024, 1279]
        ]
    }, {
        name: `armenian`,
        blocks: [
            [1328, 1423]
        ]
    }, {
        name: `brahmic`,
        blocks: [
            [2304, 4255]
        ]
    }, {
        name: `georgian`,
        blocks: [
            [4256, 4351]
        ]
    }, {
        name: `cjk`,
        blocks: [
            [12288, 12543],
            [19968, 40879],
            [65280, 65376]
        ]
    }, {
        name: `hangul`,
        blocks: [
            [44032, 55215]
        ]
    }];

function ve(e) {
    for (var t = 0; t < _e.length; t++)
        for (var n = _e[t], r = 0; r < n.blocks.length; r++) {
            var i = n.blocks[r];
            if (e >= i[0] && e <= i[1]) return n.name
        }
    return null
}
var ye = [];
_e.forEach(e => e.blocks.forEach(e => ye.push(...e)));

function be(e) {
    for (var t = 0; t < ye.length; t += 2)
        if (e >= ye[t] && e <= ye[t + 1]) return !0;
    return !1
}
var xe = 80,
    Se = function(e, t) {
        return `M95,` + (622 + e + t) + `
c-2.7,0,-7.17,-2.7,-13.5,-8c-5.8,-5.3,-9.5,-10,-9.5,-14
c0,-2,0.3,-3.3,1,-4c1.3,-2.7,23.83,-20.7,67.5,-54
c44.2,-33.3,65.8,-50.3,66.5,-51c1.3,-1.3,3,-2,5,-2c4.7,0,8.7,3.3,12,10
s173,378,173,378c0.7,0,35.3,-71,104,-213c68.7,-142,137.5,-285,206.5,-429
c69,-144,104.5,-217.7,106.5,-221
l` + e / 2.075 + ` -` + e + `
c5.3,-9.3,12,-14,20,-14
H400000v` + (40 + e) + `H845.2724
s-225.272,467,-225.272,467s-235,486,-235,486c-2.7,4.7,-9,7,-19,7
c-6,0,-10,-1,-12,-3s-194,-422,-194,-422s-65,47,-65,47z
M` + (834 + e) + ` ` + t + `h400000v` + (40 + e) + `h-400000z`
    },
    Ce = function(e, t) {
        return `M263,` + (601 + e + t) + `c0.7,0,18,39.7,52,119
c34,79.3,68.167,158.7,102.5,238c34.3,79.3,51.8,119.3,52.5,120
c340,-704.7,510.7,-1060.3,512,-1067
l` + e / 2.084 + ` -` + e + `
c4.7,-7.3,11,-11,19,-11
H40000v` + (40 + e) + `H1012.3
s-271.3,567,-271.3,567c-38.7,80.7,-84,175,-136,283c-52,108,-89.167,185.3,-111.5,232
c-22.3,46.7,-33.8,70.3,-34.5,71c-4.7,4.7,-12.3,7,-23,7s-12,-1,-12,-1
s-109,-253,-109,-253c-72.7,-168,-109.3,-252,-110,-252c-10.7,8,-22,16.7,-34,26
c-22,17.3,-33.3,26,-34,26s-26,-26,-26,-26s76,-59,76,-59s76,-60,76,-60z
M` + (1001 + e) + ` ` + t + `h400000v` + (40 + e) + `h-400000z`
    },
    we = function(e, t) {
        return `M983 ` + (10 + e + t) + `
l` + e / 3.13 + ` -` + e + `
c4,-6.7,10,-10,18,-10 H400000v` + (40 + e) + `
H1013.1s-83.4,268,-264.1,840c-180.7,572,-277,876.3,-289,913c-4.7,4.7,-12.7,7,-24,7
s-12,0,-12,0c-1.3,-3.3,-3.7,-11.7,-7,-25c-35.3,-125.3,-106.7,-373.3,-214,-744
c-10,12,-21,25,-33,39s-32,39,-32,39c-6,-5.3,-15,-14,-27,-26s25,-30,25,-30
c26.7,-32.7,52,-63,76,-91s52,-60,52,-60s208,722,208,722
c56,-175.3,126.3,-397.3,211,-666c84.7,-268.7,153.8,-488.2,207.5,-658.5
c53.7,-170.3,84.5,-266.8,92.5,-289.5z
M` + (1001 + e) + ` ` + t + `h400000v` + (40 + e) + `h-400000z`
    },
    Te = function(e, t) {
        return `M424,` + (2398 + e + t) + `
c-1.3,-0.7,-38.5,-172,-111.5,-514c-73,-342,-109.8,-513.3,-110.5,-514
c0,-2,-10.7,14.3,-32,49c-4.7,7.3,-9.8,15.7,-15.5,25c-5.7,9.3,-9.8,16,-12.5,20
s-5,7,-5,7c-4,-3.3,-8.3,-7.7,-13,-13s-13,-13,-13,-13s76,-122,76,-122s77,-121,77,-121
s209,968,209,968c0,-2,84.7,-361.7,254,-1079c169.3,-717.3,254.7,-1077.7,256,-1081
l` + e / 4.223 + ` -` + e + `c4,-6.7,10,-10,18,-10 H400000
v` + (40 + e) + `H1014.6
s-87.3,378.7,-272.6,1166c-185.3,787.3,-279.3,1182.3,-282,1185
c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2z M` + (1001 + e) + ` ` + t + `
h400000v` + (40 + e) + `h-400000z`
    },
    Ee = function(e, t) {
        return `M473,` + (2713 + e + t) + `
c339.3,-1799.3,509.3,-2700,510,-2702 l` + e / 5.298 + ` -` + e + `
c3.3,-7.3,9.3,-11,18,-11 H400000v` + (40 + e) + `H1017.7
s-90.5,478,-276.2,1466c-185.7,988,-279.5,1483,-281.5,1485c-2,6,-10,9,-24,9
c-8,0,-12,-0.7,-12,-2c0,-1.3,-5.3,-32,-16,-92c-50.7,-293.3,-119.7,-693.3,-207,-1200
c0,-1.3,-5.3,8.7,-16,30c-10.7,21.3,-21.3,42.7,-32,64s-16,33,-16,33s-26,-26,-26,-26
s76,-153,76,-153s77,-151,77,-151c0.7,0.7,35.7,202,105,604c67.3,400.7,102,602.7,104,
606zM` + (1001 + e) + ` ` + t + `h400000v` + (40 + e) + `H1017.7z`
    },
    De = function(e) {
        var t = e / 2;
        return `M400000 ` + e + ` H0 L` + t + ` 0 l65 45 L145 ` + (e - 80) + ` H400000z`
    },
    Oe = function(e, t, n) {
        var r = n - 54 - t - e;
        return `M702 ` + (e + t) + `H400000` + (40 + e) + `
H742v` + r + `l-4 4-4 4c-.667.7 -2 1.5-4 2.5s-4.167 1.833-6.5 2.5-5.5 1-9.5 1
h-12l-28-84c-16.667-52-96.667 -294.333-240-727l-212 -643 -85 170
c-4-3.333-8.333-7.667-13 -13l-13-13l77-155 77-156c66 199.333 139 419.667
219 661 l218 661zM702 ` + t + `H400000v` + (40 + e) + `H742z`
    },
    ke = function(e, t, n) {
        t = 1e3 * t;
        var r = ``;
        switch (e) {
            case `sqrtMain`:
                r = Se(t, xe);
                break;
            case `sqrtSize1`:
                r = Ce(t, xe);
                break;
            case `sqrtSize2`:
                r = we(t, xe);
                break;
            case `sqrtSize3`:
                r = Te(t, xe);
                break;
            case `sqrtSize4`:
                r = Ee(t, xe);
                break;
            case `sqrtTall`:
                r = Oe(t, xe, n)
        }
        return r
    },
    Ae = function(e, t) {
        switch (e) {
            case `⎜`:
                return `M291 0 H417 V` + t + ` H291z M291 0 H417 V` + t + ` H291z`;
            case `∣`:
                return `M145 0 H188 V` + t + ` H145z M145 0 H188 V` + t + ` H145z`;
            case `∥`:
                return `M145 0 H188 V` + t + ` H145z M145 0 H188 V` + t + ` H145z` + (`M367 0 H410 V` + t + ` H367z M367 0 H410 V` + t + ` H367z`);
            case `⎟`:
                return `M457 0 H583 V` + t + ` H457z M457 0 H583 V` + t + ` H457z`;
            case `⎢`:
                return `M319 0 H403 V` + t + ` H319z M319 0 H403 V` + t + ` H319z`;
            case `⎥`:
                return `M263 0 H347 V` + t + ` H263z M263 0 H347 V` + t + ` H263z`;
            case `⎪`:
                return `M384 0 H504 V` + t + ` H384z M384 0 H504 V` + t + ` H384z`;
            case `⏐`:
                return `M312 0 H355 V` + t + ` H312z M312 0 H355 V` + t + ` H312z`;
            case `‖`:
                return `M257 0 H300 V` + t + ` H257z M257 0 H300 V` + t + ` H257z` + (`M478 0 H521 V` + t + ` H478z M478 0 H521 V` + t + ` H478z`);
            default:
                return ``
        }
    },
    je = {
        doubleleftarrow: `M262 157
l10-10c34-36 62.7-77 86-123 3.3-8 5-13.3 5-16 0-5.3-6.7-8-20-8-7.3
 0-12.2.5-14.5 1.5-2.3 1-4.8 4.5-7.5 10.5-49.3 97.3-121.7 169.3-217 216-28
 14-57.3 25-88 33-6.7 2-11 3.8-13 5.5-2 1.7-3 4.2-3 7.5s1 5.8 3 7.5
c2 1.7 6.3 3.5 13 5.5 68 17.3 128.2 47.8 180.5 91.5 52.3 43.7 93.8 96.2 124.5
 157.5 9.3 8 15.3 12.3 18 13h6c12-.7 18-4 18-10 0-2-1.7-7-5-15-23.3-46-52-87
-86-123l-10-10h399738v-40H218c328 0 0 0 0 0l-10-8c-26.7-20-65.7-43-117-69 2.7
-2 6-3.7 10-5 36.7-16 72.3-37.3 107-64l10-8h399782v-40z
m8 0v40h399730v-40zm0 194v40h399730v-40z`,
        doublerightarrow: `M399738 392l
-10 10c-34 36-62.7 77-86 123-3.3 8-5 13.3-5 16 0 5.3 6.7 8 20 8 7.3 0 12.2-.5
 14.5-1.5 2.3-1 4.8-4.5 7.5-10.5 49.3-97.3 121.7-169.3 217-216 28-14 57.3-25 88
-33 6.7-2 11-3.8 13-5.5 2-1.7 3-4.2 3-7.5s-1-5.8-3-7.5c-2-1.7-6.3-3.5-13-5.5-68
-17.3-128.2-47.8-180.5-91.5-52.3-43.7-93.8-96.2-124.5-157.5-9.3-8-15.3-12.3-18
-13h-6c-12 .7-18 4-18 10 0 2 1.7 7 5 15 23.3 46 52 87 86 123l10 10H0v40h399782
c-328 0 0 0 0 0l10 8c26.7 20 65.7 43 117 69-2.7 2-6 3.7-10 5-36.7 16-72.3 37.3
-107 64l-10 8H0v40zM0 157v40h399730v-40zm0 194v40h399730v-40z`,
        leftarrow: `M400000 241H110l3-3c68.7-52.7 113.7-120
 135-202 4-14.7 6-23 6-25 0-7.3-7-11-21-11-8 0-13.2.8-15.5 2.5-2.3 1.7-4.2 5.8
-5.5 12.5-1.3 4.7-2.7 10.3-4 17-12 48.7-34.8 92-68.5 130S65.3 228.3 18 247
c-10 4-16 7.7-18 11 0 8.7 6 14.3 18 17 47.3 18.7 87.8 47 121.5 85S196 441.3 208
 490c.7 2 1.3 5 2 9s1.2 6.7 1.5 8c.3 1.3 1 3.3 2 6s2.2 4.5 3.5 5.5c1.3 1 3.3
 1.8 6 2.5s6 1 10 1c14 0 21-3.7 21-11 0-2-2-10.3-6-25-20-79.3-65-146.7-135-202
 l-3-3h399890zM100 241v40h399900v-40z`,
        leftbrace: `M6 548l-6-6v-35l6-11c56-104 135.3-181.3 238-232 57.3-28.7 117
-45 179-50h399577v120H403c-43.3 7-81 15-113 26-100.7 33-179.7 91-237 174-2.7
 5-6 9-10 13-.7 1-7.3 1-20 1H6z`,
        leftbraceunder: `M0 6l6-6h17c12.688 0 19.313.3 20 1 4 4 7.313 8.3 10 13
 35.313 51.3 80.813 93.8 136.5 127.5 55.688 33.7 117.188 55.8 184.5 66.5.688
 0 2 .3 4 1 18.688 2.7 76 4.3 172 5h399450v120H429l-6-1c-124.688-8-235-61.7
-331-161C60.687 138.7 32.312 99.3 7 54L0 41V6z`,
        leftgroup: `M400000 80
H435C64 80 168.3 229.4 21 260c-5.9 1.2-18 0-18 0-2 0-3-1-3-3v-38C76 61 257 0
 435 0h399565z`,
        leftgroupunder: `M400000 262
H435C64 262 168.3 112.6 21 82c-5.9-1.2-18 0-18 0-2 0-3 1-3 3v38c76 158 257 219
 435 219h399565z`,
        leftharpoon: `M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3
-3.3 10.2-9.5 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5
-18.3 3-21-1.3-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7
-196 228-6.7 4.7-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40z`,
        leftharpoonplus: `M0 267c.7 5.3 3 10 7 14h399993v-40H93c3.3-3.3 10.2-9.5
 20.5-18.5s17.8-15.8 22.5-20.5c50.7-52 88-110.3 112-175 4-11.3 5-18.3 3-21-1.3
-4-7.3-6-18-6-8 0-13 .7-15 2s-4.7 6.7-8 16c-42 98.7-107.3 174.7-196 228-6.7 4.7
-10.7 8-12 10-1.3 2-2 5.7-2 11zm100-26v40h399900v-40zM0 435v40h400000v-40z
m0 0v40h400000v-40z`,
        leftharpoondown: `M7 241c-4 4-6.333 8.667-7 14 0 5.333.667 9 2 11s5.333
 5.333 12 10c90.667 54 156 130 196 228 3.333 10.667 6.333 16.333 9 17 2 .667 5
 1 9 1h5c10.667 0 16.667-2 18-6 2-2.667 1-9.667-3-21-32-87.333-82.667-157.667
-152-211l-3-3h399907v-40zM93 281 H400000 v-40L7 241z`,
        leftharpoondownplus: `M7 435c-4 4-6.3 8.7-7 14 0 5.3.7 9 2 11s5.3 5.3 12
 10c90.7 54 156 130 196 228 3.3 10.7 6.3 16.3 9 17 2 .7 5 1 9 1h5c10.7 0 16.7
-2 18-6 2-2.7 1-9.7-3-21-32-87.3-82.7-157.7-152-211l-3-3h399907v-40H7zm93 0
v40h399900v-40zM0 241v40h399900v-40zm0 0v40h399900v-40z`,
        lefthook: `M400000 281 H103s-33-11.2-61-33.5S0 197.3 0 164s14.2-61.2 42.5
-83.5C70.8 58.2 104 47 142 47 c16.7 0 25 6.7 25 20 0 12-8.7 18.7-26 20-40 3.3
-68.7 15.7-86 37-10 12-15 25.3-15 40 0 22.7 9.8 40.7 29.5 54 19.7 13.3 43.5 21
 71.5 23h399859zM103 281v-40h399897v40z`,
        leftlinesegment: `M40 281 V428 H0 V94 H40 V241 H400000 v40z
M40 281 V428 H0 V94 H40 V241 H400000 v40z`,
        leftmapsto: `M40 281 V448H0V74H40V241H400000v40z
M40 281 V448H0V74H40V241H400000v40z`,
        leftToFrom: `M0 147h400000v40H0zm0 214c68 40 115.7 95.7 143 167h22c15.3 0 23
-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69-70-101l-7-8h399905v-40H95l7-8
c28.7-32 52-65.7 70-101 10.7-23.3 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 265.3
 68 321 0 361zm0-174v-40h399900v40zm100 154v40h399900v-40z`,
        longequal: `M0 50 h400000 v40H0z m0 194h40000v40H0z
M0 50 h400000 v40H0z m0 194h40000v40H0z`,
        midbrace: `M200428 334
c-100.7-8.3-195.3-44-280-108-55.3-42-101.7-93-139-153l-9-14c-2.7 4-5.7 8.7-9 14
-53.3 86.7-123.7 153-211 199-66.7 36-137.3 56.3-212 62H0V214h199568c178.3-11.7
 311.7-78.3 403-201 6-8 9.7-12 11-12 .7-.7 6.7-1 18-1s17.3.3 18 1c1.3 0 5 4 11
 12 44.7 59.3 101.3 106.3 170 141s145.3 54.3 229 60h199572v120z`,
        midbraceunder: `M199572 214
c100.7 8.3 195.3 44 280 108 55.3 42 101.7 93 139 153l9 14c2.7-4 5.7-8.7 9-14
 53.3-86.7 123.7-153 211-199 66.7-36 137.3-56.3 212-62h199568v120H200432c-178.3
 11.7-311.7 78.3-403 201-6 8-9.7 12-11 12-.7.7-6.7 1-18 1s-17.3-.3-18-1c-1.3 0
-5-4-11-12-44.7-59.3-101.3-106.3-170-141s-145.3-54.3-229-60H0V214z`,
        oiintSize1: `M512.6 71.6c272.6 0 320.3 106.8 320.3 178.2 0 70.8-47.7 177.6
-320.3 177.6S193.1 320.6 193.1 249.8c0-71.4 46.9-178.2 319.5-178.2z
m368.1 178.2c0-86.4-60.9-215.4-368.1-215.4-306.4 0-367.3 129-367.3 215.4 0 85.8
60.9 214.8 367.3 214.8 307.2 0 368.1-129 368.1-214.8z`,
        oiintSize2: `M757.8 100.1c384.7 0 451.1 137.6 451.1 230 0 91.3-66.4 228.8
-451.1 228.8-386.3 0-452.7-137.5-452.7-228.8 0-92.4 66.4-230 452.7-230z
m502.4 230c0-111.2-82.4-277.2-502.4-277.2s-504 166-504 277.2
c0 110 84 276 504 276s502.4-166 502.4-276z`,
        oiiintSize1: `M681.4 71.6c408.9 0 480.5 106.8 480.5 178.2 0 70.8-71.6 177.6
-480.5 177.6S202.1 320.6 202.1 249.8c0-71.4 70.5-178.2 479.3-178.2z
m525.8 178.2c0-86.4-86.8-215.4-525.7-215.4-437.9 0-524.7 129-524.7 215.4 0
85.8 86.8 214.8 524.7 214.8 438.9 0 525.7-129 525.7-214.8z`,
        oiiintSize2: `M1021.2 53c603.6 0 707.8 165.8 707.8 277.2 0 110-104.2 275.8
-707.8 275.8-606 0-710.2-165.8-710.2-275.8C311 218.8 415.2 53 1021.2 53z
m770.4 277.1c0-131.2-126.4-327.6-770.5-327.6S248.4 198.9 248.4 330.1
c0 130 128.8 326.4 772.7 326.4s770.5-196.4 770.5-326.4z`,
        rightarrow: `M0 241v40h399891c-47.3 35.3-84 78-110 128
-16.7 32-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20
 11 8 0 13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7
 39-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85
-40.5-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
 151.7 139 205zm0 0v40h399900v-40z`,
        rightbrace: `M400000 542l
-6 6h-17c-12.7 0-19.3-.3-20-1-4-4-7.3-8.3-10-13-35.3-51.3-80.8-93.8-136.5-127.5
s-117.2-55.8-184.5-66.5c-.7 0-2-.3-4-1-18.7-2.7-76-4.3-172-5H0V214h399571l6 1
c124.7 8 235 61.7 331 161 31.3 33.3 59.7 72.7 85 118l7 13v35z`,
        rightbraceunder: `M399994 0l6 6v35l-6 11c-56 104-135.3 181.3-238 232-57.3
 28.7-117 45-179 50H-300V214h399897c43.3-7 81-15 113-26 100.7-33 179.7-91 237
-174 2.7-5 6-9 10-13 .7-1 7.3-1 20-1h17z`,
        rightgroup: `M0 80h399565c371 0 266.7 149.4 414 180 5.9 1.2 18 0 18 0 2 0
 3-1 3-3v-38c-76-158-257-219-435-219H0z`,
        rightgroupunder: `M0 262h399565c371 0 266.7-149.4 414-180 5.9-1.2 18 0 18
 0 2 0 3 1 3 3v38c-76 158-257 219-435 219H0z`,
        rightharpoon: `M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3
-3.7-15.3-11-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2
-10.7 0-16.7 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58
 69.2 92 94.5zm0 0v40h399900v-40z`,
        rightharpoonplus: `M0 241v40h399993c4.7-4.7 7-9.3 7-14 0-9.3-3.7-15.3-11
-18-92.7-56.7-159-133.7-199-231-3.3-9.3-6-14.7-8-16-2-1.3-7-2-15-2-10.7 0-16.7
 2-18 6-2 2.7-1 9.7 3 21 15.3 42 36.7 81.8 64 119.5 27.3 37.7 58 69.2 92 94.5z
m0 0v40h399900v-40z m100 194v40h399900v-40zm0 0v40h399900v-40z`,
        rightharpoondown: `M399747 511c0 7.3 6.7 11 20 11 8 0 13-.8 15-2.5s4.7-6.8
 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3 8.5-5.8 9.5
-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3-64.7 57-92 95
-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 241v40h399900v-40z`,
        rightharpoondownplus: `M399747 705c0 7.3 6.7 11 20 11 8 0 13-.8
 15-2.5s4.7-6.8 8-15.5c40-94 99.3-166.3 178-217 13.3-8 20.3-12.3 21-13 5.3-3.3
 8.5-5.8 9.5-7.5 1-1.7 1.5-5.2 1.5-10.5s-2.3-10.3-7-15H0v40h399908c-34 25.3
-64.7 57-92 95-27.3 38-48.7 77.7-64 119-3.3 8.7-5 14-5 16zM0 435v40h399900v-40z
m0-194v40h400000v-40zm0 0v40h400000v-40z`,
        righthook: `M399859 241c-764 0 0 0 0 0 40-3.3 68.7-15.7 86-37 10-12 15-25.3
 15-40 0-22.7-9.8-40.7-29.5-54-19.7-13.3-43.5-21-71.5-23-17.3-1.3-26-8-26-20 0
-13.3 8.7-20 26-20 38 0 71 11.2 99 33.5 0 0 7 5.6 21 16.7 14 11.2 21 33.5 21
 66.8s-14 61.2-42 83.5c-28 22.3-61 33.5-99 33.5L0 241z M0 281v-40h399859v40z`,
        rightlinesegment: `M399960 241 V94 h40 V428 h-40 V281 H0 v-40z
M399960 241 V94 h40 V428 h-40 V281 H0 v-40z`,
        rightToFrom: `M400000 167c-70.7-42-118-97.7-142-167h-23c-15.3 0-23 .3-23
 1 0 1.3 5.3 13.7 16 37 18 35.3 41.3 69 70 101l7 8H0v40h399905l-7 8c-28.7 32
-52 65.7-70 101-10.7 23.3-16 35.7-16 37 0 .7 7.7 1 23 1h23c24-69.3 71.3-125 142
-167z M100 147v40h399900v-40zM0 341v40h399900v-40z`,
        twoheadleftarrow: `M0 167c68 40
 115.7 95.7 143 167h22c15.3 0 23-.3 23-1 0-1.3-5.3-13.7-16-37-18-35.3-41.3-69
-70-101l-7-8h125l9 7c50.7 39.3 85 86 103 140h46c0-4.7-6.3-18.7-19-42-18-35.3
-40-67.3-66-96l-9-9h399716v-40H284l9-9c26-28.7 48-60.7 66-96 12.7-23.333 19
-37.333 19-42h-46c-18 54-52.3 100.7-103 140l-9 7H95l7-8c28.7-32 52-65.7 70-101
 10.7-23.333 16-35.7 16-37 0-.7-7.7-1-23-1h-22C115.7 71.3 68 127 0 167z`,
        twoheadrightarrow: `M400000 167
c-68-40-115.7-95.7-143-167h-22c-15.3 0-23 .3-23 1 0 1.3 5.3 13.7 16 37 18 35.3
 41.3 69 70 101l7 8h-125l-9-7c-50.7-39.3-85-86-103-140h-46c0 4.7 6.3 18.7 19 42
 18 35.3 40 67.3 66 96l9 9H0v40h399716l-9 9c-26 28.7-48 60.7-66 96-12.7 23.333
-19 37.333-19 42h46c18-54 52.3-100.7 103-140l9-7h125l-7 8c-28.7 32-52 65.7-70
 101-10.7 23.333-16 35.7-16 37 0 .7 7.7 1 23 1h22c27.3-71.3 75-127 143-167z`,
        tilde1: `M200 55.538c-77 0-168 73.953-177 73.953-3 0-7
-2.175-9-5.437L2 97c-1-2-2-4-2-6 0-4 2-7 5-9l20-12C116 12 171 0 207 0c86 0
 114 68 191 68 78 0 168-68 177-68 4 0 7 2 9 5l12 19c1 2.175 2 4.35 2 6.525 0
 4.35-2 7.613-5 9.788l-19 13.05c-92 63.077-116.937 75.308-183 76.128
-68.267.847-113-73.952-191-73.952z`,
        tilde2: `M344 55.266c-142 0-300.638 81.316-311.5 86.418
-8.01 3.762-22.5 10.91-23.5 5.562L1 120c-1-2-1-3-1-4 0-5 3-9 8-10l18.4-9C160.9
 31.9 283 0 358 0c148 0 188 122 331 122s314-97 326-97c4 0 8 2 10 7l7 21.114
c1 2.14 1 3.21 1 4.28 0 5.347-3 9.626-7 10.696l-22.3 12.622C852.6 158.372 751
 181.476 676 181.476c-149 0-189-126.21-332-126.21z`,
        tilde3: `M786 59C457 59 32 175.242 13 175.242c-6 0-10-3.457
-11-10.37L.15 138c-1-7 3-12 10-13l19.2-6.4C378.4 40.7 634.3 0 804.3 0c337 0
 411.8 157 746.8 157 328 0 754-112 773-112 5 0 10 3 11 9l1 14.075c1 8.066-.697
 16.595-6.697 17.492l-21.052 7.31c-367.9 98.146-609.15 122.696-778.15 122.696
 -338 0-409-156.573-744-156.573z`,
        tilde4: `M786 58C457 58 32 177.487 13 177.487c-6 0-10-3.345
-11-10.035L.15 143c-1-7 3-12 10-13l22-6.7C381.2 35 637.15 0 807.15 0c337 0 409
 177 744 177 328 0 754-127 773-127 5 0 10 3 11 9l1 14.794c1 7.805-3 13.38-9
 14.495l-20.7 5.574c-366.85 99.79-607.3 139.372-776.3 139.372-338 0-409
 -175.236-744-175.236z`,
        vec: `M377 20c0-5.333 1.833-10 5.5-14S391 0 397 0c4.667 0 8.667 1.667 12 5
3.333 2.667 6.667 9 10 19 6.667 24.667 20.333 43.667 41 57 7.333 4.667 11
10.667 11 18 0 6-1 10-3 12s-6.667 5-14 9c-28.667 14.667-53.667 35.667-75 63
-1.333 1.333-3.167 3.5-5.5 6.5s-4 4.833-5 5.5c-1 .667-2.5 1.333-4.5 2s-4.333 1
-7 1c-4.667 0-9.167-1.833-13.5-5.5S337 184 337 178c0-12.667 15.667-32.333 47-59
H213l-171-1c-8.667-6-13-12.333-13-19 0-4.667 4.333-11.333 13-20h359
c-16-25.333-24-45-24-59z`,
        widehat1: `M529 0h5l519 115c5 1 9 5 9 10 0 1-1 2-1 3l-4 22
c-1 5-5 9-11 9h-2L532 67 19 159h-2c-5 0-9-4-11-9l-5-22c-1-6 2-12 8-13z`,
        widehat2: `M1181 0h2l1171 176c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 220h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,
        widehat3: `M1181 0h2l1171 236c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 280h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,
        widehat4: `M1181 0h2l1171 296c6 0 10 5 10 11l-2 23c-1 6-5 10
-11 10h-1L1182 67 15 340h-1c-6 0-10-4-11-10l-2-23c-1-6 4-11 10-11z`,
        widecheck1: `M529,159h5l519,-115c5,-1,9,-5,9,-10c0,-1,-1,-2,-1,-3l-4,-22c-1,
-5,-5,-9,-11,-9h-2l-512,92l-513,-92h-2c-5,0,-9,4,-11,9l-5,22c-1,6,2,12,8,13z`,
        widecheck2: `M1181,220h2l1171,-176c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,153l-1167,-153h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,
        widecheck3: `M1181,280h2l1171,-236c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,213l-1167,-213h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,
        widecheck4: `M1181,340h2l1171,-296c6,0,10,-5,10,-11l-2,-23c-1,-6,-5,-10,
-11,-10h-1l-1168,273l-1167,-273h-1c-6,0,-10,4,-11,10l-2,23c-1,6,4,11,10,11z`,
        baraboveleftarrow: `M400000 620h-399890l3 -3c68.7 -52.7 113.7 -120 135 -202
c4 -14.7 6 -23 6 -25c0 -7.3 -7 -11 -21 -11c-8 0 -13.2 0.8 -15.5 2.5
c-2.3 1.7 -4.2 5.8 -5.5 12.5c-1.3 4.7 -2.7 10.3 -4 17c-12 48.7 -34.8 92 -68.5 130
s-74.2 66.3 -121.5 85c-10 4 -16 7.7 -18 11c0 8.7 6 14.3 18 17c47.3 18.7 87.8 47
121.5 85s56.5 81.3 68.5 130c0.7 2 1.3 5 2 9s1.2 6.7 1.5 8c0.3 1.3 1 3.3 2 6
s2.2 4.5 3.5 5.5c1.3 1 3.3 1.8 6 2.5s6 1 10 1c14 0 21 -3.7 21 -11
c0 -2 -2 -10.3 -6 -25c-20 -79.3 -65 -146.7 -135 -202l-3 -3h399890z
M100 620v40h399900v-40z M0 241v40h399900v-40zM0 241v40h399900v-40z`,
        rightarrowabovebar: `M0 241v40h399891c-47.3 35.3-84 78-110 128-16.7 32
-27.7 63.7-33 95 0 1.3-.2 2.7-.5 4-.3 1.3-.5 2.3-.5 3 0 7.3 6.7 11 20 11 8 0
13.2-.8 15.5-2.5 2.3-1.7 4.2-5.5 5.5-11.5 2-13.3 5.7-27 11-41 14.7-44.7 39
-84.5 73-119.5s73.7-60.2 119-75.5c6-2 9-5.7 9-11s-3-9-9-11c-45.3-15.3-85-40.5
-119-75.5s-58.3-74.8-73-119.5c-4.7-14-8.3-27.3-11-40-1.3-6.7-3.2-10.8-5.5
-12.5-2.3-1.7-7.5-2.5-15.5-2.5-14 0-21 3.7-21 11 0 2 2 10.3 6 25 20.7 83.3 67
151.7 139 205zm96 379h399894v40H0zm0 0h399904v40H0z`,
        baraboveshortleftharpoon: `M507,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17
c2,0.7,5,1,9,1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21
c-32,-87.3,-82.7,-157.7,-152,-211c0,0,-3,-3,-3,-3l399351,0l0,-40
c-398570,0,-399437,0,-399437,0z M593 435 v40 H399500 v-40z
M0 281 v-40 H399908 v40z M0 281 v-40 H399908 v40z`,
        rightharpoonaboveshortbar: `M0,241 l0,40c399126,0,399993,0,399993,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M0 241 v40 H399908 v-40z M0 475 v-40 H399500 v40z M0 475 v-40 H399500 v40z`,
        shortbaraboveleftharpoon: `M7,435c-4,4,-6.3,8.7,-7,14c0,5.3,0.7,9,2,11
c1.3,2,5.3,5.3,12,10c90.7,54,156,130,196,228c3.3,10.7,6.3,16.3,9,17c2,0.7,5,1,9,
1c0,0,5,0,5,0c10.7,0,16.7,-2,18,-6c2,-2.7,1,-9.7,-3,-21c-32,-87.3,-82.7,-157.7,
-152,-211c0,0,-3,-3,-3,-3l399907,0l0,-40c-399126,0,-399993,0,-399993,0z
M93 435 v40 H400000 v-40z M500 241 v40 H400000 v-40z M500 241 v40 H400000 v-40z`,
        shortrightharpoonabovebar: `M53,241l0,40c398570,0,399437,0,399437,0
c4.7,-4.7,7,-9.3,7,-14c0,-9.3,-3.7,-15.3,-11,-18c-92.7,-56.7,-159,-133.7,-199,
-231c-3.3,-9.3,-6,-14.7,-8,-16c-2,-1.3,-7,-2,-15,-2c-10.7,0,-16.7,2,-18,6
c-2,2.7,-1,9.7,3,21c15.3,42,36.7,81.8,64,119.5c27.3,37.7,58,69.2,92,94.5z
M500 241 v40 H399408 v-40z M500 435 v40 H400000 v-40z`
    },
    Me = function(e, t) {
        switch (e) {
            case `lbrack`:
                return `M403 1759 V84 H666 V0 H319 V1759 v` + t + ` v1759 h347 v-84
H403z M403 1759 V0 H319 V1759 v` + t + ` v1759 h84z`;
            case `rbrack`:
                return `M347 1759 V0 H0 V84 H263 V1759 v` + t + ` v1759 H0 v84 H347z
M347 1759 V0 H263 V1759 v` + t + ` v1759 h84z`;
            case `vert`:
                return `M145 15 v585 v` + t + ` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v` + -t + ` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v` + t + ` v585 h43z`;
            case `doublevert`:
                return `M145 15 v585 v` + t + ` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v` + -t + ` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M188 15 H145 v585 v` + t + ` v585 h43z
M367 15 v585 v` + t + ` v585 c2.667,10,9.667,15,21,15
c10,0,16.667,-5,20,-15 v-585 v` + -t + ` v-585 c-2.667,-10,-9.667,-15,-21,-15
c-10,0,-16.667,5,-20,15z M410 15 H367 v585 v` + t + ` v585 h43z`;
            case `lfloor`:
                return `M319 602 V0 H403 V602 v` + t + ` v1715 h263 v84 H319z
MM319 602 V0 H403 V602 v` + t + ` v1715 H319z`;
            case `rfloor`:
                return `M319 602 V0 H403 V602 v` + t + ` v1799 H0 v-84 H319z
MM319 602 V0 H403 V602 v` + t + ` v1715 H319z`;
            case `lceil`:
                return `M403 1759 V84 H666 V0 H319 V1759 v` + t + ` v602 h84z
M403 1759 V0 H319 V1759 v` + t + ` v602 h84z`;
            case `rceil`:
                return `M347 1759 V0 H0 V84 H263 V1759 v` + t + ` v602 h84z
M347 1759 V0 h-84 V1759 v` + t + ` v602 h84z`;
            case `lparen`:
                return `M863,9c0,-2,-2,-5,-6,-9c0,0,-17,0,-17,0c-12.7,0,-19.3,0.3,-20,1
c-5.3,5.3,-10.3,11,-15,17c-242.7,294.7,-395.3,682,-458,1162c-21.3,163.3,-33.3,349,
-36,557 l0,` + (t + 84) + `c0.2,6,0,26,0,60c2,159.3,10,310.7,24,454c53.3,528,210,
949.7,470,1265c4.7,6,9.7,11.7,15,17c0.7,0.7,7,1,19,1c0,0,18,0,18,0c4,-4,6,-7,6,-9
c0,-2.7,-3.3,-8.7,-10,-18c-135.3,-192.7,-235.5,-414.3,-300.5,-665c-65,-250.7,-102.5,
-544.7,-112.5,-882c-2,-104,-3,-167,-3,-189
l0,-` + (t + 92) + `c0,-162.7,5.7,-314,17,-454c20.7,-272,63.7,-513,129,-723c65.3,
-210,155.3,-396.3,270,-559c6.7,-9.3,10,-15.3,10,-18z`;
            case `rparen`:
                return `M76,0c-16.7,0,-25,3,-25,9c0,2,2,6.3,6,13c21.3,28.7,42.3,60.3,
63,95c96.7,156.7,172.8,332.5,228.5,527.5c55.7,195,92.8,416.5,111.5,664.5
c11.3,139.3,17,290.7,17,454c0,28,1.7,43,3.3,45l0,` + (t + 9) + `
c-3,4,-3.3,16.7,-3.3,38c0,162,-5.7,313.7,-17,455c-18.7,248,-55.8,469.3,-111.5,664
c-55.7,194.7,-131.8,370.3,-228.5,527c-20.7,34.7,-41.7,66.3,-63,95c-2,3.3,-4,7,-6,11
c0,7.3,5.7,11,17,11c0,0,11,0,11,0c9.3,0,14.3,-0.3,15,-1c5.3,-5.3,10.3,-11,15,-17
c242.7,-294.7,395.3,-681.7,458,-1161c21.3,-164.7,33.3,-350.7,36,-558
l0,-` + (t + 144) + `c-2,-159.3,-10,-310.7,-24,-454c-53.3,-528,-210,-949.7,
-470,-1265c-4.7,-6,-9.7,-11.7,-15,-17c-0.7,-0.7,-6.7,-1,-18,-1z`;
            default:
                throw Error(`Unknown stretchy delimiter.`)
        }
    },
    Ne = class {
        constructor(e) {
            this.children = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.children = e, this.classes = [], this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = {}
        }
        hasClass(e) {
            return w.contains(this.classes, e)
        }
        toNode() {
            for (var e = document.createDocumentFragment(), t = 0; t < this.children.length; t++) e.appendChild(this.children[t].toNode());
            return e
        }
        toMarkup() {
            for (var e = ``, t = 0; t < this.children.length; t++) e += this.children[t].toMarkup();
            return e
        }
        toText() {
            return this.children.map(e => e.toText()).join(``)
        }
    },
    Pe = {
        "AMS-Regular": {
            32: [0, 0, 0, 0, .25],
            65: [0, .68889, 0, 0, .72222],
            66: [0, .68889, 0, 0, .66667],
            67: [0, .68889, 0, 0, .72222],
            68: [0, .68889, 0, 0, .72222],
            69: [0, .68889, 0, 0, .66667],
            70: [0, .68889, 0, 0, .61111],
            71: [0, .68889, 0, 0, .77778],
            72: [0, .68889, 0, 0, .77778],
            73: [0, .68889, 0, 0, .38889],
            74: [.16667, .68889, 0, 0, .5],
            75: [0, .68889, 0, 0, .77778],
            76: [0, .68889, 0, 0, .66667],
            77: [0, .68889, 0, 0, .94445],
            78: [0, .68889, 0, 0, .72222],
            79: [.16667, .68889, 0, 0, .77778],
            80: [0, .68889, 0, 0, .61111],
            81: [.16667, .68889, 0, 0, .77778],
            82: [0, .68889, 0, 0, .72222],
            83: [0, .68889, 0, 0, .55556],
            84: [0, .68889, 0, 0, .66667],
            85: [0, .68889, 0, 0, .72222],
            86: [0, .68889, 0, 0, .72222],
            87: [0, .68889, 0, 0, 1],
            88: [0, .68889, 0, 0, .72222],
            89: [0, .68889, 0, 0, .72222],
            90: [0, .68889, 0, 0, .66667],
            107: [0, .68889, 0, 0, .55556],
            160: [0, 0, 0, 0, .25],
            165: [0, .675, .025, 0, .75],
            174: [.15559, .69224, 0, 0, .94666],
            240: [0, .68889, 0, 0, .55556],
            295: [0, .68889, 0, 0, .54028],
            710: [0, .825, 0, 0, 2.33334],
            732: [0, .9, 0, 0, 2.33334],
            770: [0, .825, 0, 0, 2.33334],
            771: [0, .9, 0, 0, 2.33334],
            989: [.08167, .58167, 0, 0, .77778],
            1008: [0, .43056, .04028, 0, .66667],
            8245: [0, .54986, 0, 0, .275],
            8463: [0, .68889, 0, 0, .54028],
            8487: [0, .68889, 0, 0, .72222],
            8498: [0, .68889, 0, 0, .55556],
            8502: [0, .68889, 0, 0, .66667],
            8503: [0, .68889, 0, 0, .44445],
            8504: [0, .68889, 0, 0, .66667],
            8513: [0, .68889, 0, 0, .63889],
            8592: [-.03598, .46402, 0, 0, .5],
            8594: [-.03598, .46402, 0, 0, .5],
            8602: [-.13313, .36687, 0, 0, 1],
            8603: [-.13313, .36687, 0, 0, 1],
            8606: [.01354, .52239, 0, 0, 1],
            8608: [.01354, .52239, 0, 0, 1],
            8610: [.01354, .52239, 0, 0, 1.11111],
            8611: [.01354, .52239, 0, 0, 1.11111],
            8619: [0, .54986, 0, 0, 1],
            8620: [0, .54986, 0, 0, 1],
            8621: [-.13313, .37788, 0, 0, 1.38889],
            8622: [-.13313, .36687, 0, 0, 1],
            8624: [0, .69224, 0, 0, .5],
            8625: [0, .69224, 0, 0, .5],
            8630: [0, .43056, 0, 0, 1],
            8631: [0, .43056, 0, 0, 1],
            8634: [.08198, .58198, 0, 0, .77778],
            8635: [.08198, .58198, 0, 0, .77778],
            8638: [.19444, .69224, 0, 0, .41667],
            8639: [.19444, .69224, 0, 0, .41667],
            8642: [.19444, .69224, 0, 0, .41667],
            8643: [.19444, .69224, 0, 0, .41667],
            8644: [.1808, .675, 0, 0, 1],
            8646: [.1808, .675, 0, 0, 1],
            8647: [.1808, .675, 0, 0, 1],
            8648: [.19444, .69224, 0, 0, .83334],
            8649: [.1808, .675, 0, 0, 1],
            8650: [.19444, .69224, 0, 0, .83334],
            8651: [.01354, .52239, 0, 0, 1],
            8652: [.01354, .52239, 0, 0, 1],
            8653: [-.13313, .36687, 0, 0, 1],
            8654: [-.13313, .36687, 0, 0, 1],
            8655: [-.13313, .36687, 0, 0, 1],
            8666: [.13667, .63667, 0, 0, 1],
            8667: [.13667, .63667, 0, 0, 1],
            8669: [-.13313, .37788, 0, 0, 1],
            8672: [-.064, .437, 0, 0, 1.334],
            8674: [-.064, .437, 0, 0, 1.334],
            8705: [0, .825, 0, 0, .5],
            8708: [0, .68889, 0, 0, .55556],
            8709: [.08167, .58167, 0, 0, .77778],
            8717: [0, .43056, 0, 0, .42917],
            8722: [-.03598, .46402, 0, 0, .5],
            8724: [.08198, .69224, 0, 0, .77778],
            8726: [.08167, .58167, 0, 0, .77778],
            8733: [0, .69224, 0, 0, .77778],
            8736: [0, .69224, 0, 0, .72222],
            8737: [0, .69224, 0, 0, .72222],
            8738: [.03517, .52239, 0, 0, .72222],
            8739: [.08167, .58167, 0, 0, .22222],
            8740: [.25142, .74111, 0, 0, .27778],
            8741: [.08167, .58167, 0, 0, .38889],
            8742: [.25142, .74111, 0, 0, .5],
            8756: [0, .69224, 0, 0, .66667],
            8757: [0, .69224, 0, 0, .66667],
            8764: [-.13313, .36687, 0, 0, .77778],
            8765: [-.13313, .37788, 0, 0, .77778],
            8769: [-.13313, .36687, 0, 0, .77778],
            8770: [-.03625, .46375, 0, 0, .77778],
            8774: [.30274, .79383, 0, 0, .77778],
            8776: [-.01688, .48312, 0, 0, .77778],
            8778: [.08167, .58167, 0, 0, .77778],
            8782: [.06062, .54986, 0, 0, .77778],
            8783: [.06062, .54986, 0, 0, .77778],
            8785: [.08198, .58198, 0, 0, .77778],
            8786: [.08198, .58198, 0, 0, .77778],
            8787: [.08198, .58198, 0, 0, .77778],
            8790: [0, .69224, 0, 0, .77778],
            8791: [.22958, .72958, 0, 0, .77778],
            8796: [.08198, .91667, 0, 0, .77778],
            8806: [.25583, .75583, 0, 0, .77778],
            8807: [.25583, .75583, 0, 0, .77778],
            8808: [.25142, .75726, 0, 0, .77778],
            8809: [.25142, .75726, 0, 0, .77778],
            8812: [.25583, .75583, 0, 0, .5],
            8814: [.20576, .70576, 0, 0, .77778],
            8815: [.20576, .70576, 0, 0, .77778],
            8816: [.30274, .79383, 0, 0, .77778],
            8817: [.30274, .79383, 0, 0, .77778],
            8818: [.22958, .72958, 0, 0, .77778],
            8819: [.22958, .72958, 0, 0, .77778],
            8822: [.1808, .675, 0, 0, .77778],
            8823: [.1808, .675, 0, 0, .77778],
            8828: [.13667, .63667, 0, 0, .77778],
            8829: [.13667, .63667, 0, 0, .77778],
            8830: [.22958, .72958, 0, 0, .77778],
            8831: [.22958, .72958, 0, 0, .77778],
            8832: [.20576, .70576, 0, 0, .77778],
            8833: [.20576, .70576, 0, 0, .77778],
            8840: [.30274, .79383, 0, 0, .77778],
            8841: [.30274, .79383, 0, 0, .77778],
            8842: [.13597, .63597, 0, 0, .77778],
            8843: [.13597, .63597, 0, 0, .77778],
            8847: [.03517, .54986, 0, 0, .77778],
            8848: [.03517, .54986, 0, 0, .77778],
            8858: [.08198, .58198, 0, 0, .77778],
            8859: [.08198, .58198, 0, 0, .77778],
            8861: [.08198, .58198, 0, 0, .77778],
            8862: [0, .675, 0, 0, .77778],
            8863: [0, .675, 0, 0, .77778],
            8864: [0, .675, 0, 0, .77778],
            8865: [0, .675, 0, 0, .77778],
            8872: [0, .69224, 0, 0, .61111],
            8873: [0, .69224, 0, 0, .72222],
            8874: [0, .69224, 0, 0, .88889],
            8876: [0, .68889, 0, 0, .61111],
            8877: [0, .68889, 0, 0, .61111],
            8878: [0, .68889, 0, 0, .72222],
            8879: [0, .68889, 0, 0, .72222],
            8882: [.03517, .54986, 0, 0, .77778],
            8883: [.03517, .54986, 0, 0, .77778],
            8884: [.13667, .63667, 0, 0, .77778],
            8885: [.13667, .63667, 0, 0, .77778],
            8888: [0, .54986, 0, 0, 1.11111],
            8890: [.19444, .43056, 0, 0, .55556],
            8891: [.19444, .69224, 0, 0, .61111],
            8892: [.19444, .69224, 0, 0, .61111],
            8901: [0, .54986, 0, 0, .27778],
            8903: [.08167, .58167, 0, 0, .77778],
            8905: [.08167, .58167, 0, 0, .77778],
            8906: [.08167, .58167, 0, 0, .77778],
            8907: [0, .69224, 0, 0, .77778],
            8908: [0, .69224, 0, 0, .77778],
            8909: [-.03598, .46402, 0, 0, .77778],
            8910: [0, .54986, 0, 0, .76042],
            8911: [0, .54986, 0, 0, .76042],
            8912: [.03517, .54986, 0, 0, .77778],
            8913: [.03517, .54986, 0, 0, .77778],
            8914: [0, .54986, 0, 0, .66667],
            8915: [0, .54986, 0, 0, .66667],
            8916: [0, .69224, 0, 0, .66667],
            8918: [.0391, .5391, 0, 0, .77778],
            8919: [.0391, .5391, 0, 0, .77778],
            8920: [.03517, .54986, 0, 0, 1.33334],
            8921: [.03517, .54986, 0, 0, 1.33334],
            8922: [.38569, .88569, 0, 0, .77778],
            8923: [.38569, .88569, 0, 0, .77778],
            8926: [.13667, .63667, 0, 0, .77778],
            8927: [.13667, .63667, 0, 0, .77778],
            8928: [.30274, .79383, 0, 0, .77778],
            8929: [.30274, .79383, 0, 0, .77778],
            8934: [.23222, .74111, 0, 0, .77778],
            8935: [.23222, .74111, 0, 0, .77778],
            8936: [.23222, .74111, 0, 0, .77778],
            8937: [.23222, .74111, 0, 0, .77778],
            8938: [.20576, .70576, 0, 0, .77778],
            8939: [.20576, .70576, 0, 0, .77778],
            8940: [.30274, .79383, 0, 0, .77778],
            8941: [.30274, .79383, 0, 0, .77778],
            8994: [.19444, .69224, 0, 0, .77778],
            8995: [.19444, .69224, 0, 0, .77778],
            9416: [.15559, .69224, 0, 0, .90222],
            9484: [0, .69224, 0, 0, .5],
            9488: [0, .69224, 0, 0, .5],
            9492: [0, .37788, 0, 0, .5],
            9496: [0, .37788, 0, 0, .5],
            9585: [.19444, .68889, 0, 0, .88889],
            9586: [.19444, .74111, 0, 0, .88889],
            9632: [0, .675, 0, 0, .77778],
            9633: [0, .675, 0, 0, .77778],
            9650: [0, .54986, 0, 0, .72222],
            9651: [0, .54986, 0, 0, .72222],
            9654: [.03517, .54986, 0, 0, .77778],
            9660: [0, .54986, 0, 0, .72222],
            9661: [0, .54986, 0, 0, .72222],
            9664: [.03517, .54986, 0, 0, .77778],
            9674: [.11111, .69224, 0, 0, .66667],
            9733: [.19444, .69224, 0, 0, .94445],
            10003: [0, .69224, 0, 0, .83334],
            10016: [0, .69224, 0, 0, .83334],
            10731: [.11111, .69224, 0, 0, .66667],
            10846: [.19444, .75583, 0, 0, .61111],
            10877: [.13667, .63667, 0, 0, .77778],
            10878: [.13667, .63667, 0, 0, .77778],
            10885: [.25583, .75583, 0, 0, .77778],
            10886: [.25583, .75583, 0, 0, .77778],
            10887: [.13597, .63597, 0, 0, .77778],
            10888: [.13597, .63597, 0, 0, .77778],
            10889: [.26167, .75726, 0, 0, .77778],
            10890: [.26167, .75726, 0, 0, .77778],
            10891: [.48256, .98256, 0, 0, .77778],
            10892: [.48256, .98256, 0, 0, .77778],
            10901: [.13667, .63667, 0, 0, .77778],
            10902: [.13667, .63667, 0, 0, .77778],
            10933: [.25142, .75726, 0, 0, .77778],
            10934: [.25142, .75726, 0, 0, .77778],
            10935: [.26167, .75726, 0, 0, .77778],
            10936: [.26167, .75726, 0, 0, .77778],
            10937: [.26167, .75726, 0, 0, .77778],
            10938: [.26167, .75726, 0, 0, .77778],
            10949: [.25583, .75583, 0, 0, .77778],
            10950: [.25583, .75583, 0, 0, .77778],
            10955: [.28481, .79383, 0, 0, .77778],
            10956: [.28481, .79383, 0, 0, .77778],
            57350: [.08167, .58167, 0, 0, .22222],
            57351: [.08167, .58167, 0, 0, .38889],
            57352: [.08167, .58167, 0, 0, .77778],
            57353: [0, .43056, .04028, 0, .66667],
            57356: [.25142, .75726, 0, 0, .77778],
            57357: [.25142, .75726, 0, 0, .77778],
            57358: [.41951, .91951, 0, 0, .77778],
            57359: [.30274, .79383, 0, 0, .77778],
            57360: [.30274, .79383, 0, 0, .77778],
            57361: [.41951, .91951, 0, 0, .77778],
            57366: [.25142, .75726, 0, 0, .77778],
            57367: [.25142, .75726, 0, 0, .77778],
            57368: [.25142, .75726, 0, 0, .77778],
            57369: [.25142, .75726, 0, 0, .77778],
            57370: [.13597, .63597, 0, 0, .77778],
            57371: [.13597, .63597, 0, 0, .77778]
        },
        "Caligraphic-Regular": {
            32: [0, 0, 0, 0, .25],
            65: [0, .68333, 0, .19445, .79847],
            66: [0, .68333, .03041, .13889, .65681],
            67: [0, .68333, .05834, .13889, .52653],
            68: [0, .68333, .02778, .08334, .77139],
            69: [0, .68333, .08944, .11111, .52778],
            70: [0, .68333, .09931, .11111, .71875],
            71: [.09722, .68333, .0593, .11111, .59487],
            72: [0, .68333, .00965, .11111, .84452],
            73: [0, .68333, .07382, 0, .54452],
            74: [.09722, .68333, .18472, .16667, .67778],
            75: [0, .68333, .01445, .05556, .76195],
            76: [0, .68333, 0, .13889, .68972],
            77: [0, .68333, 0, .13889, 1.2009],
            78: [0, .68333, .14736, .08334, .82049],
            79: [0, .68333, .02778, .11111, .79611],
            80: [0, .68333, .08222, .08334, .69556],
            81: [.09722, .68333, 0, .11111, .81667],
            82: [0, .68333, 0, .08334, .8475],
            83: [0, .68333, .075, .13889, .60556],
            84: [0, .68333, .25417, 0, .54464],
            85: [0, .68333, .09931, .08334, .62583],
            86: [0, .68333, .08222, 0, .61278],
            87: [0, .68333, .08222, .08334, .98778],
            88: [0, .68333, .14643, .13889, .7133],
            89: [.09722, .68333, .08222, .08334, .66834],
            90: [0, .68333, .07944, .13889, .72473],
            160: [0, 0, 0, 0, .25]
        },
        "Fraktur-Regular": {
            32: [0, 0, 0, 0, .25],
            33: [0, .69141, 0, 0, .29574],
            34: [0, .69141, 0, 0, .21471],
            38: [0, .69141, 0, 0, .73786],
            39: [0, .69141, 0, 0, .21201],
            40: [.24982, .74947, 0, 0, .38865],
            41: [.24982, .74947, 0, 0, .38865],
            42: [0, .62119, 0, 0, .27764],
            43: [.08319, .58283, 0, 0, .75623],
            44: [0, .10803, 0, 0, .27764],
            45: [.08319, .58283, 0, 0, .75623],
            46: [0, .10803, 0, 0, .27764],
            47: [.24982, .74947, 0, 0, .50181],
            48: [0, .47534, 0, 0, .50181],
            49: [0, .47534, 0, 0, .50181],
            50: [0, .47534, 0, 0, .50181],
            51: [.18906, .47534, 0, 0, .50181],
            52: [.18906, .47534, 0, 0, .50181],
            53: [.18906, .47534, 0, 0, .50181],
            54: [0, .69141, 0, 0, .50181],
            55: [.18906, .47534, 0, 0, .50181],
            56: [0, .69141, 0, 0, .50181],
            57: [.18906, .47534, 0, 0, .50181],
            58: [0, .47534, 0, 0, .21606],
            59: [.12604, .47534, 0, 0, .21606],
            61: [-.13099, .36866, 0, 0, .75623],
            63: [0, .69141, 0, 0, .36245],
            65: [0, .69141, 0, 0, .7176],
            66: [0, .69141, 0, 0, .88397],
            67: [0, .69141, 0, 0, .61254],
            68: [0, .69141, 0, 0, .83158],
            69: [0, .69141, 0, 0, .66278],
            70: [.12604, .69141, 0, 0, .61119],
            71: [0, .69141, 0, 0, .78539],
            72: [.06302, .69141, 0, 0, .7203],
            73: [0, .69141, 0, 0, .55448],
            74: [.12604, .69141, 0, 0, .55231],
            75: [0, .69141, 0, 0, .66845],
            76: [0, .69141, 0, 0, .66602],
            77: [0, .69141, 0, 0, 1.04953],
            78: [0, .69141, 0, 0, .83212],
            79: [0, .69141, 0, 0, .82699],
            80: [.18906, .69141, 0, 0, .82753],
            81: [.03781, .69141, 0, 0, .82699],
            82: [0, .69141, 0, 0, .82807],
            83: [0, .69141, 0, 0, .82861],
            84: [0, .69141, 0, 0, .66899],
            85: [0, .69141, 0, 0, .64576],
            86: [0, .69141, 0, 0, .83131],
            87: [0, .69141, 0, 0, 1.04602],
            88: [0, .69141, 0, 0, .71922],
            89: [.18906, .69141, 0, 0, .83293],
            90: [.12604, .69141, 0, 0, .60201],
            91: [.24982, .74947, 0, 0, .27764],
            93: [.24982, .74947, 0, 0, .27764],
            94: [0, .69141, 0, 0, .49965],
            97: [0, .47534, 0, 0, .50046],
            98: [0, .69141, 0, 0, .51315],
            99: [0, .47534, 0, 0, .38946],
            100: [0, .62119, 0, 0, .49857],
            101: [0, .47534, 0, 0, .40053],
            102: [.18906, .69141, 0, 0, .32626],
            103: [.18906, .47534, 0, 0, .5037],
            104: [.18906, .69141, 0, 0, .52126],
            105: [0, .69141, 0, 0, .27899],
            106: [0, .69141, 0, 0, .28088],
            107: [0, .69141, 0, 0, .38946],
            108: [0, .69141, 0, 0, .27953],
            109: [0, .47534, 0, 0, .76676],
            110: [0, .47534, 0, 0, .52666],
            111: [0, .47534, 0, 0, .48885],
            112: [.18906, .52396, 0, 0, .50046],
            113: [.18906, .47534, 0, 0, .48912],
            114: [0, .47534, 0, 0, .38919],
            115: [0, .47534, 0, 0, .44266],
            116: [0, .62119, 0, 0, .33301],
            117: [0, .47534, 0, 0, .5172],
            118: [0, .52396, 0, 0, .5118],
            119: [0, .52396, 0, 0, .77351],
            120: [.18906, .47534, 0, 0, .38865],
            121: [.18906, .47534, 0, 0, .49884],
            122: [.18906, .47534, 0, 0, .39054],
            160: [0, 0, 0, 0, .25],
            8216: [0, .69141, 0, 0, .21471],
            8217: [0, .69141, 0, 0, .21471],
            58112: [0, .62119, 0, 0, .49749],
            58113: [0, .62119, 0, 0, .4983],
            58114: [.18906, .69141, 0, 0, .33328],
            58115: [.18906, .69141, 0, 0, .32923],
            58116: [.18906, .47534, 0, 0, .50343],
            58117: [0, .69141, 0, 0, .33301],
            58118: [0, .62119, 0, 0, .33409],
            58119: [0, .47534, 0, 0, .50073]
        },
        "Main-Bold": {
            32: [0, 0, 0, 0, .25],
            33: [0, .69444, 0, 0, .35],
            34: [0, .69444, 0, 0, .60278],
            35: [.19444, .69444, 0, 0, .95833],
            36: [.05556, .75, 0, 0, .575],
            37: [.05556, .75, 0, 0, .95833],
            38: [0, .69444, 0, 0, .89444],
            39: [0, .69444, 0, 0, .31944],
            40: [.25, .75, 0, 0, .44722],
            41: [.25, .75, 0, 0, .44722],
            42: [0, .75, 0, 0, .575],
            43: [.13333, .63333, 0, 0, .89444],
            44: [.19444, .15556, 0, 0, .31944],
            45: [0, .44444, 0, 0, .38333],
            46: [0, .15556, 0, 0, .31944],
            47: [.25, .75, 0, 0, .575],
            48: [0, .64444, 0, 0, .575],
            49: [0, .64444, 0, 0, .575],
            50: [0, .64444, 0, 0, .575],
            51: [0, .64444, 0, 0, .575],
            52: [0, .64444, 0, 0, .575],
            53: [0, .64444, 0, 0, .575],
            54: [0, .64444, 0, 0, .575],
            55: [0, .64444, 0, 0, .575],
            56: [0, .64444, 0, 0, .575],
            57: [0, .64444, 0, 0, .575],
            58: [0, .44444, 0, 0, .31944],
            59: [.19444, .44444, 0, 0, .31944],
            60: [.08556, .58556, 0, 0, .89444],
            61: [-.10889, .39111, 0, 0, .89444],
            62: [.08556, .58556, 0, 0, .89444],
            63: [0, .69444, 0, 0, .54305],
            64: [0, .69444, 0, 0, .89444],
            65: [0, .68611, 0, 0, .86944],
            66: [0, .68611, 0, 0, .81805],
            67: [0, .68611, 0, 0, .83055],
            68: [0, .68611, 0, 0, .88194],
            69: [0, .68611, 0, 0, .75555],
            70: [0, .68611, 0, 0, .72361],
            71: [0, .68611, 0, 0, .90416],
            72: [0, .68611, 0, 0, .9],
            73: [0, .68611, 0, 0, .43611],
            74: [0, .68611, 0, 0, .59444],
            75: [0, .68611, 0, 0, .90138],
            76: [0, .68611, 0, 0, .69166],
            77: [0, .68611, 0, 0, 1.09166],
            78: [0, .68611, 0, 0, .9],
            79: [0, .68611, 0, 0, .86388],
            80: [0, .68611, 0, 0, .78611],
            81: [.19444, .68611, 0, 0, .86388],
            82: [0, .68611, 0, 0, .8625],
            83: [0, .68611, 0, 0, .63889],
            84: [0, .68611, 0, 0, .8],
            85: [0, .68611, 0, 0, .88472],
            86: [0, .68611, .01597, 0, .86944],
            87: [0, .68611, .01597, 0, 1.18888],
            88: [0, .68611, 0, 0, .86944],
            89: [0, .68611, .02875, 0, .86944],
            90: [0, .68611, 0, 0, .70277],
            91: [.25, .75, 0, 0, .31944],
            92: [.25, .75, 0, 0, .575],
            93: [.25, .75, 0, 0, .31944],
            94: [0, .69444, 0, 0, .575],
            95: [.31, .13444, .03194, 0, .575],
            97: [0, .44444, 0, 0, .55902],
            98: [0, .69444, 0, 0, .63889],
            99: [0, .44444, 0, 0, .51111],
            100: [0, .69444, 0, 0, .63889],
            101: [0, .44444, 0, 0, .52708],
            102: [0, .69444, .10903, 0, .35139],
            103: [.19444, .44444, .01597, 0, .575],
            104: [0, .69444, 0, 0, .63889],
            105: [0, .69444, 0, 0, .31944],
            106: [.19444, .69444, 0, 0, .35139],
            107: [0, .69444, 0, 0, .60694],
            108: [0, .69444, 0, 0, .31944],
            109: [0, .44444, 0, 0, .95833],
            110: [0, .44444, 0, 0, .63889],
            111: [0, .44444, 0, 0, .575],
            112: [.19444, .44444, 0, 0, .63889],
            113: [.19444, .44444, 0, 0, .60694],
            114: [0, .44444, 0, 0, .47361],
            115: [0, .44444, 0, 0, .45361],
            116: [0, .63492, 0, 0, .44722],
            117: [0, .44444, 0, 0, .63889],
            118: [0, .44444, .01597, 0, .60694],
            119: [0, .44444, .01597, 0, .83055],
            120: [0, .44444, 0, 0, .60694],
            121: [.19444, .44444, .01597, 0, .60694],
            122: [0, .44444, 0, 0, .51111],
            123: [.25, .75, 0, 0, .575],
            124: [.25, .75, 0, 0, .31944],
            125: [.25, .75, 0, 0, .575],
            126: [.35, .34444, 0, 0, .575],
            160: [0, 0, 0, 0, .25],
            163: [0, .69444, 0, 0, .86853],
            168: [0, .69444, 0, 0, .575],
            172: [0, .44444, 0, 0, .76666],
            176: [0, .69444, 0, 0, .86944],
            177: [.13333, .63333, 0, 0, .89444],
            184: [.17014, 0, 0, 0, .51111],
            198: [0, .68611, 0, 0, 1.04166],
            215: [.13333, .63333, 0, 0, .89444],
            216: [.04861, .73472, 0, 0, .89444],
            223: [0, .69444, 0, 0, .59722],
            230: [0, .44444, 0, 0, .83055],
            247: [.13333, .63333, 0, 0, .89444],
            248: [.09722, .54167, 0, 0, .575],
            305: [0, .44444, 0, 0, .31944],
            338: [0, .68611, 0, 0, 1.16944],
            339: [0, .44444, 0, 0, .89444],
            567: [.19444, .44444, 0, 0, .35139],
            710: [0, .69444, 0, 0, .575],
            711: [0, .63194, 0, 0, .575],
            713: [0, .59611, 0, 0, .575],
            714: [0, .69444, 0, 0, .575],
            715: [0, .69444, 0, 0, .575],
            728: [0, .69444, 0, 0, .575],
            729: [0, .69444, 0, 0, .31944],
            730: [0, .69444, 0, 0, .86944],
            732: [0, .69444, 0, 0, .575],
            733: [0, .69444, 0, 0, .575],
            915: [0, .68611, 0, 0, .69166],
            916: [0, .68611, 0, 0, .95833],
            920: [0, .68611, 0, 0, .89444],
            923: [0, .68611, 0, 0, .80555],
            926: [0, .68611, 0, 0, .76666],
            928: [0, .68611, 0, 0, .9],
            931: [0, .68611, 0, 0, .83055],
            933: [0, .68611, 0, 0, .89444],
            934: [0, .68611, 0, 0, .83055],
            936: [0, .68611, 0, 0, .89444],
            937: [0, .68611, 0, 0, .83055],
            8211: [0, .44444, .03194, 0, .575],
            8212: [0, .44444, .03194, 0, 1.14999],
            8216: [0, .69444, 0, 0, .31944],
            8217: [0, .69444, 0, 0, .31944],
            8220: [0, .69444, 0, 0, .60278],
            8221: [0, .69444, 0, 0, .60278],
            8224: [.19444, .69444, 0, 0, .51111],
            8225: [.19444, .69444, 0, 0, .51111],
            8242: [0, .55556, 0, 0, .34444],
            8407: [0, .72444, .15486, 0, .575],
            8463: [0, .69444, 0, 0, .66759],
            8465: [0, .69444, 0, 0, .83055],
            8467: [0, .69444, 0, 0, .47361],
            8472: [.19444, .44444, 0, 0, .74027],
            8476: [0, .69444, 0, 0, .83055],
            8501: [0, .69444, 0, 0, .70277],
            8592: [-.10889, .39111, 0, 0, 1.14999],
            8593: [.19444, .69444, 0, 0, .575],
            8594: [-.10889, .39111, 0, 0, 1.14999],
            8595: [.19444, .69444, 0, 0, .575],
            8596: [-.10889, .39111, 0, 0, 1.14999],
            8597: [.25, .75, 0, 0, .575],
            8598: [.19444, .69444, 0, 0, 1.14999],
            8599: [.19444, .69444, 0, 0, 1.14999],
            8600: [.19444, .69444, 0, 0, 1.14999],
            8601: [.19444, .69444, 0, 0, 1.14999],
            8636: [-.10889, .39111, 0, 0, 1.14999],
            8637: [-.10889, .39111, 0, 0, 1.14999],
            8640: [-.10889, .39111, 0, 0, 1.14999],
            8641: [-.10889, .39111, 0, 0, 1.14999],
            8656: [-.10889, .39111, 0, 0, 1.14999],
            8657: [.19444, .69444, 0, 0, .70277],
            8658: [-.10889, .39111, 0, 0, 1.14999],
            8659: [.19444, .69444, 0, 0, .70277],
            8660: [-.10889, .39111, 0, 0, 1.14999],
            8661: [.25, .75, 0, 0, .70277],
            8704: [0, .69444, 0, 0, .63889],
            8706: [0, .69444, .06389, 0, .62847],
            8707: [0, .69444, 0, 0, .63889],
            8709: [.05556, .75, 0, 0, .575],
            8711: [0, .68611, 0, 0, .95833],
            8712: [.08556, .58556, 0, 0, .76666],
            8715: [.08556, .58556, 0, 0, .76666],
            8722: [.13333, .63333, 0, 0, .89444],
            8723: [.13333, .63333, 0, 0, .89444],
            8725: [.25, .75, 0, 0, .575],
            8726: [.25, .75, 0, 0, .575],
            8727: [-.02778, .47222, 0, 0, .575],
            8728: [-.02639, .47361, 0, 0, .575],
            8729: [-.02639, .47361, 0, 0, .575],
            8730: [.18, .82, 0, 0, .95833],
            8733: [0, .44444, 0, 0, .89444],
            8734: [0, .44444, 0, 0, 1.14999],
            8736: [0, .69224, 0, 0, .72222],
            8739: [.25, .75, 0, 0, .31944],
            8741: [.25, .75, 0, 0, .575],
            8743: [0, .55556, 0, 0, .76666],
            8744: [0, .55556, 0, 0, .76666],
            8745: [0, .55556, 0, 0, .76666],
            8746: [0, .55556, 0, 0, .76666],
            8747: [.19444, .69444, .12778, 0, .56875],
            8764: [-.10889, .39111, 0, 0, .89444],
            8768: [.19444, .69444, 0, 0, .31944],
            8771: [.00222, .50222, 0, 0, .89444],
            8773: [.027, .638, 0, 0, .894],
            8776: [.02444, .52444, 0, 0, .89444],
            8781: [.00222, .50222, 0, 0, .89444],
            8801: [.00222, .50222, 0, 0, .89444],
            8804: [.19667, .69667, 0, 0, .89444],
            8805: [.19667, .69667, 0, 0, .89444],
            8810: [.08556, .58556, 0, 0, 1.14999],
            8811: [.08556, .58556, 0, 0, 1.14999],
            8826: [.08556, .58556, 0, 0, .89444],
            8827: [.08556, .58556, 0, 0, .89444],
            8834: [.08556, .58556, 0, 0, .89444],
            8835: [.08556, .58556, 0, 0, .89444],
            8838: [.19667, .69667, 0, 0, .89444],
            8839: [.19667, .69667, 0, 0, .89444],
            8846: [0, .55556, 0, 0, .76666],
            8849: [.19667, .69667, 0, 0, .89444],
            8850: [.19667, .69667, 0, 0, .89444],
            8851: [0, .55556, 0, 0, .76666],
            8852: [0, .55556, 0, 0, .76666],
            8853: [.13333, .63333, 0, 0, .89444],
            8854: [.13333, .63333, 0, 0, .89444],
            8855: [.13333, .63333, 0, 0, .89444],
            8856: [.13333, .63333, 0, 0, .89444],
            8857: [.13333, .63333, 0, 0, .89444],
            8866: [0, .69444, 0, 0, .70277],
            8867: [0, .69444, 0, 0, .70277],
            8868: [0, .69444, 0, 0, .89444],
            8869: [0, .69444, 0, 0, .89444],
            8900: [-.02639, .47361, 0, 0, .575],
            8901: [-.02639, .47361, 0, 0, .31944],
            8902: [-.02778, .47222, 0, 0, .575],
            8968: [.25, .75, 0, 0, .51111],
            8969: [.25, .75, 0, 0, .51111],
            8970: [.25, .75, 0, 0, .51111],
            8971: [.25, .75, 0, 0, .51111],
            8994: [-.13889, .36111, 0, 0, 1.14999],
            8995: [-.13889, .36111, 0, 0, 1.14999],
            9651: [.19444, .69444, 0, 0, 1.02222],
            9657: [-.02778, .47222, 0, 0, .575],
            9661: [.19444, .69444, 0, 0, 1.02222],
            9667: [-.02778, .47222, 0, 0, .575],
            9711: [.19444, .69444, 0, 0, 1.14999],
            9824: [.12963, .69444, 0, 0, .89444],
            9825: [.12963, .69444, 0, 0, .89444],
            9826: [.12963, .69444, 0, 0, .89444],
            9827: [.12963, .69444, 0, 0, .89444],
            9837: [0, .75, 0, 0, .44722],
            9838: [.19444, .69444, 0, 0, .44722],
            9839: [.19444, .69444, 0, 0, .44722],
            10216: [.25, .75, 0, 0, .44722],
            10217: [.25, .75, 0, 0, .44722],
            10815: [0, .68611, 0, 0, .9],
            10927: [.19667, .69667, 0, 0, .89444],
            10928: [.19667, .69667, 0, 0, .89444],
            57376: [.19444, .69444, 0, 0, 0]
        },
        "Main-BoldItalic": {
            32: [0, 0, 0, 0, .25],
            33: [0, .69444, .11417, 0, .38611],
            34: [0, .69444, .07939, 0, .62055],
            35: [.19444, .69444, .06833, 0, .94444],
            37: [.05556, .75, .12861, 0, .94444],
            38: [0, .69444, .08528, 0, .88555],
            39: [0, .69444, .12945, 0, .35555],
            40: [.25, .75, .15806, 0, .47333],
            41: [.25, .75, .03306, 0, .47333],
            42: [0, .75, .14333, 0, .59111],
            43: [.10333, .60333, .03306, 0, .88555],
            44: [.19444, .14722, 0, 0, .35555],
            45: [0, .44444, .02611, 0, .41444],
            46: [0, .14722, 0, 0, .35555],
            47: [.25, .75, .15806, 0, .59111],
            48: [0, .64444, .13167, 0, .59111],
            49: [0, .64444, .13167, 0, .59111],
            50: [0, .64444, .13167, 0, .59111],
            51: [0, .64444, .13167, 0, .59111],
            52: [.19444, .64444, .13167, 0, .59111],
            53: [0, .64444, .13167, 0, .59111],
            54: [0, .64444, .13167, 0, .59111],
            55: [.19444, .64444, .13167, 0, .59111],
            56: [0, .64444, .13167, 0, .59111],
            57: [0, .64444, .13167, 0, .59111],
            58: [0, .44444, .06695, 0, .35555],
            59: [.19444, .44444, .06695, 0, .35555],
            61: [-.10889, .39111, .06833, 0, .88555],
            63: [0, .69444, .11472, 0, .59111],
            64: [0, .69444, .09208, 0, .88555],
            65: [0, .68611, 0, 0, .86555],
            66: [0, .68611, .0992, 0, .81666],
            67: [0, .68611, .14208, 0, .82666],
            68: [0, .68611, .09062, 0, .87555],
            69: [0, .68611, .11431, 0, .75666],
            70: [0, .68611, .12903, 0, .72722],
            71: [0, .68611, .07347, 0, .89527],
            72: [0, .68611, .17208, 0, .8961],
            73: [0, .68611, .15681, 0, .47166],
            74: [0, .68611, .145, 0, .61055],
            75: [0, .68611, .14208, 0, .89499],
            76: [0, .68611, 0, 0, .69777],
            77: [0, .68611, .17208, 0, 1.07277],
            78: [0, .68611, .17208, 0, .8961],
            79: [0, .68611, .09062, 0, .85499],
            80: [0, .68611, .0992, 0, .78721],
            81: [.19444, .68611, .09062, 0, .85499],
            82: [0, .68611, .02559, 0, .85944],
            83: [0, .68611, .11264, 0, .64999],
            84: [0, .68611, .12903, 0, .7961],
            85: [0, .68611, .17208, 0, .88083],
            86: [0, .68611, .18625, 0, .86555],
            87: [0, .68611, .18625, 0, 1.15999],
            88: [0, .68611, .15681, 0, .86555],
            89: [0, .68611, .19803, 0, .86555],
            90: [0, .68611, .14208, 0, .70888],
            91: [.25, .75, .1875, 0, .35611],
            93: [.25, .75, .09972, 0, .35611],
            94: [0, .69444, .06709, 0, .59111],
            95: [.31, .13444, .09811, 0, .59111],
            97: [0, .44444, .09426, 0, .59111],
            98: [0, .69444, .07861, 0, .53222],
            99: [0, .44444, .05222, 0, .53222],
            100: [0, .69444, .10861, 0, .59111],
            101: [0, .44444, .085, 0, .53222],
            102: [.19444, .69444, .21778, 0, .4],
            103: [.19444, .44444, .105, 0, .53222],
            104: [0, .69444, .09426, 0, .59111],
            105: [0, .69326, .11387, 0, .35555],
            106: [.19444, .69326, .1672, 0, .35555],
            107: [0, .69444, .11111, 0, .53222],
            108: [0, .69444, .10861, 0, .29666],
            109: [0, .44444, .09426, 0, .94444],
            110: [0, .44444, .09426, 0, .64999],
            111: [0, .44444, .07861, 0, .59111],
            112: [.19444, .44444, .07861, 0, .59111],
            113: [.19444, .44444, .105, 0, .53222],
            114: [0, .44444, .11111, 0, .50167],
            115: [0, .44444, .08167, 0, .48694],
            116: [0, .63492, .09639, 0, .385],
            117: [0, .44444, .09426, 0, .62055],
            118: [0, .44444, .11111, 0, .53222],
            119: [0, .44444, .11111, 0, .76777],
            120: [0, .44444, .12583, 0, .56055],
            121: [.19444, .44444, .105, 0, .56166],
            122: [0, .44444, .13889, 0, .49055],
            126: [.35, .34444, .11472, 0, .59111],
            160: [0, 0, 0, 0, .25],
            168: [0, .69444, .11473, 0, .59111],
            176: [0, .69444, 0, 0, .94888],
            184: [.17014, 0, 0, 0, .53222],
            198: [0, .68611, .11431, 0, 1.02277],
            216: [.04861, .73472, .09062, 0, .88555],
            223: [.19444, .69444, .09736, 0, .665],
            230: [0, .44444, .085, 0, .82666],
            248: [.09722, .54167, .09458, 0, .59111],
            305: [0, .44444, .09426, 0, .35555],
            338: [0, .68611, .11431, 0, 1.14054],
            339: [0, .44444, .085, 0, .82666],
            567: [.19444, .44444, .04611, 0, .385],
            710: [0, .69444, .06709, 0, .59111],
            711: [0, .63194, .08271, 0, .59111],
            713: [0, .59444, .10444, 0, .59111],
            714: [0, .69444, .08528, 0, .59111],
            715: [0, .69444, 0, 0, .59111],
            728: [0, .69444, .10333, 0, .59111],
            729: [0, .69444, .12945, 0, .35555],
            730: [0, .69444, 0, 0, .94888],
            732: [0, .69444, .11472, 0, .59111],
            733: [0, .69444, .11472, 0, .59111],
            915: [0, .68611, .12903, 0, .69777],
            916: [0, .68611, 0, 0, .94444],
            920: [0, .68611, .09062, 0, .88555],
            923: [0, .68611, 0, 0, .80666],
            926: [0, .68611, .15092, 0, .76777],
            928: [0, .68611, .17208, 0, .8961],
            931: [0, .68611, .11431, 0, .82666],
            933: [0, .68611, .10778, 0, .88555],
            934: [0, .68611, .05632, 0, .82666],
            936: [0, .68611, .10778, 0, .88555],
            937: [0, .68611, .0992, 0, .82666],
            8211: [0, .44444, .09811, 0, .59111],
            8212: [0, .44444, .09811, 0, 1.18221],
            8216: [0, .69444, .12945, 0, .35555],
            8217: [0, .69444, .12945, 0, .35555],
            8220: [0, .69444, .16772, 0, .62055],
            8221: [0, .69444, .07939, 0, .62055]
        },
        "Main-Italic": {
            32: [0, 0, 0, 0, .25],
            33: [0, .69444, .12417, 0, .30667],
            34: [0, .69444, .06961, 0, .51444],
            35: [.19444, .69444, .06616, 0, .81777],
            37: [.05556, .75, .13639, 0, .81777],
            38: [0, .69444, .09694, 0, .76666],
            39: [0, .69444, .12417, 0, .30667],
            40: [.25, .75, .16194, 0, .40889],
            41: [.25, .75, .03694, 0, .40889],
            42: [0, .75, .14917, 0, .51111],
            43: [.05667, .56167, .03694, 0, .76666],
            44: [.19444, .10556, 0, 0, .30667],
            45: [0, .43056, .02826, 0, .35778],
            46: [0, .10556, 0, 0, .30667],
            47: [.25, .75, .16194, 0, .51111],
            48: [0, .64444, .13556, 0, .51111],
            49: [0, .64444, .13556, 0, .51111],
            50: [0, .64444, .13556, 0, .51111],
            51: [0, .64444, .13556, 0, .51111],
            52: [.19444, .64444, .13556, 0, .51111],
            53: [0, .64444, .13556, 0, .51111],
            54: [0, .64444, .13556, 0, .51111],
            55: [.19444, .64444, .13556, 0, .51111],
            56: [0, .64444, .13556, 0, .51111],
            57: [0, .64444, .13556, 0, .51111],
            58: [0, .43056, .0582, 0, .30667],
            59: [.19444, .43056, .0582, 0, .30667],
            61: [-.13313, .36687, .06616, 0, .76666],
            63: [0, .69444, .1225, 0, .51111],
            64: [0, .69444, .09597, 0, .76666],
            65: [0, .68333, 0, 0, .74333],
            66: [0, .68333, .10257, 0, .70389],
            67: [0, .68333, .14528, 0, .71555],
            68: [0, .68333, .09403, 0, .755],
            69: [0, .68333, .12028, 0, .67833],
            70: [0, .68333, .13305, 0, .65277],
            71: [0, .68333, .08722, 0, .77361],
            72: [0, .68333, .16389, 0, .74333],
            73: [0, .68333, .15806, 0, .38555],
            74: [0, .68333, .14028, 0, .525],
            75: [0, .68333, .14528, 0, .76888],
            76: [0, .68333, 0, 0, .62722],
            77: [0, .68333, .16389, 0, .89666],
            78: [0, .68333, .16389, 0, .74333],
            79: [0, .68333, .09403, 0, .76666],
            80: [0, .68333, .10257, 0, .67833],
            81: [.19444, .68333, .09403, 0, .76666],
            82: [0, .68333, .03868, 0, .72944],
            83: [0, .68333, .11972, 0, .56222],
            84: [0, .68333, .13305, 0, .71555],
            85: [0, .68333, .16389, 0, .74333],
            86: [0, .68333, .18361, 0, .74333],
            87: [0, .68333, .18361, 0, .99888],
            88: [0, .68333, .15806, 0, .74333],
            89: [0, .68333, .19383, 0, .74333],
            90: [0, .68333, .14528, 0, .61333],
            91: [.25, .75, .1875, 0, .30667],
            93: [.25, .75, .10528, 0, .30667],
            94: [0, .69444, .06646, 0, .51111],
            95: [.31, .12056, .09208, 0, .51111],
            97: [0, .43056, .07671, 0, .51111],
            98: [0, .69444, .06312, 0, .46],
            99: [0, .43056, .05653, 0, .46],
            100: [0, .69444, .10333, 0, .51111],
            101: [0, .43056, .07514, 0, .46],
            102: [.19444, .69444, .21194, 0, .30667],
            103: [.19444, .43056, .08847, 0, .46],
            104: [0, .69444, .07671, 0, .51111],
            105: [0, .65536, .1019, 0, .30667],
            106: [.19444, .65536, .14467, 0, .30667],
            107: [0, .69444, .10764, 0, .46],
            108: [0, .69444, .10333, 0, .25555],
            109: [0, .43056, .07671, 0, .81777],
            110: [0, .43056, .07671, 0, .56222],
            111: [0, .43056, .06312, 0, .51111],
            112: [.19444, .43056, .06312, 0, .51111],
            113: [.19444, .43056, .08847, 0, .46],
            114: [0, .43056, .10764, 0, .42166],
            115: [0, .43056, .08208, 0, .40889],
            116: [0, .61508, .09486, 0, .33222],
            117: [0, .43056, .07671, 0, .53666],
            118: [0, .43056, .10764, 0, .46],
            119: [0, .43056, .10764, 0, .66444],
            120: [0, .43056, .12042, 0, .46389],
            121: [.19444, .43056, .08847, 0, .48555],
            122: [0, .43056, .12292, 0, .40889],
            126: [.35, .31786, .11585, 0, .51111],
            160: [0, 0, 0, 0, .25],
            168: [0, .66786, .10474, 0, .51111],
            176: [0, .69444, 0, 0, .83129],
            184: [.17014, 0, 0, 0, .46],
            198: [0, .68333, .12028, 0, .88277],
            216: [.04861, .73194, .09403, 0, .76666],
            223: [.19444, .69444, .10514, 0, .53666],
            230: [0, .43056, .07514, 0, .71555],
            248: [.09722, .52778, .09194, 0, .51111],
            338: [0, .68333, .12028, 0, .98499],
            339: [0, .43056, .07514, 0, .71555],
            710: [0, .69444, .06646, 0, .51111],
            711: [0, .62847, .08295, 0, .51111],
            713: [0, .56167, .10333, 0, .51111],
            714: [0, .69444, .09694, 0, .51111],
            715: [0, .69444, 0, 0, .51111],
            728: [0, .69444, .10806, 0, .51111],
            729: [0, .66786, .11752, 0, .30667],
            730: [0, .69444, 0, 0, .83129],
            732: [0, .66786, .11585, 0, .51111],
            733: [0, .69444, .1225, 0, .51111],
            915: [0, .68333, .13305, 0, .62722],
            916: [0, .68333, 0, 0, .81777],
            920: [0, .68333, .09403, 0, .76666],
            923: [0, .68333, 0, 0, .69222],
            926: [0, .68333, .15294, 0, .66444],
            928: [0, .68333, .16389, 0, .74333],
            931: [0, .68333, .12028, 0, .71555],
            933: [0, .68333, .11111, 0, .76666],
            934: [0, .68333, .05986, 0, .71555],
            936: [0, .68333, .11111, 0, .76666],
            937: [0, .68333, .10257, 0, .71555],
            8211: [0, .43056, .09208, 0, .51111],
            8212: [0, .43056, .09208, 0, 1.02222],
            8216: [0, .69444, .12417, 0, .30667],
            8217: [0, .69444, .12417, 0, .30667],
            8220: [0, .69444, .1685, 0, .51444],
            8221: [0, .69444, .06961, 0, .51444],
            8463: [0, .68889, 0, 0, .54028]
        },
        "Main-Regular": {
            32: [0, 0, 0, 0, .25],
            33: [0, .69444, 0, 0, .27778],
            34: [0, .69444, 0, 0, .5],
            35: [.19444, .69444, 0, 0, .83334],
            36: [.05556, .75, 0, 0, .5],
            37: [.05556, .75, 0, 0, .83334],
            38: [0, .69444, 0, 0, .77778],
            39: [0, .69444, 0, 0, .27778],
            40: [.25, .75, 0, 0, .38889],
            41: [.25, .75, 0, 0, .38889],
            42: [0, .75, 0, 0, .5],
            43: [.08333, .58333, 0, 0, .77778],
            44: [.19444, .10556, 0, 0, .27778],
            45: [0, .43056, 0, 0, .33333],
            46: [0, .10556, 0, 0, .27778],
            47: [.25, .75, 0, 0, .5],
            48: [0, .64444, 0, 0, .5],
            49: [0, .64444, 0, 0, .5],
            50: [0, .64444, 0, 0, .5],
            51: [0, .64444, 0, 0, .5],
            52: [0, .64444, 0, 0, .5],
            53: [0, .64444, 0, 0, .5],
            54: [0, .64444, 0, 0, .5],
            55: [0, .64444, 0, 0, .5],
            56: [0, .64444, 0, 0, .5],
            57: [0, .64444, 0, 0, .5],
            58: [0, .43056, 0, 0, .27778],
            59: [.19444, .43056, 0, 0, .27778],
            60: [.0391, .5391, 0, 0, .77778],
            61: [-.13313, .36687, 0, 0, .77778],
            62: [.0391, .5391, 0, 0, .77778],
            63: [0, .69444, 0, 0, .47222],
            64: [0, .69444, 0, 0, .77778],
            65: [0, .68333, 0, 0, .75],
            66: [0, .68333, 0, 0, .70834],
            67: [0, .68333, 0, 0, .72222],
            68: [0, .68333, 0, 0, .76389],
            69: [0, .68333, 0, 0, .68056],
            70: [0, .68333, 0, 0, .65278],
            71: [0, .68333, 0, 0, .78472],
            72: [0, .68333, 0, 0, .75],
            73: [0, .68333, 0, 0, .36111],
            74: [0, .68333, 0, 0, .51389],
            75: [0, .68333, 0, 0, .77778],
            76: [0, .68333, 0, 0, .625],
            77: [0, .68333, 0, 0, .91667],
            78: [0, .68333, 0, 0, .75],
            79: [0, .68333, 0, 0, .77778],
            80: [0, .68333, 0, 0, .68056],
            81: [.19444, .68333, 0, 0, .77778],
            82: [0, .68333, 0, 0, .73611],
            83: [0, .68333, 0, 0, .55556],
            84: [0, .68333, 0, 0, .72222],
            85: [0, .68333, 0, 0, .75],
            86: [0, .68333, .01389, 0, .75],
            87: [0, .68333, .01389, 0, 1.02778],
            88: [0, .68333, 0, 0, .75],
            89: [0, .68333, .025, 0, .75],
            90: [0, .68333, 0, 0, .61111],
            91: [.25, .75, 0, 0, .27778],
            92: [.25, .75, 0, 0, .5],
            93: [.25, .75, 0, 0, .27778],
            94: [0, .69444, 0, 0, .5],
            95: [.31, .12056, .02778, 0, .5],
            97: [0, .43056, 0, 0, .5],
            98: [0, .69444, 0, 0, .55556],
            99: [0, .43056, 0, 0, .44445],
            100: [0, .69444, 0, 0, .55556],
            101: [0, .43056, 0, 0, .44445],
            102: [0, .69444, .07778, 0, .30556],
            103: [.19444, .43056, .01389, 0, .5],
            104: [0, .69444, 0, 0, .55556],
            105: [0, .66786, 0, 0, .27778],
            106: [.19444, .66786, 0, 0, .30556],
            107: [0, .69444, 0, 0, .52778],
            108: [0, .69444, 0, 0, .27778],
            109: [0, .43056, 0, 0, .83334],
            110: [0, .43056, 0, 0, .55556],
            111: [0, .43056, 0, 0, .5],
            112: [.19444, .43056, 0, 0, .55556],
            113: [.19444, .43056, 0, 0, .52778],
            114: [0, .43056, 0, 0, .39167],
            115: [0, .43056, 0, 0, .39445],
            116: [0, .61508, 0, 0, .38889],
            117: [0, .43056, 0, 0, .55556],
            118: [0, .43056, .01389, 0, .52778],
            119: [0, .43056, .01389, 0, .72222],
            120: [0, .43056, 0, 0, .52778],
            121: [.19444, .43056, .01389, 0, .52778],
            122: [0, .43056, 0, 0, .44445],
            123: [.25, .75, 0, 0, .5],
            124: [.25, .75, 0, 0, .27778],
            125: [.25, .75, 0, 0, .5],
            126: [.35, .31786, 0, 0, .5],
            160: [0, 0, 0, 0, .25],
            163: [0, .69444, 0, 0, .76909],
            167: [.19444, .69444, 0, 0, .44445],
            168: [0, .66786, 0, 0, .5],
            172: [0, .43056, 0, 0, .66667],
            176: [0, .69444, 0, 0, .75],
            177: [.08333, .58333, 0, 0, .77778],
            182: [.19444, .69444, 0, 0, .61111],
            184: [.17014, 0, 0, 0, .44445],
            198: [0, .68333, 0, 0, .90278],
            215: [.08333, .58333, 0, 0, .77778],
            216: [.04861, .73194, 0, 0, .77778],
            223: [0, .69444, 0, 0, .5],
            230: [0, .43056, 0, 0, .72222],
            247: [.08333, .58333, 0, 0, .77778],
            248: [.09722, .52778, 0, 0, .5],
            305: [0, .43056, 0, 0, .27778],
            338: [0, .68333, 0, 0, 1.01389],
            339: [0, .43056, 0, 0, .77778],
            567: [.19444, .43056, 0, 0, .30556],
            710: [0, .69444, 0, 0, .5],
            711: [0, .62847, 0, 0, .5],
            713: [0, .56778, 0, 0, .5],
            714: [0, .69444, 0, 0, .5],
            715: [0, .69444, 0, 0, .5],
            728: [0, .69444, 0, 0, .5],
            729: [0, .66786, 0, 0, .27778],
            730: [0, .69444, 0, 0, .75],
            732: [0, .66786, 0, 0, .5],
            733: [0, .69444, 0, 0, .5],
            915: [0, .68333, 0, 0, .625],
            916: [0, .68333, 0, 0, .83334],
            920: [0, .68333, 0, 0, .77778],
            923: [0, .68333, 0, 0, .69445],
            926: [0, .68333, 0, 0, .66667],
            928: [0, .68333, 0, 0, .75],
            931: [0, .68333, 0, 0, .72222],
            933: [0, .68333, 0, 0, .77778],
            934: [0, .68333, 0, 0, .72222],
            936: [0, .68333, 0, 0, .77778],
            937: [0, .68333, 0, 0, .72222],
            8211: [0, .43056, .02778, 0, .5],
            8212: [0, .43056, .02778, 0, 1],
            8216: [0, .69444, 0, 0, .27778],
            8217: [0, .69444, 0, 0, .27778],
            8220: [0, .69444, 0, 0, .5],
            8221: [0, .69444, 0, 0, .5],
            8224: [.19444, .69444, 0, 0, .44445],
            8225: [.19444, .69444, 0, 0, .44445],
            8230: [0, .123, 0, 0, 1.172],
            8242: [0, .55556, 0, 0, .275],
            8407: [0, .71444, .15382, 0, .5],
            8463: [0, .68889, 0, 0, .54028],
            8465: [0, .69444, 0, 0, .72222],
            8467: [0, .69444, 0, .11111, .41667],
            8472: [.19444, .43056, 0, .11111, .63646],
            8476: [0, .69444, 0, 0, .72222],
            8501: [0, .69444, 0, 0, .61111],
            8592: [-.13313, .36687, 0, 0, 1],
            8593: [.19444, .69444, 0, 0, .5],
            8594: [-.13313, .36687, 0, 0, 1],
            8595: [.19444, .69444, 0, 0, .5],
            8596: [-.13313, .36687, 0, 0, 1],
            8597: [.25, .75, 0, 0, .5],
            8598: [.19444, .69444, 0, 0, 1],
            8599: [.19444, .69444, 0, 0, 1],
            8600: [.19444, .69444, 0, 0, 1],
            8601: [.19444, .69444, 0, 0, 1],
            8614: [.011, .511, 0, 0, 1],
            8617: [.011, .511, 0, 0, 1.126],
            8618: [.011, .511, 0, 0, 1.126],
            8636: [-.13313, .36687, 0, 0, 1],
            8637: [-.13313, .36687, 0, 0, 1],
            8640: [-.13313, .36687, 0, 0, 1],
            8641: [-.13313, .36687, 0, 0, 1],
            8652: [.011, .671, 0, 0, 1],
            8656: [-.13313, .36687, 0, 0, 1],
            8657: [.19444, .69444, 0, 0, .61111],
            8658: [-.13313, .36687, 0, 0, 1],
            8659: [.19444, .69444, 0, 0, .61111],
            8660: [-.13313, .36687, 0, 0, 1],
            8661: [.25, .75, 0, 0, .61111],
            8704: [0, .69444, 0, 0, .55556],
            8706: [0, .69444, .05556, .08334, .5309],
            8707: [0, .69444, 0, 0, .55556],
            8709: [.05556, .75, 0, 0, .5],
            8711: [0, .68333, 0, 0, .83334],
            8712: [.0391, .5391, 0, 0, .66667],
            8715: [.0391, .5391, 0, 0, .66667],
            8722: [.08333, .58333, 0, 0, .77778],
            8723: [.08333, .58333, 0, 0, .77778],
            8725: [.25, .75, 0, 0, .5],
            8726: [.25, .75, 0, 0, .5],
            8727: [-.03472, .46528, 0, 0, .5],
            8728: [-.05555, .44445, 0, 0, .5],
            8729: [-.05555, .44445, 0, 0, .5],
            8730: [.2, .8, 0, 0, .83334],
            8733: [0, .43056, 0, 0, .77778],
            8734: [0, .43056, 0, 0, 1],
            8736: [0, .69224, 0, 0, .72222],
            8739: [.25, .75, 0, 0, .27778],
            8741: [.25, .75, 0, 0, .5],
            8743: [0, .55556, 0, 0, .66667],
            8744: [0, .55556, 0, 0, .66667],
            8745: [0, .55556, 0, 0, .66667],
            8746: [0, .55556, 0, 0, .66667],
            8747: [.19444, .69444, .11111, 0, .41667],
            8764: [-.13313, .36687, 0, 0, .77778],
            8768: [.19444, .69444, 0, 0, .27778],
            8771: [-.03625, .46375, 0, 0, .77778],
            8773: [-.022, .589, 0, 0, .778],
            8776: [-.01688, .48312, 0, 0, .77778],
            8781: [-.03625, .46375, 0, 0, .77778],
            8784: [-.133, .673, 0, 0, .778],
            8801: [-.03625, .46375, 0, 0, .77778],
            8804: [.13597, .63597, 0, 0, .77778],
            8805: [.13597, .63597, 0, 0, .77778],
            8810: [.0391, .5391, 0, 0, 1],
            8811: [.0391, .5391, 0, 0, 1],
            8826: [.0391, .5391, 0, 0, .77778],
            8827: [.0391, .5391, 0, 0, .77778],
            8834: [.0391, .5391, 0, 0, .77778],
            8835: [.0391, .5391, 0, 0, .77778],
            8838: [.13597, .63597, 0, 0, .77778],
            8839: [.13597, .63597, 0, 0, .77778],
            8846: [0, .55556, 0, 0, .66667],
            8849: [.13597, .63597, 0, 0, .77778],
            8850: [.13597, .63597, 0, 0, .77778],
            8851: [0, .55556, 0, 0, .66667],
            8852: [0, .55556, 0, 0, .66667],
            8853: [.08333, .58333, 0, 0, .77778],
            8854: [.08333, .58333, 0, 0, .77778],
            8855: [.08333, .58333, 0, 0, .77778],
            8856: [.08333, .58333, 0, 0, .77778],
            8857: [.08333, .58333, 0, 0, .77778],
            8866: [0, .69444, 0, 0, .61111],
            8867: [0, .69444, 0, 0, .61111],
            8868: [0, .69444, 0, 0, .77778],
            8869: [0, .69444, 0, 0, .77778],
            8872: [.249, .75, 0, 0, .867],
            8900: [-.05555, .44445, 0, 0, .5],
            8901: [-.05555, .44445, 0, 0, .27778],
            8902: [-.03472, .46528, 0, 0, .5],
            8904: [.005, .505, 0, 0, .9],
            8942: [.03, .903, 0, 0, .278],
            8943: [-.19, .313, 0, 0, 1.172],
            8945: [-.1, .823, 0, 0, 1.282],
            8968: [.25, .75, 0, 0, .44445],
            8969: [.25, .75, 0, 0, .44445],
            8970: [.25, .75, 0, 0, .44445],
            8971: [.25, .75, 0, 0, .44445],
            8994: [-.14236, .35764, 0, 0, 1],
            8995: [-.14236, .35764, 0, 0, 1],
            9136: [.244, .744, 0, 0, .412],
            9137: [.244, .745, 0, 0, .412],
            9651: [.19444, .69444, 0, 0, .88889],
            9657: [-.03472, .46528, 0, 0, .5],
            9661: [.19444, .69444, 0, 0, .88889],
            9667: [-.03472, .46528, 0, 0, .5],
            9711: [.19444, .69444, 0, 0, 1],
            9824: [.12963, .69444, 0, 0, .77778],
            9825: [.12963, .69444, 0, 0, .77778],
            9826: [.12963, .69444, 0, 0, .77778],
            9827: [.12963, .69444, 0, 0, .77778],
            9837: [0, .75, 0, 0, .38889],
            9838: [.19444, .69444, 0, 0, .38889],
            9839: [.19444, .69444, 0, 0, .38889],
            10216: [.25, .75, 0, 0, .38889],
            10217: [.25, .75, 0, 0, .38889],
            10222: [.244, .744, 0, 0, .412],
            10223: [.244, .745, 0, 0, .412],
            10229: [.011, .511, 0, 0, 1.609],
            10230: [.011, .511, 0, 0, 1.638],
            10231: [.011, .511, 0, 0, 1.859],
            10232: [.024, .525, 0, 0, 1.609],
            10233: [.024, .525, 0, 0, 1.638],
            10234: [.024, .525, 0, 0, 1.858],
            10236: [.011, .511, 0, 0, 1.638],
            10815: [0, .68333, 0, 0, .75],
            10927: [.13597, .63597, 0, 0, .77778],
            10928: [.13597, .63597, 0, 0, .77778],
            57376: [.19444, .69444, 0, 0, 0]
        },
        "Math-BoldItalic": {
            32: [0, 0, 0, 0, .25],
            48: [0, .44444, 0, 0, .575],
            49: [0, .44444, 0, 0, .575],
            50: [0, .44444, 0, 0, .575],
            51: [.19444, .44444, 0, 0, .575],
            52: [.19444, .44444, 0, 0, .575],
            53: [.19444, .44444, 0, 0, .575],
            54: [0, .64444, 0, 0, .575],
            55: [.19444, .44444, 0, 0, .575],
            56: [0, .64444, 0, 0, .575],
            57: [.19444, .44444, 0, 0, .575],
            65: [0, .68611, 0, 0, .86944],
            66: [0, .68611, .04835, 0, .8664],
            67: [0, .68611, .06979, 0, .81694],
            68: [0, .68611, .03194, 0, .93812],
            69: [0, .68611, .05451, 0, .81007],
            70: [0, .68611, .15972, 0, .68889],
            71: [0, .68611, 0, 0, .88673],
            72: [0, .68611, .08229, 0, .98229],
            73: [0, .68611, .07778, 0, .51111],
            74: [0, .68611, .10069, 0, .63125],
            75: [0, .68611, .06979, 0, .97118],
            76: [0, .68611, 0, 0, .75555],
            77: [0, .68611, .11424, 0, 1.14201],
            78: [0, .68611, .11424, 0, .95034],
            79: [0, .68611, .03194, 0, .83666],
            80: [0, .68611, .15972, 0, .72309],
            81: [.19444, .68611, 0, 0, .86861],
            82: [0, .68611, .00421, 0, .87235],
            83: [0, .68611, .05382, 0, .69271],
            84: [0, .68611, .15972, 0, .63663],
            85: [0, .68611, .11424, 0, .80027],
            86: [0, .68611, .25555, 0, .67778],
            87: [0, .68611, .15972, 0, 1.09305],
            88: [0, .68611, .07778, 0, .94722],
            89: [0, .68611, .25555, 0, .67458],
            90: [0, .68611, .06979, 0, .77257],
            97: [0, .44444, 0, 0, .63287],
            98: [0, .69444, 0, 0, .52083],
            99: [0, .44444, 0, 0, .51342],
            100: [0, .69444, 0, 0, .60972],
            101: [0, .44444, 0, 0, .55361],
            102: [.19444, .69444, .11042, 0, .56806],
            103: [.19444, .44444, .03704, 0, .5449],
            104: [0, .69444, 0, 0, .66759],
            105: [0, .69326, 0, 0, .4048],
            106: [.19444, .69326, .0622, 0, .47083],
            107: [0, .69444, .01852, 0, .6037],
            108: [0, .69444, .0088, 0, .34815],
            109: [0, .44444, 0, 0, 1.0324],
            110: [0, .44444, 0, 0, .71296],
            111: [0, .44444, 0, 0, .58472],
            112: [.19444, .44444, 0, 0, .60092],
            113: [.19444, .44444, .03704, 0, .54213],
            114: [0, .44444, .03194, 0, .5287],
            115: [0, .44444, 0, 0, .53125],
            116: [0, .63492, 0, 0, .41528],
            117: [0, .44444, 0, 0, .68102],
            118: [0, .44444, .03704, 0, .56666],
            119: [0, .44444, .02778, 0, .83148],
            120: [0, .44444, 0, 0, .65903],
            121: [.19444, .44444, .03704, 0, .59028],
            122: [0, .44444, .04213, 0, .55509],
            160: [0, 0, 0, 0, .25],
            915: [0, .68611, .15972, 0, .65694],
            916: [0, .68611, 0, 0, .95833],
            920: [0, .68611, .03194, 0, .86722],
            923: [0, .68611, 0, 0, .80555],
            926: [0, .68611, .07458, 0, .84125],
            928: [0, .68611, .08229, 0, .98229],
            931: [0, .68611, .05451, 0, .88507],
            933: [0, .68611, .15972, 0, .67083],
            934: [0, .68611, 0, 0, .76666],
            936: [0, .68611, .11653, 0, .71402],
            937: [0, .68611, .04835, 0, .8789],
            945: [0, .44444, 0, 0, .76064],
            946: [.19444, .69444, .03403, 0, .65972],
            947: [.19444, .44444, .06389, 0, .59003],
            948: [0, .69444, .03819, 0, .52222],
            949: [0, .44444, 0, 0, .52882],
            950: [.19444, .69444, .06215, 0, .50833],
            951: [.19444, .44444, .03704, 0, .6],
            952: [0, .69444, .03194, 0, .5618],
            953: [0, .44444, 0, 0, .41204],
            954: [0, .44444, 0, 0, .66759],
            955: [0, .69444, 0, 0, .67083],
            956: [.19444, .44444, 0, 0, .70787],
            957: [0, .44444, .06898, 0, .57685],
            958: [.19444, .69444, .03021, 0, .50833],
            959: [0, .44444, 0, 0, .58472],
            960: [0, .44444, .03704, 0, .68241],
            961: [.19444, .44444, 0, 0, .6118],
            962: [.09722, .44444, .07917, 0, .42361],
            963: [0, .44444, .03704, 0, .68588],
            964: [0, .44444, .13472, 0, .52083],
            965: [0, .44444, .03704, 0, .63055],
            966: [.19444, .44444, 0, 0, .74722],
            967: [.19444, .44444, 0, 0, .71805],
            968: [.19444, .69444, .03704, 0, .75833],
            969: [0, .44444, .03704, 0, .71782],
            977: [0, .69444, 0, 0, .69155],
            981: [.19444, .69444, 0, 0, .7125],
            982: [0, .44444, .03194, 0, .975],
            1009: [.19444, .44444, 0, 0, .6118],
            1013: [0, .44444, 0, 0, .48333],
            57649: [0, .44444, 0, 0, .39352],
            57911: [.19444, .44444, 0, 0, .43889]
        },
        "Math-Italic": {
            32: [0, 0, 0, 0, .25],
            48: [0, .43056, 0, 0, .5],
            49: [0, .43056, 0, 0, .5],
            50: [0, .43056, 0, 0, .5],
            51: [.19444, .43056, 0, 0, .5],
            52: [.19444, .43056, 0, 0, .5],
            53: [.19444, .43056, 0, 0, .5],
            54: [0, .64444, 0, 0, .5],
            55: [.19444, .43056, 0, 0, .5],
            56: [0, .64444, 0, 0, .5],
            57: [.19444, .43056, 0, 0, .5],
            65: [0, .68333, 0, .13889, .75],
            66: [0, .68333, .05017, .08334, .75851],
            67: [0, .68333, .07153, .08334, .71472],
            68: [0, .68333, .02778, .05556, .82792],
            69: [0, .68333, .05764, .08334, .7382],
            70: [0, .68333, .13889, .08334, .64306],
            71: [0, .68333, 0, .08334, .78625],
            72: [0, .68333, .08125, .05556, .83125],
            73: [0, .68333, .07847, .11111, .43958],
            74: [0, .68333, .09618, .16667, .55451],
            75: [0, .68333, .07153, .05556, .84931],
            76: [0, .68333, 0, .02778, .68056],
            77: [0, .68333, .10903, .08334, .97014],
            78: [0, .68333, .10903, .08334, .80347],
            79: [0, .68333, .02778, .08334, .76278],
            80: [0, .68333, .13889, .08334, .64201],
            81: [.19444, .68333, 0, .08334, .79056],
            82: [0, .68333, .00773, .08334, .75929],
            83: [0, .68333, .05764, .08334, .6132],
            84: [0, .68333, .13889, .08334, .58438],
            85: [0, .68333, .10903, .02778, .68278],
            86: [0, .68333, .22222, 0, .58333],
            87: [0, .68333, .13889, 0, .94445],
            88: [0, .68333, .07847, .08334, .82847],
            89: [0, .68333, .22222, 0, .58056],
            90: [0, .68333, .07153, .08334, .68264],
            97: [0, .43056, 0, 0, .52859],
            98: [0, .69444, 0, 0, .42917],
            99: [0, .43056, 0, .05556, .43276],
            100: [0, .69444, 0, .16667, .52049],
            101: [0, .43056, 0, .05556, .46563],
            102: [.19444, .69444, .10764, .16667, .48959],
            103: [.19444, .43056, .03588, .02778, .47697],
            104: [0, .69444, 0, 0, .57616],
            105: [0, .65952, 0, 0, .34451],
            106: [.19444, .65952, .05724, 0, .41181],
            107: [0, .69444, .03148, 0, .5206],
            108: [0, .69444, .01968, .08334, .29838],
            109: [0, .43056, 0, 0, .87801],
            110: [0, .43056, 0, 0, .60023],
            111: [0, .43056, 0, .05556, .48472],
            112: [.19444, .43056, 0, .08334, .50313],
            113: [.19444, .43056, .03588, .08334, .44641],
            114: [0, .43056, .02778, .05556, .45116],
            115: [0, .43056, 0, .05556, .46875],
            116: [0, .61508, 0, .08334, .36111],
            117: [0, .43056, 0, .02778, .57246],
            118: [0, .43056, .03588, .02778, .48472],
            119: [0, .43056, .02691, .08334, .71592],
            120: [0, .43056, 0, .02778, .57153],
            121: [.19444, .43056, .03588, .05556, .49028],
            122: [0, .43056, .04398, .05556, .46505],
            160: [0, 0, 0, 0, .25],
            915: [0, .68333, .13889, .08334, .61528],
            916: [0, .68333, 0, .16667, .83334],
            920: [0, .68333, .02778, .08334, .76278],
            923: [0, .68333, 0, .16667, .69445],
            926: [0, .68333, .07569, .08334, .74236],
            928: [0, .68333, .08125, .05556, .83125],
            931: [0, .68333, .05764, .08334, .77986],
            933: [0, .68333, .13889, .05556, .58333],
            934: [0, .68333, 0, .08334, .66667],
            936: [0, .68333, .11, .05556, .61222],
            937: [0, .68333, .05017, .08334, .7724],
            945: [0, .43056, .0037, .02778, .6397],
            946: [.19444, .69444, .05278, .08334, .56563],
            947: [.19444, .43056, .05556, 0, .51773],
            948: [0, .69444, .03785, .05556, .44444],
            949: [0, .43056, 0, .08334, .46632],
            950: [.19444, .69444, .07378, .08334, .4375],
            951: [.19444, .43056, .03588, .05556, .49653],
            952: [0, .69444, .02778, .08334, .46944],
            953: [0, .43056, 0, .05556, .35394],
            954: [0, .43056, 0, 0, .57616],
            955: [0, .69444, 0, 0, .58334],
            956: [.19444, .43056, 0, .02778, .60255],
            957: [0, .43056, .06366, .02778, .49398],
            958: [.19444, .69444, .04601, .11111, .4375],
            959: [0, .43056, 0, .05556, .48472],
            960: [0, .43056, .03588, 0, .57003],
            961: [.19444, .43056, 0, .08334, .51702],
            962: [.09722, .43056, .07986, .08334, .36285],
            963: [0, .43056, .03588, 0, .57141],
            964: [0, .43056, .1132, .02778, .43715],
            965: [0, .43056, .03588, .02778, .54028],
            966: [.19444, .43056, 0, .08334, .65417],
            967: [.19444, .43056, 0, .05556, .62569],
            968: [.19444, .69444, .03588, .11111, .65139],
            969: [0, .43056, .03588, 0, .62245],
            977: [0, .69444, 0, .08334, .59144],
            981: [.19444, .69444, 0, .08334, .59583],
            982: [0, .43056, .02778, 0, .82813],
            1009: [.19444, .43056, 0, .08334, .51702],
            1013: [0, .43056, 0, .05556, .4059],
            57649: [0, .43056, 0, .02778, .32246],
            57911: [.19444, .43056, 0, .08334, .38403]
        },
        "SansSerif-Bold": {
            32: [0, 0, 0, 0, .25],
            33: [0, .69444, 0, 0, .36667],
            34: [0, .69444, 0, 0, .55834],
            35: [.19444, .69444, 0, 0, .91667],
            36: [.05556, .75, 0, 0, .55],
            37: [.05556, .75, 0, 0, 1.02912],
            38: [0, .69444, 0, 0, .83056],
            39: [0, .69444, 0, 0, .30556],
            40: [.25, .75, 0, 0, .42778],
            41: [.25, .75, 0, 0, .42778],
            42: [0, .75, 0, 0, .55],
            43: [.11667, .61667, 0, 0, .85556],
            44: [.10556, .13056, 0, 0, .30556],
            45: [0, .45833, 0, 0, .36667],
            46: [0, .13056, 0, 0, .30556],
            47: [.25, .75, 0, 0, .55],
            48: [0, .69444, 0, 0, .55],
            49: [0, .69444, 0, 0, .55],
            50: [0, .69444, 0, 0, .55],
            51: [0, .69444, 0, 0, .55],
            52: [0, .69444, 0, 0, .55],
            53: [0, .69444, 0, 0, .55],
            54: [0, .69444, 0, 0, .55],
            55: [0, .69444, 0, 0, .55],
            56: [0, .69444, 0, 0, .55],
            57: [0, .69444, 0, 0, .55],
            58: [0, .45833, 0, 0, .30556],
            59: [.10556, .45833, 0, 0, .30556],
            61: [-.09375, .40625, 0, 0, .85556],
            63: [0, .69444, 0, 0, .51945],
            64: [0, .69444, 0, 0, .73334],
            65: [0, .69444, 0, 0, .73334],
            66: [0, .69444, 0, 0, .73334],
            67: [0, .69444, 0, 0, .70278],
            68: [0, .69444, 0, 0, .79445],
            69: [0, .69444, 0, 0, .64167],
            70: [0, .69444, 0, 0, .61111],
            71: [0, .69444, 0, 0, .73334],
            72: [0, .69444, 0, 0, .79445],
            73: [0, .69444, 0, 0, .33056],
            74: [0, .69444, 0, 0, .51945],
            75: [0, .69444, 0, 0, .76389],
            76: [0, .69444, 0, 0, .58056],
            77: [0, .69444, 0, 0, .97778],
            78: [0, .69444, 0, 0, .79445],
            79: [0, .69444, 0, 0, .79445],
            80: [0, .69444, 0, 0, .70278],
            81: [.10556, .69444, 0, 0, .79445],
            82: [0, .69444, 0, 0, .70278],
            83: [0, .69444, 0, 0, .61111],
            84: [0, .69444, 0, 0, .73334],
            85: [0, .69444, 0, 0, .76389],
            86: [0, .69444, .01528, 0, .73334],
            87: [0, .69444, .01528, 0, 1.03889],
            88: [0, .69444, 0, 0, .73334],
            89: [0, .69444, .0275, 0, .73334],
            90: [0, .69444, 0, 0, .67223],
            91: [.25, .75, 0, 0, .34306],
            93: [.25, .75, 0, 0, .34306],
            94: [0, .69444, 0, 0, .55],
            95: [.35, .10833, .03056, 0, .55],
            97: [0, .45833, 0, 0, .525],
            98: [0, .69444, 0, 0, .56111],
            99: [0, .45833, 0, 0, .48889],
            100: [0, .69444, 0, 0, .56111],
            101: [0, .45833, 0, 0, .51111],
            102: [0, .69444, .07639, 0, .33611],
            103: [.19444, .45833, .01528, 0, .55],
            104: [0, .69444, 0, 0, .56111],
            105: [0, .69444, 0, 0, .25556],
            106: [.19444, .69444, 0, 0, .28611],
            107: [0, .69444, 0, 0, .53056],
            108: [0, .69444, 0, 0, .25556],
            109: [0, .45833, 0, 0, .86667],
            110: [0, .45833, 0, 0, .56111],
            111: [0, .45833, 0, 0, .55],
            112: [.19444, .45833, 0, 0, .56111],
            113: [.19444, .45833, 0, 0, .56111],
            114: [0, .45833, .01528, 0, .37222],
            115: [0, .45833, 0, 0, .42167],
            116: [0, .58929, 0, 0, .40417],
            117: [0, .45833, 0, 0, .56111],
            118: [0, .45833, .01528, 0, .5],
            119: [0, .45833, .01528, 0, .74445],
            120: [0, .45833, 0, 0, .5],
            121: [.19444, .45833, .01528, 0, .5],
            122: [0, .45833, 0, 0, .47639],
            126: [.35, .34444, 0, 0, .55],
            160: [0, 0, 0, 0, .25],
            168: [0, .69444, 0, 0, .55],
            176: [0, .69444, 0, 0, .73334],
            180: [0, .69444, 0, 0, .55],
            184: [.17014, 0, 0, 0, .48889],
            305: [0, .45833, 0, 0, .25556],
            567: [.19444, .45833, 0, 0, .28611],
            710: [0, .69444, 0, 0, .55],
            711: [0, .63542, 0, 0, .55],
            713: [0, .63778, 0, 0, .55],
            728: [0, .69444, 0, 0, .55],
            729: [0, .69444, 0, 0, .30556],
            730: [0, .69444, 0, 0, .73334],
            732: [0, .69444, 0, 0, .55],
            733: [0, .69444, 0, 0, .55],
            915: [0, .69444, 0, 0, .58056],
            916: [0, .69444, 0, 0, .91667],
            920: [0, .69444, 0, 0, .85556],
            923: [0, .69444, 0, 0, .67223],
            926: [0, .69444, 0, 0, .73334],
            928: [0, .69444, 0, 0, .79445],
            931: [0, .69444, 0, 0, .79445],
            933: [0, .69444, 0, 0, .85556],
            934: [0, .69444, 0, 0, .79445],
            936: [0, .69444, 0, 0, .85556],
            937: [0, .69444, 0, 0, .79445],
            8211: [0, .45833, .03056, 0, .55],
            8212: [0, .45833, .03056, 0, 1.10001],
            8216: [0, .69444, 0, 0, .30556],
            8217: [0, .69444, 0, 0, .30556],
            8220: [0, .69444, 0, 0, .55834],
            8221: [0, .69444, 0, 0, .55834]
        },
        "SansSerif-Italic": {
            32: [0, 0, 0, 0, .25],
            33: [0, .69444, .05733, 0, .31945],
            34: [0, .69444, .00316, 0, .5],
            35: [.19444, .69444, .05087, 0, .83334],
            36: [.05556, .75, .11156, 0, .5],
            37: [.05556, .75, .03126, 0, .83334],
            38: [0, .69444, .03058, 0, .75834],
            39: [0, .69444, .07816, 0, .27778],
            40: [.25, .75, .13164, 0, .38889],
            41: [.25, .75, .02536, 0, .38889],
            42: [0, .75, .11775, 0, .5],
            43: [.08333, .58333, .02536, 0, .77778],
            44: [.125, .08333, 0, 0, .27778],
            45: [0, .44444, .01946, 0, .33333],
            46: [0, .08333, 0, 0, .27778],
            47: [.25, .75, .13164, 0, .5],
            48: [0, .65556, .11156, 0, .5],
            49: [0, .65556, .11156, 0, .5],
            50: [0, .65556, .11156, 0, .5],
            51: [0, .65556, .11156, 0, .5],
            52: [0, .65556, .11156, 0, .5],
            53: [0, .65556, .11156, 0, .5],
            54: [0, .65556, .11156, 0, .5],
            55: [0, .65556, .11156, 0, .5],
            56: [0, .65556, .11156, 0, .5],
            57: [0, .65556, .11156, 0, .5],
            58: [0, .44444, .02502, 0, .27778],
            59: [.125, .44444, .02502, 0, .27778],
            61: [-.13, .37, .05087, 0, .77778],
            63: [0, .69444, .11809, 0, .47222],
            64: [0, .69444, .07555, 0, .66667],
            65: [0, .69444, 0, 0, .66667],
            66: [0, .69444, .08293, 0, .66667],
            67: [0, .69444, .11983, 0, .63889],
            68: [0, .69444, .07555, 0, .72223],
            69: [0, .69444, .11983, 0, .59722],
            70: [0, .69444, .13372, 0, .56945],
            71: [0, .69444, .11983, 0, .66667],
            72: [0, .69444, .08094, 0, .70834],
            73: [0, .69444, .13372, 0, .27778],
            74: [0, .69444, .08094, 0, .47222],
            75: [0, .69444, .11983, 0, .69445],
            76: [0, .69444, 0, 0, .54167],
            77: [0, .69444, .08094, 0, .875],
            78: [0, .69444, .08094, 0, .70834],
            79: [0, .69444, .07555, 0, .73611],
            80: [0, .69444, .08293, 0, .63889],
            81: [.125, .69444, .07555, 0, .73611],
            82: [0, .69444, .08293, 0, .64584],
            83: [0, .69444, .09205, 0, .55556],
            84: [0, .69444, .13372, 0, .68056],
            85: [0, .69444, .08094, 0, .6875],
            86: [0, .69444, .1615, 0, .66667],
            87: [0, .69444, .1615, 0, .94445],
            88: [0, .69444, .13372, 0, .66667],
            89: [0, .69444, .17261, 0, .66667],
            90: [0, .69444, .11983, 0, .61111],
            91: [.25, .75, .15942, 0, .28889],
            93: [.25, .75, .08719, 0, .28889],
            94: [0, .69444, .0799, 0, .5],
            95: [.35, .09444, .08616, 0, .5],
            97: [0, .44444, .00981, 0, .48056],
            98: [0, .69444, .03057, 0, .51667],
            99: [0, .44444, .08336, 0, .44445],
            100: [0, .69444, .09483, 0, .51667],
            101: [0, .44444, .06778, 0, .44445],
            102: [0, .69444, .21705, 0, .30556],
            103: [.19444, .44444, .10836, 0, .5],
            104: [0, .69444, .01778, 0, .51667],
            105: [0, .67937, .09718, 0, .23889],
            106: [.19444, .67937, .09162, 0, .26667],
            107: [0, .69444, .08336, 0, .48889],
            108: [0, .69444, .09483, 0, .23889],
            109: [0, .44444, .01778, 0, .79445],
            110: [0, .44444, .01778, 0, .51667],
            111: [0, .44444, .06613, 0, .5],
            112: [.19444, .44444, .0389, 0, .51667],
            113: [.19444, .44444, .04169, 0, .51667],
            114: [0, .44444, .10836, 0, .34167],
            115: [0, .44444, .0778, 0, .38333],
            116: [0, .57143, .07225, 0, .36111],
            117: [0, .44444, .04169, 0, .51667],
            118: [0, .44444, .10836, 0, .46111],
            119: [0, .44444, .10836, 0, .68334],
            120: [0, .44444, .09169, 0, .46111],
            121: [.19444, .44444, .10836, 0, .46111],
            122: [0, .44444, .08752, 0, .43472],
            126: [.35, .32659, .08826, 0, .5],
            160: [0, 0, 0, 0, .25],
            168: [0, .67937, .06385, 0, .5],
            176: [0, .69444, 0, 0, .73752],
            184: [.17014, 0, 0, 0, .44445],
            305: [0, .44444, .04169, 0, .23889],
            567: [.19444, .44444, .04169, 0, .26667],
            710: [0, .69444, .0799, 0, .5],
            711: [0, .63194, .08432, 0, .5],
            713: [0, .60889, .08776, 0, .5],
            714: [0, .69444, .09205, 0, .5],
            715: [0, .69444, 0, 0, .5],
            728: [0, .69444, .09483, 0, .5],
            729: [0, .67937, .07774, 0, .27778],
            730: [0, .69444, 0, 0, .73752],
            732: [0, .67659, .08826, 0, .5],
            733: [0, .69444, .09205, 0, .5],
            915: [0, .69444, .13372, 0, .54167],
            916: [0, .69444, 0, 0, .83334],
            920: [0, .69444, .07555, 0, .77778],
            923: [0, .69444, 0, 0, .61111],
            926: [0, .69444, .12816, 0, .66667],
            928: [0, .69444, .08094, 0, .70834],
            931: [0, .69444, .11983, 0, .72222],
            933: [0, .69444, .09031, 0, .77778],
            934: [0, .69444, .04603, 0, .72222],
            936: [0, .69444, .09031, 0, .77778],
            937: [0, .69444, .08293, 0, .72222],
            8211: [0, .44444, .08616, 0, .5],
            8212: [0, .44444, .08616, 0, 1],
            8216: [0, .69444, .07816, 0, .27778],
            8217: [0, .69444, .07816, 0, .27778],
            8220: [0, .69444, .14205, 0, .5],
            8221: [0, .69444, .00316, 0, .5]
        },
        "SansSerif-Regular": {
            32: [0, 0, 0, 0, .25],
            33: [0, .69444, 0, 0, .31945],
            34: [0, .69444, 0, 0, .5],
            35: [.19444, .69444, 0, 0, .83334],
            36: [.05556, .75, 0, 0, .5],
            37: [.05556, .75, 0, 0, .83334],
            38: [0, .69444, 0, 0, .75834],
            39: [0, .69444, 0, 0, .27778],
            40: [.25, .75, 0, 0, .38889],
            41: [.25, .75, 0, 0, .38889],
            42: [0, .75, 0, 0, .5],
            43: [.08333, .58333, 0, 0, .77778],
            44: [.125, .08333, 0, 0, .27778],
            45: [0, .44444, 0, 0, .33333],
            46: [0, .08333, 0, 0, .27778],
            47: [.25, .75, 0, 0, .5],
            48: [0, .65556, 0, 0, .5],
            49: [0, .65556, 0, 0, .5],
            50: [0, .65556, 0, 0, .5],
            51: [0, .65556, 0, 0, .5],
            52: [0, .65556, 0, 0, .5],
            53: [0, .65556, 0, 0, .5],
            54: [0, .65556, 0, 0, .5],
            55: [0, .65556, 0, 0, .5],
            56: [0, .65556, 0, 0, .5],
            57: [0, .65556, 0, 0, .5],
            58: [0, .44444, 0, 0, .27778],
            59: [.125, .44444, 0, 0, .27778],
            61: [-.13, .37, 0, 0, .77778],
            63: [0, .69444, 0, 0, .47222],
            64: [0, .69444, 0, 0, .66667],
            65: [0, .69444, 0, 0, .66667],
            66: [0, .69444, 0, 0, .66667],
            67: [0, .69444, 0, 0, .63889],
            68: [0, .69444, 0, 0, .72223],
            69: [0, .69444, 0, 0, .59722],
            70: [0, .69444, 0, 0, .56945],
            71: [0, .69444, 0, 0, .66667],
            72: [0, .69444, 0, 0, .70834],
            73: [0, .69444, 0, 0, .27778],
            74: [0, .69444, 0, 0, .47222],
            75: [0, .69444, 0, 0, .69445],
            76: [0, .69444, 0, 0, .54167],
            77: [0, .69444, 0, 0, .875],
            78: [0, .69444, 0, 0, .70834],
            79: [0, .69444, 0, 0, .73611],
            80: [0, .69444, 0, 0, .63889],
            81: [.125, .69444, 0, 0, .73611],
            82: [0, .69444, 0, 0, .64584],
            83: [0, .69444, 0, 0, .55556],
            84: [0, .69444, 0, 0, .68056],
            85: [0, .69444, 0, 0, .6875],
            86: [0, .69444, .01389, 0, .66667],
            87: [0, .69444, .01389, 0, .94445],
            88: [0, .69444, 0, 0, .66667],
            89: [0, .69444, .025, 0, .66667],
            90: [0, .69444, 0, 0, .61111],
            91: [.25, .75, 0, 0, .28889],
            93: [.25, .75, 0, 0, .28889],
            94: [0, .69444, 0, 0, .5],
            95: [.35, .09444, .02778, 0, .5],
            97: [0, .44444, 0, 0, .48056],
            98: [0, .69444, 0, 0, .51667],
            99: [0, .44444, 0, 0, .44445],
            100: [0, .69444, 0, 0, .51667],
            101: [0, .44444, 0, 0, .44445],
            102: [0, .69444, .06944, 0, .30556],
            103: [.19444, .44444, .01389, 0, .5],
            104: [0, .69444, 0, 0, .51667],
            105: [0, .67937, 0, 0, .23889],
            106: [.19444, .67937, 0, 0, .26667],
            107: [0, .69444, 0, 0, .48889],
            108: [0, .69444, 0, 0, .23889],
            109: [0, .44444, 0, 0, .79445],
            110: [0, .44444, 0, 0, .51667],
            111: [0, .44444, 0, 0, .5],
            112: [.19444, .44444, 0, 0, .51667],
            113: [.19444, .44444, 0, 0, .51667],
            114: [0, .44444, .01389, 0, .34167],
            115: [0, .44444, 0, 0, .38333],
            116: [0, .57143, 0, 0, .36111],
            117: [0, .44444, 0, 0, .51667],
            118: [0, .44444, .01389, 0, .46111],
            119: [0, .44444, .01389, 0, .68334],
            120: [0, .44444, 0, 0, .46111],
            121: [.19444, .44444, .01389, 0, .46111],
            122: [0, .44444, 0, 0, .43472],
            126: [.35, .32659, 0, 0, .5],
            160: [0, 0, 0, 0, .25],
            168: [0, .67937, 0, 0, .5],
            176: [0, .69444, 0, 0, .66667],
            184: [.17014, 0, 0, 0, .44445],
            305: [0, .44444, 0, 0, .23889],
            567: [.19444, .44444, 0, 0, .26667],
            710: [0, .69444, 0, 0, .5],
            711: [0, .63194, 0, 0, .5],
            713: [0, .60889, 0, 0, .5],
            714: [0, .69444, 0, 0, .5],
            715: [0, .69444, 0, 0, .5],
            728: [0, .69444, 0, 0, .5],
            729: [0, .67937, 0, 0, .27778],
            730: [0, .69444, 0, 0, .66667],
            732: [0, .67659, 0, 0, .5],
            733: [0, .69444, 0, 0, .5],
            915: [0, .69444, 0, 0, .54167],
            916: [0, .69444, 0, 0, .83334],
            920: [0, .69444, 0, 0, .77778],
            923: [0, .69444, 0, 0, .61111],
            926: [0, .69444, 0, 0, .66667],
            928: [0, .69444, 0, 0, .70834],
            931: [0, .69444, 0, 0, .72222],
            933: [0, .69444, 0, 0, .77778],
            934: [0, .69444, 0, 0, .72222],
            936: [0, .69444, 0, 0, .77778],
            937: [0, .69444, 0, 0, .72222],
            8211: [0, .44444, .02778, 0, .5],
            8212: [0, .44444, .02778, 0, 1],
            8216: [0, .69444, 0, 0, .27778],
            8217: [0, .69444, 0, 0, .27778],
            8220: [0, .69444, 0, 0, .5],
            8221: [0, .69444, 0, 0, .5]
        },
        "Script-Regular": {
            32: [0, 0, 0, 0, .25],
            65: [0, .7, .22925, 0, .80253],
            66: [0, .7, .04087, 0, .90757],
            67: [0, .7, .1689, 0, .66619],
            68: [0, .7, .09371, 0, .77443],
            69: [0, .7, .18583, 0, .56162],
            70: [0, .7, .13634, 0, .89544],
            71: [0, .7, .17322, 0, .60961],
            72: [0, .7, .29694, 0, .96919],
            73: [0, .7, .19189, 0, .80907],
            74: [.27778, .7, .19189, 0, 1.05159],
            75: [0, .7, .31259, 0, .91364],
            76: [0, .7, .19189, 0, .87373],
            77: [0, .7, .15981, 0, 1.08031],
            78: [0, .7, .3525, 0, .9015],
            79: [0, .7, .08078, 0, .73787],
            80: [0, .7, .08078, 0, 1.01262],
            81: [0, .7, .03305, 0, .88282],
            82: [0, .7, .06259, 0, .85],
            83: [0, .7, .19189, 0, .86767],
            84: [0, .7, .29087, 0, .74697],
            85: [0, .7, .25815, 0, .79996],
            86: [0, .7, .27523, 0, .62204],
            87: [0, .7, .27523, 0, .80532],
            88: [0, .7, .26006, 0, .94445],
            89: [0, .7, .2939, 0, .70961],
            90: [0, .7, .24037, 0, .8212],
            160: [0, 0, 0, 0, .25]
        },
        "Size1-Regular": {
            32: [0, 0, 0, 0, .25],
            40: [.35001, .85, 0, 0, .45834],
            41: [.35001, .85, 0, 0, .45834],
            47: [.35001, .85, 0, 0, .57778],
            91: [.35001, .85, 0, 0, .41667],
            92: [.35001, .85, 0, 0, .57778],
            93: [.35001, .85, 0, 0, .41667],
            123: [.35001, .85, 0, 0, .58334],
            125: [.35001, .85, 0, 0, .58334],
            160: [0, 0, 0, 0, .25],
            710: [0, .72222, 0, 0, .55556],
            732: [0, .72222, 0, 0, .55556],
            770: [0, .72222, 0, 0, .55556],
            771: [0, .72222, 0, 0, .55556],
            8214: [-99e-5, .601, 0, 0, .77778],
            8593: [1e-5, .6, 0, 0, .66667],
            8595: [1e-5, .6, 0, 0, .66667],
            8657: [1e-5, .6, 0, 0, .77778],
            8659: [1e-5, .6, 0, 0, .77778],
            8719: [.25001, .75, 0, 0, .94445],
            8720: [.25001, .75, 0, 0, .94445],
            8721: [.25001, .75, 0, 0, 1.05556],
            8730: [.35001, .85, 0, 0, 1],
            8739: [-.00599, .606, 0, 0, .33333],
            8741: [-.00599, .606, 0, 0, .55556],
            8747: [.30612, .805, .19445, 0, .47222],
            8748: [.306, .805, .19445, 0, .47222],
            8749: [.306, .805, .19445, 0, .47222],
            8750: [.30612, .805, .19445, 0, .47222],
            8896: [.25001, .75, 0, 0, .83334],
            8897: [.25001, .75, 0, 0, .83334],
            8898: [.25001, .75, 0, 0, .83334],
            8899: [.25001, .75, 0, 0, .83334],
            8968: [.35001, .85, 0, 0, .47222],
            8969: [.35001, .85, 0, 0, .47222],
            8970: [.35001, .85, 0, 0, .47222],
            8971: [.35001, .85, 0, 0, .47222],
            9168: [-99e-5, .601, 0, 0, .66667],
            10216: [.35001, .85, 0, 0, .47222],
            10217: [.35001, .85, 0, 0, .47222],
            10752: [.25001, .75, 0, 0, 1.11111],
            10753: [.25001, .75, 0, 0, 1.11111],
            10754: [.25001, .75, 0, 0, 1.11111],
            10756: [.25001, .75, 0, 0, .83334],
            10758: [.25001, .75, 0, 0, .83334]
        },
        "Size2-Regular": {
            32: [0, 0, 0, 0, .25],
            40: [.65002, 1.15, 0, 0, .59722],
            41: [.65002, 1.15, 0, 0, .59722],
            47: [.65002, 1.15, 0, 0, .81111],
            91: [.65002, 1.15, 0, 0, .47222],
            92: [.65002, 1.15, 0, 0, .81111],
            93: [.65002, 1.15, 0, 0, .47222],
            123: [.65002, 1.15, 0, 0, .66667],
            125: [.65002, 1.15, 0, 0, .66667],
            160: [0, 0, 0, 0, .25],
            710: [0, .75, 0, 0, 1],
            732: [0, .75, 0, 0, 1],
            770: [0, .75, 0, 0, 1],
            771: [0, .75, 0, 0, 1],
            8719: [.55001, 1.05, 0, 0, 1.27778],
            8720: [.55001, 1.05, 0, 0, 1.27778],
            8721: [.55001, 1.05, 0, 0, 1.44445],
            8730: [.65002, 1.15, 0, 0, 1],
            8747: [.86225, 1.36, .44445, 0, .55556],
            8748: [.862, 1.36, .44445, 0, .55556],
            8749: [.862, 1.36, .44445, 0, .55556],
            8750: [.86225, 1.36, .44445, 0, .55556],
            8896: [.55001, 1.05, 0, 0, 1.11111],
            8897: [.55001, 1.05, 0, 0, 1.11111],
            8898: [.55001, 1.05, 0, 0, 1.11111],
            8899: [.55001, 1.05, 0, 0, 1.11111],
            8968: [.65002, 1.15, 0, 0, .52778],
            8969: [.65002, 1.15, 0, 0, .52778],
            8970: [.65002, 1.15, 0, 0, .52778],
            8971: [.65002, 1.15, 0, 0, .52778],
            10216: [.65002, 1.15, 0, 0, .61111],
            10217: [.65002, 1.15, 0, 0, .61111],
            10752: [.55001, 1.05, 0, 0, 1.51112],
            10753: [.55001, 1.05, 0, 0, 1.51112],
            10754: [.55001, 1.05, 0, 0, 1.51112],
            10756: [.55001, 1.05, 0, 0, 1.11111],
            10758: [.55001, 1.05, 0, 0, 1.11111]
        },
        "Size3-Regular": {
            32: [0, 0, 0, 0, .25],
            40: [.95003, 1.45, 0, 0, .73611],
            41: [.95003, 1.45, 0, 0, .73611],
            47: [.95003, 1.45, 0, 0, 1.04445],
            91: [.95003, 1.45, 0, 0, .52778],
            92: [.95003, 1.45, 0, 0, 1.04445],
            93: [.95003, 1.45, 0, 0, .52778],
            123: [.95003, 1.45, 0, 0, .75],
            125: [.95003, 1.45, 0, 0, .75],
            160: [0, 0, 0, 0, .25],
            710: [0, .75, 0, 0, 1.44445],
            732: [0, .75, 0, 0, 1.44445],
            770: [0, .75, 0, 0, 1.44445],
            771: [0, .75, 0, 0, 1.44445],
            8730: [.95003, 1.45, 0, 0, 1],
            8968: [.95003, 1.45, 0, 0, .58334],
            8969: [.95003, 1.45, 0, 0, .58334],
            8970: [.95003, 1.45, 0, 0, .58334],
            8971: [.95003, 1.45, 0, 0, .58334],
            10216: [.95003, 1.45, 0, 0, .75],
            10217: [.95003, 1.45, 0, 0, .75]
        },
        "Size4-Regular": {
            32: [0, 0, 0, 0, .25],
            40: [1.25003, 1.75, 0, 0, .79167],
            41: [1.25003, 1.75, 0, 0, .79167],
            47: [1.25003, 1.75, 0, 0, 1.27778],
            91: [1.25003, 1.75, 0, 0, .58334],
            92: [1.25003, 1.75, 0, 0, 1.27778],
            93: [1.25003, 1.75, 0, 0, .58334],
            123: [1.25003, 1.75, 0, 0, .80556],
            125: [1.25003, 1.75, 0, 0, .80556],
            160: [0, 0, 0, 0, .25],
            710: [0, .825, 0, 0, 1.8889],
            732: [0, .825, 0, 0, 1.8889],
            770: [0, .825, 0, 0, 1.8889],
            771: [0, .825, 0, 0, 1.8889],
            8730: [1.25003, 1.75, 0, 0, 1],
            8968: [1.25003, 1.75, 0, 0, .63889],
            8969: [1.25003, 1.75, 0, 0, .63889],
            8970: [1.25003, 1.75, 0, 0, .63889],
            8971: [1.25003, 1.75, 0, 0, .63889],
            9115: [.64502, 1.155, 0, 0, .875],
            9116: [1e-5, .6, 0, 0, .875],
            9117: [.64502, 1.155, 0, 0, .875],
            9118: [.64502, 1.155, 0, 0, .875],
            9119: [1e-5, .6, 0, 0, .875],
            9120: [.64502, 1.155, 0, 0, .875],
            9121: [.64502, 1.155, 0, 0, .66667],
            9122: [-99e-5, .601, 0, 0, .66667],
            9123: [.64502, 1.155, 0, 0, .66667],
            9124: [.64502, 1.155, 0, 0, .66667],
            9125: [-99e-5, .601, 0, 0, .66667],
            9126: [.64502, 1.155, 0, 0, .66667],
            9127: [1e-5, .9, 0, 0, .88889],
            9128: [.65002, 1.15, 0, 0, .88889],
            9129: [.90001, 0, 0, 0, .88889],
            9130: [0, .3, 0, 0, .88889],
            9131: [1e-5, .9, 0, 0, .88889],
            9132: [.65002, 1.15, 0, 0, .88889],
            9133: [.90001, 0, 0, 0, .88889],
            9143: [.88502, .915, 0, 0, 1.05556],
            10216: [1.25003, 1.75, 0, 0, .80556],
            10217: [1.25003, 1.75, 0, 0, .80556],
            57344: [-.00499, .605, 0, 0, 1.05556],
            57345: [-.00499, .605, 0, 0, 1.05556],
            57680: [0, .12, 0, 0, .45],
            57681: [0, .12, 0, 0, .45],
            57682: [0, .12, 0, 0, .45],
            57683: [0, .12, 0, 0, .45]
        },
        "Typewriter-Regular": {
            32: [0, 0, 0, 0, .525],
            33: [0, .61111, 0, 0, .525],
            34: [0, .61111, 0, 0, .525],
            35: [0, .61111, 0, 0, .525],
            36: [.08333, .69444, 0, 0, .525],
            37: [.08333, .69444, 0, 0, .525],
            38: [0, .61111, 0, 0, .525],
            39: [0, .61111, 0, 0, .525],
            40: [.08333, .69444, 0, 0, .525],
            41: [.08333, .69444, 0, 0, .525],
            42: [0, .52083, 0, 0, .525],
            43: [-.08056, .53055, 0, 0, .525],
            44: [.13889, .125, 0, 0, .525],
            45: [-.08056, .53055, 0, 0, .525],
            46: [0, .125, 0, 0, .525],
            47: [.08333, .69444, 0, 0, .525],
            48: [0, .61111, 0, 0, .525],
            49: [0, .61111, 0, 0, .525],
            50: [0, .61111, 0, 0, .525],
            51: [0, .61111, 0, 0, .525],
            52: [0, .61111, 0, 0, .525],
            53: [0, .61111, 0, 0, .525],
            54: [0, .61111, 0, 0, .525],
            55: [0, .61111, 0, 0, .525],
            56: [0, .61111, 0, 0, .525],
            57: [0, .61111, 0, 0, .525],
            58: [0, .43056, 0, 0, .525],
            59: [.13889, .43056, 0, 0, .525],
            60: [-.05556, .55556, 0, 0, .525],
            61: [-.19549, .41562, 0, 0, .525],
            62: [-.05556, .55556, 0, 0, .525],
            63: [0, .61111, 0, 0, .525],
            64: [0, .61111, 0, 0, .525],
            65: [0, .61111, 0, 0, .525],
            66: [0, .61111, 0, 0, .525],
            67: [0, .61111, 0, 0, .525],
            68: [0, .61111, 0, 0, .525],
            69: [0, .61111, 0, 0, .525],
            70: [0, .61111, 0, 0, .525],
            71: [0, .61111, 0, 0, .525],
            72: [0, .61111, 0, 0, .525],
            73: [0, .61111, 0, 0, .525],
            74: [0, .61111, 0, 0, .525],
            75: [0, .61111, 0, 0, .525],
            76: [0, .61111, 0, 0, .525],
            77: [0, .61111, 0, 0, .525],
            78: [0, .61111, 0, 0, .525],
            79: [0, .61111, 0, 0, .525],
            80: [0, .61111, 0, 0, .525],
            81: [.13889, .61111, 0, 0, .525],
            82: [0, .61111, 0, 0, .525],
            83: [0, .61111, 0, 0, .525],
            84: [0, .61111, 0, 0, .525],
            85: [0, .61111, 0, 0, .525],
            86: [0, .61111, 0, 0, .525],
            87: [0, .61111, 0, 0, .525],
            88: [0, .61111, 0, 0, .525],
            89: [0, .61111, 0, 0, .525],
            90: [0, .61111, 0, 0, .525],
            91: [.08333, .69444, 0, 0, .525],
            92: [.08333, .69444, 0, 0, .525],
            93: [.08333, .69444, 0, 0, .525],
            94: [0, .61111, 0, 0, .525],
            95: [.09514, 0, 0, 0, .525],
            96: [0, .61111, 0, 0, .525],
            97: [0, .43056, 0, 0, .525],
            98: [0, .61111, 0, 0, .525],
            99: [0, .43056, 0, 0, .525],
            100: [0, .61111, 0, 0, .525],
            101: [0, .43056, 0, 0, .525],
            102: [0, .61111, 0, 0, .525],
            103: [.22222, .43056, 0, 0, .525],
            104: [0, .61111, 0, 0, .525],
            105: [0, .61111, 0, 0, .525],
            106: [.22222, .61111, 0, 0, .525],
            107: [0, .61111, 0, 0, .525],
            108: [0, .61111, 0, 0, .525],
            109: [0, .43056, 0, 0, .525],
            110: [0, .43056, 0, 0, .525],
            111: [0, .43056, 0, 0, .525],
            112: [.22222, .43056, 0, 0, .525],
            113: [.22222, .43056, 0, 0, .525],
            114: [0, .43056, 0, 0, .525],
            115: [0, .43056, 0, 0, .525],
            116: [0, .55358, 0, 0, .525],
            117: [0, .43056, 0, 0, .525],
            118: [0, .43056, 0, 0, .525],
            119: [0, .43056, 0, 0, .525],
            120: [0, .43056, 0, 0, .525],
            121: [.22222, .43056, 0, 0, .525],
            122: [0, .43056, 0, 0, .525],
            123: [.08333, .69444, 0, 0, .525],
            124: [.08333, .69444, 0, 0, .525],
            125: [.08333, .69444, 0, 0, .525],
            126: [0, .61111, 0, 0, .525],
            127: [0, .61111, 0, 0, .525],
            160: [0, 0, 0, 0, .525],
            176: [0, .61111, 0, 0, .525],
            184: [.19445, 0, 0, 0, .525],
            305: [0, .43056, 0, 0, .525],
            567: [.22222, .43056, 0, 0, .525],
            711: [0, .56597, 0, 0, .525],
            713: [0, .56555, 0, 0, .525],
            714: [0, .61111, 0, 0, .525],
            715: [0, .61111, 0, 0, .525],
            728: [0, .61111, 0, 0, .525],
            730: [0, .61111, 0, 0, .525],
            770: [0, .61111, 0, 0, .525],
            771: [0, .61111, 0, 0, .525],
            776: [0, .61111, 0, 0, .525],
            915: [0, .61111, 0, 0, .525],
            916: [0, .61111, 0, 0, .525],
            920: [0, .61111, 0, 0, .525],
            923: [0, .61111, 0, 0, .525],
            926: [0, .61111, 0, 0, .525],
            928: [0, .61111, 0, 0, .525],
            931: [0, .61111, 0, 0, .525],
            933: [0, .61111, 0, 0, .525],
            934: [0, .61111, 0, 0, .525],
            936: [0, .61111, 0, 0, .525],
            937: [0, .61111, 0, 0, .525],
            8216: [0, .61111, 0, 0, .525],
            8217: [0, .61111, 0, 0, .525],
            8242: [0, .61111, 0, 0, .525],
            9251: [.11111, .21944, 0, 0, .525]
        }
    },
    Fe = {
        slant: [.25, .25, .25],
        space: [0, 0, 0],
        stretch: [0, 0, 0],
        shrink: [0, 0, 0],
        xHeight: [.431, .431, .431],
        quad: [1, 1.171, 1.472],
        extraSpace: [0, 0, 0],
        num1: [.677, .732, .925],
        num2: [.394, .384, .387],
        num3: [.444, .471, .504],
        denom1: [.686, .752, 1.025],
        denom2: [.345, .344, .532],
        sup1: [.413, .503, .504],
        sup2: [.363, .431, .404],
        sup3: [.289, .286, .294],
        sub1: [.15, .143, .2],
        sub2: [.247, .286, .4],
        supDrop: [.386, .353, .494],
        subDrop: [.05, .071, .1],
        delim1: [2.39, 1.7, 1.98],
        delim2: [1.01, 1.157, 1.42],
        axisHeight: [.25, .25, .25],
        defaultRuleThickness: [.04, .049, .049],
        bigOpSpacing1: [.111, .111, .111],
        bigOpSpacing2: [.166, .166, .166],
        bigOpSpacing3: [.2, .2, .2],
        bigOpSpacing4: [.6, .611, .611],
        bigOpSpacing5: [.1, .143, .143],
        sqrtRuleThickness: [.04, .04, .04],
        ptPerEm: [10, 10, 10],
        doubleRuleSep: [.2, .2, .2],
        arrayRuleWidth: [.04, .04, .04],
        fboxsep: [.3, .3, .3],
        fboxrule: [.04, .04, .04]
    },
    Ie = {
        Å: `A`,
        Ð: `D`,
        Þ: `o`,
        å: `a`,
        ð: `d`,
        þ: `o`,
        А: `A`,
        Б: `B`,
        В: `B`,
        Г: `F`,
        Д: `A`,
        Е: `E`,
        Ж: `K`,
        З: `3`,
        И: `N`,
        Й: `N`,
        К: `K`,
        Л: `N`,
        М: `M`,
        Н: `H`,
        О: `O`,
        П: `N`,
        Р: `P`,
        С: `C`,
        Т: `T`,
        У: `y`,
        Ф: `O`,
        Х: `X`,
        Ц: `U`,
        Ч: `h`,
        Ш: `W`,
        Щ: `W`,
        Ъ: `B`,
        Ы: `X`,
        Ь: `B`,
        Э: `3`,
        Ю: `X`,
        Я: `R`,
        а: `a`,
        б: `b`,
        в: `a`,
        г: `r`,
        д: `y`,
        е: `e`,
        ж: `m`,
        з: `e`,
        и: `n`,
        й: `n`,
        к: `n`,
        л: `n`,
        м: `m`,
        н: `n`,
        о: `o`,
        п: `n`,
        р: `p`,
        с: `c`,
        т: `o`,
        у: `y`,
        ф: `b`,
        х: `x`,
        ц: `n`,
        ч: `n`,
        ш: `w`,
        щ: `w`,
        ъ: `a`,
        ы: `m`,
        ь: `a`,
        э: `e`,
        ю: `m`,
        я: `r`
    };

function Le(e, t) {
    Pe[e] = t
}

function Re(e, t, n) {
    if (!Pe[t]) throw Error(`Font metrics not found for font: ` + t + `.`);
    var r = e.charCodeAt(0),
        i = Pe[t][r];
    if (!i && e[0] in Ie && (r = Ie[e[0]].charCodeAt(0), i = Pe[t][r]), !i && n === `text` && be(r) && (i = Pe[t][77]), i) return {
        depth: i[0],
        height: i[1],
        italic: i[2],
        skew: i[3],
        width: i[4]
    }
}
var ze = {};

function Be(e) {
    var t = e >= 5 ? 0 : e >= 3 ? 1 : 2;
    if (!ze[t]) {
        var n = ze[t] = {
            cssEmPerMu: Fe.quad[t] / 18
        };
        for (var r in Fe) Fe.hasOwnProperty(r) && (n[r] = Fe[r][t])
    }
    return ze[t]
}
var Ve = [
        [1, 1, 1],
        [2, 1, 1],
        [3, 1, 1],
        [4, 2, 1],
        [5, 2, 1],
        [6, 3, 1],
        [7, 4, 2],
        [8, 6, 3],
        [9, 7, 6],
        [10, 8, 7],
        [11, 10, 9]
    ],
    He = [.5, .6, .7, .8, .9, 1, 1.2, 1.44, 1.728, 2.074, 2.488],
    Ue = function(e, t) {
        return t.size < 2 ? e : Ve[e - 1][t.size - 1]
    },
    We = class e {
        constructor(t) {
            this.style = void 0, this.color = void 0, this.size = void 0, this.textSize = void 0, this.phantom = void 0, this.font = void 0, this.fontFamily = void 0, this.fontWeight = void 0, this.fontShape = void 0, this.sizeMultiplier = void 0, this.maxSize = void 0, this.minRuleThickness = void 0, this._fontMetrics = void 0, this.style = t.style, this.color = t.color, this.size = t.size || e.BASESIZE, this.textSize = t.textSize || this.size, this.phantom = !!t.phantom, this.font = t.font || ``, this.fontFamily = t.fontFamily || ``, this.fontWeight = t.fontWeight || ``, this.fontShape = t.fontShape || ``, this.sizeMultiplier = He[this.size - 1], this.maxSize = t.maxSize, this.minRuleThickness = t.minRuleThickness, this._fontMetrics = void 0
        }
        extend(t) {
            var n = {
                style: this.style,
                size: this.size,
                textSize: this.textSize,
                color: this.color,
                phantom: this.phantom,
                font: this.font,
                fontFamily: this.fontFamily,
                fontWeight: this.fontWeight,
                fontShape: this.fontShape,
                maxSize: this.maxSize,
                minRuleThickness: this.minRuleThickness
            };
            for (var r in t) t.hasOwnProperty(r) && (n[r] = t[r]);
            return new e(n)
        }
        havingStyle(e) {
            return this.style === e ? this : this.extend({
                style: e,
                size: Ue(this.textSize, e)
            })
        }
        havingCrampedStyle() {
            return this.havingStyle(this.style.cramp())
        }
        havingSize(e) {
            return this.size === e && this.textSize === e ? this : this.extend({
                style: this.style.text(),
                size: e,
                textSize: e,
                sizeMultiplier: He[e - 1]
            })
        }
        havingBaseStyle(t) {
            t ||= this.style.text();
            var n = Ue(e.BASESIZE, t);
            return this.size === n && this.textSize === e.BASESIZE && this.style === t ? this : this.extend({
                style: t,
                size: n
            })
        }
        havingBaseSizing() {
            var e;
            switch (this.style.id) {
                case 4:
                case 5:
                    e = 3;
                    break;
                case 6:
                case 7:
                    e = 1;
                    break;
                default:
                    e = 6
            }
            return this.extend({
                style: this.style.text(),
                size: e
            })
        }
        withColor(e) {
            return this.extend({
                color: e
            })
        }
        withPhantom() {
            return this.extend({
                phantom: !0
            })
        }
        withFont(e) {
            return this.extend({
                font: e
            })
        }
        withTextFontFamily(e) {
            return this.extend({
                fontFamily: e,
                font: ``
            })
        }
        withTextFontWeight(e) {
            return this.extend({
                fontWeight: e,
                font: ``
            })
        }
        withTextFontShape(e) {
            return this.extend({
                fontShape: e,
                font: ``
            })
        }
        sizingClasses(e) {
            return e.size === this.size ? [] : [`sizing`, `reset-size` + e.size, `size` + this.size]
        }
        baseSizingClasses() {
            return this.size === e.BASESIZE ? [] : [`sizing`, `reset-size` + this.size, `size` + e.BASESIZE]
        }
        fontMetrics() {
            return this._fontMetrics ||= Be(this.size), this._fontMetrics
        }
        getColor() {
            return this.phantom ? `transparent` : this.color
        }
    };
We.BASESIZE = 6;
var Ge = {
        pt: 1,
        mm: 7227 / 2540,
        cm: 7227 / 254,
        in: 72.27,
        bp: 803 / 800,
        pc: 12,
        dd: 1238 / 1157,
        cc: 14856 / 1157,
        nd: 685 / 642,
        nc: 1370 / 107,
        sp: 1 / 65536,
        px: 803 / 800
    },
    Ke = {
        ex: !0,
        em: !0,
        mu: !0
    },
    qe = function(e) {
        return typeof e != `string` && (e = e.unit), e in Ge || e in Ke || e === `ex`
    },
    O = function(e, t) {
        var n;
        if (e.unit in Ge) n = Ge[e.unit] / t.fontMetrics().ptPerEm / t.sizeMultiplier;
        else if (e.unit === `mu`) n = t.fontMetrics().cssEmPerMu;
        else {
            var r = t.style.isTight() ? t.havingStyle(t.style.text()) : t;
            if (e.unit === `ex`) n = r.fontMetrics().xHeight;
            else if (e.unit === `em`) n = r.fontMetrics().quad;
            else throw new p(`Invalid unit: '` + e.unit + `'`);
            r !== t && (n *= r.sizeMultiplier / t.sizeMultiplier)
        }
        return Math.min(e.number * n, t.maxSize)
    },
    k = function(e) {
        return +e.toFixed(4) + `em`
    },
    Je = function(e) {
        return e.filter(e => e).join(` `)
    },
    Ye = function(e, t, n) {
        if (this.classes = e || [], this.attributes = {}, this.height = 0, this.depth = 0, this.maxFontSize = 0, this.style = n || {}, t) {
            t.style.isTight() && this.classes.push(`mtight`);
            var r = t.getColor();
            r && (this.style.color = r)
        }
    },
    Xe = function(e) {
        var t = document.createElement(e);
        for (var n in t.className = Je(this.classes), this.style) this.style.hasOwnProperty(n) && (t.style[n] = this.style[n]);
        for (var r in this.attributes) this.attributes.hasOwnProperty(r) && t.setAttribute(r, this.attributes[r]);
        for (var i = 0; i < this.children.length; i++) t.appendChild(this.children[i].toNode());
        return t
    },
    Ze = /[\s"'>/=\x00-\x1f]/,
    Qe = function(e) {
        var t = `<` + e;
        this.classes.length && (t += ` class="` + w.escape(Je(this.classes)) + `"`);
        var n = ``;
        for (var r in this.style) this.style.hasOwnProperty(r) && (n += w.hyphenate(r) + `:` + this.style[r] + `;`);
        for (var i in n && (t += ` style="` + w.escape(n) + `"`), this.attributes)
            if (this.attributes.hasOwnProperty(i)) {
                if (Ze.test(i)) throw new p(`Invalid attribute name '` + i + `'`);
                t += ` ` + i + `="` + w.escape(this.attributes[i]) + `"`
            } t += `>`;
        for (var a = 0; a < this.children.length; a++) t += this.children[a].toMarkup();
        return t += `</` + e + `>`, t
    },
    $e = class {
        constructor(e, t, n, r) {
            this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.width = void 0, this.maxFontSize = void 0, this.style = void 0, Ye.call(this, e, n, r), this.children = t || []
        }
        setAttribute(e, t) {
            this.attributes[e] = t
        }
        hasClass(e) {
            return w.contains(this.classes, e)
        }
        toNode() {
            return Xe.call(this, `span`)
        }
        toMarkup() {
            return Qe.call(this, `span`)
        }
    },
    et = class {
        constructor(e, t, n, r) {
            this.children = void 0, this.attributes = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, Ye.call(this, t, r), this.children = n || [], this.setAttribute(`href`, e)
        }
        setAttribute(e, t) {
            this.attributes[e] = t
        }
        hasClass(e) {
            return w.contains(this.classes, e)
        }
        toNode() {
            return Xe.call(this, `a`)
        }
        toMarkup() {
            return Qe.call(this, `a`)
        }
    },
    tt = class {
        constructor(e, t, n) {
            this.src = void 0, this.alt = void 0, this.classes = void 0, this.height = void 0, this.depth = void 0, this.maxFontSize = void 0, this.style = void 0, this.alt = t, this.src = e, this.classes = [`mord`], this.style = n
        }
        hasClass(e) {
            return w.contains(this.classes, e)
        }
        toNode() {
            var e = document.createElement(`img`);
            for (var t in e.src = this.src, e.alt = this.alt, e.className = `mord`, this.style) this.style.hasOwnProperty(t) && (e.style[t] = this.style[t]);
            return e
        }
        toMarkup() {
            var e = `<img src="` + w.escape(this.src) + `"` + (` alt="` + w.escape(this.alt) + `"`),
                t = ``;
            for (var n in this.style) this.style.hasOwnProperty(n) && (t += w.hyphenate(n) + `:` + this.style[n] + `;`);
            return t && (e += ` style="` + w.escape(t) + `"`), e += `'/>`, e
        }
    },
    nt = {
        î: `ı̂`,
        ï: `ı̈`,
        í: `ı́`,
        ì: `ı̀`
    },
    rt = class {
        constructor(e, t, n, r, i, a, o, s) {
            this.text = void 0, this.height = void 0, this.depth = void 0, this.italic = void 0, this.skew = void 0, this.width = void 0, this.maxFontSize = void 0, this.classes = void 0, this.style = void 0, this.text = e, this.height = t || 0, this.depth = n || 0, this.italic = r || 0, this.skew = i || 0, this.width = a || 0, this.classes = o || [], this.style = s || {}, this.maxFontSize = 0;
            var c = ve(this.text.charCodeAt(0));
            c && this.classes.push(c + `_fallback`), /[îïíì]/.test(this.text) && (this.text = nt[this.text])
        }
        hasClass(e) {
            return w.contains(this.classes, e)
        }
        toNode() {
            var e = document.createTextNode(this.text),
                t = null;
            for (var n in this.italic > 0 && (t = document.createElement(`span`), t.style.marginRight = k(this.italic)), this.classes.length > 0 && (t ||= document.createElement(`span`), t.className = Je(this.classes)), this.style) this.style.hasOwnProperty(n) && (t ||= document.createElement(`span`), t.style[n] = this.style[n]);
            return t ? (t.appendChild(e), t) : e
        }
        toMarkup() {
            var e = !1,
                t = `<span`;
            this.classes.length && (e = !0, t += ` class="`, t += w.escape(Je(this.classes)), t += `"`);
            var n = ``;
            for (var r in this.italic > 0 && (n += `margin-right:` + this.italic + `em;`), this.style) this.style.hasOwnProperty(r) && (n += w.hyphenate(r) + `:` + this.style[r] + `;`);
            n && (e = !0, t += ` style="` + w.escape(n) + `"`);
            var i = w.escape(this.text);
            return e ? (t += `>`, t += i, t += `</span>`, t) : i
        }
    },
    it = class {
        constructor(e, t) {
            this.children = void 0, this.attributes = void 0, this.children = e || [], this.attributes = t || {}
        }
        toNode() {
            var e = document.createElementNS(`http://www.w3.org/2000/svg`, `svg`);
            for (var t in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, t) && e.setAttribute(t, this.attributes[t]);
            for (var n = 0; n < this.children.length; n++) e.appendChild(this.children[n].toNode());
            return e
        }
        toMarkup() {
            var e = `<svg xmlns="http://www.w3.org/2000/svg"`;
            for (var t in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, t) && (e += ` ` + t + `="` + w.escape(this.attributes[t]) + `"`);
            e += `>`;
            for (var n = 0; n < this.children.length; n++) e += this.children[n].toMarkup();
            return e += `</svg>`, e
        }
    },
    at = class {
        constructor(e, t) {
            this.pathName = void 0, this.alternate = void 0, this.pathName = e, this.alternate = t
        }
        toNode() {
            var e = document.createElementNS(`http://www.w3.org/2000/svg`, `path`);
            return this.alternate ? e.setAttribute(`d`, this.alternate) : e.setAttribute(`d`, je[this.pathName]), e
        }
        toMarkup() {
            return this.alternate ? `<path d="` + w.escape(this.alternate) + `"/>` : `<path d="` + w.escape(je[this.pathName]) + `"/>`
        }
    },
    ot = class {
        constructor(e) {
            this.attributes = void 0, this.attributes = e || {}
        }
        toNode() {
            var e = document.createElementNS(`http://www.w3.org/2000/svg`, `line`);
            for (var t in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, t) && e.setAttribute(t, this.attributes[t]);
            return e
        }
        toMarkup() {
            var e = `<line`;
            for (var t in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, t) && (e += ` ` + t + `="` + w.escape(this.attributes[t]) + `"`);
            return e += `/>`, e
        }
    };

function st(e) {
    if (e instanceof rt) return e;
    throw Error(`Expected symbolNode but got ` + String(e) + `.`)
}

function ct(e) {
    if (e instanceof $e) return e;
    throw Error(`Expected span<HtmlDomNode> but got ` + String(e) + `.`)
}
var lt = {
        bin: 1,
        close: 1,
        inner: 1,
        open: 1,
        punct: 1,
        rel: 1
    },
    ut = {
        "accent-token": 1,
        mathord: 1,
        "op-token": 1,
        spacing: 1,
        textord: 1
    },
    dt = {
        math: {},
        text: {}
    };

function A(e, t, n, r, i, a) {
    dt[e][i] = {
        font: t,
        group: n,
        replace: r
    }, a && r && (dt[e][r] = dt[e][i])
}
var j = `math`,
    M = `text`,
    N = `main`,
    P = `ams`,
    ft = `accent-token`,
    F = `bin`,
    pt = `close`,
    mt = `inner`,
    I = `mathord`,
    ht = `op-token`,
    gt = `open`,
    _t = `punct`,
    L = `rel`,
    vt = `spacing`,
    R = `textord`;
A(j, N, L, `≡`, `\\equiv`, !0), A(j, N, L, `≺`, `\\prec`, !0), A(j, N, L, `≻`, `\\succ`, !0), A(j, N, L, `∼`, `\\sim`, !0), A(j, N, L, `⊥`, `\\perp`), A(j, N, L, `⪯`, `\\preceq`, !0), A(j, N, L, `⪰`, `\\succeq`, !0), A(j, N, L, `≃`, `\\simeq`, !0), A(j, N, L, `∣`, `\\mid`, !0), A(j, N, L, `≪`, `\\ll`, !0), A(j, N, L, `≫`, `\\gg`, !0), A(j, N, L, `≍`, `\\asymp`, !0), A(j, N, L, `∥`, `\\parallel`), A(j, N, L, `⋈`, `\\bowtie`, !0), A(j, N, L, `⌣`, `\\smile`, !0), A(j, N, L, `⊑`, `\\sqsubseteq`, !0), A(j, N, L, `⊒`, `\\sqsupseteq`, !0), A(j, N, L, `≐`, `\\doteq`, !0), A(j, N, L, `⌢`, `\\frown`, !0), A(j, N, L, `∋`, `\\ni`, !0), A(j, N, L, `∝`, `\\propto`, !0), A(j, N, L, `⊢`, `\\vdash`, !0), A(j, N, L, `⊣`, `\\dashv`, !0), A(j, N, L, `∋`, `\\owns`), A(j, N, _t, `.`, `\\ldotp`), A(j, N, _t, `⋅`, `\\cdotp`), A(j, N, R, `#`, `\\#`), A(M, N, R, `#`, `\\#`), A(j, N, R, `&`, `\\&`), A(M, N, R, `&`, `\\&`), A(j, N, R, `ℵ`, `\\aleph`, !0), A(j, N, R, `∀`, `\\forall`, !0), A(j, N, R, `ℏ`, `\\hbar`, !0), A(j, N, R, `∃`, `\\exists`, !0), A(j, N, R, `∇`, `\\nabla`, !0), A(j, N, R, `♭`, `\\flat`, !0), A(j, N, R, `ℓ`, `\\ell`, !0), A(j, N, R, `♮`, `\\natural`, !0), A(j, N, R, `♣`, `\\clubsuit`, !0), A(j, N, R, `℘`, `\\wp`, !0), A(j, N, R, `♯`, `\\sharp`, !0), A(j, N, R, `♢`, `\\diamondsuit`, !0), A(j, N, R, `ℜ`, `\\Re`, !0), A(j, N, R, `♡`, `\\heartsuit`, !0), A(j, N, R, `ℑ`, `\\Im`, !0), A(j, N, R, `♠`, `\\spadesuit`, !0), A(j, N, R, `§`, `\\S`, !0), A(M, N, R, `§`, `\\S`), A(j, N, R, `¶`, `\\P`, !0), A(M, N, R, `¶`, `\\P`), A(j, N, R, `†`, `\\dag`), A(M, N, R, `†`, `\\dag`), A(M, N, R, `†`, `\\textdagger`), A(j, N, R, `‡`, `\\ddag`), A(M, N, R, `‡`, `\\ddag`), A(M, N, R, `‡`, `\\textdaggerdbl`), A(j, N, pt, `⎱`, `\\rmoustache`, !0), A(j, N, gt, `⎰`, `\\lmoustache`, !0), A(j, N, pt, `⟯`, `\\rgroup`, !0), A(j, N, gt, `⟮`, `\\lgroup`, !0), A(j, N, F, `∓`, `\\mp`, !0), A(j, N, F, `⊖`, `\\ominus`, !0), A(j, N, F, `⊎`, `\\uplus`, !0), A(j, N, F, `⊓`, `\\sqcap`, !0), A(j, N, F, `∗`, `\\ast`), A(j, N, F, `⊔`, `\\sqcup`, !0), A(j, N, F, `◯`, `\\bigcirc`, !0), A(j, N, F, `∙`, `\\bullet`, !0), A(j, N, F, `‡`, `\\ddagger`), A(j, N, F, `≀`, `\\wr`, !0), A(j, N, F, `⨿`, `\\amalg`), A(j, N, F, `&`, `\\And`), A(j, N, L, `⟵`, `\\longleftarrow`, !0), A(j, N, L, `⇐`, `\\Leftarrow`, !0), A(j, N, L, `⟸`, `\\Longleftarrow`, !0), A(j, N, L, `⟶`, `\\longrightarrow`, !0), A(j, N, L, `⇒`, `\\Rightarrow`, !0), A(j, N, L, `⟹`, `\\Longrightarrow`, !0), A(j, N, L, `↔`, `\\leftrightarrow`, !0), A(j, N, L, `⟷`, `\\longleftrightarrow`, !0), A(j, N, L, `⇔`, `\\Leftrightarrow`, !0), A(j, N, L, `⟺`, `\\Longleftrightarrow`, !0), A(j, N, L, `↦`, `\\mapsto`, !0), A(j, N, L, `⟼`, `\\longmapsto`, !0), A(j, N, L, `↗`, `\\nearrow`, !0), A(j, N, L, `↩`, `\\hookleftarrow`, !0), A(j, N, L, `↪`, `\\hookrightarrow`, !0), A(j, N, L, `↘`, `\\searrow`, !0), A(j, N, L, `↼`, `\\leftharpoonup`, !0), A(j, N, L, `⇀`, `\\rightharpoonup`, !0), A(j, N, L, `↙`, `\\swarrow`, !0), A(j, N, L, `↽`, `\\leftharpoondown`, !0), A(j, N, L, `⇁`, `\\rightharpoondown`, !0), A(j, N, L, `↖`, `\\nwarrow`, !0), A(j, N, L, `⇌`, `\\rightleftharpoons`, !0), A(j, P, L, `≮`, `\\nless`, !0), A(j, P, L, ``, `\\@nleqslant`), A(j, P, L, ``, `\\@nleqq`), A(j, P, L, `⪇`, `\\lneq`, !0), A(j, P, L, `≨`, `\\lneqq`, !0), A(j, P, L, ``, `\\@lvertneqq`), A(j, P, L, `⋦`, `\\lnsim`, !0), A(j, P, L, `⪉`, `\\lnapprox`, !0), A(j, P, L, `⊀`, `\\nprec`, !0), A(j, P, L, `⋠`, `\\npreceq`, !0), A(j, P, L, `⋨`, `\\precnsim`, !0), A(j, P, L, `⪹`, `\\precnapprox`, !0), A(j, P, L, `≁`, `\\nsim`, !0), A(j, P, L, ``, `\\@nshortmid`), A(j, P, L, `∤`, `\\nmid`, !0), A(j, P, L, `⊬`, `\\nvdash`, !0), A(j, P, L, `⊭`, `\\nvDash`, !0), A(j, P, L, `⋪`, `\\ntriangleleft`), A(j, P, L, `⋬`, `\\ntrianglelefteq`, !0), A(j, P, L, `⊊`, `\\subsetneq`, !0), A(j, P, L, ``, `\\@varsubsetneq`), A(j, P, L, `⫋`, `\\subsetneqq`, !0), A(j, P, L, ``, `\\@varsubsetneqq`), A(j, P, L, `≯`, `\\ngtr`, !0), A(j, P, L, ``, `\\@ngeqslant`), A(j, P, L, ``, `\\@ngeqq`), A(j, P, L, `⪈`, `\\gneq`, !0), A(j, P, L, `≩`, `\\gneqq`, !0), A(j, P, L, ``, `\\@gvertneqq`), A(j, P, L, `⋧`, `\\gnsim`, !0), A(j, P, L, `⪊`, `\\gnapprox`, !0), A(j, P, L, `⊁`, `\\nsucc`, !0), A(j, P, L, `⋡`, `\\nsucceq`, !0), A(j, P, L, `⋩`, `\\succnsim`, !0), A(j, P, L, `⪺`, `\\succnapprox`, !0), A(j, P, L, `≆`, `\\ncong`, !0), A(j, P, L, ``, `\\@nshortparallel`), A(j, P, L, `∦`, `\\nparallel`, !0), A(j, P, L, `⊯`, `\\nVDash`, !0), A(j, P, L, `⋫`, `\\ntriangleright`), A(j, P, L, `⋭`, `\\ntrianglerighteq`, !0), A(j, P, L, ``, `\\@nsupseteqq`), A(j, P, L, `⊋`, `\\supsetneq`, !0), A(j, P, L, ``, `\\@varsupsetneq`), A(j, P, L, `⫌`, `\\supsetneqq`, !0), A(j, P, L, ``, `\\@varsupsetneqq`), A(j, P, L, `⊮`, `\\nVdash`, !0), A(j, P, L, `⪵`, `\\precneqq`, !0), A(j, P, L, `⪶`, `\\succneqq`, !0), A(j, P, L, ``, `\\@nsubseteqq`), A(j, P, F, `⊴`, `\\unlhd`), A(j, P, F, `⊵`, `\\unrhd`), A(j, P, L, `↚`, `\\nleftarrow`, !0), A(j, P, L, `↛`, `\\nrightarrow`, !0), A(j, P, L, `⇍`, `\\nLeftarrow`, !0), A(j, P, L, `⇏`, `\\nRightarrow`, !0), A(j, P, L, `↮`, `\\nleftrightarrow`, !0), A(j, P, L, `⇎`, `\\nLeftrightarrow`, !0), A(j, P, L, `△`, `\\vartriangle`), A(j, P, R, `ℏ`, `\\hslash`), A(j, P, R, `▽`, `\\triangledown`), A(j, P, R, `◊`, `\\lozenge`), A(j, P, R, `Ⓢ`, `\\circledS`), A(j, P, R, `®`, `\\circledR`), A(M, P, R, `®`, `\\circledR`), A(j, P, R, `∡`, `\\measuredangle`, !0), A(j, P, R, `∄`, `\\nexists`), A(j, P, R, `℧`, `\\mho`), A(j, P, R, `Ⅎ`, `\\Finv`, !0), A(j, P, R, `⅁`, `\\Game`, !0), A(j, P, R, `‵`, `\\backprime`), A(j, P, R, `▲`, `\\blacktriangle`), A(j, P, R, `▼`, `\\blacktriangledown`), A(j, P, R, `■`, `\\blacksquare`), A(j, P, R, `⧫`, `\\blacklozenge`), A(j, P, R, `★`, `\\bigstar`), A(j, P, R, `∢`, `\\sphericalangle`, !0), A(j, P, R, `∁`, `\\complement`, !0), A(j, P, R, `ð`, `\\eth`, !0), A(M, N, R, `ð`, `ð`), A(j, P, R, `╱`, `\\diagup`), A(j, P, R, `╲`, `\\diagdown`), A(j, P, R, `□`, `\\square`), A(j, P, R, `□`, `\\Box`), A(j, P, R, `◊`, `\\Diamond`), A(j, P, R, `¥`, `\\yen`, !0), A(M, P, R, `¥`, `\\yen`, !0), A(j, P, R, `✓`, `\\checkmark`, !0), A(M, P, R, `✓`, `\\checkmark`), A(j, P, R, `ℶ`, `\\beth`, !0), A(j, P, R, `ℸ`, `\\daleth`, !0), A(j, P, R, `ℷ`, `\\gimel`, !0), A(j, P, R, `ϝ`, `\\digamma`, !0), A(j, P, R, `ϰ`, `\\varkappa`), A(j, P, gt, `┌`, `\\@ulcorner`, !0), A(j, P, pt, `┐`, `\\@urcorner`, !0), A(j, P, gt, `└`, `\\@llcorner`, !0), A(j, P, pt, `┘`, `\\@lrcorner`, !0), A(j, P, L, `≦`, `\\leqq`, !0), A(j, P, L, `⩽`, `\\leqslant`, !0), A(j, P, L, `⪕`, `\\eqslantless`, !0), A(j, P, L, `≲`, `\\lesssim`, !0), A(j, P, L, `⪅`, `\\lessapprox`, !0), A(j, P, L, `≊`, `\\approxeq`, !0), A(j, P, F, `⋖`, `\\lessdot`), A(j, P, L, `⋘`, `\\lll`, !0), A(j, P, L, `≶`, `\\lessgtr`, !0), A(j, P, L, `⋚`, `\\lesseqgtr`, !0), A(j, P, L, `⪋`, `\\lesseqqgtr`, !0), A(j, P, L, `≑`, `\\doteqdot`), A(j, P, L, `≓`, `\\risingdotseq`, !0), A(j, P, L, `≒`, `\\fallingdotseq`, !0), A(j, P, L, `∽`, `\\backsim`, !0), A(j, P, L, `⋍`, `\\backsimeq`, !0), A(j, P, L, `⫅`, `\\subseteqq`, !0), A(j, P, L, `⋐`, `\\Subset`, !0), A(j, P, L, `⊏`, `\\sqsubset`, !0), A(j, P, L, `≼`, `\\preccurlyeq`, !0), A(j, P, L, `⋞`, `\\curlyeqprec`, !0), A(j, P, L, `≾`, `\\precsim`, !0), A(j, P, L, `⪷`, `\\precapprox`, !0), A(j, P, L, `⊲`, `\\vartriangleleft`), A(j, P, L, `⊴`, `\\trianglelefteq`), A(j, P, L, `⊨`, `\\vDash`, !0), A(j, P, L, `⊪`, `\\Vvdash`, !0), A(j, P, L, `⌣`, `\\smallsmile`), A(j, P, L, `⌢`, `\\smallfrown`), A(j, P, L, `≏`, `\\bumpeq`, !0), A(j, P, L, `≎`, `\\Bumpeq`, !0), A(j, P, L, `≧`, `\\geqq`, !0), A(j, P, L, `⩾`, `\\geqslant`, !0), A(j, P, L, `⪖`, `\\eqslantgtr`, !0), A(j, P, L, `≳`, `\\gtrsim`, !0), A(j, P, L, `⪆`, `\\gtrapprox`, !0), A(j, P, F, `⋗`, `\\gtrdot`), A(j, P, L, `⋙`, `\\ggg`, !0), A(j, P, L, `≷`, `\\gtrless`, !0), A(j, P, L, `⋛`, `\\gtreqless`, !0), A(j, P, L, `⪌`, `\\gtreqqless`, !0), A(j, P, L, `≖`, `\\eqcirc`, !0), A(j, P, L, `≗`, `\\circeq`, !0), A(j, P, L, `≜`, `\\triangleq`, !0), A(j, P, L, `∼`, `\\thicksim`), A(j, P, L, `≈`, `\\thickapprox`), A(j, P, L, `⫆`, `\\supseteqq`, !0), A(j, P, L, `⋑`, `\\Supset`, !0), A(j, P, L, `⊐`, `\\sqsupset`, !0), A(j, P, L, `≽`, `\\succcurlyeq`, !0), A(j, P, L, `⋟`, `\\curlyeqsucc`, !0), A(j, P, L, `≿`, `\\succsim`, !0), A(j, P, L, `⪸`, `\\succapprox`, !0), A(j, P, L, `⊳`, `\\vartriangleright`), A(j, P, L, `⊵`, `\\trianglerighteq`), A(j, P, L, `⊩`, `\\Vdash`, !0), A(j, P, L, `∣`, `\\shortmid`), A(j, P, L, `∥`, `\\shortparallel`), A(j, P, L, `≬`, `\\between`, !0), A(j, P, L, `⋔`, `\\pitchfork`, !0), A(j, P, L, `∝`, `\\varpropto`), A(j, P, L, `◀`, `\\blacktriangleleft`), A(j, P, L, `∴`, `\\therefore`, !0), A(j, P, L, `∍`, `\\backepsilon`), A(j, P, L, `▶`, `\\blacktriangleright`), A(j, P, L, `∵`, `\\because`, !0), A(j, P, L, `⋘`, `\\llless`), A(j, P, L, `⋙`, `\\gggtr`), A(j, P, F, `⊲`, `\\lhd`), A(j, P, F, `⊳`, `\\rhd`), A(j, P, L, `≂`, `\\eqsim`, !0), A(j, N, L, `⋈`, `\\Join`), A(j, P, L, `≑`, `\\Doteq`, !0), A(j, P, F, `∔`, `\\dotplus`, !0), A(j, P, F, `∖`, `\\smallsetminus`), A(j, P, F, `⋒`, `\\Cap`, !0), A(j, P, F, `⋓`, `\\Cup`, !0), A(j, P, F, `⩞`, `\\doublebarwedge`, !0), A(j, P, F, `⊟`, `\\boxminus`, !0), A(j, P, F, `⊞`, `\\boxplus`, !0), A(j, P, F, `⋇`, `\\divideontimes`, !0), A(j, P, F, `⋉`, `\\ltimes`, !0), A(j, P, F, `⋊`, `\\rtimes`, !0), A(j, P, F, `⋋`, `\\leftthreetimes`, !0), A(j, P, F, `⋌`, `\\rightthreetimes`, !0), A(j, P, F, `⋏`, `\\curlywedge`, !0), A(j, P, F, `⋎`, `\\curlyvee`, !0), A(j, P, F, `⊝`, `\\circleddash`, !0), A(j, P, F, `⊛`, `\\circledast`, !0), A(j, P, F, `⋅`, `\\centerdot`), A(j, P, F, `⊺`, `\\intercal`, !0), A(j, P, F, `⋒`, `\\doublecap`), A(j, P, F, `⋓`, `\\doublecup`), A(j, P, F, `⊠`, `\\boxtimes`, !0), A(j, P, L, `⇢`, `\\dashrightarrow`, !0), A(j, P, L, `⇠`, `\\dashleftarrow`, !0), A(j, P, L, `⇇`, `\\leftleftarrows`, !0), A(j, P, L, `⇆`, `\\leftrightarrows`, !0), A(j, P, L, `⇚`, `\\Lleftarrow`, !0), A(j, P, L, `↞`, `\\twoheadleftarrow`, !0), A(j, P, L, `↢`, `\\leftarrowtail`, !0), A(j, P, L, `↫`, `\\looparrowleft`, !0), A(j, P, L, `⇋`, `\\leftrightharpoons`, !0), A(j, P, L, `↶`, `\\curvearrowleft`, !0), A(j, P, L, `↺`, `\\circlearrowleft`, !0), A(j, P, L, `↰`, `\\Lsh`, !0), A(j, P, L, `⇈`, `\\upuparrows`, !0), A(j, P, L, `↿`, `\\upharpoonleft`, !0), A(j, P, L, `⇃`, `\\downharpoonleft`, !0), A(j, N, L, `⊶`, `\\origof`, !0), A(j, N, L, `⊷`, `\\imageof`, !0), A(j, P, L, `⊸`, `\\multimap`, !0), A(j, P, L, `↭`, `\\leftrightsquigarrow`, !0), A(j, P, L, `⇉`, `\\rightrightarrows`, !0), A(j, P, L, `⇄`, `\\rightleftarrows`, !0), A(j, P, L, `↠`, `\\twoheadrightarrow`, !0), A(j, P, L, `↣`, `\\rightarrowtail`, !0), A(j, P, L, `↬`, `\\looparrowright`, !0), A(j, P, L, `↷`, `\\curvearrowright`, !0), A(j, P, L, `↻`, `\\circlearrowright`, !0), A(j, P, L, `↱`, `\\Rsh`, !0), A(j, P, L, `⇊`, `\\downdownarrows`, !0), A(j, P, L, `↾`, `\\upharpoonright`, !0), A(j, P, L, `⇂`, `\\downharpoonright`, !0), A(j, P, L, `⇝`, `\\rightsquigarrow`, !0), A(j, P, L, `⇝`, `\\leadsto`), A(j, P, L, `⇛`, `\\Rrightarrow`, !0), A(j, P, L, `↾`, `\\restriction`), A(j, N, R, `‘`, "`"), A(j, N, R, `$`, `\\$`), A(M, N, R, `$`, `\\$`), A(M, N, R, `$`, `\\textdollar`), A(j, N, R, `%`, `\\%`), A(M, N, R, `%`, `\\%`), A(j, N, R, `_`, `\\_`), A(M, N, R, `_`, `\\_`), A(M, N, R, `_`, `\\textunderscore`), A(j, N, R, `∠`, `\\angle`, !0), A(j, N, R, `∞`, `\\infty`, !0), A(j, N, R, `′`, `\\prime`), A(j, N, R, `△`, `\\triangle`), A(j, N, R, `Γ`, `\\Gamma`, !0), A(j, N, R, `Δ`, `\\Delta`, !0), A(j, N, R, `Θ`, `\\Theta`, !0), A(j, N, R, `Λ`, `\\Lambda`, !0), A(j, N, R, `Ξ`, `\\Xi`, !0), A(j, N, R, `Π`, `\\Pi`, !0), A(j, N, R, `Σ`, `\\Sigma`, !0), A(j, N, R, `Υ`, `\\Upsilon`, !0), A(j, N, R, `Φ`, `\\Phi`, !0), A(j, N, R, `Ψ`, `\\Psi`, !0), A(j, N, R, `Ω`, `\\Omega`, !0), A(j, N, R, `A`, `Α`), A(j, N, R, `B`, `Β`), A(j, N, R, `E`, `Ε`), A(j, N, R, `Z`, `Ζ`), A(j, N, R, `H`, `Η`), A(j, N, R, `I`, `Ι`), A(j, N, R, `K`, `Κ`), A(j, N, R, `M`, `Μ`), A(j, N, R, `N`, `Ν`), A(j, N, R, `O`, `Ο`), A(j, N, R, `P`, `Ρ`), A(j, N, R, `T`, `Τ`), A(j, N, R, `X`, `Χ`), A(j, N, R, `¬`, `\\neg`, !0), A(j, N, R, `¬`, `\\lnot`), A(j, N, R, `⊤`, `\\top`), A(j, N, R, `⊥`, `\\bot`), A(j, N, R, `∅`, `\\emptyset`), A(j, P, R, `∅`, `\\varnothing`), A(j, N, I, `α`, `\\alpha`, !0), A(j, N, I, `β`, `\\beta`, !0), A(j, N, I, `γ`, `\\gamma`, !0), A(j, N, I, `δ`, `\\delta`, !0), A(j, N, I, `ϵ`, `\\epsilon`, !0), A(j, N, I, `ζ`, `\\zeta`, !0), A(j, N, I, `η`, `\\eta`, !0), A(j, N, I, `θ`, `\\theta`, !0), A(j, N, I, `ι`, `\\iota`, !0), A(j, N, I, `κ`, `\\kappa`, !0), A(j, N, I, `λ`, `\\lambda`, !0), A(j, N, I, `μ`, `\\mu`, !0), A(j, N, I, `ν`, `\\nu`, !0), A(j, N, I, `ξ`, `\\xi`, !0), A(j, N, I, `ο`, `\\omicron`, !0), A(j, N, I, `π`, `\\pi`, !0), A(j, N, I, `ρ`, `\\rho`, !0), A(j, N, I, `σ`, `\\sigma`, !0), A(j, N, I, `τ`, `\\tau`, !0), A(j, N, I, `υ`, `\\upsilon`, !0), A(j, N, I, `ϕ`, `\\phi`, !0), A(j, N, I, `χ`, `\\chi`, !0), A(j, N, I, `ψ`, `\\psi`, !0), A(j, N, I, `ω`, `\\omega`, !0), A(j, N, I, `ε`, `\\varepsilon`, !0), A(j, N, I, `ϑ`, `\\vartheta`, !0), A(j, N, I, `ϖ`, `\\varpi`, !0), A(j, N, I, `ϱ`, `\\varrho`, !0), A(j, N, I, `ς`, `\\varsigma`, !0), A(j, N, I, `φ`, `\\varphi`, !0), A(j, N, F, `∗`, `*`, !0), A(j, N, F, `+`, `+`), A(j, N, F, `−`, `-`, !0), A(j, N, F, `⋅`, `\\cdot`, !0), A(j, N, F, `∘`, `\\circ`, !0), A(j, N, F, `÷`, `\\div`, !0), A(j, N, F, `±`, `\\pm`, !0), A(j, N, F, `×`, `\\times`, !0), A(j, N, F, `∩`, `\\cap`, !0), A(j, N, F, `∪`, `\\cup`, !0), A(j, N, F, `∖`, `\\setminus`, !0), A(j, N, F, `∧`, `\\land`), A(j, N, F, `∨`, `\\lor`), A(j, N, F, `∧`, `\\wedge`, !0), A(j, N, F, `∨`, `\\vee`, !0), A(j, N, R, `√`, `\\surd`), A(j, N, gt, `⟨`, `\\langle`, !0), A(j, N, gt, `∣`, `\\lvert`), A(j, N, gt, `∥`, `\\lVert`), A(j, N, pt, `?`, `?`), A(j, N, pt, `!`, `!`), A(j, N, pt, `⟩`, `\\rangle`, !0), A(j, N, pt, `∣`, `\\rvert`), A(j, N, pt, `∥`, `\\rVert`), A(j, N, L, `=`, `=`), A(j, N, L, `:`, `:`), A(j, N, L, `≈`, `\\approx`, !0), A(j, N, L, `≅`, `\\cong`, !0), A(j, N, L, `≥`, `\\ge`), A(j, N, L, `≥`, `\\geq`, !0), A(j, N, L, `←`, `\\gets`), A(j, N, L, `>`, `\\gt`, !0), A(j, N, L, `∈`, `\\in`, !0), A(j, N, L, ``, `\\@not`), A(j, N, L, `⊂`, `\\subset`, !0), A(j, N, L, `⊃`, `\\supset`, !0), A(j, N, L, `⊆`, `\\subseteq`, !0), A(j, N, L, `⊇`, `\\supseteq`, !0), A(j, P, L, `⊈`, `\\nsubseteq`, !0), A(j, P, L, `⊉`, `\\nsupseteq`, !0), A(j, N, L, `⊨`, `\\models`), A(j, N, L, `←`, `\\leftarrow`, !0), A(j, N, L, `≤`, `\\le`), A(j, N, L, `≤`, `\\leq`, !0), A(j, N, L, `<`, `\\lt`, !0), A(j, N, L, `→`, `\\rightarrow`, !0), A(j, N, L, `→`, `\\to`), A(j, P, L, `≱`, `\\ngeq`, !0), A(j, P, L, `≰`, `\\nleq`, !0), A(j, N, vt, `\xA0`, `\\ `), A(j, N, vt, `\xA0`, `\\space`), A(j, N, vt, `\xA0`, `\\nobreakspace`), A(M, N, vt, `\xA0`, `\\ `), A(M, N, vt, `\xA0`, ` `), A(M, N, vt, `\xA0`, `\\space`), A(M, N, vt, `\xA0`, `\\nobreakspace`), A(j, N, vt, null, `\\nobreak`), A(j, N, vt, null, `\\allowbreak`), A(j, N, _t, `,`, `,`), A(j, N, _t, `;`, `;`), A(j, P, F, `⊼`, `\\barwedge`, !0), A(j, P, F, `⊻`, `\\veebar`, !0), A(j, N, F, `⊙`, `\\odot`, !0), A(j, N, F, `⊕`, `\\oplus`, !0), A(j, N, F, `⊗`, `\\otimes`, !0), A(j, N, R, `∂`, `\\partial`, !0), A(j, N, F, `⊘`, `\\oslash`, !0), A(j, P, F, `⊚`, `\\circledcirc`, !0), A(j, P, F, `⊡`, `\\boxdot`, !0), A(j, N, F, `△`, `\\bigtriangleup`), A(j, N, F, `▽`, `\\bigtriangledown`), A(j, N, F, `†`, `\\dagger`), A(j, N, F, `⋄`, `\\diamond`), A(j, N, F, `⋆`, `\\star`), A(j, N, F, `◃`, `\\triangleleft`), A(j, N, F, `▹`, `\\triangleright`), A(j, N, gt, `{`, `\\{`), A(M, N, R, `{`, `\\{`), A(M, N, R, `{`, `\\textbraceleft`), A(j, N, pt, `}`, `\\}`), A(M, N, R, `}`, `\\}`), A(M, N, R, `}`, `\\textbraceright`), A(j, N, gt, `{`, `\\lbrace`), A(j, N, pt, `}`, `\\rbrace`), A(j, N, gt, `[`, `\\lbrack`, !0), A(M, N, R, `[`, `\\lbrack`, !0), A(j, N, pt, `]`, `\\rbrack`, !0), A(M, N, R, `]`, `\\rbrack`, !0), A(j, N, gt, `(`, `\\lparen`, !0), A(j, N, pt, `)`, `\\rparen`, !0), A(M, N, R, `<`, `\\textless`, !0), A(M, N, R, `>`, `\\textgreater`, !0), A(j, N, gt, `⌊`, `\\lfloor`, !0), A(j, N, pt, `⌋`, `\\rfloor`, !0), A(j, N, gt, `⌈`, `\\lceil`, !0), A(j, N, pt, `⌉`, `\\rceil`, !0), A(j, N, R, `\\`, `\\backslash`), A(j, N, R, `∣`, `|`), A(j, N, R, `∣`, `\\vert`), A(M, N, R, `|`, `\\textbar`, !0), A(j, N, R, `∥`, `\\|`), A(j, N, R, `∥`, `\\Vert`), A(M, N, R, `∥`, `\\textbardbl`), A(M, N, R, `~`, `\\textasciitilde`), A(M, N, R, `\\`, `\\textbackslash`), A(M, N, R, `^`, `\\textasciicircum`), A(j, N, L, `↑`, `\\uparrow`, !0), A(j, N, L, `⇑`, `\\Uparrow`, !0), A(j, N, L, `↓`, `\\downarrow`, !0), A(j, N, L, `⇓`, `\\Downarrow`, !0), A(j, N, L, `↕`, `\\updownarrow`, !0), A(j, N, L, `⇕`, `\\Updownarrow`, !0), A(j, N, ht, `∐`, `\\coprod`), A(j, N, ht, `⋁`, `\\bigvee`), A(j, N, ht, `⋀`, `\\bigwedge`), A(j, N, ht, `⨄`, `\\biguplus`), A(j, N, ht, `⋂`, `\\bigcap`), A(j, N, ht, `⋃`, `\\bigcup`), A(j, N, ht, `∫`, `\\int`), A(j, N, ht, `∫`, `\\intop`), A(j, N, ht, `∬`, `\\iint`), A(j, N, ht, `∭`, `\\iiint`), A(j, N, ht, `∏`, `\\prod`), A(j, N, ht, `∑`, `\\sum`), A(j, N, ht, `⨂`, `\\bigotimes`), A(j, N, ht, `⨁`, `\\bigoplus`), A(j, N, ht, `⨀`, `\\bigodot`), A(j, N, ht, `∮`, `\\oint`), A(j, N, ht, `∯`, `\\oiint`), A(j, N, ht, `∰`, `\\oiiint`), A(j, N, ht, `⨆`, `\\bigsqcup`), A(j, N, ht, `∫`, `\\smallint`), A(M, N, mt, `…`, `\\textellipsis`), A(j, N, mt, `…`, `\\mathellipsis`), A(M, N, mt, `…`, `\\ldots`, !0), A(j, N, mt, `…`, `\\ldots`, !0), A(j, N, mt, `⋯`, `\\@cdots`, !0), A(j, N, mt, `⋱`, `\\ddots`, !0), A(j, N, R, `⋮`, `\\varvdots`), A(M, N, R, `⋮`, `\\varvdots`), A(j, N, ft, `ˊ`, `\\acute`), A(j, N, ft, `ˋ`, `\\grave`), A(j, N, ft, `¨`, `\\ddot`), A(j, N, ft, `~`, `\\tilde`), A(j, N, ft, `ˉ`, `\\bar`), A(j, N, ft, `˘`, `\\breve`), A(j, N, ft, `ˇ`, `\\check`), A(j, N, ft, `^`, `\\hat`), A(j, N, ft, `⃗`, `\\vec`), A(j, N, ft, `˙`, `\\dot`), A(j, N, ft, `˚`, `\\mathring`), A(j, N, I, ``, `\\@imath`), A(j, N, I, ``, `\\@jmath`), A(j, N, R, `ı`, `ı`), A(j, N, R, `ȷ`, `ȷ`), A(M, N, R, `ı`, `\\i`, !0), A(M, N, R, `ȷ`, `\\j`, !0), A(M, N, R, `ß`, `\\ss`, !0), A(M, N, R, `æ`, `\\ae`, !0), A(M, N, R, `œ`, `\\oe`, !0), A(M, N, R, `ø`, `\\o`, !0), A(M, N, R, `Æ`, `\\AE`, !0), A(M, N, R, `Œ`, `\\OE`, !0), A(M, N, R, `Ø`, `\\O`, !0), A(M, N, ft, `ˊ`, `\\'`), A(M, N, ft, `ˋ`, "\\`"), A(M, N, ft, `ˆ`, `\\^`), A(M, N, ft, `˜`, `\\~`), A(M, N, ft, `ˉ`, `\\=`), A(M, N, ft, `˘`, `\\u`), A(M, N, ft, `˙`, `\\.`), A(M, N, ft, `¸`, `\\c`), A(M, N, ft, `˚`, `\\r`), A(M, N, ft, `ˇ`, `\\v`), A(M, N, ft, `¨`, `\\"`), A(M, N, ft, `˝`, `\\H`), A(M, N, ft, `◯`, `\\textcircled`);
var yt = {
    "--": !0,
    "---": !0,
    "``": !0,
    "''": !0
};
A(M, N, R, `–`, `--`, !0), A(M, N, R, `–`, `\\textendash`), A(M, N, R, `—`, `---`, !0), A(M, N, R, `—`, `\\textemdash`), A(M, N, R, `‘`, "`", !0), A(M, N, R, `‘`, `\\textquoteleft`), A(M, N, R, `’`, `'`, !0), A(M, N, R, `’`, `\\textquoteright`), A(M, N, R, `“`, "``", !0), A(M, N, R, `“`, `\\textquotedblleft`), A(M, N, R, `”`, `''`, !0), A(M, N, R, `”`, `\\textquotedblright`), A(j, N, R, `°`, `\\degree`, !0), A(M, N, R, `°`, `\\degree`), A(M, N, R, `°`, `\\textdegree`, !0), A(j, N, R, `£`, `\\pounds`), A(j, N, R, `£`, `\\mathsterling`, !0), A(M, N, R, `£`, `\\pounds`), A(M, N, R, `£`, `\\textsterling`, !0), A(j, P, R, `✠`, `\\maltese`), A(M, P, R, `✠`, `\\maltese`);
for (var bt = `0123456789/@."`, xt = 0; xt < bt.length; xt++) {
    var St = bt.charAt(xt);
    A(j, N, R, St, St)
}
for (var Ct = `0123456789!@*()-=+";:?/.,`, wt = 0; wt < Ct.length; wt++) {
    var Tt = Ct.charAt(wt);
    A(M, N, R, Tt, Tt)
}
for (var Et = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz`, Dt = 0; Dt < Et.length; Dt++) {
    var Ot = Et.charAt(Dt);
    A(j, N, I, Ot, Ot), A(M, N, R, Ot, Ot)
}
A(j, P, R, `C`, `ℂ`), A(M, P, R, `C`, `ℂ`), A(j, P, R, `H`, `ℍ`), A(M, P, R, `H`, `ℍ`), A(j, P, R, `N`, `ℕ`), A(M, P, R, `N`, `ℕ`), A(j, P, R, `P`, `ℙ`), A(M, P, R, `P`, `ℙ`), A(j, P, R, `Q`, `ℚ`), A(M, P, R, `Q`, `ℚ`), A(j, P, R, `R`, `ℝ`), A(M, P, R, `R`, `ℝ`), A(j, P, R, `Z`, `ℤ`), A(M, P, R, `Z`, `ℤ`), A(j, N, I, `h`, `ℎ`), A(M, N, I, `h`, `ℎ`);
for (var z = ``, kt = 0; kt < Et.length; kt++) {
    var B = Et.charAt(kt);
    z = String.fromCharCode(55349, 56320 + kt), A(j, N, I, B, z), A(M, N, R, B, z), z = String.fromCharCode(55349, 56372 + kt), A(j, N, I, B, z), A(M, N, R, B, z), z = String.fromCharCode(55349, 56424 + kt), A(j, N, I, B, z), A(M, N, R, B, z), z = String.fromCharCode(55349, 56580 + kt), A(j, N, I, B, z), A(M, N, R, B, z), z = String.fromCharCode(55349, 56684 + kt), A(j, N, I, B, z), A(M, N, R, B, z), z = String.fromCharCode(55349, 56736 + kt), A(j, N, I, B, z), A(M, N, R, B, z), z = String.fromCharCode(55349, 56788 + kt), A(j, N, I, B, z), A(M, N, R, B, z), z = String.fromCharCode(55349, 56840 + kt), A(j, N, I, B, z), A(M, N, R, B, z), z = String.fromCharCode(55349, 56944 + kt), A(j, N, I, B, z), A(M, N, R, B, z), kt < 26 && (z = String.fromCharCode(55349, 56632 + kt), A(j, N, I, B, z), A(M, N, R, B, z), z = String.fromCharCode(55349, 56476 + kt), A(j, N, I, B, z), A(M, N, R, B, z))
}
z = String.fromCharCode(55349, 56668), A(j, N, I, `k`, z), A(M, N, R, `k`, z);
for (var At = 0; At < 10; At++) {
    var jt = At.toString();
    z = String.fromCharCode(55349, 57294 + At), A(j, N, I, jt, z), A(M, N, R, jt, z), z = String.fromCharCode(55349, 57314 + At), A(j, N, I, jt, z), A(M, N, R, jt, z), z = String.fromCharCode(55349, 57324 + At), A(j, N, I, jt, z), A(M, N, R, jt, z), z = String.fromCharCode(55349, 57334 + At), A(j, N, I, jt, z), A(M, N, R, jt, z)
}
for (var Mt = `ÐÞþ`, Nt = 0; Nt < Mt.length; Nt++) {
    var Pt = Mt.charAt(Nt);
    A(j, N, I, Pt, Pt), A(M, N, R, Pt, Pt)
}
var Ft = [
        [`mathbf`, `textbf`, `Main-Bold`],
        [`mathbf`, `textbf`, `Main-Bold`],
        [`mathnormal`, `textit`, `Math-Italic`],
        [`mathnormal`, `textit`, `Math-Italic`],
        [`boldsymbol`, `boldsymbol`, `Main-BoldItalic`],
        [`boldsymbol`, `boldsymbol`, `Main-BoldItalic`],
        [`mathscr`, `textscr`, `Script-Regular`],
        [``, ``, ``],
        [``, ``, ``],
        [``, ``, ``],
        [`mathfrak`, `textfrak`, `Fraktur-Regular`],
        [`mathfrak`, `textfrak`, `Fraktur-Regular`],
        [`mathbb`, `textbb`, `AMS-Regular`],
        [`mathbb`, `textbb`, `AMS-Regular`],
        [`mathboldfrak`, `textboldfrak`, `Fraktur-Regular`],
        [`mathboldfrak`, `textboldfrak`, `Fraktur-Regular`],
        [`mathsf`, `textsf`, `SansSerif-Regular`],
        [`mathsf`, `textsf`, `SansSerif-Regular`],
        [`mathboldsf`, `textboldsf`, `SansSerif-Bold`],
        [`mathboldsf`, `textboldsf`, `SansSerif-Bold`],
        [`mathitsf`, `textitsf`, `SansSerif-Italic`],
        [`mathitsf`, `textitsf`, `SansSerif-Italic`],
        [``, ``, ``],
        [``, ``, ``],
        [`mathtt`, `texttt`, `Typewriter-Regular`],
        [`mathtt`, `texttt`, `Typewriter-Regular`]
    ],
    It = [
        [`mathbf`, `textbf`, `Main-Bold`],
        [``, ``, ``],
        [`mathsf`, `textsf`, `SansSerif-Regular`],
        [`mathboldsf`, `textboldsf`, `SansSerif-Bold`],
        [`mathtt`, `texttt`, `Typewriter-Regular`]
    ],
    Lt = function(e, t) {
        var n = e.charCodeAt(0),
            r = e.charCodeAt(1),
            i = (n - 55296) * 1024 + (r - 56320) + 65536,
            a = t === `math` ? 0 : 1;
        if (119808 <= i && i < 120484) {
            var o = Math.floor((i - 119808) / 26);
            return [Ft[o][2], Ft[o][a]]
        } else if (120782 <= i && i <= 120831) {
            var s = Math.floor((i - 120782) / 10);
            return [It[s][2], It[s][a]]
        } else if (i === 120485 || i === 120486) return [Ft[0][2], Ft[0][a]];
        else if (120486 < i && i < 120782) return [``, ``];
        else throw new p(`Unsupported character: ` + e)
    },
    Rt = function(e, t, n) {
        return dt[n][e] && dt[n][e].replace && (e = dt[n][e].replace), {
            value: e,
            metrics: Re(e, t, n)
        }
    },
    zt = function(e, t, n, r, i) {
        var a = Rt(e, t, n),
            o = a.metrics;
        e = a.value;
        var s;
        if (o) {
            var c = o.italic;
            (n === `text` || r && r.font === `mathit`) && (c = 0), s = new rt(e, o.height, o.depth, c, o.skew, o.width, i)
        } else typeof console < `u` && console.warn(`No character metrics ` + (`for '` + e + `' in style '` + t + `' and mode '` + n + `'`)), s = new rt(e, 0, 0, 0, 0, 0, i);
        if (r) {
            s.maxFontSize = r.sizeMultiplier, r.style.isTight() && s.classes.push(`mtight`);
            var l = r.getColor();
            l && (s.style.color = l)
        }
        return s
    },
    Bt = function(e, t, n, r) {
        return r === void 0 && (r = []), n.font === `boldsymbol` && Rt(e, `Main-Bold`, t).metrics ? zt(e, `Main-Bold`, t, n, r.concat([`mathbf`])) : e === `\\` || dt[t][e].font === `main` ? zt(e, `Main-Regular`, t, n, r) : zt(e, `AMS-Regular`, t, n, r.concat([`amsrm`]))
    },
    Vt = function(e, t, n, r, i) {
        return i !== `textord` && Rt(e, `Math-BoldItalic`, t).metrics ? {
            fontName: `Math-BoldItalic`,
            fontClass: `boldsymbol`
        } : {
            fontName: `Main-Bold`,
            fontClass: `mathbf`
        }
    },
    Ht = function(e, t, n) {
        var r = e.mode,
            i = e.text,
            a = [`mord`],
            o = r === `math` || r === `text` && t.font,
            s = o ? t.font : t.fontFamily,
            c = ``,
            l = ``;
        if (i.charCodeAt(0) === 55349 && ([c, l] = Lt(i, r)), c.length > 0) return zt(i, c, r, t, a.concat(l));
        if (s) {
            var u, d;
            if (s === `boldsymbol`) {
                var f = Vt(i, r, t, a, n);
                u = f.fontName, d = [f.fontClass]
            } else o ? (u = nn[s].fontName, d = [s]) : (u = tn(s, t.fontWeight, t.fontShape), d = [s, t.fontWeight, t.fontShape]);
            if (Rt(i, u, r).metrics) return zt(i, u, r, t, a.concat(d));
            if (yt.hasOwnProperty(i) && u.slice(0, 10) === `Typewriter`) {
                for (var p = [], m = 0; m < i.length; m++) p.push(zt(i[m], u, r, t, a.concat(d)));
                return Xt(p)
            }
        }
        if (n === `mathord`) return zt(i, `Math-Italic`, r, t, a.concat([`mathnormal`]));
        if (n === `textord`) {
            var h = dt[r][i] && dt[r][i].font;
            if (h === `ams`) return zt(i, tn(`amsrm`, t.fontWeight, t.fontShape), r, t, a.concat(`amsrm`, t.fontWeight, t.fontShape));
            if (h === `main` || !h) return zt(i, tn(`textrm`, t.fontWeight, t.fontShape), r, t, a.concat(t.fontWeight, t.fontShape));
            var g = tn(h, t.fontWeight, t.fontShape);
            return zt(i, g, r, t, a.concat(g, t.fontWeight, t.fontShape))
        } else throw Error(`unexpected type: ` + n + ` in makeOrd`)
    },
    Ut = (e, t) => {
        if (Je(e.classes) !== Je(t.classes) || e.skew !== t.skew || e.maxFontSize !== t.maxFontSize) return !1;
        if (e.classes.length === 1) {
            var n = e.classes[0];
            if (n === `mbin` || n === `mord`) return !1
        }
        for (var r in e.style)
            if (e.style.hasOwnProperty(r) && e.style[r] !== t.style[r]) return !1;
        for (var i in t.style)
            if (t.style.hasOwnProperty(i) && e.style[i] !== t.style[i]) return !1;
        return !0
    },
    Wt = e => {
        for (var t = 0; t < e.length - 1; t++) {
            var n = e[t],
                r = e[t + 1];
            n instanceof rt && r instanceof rt && Ut(n, r) && (n.text += r.text, n.height = Math.max(n.height, r.height), n.depth = Math.max(n.depth, r.depth), n.italic = r.italic, e.splice(t + 1, 1), t--)
        }
        return e
    },
    Gt = function(e) {
        for (var t = 0, n = 0, r = 0, i = 0; i < e.children.length; i++) {
            var a = e.children[i];
            a.height > t && (t = a.height), a.depth > n && (n = a.depth), a.maxFontSize > r && (r = a.maxFontSize)
        }
        e.height = t, e.depth = n, e.maxFontSize = r
    },
    Kt = function(e, t, n, r) {
        var i = new $e(e, t, n, r);
        return Gt(i), i
    },
    qt = (e, t, n, r) => new $e(e, t, n, r),
    Jt = function(e, t, n) {
        var r = Kt([e], [], t);
        return r.height = Math.max(n || t.fontMetrics().defaultRuleThickness, t.minRuleThickness), r.style.borderBottomWidth = k(r.height), r.maxFontSize = 1, r
    },
    Yt = function(e, t, n, r) {
        var i = new et(e, t, n, r);
        return Gt(i), i
    },
    Xt = function(e) {
        var t = new Ne(e);
        return Gt(t), t
    },
    Zt = function(e, t) {
        return e instanceof Ne ? Kt([], [e], t) : e
    },
    Qt = function(e) {
        if (e.positionType === `individualShift`) {
            for (var t = e.children, n = [t[0]], r = -t[0].shift - t[0].elem.depth, i = r, a = 1; a < t.length; a++) {
                var o = -t[a].shift - i - t[a].elem.depth,
                    s = o - (t[a - 1].elem.height + t[a - 1].elem.depth);
                i += o, n.push({
                    type: `kern`,
                    size: s
                }), n.push(t[a])
            }
            return {
                children: n,
                depth: r
            }
        }
        var c;
        if (e.positionType === `top`) {
            for (var l = e.positionData, u = 0; u < e.children.length; u++) {
                var d = e.children[u];
                l -= d.type === `kern` ? d.size : d.elem.height + d.elem.depth
            }
            c = l
        } else if (e.positionType === `bottom`) c = -e.positionData;
        else {
            var f = e.children[0];
            if (f.type !== `elem`) throw Error(`First child must have type "elem".`);
            if (e.positionType === `shift`) c = -f.elem.depth - e.positionData;
            else if (e.positionType === `firstBaseline`) c = -f.elem.depth;
            else throw Error(`Invalid positionType ` + e.positionType + `.`)
        }
        return {
            children: e.children,
            depth: c
        }
    },
    $t = function(e, t) {
        for (var {
                children: n,
                depth: r
            } = Qt(e), i = 0, a = 0; a < n.length; a++) {
            var o = n[a];
            if (o.type === `elem`) {
                var s = o.elem;
                i = Math.max(i, s.maxFontSize, s.height)
            }
        }
        i += 2;
        var c = Kt([`pstrut`], []);
        c.style.height = k(i);
        for (var l = [], u = r, d = r, f = r, p = 0; p < n.length; p++) {
            var m = n[p];
            if (m.type === `kern`) f += m.size;
            else {
                var h = m.elem,
                    g = m.wrapperClasses || [],
                    _ = m.wrapperStyle || {},
                    v = Kt(g, [c, h], void 0, _);
                v.style.top = k(-i - f - h.depth), m.marginLeft && (v.style.marginLeft = m.marginLeft), m.marginRight && (v.style.marginRight = m.marginRight), l.push(v), f += h.height + h.depth
            }
            u = Math.min(u, f), d = Math.max(d, f)
        }
        var y = Kt([`vlist`], l);
        y.style.height = k(d);
        var b;
        if (u < 0) {
            var x = Kt([`vlist`], [Kt([], [])]);
            x.style.height = k(-u), b = [Kt([`vlist-r`], [y, Kt([`vlist-s`], [new rt(`​`)])]), Kt([`vlist-r`], [x])]
        } else b = [Kt([`vlist-r`], [y])];
        var S = Kt([`vlist-t`], b);
        return b.length === 2 && S.classes.push(`vlist-t2`), S.height = d, S.depth = -u, S
    },
    en = (e, t) => {
        var n = Kt([`mspace`], [], t),
            r = O(e, t);
        return n.style.marginRight = k(r), n
    },
    tn = function(e, t, n) {
        var r = ``;
        switch (e) {
            case `amsrm`:
                r = `AMS`;
                break;
            case `textrm`:
                r = `Main`;
                break;
            case `textsf`:
                r = `SansSerif`;
                break;
            case `texttt`:
                r = `Typewriter`;
                break;
            default:
                r = e
        }
        var i = t === `textbf` && n === `textit` ? `BoldItalic` : t === `textbf` ? `Bold` : t === `textit` ? `Italic` : `Regular`;
        return r + `-` + i
    },
    nn = {
        mathbf: {
            variant: `bold`,
            fontName: `Main-Bold`
        },
        mathrm: {
            variant: `normal`,
            fontName: `Main-Regular`
        },
        textit: {
            variant: `italic`,
            fontName: `Main-Italic`
        },
        mathit: {
            variant: `italic`,
            fontName: `Main-Italic`
        },
        mathnormal: {
            variant: `italic`,
            fontName: `Math-Italic`
        },
        mathsfit: {
            variant: `sans-serif-italic`,
            fontName: `SansSerif-Italic`
        },
        mathbb: {
            variant: `double-struck`,
            fontName: `AMS-Regular`
        },
        mathcal: {
            variant: `script`,
            fontName: `Caligraphic-Regular`
        },
        mathfrak: {
            variant: `fraktur`,
            fontName: `Fraktur-Regular`
        },
        mathscr: {
            variant: `script`,
            fontName: `Script-Regular`
        },
        mathsf: {
            variant: `sans-serif`,
            fontName: `SansSerif-Regular`
        },
        mathtt: {
            variant: `monospace`,
            fontName: `Typewriter-Regular`
        }
    },
    rn = {
        vec: [`vec`, .471, .714],
        oiintSize1: [`oiintSize1`, .957, .499],
        oiintSize2: [`oiintSize2`, 1.472, .659],
        oiiintSize1: [`oiiintSize1`, 1.304, .499],
        oiiintSize2: [`oiiintSize2`, 1.98, .659]
    },
    V = {
        fontMap: nn,
        makeSymbol: zt,
        mathsym: Bt,
        makeSpan: Kt,
        makeSvgSpan: qt,
        makeLineSpan: Jt,
        makeAnchor: Yt,
        makeFragment: Xt,
        wrapFragment: Zt,
        makeVList: $t,
        makeOrd: Ht,
        makeGlue: en,
        staticSvg: function(e, t) {
            var [n, r, i] = rn[e], a = qt([`overlay`], [new it([new at(n)], {
                width: k(r),
                height: k(i),
                style: `width:` + k(r),
                viewBox: `0 0 ` + 1e3 * r + ` ` + 1e3 * i,
                preserveAspectRatio: `xMinYMin`
            })], t);
            return a.height = i, a.style.height = k(i), a.style.width = k(r), a
        },
        svgData: rn,
        tryCombineChars: Wt
    },
    an = {
        number: 3,
        unit: `mu`
    },
    on = {
        number: 4,
        unit: `mu`
    },
    sn = {
        number: 5,
        unit: `mu`
    },
    cn = {
        mord: {
            mop: an,
            mbin: on,
            mrel: sn,
            minner: an
        },
        mop: {
            mord: an,
            mop: an,
            mrel: sn,
            minner: an
        },
        mbin: {
            mord: on,
            mop: on,
            mopen: on,
            minner: on
        },
        mrel: {
            mord: sn,
            mop: sn,
            mopen: sn,
            minner: sn
        },
        mopen: {},
        mclose: {
            mop: an,
            mbin: on,
            mrel: sn,
            minner: an
        },
        mpunct: {
            mord: an,
            mop: an,
            mrel: sn,
            mopen: an,
            mclose: an,
            mpunct: an,
            minner: an
        },
        minner: {
            mord: an,
            mop: an,
            mbin: on,
            mrel: sn,
            mopen: an,
            mpunct: an,
            minner: an
        }
    },
    ln = {
        mord: {
            mop: an
        },
        mop: {
            mord: an,
            mop: an
        },
        mbin: {},
        mrel: {},
        mopen: {},
        mclose: {
            mop: an
        },
        mpunct: {},
        minner: {
            mop: an
        }
    },
    un = {},
    dn = {},
    fn = {};

function H(e) {
    for (var {
            type: t,
            names: n,
            props: r,
            handler: i,
            htmlBuilder: a,
            mathmlBuilder: o
        } = e, s = {
            type: t,
            numArgs: r.numArgs,
            argTypes: r.argTypes,
            allowedInArgument: !!r.allowedInArgument,
            allowedInText: !!r.allowedInText,
            allowedInMath: r.allowedInMath === void 0 ? !0 : r.allowedInMath,
            numOptionalArgs: r.numOptionalArgs || 0,
            infix: !!r.infix,
            primitive: !!r.primitive,
            handler: i
        }, c = 0; c < n.length; ++c) un[n[c]] = s;
    t && (a && (dn[t] = a), o && (fn[t] = o))
}

function pn(e) {
    var {
        type: t,
        htmlBuilder: n,
        mathmlBuilder: r
    } = e;
    H({
        type: t,
        names: [],
        props: {
            numArgs: 0
        },
        handler() {
            throw Error(`Should never be called.`)
        },
        htmlBuilder: n,
        mathmlBuilder: r
    })
}
var mn = function(e) {
        return e.type === `ordgroup` && e.body.length === 1 ? e.body[0] : e
    },
    U = function(e) {
        return e.type === `ordgroup` ? e.body : [e]
    },
    hn = V.makeSpan,
    gn = [`leftmost`, `mbin`, `mopen`, `mrel`, `mop`, `mpunct`],
    _n = [`rightmost`, `mrel`, `mclose`, `mpunct`],
    vn = {
        display: D.DISPLAY,
        text: D.TEXT,
        script: D.SCRIPT,
        scriptscript: D.SCRIPTSCRIPT
    },
    yn = {
        mord: `mord`,
        mop: `mop`,
        mbin: `mbin`,
        mrel: `mrel`,
        mopen: `mopen`,
        mclose: `mclose`,
        mpunct: `mpunct`,
        minner: `minner`
    },
    bn = function(e, t, n, r) {
        r === void 0 && (r = [null, null]);
        for (var i = [], a = 0; a < e.length; a++) {
            var o = W(e[a], t);
            if (o instanceof Ne) {
                var s = o.children;
                i.push(...s)
            } else i.push(o)
        }
        if (V.tryCombineChars(i), !n) return i;
        var c = t;
        if (e.length === 1) {
            var l = e[0];
            l.type === `sizing` ? c = t.havingSize(l.size) : l.type === `styling` && (c = t.havingStyle(vn[l.style]))
        }
        var u = hn([r[0] || `leftmost`], [], t),
            d = hn([r[1] || `rightmost`], [], t),
            f = n === `root`;
        return xn(i, (e, t) => {
            var n = t.classes[0],
                r = e.classes[0];
            n === `mbin` && w.contains(_n, r) ? t.classes[0] = `mord` : r === `mbin` && w.contains(gn, n) && (e.classes[0] = `mord`)
        }, {
            node: u
        }, d, f), xn(i, (e, t) => {
            var n = wn(t),
                r = wn(e),
                i = n && r ? e.hasClass(`mtight`) ? ln[n][r] : cn[n][r] : null;
            if (i) return V.makeGlue(i, c)
        }, {
            node: u
        }, d, f), i
    },
    xn = function e(t, n, r, i, a) {
        i && t.push(i);
        for (var o = 0; o < t.length; o++) {
            var s = t[o],
                c = Sn(s);
            if (c) {
                e(c.children, n, r, null, a);
                continue
            }
            var l = !s.hasClass(`mspace`);
            if (l) {
                var u = n(s, r.node);
                u && (r.insertAfter ? r.insertAfter(u) : (t.unshift(u), o++))
            }
            l ? r.node = s : a && s.hasClass(`newline`) && (r.node = hn([`leftmost`])), r.insertAfter = (e => n => {
                t.splice(e + 1, 0, n), o++
            })(o)
        }
        i && t.pop()
    },
    Sn = function(e) {
        return e instanceof Ne || e instanceof et || e instanceof $e && e.hasClass(`enclosing`) ? e : null
    },
    Cn = function e(t, n) {
        var r = Sn(t);
        if (r) {
            var i = r.children;
            if (i.length) {
                if (n === `right`) return e(i[i.length - 1], `right`);
                if (n === `left`) return e(i[0], `left`)
            }
        }
        return t
    },
    wn = function(e, t) {
        return e ? (t && (e = Cn(e, t)), yn[e.classes[0]] || null) : null
    },
    Tn = function(e, t) {
        var n = [`nulldelimiter`].concat(e.baseSizingClasses());
        return hn(t.concat(n))
    },
    W = function(e, t, n) {
        if (!e) return hn();
        if (dn[e.type]) {
            var r = dn[e.type](e, t);
            if (n && t.size !== n.size) {
                r = hn(t.sizingClasses(n), [r], t);
                var i = t.sizeMultiplier / n.sizeMultiplier;
                r.height *= i, r.depth *= i
            }
            return r
        } else throw new p(`Got group of unknown type: '` + e.type + `'`)
    };

function En(e, t) {
    var n = hn([`base`], e, t),
        r = hn([`strut`]);
    return r.style.height = k(n.height + n.depth), n.depth && (r.style.verticalAlign = k(-n.depth)), n.children.unshift(r), n
}

function Dn(e, t) {
    var n = null;
    e.length === 1 && e[0].type === `tag` && (n = e[0].tag, e = e[0].body);
    var r = bn(e, t, `root`),
        i;
    r.length === 2 && r[1].hasClass(`tag`) && (i = r.pop());
    for (var a = [], o = [], s = 0; s < r.length; s++)
        if (o.push(r[s]), r[s].hasClass(`mbin`) || r[s].hasClass(`mrel`) || r[s].hasClass(`allowbreak`)) {
            for (var c = !1; s < r.length - 1 && r[s + 1].hasClass(`mspace`) && !r[s + 1].hasClass(`newline`);) s++, o.push(r[s]), r[s].hasClass(`nobreak`) && (c = !0);
            c || (a.push(En(o, t)), o = [])
        } else r[s].hasClass(`newline`) && (o.pop(), o.length > 0 && (a.push(En(o, t)), o = []), a.push(r[s]));
    o.length > 0 && a.push(En(o, t));
    var l;
    n ? (l = En(bn(n, t, !0)), l.classes = [`tag`], a.push(l)) : i && a.push(i);
    var u = hn([`katex-html`], a);
    if (u.setAttribute(`aria-hidden`, `true`), l) {
        var d = l.children[0];
        d.style.height = k(u.height + u.depth), u.depth && (d.style.verticalAlign = k(-u.depth))
    }
    return u
}

function On(e) {
    return new Ne(e)
}
var kn = class {
        constructor(e, t, n) {
            this.type = void 0, this.attributes = void 0, this.children = void 0, this.classes = void 0, this.type = e, this.attributes = {}, this.children = t || [], this.classes = n || []
        }
        setAttribute(e, t) {
            this.attributes[e] = t
        }
        getAttribute(e) {
            return this.attributes[e]
        }
        toNode() {
            var e = document.createElementNS(`http://www.w3.org/1998/Math/MathML`, this.type);
            for (var t in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, t) && e.setAttribute(t, this.attributes[t]);
            this.classes.length > 0 && (e.className = Je(this.classes));
            for (var n = 0; n < this.children.length; n++)
                if (this.children[n] instanceof An && this.children[n + 1] instanceof An) {
                    for (var r = this.children[n].toText() + this.children[++n].toText(); this.children[n + 1] instanceof An;) r += this.children[++n].toText();
                    e.appendChild(new An(r).toNode())
                } else e.appendChild(this.children[n].toNode());
            return e
        }
        toMarkup() {
            var e = `<` + this.type;
            for (var t in this.attributes) Object.prototype.hasOwnProperty.call(this.attributes, t) && (e += ` ` + t + `="`, e += w.escape(this.attributes[t]), e += `"`);
            this.classes.length > 0 && (e += ` class ="` + w.escape(Je(this.classes)) + `"`), e += `>`;
            for (var n = 0; n < this.children.length; n++) e += this.children[n].toMarkup();
            return e += `</` + this.type + `>`, e
        }
        toText() {
            return this.children.map(e => e.toText()).join(``)
        }
    },
    An = class {
        constructor(e) {
            this.text = void 0, this.text = e
        }
        toNode() {
            return document.createTextNode(this.text)
        }
        toMarkup() {
            return w.escape(this.toText())
        }
        toText() {
            return this.text
        }
    },
    G = {
        MathNode: kn,
        TextNode: An,
        SpaceNode: class {
            constructor(e) {
                this.width = void 0, this.character = void 0, this.width = e, e >= .05555 && e <= .05556 ? this.character = ` ` : e >= .1666 && e <= .1667 ? this.character = ` ` : e >= .2222 && e <= .2223 ? this.character = ` ` : e >= .2777 && e <= .2778 ? this.character = `  ` : e >= -.05556 && e <= -.05555 ? this.character = ` ⁣` : e >= -.1667 && e <= -.1666 ? this.character = ` ⁣` : e >= -.2223 && e <= -.2222 ? this.character = ` ⁣` : e >= -.2778 && e <= -.2777 ? this.character = ` ⁣` : this.character = null
            }
            toNode() {
                if (this.character) return document.createTextNode(this.character);
                var e = document.createElementNS(`http://www.w3.org/1998/Math/MathML`, `mspace`);
                return e.setAttribute(`width`, k(this.width)), e
            }
            toMarkup() {
                return this.character ? `<mtext>` + this.character + `</mtext>` : `<mspace width="` + k(this.width) + `"/>`
            }
            toText() {
                return this.character ? this.character : ` `
            }
        },
        newDocumentFragment: On
    },
    jn = function(e, t, n) {
        return dt[t][e] && dt[t][e].replace && e.charCodeAt(0) !== 55349 && !(yt.hasOwnProperty(e) && n && (n.fontFamily && n.fontFamily.slice(4, 6) === `tt` || n.font && n.font.slice(4, 6) === `tt`)) && (e = dt[t][e].replace), new G.TextNode(e)
    },
    Mn = function(e) {
        return e.length === 1 ? e[0] : new G.MathNode(`mrow`, e)
    },
    Nn = function(e, t) {
        if (t.fontFamily === `texttt`) return `monospace`;
        if (t.fontFamily === `textsf`) return t.fontShape === `textit` && t.fontWeight === `textbf` ? `sans-serif-bold-italic` : t.fontShape === `textit` ? `sans-serif-italic` : t.fontWeight === `textbf` ? `bold-sans-serif` : `sans-serif`;
        if (t.fontShape === `textit` && t.fontWeight === `textbf`) return `bold-italic`;
        if (t.fontShape === `textit`) return `italic`;
        if (t.fontWeight === `textbf`) return `bold`;
        var n = t.font;
        if (!n || n === `mathnormal`) return null;
        var r = e.mode;
        if (n === `mathit`) return `italic`;
        if (n === `boldsymbol`) return e.type === `textord` ? `bold` : `bold-italic`;
        if (n === `mathbf`) return `bold`;
        if (n === `mathbb`) return `double-struck`;
        if (n === `mathsfit`) return `sans-serif-italic`;
        if (n === `mathfrak`) return `fraktur`;
        if (n === `mathscr` || n === `mathcal`) return `script`;
        if (n === `mathsf`) return `sans-serif`;
        if (n === `mathtt`) return `monospace`;
        var i = e.text;
        if (w.contains([`\\imath`, `\\jmath`], i)) return null;
        dt[r][i] && dt[r][i].replace && (i = dt[r][i].replace);
        var a = V.fontMap[n].fontName;
        return Re(i, a, r) ? V.fontMap[n].variant : null
    };

function Pn(e) {
    if (!e) return !1;
    if (e.type === `mi` && e.children.length === 1) {
        var t = e.children[0];
        return t instanceof An && t.text === `.`
    } else if (e.type === `mo` && e.children.length === 1 && e.getAttribute(`separator`) === `true` && e.getAttribute(`lspace`) === `0em` && e.getAttribute(`rspace`) === `0em`) {
        var n = e.children[0];
        return n instanceof An && n.text === `,`
    } else return !1
}
var Fn = function(e, t, n) {
        if (e.length === 1) {
            var r = Ln(e[0], t);
            return n && r instanceof kn && r.type === `mo` && (r.setAttribute(`lspace`, `0em`), r.setAttribute(`rspace`, `0em`)), [r]
        }
        for (var i = [], a, o = 0; o < e.length; o++) {
            var s = Ln(e[o], t);
            if (s instanceof kn && a instanceof kn) {
                if (s.type === `mtext` && a.type === `mtext` && s.getAttribute(`mathvariant`) === a.getAttribute(`mathvariant`)) {
                    a.children.push(...s.children);
                    continue
                } else if (s.type === `mn` && a.type === `mn`) {
                    a.children.push(...s.children);
                    continue
                } else if (Pn(s) && a.type === `mn`) {
                    a.children.push(...s.children);
                    continue
                } else if (s.type === `mn` && Pn(a)) s.children = [...a.children, ...s.children], i.pop();
                else if ((s.type === `msup` || s.type === `msub`) && s.children.length >= 1 && (a.type === `mn` || Pn(a))) {
                    var c = s.children[0];
                    c instanceof kn && c.type === `mn` && (c.children = [...a.children, ...c.children], i.pop())
                } else if (a.type === `mi` && a.children.length === 1) {
                    var l = a.children[0];
                    if (l instanceof An && l.text === `̸` && (s.type === `mo` || s.type === `mi` || s.type === `mn`)) {
                        var u = s.children[0];
                        u instanceof An && u.text.length > 0 && (u.text = u.text.slice(0, 1) + `̸` + u.text.slice(1), i.pop())
                    }
                }
            }
            i.push(s), a = s
        }
        return i
    },
    In = function(e, t, n) {
        return Mn(Fn(e, t, n))
    },
    Ln = function(e, t) {
        if (!e) return new G.MathNode(`mrow`);
        if (fn[e.type]) return fn[e.type](e, t);
        throw new p(`Got group of unknown type: '` + e.type + `'`)
    };

function Rn(e, t, n, r, i) {
    var a = Fn(e, n),
        o = a.length === 1 && a[0] instanceof kn && w.contains([`mrow`, `mtable`], a[0].type) ? a[0] : new G.MathNode(`mrow`, a),
        s = new G.MathNode(`annotation`, [new G.TextNode(t)]);
    s.setAttribute(`encoding`, `application/x-tex`);
    var c = new G.MathNode(`semantics`, [o, s]),
        l = new G.MathNode(`math`, [c]);
    l.setAttribute(`xmlns`, `http://www.w3.org/1998/Math/MathML`), r && l.setAttribute(`display`, `block`);
    var u = i ? `katex` : `katex-mathml`;
    return V.makeSpan([u], [l])
}
var zn = function(e) {
        return new We({
            style: e.displayMode ? D.DISPLAY : D.TEXT,
            maxSize: e.maxSize,
            minRuleThickness: e.minRuleThickness
        })
    },
    Bn = function(e, t) {
        if (t.displayMode) {
            var n = [`katex-display`];
            t.leqno && n.push(`leqno`), t.fleqn && n.push(`fleqn`), e = V.makeSpan(n, [e])
        }
        return e
    },
    Vn = function(e, t, n) {
        var r = zn(n),
            i;
        if (n.output === `mathml`) return Rn(e, t, r, n.displayMode, !0);
        if (n.output === `html`) {
            var a = Dn(e, r);
            i = V.makeSpan([`katex`], [a])
        } else {
            var o = Rn(e, t, r, n.displayMode, !1),
                s = Dn(e, r);
            i = V.makeSpan([`katex`], [o, s])
        }
        return Bn(i, n)
    },
    Hn = function(e, t, n) {
        var r = Dn(e, zn(n));
        return Bn(V.makeSpan([`katex`], [r]), n)
    },
    Un = {
        widehat: `^`,
        widecheck: `ˇ`,
        widetilde: `~`,
        utilde: `~`,
        overleftarrow: `←`,
        underleftarrow: `←`,
        xleftarrow: `←`,
        overrightarrow: `→`,
        underrightarrow: `→`,
        xrightarrow: `→`,
        underbrace: `⏟`,
        overbrace: `⏞`,
        overgroup: `⏠`,
        undergroup: `⏡`,
        overleftrightarrow: `↔`,
        underleftrightarrow: `↔`,
        xleftrightarrow: `↔`,
        Overrightarrow: `⇒`,
        xRightarrow: `⇒`,
        overleftharpoon: `↼`,
        xleftharpoonup: `↼`,
        overrightharpoon: `⇀`,
        xrightharpoonup: `⇀`,
        xLeftarrow: `⇐`,
        xLeftrightarrow: `⇔`,
        xhookleftarrow: `↩`,
        xhookrightarrow: `↪`,
        xmapsto: `↦`,
        xrightharpoondown: `⇁`,
        xleftharpoondown: `↽`,
        xrightleftharpoons: `⇌`,
        xleftrightharpoons: `⇋`,
        xtwoheadleftarrow: `↞`,
        xtwoheadrightarrow: `↠`,
        xlongequal: `=`,
        xtofrom: `⇄`,
        xrightleftarrows: `⇄`,
        xrightequilibrium: `⇌`,
        xleftequilibrium: `⇋`,
        "\\cdrightarrow": `→`,
        "\\cdleftarrow": `←`,
        "\\cdlongequal": `=`
    },
    Wn = function(e) {
        var t = new G.MathNode(`mo`, [new G.TextNode(Un[e.replace(/^\\/, ``)])]);
        return t.setAttribute(`stretchy`, `true`), t
    },
    Gn = {
        overrightarrow: [
            [`rightarrow`], .888, 522, `xMaxYMin`
        ],
        overleftarrow: [
            [`leftarrow`], .888, 522, `xMinYMin`
        ],
        underrightarrow: [
            [`rightarrow`], .888, 522, `xMaxYMin`
        ],
        underleftarrow: [
            [`leftarrow`], .888, 522, `xMinYMin`
        ],
        xrightarrow: [
            [`rightarrow`], 1.469, 522, `xMaxYMin`
        ],
        "\\cdrightarrow": [
            [`rightarrow`], 3, 522, `xMaxYMin`
        ],
        xleftarrow: [
            [`leftarrow`], 1.469, 522, `xMinYMin`
        ],
        "\\cdleftarrow": [
            [`leftarrow`], 3, 522, `xMinYMin`
        ],
        Overrightarrow: [
            [`doublerightarrow`], .888, 560, `xMaxYMin`
        ],
        xRightarrow: [
            [`doublerightarrow`], 1.526, 560, `xMaxYMin`
        ],
        xLeftarrow: [
            [`doubleleftarrow`], 1.526, 560, `xMinYMin`
        ],
        overleftharpoon: [
            [`leftharpoon`], .888, 522, `xMinYMin`
        ],
        xleftharpoonup: [
            [`leftharpoon`], .888, 522, `xMinYMin`
        ],
        xleftharpoondown: [
            [`leftharpoondown`], .888, 522, `xMinYMin`
        ],
        overrightharpoon: [
            [`rightharpoon`], .888, 522, `xMaxYMin`
        ],
        xrightharpoonup: [
            [`rightharpoon`], .888, 522, `xMaxYMin`
        ],
        xrightharpoondown: [
            [`rightharpoondown`], .888, 522, `xMaxYMin`
        ],
        xlongequal: [
            [`longequal`], .888, 334, `xMinYMin`
        ],
        "\\cdlongequal": [
            [`longequal`], 3, 334, `xMinYMin`
        ],
        xtwoheadleftarrow: [
            [`twoheadleftarrow`], .888, 334, `xMinYMin`
        ],
        xtwoheadrightarrow: [
            [`twoheadrightarrow`], .888, 334, `xMaxYMin`
        ],
        overleftrightarrow: [
            [`leftarrow`, `rightarrow`], .888, 522
        ],
        overbrace: [
            [`leftbrace`, `midbrace`, `rightbrace`], 1.6, 548
        ],
        underbrace: [
            [`leftbraceunder`, `midbraceunder`, `rightbraceunder`], 1.6, 548
        ],
        underleftrightarrow: [
            [`leftarrow`, `rightarrow`], .888, 522
        ],
        xleftrightarrow: [
            [`leftarrow`, `rightarrow`], 1.75, 522
        ],
        xLeftrightarrow: [
            [`doubleleftarrow`, `doublerightarrow`], 1.75, 560
        ],
        xrightleftharpoons: [
            [`leftharpoondownplus`, `rightharpoonplus`], 1.75, 716
        ],
        xleftrightharpoons: [
            [`leftharpoonplus`, `rightharpoondownplus`], 1.75, 716
        ],
        xhookleftarrow: [
            [`leftarrow`, `righthook`], 1.08, 522
        ],
        xhookrightarrow: [
            [`lefthook`, `rightarrow`], 1.08, 522
        ],
        overlinesegment: [
            [`leftlinesegment`, `rightlinesegment`], .888, 522
        ],
        underlinesegment: [
            [`leftlinesegment`, `rightlinesegment`], .888, 522
        ],
        overgroup: [
            [`leftgroup`, `rightgroup`], .888, 342
        ],
        undergroup: [
            [`leftgroupunder`, `rightgroupunder`], .888, 342
        ],
        xmapsto: [
            [`leftmapsto`, `rightarrow`], 1.5, 522
        ],
        xtofrom: [
            [`leftToFrom`, `rightToFrom`], 1.75, 528
        ],
        xrightleftarrows: [
            [`baraboveleftarrow`, `rightarrowabovebar`], 1.75, 901
        ],
        xrightequilibrium: [
            [`baraboveshortleftharpoon`, `rightharpoonaboveshortbar`], 1.75, 716
        ],
        xleftequilibrium: [
            [`shortbaraboveleftharpoon`, `shortrightharpoonabovebar`], 1.75, 716
        ]
    },
    Kn = function(e) {
        return e.type === `ordgroup` ? e.body.length : 1
    },
    qn = {
        encloseSpan: function(e, t, n, r, i) {
            var a, o = e.height + e.depth + n + r;
            if (/fbox|color|angl/.test(t)) {
                if (a = V.makeSpan([`stretchy`, t], [], i), t === `fbox`) {
                    var s = i.color && i.getColor();
                    s && (a.style.borderColor = s)
                }
            } else {
                var c = [];
                /^[bx]cancel$/.test(t) && c.push(new ot({
                    x1: `0`,
                    y1: `0`,
                    x2: `100%`,
                    y2: `100%`,
                    "stroke-width": `0.046em`
                })), /^x?cancel$/.test(t) && c.push(new ot({
                    x1: `0`,
                    y1: `100%`,
                    x2: `100%`,
                    y2: `0`,
                    "stroke-width": `0.046em`
                }));
                var l = new it(c, {
                    width: `100%`,
                    height: k(o)
                });
                a = V.makeSvgSpan([], [l], i)
            }
            return a.height = o, a.style.height = k(o), a
        },
        mathMLnode: Wn,
        svgSpan: function(e, t) {
            function n() {
                var n = 4e5,
                    r = e.label.slice(1);
                if (w.contains([`widehat`, `widecheck`, `widetilde`, `utilde`], r)) {
                    var i = Kn(e.base),
                        a, o, s;
                    if (i > 5) r === `widehat` || r === `widecheck` ? (a = 420, n = 2364, s = .42, o = r + `4`) : (a = 312, n = 2340, s = .34, o = `tilde4`);
                    else {
                        var c = [1, 1, 2, 2, 3, 3][i];
                        r === `widehat` || r === `widecheck` ? (n = [0, 1062, 2364, 2364, 2364][c], a = [0, 239, 300, 360, 420][c], s = [0, .24, .3, .3, .36, .42][c], o = r + c) : (n = [0, 600, 1033, 2339, 2340][c], a = [0, 260, 286, 306, 312][c], s = [0, .26, .286, .3, .306, .34][c], o = `tilde` + c)
                    }
                    var l = new it([new at(o)], {
                        width: `100%`,
                        height: k(s),
                        viewBox: `0 0 ` + n + ` ` + a,
                        preserveAspectRatio: `none`
                    });
                    return {
                        span: V.makeSvgSpan([], [l], t),
                        minWidth: 0,
                        height: s
                    }
                } else {
                    var u = [],
                        d = Gn[r],
                        [f, p, m] = d,
                        h = m / 1e3,
                        g = f.length,
                        _, v;
                    if (g === 1) {
                        var y = d[3];
                        _ = [`hide-tail`], v = [y]
                    } else if (g === 2) _ = [`halfarrow-left`, `halfarrow-right`], v = [`xMinYMin`, `xMaxYMin`];
                    else if (g === 3) _ = [`brace-left`, `brace-center`, `brace-right`], v = [`xMinYMin`, `xMidYMin`, `xMaxYMin`];
                    else throw Error(`Correct katexImagesData or update code here to support
                    ` + g + ` children.`);
                    for (var b = 0; b < g; b++) {
                        var x = new it([new at(f[b])], {
                                width: `400em`,
                                height: k(h),
                                viewBox: `0 0 ` + n + ` ` + m,
                                preserveAspectRatio: v[b] + ` slice`
                            }),
                            S = V.makeSvgSpan([_[b]], [x], t);
                        if (g === 1) return {
                            span: S,
                            minWidth: p,
                            height: h
                        };
                        S.style.height = k(h), u.push(S)
                    }
                    return {
                        span: V.makeSpan([`stretchy`], u, t),
                        minWidth: p,
                        height: h
                    }
                }
            }
            var {
                span: r,
                minWidth: i,
                height: a
            } = n();
            return r.height = a, r.style.height = k(a), i > 0 && (r.style.minWidth = k(i)), r
        }
    };

function K(e, t) {
    if (!e || e.type !== t) throw Error(`Expected node of type ` + t + `, but got ` + (e ? `node of type ` + e.type : String(e)));
    return e
}

function Jn(e) {
    var t = Yn(e);
    if (!t) throw Error(`Expected node of symbol group type, but got ` + (e ? `node of type ` + e.type : String(e)));
    return t
}

function Yn(e) {
    return e && (e.type === `atom` || ut.hasOwnProperty(e.type)) ? e : null
}
var Xn = (e, t) => {
        var n, r, i;
        e && e.type === `supsub` ? (r = K(e.base, `accent`), n = r.base, e.base = n, i = ct(W(e, t)), e.base = r) : (r = K(e, `accent`), n = r.base);
        var a = W(n, t.havingCrampedStyle()),
            o = r.isShifty && w.isCharacterBox(n),
            s = 0;
        o && (s = st(W(w.getBaseElem(n), t.havingCrampedStyle())).skew);
        var c = r.label === `\\c`,
            l = c ? a.height + a.depth : Math.min(a.height, t.fontMetrics().xHeight),
            u;
        if (r.isStretchy) u = qn.svgSpan(r, t), u = V.makeVList({
            positionType: `firstBaseline`,
            children: [{
                type: `elem`,
                elem: a
            }, {
                type: `elem`,
                elem: u,
                wrapperClasses: [`svg-align`],
                wrapperStyle: s > 0 ? {
                    width: `calc(100% - ` + k(2 * s) + `)`,
                    marginLeft: k(2 * s)
                } : void 0
            }]
        }, t);
        else {
            var d, f;
            r.label === `\\vec` ? (d = V.staticSvg(`vec`, t), f = V.svgData.vec[1]) : (d = V.makeOrd({
                mode: r.mode,
                text: r.label
            }, t, `textord`), d = st(d), d.italic = 0, f = d.width, c && (l += d.depth)), u = V.makeSpan([`accent-body`], [d]);
            var p = r.label === `\\textcircled`;
            p && (u.classes.push(`accent-full`), l = a.height);
            var m = s;
            p || (m -= f / 2), u.style.left = k(m), r.label === `\\textcircled` && (u.style.top = `.2em`), u = V.makeVList({
                positionType: `firstBaseline`,
                children: [{
                    type: `elem`,
                    elem: a
                }, {
                    type: `kern`,
                    size: -l
                }, {
                    type: `elem`,
                    elem: u
                }]
            }, t)
        }
        var h = V.makeSpan([`mord`, `accent`], [u], t);
        return i ? (i.children[0] = h, i.height = Math.max(h.height, i.height), i.classes[0] = `mord`, i) : h
    },
    Zn = (e, t) => {
        var n = e.isStretchy ? qn.mathMLnode(e.label) : new G.MathNode(`mo`, [jn(e.label, e.mode)]),
            r = new G.MathNode(`mover`, [Ln(e.base, t), n]);
        return r.setAttribute(`accent`, `true`), r
    },
    Qn = new RegExp([`\\acute`, `\\grave`, `\\ddot`, `\\tilde`, `\\bar`, `\\breve`, `\\check`, `\\hat`, `\\vec`, `\\dot`, `\\mathring`].map(e => `\\` + e).join(`|`));
H({
    type: `accent`,
    names: [`\\acute`, `\\grave`, `\\ddot`, `\\tilde`, `\\bar`, `\\breve`, `\\check`, `\\hat`, `\\vec`, `\\dot`, `\\mathring`, `\\widecheck`, `\\widehat`, `\\widetilde`, `\\overrightarrow`, `\\overleftarrow`, `\\Overrightarrow`, `\\overleftrightarrow`, `\\overgroup`, `\\overlinesegment`, `\\overleftharpoon`, `\\overrightharpoon`],
    props: {
        numArgs: 1
    },
    handler: (e, t) => {
        var n = mn(t[0]),
            r = !Qn.test(e.funcName),
            i = !r || e.funcName === `\\widehat` || e.funcName === `\\widetilde` || e.funcName === `\\widecheck`;
        return {
            type: `accent`,
            mode: e.parser.mode,
            label: e.funcName,
            isStretchy: r,
            isShifty: i,
            base: n
        }
    },
    htmlBuilder: Xn,
    mathmlBuilder: Zn
}), H({
    type: `accent`,
    names: [`\\'`, "\\`", `\\^`, `\\~`, `\\=`, `\\u`, `\\.`, `\\"`, `\\c`, `\\r`, `\\H`, `\\v`, `\\textcircled`],
    props: {
        numArgs: 1,
        allowedInText: !0,
        allowedInMath: !0,
        argTypes: [`primitive`]
    },
    handler: (e, t) => {
        var n = t[0],
            r = e.parser.mode;
        return r === `math` && (e.parser.settings.reportNonstrict(`mathVsTextAccents`, `LaTeX's accent ` + e.funcName + ` works only in text mode`), r = `text`), {
            type: `accent`,
            mode: r,
            label: e.funcName,
            isStretchy: !1,
            isShifty: !0,
            base: n
        }
    },
    htmlBuilder: Xn,
    mathmlBuilder: Zn
}), H({
    type: `accentUnder`,
    names: [`\\underleftarrow`, `\\underrightarrow`, `\\underleftrightarrow`, `\\undergroup`, `\\underlinesegment`, `\\utilde`],
    props: {
        numArgs: 1
    },
    handler: (e, t) => {
        var {
            parser: n,
            funcName: r
        } = e, i = t[0];
        return {
            type: `accentUnder`,
            mode: n.mode,
            label: r,
            base: i
        }
    },
    htmlBuilder: (e, t) => {
        var n = W(e.base, t),
            r = qn.svgSpan(e, t),
            i = e.label === `\\utilde` ? .12 : 0,
            a = V.makeVList({
                positionType: `top`,
                positionData: n.height,
                children: [{
                    type: `elem`,
                    elem: r,
                    wrapperClasses: [`svg-align`]
                }, {
                    type: `kern`,
                    size: i
                }, {
                    type: `elem`,
                    elem: n
                }]
            }, t);
        return V.makeSpan([`mord`, `accentunder`], [a], t)
    },
    mathmlBuilder: (e, t) => {
        var n = qn.mathMLnode(e.label),
            r = new G.MathNode(`munder`, [Ln(e.base, t), n]);
        return r.setAttribute(`accentunder`, `true`), r
    }
});
var $n = e => {
    var t = new G.MathNode(`mpadded`, e ? [e] : []);
    return t.setAttribute(`width`, `+0.6em`), t.setAttribute(`lspace`, `0.3em`), t
};
H({
    type: `xArrow`,
    names: [`\\xleftarrow`, `\\xrightarrow`, `\\xLeftarrow`, `\\xRightarrow`, `\\xleftrightarrow`, `\\xLeftrightarrow`, `\\xhookleftarrow`, `\\xhookrightarrow`, `\\xmapsto`, `\\xrightharpoondown`, `\\xrightharpoonup`, `\\xleftharpoondown`, `\\xleftharpoonup`, `\\xrightleftharpoons`, `\\xleftrightharpoons`, `\\xlongequal`, `\\xtwoheadrightarrow`, `\\xtwoheadleftarrow`, `\\xtofrom`, `\\xrightleftarrows`, `\\xrightequilibrium`, `\\xleftequilibrium`, `\\\\cdrightarrow`, `\\\\cdleftarrow`, `\\\\cdlongequal`],
    props: {
        numArgs: 1,
        numOptionalArgs: 1
    },
    handler(e, t, n) {
        var {
            parser: r,
            funcName: i
        } = e;
        return {
            type: `xArrow`,
            mode: r.mode,
            label: i,
            body: t[0],
            below: n[0]
        }
    },
    htmlBuilder(e, t) {
        var n = t.style,
            r = t.havingStyle(n.sup()),
            i = V.wrapFragment(W(e.body, r, t), t),
            a = e.label.slice(0, 2) === `\\x` ? `x` : `cd`;
        i.classes.push(a + `-arrow-pad`);
        var o;
        e.below && (r = t.havingStyle(n.sub()), o = V.wrapFragment(W(e.below, r, t), t), o.classes.push(a + `-arrow-pad`));
        var s = qn.svgSpan(e, t),
            c = -t.fontMetrics().axisHeight + .5 * s.height,
            l = -t.fontMetrics().axisHeight - .5 * s.height - .111;
        (i.depth > .25 || e.label === `\\xleftequilibrium`) && (l -= i.depth);
        var u;
        if (o) {
            var d = -t.fontMetrics().axisHeight + o.height + .5 * s.height + .111;
            u = V.makeVList({
                positionType: `individualShift`,
                children: [{
                    type: `elem`,
                    elem: i,
                    shift: l
                }, {
                    type: `elem`,
                    elem: s,
                    shift: c
                }, {
                    type: `elem`,
                    elem: o,
                    shift: d
                }]
            }, t)
        } else u = V.makeVList({
            positionType: `individualShift`,
            children: [{
                type: `elem`,
                elem: i,
                shift: l
            }, {
                type: `elem`,
                elem: s,
                shift: c
            }]
        }, t);
        return u.children[0].children[0].children[1].classes.push(`svg-align`), V.makeSpan([`mrel`, `x-arrow`], [u], t)
    },
    mathmlBuilder(e, t) {
        var n = qn.mathMLnode(e.label);
        n.setAttribute(`minsize`, e.label.charAt(0) === `x` ? `1.75em` : `3.0em`);
        var r;
        if (e.body) {
            var i = $n(Ln(e.body, t));
            if (e.below) {
                var a = $n(Ln(e.below, t));
                r = new G.MathNode(`munderover`, [n, a, i])
            } else r = new G.MathNode(`mover`, [n, i])
        } else if (e.below) {
            var o = $n(Ln(e.below, t));
            r = new G.MathNode(`munder`, [n, o])
        } else r = $n(), r = new G.MathNode(`mover`, [n, r]);
        return r
    }
});
var er = V.makeSpan;

function tr(e, t) {
    var n = bn(e.body, t, !0);
    return er([e.mclass], n, t)
}

function nr(e, t) {
    var n, r = Fn(e.body, t);
    return e.mclass === `minner` ? n = new G.MathNode(`mpadded`, r) : e.mclass === `mord` ? e.isCharacterBox ? (n = r[0], n.type = `mi`) : n = new G.MathNode(`mi`, r) : (e.isCharacterBox ? (n = r[0], n.type = `mo`) : n = new G.MathNode(`mo`, r), e.mclass === `mbin` ? (n.attributes.lspace = `0.22em`, n.attributes.rspace = `0.22em`) : e.mclass === `mpunct` ? (n.attributes.lspace = `0em`, n.attributes.rspace = `0.17em`) : e.mclass === `mopen` || e.mclass === `mclose` ? (n.attributes.lspace = `0em`, n.attributes.rspace = `0em`) : e.mclass === `minner` && (n.attributes.lspace = `0.0556em`, n.attributes.width = `+0.1111em`)), n
}
H({
    type: `mclass`,
    names: [`\\mathord`, `\\mathbin`, `\\mathrel`, `\\mathopen`, `\\mathclose`, `\\mathpunct`, `\\mathinner`],
    props: {
        numArgs: 1,
        primitive: !0
    },
    handler(e, t) {
        var {
            parser: n,
            funcName: r
        } = e, i = t[0];
        return {
            type: `mclass`,
            mode: n.mode,
            mclass: `m` + r.slice(5),
            body: U(i),
            isCharacterBox: w.isCharacterBox(i)
        }
    },
    htmlBuilder: tr,
    mathmlBuilder: nr
});
var rr = e => {
    var t = e.type === `ordgroup` && e.body.length ? e.body[0] : e;
    return t.type === `atom` && (t.family === `bin` || t.family === `rel`) ? `m` + t.family : `mord`
};
H({
    type: `mclass`,
    names: [`\\@binrel`],
    props: {
        numArgs: 2
    },
    handler(e, t) {
        var {
            parser: n
        } = e;
        return {
            type: `mclass`,
            mode: n.mode,
            mclass: rr(t[0]),
            body: U(t[1]),
            isCharacterBox: w.isCharacterBox(t[1])
        }
    }
}), H({
    type: `mclass`,
    names: [`\\stackrel`, `\\overset`, `\\underset`],
    props: {
        numArgs: 2
    },
    handler(e, t) {
        var {
            parser: n,
            funcName: r
        } = e, i = t[1], a = t[0], o = r === `\\stackrel` ? `mrel` : rr(i), s = {
            type: `op`,
            mode: i.mode,
            limits: !0,
            alwaysHandleSupSub: !0,
            parentIsSupSub: !1,
            symbol: !1,
            suppressBaseShift: r !== `\\stackrel`,
            body: U(i)
        }, c = {
            type: `supsub`,
            mode: a.mode,
            base: s,
            sup: r === `\\underset` ? null : a,
            sub: r === `\\underset` ? a : null
        };
        return {
            type: `mclass`,
            mode: n.mode,
            mclass: o,
            body: [c],
            isCharacterBox: w.isCharacterBox(c)
        }
    },
    htmlBuilder: tr,
    mathmlBuilder: nr
}), H({
    type: `pmb`,
    names: [`\\pmb`],
    props: {
        numArgs: 1,
        allowedInText: !0
    },
    handler(e, t) {
        var {
            parser: n
        } = e;
        return {
            type: `pmb`,
            mode: n.mode,
            mclass: rr(t[0]),
            body: U(t[0])
        }
    },
    htmlBuilder(e, t) {
        var n = bn(e.body, t, !0),
            r = V.makeSpan([e.mclass], n, t);
        return r.style.textShadow = `0.02em 0.01em 0.04px`, r
    },
    mathmlBuilder(e, t) {
        var n = Fn(e.body, t),
            r = new G.MathNode(`mstyle`, n);
        return r.setAttribute(`style`, `text-shadow: 0.02em 0.01em 0.04px`), r
    }
});
var ir = {
        ">": `\\\\cdrightarrow`,
        "<": `\\\\cdleftarrow`,
        "=": `\\\\cdlongequal`,
        A: `\\uparrow`,
        V: `\\downarrow`,
        "|": `\\Vert`,
        ".": `no arrow`
    },
    ar = () => ({
        type: `styling`,
        body: [],
        mode: `math`,
        style: `display`
    }),
    or = e => e.type === `textord` && e.text === `@`,
    sr = (e, t) => (e.type === `mathord` || e.type === `atom`) && e.text === t;

function cr(e, t, n) {
    var r = ir[e];
    switch (r) {
        case `\\\\cdrightarrow`:
        case `\\\\cdleftarrow`:
            return n.callFunction(r, [t[0]], [t[1]]);
        case `\\uparrow`:
        case `\\downarrow`:
            var i = n.callFunction(`\\\\cdleft`, [t[0]], []),
                a = {
                    type: `atom`,
                    text: r,
                    mode: `math`,
                    family: `rel`
                },
                o = {
                    type: `ordgroup`,
                    mode: `math`,
                    body: [i, n.callFunction(`\\Big`, [a], []), n.callFunction(`\\\\cdright`, [t[1]], [])]
                };
            return n.callFunction(`\\\\cdparent`, [o], []);
        case `\\\\cdlongequal`:
            return n.callFunction(`\\\\cdlongequal`, [], []);
        case `\\Vert`:
            return n.callFunction(`\\Big`, [{
                type: `textord`,
                text: `\\Vert`,
                mode: `math`
            }], []);
        default:
            return {
                type: `textord`, text: ` `, mode: `math`
            }
    }
}

function lr(e) {
    var t = [];
    for (e.gullet.beginGroup(), e.gullet.macros.set(`\\cr`, `\\\\\\relax`), e.gullet.beginGroup();;) {
        t.push(e.parseExpression(!1, `\\\\`)), e.gullet.endGroup(), e.gullet.beginGroup();
        var n = e.fetch().text;
        if (n === `&` || n === `\\\\`) e.consume();
        else if (n === `\\end`) {
            t[t.length - 1].length === 0 && t.pop();
            break
        } else throw new p(`Expected \\\\ or \\cr or \\end`, e.nextToken)
    }
    for (var r = [], i = [r], a = 0; a < t.length; a++) {
        for (var o = t[a], s = ar(), c = 0; c < o.length; c++)
            if (!or(o[c])) s.body.push(o[c]);
            else {
                r.push(s), c += 1;
                var l = Jn(o[c]).text,
                    u = [, , ];
                if (u[0] = {
                        type: `ordgroup`,
                        mode: `math`,
                        body: []
                    }, u[1] = {
                        type: `ordgroup`,
                        mode: `math`,
                        body: []
                    }, !(`=|.`.indexOf(l) > -1))
                    if (`<>AV`.indexOf(l) > -1)
                        for (var d = 0; d < 2; d++) {
                            for (var f = !0, m = c + 1; m < o.length; m++) {
                                if (sr(o[m], l)) {
                                    f = !1, c = m;
                                    break
                                }
                                if (or(o[m])) throw new p(`Missing a ` + l + ` character to complete a CD arrow.`, o[m]);
                                u[d].body.push(o[m])
                            }
                            if (f) throw new p(`Missing a ` + l + ` character to complete a CD arrow.`, o[c])
                        } else throw new p(`Expected one of "<>AV=|." after @`, o[c]);
                var h = {
                    type: `styling`,
                    body: [cr(l, u, e)],
                    mode: `math`,
                    style: `display`
                };
                r.push(h), s = ar()
            } a % 2 == 0 ? r.push(s) : r.shift(), r = [], i.push(r)
    }
    return e.gullet.endGroup(), e.gullet.endGroup(), {
        type: `array`,
        mode: `math`,
        body: i,
        arraystretch: 1,
        addJot: !0,
        rowGaps: [null],
        cols: Array(i[0].length).fill({
            type: `align`,
            align: `c`,
            pregap: .25,
            postgap: .25
        }),
        colSeparationType: `CD`,
        hLinesBeforeRow: Array(i.length + 1).fill([])
    }
}
H({
    type: `cdlabel`,
    names: [`\\\\cdleft`, `\\\\cdright`],
    props: {
        numArgs: 1
    },
    handler(e, t) {
        var {
            parser: n,
            funcName: r
        } = e;
        return {
            type: `cdlabel`,
            mode: n.mode,
            side: r.slice(4),
            label: t[0]
        }
    },
    htmlBuilder(e, t) {
        var n = t.havingStyle(t.style.sup()),
            r = V.wrapFragment(W(e.label, n, t), t);
        return r.classes.push(`cd-label-` + e.side), r.style.bottom = k(.8 - r.depth), r.height = 0, r.depth = 0, r
    },
    mathmlBuilder(e, t) {
        var n = new G.MathNode(`mrow`, [Ln(e.label, t)]);
        return n = new G.MathNode(`mpadded`, [n]), n.setAttribute(`width`, `0`), e.side === `left` && n.setAttribute(`lspace`, `-1width`), n.setAttribute(`voffset`, `0.7em`), n = new G.MathNode(`mstyle`, [n]), n.setAttribute(`displaystyle`, `false`), n.setAttribute(`scriptlevel`, `1`), n
    }
}), H({
    type: `cdlabelparent`,
    names: [`\\\\cdparent`],
    props: {
        numArgs: 1
    },
    handler(e, t) {
        var {
            parser: n
        } = e;
        return {
            type: `cdlabelparent`,
            mode: n.mode,
            fragment: t[0]
        }
    },
    htmlBuilder(e, t) {
        var n = V.wrapFragment(W(e.fragment, t), t);
        return n.classes.push(`cd-vert-arrow`), n
    },
    mathmlBuilder(e, t) {
        return new G.MathNode(`mrow`, [Ln(e.fragment, t)])
    }
}), H({
    type: `textord`,
    names: [`\\@char`],
    props: {
        numArgs: 1,
        allowedInText: !0
    },
    handler(e, t) {
        for (var {
                parser: n
            } = e, r = K(t[0], `ordgroup`).body, i = ``, a = 0; a < r.length; a++) {
            var o = K(r[a], `textord`);
            i += o.text
        }
        var s = parseInt(i),
            c;
        if (isNaN(s)) throw new p(`\\@char has non-numeric argument ` + i);
        if (s < 0 || s >= 1114111) throw new p(`\\@char with invalid code point ` + i);
        return s <= 65535 ? c = String.fromCharCode(s) : (s -= 65536, c = String.fromCharCode((s >> 10) + 55296, (s & 1023) + 56320)), {
            type: `textord`,
            mode: n.mode,
            text: c
        }
    }
});
var ur = (e, t) => {
        var n = bn(e.body, t.withColor(e.color), !1);
        return V.makeFragment(n)
    },
    dr = (e, t) => {
        var n = Fn(e.body, t.withColor(e.color)),
            r = new G.MathNode(`mstyle`, n);
        return r.setAttribute(`mathcolor`, e.color), r
    };
H({
    type: `color`,
    names: [`\\textcolor`],
    props: {
        numArgs: 2,
        allowedInText: !0,
        argTypes: [`color`, `original`]
    },
    handler(e, t) {
        var {
            parser: n
        } = e, r = K(t[0], `color-token`).color, i = t[1];
        return {
            type: `color`,
            mode: n.mode,
            color: r,
            body: U(i)
        }
    },
    htmlBuilder: ur,
    mathmlBuilder: dr
}), H({
    type: `color`,
    names: [`\\color`],
    props: {
        numArgs: 1,
        allowedInText: !0,
        argTypes: [`color`]
    },
    handler(e, t) {
        var {
            parser: n,
            breakOnTokenText: r
        } = e, i = K(t[0], `color-token`).color;
        n.gullet.macros.set(`\\current@color`, i);
        var a = n.parseExpression(!0, r);
        return {
            type: `color`,
            mode: n.mode,
            color: i,
            body: a
        }
    },
    htmlBuilder: ur,
    mathmlBuilder: dr
}), H({
    type: `cr`,
    names: [`\\\\`],
    props: {
        numArgs: 0,
        numOptionalArgs: 0,
        allowedInText: !0
    },
    handler(e, t, n) {
        var {
            parser: r
        } = e, i = r.gullet.future().text === `[` ? r.parseSizeGroup(!0) : null, a = !r.settings.displayMode || !r.settings.useStrictBehavior(`newLineInDisplayMode`, `In LaTeX, \\\\ or \\newline does nothing in display mode`);
        return {
            type: `cr`,
            mode: r.mode,
            newLine: a,
            size: i && K(i, `size`).value
        }
    },
    htmlBuilder(e, t) {
        var n = V.makeSpan([`mspace`], [], t);
        return e.newLine && (n.classes.push(`newline`), e.size && (n.style.marginTop = k(O(e.size, t)))), n
    },
    mathmlBuilder(e, t) {
        var n = new G.MathNode(`mspace`);
        return e.newLine && (n.setAttribute(`linebreak`, `newline`), e.size && n.setAttribute(`height`, k(O(e.size, t)))), n
    }
});
var fr = {
        "\\global": `\\global`,
        "\\long": `\\\\globallong`,
        "\\\\globallong": `\\\\globallong`,
        "\\def": `\\gdef`,
        "\\gdef": `\\gdef`,
        "\\edef": `\\xdef`,
        "\\xdef": `\\xdef`,
        "\\let": `\\\\globallet`,
        "\\futurelet": `\\\\globalfuture`
    },
    pr = e => {
        var t = e.text;
        if (/^(?:[\\{}$&#^_]|EOF)$/.test(t)) throw new p(`Expected a control sequence`, e);
        return t
    },
    mr = e => {
        var t = e.gullet.popToken();
        return t.text === `=` && (t = e.gullet.popToken(), t.text === ` ` && (t = e.gullet.popToken())), t
    },
    hr = (e, t, n, r) => {
        var i = e.gullet.macros.get(n.text);
        i ??= (n.noexpand = !0, {
            tokens: [n],
            numArgs: 0,
            unexpandable: !e.gullet.isExpandable(n.text)
        }), e.gullet.macros.set(t, i, r)
    };
H({
    type: `internal`,
    names: [`\\global`, `\\long`, `\\\\globallong`],
    props: {
        numArgs: 0,
        allowedInText: !0
    },
    handler(e) {
        var {
            parser: t,
            funcName: n
        } = e;
        t.consumeSpaces();
        var r = t.fetch();
        if (fr[r.text]) return (n === `\\global` || n === `\\\\globallong`) && (r.text = fr[r.text]), K(t.parseFunction(), `internal`);
        throw new p(`Invalid token after macro prefix`, r)
    }
}), H({
    type: `internal`,
    names: [`\\def`, `\\gdef`, `\\edef`, `\\xdef`],
    props: {
        numArgs: 0,
        allowedInText: !0,
        primitive: !0
    },
    handler(e) {
        var {
            parser: t,
            funcName: n
        } = e, r = t.gullet.popToken(), i = r.text;
        if (/^(?:[\\{}$&#^_]|EOF)$/.test(i)) throw new p(`Expected a control sequence`, r);
        for (var a = 0, o, s = [
                []
            ]; t.gullet.future().text !== `{`;)
            if (r = t.gullet.popToken(), r.text === `#`) {
                if (t.gullet.future().text === `{`) {
                    o = t.gullet.future(), s[a].push(`{`);
                    break
                }
                if (r = t.gullet.popToken(), !/^[1-9]$/.test(r.text)) throw new p(`Invalid argument number "` + r.text + `"`);
                if (parseInt(r.text) !== a + 1) throw new p(`Argument number "` + r.text + `" out of order`);
                a++, s.push([])
            } else if (r.text === `EOF`) throw new p(`Expected a macro definition`);
        else s[a].push(r.text);
        var {
            tokens: c
        } = t.gullet.consumeArg();
        return o && c.unshift(o), (n === `\\edef` || n === `\\xdef`) && (c = t.gullet.expandTokens(c), c.reverse()), t.gullet.macros.set(i, {
            tokens: c,
            numArgs: a,
            delimiters: s
        }, n === fr[n]), {
            type: `internal`,
            mode: t.mode
        }
    }
}), H({
    type: `internal`,
    names: [`\\let`, `\\\\globallet`],
    props: {
        numArgs: 0,
        allowedInText: !0,
        primitive: !0
    },
    handler(e) {
        var {
            parser: t,
            funcName: n
        } = e, r = pr(t.gullet.popToken());
        return t.gullet.consumeSpaces(), hr(t, r, mr(t), n === `\\\\globallet`), {
            type: `internal`,
            mode: t.mode
        }
    }
}), H({
    type: `internal`,
    names: [`\\futurelet`, `\\\\globalfuture`],
    props: {
        numArgs: 0,
        allowedInText: !0,
        primitive: !0
    },
    handler(e) {
        var {
            parser: t,
            funcName: n
        } = e, r = pr(t.gullet.popToken()), i = t.gullet.popToken(), a = t.gullet.popToken();
        return hr(t, r, a, n === `\\\\globalfuture`), t.gullet.pushToken(a), t.gullet.pushToken(i), {
            type: `internal`,
            mode: t.mode
        }
    }
});
var gr = function(e, t, n) {
        var r = Re(dt.math[e] && dt.math[e].replace || e, t, n);
        if (!r) throw Error(`Unsupported symbol ` + e + ` and font size ` + t + `.`);
        return r
    },
    _r = function(e, t, n, r) {
        var i = n.havingBaseStyle(t),
            a = V.makeSpan(r.concat(i.sizingClasses(n)), [e], n),
            o = i.sizeMultiplier / n.sizeMultiplier;
        return a.height *= o, a.depth *= o, a.maxFontSize = i.sizeMultiplier, a
    },
    vr = function(e, t, n) {
        var r = t.havingBaseStyle(n),
            i = (1 - t.sizeMultiplier / r.sizeMultiplier) * t.fontMetrics().axisHeight;
        e.classes.push(`delimcenter`), e.style.top = k(i), e.height -= i, e.depth += i
    },
    yr = function(e, t, n, r, i, a) {
        var o = _r(V.makeSymbol(e, `Main-Regular`, i, r), t, r, a);
        return n && vr(o, r, t), o
    },
    br = function(e, t, n, r) {
        return V.makeSymbol(e, `Size` + t + `-Regular`, n, r)
    },
    xr = function(e, t, n, r, i, a) {
        var o = br(e, t, i, r),
            s = _r(V.makeSpan([`delimsizing`, `size` + t], [o], r), D.TEXT, r, a);
        return n && vr(s, r, D.TEXT), s
    },
    Sr = function(e, t, n) {
        var r = t === `Size1-Regular` ? `delim-size1` : `delim-size4`;
        return {
            type: `elem`,
            elem: V.makeSpan([`delimsizinginner`, r], [V.makeSpan([], [V.makeSymbol(e, t, n)])])
        }
    },
    Cr = function(e, t, n) {
        var r = Pe[`Size4-Regular`][e.charCodeAt(0)] ? Pe[`Size4-Regular`][e.charCodeAt(0)][4] : Pe[`Size1-Regular`][e.charCodeAt(0)][4],
            i = new it([new at(`inner`, Ae(e, Math.round(1e3 * t)))], {
                width: k(r),
                height: k(t),
                style: `width:` + k(r),
                viewBox: `0 0 ` + 1e3 * r + ` ` + Math.round(1e3 * t),
                preserveAspectRatio: `xMinYMin`
            }),
            a = V.makeSvgSpan([], [i], n);
        return a.height = t, a.style.height = k(t), a.style.width = k(r), {
            type: `elem`,
            elem: a
        }
    },
    wr = .008,
    Tr = {
        type: `kern`,
        size: -1 * wr
    },
    Er = [`|`, `\\lvert`, `\\rvert`, `\\vert`],
    Dr = [`\\|`, `\\lVert`, `\\rVert`, `\\Vert`],
    Or = function(e, t, n, r, i, a) {
        var o, s, c, l, u = ``,
            d = 0;
        o = c = l = e, s = null;
        var f = `Size1-Regular`;
        e === `\\uparrow` ? c = l = `⏐` : e === `\\Uparrow` ? c = l = `‖` : e === `\\downarrow` ? o = c = `⏐` : e === `\\Downarrow` ? o = c = `‖` : e === `\\updownarrow` ? (o = `\\uparrow`, c = `⏐`, l = `\\downarrow`) : e === `\\Updownarrow` ? (o = `\\Uparrow`, c = `‖`, l = `\\Downarrow`) : w.contains(Er, e) ? (c = `∣`, u = `vert`, d = 333) : w.contains(Dr, e) ? (c = `∥`, u = `doublevert`, d = 556) : e === `[` || e === `\\lbrack` ? (o = `⎡`, c = `⎢`, l = `⎣`, f = `Size4-Regular`, u = `lbrack`, d = 667) : e === `]` || e === `\\rbrack` ? (o = `⎤`, c = `⎥`, l = `⎦`, f = `Size4-Regular`, u = `rbrack`, d = 667) : e === `\\lfloor` || e === `⌊` ? (c = o = `⎢`, l = `⎣`, f = `Size4-Regular`, u = `lfloor`, d = 667) : e === `\\lceil` || e === `⌈` ? (o = `⎡`, c = l = `⎢`, f = `Size4-Regular`, u = `lceil`, d = 667) : e === `\\rfloor` || e === `⌋` ? (c = o = `⎥`, l = `⎦`, f = `Size4-Regular`, u = `rfloor`, d = 667) : e === `\\rceil` || e === `⌉` ? (o = `⎤`, c = l = `⎥`, f = `Size4-Regular`, u = `rceil`, d = 667) : e === `(` || e === `\\lparen` ? (o = `⎛`, c = `⎜`, l = `⎝`, f = `Size4-Regular`, u = `lparen`, d = 875) : e === `)` || e === `\\rparen` ? (o = `⎞`, c = `⎟`, l = `⎠`, f = `Size4-Regular`, u = `rparen`, d = 875) : e === `\\{` || e === `\\lbrace` ? (o = `⎧`, s = `⎨`, l = `⎩`, c = `⎪`, f = `Size4-Regular`) : e === `\\}` || e === `\\rbrace` ? (o = `⎫`, s = `⎬`, l = `⎭`, c = `⎪`, f = `Size4-Regular`) : e === `\\lgroup` || e === `⟮` ? (o = `⎧`, l = `⎩`, c = `⎪`, f = `Size4-Regular`) : e === `\\rgroup` || e === `⟯` ? (o = `⎫`, l = `⎭`, c = `⎪`, f = `Size4-Regular`) : e === `\\lmoustache` || e === `⎰` ? (o = `⎧`, l = `⎭`, c = `⎪`, f = `Size4-Regular`) : (e === `\\rmoustache` || e === `⎱`) && (o = `⎫`, l = `⎩`, c = `⎪`, f = `Size4-Regular`);
        var p = gr(o, f, i),
            m = p.height + p.depth,
            h = gr(c, f, i),
            g = h.height + h.depth,
            _ = gr(l, f, i),
            v = _.height + _.depth,
            y = 0,
            b = 1;
        if (s !== null) {
            var x = gr(s, f, i);
            y = x.height + x.depth, b = 2
        }
        var S = m + v + y,
            C = S + Math.max(0, Math.ceil((t - S) / (b * g))) * b * g,
            ee = r.fontMetrics().axisHeight;
        n && (ee *= r.sizeMultiplier);
        var te = C / 2 - ee,
            ne = [];
        if (u.length > 0) {
            var re = C - m - v,
                ie = Math.round(C * 1e3),
                ae = Me(u, Math.round(re * 1e3)),
                oe = new at(u, ae),
                se = (d / 1e3).toFixed(3) + `em`,
                ce = (ie / 1e3).toFixed(3) + `em`,
                le = new it([oe], {
                    width: se,
                    height: ce,
                    viewBox: `0 0 ` + d + ` ` + ie
                }),
                ue = V.makeSvgSpan([], [le], r);
            ue.height = ie / 1e3, ue.style.width = se, ue.style.height = ce, ne.push({
                type: `elem`,
                elem: ue
            })
        } else {
            if (ne.push(Sr(l, f, i)), ne.push(Tr), s === null) {
                var T = C - m - v + 2 * wr;
                ne.push(Cr(c, T, r))
            } else {
                var E = (C - m - v - y) / 2 + 2 * wr;
                ne.push(Cr(c, E, r)), ne.push(Tr), ne.push(Sr(s, f, i)), ne.push(Tr), ne.push(Cr(c, E, r))
            }
            ne.push(Tr), ne.push(Sr(o, f, i))
        }
        var de = r.havingBaseStyle(D.TEXT),
            fe = V.makeVList({
                positionType: `bottom`,
                positionData: te,
                children: ne
            }, de);
        return _r(V.makeSpan([`delimsizing`, `mult`], [fe], de), D.TEXT, r, a)
    },
    kr = 80,
    Ar = .08,
    jr = function(e, t, n, r, i) {
        var a = new it([new at(e, ke(e, r, n))], {
            width: `400em`,
            height: k(t),
            viewBox: `0 0 400000 ` + n,
            preserveAspectRatio: `xMinYMin slice`
        });
        return V.makeSvgSpan([`hide-tail`], [a], i)
    },
    Mr = function(e, t) {
        var n = t.havingBaseSizing(),
            r = Hr(`\\surd`, e * n.sizeMultiplier, Br, n),
            i = n.sizeMultiplier,
            a = Math.max(0, t.minRuleThickness - t.fontMetrics().sqrtRuleThickness),
            o, s = 0,
            c = 0,
            l = 0,
            u;
        return r.type === `small` ? (l = 1e3 + 1e3 * a + kr, e < 1 ? i = 1 : e < 1.4 && (i = .7), s = (1 + a + Ar) / i, c = (1 + a) / i, o = jr(`sqrtMain`, s, l, a, t), o.style.minWidth = `0.853em`, u = .833 / i) : r.type === `large` ? (l = (1e3 + kr) * Ir[r.size], c = (Ir[r.size] + a) / i, s = (Ir[r.size] + a + Ar) / i, o = jr(`sqrtSize` + r.size, s, l, a, t), o.style.minWidth = `1.02em`, u = 1 / i) : (s = e + a + Ar, c = e + a, l = Math.floor(1e3 * e + a) + kr, o = jr(`sqrtTall`, s, l, a, t), o.style.minWidth = `0.742em`, u = 1.056), o.height = c, o.style.height = k(s), {
            span: o,
            advanceWidth: u,
            ruleWidth: (t.fontMetrics().sqrtRuleThickness + a) * i
        }
    },
    Nr = [`(`, `\\lparen`, `)`, `\\rparen`, `[`, `\\lbrack`, `]`, `\\rbrack`, `\\{`, `\\lbrace`, `\\}`, `\\rbrace`, `\\lfloor`, `\\rfloor`, `⌊`, `⌋`, `\\lceil`, `\\rceil`, `⌈`, `⌉`, `\\surd`],
    Pr = [`\\uparrow`, `\\downarrow`, `\\updownarrow`, `\\Uparrow`, `\\Downarrow`, `\\Updownarrow`, `|`, `\\|`, `\\vert`, `\\Vert`, `\\lvert`, `\\rvert`, `\\lVert`, `\\rVert`, `\\lgroup`, `\\rgroup`, `⟮`, `⟯`, `\\lmoustache`, `\\rmoustache`, `⎰`, `⎱`],
    Fr = [`<`, `>`, `\\langle`, `\\rangle`, `/`, `\\backslash`, `\\lt`, `\\gt`],
    Ir = [0, 1.2, 1.8, 2.4, 3],
    Lr = function(e, t, n, r, i) {
        if (e === `<` || e === `\\lt` || e === `⟨` ? e = `\\langle` : (e === `>` || e === `\\gt` || e === `⟩`) && (e = `\\rangle`), w.contains(Nr, e) || w.contains(Fr, e)) return xr(e, t, !1, n, r, i);
        if (w.contains(Pr, e)) return Or(e, Ir[t], !1, n, r, i);
        throw new p(`Illegal delimiter: '` + e + `'`)
    },
    Rr = [{
        type: `small`,
        style: D.SCRIPTSCRIPT
    }, {
        type: `small`,
        style: D.SCRIPT
    }, {
        type: `small`,
        style: D.TEXT
    }, {
        type: `large`,
        size: 1
    }, {
        type: `large`,
        size: 2
    }, {
        type: `large`,
        size: 3
    }, {
        type: `large`,
        size: 4
    }],
    zr = [{
        type: `small`,
        style: D.SCRIPTSCRIPT
    }, {
        type: `small`,
        style: D.SCRIPT
    }, {
        type: `small`,
        style: D.TEXT
    }, {
        type: `stack`
    }],
    Br = [{
        type: `small`,
        style: D.SCRIPTSCRIPT
    }, {
        type: `small`,
        style: D.SCRIPT
    }, {
        type: `small`,
        style: D.TEXT
    }, {
        type: `large`,
        size: 1
    }, {
        type: `large`,
        size: 2
    }, {
        type: `large`,
        size: 3
    }, {
        type: `large`,
        size: 4
    }, {
        type: `stack`
    }],
    Vr = function(e) {
        if (e.type === `small`) return `Main-Regular`;
        if (e.type === `large`) return `Size` + e.size + `-Regular`;
        if (e.type === `stack`) return `Size4-Regular`;
        throw Error(`Add support for delim type '` + e.type + `' here.`)
    },
    Hr = function(e, t, n, r) {
        for (var i = Math.min(2, 3 - r.style.size); i < n.length && n[i].type !== `stack`; i++) {
            var a = gr(e, Vr(n[i]), `math`),
                o = a.height + a.depth;
            if (n[i].type === `small`) {
                var s = r.havingBaseStyle(n[i].style);
                o *= s.sizeMultiplier
            }
            if (o > t) return n[i]
        }
        return n[n.length - 1]
    },
    Ur = function(e, t, n, r, i, a) {
        e === `<` || e === `\\lt` || e === `⟨` ? e = `\\langle` : (e === `>` || e === `\\gt` || e === `⟩`) && (e = `\\rangle`);
        var o = w.contains(Fr, e) ? Rr : w.contains(Nr, e) ? Br : zr,
            s = Hr(e, t, o, r);
        return s.type === `small` ? yr(e, s.style, n, r, i, a) : s.type === `large` ? xr(e, s.size, n, r, i, a) : Or(e, t, n, r, i, a)
    },
    Wr = {
        sqrtImage: Mr,
        sizedDelim: Lr,
        sizeToMaxHeight: Ir,
        customSizedDelim: Ur,
        leftRightDelim: function(e, t, n, r, i, a) {
            var o = r.fontMetrics().axisHeight * r.sizeMultiplier,
                s = 901,
                c = 5 / r.fontMetrics().ptPerEm,
                l = Math.max(t - o, n + o);
            return Ur(e, Math.max(l / 500 * s, 2 * l - c), !0, r, i, a)
        }
    },
    Gr = {
        "\\bigl": {
            mclass: `mopen`,
            size: 1
        },
        "\\Bigl": {
            mclass: `mopen`,
            size: 2
        },
        "\\biggl": {
            mclass: `mopen`,
            size: 3
        },
        "\\Biggl": {
            mclass: `mopen`,
            size: 4
        },
        "\\bigr": {
            mclass: `mclose`,
            size: 1
        },
        "\\Bigr": {
            mclass: `mclose`,
            size: 2
        },
        "\\biggr": {
            mclass: `mclose`,
            size: 3
        },
        "\\Biggr": {
            mclass: `mclose`,
            size: 4
        },
        "\\bigm": {
            mclass: `mrel`,
            size: 1
        },
        "\\Bigm": {
            mclass: `mrel`,
            size: 2
        },
        "\\biggm": {
            mclass: `mrel`,
            size: 3
        },
        "\\Biggm": {
            mclass: `mrel`,
            size: 4
        },
        "\\big": {
            mclass: `mord`,
            size: 1
        },
        "\\Big": {
            mclass: `mord`,
            size: 2
        },
        "\\bigg": {
            mclass: `mord`,
            size: 3
        },
        "\\Bigg": {
            mclass: `mord`,
            size: 4
        }
    },
    Kr = `(,\\lparen,),\\rparen,[,\\lbrack,],\\rbrack,\\{,\\lbrace,\\},\\rbrace,\\lfloor,\\rfloor,⌊,⌋,\\lceil,\\rceil,⌈,⌉,<,>,\\langle,⟨,\\rangle,⟩,\\lt,\\gt,\\lvert,\\rvert,\\lVert,\\rVert,\\lgroup,\\rgroup,⟮,⟯,\\lmoustache,\\rmoustache,⎰,⎱,/,\\backslash,|,\\vert,\\|,\\Vert,\\uparrow,\\Uparrow,\\downarrow,\\Downarrow,\\updownarrow,\\Updownarrow,.`.split(`,`);

function qr(e, t) {
    var n = Yn(e);
    if (n && w.contains(Kr, n.text)) return n;
    throw n ? new p(`Invalid delimiter '` + n.text + `' after '` + t.funcName + `'`, e) : new p(`Invalid delimiter type '` + e.type + `'`, e)
}
H({
    type: `delimsizing`,
    names: [`\\bigl`, `\\Bigl`, `\\biggl`, `\\Biggl`, `\\bigr`, `\\Bigr`, `\\biggr`, `\\Biggr`, `\\bigm`, `\\Bigm`, `\\biggm`, `\\Biggm`, `\\big`, `\\Big`, `\\bigg`, `\\Bigg`],
    props: {
        numArgs: 1,
        argTypes: [`primitive`]
    },
    handler: (e, t) => {
        var n = qr(t[0], e);
        return {
            type: `delimsizing`,
            mode: e.parser.mode,
            size: Gr[e.funcName].size,
            mclass: Gr[e.funcName].mclass,
            delim: n.text
        }
    },
    htmlBuilder: (e, t) => e.delim === `.` ? V.makeSpan([e.mclass]) : Wr.sizedDelim(e.delim, e.size, t, e.mode, [e.mclass]),
    mathmlBuilder: e => {
        var t = [];
        e.delim !== `.` && t.push(jn(e.delim, e.mode));
        var n = new G.MathNode(`mo`, t);
        e.mclass === `mopen` || e.mclass === `mclose` ? n.setAttribute(`fence`, `true`) : n.setAttribute(`fence`, `false`), n.setAttribute(`stretchy`, `true`);
        var r = k(Wr.sizeToMaxHeight[e.size]);
        return n.setAttribute(`minsize`, r), n.setAttribute(`maxsize`, r), n
    }
});

function Jr(e) {
    if (!e.body) throw Error(`Bug: The leftright ParseNode wasn't fully parsed.`)
}
H({
    type: `leftright-right`,
    names: [`\\right`],
    props: {
        numArgs: 1,
        primitive: !0
    },
    handler: (e, t) => {
        var n = e.parser.gullet.macros.get(`\\current@color`);
        if (n && typeof n != `string`) throw new p(`\\current@color set to non-string in \\right`);
        return {
            type: `leftright-right`,
            mode: e.parser.mode,
            delim: qr(t[0], e).text,
            color: n
        }
    }
}), H({
    type: `leftright`,
    names: [`\\left`],
    props: {
        numArgs: 1,
        primitive: !0
    },
    handler: (e, t) => {
        var n = qr(t[0], e),
            r = e.parser;
        ++r.leftrightDepth;
        var i = r.parseExpression(!1);
        --r.leftrightDepth, r.expect(`\\right`, !1);
        var a = K(r.parseFunction(), `leftright-right`);
        return {
            type: `leftright`,
            mode: r.mode,
            body: i,
            left: n.text,
            right: a.delim,
            rightColor: a.color
        }
    },
    htmlBuilder: (e, t) => {
        Jr(e);
        for (var n = bn(e.body, t, !0, [`mopen`, `mclose`]), r = 0, i = 0, a = !1, o = 0; o < n.length; o++) n[o].isMiddle ? a = !0 : (r = Math.max(n[o].height, r), i = Math.max(n[o].depth, i));
        r *= t.sizeMultiplier, i *= t.sizeMultiplier;
        var s = e.left === `.` ? Tn(t, [`mopen`]) : Wr.leftRightDelim(e.left, r, i, t, e.mode, [`mopen`]);
        if (n.unshift(s), a)
            for (var c = 1; c < n.length; c++) {
                var l = n[c].isMiddle;
                l && (n[c] = Wr.leftRightDelim(l.delim, r, i, l.options, e.mode, []))
            }
        var u;
        if (e.right === `.`) u = Tn(t, [`mclose`]);
        else {
            var d = e.rightColor ? t.withColor(e.rightColor) : t;
            u = Wr.leftRightDelim(e.right, r, i, d, e.mode, [`mclose`])
        }
        return n.push(u), V.makeSpan([`minner`], n, t)
    },
    mathmlBuilder: (e, t) => {
        Jr(e);
        var n = Fn(e.body, t);
        if (e.left !== `.`) {
            var r = new G.MathNode(`mo`, [jn(e.left, e.mode)]);
            r.setAttribute(`fence`, `true`), n.unshift(r)
        }
        if (e.right !== `.`) {
            var i = new G.MathNode(`mo`, [jn(e.right, e.mode)]);
            i.setAttribute(`fence`, `true`), e.rightColor && i.setAttribute(`mathcolor`, e.rightColor), n.push(i)
        }
        return Mn(n)
    }
}), H({
    type: `middle`,
    names: [`\\middle`],
    props: {
        numArgs: 1,
        primitive: !0
    },
    handler: (e, t) => {
        var n = qr(t[0], e);
        if (!e.parser.leftrightDepth) throw new p(`\\middle without preceding \\left`, n);
        return {
            type: `middle`,
            mode: e.parser.mode,
            delim: n.text
        }
    },
    htmlBuilder: (e, t) => {
        var n;
        if (e.delim === `.`) n = Tn(t, []);
        else {
            n = Wr.sizedDelim(e.delim, 1, t, e.mode, []);
            var r = {
                delim: e.delim,
                options: t
            };
            n.isMiddle = r
        }
        return n
    },
    mathmlBuilder: (e, t) => {
        var n = e.delim === `\\vert` || e.delim === `|` ? jn(`|`, `text`) : jn(e.delim, e.mode),
            r = new G.MathNode(`mo`, [n]);
        return r.setAttribute(`fence`, `true`), r.setAttribute(`lspace`, `0.05em`), r.setAttribute(`rspace`, `0.05em`), r
    }
});
var Yr = (e, t) => {
        var n = V.wrapFragment(W(e.body, t), t),
            r = e.label.slice(1),
            i = t.sizeMultiplier,
            a, o = 0,
            s = w.isCharacterBox(e.body);
        if (r === `sout`) a = V.makeSpan([`stretchy`, `sout`]), a.height = t.fontMetrics().defaultRuleThickness / i, o = -.5 * t.fontMetrics().xHeight;
        else if (r === `phase`) {
            var c = O({
                    number: .6,
                    unit: `pt`
                }, t),
                l = O({
                    number: .35,
                    unit: `ex`
                }, t),
                u = t.havingBaseSizing();
            i /= u.sizeMultiplier;
            var d = n.height + n.depth + c + l;
            n.style.paddingLeft = k(d / 2 + c);
            var f = Math.floor(1e3 * d * i),
                p = new it([new at(`phase`, De(f))], {
                    width: `400em`,
                    height: k(f / 1e3),
                    viewBox: `0 0 400000 ` + f,
                    preserveAspectRatio: `xMinYMin slice`
                });
            a = V.makeSvgSpan([`hide-tail`], [p], t), a.style.height = k(d), o = n.depth + c + l
        } else {
            /cancel/.test(r) ? s || n.classes.push(`cancel-pad`) : r === `angl` ? n.classes.push(`anglpad`) : n.classes.push(`boxpad`);
            var m = 0,
                h = 0,
                g = 0;
            /box/.test(r) ? (g = Math.max(t.fontMetrics().fboxrule, t.minRuleThickness), m = t.fontMetrics().fboxsep + (r === `colorbox` ? 0 : g), h = m) : r === `angl` ? (g = Math.max(t.fontMetrics().defaultRuleThickness, t.minRuleThickness), m = 4 * g, h = Math.max(0, .25 - n.depth)) : (m = s ? .2 : 0, h = m), a = qn.encloseSpan(n, r, m, h, t), /fbox|boxed|fcolorbox/.test(r) ? (a.style.borderStyle = `solid`, a.style.borderWidth = k(g)) : r === `angl` && g !== .049 && (a.style.borderTopWidth = k(g), a.style.borderRightWidth = k(g)), o = n.depth + h, e.backgroundColor && (a.style.backgroundColor = e.backgroundColor, e.borderColor && (a.style.borderColor = e.borderColor))
        }
        var _;
        if (e.backgroundColor) _ = V.makeVList({
            positionType: `individualShift`,
            children: [{
                type: `elem`,
                elem: a,
                shift: o
            }, {
                type: `elem`,
                elem: n,
                shift: 0
            }]
        }, t);
        else {
            var v = /cancel|phase/.test(r) ? [`svg-align`] : [];
            _ = V.makeVList({
                positionType: `individualShift`,
                children: [{
                    type: `elem`,
                    elem: n,
                    shift: 0
                }, {
                    type: `elem`,
                    elem: a,
                    shift: o,
                    wrapperClasses: v
                }]
            }, t)
        }
        return /cancel/.test(r) && (_.height = n.height, _.depth = n.depth), /cancel/.test(r) && !s ? V.makeSpan([`mord`, `cancel-lap`], [_], t) : V.makeSpan([`mord`], [_], t)
    },
    Xr = (e, t) => {
        var n = 0,
            r = new G.MathNode(e.label.indexOf(`colorbox`) > -1 ? `mpadded` : `menclose`, [Ln(e.body, t)]);
        switch (e.label) {
            case `\\cancel`:
                r.setAttribute(`notation`, `updiagonalstrike`);
                break;
            case `\\bcancel`:
                r.setAttribute(`notation`, `downdiagonalstrike`);
                break;
            case `\\phase`:
                r.setAttribute(`notation`, `phasorangle`);
                break;
            case `\\sout`:
                r.setAttribute(`notation`, `horizontalstrike`);
                break;
            case `\\fbox`:
                r.setAttribute(`notation`, `box`);
                break;
            case `\\angl`:
                r.setAttribute(`notation`, `actuarial`);
                break;
            case `\\fcolorbox`:
            case `\\colorbox`:
                if (n = t.fontMetrics().fboxsep * t.fontMetrics().ptPerEm, r.setAttribute(`width`, `+` + 2 * n + `pt`), r.setAttribute(`height`, `+` + 2 * n + `pt`), r.setAttribute(`lspace`, n + `pt`), r.setAttribute(`voffset`, n + `pt`), e.label === `\\fcolorbox`) {
                    var i = Math.max(t.fontMetrics().fboxrule, t.minRuleThickness);
                    r.setAttribute(`style`, `border: ` + i + `em solid ` + String(e.borderColor))
                }
                break;
            case `\\xcancel`:
                r.setAttribute(`notation`, `updiagonalstrike downdiagonalstrike`);
                break
        }
        return e.backgroundColor && r.setAttribute(`mathbackground`, e.backgroundColor), r
    };
H({
    type: `enclose`,
    names: [`\\colorbox`],
    props: {
        numArgs: 2,
        allowedInText: !0,
        argTypes: [`color`, `text`]
    },
    handler(e, t, n) {
        var {
            parser: r,
            funcName: i
        } = e, a = K(t[0], `color-token`).color, o = t[1];
        return {
            type: `enclose`,
            mode: r.mode,
            label: i,
            backgroundColor: a,
            body: o
        }
    },
    htmlBuilder: Yr,
    mathmlBuilder: Xr
}), H({
    type: `enclose`,
    names: [`\\fcolorbox`],
    props: {
        numArgs: 3,
        allowedInText: !0,
        argTypes: [`color`, `color`, `text`]
    },
    handler(e, t, n) {
        var {
            parser: r,
            funcName: i
        } = e, a = K(t[0], `color-token`).color, o = K(t[1], `color-token`).color, s = t[2];
        return {
            type: `enclose`,
            mode: r.mode,
            label: i,
            backgroundColor: o,
            borderColor: a,
            body: s
        }
    },
    htmlBuilder: Yr,
    mathmlBuilder: Xr
}), H({
    type: `enclose`,
    names: [`\\fbox`],
    props: {
        numArgs: 1,
        argTypes: [`hbox`],
        allowedInText: !0
    },
    handler(e, t) {
        var {
            parser: n
        } = e;
        return {
            type: `enclose`,
            mode: n.mode,
            label: `\\fbox`,
            body: t[0]
        }
    }
}), H({
    type: `enclose`,
    names: [`\\cancel`, `\\bcancel`, `\\xcancel`, `\\sout`, `\\phase`],
    props: {
        numArgs: 1
    },
    handler(e, t) {
        var {
            parser: n,
            funcName: r
        } = e, i = t[0];
        return {
            type: `enclose`,
            mode: n.mode,
            label: r,
            body: i
        }
    },
    htmlBuilder: Yr,
    mathmlBuilder: Xr
}), H({
    type: `enclose`,
    names: [`\\angl`],
    props: {
        numArgs: 1,
        argTypes: [`hbox`],
        allowedInText: !1
    },
    handler(e, t) {
        var {
            parser: n
        } = e;
        return {
            type: `enclose`,
            mode: n.mode,
            label: `\\angl`,
            body: t[0]
        }
    }
});
var Zr = {};

function Qr(e) {
    for (var {
            type: t,
            names: n,
            props: r,
            handler: i,
            htmlBuilder: a,
            mathmlBuilder: o
        } = e, s = {
            type: t,
            numArgs: r.numArgs || 0,
            allowedInText: !1,
            numOptionalArgs: 0,
            handler: i
        }, c = 0; c < n.length; ++c) Zr[n[c]] = s;
    a && (dn[t] = a), o && (fn[t] = o)
}
var $r = {};

function q(e, t) {
    $r[e] = t
}

function ei(e) {
    var t = [];
    e.consumeSpaces();
    var n = e.fetch().text;
    for (n === `\\relax` && (e.consume(), e.consumeSpaces(), n = e.fetch().text); n === `\\hline` || n === `\\hdashline`;) e.consume(), t.push(n === `\\hdashline`), e.consumeSpaces(), n = e.fetch().text;
    return t
}
var ti = e => {
    if (!e.parser.settings.displayMode) throw new p(`{` + e.envName + `} can be used only in display mode.`)
};

function ni(e) {
    if (e.indexOf(`ed`) === -1) return e.indexOf(`*`) === -1
}

function ri(e, t, n) {
    var {
        hskipBeforeAndAfter: r,
        addJot: i,
        cols: a,
        arraystretch: o,
        colSeparationType: s,
        autoTag: c,
        singleRow: l,
        emptySingleRow: u,
        maxNumCols: d,
        leqno: m
    } = t;
    if (e.gullet.beginGroup(), l || e.gullet.macros.set(`\\cr`, `\\\\\\relax`), !o) {
        var h = e.gullet.expandMacroAsText(`\\arraystretch`);
        if (h == null) o = 1;
        else if (o = parseFloat(h), !o || o < 0) throw new p(`Invalid \\arraystretch: ` + h)
    }
    e.gullet.beginGroup();
    var g = [],
        _ = [g],
        v = [],
        y = [],
        b = c == null ? void 0 : [];

    function x() {
        c && e.gullet.macros.set(`\\@eqnsw`, `1`, !0)
    }

    function S() {
        b && (e.gullet.macros.get(`\\df@tag`) ? (b.push(e.subparse([new f(`\\df@tag`)])), e.gullet.macros.set(`\\df@tag`, void 0, !0)) : b.push(!!c && e.gullet.macros.get(`\\@eqnsw`) === `1`))
    }
    for (x(), y.push(ei(e));;) {
        var C = e.parseExpression(!1, l ? `\\end` : `\\\\`);
        e.gullet.endGroup(), e.gullet.beginGroup(), C = {
            type: `ordgroup`,
            mode: e.mode,
            body: C
        }, n && (C = {
            type: `styling`,
            mode: e.mode,
            style: n,
            body: [C]
        }), g.push(C);
        var w = e.fetch().text;
        if (w === `&`) {
            if (d && g.length === d) {
                if (l || s) throw new p(`Too many tab characters: &`, e.nextToken);
                e.settings.reportNonstrict(`textEnv`, `Too few columns specified in the {array} column argument.`)
            }
            e.consume()
        } else if (w === `\\end`) {
            S(), g.length === 1 && C.type === `styling` && C.body[0].body.length === 0 && (_.length > 1 || !u) && _.pop(), y.length < _.length + 1 && y.push([]);
            break
        } else if (w === `\\\\`) {
            e.consume();
            var ee = void 0;
            e.gullet.future().text !== ` ` && (ee = e.parseSizeGroup(!0)), v.push(ee ? ee.value : null), S(), y.push(ei(e)), g = [], _.push(g), x()
        } else throw new p(`Expected & or \\\\ or \\cr or \\end`, e.nextToken)
    }
    return e.gullet.endGroup(), e.gullet.endGroup(), {
        type: `array`,
        mode: e.mode,
        addJot: i,
        arraystretch: o,
        body: _,
        cols: a,
        rowGaps: v,
        hskipBeforeAndAfter: r,
        hLinesBeforeRow: y,
        colSeparationType: s,
        tags: b,
        leqno: m
    }
}

function ii(e) {
    return e.slice(0, 1) === `d` ? `display` : `text`
}
var ai = function(e, t) {
        var n, r, i = e.body.length,
            a = e.hLinesBeforeRow,
            o = 0,
            s = Array(i),
            c = [],
            l = Math.max(t.fontMetrics().arrayRuleWidth, t.minRuleThickness),
            u = 1 / t.fontMetrics().ptPerEm,
            d = 5 * u;
        e.colSeparationType && e.colSeparationType === `small` && (d = .2778 * (t.havingStyle(D.SCRIPT).sizeMultiplier / t.sizeMultiplier));
        var f = e.colSeparationType === `CD` ? O({
                number: 3,
                unit: `ex`
            }, t) : 12 * u,
            m = 3 * u,
            h = e.arraystretch * f,
            g = .7 * h,
            _ = .3 * h,
            v = 0;

        function y(e) {
            for (var t = 0; t < e.length; ++t) t > 0 && (v += .25), c.push({
                pos: v,
                isDashed: e[t]
            })
        }
        for (y(a[0]), n = 0; n < e.body.length; ++n) {
            var b = e.body[n],
                x = g,
                S = _;
            o < b.length && (o = b.length);
            var C = Array(b.length);
            for (r = 0; r < b.length; ++r) {
                var ee = W(b[r], t);
                S < ee.depth && (S = ee.depth), x < ee.height && (x = ee.height), C[r] = ee
            }
            var te = e.rowGaps[n],
                ne = 0;
            te && (ne = O(te, t), ne > 0 && (ne += _, S < ne && (S = ne), ne = 0)), e.addJot && (S += m), C.height = x, C.depth = S, v += x, C.pos = v, v += S + ne, s[n] = C, y(a[n + 1])
        }
        var re = v / 2 + t.fontMetrics().axisHeight,
            ie = e.cols || [],
            ae = [],
            oe, se, ce = [];
        if (e.tags && e.tags.some(e => e))
            for (n = 0; n < i; ++n) {
                var le = s[n],
                    ue = le.pos - re,
                    T = e.tags[n],
                    E = void 0;
                E = T === !0 ? V.makeSpan([`eqn-num`], [], t) : T === !1 ? V.makeSpan([], [], t) : V.makeSpan([], bn(T, t, !0), t), E.depth = le.depth, E.height = le.height, ce.push({
                    type: `elem`,
                    elem: E,
                    shift: ue
                })
            }
        for (r = 0, se = 0; r < o || se < ie.length; ++r, ++se) {
            for (var de = ie[se] || {}, fe = !0; de.type === `separator`;) {
                if (fe || (oe = V.makeSpan([`arraycolsep`], []), oe.style.width = k(t.fontMetrics().doubleRuleSep), ae.push(oe)), de.separator === `|` || de.separator === `:`) {
                    var pe = de.separator === `|` ? `solid` : `dashed`,
                        me = V.makeSpan([`vertical-separator`], [], t);
                    me.style.height = k(v), me.style.borderRightWidth = k(l), me.style.borderRightStyle = pe, me.style.margin = `0 ` + k(-l / 2);
                    var he = v - re;
                    he && (me.style.verticalAlign = k(-he)), ae.push(me)
                } else throw new p(`Invalid separator type: ` + de.separator);
                se++, de = ie[se] || {}, fe = !1
            }
            if (!(r >= o)) {
                var ge = void 0;
                (r > 0 || e.hskipBeforeAndAfter) && (ge = w.deflt(de.pregap, d), ge !== 0 && (oe = V.makeSpan([`arraycolsep`], []), oe.style.width = k(ge), ae.push(oe)));
                var _e = [];
                for (n = 0; n < i; ++n) {
                    var ve = s[n],
                        ye = ve[r];
                    if (ye) {
                        var be = ve.pos - re;
                        ye.depth = ve.depth, ye.height = ve.height, _e.push({
                            type: `elem`,
                            elem: ye,
                            shift: be
                        })
                    }
                }
                _e = V.makeVList({
                    positionType: `individualShift`,
                    children: _e
                }, t), _e = V.makeSpan([`col-align-` + (de.align || `c`)], [_e]), ae.push(_e), (r < o - 1 || e.hskipBeforeAndAfter) && (ge = w.deflt(de.postgap, d), ge !== 0 && (oe = V.makeSpan([`arraycolsep`], []), oe.style.width = k(ge), ae.push(oe)))
            }
        }
        if (s = V.makeSpan([`mtable`], ae), c.length > 0) {
            for (var xe = V.makeLineSpan(`hline`, t, l), Se = V.makeLineSpan(`hdashline`, t, l), Ce = [{
                    type: `elem`,
                    elem: s,
                    shift: 0
                }]; c.length > 0;) {
                var we = c.pop(),
                    Te = we.pos - re;
                we.isDashed ? Ce.push({
                    type: `elem`,
                    elem: Se,
                    shift: Te
                }) : Ce.push({
                    type: `elem`,
                    elem: xe,
                    shift: Te
                })
            }
            s = V.makeVList({
                positionType: `individualShift`,
                children: Ce
            }, t)
        }
        if (ce.length === 0) return V.makeSpan([`mord`], [s], t);
        var Ee = V.makeVList({
            positionType: `individualShift`,
            children: ce
        }, t);
        return Ee = V.makeSpan([`tag`], [Ee], t), V.makeFragment([s, Ee])
    },
    oi = {
        c: `center `,
        l: `left `,
        r: `right `
    },
    si = function(e, t) {
        for (var n = [], r = new G.MathNode(`mtd`, [], [`mtr-glue`]), i = new G.MathNode(`mtd`, [], [`mml-eqn-num`]), a = 0; a < e.body.length; a++) {
            for (var o = e.body[a], s = [], c = 0; c < o.length; c++) s.push(new G.MathNode(`mtd`, [Ln(o[c], t)]));
            e.tags && e.tags[a] && (s.unshift(r), s.push(r), e.leqno ? s.unshift(i) : s.push(i)), n.push(new G.MathNode(`mtr`, s))
        }
        var l = new G.MathNode(`mtable`, n),
            u = e.arraystretch === .5 ? .1 : .16 + e.arraystretch - 1 + (e.addJot ? .09 : 0);
        l.setAttribute(`rowspacing`, k(u));
        var d = ``,
            f = ``;
        if (e.cols && e.cols.length > 0) {
            var p = e.cols,
                m = ``,
                h = !1,
                g = 0,
                _ = p.length;
            p[0].type === `separator` && (d += `top `, g = 1), p[p.length - 1].type === `separator` && (d += `bottom `, --_);
            for (var v = g; v < _; v++) p[v].type === `align` ? (f += oi[p[v].align], h && (m += `none `), h = !0) : p[v].type === `separator` && (h &&= (m += p[v].separator === `|` ? `solid ` : `dashed `, !1));
            l.setAttribute(`columnalign`, f.trim()), /[sd]/.test(m) && l.setAttribute(`columnlines`, m.trim())
        }
        if (e.colSeparationType === `align`) {
            for (var y = e.cols || [], b = ``, x = 1; x < y.length; x++) b += x % 2 ? `0em ` : `1em `;
            l.setAttribute(`columnspacing`, b.trim())
        } else e.colSeparationType === `alignat` || e.colSeparationType === `gather` ? l.setAttribute(`columnspacing`, `0em`) : e.colSeparationType === `small` ? l.setAttribute(`columnspacing`, `0.2778em`) : e.colSeparationType === `CD` ? l.setAttribute(`columnspacing`, `0.5em`) : l.setAttribute(`columnspacing`, `1em`);
        var S = ``,
            C = e.hLinesBeforeRow;
        d += C[0].length > 0 ? `left ` : ``, d += C[C.length - 1].length > 0 ? `right ` : ``;
        for (var w = 1; w < C.length - 1; w++) S += C[w].length === 0 ? `none ` : C[w][0] ? `dashed ` : `solid `;
        return /[sd]/.test(S) && l.setAttribute(`rowlines`, S.trim()), d !== `` && (l = new G.MathNode(`menclose`, [l]), l.setAttribute(`notation`, d.trim())), e.arraystretch && e.arraystretch < 1 && (l = new G.MathNode(`mstyle`, [l]), l.setAttribute(`scriptlevel`, `1`)), l
    },
    ci = function(e, t) {
        e.envName.indexOf(`ed`) === -1 && ti(e);
        var n = [],
            r = e.envName.indexOf(`at`) > -1 ? `alignat` : `align`,
            i = e.envName === `split`,
            a = ri(e.parser, {
                cols: n,
                addJot: !0,
                autoTag: i ? void 0 : ni(e.envName),
                emptySingleRow: !0,
                colSeparationType: r,
                maxNumCols: i ? 2 : void 0,
                leqno: e.parser.settings.leqno
            }, `display`),
            o, s = 0,
            c = {
                type: `ordgroup`,
                mode: e.mode,
                body: []
            };
        if (t[0] && t[0].type === `ordgroup`) {
            for (var l = ``, u = 0; u < t[0].body.length; u++) {
                var d = K(t[0].body[u], `textord`);
                l += d.text
            }
            o = Number(l), s = o * 2
        }
        var f = !s;
        a.body.forEach(function(e) {
            for (var t = 1; t < e.length; t += 2) K(K(e[t], `styling`).body[0], `ordgroup`).body.unshift(c);
            if (f) s < e.length && (s = e.length);
            else {
                var n = e.length / 2;
                if (o < n) throw new p(`Too many math in a row: ` + (`expected ` + o + `, but got ` + n), e[0])
            }
        });
        for (var m = 0; m < s; ++m) {
            var h = `r`,
                g = 0;
            m % 2 == 1 ? h = `l` : m > 0 && f && (g = 1), n[m] = {
                type: `align`,
                align: h,
                pregap: g,
                postgap: 0
            }
        }
        return a.colSeparationType = f ? `align` : `alignat`, a
    };
Qr({
    type: `array`,
    names: [`array`, `darray`],
    props: {
        numArgs: 1
    },
    handler(e, t) {
        var n = (Yn(t[0]) ? [t[0]] : K(t[0], `ordgroup`).body).map(function(e) {
                var t = Jn(e).text;
                if (`lcr`.indexOf(t) !== -1) return {
                    type: `align`,
                    align: t
                };
                if (t === `|`) return {
                    type: `separator`,
                    separator: `|`
                };
                if (t === `:`) return {
                    type: `separator`,
                    separator: `:`
                };
                throw new p(`Unknown column alignment: ` + t, e)
            }),
            r = {
                cols: n,
                hskipBeforeAndAfter: !0,
                maxNumCols: n.length
            };
        return ri(e.parser, r, ii(e.envName))
    },
    htmlBuilder: ai,
    mathmlBuilder: si
}), Qr({
    type: `array`,
    names: [`matrix`, `pmatrix`, `bmatrix`, `Bmatrix`, `vmatrix`, `Vmatrix`, `matrix*`, `pmatrix*`, `bmatrix*`, `Bmatrix*`, `vmatrix*`, `Vmatrix*`],
    props: {
        numArgs: 0
    },
    handler(e) {
        var t = {
                matrix: null,
                pmatrix: [`(`, `)`],
                bmatrix: [`[`, `]`],
                Bmatrix: [`\\{`, `\\}`],
                vmatrix: [`|`, `|`],
                Vmatrix: [`\\Vert`, `\\Vert`]
            } [e.envName.replace(`*`, ``)],
            n = `c`,
            r = {
                hskipBeforeAndAfter: !1,
                cols: [{
                    type: `align`,
                    align: n
                }]
            };
        if (e.envName.charAt(e.envName.length - 1) === `*`) {
            var i = e.parser;
            if (i.consumeSpaces(), i.fetch().text === `[`) {
                if (i.consume(), i.consumeSpaces(), n = i.fetch().text, `lcr`.indexOf(n) === -1) throw new p(`Expected l or c or r`, i.nextToken);
                i.consume(), i.consumeSpaces(), i.expect(`]`), i.consume(), r.cols = [{
                    type: `align`,
                    align: n
                }]
            }
        }
        var a = ri(e.parser, r, ii(e.envName)),
            o = Math.max(0, ...a.body.map(e => e.length));
        return a.cols = Array(o).fill({
            type: `align`,
            align: n
        }), t ? {
            type: `leftright`,
            mode: e.mode,
            body: [a],
            left: t[0],
            right: t[1],
            rightColor: void 0
        } : a
    },
    htmlBuilder: ai,
    mathmlBuilder: si
}), Qr({
    type: `array`,
    names: [`smallmatrix`],
    props: {
        numArgs: 0
    },
    handler(e) {
        var t = ri(e.parser, {
            arraystretch: .5
        }, `script`);
        return t.colSeparationType = `small`, t
    },
    htmlBuilder: ai,
    mathmlBuilder: si
}), Qr({
    type: `array`,
    names: [`subarray`],
    props: {
        numArgs: 1
    },
    handler(e, t) {
        var n = (Yn(t[0]) ? [t[0]] : K(t[0], `ordgroup`).body).map(function(e) {
            var t = Jn(e).text;
            if (`lc`.indexOf(t) !== -1) return {
                type: `align`,
                align: t
            };
            throw new p(`Unknown column alignment: ` + t, e)
        });
        if (n.length > 1) throw new p(`{subarray} can contain only one column`);
        var r = {
            cols: n,
            hskipBeforeAndAfter: !1,
            arraystretch: .5
        };
        if (r = ri(e.parser, r, `script`), r.body.length > 0 && r.body[0].length > 1) throw new p(`{subarray} can contain only one column`);
        return r
    },
    htmlBuilder: ai,
    mathmlBuilder: si
}), Qr({
    type: `array`,
    names: [`cases`, `dcases`, `rcases`, `drcases`],
    props: {
        numArgs: 0
    },
    handler(e) {
        var t = ri(e.parser, {
            arraystretch: 1.2,
            cols: [{
                type: `align`,
                align: `l`,
                pregap: 0,
                postgap: 1
            }, {
                type: `align`,
                align: `l`,
                pregap: 0,
                postgap: 0
            }]
        }, ii(e.envName));
        return {
            type: `leftright`,
            mode: e.mode,
            body: [t],
            left: e.envName.indexOf(`r`) > -1 ? `.` : `\\{`,
            right: e.envName.indexOf(`r`) > -1 ? `\\}` : `.`,
            rightColor: void 0
        }
    },
    htmlBuilder: ai,
    mathmlBuilder: si
}), Qr({
    type: `array`,
    names: [`align`, `align*`, `aligned`, `split`],
    props: {
        numArgs: 0
    },
    handler: ci,
    htmlBuilder: ai,
    mathmlBuilder: si
}), Qr({
    type: `array`,
    names: [`gathered`, `gather`, `gather*`],
    props: {
        numArgs: 0
    },
    handler(e) {
        w.contains([`gather`, `gather*`], e.envName) && ti(e);
        var t = {
            cols: [{
                type: `align`,
                align: `c`
            }],
            addJot: !0,
            colSeparationType: `gather`,
            autoTag: ni(e.envName),
            emptySingleRow: !0,
            leqno: e.parser.settings.leqno
        };
        return ri(e.parser, t, `display`)
    },
    htmlBuilder: ai,
    mathmlBuilder: si
}), Qr({
    type: `array`,
    names: [`alignat`, `alignat*`, `alignedat`],
    props: {
        numArgs: 1
    },
    handler: ci,
    htmlBuilder: ai,
    mathmlBuilder: si
}), Qr({
    type: `array`,
    names: [`equation`, `equation*`],
    props: {
        numArgs: 0
    },
    handler(e) {
        ti(e);
        var t = {
            autoTag: ni(e.envName),
            emptySingleRow: !0,
            singleRow: !0,
            maxNumCols: 1,
            leqno: e.parser.settings.leqno
        };
        return ri(e.parser, t, `display`)
    },
    htmlBuilder: ai,
    mathmlBuilder: si
}), Qr({
    type: `array`,
    names: [`CD`],
    props: {
        numArgs: 0
    },
    handler(e) {
        return ti(e), lr(e.parser)
    },
    htmlBuilder: ai,
    mathmlBuilder: si
}), q(`\\nonumber`, `\\gdef\\@eqnsw{0}`), q(`\\notag`, `\\nonumber`), H({
    type: `text`,
    names: [`\\hline`, `\\hdashline`],
    props: {
        numArgs: 0,
        allowedInText: !0,
        allowedInMath: !0
    },
    handler(e, t) {
        throw new p(e.funcName + ` valid only within array environment`)
    }
});
var li = Zr;
H({
    type: `environment`,
    names: [`\\begin`, `\\end`],
    props: {
        numArgs: 1,
        argTypes: [`text`]
    },
    handler(e, t) {
        var {
            parser: n,
            funcName: r
        } = e, i = t[0];
        if (i.type !== `ordgroup`) throw new p(`Invalid environment name`, i);
        for (var a = ``, o = 0; o < i.body.length; ++o) a += K(i.body[o], `textord`).text;
        if (r === `\\begin`) {
            if (!li.hasOwnProperty(a)) throw new p(`No such environment: ` + a, i);
            var s = li[a],
                {
                    args: c,
                    optArgs: l
                } = n.parseArguments(`\\begin{` + a + `}`, s),
                u = {
                    mode: n.mode,
                    envName: a,
                    parser: n
                },
                d = s.handler(u, c, l);
            n.expect(`\\end`, !1);
            var f = n.nextToken,
                m = K(n.parseFunction(), `environment`);
            if (m.name !== a) throw new p(`Mismatch: \\begin{` + a + `} matched by \\end{` + m.name + `}`, f);
            return d
        }
        return {
            type: `environment`,
            mode: n.mode,
            name: a,
            nameGroup: i
        }
    }
});
var ui = (e, t) => {
        var n = e.font,
            r = t.withFont(n);
        return W(e.body, r)
    },
    di = (e, t) => {
        var n = e.font,
            r = t.withFont(n);
        return Ln(e.body, r)
    },
    fi = {
        "\\Bbb": `\\mathbb`,
        "\\bold": `\\mathbf`,
        "\\frak": `\\mathfrak`,
        "\\bm": `\\boldsymbol`
    };
H({
    type: `font`,
    names: [`\\mathrm`, `\\mathit`, `\\mathbf`, `\\mathnormal`, `\\mathsfit`, `\\mathbb`, `\\mathcal`, `\\mathfrak`, `\\mathscr`, `\\mathsf`, `\\mathtt`, `\\Bbb`, `\\bold`, `\\frak`],
    props: {
        numArgs: 1,
        allowedInArgument: !0
    },
    handler: (e, t) => {
        var {
            parser: n,
            funcName: r
        } = e, i = mn(t[0]), a = r;
        return a in fi && (a = fi[a]), {
            type: `font`,
            mode: n.mode,
            font: a.slice(1),
            body: i
        }
    },
    htmlBuilder: ui,
    mathmlBuilder: di
}), H({
    type: `mclass`,
    names: [`\\boldsymbol`, `\\bm`],
    props: {
        numArgs: 1
    },
    handler: (e, t) => {
        var {
            parser: n
        } = e, r = t[0], i = w.isCharacterBox(r);
        return {
            type: `mclass`,
            mode: n.mode,
            mclass: rr(r),
            body: [{
                type: `font`,
                mode: n.mode,
                font: `boldsymbol`,
                body: r
            }],
            isCharacterBox: i
        }
    }
}), H({
    type: `font`,
    names: [`\\rm`, `\\sf`, `\\tt`, `\\bf`, `\\it`, `\\cal`],
    props: {
        numArgs: 0,
        allowedInText: !0
    },
    handler: (e, t) => {
        var {
            parser: n,
            funcName: r,
            breakOnTokenText: i
        } = e, {
            mode: a
        } = n, o = n.parseExpression(!0, i);
        return {
            type: `font`,
            mode: a,
            font: `math` + r.slice(1),
            body: {
                type: `ordgroup`,
                mode: n.mode,
                body: o
            }
        }
    },
    htmlBuilder: ui,
    mathmlBuilder: di
});
var pi = (e, t) => {
        var n = t;
        return e === `display` ? n = n.id >= D.SCRIPT.id ? n.text() : D.DISPLAY : e === `text` && n.size === D.DISPLAY.size ? n = D.TEXT : e === `script` ? n = D.SCRIPT : e === `scriptscript` && (n = D.SCRIPTSCRIPT), n
    },
    mi = (e, t) => {
        var n = pi(e.size, t.style),
            r = n.fracNum(),
            i = n.fracDen(),
            a = t.havingStyle(r),
            o = W(e.numer, a, t);
        if (e.continued) {
            var s = 8.5 / t.fontMetrics().ptPerEm,
                c = 3.5 / t.fontMetrics().ptPerEm;
            o.height = o.height < s ? s : o.height, o.depth = o.depth < c ? c : o.depth
        }
        a = t.havingStyle(i);
        var l = W(e.denom, a, t),
            u, d, f;
        e.hasBarLine ? (e.barSize ? (d = O(e.barSize, t), u = V.makeLineSpan(`frac-line`, t, d)) : u = V.makeLineSpan(`frac-line`, t), d = u.height, f = u.height) : (u = null, d = 0, f = t.fontMetrics().defaultRuleThickness);
        var p, m, h;
        n.size === D.DISPLAY.size || e.size === `display` ? (p = t.fontMetrics().num1, m = d > 0 ? 3 * f : 7 * f, h = t.fontMetrics().denom1) : (d > 0 ? (p = t.fontMetrics().num2, m = f) : (p = t.fontMetrics().num3, m = 3 * f), h = t.fontMetrics().denom2);
        var g;
        if (u) {
            var _ = t.fontMetrics().axisHeight;
            p - o.depth - (_ + .5 * d) < m && (p += m - (p - o.depth - (_ + .5 * d))), _ - .5 * d - (l.height - h) < m && (h += m - (_ - .5 * d - (l.height - h)));
            var v = -(_ - .5 * d);
            g = V.makeVList({
                positionType: `individualShift`,
                children: [{
                    type: `elem`,
                    elem: l,
                    shift: h
                }, {
                    type: `elem`,
                    elem: u,
                    shift: v
                }, {
                    type: `elem`,
                    elem: o,
                    shift: -p
                }]
            }, t)
        } else {
            var y = p - o.depth - (l.height - h);
            y < m && (p += .5 * (m - y), h += .5 * (m - y)), g = V.makeVList({
                positionType: `individualShift`,
                children: [{
                    type: `elem`,
                    elem: l,
                    shift: h
                }, {
                    type: `elem`,
                    elem: o,
                    shift: -p
                }]
            }, t)
        }
        a = t.havingStyle(n), g.height *= a.sizeMultiplier / t.sizeMultiplier, g.depth *= a.sizeMultiplier / t.sizeMultiplier;
        var b = n.size === D.DISPLAY.size ? t.fontMetrics().delim1 : n.size === D.SCRIPTSCRIPT.size ? t.havingStyle(D.SCRIPT).fontMetrics().delim2 : t.fontMetrics().delim2,
            x = e.leftDelim == null ? Tn(t, [`mopen`]) : Wr.customSizedDelim(e.leftDelim, b, !0, t.havingStyle(n), e.mode, [`mopen`]),
            S = e.continued ? V.makeSpan([]) : e.rightDelim == null ? Tn(t, [`mclose`]) : Wr.customSizedDelim(e.rightDelim, b, !0, t.havingStyle(n), e.mode, [`mclose`]);
        return V.makeSpan([`mord`].concat(a.sizingClasses(t)), [x, V.makeSpan([`mfrac`], [g]), S], t)
    },
    hi = (e, t) => {
        var n = new G.MathNode(`mfrac`, [Ln(e.numer, t), Ln(e.denom, t)]);
        if (!e.hasBarLine) n.setAttribute(`linethickness`, `0px`);
        else if (e.barSize) {
            var r = O(e.barSize, t);
            n.setAttribute(`linethickness`, k(r))
        }
        var i = pi(e.size, t.style);
        if (i.size !== t.style.size) {
            n = new G.MathNode(`mstyle`, [n]);
            var a = i.size === D.DISPLAY.size ? `true` : `false`;
            n.setAttribute(`displaystyle`, a), n.setAttribute(`scriptlevel`, `0`)
        }
        if (e.leftDelim != null || e.rightDelim != null) {
            var o = [];
            if (e.leftDelim != null) {
                var s = new G.MathNode(`mo`, [new G.TextNode(e.leftDelim.replace(`\\`, ``))]);
                s.setAttribute(`fence`, `true`), o.push(s)
            }
            if (o.push(n), e.rightDelim != null) {
                var c = new G.MathNode(`mo`, [new G.TextNode(e.rightDelim.replace(`\\`, ``))]);
                c.setAttribute(`fence`, `true`), o.push(c)
            }
            return Mn(o)
        }
        return n
    };
H({
    type: `genfrac`,
    names: [`\\dfrac`, `\\frac`, `\\tfrac`, `\\dbinom`, `\\binom`, `\\tbinom`, `\\\\atopfrac`, `\\\\bracefrac`, `\\\\brackfrac`],
    props: {
        numArgs: 2,
        allowedInArgument: !0
    },
    handler: (e, t) => {
        var {
            parser: n,
            funcName: r
        } = e, i = t[0], a = t[1], o, s = null, c = null, l = `auto`;
        switch (r) {
            case `\\dfrac`:
            case `\\frac`:
            case `\\tfrac`:
                o = !0;
                break;
            case `\\\\atopfrac`:
                o = !1;
                break;
            case `\\dbinom`:
            case `\\binom`:
            case `\\tbinom`:
                o = !1, s = `(`, c = `)`;
                break;
            case `\\\\bracefrac`:
                o = !1, s = `\\{`, c = `\\}`;
                break;
            case `\\\\brackfrac`:
                o = !1, s = `[`, c = `]`;
                break;
            default:
                throw Error(`Unrecognized genfrac command`)
        }
        switch (r) {
            case `\\dfrac`:
            case `\\dbinom`:
                l = `display`;
                break;
            case `\\tfrac`:
            case `\\tbinom`:
                l = `text`;
                break
        }
        return {
            type: `genfrac`,
            mode: n.mode,
            continued: !1,
            numer: i,
            denom: a,
            hasBarLine: o,
            leftDelim: s,
            rightDelim: c,
            size: l,
            barSize: null
        }
    },
    htmlBuilder: mi,
    mathmlBuilder: hi
}), H({
    type: `genfrac`,
    names: [`\\cfrac`],
    props: {
        numArgs: 2
    },
    handler: (e, t) => {
        var {
            parser: n,
            funcName: r
        } = e, i = t[0], a = t[1];
        return {
            type: `genfrac`,
            mode: n.mode,
            continued: !0,
            numer: i,
            denom: a,
            hasBarLine: !0,
            leftDelim: null,
            rightDelim: null,
            size: `display`,
            barSize: null
        }
    }
}), H({
    type: `infix`,
    names: [`\\over`, `\\choose`, `\\atop`, `\\brace`, `\\brack`],
    props: {
        numArgs: 0,
        infix: !0
    },
    handler(e) {
        var {
            parser: t,
            funcName: n,
            token: r
        } = e, i;
        switch (n) {
            case `\\over`:
                i = `\\frac`;
                break;
            case `\\choose`:
                i = `\\binom`;
                break;
            case `\\atop`:
                i = `\\\\atopfrac`;
                break;
            case `\\brace`:
                i = `\\\\bracefrac`;
                break;
            case `\\brack`:
                i = `\\\\brackfrac`;
                break;
            default:
                throw Error(`Unrecognized infix genfrac command`)
        }
        return {
            type: `infix`,
            mode: t.mode,
            replaceWith: i,
            token: r
        }
    }
});
var gi = [`display`, `text`, `script`, `scriptscript`],
    _i = function(e) {
        var t = null;
        return e.length > 0 && (t = e, t = t === `.` ? null : t), t
    };
H({
    type: `genfrac`,
    names: [`\\genfrac`],
    props: {
        numArgs: 6,
        allowedInArgument: !0,
        argTypes: [`math`, `math`, `size`, `text`, `math`, `math`]
    },
    handler(e, t) {
        var {
            parser: n
        } = e, r = t[4], i = t[5], a = mn(t[0]), o = a.type === `atom` && a.family === `open` ? _i(a.text) : null, s = mn(t[1]), c = s.type === `atom` && s.family === `close` ? _i(s.text) : null, l = K(t[2], `size`), u, d = null;
        l.isBlank ? u = !0 : (d = l.value, u = d.number > 0);
        var f = `auto`,
            p = t[3];
        if (p.type === `ordgroup`) {
            if (p.body.length > 0) {
                var m = K(p.body[0], `textord`);
                f = gi[Number(m.text)]
            }
        } else p = K(p, `textord`), f = gi[Number(p.text)];
        return {
            type: `genfrac`,
            mode: n.mode,
            numer: r,
            denom: i,
            continued: !1,
            hasBarLine: u,
            barSize: d,
            leftDelim: o,
            rightDelim: c,
            size: f
        }
    },
    htmlBuilder: mi,
    mathmlBuilder: hi
}), H({
    type: `infix`,
    names: [`\\above`],
    props: {
        numArgs: 1,
        argTypes: [`size`],
        infix: !0
    },
    handler(e, t) {
        var {
            parser: n,
            funcName: r,
            token: i
        } = e;
        return {
            type: `infix`,
            mode: n.mode,
            replaceWith: `\\\\abovefrac`,
            size: K(t[0], `size`).value,
            token: i
        }
    }
}), H({
    type: `genfrac`,
    names: [`\\\\abovefrac`],
    props: {
        numArgs: 3,
        argTypes: [`math`, `size`, `math`]
    },
    handler: (e, t) => {
        var {
            parser: n,
            funcName: r
        } = e, i = t[0], a = C(K(t[1], `infix`).size), o = t[2], s = a.number > 0;
        return {
            type: `genfrac`,
            mode: n.mode,
            numer: i,
            denom: o,
            continued: !1,
            hasBarLine: s,
            barSize: a,
            leftDelim: null,
            rightDelim: null,
            size: `auto`
        }
    },
    htmlBuilder: mi,
    mathmlBuilder: hi
});
var vi = (e, t) => {
    var n = t.style,
        r, i;
    e.type === `supsub` ? (r = e.sup ? W(e.sup, t.havingStyle(n.sup()), t) : W(e.sub, t.havingStyle(n.sub()), t), i = K(e.base, `horizBrace`)) : i = K(e, `horizBrace`);
    var a = W(i.base, t.havingBaseStyle(D.DISPLAY)),
        o = qn.svgSpan(i, t),
        s;
    if (i.isOver ? (s = V.makeVList({
            positionType: `firstBaseline`,
            children: [{
                type: `elem`,
                elem: a
            }, {
                type: `kern`,
                size: .1
            }, {
                type: `elem`,
                elem: o
            }]
        }, t), s.children[0].children[0].children[1].classes.push(`svg-align`)) : (s = V.makeVList({
            positionType: `bottom`,
            positionData: a.depth + .1 + o.height,
            children: [{
                type: `elem`,
                elem: o
            }, {
                type: `kern`,
                size: .1
            }, {
                type: `elem`,
                elem: a
            }]
        }, t), s.children[0].children[0].children[0].classes.push(`svg-align`)), r) {
        var c = V.makeSpan([`mord`, i.isOver ? `mover` : `munder`], [s], t);
        s = i.isOver ? V.makeVList({
            positionType: `firstBaseline`,
            children: [{
                type: `elem`,
                elem: c
            }, {
                type: `kern`,
                size: .2
            }, {
                type: `elem`,
                elem: r
            }]
        }, t) : V.makeVList({
            positionType: `bottom`,
            positionData: c.depth + .2 + r.height + r.depth,
            children: [{
                type: `elem`,
                elem: r
            }, {
                type: `kern`,
                size: .2
            }, {
                type: `elem`,
                elem: c
            }]
        }, t)
    }
    return V.makeSpan([`mord`, i.isOver ? `mover` : `munder`], [s], t)
};
H({
    type: `horizBrace`,
    names: [`\\overbrace`, `\\underbrace`],
    props: {
        numArgs: 1
    },
    handler(e, t) {
        var {
            parser: n,
            funcName: r
        } = e;
        return {
            type: `horizBrace`,
            mode: n.mode,
            label: r,
            isOver: /^\\over/.test(r),
            base: t[0]
        }
    },
    htmlBuilder: vi,
    mathmlBuilder: (e, t) => {
        var n = qn.mathMLnode(e.label);
        return new G.MathNode(e.isOver ? `mover` : `munder`, [Ln(e.base, t), n])
    }
}), H({
    type: `href`,
    names: [`\\href`],
    props: {
        numArgs: 2,
        argTypes: [`url`, `original`],
        allowedInText: !0
    },
    handler: (e, t) => {
        var {
            parser: n
        } = e, r = t[1], i = K(t[0], `url`).url;
        return n.settings.isTrusted({
            command: `\\href`,
            url: i
        }) ? {
            type: `href`,
            mode: n.mode,
            href: i,
            body: U(r)
        } : n.formatUnsupportedCmd(`\\href`)
    },
    htmlBuilder: (e, t) => {
        var n = bn(e.body, t, !1);
        return V.makeAnchor(e.href, [], n, t)
    },
    mathmlBuilder: (e, t) => {
        var n = In(e.body, t);
        return n instanceof kn || (n = new kn(`mrow`, [n])), n.setAttribute(`href`, e.href), n
    }
}), H({
    type: `href`,
    names: [`\\url`],
    props: {
        numArgs: 1,
        argTypes: [`url`],
        allowedInText: !0
    },
    handler: (e, t) => {
        var {
            parser: n
        } = e, r = K(t[0], `url`).url;
        if (!n.settings.isTrusted({
                command: `\\url`,
                url: r
            })) return n.formatUnsupportedCmd(`\\url`);
        for (var i = [], a = 0; a < r.length; a++) {
            var o = r[a];
            o === `~` && (o = `\\textasciitilde`), i.push({
                type: `textord`,
                mode: `text`,
                text: o
            })
        }
        var s = {
            type: `text`,
            mode: n.mode,
            font: `\\texttt`,
            body: i
        };
        return {
            type: `href`,
            mode: n.mode,
            href: r,
            body: U(s)
        }
    }
}), H({
    type: `hbox`,
    names: [`\\hbox`],
    props: {
        numArgs: 1,
        argTypes: [`text`],
        allowedInText: !0,
        primitive: !0
    },
    handler(e, t) {
        var {
            parser: n
        } = e;
        return {
            type: `hbox`,
            mode: n.mode,
            body: U(t[0])
        }
    },
    htmlBuilder(e, t) {
        var n = bn(e.body, t, !1);
        return V.makeFragment(n)
    },
    mathmlBuilder(e, t) {
        return new G.MathNode(`mrow`, Fn(e.body, t))
    }
}), H({
    type: `html`,
    names: [`\\htmlClass`, `\\htmlId`, `\\htmlStyle`, `\\htmlData`],
    props: {
        numArgs: 2,
        argTypes: [`raw`, `original`],
        allowedInText: !0
    },
    handler: (e, t) => {
        var {
            parser: n,
            funcName: r,
            token: i
        } = e, a = K(t[0], `raw`).string, o = t[1];
        n.settings.strict && n.settings.reportNonstrict(`htmlExtension`, `HTML extension is disabled on strict mode`);
        var s, c = {};
        switch (r) {
            case `\\htmlClass`:
                c.class = a, s = {
                    command: `\\htmlClass`,
                    class: a
                };
                break;
            case `\\htmlId`:
                c.id = a, s = {
                    command: `\\htmlId`,
                    id: a
                };
                break;
            case `\\htmlStyle`:
                c.style = a, s = {
                    command: `\\htmlStyle`,
                    style: a
                };
                break;
            case `\\htmlData`:
                for (var l = a.split(`,`), u = 0; u < l.length; u++) {
                    var d = l[u].split(`=`);
                    if (d.length !== 2) throw new p(`Error parsing key-value for \\htmlData`);
                    c[`data-` + d[0].trim()] = d[1].trim()
                }
                s = {
                    command: `\\htmlData`,
                    attributes: c
                };
                break;
            default:
                throw Error(`Unrecognized html command`)
        }
        return n.settings.isTrusted(s) ? {
            type: `html`,
            mode: n.mode,
            attributes: c,
            body: U(o)
        } : n.formatUnsupportedCmd(r)
    },
    htmlBuilder: (e, t) => {
        var n = bn(e.body, t, !1),
            r = [`enclosing`];
        e.attributes.class && r.push(...e.attributes.class.trim().split(/\s+/));
        var i = V.makeSpan(r, n, t);
        for (var a in e.attributes) a !== `class` && e.attributes.hasOwnProperty(a) && i.setAttribute(a, e.attributes[a]);
        return i
    },
    mathmlBuilder: (e, t) => In(e.body, t)
}), H({
    type: `htmlmathml`,
    names: [`\\html@mathml`],
    props: {
        numArgs: 2,
        allowedInText: !0
    },
    handler: (e, t) => {
        var {
            parser: n
        } = e;
        return {
            type: `htmlmathml`,
            mode: n.mode,
            html: U(t[0]),
            mathml: U(t[1])
        }
    },
    htmlBuilder: (e, t) => {
        var n = bn(e.html, t, !1);
        return V.makeFragment(n)
    },
    mathmlBuilder: (e, t) => In(e.mathml, t)
});
var yi = function(e) {
    if (/^[-+]? *(\d+(\.\d*)?|\.\d+)$/.test(e)) return {
        number: +e,
        unit: `bp`
    };
    var t = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(e);
    if (!t) throw new p(`Invalid size: '` + e + `' in \\includegraphics`);
    var n = {
        number: +(t[1] + t[2]),
        unit: t[3]
    };
    if (!qe(n)) throw new p(`Invalid unit: '` + n.unit + `' in \\includegraphics.`);
    return n
};
H({
    type: `includegraphics`,
    names: [`\\includegraphics`],
    props: {
        numArgs: 1,
        numOptionalArgs: 1,
        argTypes: [`raw`, `url`],
        allowedInText: !1
    },
    handler: (e, t, n) => {
        var {
            parser: r
        } = e, i = {
            number: 0,
            unit: `em`
        }, a = {
            number: .9,
            unit: `em`
        }, o = {
            number: 0,
            unit: `em`
        }, s = ``;
        if (n[0])
            for (var c = K(n[0], `raw`).string.split(`,`), l = 0; l < c.length; l++) {
                var u = c[l].split(`=`);
                if (u.length === 2) {
                    var d = u[1].trim();
                    switch (u[0].trim()) {
                        case `alt`:
                            s = d;
                            break;
                        case `width`:
                            i = yi(d);
                            break;
                        case `height`:
                            a = yi(d);
                            break;
                        case `totalheight`:
                            o = yi(d);
                            break;
                        default:
                            throw new p(`Invalid key: '` + u[0] + `' in \\includegraphics.`)
                    }
                }
            }
        var f = K(t[0], `url`).url;
        return s === `` && (s = f, s = s.replace(/^.*[\\/]/, ``), s = s.substring(0, s.lastIndexOf(`.`))), r.settings.isTrusted({
            command: `\\includegraphics`,
            url: f
        }) ? {
            type: `includegraphics`,
            mode: r.mode,
            alt: s,
            width: i,
            height: a,
            totalheight: o,
            src: f
        } : r.formatUnsupportedCmd(`\\includegraphics`)
    },
    htmlBuilder: (e, t) => {
        var n = O(e.height, t),
            r = 0;
        e.totalheight.number > 0 && (r = O(e.totalheight, t) - n);
        var i = 0;
        e.width.number > 0 && (i = O(e.width, t));
        var a = {
            height: k(n + r)
        };
        i > 0 && (a.width = k(i)), r > 0 && (a.verticalAlign = k(-r));
        var o = new tt(e.src, e.alt, a);
        return o.height = n, o.depth = r, o
    },
    mathmlBuilder: (e, t) => {
        var n = new G.MathNode(`mglyph`, []);
        n.setAttribute(`alt`, e.alt);
        var r = O(e.height, t),
            i = 0;
        if (e.totalheight.number > 0 && (i = O(e.totalheight, t) - r, n.setAttribute(`valign`, k(-i))), n.setAttribute(`height`, k(r + i)), e.width.number > 0) {
            var a = O(e.width, t);
            n.setAttribute(`width`, k(a))
        }
        return n.setAttribute(`src`, e.src), n
    }
}), H({
    type: `kern`,
    names: [`\\kern`, `\\mkern`, `\\hskip`, `\\mskip`],
    props: {
        numArgs: 1,
        argTypes: [`size`],
        primitive: !0,
        allowedInText: !0
    },
    handler(e, t) {
        var {
            parser: n,
            funcName: r
        } = e, i = K(t[0], `size`);
        if (n.settings.strict) {
            var a = r[1] === `m`,
                o = i.value.unit === `mu`;
            a ? (o || n.settings.reportNonstrict(`mathVsTextUnits`, `LaTeX's ` + r + ` supports only mu units, ` + (`not ` + i.value.unit + ` units`)), n.mode !== `math` && n.settings.reportNonstrict(`mathVsTextUnits`, `LaTeX's ` + r + ` works only in math mode`)) : o && n.settings.reportNonstrict(`mathVsTextUnits`, `LaTeX's ` + r + ` doesn't support mu units`)
        }
        return {
            type: `kern`,
            mode: n.mode,
            dimension: i.value
        }
    },
    htmlBuilder(e, t) {
        return V.makeGlue(e.dimension, t)
    },
    mathmlBuilder(e, t) {
        var n = O(e.dimension, t);
        return new G.SpaceNode(n)
    }
}), H({
    type: `lap`,
    names: [`\\mathllap`, `\\mathrlap`, `\\mathclap`],
    props: {
        numArgs: 1,
        allowedInText: !0
    },
    handler: (e, t) => {
        var {
            parser: n,
            funcName: r
        } = e, i = t[0];
        return {
            type: `lap`,
            mode: n.mode,
            alignment: r.slice(5),
            body: i
        }
    },
    htmlBuilder: (e, t) => {
        var n;
        e.alignment === `clap` ? (n = V.makeSpan([], [W(e.body, t)]), n = V.makeSpan([`inner`], [n], t)) : n = V.makeSpan([`inner`], [W(e.body, t)]);
        var r = V.makeSpan([`fix`], []),
            i = V.makeSpan([e.alignment], [n, r], t),
            a = V.makeSpan([`strut`]);
        return a.style.height = k(i.height + i.depth), i.depth && (a.style.verticalAlign = k(-i.depth)), i.children.unshift(a), i = V.makeSpan([`thinbox`], [i], t), V.makeSpan([`mord`, `vbox`], [i], t)
    },
    mathmlBuilder: (e, t) => {
        var n = new G.MathNode(`mpadded`, [Ln(e.body, t)]);
        if (e.alignment !== `rlap`) {
            var r = e.alignment === `llap` ? `-1` : `-0.5`;
            n.setAttribute(`lspace`, r + `width`)
        }
        return n.setAttribute(`width`, `0px`), n
    }
}), H({
    type: `styling`,
    names: [`\\(`, `$`],
    props: {
        numArgs: 0,
        allowedInText: !0,
        allowedInMath: !1
    },
    handler(e, t) {
        var {
            funcName: n,
            parser: r
        } = e, i = r.mode;
        r.switchMode(`math`);
        var a = n === `\\(` ? `\\)` : `$`,
            o = r.parseExpression(!1, a);
        return r.expect(a), r.switchMode(i), {
            type: `styling`,
            mode: r.mode,
            style: `text`,
            body: o
        }
    }
}), H({
    type: `text`,
    names: [`\\)`, `\\]`],
    props: {
        numArgs: 0,
        allowedInText: !0,
        allowedInMath: !1
    },
    handler(e, t) {
        throw new p(`Mismatched ` + e.funcName)
    }
});
var bi = (e, t) => {
    switch (t.style.size) {
        case D.DISPLAY.size:
            return e.display;
        case D.TEXT.size:
            return e.text;
        case D.SCRIPT.size:
            return e.script;
        case D.SCRIPTSCRIPT.size:
            return e.scriptscript;
        default:
            return e.text
    }
};
H({
    type: `mathchoice`,
    names: [`\\mathchoice`],
    props: {
        numArgs: 4,
        primitive: !0
    },
    handler: (e, t) => {
        var {
            parser: n
        } = e;
        return {
            type: `mathchoice`,
            mode: n.mode,
            display: U(t[0]),
            text: U(t[1]),
            script: U(t[2]),
            scriptscript: U(t[3])
        }
    },
    htmlBuilder: (e, t) => {
        var n = bn(bi(e, t), t, !1);
        return V.makeFragment(n)
    },
    mathmlBuilder: (e, t) => In(bi(e, t), t)
});
var xi = (e, t, n, r, i, a, o) => {
        e = V.makeSpan([], [e]);
        var s = n && w.isCharacterBox(n),
            c, l;
        if (t) {
            var u = W(t, r.havingStyle(i.sup()), r);
            l = {
                elem: u,
                kern: Math.max(r.fontMetrics().bigOpSpacing1, r.fontMetrics().bigOpSpacing3 - u.depth)
            }
        }
        if (n) {
            var d = W(n, r.havingStyle(i.sub()), r);
            c = {
                elem: d,
                kern: Math.max(r.fontMetrics().bigOpSpacing2, r.fontMetrics().bigOpSpacing4 - d.height)
            }
        }
        var f;
        if (l && c) {
            var p = r.fontMetrics().bigOpSpacing5 + c.elem.height + c.elem.depth + c.kern + e.depth + o;
            f = V.makeVList({
                positionType: `bottom`,
                positionData: p,
                children: [{
                    type: `kern`,
                    size: r.fontMetrics().bigOpSpacing5
                }, {
                    type: `elem`,
                    elem: c.elem,
                    marginLeft: k(-a)
                }, {
                    type: `kern`,
                    size: c.kern
                }, {
                    type: `elem`,
                    elem: e
                }, {
                    type: `kern`,
                    size: l.kern
                }, {
                    type: `elem`,
                    elem: l.elem,
                    marginLeft: k(a)
                }, {
                    type: `kern`,
                    size: r.fontMetrics().bigOpSpacing5
                }]
            }, r)
        } else if (c) {
            var m = e.height - o;
            f = V.makeVList({
                positionType: `top`,
                positionData: m,
                children: [{
                    type: `kern`,
                    size: r.fontMetrics().bigOpSpacing5
                }, {
                    type: `elem`,
                    elem: c.elem,
                    marginLeft: k(-a)
                }, {
                    type: `kern`,
                    size: c.kern
                }, {
                    type: `elem`,
                    elem: e
                }]
            }, r)
        } else if (l) {
            var h = e.depth + o;
            f = V.makeVList({
                positionType: `bottom`,
                positionData: h,
                children: [{
                    type: `elem`,
                    elem: e
                }, {
                    type: `kern`,
                    size: l.kern
                }, {
                    type: `elem`,
                    elem: l.elem,
                    marginLeft: k(a)
                }, {
                    type: `kern`,
                    size: r.fontMetrics().bigOpSpacing5
                }]
            }, r)
        } else return e;
        var g = [f];
        if (c && a !== 0 && !s) {
            var _ = V.makeSpan([`mspace`], [], r);
            _.style.marginRight = k(a), g.unshift(_)
        }
        return V.makeSpan([`mop`, `op-limits`], g, r)
    },
    Si = [`\\smallint`],
    Ci = (e, t) => {
        var n, r, i = !1,
            a;
        e.type === `supsub` ? (n = e.sup, r = e.sub, a = K(e.base, `op`), i = !0) : a = K(e, `op`);
        var o = t.style,
            s = !1;
        o.size === D.DISPLAY.size && a.symbol && !w.contains(Si, a.name) && (s = !0);
        var c;
        if (a.symbol) {
            var l = s ? `Size2-Regular` : `Size1-Regular`,
                u = ``;
            if ((a.name === `\\oiint` || a.name === `\\oiiint`) && (u = a.name.slice(1), a.name = u === `oiint` ? `\\iint` : `\\iiint`), c = V.makeSymbol(a.name, l, `math`, t, [`mop`, `op-symbol`, s ? `large-op` : `small-op`]), u.length > 0) {
                var d = c.italic,
                    f = V.staticSvg(u + `Size` + (s ? `2` : `1`), t);
                c = V.makeVList({
                    positionType: `individualShift`,
                    children: [{
                        type: `elem`,
                        elem: c,
                        shift: 0
                    }, {
                        type: `elem`,
                        elem: f,
                        shift: s ? .08 : 0
                    }]
                }, t), a.name = `\\` + u, c.classes.unshift(`mop`), c.italic = d
            }
        } else if (a.body) {
            var p = bn(a.body, t, !0);
            p.length === 1 && p[0] instanceof rt ? (c = p[0], c.classes[0] = `mop`) : c = V.makeSpan([`mop`], p, t)
        } else {
            for (var m = [], h = 1; h < a.name.length; h++) m.push(V.mathsym(a.name[h], a.mode, t));
            c = V.makeSpan([`mop`], m, t)
        }
        var g = 0,
            _ = 0;
        return (c instanceof rt || a.name === `\\oiint` || a.name === `\\oiiint`) && !a.suppressBaseShift && (g = (c.height - c.depth) / 2 - t.fontMetrics().axisHeight, _ = c.italic), i ? xi(c, n, r, t, o, _, g) : (g && (c.style.position = `relative`, c.style.top = k(g)), c)
    },
    wi = (e, t) => {
        var n;
        if (e.symbol) n = new kn(`mo`, [jn(e.name, e.mode)]), w.contains(Si, e.name) && n.setAttribute(`largeop`, `false`);
        else if (e.body) n = new kn(`mo`, Fn(e.body, t));
        else {
            n = new kn(`mi`, [new An(e.name.slice(1))]);
            var r = new kn(`mo`, [jn(`⁡`, `text`)]);
            n = e.parentIsSupSub ? new kn(`mrow`, [n, r]) : On([n, r])
        }
        return n
    },
    Ti = {
        "∏": `\\prod`,
        "∐": `\\coprod`,
        "∑": `\\sum`,
        "⋀": `\\bigwedge`,
        "⋁": `\\bigvee`,
        "⋂": `\\bigcap`,
        "⋃": `\\bigcup`,
        "⨀": `\\bigodot`,
        "⨁": `\\bigoplus`,
        "⨂": `\\bigotimes`,
        "⨄": `\\biguplus`,
        "⨆": `\\bigsqcup`
    };
H({
    type: `op`,
    names: `\\coprod.\\bigvee.\\bigwedge.\\biguplus.\\bigcap.\\bigcup.\\intop.\\prod.\\sum.\\bigotimes.\\bigoplus.\\bigodot.\\bigsqcup.\\smallint.∏.∐.∑.⋀.⋁.⋂.⋃.⨀.⨁.⨂.⨄.⨆`.split(`.`),
    props: {
        numArgs: 0
    },
    handler: (e, t) => {
        var {
            parser: n,
            funcName: r
        } = e, i = r;
        return i.length === 1 && (i = Ti[i]), {
            type: `op`,
            mode: n.mode,
            limits: !0,
            parentIsSupSub: !1,
            symbol: !0,
            name: i
        }
    },
    htmlBuilder: Ci,
    mathmlBuilder: wi
}), H({
    type: `op`,
    names: [`\\mathop`],
    props: {
        numArgs: 1,
        primitive: !0
    },
    handler: (e, t) => {
        var {
            parser: n
        } = e, r = t[0];
        return {
            type: `op`,
            mode: n.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !1,
            body: U(r)
        }
    },
    htmlBuilder: Ci,
    mathmlBuilder: wi
});
var J = {
    "∫": `\\int`,
    "∬": `\\iint`,
    "∭": `\\iiint`,
    "∮": `\\oint`,
    "∯": `\\oiint`,
    "∰": `\\oiiint`
};
H({
    type: `op`,
    names: `\\arcsin.\\arccos.\\arctan.\\arctg.\\arcctg.\\arg.\\ch.\\cos.\\cosec.\\cosh.\\cot.\\cotg.\\coth.\\csc.\\ctg.\\cth.\\deg.\\dim.\\exp.\\hom.\\ker.\\lg.\\ln.\\log.\\sec.\\sin.\\sinh.\\sh.\\tan.\\tanh.\\tg.\\th`.split(`.`),
    props: {
        numArgs: 0
    },
    handler(e) {
        var {
            parser: t,
            funcName: n
        } = e;
        return {
            type: `op`,
            mode: t.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !1,
            name: n
        }
    },
    htmlBuilder: Ci,
    mathmlBuilder: wi
}), H({
    type: `op`,
    names: [`\\det`, `\\gcd`, `\\inf`, `\\lim`, `\\max`, `\\min`, `\\Pr`, `\\sup`],
    props: {
        numArgs: 0
    },
    handler(e) {
        var {
            parser: t,
            funcName: n
        } = e;
        return {
            type: `op`,
            mode: t.mode,
            limits: !0,
            parentIsSupSub: !1,
            symbol: !1,
            name: n
        }
    },
    htmlBuilder: Ci,
    mathmlBuilder: wi
}), H({
    type: `op`,
    names: [`\\int`, `\\iint`, `\\iiint`, `\\oint`, `\\oiint`, `\\oiiint`, `∫`, `∬`, `∭`, `∮`, `∯`, `∰`],
    props: {
        numArgs: 0
    },
    handler(e) {
        var {
            parser: t,
            funcName: n
        } = e, r = n;
        return r.length === 1 && (r = J[r]), {
            type: `op`,
            mode: t.mode,
            limits: !1,
            parentIsSupSub: !1,
            symbol: !0,
            name: r
        }
    },
    htmlBuilder: Ci,
    mathmlBuilder: wi
});
var Ei = (e, t) => {
    var n, r, i = !1,
        a;
    e.type === `supsub` ? (n = e.sup, r = e.sub, a = K(e.base, `operatorname`), i = !0) : a = K(e, `operatorname`);
    var o;
    if (a.body.length > 0) {
        for (var s = bn(a.body.map(e => {
                var t = e.text;
                return typeof t == `string` ? {
                    type: `textord`,
                    mode: e.mode,
                    text: t
                } : e
            }), t.withFont(`mathrm`), !0), c = 0; c < s.length; c++) {
            var l = s[c];
            l instanceof rt && (l.text = l.text.replace(/\u2212/, `-`).replace(/\u2217/, `*`))
        }
        o = V.makeSpan([`mop`], s, t)
    } else o = V.makeSpan([`mop`], [], t);
    return i ? xi(o, n, r, t, t.style, 0, 0) : o
};
H({
    type: `operatorname`,
    names: [`\\operatorname@`, `\\operatornamewithlimits`],
    props: {
        numArgs: 1
    },
    handler: (e, t) => {
        var {
            parser: n,
            funcName: r
        } = e, i = t[0];
        return {
            type: `operatorname`,
            mode: n.mode,
            body: U(i),
            alwaysHandleSupSub: r === `\\operatornamewithlimits`,
            limits: !1,
            parentIsSupSub: !1
        }
    },
    htmlBuilder: Ei,
    mathmlBuilder: (e, t) => {
        for (var n = Fn(e.body, t.withFont(`mathrm`)), r = !0, i = 0; i < n.length; i++) {
            var a = n[i];
            if (!(a instanceof G.SpaceNode))
                if (a instanceof G.MathNode) switch (a.type) {
                    case `mi`:
                    case `mn`:
                    case `ms`:
                    case `mspace`:
                    case `mtext`:
                        break;
                    case `mo`:
                        var o = a.children[0];
                        a.children.length === 1 && o instanceof G.TextNode ? o.text = o.text.replace(/\u2212/, `-`).replace(/\u2217/, `*`) : r = !1;
                        break;
                    default:
                        r = !1
                } else r = !1
        }
        if (r) {
            var s = n.map(e => e.toText()).join(``);
            n = [new G.TextNode(s)]
        }
        var c = new G.MathNode(`mi`, n);
        c.setAttribute(`mathvariant`, `normal`);
        var l = new G.MathNode(`mo`, [jn(`⁡`, `text`)]);
        return e.parentIsSupSub ? new G.MathNode(`mrow`, [c, l]) : G.newDocumentFragment([c, l])
    }
}), q(`\\operatorname`, `\\@ifstar\\operatornamewithlimits\\operatorname@`), pn({
    type: `ordgroup`,
    htmlBuilder(e, t) {
        return e.semisimple ? V.makeFragment(bn(e.body, t, !1)) : V.makeSpan([`mord`], bn(e.body, t, !0), t)
    },
    mathmlBuilder(e, t) {
        return In(e.body, t, !0)
    }
}), H({
    type: `overline`,
    names: [`\\overline`],
    props: {
        numArgs: 1
    },
    handler(e, t) {
        var {
            parser: n
        } = e, r = t[0];
        return {
            type: `overline`,
            mode: n.mode,
            body: r
        }
    },
    htmlBuilder(e, t) {
        var n = W(e.body, t.havingCrampedStyle()),
            r = V.makeLineSpan(`overline-line`, t),
            i = t.fontMetrics().defaultRuleThickness,
            a = V.makeVList({
                positionType: `firstBaseline`,
                children: [{
                    type: `elem`,
                    elem: n
                }, {
                    type: `kern`,
                    size: 3 * i
                }, {
                    type: `elem`,
                    elem: r
                }, {
                    type: `kern`,
                    size: i
                }]
            }, t);
        return V.makeSpan([`mord`, `overline`], [a], t)
    },
    mathmlBuilder(e, t) {
        var n = new G.MathNode(`mo`, [new G.TextNode(`‾`)]);
        n.setAttribute(`stretchy`, `true`);
        var r = new G.MathNode(`mover`, [Ln(e.body, t), n]);
        return r.setAttribute(`accent`, `true`), r
    }
}), H({
    type: `phantom`,
    names: [`\\phantom`],
    props: {
        numArgs: 1,
        allowedInText: !0
    },
    handler: (e, t) => {
        var {
            parser: n
        } = e, r = t[0];
        return {
            type: `phantom`,
            mode: n.mode,
            body: U(r)
        }
    },
    htmlBuilder: (e, t) => {
        var n = bn(e.body, t.withPhantom(), !1);
        return V.makeFragment(n)
    },
    mathmlBuilder: (e, t) => {
        var n = Fn(e.body, t);
        return new G.MathNode(`mphantom`, n)
    }
}), H({
    type: `hphantom`,
    names: [`\\hphantom`],
    props: {
        numArgs: 1,
        allowedInText: !0
    },
    handler: (e, t) => {
        var {
            parser: n
        } = e, r = t[0];
        return {
            type: `hphantom`,
            mode: n.mode,
            body: r
        }
    },
    htmlBuilder: (e, t) => {
        var n = V.makeSpan([], [W(e.body, t.withPhantom())]);
        if (n.height = 0, n.depth = 0, n.children)
            for (var r = 0; r < n.children.length; r++) n.children[r].height = 0, n.children[r].depth = 0;
        return n = V.makeVList({
            positionType: `firstBaseline`,
            children: [{
                type: `elem`,
                elem: n
            }]
        }, t), V.makeSpan([`mord`], [n], t)
    },
    mathmlBuilder: (e, t) => {
        var n = Fn(U(e.body), t),
            r = new G.MathNode(`mphantom`, n),
            i = new G.MathNode(`mpadded`, [r]);
        return i.setAttribute(`height`, `0px`), i.setAttribute(`depth`, `0px`), i
    }
}), H({
    type: `vphantom`,
    names: [`\\vphantom`],
    props: {
        numArgs: 1,
        allowedInText: !0
    },
    handler: (e, t) => {
        var {
            parser: n
        } = e, r = t[0];
        return {
            type: `vphantom`,
            mode: n.mode,
            body: r
        }
    },
    htmlBuilder: (e, t) => {
        var n = V.makeSpan([`inner`], [W(e.body, t.withPhantom())]),
            r = V.makeSpan([`fix`], []);
        return V.makeSpan([`mord`, `rlap`], [n, r], t)
    },
    mathmlBuilder: (e, t) => {
        var n = Fn(U(e.body), t),
            r = new G.MathNode(`mphantom`, n),
            i = new G.MathNode(`mpadded`, [r]);
        return i.setAttribute(`width`, `0px`), i
    }
}), H({
    type: `raisebox`,
    names: [`\\raisebox`],
    props: {
        numArgs: 2,
        argTypes: [`size`, `hbox`],
        allowedInText: !0
    },
    handler(e, t) {
        var {
            parser: n
        } = e, r = K(t[0], `size`).value, i = t[1];
        return {
            type: `raisebox`,
            mode: n.mode,
            dy: r,
            body: i
        }
    },
    htmlBuilder(e, t) {
        var n = W(e.body, t),
            r = O(e.dy, t);
        return V.makeVList({
            positionType: `shift`,
            positionData: -r,
            children: [{
                type: `elem`,
                elem: n
            }]
        }, t)
    },
    mathmlBuilder(e, t) {
        var n = new G.MathNode(`mpadded`, [Ln(e.body, t)]),
            r = e.dy.number + e.dy.unit;
        return n.setAttribute(`voffset`, r), n
    }
}), H({
    type: `internal`,
    names: [`\\relax`],
    props: {
        numArgs: 0,
        allowedInText: !0,
        allowedInArgument: !0
    },
    handler(e) {
        var {
            parser: t
        } = e;
        return {
            type: `internal`,
            mode: t.mode
        }
    }
}), H({
    type: `rule`,
    names: [`\\rule`],
    props: {
        numArgs: 2,
        numOptionalArgs: 1,
        allowedInText: !0,
        allowedInMath: !0,
        argTypes: [`size`, `size`, `size`]
    },
    handler(e, t, n) {
        var {
            parser: r
        } = e, i = n[0], a = K(t[0], `size`), o = K(t[1], `size`);
        return {
            type: `rule`,
            mode: r.mode,
            shift: i && K(i, `size`).value,
            width: a.value,
            height: o.value
        }
    },
    htmlBuilder(e, t) {
        var n = V.makeSpan([`mord`, `rule`], [], t),
            r = O(e.width, t),
            i = O(e.height, t),
            a = e.shift ? O(e.shift, t) : 0;
        return n.style.borderRightWidth = k(r), n.style.borderTopWidth = k(i), n.style.bottom = k(a), n.width = r, n.height = i + a, n.depth = -a, n.maxFontSize = i * 1.125 * t.sizeMultiplier, n
    },
    mathmlBuilder(e, t) {
        var n = O(e.width, t),
            r = O(e.height, t),
            i = e.shift ? O(e.shift, t) : 0,
            a = t.color && t.getColor() || `black`,
            o = new G.MathNode(`mspace`);
        o.setAttribute(`mathbackground`, a), o.setAttribute(`width`, k(n)), o.setAttribute(`height`, k(r));
        var s = new G.MathNode(`mpadded`, [o]);
        return i >= 0 ? s.setAttribute(`height`, k(i)) : (s.setAttribute(`height`, k(i)), s.setAttribute(`depth`, k(-i))), s.setAttribute(`voffset`, k(i)), s
    }
});

function Di(e, t, n) {
    for (var r = bn(e, t, !1), i = t.sizeMultiplier / n.sizeMultiplier, a = 0; a < r.length; a++) {
        var o = r[a].classes.indexOf(`sizing`);
        o < 0 ? Array.prototype.push.apply(r[a].classes, t.sizingClasses(n)) : r[a].classes[o + 1] === `reset-size` + t.size && (r[a].classes[o + 1] = `reset-size` + n.size), r[a].height *= i, r[a].depth *= i
    }
    return V.makeFragment(r)
}
var Oi = [`\\tiny`, `\\sixptsize`, `\\scriptsize`, `\\footnotesize`, `\\small`, `\\normalsize`, `\\large`, `\\Large`, `\\LARGE`, `\\huge`, `\\Huge`];
H({
    type: `sizing`,
    names: Oi,
    props: {
        numArgs: 0,
        allowedInText: !0
    },
    handler: (e, t) => {
        var {
            breakOnTokenText: n,
            funcName: r,
            parser: i
        } = e, a = i.parseExpression(!1, n);
        return {
            type: `sizing`,
            mode: i.mode,
            size: Oi.indexOf(r) + 1,
            body: a
        }
    },
    htmlBuilder: (e, t) => {
        var n = t.havingSize(e.size);
        return Di(e.body, n, t)
    },
    mathmlBuilder: (e, t) => {
        var n = t.havingSize(e.size),
            r = Fn(e.body, n),
            i = new G.MathNode(`mstyle`, r);
        return i.setAttribute(`mathsize`, k(n.sizeMultiplier)), i
    }
}), H({
    type: `smash`,
    names: [`\\smash`],
    props: {
        numArgs: 1,
        numOptionalArgs: 1,
        allowedInText: !0
    },
    handler: (e, t, n) => {
        var {
            parser: r
        } = e, i = !1, a = !1, o = n[0] && K(n[0], `ordgroup`);
        if (o)
            for (var s = ``, c = 0; c < o.body.length; ++c)
                if (s = o.body[c].text, s === `t`) i = !0;
                else if (s === `b`) a = !0;
        else {
            i = !1, a = !1;
            break
        } else i = !0, a = !0;
        var l = t[0];
        return {
            type: `smash`,
            mode: r.mode,
            body: l,
            smashHeight: i,
            smashDepth: a
        }
    },
    htmlBuilder: (e, t) => {
        var n = V.makeSpan([], [W(e.body, t)]);
        if (!e.smashHeight && !e.smashDepth) return n;
        if (e.smashHeight && (n.height = 0, n.children))
            for (var r = 0; r < n.children.length; r++) n.children[r].height = 0;
        if (e.smashDepth && (n.depth = 0, n.children))
            for (var i = 0; i < n.children.length; i++) n.children[i].depth = 0;
        var a = V.makeVList({
            positionType: `firstBaseline`,
            children: [{
                type: `elem`,
                elem: n
            }]
        }, t);
        return V.makeSpan([`mord`], [a], t)
    },
    mathmlBuilder: (e, t) => {
        var n = new G.MathNode(`mpadded`, [Ln(e.body, t)]);
        return e.smashHeight && n.setAttribute(`height`, `0px`), e.smashDepth && n.setAttribute(`depth`, `0px`), n
    }
}), H({
    type: `sqrt`,
    names: [`\\sqrt`],
    props: {
        numArgs: 1,
        numOptionalArgs: 1
    },
    handler(e, t, n) {
        var {
            parser: r
        } = e, i = n[0], a = t[0];
        return {
            type: `sqrt`,
            mode: r.mode,
            body: a,
            index: i
        }
    },
    htmlBuilder(e, t) {
        var n = W(e.body, t.havingCrampedStyle());
        n.height === 0 && (n.height = t.fontMetrics().xHeight), n = V.wrapFragment(n, t);
        var r = t.fontMetrics().defaultRuleThickness,
            i = r;
        t.style.id < D.TEXT.id && (i = t.fontMetrics().xHeight);
        var a = r + i / 4,
            o = n.height + n.depth + a + r,
            {
                span: s,
                ruleWidth: c,
                advanceWidth: l
            } = Wr.sqrtImage(o, t),
            u = s.height - c;
        u > n.height + n.depth + a && (a = (a + u - n.height - n.depth) / 2);
        var d = s.height - n.height - a - c;
        n.style.paddingLeft = k(l);
        var f = V.makeVList({
            positionType: `firstBaseline`,
            children: [{
                type: `elem`,
                elem: n,
                wrapperClasses: [`svg-align`]
            }, {
                type: `kern`,
                size: -(n.height + d)
            }, {
                type: `elem`,
                elem: s
            }, {
                type: `kern`,
                size: c
            }]
        }, t);
        if (e.index) {
            var p = t.havingStyle(D.SCRIPTSCRIPT),
                m = W(e.index, p, t),
                h = .6 * (f.height - f.depth),
                g = V.makeVList({
                    positionType: `shift`,
                    positionData: -h,
                    children: [{
                        type: `elem`,
                        elem: m
                    }]
                }, t),
                _ = V.makeSpan([`root`], [g]);
            return V.makeSpan([`mord`, `sqrt`], [_, f], t)
        } else return V.makeSpan([`mord`, `sqrt`], [f], t)
    },
    mathmlBuilder(e, t) {
        var {
            body: n,
            index: r
        } = e;
        return r ? new G.MathNode(`mroot`, [Ln(n, t), Ln(r, t)]) : new G.MathNode(`msqrt`, [Ln(n, t)])
    }
});
var ki = {
    display: D.DISPLAY,
    text: D.TEXT,
    script: D.SCRIPT,
    scriptscript: D.SCRIPTSCRIPT
};
H({
    type: `styling`,
    names: [`\\displaystyle`, `\\textstyle`, `\\scriptstyle`, `\\scriptscriptstyle`],
    props: {
        numArgs: 0,
        allowedInText: !0,
        primitive: !0
    },
    handler(e, t) {
        var {
            breakOnTokenText: n,
            funcName: r,
            parser: i
        } = e, a = i.parseExpression(!0, n), o = r.slice(1, r.length - 5);
        return {
            type: `styling`,
            mode: i.mode,
            style: o,
            body: a
        }
    },
    htmlBuilder(e, t) {
        var n = ki[e.style],
            r = t.havingStyle(n).withFont(``);
        return Di(e.body, r, t)
    },
    mathmlBuilder(e, t) {
        var n = ki[e.style],
            r = t.havingStyle(n),
            i = Fn(e.body, r),
            a = new G.MathNode(`mstyle`, i),
            o = {
                display: [`0`, `true`],
                text: [`0`, `false`],
                script: [`1`, `false`],
                scriptscript: [`2`, `false`]
            } [e.style];
        return a.setAttribute(`scriptlevel`, o[0]), a.setAttribute(`displaystyle`, o[1]), a
    }
});
var Ai = function(e, t) {
    var n = e.base;
    return n ? n.type === `op` ? n.limits && (t.style.size === D.DISPLAY.size || n.alwaysHandleSupSub) ? Ci : null : n.type === `operatorname` ? n.alwaysHandleSupSub && (t.style.size === D.DISPLAY.size || n.limits) ? Ei : null : n.type === `accent` ? w.isCharacterBox(n.base) ? Xn : null : n.type === `horizBrace` && !e.sub === n.isOver ? vi : null : null
};
pn({
    type: `supsub`,
    htmlBuilder(e, t) {
        var n = Ai(e, t);
        if (n) return n(e, t);
        var {
            base: r,
            sup: i,
            sub: a
        } = e, o = W(r, t), s, c, l = t.fontMetrics(), u = 0, d = 0, f = r && w.isCharacterBox(r);
        if (i) {
            var p = t.havingStyle(t.style.sup());
            s = W(i, p, t), f || (u = o.height - p.fontMetrics().supDrop * p.sizeMultiplier / t.sizeMultiplier)
        }
        if (a) {
            var m = t.havingStyle(t.style.sub());
            c = W(a, m, t), f || (d = o.depth + m.fontMetrics().subDrop * m.sizeMultiplier / t.sizeMultiplier)
        }
        var h = t.style === D.DISPLAY ? l.sup1 : t.style.cramped ? l.sup3 : l.sup2,
            g = t.sizeMultiplier,
            _ = k(.5 / l.ptPerEm / g),
            v = null;
        if (c) {
            var y = e.base && e.base.type === `op` && e.base.name && (e.base.name === `\\oiint` || e.base.name === `\\oiiint`);
            (o instanceof rt || y) && (v = k(-o.italic))
        }
        var b;
        if (s && c) {
            u = Math.max(u, h, s.depth + .25 * l.xHeight), d = Math.max(d, l.sub2);
            var x = 4 * l.defaultRuleThickness;
            if (u - s.depth - (c.height - d) < x) {
                d = x - (u - s.depth) + c.height;
                var S = .8 * l.xHeight - (u - s.depth);
                S > 0 && (u += S, d -= S)
            }
            var C = [{
                type: `elem`,
                elem: c,
                shift: d,
                marginRight: _,
                marginLeft: v
            }, {
                type: `elem`,
                elem: s,
                shift: -u,
                marginRight: _
            }];
            b = V.makeVList({
                positionType: `individualShift`,
                children: C
            }, t)
        } else if (c) {
            d = Math.max(d, l.sub1, c.height - .8 * l.xHeight);
            var ee = [{
                type: `elem`,
                elem: c,
                marginLeft: v,
                marginRight: _
            }];
            b = V.makeVList({
                positionType: `shift`,
                positionData: d,
                children: ee
            }, t)
        } else if (s) u = Math.max(u, h, s.depth + .25 * l.xHeight), b = V.makeVList({
            positionType: `shift`,
            positionData: -u,
            children: [{
                type: `elem`,
                elem: s,
                marginRight: _
            }]
        }, t);
        else throw Error(`supsub must have either sup or sub.`);
        var te = wn(o, `right`) || `mord`;
        return V.makeSpan([te], [o, V.makeSpan([`msupsub`], [b])], t)
    },
    mathmlBuilder(e, t) {
        var n = !1,
            r, i;
        e.base && e.base.type === `horizBrace` && (i = !!e.sup, i === e.base.isOver && (n = !0, r = e.base.isOver)), e.base && (e.base.type === `op` || e.base.type === `operatorname`) && (e.base.parentIsSupSub = !0);
        var a = [Ln(e.base, t)];
        e.sub && a.push(Ln(e.sub, t)), e.sup && a.push(Ln(e.sup, t));
        var o;
        if (n) o = r ? `mover` : `munder`;
        else if (!e.sub) {
            var s = e.base;
            o = s && s.type === `op` && s.limits && (t.style === D.DISPLAY || s.alwaysHandleSupSub) || s && s.type === `operatorname` && s.alwaysHandleSupSub && (s.limits || t.style === D.DISPLAY) ? `mover` : `msup`
        } else if (e.sup) {
            var c = e.base;
            o = c && c.type === `op` && c.limits && t.style === D.DISPLAY || c && c.type === `operatorname` && c.alwaysHandleSupSub && (t.style === D.DISPLAY || c.limits) ? `munderover` : `msubsup`
        } else {
            var l = e.base;
            o = l && l.type === `op` && l.limits && (t.style === D.DISPLAY || l.alwaysHandleSupSub) || l && l.type === `operatorname` && l.alwaysHandleSupSub && (l.limits || t.style === D.DISPLAY) ? `munder` : `msub`
        }
        return new G.MathNode(o, a)
    }
}), pn({
    type: `atom`,
    htmlBuilder(e, t) {
        return V.mathsym(e.text, e.mode, t, [`m` + e.family])
    },
    mathmlBuilder(e, t) {
        var n = new G.MathNode(`mo`, [jn(e.text, e.mode)]);
        if (e.family === `bin`) {
            var r = Nn(e, t);
            r === `bold-italic` && n.setAttribute(`mathvariant`, r)
        } else e.family === `punct` ? n.setAttribute(`separator`, `true`) : (e.family === `open` || e.family === `close`) && n.setAttribute(`stretchy`, `false`);
        return n
    }
});
var ji = {
    mi: `italic`,
    mn: `normal`,
    mtext: `normal`
};
pn({
    type: `mathord`,
    htmlBuilder(e, t) {
        return V.makeOrd(e, t, `mathord`)
    },
    mathmlBuilder(e, t) {
        var n = new G.MathNode(`mi`, [jn(e.text, e.mode, t)]),
            r = Nn(e, t) || `italic`;
        return r !== ji[n.type] && n.setAttribute(`mathvariant`, r), n
    }
}), pn({
    type: `textord`,
    htmlBuilder(e, t) {
        return V.makeOrd(e, t, `textord`)
    },
    mathmlBuilder(e, t) {
        var n = jn(e.text, e.mode, t),
            r = Nn(e, t) || `normal`,
            i = e.mode === `text` ? new G.MathNode(`mtext`, [n]) : /[0-9]/.test(e.text) ? new G.MathNode(`mn`, [n]) : e.text === `\\prime` ? new G.MathNode(`mo`, [n]) : new G.MathNode(`mi`, [n]);
        return r !== ji[i.type] && i.setAttribute(`mathvariant`, r), i
    }
});
var Mi = {
        "\\nobreak": `nobreak`,
        "\\allowbreak": `allowbreak`
    },
    Ni = {
        " ": {},
        "\\ ": {},
        "~": {
            className: `nobreak`
        },
        "\\space": {},
        "\\nobreakspace": {
            className: `nobreak`
        }
    };
pn({
    type: `spacing`,
    htmlBuilder(e, t) {
        if (Ni.hasOwnProperty(e.text)) {
            var n = Ni[e.text].className || ``;
            if (e.mode === `text`) {
                var r = V.makeOrd(e, t, `textord`);
                return r.classes.push(n), r
            } else return V.makeSpan([`mspace`, n], [V.mathsym(e.text, e.mode, t)], t)
        } else if (Mi.hasOwnProperty(e.text)) return V.makeSpan([`mspace`, Mi[e.text]], [], t);
        else throw new p(`Unknown type of space "` + e.text + `"`)
    },
    mathmlBuilder(e, t) {
        var n;
        if (Ni.hasOwnProperty(e.text)) n = new G.MathNode(`mtext`, [new G.TextNode(`\xA0`)]);
        else if (Mi.hasOwnProperty(e.text)) return new G.MathNode(`mspace`);
        else throw new p(`Unknown type of space "` + e.text + `"`);
        return n
    }
});
var Pi = () => {
    var e = new G.MathNode(`mtd`, []);
    return e.setAttribute(`width`, `50%`), e
};
pn({
    type: `tag`,
    mathmlBuilder(e, t) {
        var n = new G.MathNode(`mtable`, [new G.MathNode(`mtr`, [Pi(), new G.MathNode(`mtd`, [In(e.body, t)]), Pi(), new G.MathNode(`mtd`, [In(e.tag, t)])])]);
        return n.setAttribute(`width`, `100%`), n
    }
});
var Fi = {
        "\\text": void 0,
        "\\textrm": `textrm`,
        "\\textsf": `textsf`,
        "\\texttt": `texttt`,
        "\\textnormal": `textrm`
    },
    Ii = {
        "\\textbf": `textbf`,
        "\\textmd": `textmd`
    },
    Li = {
        "\\textit": `textit`,
        "\\textup": `textup`
    },
    Ri = (e, t) => {
        var n = e.font;
        return n ? Fi[n] ? t.withTextFontFamily(Fi[n]) : Ii[n] ? t.withTextFontWeight(Ii[n]) : n === `\\emph` ? t.fontShape === `textit` ? t.withTextFontShape(`textup`) : t.withTextFontShape(`textit`) : t.withTextFontShape(Li[n]) : t
    };
H({
    type: `text`,
    names: [`\\text`, `\\textrm`, `\\textsf`, `\\texttt`, `\\textnormal`, `\\textbf`, `\\textmd`, `\\textit`, `\\textup`, `\\emph`],
    props: {
        numArgs: 1,
        argTypes: [`text`],
        allowedInArgument: !0,
        allowedInText: !0
    },
    handler(e, t) {
        var {
            parser: n,
            funcName: r
        } = e, i = t[0];
        return {
            type: `text`,
            mode: n.mode,
            body: U(i),
            font: r
        }
    },
    htmlBuilder(e, t) {
        var n = Ri(e, t),
            r = bn(e.body, n, !0);
        return V.makeSpan([`mord`, `text`], r, n)
    },
    mathmlBuilder(e, t) {
        var n = Ri(e, t);
        return In(e.body, n)
    }
}), H({
    type: `underline`,
    names: [`\\underline`],
    props: {
        numArgs: 1,
        allowedInText: !0
    },
    handler(e, t) {
        var {
            parser: n
        } = e;
        return {
            type: `underline`,
            mode: n.mode,
            body: t[0]
        }
    },
    htmlBuilder(e, t) {
        var n = W(e.body, t),
            r = V.makeLineSpan(`underline-line`, t),
            i = t.fontMetrics().defaultRuleThickness,
            a = V.makeVList({
                positionType: `top`,
                positionData: n.height,
                children: [{
                    type: `kern`,
                    size: i
                }, {
                    type: `elem`,
                    elem: r
                }, {
                    type: `kern`,
                    size: 3 * i
                }, {
                    type: `elem`,
                    elem: n
                }]
            }, t);
        return V.makeSpan([`mord`, `underline`], [a], t)
    },
    mathmlBuilder(e, t) {
        var n = new G.MathNode(`mo`, [new G.TextNode(`‾`)]);
        n.setAttribute(`stretchy`, `true`);
        var r = new G.MathNode(`munder`, [Ln(e.body, t), n]);
        return r.setAttribute(`accentunder`, `true`), r
    }
}), H({
    type: `vcenter`,
    names: [`\\vcenter`],
    props: {
        numArgs: 1,
        argTypes: [`original`],
        allowedInText: !1
    },
    handler(e, t) {
        var {
            parser: n
        } = e;
        return {
            type: `vcenter`,
            mode: n.mode,
            body: t[0]
        }
    },
    htmlBuilder(e, t) {
        var n = W(e.body, t),
            r = t.fontMetrics().axisHeight,
            i = .5 * (n.height - r - (n.depth + r));
        return V.makeVList({
            positionType: `shift`,
            positionData: i,
            children: [{
                type: `elem`,
                elem: n
            }]
        }, t)
    },
    mathmlBuilder(e, t) {
        return new G.MathNode(`mpadded`, [Ln(e.body, t)], [`vcenter`])
    }
}), H({
    type: `verb`,
    names: [`\\verb`],
    props: {
        numArgs: 0,
        allowedInText: !0
    },
    handler(e, t, n) {
        throw new p(`\\verb ended by end of line instead of matching delimiter`)
    },
    htmlBuilder(e, t) {
        for (var n = zi(e), r = [], i = t.havingStyle(t.style.text()), a = 0; a < n.length; a++) {
            var o = n[a];
            o === `~` && (o = `\\textasciitilde`), r.push(V.makeSymbol(o, `Typewriter-Regular`, e.mode, i, [`mord`, `texttt`]))
        }
        return V.makeSpan([`mord`, `text`].concat(i.sizingClasses(t)), V.tryCombineChars(r), i)
    },
    mathmlBuilder(e, t) {
        var n = new G.TextNode(zi(e)),
            r = new G.MathNode(`mtext`, [n]);
        return r.setAttribute(`mathvariant`, `monospace`), r
    }
});
var zi = e => e.body.replace(/ /g, e.star ? `␣` : `\xA0`),
    Bi = un,
    Vi = `[ \r
	]`,
    Hi = `\\\\[a-zA-Z@]+`,
    Ui = `\\\\[^\ud800-\udfff]`,
    Wi = `(` + Hi + `)` + Vi + `*`,
    Gi = `\\\\(
|[ \r	]+
?)[ \r	]*`,
    Ki = `[̀-ͯ]`,
    qi = RegExp(Ki + `+$`),
    Ji = `(` + Vi + `+)|` + (Gi + `|`) + `([!-\\[\\]-‧‪-퟿豈-￿]` + (Ki + `*`) + `|[\ud800-\udbff][\udc00-\udfff]` + (Ki + `*`) + `|\\\\verb\\*([^]).*?\\4|\\\\verb([^*a-zA-Z]).*?\\5` + (`|` + Wi) + (`|` + Ui + `)`),
    Yi = class {
        constructor(e, t) {
            this.input = void 0, this.settings = void 0, this.tokenRegex = void 0, this.catcodes = void 0, this.input = e, this.settings = t, this.tokenRegex = new RegExp(Ji, `g`), this.catcodes = {
                "%": 14,
                "~": 13
            }
        }
        setCatcode(e, t) {
            this.catcodes[e] = t
        }
        lex() {
            var e = this.input,
                t = this.tokenRegex.lastIndex;
            if (t === e.length) return new f(`EOF`, new d(this, t, t));
            var n = this.tokenRegex.exec(e);
            if (n === null || n.index !== t) throw new p(`Unexpected character: '` + e[t] + `'`, new f(e[t], new d(this, t, t + 1)));
            var r = n[6] || n[3] || (n[2] ? `\\ ` : ` `);
            if (this.catcodes[r] === 14) {
                var i = e.indexOf(`
`, this.tokenRegex.lastIndex);
                return i === -1 ? (this.tokenRegex.lastIndex = e.length, this.settings.reportNonstrict(`commentAtEnd`, `% comment has no terminating newline; LaTeX would fail because of commenting the end of math mode (e.g. $)`)) : this.tokenRegex.lastIndex = i + 1, this.lex()
            }
            return new f(r, new d(this, t, this.tokenRegex.lastIndex))
        }
    },
    Xi = class {
        constructor(e, t) {
            e === void 0 && (e = {}), t === void 0 && (t = {}), this.current = void 0, this.builtins = void 0, this.undefStack = void 0, this.current = t, this.builtins = e, this.undefStack = []
        }
        beginGroup() {
            this.undefStack.push({})
        }
        endGroup() {
            if (this.undefStack.length === 0) throw new p(`Unbalanced namespace destruction: attempt to pop global namespace; please report this as a bug`);
            var e = this.undefStack.pop();
            for (var t in e) e.hasOwnProperty(t) && (e[t] == null ? delete this.current[t] : this.current[t] = e[t])
        }
        endGroups() {
            for (; this.undefStack.length > 0;) this.endGroup()
        }
        has(e) {
            return this.current.hasOwnProperty(e) || this.builtins.hasOwnProperty(e)
        }
        get(e) {
            return this.current.hasOwnProperty(e) ? this.current[e] : this.builtins[e]
        }
        set(e, t, n) {
            if (n === void 0 && (n = !1), n) {
                for (var r = 0; r < this.undefStack.length; r++) delete this.undefStack[r][e];
                this.undefStack.length > 0 && (this.undefStack[this.undefStack.length - 1][e] = t)
            } else {
                var i = this.undefStack[this.undefStack.length - 1];
                i && !i.hasOwnProperty(e) && (i[e] = this.current[e])
            }
            t == null ? delete this.current[e] : this.current[e] = t
        }
    },
    Zi = $r;
q(`\\noexpand`, function(e) {
    var t = e.popToken();
    return e.isExpandable(t.text) && (t.noexpand = !0, t.treatAsRelax = !0), {
        tokens: [t],
        numArgs: 0
    }
}), q(`\\expandafter`, function(e) {
    var t = e.popToken();
    return e.expandOnce(!0), {
        tokens: [t],
        numArgs: 0
    }
}), q(`\\@firstoftwo`, function(e) {
    return {
        tokens: e.consumeArgs(2)[0],
        numArgs: 0
    }
}), q(`\\@secondoftwo`, function(e) {
    return {
        tokens: e.consumeArgs(2)[1],
        numArgs: 0
    }
}), q(`\\@ifnextchar`, function(e) {
    var t = e.consumeArgs(3);
    e.consumeSpaces();
    var n = e.future();
    return t[0].length === 1 && t[0][0].text === n.text ? {
        tokens: t[1],
        numArgs: 0
    } : {
        tokens: t[2],
        numArgs: 0
    }
}), q(`\\@ifstar`, `\\@ifnextchar *{\\@firstoftwo{#1}}`), q(`\\TextOrMath`, function(e) {
    var t = e.consumeArgs(2);
    return e.mode === `text` ? {
        tokens: t[0],
        numArgs: 0
    } : {
        tokens: t[1],
        numArgs: 0
    }
});
var Qi = {
    0: 0,
    1: 1,
    2: 2,
    3: 3,
    4: 4,
    5: 5,
    6: 6,
    7: 7,
    8: 8,
    9: 9,
    a: 10,
    A: 10,
    b: 11,
    B: 11,
    c: 12,
    C: 12,
    d: 13,
    D: 13,
    e: 14,
    E: 14,
    f: 15,
    F: 15
};
q(`\\char`, function(e) {
    var t = e.popToken(),
        n, r = ``;
    if (t.text === `'`) n = 8, t = e.popToken();
    else if (t.text === `"`) n = 16, t = e.popToken();
    else if (t.text === "`")
        if (t = e.popToken(), t.text[0] === `\\`) r = t.text.charCodeAt(1);
        else if (t.text === `EOF`) throw new p("\\char` missing argument");
    else r = t.text.charCodeAt(0);
    else n = 10;
    if (n) {
        if (r = Qi[t.text], r == null || r >= n) throw new p(`Invalid base-` + n + ` digit ` + t.text);
        for (var i;
            (i = Qi[e.future().text]) != null && i < n;) r *= n, r += i, e.popToken()
    }
    return `\\@char{` + r + `}`
});
var $i = (e, t, n, r) => {
    var i = e.consumeArg().tokens;
    if (i.length !== 1) throw new p(`\\newcommand's first argument must be a macro name`);
    var a = i[0].text,
        o = e.isDefined(a);
    if (o && !t) throw new p(`\\newcommand{` + a + `} attempting to redefine ` + (a + `; use \\renewcommand`));
    if (!o && !n) throw new p(`\\renewcommand{` + a + `} when command ` + a + ` does not yet exist; use \\newcommand`);
    var s = 0;
    if (i = e.consumeArg().tokens, i.length === 1 && i[0].text === `[`) {
        for (var c = ``, l = e.expandNextToken(); l.text !== `]` && l.text !== `EOF`;) c += l.text, l = e.expandNextToken();
        if (!c.match(/^\s*[0-9]+\s*$/)) throw new p(`Invalid number of arguments: ` + c);
        s = parseInt(c), i = e.consumeArg().tokens
    }
    return o && r || e.macros.set(a, {
        tokens: i,
        numArgs: s
    }), ``
};
q(`\\newcommand`, e => $i(e, !1, !0, !1)), q(`\\renewcommand`, e => $i(e, !0, !1, !1)), q(`\\providecommand`, e => $i(e, !0, !0, !0)), q(`\\message`, e => {
    var t = e.consumeArgs(1)[0];
    return console.log(t.reverse().map(e => e.text).join(``)), ``
}), q(`\\errmessage`, e => {
    var t = e.consumeArgs(1)[0];
    return console.error(t.reverse().map(e => e.text).join(``)), ``
}), q(`\\show`, e => {
    var t = e.popToken(),
        n = t.text;
    return console.log(t, e.macros.get(n), Bi[n], dt.math[n], dt.text[n]), ``
}), q(`\\bgroup`, `{`), q(`\\egroup`, `}`), q(`~`, `\\nobreakspace`), q(`\\lq`, "`"), q(`\\rq`, `'`), q(`\\aa`, `\\r a`), q(`\\AA`, `\\r A`), q(`\\textcopyright`, "\\html@mathml{\\textcircled{c}}{\\char`©}"), q(`\\copyright`, `\\TextOrMath{\\textcopyright}{\\text{\\textcopyright}}`), q(`\\textregistered`, "\\html@mathml{\\textcircled{\\scriptsize R}}{\\char`®}"), q(`ℬ`, `\\mathscr{B}`), q(`ℰ`, `\\mathscr{E}`), q(`ℱ`, `\\mathscr{F}`), q(`ℋ`, `\\mathscr{H}`), q(`ℐ`, `\\mathscr{I}`), q(`ℒ`, `\\mathscr{L}`), q(`ℳ`, `\\mathscr{M}`), q(`ℛ`, `\\mathscr{R}`), q(`ℭ`, `\\mathfrak{C}`), q(`ℌ`, `\\mathfrak{H}`), q(`ℨ`, `\\mathfrak{Z}`), q(`\\Bbbk`, `\\Bbb{k}`), q(`·`, `\\cdotp`), q(`\\llap`, `\\mathllap{\\textrm{#1}}`), q(`\\rlap`, `\\mathrlap{\\textrm{#1}}`), q(`\\clap`, `\\mathclap{\\textrm{#1}}`), q(`\\mathstrut`, `\\vphantom{(}`), q(`\\underbar`, `\\underline{\\text{#1}}`), q(`\\not`, `\\html@mathml{\\mathrel{\\mathrlap\\@not}}{\\char"338}`), q(`\\neq`, "\\html@mathml{\\mathrel{\\not=}}{\\mathrel{\\char`≠}}"), q(`\\ne`, `\\neq`), q(`≠`, `\\neq`), q(`\\notin`, "\\html@mathml{\\mathrel{{\\in}\\mathllap{/\\mskip1mu}}}{\\mathrel{\\char`∉}}"), q(`∉`, `\\notin`), q(`≘`, "\\html@mathml{\\mathrel{=\\kern{-1em}\\raisebox{0.4em}{$\\scriptsize\\frown$}}}{\\mathrel{\\char`≘}}"), q(`≙`, "\\html@mathml{\\stackrel{\\tiny\\wedge}{=}}{\\mathrel{\\char`≘}}"), q(`≚`, "\\html@mathml{\\stackrel{\\tiny\\vee}{=}}{\\mathrel{\\char`≚}}"), q(`≛`, "\\html@mathml{\\stackrel{\\scriptsize\\star}{=}}{\\mathrel{\\char`≛}}"), q(`≝`, "\\html@mathml{\\stackrel{\\tiny\\mathrm{def}}{=}}{\\mathrel{\\char`≝}}"), q(`≞`, "\\html@mathml{\\stackrel{\\tiny\\mathrm{m}}{=}}{\\mathrel{\\char`≞}}"), q(`≟`, "\\html@mathml{\\stackrel{\\tiny?}{=}}{\\mathrel{\\char`≟}}"), q(`⟂`, `\\perp`), q(`‼`, `\\mathclose{!\\mkern-0.8mu!}`), q(`∌`, `\\notni`), q(`⌜`, `\\ulcorner`), q(`⌝`, `\\urcorner`), q(`⌞`, `\\llcorner`), q(`⌟`, `\\lrcorner`), q(`©`, `\\copyright`), q(`®`, `\\textregistered`), q(`️`, `\\textregistered`), q(`\\ulcorner`, `\\html@mathml{\\@ulcorner}{\\mathop{\\char"231c}}`), q(`\\urcorner`, `\\html@mathml{\\@urcorner}{\\mathop{\\char"231d}}`), q(`\\llcorner`, `\\html@mathml{\\@llcorner}{\\mathop{\\char"231e}}`), q(`\\lrcorner`, `\\html@mathml{\\@lrcorner}{\\mathop{\\char"231f}}`), q(`\\vdots`, `{\\varvdots\\rule{0pt}{15pt}}`), q(`⋮`, `\\vdots`), q(`\\varGamma`, `\\mathit{\\Gamma}`), q(`\\varDelta`, `\\mathit{\\Delta}`), q(`\\varTheta`, `\\mathit{\\Theta}`), q(`\\varLambda`, `\\mathit{\\Lambda}`), q(`\\varXi`, `\\mathit{\\Xi}`), q(`\\varPi`, `\\mathit{\\Pi}`), q(`\\varSigma`, `\\mathit{\\Sigma}`), q(`\\varUpsilon`, `\\mathit{\\Upsilon}`), q(`\\varPhi`, `\\mathit{\\Phi}`), q(`\\varPsi`, `\\mathit{\\Psi}`), q(`\\varOmega`, `\\mathit{\\Omega}`), q(`\\substack`, `\\begin{subarray}{c}#1\\end{subarray}`), q(`\\colon`, `\\nobreak\\mskip2mu\\mathpunct{}\\mathchoice{\\mkern-3mu}{\\mkern-3mu}{}{}{:}\\mskip6mu\\relax`), q(`\\boxed`, `\\fbox{$\\displaystyle{#1}$}`), q(`\\iff`, `\\DOTSB\\;\\Longleftrightarrow\\;`), q(`\\implies`, `\\DOTSB\\;\\Longrightarrow\\;`), q(`\\impliedby`, `\\DOTSB\\;\\Longleftarrow\\;`), q(`\\dddot`, `{\\overset{\\raisebox{-0.1ex}{\\normalsize ...}}{#1}}`), q(`\\ddddot`, `{\\overset{\\raisebox{-0.1ex}{\\normalsize ....}}{#1}}`);
var ea = {
    ",": `\\dotsc`,
    "\\not": `\\dotsb`,
    "+": `\\dotsb`,
    "=": `\\dotsb`,
    "<": `\\dotsb`,
    ">": `\\dotsb`,
    "-": `\\dotsb`,
    "*": `\\dotsb`,
    ":": `\\dotsb`,
    "\\DOTSB": `\\dotsb`,
    "\\coprod": `\\dotsb`,
    "\\bigvee": `\\dotsb`,
    "\\bigwedge": `\\dotsb`,
    "\\biguplus": `\\dotsb`,
    "\\bigcap": `\\dotsb`,
    "\\bigcup": `\\dotsb`,
    "\\prod": `\\dotsb`,
    "\\sum": `\\dotsb`,
    "\\bigotimes": `\\dotsb`,
    "\\bigoplus": `\\dotsb`,
    "\\bigodot": `\\dotsb`,
    "\\bigsqcup": `\\dotsb`,
    "\\And": `\\dotsb`,
    "\\longrightarrow": `\\dotsb`,
    "\\Longrightarrow": `\\dotsb`,
    "\\longleftarrow": `\\dotsb`,
    "\\Longleftarrow": `\\dotsb`,
    "\\longleftrightarrow": `\\dotsb`,
    "\\Longleftrightarrow": `\\dotsb`,
    "\\mapsto": `\\dotsb`,
    "\\longmapsto": `\\dotsb`,
    "\\hookrightarrow": `\\dotsb`,
    "\\doteq": `\\dotsb`,
    "\\mathbin": `\\dotsb`,
    "\\mathrel": `\\dotsb`,
    "\\relbar": `\\dotsb`,
    "\\Relbar": `\\dotsb`,
    "\\xrightarrow": `\\dotsb`,
    "\\xleftarrow": `\\dotsb`,
    "\\DOTSI": `\\dotsi`,
    "\\int": `\\dotsi`,
    "\\oint": `\\dotsi`,
    "\\iint": `\\dotsi`,
    "\\iiint": `\\dotsi`,
    "\\iiiint": `\\dotsi`,
    "\\idotsint": `\\dotsi`,
    "\\DOTSX": `\\dotsx`
};
q(`\\dots`, function(e) {
    var t = `\\dotso`,
        n = e.expandAfterFuture().text;
    return n in ea ? t = ea[n] : (n.slice(0, 4) === `\\not` || n in dt.math && w.contains([`bin`, `rel`], dt.math[n].group)) && (t = `\\dotsb`), t
});
var ta = {
    ")": !0,
    "]": !0,
    "\\rbrack": !0,
    "\\}": !0,
    "\\rbrace": !0,
    "\\rangle": !0,
    "\\rceil": !0,
    "\\rfloor": !0,
    "\\rgroup": !0,
    "\\rmoustache": !0,
    "\\right": !0,
    "\\bigr": !0,
    "\\biggr": !0,
    "\\Bigr": !0,
    "\\Biggr": !0,
    $: !0,
    ";": !0,
    ".": !0,
    ",": !0
};
q(`\\dotso`, function(e) {
    return e.future().text in ta ? `\\ldots\\,` : `\\ldots`
}), q(`\\dotsc`, function(e) {
    var t = e.future().text;
    return t in ta && t !== `,` ? `\\ldots\\,` : `\\ldots`
}), q(`\\cdots`, function(e) {
    return e.future().text in ta ? `\\@cdots\\,` : `\\@cdots`
}), q(`\\dotsb`, `\\cdots`), q(`\\dotsm`, `\\cdots`), q(`\\dotsi`, `\\!\\cdots`), q(`\\dotsx`, `\\ldots\\,`), q(`\\DOTSI`, `\\relax`), q(`\\DOTSB`, `\\relax`), q(`\\DOTSX`, `\\relax`), q(`\\tmspace`, `\\TextOrMath{\\kern#1#3}{\\mskip#1#2}\\relax`), q(`\\,`, `\\tmspace+{3mu}{.1667em}`), q(`\\thinspace`, `\\,`), q(`\\>`, `\\mskip{4mu}`), q(`\\:`, `\\tmspace+{4mu}{.2222em}`), q(`\\medspace`, `\\:`), q(`\\;`, `\\tmspace+{5mu}{.2777em}`), q(`\\thickspace`, `\\;`), q(`\\!`, `\\tmspace-{3mu}{.1667em}`), q(`\\negthinspace`, `\\!`), q(`\\negmedspace`, `\\tmspace-{4mu}{.2222em}`), q(`\\negthickspace`, `\\tmspace-{5mu}{.277em}`), q(`\\enspace`, `\\kern.5em `), q(`\\enskip`, `\\hskip.5em\\relax`), q(`\\quad`, `\\hskip1em\\relax`), q(`\\qquad`, `\\hskip2em\\relax`), q(`\\tag`, `\\@ifstar\\tag@literal\\tag@paren`), q(`\\tag@paren`, `\\tag@literal{({#1})}`), q(`\\tag@literal`, e => {
    if (e.macros.get(`\\df@tag`)) throw new p(`Multiple \\tag`);
    return `\\gdef\\df@tag{\\text{#1}}`
}), q(`\\bmod`, `\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}\\mathbin{\\rm mod}\\mathchoice{\\mskip1mu}{\\mskip1mu}{\\mskip5mu}{\\mskip5mu}`), q(`\\pod`, `\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern8mu}{\\mkern8mu}{\\mkern8mu}(#1)`), q(`\\pmod`, `\\pod{{\\rm mod}\\mkern6mu#1}`), q(`\\mod`, `\\allowbreak\\mathchoice{\\mkern18mu}{\\mkern12mu}{\\mkern12mu}{\\mkern12mu}{\\rm mod}\\,\\,#1`), q(`\\newline`, `\\\\\\relax`), q(`\\TeX`, `\\textrm{\\html@mathml{T\\kern-.1667em\\raisebox{-.5ex}{E}\\kern-.125emX}{TeX}}`);
var na = k(Pe[`Main-Regular`][84][1] - .7 * Pe[`Main-Regular`][65][1]);
q(`\\LaTeX`, `\\textrm{\\html@mathml{` + (`L\\kern-.36em\\raisebox{` + na + `}{\\scriptstyle A}`) + `\\kern-.15em\\TeX}{LaTeX}}`), q(`\\KaTeX`, `\\textrm{\\html@mathml{` + (`K\\kern-.17em\\raisebox{` + na + `}{\\scriptstyle A}`) + `\\kern-.15em\\TeX}{KaTeX}}`), q(`\\hspace`, `\\@ifstar\\@hspacer\\@hspace`), q(`\\@hspace`, `\\hskip #1\\relax`), q(`\\@hspacer`, `\\rule{0pt}{0pt}\\hskip #1\\relax`), q(`\\ordinarycolon`, `:`), q(`\\vcentcolon`, `\\mathrel{\\mathop\\ordinarycolon}`), q(`\\dblcolon`, `\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-.9mu}\\vcentcolon}}{\\mathop{\\char"2237}}`), q(`\\coloneqq`, `\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2254}}`), q(`\\Coloneqq`, `\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}=}}{\\mathop{\\char"2237\\char"3d}}`), q(`\\coloneq`, `\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"3a\\char"2212}}`), q(`\\Coloneq`, `\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\mathrel{-}}}{\\mathop{\\char"2237\\char"2212}}`), q(`\\eqqcolon`, `\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2255}}`), q(`\\Eqqcolon`, `\\html@mathml{\\mathrel{=\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"3d\\char"2237}}`), q(`\\eqcolon`, `\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\vcentcolon}}{\\mathop{\\char"2239}}`), q(`\\Eqcolon`, `\\html@mathml{\\mathrel{\\mathrel{-}\\mathrel{\\mkern-1.2mu}\\dblcolon}}{\\mathop{\\char"2212\\char"2237}}`), q(`\\colonapprox`, `\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"3a\\char"2248}}`), q(`\\Colonapprox`, `\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\approx}}{\\mathop{\\char"2237\\char"2248}}`), q(`\\colonsim`, `\\html@mathml{\\mathrel{\\vcentcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"3a\\char"223c}}`), q(`\\Colonsim`, `\\html@mathml{\\mathrel{\\dblcolon\\mathrel{\\mkern-1.2mu}\\sim}}{\\mathop{\\char"2237\\char"223c}}`), q(`∷`, `\\dblcolon`), q(`∹`, `\\eqcolon`), q(`≔`, `\\coloneqq`), q(`≕`, `\\eqqcolon`), q(`⩴`, `\\Coloneqq`), q(`\\ratio`, `\\vcentcolon`), q(`\\coloncolon`, `\\dblcolon`), q(`\\colonequals`, `\\coloneqq`), q(`\\coloncolonequals`, `\\Coloneqq`), q(`\\equalscolon`, `\\eqqcolon`), q(`\\equalscoloncolon`, `\\Eqqcolon`), q(`\\colonminus`, `\\coloneq`), q(`\\coloncolonminus`, `\\Coloneq`), q(`\\minuscolon`, `\\eqcolon`), q(`\\minuscoloncolon`, `\\Eqcolon`), q(`\\coloncolonapprox`, `\\Colonapprox`), q(`\\coloncolonsim`, `\\Colonsim`), q(`\\simcolon`, `\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\vcentcolon}`), q(`\\simcoloncolon`, `\\mathrel{\\sim\\mathrel{\\mkern-1.2mu}\\dblcolon}`), q(`\\approxcolon`, `\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\vcentcolon}`), q(`\\approxcoloncolon`, `\\mathrel{\\approx\\mathrel{\\mkern-1.2mu}\\dblcolon}`), q(`\\notni`, "\\html@mathml{\\not\\ni}{\\mathrel{\\char`∌}}"), q(`\\limsup`, `\\DOTSB\\operatorname*{lim\\,sup}`), q(`\\liminf`, `\\DOTSB\\operatorname*{lim\\,inf}`), q(`\\injlim`, `\\DOTSB\\operatorname*{inj\\,lim}`), q(`\\projlim`, `\\DOTSB\\operatorname*{proj\\,lim}`), q(`\\varlimsup`, `\\DOTSB\\operatorname*{\\overline{lim}}`), q(`\\varliminf`, `\\DOTSB\\operatorname*{\\underline{lim}}`), q(`\\varinjlim`, `\\DOTSB\\operatorname*{\\underrightarrow{lim}}`), q(`\\varprojlim`, `\\DOTSB\\operatorname*{\\underleftarrow{lim}}`), q(`\\gvertneqq`, `\\html@mathml{\\@gvertneqq}{≩}`), q(`\\lvertneqq`, `\\html@mathml{\\@lvertneqq}{≨}`), q(`\\ngeqq`, `\\html@mathml{\\@ngeqq}{≱}`), q(`\\ngeqslant`, `\\html@mathml{\\@ngeqslant}{≱}`), q(`\\nleqq`, `\\html@mathml{\\@nleqq}{≰}`), q(`\\nleqslant`, `\\html@mathml{\\@nleqslant}{≰}`), q(`\\nshortmid`, `\\html@mathml{\\@nshortmid}{∤}`), q(`\\nshortparallel`, `\\html@mathml{\\@nshortparallel}{∦}`), q(`\\nsubseteqq`, `\\html@mathml{\\@nsubseteqq}{⊈}`), q(`\\nsupseteqq`, `\\html@mathml{\\@nsupseteqq}{⊉}`), q(`\\varsubsetneq`, `\\html@mathml{\\@varsubsetneq}{⊊}`), q(`\\varsubsetneqq`, `\\html@mathml{\\@varsubsetneqq}{⫋}`), q(`\\varsupsetneq`, `\\html@mathml{\\@varsupsetneq}{⊋}`), q(`\\varsupsetneqq`, `\\html@mathml{\\@varsupsetneqq}{⫌}`), q(`\\imath`, `\\html@mathml{\\@imath}{ı}`), q(`\\jmath`, `\\html@mathml{\\@jmath}{ȷ}`), q(`\\llbracket`, "\\html@mathml{\\mathopen{[\\mkern-3.2mu[}}{\\mathopen{\\char`⟦}}"), q(`\\rrbracket`, "\\html@mathml{\\mathclose{]\\mkern-3.2mu]}}{\\mathclose{\\char`⟧}}"), q(`⟦`, `\\llbracket`), q(`⟧`, `\\rrbracket`), q(`\\lBrace`, "\\html@mathml{\\mathopen{\\{\\mkern-3.2mu[}}{\\mathopen{\\char`⦃}}"), q(`\\rBrace`, "\\html@mathml{\\mathclose{]\\mkern-3.2mu\\}}}{\\mathclose{\\char`⦄}}"), q(`⦃`, `\\lBrace`), q(`⦄`, `\\rBrace`), q(`\\minuso`, "\\mathbin{\\html@mathml{{\\mathrlap{\\mathchoice{\\kern{0.145em}}{\\kern{0.145em}}{\\kern{0.1015em}}{\\kern{0.0725em}}\\circ}{-}}}{\\char`⦵}}"), q(`⦵`, `\\minuso`), q(`\\darr`, `\\downarrow`), q(`\\dArr`, `\\Downarrow`), q(`\\Darr`, `\\Downarrow`), q(`\\lang`, `\\langle`), q(`\\rang`, `\\rangle`), q(`\\uarr`, `\\uparrow`), q(`\\uArr`, `\\Uparrow`), q(`\\Uarr`, `\\Uparrow`), q(`\\N`, `\\mathbb{N}`), q(`\\R`, `\\mathbb{R}`), q(`\\Z`, `\\mathbb{Z}`), q(`\\alef`, `\\aleph`), q(`\\alefsym`, `\\aleph`), q(`\\Alpha`, `\\mathrm{A}`), q(`\\Beta`, `\\mathrm{B}`), q(`\\bull`, `\\bullet`), q(`\\Chi`, `\\mathrm{X}`), q(`\\clubs`, `\\clubsuit`), q(`\\cnums`, `\\mathbb{C}`), q(`\\Complex`, `\\mathbb{C}`), q(`\\Dagger`, `\\ddagger`), q(`\\diamonds`, `\\diamondsuit`), q(`\\empty`, `\\emptyset`), q(`\\Epsilon`, `\\mathrm{E}`), q(`\\Eta`, `\\mathrm{H}`), q(`\\exist`, `\\exists`), q(`\\harr`, `\\leftrightarrow`), q(`\\hArr`, `\\Leftrightarrow`), q(`\\Harr`, `\\Leftrightarrow`), q(`\\hearts`, `\\heartsuit`), q(`\\image`, `\\Im`), q(`\\infin`, `\\infty`), q(`\\Iota`, `\\mathrm{I}`), q(`\\isin`, `\\in`), q(`\\Kappa`, `\\mathrm{K}`), q(`\\larr`, `\\leftarrow`), q(`\\lArr`, `\\Leftarrow`), q(`\\Larr`, `\\Leftarrow`), q(`\\lrarr`, `\\leftrightarrow`), q(`\\lrArr`, `\\Leftrightarrow`), q(`\\Lrarr`, `\\Leftrightarrow`), q(`\\Mu`, `\\mathrm{M}`), q(`\\natnums`, `\\mathbb{N}`), q(`\\Nu`, `\\mathrm{N}`), q(`\\Omicron`, `\\mathrm{O}`), q(`\\plusmn`, `\\pm`), q(`\\rarr`, `\\rightarrow`), q(`\\rArr`, `\\Rightarrow`), q(`\\Rarr`, `\\Rightarrow`), q(`\\real`, `\\Re`), q(`\\reals`, `\\mathbb{R}`), q(`\\Reals`, `\\mathbb{R}`), q(`\\Rho`, `\\mathrm{P}`), q(`\\sdot`, `\\cdot`), q(`\\sect`, `\\S`), q(`\\spades`, `\\spadesuit`), q(`\\sub`, `\\subset`), q(`\\sube`, `\\subseteq`), q(`\\supe`, `\\supseteq`), q(`\\Tau`, `\\mathrm{T}`), q(`\\thetasym`, `\\vartheta`), q(`\\weierp`, `\\wp`), q(`\\Zeta`, `\\mathrm{Z}`), q(`\\argmin`, `\\DOTSB\\operatorname*{arg\\,min}`), q(`\\argmax`, `\\DOTSB\\operatorname*{arg\\,max}`), q(`\\plim`, `\\DOTSB\\mathop{\\operatorname{plim}}\\limits`), q(`\\bra`, `\\mathinner{\\langle{#1}|}`), q(`\\ket`, `\\mathinner{|{#1}\\rangle}`), q(`\\braket`, `\\mathinner{\\langle{#1}\\rangle}`), q(`\\Bra`, `\\left\\langle#1\\right|`), q(`\\Ket`, `\\left|#1\\right\\rangle`);
var ra = e => t => {
    var n = t.consumeArg().tokens,
        r = t.consumeArg().tokens,
        i = t.consumeArg().tokens,
        a = t.consumeArg().tokens,
        o = t.macros.get(`|`),
        s = t.macros.get(`\\|`);
    t.macros.beginGroup();
    var c = t => n => {
        e && (n.macros.set(`|`, o), i.length && n.macros.set(`\\|`, s));
        var a = t;
        return !t && i.length && n.future().text === `|` && (n.popToken(), a = !0), {
            tokens: a ? i : r,
            numArgs: 0
        }
    };
    t.macros.set(`|`, c(!1)), i.length && t.macros.set(`\\|`, c(!0));
    var l = t.consumeArg().tokens,
        u = t.expandTokens([...a, ...l, ...n]);
    return t.macros.endGroup(), {
        tokens: u.reverse(),
        numArgs: 0
    }
};
q(`\\bra@ket`, ra(!1)), q(`\\bra@set`, ra(!0)), q(`\\Braket`, `\\bra@ket{\\left\\langle}{\\,\\middle\\vert\\,}{\\,\\middle\\vert\\,}{\\right\\rangle}`), q(`\\Set`, `\\bra@set{\\left\\{\\:}{\\;\\middle\\vert\\;}{\\;\\middle\\Vert\\;}{\\:\\right\\}}`), q(`\\set`, `\\bra@set{\\{\\,}{\\mid}{}{\\,\\}}`), q(`\\angln`, `{\\angl n}`), q(`\\blue`, `\\textcolor{##6495ed}{#1}`), q(`\\orange`, `\\textcolor{##ffa500}{#1}`), q(`\\pink`, `\\textcolor{##ff00af}{#1}`), q(`\\red`, `\\textcolor{##df0030}{#1}`), q(`\\green`, `\\textcolor{##28ae7b}{#1}`), q(`\\gray`, `\\textcolor{gray}{#1}`), q(`\\purple`, `\\textcolor{##9d38bd}{#1}`), q(`\\blueA`, `\\textcolor{##ccfaff}{#1}`), q(`\\blueB`, `\\textcolor{##80f6ff}{#1}`), q(`\\blueC`, `\\textcolor{##63d9ea}{#1}`), q(`\\blueD`, `\\textcolor{##11accd}{#1}`), q(`\\blueE`, `\\textcolor{##0c7f99}{#1}`), q(`\\tealA`, `\\textcolor{##94fff5}{#1}`), q(`\\tealB`, `\\textcolor{##26edd5}{#1}`), q(`\\tealC`, `\\textcolor{##01d1c1}{#1}`), q(`\\tealD`, `\\textcolor{##01a995}{#1}`), q(`\\tealE`, `\\textcolor{##208170}{#1}`), q(`\\greenA`, `\\textcolor{##b6ffb0}{#1}`), q(`\\greenB`, `\\textcolor{##8af281}{#1}`), q(`\\greenC`, `\\textcolor{##74cf70}{#1}`), q(`\\greenD`, `\\textcolor{##1fab54}{#1}`), q(`\\greenE`, `\\textcolor{##0d923f}{#1}`), q(`\\goldA`, `\\textcolor{##ffd0a9}{#1}`), q(`\\goldB`, `\\textcolor{##ffbb71}{#1}`), q(`\\goldC`, `\\textcolor{##ff9c39}{#1}`), q(`\\goldD`, `\\textcolor{##e07d10}{#1}`), q(`\\goldE`, `\\textcolor{##a75a05}{#1}`), q(`\\redA`, `\\textcolor{##fca9a9}{#1}`), q(`\\redB`, `\\textcolor{##ff8482}{#1}`), q(`\\redC`, `\\textcolor{##f9685d}{#1}`), q(`\\redD`, `\\textcolor{##e84d39}{#1}`), q(`\\redE`, `\\textcolor{##bc2612}{#1}`), q(`\\maroonA`, `\\textcolor{##ffbde0}{#1}`), q(`\\maroonB`, `\\textcolor{##ff92c6}{#1}`), q(`\\maroonC`, `\\textcolor{##ed5fa6}{#1}`), q(`\\maroonD`, `\\textcolor{##ca337c}{#1}`), q(`\\maroonE`, `\\textcolor{##9e034e}{#1}`), q(`\\purpleA`, `\\textcolor{##ddd7ff}{#1}`), q(`\\purpleB`, `\\textcolor{##c6b9fc}{#1}`), q(`\\purpleC`, `\\textcolor{##aa87ff}{#1}`), q(`\\purpleD`, `\\textcolor{##7854ab}{#1}`), q(`\\purpleE`, `\\textcolor{##543b78}{#1}`), q(`\\mintA`, `\\textcolor{##f5f9e8}{#1}`), q(`\\mintB`, `\\textcolor{##edf2df}{#1}`), q(`\\mintC`, `\\textcolor{##e0e5cc}{#1}`), q(`\\grayA`, `\\textcolor{##f6f7f7}{#1}`), q(`\\grayB`, `\\textcolor{##f0f1f2}{#1}`), q(`\\grayC`, `\\textcolor{##e3e5e6}{#1}`), q(`\\grayD`, `\\textcolor{##d6d8da}{#1}`), q(`\\grayE`, `\\textcolor{##babec2}{#1}`), q(`\\grayF`, `\\textcolor{##888d93}{#1}`), q(`\\grayG`, `\\textcolor{##626569}{#1}`), q(`\\grayH`, `\\textcolor{##3b3e40}{#1}`), q(`\\grayI`, `\\textcolor{##21242c}{#1}`), q(`\\kaBlue`, `\\textcolor{##314453}{#1}`), q(`\\kaGreen`, `\\textcolor{##71B307}{#1}`);
var ia = {
        "^": !0,
        _: !0,
        "\\limits": !0,
        "\\nolimits": !0
    },
    aa = class {
        constructor(e, t, n) {
            this.settings = void 0, this.expansionCount = void 0, this.lexer = void 0, this.macros = void 0, this.stack = void 0, this.mode = void 0, this.settings = t, this.expansionCount = 0, this.feed(e), this.macros = new Xi(Zi, t.macros), this.mode = n, this.stack = []
        }
        feed(e) {
            this.lexer = new Yi(e, this.settings)
        }
        switchMode(e) {
            this.mode = e
        }
        beginGroup() {
            this.macros.beginGroup()
        }
        endGroup() {
            this.macros.endGroup()
        }
        endGroups() {
            this.macros.endGroups()
        }
        future() {
            return this.stack.length === 0 && this.pushToken(this.lexer.lex()), this.stack[this.stack.length - 1]
        }
        popToken() {
            return this.future(), this.stack.pop()
        }
        pushToken(e) {
            this.stack.push(e)
        }
        pushTokens(e) {
            this.stack.push(...e)
        }
        scanArgument(e) {
            var t, n, r;
            if (e) {
                if (this.consumeSpaces(), this.future().text !== `[`) return null;
                t = this.popToken(), {
                    tokens: r,
                    end: n
                } = this.consumeArg([`]`])
            } else({
                tokens: r,
                start: t,
                end: n
            } = this.consumeArg());
            return this.pushToken(new f(`EOF`, n.loc)), this.pushTokens(r), t.range(n, ``)
        }
        consumeSpaces() {
            for (; this.future().text === ` `;) this.stack.pop()
        }
        consumeArg(e) {
            var t = [],
                n = e && e.length > 0;
            n || this.consumeSpaces();
            var r = this.future(),
                i, a = 0,
                o = 0;
            do {
                if (i = this.popToken(), t.push(i), i.text === `{`) ++a;
                else if (i.text === `}`) {
                    if (--a, a === -1) throw new p(`Extra }`, i)
                } else if (i.text === `EOF`) throw new p(`Unexpected end of input in a macro argument, expected '` + (e && n ? e[o] : `}`) + `'`, i);
                if (e && n)
                    if ((a === 0 || a === 1 && e[o] === `{`) && i.text === e[o]) {
                        if (++o, o === e.length) {
                            t.splice(-o, o);
                            break
                        }
                    } else o = 0
            } while (a !== 0 || n);
            return r.text === `{` && t[t.length - 1].text === `}` && (t.pop(), t.shift()), t.reverse(), {
                tokens: t,
                start: r,
                end: i
            }
        }
        consumeArgs(e, t) {
            if (t) {
                if (t.length !== e + 1) throw new p(`The length of delimiters doesn't match the number of args!`);
                for (var n = t[0], r = 0; r < n.length; r++) {
                    var i = this.popToken();
                    if (n[r] !== i.text) throw new p(`Use of the macro doesn't match its definition`, i)
                }
            }
            for (var a = [], o = 0; o < e; o++) a.push(this.consumeArg(t && t[o + 1]).tokens);
            return a
        }
        countExpansion(e) {
            if (this.expansionCount += e, this.expansionCount > this.settings.maxExpand) throw new p(`Too many expansions: infinite loop or need to increase maxExpand setting`)
        }
        expandOnce(e) {
            var t = this.popToken(),
                n = t.text,
                r = t.noexpand ? null : this._getExpansion(n);
            if (r == null || e && r.unexpandable) {
                if (e && r == null && n[0] === `\\` && !this.isDefined(n)) throw new p(`Undefined control sequence: ` + n);
                return this.pushToken(t), !1
            }
            this.countExpansion(1);
            var i = r.tokens,
                a = this.consumeArgs(r.numArgs, r.delimiters);
            if (r.numArgs) {
                i = i.slice();
                for (var o = i.length - 1; o >= 0; --o) {
                    var s = i[o];
                    if (s.text === `#`) {
                        if (o === 0) throw new p(`Incomplete placeholder at end of macro body`, s);
                        if (s = i[--o], s.text === `#`) i.splice(o + 1, 1);
                        else if (/^[1-9]$/.test(s.text)) i.splice(o, 2, ...a[s.text - 1]);
                        else throw new p(`Not a valid argument number`, s)
                    }
                }
            }
            return this.pushTokens(i), i.length
        }
        expandAfterFuture() {
            return this.expandOnce(), this.future()
        }
        expandNextToken() {
            for (;;)
                if (this.expandOnce() === !1) {
                    var e = this.stack.pop();
                    return e.treatAsRelax && (e.text = `\\relax`), e
                } throw Error()
        }
        expandMacro(e) {
            return this.macros.has(e) ? this.expandTokens([new f(e)]) : void 0
        }
        expandTokens(e) {
            var t = [],
                n = this.stack.length;
            for (this.pushTokens(e); this.stack.length > n;)
                if (this.expandOnce(!0) === !1) {
                    var r = this.stack.pop();
                    r.treatAsRelax &&= (r.noexpand = !1, !1), t.push(r)
                } return this.countExpansion(t.length), t
        }
        expandMacroAsText(e) {
            var t = this.expandMacro(e);
            return t && t.map(e => e.text).join(``)
        }
        _getExpansion(e) {
            var t = this.macros.get(e);
            if (t == null) return t;
            if (e.length === 1) {
                var n = this.lexer.catcodes[e];
                if (n != null && n !== 13) return
            }
            var r = typeof t == `function` ? t(this) : t;
            if (typeof r == `string`) {
                var i = 0;
                if (r.indexOf(`#`) !== -1)
                    for (var a = r.replace(/##/g, ``); a.indexOf(`#` + (i + 1)) !== -1;) ++i;
                for (var o = new Yi(r, this.settings), s = [], c = o.lex(); c.text !== `EOF`;) s.push(c), c = o.lex();
                return s.reverse(), {
                    tokens: s,
                    numArgs: i
                }
            }
            return r
        }
        isDefined(e) {
            return this.macros.has(e) || Bi.hasOwnProperty(e) || dt.math.hasOwnProperty(e) || dt.text.hasOwnProperty(e) || ia.hasOwnProperty(e)
        }
        isExpandable(e) {
            var t = this.macros.get(e);
            return t == null ? Bi.hasOwnProperty(e) && !Bi[e].primitive : typeof t == `string` || typeof t == `function` || !t.unexpandable
        }
    },
    oa = /^[₊₋₌₍₎₀₁₂₃₄₅₆₇₈₉ₐₑₕᵢⱼₖₗₘₙₒₚᵣₛₜᵤᵥₓᵦᵧᵨᵩᵪ]/,
    sa = Object.freeze({
        "₊": `+`,
        "₋": `-`,
        "₌": `=`,
        "₍": `(`,
        "₎": `)`,
        "₀": `0`,
        "₁": `1`,
        "₂": `2`,
        "₃": `3`,
        "₄": `4`,
        "₅": `5`,
        "₆": `6`,
        "₇": `7`,
        "₈": `8`,
        "₉": `9`,
        ₐ: `a`,
        ₑ: `e`,
        ₕ: `h`,
        ᵢ: `i`,
        ⱼ: `j`,
        ₖ: `k`,
        ₗ: `l`,
        ₘ: `m`,
        ₙ: `n`,
        ₒ: `o`,
        ₚ: `p`,
        ᵣ: `r`,
        ₛ: `s`,
        ₜ: `t`,
        ᵤ: `u`,
        ᵥ: `v`,
        ₓ: `x`,
        ᵦ: `β`,
        ᵧ: `γ`,
        ᵨ: `ρ`,
        ᵩ: `ϕ`,
        ᵪ: `χ`,
        "⁺": `+`,
        "⁻": `-`,
        "⁼": `=`,
        "⁽": `(`,
        "⁾": `)`,
        "⁰": `0`,
        "¹": `1`,
        "²": `2`,
        "³": `3`,
        "⁴": `4`,
        "⁵": `5`,
        "⁶": `6`,
        "⁷": `7`,
        "⁸": `8`,
        "⁹": `9`,
        ᴬ: `A`,
        ᴮ: `B`,
        ᴰ: `D`,
        ᴱ: `E`,
        ᴳ: `G`,
        ᴴ: `H`,
        ᴵ: `I`,
        ᴶ: `J`,
        ᴷ: `K`,
        ᴸ: `L`,
        ᴹ: `M`,
        ᴺ: `N`,
        ᴼ: `O`,
        ᴾ: `P`,
        ᴿ: `R`,
        ᵀ: `T`,
        ᵁ: `U`,
        ⱽ: `V`,
        ᵂ: `W`,
        ᵃ: `a`,
        ᵇ: `b`,
        ᶜ: `c`,
        ᵈ: `d`,
        ᵉ: `e`,
        ᶠ: `f`,
        ᵍ: `g`,
        ʰ: `h`,
        ⁱ: `i`,
        ʲ: `j`,
        ᵏ: `k`,
        ˡ: `l`,
        ᵐ: `m`,
        ⁿ: `n`,
        ᵒ: `o`,
        ᵖ: `p`,
        ʳ: `r`,
        ˢ: `s`,
        ᵗ: `t`,
        ᵘ: `u`,
        ᵛ: `v`,
        ʷ: `w`,
        ˣ: `x`,
        ʸ: `y`,
        ᶻ: `z`,
        ᵝ: `β`,
        ᵞ: `γ`,
        ᵟ: `δ`,
        ᵠ: `ϕ`,
        ᵡ: `χ`,
        ᶿ: `θ`
    }),
    ca = {
        "́": {
            text: `\\'`,
            math: `\\acute`
        },
        "̀": {
            text: "\\`",
            math: `\\grave`
        },
        "̈": {
            text: `\\"`,
            math: `\\ddot`
        },
        "̃": {
            text: `\\~`,
            math: `\\tilde`
        },
        "̄": {
            text: `\\=`,
            math: `\\bar`
        },
        "̆": {
            text: `\\u`,
            math: `\\breve`
        },
        "̌": {
            text: `\\v`,
            math: `\\check`
        },
        "̂": {
            text: `\\^`,
            math: `\\hat`
        },
        "̇": {
            text: `\\.`,
            math: `\\dot`
        },
        "̊": {
            text: `\\r`,
            math: `\\mathring`
        },
        "̋": {
            text: `\\H`
        },
        "̧": {
            text: `\\c`
        }
    },
    la = {
        á: `á`,
        à: `à`,
        ä: `ä`,
        ǟ: `ǟ`,
        ã: `ã`,
        ā: `ā`,
        ă: `ă`,
        ắ: `ắ`,
        ằ: `ằ`,
        ẵ: `ẵ`,
        ǎ: `ǎ`,
        â: `â`,
        ấ: `ấ`,
        ầ: `ầ`,
        ẫ: `ẫ`,
        ȧ: `ȧ`,
        ǡ: `ǡ`,
        å: `å`,
        ǻ: `ǻ`,
        ḃ: `ḃ`,
        ć: `ć`,
        ḉ: `ḉ`,
        č: `č`,
        ĉ: `ĉ`,
        ċ: `ċ`,
        ç: `ç`,
        ď: `ď`,
        ḋ: `ḋ`,
        ḑ: `ḑ`,
        é: `é`,
        è: `è`,
        ë: `ë`,
        ẽ: `ẽ`,
        ē: `ē`,
        ḗ: `ḗ`,
        ḕ: `ḕ`,
        ĕ: `ĕ`,
        ḝ: `ḝ`,
        ě: `ě`,
        ê: `ê`,
        ế: `ế`,
        ề: `ề`,
        ễ: `ễ`,
        ė: `ė`,
        ȩ: `ȩ`,
        ḟ: `ḟ`,
        ǵ: `ǵ`,
        ḡ: `ḡ`,
        ğ: `ğ`,
        ǧ: `ǧ`,
        ĝ: `ĝ`,
        ġ: `ġ`,
        ģ: `ģ`,
        ḧ: `ḧ`,
        ȟ: `ȟ`,
        ĥ: `ĥ`,
        ḣ: `ḣ`,
        ḩ: `ḩ`,
        í: `í`,
        ì: `ì`,
        ï: `ï`,
        ḯ: `ḯ`,
        ĩ: `ĩ`,
        ī: `ī`,
        ĭ: `ĭ`,
        ǐ: `ǐ`,
        î: `î`,
        ǰ: `ǰ`,
        ĵ: `ĵ`,
        ḱ: `ḱ`,
        ǩ: `ǩ`,
        ķ: `ķ`,
        ĺ: `ĺ`,
        ľ: `ľ`,
        ļ: `ļ`,
        ḿ: `ḿ`,
        ṁ: `ṁ`,
        ń: `ń`,
        ǹ: `ǹ`,
        ñ: `ñ`,
        ň: `ň`,
        ṅ: `ṅ`,
        ņ: `ņ`,
        ó: `ó`,
        ò: `ò`,
        ö: `ö`,
        ȫ: `ȫ`,
        õ: `õ`,
        ṍ: `ṍ`,
        ṏ: `ṏ`,
        ȭ: `ȭ`,
        ō: `ō`,
        ṓ: `ṓ`,
        ṑ: `ṑ`,
        ŏ: `ŏ`,
        ǒ: `ǒ`,
        ô: `ô`,
        ố: `ố`,
        ồ: `ồ`,
        ỗ: `ỗ`,
        ȯ: `ȯ`,
        ȱ: `ȱ`,
        ő: `ő`,
        ṕ: `ṕ`,
        ṗ: `ṗ`,
        ŕ: `ŕ`,
        ř: `ř`,
        ṙ: `ṙ`,
        ŗ: `ŗ`,
        ś: `ś`,
        ṥ: `ṥ`,
        š: `š`,
        ṧ: `ṧ`,
        ŝ: `ŝ`,
        ṡ: `ṡ`,
        ş: `ş`,
        ẗ: `ẗ`,
        ť: `ť`,
        ṫ: `ṫ`,
        ţ: `ţ`,
        ú: `ú`,
        ù: `ù`,
        ü: `ü`,
        ǘ: `ǘ`,
        ǜ: `ǜ`,
        ǖ: `ǖ`,
        ǚ: `ǚ`,
        ũ: `ũ`,
        ṹ: `ṹ`,
        ū: `ū`,
        ṻ: `ṻ`,
        ŭ: `ŭ`,
        ǔ: `ǔ`,
        û: `û`,
        ů: `ů`,
        ű: `ű`,
        ṽ: `ṽ`,
        ẃ: `ẃ`,
        ẁ: `ẁ`,
        ẅ: `ẅ`,
        ŵ: `ŵ`,
        ẇ: `ẇ`,
        ẘ: `ẘ`,
        ẍ: `ẍ`,
        ẋ: `ẋ`,
        ý: `ý`,
        ỳ: `ỳ`,
        ÿ: `ÿ`,
        ỹ: `ỹ`,
        ȳ: `ȳ`,
        ŷ: `ŷ`,
        ẏ: `ẏ`,
        ẙ: `ẙ`,
        ź: `ź`,
        ž: `ž`,
        ẑ: `ẑ`,
        ż: `ż`,
        Á: `Á`,
        À: `À`,
        Ä: `Ä`,
        Ǟ: `Ǟ`,
        Ã: `Ã`,
        Ā: `Ā`,
        Ă: `Ă`,
        Ắ: `Ắ`,
        Ằ: `Ằ`,
        Ẵ: `Ẵ`,
        Ǎ: `Ǎ`,
        Â: `Â`,
        Ấ: `Ấ`,
        Ầ: `Ầ`,
        Ẫ: `Ẫ`,
        Ȧ: `Ȧ`,
        Ǡ: `Ǡ`,
        Å: `Å`,
        Ǻ: `Ǻ`,
        Ḃ: `Ḃ`,
        Ć: `Ć`,
        Ḉ: `Ḉ`,
        Č: `Č`,
        Ĉ: `Ĉ`,
        Ċ: `Ċ`,
        Ç: `Ç`,
        Ď: `Ď`,
        Ḋ: `Ḋ`,
        Ḑ: `Ḑ`,
        É: `É`,
        È: `È`,
        Ë: `Ë`,
        Ẽ: `Ẽ`,
        Ē: `Ē`,
        Ḗ: `Ḗ`,
        Ḕ: `Ḕ`,
        Ĕ: `Ĕ`,
        Ḝ: `Ḝ`,
        Ě: `Ě`,
        Ê: `Ê`,
        Ế: `Ế`,
        Ề: `Ề`,
        Ễ: `Ễ`,
        Ė: `Ė`,
        Ȩ: `Ȩ`,
        Ḟ: `Ḟ`,
        Ǵ: `Ǵ`,
        Ḡ: `Ḡ`,
        Ğ: `Ğ`,
        Ǧ: `Ǧ`,
        Ĝ: `Ĝ`,
        Ġ: `Ġ`,
        Ģ: `Ģ`,
        Ḧ: `Ḧ`,
        Ȟ: `Ȟ`,
        Ĥ: `Ĥ`,
        Ḣ: `Ḣ`,
        Ḩ: `Ḩ`,
        Í: `Í`,
        Ì: `Ì`,
        Ï: `Ï`,
        Ḯ: `Ḯ`,
        Ĩ: `Ĩ`,
        Ī: `Ī`,
        Ĭ: `Ĭ`,
        Ǐ: `Ǐ`,
        Î: `Î`,
        İ: `İ`,
        Ĵ: `Ĵ`,
        Ḱ: `Ḱ`,
        Ǩ: `Ǩ`,
        Ķ: `Ķ`,
        Ĺ: `Ĺ`,
        Ľ: `Ľ`,
        Ļ: `Ļ`,
        Ḿ: `Ḿ`,
        Ṁ: `Ṁ`,
        Ń: `Ń`,
        Ǹ: `Ǹ`,
        Ñ: `Ñ`,
        Ň: `Ň`,
        Ṅ: `Ṅ`,
        Ņ: `Ņ`,
        Ó: `Ó`,
        Ò: `Ò`,
        Ö: `Ö`,
        Ȫ: `Ȫ`,
        Õ: `Õ`,
        Ṍ: `Ṍ`,
        Ṏ: `Ṏ`,
        Ȭ: `Ȭ`,
        Ō: `Ō`,
        Ṓ: `Ṓ`,
        Ṑ: `Ṑ`,
        Ŏ: `Ŏ`,
        Ǒ: `Ǒ`,
        Ô: `Ô`,
        Ố: `Ố`,
        Ồ: `Ồ`,
        Ỗ: `Ỗ`,
        Ȯ: `Ȯ`,
        Ȱ: `Ȱ`,
        Ő: `Ő`,
        Ṕ: `Ṕ`,
        Ṗ: `Ṗ`,
        Ŕ: `Ŕ`,
        Ř: `Ř`,
        Ṙ: `Ṙ`,
        Ŗ: `Ŗ`,
        Ś: `Ś`,
        Ṥ: `Ṥ`,
        Š: `Š`,
        Ṧ: `Ṧ`,
        Ŝ: `Ŝ`,
        Ṡ: `Ṡ`,
        Ş: `Ş`,
        Ť: `Ť`,
        Ṫ: `Ṫ`,
        Ţ: `Ţ`,
        Ú: `Ú`,
        Ù: `Ù`,
        Ü: `Ü`,
        Ǘ: `Ǘ`,
        Ǜ: `Ǜ`,
        Ǖ: `Ǖ`,
        Ǚ: `Ǚ`,
        Ũ: `Ũ`,
        Ṹ: `Ṹ`,
        Ū: `Ū`,
        Ṻ: `Ṻ`,
        Ŭ: `Ŭ`,
        Ǔ: `Ǔ`,
        Û: `Û`,
        Ů: `Ů`,
        Ű: `Ű`,
        Ṽ: `Ṽ`,
        Ẃ: `Ẃ`,
        Ẁ: `Ẁ`,
        Ẅ: `Ẅ`,
        Ŵ: `Ŵ`,
        Ẇ: `Ẇ`,
        Ẍ: `Ẍ`,
        Ẋ: `Ẋ`,
        Ý: `Ý`,
        Ỳ: `Ỳ`,
        Ÿ: `Ÿ`,
        Ỹ: `Ỹ`,
        Ȳ: `Ȳ`,
        Ŷ: `Ŷ`,
        Ẏ: `Ẏ`,
        Ź: `Ź`,
        Ž: `Ž`,
        Ẑ: `Ẑ`,
        Ż: `Ż`,
        ά: `ά`,
        ὰ: `ὰ`,
        ᾱ: `ᾱ`,
        ᾰ: `ᾰ`,
        έ: `έ`,
        ὲ: `ὲ`,
        ή: `ή`,
        ὴ: `ὴ`,
        ί: `ί`,
        ὶ: `ὶ`,
        ϊ: `ϊ`,
        ΐ: `ΐ`,
        ῒ: `ῒ`,
        ῑ: `ῑ`,
        ῐ: `ῐ`,
        ό: `ό`,
        ὸ: `ὸ`,
        ύ: `ύ`,
        ὺ: `ὺ`,
        ϋ: `ϋ`,
        ΰ: `ΰ`,
        ῢ: `ῢ`,
        ῡ: `ῡ`,
        ῠ: `ῠ`,
        ώ: `ώ`,
        ὼ: `ὼ`,
        Ύ: `Ύ`,
        Ὺ: `Ὺ`,
        Ϋ: `Ϋ`,
        Ῡ: `Ῡ`,
        Ῠ: `Ῠ`,
        Ώ: `Ώ`,
        Ὼ: `Ὼ`
    },
    ua = class e {
        constructor(e, t) {
            this.mode = void 0, this.gullet = void 0, this.settings = void 0, this.leftrightDepth = void 0, this.nextToken = void 0, this.mode = `math`, this.gullet = new aa(e, t, this.mode), this.settings = t, this.leftrightDepth = 0
        }
        expect(e, t) {
            if (t === void 0 && (t = !0), this.fetch().text !== e) throw new p(`Expected '` + e + `', got '` + this.fetch().text + `'`, this.fetch());
            t && this.consume()
        }
        consume() {
            this.nextToken = null
        }
        fetch() {
            return this.nextToken ??= this.gullet.expandNextToken(), this.nextToken
        }
        switchMode(e) {
            this.mode = e, this.gullet.switchMode(e)
        }
        parse() {
            this.settings.globalGroup || this.gullet.beginGroup(), this.settings.colorIsTextColor && this.gullet.macros.set(`\\color`, `\\textcolor`);
            try {
                var e = this.parseExpression(!1);
                return this.expect(`EOF`), this.settings.globalGroup || this.gullet.endGroup(), e
            } finally {
                this.gullet.endGroups()
            }
        }
        subparse(e) {
            var t = this.nextToken;
            this.consume(), this.gullet.pushToken(new f(`}`)), this.gullet.pushTokens(e);
            var n = this.parseExpression(!1);
            return this.expect(`}`), this.nextToken = t, n
        }
        parseExpression(t, n) {
            for (var r = [];;) {
                this.mode === `math` && this.consumeSpaces();
                var i = this.fetch();
                if (e.endOfExpression.indexOf(i.text) !== -1 || n && i.text === n || t && Bi[i.text] && Bi[i.text].infix) break;
                var a = this.parseAtom(n);
                if (!a) break;
                a.type !== `internal` && r.push(a)
            }
            return this.mode === `text` && this.formLigatures(r), this.handleInfixNodes(r)
        }
        handleInfixNodes(e) {
            for (var t = -1, n, r = 0; r < e.length; r++)
                if (e[r].type === `infix`) {
                    if (t !== -1) throw new p(`only one infix operator per group`, e[r].token);
                    t = r, n = e[r].replaceWith
                } if (t !== -1 && n) {
                var i, a, o = e.slice(0, t),
                    s = e.slice(t + 1);
                return i = o.length === 1 && o[0].type === `ordgroup` ? o[0] : {
                    type: `ordgroup`,
                    mode: this.mode,
                    body: o
                }, a = s.length === 1 && s[0].type === `ordgroup` ? s[0] : {
                    type: `ordgroup`,
                    mode: this.mode,
                    body: s
                }, [n === `\\\\abovefrac` ? this.callFunction(n, [i, e[t], a], []) : this.callFunction(n, [i, a], [])]
            } else return e
        }
        handleSupSubscript(e) {
            var t = this.fetch(),
                n = t.text;
            this.consume(), this.consumeSpaces();
            var r;
            do r = this.parseGroup(e); while (r?.type === `internal`);
            if (!r) throw new p(`Expected group after '` + n + `'`, t);
            return r
        }
        formatUnsupportedCmd(e) {
            for (var t = [], n = 0; n < e.length; n++) t.push({
                type: `textord`,
                mode: `text`,
                text: e[n]
            });
            var r = {
                type: `text`,
                mode: this.mode,
                body: t
            };
            return {
                type: `color`,
                mode: this.mode,
                color: this.settings.errorColor,
                body: [r]
            }
        }
        parseAtom(e) {
            var t = this.parseGroup(`atom`, e);
            if (t?.type === `internal` || this.mode === `text`) return t;
            for (var n, r;;) {
                this.consumeSpaces();
                var i = this.fetch();
                if (i.text === `\\limits` || i.text === `\\nolimits`) {
                    if (t && t.type === `op`) t.limits = i.text === `\\limits`, t.alwaysHandleSupSub = !0;
                    else if (t && t.type === `operatorname`) t.alwaysHandleSupSub && (t.limits = i.text === `\\limits`);
                    else throw new p(`Limit controls must follow a math operator`, i);
                    this.consume()
                } else if (i.text === `^`) {
                    if (n) throw new p(`Double superscript`, i);
                    n = this.handleSupSubscript(`superscript`)
                } else if (i.text === `_`) {
                    if (r) throw new p(`Double subscript`, i);
                    r = this.handleSupSubscript(`subscript`)
                } else if (i.text === `'`) {
                    if (n) throw new p(`Double superscript`, i);
                    var a = {
                            type: `textord`,
                            mode: this.mode,
                            text: `\\prime`
                        },
                        o = [a];
                    for (this.consume(); this.fetch().text === `'`;) o.push(a), this.consume();
                    this.fetch().text === `^` && o.push(this.handleSupSubscript(`superscript`)), n = {
                        type: `ordgroup`,
                        mode: this.mode,
                        body: o
                    }
                } else if (sa[i.text]) {
                    var s = oa.test(i.text),
                        c = [];
                    for (c.push(new f(sa[i.text])), this.consume();;) {
                        var l = this.fetch().text;
                        if (!sa[l] || oa.test(l) !== s) break;
                        c.unshift(new f(sa[l])), this.consume()
                    }
                    var u = this.subparse(c);
                    s ? r = {
                        type: `ordgroup`,
                        mode: `math`,
                        body: u
                    } : n = {
                        type: `ordgroup`,
                        mode: `math`,
                        body: u
                    }
                } else break
            }
            return n || r ? {
                type: `supsub`,
                mode: this.mode,
                base: t,
                sup: n,
                sub: r
            } : t
        }
        parseFunction(e, t) {
            var n = this.fetch(),
                r = n.text,
                i = Bi[r];
            if (!i) return null;
            if (this.consume(), t && t !== `atom` && !i.allowedInArgument) throw new p(`Got function '` + r + `' with no arguments` + (t ? ` as ` + t : ``), n);
            if (this.mode === `text` && !i.allowedInText) throw new p(`Can't use function '` + r + `' in text mode`, n);
            if (this.mode === `math` && i.allowedInMath === !1) throw new p(`Can't use function '` + r + `' in math mode`, n);
            var {
                args: a,
                optArgs: o
            } = this.parseArguments(r, i);
            return this.callFunction(r, a, o, n, e)
        }
        callFunction(e, t, n, r, i) {
            var a = {
                    funcName: e,
                    parser: this,
                    token: r,
                    breakOnTokenText: i
                },
                o = Bi[e];
            if (o && o.handler) return o.handler(a, t, n);
            throw new p(`No function handler for ` + e)
        }
        parseArguments(e, t) {
            var n = t.numArgs + t.numOptionalArgs;
            if (n === 0) return {
                args: [],
                optArgs: []
            };
            for (var r = [], i = [], a = 0; a < n; a++) {
                var o = t.argTypes && t.argTypes[a],
                    s = a < t.numOptionalArgs;
                (t.primitive && o == null || t.type === `sqrt` && a === 1 && i[0] == null) && (o = `primitive`);
                var c = this.parseGroupOfType(`argument to '` + e + `'`, o, s);
                if (s) i.push(c);
                else if (c != null) r.push(c);
                else throw new p(`Null argument, please report this as a bug`)
            }
            return {
                args: r,
                optArgs: i
            }
        }
        parseGroupOfType(e, t, n) {
            switch (t) {
                case `color`:
                    return this.parseColorGroup(n);
                case `size`:
                    return this.parseSizeGroup(n);
                case `url`:
                    return this.parseUrlGroup(n);
                case `math`:
                case `text`:
                    return this.parseArgumentGroup(n, t);
                case `hbox`:
                    var r = this.parseArgumentGroup(n, `text`);
                    return r == null ? null : {
                        type: `styling`,
                        mode: r.mode,
                        body: [r],
                        style: `text`
                    };
                case `raw`:
                    var i = this.parseStringGroup(`raw`, n);
                    return i == null ? null : {
                        type: `raw`,
                        mode: `text`,
                        string: i.text
                    };
                case `primitive`:
                    if (n) throw new p(`A primitive argument cannot be optional`);
                    var a = this.parseGroup(e);
                    if (a == null) throw new p(`Expected group as ` + e, this.fetch());
                    return a;
                case `original`:
                case null:
                case void 0:
                    return this.parseArgumentGroup(n);
                default:
                    throw new p(`Unknown group type as ` + e, this.fetch())
            }
        }
        consumeSpaces() {
            for (; this.fetch().text === ` `;) this.consume()
        }
        parseStringGroup(e, t) {
            var n = this.gullet.scanArgument(t);
            if (n == null) return null;
            for (var r = ``, i;
                (i = this.fetch()).text !== `EOF`;) r += i.text, this.consume();
            return this.consume(), n.text = r, n
        }
        parseRegexGroup(e, t) {
            for (var n = this.fetch(), r = n, i = ``, a;
                (a = this.fetch()).text !== `EOF` && e.test(i + a.text);) r = a, i += r.text, this.consume();
            if (i === ``) throw new p(`Invalid ` + t + `: '` + n.text + `'`, n);
            return n.range(r, i)
        }
        parseColorGroup(e) {
            var t = this.parseStringGroup(`color`, e);
            if (t == null) return null;
            var n = /^(#[a-f0-9]{3}|#?[a-f0-9]{6}|[a-z]+)$/i.exec(t.text);
            if (!n) throw new p(`Invalid color: '` + t.text + `'`, t);
            var r = n[0];
            return /^[0-9a-f]{6}$/i.test(r) && (r = `#` + r), {
                type: `color-token`,
                mode: this.mode,
                color: r
            }
        }
        parseSizeGroup(e) {
            var t, n = !1;
            if (this.gullet.consumeSpaces(), t = !e && this.gullet.future().text !== `{` ? this.parseRegexGroup(/^[-+]? *(?:$|\d+|\d+\.\d*|\.\d*) *[a-z]{0,2} *$/, `size`) : this.parseStringGroup(`size`, e), !t) return null;
            !e && t.text.length === 0 && (t.text = `0pt`, n = !0);
            var r = /([-+]?) *(\d+(?:\.\d*)?|\.\d+) *([a-z]{2})/.exec(t.text);
            if (!r) throw new p(`Invalid size: '` + t.text + `'`, t);
            var i = {
                number: +(r[1] + r[2]),
                unit: r[3]
            };
            if (!qe(i)) throw new p(`Invalid unit: '` + i.unit + `'`, t);
            return {
                type: `size`,
                mode: this.mode,
                value: i,
                isBlank: n
            }
        }
        parseUrlGroup(e) {
            this.gullet.lexer.setCatcode(`%`, 13), this.gullet.lexer.setCatcode(`~`, 12);
            var t = this.parseStringGroup(`url`, e);
            if (this.gullet.lexer.setCatcode(`%`, 14), this.gullet.lexer.setCatcode(`~`, 13), t == null) return null;
            var n = t.text.replace(/\\([#$%&~_^{}])/g, `$1`);
            return {
                type: `url`,
                mode: this.mode,
                url: n
            }
        }
        parseArgumentGroup(e, t) {
            var n = this.gullet.scanArgument(e);
            if (n == null) return null;
            var r = this.mode;
            t && this.switchMode(t), this.gullet.beginGroup();
            var i = this.parseExpression(!1, `EOF`);
            this.expect(`EOF`), this.gullet.endGroup();
            var a = {
                type: `ordgroup`,
                mode: this.mode,
                loc: n.loc,
                body: i
            };
            return t && this.switchMode(r), a
        }
        parseGroup(e, t) {
            var n = this.fetch(),
                r = n.text,
                i;
            if (r === `{` || r === `\\begingroup`) {
                this.consume();
                var a = r === `{` ? `}` : `\\endgroup`;
                this.gullet.beginGroup();
                var o = this.parseExpression(!1, a),
                    s = this.fetch();
                this.expect(a), this.gullet.endGroup(), i = {
                    type: `ordgroup`,
                    mode: this.mode,
                    loc: d.range(n, s),
                    body: o,
                    semisimple: r === `\\begingroup` || void 0
                }
            } else if (i = this.parseFunction(t, e) || this.parseSymbol(), i == null && r[0] === `\\` && !ia.hasOwnProperty(r)) {
                if (this.settings.throwOnError) throw new p(`Undefined control sequence: ` + r, n);
                i = this.formatUnsupportedCmd(r), this.consume()
            }
            return i
        }
        formLigatures(e) {
            for (var t = e.length - 1, n = 0; n < t; ++n) {
                var r = e[n],
                    i = r.text;
                i === `-` && e[n + 1].text === `-` && (n + 1 < t && e[n + 2].text === `-` ? (e.splice(n, 3, {
                    type: `textord`,
                    mode: `text`,
                    loc: d.range(r, e[n + 2]),
                    text: `---`
                }), t -= 2) : (e.splice(n, 2, {
                    type: `textord`,
                    mode: `text`,
                    loc: d.range(r, e[n + 1]),
                    text: `--`
                }), --t)), (i === `'` || i === "`") && e[n + 1].text === i && (e.splice(n, 2, {
                    type: `textord`,
                    mode: `text`,
                    loc: d.range(r, e[n + 1]),
                    text: i + i
                }), --t)
            }
        }
        parseSymbol() {
            var e = this.fetch(),
                t = e.text;
            if (/^\\verb[^a-zA-Z]/.test(t)) {
                this.consume();
                var n = t.slice(5),
                    r = n.charAt(0) === `*`;
                if (r && (n = n.slice(1)), n.length < 2 || n.charAt(0) !== n.slice(-1)) throw new p(`\\verb assertion failed --
                    please report what input caused this bug`);
                return n = n.slice(1, -1), {
                    type: `verb`,
                    mode: `text`,
                    body: n,
                    star: r
                }
            }
            la.hasOwnProperty(t[0]) && !dt[this.mode][t[0]] && (this.settings.strict && this.mode === `math` && this.settings.reportNonstrict(`unicodeTextInMathMode`, `Accented Unicode text character "` + t[0] + `" used in math mode`, e), t = la[t[0]] + t.slice(1));
            var i = qi.exec(t);
            i && (t = t.substring(0, i.index), t === `i` ? t = `ı` : t === `j` && (t = `ȷ`));
            var a;
            if (dt[this.mode][t]) {
                this.settings.strict && this.mode === `math` && Mt.indexOf(t) >= 0 && this.settings.reportNonstrict(`unicodeTextInMathMode`, `Latin-1/Unicode text character "` + t[0] + `" used in math mode`, e);
                var o = dt[this.mode][t].group,
                    s = d.range(e),
                    c;
                if (lt.hasOwnProperty(o)) {
                    var l = o;
                    c = {
                        type: `atom`,
                        mode: this.mode,
                        family: l,
                        loc: s,
                        text: t
                    }
                } else c = {
                    type: o,
                    mode: this.mode,
                    loc: s,
                    text: t
                };
                a = c
            } else if (t.charCodeAt(0) >= 128) this.settings.strict && (be(t.charCodeAt(0)) ? this.mode === `math` && this.settings.reportNonstrict(`unicodeTextInMathMode`, `Unicode text character "` + t[0] + `" used in math mode`, e) : this.settings.reportNonstrict(`unknownSymbol`, `Unrecognized Unicode character "` + t[0] + `"` + (` (` + t.charCodeAt(0) + `)`), e)), a = {
                type: `textord`,
                mode: `text`,
                loc: d.range(e),
                text: t
            };
            else return null;
            if (this.consume(), i)
                for (var u = 0; u < i[0].length; u++) {
                    var f = i[0][u];
                    if (!ca[f]) throw new p(`Unknown accent ' ` + f + `'`, e);
                    var m = ca[f][this.mode] || ca[f].text;
                    if (!m) throw new p(`Accent ` + f + ` unsupported in ` + this.mode + ` mode`, e);
                    a = {
                        type: `accent`,
                        mode: this.mode,
                        loc: d.range(e),
                        label: m,
                        isStretchy: !1,
                        isShifty: !0,
                        base: a
                    }
                }
            return a
        }
    };
ua.endOfExpression = [`}`, `\\endgroup`, `\\end`, `\\right`, `&`];
var da = function(e, t) {
        if (!(typeof e == `string` || e instanceof String)) throw TypeError(`KaTeX can only parse string typed expression`);
        var n = new ua(e, t);
        delete n.gullet.macros.current[`\\df@tag`];
        var r = n.parse();
        if (delete n.gullet.macros.current[`\\current@color`], delete n.gullet.macros.current[`\\color`], n.gullet.macros.get(`\\df@tag`)) {
            if (!t.displayMode) throw new p(`\\tag works only in display equations`);
            r = [{
                type: `tag`,
                mode: `text`,
                body: r,
                tag: n.subparse([new f(`\\df@tag`)])
            }]
        }
        return r
    },
    fa = function(e, t, n) {
        t.textContent = ``;
        var r = ga(e, n).toNode();
        t.appendChild(r)
    };
typeof document < `u` && document.compatMode !== `CSS1Compat` && (typeof console < `u` && console.warn(`Warning: KaTeX doesn't work in quirks mode. Make sure your website has a suitable doctype.`), fa = function() {
    throw new p(`KaTeX doesn't work in quirks mode.`)
});
var pa = function(e, t) {
        return ga(e, t).toMarkup()
    },
    ma = function(e, t) {
        return da(e, new ne(t))
    },
    ha = function(e, t, n) {
        if (n.throwOnError || !(e instanceof p)) throw e;
        var r = V.makeSpan([`katex-error`], [new rt(t)]);
        return r.setAttribute(`title`, e.toString()), r.setAttribute(`style`, `color:` + n.errorColor), r
    },
    ga = function(e, t) {
        var n = new ne(t);
        try {
            return Vn(da(e, n), e, n)
        } catch (t) {
            return ha(t, e, n)
        }
    },
    _a = {
        version: `0.16.22`,
        render: fa,
        renderToString: pa,
        ParseError: p,
        SETTINGS_SCHEMA: ee,
        __parse: ma,
        __renderToDomTree: ga,
        __renderToHTMLTree: function(e, t) {
            var n = new ne(t);
            try {
                return Hn(da(e, n), e, n)
            } catch (t) {
                return ha(t, e, n)
            }
        },
        __setFontMetrics: Le,
        __defineSymbol: A,
        __defineFunction: H,
        __defineMacro: q,
        __domTree: {
            Span: $e,
            Anchor: et,
            SymbolNode: rt,
            SvgNode: it,
            PathNode: at,
            LineNode: ot
        }
    },
    va = {
        equivalent: {
            label: `等价无穷小`,
            shortLabel: `等价无穷小`,
            eyebrow: `当 x → 0 时，化为 x 的幂`
        },
        taylor: {
            label: `泰勒公式`,
            shortLabel: `泰勒公式`,
            eyebrow: `在 x → 0 处展开`
        },
        integral: {
            label: `积分 → 原函数`,
            shortLabel: `积分 → 原函数`,
            eyebrow: `补全原函数并写出 +C`
        },
        derivative: {
            label: `原函数 → 微分`,
            shortLabel: `原函数 → 微分`,
            eyebrow: `由原函数反推导数`
        }
    },
    ya = [{
        id: `eq-sin`,
        module: `equivalent`,
        prompt: `\\sin x\\sim`,
        answer: `x`,
        insight: `最基础的一阶等价无穷小。`
    }, {
        id: `eq-tan`,
        module: `equivalent`,
        prompt: `\\tan x\\sim`,
        answer: `x`,
        insight: `最基础的一阶等价无穷小。`
    }, {
        id: `eq-arcsin`,
        module: `equivalent`,
        prompt: `\\arcsin x\\sim`,
        answer: `x`,
        insight: `反三角函数在原点附近也与 x 同阶。`
    }, {
        id: `eq-arctan`,
        module: `equivalent`,
        prompt: `\\arctan x\\sim`,
        answer: `x`,
        insight: `反三角函数在原点附近也与 x 同阶。`
    }, {
        id: `eq-exp`,
        module: `equivalent`,
        prompt: `e^x-1\\sim`,
        answer: `x`,
        insight: `由 eˣ 的一阶泰勒展开得到。`
    }, {
        id: `eq-log`,
        module: `equivalent`,
        prompt: `\\ln(1+x)\\sim`,
        answer: `x`,
        insight: `由 ln(1+x) 的一阶泰勒展开得到。`
    }, {
        id: `eq-binomial`,
        module: `equivalent`,
        prompt: `(1+x)^\\alpha-1\\sim`,
        answer: `\\alpha x`,
        condition: `\\alpha\\ne0`,
        insight: `二项式展开保留第一个非零项。`
    }, {
        id: `eq-power`,
        module: `equivalent`,
        prompt: `a^x-1\\sim`,
        answer: `(\\ln a)x`,
        accepted: [`x\\ln a`, `\\ln(a)x`],
        condition: `a>0,\\ a\\ne1`,
        insight: `把 aˣ 写成 e^(x ln a)。`
    }, {
        id: `eq-asinh`,
        module: `equivalent`,
        prompt: `\\ln\\!\\left(x+\\sqrt{1+x^2}\\right)\\sim`,
        answer: `x`,
        insight: `左式等于 arsinh x。`
    }, {
        id: `eq-exp-diff`,
        module: `equivalent`,
        prompt: `e^x-1-x\\sim`,
        answer: `\\frac12x^2`,
        accepted: [`\\frac{x^2}{2}`, `x^2/2`],
        insight: `常数项与一次项抵消，首个非零项是二次项。`
    }, {
        id: `eq-log-diff`,
        module: `equivalent`,
        prompt: `x-\\ln(1+x)\\sim`,
        answer: `\\frac12x^2`,
        accepted: [`\\frac{x^2}{2}`, `x^2/2`],
        insight: `一次项抵消后，保留二次项。`
    }, {
        id: `eq-cos-diff`,
        module: `equivalent`,
        prompt: `1-\\cos x\\sim`,
        answer: `\\frac12x^2`,
        accepted: [`\\frac{x^2}{2}`, `x^2/2`],
        insight: `这是最常用的二阶等价无穷小之一。`
    }, {
        id: `eq-cos-power`,
        module: `equivalent`,
        prompt: `1-(\\cos x)^a\\sim`,
        answer: `\\frac{a}{2}x^2`,
        accepted: [`\\frac{ax^2}{2}`, `\\frac12ax^2`],
        condition: `a\\ne0`,
        insight: `先用 1-cos x，再结合幂函数展开。`
    }, {
        id: `eq-sin-diff`,
        module: `equivalent`,
        prompt: `x-\\sin x\\sim`,
        answer: `\\frac16x^3`,
        accepted: [`\\frac{x^3}{6}`, `x^3/6`],
        insight: `一次项抵消后，首个非零项是三次项。`
    }, {
        id: `eq-arcsin-diff`,
        module: `equivalent`,
        prompt: `\\arcsin x-x\\sim`,
        answer: `\\frac16x^3`,
        accepted: [`\\frac{x^3}{6}`, `x^3/6`],
        insight: `arcsin x 的三次项系数为 +1/6。`
    }, {
        id: `eq-tan-diff`,
        module: `equivalent`,
        prompt: `\\tan x-x\\sim`,
        answer: `\\frac13x^3`,
        accepted: [`\\frac{x^3}{3}`, `x^3/3`],
        insight: `tan x 的三次项系数为 +1/3。`
    }, {
        id: `eq-arctan-diff`,
        module: `equivalent`,
        prompt: `x-\\arctan x\\sim`,
        answer: `\\frac13x^3`,
        accepted: [`\\frac{x^3}{3}`, `x^3/3`],
        insight: `arctan x 的三次项系数为 -1/3。`
    }, {
        id: `eq-tan-sin`,
        module: `equivalent`,
        prompt: `\\tan x-\\sin x\\sim`,
        answer: `\\frac12x^3`,
        accepted: [`\\frac{x^3}{2}`, `x^3/2`],
        insight: `三次项系数相减：1/3-(-1/6)=1/2。`
    }, {
        id: `eq-arcs`,
        module: `equivalent`,
        prompt: `\\arcsin x-\\arctan x\\sim`,
        answer: `\\frac12x^3`,
        accepted: [`\\frac{x^3}{2}`, `x^3/2`],
        insight: `三次项系数相减：1/6-(-1/3)=1/2。`
    }, {
        id: `eq-sqrt`,
        module: `equivalent`,
        prompt: `\\sqrt{1+x}-1\\sim`,
        answer: `\\frac12x`,
        accepted: [`\\frac{x}{2}`, `x/2`],
        insight: `是二项式等价式取 α=1/2 的特例。`
    }, {
        id: `eq-nth-root`,
        module: `equivalent`,
        prompt: `\\sqrt[n]{1+x}-1\\sim`,
        answer: `\\frac1n x`,
        accepted: [`\\frac{x}{n}`, `x/n`],
        condition: `n\\in\\mathbb N_+`,
        insight: `是二项式等价式取 α=1/n 的特例。`
    }],
    ba = [{
        id: `tay-exp`,
        module: `taylor`,
        prompt: `e^x=`,
        answer: `1+x+\\frac{x^2}{2!}+o(x^2)`,
        accepted: [`1+x+\\frac{x^2}{2}+o(x^2)`],
        insight: `默写到二阶余项。`
    }, {
        id: `tay-log`,
        module: `taylor`,
        prompt: `\\ln(1+x)=`,
        answer: `x-\\frac{x^2}{2}+\\frac{x^3}{3}+o(x^3)`,
        insight: `符号交替：正、负、正。`
    }, {
        id: `tay-binomial`,
        module: `taylor`,
        prompt: `(1+x)^\\alpha=`,
        answer: `1+\\alpha x+\\frac{\\alpha(\\alpha-1)}{2!}x^2+o(x^2)`,
        accepted: [`1+\\alpha x+\\frac{\\alpha(\\alpha-1)}{2}x^2+o(x^2)`],
        insight: `二次项系数是 α(α-1)/2!。`
    }, {
        id: `tay-sqrt`,
        module: `taylor`,
        prompt: `\\sqrt{1+x}=`,
        answer: `1+\\frac{x}{2}-\\frac{x^2}{8}+o(x^2)`,
        insight: `由二项式展开取 α=1/2。`
    }, {
        id: `tay-cos`,
        module: `taylor`,
        prompt: `\\cos x=`,
        answer: `1-\\frac{x^2}{2!}+\\frac{x^4}{4!}+o(x^4)`,
        accepted: [`1-\\frac{x^2}{2}+\\frac{x^4}{24}+o(x^4)`],
        insight: `只有偶次幂，符号交替。`
    }, {
        id: `tay-sin`,
        module: `taylor`,
        prompt: `\\sin x=`,
        answer: `x-\\frac{x^3}{3!}+o(x^3)`,
        accepted: [`x-\\frac{x^3}{6}+o(x^3)`],
        insight: `只有奇次幂，三次项为负。`
    }, {
        id: `tay-arcsin`,
        module: `taylor`,
        prompt: `\\arcsin x=`,
        answer: `x+\\frac{x^3}{3!}+o(x^3)`,
        accepted: [`x+\\frac{x^3}{6}+o(x^3)`],
        insight: `和 sin x 的三次项符号相反。`
    }, {
        id: `tay-tan`,
        module: `taylor`,
        prompt: `\\tan x=`,
        answer: `x+\\frac{x^3}{3}+o(x^3)`,
        insight: `三次项系数为 +1/3。`
    }, {
        id: `tay-arctan`,
        module: `taylor`,
        prompt: `\\arctan x=`,
        answer: `x-\\frac{x^3}{3}+o(x^3)`,
        insight: `三次项系数为 -1/3。`
    }, {
        id: `tay-asinh`,
        module: `taylor`,
        prompt: `\\ln\\!\\left(x+\\sqrt{1+x^2}\\right)=`,
        answer: `x-\\frac{x^3}{6}+o(x^3)`,
        insight: `左式即 arsinh x。`
    }],
    xa = [{
        id: `power-general`,
        integrand: `x^a`,
        primitive: `\\frac{x^{a+1}}{a+1}+C`,
        condition: `a\\ne-1`
    }, {
        id: `power-x`,
        integrand: `x`,
        primitive: `\\frac{x^2}{2}+C`
    }, {
        id: `power-x2`,
        integrand: `x^2`,
        primitive: `\\frac{x^3}{3}+C`
    }, {
        id: `power-sqrt`,
        integrand: `\\sqrt{x}`,
        primitive: `\\frac{2}{3}x^{3/2}+C`
    }, {
        id: `power-invx`,
        integrand: `\\frac1x`,
        primitive: `\\ln|x|+C`
    }, {
        id: `power-invx2`,
        integrand: `\\frac{1}{x^2}`,
        primitive: `-\\frac1x+C`
    }, {
        id: `power-invx3`,
        integrand: `\\frac{1}{x^3}`,
        primitive: `-\\frac{1}{2x^2}+C`
    }, {
        id: `power-invsqrt`,
        integrand: `\\frac{1}{\\sqrt{x}}`,
        primitive: `2\\sqrt{x}+C`
    }, {
        id: `power-minus-three-halves`,
        integrand: `x^{-3/2}`,
        primitive: `-\\frac{2}{\\sqrt{x}}+C`,
        acceptedDerivative: [`\\frac{1}{\\sqrt{x^3}}`]
    }, {
        id: `rational-arctan`,
        integrand: `\\frac{1}{1+x^2}`,
        primitive: `\\arctan x+C`
    }, {
        id: `rational-arctan-a`,
        integrand: `\\frac{1}{a^2+x^2}`,
        primitive: `\\frac1a\\arctan\\frac{x}{a}+C`,
        condition: `a>0`
    }, {
        id: `rational-log`,
        integrand: `\\frac{1}{1-x^2}`,
        primitive: `\\frac12\\ln\\left|\\frac{1+x}{1-x}\\right|+C`,
        condition: `x\\ne\\pm1`
    }, {
        id: `rational-log-a`,
        integrand: `\\frac{1}{a^2-x^2}`,
        primitive: `\\frac{1}{2a}\\ln\\left|\\frac{a+x}{a-x}\\right|+C`,
        condition: `a>0`
    }, {
        id: `root-arcsin`,
        integrand: `\\frac{1}{\\sqrt{1-x^2}}`,
        primitive: `\\arcsin x+C`
    }, {
        id: `root-arcsin-a`,
        integrand: `\\frac{1}{\\sqrt{a^2-x^2}}`,
        primitive: `\\arcsin\\frac{x}{a}+C`,
        condition: `a>0`
    }, {
        id: `root-log-minus`,
        integrand: `\\frac{1}{\\sqrt{x^2-a^2}}`,
        primitive: `\\ln\\left|x+\\sqrt{x^2-a^2}\\right|+C`
    }, {
        id: `root-log-plus`,
        integrand: `\\frac{1}{\\sqrt{x^2+a^2}}`,
        primitive: `\\ln\\left|x+\\sqrt{x^2+a^2}\\right|+C`
    }, {
        id: `exp-lna`,
        integrand: `(\\ln a)a^x`,
        primitive: `a^x+C`,
        condition: `a>0,\\ a\\ne1`
    }, {
        id: `exp-a`,
        integrand: `a^x`,
        primitive: `\\frac{a^x}{\\ln a}+C`,
        condition: `a>0,\\ a\\ne1`
    }, {
        id: `exp-minus`,
        integrand: `e^{-x}`,
        primitive: `-e^{-x}+C`
    }, {
        id: `exp-e`,
        integrand: `e^x`,
        primitive: `e^x+C`
    }, {
        id: `log-x`,
        integrand: `\\ln x`,
        primitive: `x\\ln x-x+C`,
        condition: `x>0`
    }, {
        id: `trig-sin`,
        integrand: `\\sin x`,
        primitive: `-\\cos x+C`
    }, {
        id: `trig-cos`,
        integrand: `\\cos x`,
        primitive: `\\sin x+C`
    }, {
        id: `trig-tan`,
        integrand: `\\tan x`,
        primitive: `-\\ln|\\cos x|+C`
    }, {
        id: `trig-cot`,
        integrand: `\\cot x`,
        primitive: `\\ln|\\sin x|+C`
    }, {
        id: `trig-sec`,
        integrand: `\\sec x`,
        primitive: `\\ln|\\sec x+\\tan x|+C`
    }, {
        id: `trig-csc`,
        integrand: `\\csc x`,
        primitive: `\\ln|\\csc x-\\cot x|+C`
    }, {
        id: `trig-sec2`,
        integrand: `\\sec^2x`,
        primitive: `\\tan x+C`
    }, {
        id: `trig-csc2`,
        integrand: `\\csc^2x`,
        primitive: `-\\cot x+C`
    }, {
        id: `trig-sectan`,
        integrand: `\\sec x\\tan x`,
        primitive: `\\sec x+C`
    }, {
        id: `trig-csccot`,
        integrand: `\\csc x\\cot x`,
        primitive: `-\\csc x+C`
    }, {
        id: `extra-rational`,
        integrand: `\\frac{1}{(1+x^2)^{3/2}}`,
        primitive: `\\frac{x}{\\sqrt{1+x^2}}+C`
    }, {
        id: `extra-asinh`,
        integrand: `\\frac{1}{\\sqrt{1+x^2}}`,
        primitive: `\\ln\\!\\left(x+\\sqrt{1+x^2}\\right)+C`
    }, {
        id: `extra-circle`,
        integrand: `\\sqrt{a^2-x^2}`,
        primitive: `\\frac{x}{2}\\sqrt{a^2-x^2}+\\frac{a^2}{2}\\arcsin\\frac{x}{a}+C`,
        condition: `a>0`
    }, {
        id: `extra-hyperbola`,
        integrand: `\\sqrt{x^2+a^2}`,
        primitive: `\\frac{x}{2}\\sqrt{x^2+a^2}+\\frac{a^2}{2}\\ln\\left|x+\\sqrt{x^2+a^2}\\right|+C`,
        condition: `a>0`
    }],
    Sa = xa.map(e => ({
        id: `int-${e.id}`,
        module: `integral`,
        prompt: `\\int ${e.integrand}\\,dx=`,
        answer: e.primitive,
        accepted: e.acceptedPrimitive,
        condition: e.condition,
        insight: `完成后可切换到“原函数 → 微分”进行反向巩固。`
    })),
    Ca = xa.map(e => ({
        id: `der-${e.id}`,
        module: `derivative`,
        prompt: `\\frac{d}{dx}\\left[${e.primitive}\\right]=`,
        answer: e.integrand,
        accepted: e.acceptedDerivative,
        condition: e.condition,
        insight: `用求导检查原函数公式，注意链式法则和符号。`
    })),
    wa = [...ya, ...ba, ...Sa, ...Ca],
    Ta = Object.keys(va).reduce((e, t) => (e[t] = wa.filter(e => e.module === t), e), {}),
    Ea = e((e => {
        var t = Symbol.for(`react.transitional.element`);

        function n(e, n, r) {
            var i = null;
            if (r !== void 0 && (i = `` + r), n.key !== void 0 && (i = `` + n.key), `key` in n)
                for (var a in r = {}, n) a !== `key` && (r[a] = n[a]);
            else r = n;
            return n = r.ref, {
                $$typeof: t,
                type: e,
                key: i,
                ref: n === void 0 ? null : n,
                props: r
            }
        }
        e.jsx = n, e.jsxs = n
    })),
    Y = e(((e, t) => {
        t.exports = Ea()
    }))(),
    Da = `formula-recall-history-v1`,
    Oa = Object.keys(va),
    ka = {
        basic: {
            label: `基础`,
            keys: [{
                label: `x`,
                template: `x`
            }, {
                label: `a`,
                template: `a`
            }, {
                label: `n`,
                template: `n`
            }, {
                label: `α`,
                template: `\\alpha `
            }, {
                label: `C`,
                template: `C`
            }, {
                label: `0`,
                template: `0`
            }, {
                label: `1`,
                template: `1`
            }, {
                label: `2`,
                template: `2`
            }, {
                label: `3`,
                template: `3`
            }, {
                label: `+`,
                template: `+`
            }, {
                label: `−`,
                template: `-`
            }, {
                label: `=`,
                template: `=`
            }, {
                label: `(`,
                template: `(`
            }, {
                label: `)`,
                template: `)`
            }, {
                label: `|x|`,
                template: `\\left|▯\\right|`
            }]
        },
        functions: {
            label: `函数`,
            keys: [{
                label: `sin`,
                template: `\\sin `
            }, {
                label: `cos`,
                template: `\\cos `
            }, {
                label: `tan`,
                template: `\\tan `
            }, {
                label: `cot`,
                template: `\\cot `
            }, {
                label: `sec`,
                template: `\\sec `
            }, {
                label: `csc`,
                template: `\\csc `
            }, {
                label: `arcsin`,
                template: `\\arcsin `
            }, {
                label: `arctan`,
                template: `\\arctan `
            }, {
                label: `ln`,
                template: `\\ln `
            }, {
                label: `eˣ`,
                template: `e^{▯}`
            }, {
                label: `o(xⁿ)`,
                template: `o(x^{▯})`
            }, {
                label: `dx`,
                template: `\\,dx`
            }]
        },
        structures: {
            label: `结构`,
            keys: [{
                label: `分数`,
                template: `\\frac{▯}{}`
            }, {
                label: `□²`,
                template: `^{2}`
            }, {
                label: `□³`,
                template: `^{3}`
            }, {
                label: `□ⁿ`,
                template: `^{▯}`
            }, {
                label: `√`,
                template: `\\sqrt{▯}`
            }, {
                label: `ⁿ√`,
                template: `\\sqrt[n]{▯}`
            }, {
                label: `!`,
                template: `!`
            }, {
                label: `±`,
                template: `\\pm `
            }, {
                label: `≠`,
                template: `\\ne `
            }, {
                label: `∫`,
                template: `\\int `
            }, {
                label: `∞`,
                template: `\\infty `
            }, {
                label: `ℕ⁺`,
                template: `\\mathbb N_+`
            }]
        }
    };

function Aa(e = new Date) {
    return `${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`
}

function ja(e) {
    let t = new Date;
    return t.setHours(12, 0, 0, 0), t.setDate(t.getDate() + e), Aa(t)
}

function Ma(e) {
    let t = 2166136261;
    for (let n = 0; n < e.length; n += 1) t ^= e.charCodeAt(n), t = Math.imul(t, 16777619);
    return t >>> 0
}

function Na(e, t) {
    let n = [...e],
        r = Ma(t) || 1,
        i = () => (r ^= r << 13, r ^= r >>> 17, r ^= r << 5, (r >>> 0) / 4294967296);
    for (let e = n.length - 1; e > 0; --e) {
        let t = Math.floor(i() * (e + 1));
        [n[e], n[t]] = [n[t], n[e]]
    }
    return n
}

function Pa(e, t = !1) {
    try {
        return {
            __html: _a.renderToString(e, {
                displayMode: t,
                throwOnError: !1,
                strict: !1,
                trust: !1,
                output: `html`
            })
        }
    } catch {
        return {
            __html: `<span class="math-error">公式暂时无法渲染</span>`
        }
    }
}

function Fa({
    tex: e,
    display: t = !1,
    className: n = ``,
    containerRef: r = null
}) {
    return (0, Y.jsx)(`span`, {
        ref: r,
        className: n,
        "aria-label": e,
        dangerouslySetInnerHTML: Pa(e, t)
    })
}

function Ia(e) {
    return e.toLowerCase().replace(/[−–—]/g, `-`).replace(/\\(?:left|right|displaystyle|textstyle)/g, ``).replace(/\\(?:,|!|;|:|quad|qquad)/g, ``).replace(/\\(?:dfrac|tfrac)/g, `\\frac`).replace(/\\operatorname\{([^{}]+)\}/g, `\\$1`).replace(/\s+/g, ``).replace(/\+\s*c$/i, `+c`)
}

function La(e, t) {
    let n = Ia(t);
    return [e.answer, ...e.accepted ?? []].some(answer => {
        if (Ia(answer) === n) return !0;
        return formulasAreEquivalent(answer, t, {
            compareDerivatives: e.module === `integral`
        })
    })
}

function Ra() {
    return {
        answeredIds: [],
        attempts: 0,
        correctAttempts: 0
    }
}

function za(e, t) {
    let n = t.answeredIds.length === wa.length ? 0 : -1,
        r = 0;
    for (;;) {
        let t = e[ja(n)];
        if (!t || t.answeredIds.length < wa.length) break;
        r += 1, --n
    }
    return r
}

const formulaCursorTex = {
    normal: `\\color{#315e9b}{\\rule[-0.22em]{1.5pt}{1.18em}}`,
    fraction: `\\color{#315e9b}{\\rule[-0.17em]{1.3pt}{0.96em}}`,
    script: `\\color{#315e9b}{\\rule[-0.13em]{1.15pt}{0.84em}}`
};

function createFormulaNode(template) {
    if (template === `\\frac{▯}{}`) {
        return {
            type: `structure`,
            parts: [`\\frac{`, `}{`, `}`],
            slotContexts: [`fraction`, `fraction`],
            slots: [
                [],
                []
            ]
        }
    }
    if (template.includes(`▯`)) {
        let [before, after] = template.split(`▯`);
        return {
            type: `structure`,
            parts: [before, after],
            slotContexts: [before.includes(`^{`) ? `script` : `inherit`],
            slots: [
                []
            ]
        }
    }
    return {
        type: `atom`,
        tex: template
    }
}

function updateFormulaContainer(nodes, path, update) {
    if (path.length === 0) return update(nodes);
    let [nodeIndex, slotIndex, ...rest] = path;
    return nodes.map((node, index) => index !== nodeIndex ? node : {
        ...node,
        slots: node.slots.map((slot, index) => index !== slotIndex ? slot : updateFormulaContainer(slot, rest, update))
    })
}

function serializeFormulaNodes(nodes) {
    return nodes.map(node => {
        if (node.type === `atom`) return node.tex;
        return node.parts.map((part, index) => part + (node.slots[index] ? serializeFormulaNodes(node.slots[index]) : ``)).join(``)
    }).join(``)
}

function sameFormulaPath(left, right) {
    return left.length === right.length && left.every((value, index) => value === right[index])
}

function renderFormulaNodes(nodes, cursor, path = [], context = `normal`) {
    let tex = ``;
    for (let index = 0; index <= nodes.length; index += 1) {
        if (sameFormulaPath(cursor.path, path) && cursor.index === index) tex += formulaCursorTex[context] ?? formulaCursorTex.normal;
        if (index === nodes.length) continue;
        let node = nodes[index];
        if (node.type === `atom`) {
            tex += node.tex;
            continue
        }
        tex += node.parts.map((part, slotIndex) => {
            let slot = node.slots[slotIndex];
            let requestedContext = node.slotContexts?.[slotIndex] ?? `inherit`,
                slotContext = requestedContext === `inherit` ? context : requestedContext;
            return part + (slot ? renderFormulaNodes(slot, cursor, [...path, index, slotIndex], slotContext) : ``)
        }).join(``)
    }
    return tex
}

function listFormulaCursorPositions(nodes, path = []) {
    let positions = [{
        path,
        index: 0
    }];
    nodes.forEach((node, nodeIndex) => {
        if (node.type === `structure`) {
            node.slots.forEach((slot, slotIndex) => {
                positions.push(...listFormulaCursorPositions(slot, [...path, nodeIndex, slotIndex]))
            })
        }
        positions.push({
            path,
            index: nodeIndex + 1
        })
    });
    return positions
}

function deleteFormulaBefore(nodes, cursor) {
    if (cursor.index > 0) {
        return {
            nodes: updateFormulaContainer(nodes, cursor.path, container => {
                let next = [...container];
                next.splice(cursor.index - 1, 1);
                return next
            }),
            cursor: {
                path: cursor.path,
                index: cursor.index - 1
            }
        }
    }
    if (cursor.path.length === 0) return {
        nodes,
        cursor
    };
    let parentPath = cursor.path.slice(0, -2),
        parentNodeIndex = cursor.path[cursor.path.length - 2];
    return {
        nodes: updateFormulaContainer(nodes, parentPath, container => {
            let next = [...container];
            next.splice(parentNodeIndex, 1);
            return next
        }),
        cursor: {
            path: parentPath,
            index: parentNodeIndex
        }
    }
}

function automaticAnswerSuffix(question) {
    if (question.module === `integral`) return `+C`;
    if (question.module === `taylor`) {
        return question.answer.match(/([+-]o\(x\^\{?\d+\}?\))$/)?.[1] ?? ``
    }
    return ``
}

function answerWithoutAutomaticSuffix(answer, suffix) {
    return suffix && answer.endsWith(suffix) ? answer.slice(0, -suffix.length) : answer
}

function nextTrainingModule(currentModule, answeredIds) {
    let currentIndex = Oa.indexOf(currentModule);
    for (let offset = 1; offset < Oa.length; offset += 1) {
        let candidate = Oa[(currentIndex + offset) % Oa.length];
        if (Ta[candidate].some(question => !answeredIds.has(question.id))) return candidate
    }
    return Oa[(currentIndex + 1) % Oa.length]
}

function Ba() {
    let [e, t] = (0, l.useState)(!1), [n, r] = (0, l.useState)(`equivalent`), [i, a] = (0, l.useState)({}), [o, s] = (0, l.useState)(Aa()), [c, u] = (0, l.useState)(0), [answerNodes, f] = (0, l.useState)([]), [cursor, setCursor] = (0, l.useState)({
        path: [],
        index: 0
    }), [questionHistory, setQuestionHistory] = (0, l.useState)([]), [p, m] = (0, l.useState)(`idle`), [h, g] = (0, l.useState)(`basic`), [_, v] = (0, l.useState)(``), [y, b] = (0, l.useState)(0), formulaDisplayRef = (0, l.useRef)(null);
    (0, l.useEffect)(() => {
        queueMicrotask(() => {
            let e = Aa();
            s(e);
            try {
                let t = window.localStorage.getItem(Da);
                if (t) {
                    let n = JSON.parse(t),
                        r = new Set(n[e]?.answeredIds ?? []),
                        i = Na(Ta.equivalent, `${e}-equivalent-0`).findIndex(e => !r.has(e.id));
                    a(n), u(i === -1 ? 0 : i)
                }
            } catch {
                v(`浏览器未开放本地存储，本次进度仅在当前页面保留。`)
            }
            t(!0)
        })
    }, []), (0, l.useEffect)(() => {
        if (e) try {
            window.localStorage.setItem(Da, JSON.stringify(i))
        } catch {}
    }, [i, e]);
    let S = i[o] ?? Ra(),
        C = (0, l.useMemo)(() => new Set(S.answeredIds), [S.answeredIds]),
        w = (0, l.useMemo)(() => Oa.reduce((e, t) => (e[t] = Na(Ta[t], `${o}-${t}-${y}`), e), {}), [y, o]),
        ee = w[n],
        te = ee[c],
        ne = Ta[n].filter(e => C.has(e.id)).length,
        currentModuleComplete = Ta[n].every(question => C.has(question.id)),
        re = Math.round(S.answeredIds.length / wa.length * 100),
        ie = S.attempts === 0 ? 0 : Math.round(S.correctAttempts / S.attempts * 100),
        ae = za(i, S),
        d = serializeFormulaNodes(answerNodes),
        autoSuffix = automaticAnswerSuffix(te),
        submittedAnswer = `${d}${autoSuffix}`,
        oe = (0, l.useCallback)(e => {
            let t = w[e].findIndex(e => !C.has(e.id));
            return t === -1 ? 0 : t
        }, [C, w]),
        se = () => {
            f([]), setCursor({
                path: [],
                index: 0
            }), m(`idle`), v(``)
        },
        ce = e => {
            a(t => {
                let n = t[o] ?? Ra();
                return {
                    ...t,
                    [o]: e(n)
                }
            })
        },
        le = e => {
            te && ce(t => ({
                answeredIds: t.answeredIds.includes(te.id) ? t.answeredIds : [...t.answeredIds, te.id],
                attempts: t.attempts + 1,
                correctAttempts: t.correctAttempts + +!!e
            }))
        },
        ue = () => {
            if (te) {
                if (!d.trim()) {
                    v(`先用下方公式键写下答案，再检查。`);
                    return
                }
                v(``), La(te, submittedAnswer) ? (m(`correct`), le(!0)) : (m(`wrong`), ce(e => ({
                    ...e,
                    attempts: e.attempts + 1
                })))
            }
        },
        T = () => {
            te && (f([{
                type: `atom`,
                tex: answerWithoutAutomaticSuffix(te.answer, autoSuffix)
            }]), setCursor({
                path: [],
                index: 1
            }), m(`revealed`), le(!1))
        },
        E = () => {
            if (!te) return;
            if (currentModuleComplete) {
                let nextModule = nextTrainingModule(n, C);
                setQuestionHistory(history => [...history, {
                    module: n,
                    index: c
                }]), r(nextModule), u(oe(nextModule)), se();
                return
            }
            let e = ee.findIndex((e, t) => t > c && !C.has(e.id)),
                t = ee.findIndex(e => !C.has(e.id)),
                nextIndex = e === -1 ? t === -1 ? (c + 1) % ee.length : t : e;
            setQuestionHistory(history => [...history, {
                module: n,
                index: c
            }]), u(nextIndex), se()
        },
        de = e => {
            e !== n && setQuestionHistory(history => [...history, {
                module: n,
                index: c
            }]), r(e), u(oe(e)), se()
        },
        previousQuestion = () => {
            let previous = questionHistory[questionHistory.length - 1];
            if (!previous) return;
            setQuestionHistory(history => history.slice(0, -1)), r(previous.module), u(previous.index), se()
        },
        fe = template => {
            let node = createFormulaNode(template),
                insertionIndex = cursor.index,
                nextNodes = updateFormulaContainer(answerNodes, cursor.path, container => {
                    let next = [...container];
                    next.splice(insertionIndex, 0, node);
                    return next
                });
            f(nextNodes), setCursor(node.type === `structure` ? {
                path: [...cursor.path, insertionIndex, 0],
                index: 0
            } : {
                path: cursor.path,
                index: insertionIndex + 1
            }), m(`idle`), v(``)
        },
        pe = direction => {
            let positions = listFormulaCursorPositions(answerNodes),
                currentIndex = positions.findIndex(position => position.index === cursor.index && sameFormulaPath(position.path, cursor.path)),
                nextIndex = Math.max(0, Math.min(positions.length - 1, currentIndex + direction));
            setCursor(positions[nextIndex])
        },
        me = () => {
            let result = deleteFormulaBefore(answerNodes, cursor);
            f(result.nodes), setCursor(result.cursor), m(`idle`), v(``)
        },
        he = () => {
            b(e => e + 1), u(0), setQuestionHistory([]), se()
        };
    (0, l.useEffect)(() => {
        let frame = requestAnimationFrame(() => {
            let container = formulaDisplayRef.current,
                cursorElement = container?.querySelector(`.rule`);
            if (!container || !cursorElement) return;
            let containerRect = container.getBoundingClientRect(),
                cursorRect = cursorElement.getBoundingClientRect(),
                edgePadding = 18,
                formulaRight = autoSuffix && cursor.path.length === 0 && cursor.index === answerNodes.length ? container.querySelector(`.katex-html`)?.getBoundingClientRect().right ?? cursorRect.right : cursorRect.right;
            formulaRight > containerRect.right - edgePadding && (container.scrollLeft += formulaRight - containerRect.right + edgePadding), cursorRect.left < containerRect.left + edgePadding && (container.scrollLeft -= containerRect.left + edgePadding - cursorRect.left)
        });
        return () => cancelAnimationFrame(frame)
    }, [d, c, n, p, cursor, autoSuffix, answerNodes.length]);
    (0, l.useEffect)(() => {
        if (!currentModuleComplete || p !== `correct` && p !== `revealed`) return;
        let timer = setTimeout(() => {
            let nextModule = nextTrainingModule(n, C);
            setQuestionHistory(history => [...history, {
                module: n,
                index: c
            }]), r(nextModule), u(oe(nextModule)), se()
        }, 900);
        return () => clearTimeout(timer)
    }, [currentModuleComplete, p, n, c, C, oe]);
    if (!e || !te) return (0, Y.jsx)(`main`, {
        className: `loading-shell`,
        children: (0, Y.jsxs)(`div`, {
            className: `loading-card`,
            children: [(0, Y.jsx)(`span`, {
                className: `loading-mark`,
                children: `∫`
            }), (0, Y.jsx)(`p`, {
                children: `正在铺开今天的公式本…`
            })]
        })
    });
    let ge = C.has(te.id),
        promptWithBoundary = `${te.prompt}{}`,
        renderedAutoSuffix = autoSuffix ? `\\color{#718a72}{${autoSuffix}}` : ``,
        D = p === `correct` || p === `revealed` ? `${promptWithBoundary}${te.answer}` : `${promptWithBoundary}${renderFormulaNodes(answerNodes,cursor)}${renderedAutoSuffix}`,
        keyboardHint = n === `integral` ? `已自动补全 +C` : n === `taylor` ? `已自动补全无穷小项` : `光标位置智能插入`;
    return (0, Y.jsxs)(`main`, {
        className: `site-shell`,
        children: [(0, Y.jsxs)(`header`, {
            className: `topbar`,
            children: [(0, Y.jsxs)(`div`, {
                className: `brand-block`,
                children: [(0, Y.jsx)(`div`, {
                    className: `brand-mark`,
                    "aria-hidden": `true`,
                    children: `∑`
                }), (0, Y.jsxs)(`div`, {
                    children: [(0, Y.jsx)(`h1`, {
                        children: `公式默写`
                    }), (0, Y.jsx)(`p`, {
                        children: `每天一遍，把公式写进本能`
                    })]
                })]
            }), (0, Y.jsxs)(`div`, {
                className: `header-stats`,
                "aria-label": `今日学习统计`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `stat-chip`,
                    children: [(0, Y.jsx)(`span`, {
                        "aria-hidden": `true`,
                        children: `▣`
                    }), (0, Y.jsxs)(`span`, {
                        children: [`今日 `, (0, Y.jsx)(`strong`, {
                            children: S.answeredIds.length
                        }), `/`, wa.length]
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `stat-chip`,
                    children: [(0, Y.jsx)(`span`, {
                        className: `flame`,
                        "aria-hidden": `true`,
                        children: `◇`
                    }), (0, Y.jsxs)(`span`, {
                        children: [`连续 `, (0, Y.jsx)(`strong`, {
                            children: ae
                        }), ` 天`]
                    })]
                })]
            })]
        }), (0, Y.jsx)(`nav`, {
            className: `module-tabs`,
            "aria-label": `公式训练模块`,
            children: Oa.map(e => {
                let t = Ta[e].filter(e => C.has(e.id)).length;
                return (0, Y.jsxs)(`button`, {
                    type: `button`,
                    className: n === e ? `active` : ``,
                    onClick: () => de(e),
                    children: [(0, Y.jsx)(`span`, {
                        children: va[e].shortLabel
                    }), (0, Y.jsxs)(`small`, {
                        children: [t, `/`, Ta[e].length]
                    })]
                }, e)
            })
        }), (0, Y.jsxs)(`div`, {
            className: `workspace`,
            children: [(0, Y.jsxs)(`section`, {
                className: `question-card`,
                "aria-live": `polite`,
                children: [(0, Y.jsxs)(`div`, {
                    className: `question-card-head`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `question-number`,
                        children: [`第 `, ne + +!ge, ` 题`]
                    }), (0, Y.jsx)(`div`, {
                        className: `divider`
                    }), (0, Y.jsx)(`div`, {
                        className: `question-module`,
                        children: va[n].label
                    }), (0, Y.jsxs)(`button`, {
                        type: `button`,
                        className: `previous-button`,
                        onClick: previousQuestion,
                        disabled: questionHistory.length === 0,
                        title: questionHistory.length === 0 ? `还没有上一题` : `返回上一题`,
                        children: [`← `, (0, Y.jsx)(`span`, {
                            children: `上一题`
                        })]
                    }), (0, Y.jsxs)(`button`, {
                        type: `button`,
                        className: `shuffle-button`,
                        onClick: he,
                        title: `重新打乱本模块`,
                        children: [`↻ `, (0, Y.jsx)(`span`, {
                            children: `重新随机`
                        })]
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `prompt-area result-${p}`,
                    children: [(0, Y.jsx)(`p`, {
                        className: `prompt-eyebrow`,
                        children: va[n].eyebrow
                    }), (0, Y.jsx)(Fa, {
                        tex: D,
                        display: !0,
                        className: `prompt-formula formula-editor-display`,
                        containerRef: formulaDisplayRef
                    }), te.condition ? (0, Y.jsxs)(`p`, {
                        className: `condition`,
                        children: [`条件：`, (0, Y.jsx)(Fa, {
                            tex: te.condition
                        })]
                    }) : null]
                }), (0, Y.jsxs)(`div`, {
                    className: `keyboard-wrap`,
                    children: [(0, Y.jsxs)(`div`, {
                        className: `keyboard-tabs`,
                        "aria-label": `公式键盘分类`,
                        children: [Object.keys(ka).map(e => (0, Y.jsx)(`button`, {
                            type: `button`,
                            className: h === e ? `active` : ``,
                            onClick: () => g(e),
                            children: ka[e].label
                        }, e)), (0, Y.jsx)(`span`, {
                            className: `keyboard-tip`,
                            children: keyboardHint
                        })]
                    }), (0, Y.jsx)(`div`, {
                        className: `math-keyboard`,
                        children: ka[h].keys.filter(key => !(n === `integral` && key.template === `C`) && !(n === `taylor` && key.template.startsWith(`o(`))).map(e => (0, Y.jsx)(`button`, {
                            type: `button`,
                            className: e.wide ? `wide` : ``,
                            onClick: () => fe(e.template),
                            children: e.label
                        }, `${h}-${e.label}`))
                    }), (0, Y.jsxs)(`div`, {
                        className: `keyboard-controls`,
                        children: [(0, Y.jsxs)(`button`, {
                            type: `button`,
                            onClick: () => pe(-1),
                            children: [`← `, (0, Y.jsx)(`span`, {
                                children: `左移`
                            })]
                        }), (0, Y.jsxs)(`button`, {
                            type: `button`,
                            onClick: () => pe(1),
                            children: [`→ `, (0, Y.jsx)(`span`, {
                                children: `右移`
                            })]
                        }), (0, Y.jsxs)(`button`, {
                            type: `button`,
                            onClick: me,
                            children: [`⌫ `, (0, Y.jsx)(`span`, {
                                children: `退格`
                            })]
                        }), (0, Y.jsx)(`button`, {
                            type: `button`,
                            className: `clear-key`,
                            onClick: () => {
                                f([]), setCursor({
                                    path: [],
                                    index: 0
                                }), m(`idle`), v(``)
                            },
                            children: `清空`
                        })]
                    })]
                }), _ ? (0, Y.jsx)(`p`, {
                    className: `notice-message`,
                    children: _
                }) : null, p === `idle` ? null : (0, Y.jsxs)(`div`, {
                    className: `feedback feedback-${p}`,
                    children: [(0, Y.jsxs)(`div`, {
                        children: [(0, Y.jsx)(`strong`, {
                            children: p === `correct` ? `写对了` : p === `wrong` ? `还差一点` : `已显示答案`
                        }), (0, Y.jsx)(`p`, {
                            children: p === `wrong` ? `检查符号、系数、次数和 +C，再试一次。` : te.insight
                        })]
                    }), p === `wrong` ? null : (0, Y.jsxs)(`button`, {
                        type: `button`,
                        onClick: E,
                        children: [currentModuleComplete ? `下一模块 ` : `下一题 `, (0, Y.jsx)(`span`, {
                            children: `→`
                        })]
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `primary-actions`,
                    children: [(0, Y.jsx)(`button`, {
                        type: `button`,
                        className: `reveal-button`,
                        onClick: T,
                        children: `我不会，显示答案`
                    }), (0, Y.jsxs)(`button`, {
                        type: `button`,
                        className: `check-button`,
                        onClick: ue,
                        children: [`检查答案 `, (0, Y.jsx)(`span`, {
                            children: `→`
                        })]
                    })]
                })]
            }), (0, Y.jsxs)(`aside`, {
                className: `progress-card`,
                children: [(0, Y.jsxs)(`section`, {
                    children: [(0, Y.jsxs)(`div`, {
                        className: `aside-heading`,
                        children: [(0, Y.jsx)(`h2`, {
                            children: `今日进度`
                        }), (0, Y.jsxs)(`span`, {
                            children: [re, `%`]
                        })]
                    }), (0, Y.jsx)(`div`, {
                        className: `progress-ring`,
                        style: {
                            "--progress": `${re*3.6}deg`
                        },
                        "aria-label": `今日完成 ${re}%`,
                        children: (0, Y.jsxs)(`div`, {
                            children: [(0, Y.jsxs)(`strong`, {
                                children: [S.answeredIds.length, `/`, wa.length]
                            }), (0, Y.jsx)(`span`, {
                                children: `已完成`
                            })]
                        })
                    }), (0, Y.jsxs)(`div`, {
                        className: `accuracy-row`,
                        children: [(0, Y.jsx)(`span`, {
                            children: `正确率`
                        }), (0, Y.jsxs)(`strong`, {
                            children: [ie, `%`]
                        })]
                    })]
                }), (0, Y.jsxs)(`section`, {
                    className: `module-progress`,
                    children: [(0, Y.jsx)(`h3`, {
                        children: `模块进度`
                    }), Oa.map(e => {
                        let t = Ta[e].length,
                            n = Ta[e].filter(e => C.has(e.id)).length;
                        return (0, Y.jsxs)(`div`, {
                            className: `module-progress-row`,
                            children: [(0, Y.jsxs)(`div`, {
                                children: [(0, Y.jsx)(`span`, {
                                    children: va[e].shortLabel
                                }), (0, Y.jsxs)(`small`, {
                                    children: [n, `/`, t]
                                })]
                            }), (0, Y.jsx)(`div`, {
                                className: `mini-progress`,
                                children: (0, Y.jsx)(`span`, {
                                    style: {
                                        width: `${n/t*100}%`
                                    }
                                })
                            })]
                        }, e)
                    })]
                }), (0, Y.jsxs)(`section`, {
                    className: `streak-note`,
                    children: [(0, Y.jsx)(`div`, {
                        className: `note-icon`,
                        "aria-hidden": `true`,
                        children: `✎`
                    }), (0, Y.jsxs)(`div`, {
                        children: [(0, Y.jsx)(`h3`, {
                            children: `连续学习`
                        }), (0, Y.jsxs)(`strong`, {
                            children: [ae, ` 天`]
                        }), (0, Y.jsx)(`p`, {
                            children: ae > 0 ? `节奏已经建立，今天也写完它。` : `完成今日全部公式，开始记录连续天数。`
                        })]
                    })]
                })]
            })]
        })]
    })
}
var Va = document.getElementById(`root`);
if (!Va) throw Error(`Missing root element`);
(0, u.createRoot)(Va).render((0, Y.jsx)(l.StrictMode, {
    children: (0, Y.jsx)(Ba, {})
}));
