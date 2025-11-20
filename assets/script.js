(function() {
    const i = document.createElement("link").relList;
    if (i && i.supports && i.supports("modulepreload")) return;
    for (const c of document.querySelectorAll('link[rel="modulepreload"]')) r(c);
    new MutationObserver(c => {
        for (const h of c)
            if (h.type === "childList")
                for (const f of h.addedNodes) f.tagName === "LINK" && f.rel === "modulepreload" && r(f)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function s(c) {
        const h = {};
        return c.integrity && (h.integrity = c.integrity), c.referrerPolicy && (h.referrerPolicy = c.referrerPolicy), c.crossOrigin === "use-credentials" ? h.credentials = "include" : c.crossOrigin === "anonymous" ? h.credentials = "omit" : h.credentials = "same-origin", h
    }

    function r(c) {
        if (c.ep) return;
        c.ep = !0;
        const h = s(c);
        fetch(c.href, h)
    }
})();

function pb(a) {
    return a && a.__esModule && Object.prototype.hasOwnProperty.call(a, "default") ? a.default : a
}
var Ku = {
        exports: {}
    },
    yl = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var pp;

function gb() {
    if (pp) return yl;
    pp = 1;
    var a = Symbol.for("react.transitional.element"),
        i = Symbol.for("react.fragment");

    function s(r, c, h) {
        var f = null;
        if (h !== void 0 && (f = "" + h), c.key !== void 0 && (f = "" + c.key), "key" in c) {
            h = {};
            for (var d in c) d !== "key" && (h[d] = c[d])
        } else h = c;
        return c = h.ref, {
            $$typeof: a,
            type: r,
            key: f,
            ref: c !== void 0 ? c : null,
            props: h
        }
    }
    return yl.Fragment = i, yl.jsx = s, yl.jsxs = s, yl
}
var gp;

function yb() {
    return gp || (gp = 1, Ku.exports = gb()), Ku.exports
}
var v = yb(),
    Pu = {
        exports: {}
    },
    ot = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var yp;

function vb() {
    if (yp) return ot;
    yp = 1;
    var a = Symbol.for("react.transitional.element"),
        i = Symbol.for("react.portal"),
        s = Symbol.for("react.fragment"),
        r = Symbol.for("react.strict_mode"),
        c = Symbol.for("react.profiler"),
        h = Symbol.for("react.consumer"),
        f = Symbol.for("react.context"),
        d = Symbol.for("react.forward_ref"),
        p = Symbol.for("react.suspense"),
        m = Symbol.for("react.memo"),
        y = Symbol.for("react.lazy"),
        b = Symbol.iterator;

    function S(A) {
        return A === null || typeof A != "object" ? null : (A = b && A[b] || A["@@iterator"], typeof A == "function" ? A : null)
    }
    var N = {
            isMounted: function() {
                return !1
            },
            enqueueForceUpdate: function() {},
            enqueueReplaceState: function() {},
            enqueueSetState: function() {}
        },
        O = Object.assign,
        U = {};

    function z(A, k, Q) {
        this.props = A, this.context = k, this.refs = U, this.updater = Q || N
    }
    z.prototype.isReactComponent = {}, z.prototype.setState = function(A, k) {
        if (typeof A != "object" && typeof A != "function" && A != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, A, k, "setState")
    }, z.prototype.forceUpdate = function(A) {
        this.updater.enqueueForceUpdate(this, A, "forceUpdate")
    };

    function _() {}
    _.prototype = z.prototype;

    function B(A, k, Q) {
        this.props = A, this.context = k, this.refs = U, this.updater = Q || N
    }
    var q = B.prototype = new _;
    q.constructor = B, O(q, z.prototype), q.isPureReactComponent = !0;
    var J = Array.isArray,
        X = {
            H: null,
            A: null,
            T: null,
            S: null,
            V: null
        },
        $ = Object.prototype.hasOwnProperty;

    function W(A, k, Q, K, tt, pt) {
        return Q = pt.ref, {
            $$typeof: a,
            type: A,
            key: k,
            ref: Q !== void 0 ? Q : null,
            props: pt
        }
    }

    function Z(A, k) {
        return W(A.type, k, void 0, void 0, void 0, A.props)
    }

    function st(A) {
        return typeof A == "object" && A !== null && A.$$typeof === a
    }

    function yt(A) {
        var k = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + A.replace(/[=:]/g, function(Q) {
            return k[Q]
        })
    }
    var jt = /\/+/g;

    function Vt(A, k) {
        return typeof A == "object" && A !== null && A.key != null ? yt("" + A.key) : k.toString(36)
    }

    function _e() {}

    function Te(A) {
        switch (A.status) {
            case "fulfilled":
                return A.value;
            case "rejected":
                throw A.reason;
            default:
                switch (typeof A.status == "string" ? A.then(_e, _e) : (A.status = "pending", A.then(function(k) {
                        A.status === "pending" && (A.status = "fulfilled", A.value = k)
                    }, function(k) {
                        A.status === "pending" && (A.status = "rejected", A.reason = k)
                    })), A.status) {
                    case "fulfilled":
                        return A.value;
                    case "rejected":
                        throw A.reason
                }
        }
        throw A
    }

    function rt(A, k, Q, K, tt) {
        var pt = typeof A;
        (pt === "undefined" || pt === "boolean") && (A = null);
        var lt = !1;
        if (A === null) lt = !0;
        else switch (pt) {
            case "bigint":
            case "string":
            case "number":
                lt = !0;
                break;
            case "object":
                switch (A.$$typeof) {
                    case a:
                    case i:
                        lt = !0;
                        break;
                    case y:
                        return lt = A._init, rt(lt(A._payload), k, Q, K, tt)
                }
        }
        if (lt) return tt = tt(A), lt = K === "" ? "." + Vt(A, 0) : K, J(tt) ? (Q = "", lt != null && (Q = lt.replace(jt, "$&/") + "/"), rt(tt, k, Q, "", function(vn) {
            return vn
        })) : tt != null && (st(tt) && (tt = Z(tt, Q + (tt.key == null || A && A.key === tt.key ? "" : ("" + tt.key).replace(jt, "$&/") + "/") + lt)), k.push(tt)), 1;
        lt = 0;
        var he = K === "" ? "." : K + ":";
        if (J(A))
            for (var wt = 0; wt < A.length; wt++) K = A[wt], pt = he + Vt(K, wt), lt += rt(K, k, Q, pt, tt);
        else if (wt = S(A), typeof wt == "function")
            for (A = wt.call(A), wt = 0; !(K = A.next()).done;) K = K.value, pt = he + Vt(K, wt++), lt += rt(K, k, Q, pt, tt);
        else if (pt === "object") {
            if (typeof A.then == "function") return rt(Te(A), k, Q, K, tt);
            throw k = String(A), Error("Objects are not valid as a React child (found: " + (k === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : k) + "). If you meant to render a collection of children, use an array instead.")
        }
        return lt
    }

    function V(A, k, Q) {
        if (A == null) return A;
        var K = [],
            tt = 0;
        return rt(A, K, "", "", function(pt) {
            return k.call(Q, pt, tt++)
        }), K
    }

    function Y(A) {
        if (A._status === -1) {
            var k = A._result;
            k = k(), k.then(function(Q) {
                (A._status === 0 || A._status === -1) && (A._status = 1, A._result = Q)
            }, function(Q) {
                (A._status === 0 || A._status === -1) && (A._status = 2, A._result = Q)
            }), A._status === -1 && (A._status = 0, A._result = k)
        }
        if (A._status === 1) return A._result.default;
        throw A._result
    }
    var P = typeof reportError == "function" ? reportError : function(A) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var k = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
                error: A
            });
            if (!window.dispatchEvent(k)) return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", A);
            return
        }
        console.error(A)
    };

    function ft() {}
    return ot.Children = {
        map: V,
        forEach: function(A, k, Q) {
            V(A, function() {
                k.apply(this, arguments)
            }, Q)
        },
        count: function(A) {
            var k = 0;
            return V(A, function() {
                k++
            }), k
        },
        toArray: function(A) {
            return V(A, function(k) {
                return k
            }) || []
        },
        only: function(A) {
            if (!st(A)) throw Error("React.Children.only expected to receive a single React element child.");
            return A
        }
    }, ot.Component = z, ot.Fragment = s, ot.Profiler = c, ot.PureComponent = B, ot.StrictMode = r, ot.Suspense = p, ot.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X, ot.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(A) {
            return X.H.useMemoCache(A)
        }
    }, ot.cache = function(A) {
        return function() {
            return A.apply(null, arguments)
        }
    }, ot.cloneElement = function(A, k, Q) {
        if (A == null) throw Error("The argument must be a React element, but you passed " + A + ".");
        var K = O({}, A.props),
            tt = A.key,
            pt = void 0;
        if (k != null)
            for (lt in k.ref !== void 0 && (pt = void 0), k.key !== void 0 && (tt = "" + k.key), k) !$.call(k, lt) || lt === "key" || lt === "__self" || lt === "__source" || lt === "ref" && k.ref === void 0 || (K[lt] = k[lt]);
        var lt = arguments.length - 2;
        if (lt === 1) K.children = Q;
        else if (1 < lt) {
            for (var he = Array(lt), wt = 0; wt < lt; wt++) he[wt] = arguments[wt + 2];
            K.children = he
        }
        return W(A.type, tt, void 0, void 0, pt, K)
    }, ot.createContext = function(A) {
        return A = {
            $$typeof: f,
            _currentValue: A,
            _currentValue2: A,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        }, A.Provider = A, A.Consumer = {
            $$typeof: h,
            _context: A
        }, A
    }, ot.createElement = function(A, k, Q) {
        var K, tt = {},
            pt = null;
        if (k != null)
            for (K in k.key !== void 0 && (pt = "" + k.key), k) $.call(k, K) && K !== "key" && K !== "__self" && K !== "__source" && (tt[K] = k[K]);
        var lt = arguments.length - 2;
        if (lt === 1) tt.children = Q;
        else if (1 < lt) {
            for (var he = Array(lt), wt = 0; wt < lt; wt++) he[wt] = arguments[wt + 2];
            tt.children = he
        }
        if (A && A.defaultProps)
            for (K in lt = A.defaultProps, lt) tt[K] === void 0 && (tt[K] = lt[K]);
        return W(A, pt, void 0, void 0, null, tt)
    }, ot.createRef = function() {
        return {
            current: null
        }
    }, ot.forwardRef = function(A) {
        return {
            $$typeof: d,
            render: A
        }
    }, ot.isValidElement = st, ot.lazy = function(A) {
        return {
            $$typeof: y,
            _payload: {
                _status: -1,
                _result: A
            },
            _init: Y
        }
    }, ot.memo = function(A, k) {
        return {
            $$typeof: m,
            type: A,
            compare: k === void 0 ? null : k
        }
    }, ot.startTransition = function(A) {
        var k = X.T,
            Q = {};
        X.T = Q;
        try {
            var K = A(),
                tt = X.S;
            tt !== null && tt(Q, K), typeof K == "object" && K !== null && typeof K.then == "function" && K.then(ft, P)
        } catch (pt) {
            P(pt)
        } finally {
            X.T = k
        }
    }, ot.unstable_useCacheRefresh = function() {
        return X.H.useCacheRefresh()
    }, ot.use = function(A) {
        return X.H.use(A)
    }, ot.useActionState = function(A, k, Q) {
        return X.H.useActionState(A, k, Q)
    }, ot.useCallback = function(A, k) {
        return X.H.useCallback(A, k)
    }, ot.useContext = function(A) {
        return X.H.useContext(A)
    }, ot.useDebugValue = function() {}, ot.useDeferredValue = function(A, k) {
        return X.H.useDeferredValue(A, k)
    }, ot.useEffect = function(A, k, Q) {
        var K = X.H;
        if (typeof Q == "function") throw Error("useEffect CRUD overload is not enabled in this build of React.");
        return K.useEffect(A, k)
    }, ot.useId = function() {
        return X.H.useId()
    }, ot.useImperativeHandle = function(A, k, Q) {
        return X.H.useImperativeHandle(A, k, Q)
    }, ot.useInsertionEffect = function(A, k) {
        return X.H.useInsertionEffect(A, k)
    }, ot.useLayoutEffect = function(A, k) {
        return X.H.useLayoutEffect(A, k)
    }, ot.useMemo = function(A, k) {
        return X.H.useMemo(A, k)
    }, ot.useOptimistic = function(A, k) {
        return X.H.useOptimistic(A, k)
    }, ot.useReducer = function(A, k, Q) {
        return X.H.useReducer(A, k, Q)
    }, ot.useRef = function(A) {
        return X.H.useRef(A)
    }, ot.useState = function(A) {
        return X.H.useState(A)
    }, ot.useSyncExternalStore = function(A, k, Q) {
        return X.H.useSyncExternalStore(A, k, Q)
    }, ot.useTransition = function() {
        return X.H.useTransition()
    }, ot.version = "19.1.1", ot
}
var vp;

function _c() {
    return vp || (vp = 1, Pu.exports = vb()), Pu.exports
}
var E = _c();
const ga = pb(E);
var Qu = {
        exports: {}
    },
    vl = {},
    Zu = {
        exports: {}
    },
    Fu = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var xp;

function xb() {
    return xp || (xp = 1, (function(a) {
        function i(V, Y) {
            var P = V.length;
            V.push(Y);
            t: for (; 0 < P;) {
                var ft = P - 1 >>> 1,
                    A = V[ft];
                if (0 < c(A, Y)) V[ft] = Y, V[P] = A, P = ft;
                else break t
            }
        }

        function s(V) {
            return V.length === 0 ? null : V[0]
        }

        function r(V) {
            if (V.length === 0) return null;
            var Y = V[0],
                P = V.pop();
            if (P !== Y) {
                V[0] = P;
                t: for (var ft = 0, A = V.length, k = A >>> 1; ft < k;) {
                    var Q = 2 * (ft + 1) - 1,
                        K = V[Q],
                        tt = Q + 1,
                        pt = V[tt];
                    if (0 > c(K, P)) tt < A && 0 > c(pt, K) ? (V[ft] = pt, V[tt] = P, ft = tt) : (V[ft] = K, V[Q] = P, ft = Q);
                    else if (tt < A && 0 > c(pt, P)) V[ft] = pt, V[tt] = P, ft = tt;
                    else break t
                }
            }
            return Y
        }

        function c(V, Y) {
            var P = V.sortIndex - Y.sortIndex;
            return P !== 0 ? P : V.id - Y.id
        }
        if (a.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
            var h = performance;
            a.unstable_now = function() {
                return h.now()
            }
        } else {
            var f = Date,
                d = f.now();
            a.unstable_now = function() {
                return f.now() - d
            }
        }
        var p = [],
            m = [],
            y = 1,
            b = null,
            S = 3,
            N = !1,
            O = !1,
            U = !1,
            z = !1,
            _ = typeof setTimeout == "function" ? setTimeout : null,
            B = typeof clearTimeout == "function" ? clearTimeout : null,
            q = typeof setImmediate < "u" ? setImmediate : null;

        function J(V) {
            for (var Y = s(m); Y !== null;) {
                if (Y.callback === null) r(m);
                else if (Y.startTime <= V) r(m), Y.sortIndex = Y.expirationTime, i(p, Y);
                else break;
                Y = s(m)
            }
        }

        function X(V) {
            if (U = !1, J(V), !O)
                if (s(p) !== null) O = !0, $ || ($ = !0, Vt());
                else {
                    var Y = s(m);
                    Y !== null && rt(X, Y.startTime - V)
                }
        }
        var $ = !1,
            W = -1,
            Z = 5,
            st = -1;

        function yt() {
            return z ? !0 : !(a.unstable_now() - st < Z)
        }

        function jt() {
            if (z = !1, $) {
                var V = a.unstable_now();
                st = V;
                var Y = !0;
                try {
                    t: {
                        O = !1,
                        U && (U = !1, B(W), W = -1),
                        N = !0;
                        var P = S;
                        try {
                            e: {
                                for (J(V), b = s(p); b !== null && !(b.expirationTime > V && yt());) {
                                    var ft = b.callback;
                                    if (typeof ft == "function") {
                                        b.callback = null, S = b.priorityLevel;
                                        var A = ft(b.expirationTime <= V);
                                        if (V = a.unstable_now(), typeof A == "function") {
                                            b.callback = A, J(V), Y = !0;
                                            break e
                                        }
                                        b === s(p) && r(p), J(V)
                                    } else r(p);
                                    b = s(p)
                                }
                                if (b !== null) Y = !0;
                                else {
                                    var k = s(m);
                                    k !== null && rt(X, k.startTime - V), Y = !1
                                }
                            }
                            break t
                        }
                        finally {
                            b = null, S = P, N = !1
                        }
                        Y = void 0
                    }
                }
                finally {
                    Y ? Vt() : $ = !1
                }
            }
        }
        var Vt;
        if (typeof q == "function") Vt = function() {
            q(jt)
        };
        else if (typeof MessageChannel < "u") {
            var _e = new MessageChannel,
                Te = _e.port2;
            _e.port1.onmessage = jt, Vt = function() {
                Te.postMessage(null)
            }
        } else Vt = function() {
            _(jt, 0)
        };

        function rt(V, Y) {
            W = _(function() {
                V(a.unstable_now())
            }, Y)
        }
        a.unstable_IdlePriority = 5, a.unstable_ImmediatePriority = 1, a.unstable_LowPriority = 4, a.unstable_NormalPriority = 3, a.unstable_Profiling = null, a.unstable_UserBlockingPriority = 2, a.unstable_cancelCallback = function(V) {
            V.callback = null
        }, a.unstable_forceFrameRate = function(V) {
            0 > V || 125 < V ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : Z = 0 < V ? Math.floor(1e3 / V) : 5
        }, a.unstable_getCurrentPriorityLevel = function() {
            return S
        }, a.unstable_next = function(V) {
            switch (S) {
                case 1:
                case 2:
                case 3:
                    var Y = 3;
                    break;
                default:
                    Y = S
            }
            var P = S;
            S = Y;
            try {
                return V()
            } finally {
                S = P
            }
        }, a.unstable_requestPaint = function() {
            z = !0
        }, a.unstable_runWithPriority = function(V, Y) {
            switch (V) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    V = 3
            }
            var P = S;
            S = V;
            try {
                return Y()
            } finally {
                S = P
            }
        }, a.unstable_scheduleCallback = function(V, Y, P) {
            var ft = a.unstable_now();
            switch (typeof P == "object" && P !== null ? (P = P.delay, P = typeof P == "number" && 0 < P ? ft + P : ft) : P = ft, V) {
                case 1:
                    var A = -1;
                    break;
                case 2:
                    A = 250;
                    break;
                case 5:
                    A = 1073741823;
                    break;
                case 4:
                    A = 1e4;
                    break;
                default:
                    A = 5e3
            }
            return A = P + A, V = {
                id: y++,
                callback: Y,
                priorityLevel: V,
                startTime: P,
                expirationTime: A,
                sortIndex: -1
            }, P > ft ? (V.sortIndex = P, i(m, V), s(p) === null && V === s(m) && (U ? (B(W), W = -1) : U = !0, rt(X, P - ft))) : (V.sortIndex = A, i(p, V), O || N || (O = !0, $ || ($ = !0, Vt()))), V
        }, a.unstable_shouldYield = yt, a.unstable_wrapCallback = function(V) {
            var Y = S;
            return function() {
                var P = S;
                S = Y;
                try {
                    return V.apply(this, arguments)
                } finally {
                    S = P
                }
            }
        }
    })(Fu)), Fu
}
var bp;

function bb() {
    return bp || (bp = 1, Zu.exports = xb()), Zu.exports
}
var Ju = {
        exports: {}
    },
    ne = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Sp;

function Sb() {
    if (Sp) return ne;
    Sp = 1;
    var a = _c();

    function i(p) {
        var m = "https://react.dev/errors/" + p;
        if (1 < arguments.length) {
            m += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var y = 2; y < arguments.length; y++) m += "&args[]=" + encodeURIComponent(arguments[y])
        }
        return "Minified React error #" + p + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function s() {}
    var r = {
            d: {
                f: s,
                r: function() {
                    throw Error(i(522))
                },
                D: s,
                C: s,
                L: s,
                m: s,
                X: s,
                S: s,
                M: s
            },
            p: 0,
            findDOMNode: null
        },
        c = Symbol.for("react.portal");

    function h(p, m, y) {
        var b = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: c,
            key: b == null ? null : "" + b,
            children: p,
            containerInfo: m,
            implementation: y
        }
    }
    var f = a.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;

    function d(p, m) {
        if (p === "font") return "";
        if (typeof m == "string") return m === "use-credentials" ? m : ""
    }
    return ne.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, ne.createPortal = function(p, m) {
        var y = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11) throw Error(i(299));
        return h(p, m, null, y)
    }, ne.flushSync = function(p) {
        var m = f.T,
            y = r.p;
        try {
            if (f.T = null, r.p = 2, p) return p()
        } finally {
            f.T = m, r.p = y, r.d.f()
        }
    }, ne.preconnect = function(p, m) {
        typeof p == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, r.d.C(p, m))
    }, ne.prefetchDNS = function(p) {
        typeof p == "string" && r.d.D(p)
    }, ne.preinit = function(p, m) {
        if (typeof p == "string" && m && typeof m.as == "string") {
            var y = m.as,
                b = d(y, m.crossOrigin),
                S = typeof m.integrity == "string" ? m.integrity : void 0,
                N = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
            y === "style" ? r.d.S(p, typeof m.precedence == "string" ? m.precedence : void 0, {
                crossOrigin: b,
                integrity: S,
                fetchPriority: N
            }) : y === "script" && r.d.X(p, {
                crossOrigin: b,
                integrity: S,
                fetchPriority: N,
                nonce: typeof m.nonce == "string" ? m.nonce : void 0
            })
        }
    }, ne.preinitModule = function(p, m) {
        if (typeof p == "string")
            if (typeof m == "object" && m !== null) {
                if (m.as == null || m.as === "script") {
                    var y = d(m.as, m.crossOrigin);
                    r.d.M(p, {
                        crossOrigin: y,
                        integrity: typeof m.integrity == "string" ? m.integrity : void 0,
                        nonce: typeof m.nonce == "string" ? m.nonce : void 0
                    })
                }
            } else m == null && r.d.M(p)
    }, ne.preload = function(p, m) {
        if (typeof p == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
            var y = m.as,
                b = d(y, m.crossOrigin);
            r.d.L(p, y, {
                crossOrigin: b,
                integrity: typeof m.integrity == "string" ? m.integrity : void 0,
                nonce: typeof m.nonce == "string" ? m.nonce : void 0,
                type: typeof m.type == "string" ? m.type : void 0,
                fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
                referrerPolicy: typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
                imageSrcSet: typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
                imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
                media: typeof m.media == "string" ? m.media : void 0
            })
        }
    }, ne.preloadModule = function(p, m) {
        if (typeof p == "string")
            if (m) {
                var y = d(m.as, m.crossOrigin);
                r.d.m(p, {
                    as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
                    crossOrigin: y,
                    integrity: typeof m.integrity == "string" ? m.integrity : void 0
                })
            } else r.d.m(p)
    }, ne.requestFormReset = function(p) {
        r.d.r(p)
    }, ne.unstable_batchedUpdates = function(p, m) {
        return p(m)
    }, ne.useFormState = function(p, m, y) {
        return f.H.useFormState(p, m, y)
    }, ne.useFormStatus = function() {
        return f.H.useHostTransitionStatus()
    }, ne.version = "19.1.1", ne
}
var Tp;

function Tb() {
    if (Tp) return Ju.exports;
    Tp = 1;

    function a() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)
        } catch (i) {
            console.error(i)
        }
    }
    return a(), Ju.exports = Sb(), Ju.exports
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ap;

function Ab() {
    if (Ap) return vl;
    Ap = 1;
    var a = bb(),
        i = _c(),
        s = Tb();

    function r(t) {
        var e = "https://react.dev/errors/" + t;
        if (1 < arguments.length) {
            e += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var n = 2; n < arguments.length; n++) e += "&args[]=" + encodeURIComponent(arguments[n])
        }
        return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function c(t) {
        return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
    }

    function h(t) {
        var e = t,
            n = t;
        if (t.alternate)
            for (; e.return;) e = e.return;
        else {
            t = e;
            do e = t, (e.flags & 4098) !== 0 && (n = e.return), t = e.return; while (t)
        }
        return e.tag === 3 ? n : null
    }

    function f(t) {
        if (t.tag === 13) {
            var e = t.memoizedState;
            if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated
        }
        return null
    }

    function d(t) {
        if (h(t) !== t) throw Error(r(188))
    }

    function p(t) {
        var e = t.alternate;
        if (!e) {
            if (e = h(t), e === null) throw Error(r(188));
            return e !== t ? null : t
        }
        for (var n = t, l = e;;) {
            var o = n.return;
            if (o === null) break;
            var u = o.alternate;
            if (u === null) {
                if (l = o.return, l !== null) {
                    n = l;
                    continue
                }
                break
            }
            if (o.child === u.child) {
                for (u = o.child; u;) {
                    if (u === n) return d(o), t;
                    if (u === l) return d(o), e;
                    u = u.sibling
                }
                throw Error(r(188))
            }
            if (n.return !== l.return) n = o, l = u;
            else {
                for (var g = !1, x = o.child; x;) {
                    if (x === n) {
                        g = !0, n = o, l = u;
                        break
                    }
                    if (x === l) {
                        g = !0, l = o, n = u;
                        break
                    }
                    x = x.sibling
                }
                if (!g) {
                    for (x = u.child; x;) {
                        if (x === n) {
                            g = !0, n = u, l = o;
                            break
                        }
                        if (x === l) {
                            g = !0, l = u, n = o;
                            break
                        }
                        x = x.sibling
                    }
                    if (!g) throw Error(r(189))
                }
            }
            if (n.alternate !== l) throw Error(r(190))
        }
        if (n.tag !== 3) throw Error(r(188));
        return n.stateNode.current === n ? t : e
    }

    function m(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6) return t;
        for (t = t.child; t !== null;) {
            if (e = m(t), e !== null) return e;
            t = t.sibling
        }
        return null
    }
    var y = Object.assign,
        b = Symbol.for("react.element"),
        S = Symbol.for("react.transitional.element"),
        N = Symbol.for("react.portal"),
        O = Symbol.for("react.fragment"),
        U = Symbol.for("react.strict_mode"),
        z = Symbol.for("react.profiler"),
        _ = Symbol.for("react.provider"),
        B = Symbol.for("react.consumer"),
        q = Symbol.for("react.context"),
        J = Symbol.for("react.forward_ref"),
        X = Symbol.for("react.suspense"),
        $ = Symbol.for("react.suspense_list"),
        W = Symbol.for("react.memo"),
        Z = Symbol.for("react.lazy"),
        st = Symbol.for("react.activity"),
        yt = Symbol.for("react.memo_cache_sentinel"),
        jt = Symbol.iterator;

    function Vt(t) {
        return t === null || typeof t != "object" ? null : (t = jt && t[jt] || t["@@iterator"], typeof t == "function" ? t : null)
    }
    var _e = Symbol.for("react.client.reference");

    function Te(t) {
        if (t == null) return null;
        if (typeof t == "function") return t.$$typeof === _e ? null : t.displayName || t.name || null;
        if (typeof t == "string") return t;
        switch (t) {
            case O:
                return "Fragment";
            case z:
                return "Profiler";
            case U:
                return "StrictMode";
            case X:
                return "Suspense";
            case $:
                return "SuspenseList";
            case st:
                return "Activity"
        }
        if (typeof t == "object") switch (t.$$typeof) {
            case N:
                return "Portal";
            case q:
                return (t.displayName || "Context") + ".Provider";
            case B:
                return (t._context.displayName || "Context") + ".Consumer";
            case J:
                var e = t.render;
                return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
            case W:
                return e = t.displayName || null, e !== null ? e : Te(t.type) || "Memo";
            case Z:
                e = t._payload, t = t._init;
                try {
                    return Te(t(e))
                } catch {}
        }
        return null
    }
    var rt = Array.isArray,
        V = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        Y = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        P = {
            pending: !1,
            data: null,
            method: null,
            action: null
        },
        ft = [],
        A = -1;

    function k(t) {
        return {
            current: t
        }
    }

    function Q(t) {
        0 > A || (t.current = ft[A], ft[A] = null, A--)
    }

    function K(t, e) {
        A++, ft[A] = t.current, t.current = e
    }
    var tt = k(null),
        pt = k(null),
        lt = k(null),
        he = k(null);

    function wt(t, e) {
        switch (K(lt, e), K(pt, t), K(tt, null), e.nodeType) {
            case 9:
            case 11:
                t = (t = e.documentElement) && (t = t.namespaceURI) ? Ym(t) : 0;
                break;
            default:
                if (t = e.tagName, e = e.namespaceURI) e = Ym(e), t = Xm(e, t);
                else switch (t) {
                    case "svg":
                        t = 1;
                        break;
                    case "math":
                        t = 2;
                        break;
                    default:
                        t = 0
                }
        }
        Q(tt), K(tt, t)
    }

    function vn() {
        Q(tt), Q(pt), Q(lt)
    }

    function Dr(t) {
        t.memoizedState !== null && K(he, t);
        var e = tt.current,
            n = Xm(e, t.type);
        e !== n && (K(pt, t), K(tt, n))
    }

    function ql(t) {
        pt.current === t && (Q(tt), Q(pt)), he.current === t && (Q(he), hl._currentValue = P)
    }
    var jr = Object.prototype.hasOwnProperty,
        Rr = a.unstable_scheduleCallback,
        Or = a.unstable_cancelCallback,
        Qy = a.unstable_shouldYield,
        Zy = a.unstable_requestPaint,
        qe = a.unstable_now,
        Fy = a.unstable_getCurrentPriorityLevel,
        Af = a.unstable_ImmediatePriority,
        Ef = a.unstable_UserBlockingPriority,
        kl = a.unstable_NormalPriority,
        Jy = a.unstable_LowPriority,
        Mf = a.unstable_IdlePriority,
        $y = a.log,
        Wy = a.unstable_setDisableYieldValue,
        bi = null,
        de = null;

    function xn(t) {
        if (typeof $y == "function" && Wy(t), de && typeof de.setStrictMode == "function") try {
            de.setStrictMode(bi, t)
        } catch {}
    }
    var me = Math.clz32 ? Math.clz32 : ev,
        Iy = Math.log,
        tv = Math.LN2;

    function ev(t) {
        return t >>>= 0, t === 0 ? 32 : 31 - (Iy(t) / tv | 0) | 0
    }
    var Yl = 256,
        Xl = 4194304;

    function Zn(t) {
        var e = t & 42;
        if (e !== 0) return e;
        switch (t & -t) {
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
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return t & 4194048;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                return t & 62914560;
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
                return t
        }
    }

    function Kl(t, e, n) {
        var l = t.pendingLanes;
        if (l === 0) return 0;
        var o = 0,
            u = t.suspendedLanes,
            g = t.pingedLanes;
        t = t.warmLanes;
        var x = l & 134217727;
        return x !== 0 ? (l = x & ~u, l !== 0 ? o = Zn(l) : (g &= x, g !== 0 ? o = Zn(g) : n || (n = x & ~t, n !== 0 && (o = Zn(n))))) : (x = l & ~u, x !== 0 ? o = Zn(x) : g !== 0 ? o = Zn(g) : n || (n = l & ~t, n !== 0 && (o = Zn(n)))), o === 0 ? 0 : e !== 0 && e !== o && (e & u) === 0 && (u = o & -o, n = e & -e, u >= n || u === 32 && (n & 4194048) !== 0) ? e : o
    }

    function Si(t, e) {
        return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0
    }

    function nv(t, e) {
        switch (t) {
            case 1:
            case 2:
            case 4:
            case 8:
            case 64:
                return e + 250;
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
                return e + 5e3;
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

    function wf() {
        var t = Yl;
        return Yl <<= 1, (Yl & 4194048) === 0 && (Yl = 256), t
    }

    function Nf() {
        var t = Xl;
        return Xl <<= 1, (Xl & 62914560) === 0 && (Xl = 4194304), t
    }

    function Vr(t) {
        for (var e = [], n = 0; 31 > n; n++) e.push(t);
        return e
    }

    function Ti(t, e) {
        t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0)
    }

    function av(t, e, n, l, o, u) {
        var g = t.pendingLanes;
        t.pendingLanes = n, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= n, t.entangledLanes &= n, t.errorRecoveryDisabledLanes &= n, t.shellSuspendCounter = 0;
        var x = t.entanglements,
            T = t.expirationTimes,
            D = t.hiddenUpdates;
        for (n = g & ~n; 0 < n;) {
            var L = 31 - me(n),
                G = 1 << L;
            x[L] = 0, T[L] = -1;
            var j = D[L];
            if (j !== null)
                for (D[L] = null, L = 0; L < j.length; L++) {
                    var R = j[L];
                    R !== null && (R.lane &= -536870913)
                }
            n &= ~G
        }
        l !== 0 && Cf(t, l, 0), u !== 0 && o === 0 && t.tag !== 0 && (t.suspendedLanes |= u & ~(g & ~e))
    }

    function Cf(t, e, n) {
        t.pendingLanes |= e, t.suspendedLanes &= ~e;
        var l = 31 - me(e);
        t.entangledLanes |= e, t.entanglements[l] = t.entanglements[l] | 1073741824 | n & 4194090
    }

    function Df(t, e) {
        var n = t.entangledLanes |= e;
        for (t = t.entanglements; n;) {
            var l = 31 - me(n),
                o = 1 << l;
            o & e | t[l] & e && (t[l] |= e), n &= ~o
        }
    }

    function zr(t) {
        switch (t) {
            case 2:
                t = 1;
                break;
            case 8:
                t = 4;
                break;
            case 32:
                t = 16;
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
                t = 128;
                break;
            case 268435456:
                t = 134217728;
                break;
            default:
                t = 0
        }
        return t
    }

    function Lr(t) {
        return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }

    function jf() {
        var t = Y.p;
        return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : up(t.type))
    }

    function iv(t, e) {
        var n = Y.p;
        try {
            return Y.p = t, e()
        } finally {
            Y.p = n
        }
    }
    var bn = Math.random().toString(36).slice(2),
        te = "__reactFiber$" + bn,
        se = "__reactProps$" + bn,
        ba = "__reactContainer$" + bn,
        _r = "__reactEvents$" + bn,
        lv = "__reactListeners$" + bn,
        sv = "__reactHandles$" + bn,
        Rf = "__reactResources$" + bn,
        Ai = "__reactMarker$" + bn;

    function Ur(t) {
        delete t[te], delete t[se], delete t[_r], delete t[lv], delete t[sv]
    }

    function Sa(t) {
        var e = t[te];
        if (e) return e;
        for (var n = t.parentNode; n;) {
            if (e = n[ba] || n[te]) {
                if (n = e.alternate, e.child !== null || n !== null && n.child !== null)
                    for (t = Zm(t); t !== null;) {
                        if (n = t[te]) return n;
                        t = Zm(t)
                    }
                return e
            }
            t = n, n = t.parentNode
        }
        return null
    }

    function Ta(t) {
        if (t = t[te] || t[ba]) {
            var e = t.tag;
            if (e === 5 || e === 6 || e === 13 || e === 26 || e === 27 || e === 3) return t
        }
        return null
    }

    function Ei(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
        throw Error(r(33))
    }

    function Aa(t) {
        var e = t[Rf];
        return e || (e = t[Rf] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }), e
    }

    function Pt(t) {
        t[Ai] = !0
    }
    var Of = new Set,
        Vf = {};

    function Fn(t, e) {
        Ea(t, e), Ea(t + "Capture", e)
    }

    function Ea(t, e) {
        for (Vf[t] = e, t = 0; t < e.length; t++) Of.add(e[t])
    }
    var rv = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
        zf = {},
        Lf = {};

    function ov(t) {
        return jr.call(Lf, t) ? !0 : jr.call(zf, t) ? !1 : rv.test(t) ? Lf[t] = !0 : (zf[t] = !0, !1)
    }

    function Pl(t, e, n) {
        if (ov(e))
            if (n === null) t.removeAttribute(e);
            else {
                switch (typeof n) {
                    case "undefined":
                    case "function":
                    case "symbol":
                        t.removeAttribute(e);
                        return;
                    case "boolean":
                        var l = e.toLowerCase().slice(0, 5);
                        if (l !== "data-" && l !== "aria-") {
                            t.removeAttribute(e);
                            return
                        }
                }
                t.setAttribute(e, "" + n)
            }
    }

    function Ql(t, e, n) {
        if (n === null) t.removeAttribute(e);
        else {
            switch (typeof n) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    t.removeAttribute(e);
                    return
            }
            t.setAttribute(e, "" + n)
        }
    }

    function $e(t, e, n, l) {
        if (l === null) t.removeAttribute(n);
        else {
            switch (typeof l) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    t.removeAttribute(n);
                    return
            }
            t.setAttributeNS(e, n, "" + l)
        }
    }
    var Br, _f;

    function Ma(t) {
        if (Br === void 0) try {
            throw Error()
        } catch (n) {
            var e = n.stack.trim().match(/\n( *(at )?)/);
            Br = e && e[1] || "", _f = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : ""
        }
        return `
` + Br + t + _f
    }
    var Hr = !1;

    function Gr(t, e) {
        if (!t || Hr) return "";
        Hr = !0;
        var n = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var l = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (e) {
                            var G = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(G.prototype, "props", {
                                    set: function() {
                                        throw Error()
                                    }
                                }), typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(G, [])
                                } catch (R) {
                                    var j = R
                                }
                                Reflect.construct(t, [], G)
                            } else {
                                try {
                                    G.call()
                                } catch (R) {
                                    j = R
                                }
                                t.call(G.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (R) {
                                j = R
                            }(G = t()) && typeof G.catch == "function" && G.catch(function() {})
                        }
                    } catch (R) {
                        if (R && j && typeof R.stack == "string") return [R.stack, j.stack]
                    }
                    return [null, null]
                }
            };
            l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var o = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
            o && o.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var u = l.DetermineComponentFrameRoot(),
                g = u[0],
                x = u[1];
            if (g && x) {
                var T = g.split(`
`),
                    D = x.split(`
`);
                for (o = l = 0; l < T.length && !T[l].includes("DetermineComponentFrameRoot");) l++;
                for (; o < D.length && !D[o].includes("DetermineComponentFrameRoot");) o++;
                if (l === T.length || o === D.length)
                    for (l = T.length - 1, o = D.length - 1; 1 <= l && 0 <= o && T[l] !== D[o];) o--;
                for (; 1 <= l && 0 <= o; l--, o--)
                    if (T[l] !== D[o]) {
                        if (l !== 1 || o !== 1)
                            do
                                if (l--, o--, 0 > o || T[l] !== D[o]) {
                                    var L = `
` + T[l].replace(" at new ", " at ");
                                    return t.displayName && L.includes("<anonymous>") && (L = L.replace("<anonymous>", t.displayName)), L
                                } while (1 <= l && 0 <= o);
                        break
                    }
            }
        } finally {
            Hr = !1, Error.prepareStackTrace = n
        }
        return (n = t ? t.displayName || t.name : "") ? Ma(n) : ""
    }

    function uv(t) {
        switch (t.tag) {
            case 26:
            case 27:
            case 5:
                return Ma(t.type);
            case 16:
                return Ma("Lazy");
            case 13:
                return Ma("Suspense");
            case 19:
                return Ma("SuspenseList");
            case 0:
            case 15:
                return Gr(t.type, !1);
            case 11:
                return Gr(t.type.render, !1);
            case 1:
                return Gr(t.type, !0);
            case 31:
                return Ma("Activity");
            default:
                return ""
        }
    }

    function Uf(t) {
        try {
            var e = "";
            do e += uv(t), t = t.return; while (t);
            return e
        } catch (n) {
            return `
Error generating stack: ` + n.message + `
` + n.stack
        }
    }

    function Ae(t) {
        switch (typeof t) {
            case "bigint":
            case "boolean":
            case "number":
            case "string":
            case "undefined":
                return t;
            case "object":
                return t;
            default:
                return ""
        }
    }

    function Bf(t) {
        var e = t.type;
        return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio")
    }

    function cv(t) {
        var e = Bf(t) ? "checked" : "value",
            n = Object.getOwnPropertyDescriptor(t.constructor.prototype, e),
            l = "" + t[e];
        if (!t.hasOwnProperty(e) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
            var o = n.get,
                u = n.set;
            return Object.defineProperty(t, e, {
                configurable: !0,
                get: function() {
                    return o.call(this)
                },
                set: function(g) {
                    l = "" + g, u.call(this, g)
                }
            }), Object.defineProperty(t, e, {
                enumerable: n.enumerable
            }), {
                getValue: function() {
                    return l
                },
                setValue: function(g) {
                    l = "" + g
                },
                stopTracking: function() {
                    t._valueTracker = null, delete t[e]
                }
            }
        }
    }

    function Zl(t) {
        t._valueTracker || (t._valueTracker = cv(t))
    }

    function Hf(t) {
        if (!t) return !1;
        var e = t._valueTracker;
        if (!e) return !0;
        var n = e.getValue(),
            l = "";
        return t && (l = Bf(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== n ? (e.setValue(t), !0) : !1
    }

    function Fl(t) {
        if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
        try {
            return t.activeElement || t.body
        } catch {
            return t.body
        }
    }
    var fv = /[\n"\\]/g;

    function Ee(t) {
        return t.replace(fv, function(e) {
            return "\\" + e.charCodeAt(0).toString(16) + " "
        })
    }

    function qr(t, e, n, l, o, u, g, x) {
        t.name = "", g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? t.type = g : t.removeAttribute("type"), e != null ? g === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + Ae(e)) : t.value !== "" + Ae(e) && (t.value = "" + Ae(e)) : g !== "submit" && g !== "reset" || t.removeAttribute("value"), e != null ? kr(t, g, Ae(e)) : n != null ? kr(t, g, Ae(n)) : l != null && t.removeAttribute("value"), o == null && u != null && (t.defaultChecked = !!u), o != null && (t.checked = o && typeof o != "function" && typeof o != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? t.name = "" + Ae(x) : t.removeAttribute("name")
    }

    function Gf(t, e, n, l, o, u, g, x) {
        if (u != null && typeof u != "function" && typeof u != "symbol" && typeof u != "boolean" && (t.type = u), e != null || n != null) {
            if (!(u !== "submit" && u !== "reset" || e != null)) return;
            n = n != null ? "" + Ae(n) : "", e = e != null ? "" + Ae(e) : n, x || e === t.value || (t.value = e), t.defaultValue = e
        }
        l = l ?? o, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = x ? t.checked : !!l, t.defaultChecked = !!l, g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" && (t.name = g)
    }

    function kr(t, e, n) {
        e === "number" && Fl(t.ownerDocument) === t || t.defaultValue === "" + n || (t.defaultValue = "" + n)
    }

    function wa(t, e, n, l) {
        if (t = t.options, e) {
            e = {};
            for (var o = 0; o < n.length; o++) e["$" + n[o]] = !0;
            for (n = 0; n < t.length; n++) o = e.hasOwnProperty("$" + t[n].value), t[n].selected !== o && (t[n].selected = o), o && l && (t[n].defaultSelected = !0)
        } else {
            for (n = "" + Ae(n), e = null, o = 0; o < t.length; o++) {
                if (t[o].value === n) {
                    t[o].selected = !0, l && (t[o].defaultSelected = !0);
                    return
                }
                e !== null || t[o].disabled || (e = t[o])
            }
            e !== null && (e.selected = !0)
        }
    }

    function qf(t, e, n) {
        if (e != null && (e = "" + Ae(e), e !== t.value && (t.value = e), n == null)) {
            t.defaultValue !== e && (t.defaultValue = e);
            return
        }
        t.defaultValue = n != null ? "" + Ae(n) : ""
    }

    function kf(t, e, n, l) {
        if (e == null) {
            if (l != null) {
                if (n != null) throw Error(r(92));
                if (rt(l)) {
                    if (1 < l.length) throw Error(r(93));
                    l = l[0]
                }
                n = l
            }
            n == null && (n = ""), e = n
        }
        n = Ae(e), t.defaultValue = n, l = t.textContent, l === n && l !== "" && l !== null && (t.value = l)
    }

    function Na(t, e) {
        if (e) {
            var n = t.firstChild;
            if (n && n === t.lastChild && n.nodeType === 3) {
                n.nodeValue = e;
                return
            }
        }
        t.textContent = e
    }
    var hv = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));

    function Yf(t, e, n) {
        var l = e.indexOf("--") === 0;
        n == null || typeof n == "boolean" || n === "" ? l ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : l ? t.setProperty(e, n) : typeof n != "number" || n === 0 || hv.has(e) ? e === "float" ? t.cssFloat = n : t[e] = ("" + n).trim() : t[e] = n + "px"
    }

    function Xf(t, e, n) {
        if (e != null && typeof e != "object") throw Error(r(62));
        if (t = t.style, n != null) {
            for (var l in n) !n.hasOwnProperty(l) || e != null && e.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "");
            for (var o in e) l = e[o], e.hasOwnProperty(o) && n[o] !== l && Yf(t, o, l)
        } else
            for (var u in e) e.hasOwnProperty(u) && Yf(t, u, e[u])
    }

    function Yr(t) {
        if (t.indexOf("-") === -1) return !1;
        switch (t) {
            case "annotation-xml":
            case "color-profile":
            case "font-face":
            case "font-face-src":
            case "font-face-uri":
            case "font-face-format":
            case "font-face-name":
            case "missing-glyph":
                return !1;
            default:
                return !0
        }
    }
    var dv = new Map([
            ["acceptCharset", "accept-charset"],
            ["htmlFor", "for"],
            ["httpEquiv", "http-equiv"],
            ["crossOrigin", "crossorigin"],
            ["accentHeight", "accent-height"],
            ["alignmentBaseline", "alignment-baseline"],
            ["arabicForm", "arabic-form"],
            ["baselineShift", "baseline-shift"],
            ["capHeight", "cap-height"],
            ["clipPath", "clip-path"],
            ["clipRule", "clip-rule"],
            ["colorInterpolation", "color-interpolation"],
            ["colorInterpolationFilters", "color-interpolation-filters"],
            ["colorProfile", "color-profile"],
            ["colorRendering", "color-rendering"],
            ["dominantBaseline", "dominant-baseline"],
            ["enableBackground", "enable-background"],
            ["fillOpacity", "fill-opacity"],
            ["fillRule", "fill-rule"],
            ["floodColor", "flood-color"],
            ["floodOpacity", "flood-opacity"],
            ["fontFamily", "font-family"],
            ["fontSize", "font-size"],
            ["fontSizeAdjust", "font-size-adjust"],
            ["fontStretch", "font-stretch"],
            ["fontStyle", "font-style"],
            ["fontVariant", "font-variant"],
            ["fontWeight", "font-weight"],
            ["glyphName", "glyph-name"],
            ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
            ["glyphOrientationVertical", "glyph-orientation-vertical"],
            ["horizAdvX", "horiz-adv-x"],
            ["horizOriginX", "horiz-origin-x"],
            ["imageRendering", "image-rendering"],
            ["letterSpacing", "letter-spacing"],
            ["lightingColor", "lighting-color"],
            ["markerEnd", "marker-end"],
            ["markerMid", "marker-mid"],
            ["markerStart", "marker-start"],
            ["overlinePosition", "overline-position"],
            ["overlineThickness", "overline-thickness"],
            ["paintOrder", "paint-order"],
            ["panose-1", "panose-1"],
            ["pointerEvents", "pointer-events"],
            ["renderingIntent", "rendering-intent"],
            ["shapeRendering", "shape-rendering"],
            ["stopColor", "stop-color"],
            ["stopOpacity", "stop-opacity"],
            ["strikethroughPosition", "strikethrough-position"],
            ["strikethroughThickness", "strikethrough-thickness"],
            ["strokeDasharray", "stroke-dasharray"],
            ["strokeDashoffset", "stroke-dashoffset"],
            ["strokeLinecap", "stroke-linecap"],
            ["strokeLinejoin", "stroke-linejoin"],
            ["strokeMiterlimit", "stroke-miterlimit"],
            ["strokeOpacity", "stroke-opacity"],
            ["strokeWidth", "stroke-width"],
            ["textAnchor", "text-anchor"],
            ["textDecoration", "text-decoration"],
            ["textRendering", "text-rendering"],
            ["transformOrigin", "transform-origin"],
            ["underlinePosition", "underline-position"],
            ["underlineThickness", "underline-thickness"],
            ["unicodeBidi", "unicode-bidi"],
            ["unicodeRange", "unicode-range"],
            ["unitsPerEm", "units-per-em"],
            ["vAlphabetic", "v-alphabetic"],
            ["vHanging", "v-hanging"],
            ["vIdeographic", "v-ideographic"],
            ["vMathematical", "v-mathematical"],
            ["vectorEffect", "vector-effect"],
            ["vertAdvY", "vert-adv-y"],
            ["vertOriginX", "vert-origin-x"],
            ["vertOriginY", "vert-origin-y"],
            ["wordSpacing", "word-spacing"],
            ["writingMode", "writing-mode"],
            ["xmlnsXlink", "xmlns:xlink"],
            ["xHeight", "x-height"]
        ]),
        mv = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;

    function Jl(t) {
        return mv.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t
    }
    var Xr = null;

    function Kr(t) {
        return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t
    }
    var Ca = null,
        Da = null;

    function Kf(t) {
        var e = Ta(t);
        if (e && (t = e.stateNode)) {
            var n = t[se] || null;
            t: switch (t = e.stateNode, e.type) {
                case "input":
                    if (qr(t, n.value, n.defaultValue, n.defaultValue, n.checked, n.defaultChecked, n.type, n.name), e = n.name, n.type === "radio" && e != null) {
                        for (n = t; n.parentNode;) n = n.parentNode;
                        for (n = n.querySelectorAll('input[name="' + Ee("" + e) + '"][type="radio"]'), e = 0; e < n.length; e++) {
                            var l = n[e];
                            if (l !== t && l.form === t.form) {
                                var o = l[se] || null;
                                if (!o) throw Error(r(90));
                                qr(l, o.value, o.defaultValue, o.defaultValue, o.checked, o.defaultChecked, o.type, o.name)
                            }
                        }
                        for (e = 0; e < n.length; e++) l = n[e], l.form === t.form && Hf(l)
                    }
                    break t;
                case "textarea":
                    qf(t, n.value, n.defaultValue);
                    break t;
                case "select":
                    e = n.value, e != null && wa(t, !!n.multiple, e, !1)
            }
        }
    }
    var Pr = !1;

    function Pf(t, e, n) {
        if (Pr) return t(e, n);
        Pr = !0;
        try {
            var l = t(e);
            return l
        } finally {
            if (Pr = !1, (Ca !== null || Da !== null) && (Ls(), Ca && (e = Ca, t = Da, Da = Ca = null, Kf(e), t)))
                for (e = 0; e < t.length; e++) Kf(t[e])
        }
    }

    function Mi(t, e) {
        var n = t.stateNode;
        if (n === null) return null;
        var l = n[se] || null;
        if (l === null) return null;
        n = l[e];
        t: switch (e) {
            case "onClick":
            case "onClickCapture":
            case "onDoubleClick":
            case "onDoubleClickCapture":
            case "onMouseDown":
            case "onMouseDownCapture":
            case "onMouseMove":
            case "onMouseMoveCapture":
            case "onMouseUp":
            case "onMouseUpCapture":
            case "onMouseEnter":
                (l = !l.disabled) || (t = t.type, l = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !l;
                break t;
            default:
                t = !1
        }
        if (t) return null;
        if (n && typeof n != "function") throw Error(r(231, e, typeof n));
        return n
    }
    var We = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
        Qr = !1;
    if (We) try {
        var wi = {};
        Object.defineProperty(wi, "passive", {
            get: function() {
                Qr = !0
            }
        }), window.addEventListener("test", wi, wi), window.removeEventListener("test", wi, wi)
    } catch {
        Qr = !1
    }
    var Sn = null,
        Zr = null,
        $l = null;

    function Qf() {
        if ($l) return $l;
        var t, e = Zr,
            n = e.length,
            l, o = "value" in Sn ? Sn.value : Sn.textContent,
            u = o.length;
        for (t = 0; t < n && e[t] === o[t]; t++);
        var g = n - t;
        for (l = 1; l <= g && e[n - l] === o[u - l]; l++);
        return $l = o.slice(t, 1 < l ? 1 - l : void 0)
    }

    function Wl(t) {
        var e = t.keyCode;
        return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0
    }

    function Il() {
        return !0
    }

    function Zf() {
        return !1
    }

    function re(t) {
        function e(n, l, o, u, g) {
            this._reactName = n, this._targetInst = o, this.type = l, this.nativeEvent = u, this.target = g, this.currentTarget = null;
            for (var x in t) t.hasOwnProperty(x) && (n = t[x], this[x] = n ? n(u) : u[x]);
            return this.isDefaultPrevented = (u.defaultPrevented != null ? u.defaultPrevented : u.returnValue === !1) ? Il : Zf, this.isPropagationStopped = Zf, this
        }
        return y(e.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var n = this.nativeEvent;
                n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Il)
            },
            stopPropagation: function() {
                var n = this.nativeEvent;
                n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Il)
            },
            persist: function() {},
            isPersistent: Il
        }), e
    }
    var Jn = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: function(t) {
                return t.timeStamp || Date.now()
            },
            defaultPrevented: 0,
            isTrusted: 0
        },
        ts = re(Jn),
        Ni = y({}, Jn, {
            view: 0,
            detail: 0
        }),
        pv = re(Ni),
        Fr, Jr, Ci, es = y({}, Ni, {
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
            getModifierState: Wr,
            button: 0,
            buttons: 0,
            relatedTarget: function(t) {
                return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget
            },
            movementX: function(t) {
                return "movementX" in t ? t.movementX : (t !== Ci && (Ci && t.type === "mousemove" ? (Fr = t.screenX - Ci.screenX, Jr = t.screenY - Ci.screenY) : Jr = Fr = 0, Ci = t), Fr)
            },
            movementY: function(t) {
                return "movementY" in t ? t.movementY : Jr
            }
        }),
        Ff = re(es),
        gv = y({}, es, {
            dataTransfer: 0
        }),
        yv = re(gv),
        vv = y({}, Ni, {
            relatedTarget: 0
        }),
        $r = re(vv),
        xv = y({}, Jn, {
            animationName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }),
        bv = re(xv),
        Sv = y({}, Jn, {
            clipboardData: function(t) {
                return "clipboardData" in t ? t.clipboardData : window.clipboardData
            }
        }),
        Tv = re(Sv),
        Av = y({}, Jn, {
            data: 0
        }),
        Jf = re(Av),
        Ev = {
            Esc: "Escape",
            Spacebar: " ",
            Left: "ArrowLeft",
            Up: "ArrowUp",
            Right: "ArrowRight",
            Down: "ArrowDown",
            Del: "Delete",
            Win: "OS",
            Menu: "ContextMenu",
            Apps: "ContextMenu",
            Scroll: "ScrollLock",
            MozPrintableKey: "Unidentified"
        },
        Mv = {
            8: "Backspace",
            9: "Tab",
            12: "Clear",
            13: "Enter",
            16: "Shift",
            17: "Control",
            18: "Alt",
            19: "Pause",
            20: "CapsLock",
            27: "Escape",
            32: " ",
            33: "PageUp",
            34: "PageDown",
            35: "End",
            36: "Home",
            37: "ArrowLeft",
            38: "ArrowUp",
            39: "ArrowRight",
            40: "ArrowDown",
            45: "Insert",
            46: "Delete",
            112: "F1",
            113: "F2",
            114: "F3",
            115: "F4",
            116: "F5",
            117: "F6",
            118: "F7",
            119: "F8",
            120: "F9",
            121: "F10",
            122: "F11",
            123: "F12",
            144: "NumLock",
            145: "ScrollLock",
            224: "Meta"
        },
        wv = {
            Alt: "altKey",
            Control: "ctrlKey",
            Meta: "metaKey",
            Shift: "shiftKey"
        };

    function Nv(t) {
        var e = this.nativeEvent;
        return e.getModifierState ? e.getModifierState(t) : (t = wv[t]) ? !!e[t] : !1
    }

    function Wr() {
        return Nv
    }
    var Cv = y({}, Ni, {
            key: function(t) {
                if (t.key) {
                    var e = Ev[t.key] || t.key;
                    if (e !== "Unidentified") return e
                }
                return t.type === "keypress" ? (t = Wl(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? Mv[t.keyCode] || "Unidentified" : ""
            },
            code: 0,
            location: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            repeat: 0,
            locale: 0,
            getModifierState: Wr,
            charCode: function(t) {
                return t.type === "keypress" ? Wl(t) : 0
            },
            keyCode: function(t) {
                return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
            },
            which: function(t) {
                return t.type === "keypress" ? Wl(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
            }
        }),
        Dv = re(Cv),
        jv = y({}, es, {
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
        }),
        $f = re(jv),
        Rv = y({}, Ni, {
            touches: 0,
            targetTouches: 0,
            changedTouches: 0,
            altKey: 0,
            metaKey: 0,
            ctrlKey: 0,
            shiftKey: 0,
            getModifierState: Wr
        }),
        Ov = re(Rv),
        Vv = y({}, Jn, {
            propertyName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }),
        zv = re(Vv),
        Lv = y({}, es, {
            deltaX: function(t) {
                return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0
            },
            deltaY: function(t) {
                return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0
            },
            deltaZ: 0,
            deltaMode: 0
        }),
        _v = re(Lv),
        Uv = y({}, Jn, {
            newState: 0,
            oldState: 0
        }),
        Bv = re(Uv),
        Hv = [9, 13, 27, 32],
        Ir = We && "CompositionEvent" in window,
        Di = null;
    We && "documentMode" in document && (Di = document.documentMode);
    var Gv = We && "TextEvent" in window && !Di,
        Wf = We && (!Ir || Di && 8 < Di && 11 >= Di),
        If = " ",
        th = !1;

    function eh(t, e) {
        switch (t) {
            case "keyup":
                return Hv.indexOf(e.keyCode) !== -1;
            case "keydown":
                return e.keyCode !== 229;
            case "keypress":
            case "mousedown":
            case "focusout":
                return !0;
            default:
                return !1
        }
    }

    function nh(t) {
        return t = t.detail, typeof t == "object" && "data" in t ? t.data : null
    }
    var ja = !1;

    function qv(t, e) {
        switch (t) {
            case "compositionend":
                return nh(e);
            case "keypress":
                return e.which !== 32 ? null : (th = !0, If);
            case "textInput":
                return t = e.data, t === If && th ? null : t;
            default:
                return null
        }
    }

    function kv(t, e) {
        if (ja) return t === "compositionend" || !Ir && eh(t, e) ? (t = Qf(), $l = Zr = Sn = null, ja = !1, t) : null;
        switch (t) {
            case "paste":
                return null;
            case "keypress":
                if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
                    if (e.char && 1 < e.char.length) return e.char;
                    if (e.which) return String.fromCharCode(e.which)
                }
                return null;
            case "compositionend":
                return Wf && e.locale !== "ko" ? null : e.data;
            default:
                return null
        }
    }
    var Yv = {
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

    function ah(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e === "input" ? !!Yv[t.type] : e === "textarea"
    }

    function ih(t, e, n, l) {
        Ca ? Da ? Da.push(l) : Da = [l] : Ca = l, e = qs(e, "onChange"), 0 < e.length && (n = new ts("onChange", "change", null, n, l), t.push({
            event: n,
            listeners: e
        }))
    }
    var ji = null,
        Ri = null;

    function Xv(t) {
        Bm(t, 0)
    }

    function ns(t) {
        var e = Ei(t);
        if (Hf(e)) return t
    }

    function lh(t, e) {
        if (t === "change") return e
    }
    var sh = !1;
    if (We) {
        var to;
        if (We) {
            var eo = "oninput" in document;
            if (!eo) {
                var rh = document.createElement("div");
                rh.setAttribute("oninput", "return;"), eo = typeof rh.oninput == "function"
            }
            to = eo
        } else to = !1;
        sh = to && (!document.documentMode || 9 < document.documentMode)
    }

    function oh() {
        ji && (ji.detachEvent("onpropertychange", uh), Ri = ji = null)
    }

    function uh(t) {
        if (t.propertyName === "value" && ns(Ri)) {
            var e = [];
            ih(e, Ri, t, Kr(t)), Pf(Xv, e)
        }
    }

    function Kv(t, e, n) {
        t === "focusin" ? (oh(), ji = e, Ri = n, ji.attachEvent("onpropertychange", uh)) : t === "focusout" && oh()
    }

    function Pv(t) {
        if (t === "selectionchange" || t === "keyup" || t === "keydown") return ns(Ri)
    }

    function Qv(t, e) {
        if (t === "click") return ns(e)
    }

    function Zv(t, e) {
        if (t === "input" || t === "change") return ns(e)
    }

    function Fv(t, e) {
        return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e
    }
    var pe = typeof Object.is == "function" ? Object.is : Fv;

    function Oi(t, e) {
        if (pe(t, e)) return !0;
        if (typeof t != "object" || t === null || typeof e != "object" || e === null) return !1;
        var n = Object.keys(t),
            l = Object.keys(e);
        if (n.length !== l.length) return !1;
        for (l = 0; l < n.length; l++) {
            var o = n[l];
            if (!jr.call(e, o) || !pe(t[o], e[o])) return !1
        }
        return !0
    }

    function ch(t) {
        for (; t && t.firstChild;) t = t.firstChild;
        return t
    }

    function fh(t, e) {
        var n = ch(t);
        t = 0;
        for (var l; n;) {
            if (n.nodeType === 3) {
                if (l = t + n.textContent.length, t <= e && l >= e) return {
                    node: n,
                    offset: e - t
                };
                t = l
            }
            t: {
                for (; n;) {
                    if (n.nextSibling) {
                        n = n.nextSibling;
                        break t
                    }
                    n = n.parentNode
                }
                n = void 0
            }
            n = ch(n)
        }
    }

    function hh(t, e) {
        return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? hh(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1
    }

    function dh(t) {
        t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
        for (var e = Fl(t.document); e instanceof t.HTMLIFrameElement;) {
            try {
                var n = typeof e.contentWindow.location.href == "string"
            } catch {
                n = !1
            }
            if (n) t = e.contentWindow;
            else break;
            e = Fl(t.document)
        }
        return e
    }

    function no(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true")
    }
    var Jv = We && "documentMode" in document && 11 >= document.documentMode,
        Ra = null,
        ao = null,
        Vi = null,
        io = !1;

    function mh(t, e, n) {
        var l = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
        io || Ra == null || Ra !== Fl(l) || (l = Ra, "selectionStart" in l && no(l) ? l = {
            start: l.selectionStart,
            end: l.selectionEnd
        } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset
        }), Vi && Oi(Vi, l) || (Vi = l, l = qs(ao, "onSelect"), 0 < l.length && (e = new ts("onSelect", "select", null, e, n), t.push({
            event: e,
            listeners: l
        }), e.target = Ra)))
    }

    function $n(t, e) {
        var n = {};
        return n[t.toLowerCase()] = e.toLowerCase(), n["Webkit" + t] = "webkit" + e, n["Moz" + t] = "moz" + e, n
    }
    var Oa = {
            animationend: $n("Animation", "AnimationEnd"),
            animationiteration: $n("Animation", "AnimationIteration"),
            animationstart: $n("Animation", "AnimationStart"),
            transitionrun: $n("Transition", "TransitionRun"),
            transitionstart: $n("Transition", "TransitionStart"),
            transitioncancel: $n("Transition", "TransitionCancel"),
            transitionend: $n("Transition", "TransitionEnd")
        },
        lo = {},
        ph = {};
    We && (ph = document.createElement("div").style, "AnimationEvent" in window || (delete Oa.animationend.animation, delete Oa.animationiteration.animation, delete Oa.animationstart.animation), "TransitionEvent" in window || delete Oa.transitionend.transition);

    function Wn(t) {
        if (lo[t]) return lo[t];
        if (!Oa[t]) return t;
        var e = Oa[t],
            n;
        for (n in e)
            if (e.hasOwnProperty(n) && n in ph) return lo[t] = e[n];
        return t
    }
    var gh = Wn("animationend"),
        yh = Wn("animationiteration"),
        vh = Wn("animationstart"),
        $v = Wn("transitionrun"),
        Wv = Wn("transitionstart"),
        Iv = Wn("transitioncancel"),
        xh = Wn("transitionend"),
        bh = new Map,
        so = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    so.push("scrollEnd");

    function Ue(t, e) {
        bh.set(t, e), Fn(e, [t])
    }
    var Sh = new WeakMap;

    function Me(t, e) {
        if (typeof t == "object" && t !== null) {
            var n = Sh.get(t);
            return n !== void 0 ? n : (e = {
                value: t,
                source: e,
                stack: Uf(e)
            }, Sh.set(t, e), e)
        }
        return {
            value: t,
            source: e,
            stack: Uf(e)
        }
    }
    var we = [],
        Va = 0,
        ro = 0;

    function as() {
        for (var t = Va, e = ro = Va = 0; e < t;) {
            var n = we[e];
            we[e++] = null;
            var l = we[e];
            we[e++] = null;
            var o = we[e];
            we[e++] = null;
            var u = we[e];
            if (we[e++] = null, l !== null && o !== null) {
                var g = l.pending;
                g === null ? o.next = o : (o.next = g.next, g.next = o), l.pending = o
            }
            u !== 0 && Th(n, o, u)
        }
    }

    function is(t, e, n, l) {
        we[Va++] = t, we[Va++] = e, we[Va++] = n, we[Va++] = l, ro |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l)
    }

    function oo(t, e, n, l) {
        return is(t, e, n, l), ls(t)
    }

    function za(t, e) {
        return is(t, null, null, e), ls(t)
    }

    function Th(t, e, n) {
        t.lanes |= n;
        var l = t.alternate;
        l !== null && (l.lanes |= n);
        for (var o = !1, u = t.return; u !== null;) u.childLanes |= n, l = u.alternate, l !== null && (l.childLanes |= n), u.tag === 22 && (t = u.stateNode, t === null || t._visibility & 1 || (o = !0)), t = u, u = u.return;
        return t.tag === 3 ? (u = t.stateNode, o && e !== null && (o = 31 - me(n), t = u.hiddenUpdates, l = t[o], l === null ? t[o] = [e] : l.push(e), e.lane = n | 536870912), u) : null
    }

    function ls(t) {
        if (50 < il) throw il = 0, pu = null, Error(r(185));
        for (var e = t.return; e !== null;) t = e, e = t.return;
        return t.tag === 3 ? t.stateNode : null
    }
    var La = {};

    function tx(t, e, n, l) {
        this.tag = t, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
    }

    function ge(t, e, n, l) {
        return new tx(t, e, n, l)
    }

    function uo(t) {
        return t = t.prototype, !(!t || !t.isReactComponent)
    }

    function Ie(t, e) {
        var n = t.alternate;
        return n === null ? (n = ge(t.tag, e, t.key, t.mode), n.elementType = t.elementType, n.type = t.type, n.stateNode = t.stateNode, n.alternate = t, t.alternate = n) : (n.pendingProps = e, n.type = t.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = t.flags & 65011712, n.childLanes = t.childLanes, n.lanes = t.lanes, n.child = t.child, n.memoizedProps = t.memoizedProps, n.memoizedState = t.memoizedState, n.updateQueue = t.updateQueue, e = t.dependencies, n.dependencies = e === null ? null : {
            lanes: e.lanes,
            firstContext: e.firstContext
        }, n.sibling = t.sibling, n.index = t.index, n.ref = t.ref, n.refCleanup = t.refCleanup, n
    }

    function Ah(t, e) {
        t.flags &= 65011714;
        var n = t.alternate;
        return n === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = n.childLanes, t.lanes = n.lanes, t.child = n.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = n.memoizedProps, t.memoizedState = n.memoizedState, t.updateQueue = n.updateQueue, t.type = n.type, e = n.dependencies, t.dependencies = e === null ? null : {
            lanes: e.lanes,
            firstContext: e.firstContext
        }), t
    }

    function ss(t, e, n, l, o, u) {
        var g = 0;
        if (l = t, typeof t == "function") uo(t) && (g = 1);
        else if (typeof t == "string") g = nb(t, n, tt.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
        else t: switch (t) {
            case st:
                return t = ge(31, n, e, o), t.elementType = st, t.lanes = u, t;
            case O:
                return In(n.children, o, u, e);
            case U:
                g = 8, o |= 24;
                break;
            case z:
                return t = ge(12, n, e, o | 2), t.elementType = z, t.lanes = u, t;
            case X:
                return t = ge(13, n, e, o), t.elementType = X, t.lanes = u, t;
            case $:
                return t = ge(19, n, e, o), t.elementType = $, t.lanes = u, t;
            default:
                if (typeof t == "object" && t !== null) switch (t.$$typeof) {
                    case _:
                    case q:
                        g = 10;
                        break t;
                    case B:
                        g = 9;
                        break t;
                    case J:
                        g = 11;
                        break t;
                    case W:
                        g = 14;
                        break t;
                    case Z:
                        g = 16, l = null;
                        break t
                }
                g = 29, n = Error(r(130, t === null ? "null" : typeof t, "")), l = null
        }
        return e = ge(g, n, e, o), e.elementType = t, e.type = l, e.lanes = u, e
    }

    function In(t, e, n, l) {
        return t = ge(7, t, l, e), t.lanes = n, t
    }

    function co(t, e, n) {
        return t = ge(6, t, null, e), t.lanes = n, t
    }

    function fo(t, e, n) {
        return e = ge(4, t.children !== null ? t.children : [], t.key, e), e.lanes = n, e.stateNode = {
            containerInfo: t.containerInfo,
            pendingChildren: null,
            implementation: t.implementation
        }, e
    }
    var _a = [],
        Ua = 0,
        rs = null,
        os = 0,
        Ne = [],
        Ce = 0,
        ta = null,
        tn = 1,
        en = "";

    function ea(t, e) {
        _a[Ua++] = os, _a[Ua++] = rs, rs = t, os = e
    }

    function Eh(t, e, n) {
        Ne[Ce++] = tn, Ne[Ce++] = en, Ne[Ce++] = ta, ta = t;
        var l = tn;
        t = en;
        var o = 32 - me(l) - 1;
        l &= ~(1 << o), n += 1;
        var u = 32 - me(e) + o;
        if (30 < u) {
            var g = o - o % 5;
            u = (l & (1 << g) - 1).toString(32), l >>= g, o -= g, tn = 1 << 32 - me(e) + o | n << o | l, en = u + t
        } else tn = 1 << u | n << o | l, en = t
    }

    function ho(t) {
        t.return !== null && (ea(t, 1), Eh(t, 1, 0))
    }

    function mo(t) {
        for (; t === rs;) rs = _a[--Ua], _a[Ua] = null, os = _a[--Ua], _a[Ua] = null;
        for (; t === ta;) ta = Ne[--Ce], Ne[Ce] = null, en = Ne[--Ce], Ne[Ce] = null, tn = Ne[--Ce], Ne[Ce] = null
    }
    var ie = null,
        zt = null,
        vt = !1,
        na = null,
        ke = !1,
        po = Error(r(519));

    function aa(t) {
        var e = Error(r(418, ""));
        throw _i(Me(e, t)), po
    }

    function Mh(t) {
        var e = t.stateNode,
            n = t.type,
            l = t.memoizedProps;
        switch (e[te] = t, e[se] = l, n) {
            case "dialog":
                dt("cancel", e), dt("close", e);
                break;
            case "iframe":
            case "object":
            case "embed":
                dt("load", e);
                break;
            case "video":
            case "audio":
                for (n = 0; n < sl.length; n++) dt(sl[n], e);
                break;
            case "source":
                dt("error", e);
                break;
            case "img":
            case "image":
            case "link":
                dt("error", e), dt("load", e);
                break;
            case "details":
                dt("toggle", e);
                break;
            case "input":
                dt("invalid", e), Gf(e, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, !0), Zl(e);
                break;
            case "select":
                dt("invalid", e);
                break;
            case "textarea":
                dt("invalid", e), kf(e, l.value, l.defaultValue, l.children), Zl(e)
        }
        n = l.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || e.textContent === "" + n || l.suppressHydrationWarning === !0 || km(e.textContent, n) ? (l.popover != null && (dt("beforetoggle", e), dt("toggle", e)), l.onScroll != null && dt("scroll", e), l.onScrollEnd != null && dt("scrollend", e), l.onClick != null && (e.onclick = ks), e = !0) : e = !1, e || aa(t)
    }

    function wh(t) {
        for (ie = t.return; ie;) switch (ie.tag) {
            case 5:
            case 13:
                ke = !1;
                return;
            case 27:
            case 3:
                ke = !0;
                return;
            default:
                ie = ie.return
        }
    }

    function zi(t) {
        if (t !== ie) return !1;
        if (!vt) return wh(t), vt = !0, !1;
        var e = t.tag,
            n;
        if ((n = e !== 3 && e !== 27) && ((n = e === 5) && (n = t.type, n = !(n !== "form" && n !== "button") || Ru(t.type, t.memoizedProps)), n = !n), n && zt && aa(t), wh(t), e === 13) {
            if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
            t: {
                for (t = t.nextSibling, e = 0; t;) {
                    if (t.nodeType === 8)
                        if (n = t.data, n === "/$") {
                            if (e === 0) {
                                zt = He(t.nextSibling);
                                break t
                            }
                            e--
                        } else n !== "$" && n !== "$!" && n !== "$?" || e++;
                    t = t.nextSibling
                }
                zt = null
            }
        } else e === 27 ? (e = zt, Un(t.type) ? (t = Lu, Lu = null, zt = t) : zt = e) : zt = ie ? He(t.stateNode.nextSibling) : null;
        return !0
    }

    function Li() {
        zt = ie = null, vt = !1
    }

    function Nh() {
        var t = na;
        return t !== null && (ce === null ? ce = t : ce.push.apply(ce, t), na = null), t
    }

    function _i(t) {
        na === null ? na = [t] : na.push(t)
    }
    var go = k(null),
        ia = null,
        nn = null;

    function Tn(t, e, n) {
        K(go, e._currentValue), e._currentValue = n
    }

    function an(t) {
        t._currentValue = go.current, Q(go)
    }

    function yo(t, e, n) {
        for (; t !== null;) {
            var l = t.alternate;
            if ((t.childLanes & e) !== e ? (t.childLanes |= e, l !== null && (l.childLanes |= e)) : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e), t === n) break;
            t = t.return
        }
    }

    function vo(t, e, n, l) {
        var o = t.child;
        for (o !== null && (o.return = t); o !== null;) {
            var u = o.dependencies;
            if (u !== null) {
                var g = o.child;
                u = u.firstContext;
                t: for (; u !== null;) {
                    var x = u;
                    u = o;
                    for (var T = 0; T < e.length; T++)
                        if (x.context === e[T]) {
                            u.lanes |= n, x = u.alternate, x !== null && (x.lanes |= n), yo(u.return, n, t), l || (g = null);
                            break t
                        } u = x.next
                }
            } else if (o.tag === 18) {
                if (g = o.return, g === null) throw Error(r(341));
                g.lanes |= n, u = g.alternate, u !== null && (u.lanes |= n), yo(g, n, t), g = null
            } else g = o.child;
            if (g !== null) g.return = o;
            else
                for (g = o; g !== null;) {
                    if (g === t) {
                        g = null;
                        break
                    }
                    if (o = g.sibling, o !== null) {
                        o.return = g.return, g = o;
                        break
                    }
                    g = g.return
                }
            o = g
        }
    }

    function Ui(t, e, n, l) {
        t = null;
        for (var o = e, u = !1; o !== null;) {
            if (!u) {
                if ((o.flags & 524288) !== 0) u = !0;
                else if ((o.flags & 262144) !== 0) break
            }
            if (o.tag === 10) {
                var g = o.alternate;
                if (g === null) throw Error(r(387));
                if (g = g.memoizedProps, g !== null) {
                    var x = o.type;
                    pe(o.pendingProps.value, g.value) || (t !== null ? t.push(x) : t = [x])
                }
            } else if (o === he.current) {
                if (g = o.alternate, g === null) throw Error(r(387));
                g.memoizedState.memoizedState !== o.memoizedState.memoizedState && (t !== null ? t.push(hl) : t = [hl])
            }
            o = o.return
        }
        t !== null && vo(e, t, n, l), e.flags |= 262144
    }

    function us(t) {
        for (t = t.firstContext; t !== null;) {
            if (!pe(t.context._currentValue, t.memoizedValue)) return !0;
            t = t.next
        }
        return !1
    }

    function la(t) {
        ia = t, nn = null, t = t.dependencies, t !== null && (t.firstContext = null)
    }

    function ee(t) {
        return Ch(ia, t)
    }

    function cs(t, e) {
        return ia === null && la(t), Ch(t, e)
    }

    function Ch(t, e) {
        var n = e._currentValue;
        if (e = {
                context: e,
                memoizedValue: n,
                next: null
            }, nn === null) {
            if (t === null) throw Error(r(308));
            nn = e, t.dependencies = {
                lanes: 0,
                firstContext: e
            }, t.flags |= 524288
        } else nn = nn.next = e;
        return n
    }
    var ex = typeof AbortController < "u" ? AbortController : function() {
            var t = [],
                e = this.signal = {
                    aborted: !1,
                    addEventListener: function(n, l) {
                        t.push(l)
                    }
                };
            this.abort = function() {
                e.aborted = !0, t.forEach(function(n) {
                    return n()
                })
            }
        },
        nx = a.unstable_scheduleCallback,
        ax = a.unstable_NormalPriority,
        Yt = {
            $$typeof: q,
            Consumer: null,
            Provider: null,
            _currentValue: null,
            _currentValue2: null,
            _threadCount: 0
        };

    function xo() {
        return {
            controller: new ex,
            data: new Map,
            refCount: 0
        }
    }

    function Bi(t) {
        t.refCount--, t.refCount === 0 && nx(ax, function() {
            t.controller.abort()
        })
    }
    var Hi = null,
        bo = 0,
        Ba = 0,
        Ha = null;

    function ix(t, e) {
        if (Hi === null) {
            var n = Hi = [];
            bo = 0, Ba = Tu(), Ha = {
                status: "pending",
                value: void 0,
                then: function(l) {
                    n.push(l)
                }
            }
        }
        return bo++, e.then(Dh, Dh), e
    }

    function Dh() {
        if (--bo === 0 && Hi !== null) {
            Ha !== null && (Ha.status = "fulfilled");
            var t = Hi;
            Hi = null, Ba = 0, Ha = null;
            for (var e = 0; e < t.length; e++)(0, t[e])()
        }
    }

    function lx(t, e) {
        var n = [],
            l = {
                status: "pending",
                value: null,
                reason: null,
                then: function(o) {
                    n.push(o)
                }
            };
        return t.then(function() {
            l.status = "fulfilled", l.value = e;
            for (var o = 0; o < n.length; o++)(0, n[o])(e)
        }, function(o) {
            for (l.status = "rejected", l.reason = o, o = 0; o < n.length; o++)(0, n[o])(void 0)
        }), l
    }
    var jh = V.S;
    V.S = function(t, e) {
        typeof e == "object" && e !== null && typeof e.then == "function" && ix(t, e), jh !== null && jh(t, e)
    };
    var sa = k(null);

    function So() {
        var t = sa.current;
        return t !== null ? t : Mt.pooledCache
    }

    function fs(t, e) {
        e === null ? K(sa, sa.current) : K(sa, e.pool)
    }

    function Rh() {
        var t = So();
        return t === null ? null : {
            parent: Yt._currentValue,
            pool: t
        }
    }
    var Gi = Error(r(460)),
        Oh = Error(r(474)),
        hs = Error(r(542)),
        To = {
            then: function() {}
        };

    function Vh(t) {
        return t = t.status, t === "fulfilled" || t === "rejected"
    }

    function ds() {}

    function zh(t, e, n) {
        switch (n = t[n], n === void 0 ? t.push(e) : n !== e && (e.then(ds, ds), e = n), e.status) {
            case "fulfilled":
                return e.value;
            case "rejected":
                throw t = e.reason, _h(t), t;
            default:
                if (typeof e.status == "string") e.then(ds, ds);
                else {
                    if (t = Mt, t !== null && 100 < t.shellSuspendCounter) throw Error(r(482));
                    t = e, t.status = "pending", t.then(function(l) {
                        if (e.status === "pending") {
                            var o = e;
                            o.status = "fulfilled", o.value = l
                        }
                    }, function(l) {
                        if (e.status === "pending") {
                            var o = e;
                            o.status = "rejected", o.reason = l
                        }
                    })
                }
                switch (e.status) {
                    case "fulfilled":
                        return e.value;
                    case "rejected":
                        throw t = e.reason, _h(t), t
                }
                throw qi = e, Gi
        }
    }
    var qi = null;

    function Lh() {
        if (qi === null) throw Error(r(459));
        var t = qi;
        return qi = null, t
    }

    function _h(t) {
        if (t === Gi || t === hs) throw Error(r(483))
    }
    var An = !1;

    function Ao(t) {
        t.updateQueue = {
            baseState: t.memoizedState,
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

    function Eo(t, e) {
        t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null
        })
    }

    function En(t) {
        return {
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }

    function Mn(t, e, n) {
        var l = t.updateQueue;
        if (l === null) return null;
        if (l = l.shared, (xt & 2) !== 0) {
            var o = l.pending;
            return o === null ? e.next = e : (e.next = o.next, o.next = e), l.pending = e, e = ls(t), Th(t, null, n), e
        }
        return is(t, l, e, n), ls(t)
    }

    function ki(t, e, n) {
        if (e = e.updateQueue, e !== null && (e = e.shared, (n & 4194048) !== 0)) {
            var l = e.lanes;
            l &= t.pendingLanes, n |= l, e.lanes = n, Df(t, n)
        }
    }

    function Mo(t, e) {
        var n = t.updateQueue,
            l = t.alternate;
        if (l !== null && (l = l.updateQueue, n === l)) {
            var o = null,
                u = null;
            if (n = n.firstBaseUpdate, n !== null) {
                do {
                    var g = {
                        lane: n.lane,
                        tag: n.tag,
                        payload: n.payload,
                        callback: null,
                        next: null
                    };
                    u === null ? o = u = g : u = u.next = g, n = n.next
                } while (n !== null);
                u === null ? o = u = e : u = u.next = e
            } else o = u = e;
            n = {
                baseState: l.baseState,
                firstBaseUpdate: o,
                lastBaseUpdate: u,
                shared: l.shared,
                callbacks: l.callbacks
            }, t.updateQueue = n;
            return
        }
        t = n.lastBaseUpdate, t === null ? n.firstBaseUpdate = e : t.next = e, n.lastBaseUpdate = e
    }
    var wo = !1;

    function Yi() {
        if (wo) {
            var t = Ha;
            if (t !== null) throw t
        }
    }

    function Xi(t, e, n, l) {
        wo = !1;
        var o = t.updateQueue;
        An = !1;
        var u = o.firstBaseUpdate,
            g = o.lastBaseUpdate,
            x = o.shared.pending;
        if (x !== null) {
            o.shared.pending = null;
            var T = x,
                D = T.next;
            T.next = null, g === null ? u = D : g.next = D, g = T;
            var L = t.alternate;
            L !== null && (L = L.updateQueue, x = L.lastBaseUpdate, x !== g && (x === null ? L.firstBaseUpdate = D : x.next = D, L.lastBaseUpdate = T))
        }
        if (u !== null) {
            var G = o.baseState;
            g = 0, L = D = T = null, x = u;
            do {
                var j = x.lane & -536870913,
                    R = j !== x.lane;
                if (R ? (mt & j) === j : (l & j) === j) {
                    j !== 0 && j === Ba && (wo = !0), L !== null && (L = L.next = {
                        lane: 0,
                        tag: x.tag,
                        payload: x.payload,
                        callback: null,
                        next: null
                    });
                    t: {
                        var at = t,
                            et = x;j = e;
                        var At = n;
                        switch (et.tag) {
                            case 1:
                                if (at = et.payload, typeof at == "function") {
                                    G = at.call(At, G, j);
                                    break t
                                }
                                G = at;
                                break t;
                            case 3:
                                at.flags = at.flags & -65537 | 128;
                            case 0:
                                if (at = et.payload, j = typeof at == "function" ? at.call(At, G, j) : at, j == null) break t;
                                G = y({}, G, j);
                                break t;
                            case 2:
                                An = !0
                        }
                    }
                    j = x.callback, j !== null && (t.flags |= 64, R && (t.flags |= 8192), R = o.callbacks, R === null ? o.callbacks = [j] : R.push(j))
                } else R = {
                    lane: j,
                    tag: x.tag,
                    payload: x.payload,
                    callback: x.callback,
                    next: null
                }, L === null ? (D = L = R, T = G) : L = L.next = R, g |= j;
                if (x = x.next, x === null) {
                    if (x = o.shared.pending, x === null) break;
                    R = x, x = R.next, R.next = null, o.lastBaseUpdate = R, o.shared.pending = null
                }
            } while (!0);
            L === null && (T = G), o.baseState = T, o.firstBaseUpdate = D, o.lastBaseUpdate = L, u === null && (o.shared.lanes = 0), Vn |= g, t.lanes = g, t.memoizedState = G
        }
    }

    function Uh(t, e) {
        if (typeof t != "function") throw Error(r(191, t));
        t.call(e)
    }

    function Bh(t, e) {
        var n = t.callbacks;
        if (n !== null)
            for (t.callbacks = null, t = 0; t < n.length; t++) Uh(n[t], e)
    }
    var Ga = k(null),
        ms = k(0);

    function Hh(t, e) {
        t = fn, K(ms, t), K(Ga, e), fn = t | e.baseLanes
    }

    function No() {
        K(ms, fn), K(Ga, Ga.current)
    }

    function Co() {
        fn = ms.current, Q(Ga), Q(ms)
    }
    var wn = 0,
        ut = null,
        St = null,
        Gt = null,
        ps = !1,
        qa = !1,
        ra = !1,
        gs = 0,
        Ki = 0,
        ka = null,
        sx = 0;

    function Ut() {
        throw Error(r(321))
    }

    function Do(t, e) {
        if (e === null) return !1;
        for (var n = 0; n < e.length && n < t.length; n++)
            if (!pe(t[n], e[n])) return !1;
        return !0
    }

    function jo(t, e, n, l, o, u) {
        return wn = u, ut = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, V.H = t === null || t.memoizedState === null ? Td : Ad, ra = !1, u = n(l, o), ra = !1, qa && (u = qh(e, n, l, o)), Gh(t), u
    }

    function Gh(t) {
        V.H = Ts;
        var e = St !== null && St.next !== null;
        if (wn = 0, Gt = St = ut = null, ps = !1, Ki = 0, ka = null, e) throw Error(r(300));
        t === null || Qt || (t = t.dependencies, t !== null && us(t) && (Qt = !0))
    }

    function qh(t, e, n, l) {
        ut = t;
        var o = 0;
        do {
            if (qa && (ka = null), Ki = 0, qa = !1, 25 <= o) throw Error(r(301));
            if (o += 1, Gt = St = null, t.updateQueue != null) {
                var u = t.updateQueue;
                u.lastEffect = null, u.events = null, u.stores = null, u.memoCache != null && (u.memoCache.index = 0)
            }
            V.H = dx, u = e(n, l)
        } while (qa);
        return u
    }

    function rx() {
        var t = V.H,
            e = t.useState()[0];
        return e = typeof e.then == "function" ? Pi(e) : e, t = t.useState()[0], (St !== null ? St.memoizedState : null) !== t && (ut.flags |= 1024), e
    }

    function Ro() {
        var t = gs !== 0;
        return gs = 0, t
    }

    function Oo(t, e, n) {
        e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~n
    }

    function Vo(t) {
        if (ps) {
            for (t = t.memoizedState; t !== null;) {
                var e = t.queue;
                e !== null && (e.pending = null), t = t.next
            }
            ps = !1
        }
        wn = 0, Gt = St = ut = null, qa = !1, Ki = gs = 0, ka = null
    }

    function oe() {
        var t = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Gt === null ? ut.memoizedState = Gt = t : Gt = Gt.next = t, Gt
    }

    function qt() {
        if (St === null) {
            var t = ut.alternate;
            t = t !== null ? t.memoizedState : null
        } else t = St.next;
        var e = Gt === null ? ut.memoizedState : Gt.next;
        if (e !== null) Gt = e, St = t;
        else {
            if (t === null) throw ut.alternate === null ? Error(r(467)) : Error(r(310));
            St = t, t = {
                memoizedState: St.memoizedState,
                baseState: St.baseState,
                baseQueue: St.baseQueue,
                queue: St.queue,
                next: null
            }, Gt === null ? ut.memoizedState = Gt = t : Gt = Gt.next = t
        }
        return Gt
    }

    function zo() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }

    function Pi(t) {
        var e = Ki;
        return Ki += 1, ka === null && (ka = []), t = zh(ka, t, e), e = ut, (Gt === null ? e.memoizedState : Gt.next) === null && (e = e.alternate, V.H = e === null || e.memoizedState === null ? Td : Ad), t
    }

    function ys(t) {
        if (t !== null && typeof t == "object") {
            if (typeof t.then == "function") return Pi(t);
            if (t.$$typeof === q) return ee(t)
        }
        throw Error(r(438, String(t)))
    }

    function Lo(t) {
        var e = null,
            n = ut.updateQueue;
        if (n !== null && (e = n.memoCache), e == null) {
            var l = ut.alternate;
            l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (e = {
                data: l.data.map(function(o) {
                    return o.slice()
                }),
                index: 0
            })))
        }
        if (e == null && (e = {
                data: [],
                index: 0
            }), n === null && (n = zo(), ut.updateQueue = n), n.memoCache = e, n = e.data[e.index], n === void 0)
            for (n = e.data[e.index] = Array(t), l = 0; l < t; l++) n[l] = yt;
        return e.index++, n
    }

    function ln(t, e) {
        return typeof e == "function" ? e(t) : e
    }

    function vs(t) {
        var e = qt();
        return _o(e, St, t)
    }

    function _o(t, e, n) {
        var l = t.queue;
        if (l === null) throw Error(r(311));
        l.lastRenderedReducer = n;
        var o = t.baseQueue,
            u = l.pending;
        if (u !== null) {
            if (o !== null) {
                var g = o.next;
                o.next = u.next, u.next = g
            }
            e.baseQueue = o = u, l.pending = null
        }
        if (u = t.baseState, o === null) t.memoizedState = u;
        else {
            e = o.next;
            var x = g = null,
                T = null,
                D = e,
                L = !1;
            do {
                var G = D.lane & -536870913;
                if (G !== D.lane ? (mt & G) === G : (wn & G) === G) {
                    var j = D.revertLane;
                    if (j === 0) T !== null && (T = T.next = {
                        lane: 0,
                        revertLane: 0,
                        action: D.action,
                        hasEagerState: D.hasEagerState,
                        eagerState: D.eagerState,
                        next: null
                    }), G === Ba && (L = !0);
                    else if ((wn & j) === j) {
                        D = D.next, j === Ba && (L = !0);
                        continue
                    } else G = {
                        lane: 0,
                        revertLane: D.revertLane,
                        action: D.action,
                        hasEagerState: D.hasEagerState,
                        eagerState: D.eagerState,
                        next: null
                    }, T === null ? (x = T = G, g = u) : T = T.next = G, ut.lanes |= j, Vn |= j;
                    G = D.action, ra && n(u, G), u = D.hasEagerState ? D.eagerState : n(u, G)
                } else j = {
                    lane: G,
                    revertLane: D.revertLane,
                    action: D.action,
                    hasEagerState: D.hasEagerState,
                    eagerState: D.eagerState,
                    next: null
                }, T === null ? (x = T = j, g = u) : T = T.next = j, ut.lanes |= G, Vn |= G;
                D = D.next
            } while (D !== null && D !== e);
            if (T === null ? g = u : T.next = x, !pe(u, t.memoizedState) && (Qt = !0, L && (n = Ha, n !== null))) throw n;
            t.memoizedState = u, t.baseState = g, t.baseQueue = T, l.lastRenderedState = u
        }
        return o === null && (l.lanes = 0), [t.memoizedState, l.dispatch]
    }

    function Uo(t) {
        var e = qt(),
            n = e.queue;
        if (n === null) throw Error(r(311));
        n.lastRenderedReducer = t;
        var l = n.dispatch,
            o = n.pending,
            u = e.memoizedState;
        if (o !== null) {
            n.pending = null;
            var g = o = o.next;
            do u = t(u, g.action), g = g.next; while (g !== o);
            pe(u, e.memoizedState) || (Qt = !0), e.memoizedState = u, e.baseQueue === null && (e.baseState = u), n.lastRenderedState = u
        }
        return [u, l]
    }

    function kh(t, e, n) {
        var l = ut,
            o = qt(),
            u = vt;
        if (u) {
            if (n === void 0) throw Error(r(407));
            n = n()
        } else n = e();
        var g = !pe((St || o).memoizedState, n);
        g && (o.memoizedState = n, Qt = !0), o = o.queue;
        var x = Kh.bind(null, l, o, t);
        if (Qi(2048, 8, x, [t]), o.getSnapshot !== e || g || Gt !== null && Gt.memoizedState.tag & 1) {
            if (l.flags |= 2048, Ya(9, xs(), Xh.bind(null, l, o, n, e), null), Mt === null) throw Error(r(349));
            u || (wn & 124) !== 0 || Yh(l, e, n)
        }
        return n
    }

    function Yh(t, e, n) {
        t.flags |= 16384, t = {
            getSnapshot: e,
            value: n
        }, e = ut.updateQueue, e === null ? (e = zo(), ut.updateQueue = e, e.stores = [t]) : (n = e.stores, n === null ? e.stores = [t] : n.push(t))
    }

    function Xh(t, e, n, l) {
        e.value = n, e.getSnapshot = l, Ph(e) && Qh(t)
    }

    function Kh(t, e, n) {
        return n(function() {
            Ph(e) && Qh(t)
        })
    }

    function Ph(t) {
        var e = t.getSnapshot;
        t = t.value;
        try {
            var n = e();
            return !pe(t, n)
        } catch {
            return !0
        }
    }

    function Qh(t) {
        var e = za(t, 2);
        e !== null && Se(e, t, 2)
    }

    function Bo(t) {
        var e = oe();
        if (typeof t == "function") {
            var n = t;
            if (t = n(), ra) {
                xn(!0);
                try {
                    n()
                } finally {
                    xn(!1)
                }
            }
        }
        return e.memoizedState = e.baseState = t, e.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: ln,
            lastRenderedState: t
        }, e
    }

    function Zh(t, e, n, l) {
        return t.baseState = n, _o(t, St, typeof l == "function" ? l : ln)
    }

    function ox(t, e, n, l, o) {
        if (Ss(t)) throw Error(r(485));
        if (t = e.action, t !== null) {
            var u = {
                payload: o,
                action: t,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(g) {
                    u.listeners.push(g)
                }
            };
            V.T !== null ? n(!0) : u.isTransition = !1, l(u), n = e.pending, n === null ? (u.next = e.pending = u, Fh(e, u)) : (u.next = n.next, e.pending = n.next = u)
        }
    }

    function Fh(t, e) {
        var n = e.action,
            l = e.payload,
            o = t.state;
        if (e.isTransition) {
            var u = V.T,
                g = {};
            V.T = g;
            try {
                var x = n(o, l),
                    T = V.S;
                T !== null && T(g, x), Jh(t, e, x)
            } catch (D) {
                Ho(t, e, D)
            } finally {
                V.T = u
            }
        } else try {
            u = n(o, l), Jh(t, e, u)
        } catch (D) {
            Ho(t, e, D)
        }
    }

    function Jh(t, e, n) {
        n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(function(l) {
            $h(t, e, l)
        }, function(l) {
            return Ho(t, e, l)
        }) : $h(t, e, n)
    }

    function $h(t, e, n) {
        e.status = "fulfilled", e.value = n, Wh(e), t.state = n, e = t.pending, e !== null && (n = e.next, n === e ? t.pending = null : (n = n.next, e.next = n, Fh(t, n)))
    }

    function Ho(t, e, n) {
        var l = t.pending;
        if (t.pending = null, l !== null) {
            l = l.next;
            do e.status = "rejected", e.reason = n, Wh(e), e = e.next; while (e !== l)
        }
        t.action = null
    }

    function Wh(t) {
        t = t.listeners;
        for (var e = 0; e < t.length; e++)(0, t[e])()
    }

    function Ih(t, e) {
        return e
    }

    function td(t, e) {
        if (vt) {
            var n = Mt.formState;
            if (n !== null) {
                t: {
                    var l = ut;
                    if (vt) {
                        if (zt) {
                            e: {
                                for (var o = zt, u = ke; o.nodeType !== 8;) {
                                    if (!u) {
                                        o = null;
                                        break e
                                    }
                                    if (o = He(o.nextSibling), o === null) {
                                        o = null;
                                        break e
                                    }
                                }
                                u = o.data,
                                o = u === "F!" || u === "F" ? o : null
                            }
                            if (o) {
                                zt = He(o.nextSibling), l = o.data === "F!";
                                break t
                            }
                        }
                        aa(l)
                    }
                    l = !1
                }
                l && (e = n[0])
            }
        }
        return n = oe(), n.memoizedState = n.baseState = e, l = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Ih,
            lastRenderedState: e
        }, n.queue = l, n = xd.bind(null, ut, l), l.dispatch = n, l = Bo(!1), u = Xo.bind(null, ut, !1, l.queue), l = oe(), o = {
            state: e,
            dispatch: null,
            action: t,
            pending: null
        }, l.queue = o, n = ox.bind(null, ut, o, u, n), o.dispatch = n, l.memoizedState = t, [e, n, !1]
    }

    function ed(t) {
        var e = qt();
        return nd(e, St, t)
    }

    function nd(t, e, n) {
        if (e = _o(t, e, Ih)[0], t = vs(ln)[0], typeof e == "object" && e !== null && typeof e.then == "function") try {
            var l = Pi(e)
        } catch (g) {
            throw g === Gi ? hs : g
        } else l = e;
        e = qt();
        var o = e.queue,
            u = o.dispatch;
        return n !== e.memoizedState && (ut.flags |= 2048, Ya(9, xs(), ux.bind(null, o, n), null)), [l, u, t]
    }

    function ux(t, e) {
        t.action = e
    }

    function ad(t) {
        var e = qt(),
            n = St;
        if (n !== null) return nd(e, n, t);
        qt(), e = e.memoizedState, n = qt();
        var l = n.queue.dispatch;
        return n.memoizedState = t, [e, l, !1]
    }

    function Ya(t, e, n, l) {
        return t = {
            tag: t,
            create: n,
            deps: l,
            inst: e,
            next: null
        }, e = ut.updateQueue, e === null && (e = zo(), ut.updateQueue = e), n = e.lastEffect, n === null ? e.lastEffect = t.next = t : (l = n.next, n.next = t, t.next = l, e.lastEffect = t), t
    }

    function xs() {
        return {
            destroy: void 0,
            resource: void 0
        }
    }

    function id() {
        return qt().memoizedState
    }

    function bs(t, e, n, l) {
        var o = oe();
        l = l === void 0 ? null : l, ut.flags |= t, o.memoizedState = Ya(1 | e, xs(), n, l)
    }

    function Qi(t, e, n, l) {
        var o = qt();
        l = l === void 0 ? null : l;
        var u = o.memoizedState.inst;
        St !== null && l !== null && Do(l, St.memoizedState.deps) ? o.memoizedState = Ya(e, u, n, l) : (ut.flags |= t, o.memoizedState = Ya(1 | e, u, n, l))
    }

    function ld(t, e) {
        bs(8390656, 8, t, e)
    }

    function sd(t, e) {
        Qi(2048, 8, t, e)
    }

    function rd(t, e) {
        return Qi(4, 2, t, e)
    }

    function od(t, e) {
        return Qi(4, 4, t, e)
    }

    function ud(t, e) {
        if (typeof e == "function") {
            t = t();
            var n = e(t);
            return function() {
                typeof n == "function" ? n() : e(null)
            }
        }
        if (e != null) return t = t(), e.current = t,
            function() {
                e.current = null
            }
    }

    function cd(t, e, n) {
        n = n != null ? n.concat([t]) : null, Qi(4, 4, ud.bind(null, e, t), n)
    }

    function Go() {}

    function fd(t, e) {
        var n = qt();
        e = e === void 0 ? null : e;
        var l = n.memoizedState;
        return e !== null && Do(e, l[1]) ? l[0] : (n.memoizedState = [t, e], t)
    }

    function hd(t, e) {
        var n = qt();
        e = e === void 0 ? null : e;
        var l = n.memoizedState;
        if (e !== null && Do(e, l[1])) return l[0];
        if (l = t(), ra) {
            xn(!0);
            try {
                t()
            } finally {
                xn(!1)
            }
        }
        return n.memoizedState = [l, e], l
    }

    function qo(t, e, n) {
        return n === void 0 || (wn & 1073741824) !== 0 ? t.memoizedState = e : (t.memoizedState = n, t = pm(), ut.lanes |= t, Vn |= t, n)
    }

    function dd(t, e, n, l) {
        return pe(n, e) ? n : Ga.current !== null ? (t = qo(t, n, l), pe(t, e) || (Qt = !0), t) : (wn & 42) === 0 ? (Qt = !0, t.memoizedState = n) : (t = pm(), ut.lanes |= t, Vn |= t, e)
    }

    function md(t, e, n, l, o) {
        var u = Y.p;
        Y.p = u !== 0 && 8 > u ? u : 8;
        var g = V.T,
            x = {};
        V.T = x, Xo(t, !1, e, n);
        try {
            var T = o(),
                D = V.S;
            if (D !== null && D(x, T), T !== null && typeof T == "object" && typeof T.then == "function") {
                var L = lx(T, l);
                Zi(t, e, L, be(t))
            } else Zi(t, e, l, be(t))
        } catch (G) {
            Zi(t, e, {
                then: function() {},
                status: "rejected",
                reason: G
            }, be())
        } finally {
            Y.p = u, V.T = g
        }
    }

    function cx() {}

    function ko(t, e, n, l) {
        if (t.tag !== 5) throw Error(r(476));
        var o = pd(t).queue;
        md(t, o, e, P, n === null ? cx : function() {
            return gd(t), n(l)
        })
    }

    function pd(t) {
        var e = t.memoizedState;
        if (e !== null) return e;
        e = {
            memoizedState: P,
            baseState: P,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: ln,
                lastRenderedState: P
            },
            next: null
        };
        var n = {};
        return e.next = {
            memoizedState: n,
            baseState: n,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: ln,
                lastRenderedState: n
            },
            next: null
        }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e
    }

    function gd(t) {
        var e = pd(t).next.queue;
        Zi(t, e, {}, be())
    }

    function Yo() {
        return ee(hl)
    }

    function yd() {
        return qt().memoizedState
    }

    function vd() {
        return qt().memoizedState
    }

    function fx(t) {
        for (var e = t.return; e !== null;) {
            switch (e.tag) {
                case 24:
                case 3:
                    var n = be();
                    t = En(n);
                    var l = Mn(e, t, n);
                    l !== null && (Se(l, e, n), ki(l, e, n)), e = {
                        cache: xo()
                    }, t.payload = e;
                    return
            }
            e = e.return
        }
    }

    function hx(t, e, n) {
        var l = be();
        n = {
            lane: l,
            revertLane: 0,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, Ss(t) ? bd(e, n) : (n = oo(t, e, n, l), n !== null && (Se(n, t, l), Sd(n, e, l)))
    }

    function xd(t, e, n) {
        var l = be();
        Zi(t, e, n, l)
    }

    function Zi(t, e, n, l) {
        var o = {
            lane: l,
            revertLane: 0,
            action: n,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (Ss(t)) bd(e, o);
        else {
            var u = t.alternate;
            if (t.lanes === 0 && (u === null || u.lanes === 0) && (u = e.lastRenderedReducer, u !== null)) try {
                var g = e.lastRenderedState,
                    x = u(g, n);
                if (o.hasEagerState = !0, o.eagerState = x, pe(x, g)) return is(t, e, o, 0), Mt === null && as(), !1
            } catch {} finally {}
            if (n = oo(t, e, o, l), n !== null) return Se(n, t, l), Sd(n, e, l), !0
        }
        return !1
    }

    function Xo(t, e, n, l) {
        if (l = {
                lane: 2,
                revertLane: Tu(),
                action: l,
                hasEagerState: !1,
                eagerState: null,
                next: null
            }, Ss(t)) {
            if (e) throw Error(r(479))
        } else e = oo(t, n, l, 2), e !== null && Se(e, t, 2)
    }

    function Ss(t) {
        var e = t.alternate;
        return t === ut || e !== null && e === ut
    }

    function bd(t, e) {
        qa = ps = !0;
        var n = t.pending;
        n === null ? e.next = e : (e.next = n.next, n.next = e), t.pending = e
    }

    function Sd(t, e, n) {
        if ((n & 4194048) !== 0) {
            var l = e.lanes;
            l &= t.pendingLanes, n |= l, e.lanes = n, Df(t, n)
        }
    }
    var Ts = {
            readContext: ee,
            use: ys,
            useCallback: Ut,
            useContext: Ut,
            useEffect: Ut,
            useImperativeHandle: Ut,
            useLayoutEffect: Ut,
            useInsertionEffect: Ut,
            useMemo: Ut,
            useReducer: Ut,
            useRef: Ut,
            useState: Ut,
            useDebugValue: Ut,
            useDeferredValue: Ut,
            useTransition: Ut,
            useSyncExternalStore: Ut,
            useId: Ut,
            useHostTransitionStatus: Ut,
            useFormState: Ut,
            useActionState: Ut,
            useOptimistic: Ut,
            useMemoCache: Ut,
            useCacheRefresh: Ut
        },
        Td = {
            readContext: ee,
            use: ys,
            useCallback: function(t, e) {
                return oe().memoizedState = [t, e === void 0 ? null : e], t
            },
            useContext: ee,
            useEffect: ld,
            useImperativeHandle: function(t, e, n) {
                n = n != null ? n.concat([t]) : null, bs(4194308, 4, ud.bind(null, e, t), n)
            },
            useLayoutEffect: function(t, e) {
                return bs(4194308, 4, t, e)
            },
            useInsertionEffect: function(t, e) {
                bs(4, 2, t, e)
            },
            useMemo: function(t, e) {
                var n = oe();
                e = e === void 0 ? null : e;
                var l = t();
                if (ra) {
                    xn(!0);
                    try {
                        t()
                    } finally {
                        xn(!1)
                    }
                }
                return n.memoizedState = [l, e], l
            },
            useReducer: function(t, e, n) {
                var l = oe();
                if (n !== void 0) {
                    var o = n(e);
                    if (ra) {
                        xn(!0);
                        try {
                            n(e)
                        } finally {
                            xn(!1)
                        }
                    }
                } else o = e;
                return l.memoizedState = l.baseState = o, t = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: t,
                    lastRenderedState: o
                }, l.queue = t, t = t.dispatch = hx.bind(null, ut, t), [l.memoizedState, t]
            },
            useRef: function(t) {
                var e = oe();
                return t = {
                    current: t
                }, e.memoizedState = t
            },
            useState: function(t) {
                t = Bo(t);
                var e = t.queue,
                    n = xd.bind(null, ut, e);
                return e.dispatch = n, [t.memoizedState, n]
            },
            useDebugValue: Go,
            useDeferredValue: function(t, e) {
                var n = oe();
                return qo(n, t, e)
            },
            useTransition: function() {
                var t = Bo(!1);
                return t = md.bind(null, ut, t.queue, !0, !1), oe().memoizedState = t, [!1, t]
            },
            useSyncExternalStore: function(t, e, n) {
                var l = ut,
                    o = oe();
                if (vt) {
                    if (n === void 0) throw Error(r(407));
                    n = n()
                } else {
                    if (n = e(), Mt === null) throw Error(r(349));
                    (mt & 124) !== 0 || Yh(l, e, n)
                }
                o.memoizedState = n;
                var u = {
                    value: n,
                    getSnapshot: e
                };
                return o.queue = u, ld(Kh.bind(null, l, u, t), [t]), l.flags |= 2048, Ya(9, xs(), Xh.bind(null, l, u, n, e), null), n
            },
            useId: function() {
                var t = oe(),
                    e = Mt.identifierPrefix;
                if (vt) {
                    var n = en,
                        l = tn;
                    n = (l & ~(1 << 32 - me(l) - 1)).toString(32) + n, e = "«" + e + "R" + n, n = gs++, 0 < n && (e += "H" + n.toString(32)), e += "»"
                } else n = sx++, e = "«" + e + "r" + n.toString(32) + "»";
                return t.memoizedState = e
            },
            useHostTransitionStatus: Yo,
            useFormState: td,
            useActionState: td,
            useOptimistic: function(t) {
                var e = oe();
                e.memoizedState = e.baseState = t;
                var n = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: null,
                    lastRenderedState: null
                };
                return e.queue = n, e = Xo.bind(null, ut, !0, n), n.dispatch = e, [t, e]
            },
            useMemoCache: Lo,
            useCacheRefresh: function() {
                return oe().memoizedState = fx.bind(null, ut)
            }
        },
        Ad = {
            readContext: ee,
            use: ys,
            useCallback: fd,
            useContext: ee,
            useEffect: sd,
            useImperativeHandle: cd,
            useInsertionEffect: rd,
            useLayoutEffect: od,
            useMemo: hd,
            useReducer: vs,
            useRef: id,
            useState: function() {
                return vs(ln)
            },
            useDebugValue: Go,
            useDeferredValue: function(t, e) {
                var n = qt();
                return dd(n, St.memoizedState, t, e)
            },
            useTransition: function() {
                var t = vs(ln)[0],
                    e = qt().memoizedState;
                return [typeof t == "boolean" ? t : Pi(t), e]
            },
            useSyncExternalStore: kh,
            useId: yd,
            useHostTransitionStatus: Yo,
            useFormState: ed,
            useActionState: ed,
            useOptimistic: function(t, e) {
                var n = qt();
                return Zh(n, St, t, e)
            },
            useMemoCache: Lo,
            useCacheRefresh: vd
        },
        dx = {
            readContext: ee,
            use: ys,
            useCallback: fd,
            useContext: ee,
            useEffect: sd,
            useImperativeHandle: cd,
            useInsertionEffect: rd,
            useLayoutEffect: od,
            useMemo: hd,
            useReducer: Uo,
            useRef: id,
            useState: function() {
                return Uo(ln)
            },
            useDebugValue: Go,
            useDeferredValue: function(t, e) {
                var n = qt();
                return St === null ? qo(n, t, e) : dd(n, St.memoizedState, t, e)
            },
            useTransition: function() {
                var t = Uo(ln)[0],
                    e = qt().memoizedState;
                return [typeof t == "boolean" ? t : Pi(t), e]
            },
            useSyncExternalStore: kh,
            useId: yd,
            useHostTransitionStatus: Yo,
            useFormState: ad,
            useActionState: ad,
            useOptimistic: function(t, e) {
                var n = qt();
                return St !== null ? Zh(n, St, t, e) : (n.baseState = t, [t, n.queue.dispatch])
            },
            useMemoCache: Lo,
            useCacheRefresh: vd
        },
        Xa = null,
        Fi = 0;

    function As(t) {
        var e = Fi;
        return Fi += 1, Xa === null && (Xa = []), zh(Xa, t, e)
    }

    function Ji(t, e) {
        e = e.props.ref, t.ref = e !== void 0 ? e : null
    }

    function Es(t, e) {
        throw e.$$typeof === b ? Error(r(525)) : (t = Object.prototype.toString.call(e), Error(r(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t)))
    }

    function Ed(t) {
        var e = t._init;
        return e(t._payload)
    }

    function Md(t) {
        function e(w, M) {
            if (t) {
                var C = w.deletions;
                C === null ? (w.deletions = [M], w.flags |= 16) : C.push(M)
            }
        }

        function n(w, M) {
            if (!t) return null;
            for (; M !== null;) e(w, M), M = M.sibling;
            return null
        }

        function l(w) {
            for (var M = new Map; w !== null;) w.key !== null ? M.set(w.key, w) : M.set(w.index, w), w = w.sibling;
            return M
        }

        function o(w, M) {
            return w = Ie(w, M), w.index = 0, w.sibling = null, w
        }

        function u(w, M, C) {
            return w.index = C, t ? (C = w.alternate, C !== null ? (C = C.index, C < M ? (w.flags |= 67108866, M) : C) : (w.flags |= 67108866, M)) : (w.flags |= 1048576, M)
        }

        function g(w) {
            return t && w.alternate === null && (w.flags |= 67108866), w
        }

        function x(w, M, C, H) {
            return M === null || M.tag !== 6 ? (M = co(C, w.mode, H), M.return = w, M) : (M = o(M, C), M.return = w, M)
        }

        function T(w, M, C, H) {
            var F = C.type;
            return F === O ? L(w, M, C.props.children, H, C.key) : M !== null && (M.elementType === F || typeof F == "object" && F !== null && F.$$typeof === Z && Ed(F) === M.type) ? (M = o(M, C.props), Ji(M, C), M.return = w, M) : (M = ss(C.type, C.key, C.props, null, w.mode, H), Ji(M, C), M.return = w, M)
        }

        function D(w, M, C, H) {
            return M === null || M.tag !== 4 || M.stateNode.containerInfo !== C.containerInfo || M.stateNode.implementation !== C.implementation ? (M = fo(C, w.mode, H), M.return = w, M) : (M = o(M, C.children || []), M.return = w, M)
        }

        function L(w, M, C, H, F) {
            return M === null || M.tag !== 7 ? (M = In(C, w.mode, H, F), M.return = w, M) : (M = o(M, C), M.return = w, M)
        }

        function G(w, M, C) {
            if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint") return M = co("" + M, w.mode, C), M.return = w, M;
            if (typeof M == "object" && M !== null) {
                switch (M.$$typeof) {
                    case S:
                        return C = ss(M.type, M.key, M.props, null, w.mode, C), Ji(C, M), C.return = w, C;
                    case N:
                        return M = fo(M, w.mode, C), M.return = w, M;
                    case Z:
                        var H = M._init;
                        return M = H(M._payload), G(w, M, C)
                }
                if (rt(M) || Vt(M)) return M = In(M, w.mode, C, null), M.return = w, M;
                if (typeof M.then == "function") return G(w, As(M), C);
                if (M.$$typeof === q) return G(w, cs(w, M), C);
                Es(w, M)
            }
            return null
        }

        function j(w, M, C, H) {
            var F = M !== null ? M.key : null;
            if (typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint") return F !== null ? null : x(w, M, "" + C, H);
            if (typeof C == "object" && C !== null) {
                switch (C.$$typeof) {
                    case S:
                        return C.key === F ? T(w, M, C, H) : null;
                    case N:
                        return C.key === F ? D(w, M, C, H) : null;
                    case Z:
                        return F = C._init, C = F(C._payload), j(w, M, C, H)
                }
                if (rt(C) || Vt(C)) return F !== null ? null : L(w, M, C, H, null);
                if (typeof C.then == "function") return j(w, M, As(C), H);
                if (C.$$typeof === q) return j(w, M, cs(w, C), H);
                Es(w, C)
            }
            return null
        }

        function R(w, M, C, H, F) {
            if (typeof H == "string" && H !== "" || typeof H == "number" || typeof H == "bigint") return w = w.get(C) || null, x(M, w, "" + H, F);
            if (typeof H == "object" && H !== null) {
                switch (H.$$typeof) {
                    case S:
                        return w = w.get(H.key === null ? C : H.key) || null, T(M, w, H, F);
                    case N:
                        return w = w.get(H.key === null ? C : H.key) || null, D(M, w, H, F);
                    case Z:
                        var ct = H._init;
                        return H = ct(H._payload), R(w, M, C, H, F)
                }
                if (rt(H) || Vt(H)) return w = w.get(C) || null, L(M, w, H, F, null);
                if (typeof H.then == "function") return R(w, M, C, As(H), F);
                if (H.$$typeof === q) return R(w, M, C, cs(M, H), F);
                Es(M, H)
            }
            return null
        }

        function at(w, M, C, H) {
            for (var F = null, ct = null, I = M, nt = M = 0, Ft = null; I !== null && nt < C.length; nt++) {
                I.index > nt ? (Ft = I, I = null) : Ft = I.sibling;
                var gt = j(w, I, C[nt], H);
                if (gt === null) {
                    I === null && (I = Ft);
                    break
                }
                t && I && gt.alternate === null && e(w, I), M = u(gt, M, nt), ct === null ? F = gt : ct.sibling = gt, ct = gt, I = Ft
            }
            if (nt === C.length) return n(w, I), vt && ea(w, nt), F;
            if (I === null) {
                for (; nt < C.length; nt++) I = G(w, C[nt], H), I !== null && (M = u(I, M, nt), ct === null ? F = I : ct.sibling = I, ct = I);
                return vt && ea(w, nt), F
            }
            for (I = l(I); nt < C.length; nt++) Ft = R(I, w, nt, C[nt], H), Ft !== null && (t && Ft.alternate !== null && I.delete(Ft.key === null ? nt : Ft.key), M = u(Ft, M, nt), ct === null ? F = Ft : ct.sibling = Ft, ct = Ft);
            return t && I.forEach(function(kn) {
                return e(w, kn)
            }), vt && ea(w, nt), F
        }

        function et(w, M, C, H) {
            if (C == null) throw Error(r(151));
            for (var F = null, ct = null, I = M, nt = M = 0, Ft = null, gt = C.next(); I !== null && !gt.done; nt++, gt = C.next()) {
                I.index > nt ? (Ft = I, I = null) : Ft = I.sibling;
                var kn = j(w, I, gt.value, H);
                if (kn === null) {
                    I === null && (I = Ft);
                    break
                }
                t && I && kn.alternate === null && e(w, I), M = u(kn, M, nt), ct === null ? F = kn : ct.sibling = kn, ct = kn, I = Ft
            }
            if (gt.done) return n(w, I), vt && ea(w, nt), F;
            if (I === null) {
                for (; !gt.done; nt++, gt = C.next()) gt = G(w, gt.value, H), gt !== null && (M = u(gt, M, nt), ct === null ? F = gt : ct.sibling = gt, ct = gt);
                return vt && ea(w, nt), F
            }
            for (I = l(I); !gt.done; nt++, gt = C.next()) gt = R(I, w, nt, gt.value, H), gt !== null && (t && gt.alternate !== null && I.delete(gt.key === null ? nt : gt.key), M = u(gt, M, nt), ct === null ? F = gt : ct.sibling = gt, ct = gt);
            return t && I.forEach(function(mb) {
                return e(w, mb)
            }), vt && ea(w, nt), F
        }

        function At(w, M, C, H) {
            if (typeof C == "object" && C !== null && C.type === O && C.key === null && (C = C.props.children), typeof C == "object" && C !== null) {
                switch (C.$$typeof) {
                    case S:
                        t: {
                            for (var F = C.key; M !== null;) {
                                if (M.key === F) {
                                    if (F = C.type, F === O) {
                                        if (M.tag === 7) {
                                            n(w, M.sibling), H = o(M, C.props.children), H.return = w, w = H;
                                            break t
                                        }
                                    } else if (M.elementType === F || typeof F == "object" && F !== null && F.$$typeof === Z && Ed(F) === M.type) {
                                        n(w, M.sibling), H = o(M, C.props), Ji(H, C), H.return = w, w = H;
                                        break t
                                    }
                                    n(w, M);
                                    break
                                } else e(w, M);
                                M = M.sibling
                            }
                            C.type === O ? (H = In(C.props.children, w.mode, H, C.key), H.return = w, w = H) : (H = ss(C.type, C.key, C.props, null, w.mode, H), Ji(H, C), H.return = w, w = H)
                        }
                        return g(w);
                    case N:
                        t: {
                            for (F = C.key; M !== null;) {
                                if (M.key === F)
                                    if (M.tag === 4 && M.stateNode.containerInfo === C.containerInfo && M.stateNode.implementation === C.implementation) {
                                        n(w, M.sibling), H = o(M, C.children || []), H.return = w, w = H;
                                        break t
                                    } else {
                                        n(w, M);
                                        break
                                    }
                                else e(w, M);
                                M = M.sibling
                            }
                            H = fo(C, w.mode, H),
                            H.return = w,
                            w = H
                        }
                        return g(w);
                    case Z:
                        return F = C._init, C = F(C._payload), At(w, M, C, H)
                }
                if (rt(C)) return at(w, M, C, H);
                if (Vt(C)) {
                    if (F = Vt(C), typeof F != "function") throw Error(r(150));
                    return C = F.call(C), et(w, M, C, H)
                }
                if (typeof C.then == "function") return At(w, M, As(C), H);
                if (C.$$typeof === q) return At(w, M, cs(w, C), H);
                Es(w, C)
            }
            return typeof C == "string" && C !== "" || typeof C == "number" || typeof C == "bigint" ? (C = "" + C, M !== null && M.tag === 6 ? (n(w, M.sibling), H = o(M, C), H.return = w, w = H) : (n(w, M), H = co(C, w.mode, H), H.return = w, w = H), g(w)) : n(w, M)
        }
        return function(w, M, C, H) {
            try {
                Fi = 0;
                var F = At(w, M, C, H);
                return Xa = null, F
            } catch (I) {
                if (I === Gi || I === hs) throw I;
                var ct = ge(29, I, null, w.mode);
                return ct.lanes = H, ct.return = w, ct
            } finally {}
        }
    }
    var Ka = Md(!0),
        wd = Md(!1),
        De = k(null),
        Ye = null;

    function Nn(t) {
        var e = t.alternate;
        K(Xt, Xt.current & 1), K(De, t), Ye === null && (e === null || Ga.current !== null || e.memoizedState !== null) && (Ye = t)
    }

    function Nd(t) {
        if (t.tag === 22) {
            if (K(Xt, Xt.current), K(De, t), Ye === null) {
                var e = t.alternate;
                e !== null && e.memoizedState !== null && (Ye = t)
            }
        } else Cn()
    }

    function Cn() {
        K(Xt, Xt.current), K(De, De.current)
    }

    function sn(t) {
        Q(De), Ye === t && (Ye = null), Q(Xt)
    }
    var Xt = k(0);

    function Ms(t) {
        for (var e = t; e !== null;) {
            if (e.tag === 13) {
                var n = e.memoizedState;
                if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || zu(n))) return e
            } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
                if ((e.flags & 128) !== 0) return e
            } else if (e.child !== null) {
                e.child.return = e, e = e.child;
                continue
            }
            if (e === t) break;
            for (; e.sibling === null;) {
                if (e.return === null || e.return === t) return null;
                e = e.return
            }
            e.sibling.return = e.return, e = e.sibling
        }
        return null
    }

    function Ko(t, e, n, l) {
        e = t.memoizedState, n = n(l, e), n = n == null ? e : y({}, e, n), t.memoizedState = n, t.lanes === 0 && (t.updateQueue.baseState = n)
    }
    var Po = {
        enqueueSetState: function(t, e, n) {
            t = t._reactInternals;
            var l = be(),
                o = En(l);
            o.payload = e, n != null && (o.callback = n), e = Mn(t, o, l), e !== null && (Se(e, t, l), ki(e, t, l))
        },
        enqueueReplaceState: function(t, e, n) {
            t = t._reactInternals;
            var l = be(),
                o = En(l);
            o.tag = 1, o.payload = e, n != null && (o.callback = n), e = Mn(t, o, l), e !== null && (Se(e, t, l), ki(e, t, l))
        },
        enqueueForceUpdate: function(t, e) {
            t = t._reactInternals;
            var n = be(),
                l = En(n);
            l.tag = 2, e != null && (l.callback = e), e = Mn(t, l, n), e !== null && (Se(e, t, n), ki(e, t, n))
        }
    };

    function Cd(t, e, n, l, o, u, g) {
        return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, u, g) : e.prototype && e.prototype.isPureReactComponent ? !Oi(n, l) || !Oi(o, u) : !0
    }

    function Dd(t, e, n, l) {
        t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(n, l), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(n, l), e.state !== t && Po.enqueueReplaceState(e, e.state, null)
    }

    function oa(t, e) {
        var n = e;
        if ("ref" in e) {
            n = {};
            for (var l in e) l !== "ref" && (n[l] = e[l])
        }
        if (t = t.defaultProps) {
            n === e && (n = y({}, n));
            for (var o in t) n[o] === void 0 && (n[o] = t[o])
        }
        return n
    }
    var ws = typeof reportError == "function" ? reportError : function(t) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
                error: t
            });
            if (!window.dispatchEvent(e)) return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", t);
            return
        }
        console.error(t)
    };

    function jd(t) {
        ws(t)
    }

    function Rd(t) {
        console.error(t)
    }

    function Od(t) {
        ws(t)
    }

    function Ns(t, e) {
        try {
            var n = t.onUncaughtError;
            n(e.value, {
                componentStack: e.stack
            })
        } catch (l) {
            setTimeout(function() {
                throw l
            })
        }
    }

    function Vd(t, e, n) {
        try {
            var l = t.onCaughtError;
            l(n.value, {
                componentStack: n.stack,
                errorBoundary: e.tag === 1 ? e.stateNode : null
            })
        } catch (o) {
            setTimeout(function() {
                throw o
            })
        }
    }

    function Qo(t, e, n) {
        return n = En(n), n.tag = 3, n.payload = {
            element: null
        }, n.callback = function() {
            Ns(t, e)
        }, n
    }

    function zd(t) {
        return t = En(t), t.tag = 3, t
    }

    function Ld(t, e, n, l) {
        var o = n.type.getDerivedStateFromError;
        if (typeof o == "function") {
            var u = l.value;
            t.payload = function() {
                return o(u)
            }, t.callback = function() {
                Vd(e, n, l)
            }
        }
        var g = n.stateNode;
        g !== null && typeof g.componentDidCatch == "function" && (t.callback = function() {
            Vd(e, n, l), typeof o != "function" && (zn === null ? zn = new Set([this]) : zn.add(this));
            var x = l.stack;
            this.componentDidCatch(l.value, {
                componentStack: x !== null ? x : ""
            })
        })
    }

    function mx(t, e, n, l, o) {
        if (n.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
            if (e = n.alternate, e !== null && Ui(e, n, o, !0), n = De.current, n !== null) {
                switch (n.tag) {
                    case 13:
                        return Ye === null ? yu() : n.alternate === null && Lt === 0 && (Lt = 3), n.flags &= -257, n.flags |= 65536, n.lanes = o, l === To ? n.flags |= 16384 : (e = n.updateQueue, e === null ? n.updateQueue = new Set([l]) : e.add(l), xu(t, l, o)), !1;
                    case 22:
                        return n.flags |= 65536, l === To ? n.flags |= 16384 : (e = n.updateQueue, e === null ? (e = {
                            transitions: null,
                            markerInstances: null,
                            retryQueue: new Set([l])
                        }, n.updateQueue = e) : (n = e.retryQueue, n === null ? e.retryQueue = new Set([l]) : n.add(l)), xu(t, l, o)), !1
                }
                throw Error(r(435, n.tag))
            }
            return xu(t, l, o), yu(), !1
        }
        if (vt) return e = De.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = o, l !== po && (t = Error(r(422), {
            cause: l
        }), _i(Me(t, n)))) : (l !== po && (e = Error(r(423), {
            cause: l
        }), _i(Me(e, n))), t = t.current.alternate, t.flags |= 65536, o &= -o, t.lanes |= o, l = Me(l, n), o = Qo(t.stateNode, l, o), Mo(t, o), Lt !== 4 && (Lt = 2)), !1;
        var u = Error(r(520), {
            cause: l
        });
        if (u = Me(u, n), al === null ? al = [u] : al.push(u), Lt !== 4 && (Lt = 2), e === null) return !0;
        l = Me(l, n), n = e;
        do {
            switch (n.tag) {
                case 3:
                    return n.flags |= 65536, t = o & -o, n.lanes |= t, t = Qo(n.stateNode, l, t), Mo(n, t), !1;
                case 1:
                    if (e = n.type, u = n.stateNode, (n.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || u !== null && typeof u.componentDidCatch == "function" && (zn === null || !zn.has(u)))) return n.flags |= 65536, o &= -o, n.lanes |= o, o = zd(o), Ld(o, t, n, l), Mo(n, o), !1
            }
            n = n.return
        } while (n !== null);
        return !1
    }
    var _d = Error(r(461)),
        Qt = !1;

    function Jt(t, e, n, l) {
        e.child = t === null ? wd(e, null, n, l) : Ka(e, t.child, n, l)
    }

    function Ud(t, e, n, l, o) {
        n = n.render;
        var u = e.ref;
        if ("ref" in l) {
            var g = {};
            for (var x in l) x !== "ref" && (g[x] = l[x])
        } else g = l;
        return la(e), l = jo(t, e, n, g, u, o), x = Ro(), t !== null && !Qt ? (Oo(t, e, o), rn(t, e, o)) : (vt && x && ho(e), e.flags |= 1, Jt(t, e, l, o), e.child)
    }

    function Bd(t, e, n, l, o) {
        if (t === null) {
            var u = n.type;
            return typeof u == "function" && !uo(u) && u.defaultProps === void 0 && n.compare === null ? (e.tag = 15, e.type = u, Hd(t, e, u, l, o)) : (t = ss(n.type, null, l, e, e.mode, o), t.ref = e.ref, t.return = e, e.child = t)
        }
        if (u = t.child, !eu(t, o)) {
            var g = u.memoizedProps;
            if (n = n.compare, n = n !== null ? n : Oi, n(g, l) && t.ref === e.ref) return rn(t, e, o)
        }
        return e.flags |= 1, t = Ie(u, l), t.ref = e.ref, t.return = e, e.child = t
    }

    function Hd(t, e, n, l, o) {
        if (t !== null) {
            var u = t.memoizedProps;
            if (Oi(u, l) && t.ref === e.ref)
                if (Qt = !1, e.pendingProps = l = u, eu(t, o))(t.flags & 131072) !== 0 && (Qt = !0);
                else return e.lanes = t.lanes, rn(t, e, o)
        }
        return Zo(t, e, n, l, o)
    }

    function Gd(t, e, n) {
        var l = e.pendingProps,
            o = l.children,
            u = t !== null ? t.memoizedState : null;
        if (l.mode === "hidden") {
            if ((e.flags & 128) !== 0) {
                if (l = u !== null ? u.baseLanes | n : n, t !== null) {
                    for (o = e.child = t.child, u = 0; o !== null;) u = u | o.lanes | o.childLanes, o = o.sibling;
                    e.childLanes = u & ~l
                } else e.childLanes = 0, e.child = null;
                return qd(t, e, l, n)
            }
            if ((n & 536870912) !== 0) e.memoizedState = {
                baseLanes: 0,
                cachePool: null
            }, t !== null && fs(e, u !== null ? u.cachePool : null), u !== null ? Hh(e, u) : No(), Nd(e);
            else return e.lanes = e.childLanes = 536870912, qd(t, e, u !== null ? u.baseLanes | n : n, n)
        } else u !== null ? (fs(e, u.cachePool), Hh(e, u), Cn(), e.memoizedState = null) : (t !== null && fs(e, null), No(), Cn());
        return Jt(t, e, o, n), e.child
    }

    function qd(t, e, n, l) {
        var o = So();
        return o = o === null ? null : {
            parent: Yt._currentValue,
            pool: o
        }, e.memoizedState = {
            baseLanes: n,
            cachePool: o
        }, t !== null && fs(e, null), No(), Nd(e), t !== null && Ui(t, e, l, !0), null
    }

    function Cs(t, e) {
        var n = e.ref;
        if (n === null) t !== null && t.ref !== null && (e.flags |= 4194816);
        else {
            if (typeof n != "function" && typeof n != "object") throw Error(r(284));
            (t === null || t.ref !== n) && (e.flags |= 4194816)
        }
    }

    function Zo(t, e, n, l, o) {
        return la(e), n = jo(t, e, n, l, void 0, o), l = Ro(), t !== null && !Qt ? (Oo(t, e, o), rn(t, e, o)) : (vt && l && ho(e), e.flags |= 1, Jt(t, e, n, o), e.child)
    }

    function kd(t, e, n, l, o, u) {
        return la(e), e.updateQueue = null, n = qh(e, l, n, o), Gh(t), l = Ro(), t !== null && !Qt ? (Oo(t, e, u), rn(t, e, u)) : (vt && l && ho(e), e.flags |= 1, Jt(t, e, n, u), e.child)
    }

    function Yd(t, e, n, l, o) {
        if (la(e), e.stateNode === null) {
            var u = La,
                g = n.contextType;
            typeof g == "object" && g !== null && (u = ee(g)), u = new n(l, u), e.memoizedState = u.state !== null && u.state !== void 0 ? u.state : null, u.updater = Po, e.stateNode = u, u._reactInternals = e, u = e.stateNode, u.props = l, u.state = e.memoizedState, u.refs = {}, Ao(e), g = n.contextType, u.context = typeof g == "object" && g !== null ? ee(g) : La, u.state = e.memoizedState, g = n.getDerivedStateFromProps, typeof g == "function" && (Ko(e, n, g, l), u.state = e.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof u.getSnapshotBeforeUpdate == "function" || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (g = u.state, typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount(), g !== u.state && Po.enqueueReplaceState(u, u.state, null), Xi(e, l, u, o), Yi(), u.state = e.memoizedState), typeof u.componentDidMount == "function" && (e.flags |= 4194308), l = !0
        } else if (t === null) {
            u = e.stateNode;
            var x = e.memoizedProps,
                T = oa(n, x);
            u.props = T;
            var D = u.context,
                L = n.contextType;
            g = La, typeof L == "object" && L !== null && (g = ee(L));
            var G = n.getDerivedStateFromProps;
            L = typeof G == "function" || typeof u.getSnapshotBeforeUpdate == "function", x = e.pendingProps !== x, L || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (x || D !== g) && Dd(e, u, l, g), An = !1;
            var j = e.memoizedState;
            u.state = j, Xi(e, l, u, o), Yi(), D = e.memoizedState, x || j !== D || An ? (typeof G == "function" && (Ko(e, n, G, l), D = e.memoizedState), (T = An || Cd(e, n, T, l, j, D, g)) ? (L || typeof u.UNSAFE_componentWillMount != "function" && typeof u.componentWillMount != "function" || (typeof u.componentWillMount == "function" && u.componentWillMount(), typeof u.UNSAFE_componentWillMount == "function" && u.UNSAFE_componentWillMount()), typeof u.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = l, e.memoizedState = D), u.props = l, u.state = D, u.context = g, l = T) : (typeof u.componentDidMount == "function" && (e.flags |= 4194308), l = !1)
        } else {
            u = e.stateNode, Eo(t, e), g = e.memoizedProps, L = oa(n, g), u.props = L, G = e.pendingProps, j = u.context, D = n.contextType, T = La, typeof D == "object" && D !== null && (T = ee(D)), x = n.getDerivedStateFromProps, (D = typeof x == "function" || typeof u.getSnapshotBeforeUpdate == "function") || typeof u.UNSAFE_componentWillReceiveProps != "function" && typeof u.componentWillReceiveProps != "function" || (g !== G || j !== T) && Dd(e, u, l, T), An = !1, j = e.memoizedState, u.state = j, Xi(e, l, u, o), Yi();
            var R = e.memoizedState;
            g !== G || j !== R || An || t !== null && t.dependencies !== null && us(t.dependencies) ? (typeof x == "function" && (Ko(e, n, x, l), R = e.memoizedState), (L = An || Cd(e, n, L, l, j, R, T) || t !== null && t.dependencies !== null && us(t.dependencies)) ? (D || typeof u.UNSAFE_componentWillUpdate != "function" && typeof u.componentWillUpdate != "function" || (typeof u.componentWillUpdate == "function" && u.componentWillUpdate(l, R, T), typeof u.UNSAFE_componentWillUpdate == "function" && u.UNSAFE_componentWillUpdate(l, R, T)), typeof u.componentDidUpdate == "function" && (e.flags |= 4), typeof u.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof u.componentDidUpdate != "function" || g === t.memoizedProps && j === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || g === t.memoizedProps && j === t.memoizedState || (e.flags |= 1024), e.memoizedProps = l, e.memoizedState = R), u.props = l, u.state = R, u.context = T, l = L) : (typeof u.componentDidUpdate != "function" || g === t.memoizedProps && j === t.memoizedState || (e.flags |= 4), typeof u.getSnapshotBeforeUpdate != "function" || g === t.memoizedProps && j === t.memoizedState || (e.flags |= 1024), l = !1)
        }
        return u = l, Cs(t, e), l = (e.flags & 128) !== 0, u || l ? (u = e.stateNode, n = l && typeof n.getDerivedStateFromError != "function" ? null : u.render(), e.flags |= 1, t !== null && l ? (e.child = Ka(e, t.child, null, o), e.child = Ka(e, null, n, o)) : Jt(t, e, n, o), e.memoizedState = u.state, t = e.child) : t = rn(t, e, o), t
    }

    function Xd(t, e, n, l) {
        return Li(), e.flags |= 256, Jt(t, e, n, l), e.child
    }
    var Fo = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };

    function Jo(t) {
        return {
            baseLanes: t,
            cachePool: Rh()
        }
    }

    function $o(t, e, n) {
        return t = t !== null ? t.childLanes & ~n : 0, e && (t |= je), t
    }

    function Kd(t, e, n) {
        var l = e.pendingProps,
            o = !1,
            u = (e.flags & 128) !== 0,
            g;
        if ((g = u) || (g = t !== null && t.memoizedState === null ? !1 : (Xt.current & 2) !== 0), g && (o = !0, e.flags &= -129), g = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
            if (vt) {
                if (o ? Nn(e) : Cn(), vt) {
                    var x = zt,
                        T;
                    if (T = x) {
                        t: {
                            for (T = x, x = ke; T.nodeType !== 8;) {
                                if (!x) {
                                    x = null;
                                    break t
                                }
                                if (T = He(T.nextSibling), T === null) {
                                    x = null;
                                    break t
                                }
                            }
                            x = T
                        }
                        x !== null ? (e.memoizedState = {
                            dehydrated: x,
                            treeContext: ta !== null ? {
                                id: tn,
                                overflow: en
                            } : null,
                            retryLane: 536870912,
                            hydrationErrors: null
                        }, T = ge(18, null, null, 0), T.stateNode = x, T.return = e, e.child = T, ie = e, zt = null, T = !0) : T = !1
                    }
                    T || aa(e)
                }
                if (x = e.memoizedState, x !== null && (x = x.dehydrated, x !== null)) return zu(x) ? e.lanes = 32 : e.lanes = 536870912, null;
                sn(e)
            }
            return x = l.children, l = l.fallback, o ? (Cn(), o = e.mode, x = Ds({
                mode: "hidden",
                children: x
            }, o), l = In(l, o, n, null), x.return = e, l.return = e, x.sibling = l, e.child = x, o = e.child, o.memoizedState = Jo(n), o.childLanes = $o(t, g, n), e.memoizedState = Fo, l) : (Nn(e), Wo(e, x))
        }
        if (T = t.memoizedState, T !== null && (x = T.dehydrated, x !== null)) {
            if (u) e.flags & 256 ? (Nn(e), e.flags &= -257, e = Io(t, e, n)) : e.memoizedState !== null ? (Cn(), e.child = t.child, e.flags |= 128, e = null) : (Cn(), o = l.fallback, x = e.mode, l = Ds({
                mode: "visible",
                children: l.children
            }, x), o = In(o, x, n, null), o.flags |= 2, l.return = e, o.return = e, l.sibling = o, e.child = l, Ka(e, t.child, null, n), l = e.child, l.memoizedState = Jo(n), l.childLanes = $o(t, g, n), e.memoizedState = Fo, e = o);
            else if (Nn(e), zu(x)) {
                if (g = x.nextSibling && x.nextSibling.dataset, g) var D = g.dgst;
                g = D, l = Error(r(419)), l.stack = "", l.digest = g, _i({
                    value: l,
                    source: null,
                    stack: null
                }), e = Io(t, e, n)
            } else if (Qt || Ui(t, e, n, !1), g = (n & t.childLanes) !== 0, Qt || g) {
                if (g = Mt, g !== null && (l = n & -n, l = (l & 42) !== 0 ? 1 : zr(l), l = (l & (g.suspendedLanes | n)) !== 0 ? 0 : l, l !== 0 && l !== T.retryLane)) throw T.retryLane = l, za(t, l), Se(g, t, l), _d;
                x.data === "$?" || yu(), e = Io(t, e, n)
            } else x.data === "$?" ? (e.flags |= 192, e.child = t.child, e = null) : (t = T.treeContext, zt = He(x.nextSibling), ie = e, vt = !0, na = null, ke = !1, t !== null && (Ne[Ce++] = tn, Ne[Ce++] = en, Ne[Ce++] = ta, tn = t.id, en = t.overflow, ta = e), e = Wo(e, l.children), e.flags |= 4096);
            return e
        }
        return o ? (Cn(), o = l.fallback, x = e.mode, T = t.child, D = T.sibling, l = Ie(T, {
            mode: "hidden",
            children: l.children
        }), l.subtreeFlags = T.subtreeFlags & 65011712, D !== null ? o = Ie(D, o) : (o = In(o, x, n, null), o.flags |= 2), o.return = e, l.return = e, l.sibling = o, e.child = l, l = o, o = e.child, x = t.child.memoizedState, x === null ? x = Jo(n) : (T = x.cachePool, T !== null ? (D = Yt._currentValue, T = T.parent !== D ? {
            parent: D,
            pool: D
        } : T) : T = Rh(), x = {
            baseLanes: x.baseLanes | n,
            cachePool: T
        }), o.memoizedState = x, o.childLanes = $o(t, g, n), e.memoizedState = Fo, l) : (Nn(e), n = t.child, t = n.sibling, n = Ie(n, {
            mode: "visible",
            children: l.children
        }), n.return = e, n.sibling = null, t !== null && (g = e.deletions, g === null ? (e.deletions = [t], e.flags |= 16) : g.push(t)), e.child = n, e.memoizedState = null, n)
    }

    function Wo(t, e) {
        return e = Ds({
            mode: "visible",
            children: e
        }, t.mode), e.return = t, t.child = e
    }

    function Ds(t, e) {
        return t = ge(22, t, null, e), t.lanes = 0, t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }, t
    }

    function Io(t, e, n) {
        return Ka(e, t.child, null, n), t = Wo(e, e.pendingProps.children), t.flags |= 2, e.memoizedState = null, t
    }

    function Pd(t, e, n) {
        t.lanes |= e;
        var l = t.alternate;
        l !== null && (l.lanes |= e), yo(t.return, e, n)
    }

    function tu(t, e, n, l, o) {
        var u = t.memoizedState;
        u === null ? t.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: n,
            tailMode: o
        } : (u.isBackwards = e, u.rendering = null, u.renderingStartTime = 0, u.last = l, u.tail = n, u.tailMode = o)
    }

    function Qd(t, e, n) {
        var l = e.pendingProps,
            o = l.revealOrder,
            u = l.tail;
        if (Jt(t, e, l.children, n), l = Xt.current, (l & 2) !== 0) l = l & 1 | 2, e.flags |= 128;
        else {
            if (t !== null && (t.flags & 128) !== 0) t: for (t = e.child; t !== null;) {
                if (t.tag === 13) t.memoizedState !== null && Pd(t, n, e);
                else if (t.tag === 19) Pd(t, n, e);
                else if (t.child !== null) {
                    t.child.return = t, t = t.child;
                    continue
                }
                if (t === e) break t;
                for (; t.sibling === null;) {
                    if (t.return === null || t.return === e) break t;
                    t = t.return
                }
                t.sibling.return = t.return, t = t.sibling
            }
            l &= 1
        }
        switch (K(Xt, l), o) {
            case "forwards":
                for (n = e.child, o = null; n !== null;) t = n.alternate, t !== null && Ms(t) === null && (o = n), n = n.sibling;
                n = o, n === null ? (o = e.child, e.child = null) : (o = n.sibling, n.sibling = null), tu(e, !1, o, n, u);
                break;
            case "backwards":
                for (n = null, o = e.child, e.child = null; o !== null;) {
                    if (t = o.alternate, t !== null && Ms(t) === null) {
                        e.child = o;
                        break
                    }
                    t = o.sibling, o.sibling = n, n = o, o = t
                }
                tu(e, !0, n, null, u);
                break;
            case "together":
                tu(e, !1, null, null, void 0);
                break;
            default:
                e.memoizedState = null
        }
        return e.child
    }

    function rn(t, e, n) {
        if (t !== null && (e.dependencies = t.dependencies), Vn |= e.lanes, (n & e.childLanes) === 0)
            if (t !== null) {
                if (Ui(t, e, n, !1), (n & e.childLanes) === 0) return null
            } else return null;
        if (t !== null && e.child !== t.child) throw Error(r(153));
        if (e.child !== null) {
            for (t = e.child, n = Ie(t, t.pendingProps), e.child = n, n.return = e; t.sibling !== null;) t = t.sibling, n = n.sibling = Ie(t, t.pendingProps), n.return = e;
            n.sibling = null
        }
        return e.child
    }

    function eu(t, e) {
        return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && us(t)))
    }

    function px(t, e, n) {
        switch (e.tag) {
            case 3:
                wt(e, e.stateNode.containerInfo), Tn(e, Yt, t.memoizedState.cache), Li();
                break;
            case 27:
            case 5:
                Dr(e);
                break;
            case 4:
                wt(e, e.stateNode.containerInfo);
                break;
            case 10:
                Tn(e, e.type, e.memoizedProps.value);
                break;
            case 13:
                var l = e.memoizedState;
                if (l !== null) return l.dehydrated !== null ? (Nn(e), e.flags |= 128, null) : (n & e.child.childLanes) !== 0 ? Kd(t, e, n) : (Nn(e), t = rn(t, e, n), t !== null ? t.sibling : null);
                Nn(e);
                break;
            case 19:
                var o = (t.flags & 128) !== 0;
                if (l = (n & e.childLanes) !== 0, l || (Ui(t, e, n, !1), l = (n & e.childLanes) !== 0), o) {
                    if (l) return Qd(t, e, n);
                    e.flags |= 128
                }
                if (o = e.memoizedState, o !== null && (o.rendering = null, o.tail = null, o.lastEffect = null), K(Xt, Xt.current), l) break;
                return null;
            case 22:
            case 23:
                return e.lanes = 0, Gd(t, e, n);
            case 24:
                Tn(e, Yt, t.memoizedState.cache)
        }
        return rn(t, e, n)
    }

    function Zd(t, e, n) {
        if (t !== null)
            if (t.memoizedProps !== e.pendingProps) Qt = !0;
            else {
                if (!eu(t, n) && (e.flags & 128) === 0) return Qt = !1, px(t, e, n);
                Qt = (t.flags & 131072) !== 0
            }
        else Qt = !1, vt && (e.flags & 1048576) !== 0 && Eh(e, os, e.index);
        switch (e.lanes = 0, e.tag) {
            case 16:
                t: {
                    t = e.pendingProps;
                    var l = e.elementType,
                        o = l._init;
                    if (l = o(l._payload), e.type = l, typeof l == "function") uo(l) ? (t = oa(l, t), e.tag = 1, e = Yd(null, e, l, t, n)) : (e.tag = 0, e = Zo(null, e, l, t, n));
                    else {
                        if (l != null) {
                            if (o = l.$$typeof, o === J) {
                                e.tag = 11, e = Ud(null, e, l, t, n);
                                break t
                            } else if (o === W) {
                                e.tag = 14, e = Bd(null, e, l, t, n);
                                break t
                            }
                        }
                        throw e = Te(l) || l, Error(r(306, e, ""))
                    }
                }
                return e;
            case 0:
                return Zo(t, e, e.type, e.pendingProps, n);
            case 1:
                return l = e.type, o = oa(l, e.pendingProps), Yd(t, e, l, o, n);
            case 3:
                t: {
                    if (wt(e, e.stateNode.containerInfo), t === null) throw Error(r(387));l = e.pendingProps;
                    var u = e.memoizedState;o = u.element,
                    Eo(t, e),
                    Xi(e, l, null, n);
                    var g = e.memoizedState;
                    if (l = g.cache, Tn(e, Yt, l), l !== u.cache && vo(e, [Yt], n, !0), Yi(), l = g.element, u.isDehydrated)
                        if (u = {
                                element: l,
                                isDehydrated: !1,
                                cache: g.cache
                            }, e.updateQueue.baseState = u, e.memoizedState = u, e.flags & 256) {
                            e = Xd(t, e, l, n);
                            break t
                        } else if (l !== o) {
                        o = Me(Error(r(424)), e), _i(o), e = Xd(t, e, l, n);
                        break t
                    } else {
                        switch (t = e.stateNode.containerInfo, t.nodeType) {
                            case 9:
                                t = t.body;
                                break;
                            default:
                                t = t.nodeName === "HTML" ? t.ownerDocument.body : t
                        }
                        for (zt = He(t.firstChild), ie = e, vt = !0, na = null, ke = !0, n = wd(e, null, l, n), e.child = n; n;) n.flags = n.flags & -3 | 4096, n = n.sibling
                    } else {
                        if (Li(), l === o) {
                            e = rn(t, e, n);
                            break t
                        }
                        Jt(t, e, l, n)
                    }
                    e = e.child
                }
                return e;
            case 26:
                return Cs(t, e), t === null ? (n = Wm(e.type, null, e.pendingProps, null)) ? e.memoizedState = n : vt || (n = e.type, t = e.pendingProps, l = Ys(lt.current).createElement(n), l[te] = e, l[se] = t, Wt(l, n, t), Pt(l), e.stateNode = l) : e.memoizedState = Wm(e.type, t.memoizedProps, e.pendingProps, t.memoizedState), null;
            case 27:
                return Dr(e), t === null && vt && (l = e.stateNode = Fm(e.type, e.pendingProps, lt.current), ie = e, ke = !0, o = zt, Un(e.type) ? (Lu = o, zt = He(l.firstChild)) : zt = o), Jt(t, e, e.pendingProps.children, n), Cs(t, e), t === null && (e.flags |= 4194304), e.child;
            case 5:
                return t === null && vt && ((o = l = zt) && (l = Yx(l, e.type, e.pendingProps, ke), l !== null ? (e.stateNode = l, ie = e, zt = He(l.firstChild), ke = !1, o = !0) : o = !1), o || aa(e)), Dr(e), o = e.type, u = e.pendingProps, g = t !== null ? t.memoizedProps : null, l = u.children, Ru(o, u) ? l = null : g !== null && Ru(o, g) && (e.flags |= 32), e.memoizedState !== null && (o = jo(t, e, rx, null, null, n), hl._currentValue = o), Cs(t, e), Jt(t, e, l, n), e.child;
            case 6:
                return t === null && vt && ((t = n = zt) && (n = Xx(n, e.pendingProps, ke), n !== null ? (e.stateNode = n, ie = e, zt = null, t = !0) : t = !1), t || aa(e)), null;
            case 13:
                return Kd(t, e, n);
            case 4:
                return wt(e, e.stateNode.containerInfo), l = e.pendingProps, t === null ? e.child = Ka(e, null, l, n) : Jt(t, e, l, n), e.child;
            case 11:
                return Ud(t, e, e.type, e.pendingProps, n);
            case 7:
                return Jt(t, e, e.pendingProps, n), e.child;
            case 8:
                return Jt(t, e, e.pendingProps.children, n), e.child;
            case 12:
                return Jt(t, e, e.pendingProps.children, n), e.child;
            case 10:
                return l = e.pendingProps, Tn(e, e.type, l.value), Jt(t, e, l.children, n), e.child;
            case 9:
                return o = e.type._context, l = e.pendingProps.children, la(e), o = ee(o), l = l(o), e.flags |= 1, Jt(t, e, l, n), e.child;
            case 14:
                return Bd(t, e, e.type, e.pendingProps, n);
            case 15:
                return Hd(t, e, e.type, e.pendingProps, n);
            case 19:
                return Qd(t, e, n);
            case 31:
                return l = e.pendingProps, n = e.mode, l = {
                    mode: l.mode,
                    children: l.children
                }, t === null ? (n = Ds(l, n), n.ref = e.ref, e.child = n, n.return = e, e = n) : (n = Ie(t.child, l), n.ref = e.ref, e.child = n, n.return = e, e = n), e;
            case 22:
                return Gd(t, e, n);
            case 24:
                return la(e), l = ee(Yt), t === null ? (o = So(), o === null && (o = Mt, u = xo(), o.pooledCache = u, u.refCount++, u !== null && (o.pooledCacheLanes |= n), o = u), e.memoizedState = {
                    parent: l,
                    cache: o
                }, Ao(e), Tn(e, Yt, o)) : ((t.lanes & n) !== 0 && (Eo(t, e), Xi(e, null, null, n), Yi()), o = t.memoizedState, u = e.memoizedState, o.parent !== l ? (o = {
                    parent: l,
                    cache: l
                }, e.memoizedState = o, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = o), Tn(e, Yt, l)) : (l = u.cache, Tn(e, Yt, l), l !== o.cache && vo(e, [Yt], n, !0))), Jt(t, e, e.pendingProps.children, n), e.child;
            case 29:
                throw e.pendingProps
        }
        throw Error(r(156, e.tag))
    }

    function on(t) {
        t.flags |= 4
    }

    function Fd(t, e) {
        if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0) t.flags &= -16777217;
        else if (t.flags |= 16777216, !ap(e)) {
            if (e = De.current, e !== null && ((mt & 4194048) === mt ? Ye !== null : (mt & 62914560) !== mt && (mt & 536870912) === 0 || e !== Ye)) throw qi = To, Oh;
            t.flags |= 8192
        }
    }

    function js(t, e) {
        e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? Nf() : 536870912, t.lanes |= e, Fa |= e)
    }

    function $i(t, e) {
        if (!vt) switch (t.tailMode) {
            case "hidden":
                e = t.tail;
                for (var n = null; e !== null;) e.alternate !== null && (n = e), e = e.sibling;
                n === null ? t.tail = null : n.sibling = null;
                break;
            case "collapsed":
                n = t.tail;
                for (var l = null; n !== null;) n.alternate !== null && (l = n), n = n.sibling;
                l === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null
        }
    }

    function Rt(t) {
        var e = t.alternate !== null && t.alternate.child === t.child,
            n = 0,
            l = 0;
        if (e)
            for (var o = t.child; o !== null;) n |= o.lanes | o.childLanes, l |= o.subtreeFlags & 65011712, l |= o.flags & 65011712, o.return = t, o = o.sibling;
        else
            for (o = t.child; o !== null;) n |= o.lanes | o.childLanes, l |= o.subtreeFlags, l |= o.flags, o.return = t, o = o.sibling;
        return t.subtreeFlags |= l, t.childLanes = n, e
    }

    function gx(t, e, n) {
        var l = e.pendingProps;
        switch (mo(e), e.tag) {
            case 31:
            case 16:
            case 15:
            case 0:
            case 11:
            case 7:
            case 8:
            case 12:
            case 9:
            case 14:
                return Rt(e), null;
            case 1:
                return Rt(e), null;
            case 3:
                return n = e.stateNode, l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), an(Yt), vn(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (t === null || t.child === null) && (zi(e) ? on(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Nh())), Rt(e), null;
            case 26:
                return n = e.memoizedState, t === null ? (on(e), n !== null ? (Rt(e), Fd(e, n)) : (Rt(e), e.flags &= -16777217)) : n ? n !== t.memoizedState ? (on(e), Rt(e), Fd(e, n)) : (Rt(e), e.flags &= -16777217) : (t.memoizedProps !== l && on(e), Rt(e), e.flags &= -16777217), null;
            case 27:
                ql(e), n = lt.current;
                var o = e.type;
                if (t !== null && e.stateNode != null) t.memoizedProps !== l && on(e);
                else {
                    if (!l) {
                        if (e.stateNode === null) throw Error(r(166));
                        return Rt(e), null
                    }
                    t = tt.current, zi(e) ? Mh(e) : (t = Fm(o, l, n), e.stateNode = t, on(e))
                }
                return Rt(e), null;
            case 5:
                if (ql(e), n = e.type, t !== null && e.stateNode != null) t.memoizedProps !== l && on(e);
                else {
                    if (!l) {
                        if (e.stateNode === null) throw Error(r(166));
                        return Rt(e), null
                    }
                    if (t = tt.current, zi(e)) Mh(e);
                    else {
                        switch (o = Ys(lt.current), t) {
                            case 1:
                                t = o.createElementNS("http://www.w3.org/2000/svg", n);
                                break;
                            case 2:
                                t = o.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                                break;
                            default:
                                switch (n) {
                                    case "svg":
                                        t = o.createElementNS("http://www.w3.org/2000/svg", n);
                                        break;
                                    case "math":
                                        t = o.createElementNS("http://www.w3.org/1998/Math/MathML", n);
                                        break;
                                    case "script":
                                        t = o.createElement("div"), t.innerHTML = "<script><\/script>", t = t.removeChild(t.firstChild);
                                        break;
                                    case "select":
                                        t = typeof l.is == "string" ? o.createElement("select", {
                                            is: l.is
                                        }) : o.createElement("select"), l.multiple ? t.multiple = !0 : l.size && (t.size = l.size);
                                        break;
                                    default:
                                        t = typeof l.is == "string" ? o.createElement(n, {
                                            is: l.is
                                        }) : o.createElement(n)
                                }
                        }
                        t[te] = e, t[se] = l;
                        t: for (o = e.child; o !== null;) {
                            if (o.tag === 5 || o.tag === 6) t.appendChild(o.stateNode);
                            else if (o.tag !== 4 && o.tag !== 27 && o.child !== null) {
                                o.child.return = o, o = o.child;
                                continue
                            }
                            if (o === e) break t;
                            for (; o.sibling === null;) {
                                if (o.return === null || o.return === e) break t;
                                o = o.return
                            }
                            o.sibling.return = o.return, o = o.sibling
                        }
                        e.stateNode = t;
                        t: switch (Wt(t, n, l), n) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                t = !!l.autoFocus;
                                break t;
                            case "img":
                                t = !0;
                                break t;
                            default:
                                t = !1
                        }
                        t && on(e)
                    }
                }
                return Rt(e), e.flags &= -16777217, null;
            case 6:
                if (t && e.stateNode != null) t.memoizedProps !== l && on(e);
                else {
                    if (typeof l != "string" && e.stateNode === null) throw Error(r(166));
                    if (t = lt.current, zi(e)) {
                        if (t = e.stateNode, n = e.memoizedProps, l = null, o = ie, o !== null) switch (o.tag) {
                            case 27:
                            case 5:
                                l = o.memoizedProps
                        }
                        t[te] = e, t = !!(t.nodeValue === n || l !== null && l.suppressHydrationWarning === !0 || km(t.nodeValue, n)), t || aa(e)
                    } else t = Ys(t).createTextNode(l), t[te] = e, e.stateNode = t
                }
                return Rt(e), null;
            case 13:
                if (l = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
                    if (o = zi(e), l !== null && l.dehydrated !== null) {
                        if (t === null) {
                            if (!o) throw Error(r(318));
                            if (o = e.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(r(317));
                            o[te] = e
                        } else Li(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
                        Rt(e), o = !1
                    } else o = Nh(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = o), o = !0;
                    if (!o) return e.flags & 256 ? (sn(e), e) : (sn(e), null)
                }
                if (sn(e), (e.flags & 128) !== 0) return e.lanes = n, e;
                if (n = l !== null, t = t !== null && t.memoizedState !== null, n) {
                    l = e.child, o = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (o = l.alternate.memoizedState.cachePool.pool);
                    var u = null;
                    l.memoizedState !== null && l.memoizedState.cachePool !== null && (u = l.memoizedState.cachePool.pool), u !== o && (l.flags |= 2048)
                }
                return n !== t && n && (e.child.flags |= 8192), js(e, e.updateQueue), Rt(e), null;
            case 4:
                return vn(), t === null && wu(e.stateNode.containerInfo), Rt(e), null;
            case 10:
                return an(e.type), Rt(e), null;
            case 19:
                if (Q(Xt), o = e.memoizedState, o === null) return Rt(e), null;
                if (l = (e.flags & 128) !== 0, u = o.rendering, u === null)
                    if (l) $i(o, !1);
                    else {
                        if (Lt !== 0 || t !== null && (t.flags & 128) !== 0)
                            for (t = e.child; t !== null;) {
                                if (u = Ms(t), u !== null) {
                                    for (e.flags |= 128, $i(o, !1), t = u.updateQueue, e.updateQueue = t, js(e, t), e.subtreeFlags = 0, t = n, n = e.child; n !== null;) Ah(n, t), n = n.sibling;
                                    return K(Xt, Xt.current & 1 | 2), e.child
                                }
                                t = t.sibling
                            }
                        o.tail !== null && qe() > Vs && (e.flags |= 128, l = !0, $i(o, !1), e.lanes = 4194304)
                    }
                else {
                    if (!l)
                        if (t = Ms(u), t !== null) {
                            if (e.flags |= 128, l = !0, t = t.updateQueue, e.updateQueue = t, js(e, t), $i(o, !0), o.tail === null && o.tailMode === "hidden" && !u.alternate && !vt) return Rt(e), null
                        } else 2 * qe() - o.renderingStartTime > Vs && n !== 536870912 && (e.flags |= 128, l = !0, $i(o, !1), e.lanes = 4194304);
                    o.isBackwards ? (u.sibling = e.child, e.child = u) : (t = o.last, t !== null ? t.sibling = u : e.child = u, o.last = u)
                }
                return o.tail !== null ? (e = o.tail, o.rendering = e, o.tail = e.sibling, o.renderingStartTime = qe(), e.sibling = null, t = Xt.current, K(Xt, l ? t & 1 | 2 : t & 1), e) : (Rt(e), null);
            case 22:
            case 23:
                return sn(e), Co(), l = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (e.flags |= 8192) : l && (e.flags |= 8192), l ? (n & 536870912) !== 0 && (e.flags & 128) === 0 && (Rt(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Rt(e), n = e.updateQueue, n !== null && js(e, n.retryQueue), n = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), l = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), l !== n && (e.flags |= 2048), t !== null && Q(sa), null;
            case 24:
                return n = null, t !== null && (n = t.memoizedState.cache), e.memoizedState.cache !== n && (e.flags |= 2048), an(Yt), Rt(e), null;
            case 25:
                return null;
            case 30:
                return null
        }
        throw Error(r(156, e.tag))
    }

    function yx(t, e) {
        switch (mo(e), e.tag) {
            case 1:
                return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
            case 3:
                return an(Yt), vn(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
            case 26:
            case 27:
            case 5:
                return ql(e), null;
            case 13:
                if (sn(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
                    if (e.alternate === null) throw Error(r(340));
                    Li()
                }
                return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
            case 19:
                return Q(Xt), null;
            case 4:
                return vn(), null;
            case 10:
                return an(e.type), null;
            case 22:
            case 23:
                return sn(e), Co(), t !== null && Q(sa), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
            case 24:
                return an(Yt), null;
            case 25:
                return null;
            default:
                return null
        }
    }

    function Jd(t, e) {
        switch (mo(e), e.tag) {
            case 3:
                an(Yt), vn();
                break;
            case 26:
            case 27:
            case 5:
                ql(e);
                break;
            case 4:
                vn();
                break;
            case 13:
                sn(e);
                break;
            case 19:
                Q(Xt);
                break;
            case 10:
                an(e.type);
                break;
            case 22:
            case 23:
                sn(e), Co(), t !== null && Q(sa);
                break;
            case 24:
                an(Yt)
        }
    }

    function Wi(t, e) {
        try {
            var n = e.updateQueue,
                l = n !== null ? n.lastEffect : null;
            if (l !== null) {
                var o = l.next;
                n = o;
                do {
                    if ((n.tag & t) === t) {
                        l = void 0;
                        var u = n.create,
                            g = n.inst;
                        l = u(), g.destroy = l
                    }
                    n = n.next
                } while (n !== o)
            }
        } catch (x) {
            Et(e, e.return, x)
        }
    }

    function Dn(t, e, n) {
        try {
            var l = e.updateQueue,
                o = l !== null ? l.lastEffect : null;
            if (o !== null) {
                var u = o.next;
                l = u;
                do {
                    if ((l.tag & t) === t) {
                        var g = l.inst,
                            x = g.destroy;
                        if (x !== void 0) {
                            g.destroy = void 0, o = e;
                            var T = n,
                                D = x;
                            try {
                                D()
                            } catch (L) {
                                Et(o, T, L)
                            }
                        }
                    }
                    l = l.next
                } while (l !== u)
            }
        } catch (L) {
            Et(e, e.return, L)
        }
    }

    function $d(t) {
        var e = t.updateQueue;
        if (e !== null) {
            var n = t.stateNode;
            try {
                Bh(e, n)
            } catch (l) {
                Et(t, t.return, l)
            }
        }
    }

    function Wd(t, e, n) {
        n.props = oa(t.type, t.memoizedProps), n.state = t.memoizedState;
        try {
            n.componentWillUnmount()
        } catch (l) {
            Et(t, e, l)
        }
    }

    function Ii(t, e) {
        try {
            var n = t.ref;
            if (n !== null) {
                switch (t.tag) {
                    case 26:
                    case 27:
                    case 5:
                        var l = t.stateNode;
                        break;
                    case 30:
                        l = t.stateNode;
                        break;
                    default:
                        l = t.stateNode
                }
                typeof n == "function" ? t.refCleanup = n(l) : n.current = l
            }
        } catch (o) {
            Et(t, e, o)
        }
    }

    function Xe(t, e) {
        var n = t.ref,
            l = t.refCleanup;
        if (n !== null)
            if (typeof l == "function") try {
                l()
            } catch (o) {
                Et(t, e, o)
            } finally {
                t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null)
            } else if (typeof n == "function") try {
                n(null)
            } catch (o) {
                Et(t, e, o)
            } else n.current = null
    }

    function Id(t) {
        var e = t.type,
            n = t.memoizedProps,
            l = t.stateNode;
        try {
            t: switch (e) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                    n.autoFocus && l.focus();
                    break t;
                case "img":
                    n.src ? l.src = n.src : n.srcSet && (l.srcset = n.srcSet)
            }
        }
        catch (o) {
            Et(t, t.return, o)
        }
    }

    function nu(t, e, n) {
        try {
            var l = t.stateNode;
            Bx(l, t.type, n, e), l[se] = e
        } catch (o) {
            Et(t, t.return, o)
        }
    }

    function tm(t) {
        return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Un(t.type) || t.tag === 4
    }

    function au(t) {
        t: for (;;) {
            for (; t.sibling === null;) {
                if (t.return === null || tm(t.return)) return null;
                t = t.return
            }
            for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
                if (t.tag === 27 && Un(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
                t.child.return = t, t = t.child
            }
            if (!(t.flags & 2)) return t.stateNode
        }
    }

    function iu(t, e, n) {
        var l = t.tag;
        if (l === 5 || l === 6) t = t.stateNode, e ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(t, e) : (e = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, e.appendChild(t), n = n._reactRootContainer, n != null || e.onclick !== null || (e.onclick = ks));
        else if (l !== 4 && (l === 27 && Un(t.type) && (n = t.stateNode, e = null), t = t.child, t !== null))
            for (iu(t, e, n), t = t.sibling; t !== null;) iu(t, e, n), t = t.sibling
    }

    function Rs(t, e, n) {
        var l = t.tag;
        if (l === 5 || l === 6) t = t.stateNode, e ? n.insertBefore(t, e) : n.appendChild(t);
        else if (l !== 4 && (l === 27 && Un(t.type) && (n = t.stateNode), t = t.child, t !== null))
            for (Rs(t, e, n), t = t.sibling; t !== null;) Rs(t, e, n), t = t.sibling
    }

    function em(t) {
        var e = t.stateNode,
            n = t.memoizedProps;
        try {
            for (var l = t.type, o = e.attributes; o.length;) e.removeAttributeNode(o[0]);
            Wt(e, l, n), e[te] = t, e[se] = n
        } catch (u) {
            Et(t, t.return, u)
        }
    }
    var un = !1,
        Bt = !1,
        lu = !1,
        nm = typeof WeakSet == "function" ? WeakSet : Set,
        Zt = null;

    function vx(t, e) {
        if (t = t.containerInfo, Du = Fs, t = dh(t), no(t)) {
            if ("selectionStart" in t) var n = {
                start: t.selectionStart,
                end: t.selectionEnd
            };
            else t: {
                n = (n = t.ownerDocument) && n.defaultView || window;
                var l = n.getSelection && n.getSelection();
                if (l && l.rangeCount !== 0) {
                    n = l.anchorNode;
                    var o = l.anchorOffset,
                        u = l.focusNode;
                    l = l.focusOffset;
                    try {
                        n.nodeType, u.nodeType
                    } catch {
                        n = null;
                        break t
                    }
                    var g = 0,
                        x = -1,
                        T = -1,
                        D = 0,
                        L = 0,
                        G = t,
                        j = null;
                    e: for (;;) {
                        for (var R; G !== n || o !== 0 && G.nodeType !== 3 || (x = g + o), G !== u || l !== 0 && G.nodeType !== 3 || (T = g + l), G.nodeType === 3 && (g += G.nodeValue.length), (R = G.firstChild) !== null;) j = G, G = R;
                        for (;;) {
                            if (G === t) break e;
                            if (j === n && ++D === o && (x = g), j === u && ++L === l && (T = g), (R = G.nextSibling) !== null) break;
                            G = j, j = G.parentNode
                        }
                        G = R
                    }
                    n = x === -1 || T === -1 ? null : {
                        start: x,
                        end: T
                    }
                } else n = null
            }
            n = n || {
                start: 0,
                end: 0
            }
        } else n = null;
        for (ju = {
                focusedElem: t,
                selectionRange: n
            }, Fs = !1, Zt = e; Zt !== null;)
            if (e = Zt, t = e.child, (e.subtreeFlags & 1024) !== 0 && t !== null) t.return = e, Zt = t;
            else
                for (; Zt !== null;) {
                    switch (e = Zt, u = e.alternate, t = e.flags, e.tag) {
                        case 0:
                            break;
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if ((t & 1024) !== 0 && u !== null) {
                                t = void 0, n = e, o = u.memoizedProps, u = u.memoizedState, l = n.stateNode;
                                try {
                                    var at = oa(n.type, o, n.elementType === n.type);
                                    t = l.getSnapshotBeforeUpdate(at, u), l.__reactInternalSnapshotBeforeUpdate = t
                                } catch (et) {
                                    Et(n, n.return, et)
                                }
                            }
                            break;
                        case 3:
                            if ((t & 1024) !== 0) {
                                if (t = e.stateNode.containerInfo, n = t.nodeType, n === 9) Vu(t);
                                else if (n === 1) switch (t.nodeName) {
                                    case "HEAD":
                                    case "HTML":
                                    case "BODY":
                                        Vu(t);
                                        break;
                                    default:
                                        t.textContent = ""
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
                            if ((t & 1024) !== 0) throw Error(r(163))
                    }
                    if (t = e.sibling, t !== null) {
                        t.return = e.return, Zt = t;
                        break
                    }
                    Zt = e.return
                }
    }

    function am(t, e, n) {
        var l = n.flags;
        switch (n.tag) {
            case 0:
            case 11:
            case 15:
                jn(t, n), l & 4 && Wi(5, n);
                break;
            case 1:
                if (jn(t, n), l & 4)
                    if (t = n.stateNode, e === null) try {
                        t.componentDidMount()
                    } catch (g) {
                        Et(n, n.return, g)
                    } else {
                        var o = oa(n.type, e.memoizedProps);
                        e = e.memoizedState;
                        try {
                            t.componentDidUpdate(o, e, t.__reactInternalSnapshotBeforeUpdate)
                        } catch (g) {
                            Et(n, n.return, g)
                        }
                    }
                l & 64 && $d(n), l & 512 && Ii(n, n.return);
                break;
            case 3:
                if (jn(t, n), l & 64 && (t = n.updateQueue, t !== null)) {
                    if (e = null, n.child !== null) switch (n.child.tag) {
                        case 27:
                        case 5:
                            e = n.child.stateNode;
                            break;
                        case 1:
                            e = n.child.stateNode
                    }
                    try {
                        Bh(t, e)
                    } catch (g) {
                        Et(n, n.return, g)
                    }
                }
                break;
            case 27:
                e === null && l & 4 && em(n);
            case 26:
            case 5:
                jn(t, n), e === null && l & 4 && Id(n), l & 512 && Ii(n, n.return);
                break;
            case 12:
                jn(t, n);
                break;
            case 13:
                jn(t, n), l & 4 && sm(t, n), l & 64 && (t = n.memoizedState, t !== null && (t = t.dehydrated, t !== null && (n = Nx.bind(null, n), Kx(t, n))));
                break;
            case 22:
                if (l = n.memoizedState !== null || un, !l) {
                    e = e !== null && e.memoizedState !== null || Bt, o = un;
                    var u = Bt;
                    un = l, (Bt = e) && !u ? Rn(t, n, (n.subtreeFlags & 8772) !== 0) : jn(t, n), un = o, Bt = u
                }
                break;
            case 30:
                break;
            default:
                jn(t, n)
        }
    }

    function im(t) {
        var e = t.alternate;
        e !== null && (t.alternate = null, im(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Ur(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null
    }
    var Nt = null,
        ue = !1;

    function cn(t, e, n) {
        for (n = n.child; n !== null;) lm(t, e, n), n = n.sibling
    }

    function lm(t, e, n) {
        if (de && typeof de.onCommitFiberUnmount == "function") try {
            de.onCommitFiberUnmount(bi, n)
        } catch {}
        switch (n.tag) {
            case 26:
                Bt || Xe(n, e), cn(t, e, n), n.memoizedState ? n.memoizedState.count-- : n.stateNode && (n = n.stateNode, n.parentNode.removeChild(n));
                break;
            case 27:
                Bt || Xe(n, e);
                var l = Nt,
                    o = ue;
                Un(n.type) && (Nt = n.stateNode, ue = !1), cn(t, e, n), ol(n.stateNode), Nt = l, ue = o;
                break;
            case 5:
                Bt || Xe(n, e);
            case 6:
                if (l = Nt, o = ue, Nt = null, cn(t, e, n), Nt = l, ue = o, Nt !== null)
                    if (ue) try {
                        (Nt.nodeType === 9 ? Nt.body : Nt.nodeName === "HTML" ? Nt.ownerDocument.body : Nt).removeChild(n.stateNode)
                    } catch (u) {
                        Et(n, e, u)
                    } else try {
                        Nt.removeChild(n.stateNode)
                    } catch (u) {
                        Et(n, e, u)
                    }
                break;
            case 18:
                Nt !== null && (ue ? (t = Nt, Qm(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, n.stateNode), gl(t)) : Qm(Nt, n.stateNode));
                break;
            case 4:
                l = Nt, o = ue, Nt = n.stateNode.containerInfo, ue = !0, cn(t, e, n), Nt = l, ue = o;
                break;
            case 0:
            case 11:
            case 14:
            case 15:
                Bt || Dn(2, n, e), Bt || Dn(4, n, e), cn(t, e, n);
                break;
            case 1:
                Bt || (Xe(n, e), l = n.stateNode, typeof l.componentWillUnmount == "function" && Wd(n, e, l)), cn(t, e, n);
                break;
            case 21:
                cn(t, e, n);
                break;
            case 22:
                Bt = (l = Bt) || n.memoizedState !== null, cn(t, e, n), Bt = l;
                break;
            default:
                cn(t, e, n)
        }
    }

    function sm(t, e) {
        if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
            gl(t)
        } catch (n) {
            Et(e, e.return, n)
        }
    }

    function xx(t) {
        switch (t.tag) {
            case 13:
            case 19:
                var e = t.stateNode;
                return e === null && (e = t.stateNode = new nm), e;
            case 22:
                return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new nm), e;
            default:
                throw Error(r(435, t.tag))
        }
    }

    function su(t, e) {
        var n = xx(t);
        e.forEach(function(l) {
            var o = Cx.bind(null, t, l);
            n.has(l) || (n.add(l), l.then(o, o))
        })
    }

    function ye(t, e) {
        var n = e.deletions;
        if (n !== null)
            for (var l = 0; l < n.length; l++) {
                var o = n[l],
                    u = t,
                    g = e,
                    x = g;
                t: for (; x !== null;) {
                    switch (x.tag) {
                        case 27:
                            if (Un(x.type)) {
                                Nt = x.stateNode, ue = !1;
                                break t
                            }
                            break;
                        case 5:
                            Nt = x.stateNode, ue = !1;
                            break t;
                        case 3:
                        case 4:
                            Nt = x.stateNode.containerInfo, ue = !0;
                            break t
                    }
                    x = x.return
                }
                if (Nt === null) throw Error(r(160));
                lm(u, g, o), Nt = null, ue = !1, u = o.alternate, u !== null && (u.return = null), o.return = null
            }
        if (e.subtreeFlags & 13878)
            for (e = e.child; e !== null;) rm(e, t), e = e.sibling
    }
    var Be = null;

    function rm(t, e) {
        var n = t.alternate,
            l = t.flags;
        switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                ye(e, t), ve(t), l & 4 && (Dn(3, t, t.return), Wi(3, t), Dn(5, t, t.return));
                break;
            case 1:
                ye(e, t), ve(t), l & 512 && (Bt || n === null || Xe(n, n.return)), l & 64 && un && (t = t.updateQueue, t !== null && (l = t.callbacks, l !== null && (n = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = n === null ? l : n.concat(l))));
                break;
            case 26:
                var o = Be;
                if (ye(e, t), ve(t), l & 512 && (Bt || n === null || Xe(n, n.return)), l & 4) {
                    var u = n !== null ? n.memoizedState : null;
                    if (l = t.memoizedState, n === null)
                        if (l === null)
                            if (t.stateNode === null) {
                                t: {
                                    l = t.type,
                                    n = t.memoizedProps,
                                    o = o.ownerDocument || o;e: switch (l) {
                                        case "title":
                                            u = o.getElementsByTagName("title")[0], (!u || u[Ai] || u[te] || u.namespaceURI === "http://www.w3.org/2000/svg" || u.hasAttribute("itemprop")) && (u = o.createElement(l), o.head.insertBefore(u, o.querySelector("head > title"))), Wt(u, l, n), u[te] = t, Pt(u), l = u;
                                            break t;
                                        case "link":
                                            var g = ep("link", "href", o).get(l + (n.href || ""));
                                            if (g) {
                                                for (var x = 0; x < g.length; x++)
                                                    if (u = g[x], u.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && u.getAttribute("rel") === (n.rel == null ? null : n.rel) && u.getAttribute("title") === (n.title == null ? null : n.title) && u.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                                                        g.splice(x, 1);
                                                        break e
                                                    }
                                            }
                                            u = o.createElement(l), Wt(u, l, n), o.head.appendChild(u);
                                            break;
                                        case "meta":
                                            if (g = ep("meta", "content", o).get(l + (n.content || ""))) {
                                                for (x = 0; x < g.length; x++)
                                                    if (u = g[x], u.getAttribute("content") === (n.content == null ? null : "" + n.content) && u.getAttribute("name") === (n.name == null ? null : n.name) && u.getAttribute("property") === (n.property == null ? null : n.property) && u.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && u.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                                                        g.splice(x, 1);
                                                        break e
                                                    }
                                            }
                                            u = o.createElement(l), Wt(u, l, n), o.head.appendChild(u);
                                            break;
                                        default:
                                            throw Error(r(468, l))
                                    }
                                    u[te] = t,
                                    Pt(u),
                                    l = u
                                }
                                t.stateNode = l
                            }
                    else np(o, t.type, t.stateNode);
                    else t.stateNode = tp(o, l, t.memoizedProps);
                    else u !== l ? (u === null ? n.stateNode !== null && (n = n.stateNode, n.parentNode.removeChild(n)) : u.count--, l === null ? np(o, t.type, t.stateNode) : tp(o, l, t.memoizedProps)) : l === null && t.stateNode !== null && nu(t, t.memoizedProps, n.memoizedProps)
                }
                break;
            case 27:
                ye(e, t), ve(t), l & 512 && (Bt || n === null || Xe(n, n.return)), n !== null && l & 4 && nu(t, t.memoizedProps, n.memoizedProps);
                break;
            case 5:
                if (ye(e, t), ve(t), l & 512 && (Bt || n === null || Xe(n, n.return)), t.flags & 32) {
                    o = t.stateNode;
                    try {
                        Na(o, "")
                    } catch (R) {
                        Et(t, t.return, R)
                    }
                }
                l & 4 && t.stateNode != null && (o = t.memoizedProps, nu(t, o, n !== null ? n.memoizedProps : o)), l & 1024 && (lu = !0);
                break;
            case 6:
                if (ye(e, t), ve(t), l & 4) {
                    if (t.stateNode === null) throw Error(r(162));
                    l = t.memoizedProps, n = t.stateNode;
                    try {
                        n.nodeValue = l
                    } catch (R) {
                        Et(t, t.return, R)
                    }
                }
                break;
            case 3:
                if (Ps = null, o = Be, Be = Xs(e.containerInfo), ye(e, t), Be = o, ve(t), l & 4 && n !== null && n.memoizedState.isDehydrated) try {
                    gl(e.containerInfo)
                } catch (R) {
                    Et(t, t.return, R)
                }
                lu && (lu = !1, om(t));
                break;
            case 4:
                l = Be, Be = Xs(t.stateNode.containerInfo), ye(e, t), ve(t), Be = l;
                break;
            case 12:
                ye(e, t), ve(t);
                break;
            case 13:
                ye(e, t), ve(t), t.child.flags & 8192 && t.memoizedState !== null != (n !== null && n.memoizedState !== null) && (hu = qe()), l & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, su(t, l)));
                break;
            case 22:
                o = t.memoizedState !== null;
                var T = n !== null && n.memoizedState !== null,
                    D = un,
                    L = Bt;
                if (un = D || o, Bt = L || T, ye(e, t), Bt = L, un = D, ve(t), l & 8192) t: for (e = t.stateNode, e._visibility = o ? e._visibility & -2 : e._visibility | 1, o && (n === null || T || un || Bt || ua(t)), n = null, e = t;;) {
                    if (e.tag === 5 || e.tag === 26) {
                        if (n === null) {
                            T = n = e;
                            try {
                                if (u = T.stateNode, o) g = u.style, typeof g.setProperty == "function" ? g.setProperty("display", "none", "important") : g.display = "none";
                                else {
                                    x = T.stateNode;
                                    var G = T.memoizedProps.style,
                                        j = G != null && G.hasOwnProperty("display") ? G.display : null;
                                    x.style.display = j == null || typeof j == "boolean" ? "" : ("" + j).trim()
                                }
                            } catch (R) {
                                Et(T, T.return, R)
                            }
                        }
                    } else if (e.tag === 6) {
                        if (n === null) {
                            T = e;
                            try {
                                T.stateNode.nodeValue = o ? "" : T.memoizedProps
                            } catch (R) {
                                Et(T, T.return, R)
                            }
                        }
                    } else if ((e.tag !== 22 && e.tag !== 23 || e.memoizedState === null || e === t) && e.child !== null) {
                        e.child.return = e, e = e.child;
                        continue
                    }
                    if (e === t) break t;
                    for (; e.sibling === null;) {
                        if (e.return === null || e.return === t) break t;
                        n === e && (n = null), e = e.return
                    }
                    n === e && (n = null), e.sibling.return = e.return, e = e.sibling
                }
                l & 4 && (l = t.updateQueue, l !== null && (n = l.retryQueue, n !== null && (l.retryQueue = null, su(t, n))));
                break;
            case 19:
                ye(e, t), ve(t), l & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, su(t, l)));
                break;
            case 30:
                break;
            case 21:
                break;
            default:
                ye(e, t), ve(t)
        }
    }

    function ve(t) {
        var e = t.flags;
        if (e & 2) {
            try {
                for (var n, l = t.return; l !== null;) {
                    if (tm(l)) {
                        n = l;
                        break
                    }
                    l = l.return
                }
                if (n == null) throw Error(r(160));
                switch (n.tag) {
                    case 27:
                        var o = n.stateNode,
                            u = au(t);
                        Rs(t, u, o);
                        break;
                    case 5:
                        var g = n.stateNode;
                        n.flags & 32 && (Na(g, ""), n.flags &= -33);
                        var x = au(t);
                        Rs(t, x, g);
                        break;
                    case 3:
                    case 4:
                        var T = n.stateNode.containerInfo,
                            D = au(t);
                        iu(t, D, T);
                        break;
                    default:
                        throw Error(r(161))
                }
            } catch (L) {
                Et(t, t.return, L)
            }
            t.flags &= -3
        }
        e & 4096 && (t.flags &= -4097)
    }

    function om(t) {
        if (t.subtreeFlags & 1024)
            for (t = t.child; t !== null;) {
                var e = t;
                om(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), t = t.sibling
            }
    }

    function jn(t, e) {
        if (e.subtreeFlags & 8772)
            for (e = e.child; e !== null;) am(t, e.alternate, e), e = e.sibling
    }

    function ua(t) {
        for (t = t.child; t !== null;) {
            var e = t;
            switch (e.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                    Dn(4, e, e.return), ua(e);
                    break;
                case 1:
                    Xe(e, e.return);
                    var n = e.stateNode;
                    typeof n.componentWillUnmount == "function" && Wd(e, e.return, n), ua(e);
                    break;
                case 27:
                    ol(e.stateNode);
                case 26:
                case 5:
                    Xe(e, e.return), ua(e);
                    break;
                case 22:
                    e.memoizedState === null && ua(e);
                    break;
                case 30:
                    ua(e);
                    break;
                default:
                    ua(e)
            }
            t = t.sibling
        }
    }

    function Rn(t, e, n) {
        for (n = n && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null;) {
            var l = e.alternate,
                o = t,
                u = e,
                g = u.flags;
            switch (u.tag) {
                case 0:
                case 11:
                case 15:
                    Rn(o, u, n), Wi(4, u);
                    break;
                case 1:
                    if (Rn(o, u, n), l = u, o = l.stateNode, typeof o.componentDidMount == "function") try {
                        o.componentDidMount()
                    } catch (D) {
                        Et(l, l.return, D)
                    }
                    if (l = u, o = l.updateQueue, o !== null) {
                        var x = l.stateNode;
                        try {
                            var T = o.shared.hiddenCallbacks;
                            if (T !== null)
                                for (o.shared.hiddenCallbacks = null, o = 0; o < T.length; o++) Uh(T[o], x)
                        } catch (D) {
                            Et(l, l.return, D)
                        }
                    }
                    n && g & 64 && $d(u), Ii(u, u.return);
                    break;
                case 27:
                    em(u);
                case 26:
                case 5:
                    Rn(o, u, n), n && l === null && g & 4 && Id(u), Ii(u, u.return);
                    break;
                case 12:
                    Rn(o, u, n);
                    break;
                case 13:
                    Rn(o, u, n), n && g & 4 && sm(o, u);
                    break;
                case 22:
                    u.memoizedState === null && Rn(o, u, n), Ii(u, u.return);
                    break;
                case 30:
                    break;
                default:
                    Rn(o, u, n)
            }
            e = e.sibling
        }
    }

    function ru(t, e) {
        var n = null;
        t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (n = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== n && (t != null && t.refCount++, n != null && Bi(n))
    }

    function ou(t, e) {
        t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Bi(t))
    }

    function Ke(t, e, n, l) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null;) um(t, e, n, l), e = e.sibling
    }

    function um(t, e, n, l) {
        var o = e.flags;
        switch (e.tag) {
            case 0:
            case 11:
            case 15:
                Ke(t, e, n, l), o & 2048 && Wi(9, e);
                break;
            case 1:
                Ke(t, e, n, l);
                break;
            case 3:
                Ke(t, e, n, l), o & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Bi(t)));
                break;
            case 12:
                if (o & 2048) {
                    Ke(t, e, n, l), t = e.stateNode;
                    try {
                        var u = e.memoizedProps,
                            g = u.id,
                            x = u.onPostCommit;
                        typeof x == "function" && x(g, e.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0)
                    } catch (T) {
                        Et(e, e.return, T)
                    }
                } else Ke(t, e, n, l);
                break;
            case 13:
                Ke(t, e, n, l);
                break;
            case 23:
                break;
            case 22:
                u = e.stateNode, g = e.alternate, e.memoizedState !== null ? u._visibility & 2 ? Ke(t, e, n, l) : tl(t, e) : u._visibility & 2 ? Ke(t, e, n, l) : (u._visibility |= 2, Pa(t, e, n, l, (e.subtreeFlags & 10256) !== 0)), o & 2048 && ru(g, e);
                break;
            case 24:
                Ke(t, e, n, l), o & 2048 && ou(e.alternate, e);
                break;
            default:
                Ke(t, e, n, l)
        }
    }

    function Pa(t, e, n, l, o) {
        for (o = o && (e.subtreeFlags & 10256) !== 0, e = e.child; e !== null;) {
            var u = t,
                g = e,
                x = n,
                T = l,
                D = g.flags;
            switch (g.tag) {
                case 0:
                case 11:
                case 15:
                    Pa(u, g, x, T, o), Wi(8, g);
                    break;
                case 23:
                    break;
                case 22:
                    var L = g.stateNode;
                    g.memoizedState !== null ? L._visibility & 2 ? Pa(u, g, x, T, o) : tl(u, g) : (L._visibility |= 2, Pa(u, g, x, T, o)), o && D & 2048 && ru(g.alternate, g);
                    break;
                case 24:
                    Pa(u, g, x, T, o), o && D & 2048 && ou(g.alternate, g);
                    break;
                default:
                    Pa(u, g, x, T, o)
            }
            e = e.sibling
        }
    }

    function tl(t, e) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null;) {
                var n = t,
                    l = e,
                    o = l.flags;
                switch (l.tag) {
                    case 22:
                        tl(n, l), o & 2048 && ru(l.alternate, l);
                        break;
                    case 24:
                        tl(n, l), o & 2048 && ou(l.alternate, l);
                        break;
                    default:
                        tl(n, l)
                }
                e = e.sibling
            }
    }
    var el = 8192;

    function Qa(t) {
        if (t.subtreeFlags & el)
            for (t = t.child; t !== null;) cm(t), t = t.sibling
    }

    function cm(t) {
        switch (t.tag) {
            case 26:
                Qa(t), t.flags & el && t.memoizedState !== null && ib(Be, t.memoizedState, t.memoizedProps);
                break;
            case 5:
                Qa(t);
                break;
            case 3:
            case 4:
                var e = Be;
                Be = Xs(t.stateNode.containerInfo), Qa(t), Be = e;
                break;
            case 22:
                t.memoizedState === null && (e = t.alternate, e !== null && e.memoizedState !== null ? (e = el, el = 16777216, Qa(t), el = e) : Qa(t));
                break;
            default:
                Qa(t)
        }
    }

    function fm(t) {
        var e = t.alternate;
        if (e !== null && (t = e.child, t !== null)) {
            e.child = null;
            do e = t.sibling, t.sibling = null, t = e; while (t !== null)
        }
    }

    function nl(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var n = 0; n < e.length; n++) {
                    var l = e[n];
                    Zt = l, dm(l, t)
                }
            fm(t)
        }
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null;) hm(t), t = t.sibling
    }

    function hm(t) {
        switch (t.tag) {
            case 0:
            case 11:
            case 15:
                nl(t), t.flags & 2048 && Dn(9, t, t.return);
                break;
            case 3:
                nl(t);
                break;
            case 12:
                nl(t);
                break;
            case 22:
                var e = t.stateNode;
                t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Os(t)) : nl(t);
                break;
            default:
                nl(t)
        }
    }

    function Os(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var n = 0; n < e.length; n++) {
                    var l = e[n];
                    Zt = l, dm(l, t)
                }
            fm(t)
        }
        for (t = t.child; t !== null;) {
            switch (e = t, e.tag) {
                case 0:
                case 11:
                case 15:
                    Dn(8, e, e.return), Os(e);
                    break;
                case 22:
                    n = e.stateNode, n._visibility & 2 && (n._visibility &= -3, Os(e));
                    break;
                default:
                    Os(e)
            }
            t = t.sibling
        }
    }

    function dm(t, e) {
        for (; Zt !== null;) {
            var n = Zt;
            switch (n.tag) {
                case 0:
                case 11:
                case 15:
                    Dn(8, n, e);
                    break;
                case 23:
                case 22:
                    if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
                        var l = n.memoizedState.cachePool.pool;
                        l != null && l.refCount++
                    }
                    break;
                case 24:
                    Bi(n.memoizedState.cache)
            }
            if (l = n.child, l !== null) l.return = n, Zt = l;
            else t: for (n = t; Zt !== null;) {
                l = Zt;
                var o = l.sibling,
                    u = l.return;
                if (im(l), l === n) {
                    Zt = null;
                    break t
                }
                if (o !== null) {
                    o.return = u, Zt = o;
                    break t
                }
                Zt = u
            }
        }
    }
    var bx = {
            getCacheForType: function(t) {
                var e = ee(Yt),
                    n = e.data.get(t);
                return n === void 0 && (n = t(), e.data.set(t, n)), n
            }
        },
        Sx = typeof WeakMap == "function" ? WeakMap : Map,
        xt = 0,
        Mt = null,
        ht = null,
        mt = 0,
        bt = 0,
        xe = null,
        On = !1,
        Za = !1,
        uu = !1,
        fn = 0,
        Lt = 0,
        Vn = 0,
        ca = 0,
        cu = 0,
        je = 0,
        Fa = 0,
        al = null,
        ce = null,
        fu = !1,
        hu = 0,
        Vs = 1 / 0,
        zs = null,
        zn = null,
        $t = 0,
        Ln = null,
        Ja = null,
        $a = 0,
        du = 0,
        mu = null,
        mm = null,
        il = 0,
        pu = null;

    function be() {
        if ((xt & 2) !== 0 && mt !== 0) return mt & -mt;
        if (V.T !== null) {
            var t = Ba;
            return t !== 0 ? t : Tu()
        }
        return jf()
    }

    function pm() {
        je === 0 && (je = (mt & 536870912) === 0 || vt ? wf() : 536870912);
        var t = De.current;
        return t !== null && (t.flags |= 32), je
    }

    function Se(t, e, n) {
        (t === Mt && (bt === 2 || bt === 9) || t.cancelPendingCommit !== null) && (Wa(t, 0), _n(t, mt, je, !1)), Ti(t, n), ((xt & 2) === 0 || t !== Mt) && (t === Mt && ((xt & 2) === 0 && (ca |= n), Lt === 4 && _n(t, mt, je, !1)), Pe(t))
    }

    function gm(t, e, n) {
        if ((xt & 6) !== 0) throw Error(r(327));
        var l = !n && (e & 124) === 0 && (e & t.expiredLanes) === 0 || Si(t, e),
            o = l ? Ex(t, e) : vu(t, e, !0),
            u = l;
        do {
            if (o === 0) {
                Za && !l && _n(t, e, 0, !1);
                break
            } else {
                if (n = t.current.alternate, u && !Tx(n)) {
                    o = vu(t, e, !1), u = !1;
                    continue
                }
                if (o === 2) {
                    if (u = e, t.errorRecoveryDisabledLanes & u) var g = 0;
                    else g = t.pendingLanes & -536870913, g = g !== 0 ? g : g & 536870912 ? 536870912 : 0;
                    if (g !== 0) {
                        e = g;
                        t: {
                            var x = t;o = al;
                            var T = x.current.memoizedState.isDehydrated;
                            if (T && (Wa(x, g).flags |= 256), g = vu(x, g, !1), g !== 2) {
                                if (uu && !T) {
                                    x.errorRecoveryDisabledLanes |= u, ca |= u, o = 4;
                                    break t
                                }
                                u = ce, ce = o, u !== null && (ce === null ? ce = u : ce.push.apply(ce, u))
                            }
                            o = g
                        }
                        if (u = !1, o !== 2) continue
                    }
                }
                if (o === 1) {
                    Wa(t, 0), _n(t, e, 0, !0);
                    break
                }
                t: {
                    switch (l = t, u = o, u) {
                        case 0:
                        case 1:
                            throw Error(r(345));
                        case 4:
                            if ((e & 4194048) !== e) break;
                        case 6:
                            _n(l, e, je, !On);
                            break t;
                        case 2:
                            ce = null;
                            break;
                        case 3:
                        case 5:
                            break;
                        default:
                            throw Error(r(329))
                    }
                    if ((e & 62914560) === e && (o = hu + 300 - qe(), 10 < o)) {
                        if (_n(l, e, je, !On), Kl(l, 0, !0) !== 0) break t;
                        l.timeoutHandle = Km(ym.bind(null, l, n, ce, zs, fu, e, je, ca, Fa, On, u, 2, -0, 0), o);
                        break t
                    }
                    ym(l, n, ce, zs, fu, e, je, ca, Fa, On, u, 0, -0, 0)
                }
            }
            break
        } while (!0);
        Pe(t)
    }

    function ym(t, e, n, l, o, u, g, x, T, D, L, G, j, R) {
        if (t.timeoutHandle = -1, G = e.subtreeFlags, (G & 8192 || (G & 16785408) === 16785408) && (fl = {
                stylesheets: null,
                count: 0,
                unsuspend: ab
            }, cm(e), G = lb(), G !== null)) {
            t.cancelPendingCommit = G(Em.bind(null, t, e, u, n, l, o, g, x, T, L, 1, j, R)), _n(t, u, g, !D);
            return
        }
        Em(t, e, u, n, l, o, g, x, T)
    }

    function Tx(t) {
        for (var e = t;;) {
            var n = e.tag;
            if ((n === 0 || n === 11 || n === 15) && e.flags & 16384 && (n = e.updateQueue, n !== null && (n = n.stores, n !== null)))
                for (var l = 0; l < n.length; l++) {
                    var o = n[l],
                        u = o.getSnapshot;
                    o = o.value;
                    try {
                        if (!pe(u(), o)) return !1
                    } catch {
                        return !1
                    }
                }
            if (n = e.child, e.subtreeFlags & 16384 && n !== null) n.return = e, e = n;
            else {
                if (e === t) break;
                for (; e.sibling === null;) {
                    if (e.return === null || e.return === t) return !0;
                    e = e.return
                }
                e.sibling.return = e.return, e = e.sibling
            }
        }
        return !0
    }

    function _n(t, e, n, l) {
        e &= ~cu, e &= ~ca, t.suspendedLanes |= e, t.pingedLanes &= ~e, l && (t.warmLanes |= e), l = t.expirationTimes;
        for (var o = e; 0 < o;) {
            var u = 31 - me(o),
                g = 1 << u;
            l[u] = -1, o &= ~g
        }
        n !== 0 && Cf(t, n, e)
    }

    function Ls() {
        return (xt & 6) === 0 ? (ll(0), !1) : !0
    }

    function gu() {
        if (ht !== null) {
            if (bt === 0) var t = ht.return;
            else t = ht, nn = ia = null, Vo(t), Xa = null, Fi = 0, t = ht;
            for (; t !== null;) Jd(t.alternate, t), t = t.return;
            ht = null
        }
    }

    function Wa(t, e) {
        var n = t.timeoutHandle;
        n !== -1 && (t.timeoutHandle = -1, Gx(n)), n = t.cancelPendingCommit, n !== null && (t.cancelPendingCommit = null, n()), gu(), Mt = t, ht = n = Ie(t.current, null), mt = e, bt = 0, xe = null, On = !1, Za = Si(t, e), uu = !1, Fa = je = cu = ca = Vn = Lt = 0, ce = al = null, fu = !1, (e & 8) !== 0 && (e |= e & 32);
        var l = t.entangledLanes;
        if (l !== 0)
            for (t = t.entanglements, l &= e; 0 < l;) {
                var o = 31 - me(l),
                    u = 1 << o;
                e |= t[o], l &= ~u
            }
        return fn = e, as(), n
    }

    function vm(t, e) {
        ut = null, V.H = Ts, e === Gi || e === hs ? (e = Lh(), bt = 3) : e === Oh ? (e = Lh(), bt = 4) : bt = e === _d ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, xe = e, ht === null && (Lt = 1, Ns(t, Me(e, t.current)))
    }

    function xm() {
        var t = V.H;
        return V.H = Ts, t === null ? Ts : t
    }

    function bm() {
        var t = V.A;
        return V.A = bx, t
    }

    function yu() {
        Lt = 4, On || (mt & 4194048) !== mt && De.current !== null || (Za = !0), (Vn & 134217727) === 0 && (ca & 134217727) === 0 || Mt === null || _n(Mt, mt, je, !1)
    }

    function vu(t, e, n) {
        var l = xt;
        xt |= 2;
        var o = xm(),
            u = bm();
        (Mt !== t || mt !== e) && (zs = null, Wa(t, e)), e = !1;
        var g = Lt;
        t: do try {
                if (bt !== 0 && ht !== null) {
                    var x = ht,
                        T = xe;
                    switch (bt) {
                        case 8:
                            gu(), g = 6;
                            break t;
                        case 3:
                        case 2:
                        case 9:
                        case 6:
                            De.current === null && (e = !0);
                            var D = bt;
                            if (bt = 0, xe = null, Ia(t, x, T, D), n && Za) {
                                g = 0;
                                break t
                            }
                            break;
                        default:
                            D = bt, bt = 0, xe = null, Ia(t, x, T, D)
                    }
                }
                Ax(), g = Lt;
                break
            } catch (L) {
                vm(t, L)
            }
            while (!0);
            return e && t.shellSuspendCounter++, nn = ia = null, xt = l, V.H = o, V.A = u, ht === null && (Mt = null, mt = 0, as()), g
    }

    function Ax() {
        for (; ht !== null;) Sm(ht)
    }

    function Ex(t, e) {
        var n = xt;
        xt |= 2;
        var l = xm(),
            o = bm();
        Mt !== t || mt !== e ? (zs = null, Vs = qe() + 500, Wa(t, e)) : Za = Si(t, e);
        t: do try {
                if (bt !== 0 && ht !== null) {
                    e = ht;
                    var u = xe;
                    e: switch (bt) {
                        case 1:
                            bt = 0, xe = null, Ia(t, e, u, 1);
                            break;
                        case 2:
                        case 9:
                            if (Vh(u)) {
                                bt = 0, xe = null, Tm(e);
                                break
                            }
                            e = function() {
                                bt !== 2 && bt !== 9 || Mt !== t || (bt = 7), Pe(t)
                            }, u.then(e, e);
                            break t;
                        case 3:
                            bt = 7;
                            break t;
                        case 4:
                            bt = 5;
                            break t;
                        case 7:
                            Vh(u) ? (bt = 0, xe = null, Tm(e)) : (bt = 0, xe = null, Ia(t, e, u, 7));
                            break;
                        case 5:
                            var g = null;
                            switch (ht.tag) {
                                case 26:
                                    g = ht.memoizedState;
                                case 5:
                                case 27:
                                    var x = ht;
                                    if (!g || ap(g)) {
                                        bt = 0, xe = null;
                                        var T = x.sibling;
                                        if (T !== null) ht = T;
                                        else {
                                            var D = x.return;
                                            D !== null ? (ht = D, _s(D)) : ht = null
                                        }
                                        break e
                                    }
                            }
                            bt = 0, xe = null, Ia(t, e, u, 5);
                            break;
                        case 6:
                            bt = 0, xe = null, Ia(t, e, u, 6);
                            break;
                        case 8:
                            gu(), Lt = 6;
                            break t;
                        default:
                            throw Error(r(462))
                    }
                }
                Mx();
                break
            } catch (L) {
                vm(t, L)
            }
            while (!0);
            return nn = ia = null, V.H = l, V.A = o, xt = n, ht !== null ? 0 : (Mt = null, mt = 0, as(), Lt)
    }

    function Mx() {
        for (; ht !== null && !Qy();) Sm(ht)
    }

    function Sm(t) {
        var e = Zd(t.alternate, t, fn);
        t.memoizedProps = t.pendingProps, e === null ? _s(t) : ht = e
    }

    function Tm(t) {
        var e = t,
            n = e.alternate;
        switch (e.tag) {
            case 15:
            case 0:
                e = kd(n, e, e.pendingProps, e.type, void 0, mt);
                break;
            case 11:
                e = kd(n, e, e.pendingProps, e.type.render, e.ref, mt);
                break;
            case 5:
                Vo(e);
            default:
                Jd(n, e), e = ht = Ah(e, fn), e = Zd(n, e, fn)
        }
        t.memoizedProps = t.pendingProps, e === null ? _s(t) : ht = e
    }

    function Ia(t, e, n, l) {
        nn = ia = null, Vo(e), Xa = null, Fi = 0;
        var o = e.return;
        try {
            if (mx(t, o, e, n, mt)) {
                Lt = 1, Ns(t, Me(n, t.current)), ht = null;
                return
            }
        } catch (u) {
            if (o !== null) throw ht = o, u;
            Lt = 1, Ns(t, Me(n, t.current)), ht = null;
            return
        }
        e.flags & 32768 ? (vt || l === 1 ? t = !0 : Za || (mt & 536870912) !== 0 ? t = !1 : (On = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = De.current, l !== null && l.tag === 13 && (l.flags |= 16384))), Am(e, t)) : _s(e)
    }

    function _s(t) {
        var e = t;
        do {
            if ((e.flags & 32768) !== 0) {
                Am(e, On);
                return
            }
            t = e.return;
            var n = gx(e.alternate, e, fn);
            if (n !== null) {
                ht = n;
                return
            }
            if (e = e.sibling, e !== null) {
                ht = e;
                return
            }
            ht = e = t
        } while (e !== null);
        Lt === 0 && (Lt = 5)
    }

    function Am(t, e) {
        do {
            var n = yx(t.alternate, t);
            if (n !== null) {
                n.flags &= 32767, ht = n;
                return
            }
            if (n = t.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !e && (t = t.sibling, t !== null)) {
                ht = t;
                return
            }
            ht = t = n
        } while (t !== null);
        Lt = 6, ht = null
    }

    function Em(t, e, n, l, o, u, g, x, T) {
        t.cancelPendingCommit = null;
        do Us(); while ($t !== 0);
        if ((xt & 6) !== 0) throw Error(r(327));
        if (e !== null) {
            if (e === t.current) throw Error(r(177));
            if (u = e.lanes | e.childLanes, u |= ro, av(t, n, u, g, x, T), t === Mt && (ht = Mt = null, mt = 0), Ja = e, Ln = t, $a = n, du = u, mu = o, mm = l, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Dx(kl, function() {
                    return Dm(), null
                })) : (t.callbackNode = null, t.callbackPriority = 0), l = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || l) {
                l = V.T, V.T = null, o = Y.p, Y.p = 2, g = xt, xt |= 4;
                try {
                    vx(t, e, n)
                } finally {
                    xt = g, Y.p = o, V.T = l
                }
            }
            $t = 1, Mm(), wm(), Nm()
        }
    }

    function Mm() {
        if ($t === 1) {
            $t = 0;
            var t = Ln,
                e = Ja,
                n = (e.flags & 13878) !== 0;
            if ((e.subtreeFlags & 13878) !== 0 || n) {
                n = V.T, V.T = null;
                var l = Y.p;
                Y.p = 2;
                var o = xt;
                xt |= 4;
                try {
                    rm(e, t);
                    var u = ju,
                        g = dh(t.containerInfo),
                        x = u.focusedElem,
                        T = u.selectionRange;
                    if (g !== x && x && x.ownerDocument && hh(x.ownerDocument.documentElement, x)) {
                        if (T !== null && no(x)) {
                            var D = T.start,
                                L = T.end;
                            if (L === void 0 && (L = D), "selectionStart" in x) x.selectionStart = D, x.selectionEnd = Math.min(L, x.value.length);
                            else {
                                var G = x.ownerDocument || document,
                                    j = G && G.defaultView || window;
                                if (j.getSelection) {
                                    var R = j.getSelection(),
                                        at = x.textContent.length,
                                        et = Math.min(T.start, at),
                                        At = T.end === void 0 ? et : Math.min(T.end, at);
                                    !R.extend && et > At && (g = At, At = et, et = g);
                                    var w = fh(x, et),
                                        M = fh(x, At);
                                    if (w && M && (R.rangeCount !== 1 || R.anchorNode !== w.node || R.anchorOffset !== w.offset || R.focusNode !== M.node || R.focusOffset !== M.offset)) {
                                        var C = G.createRange();
                                        C.setStart(w.node, w.offset), R.removeAllRanges(), et > At ? (R.addRange(C), R.extend(M.node, M.offset)) : (C.setEnd(M.node, M.offset), R.addRange(C))
                                    }
                                }
                            }
                        }
                        for (G = [], R = x; R = R.parentNode;) R.nodeType === 1 && G.push({
                            element: R,
                            left: R.scrollLeft,
                            top: R.scrollTop
                        });
                        for (typeof x.focus == "function" && x.focus(), x = 0; x < G.length; x++) {
                            var H = G[x];
                            H.element.scrollLeft = H.left, H.element.scrollTop = H.top
                        }
                    }
                    Fs = !!Du, ju = Du = null
                } finally {
                    xt = o, Y.p = l, V.T = n
                }
            }
            t.current = e, $t = 2
        }
    }

    function wm() {
        if ($t === 2) {
            $t = 0;
            var t = Ln,
                e = Ja,
                n = (e.flags & 8772) !== 0;
            if ((e.subtreeFlags & 8772) !== 0 || n) {
                n = V.T, V.T = null;
                var l = Y.p;
                Y.p = 2;
                var o = xt;
                xt |= 4;
                try {
                    am(t, e.alternate, e)
                } finally {
                    xt = o, Y.p = l, V.T = n
                }
            }
            $t = 3
        }
    }

    function Nm() {
        if ($t === 4 || $t === 3) {
            $t = 0, Zy();
            var t = Ln,
                e = Ja,
                n = $a,
                l = mm;
            (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? $t = 5 : ($t = 0, Ja = Ln = null, Cm(t, t.pendingLanes));
            var o = t.pendingLanes;
            if (o === 0 && (zn = null), Lr(n), e = e.stateNode, de && typeof de.onCommitFiberRoot == "function") try {
                de.onCommitFiberRoot(bi, e, void 0, (e.current.flags & 128) === 128)
            } catch {}
            if (l !== null) {
                e = V.T, o = Y.p, Y.p = 2, V.T = null;
                try {
                    for (var u = t.onRecoverableError, g = 0; g < l.length; g++) {
                        var x = l[g];
                        u(x.value, {
                            componentStack: x.stack
                        })
                    }
                } finally {
                    V.T = e, Y.p = o
                }
            }($a & 3) !== 0 && Us(), Pe(t), o = t.pendingLanes, (n & 4194090) !== 0 && (o & 42) !== 0 ? t === pu ? il++ : (il = 0, pu = t) : il = 0, ll(0)
        }
    }

    function Cm(t, e) {
        (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Bi(e)))
    }

    function Us(t) {
        return Mm(), wm(), Nm(), Dm()
    }

    function Dm() {
        if ($t !== 5) return !1;
        var t = Ln,
            e = du;
        du = 0;
        var n = Lr($a),
            l = V.T,
            o = Y.p;
        try {
            Y.p = 32 > n ? 32 : n, V.T = null, n = mu, mu = null;
            var u = Ln,
                g = $a;
            if ($t = 0, Ja = Ln = null, $a = 0, (xt & 6) !== 0) throw Error(r(331));
            var x = xt;
            if (xt |= 4, hm(u.current), um(u, u.current, g, n), xt = x, ll(0, !1), de && typeof de.onPostCommitFiberRoot == "function") try {
                de.onPostCommitFiberRoot(bi, u)
            } catch {}
            return !0
        } finally {
            Y.p = o, V.T = l, Cm(t, e)
        }
    }

    function jm(t, e, n) {
        e = Me(n, e), e = Qo(t.stateNode, e, 2), t = Mn(t, e, 2), t !== null && (Ti(t, 2), Pe(t))
    }

    function Et(t, e, n) {
        if (t.tag === 3) jm(t, t, n);
        else
            for (; e !== null;) {
                if (e.tag === 3) {
                    jm(e, t, n);
                    break
                } else if (e.tag === 1) {
                    var l = e.stateNode;
                    if (typeof e.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (zn === null || !zn.has(l))) {
                        t = Me(n, t), n = zd(2), l = Mn(e, n, 2), l !== null && (Ld(n, l, e, t), Ti(l, 2), Pe(l));
                        break
                    }
                }
                e = e.return
            }
    }

    function xu(t, e, n) {
        var l = t.pingCache;
        if (l === null) {
            l = t.pingCache = new Sx;
            var o = new Set;
            l.set(e, o)
        } else o = l.get(e), o === void 0 && (o = new Set, l.set(e, o));
        o.has(n) || (uu = !0, o.add(n), t = wx.bind(null, t, e, n), e.then(t, t))
    }

    function wx(t, e, n) {
        var l = t.pingCache;
        l !== null && l.delete(e), t.pingedLanes |= t.suspendedLanes & n, t.warmLanes &= ~n, Mt === t && (mt & n) === n && (Lt === 4 || Lt === 3 && (mt & 62914560) === mt && 300 > qe() - hu ? (xt & 2) === 0 && Wa(t, 0) : cu |= n, Fa === mt && (Fa = 0)), Pe(t)
    }

    function Rm(t, e) {
        e === 0 && (e = Nf()), t = za(t, e), t !== null && (Ti(t, e), Pe(t))
    }

    function Nx(t) {
        var e = t.memoizedState,
            n = 0;
        e !== null && (n = e.retryLane), Rm(t, n)
    }

    function Cx(t, e) {
        var n = 0;
        switch (t.tag) {
            case 13:
                var l = t.stateNode,
                    o = t.memoizedState;
                o !== null && (n = o.retryLane);
                break;
            case 19:
                l = t.stateNode;
                break;
            case 22:
                l = t.stateNode._retryCache;
                break;
            default:
                throw Error(r(314))
        }
        l !== null && l.delete(e), Rm(t, n)
    }

    function Dx(t, e) {
        return Rr(t, e)
    }
    var Bs = null,
        ti = null,
        bu = !1,
        Hs = !1,
        Su = !1,
        fa = 0;

    function Pe(t) {
        t !== ti && t.next === null && (ti === null ? Bs = ti = t : ti = ti.next = t), Hs = !0, bu || (bu = !0, Rx())
    }

    function ll(t, e) {
        if (!Su && Hs) {
            Su = !0;
            do
                for (var n = !1, l = Bs; l !== null;) {
                    if (t !== 0) {
                        var o = l.pendingLanes;
                        if (o === 0) var u = 0;
                        else {
                            var g = l.suspendedLanes,
                                x = l.pingedLanes;
                            u = (1 << 31 - me(42 | t) + 1) - 1, u &= o & ~(g & ~x), u = u & 201326741 ? u & 201326741 | 1 : u ? u | 2 : 0
                        }
                        u !== 0 && (n = !0, Lm(l, u))
                    } else u = mt, u = Kl(l, l === Mt ? u : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), (u & 3) === 0 || Si(l, u) || (n = !0, Lm(l, u));
                    l = l.next
                }
            while (n);
            Su = !1
        }
    }

    function jx() {
        Om()
    }

    function Om() {
        Hs = bu = !1;
        var t = 0;
        fa !== 0 && (Hx() && (t = fa), fa = 0);
        for (var e = qe(), n = null, l = Bs; l !== null;) {
            var o = l.next,
                u = Vm(l, e);
            u === 0 ? (l.next = null, n === null ? Bs = o : n.next = o, o === null && (ti = n)) : (n = l, (t !== 0 || (u & 3) !== 0) && (Hs = !0)), l = o
        }
        ll(t)
    }

    function Vm(t, e) {
        for (var n = t.suspendedLanes, l = t.pingedLanes, o = t.expirationTimes, u = t.pendingLanes & -62914561; 0 < u;) {
            var g = 31 - me(u),
                x = 1 << g,
                T = o[g];
            T === -1 ? ((x & n) === 0 || (x & l) !== 0) && (o[g] = nv(x, e)) : T <= e && (t.expiredLanes |= x), u &= ~x
        }
        if (e = Mt, n = mt, n = Kl(t, t === e ? n : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), l = t.callbackNode, n === 0 || t === e && (bt === 2 || bt === 9) || t.cancelPendingCommit !== null) return l !== null && l !== null && Or(l), t.callbackNode = null, t.callbackPriority = 0;
        if ((n & 3) === 0 || Si(t, n)) {
            if (e = n & -n, e === t.callbackPriority) return e;
            switch (l !== null && Or(l), Lr(n)) {
                case 2:
                case 8:
                    n = Ef;
                    break;
                case 32:
                    n = kl;
                    break;
                case 268435456:
                    n = Mf;
                    break;
                default:
                    n = kl
            }
            return l = zm.bind(null, t), n = Rr(n, l), t.callbackPriority = e, t.callbackNode = n, e
        }
        return l !== null && l !== null && Or(l), t.callbackPriority = 2, t.callbackNode = null, 2
    }

    function zm(t, e) {
        if ($t !== 0 && $t !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
        var n = t.callbackNode;
        if (Us() && t.callbackNode !== n) return null;
        var l = mt;
        return l = Kl(t, t === Mt ? l : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), l === 0 ? null : (gm(t, l, e), Vm(t, qe()), t.callbackNode != null && t.callbackNode === n ? zm.bind(null, t) : null)
    }

    function Lm(t, e) {
        if (Us()) return null;
        gm(t, e, !0)
    }

    function Rx() {
        qx(function() {
            (xt & 6) !== 0 ? Rr(Af, jx) : Om()
        })
    }

    function Tu() {
        return fa === 0 && (fa = wf()), fa
    }

    function _m(t) {
        return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Jl("" + t)
    }

    function Um(t, e) {
        var n = e.ownerDocument.createElement("input");
        return n.name = e.name, n.value = e.value, t.id && n.setAttribute("form", t.id), e.parentNode.insertBefore(n, e), t = new FormData(t), n.parentNode.removeChild(n), t
    }

    function Ox(t, e, n, l, o) {
        if (e === "submit" && n && n.stateNode === o) {
            var u = _m((o[se] || null).action),
                g = l.submitter;
            g && (e = (e = g[se] || null) ? _m(e.formAction) : g.getAttribute("formAction"), e !== null && (u = e, g = null));
            var x = new ts("action", "action", null, l, o);
            t.push({
                event: x,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (l.defaultPrevented) {
                            if (fa !== 0) {
                                var T = g ? Um(o, g) : new FormData(o);
                                ko(n, {
                                    pending: !0,
                                    data: T,
                                    method: o.method,
                                    action: u
                                }, null, T)
                            }
                        } else typeof u == "function" && (x.preventDefault(), T = g ? Um(o, g) : new FormData(o), ko(n, {
                            pending: !0,
                            data: T,
                            method: o.method,
                            action: u
                        }, u, T))
                    },
                    currentTarget: o
                }]
            })
        }
    }
    for (var Au = 0; Au < so.length; Au++) {
        var Eu = so[Au],
            Vx = Eu.toLowerCase(),
            zx = Eu[0].toUpperCase() + Eu.slice(1);
        Ue(Vx, "on" + zx)
    }
    Ue(gh, "onAnimationEnd"), Ue(yh, "onAnimationIteration"), Ue(vh, "onAnimationStart"), Ue("dblclick", "onDoubleClick"), Ue("focusin", "onFocus"), Ue("focusout", "onBlur"), Ue($v, "onTransitionRun"), Ue(Wv, "onTransitionStart"), Ue(Iv, "onTransitionCancel"), Ue(xh, "onTransitionEnd"), Ea("onMouseEnter", ["mouseout", "mouseover"]), Ea("onMouseLeave", ["mouseout", "mouseover"]), Ea("onPointerEnter", ["pointerout", "pointerover"]), Ea("onPointerLeave", ["pointerout", "pointerover"]), Fn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Fn("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Fn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), Fn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Fn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Fn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var sl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
        Lx = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));

    function Bm(t, e) {
        e = (e & 4) !== 0;
        for (var n = 0; n < t.length; n++) {
            var l = t[n],
                o = l.event;
            l = l.listeners;
            t: {
                var u = void 0;
                if (e)
                    for (var g = l.length - 1; 0 <= g; g--) {
                        var x = l[g],
                            T = x.instance,
                            D = x.currentTarget;
                        if (x = x.listener, T !== u && o.isPropagationStopped()) break t;
                        u = x, o.currentTarget = D;
                        try {
                            u(o)
                        } catch (L) {
                            ws(L)
                        }
                        o.currentTarget = null, u = T
                    } else
                        for (g = 0; g < l.length; g++) {
                            if (x = l[g], T = x.instance, D = x.currentTarget, x = x.listener, T !== u && o.isPropagationStopped()) break t;
                            u = x, o.currentTarget = D;
                            try {
                                u(o)
                            } catch (L) {
                                ws(L)
                            }
                            o.currentTarget = null, u = T
                        }
            }
        }
    }

    function dt(t, e) {
        var n = e[_r];
        n === void 0 && (n = e[_r] = new Set);
        var l = t + "__bubble";
        n.has(l) || (Hm(e, t, 2, !1), n.add(l))
    }

    function Mu(t, e, n) {
        var l = 0;
        e && (l |= 4), Hm(n, t, l, e)
    }
    var Gs = "_reactListening" + Math.random().toString(36).slice(2);

    function wu(t) {
        if (!t[Gs]) {
            t[Gs] = !0, Of.forEach(function(n) {
                n !== "selectionchange" && (Lx.has(n) || Mu(n, !1, t), Mu(n, !0, t))
            });
            var e = t.nodeType === 9 ? t : t.ownerDocument;
            e === null || e[Gs] || (e[Gs] = !0, Mu("selectionchange", !1, e))
        }
    }

    function Hm(t, e, n, l) {
        switch (up(e)) {
            case 2:
                var o = ob;
                break;
            case 8:
                o = ub;
                break;
            default:
                o = Gu
        }
        n = o.bind(null, e, n, t), o = void 0, !Qr || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (o = !0), l ? o !== void 0 ? t.addEventListener(e, n, {
            capture: !0,
            passive: o
        }) : t.addEventListener(e, n, !0) : o !== void 0 ? t.addEventListener(e, n, {
            passive: o
        }) : t.addEventListener(e, n, !1)
    }

    function Nu(t, e, n, l, o) {
        var u = l;
        if ((e & 1) === 0 && (e & 2) === 0 && l !== null) t: for (;;) {
            if (l === null) return;
            var g = l.tag;
            if (g === 3 || g === 4) {
                var x = l.stateNode.containerInfo;
                if (x === o) break;
                if (g === 4)
                    for (g = l.return; g !== null;) {
                        var T = g.tag;
                        if ((T === 3 || T === 4) && g.stateNode.containerInfo === o) return;
                        g = g.return
                    }
                for (; x !== null;) {
                    if (g = Sa(x), g === null) return;
                    if (T = g.tag, T === 5 || T === 6 || T === 26 || T === 27) {
                        l = u = g;
                        continue t
                    }
                    x = x.parentNode
                }
            }
            l = l.return
        }
        Pf(function() {
            var D = u,
                L = Kr(n),
                G = [];
            t: {
                var j = bh.get(t);
                if (j !== void 0) {
                    var R = ts,
                        at = t;
                    switch (t) {
                        case "keypress":
                            if (Wl(n) === 0) break t;
                        case "keydown":
                        case "keyup":
                            R = Dv;
                            break;
                        case "focusin":
                            at = "focus", R = $r;
                            break;
                        case "focusout":
                            at = "blur", R = $r;
                            break;
                        case "beforeblur":
                        case "afterblur":
                            R = $r;
                            break;
                        case "click":
                            if (n.button === 2) break t;
                        case "auxclick":
                        case "dblclick":
                        case "mousedown":
                        case "mousemove":
                        case "mouseup":
                        case "mouseout":
                        case "mouseover":
                        case "contextmenu":
                            R = Ff;
                            break;
                        case "drag":
                        case "dragend":
                        case "dragenter":
                        case "dragexit":
                        case "dragleave":
                        case "dragover":
                        case "dragstart":
                        case "drop":
                            R = yv;
                            break;
                        case "touchcancel":
                        case "touchend":
                        case "touchmove":
                        case "touchstart":
                            R = Ov;
                            break;
                        case gh:
                        case yh:
                        case vh:
                            R = bv;
                            break;
                        case xh:
                            R = zv;
                            break;
                        case "scroll":
                        case "scrollend":
                            R = pv;
                            break;
                        case "wheel":
                            R = _v;
                            break;
                        case "copy":
                        case "cut":
                        case "paste":
                            R = Tv;
                            break;
                        case "gotpointercapture":
                        case "lostpointercapture":
                        case "pointercancel":
                        case "pointerdown":
                        case "pointermove":
                        case "pointerout":
                        case "pointerover":
                        case "pointerup":
                            R = $f;
                            break;
                        case "toggle":
                        case "beforetoggle":
                            R = Bv
                    }
                    var et = (e & 4) !== 0,
                        At = !et && (t === "scroll" || t === "scrollend"),
                        w = et ? j !== null ? j + "Capture" : null : j;
                    et = [];
                    for (var M = D, C; M !== null;) {
                        var H = M;
                        if (C = H.stateNode, H = H.tag, H !== 5 && H !== 26 && H !== 27 || C === null || w === null || (H = Mi(M, w), H != null && et.push(rl(M, H, C))), At) break;
                        M = M.return
                    }
                    0 < et.length && (j = new R(j, at, null, n, L), G.push({
                        event: j,
                        listeners: et
                    }))
                }
            }
            if ((e & 7) === 0) {
                t: {
                    if (j = t === "mouseover" || t === "pointerover", R = t === "mouseout" || t === "pointerout", j && n !== Xr && (at = n.relatedTarget || n.fromElement) && (Sa(at) || at[ba])) break t;
                    if ((R || j) && (j = L.window === L ? L : (j = L.ownerDocument) ? j.defaultView || j.parentWindow : window, R ? (at = n.relatedTarget || n.toElement, R = D, at = at ? Sa(at) : null, at !== null && (At = h(at), et = at.tag, at !== At || et !== 5 && et !== 27 && et !== 6) && (at = null)) : (R = null, at = D), R !== at)) {
                        if (et = Ff, H = "onMouseLeave", w = "onMouseEnter", M = "mouse", (t === "pointerout" || t === "pointerover") && (et = $f, H = "onPointerLeave", w = "onPointerEnter", M = "pointer"), At = R == null ? j : Ei(R), C = at == null ? j : Ei(at), j = new et(H, M + "leave", R, n, L), j.target = At, j.relatedTarget = C, H = null, Sa(L) === D && (et = new et(w, M + "enter", at, n, L), et.target = C, et.relatedTarget = At, H = et), At = H, R && at) e: {
                            for (et = R, w = at, M = 0, C = et; C; C = ei(C)) M++;
                            for (C = 0, H = w; H; H = ei(H)) C++;
                            for (; 0 < M - C;) et = ei(et),
                            M--;
                            for (; 0 < C - M;) w = ei(w),
                            C--;
                            for (; M--;) {
                                if (et === w || w !== null && et === w.alternate) break e;
                                et = ei(et), w = ei(w)
                            }
                            et = null
                        }
                        else et = null;
                        R !== null && Gm(G, j, R, et, !1), at !== null && At !== null && Gm(G, At, at, et, !0)
                    }
                }
                t: {
                    if (j = D ? Ei(D) : window, R = j.nodeName && j.nodeName.toLowerCase(), R === "select" || R === "input" && j.type === "file") var F = lh;
                    else if (ah(j))
                        if (sh) F = Zv;
                        else {
                            F = Pv;
                            var ct = Kv
                        }
                    else R = j.nodeName,
                    !R || R.toLowerCase() !== "input" || j.type !== "checkbox" && j.type !== "radio" ? D && Yr(D.elementType) && (F = lh) : F = Qv;
                    if (F && (F = F(t, D))) {
                        ih(G, F, n, L);
                        break t
                    }
                    ct && ct(t, j, D),
                    t === "focusout" && D && j.type === "number" && D.memoizedProps.value != null && kr(j, "number", j.value)
                }
                switch (ct = D ? Ei(D) : window, t) {
                    case "focusin":
                        (ah(ct) || ct.contentEditable === "true") && (Ra = ct, ao = D, Vi = null);
                        break;
                    case "focusout":
                        Vi = ao = Ra = null;
                        break;
                    case "mousedown":
                        io = !0;
                        break;
                    case "contextmenu":
                    case "mouseup":
                    case "dragend":
                        io = !1, mh(G, n, L);
                        break;
                    case "selectionchange":
                        if (Jv) break;
                    case "keydown":
                    case "keyup":
                        mh(G, n, L)
                }
                var I;
                if (Ir) t: {
                    switch (t) {
                        case "compositionstart":
                            var nt = "onCompositionStart";
                            break t;
                        case "compositionend":
                            nt = "onCompositionEnd";
                            break t;
                        case "compositionupdate":
                            nt = "onCompositionUpdate";
                            break t
                    }
                    nt = void 0
                }
                else ja ? eh(t, n) && (nt = "onCompositionEnd") : t === "keydown" && n.keyCode === 229 && (nt = "onCompositionStart");nt && (Wf && n.locale !== "ko" && (ja || nt !== "onCompositionStart" ? nt === "onCompositionEnd" && ja && (I = Qf()) : (Sn = L, Zr = "value" in Sn ? Sn.value : Sn.textContent, ja = !0)), ct = qs(D, nt), 0 < ct.length && (nt = new Jf(nt, t, null, n, L), G.push({
                    event: nt,
                    listeners: ct
                }), I ? nt.data = I : (I = nh(n), I !== null && (nt.data = I)))),
                (I = Gv ? qv(t, n) : kv(t, n)) && (nt = qs(D, "onBeforeInput"), 0 < nt.length && (ct = new Jf("onBeforeInput", "beforeinput", null, n, L), G.push({
                    event: ct,
                    listeners: nt
                }), ct.data = I)),
                Ox(G, t, D, n, L)
            }
            Bm(G, e)
        })
    }

    function rl(t, e, n) {
        return {
            instance: t,
            listener: e,
            currentTarget: n
        }
    }

    function qs(t, e) {
        for (var n = e + "Capture", l = []; t !== null;) {
            var o = t,
                u = o.stateNode;
            if (o = o.tag, o !== 5 && o !== 26 && o !== 27 || u === null || (o = Mi(t, n), o != null && l.unshift(rl(t, o, u)), o = Mi(t, e), o != null && l.push(rl(t, o, u))), t.tag === 3) return l;
            t = t.return
        }
        return []
    }

    function ei(t) {
        if (t === null) return null;
        do t = t.return; while (t && t.tag !== 5 && t.tag !== 27);
        return t || null
    }

    function Gm(t, e, n, l, o) {
        for (var u = e._reactName, g = []; n !== null && n !== l;) {
            var x = n,
                T = x.alternate,
                D = x.stateNode;
            if (x = x.tag, T !== null && T === l) break;
            x !== 5 && x !== 26 && x !== 27 || D === null || (T = D, o ? (D = Mi(n, u), D != null && g.unshift(rl(n, D, T))) : o || (D = Mi(n, u), D != null && g.push(rl(n, D, T)))), n = n.return
        }
        g.length !== 0 && t.push({
            event: e,
            listeners: g
        })
    }
    var _x = /\r\n?/g,
        Ux = /\u0000|\uFFFD/g;

    function qm(t) {
        return (typeof t == "string" ? t : "" + t).replace(_x, `
`).replace(Ux, "")
    }

    function km(t, e) {
        return e = qm(e), qm(t) === e
    }

    function ks() {}

    function Tt(t, e, n, l, o, u) {
        switch (n) {
            case "children":
                typeof l == "string" ? e === "body" || e === "textarea" && l === "" || Na(t, l) : (typeof l == "number" || typeof l == "bigint") && e !== "body" && Na(t, "" + l);
                break;
            case "className":
                Ql(t, "class", l);
                break;
            case "tabIndex":
                Ql(t, "tabindex", l);
                break;
            case "dir":
            case "role":
            case "viewBox":
            case "width":
            case "height":
                Ql(t, n, l);
                break;
            case "style":
                Xf(t, l, u);
                break;
            case "data":
                if (e !== "object") {
                    Ql(t, "data", l);
                    break
                }
            case "src":
            case "href":
                if (l === "" && (e !== "a" || n !== "href")) {
                    t.removeAttribute(n);
                    break
                }
                if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
                    t.removeAttribute(n);
                    break
                }
                l = Jl("" + l), t.setAttribute(n, l);
                break;
            case "action":
            case "formAction":
                if (typeof l == "function") {
                    t.setAttribute(n, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                    break
                } else typeof u == "function" && (n === "formAction" ? (e !== "input" && Tt(t, e, "name", o.name, o, null), Tt(t, e, "formEncType", o.formEncType, o, null), Tt(t, e, "formMethod", o.formMethod, o, null), Tt(t, e, "formTarget", o.formTarget, o, null)) : (Tt(t, e, "encType", o.encType, o, null), Tt(t, e, "method", o.method, o, null), Tt(t, e, "target", o.target, o, null)));
                if (l == null || typeof l == "symbol" || typeof l == "boolean") {
                    t.removeAttribute(n);
                    break
                }
                l = Jl("" + l), t.setAttribute(n, l);
                break;
            case "onClick":
                l != null && (t.onclick = ks);
                break;
            case "onScroll":
                l != null && dt("scroll", t);
                break;
            case "onScrollEnd":
                l != null && dt("scrollend", t);
                break;
            case "dangerouslySetInnerHTML":
                if (l != null) {
                    if (typeof l != "object" || !("__html" in l)) throw Error(r(61));
                    if (n = l.__html, n != null) {
                        if (o.children != null) throw Error(r(60));
                        t.innerHTML = n
                    }
                }
                break;
            case "multiple":
                t.multiple = l && typeof l != "function" && typeof l != "symbol";
                break;
            case "muted":
                t.muted = l && typeof l != "function" && typeof l != "symbol";
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "defaultValue":
            case "defaultChecked":
            case "innerHTML":
            case "ref":
                break;
            case "autoFocus":
                break;
            case "xlinkHref":
                if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
                    t.removeAttribute("xlink:href");
                    break
                }
                n = Jl("" + l), t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
                break;
            case "contentEditable":
            case "spellCheck":
            case "draggable":
            case "value":
            case "autoReverse":
            case "externalResourcesRequired":
            case "focusable":
            case "preserveAlpha":
                l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(n, "" + l) : t.removeAttribute(n);
                break;
            case "inert":
            case "allowFullScreen":
            case "async":
            case "autoPlay":
            case "controls":
            case "default":
            case "defer":
            case "disabled":
            case "disablePictureInPicture":
            case "disableRemotePlayback":
            case "formNoValidate":
            case "hidden":
            case "loop":
            case "noModule":
            case "noValidate":
            case "open":
            case "playsInline":
            case "readOnly":
            case "required":
            case "reversed":
            case "scoped":
            case "seamless":
            case "itemScope":
                l && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(n, "") : t.removeAttribute(n);
                break;
            case "capture":
            case "download":
                l === !0 ? t.setAttribute(n, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(n, l) : t.removeAttribute(n);
                break;
            case "cols":
            case "rows":
            case "size":
            case "span":
                l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? t.setAttribute(n, l) : t.removeAttribute(n);
                break;
            case "rowSpan":
            case "start":
                l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? t.removeAttribute(n) : t.setAttribute(n, l);
                break;
            case "popover":
                dt("beforetoggle", t), dt("toggle", t), Pl(t, "popover", l);
                break;
            case "xlinkActuate":
                $e(t, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
                break;
            case "xlinkArcrole":
                $e(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
                break;
            case "xlinkRole":
                $e(t, "http://www.w3.org/1999/xlink", "xlink:role", l);
                break;
            case "xlinkShow":
                $e(t, "http://www.w3.org/1999/xlink", "xlink:show", l);
                break;
            case "xlinkTitle":
                $e(t, "http://www.w3.org/1999/xlink", "xlink:title", l);
                break;
            case "xlinkType":
                $e(t, "http://www.w3.org/1999/xlink", "xlink:type", l);
                break;
            case "xmlBase":
                $e(t, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
                break;
            case "xmlLang":
                $e(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
                break;
            case "xmlSpace":
                $e(t, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
                break;
            case "is":
                Pl(t, "is", l);
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N") && (n = dv.get(n) || n, Pl(t, n, l))
        }
    }

    function Cu(t, e, n, l, o, u) {
        switch (n) {
            case "style":
                Xf(t, l, u);
                break;
            case "dangerouslySetInnerHTML":
                if (l != null) {
                    if (typeof l != "object" || !("__html" in l)) throw Error(r(61));
                    if (n = l.__html, n != null) {
                        if (o.children != null) throw Error(r(60));
                        t.innerHTML = n
                    }
                }
                break;
            case "children":
                typeof l == "string" ? Na(t, l) : (typeof l == "number" || typeof l == "bigint") && Na(t, "" + l);
                break;
            case "onScroll":
                l != null && dt("scroll", t);
                break;
            case "onScrollEnd":
                l != null && dt("scrollend", t);
                break;
            case "onClick":
                l != null && (t.onclick = ks);
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "innerHTML":
            case "ref":
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                if (!Vf.hasOwnProperty(n)) t: {
                    if (n[0] === "o" && n[1] === "n" && (o = n.endsWith("Capture"), e = n.slice(2, o ? n.length - 7 : void 0), u = t[se] || null, u = u != null ? u[n] : null, typeof u == "function" && t.removeEventListener(e, u, o), typeof l == "function")) {
                        typeof u != "function" && u !== null && (n in t ? t[n] = null : t.hasAttribute(n) && t.removeAttribute(n)), t.addEventListener(e, l, o);
                        break t
                    }
                    n in t ? t[n] = l : l === !0 ? t.setAttribute(n, "") : Pl(t, n, l)
                }
        }
    }

    function Wt(t, e, n) {
        switch (e) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "img":
                dt("error", t), dt("load", t);
                var l = !1,
                    o = !1,
                    u;
                for (u in n)
                    if (n.hasOwnProperty(u)) {
                        var g = n[u];
                        if (g != null) switch (u) {
                            case "src":
                                l = !0;
                                break;
                            case "srcSet":
                                o = !0;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                throw Error(r(137, e));
                            default:
                                Tt(t, e, u, g, n, null)
                        }
                    } o && Tt(t, e, "srcSet", n.srcSet, n, null), l && Tt(t, e, "src", n.src, n, null);
                return;
            case "input":
                dt("invalid", t);
                var x = u = g = o = null,
                    T = null,
                    D = null;
                for (l in n)
                    if (n.hasOwnProperty(l)) {
                        var L = n[l];
                        if (L != null) switch (l) {
                            case "name":
                                o = L;
                                break;
                            case "type":
                                g = L;
                                break;
                            case "checked":
                                T = L;
                                break;
                            case "defaultChecked":
                                D = L;
                                break;
                            case "value":
                                u = L;
                                break;
                            case "defaultValue":
                                x = L;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                if (L != null) throw Error(r(137, e));
                                break;
                            default:
                                Tt(t, e, l, L, n, null)
                        }
                    } Gf(t, u, x, T, D, g, o, !1), Zl(t);
                return;
            case "select":
                dt("invalid", t), l = g = u = null;
                for (o in n)
                    if (n.hasOwnProperty(o) && (x = n[o], x != null)) switch (o) {
                        case "value":
                            u = x;
                            break;
                        case "defaultValue":
                            g = x;
                            break;
                        case "multiple":
                            l = x;
                        default:
                            Tt(t, e, o, x, n, null)
                    }
                e = u, n = g, t.multiple = !!l, e != null ? wa(t, !!l, e, !1) : n != null && wa(t, !!l, n, !0);
                return;
            case "textarea":
                dt("invalid", t), u = o = l = null;
                for (g in n)
                    if (n.hasOwnProperty(g) && (x = n[g], x != null)) switch (g) {
                        case "value":
                            l = x;
                            break;
                        case "defaultValue":
                            o = x;
                            break;
                        case "children":
                            u = x;
                            break;
                        case "dangerouslySetInnerHTML":
                            if (x != null) throw Error(r(91));
                            break;
                        default:
                            Tt(t, e, g, x, n, null)
                    }
                kf(t, l, o, u), Zl(t);
                return;
            case "option":
                for (T in n)
                    if (n.hasOwnProperty(T) && (l = n[T], l != null)) switch (T) {
                        case "selected":
                            t.selected = l && typeof l != "function" && typeof l != "symbol";
                            break;
                        default:
                            Tt(t, e, T, l, n, null)
                    }
                return;
            case "dialog":
                dt("beforetoggle", t), dt("toggle", t), dt("cancel", t), dt("close", t);
                break;
            case "iframe":
            case "object":
                dt("load", t);
                break;
            case "video":
            case "audio":
                for (l = 0; l < sl.length; l++) dt(sl[l], t);
                break;
            case "image":
                dt("error", t), dt("load", t);
                break;
            case "details":
                dt("toggle", t);
                break;
            case "embed":
            case "source":
            case "link":
                dt("error", t), dt("load", t);
            case "area":
            case "base":
            case "br":
            case "col":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "track":
            case "wbr":
            case "menuitem":
                for (D in n)
                    if (n.hasOwnProperty(D) && (l = n[D], l != null)) switch (D) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(r(137, e));
                        default:
                            Tt(t, e, D, l, n, null)
                    }
                return;
            default:
                if (Yr(e)) {
                    for (L in n) n.hasOwnProperty(L) && (l = n[L], l !== void 0 && Cu(t, e, L, l, n, void 0));
                    return
                }
        }
        for (x in n) n.hasOwnProperty(x) && (l = n[x], l != null && Tt(t, e, x, l, n, null))
    }

    function Bx(t, e, n, l) {
        switch (e) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "input":
                var o = null,
                    u = null,
                    g = null,
                    x = null,
                    T = null,
                    D = null,
                    L = null;
                for (R in n) {
                    var G = n[R];
                    if (n.hasOwnProperty(R) && G != null) switch (R) {
                        case "checked":
                            break;
                        case "value":
                            break;
                        case "defaultValue":
                            T = G;
                        default:
                            l.hasOwnProperty(R) || Tt(t, e, R, null, l, G)
                    }
                }
                for (var j in l) {
                    var R = l[j];
                    if (G = n[j], l.hasOwnProperty(j) && (R != null || G != null)) switch (j) {
                        case "type":
                            u = R;
                            break;
                        case "name":
                            o = R;
                            break;
                        case "checked":
                            D = R;
                            break;
                        case "defaultChecked":
                            L = R;
                            break;
                        case "value":
                            g = R;
                            break;
                        case "defaultValue":
                            x = R;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (R != null) throw Error(r(137, e));
                            break;
                        default:
                            R !== G && Tt(t, e, j, R, l, G)
                    }
                }
                qr(t, g, x, T, D, L, u, o);
                return;
            case "select":
                R = g = x = j = null;
                for (u in n)
                    if (T = n[u], n.hasOwnProperty(u) && T != null) switch (u) {
                        case "value":
                            break;
                        case "multiple":
                            R = T;
                        default:
                            l.hasOwnProperty(u) || Tt(t, e, u, null, l, T)
                    }
                for (o in l)
                    if (u = l[o], T = n[o], l.hasOwnProperty(o) && (u != null || T != null)) switch (o) {
                        case "value":
                            j = u;
                            break;
                        case "defaultValue":
                            x = u;
                            break;
                        case "multiple":
                            g = u;
                        default:
                            u !== T && Tt(t, e, o, u, l, T)
                    }
                e = x, n = g, l = R, j != null ? wa(t, !!n, j, !1) : !!l != !!n && (e != null ? wa(t, !!n, e, !0) : wa(t, !!n, n ? [] : "", !1));
                return;
            case "textarea":
                R = j = null;
                for (x in n)
                    if (o = n[x], n.hasOwnProperty(x) && o != null && !l.hasOwnProperty(x)) switch (x) {
                        case "value":
                            break;
                        case "children":
                            break;
                        default:
                            Tt(t, e, x, null, l, o)
                    }
                for (g in l)
                    if (o = l[g], u = n[g], l.hasOwnProperty(g) && (o != null || u != null)) switch (g) {
                        case "value":
                            j = o;
                            break;
                        case "defaultValue":
                            R = o;
                            break;
                        case "children":
                            break;
                        case "dangerouslySetInnerHTML":
                            if (o != null) throw Error(r(91));
                            break;
                        default:
                            o !== u && Tt(t, e, g, o, l, u)
                    }
                qf(t, j, R);
                return;
            case "option":
                for (var at in n)
                    if (j = n[at], n.hasOwnProperty(at) && j != null && !l.hasOwnProperty(at)) switch (at) {
                        case "selected":
                            t.selected = !1;
                            break;
                        default:
                            Tt(t, e, at, null, l, j)
                    }
                for (T in l)
                    if (j = l[T], R = n[T], l.hasOwnProperty(T) && j !== R && (j != null || R != null)) switch (T) {
                        case "selected":
                            t.selected = j && typeof j != "function" && typeof j != "symbol";
                            break;
                        default:
                            Tt(t, e, T, j, l, R)
                    }
                return;
            case "img":
            case "link":
            case "area":
            case "base":
            case "br":
            case "col":
            case "embed":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "source":
            case "track":
            case "wbr":
            case "menuitem":
                for (var et in n) j = n[et], n.hasOwnProperty(et) && j != null && !l.hasOwnProperty(et) && Tt(t, e, et, null, l, j);
                for (D in l)
                    if (j = l[D], R = n[D], l.hasOwnProperty(D) && j !== R && (j != null || R != null)) switch (D) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (j != null) throw Error(r(137, e));
                            break;
                        default:
                            Tt(t, e, D, j, l, R)
                    }
                return;
            default:
                if (Yr(e)) {
                    for (var At in n) j = n[At], n.hasOwnProperty(At) && j !== void 0 && !l.hasOwnProperty(At) && Cu(t, e, At, void 0, l, j);
                    for (L in l) j = l[L], R = n[L], !l.hasOwnProperty(L) || j === R || j === void 0 && R === void 0 || Cu(t, e, L, j, l, R);
                    return
                }
        }
        for (var w in n) j = n[w], n.hasOwnProperty(w) && j != null && !l.hasOwnProperty(w) && Tt(t, e, w, null, l, j);
        for (G in l) j = l[G], R = n[G], !l.hasOwnProperty(G) || j === R || j == null && R == null || Tt(t, e, G, j, l, R)
    }
    var Du = null,
        ju = null;

    function Ys(t) {
        return t.nodeType === 9 ? t : t.ownerDocument
    }

    function Ym(t) {
        switch (t) {
            case "http://www.w3.org/2000/svg":
                return 1;
            case "http://www.w3.org/1998/Math/MathML":
                return 2;
            default:
                return 0
        }
    }

    function Xm(t, e) {
        if (t === 0) switch (e) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
        }
        return t === 1 && e === "foreignObject" ? 0 : t
    }

    function Ru(t, e) {
        return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null
    }
    var Ou = null;

    function Hx() {
        var t = window.event;
        return t && t.type === "popstate" ? t === Ou ? !1 : (Ou = t, !0) : (Ou = null, !1)
    }
    var Km = typeof setTimeout == "function" ? setTimeout : void 0,
        Gx = typeof clearTimeout == "function" ? clearTimeout : void 0,
        Pm = typeof Promise == "function" ? Promise : void 0,
        qx = typeof queueMicrotask == "function" ? queueMicrotask : typeof Pm < "u" ? function(t) {
            return Pm.resolve(null).then(t).catch(kx)
        } : Km;

    function kx(t) {
        setTimeout(function() {
            throw t
        })
    }

    function Un(t) {
        return t === "head"
    }

    function Qm(t, e) {
        var n = e,
            l = 0,
            o = 0;
        do {
            var u = n.nextSibling;
            if (t.removeChild(n), u && u.nodeType === 8)
                if (n = u.data, n === "/$") {
                    if (0 < l && 8 > l) {
                        n = l;
                        var g = t.ownerDocument;
                        if (n & 1 && ol(g.documentElement), n & 2 && ol(g.body), n & 4)
                            for (n = g.head, ol(n), g = n.firstChild; g;) {
                                var x = g.nextSibling,
                                    T = g.nodeName;
                                g[Ai] || T === "SCRIPT" || T === "STYLE" || T === "LINK" && g.rel.toLowerCase() === "stylesheet" || n.removeChild(g), g = x
                            }
                    }
                    if (o === 0) {
                        t.removeChild(u), gl(e);
                        return
                    }
                    o--
                } else n === "$" || n === "$?" || n === "$!" ? o++ : l = n.charCodeAt(0) - 48;
            else l = 0;
            n = u
        } while (n);
        gl(e)
    }

    function Vu(t) {
        var e = t.firstChild;
        for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
            var n = e;
            switch (e = e.nextSibling, n.nodeName) {
                case "HTML":
                case "HEAD":
                case "BODY":
                    Vu(n), Ur(n);
                    continue;
                case "SCRIPT":
                case "STYLE":
                    continue;
                case "LINK":
                    if (n.rel.toLowerCase() === "stylesheet") continue
            }
            t.removeChild(n)
        }
    }

    function Yx(t, e, n, l) {
        for (; t.nodeType === 1;) {
            var o = n;
            if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
                if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden")) break
            } else if (l) {
                if (!t[Ai]) switch (e) {
                    case "meta":
                        if (!t.hasAttribute("itemprop")) break;
                        return t;
                    case "link":
                        if (u = t.getAttribute("rel"), u === "stylesheet" && t.hasAttribute("data-precedence")) break;
                        if (u !== o.rel || t.getAttribute("href") !== (o.href == null || o.href === "" ? null : o.href) || t.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin) || t.getAttribute("title") !== (o.title == null ? null : o.title)) break;
                        return t;
                    case "style":
                        if (t.hasAttribute("data-precedence")) break;
                        return t;
                    case "script":
                        if (u = t.getAttribute("src"), (u !== (o.src == null ? null : o.src) || t.getAttribute("type") !== (o.type == null ? null : o.type) || t.getAttribute("crossorigin") !== (o.crossOrigin == null ? null : o.crossOrigin)) && u && t.hasAttribute("async") && !t.hasAttribute("itemprop")) break;
                        return t;
                    default:
                        return t
                }
            } else if (e === "input" && t.type === "hidden") {
                var u = o.name == null ? null : "" + o.name;
                if (o.type === "hidden" && t.getAttribute("name") === u) return t
            } else return t;
            if (t = He(t.nextSibling), t === null) break
        }
        return null
    }

    function Xx(t, e, n) {
        if (e === "") return null;
        for (; t.nodeType !== 3;)
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !n || (t = He(t.nextSibling), t === null)) return null;
        return t
    }

    function zu(t) {
        return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState === "complete"
    }

    function Kx(t, e) {
        var n = t.ownerDocument;
        if (t.data !== "$?" || n.readyState === "complete") e();
        else {
            var l = function() {
                e(), n.removeEventListener("DOMContentLoaded", l)
            };
            n.addEventListener("DOMContentLoaded", l), t._reactRetry = l
        }
    }

    function He(t) {
        for (; t != null; t = t.nextSibling) {
            var e = t.nodeType;
            if (e === 1 || e === 3) break;
            if (e === 8) {
                if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "F!" || e === "F") break;
                if (e === "/$") return null
            }
        }
        return t
    }
    var Lu = null;

    function Zm(t) {
        t = t.previousSibling;
        for (var e = 0; t;) {
            if (t.nodeType === 8) {
                var n = t.data;
                if (n === "$" || n === "$!" || n === "$?") {
                    if (e === 0) return t;
                    e--
                } else n === "/$" && e++
            }
            t = t.previousSibling
        }
        return null
    }

    function Fm(t, e, n) {
        switch (e = Ys(n), t) {
            case "html":
                if (t = e.documentElement, !t) throw Error(r(452));
                return t;
            case "head":
                if (t = e.head, !t) throw Error(r(453));
                return t;
            case "body":
                if (t = e.body, !t) throw Error(r(454));
                return t;
            default:
                throw Error(r(451))
        }
    }

    function ol(t) {
        for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
        Ur(t)
    }
    var Re = new Map,
        Jm = new Set;

    function Xs(t) {
        return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument
    }
    var hn = Y.d;
    Y.d = {
        f: Px,
        r: Qx,
        D: Zx,
        C: Fx,
        L: Jx,
        m: $x,
        X: Ix,
        S: Wx,
        M: tb
    };

    function Px() {
        var t = hn.f(),
            e = Ls();
        return t || e
    }

    function Qx(t) {
        var e = Ta(t);
        e !== null && e.tag === 5 && e.type === "form" ? gd(e) : hn.r(t)
    }
    var ni = typeof document > "u" ? null : document;

    function $m(t, e, n) {
        var l = ni;
        if (l && typeof e == "string" && e) {
            var o = Ee(e);
            o = 'link[rel="' + t + '"][href="' + o + '"]', typeof n == "string" && (o += '[crossorigin="' + n + '"]'), Jm.has(o) || (Jm.add(o), t = {
                rel: t,
                crossOrigin: n,
                href: e
            }, l.querySelector(o) === null && (e = l.createElement("link"), Wt(e, "link", t), Pt(e), l.head.appendChild(e)))
        }
    }

    function Zx(t) {
        hn.D(t), $m("dns-prefetch", t, null)
    }

    function Fx(t, e) {
        hn.C(t, e), $m("preconnect", t, e)
    }

    function Jx(t, e, n) {
        hn.L(t, e, n);
        var l = ni;
        if (l && t && e) {
            var o = 'link[rel="preload"][as="' + Ee(e) + '"]';
            e === "image" && n && n.imageSrcSet ? (o += '[imagesrcset="' + Ee(n.imageSrcSet) + '"]', typeof n.imageSizes == "string" && (o += '[imagesizes="' + Ee(n.imageSizes) + '"]')) : o += '[href="' + Ee(t) + '"]';
            var u = o;
            switch (e) {
                case "style":
                    u = ai(t);
                    break;
                case "script":
                    u = ii(t)
            }
            Re.has(u) || (t = y({
                rel: "preload",
                href: e === "image" && n && n.imageSrcSet ? void 0 : t,
                as: e
            }, n), Re.set(u, t), l.querySelector(o) !== null || e === "style" && l.querySelector(ul(u)) || e === "script" && l.querySelector(cl(u)) || (e = l.createElement("link"), Wt(e, "link", t), Pt(e), l.head.appendChild(e)))
        }
    }

    function $x(t, e) {
        hn.m(t, e);
        var n = ni;
        if (n && t) {
            var l = e && typeof e.as == "string" ? e.as : "script",
                o = 'link[rel="modulepreload"][as="' + Ee(l) + '"][href="' + Ee(t) + '"]',
                u = o;
            switch (l) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    u = ii(t)
            }
            if (!Re.has(u) && (t = y({
                    rel: "modulepreload",
                    href: t
                }, e), Re.set(u, t), n.querySelector(o) === null)) {
                switch (l) {
                    case "audioworklet":
                    case "paintworklet":
                    case "serviceworker":
                    case "sharedworker":
                    case "worker":
                    case "script":
                        if (n.querySelector(cl(u))) return
                }
                l = n.createElement("link"), Wt(l, "link", t), Pt(l), n.head.appendChild(l)
            }
        }
    }

    function Wx(t, e, n) {
        hn.S(t, e, n);
        var l = ni;
        if (l && t) {
            var o = Aa(l).hoistableStyles,
                u = ai(t);
            e = e || "default";
            var g = o.get(u);
            if (!g) {
                var x = {
                    loading: 0,
                    preload: null
                };
                if (g = l.querySelector(ul(u))) x.loading = 5;
                else {
                    t = y({
                        rel: "stylesheet",
                        href: t,
                        "data-precedence": e
                    }, n), (n = Re.get(u)) && _u(t, n);
                    var T = g = l.createElement("link");
                    Pt(T), Wt(T, "link", t), T._p = new Promise(function(D, L) {
                        T.onload = D, T.onerror = L
                    }), T.addEventListener("load", function() {
                        x.loading |= 1
                    }), T.addEventListener("error", function() {
                        x.loading |= 2
                    }), x.loading |= 4, Ks(g, e, l)
                }
                g = {
                    type: "stylesheet",
                    instance: g,
                    count: 1,
                    state: x
                }, o.set(u, g)
            }
        }
    }

    function Ix(t, e) {
        hn.X(t, e);
        var n = ni;
        if (n && t) {
            var l = Aa(n).hoistableScripts,
                o = ii(t),
                u = l.get(o);
            u || (u = n.querySelector(cl(o)), u || (t = y({
                src: t,
                async: !0
            }, e), (e = Re.get(o)) && Uu(t, e), u = n.createElement("script"), Pt(u), Wt(u, "link", t), n.head.appendChild(u)), u = {
                type: "script",
                instance: u,
                count: 1,
                state: null
            }, l.set(o, u))
        }
    }

    function tb(t, e) {
        hn.M(t, e);
        var n = ni;
        if (n && t) {
            var l = Aa(n).hoistableScripts,
                o = ii(t),
                u = l.get(o);
            u || (u = n.querySelector(cl(o)), u || (t = y({
                src: t,
                async: !0,
                type: "module"
            }, e), (e = Re.get(o)) && Uu(t, e), u = n.createElement("script"), Pt(u), Wt(u, "link", t), n.head.appendChild(u)), u = {
                type: "script",
                instance: u,
                count: 1,
                state: null
            }, l.set(o, u))
        }
    }

    function Wm(t, e, n, l) {
        var o = (o = lt.current) ? Xs(o) : null;
        if (!o) throw Error(r(446));
        switch (t) {
            case "meta":
            case "title":
                return null;
            case "style":
                return typeof n.precedence == "string" && typeof n.href == "string" ? (e = ai(n.href), n = Aa(o).hoistableStyles, l = n.get(e), l || (l = {
                    type: "style",
                    instance: null,
                    count: 0,
                    state: null
                }, n.set(e, l)), l) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            case "link":
                if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
                    t = ai(n.href);
                    var u = Aa(o).hoistableStyles,
                        g = u.get(t);
                    if (g || (o = o.ownerDocument || o, g = {
                            type: "stylesheet",
                            instance: null,
                            count: 0,
                            state: {
                                loading: 0,
                                preload: null
                            }
                        }, u.set(t, g), (u = o.querySelector(ul(t))) && !u._p && (g.instance = u, g.state.loading = 5), Re.has(t) || (n = {
                            rel: "preload",
                            as: "style",
                            href: n.href,
                            crossOrigin: n.crossOrigin,
                            integrity: n.integrity,
                            media: n.media,
                            hrefLang: n.hrefLang,
                            referrerPolicy: n.referrerPolicy
                        }, Re.set(t, n), u || eb(o, t, n, g.state))), e && l === null) throw Error(r(528, ""));
                    return g
                }
                if (e && l !== null) throw Error(r(529, ""));
                return null;
            case "script":
                return e = n.async, n = n.src, typeof n == "string" && e && typeof e != "function" && typeof e != "symbol" ? (e = ii(n), n = Aa(o).hoistableScripts, l = n.get(e), l || (l = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null
                }, n.set(e, l)), l) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            default:
                throw Error(r(444, t))
        }
    }

    function ai(t) {
        return 'href="' + Ee(t) + '"'
    }

    function ul(t) {
        return 'link[rel="stylesheet"][' + t + "]"
    }

    function Im(t) {
        return y({}, t, {
            "data-precedence": t.precedence,
            precedence: null
        })
    }

    function eb(t, e, n, l) {
        t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? l.loading = 1 : (e = t.createElement("link"), l.preload = e, e.addEventListener("load", function() {
            return l.loading |= 1
        }), e.addEventListener("error", function() {
            return l.loading |= 2
        }), Wt(e, "link", n), Pt(e), t.head.appendChild(e))
    }

    function ii(t) {
        return '[src="' + Ee(t) + '"]'
    }

    function cl(t) {
        return "script[async]" + t
    }

    function tp(t, e, n) {
        if (e.count++, e.instance === null) switch (e.type) {
            case "style":
                var l = t.querySelector('style[data-href~="' + Ee(n.href) + '"]');
                if (l) return e.instance = l, Pt(l), l;
                var o = y({}, n, {
                    "data-href": n.href,
                    "data-precedence": n.precedence,
                    href: null,
                    precedence: null
                });
                return l = (t.ownerDocument || t).createElement("style"), Pt(l), Wt(l, "style", o), Ks(l, n.precedence, t), e.instance = l;
            case "stylesheet":
                o = ai(n.href);
                var u = t.querySelector(ul(o));
                if (u) return e.state.loading |= 4, e.instance = u, Pt(u), u;
                l = Im(n), (o = Re.get(o)) && _u(l, o), u = (t.ownerDocument || t).createElement("link"), Pt(u);
                var g = u;
                return g._p = new Promise(function(x, T) {
                    g.onload = x, g.onerror = T
                }), Wt(u, "link", l), e.state.loading |= 4, Ks(u, n.precedence, t), e.instance = u;
            case "script":
                return u = ii(n.src), (o = t.querySelector(cl(u))) ? (e.instance = o, Pt(o), o) : (l = n, (o = Re.get(u)) && (l = y({}, n), Uu(l, o)), t = t.ownerDocument || t, o = t.createElement("script"), Pt(o), Wt(o, "link", l), t.head.appendChild(o), e.instance = o);
            case "void":
                return null;
            default:
                throw Error(r(443, e.type))
        } else e.type === "stylesheet" && (e.state.loading & 4) === 0 && (l = e.instance, e.state.loading |= 4, Ks(l, n.precedence, t));
        return e.instance
    }

    function Ks(t, e, n) {
        for (var l = n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), o = l.length ? l[l.length - 1] : null, u = o, g = 0; g < l.length; g++) {
            var x = l[g];
            if (x.dataset.precedence === e) u = x;
            else if (u !== o) break
        }
        u ? u.parentNode.insertBefore(t, u.nextSibling) : (e = n.nodeType === 9 ? n.head : n, e.insertBefore(t, e.firstChild))
    }

    function _u(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title)
    }

    function Uu(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity)
    }
    var Ps = null;

    function ep(t, e, n) {
        if (Ps === null) {
            var l = new Map,
                o = Ps = new Map;
            o.set(n, l)
        } else o = Ps, l = o.get(n), l || (l = new Map, o.set(n, l));
        if (l.has(t)) return l;
        for (l.set(t, null), n = n.getElementsByTagName(t), o = 0; o < n.length; o++) {
            var u = n[o];
            if (!(u[Ai] || u[te] || t === "link" && u.getAttribute("rel") === "stylesheet") && u.namespaceURI !== "http://www.w3.org/2000/svg") {
                var g = u.getAttribute(e) || "";
                g = t + g;
                var x = l.get(g);
                x ? x.push(u) : l.set(g, [u])
            }
        }
        return l
    }

    function np(t, e, n) {
        t = t.ownerDocument || t, t.head.insertBefore(n, e === "title" ? t.querySelector("head > title") : null)
    }

    function nb(t, e, n) {
        if (n === 1 || e.itemProp != null) return !1;
        switch (t) {
            case "meta":
            case "title":
                return !0;
            case "style":
                if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "") break;
                return !0;
            case "link":
                if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError) break;
                switch (e.rel) {
                    case "stylesheet":
                        return t = e.disabled, typeof e.precedence == "string" && t == null;
                    default:
                        return !0
                }
            case "script":
                if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string") return !0
        }
        return !1
    }

    function ap(t) {
        return !(t.type === "stylesheet" && (t.state.loading & 3) === 0)
    }
    var fl = null;

    function ab() {}

    function ib(t, e, n) {
        if (fl === null) throw Error(r(475));
        var l = fl;
        if (e.type === "stylesheet" && (typeof n.media != "string" || matchMedia(n.media).matches !== !1) && (e.state.loading & 4) === 0) {
            if (e.instance === null) {
                var o = ai(n.href),
                    u = t.querySelector(ul(o));
                if (u) {
                    t = u._p, t !== null && typeof t == "object" && typeof t.then == "function" && (l.count++, l = Qs.bind(l), t.then(l, l)), e.state.loading |= 4, e.instance = u, Pt(u);
                    return
                }
                u = t.ownerDocument || t, n = Im(n), (o = Re.get(o)) && _u(n, o), u = u.createElement("link"), Pt(u);
                var g = u;
                g._p = new Promise(function(x, T) {
                    g.onload = x, g.onerror = T
                }), Wt(u, "link", n), e.instance = u
            }
            l.stylesheets === null && (l.stylesheets = new Map), l.stylesheets.set(e, t), (t = e.state.preload) && (e.state.loading & 3) === 0 && (l.count++, e = Qs.bind(l), t.addEventListener("load", e), t.addEventListener("error", e))
        }
    }

    function lb() {
        if (fl === null) throw Error(r(475));
        var t = fl;
        return t.stylesheets && t.count === 0 && Bu(t, t.stylesheets), 0 < t.count ? function(e) {
            var n = setTimeout(function() {
                if (t.stylesheets && Bu(t, t.stylesheets), t.unsuspend) {
                    var l = t.unsuspend;
                    t.unsuspend = null, l()
                }
            }, 6e4);
            return t.unsuspend = e,
                function() {
                    t.unsuspend = null, clearTimeout(n)
                }
        } : null
    }

    function Qs() {
        if (this.count--, this.count === 0) {
            if (this.stylesheets) Bu(this, this.stylesheets);
            else if (this.unsuspend) {
                var t = this.unsuspend;
                this.unsuspend = null, t()
            }
        }
    }
    var Zs = null;

    function Bu(t, e) {
        t.stylesheets = null, t.unsuspend !== null && (t.count++, Zs = new Map, e.forEach(sb, t), Zs = null, Qs.call(t))
    }

    function sb(t, e) {
        if (!(e.state.loading & 4)) {
            var n = Zs.get(t);
            if (n) var l = n.get(null);
            else {
                n = new Map, Zs.set(t, n);
                for (var o = t.querySelectorAll("link[data-precedence],style[data-precedence]"), u = 0; u < o.length; u++) {
                    var g = o[u];
                    (g.nodeName === "LINK" || g.getAttribute("media") !== "not all") && (n.set(g.dataset.precedence, g), l = g)
                }
                l && n.set(null, l)
            }
            o = e.instance, g = o.getAttribute("data-precedence"), u = n.get(g) || l, u === l && n.set(null, o), n.set(g, o), this.count++, l = Qs.bind(this), o.addEventListener("load", l), o.addEventListener("error", l), u ? u.parentNode.insertBefore(o, u.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(o, t.firstChild)), e.state.loading |= 4
        }
    }
    var hl = {
        $$typeof: q,
        Provider: null,
        Consumer: null,
        _currentValue: P,
        _currentValue2: P,
        _threadCount: 0
    };

    function rb(t, e, n, l, o, u, g, x) {
        this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Vr(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Vr(0), this.hiddenUpdates = Vr(null), this.identifierPrefix = l, this.onUncaughtError = o, this.onCaughtError = u, this.onRecoverableError = g, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = x, this.incompleteTransitions = new Map
    }

    function ip(t, e, n, l, o, u, g, x, T, D, L, G) {
        return t = new rb(t, e, n, g, x, T, D, G), e = 1, u === !0 && (e |= 24), u = ge(3, null, null, e), t.current = u, u.stateNode = t, e = xo(), e.refCount++, t.pooledCache = e, e.refCount++, u.memoizedState = {
            element: l,
            isDehydrated: n,
            cache: e
        }, Ao(u), t
    }

    function lp(t) {
        return t ? (t = La, t) : La
    }

    function sp(t, e, n, l, o, u) {
        o = lp(o), l.context === null ? l.context = o : l.pendingContext = o, l = En(e), l.payload = {
            element: n
        }, u = u === void 0 ? null : u, u !== null && (l.callback = u), n = Mn(t, l, e), n !== null && (Se(n, t, e), ki(n, t, e))
    }

    function rp(t, e) {
        if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
            var n = t.retryLane;
            t.retryLane = n !== 0 && n < e ? n : e
        }
    }

    function Hu(t, e) {
        rp(t, e), (t = t.alternate) && rp(t, e)
    }

    function op(t) {
        if (t.tag === 13) {
            var e = za(t, 67108864);
            e !== null && Se(e, t, 67108864), Hu(t, 67108864)
        }
    }
    var Fs = !0;

    function ob(t, e, n, l) {
        var o = V.T;
        V.T = null;
        var u = Y.p;
        try {
            Y.p = 2, Gu(t, e, n, l)
        } finally {
            Y.p = u, V.T = o
        }
    }

    function ub(t, e, n, l) {
        var o = V.T;
        V.T = null;
        var u = Y.p;
        try {
            Y.p = 8, Gu(t, e, n, l)
        } finally {
            Y.p = u, V.T = o
        }
    }

    function Gu(t, e, n, l) {
        if (Fs) {
            var o = qu(l);
            if (o === null) Nu(t, e, l, Js, n), cp(t, l);
            else if (fb(o, t, e, n, l)) l.stopPropagation();
            else if (cp(t, l), e & 4 && -1 < cb.indexOf(t)) {
                for (; o !== null;) {
                    var u = Ta(o);
                    if (u !== null) switch (u.tag) {
                        case 3:
                            if (u = u.stateNode, u.current.memoizedState.isDehydrated) {
                                var g = Zn(u.pendingLanes);
                                if (g !== 0) {
                                    var x = u;
                                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; g;) {
                                        var T = 1 << 31 - me(g);
                                        x.entanglements[1] |= T, g &= ~T
                                    }
                                    Pe(u), (xt & 6) === 0 && (Vs = qe() + 500, ll(0))
                                }
                            }
                            break;
                        case 13:
                            x = za(u, 2), x !== null && Se(x, u, 2), Ls(), Hu(u, 2)
                    }
                    if (u = qu(l), u === null && Nu(t, e, l, Js, n), u === o) break;
                    o = u
                }
                o !== null && l.stopPropagation()
            } else Nu(t, e, l, null, n)
        }
    }

    function qu(t) {
        return t = Kr(t), ku(t)
    }
    var Js = null;

    function ku(t) {
        if (Js = null, t = Sa(t), t !== null) {
            var e = h(t);
            if (e === null) t = null;
            else {
                var n = e.tag;
                if (n === 13) {
                    if (t = f(e), t !== null) return t;
                    t = null
                } else if (n === 3) {
                    if (e.stateNode.current.memoizedState.isDehydrated) return e.tag === 3 ? e.stateNode.containerInfo : null;
                    t = null
                } else e !== t && (t = null)
            }
        }
        return Js = t, null
    }

    function up(t) {
        switch (t) {
            case "beforetoggle":
            case "cancel":
            case "click":
            case "close":
            case "contextmenu":
            case "copy":
            case "cut":
            case "auxclick":
            case "dblclick":
            case "dragend":
            case "dragstart":
            case "drop":
            case "focusin":
            case "focusout":
            case "input":
            case "invalid":
            case "keydown":
            case "keypress":
            case "keyup":
            case "mousedown":
            case "mouseup":
            case "paste":
            case "pause":
            case "play":
            case "pointercancel":
            case "pointerdown":
            case "pointerup":
            case "ratechange":
            case "reset":
            case "resize":
            case "seeked":
            case "submit":
            case "toggle":
            case "touchcancel":
            case "touchend":
            case "touchstart":
            case "volumechange":
            case "change":
            case "selectionchange":
            case "textInput":
            case "compositionstart":
            case "compositionend":
            case "compositionupdate":
            case "beforeblur":
            case "afterblur":
            case "beforeinput":
            case "blur":
            case "fullscreenchange":
            case "focus":
            case "hashchange":
            case "popstate":
            case "select":
            case "selectstart":
                return 2;
            case "drag":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "mousemove":
            case "mouseout":
            case "mouseover":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "scroll":
            case "touchmove":
            case "wheel":
            case "mouseenter":
            case "mouseleave":
            case "pointerenter":
            case "pointerleave":
                return 8;
            case "message":
                switch (Fy()) {
                    case Af:
                        return 2;
                    case Ef:
                        return 8;
                    case kl:
                    case Jy:
                        return 32;
                    case Mf:
                        return 268435456;
                    default:
                        return 32
                }
            default:
                return 32
        }
    }
    var Yu = !1,
        Bn = null,
        Hn = null,
        Gn = null,
        dl = new Map,
        ml = new Map,
        qn = [],
        cb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");

    function cp(t, e) {
        switch (t) {
            case "focusin":
            case "focusout":
                Bn = null;
                break;
            case "dragenter":
            case "dragleave":
                Hn = null;
                break;
            case "mouseover":
            case "mouseout":
                Gn = null;
                break;
            case "pointerover":
            case "pointerout":
                dl.delete(e.pointerId);
                break;
            case "gotpointercapture":
            case "lostpointercapture":
                ml.delete(e.pointerId)
        }
    }

    function pl(t, e, n, l, o, u) {
        return t === null || t.nativeEvent !== u ? (t = {
            blockedOn: e,
            domEventName: n,
            eventSystemFlags: l,
            nativeEvent: u,
            targetContainers: [o]
        }, e !== null && (e = Ta(e), e !== null && op(e)), t) : (t.eventSystemFlags |= l, e = t.targetContainers, o !== null && e.indexOf(o) === -1 && e.push(o), t)
    }

    function fb(t, e, n, l, o) {
        switch (e) {
            case "focusin":
                return Bn = pl(Bn, t, e, n, l, o), !0;
            case "dragenter":
                return Hn = pl(Hn, t, e, n, l, o), !0;
            case "mouseover":
                return Gn = pl(Gn, t, e, n, l, o), !0;
            case "pointerover":
                var u = o.pointerId;
                return dl.set(u, pl(dl.get(u) || null, t, e, n, l, o)), !0;
            case "gotpointercapture":
                return u = o.pointerId, ml.set(u, pl(ml.get(u) || null, t, e, n, l, o)), !0
        }
        return !1
    }

    function fp(t) {
        var e = Sa(t.target);
        if (e !== null) {
            var n = h(e);
            if (n !== null) {
                if (e = n.tag, e === 13) {
                    if (e = f(n), e !== null) {
                        t.blockedOn = e, iv(t.priority, function() {
                            if (n.tag === 13) {
                                var l = be();
                                l = zr(l);
                                var o = za(n, l);
                                o !== null && Se(o, n, l), Hu(n, l)
                            }
                        });
                        return
                    }
                } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                    t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                    return
                }
            }
        }
        t.blockedOn = null
    }

    function $s(t) {
        if (t.blockedOn !== null) return !1;
        for (var e = t.targetContainers; 0 < e.length;) {
            var n = qu(t.nativeEvent);
            if (n === null) {
                n = t.nativeEvent;
                var l = new n.constructor(n.type, n);
                Xr = l, n.target.dispatchEvent(l), Xr = null
            } else return e = Ta(n), e !== null && op(e), t.blockedOn = n, !1;
            e.shift()
        }
        return !0
    }

    function hp(t, e, n) {
        $s(t) && n.delete(e)
    }

    function hb() {
        Yu = !1, Bn !== null && $s(Bn) && (Bn = null), Hn !== null && $s(Hn) && (Hn = null), Gn !== null && $s(Gn) && (Gn = null), dl.forEach(hp), ml.forEach(hp)
    }

    function Ws(t, e) {
        t.blockedOn === e && (t.blockedOn = null, Yu || (Yu = !0, a.unstable_scheduleCallback(a.unstable_NormalPriority, hb)))
    }
    var Is = null;

    function dp(t) {
        Is !== t && (Is = t, a.unstable_scheduleCallback(a.unstable_NormalPriority, function() {
            Is === t && (Is = null);
            for (var e = 0; e < t.length; e += 3) {
                var n = t[e],
                    l = t[e + 1],
                    o = t[e + 2];
                if (typeof l != "function") {
                    if (ku(l || n) === null) continue;
                    break
                }
                var u = Ta(n);
                u !== null && (t.splice(e, 3), e -= 3, ko(u, {
                    pending: !0,
                    data: o,
                    method: n.method,
                    action: l
                }, l, o))
            }
        }))
    }

    function gl(t) {
        function e(T) {
            return Ws(T, t)
        }
        Bn !== null && Ws(Bn, t), Hn !== null && Ws(Hn, t), Gn !== null && Ws(Gn, t), dl.forEach(e), ml.forEach(e);
        for (var n = 0; n < qn.length; n++) {
            var l = qn[n];
            l.blockedOn === t && (l.blockedOn = null)
        }
        for (; 0 < qn.length && (n = qn[0], n.blockedOn === null);) fp(n), n.blockedOn === null && qn.shift();
        if (n = (t.ownerDocument || t).$$reactFormReplay, n != null)
            for (l = 0; l < n.length; l += 3) {
                var o = n[l],
                    u = n[l + 1],
                    g = o[se] || null;
                if (typeof u == "function") g || dp(n);
                else if (g) {
                    var x = null;
                    if (u && u.hasAttribute("formAction")) {
                        if (o = u, g = u[se] || null) x = g.formAction;
                        else if (ku(o) !== null) continue
                    } else x = g.action;
                    typeof x == "function" ? n[l + 1] = x : (n.splice(l, 3), l -= 3), dp(n)
                }
            }
    }

    function Xu(t) {
        this._internalRoot = t
    }
    tr.prototype.render = Xu.prototype.render = function(t) {
        var e = this._internalRoot;
        if (e === null) throw Error(r(409));
        var n = e.current,
            l = be();
        sp(n, l, t, e, null, null)
    }, tr.prototype.unmount = Xu.prototype.unmount = function() {
        var t = this._internalRoot;
        if (t !== null) {
            this._internalRoot = null;
            var e = t.containerInfo;
            sp(t.current, 2, null, t, null, null), Ls(), e[ba] = null
        }
    };

    function tr(t) {
        this._internalRoot = t
    }
    tr.prototype.unstable_scheduleHydration = function(t) {
        if (t) {
            var e = jf();
            t = {
                blockedOn: null,
                target: t,
                priority: e
            };
            for (var n = 0; n < qn.length && e !== 0 && e < qn[n].priority; n++);
            qn.splice(n, 0, t), n === 0 && fp(t)
        }
    };
    var mp = i.version;
    if (mp !== "19.1.1") throw Error(r(527, mp, "19.1.1"));
    Y.findDOMNode = function(t) {
        var e = t._reactInternals;
        if (e === void 0) throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
        return t = p(e), t = t !== null ? m(t) : null, t = t === null ? null : t.stateNode, t
    };
    var db = {
        bundleType: 0,
        version: "19.1.1",
        rendererPackageName: "react-dom",
        currentDispatcherRef: V,
        reconcilerVersion: "19.1.1"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var er = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!er.isDisabled && er.supportsFiber) try {
            bi = er.inject(db), de = er
        } catch {}
    }
    return vl.createRoot = function(t, e) {
        if (!c(t)) throw Error(r(299));
        var n = !1,
            l = "",
            o = jd,
            u = Rd,
            g = Od,
            x = null;
        return e != null && (e.unstable_strictMode === !0 && (n = !0), e.identifierPrefix !== void 0 && (l = e.identifierPrefix), e.onUncaughtError !== void 0 && (o = e.onUncaughtError), e.onCaughtError !== void 0 && (u = e.onCaughtError), e.onRecoverableError !== void 0 && (g = e.onRecoverableError), e.unstable_transitionCallbacks !== void 0 && (x = e.unstable_transitionCallbacks)), e = ip(t, 1, !1, null, null, n, l, o, u, g, x, null), t[ba] = e.current, wu(t), new Xu(e)
    }, vl.hydrateRoot = function(t, e, n) {
        if (!c(t)) throw Error(r(299));
        var l = !1,
            o = "",
            u = jd,
            g = Rd,
            x = Od,
            T = null,
            D = null;
        return n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (g = n.onCaughtError), n.onRecoverableError !== void 0 && (x = n.onRecoverableError), n.unstable_transitionCallbacks !== void 0 && (T = n.unstable_transitionCallbacks), n.formState !== void 0 && (D = n.formState)), e = ip(t, 1, !0, e, n ?? null, l, o, u, g, x, T, D), e.context = lp(null), n = e.current, l = be(), l = zr(l), o = En(l), o.callback = null, Mn(n, o, l), n = l, e.current.lanes = n, Ti(e, n), Pe(e), t[ba] = e.current, wu(t), new tr(e)
    }, vl.version = "19.1.1", vl
}
var Ep;

function Eb() {
    if (Ep) return Qu.exports;
    Ep = 1;

    function a() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(a)
        } catch (i) {
            console.error(i)
        }
    }
    return a(), Qu.exports = Ab(), Qu.exports
}
var Mb = Eb();
/**
 * react-router v7.9.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
var Mp = "popstate";

function wb(a = {}) {
    function i(r, c) {
        let {
            pathname: h,
            search: f,
            hash: d
        } = r.location;
        return mc("", {
            pathname: h,
            search: f,
            hash: d
        }, c.state && c.state.usr || null, c.state && c.state.key || "default")
    }

    function s(r, c) {
        return typeof c == "string" ? c : Nl(c)
    }
    return Cb(i, s, null, a)
}

function Kt(a, i) {
    if (a === !1 || a === null || typeof a > "u") throw new Error(i)
}

function Fe(a, i) {
    if (!a) {
        typeof console < "u" && console.warn(i);
        try {
            throw new Error(i)
        } catch {}
    }
}

function Nb() {
    return Math.random().toString(36).substring(2, 10)
}

function wp(a, i) {
    return {
        usr: a.state,
        key: a.key,
        idx: i
    }
}

function mc(a, i, s = null, r) {
    return {
        pathname: typeof a == "string" ? a : a.pathname,
        search: "",
        hash: "",
        ...typeof i == "string" ? zl(i) : i,
        state: s,
        key: i && i.key || r || Nb()
    }
}

function Nl({
    pathname: a = "/",
    search: i = "",
    hash: s = ""
}) {
    return i && i !== "?" && (a += i.charAt(0) === "?" ? i : "?" + i), s && s !== "#" && (a += s.charAt(0) === "#" ? s : "#" + s), a
}

function zl(a) {
    let i = {};
    if (a) {
        let s = a.indexOf("#");
        s >= 0 && (i.hash = a.substring(s), a = a.substring(0, s));
        let r = a.indexOf("?");
        r >= 0 && (i.search = a.substring(r), a = a.substring(0, r)), a && (i.pathname = a)
    }
    return i
}

function Cb(a, i, s, r = {}) {
    let {
        window: c = document.defaultView,
        v5Compat: h = !1
    } = r, f = c.history, d = "POP", p = null, m = y();
    m == null && (m = 0, f.replaceState({
        ...f.state,
        idx: m
    }, ""));

    function y() {
        return (f.state || {
            idx: null
        }).idx
    }

    function b() {
        d = "POP";
        let z = y(),
            _ = z == null ? null : z - m;
        m = z, p && p({
            action: d,
            location: U.location,
            delta: _
        })
    }

    function S(z, _) {
        d = "PUSH";
        let B = mc(U.location, z, _);
        m = y() + 1;
        let q = wp(B, m),
            J = U.createHref(B);
        try {
            f.pushState(q, "", J)
        } catch (X) {
            if (X instanceof DOMException && X.name === "DataCloneError") throw X;
            c.location.assign(J)
        }
        h && p && p({
            action: d,
            location: U.location,
            delta: 1
        })
    }

    function N(z, _) {
        d = "REPLACE";
        let B = mc(U.location, z, _);
        m = y();
        let q = wp(B, m),
            J = U.createHref(B);
        f.replaceState(q, "", J), h && p && p({
            action: d,
            location: U.location,
            delta: 0
        })
    }

    function O(z) {
        return Db(z)
    }
    let U = {
        get action() {
            return d
        },
        get location() {
            return a(c, f)
        },
        listen(z) {
            if (p) throw new Error("A history only accepts one active listener");
            return c.addEventListener(Mp, b), p = z, () => {
                c.removeEventListener(Mp, b), p = null
            }
        },
        createHref(z) {
            return i(c, z)
        },
        createURL: O,
        encodeLocation(z) {
            let _ = O(z);
            return {
                pathname: _.pathname,
                search: _.search,
                hash: _.hash
            }
        },
        push: S,
        replace: N,
        go(z) {
            return f.go(z)
        }
    };
    return U
}

function Db(a, i = !1) {
    let s = "http://localhost";
    typeof window < "u" && (s = window.location.origin !== "null" ? window.location.origin : window.location.href), Kt(s, "No window.location.(origin|href) available to create URL");
    let r = typeof a == "string" ? a : Nl(a);
    return r = r.replace(/ $/, "%20"), !i && r.startsWith("//") && (r = s + r), new URL(r, s)
}

function Zg(a, i, s = "/") {
    return jb(a, i, s, !1)
}

function jb(a, i, s, r) {
    let c = typeof i == "string" ? zl(i) : i,
        h = mn(c.pathname || "/", s);
    if (h == null) return null;
    let f = Fg(a);
    Rb(f);
    let d = null;
    for (let p = 0; d == null && p < f.length; ++p) {
        let m = kb(h);
        d = Gb(f[p], m, r)
    }
    return d
}

function Fg(a, i = [], s = [], r = "", c = !1) {
    let h = (f, d, p = c, m) => {
        let y = {
            relativePath: m === void 0 ? f.path || "" : m,
            caseSensitive: f.caseSensitive === !0,
            childrenIndex: d,
            route: f
        };
        if (y.relativePath.startsWith("/")) {
            if (!y.relativePath.startsWith(r) && p) return;
            Kt(y.relativePath.startsWith(r), `Absolute route path "${y.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`), y.relativePath = y.relativePath.slice(r.length)
        }
        let b = dn([r, y.relativePath]),
            S = s.concat(y);
        f.children && f.children.length > 0 && (Kt(f.index !== !0, `Index routes must not have child routes. Please remove all child routes from route path "${b}".`), Fg(f.children, i, S, b, p)), !(f.path == null && !f.index) && i.push({
            path: b,
            score: Bb(b, f.index),
            routesMeta: S
        })
    };
    return a.forEach((f, d) => {
        if (f.path === "" || !f.path?.includes("?")) h(f, d);
        else
            for (let p of Jg(f.path)) h(f, d, !0, p)
    }), i
}

function Jg(a) {
    let i = a.split("/");
    if (i.length === 0) return [];
    let [s, ...r] = i, c = s.endsWith("?"), h = s.replace(/\?$/, "");
    if (r.length === 0) return c ? [h, ""] : [h];
    let f = Jg(r.join("/")),
        d = [];
    return d.push(...f.map(p => p === "" ? h : [h, p].join("/"))), c && d.push(...f), d.map(p => a.startsWith("/") && p === "" ? "/" : p)
}

function Rb(a) {
    a.sort((i, s) => i.score !== s.score ? s.score - i.score : Hb(i.routesMeta.map(r => r.childrenIndex), s.routesMeta.map(r => r.childrenIndex)))
}
var Ob = /^:[\w-]+$/,
    Vb = 3,
    zb = 2,
    Lb = 1,
    _b = 10,
    Ub = -2,
    Np = a => a === "*";

function Bb(a, i) {
    let s = a.split("/"),
        r = s.length;
    return s.some(Np) && (r += Ub), i && (r += zb), s.filter(c => !Np(c)).reduce((c, h) => c + (Ob.test(h) ? Vb : h === "" ? Lb : _b), r)
}

function Hb(a, i) {
    return a.length === i.length && a.slice(0, -1).every((r, c) => r === i[c]) ? a[a.length - 1] - i[i.length - 1] : 0
}

function Gb(a, i, s = !1) {
    let {
        routesMeta: r
    } = a, c = {}, h = "/", f = [];
    for (let d = 0; d < r.length; ++d) {
        let p = r[d],
            m = d === r.length - 1,
            y = h === "/" ? i : i.slice(h.length) || "/",
            b = mr({
                path: p.relativePath,
                caseSensitive: p.caseSensitive,
                end: m
            }, y),
            S = p.route;
        if (!b && m && s && !r[r.length - 1].route.index && (b = mr({
                path: p.relativePath,
                caseSensitive: p.caseSensitive,
                end: !1
            }, y)), !b) return null;
        Object.assign(c, b.params), f.push({
            params: c,
            pathname: dn([h, b.pathname]),
            pathnameBase: Pb(dn([h, b.pathnameBase])),
            route: S
        }), b.pathnameBase !== "/" && (h = dn([h, b.pathnameBase]))
    }
    return f
}

function mr(a, i) {
    typeof a == "string" && (a = {
        path: a,
        caseSensitive: !1,
        end: !0
    });
    let [s, r] = qb(a.path, a.caseSensitive, a.end), c = i.match(s);
    if (!c) return null;
    let h = c[0],
        f = h.replace(/(.)\/+$/, "$1"),
        d = c.slice(1);
    return {
        params: r.reduce((m, {
            paramName: y,
            isOptional: b
        }, S) => {
            if (y === "*") {
                let O = d[S] || "";
                f = h.slice(0, h.length - O.length).replace(/(.)\/+$/, "$1")
            }
            const N = d[S];
            return b && !N ? m[y] = void 0 : m[y] = (N || "").replace(/%2F/g, "/"), m
        }, {}),
        pathname: h,
        pathnameBase: f,
        pattern: a
    }
}

function qb(a, i = !1, s = !0) {
    Fe(a === "*" || !a.endsWith("*") || a.endsWith("/*"), `Route path "${a}" will be treated as if it were "${a.replace(/\*$/,"/*")}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${a.replace(/\*$/,"/*")}".`);
    let r = [],
        c = "^" + a.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (f, d, p) => (r.push({
            paramName: d,
            isOptional: p != null
        }), p ? "/?([^\\/]+)?" : "/([^\\/]+)")).replace(/\/([\w-]+)\?(\/|$)/g, "(/$1)?$2");
    return a.endsWith("*") ? (r.push({
        paramName: "*"
    }), c += a === "*" || a === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : s ? c += "\\/*$" : a !== "" && a !== "/" && (c += "(?:(?=\\/|$))"), [new RegExp(c, i ? void 0 : "i"), r]
}

function kb(a) {
    try {
        return a.split("/").map(i => decodeURIComponent(i).replace(/\//g, "%2F")).join("/")
    } catch (i) {
        return Fe(!1, `The URL path "${a}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${i}).`), a
    }
}

function mn(a, i) {
    if (i === "/") return a;
    if (!a.toLowerCase().startsWith(i.toLowerCase())) return null;
    let s = i.endsWith("/") ? i.length - 1 : i.length,
        r = a.charAt(s);
    return r && r !== "/" ? null : a.slice(s) || "/"
}

function Yb(a, i = "/") {
    let {
        pathname: s,
        search: r = "",
        hash: c = ""
    } = typeof a == "string" ? zl(a) : a;
    return {
        pathname: s ? s.startsWith("/") ? s : Xb(s, i) : i,
        search: Qb(r),
        hash: Zb(c)
    }
}

function Xb(a, i) {
    let s = i.replace(/\/+$/, "").split("/");
    return a.split("/").forEach(c => {
        c === ".." ? s.length > 1 && s.pop() : c !== "." && s.push(c)
    }), s.length > 1 ? s.join("/") : "/"
}

function $u(a, i, s, r) {
    return `Cannot include a '${a}' character in a manually specified \`to.${i}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${s}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`
}

function Kb(a) {
    return a.filter((i, s) => s === 0 || i.route.path && i.route.path.length > 0)
}

function $g(a) {
    let i = Kb(a);
    return i.map((s, r) => r === i.length - 1 ? s.pathname : s.pathnameBase)
}

function Wg(a, i, s, r = !1) {
    let c;
    typeof a == "string" ? c = zl(a) : (c = {
        ...a
    }, Kt(!c.pathname || !c.pathname.includes("?"), $u("?", "pathname", "search", c)), Kt(!c.pathname || !c.pathname.includes("#"), $u("#", "pathname", "hash", c)), Kt(!c.search || !c.search.includes("#"), $u("#", "search", "hash", c)));
    let h = a === "" || c.pathname === "",
        f = h ? "/" : c.pathname,
        d;
    if (f == null) d = s;
    else {
        let b = i.length - 1;
        if (!r && f.startsWith("..")) {
            let S = f.split("/");
            for (; S[0] === "..";) S.shift(), b -= 1;
            c.pathname = S.join("/")
        }
        d = b >= 0 ? i[b] : "/"
    }
    let p = Yb(c, d),
        m = f && f !== "/" && f.endsWith("/"),
        y = (h || f === ".") && s.endsWith("/");
    return !p.pathname.endsWith("/") && (m || y) && (p.pathname += "/"), p
}
var dn = a => a.join("/").replace(/\/\/+/g, "/"),
    Pb = a => a.replace(/\/+$/, "").replace(/^\/*/, "/"),
    Qb = a => !a || a === "?" ? "" : a.startsWith("?") ? a : "?" + a,
    Zb = a => !a || a === "#" ? "" : a.startsWith("#") ? a : "#" + a;

function Fb(a) {
    return a != null && typeof a.status == "number" && typeof a.statusText == "string" && typeof a.internal == "boolean" && "data" in a
}
var Ig = ["POST", "PUT", "PATCH", "DELETE"];
new Set(Ig);
var Jb = ["GET", ...Ig];
new Set(Jb);
var mi = E.createContext(null);
mi.displayName = "DataRouter";
var Tr = E.createContext(null);
Tr.displayName = "DataRouterState";
E.createContext(!1);
var t0 = E.createContext({
    isTransitioning: !1
});
t0.displayName = "ViewTransition";
var $b = E.createContext(new Map);
$b.displayName = "Fetchers";
var Wb = E.createContext(null);
Wb.displayName = "Await";
var Je = E.createContext(null);
Je.displayName = "Navigation";
var Ar = E.createContext(null);
Ar.displayName = "Location";
var yn = E.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
});
yn.displayName = "Route";
var Uc = E.createContext(null);
Uc.displayName = "RouteError";

function Ib(a, {
    relative: i
} = {}) {
    Kt(Ll(), "useHref() may be used only in the context of a <Router> component.");
    let {
        basename: s,
        navigator: r
    } = E.useContext(Je), {
        hash: c,
        pathname: h,
        search: f
    } = _l(a, {
        relative: i
    }), d = h;
    return s !== "/" && (d = h === "/" ? s : dn([s, h])), r.createHref({
        pathname: d,
        search: f,
        hash: c
    })
}

function Ll() {
    return E.useContext(Ar) != null
}

function xa() {
    return Kt(Ll(), "useLocation() may be used only in the context of a <Router> component."), E.useContext(Ar).location
}
var e0 = "You should call navigate() in a React.useEffect(), not when your component is first rendered.";

function n0(a) {
    E.useContext(Je).static || E.useLayoutEffect(a)
}

function t1() {
    let {
        isDataRoute: a
    } = E.useContext(yn);
    return a ? d1() : e1()
}

function e1() {
    Kt(Ll(), "useNavigate() may be used only in the context of a <Router> component.");
    let a = E.useContext(mi),
        {
            basename: i,
            navigator: s
        } = E.useContext(Je),
        {
            matches: r
        } = E.useContext(yn),
        {
            pathname: c
        } = xa(),
        h = JSON.stringify($g(r)),
        f = E.useRef(!1);
    return n0(() => {
        f.current = !0
    }), E.useCallback((p, m = {}) => {
        if (Fe(f.current, e0), !f.current) return;
        if (typeof p == "number") {
            s.go(p);
            return
        }
        let y = Wg(p, JSON.parse(h), c, m.relative === "path");
        a == null && i !== "/" && (y.pathname = y.pathname === "/" ? i : dn([i, y.pathname])), (m.replace ? s.replace : s.push)(y, m.state, m)
    }, [i, s, h, c, a])
}
E.createContext(null);

function _l(a, {
    relative: i
} = {}) {
    let {
        matches: s
    } = E.useContext(yn), {
        pathname: r
    } = xa(), c = JSON.stringify($g(s));
    return E.useMemo(() => Wg(a, JSON.parse(c), r, i === "path"), [a, c, r, i])
}

function n1(a, i, s, r, c) {
    Kt(Ll(), "useRoutes() may be used only in the context of a <Router> component.");
    let {
        navigator: h
    } = E.useContext(Je), {
        matches: f
    } = E.useContext(yn), d = f[f.length - 1], p = d ? d.params : {}, m = d ? d.pathname : "/", y = d ? d.pathnameBase : "/", b = d && d.route;
    {
        let B = b && b.path || "";
        a0(m, !b || B.endsWith("*") || B.endsWith("*?"), `You rendered descendant <Routes> (or called \`useRoutes()\`) at "${m}" (under <Route path="${B}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${B}"> to <Route path="${B==="/"?"*":`${B}/*`}">.`)
    }
    let S = xa(),
        N;
    N = S;
    let O = N.pathname || "/",
        U = O;
    if (y !== "/") {
        let B = y.replace(/^\//, "").split("/");
        U = "/" + O.replace(/^\//, "").split("/").slice(B.length).join("/")
    }
    let z = Zg(a, {
        pathname: U
    });
    return Fe(b || z != null, `No routes matched location "${N.pathname}${N.search}${N.hash}" `), Fe(z == null || z[z.length - 1].route.element !== void 0 || z[z.length - 1].route.Component !== void 0 || z[z.length - 1].route.lazy !== void 0, `Matched leaf route at location "${N.pathname}${N.search}${N.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`), r1(z && z.map(B => Object.assign({}, B, {
        params: Object.assign({}, p, B.params),
        pathname: dn([y, h.encodeLocation ? h.encodeLocation(B.pathname.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : B.pathname]),
        pathnameBase: B.pathnameBase === "/" ? y : dn([y, h.encodeLocation ? h.encodeLocation(B.pathnameBase.replace(/\?/g, "%3F").replace(/#/g, "%23")).pathname : B.pathnameBase])
    })), f, s, r, c)
}

function a1() {
    let a = h1(),
        i = Fb(a) ? `${a.status} ${a.statusText}` : a instanceof Error ? a.message : JSON.stringify(a),
        s = a instanceof Error ? a.stack : null,
        r = "rgba(200,200,200, 0.5)",
        c = {
            padding: "0.5rem",
            backgroundColor: r
        },
        h = {
            padding: "2px 4px",
            backgroundColor: r
        },
        f = null;
    return console.error("Error handled by React Router default ErrorBoundary:", a), f = E.createElement(E.Fragment, null, E.createElement("p", null, "💿 Hey developer 👋"), E.createElement("p", null, "You can provide a way better UX than this when your app throws errors by providing your own ", E.createElement("code", {
        style: h
    }, "ErrorBoundary"), " or", " ", E.createElement("code", {
        style: h
    }, "errorElement"), " prop on your route.")), E.createElement(E.Fragment, null, E.createElement("h2", null, "Unexpected Application Error!"), E.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, i), s ? E.createElement("pre", {
        style: c
    }, s) : null, f)
}
var i1 = E.createElement(a1, null),
    l1 = class extends E.Component {
        constructor(a) {
            super(a), this.state = {
                location: a.location,
                revalidation: a.revalidation,
                error: a.error
            }
        }
        static getDerivedStateFromError(a) {
            return {
                error: a
            }
        }
        static getDerivedStateFromProps(a, i) {
            return i.location !== a.location || i.revalidation !== "idle" && a.revalidation === "idle" ? {
                error: a.error,
                location: a.location,
                revalidation: a.revalidation
            } : {
                error: a.error !== void 0 ? a.error : i.error,
                location: i.location,
                revalidation: a.revalidation || i.revalidation
            }
        }
        componentDidCatch(a, i) {
            this.props.unstable_onError ? this.props.unstable_onError(a, i) : console.error("React Router caught the following error during render", a)
        }
        render() {
            return this.state.error !== void 0 ? E.createElement(yn.Provider, {
                value: this.props.routeContext
            }, E.createElement(Uc.Provider, {
                value: this.state.error,
                children: this.props.component
            })) : this.props.children
        }
    };

function s1({
    routeContext: a,
    match: i,
    children: s
}) {
    let r = E.useContext(mi);
    return r && r.static && r.staticContext && (i.route.errorElement || i.route.ErrorBoundary) && (r.staticContext._deepestRenderedBoundaryId = i.route.id), E.createElement(yn.Provider, {
        value: a
    }, s)
}

function r1(a, i = [], s = null, r = null, c = null) {
    if (a == null) {
        if (!s) return null;
        if (s.errors) a = s.matches;
        else if (i.length === 0 && !s.initialized && s.matches.length > 0) a = s.matches;
        else return null
    }
    let h = a,
        f = s?.errors;
    if (f != null) {
        let m = h.findIndex(y => y.route.id && f?.[y.route.id] !== void 0);
        Kt(m >= 0, `Could not find a matching route for errors on route IDs: ${Object.keys(f).join(",")}`), h = h.slice(0, Math.min(h.length, m + 1))
    }
    let d = !1,
        p = -1;
    if (s)
        for (let m = 0; m < h.length; m++) {
            let y = h[m];
            if ((y.route.HydrateFallback || y.route.hydrateFallbackElement) && (p = m), y.route.id) {
                let {
                    loaderData: b,
                    errors: S
                } = s, N = y.route.loader && !b.hasOwnProperty(y.route.id) && (!S || S[y.route.id] === void 0);
                if (y.route.lazy || N) {
                    d = !0, p >= 0 ? h = h.slice(0, p + 1) : h = [h[0]];
                    break
                }
            }
        }
    return h.reduceRight((m, y, b) => {
        let S, N = !1,
            O = null,
            U = null;
        s && (S = f && y.route.id ? f[y.route.id] : void 0, O = y.route.errorElement || i1, d && (p < 0 && b === 0 ? (a0("route-fallback", !1, "No `HydrateFallback` element provided to render during initial hydration"), N = !0, U = null) : p === b && (N = !0, U = y.route.hydrateFallbackElement || null)));
        let z = i.concat(h.slice(0, b + 1)),
            _ = () => {
                let B;
                return S ? B = O : N ? B = U : y.route.Component ? B = E.createElement(y.route.Component, null) : y.route.element ? B = y.route.element : B = m, E.createElement(s1, {
                    match: y,
                    routeContext: {
                        outlet: m,
                        matches: z,
                        isDataRoute: s != null
                    },
                    children: B
                })
            };
        return s && (y.route.ErrorBoundary || y.route.errorElement || b === 0) ? E.createElement(l1, {
            location: s.location,
            revalidation: s.revalidation,
            component: O,
            error: S,
            children: _(),
            routeContext: {
                outlet: null,
                matches: z,
                isDataRoute: !0
            },
            unstable_onError: r
        }) : _()
    }, null)
}

function Bc(a) {
    return `${a} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}

function o1(a) {
    let i = E.useContext(mi);
    return Kt(i, Bc(a)), i
}

function u1(a) {
    let i = E.useContext(Tr);
    return Kt(i, Bc(a)), i
}

function c1(a) {
    let i = E.useContext(yn);
    return Kt(i, Bc(a)), i
}

function Hc(a) {
    let i = c1(a),
        s = i.matches[i.matches.length - 1];
    return Kt(s.route.id, `${a} can only be used on routes that contain a unique "id"`), s.route.id
}

function f1() {
    return Hc("useRouteId")
}

function h1() {
    let a = E.useContext(Uc),
        i = u1("useRouteError"),
        s = Hc("useRouteError");
    return a !== void 0 ? a : i.errors?.[s]
}

function d1() {
    let {
        router: a
    } = o1("useNavigate"), i = Hc("useNavigate"), s = E.useRef(!1);
    return n0(() => {
        s.current = !0
    }), E.useCallback(async (c, h = {}) => {
        Fe(s.current, e0), s.current && (typeof c == "number" ? a.navigate(c) : await a.navigate(c, {
            fromRouteId: i,
            ...h
        }))
    }, [a, i])
}
var Cp = {};

function a0(a, i, s) {
    !i && !Cp[a] && (Cp[a] = !0, Fe(!1, s))
}
E.memo(m1);

function m1({
    routes: a,
    future: i,
    state: s,
    unstable_onError: r
}) {
    return n1(a, void 0, s, r, i)
}

function p1({
    basename: a = "/",
    children: i = null,
    location: s,
    navigationType: r = "POP",
    navigator: c,
    static: h = !1
}) {
    Kt(!Ll(), "You cannot render a <Router> inside another <Router>. You should never have more than one in your app.");
    let f = a.replace(/^\/*/, "/"),
        d = E.useMemo(() => ({
            basename: f,
            navigator: c,
            static: h,
            future: {}
        }), [f, c, h]);
    typeof s == "string" && (s = zl(s));
    let {
        pathname: p = "/",
        search: m = "",
        hash: y = "",
        state: b = null,
        key: S = "default"
    } = s, N = E.useMemo(() => {
        let O = mn(p, f);
        return O == null ? null : {
            location: {
                pathname: O,
                search: m,
                hash: y,
                state: b,
                key: S
            },
            navigationType: r
        }
    }, [f, p, m, y, b, S, r]);
    return Fe(N != null, `<Router basename="${f}"> is not able to match the URL "${p}${m}${y}" because it does not start with the basename, so the <Router> won't render anything.`), N == null ? null : E.createElement(Je.Provider, {
        value: d
    }, E.createElement(Ar.Provider, {
        children: i,
        value: N
    }))
}
var rr = "get",
    or = "application/x-www-form-urlencoded";

function Er(a) {
    return a != null && typeof a.tagName == "string"
}

function g1(a) {
    return Er(a) && a.tagName.toLowerCase() === "button"
}

function y1(a) {
    return Er(a) && a.tagName.toLowerCase() === "form"
}

function v1(a) {
    return Er(a) && a.tagName.toLowerCase() === "input"
}

function x1(a) {
    return !!(a.metaKey || a.altKey || a.ctrlKey || a.shiftKey)
}

function b1(a, i) {
    return a.button === 0 && (!i || i === "_self") && !x1(a)
}
var nr = null;

function S1() {
    if (nr === null) try {
        new FormData(document.createElement("form"), 0), nr = !1
    } catch {
        nr = !0
    }
    return nr
}
var T1 = new Set(["application/x-www-form-urlencoded", "multipart/form-data", "text/plain"]);

function Wu(a) {
    return a != null && !T1.has(a) ? (Fe(!1, `"${a}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${or}"`), null) : a
}

function A1(a, i) {
    let s, r, c, h, f;
    if (y1(a)) {
        let d = a.getAttribute("action");
        r = d ? mn(d, i) : null, s = a.getAttribute("method") || rr, c = Wu(a.getAttribute("enctype")) || or, h = new FormData(a)
    } else if (g1(a) || v1(a) && (a.type === "submit" || a.type === "image")) {
        let d = a.form;
        if (d == null) throw new Error('Cannot submit a <button> or <input type="submit"> without a <form>');
        let p = a.getAttribute("formaction") || d.getAttribute("action");
        if (r = p ? mn(p, i) : null, s = a.getAttribute("formmethod") || d.getAttribute("method") || rr, c = Wu(a.getAttribute("formenctype")) || Wu(d.getAttribute("enctype")) || or, h = new FormData(d, a), !S1()) {
            let {
                name: m,
                type: y,
                value: b
            } = a;
            if (y === "image") {
                let S = m ? `${m}.` : "";
                h.append(`${S}x`, "0"), h.append(`${S}y`, "0")
            } else m && h.append(m, b)
        }
    } else {
        if (Er(a)) throw new Error('Cannot submit element that is not <form>, <button>, or <input type="submit|image">');
        s = rr, r = null, c = or, f = a
    }
    return h && c === "text/plain" && (f = h, h = void 0), {
        action: r,
        method: s.toLowerCase(),
        encType: c,
        formData: h,
        body: f
    }
}
Object.getOwnPropertyNames(Object.prototype).sort().join("\0");

function Gc(a, i) {
    if (a === !1 || a === null || typeof a > "u") throw new Error(i)
}

function E1(a, i, s) {
    let r = typeof a == "string" ? new URL(a, typeof window > "u" ? "server://singlefetch/" : window.location.origin) : a;
    return r.pathname === "/" ? r.pathname = `_root.${s}` : i && mn(r.pathname, i) === "/" ? r.pathname = `${i.replace(/\/$/,"")}/_root.${s}` : r.pathname = `${r.pathname.replace(/\/$/,"")}.${s}`, r
}
async function M1(a, i) {
    if (a.id in i) return i[a.id];
    try {
        let s = await import(a.module);
        return i[a.id] = s, s
    } catch (s) {
        return console.error(`Error loading route module \`${a.module}\`, reloading page...`), console.error(s), window.__reactRouterContext && window.__reactRouterContext.isSpaMode, window.location.reload(), new Promise(() => {})
    }
}

function w1(a) {
    return a == null ? !1 : a.href == null ? a.rel === "preload" && typeof a.imageSrcSet == "string" && typeof a.imageSizes == "string" : typeof a.rel == "string" && typeof a.href == "string"
}
async function N1(a, i, s) {
    let r = await Promise.all(a.map(async c => {
        let h = i.routes[c.route.id];
        if (h) {
            let f = await M1(h, s);
            return f.links ? f.links() : []
        }
        return []
    }));
    return R1(r.flat(1).filter(w1).filter(c => c.rel === "stylesheet" || c.rel === "preload").map(c => c.rel === "stylesheet" ? {
        ...c,
        rel: "prefetch",
        as: "style"
    } : {
        ...c,
        rel: "prefetch"
    }))
}

function Dp(a, i, s, r, c, h) {
    let f = (p, m) => s[m] ? p.route.id !== s[m].route.id : !0,
        d = (p, m) => s[m].pathname !== p.pathname || s[m].route.path?.endsWith("*") && s[m].params["*"] !== p.params["*"];
    return h === "assets" ? i.filter((p, m) => f(p, m) || d(p, m)) : h === "data" ? i.filter((p, m) => {
        let y = r.routes[p.route.id];
        if (!y || !y.hasLoader) return !1;
        if (f(p, m) || d(p, m)) return !0;
        if (p.route.shouldRevalidate) {
            let b = p.route.shouldRevalidate({
                currentUrl: new URL(c.pathname + c.search + c.hash, window.origin),
                currentParams: s[0]?.params || {},
                nextUrl: new URL(a, window.origin),
                nextParams: p.params,
                defaultShouldRevalidate: !0
            });
            if (typeof b == "boolean") return b
        }
        return !0
    }) : []
}

function C1(a, i, {
    includeHydrateFallback: s
} = {}) {
    return D1(a.map(r => {
        let c = i.routes[r.route.id];
        if (!c) return [];
        let h = [c.module];
        return c.clientActionModule && (h = h.concat(c.clientActionModule)), c.clientLoaderModule && (h = h.concat(c.clientLoaderModule)), s && c.hydrateFallbackModule && (h = h.concat(c.hydrateFallbackModule)), c.imports && (h = h.concat(c.imports)), h
    }).flat(1))
}

function D1(a) {
    return [...new Set(a)]
}

function j1(a) {
    let i = {},
        s = Object.keys(a).sort();
    for (let r of s) i[r] = a[r];
    return i
}

function R1(a, i) {
    let s = new Set;
    return new Set(i), a.reduce((r, c) => {
        let h = JSON.stringify(j1(c));
        return s.has(h) || (s.add(h), r.push({
            key: h,
            link: c
        })), r
    }, [])
}

function i0() {
    let a = E.useContext(mi);
    return Gc(a, "You must render this element inside a <DataRouterContext.Provider> element"), a
}

function O1() {
    let a = E.useContext(Tr);
    return Gc(a, "You must render this element inside a <DataRouterStateContext.Provider> element"), a
}
var qc = E.createContext(void 0);
qc.displayName = "FrameworkContext";

function l0() {
    let a = E.useContext(qc);
    return Gc(a, "You must render this element inside a <HydratedRouter> element"), a
}

function V1(a, i) {
    let s = E.useContext(qc),
        [r, c] = E.useState(!1),
        [h, f] = E.useState(!1),
        {
            onFocus: d,
            onBlur: p,
            onMouseEnter: m,
            onMouseLeave: y,
            onTouchStart: b
        } = i,
        S = E.useRef(null);
    E.useEffect(() => {
        if (a === "render" && f(!0), a === "viewport") {
            let U = _ => {
                    _.forEach(B => {
                        f(B.isIntersecting)
                    })
                },
                z = new IntersectionObserver(U, {
                    threshold: .5
                });
            return S.current && z.observe(S.current), () => {
                z.disconnect()
            }
        }
    }, [a]), E.useEffect(() => {
        if (r) {
            let U = setTimeout(() => {
                f(!0)
            }, 100);
            return () => {
                clearTimeout(U)
            }
        }
    }, [r]);
    let N = () => {
            c(!0)
        },
        O = () => {
            c(!1), f(!1)
        };
    return s ? a !== "intent" ? [h, S, {}] : [h, S, {
        onFocus: xl(d, N),
        onBlur: xl(p, O),
        onMouseEnter: xl(m, N),
        onMouseLeave: xl(y, O),
        onTouchStart: xl(b, N)
    }] : [!1, S, {}]
}

function xl(a, i) {
    return s => {
        a && a(s), s.defaultPrevented || i(s)
    }
}

function z1({
    page: a,
    ...i
}) {
    let {
        router: s
    } = i0(), r = E.useMemo(() => Zg(s.routes, a, s.basename), [s.routes, a, s.basename]);
    return r ? E.createElement(_1, {
        page: a,
        matches: r,
        ...i
    }) : null
}

function L1(a) {
    let {
        manifest: i,
        routeModules: s
    } = l0(), [r, c] = E.useState([]);
    return E.useEffect(() => {
        let h = !1;
        return N1(a, i, s).then(f => {
            h || c(f)
        }), () => {
            h = !0
        }
    }, [a, i, s]), r
}

function _1({
    page: a,
    matches: i,
    ...s
}) {
    let r = xa(),
        {
            manifest: c,
            routeModules: h
        } = l0(),
        {
            basename: f
        } = i0(),
        {
            loaderData: d,
            matches: p
        } = O1(),
        m = E.useMemo(() => Dp(a, i, p, c, r, "data"), [a, i, p, c, r]),
        y = E.useMemo(() => Dp(a, i, p, c, r, "assets"), [a, i, p, c, r]),
        b = E.useMemo(() => {
            if (a === r.pathname + r.search + r.hash) return [];
            let O = new Set,
                U = !1;
            if (i.forEach(_ => {
                    let B = c.routes[_.route.id];
                    !B || !B.hasLoader || (!m.some(q => q.route.id === _.route.id) && _.route.id in d && h[_.route.id]?.shouldRevalidate || B.hasClientLoader ? U = !0 : O.add(_.route.id))
                }), O.size === 0) return [];
            let z = E1(a, f, "data");
            return U && O.size > 0 && z.searchParams.set("_routes", i.filter(_ => O.has(_.route.id)).map(_ => _.route.id).join(",")), [z.pathname + z.search]
        }, [f, d, r, c, m, i, a, h]),
        S = E.useMemo(() => C1(y, c), [y, c]),
        N = L1(y);
    return E.createElement(E.Fragment, null, b.map(O => E.createElement("link", {
        key: O,
        rel: "prefetch",
        as: "fetch",
        href: O,
        ...s
    })), S.map(O => E.createElement("link", {
        key: O,
        rel: "modulepreload",
        href: O,
        ...s
    })), N.map(({
        key: O,
        link: U
    }) => E.createElement("link", {
        key: O,
        nonce: s.nonce,
        ...U
    })))
}

function U1(...a) {
    return i => {
        a.forEach(s => {
            typeof s == "function" ? s(i) : s != null && (s.current = i)
        })
    }
}
var s0 = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u";
try {
    s0 && (window.__reactRouterVersion = "7.9.4")
} catch {}

function B1({
    basename: a,
    children: i,
    window: s
}) {
    let r = E.useRef();
    r.current == null && (r.current = wb({
        window: s,
        v5Compat: !0
    }));
    let c = r.current,
        [h, f] = E.useState({
            action: c.action,
            location: c.location
        }),
        d = E.useCallback(p => {
            E.startTransition(() => f(p))
        }, [f]);
    return E.useLayoutEffect(() => c.listen(d), [c, d]), E.createElement(p1, {
        basename: a,
        children: i,
        location: h.location,
        navigationType: h.action,
        navigator: c
    })
}
var r0 = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
    o0 = E.forwardRef(function({
        onClick: i,
        discover: s = "render",
        prefetch: r = "none",
        relative: c,
        reloadDocument: h,
        replace: f,
        state: d,
        target: p,
        to: m,
        preventScrollReset: y,
        viewTransition: b,
        ...S
    }, N) {
        let {
            basename: O
        } = E.useContext(Je), U = typeof m == "string" && r0.test(m), z, _ = !1;
        if (typeof m == "string" && U && (z = m, s0)) try {
            let st = new URL(window.location.href),
                yt = m.startsWith("//") ? new URL(st.protocol + m) : new URL(m),
                jt = mn(yt.pathname, O);
            yt.origin === st.origin && jt != null ? m = jt + yt.search + yt.hash : _ = !0
        } catch {
            Fe(!1, `<Link to="${m}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)
        }
        let B = Ib(m, {
                relative: c
            }),
            [q, J, X] = V1(r, S),
            $ = k1(m, {
                replace: f,
                state: d,
                target: p,
                preventScrollReset: y,
                relative: c,
                viewTransition: b
            });

        function W(st) {
            i && i(st), st.defaultPrevented || $(st)
        }
        let Z = E.createElement("a", {
            ...S,
            ...X,
            href: z || B,
            onClick: _ || h ? i : W,
            ref: U1(N, J),
            target: p,
            "data-discover": !U && s === "render" ? "true" : void 0
        });
        return q && !U ? E.createElement(E.Fragment, null, Z, E.createElement(z1, {
            page: B
        })) : Z
    });
o0.displayName = "Link";
var H1 = E.forwardRef(function({
    "aria-current": i = "page",
    caseSensitive: s = !1,
    className: r = "",
    end: c = !1,
    style: h,
    to: f,
    viewTransition: d,
    children: p,
    ...m
}, y) {
    let b = _l(f, {
            relative: m.relative
        }),
        S = xa(),
        N = E.useContext(Tr),
        {
            navigator: O,
            basename: U
        } = E.useContext(Je),
        z = N != null && Q1(b) && d === !0,
        _ = O.encodeLocation ? O.encodeLocation(b).pathname : b.pathname,
        B = S.pathname,
        q = N && N.navigation && N.navigation.location ? N.navigation.location.pathname : null;
    s || (B = B.toLowerCase(), q = q ? q.toLowerCase() : null, _ = _.toLowerCase()), q && U && (q = mn(q, U) || q);
    const J = _ !== "/" && _.endsWith("/") ? _.length - 1 : _.length;
    let X = B === _ || !c && B.startsWith(_) && B.charAt(J) === "/",
        $ = q != null && (q === _ || !c && q.startsWith(_) && q.charAt(_.length) === "/"),
        W = {
            isActive: X,
            isPending: $,
            isTransitioning: z
        },
        Z = X ? i : void 0,
        st;
    typeof r == "function" ? st = r(W) : st = [r, X ? "active" : null, $ ? "pending" : null, z ? "transitioning" : null].filter(Boolean).join(" ");
    let yt = typeof h == "function" ? h(W) : h;
    return E.createElement(o0, {
        ...m,
        "aria-current": Z,
        className: st,
        ref: y,
        style: yt,
        to: f,
        viewTransition: d
    }, typeof p == "function" ? p(W) : p)
});
H1.displayName = "NavLink";
var G1 = E.forwardRef(({
    discover: a = "render",
    fetcherKey: i,
    navigate: s,
    reloadDocument: r,
    replace: c,
    state: h,
    method: f = rr,
    action: d,
    onSubmit: p,
    relative: m,
    preventScrollReset: y,
    viewTransition: b,
    ...S
}, N) => {
    let O = K1(),
        U = P1(d, {
            relative: m
        }),
        z = f.toLowerCase() === "get" ? "get" : "post",
        _ = typeof d == "string" && r0.test(d),
        B = q => {
            if (p && p(q), q.defaultPrevented) return;
            q.preventDefault();
            let J = q.nativeEvent.submitter,
                X = J?.getAttribute("formmethod") || f;
            O(J || q.currentTarget, {
                fetcherKey: i,
                method: X,
                navigate: s,
                replace: c,
                state: h,
                relative: m,
                preventScrollReset: y,
                viewTransition: b
            })
        };
    return E.createElement("form", {
        ref: N,
        method: z,
        action: U,
        onSubmit: r ? p : B,
        ...S,
        "data-discover": !_ && a === "render" ? "true" : void 0
    })
});
G1.displayName = "Form";

function q1(a) {
    return `${a} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`
}

function u0(a) {
    let i = E.useContext(mi);
    return Kt(i, q1(a)), i
}

function k1(a, {
    target: i,
    replace: s,
    state: r,
    preventScrollReset: c,
    relative: h,
    viewTransition: f
} = {}) {
    let d = t1(),
        p = xa(),
        m = _l(a, {
            relative: h
        });
    return E.useCallback(y => {
        if (b1(y, i)) {
            y.preventDefault();
            let b = s !== void 0 ? s : Nl(p) === Nl(m);
            d(a, {
                replace: b,
                state: r,
                preventScrollReset: c,
                relative: h,
                viewTransition: f
            })
        }
    }, [p, d, m, s, r, i, a, c, h, f])
}
var Y1 = 0,
    X1 = () => `__${String(++Y1)}__`;

function K1() {
    let {
        router: a
    } = u0("useSubmit"), {
        basename: i
    } = E.useContext(Je), s = f1();
    return E.useCallback(async (r, c = {}) => {
        let {
            action: h,
            method: f,
            encType: d,
            formData: p,
            body: m
        } = A1(r, i);
        if (c.navigate === !1) {
            let y = c.fetcherKey || X1();
            await a.fetch(y, s, c.action || h, {
                preventScrollReset: c.preventScrollReset,
                formData: p,
                body: m,
                formMethod: c.method || f,
                formEncType: c.encType || d,
                flushSync: c.flushSync
            })
        } else await a.navigate(c.action || h, {
            preventScrollReset: c.preventScrollReset,
            formData: p,
            body: m,
            formMethod: c.method || f,
            formEncType: c.encType || d,
            replace: c.replace,
            state: c.state,
            fromRouteId: s,
            flushSync: c.flushSync,
            viewTransition: c.viewTransition
        })
    }, [a, i, s])
}

function P1(a, {
    relative: i
} = {}) {
    let {
        basename: s
    } = E.useContext(Je), r = E.useContext(yn);
    Kt(r, "useFormAction must be used inside a RouteContext");
    let [c] = r.matches.slice(-1), h = {
        ..._l(a || ".", {
            relative: i
        })
    }, f = xa();
    if (a == null) {
        h.search = f.search;
        let d = new URLSearchParams(h.search),
            p = d.getAll("index");
        if (p.some(y => y === "")) {
            d.delete("index"), p.filter(b => b).forEach(b => d.append("index", b));
            let y = d.toString();
            h.search = y ? `?${y}` : ""
        }
    }
    return (!a || a === ".") && c.route.index && (h.search = h.search ? h.search.replace(/^\?/, "?index&") : "?index"), s !== "/" && (h.pathname = h.pathname === "/" ? s : dn([s, h.pathname])), Nl(h)
}

function Q1(a, {
    relative: i
} = {}) {
    let s = E.useContext(t0);
    Kt(s != null, "`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");
    let {
        basename: r
    } = u0("useViewTransitionState"), c = _l(a, {
        relative: i
    });
    if (!s.isTransitioning) return !1;
    let h = mn(s.currentLocation.pathname, r) || s.currentLocation.pathname,
        f = mn(s.nextLocation.pathname, r) || s.nextLocation.pathname;
    return mr(c.pathname, f) != null || mr(c.pathname, h) != null
}
var c0 = {
        color: void 0,
        size: void 0,
        className: void 0,
        style: void 0,
        attr: void 0
    },
    jp = ga.createContext && ga.createContext(c0),
    Z1 = ["attr", "size", "title"];

function F1(a, i) {
    if (a == null) return {};
    var s = J1(a, i),
        r, c;
    if (Object.getOwnPropertySymbols) {
        var h = Object.getOwnPropertySymbols(a);
        for (c = 0; c < h.length; c++) r = h[c], !(i.indexOf(r) >= 0) && Object.prototype.propertyIsEnumerable.call(a, r) && (s[r] = a[r])
    }
    return s
}

function J1(a, i) {
    if (a == null) return {};
    var s = {};
    for (var r in a)
        if (Object.prototype.hasOwnProperty.call(a, r)) {
            if (i.indexOf(r) >= 0) continue;
            s[r] = a[r]
        } return s
}

function pr() {
    return pr = Object.assign ? Object.assign.bind() : function(a) {
        for (var i = 1; i < arguments.length; i++) {
            var s = arguments[i];
            for (var r in s) Object.prototype.hasOwnProperty.call(s, r) && (a[r] = s[r])
        }
        return a
    }, pr.apply(this, arguments)
}

function Rp(a, i) {
    var s = Object.keys(a);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(a);
        i && (r = r.filter(function(c) {
            return Object.getOwnPropertyDescriptor(a, c).enumerable
        })), s.push.apply(s, r)
    }
    return s
}

function gr(a) {
    for (var i = 1; i < arguments.length; i++) {
        var s = arguments[i] != null ? arguments[i] : {};
        i % 2 ? Rp(Object(s), !0).forEach(function(r) {
            $1(a, r, s[r])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(s)) : Rp(Object(s)).forEach(function(r) {
            Object.defineProperty(a, r, Object.getOwnPropertyDescriptor(s, r))
        })
    }
    return a
}

function $1(a, i, s) {
    return i = W1(i), i in a ? Object.defineProperty(a, i, {
        value: s,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : a[i] = s, a
}

function W1(a) {
    var i = I1(a, "string");
    return typeof i == "symbol" ? i : i + ""
}

function I1(a, i) {
    if (typeof a != "object" || !a) return a;
    var s = a[Symbol.toPrimitive];
    if (s !== void 0) {
        var r = s.call(a, i);
        if (typeof r != "object") return r;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (i === "string" ? String : Number)(a)
}

function f0(a) {
    return a && a.map((i, s) => ga.createElement(i.tag, gr({
        key: s
    }, i.attr), f0(i.child)))
}

function pi(a) {
    return i => ga.createElement(tS, pr({
        attr: gr({}, a.attr)
    }, i), f0(a.child))
}

function tS(a) {
    var i = s => {
        var {
            attr: r,
            size: c,
            title: h
        } = a, f = F1(a, Z1), d = c || s.size || "1em", p;
        return s.className && (p = s.className), a.className && (p = (p ? p + " " : "") + a.className), ga.createElement("svg", pr({
            stroke: "currentColor",
            fill: "currentColor",
            strokeWidth: "0"
        }, s.attr, r, f, {
            className: p,
            style: gr(gr({
                color: a.color || s.color
            }, s.style), a.style),
            height: d,
            width: d,
            xmlns: "http://www.w3.org/2000/svg"
        }), h && ga.createElement("title", null, h), a.children)
    };
    return jp !== void 0 ? ga.createElement(jp.Consumer, null, s => i(s)) : i(c0)
}

function eS(a) {
    return pi({
        attr: {
            viewBox: "0 0 512 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M405 136.798L375.202 107 256 226.202 136.798 107 107 136.798 226.202 256 107 375.202 136.798 405 256 285.798 375.202 405 405 375.202 285.798 256z"
            },
            child: []
        }]
    })(a)
}

function nS(a) {
    return pi({
        attr: {
            viewBox: "0 0 512 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M64 384h384v-42.666H64V384zm0-106.666h384v-42.667H64v42.667zM64 128v42.665h384V128H64z"
            },
            child: []
        }]
    })(a)
}
const h0 = "/assets/Logo.svg",
    Op = [{
        id: 1,
        title: "Trang chủ",
        path: "#home"
    }, {
        id: 2,
        title: "Chương trình học",
        path: "#services"
    }, {
        id: 3,
        title: "Về chúng tôi",
        path: "#team"
    }, {
        id: 4,
        title: "Thành tích",
        path: "#achievements"
    }, {
        id: 5,
        title: "Liên hệ",
        path: "#contact"
    }],
    aS = () => {
        const [a, i] = E.useState(!1), [s, r] = E.useState(!1), c = () => {
            i(!a)
        };
        E.useEffect(() => {
            const f = () => {
                window.scrollY > 50 ? r(!0) : r(!1)
            };
            return window.addEventListener("scroll", f), () => window.removeEventListener("scroll", f)
        }, []);
        const h = f => {
            const d = document.querySelector(f);
            d && d.scrollIntoView({
                behavior: "smooth",
                block: "start"
            }), i(!1)
        };
        return v.jsxs("nav", {
            className: `fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${s?"bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100":"bg-transparent"}`,
            children: [v.jsx("div", {
                className: "container mx-auto px-4 sm:px-6 lg:px-8",
                children: v.jsxs("div", {
                    className: "flex justify-between items-center py-4 lg:py-6",
                    children: [v.jsx("div", {
                        className: "flex-shrink-0",
                        children: v.jsx("a", {
                            href: "#home",
                            "aria-label": "OlaClass home",
                            onClick: f => {
                                f.preventDefault(), h("#home")
                            },
                            className: "block",
                            children: v.jsx("img", {
                                src: h0,
                                alt: "OlaClass logo",
                                className: "h-10 sm:h-12 lg:h-14 w-auto select-none hover:scale-105 transition-transform duration-200",
                                loading: "eager",
                                decoding: "async"
                            })
                        })
                    }), v.jsxs("div", {
                        className: "hidden lg:flex items-center space-x-1 xl:space-x-2",
                        children: [Op.map(f => v.jsxs("a", {
                            href: f.path,
                            onClick: d => {
                                d.preventDefault(), h(f.path)
                            },
                            className: "relative px-4 py-2 text-gray-700 hover:text-blue-600 font-medium transition-all duration-200 group",
                            children: [f.title, v.jsx("span", {
                                className: "absolute bottom-0 left-1/2 w-0 h-0.5 bg-blue-600 transition-all duration-300 group-hover:w-full group-hover:left-0"
                            })]
                        }, f.id)), v.jsx("button", {
                            onClick: f => {
                                f.preventDefault(), h("#contact")
                            },
                            className: "ml-4 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-full hover:from-blue-700 hover:to-blue-800 transform hover:scale-105 transition-all duration-200 shadow-lg hover:shadow-xl",
                            children: "Đăng ký ngay"
                        })]
                    }), v.jsx("div", {
                        className: "lg:hidden",
                        children: v.jsx("button", {
                            onClick: c,
                            className: "p-2 text-gray-700 hover:text-blue-600 hover:bg-gray-100 rounded-lg transition-colors duration-200",
                            "aria-label": "Toggle menu",
                            children: a ? v.jsx(eS, {
                                className: "text-2xl"
                            }) : v.jsx(nS, {
                                className: "text-2xl"
                            })
                        })
                    })]
                })
            }), v.jsx("div", {
                className: `lg:hidden transition-all duration-300 ease-in-out ${a?"max-h-96 opacity-100":"max-h-0 opacity-0 overflow-hidden"}`,
                children: v.jsx("div", {
                    className: "bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-lg",
                    children: v.jsx("div", {
                        className: "container mx-auto px-4 py-4",
                        children: v.jsxs("ul", {
                            className: "space-y-2",
                            children: [Op.map(f => v.jsx("li", {
                                children: v.jsx("a", {
                                    href: f.path,
                                    onClick: d => {
                                        d.preventDefault(), h(f.path)
                                    },
                                    className: "block px-4 py-3 text-gray-700 hover:text-blue-600 hover:bg-blue-50 rounded-lg font-medium transition-all duration-200",
                                    children: f.title
                                })
                            }, f.id)), v.jsx("li", {
                                className: "pt-2",
                                children: v.jsx("button", {
                                    onClick: f => {
                                        f.preventDefault(), h("#contact")
                                    },
                                    className: "w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white font-medium rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-lg",
                                    children: "Đăng ký ngay"
                                })
                            })]
                        })
                    })
                })
            })]
        })
    },
    kc = E.createContext({});

function Yc(a) {
    const i = E.useRef(null);
    return i.current === null && (i.current = a()), i.current
}
const Xc = typeof window < "u",
    d0 = Xc ? E.useLayoutEffect : E.useEffect,
    Mr = E.createContext(null);

function Kc(a, i) {
    a.indexOf(i) === -1 && a.push(i)
}

function Pc(a, i) {
    const s = a.indexOf(i);
    s > -1 && a.splice(s, 1)
}
const pn = (a, i, s) => s > i ? i : s < a ? a : s;
let Qc = () => {};
const gn = {},
    m0 = a => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(a);

function p0(a) {
    return typeof a == "object" && a !== null
}
const g0 = a => /^0[^.\s]+$/u.test(a);

function Zc(a) {
    let i;
    return () => (i === void 0 && (i = a()), i)
}
const Le = a => a,
    iS = (a, i) => s => i(a(s)),
    Ul = (...a) => a.reduce(iS),
    Cl = (a, i, s) => {
        const r = i - a;
        return r === 0 ? 1 : (s - a) / r
    };
class Fc {
    constructor() {
        this.subscriptions = []
    }
    add(i) {
        return Kc(this.subscriptions, i), () => Pc(this.subscriptions, i)
    }
    notify(i, s, r) {
        const c = this.subscriptions.length;
        if (c)
            if (c === 1) this.subscriptions[0](i, s, r);
            else
                for (let h = 0; h < c; h++) {
                    const f = this.subscriptions[h];
                    f && f(i, s, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const Qe = a => a * 1e3,
    ze = a => a / 1e3;

function y0(a, i) {
    return i ? a * (1e3 / i) : 0
}
const v0 = (a, i, s) => (((1 - 3 * s + 3 * i) * a + (3 * s - 6 * i)) * a + 3 * i) * a,
    lS = 1e-7,
    sS = 12;

function rS(a, i, s, r, c) {
    let h, f, d = 0;
    do f = i + (s - i) / 2, h = v0(f, r, c) - a, h > 0 ? s = f : i = f; while (Math.abs(h) > lS && ++d < sS);
    return f
}

function Bl(a, i, s, r) {
    if (a === i && s === r) return Le;
    const c = h => rS(h, 0, 1, a, s);
    return h => h === 0 || h === 1 ? h : v0(c(h), i, r)
}
const x0 = a => i => i <= .5 ? a(2 * i) / 2 : (2 - a(2 * (1 - i))) / 2,
    b0 = a => i => 1 - a(1 - i),
    S0 = Bl(.33, 1.53, .69, .99),
    Jc = b0(S0),
    T0 = x0(Jc),
    A0 = a => (a *= 2) < 1 ? .5 * Jc(a) : .5 * (2 - Math.pow(2, -10 * (a - 1))),
    $c = a => 1 - Math.sin(Math.acos(a)),
    E0 = b0($c),
    M0 = x0($c),
    oS = Bl(.42, 0, 1, 1),
    uS = Bl(0, 0, .58, 1),
    w0 = Bl(.42, 0, .58, 1),
    cS = a => Array.isArray(a) && typeof a[0] != "number",
    N0 = a => Array.isArray(a) && typeof a[0] == "number",
    fS = {
        linear: Le,
        easeIn: oS,
        easeInOut: w0,
        easeOut: uS,
        circIn: $c,
        circInOut: M0,
        circOut: E0,
        backIn: Jc,
        backInOut: T0,
        backOut: S0,
        anticipate: A0
    },
    hS = a => typeof a == "string",
    Vp = a => {
        if (N0(a)) {
            Qc(a.length === 4);
            const [i, s, r, c] = a;
            return Bl(i, s, r, c)
        } else if (hS(a)) return fS[a];
        return a
    },
    ar = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];

function dS(a, i) {
    let s = new Set,
        r = new Set,
        c = !1,
        h = !1;
    const f = new WeakSet;
    let d = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    };

    function p(y) {
        f.has(y) && (m.schedule(y), a()), y(d)
    }
    const m = {
        schedule: (y, b = !1, S = !1) => {
            const O = S && c ? s : r;
            return b && f.add(y), O.has(y) || O.add(y), y
        },
        cancel: y => {
            r.delete(y), f.delete(y)
        },
        process: y => {
            if (d = y, c) {
                h = !0;
                return
            }
            c = !0, [s, r] = [r, s], s.forEach(p), s.clear(), c = !1, h && (h = !1, m.process(y))
        }
    };
    return m
}
const mS = 40;

function C0(a, i) {
    let s = !1,
        r = !0;
    const c = {
            delta: 0,
            timestamp: 0,
            isProcessing: !1
        },
        h = () => s = !0,
        f = ar.reduce((q, J) => (q[J] = dS(h), q), {}),
        {
            setup: d,
            read: p,
            resolveKeyframes: m,
            preUpdate: y,
            update: b,
            preRender: S,
            render: N,
            postRender: O
        } = f,
        U = () => {
            const q = gn.useManualTiming ? c.timestamp : performance.now();
            s = !1, gn.useManualTiming || (c.delta = r ? 1e3 / 60 : Math.max(Math.min(q - c.timestamp, mS), 1)), c.timestamp = q, c.isProcessing = !0, d.process(c), p.process(c), m.process(c), y.process(c), b.process(c), S.process(c), N.process(c), O.process(c), c.isProcessing = !1, s && i && (r = !1, a(U))
        },
        z = () => {
            s = !0, r = !0, c.isProcessing || a(U)
        };
    return {
        schedule: ar.reduce((q, J) => {
            const X = f[J];
            return q[J] = ($, W = !1, Z = !1) => (s || z(), X.schedule($, W, Z)), q
        }, {}),
        cancel: q => {
            for (let J = 0; J < ar.length; J++) f[ar[J]].cancel(q)
        },
        state: c,
        steps: f
    }
}
const {
    schedule: Dt,
    cancel: Kn,
    state: It,
    steps: Iu
} = C0(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Le, !0);
let ur;

function pS() {
    ur = void 0
}
const fe = {
        now: () => (ur === void 0 && fe.set(It.isProcessing || gn.useManualTiming ? It.timestamp : performance.now()), ur),
        set: a => {
            ur = a, queueMicrotask(pS)
        }
    },
    D0 = a => i => typeof i == "string" && i.startsWith(a),
    Wc = D0("--"),
    gS = D0("var(--"),
    Ic = a => gS(a) ? yS.test(a.split("/*")[0].trim()) : !1,
    yS = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,
    gi = {
        test: a => typeof a == "number",
        parse: parseFloat,
        transform: a => a
    },
    Dl = {
        ...gi,
        transform: a => pn(0, 1, a)
    },
    ir = {
        ...gi,
        default: 1
    },
    Tl = a => Math.round(a * 1e5) / 1e5,
    tf = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;

function vS(a) {
    return a == null
}
const xS = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
    ef = (a, i) => s => !!(typeof s == "string" && xS.test(s) && s.startsWith(a) || i && !vS(s) && Object.prototype.hasOwnProperty.call(s, i)),
    j0 = (a, i, s) => r => {
        if (typeof r != "string") return r;
        const [c, h, f, d] = r.match(tf);
        return {
            [a]: parseFloat(c),
            [i]: parseFloat(h),
            [s]: parseFloat(f),
            alpha: d !== void 0 ? parseFloat(d) : 1
        }
    },
    bS = a => pn(0, 255, a),
    tc = {
        ...gi,
        transform: a => Math.round(bS(a))
    },
    ma = {
        test: ef("rgb", "red"),
        parse: j0("red", "green", "blue"),
        transform: ({
            red: a,
            green: i,
            blue: s,
            alpha: r = 1
        }) => "rgba(" + tc.transform(a) + ", " + tc.transform(i) + ", " + tc.transform(s) + ", " + Tl(Dl.transform(r)) + ")"
    };

function SS(a) {
    let i = "",
        s = "",
        r = "",
        c = "";
    return a.length > 5 ? (i = a.substring(1, 3), s = a.substring(3, 5), r = a.substring(5, 7), c = a.substring(7, 9)) : (i = a.substring(1, 2), s = a.substring(2, 3), r = a.substring(3, 4), c = a.substring(4, 5), i += i, s += s, r += r, c += c), {
        red: parseInt(i, 16),
        green: parseInt(s, 16),
        blue: parseInt(r, 16),
        alpha: c ? parseInt(c, 16) / 255 : 1
    }
}
const pc = {
        test: ef("#"),
        parse: SS,
        transform: ma.transform
    },
    Hl = a => ({
        test: i => typeof i == "string" && i.endsWith(a) && i.split(" ").length === 1,
        parse: parseFloat,
        transform: i => `${i}${a}`
    }),
    Xn = Hl("deg"),
    Ze = Hl("%"),
    it = Hl("px"),
    TS = Hl("vh"),
    AS = Hl("vw"),
    zp = {
        ...Ze,
        parse: a => Ze.parse(a) / 100,
        transform: a => Ze.transform(a * 100)
    },
    si = {
        test: ef("hsl", "hue"),
        parse: j0("hue", "saturation", "lightness"),
        transform: ({
            hue: a,
            saturation: i,
            lightness: s,
            alpha: r = 1
        }) => "hsla(" + Math.round(a) + ", " + Ze.transform(Tl(i)) + ", " + Ze.transform(Tl(s)) + ", " + Tl(Dl.transform(r)) + ")"
    },
    kt = {
        test: a => ma.test(a) || pc.test(a) || si.test(a),
        parse: a => ma.test(a) ? ma.parse(a) : si.test(a) ? si.parse(a) : pc.parse(a),
        transform: a => typeof a == "string" ? a : a.hasOwnProperty("red") ? ma.transform(a) : si.transform(a),
        getAnimatableNone: a => {
            const i = kt.parse(a);
            return i.alpha = 0, kt.transform(i)
        }
    },
    ES = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;

function MS(a) {
    return isNaN(a) && typeof a == "string" && (a.match(tf)?.length || 0) + (a.match(ES)?.length || 0) > 0
}
const R0 = "number",
    O0 = "color",
    wS = "var",
    NS = "var(",
    Lp = "${}",
    CS = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

function jl(a) {
    const i = a.toString(),
        s = [],
        r = {
            color: [],
            number: [],
            var: []
        },
        c = [];
    let h = 0;
    const d = i.replace(CS, p => (kt.test(p) ? (r.color.push(h), c.push(O0), s.push(kt.parse(p))) : p.startsWith(NS) ? (r.var.push(h), c.push(wS), s.push(p)) : (r.number.push(h), c.push(R0), s.push(parseFloat(p))), ++h, Lp)).split(Lp);
    return {
        values: s,
        split: d,
        indexes: r,
        types: c
    }
}

function V0(a) {
    return jl(a).values
}

function z0(a) {
    const {
        split: i,
        types: s
    } = jl(a), r = i.length;
    return c => {
        let h = "";
        for (let f = 0; f < r; f++)
            if (h += i[f], c[f] !== void 0) {
                const d = s[f];
                d === R0 ? h += Tl(c[f]) : d === O0 ? h += kt.transform(c[f]) : h += c[f]
            } return h
    }
}
const DS = a => typeof a == "number" ? 0 : kt.test(a) ? kt.getAnimatableNone(a) : a;

function jS(a) {
    const i = V0(a);
    return z0(a)(i.map(DS))
}
const Pn = {
    test: MS,
    parse: V0,
    createTransformer: z0,
    getAnimatableNone: jS
};

function ec(a, i, s) {
    return s < 0 && (s += 1), s > 1 && (s -= 1), s < 1 / 6 ? a + (i - a) * 6 * s : s < 1 / 2 ? i : s < 2 / 3 ? a + (i - a) * (2 / 3 - s) * 6 : a
}

function RS({
    hue: a,
    saturation: i,
    lightness: s,
    alpha: r
}) {
    a /= 360, i /= 100, s /= 100;
    let c = 0,
        h = 0,
        f = 0;
    if (!i) c = h = f = s;
    else {
        const d = s < .5 ? s * (1 + i) : s + i - s * i,
            p = 2 * s - d;
        c = ec(p, d, a + 1 / 3), h = ec(p, d, a), f = ec(p, d, a - 1 / 3)
    }
    return {
        red: Math.round(c * 255),
        green: Math.round(h * 255),
        blue: Math.round(f * 255),
        alpha: r
    }
}

function yr(a, i) {
    return s => s > 0 ? i : a
}
const Ot = (a, i, s) => a + (i - a) * s,
    nc = (a, i, s) => {
        const r = a * a,
            c = s * (i * i - r) + r;
        return c < 0 ? 0 : Math.sqrt(c)
    },
    OS = [pc, ma, si],
    VS = a => OS.find(i => i.test(a));

function _p(a) {
    const i = VS(a);
    if (!i) return !1;
    let s = i.parse(a);
    return i === si && (s = RS(s)), s
}
const Up = (a, i) => {
        const s = _p(a),
            r = _p(i);
        if (!s || !r) return yr(a, i);
        const c = {
            ...s
        };
        return h => (c.red = nc(s.red, r.red, h), c.green = nc(s.green, r.green, h), c.blue = nc(s.blue, r.blue, h), c.alpha = Ot(s.alpha, r.alpha, h), ma.transform(c))
    },
    gc = new Set(["none", "hidden"]);

function zS(a, i) {
    return gc.has(a) ? s => s <= 0 ? a : i : s => s >= 1 ? i : a
}

function LS(a, i) {
    return s => Ot(a, i, s)
}

function nf(a) {
    return typeof a == "number" ? LS : typeof a == "string" ? Ic(a) ? yr : kt.test(a) ? Up : BS : Array.isArray(a) ? L0 : typeof a == "object" ? kt.test(a) ? Up : _S : yr
}

function L0(a, i) {
    const s = [...a],
        r = s.length,
        c = a.map((h, f) => nf(h)(h, i[f]));
    return h => {
        for (let f = 0; f < r; f++) s[f] = c[f](h);
        return s
    }
}

function _S(a, i) {
    const s = {
            ...a,
            ...i
        },
        r = {};
    for (const c in s) a[c] !== void 0 && i[c] !== void 0 && (r[c] = nf(a[c])(a[c], i[c]));
    return c => {
        for (const h in r) s[h] = r[h](c);
        return s
    }
}

function US(a, i) {
    const s = [],
        r = {
            color: 0,
            var: 0,
            number: 0
        };
    for (let c = 0; c < i.values.length; c++) {
        const h = i.types[c],
            f = a.indexes[h][r[h]],
            d = a.values[f] ?? 0;
        s[c] = d, r[h]++
    }
    return s
}
const BS = (a, i) => {
    const s = Pn.createTransformer(i),
        r = jl(a),
        c = jl(i);
    return r.indexes.var.length === c.indexes.var.length && r.indexes.color.length === c.indexes.color.length && r.indexes.number.length >= c.indexes.number.length ? gc.has(a) && !c.values.length || gc.has(i) && !r.values.length ? zS(a, i) : Ul(L0(US(r, c), c.values), s) : yr(a, i)
};

function _0(a, i, s) {
    return typeof a == "number" && typeof i == "number" && typeof s == "number" ? Ot(a, i, s) : nf(a)(a, i)
}
const HS = a => {
        const i = ({
            timestamp: s
        }) => a(s);
        return {
            start: (s = !0) => Dt.update(i, s),
            stop: () => Kn(i),
            now: () => It.isProcessing ? It.timestamp : fe.now()
        }
    },
    U0 = (a, i, s = 10) => {
        let r = "";
        const c = Math.max(Math.round(i / s), 2);
        for (let h = 0; h < c; h++) r += Math.round(a(h / (c - 1)) * 1e4) / 1e4 + ", ";
        return `linear(${r.substring(0,r.length-2)})`
    },
    vr = 2e4;

function af(a) {
    let i = 0;
    const s = 50;
    let r = a.next(i);
    for (; !r.done && i < vr;) i += s, r = a.next(i);
    return i >= vr ? 1 / 0 : i
}

function GS(a, i = 100, s) {
    const r = s({
            ...a,
            keyframes: [0, i]
        }),
        c = Math.min(af(r), vr);
    return {
        type: "keyframes",
        ease: h => r.next(c * h).value / i,
        duration: ze(c)
    }
}
const qS = 5;

function B0(a, i, s) {
    const r = Math.max(i - qS, 0);
    return y0(s - a(r), i - r)
}
const _t = {
        stiffness: 100,
        damping: 10,
        mass: 1,
        velocity: 0,
        duration: 800,
        bounce: .3,
        visualDuration: .3,
        restSpeed: {
            granular: .01,
            default: 2
        },
        restDelta: {
            granular: .005,
            default: .5
        },
        minDuration: .01,
        maxDuration: 10,
        minDamping: .05,
        maxDamping: 1
    },
    ac = .001;

function kS({
    duration: a = _t.duration,
    bounce: i = _t.bounce,
    velocity: s = _t.velocity,
    mass: r = _t.mass
}) {
    let c, h, f = 1 - i;
    f = pn(_t.minDamping, _t.maxDamping, f), a = pn(_t.minDuration, _t.maxDuration, ze(a)), f < 1 ? (c = m => {
        const y = m * f,
            b = y * a,
            S = y - s,
            N = yc(m, f),
            O = Math.exp(-b);
        return ac - S / N * O
    }, h = m => {
        const b = m * f * a,
            S = b * s + s,
            N = Math.pow(f, 2) * Math.pow(m, 2) * a,
            O = Math.exp(-b),
            U = yc(Math.pow(m, 2), f);
        return (-c(m) + ac > 0 ? -1 : 1) * ((S - N) * O) / U
    }) : (c = m => {
        const y = Math.exp(-m * a),
            b = (m - s) * a + 1;
        return -ac + y * b
    }, h = m => {
        const y = Math.exp(-m * a),
            b = (s - m) * (a * a);
        return y * b
    });
    const d = 5 / a,
        p = XS(c, h, d);
    if (a = Qe(a), isNaN(p)) return {
        stiffness: _t.stiffness,
        damping: _t.damping,
        duration: a
    };
    {
        const m = Math.pow(p, 2) * r;
        return {
            stiffness: m,
            damping: f * 2 * Math.sqrt(r * m),
            duration: a
        }
    }
}
const YS = 12;

function XS(a, i, s) {
    let r = s;
    for (let c = 1; c < YS; c++) r = r - a(r) / i(r);
    return r
}

function yc(a, i) {
    return a * Math.sqrt(1 - i * i)
}
const KS = ["duration", "bounce"],
    PS = ["stiffness", "damping", "mass"];

function Bp(a, i) {
    return i.some(s => a[s] !== void 0)
}

function QS(a) {
    let i = {
        velocity: _t.velocity,
        stiffness: _t.stiffness,
        damping: _t.damping,
        mass: _t.mass,
        isResolvedFromDuration: !1,
        ...a
    };
    if (!Bp(a, PS) && Bp(a, KS))
        if (a.visualDuration) {
            const s = a.visualDuration,
                r = 2 * Math.PI / (s * 1.2),
                c = r * r,
                h = 2 * pn(.05, 1, 1 - (a.bounce || 0)) * Math.sqrt(c);
            i = {
                ...i,
                mass: _t.mass,
                stiffness: c,
                damping: h
            }
        } else {
            const s = kS(a);
            i = {
                ...i,
                ...s,
                mass: _t.mass
            }, i.isResolvedFromDuration = !0
        } return i
}

function xr(a = _t.visualDuration, i = _t.bounce) {
    const s = typeof a != "object" ? {
        visualDuration: a,
        keyframes: [0, 1],
        bounce: i
    } : a;
    let {
        restSpeed: r,
        restDelta: c
    } = s;
    const h = s.keyframes[0],
        f = s.keyframes[s.keyframes.length - 1],
        d = {
            done: !1,
            value: h
        },
        {
            stiffness: p,
            damping: m,
            mass: y,
            duration: b,
            velocity: S,
            isResolvedFromDuration: N
        } = QS({
            ...s,
            velocity: -ze(s.velocity || 0)
        }),
        O = S || 0,
        U = m / (2 * Math.sqrt(p * y)),
        z = f - h,
        _ = ze(Math.sqrt(p / y)),
        B = Math.abs(z) < 5;
    r || (r = B ? _t.restSpeed.granular : _t.restSpeed.default), c || (c = B ? _t.restDelta.granular : _t.restDelta.default);
    let q;
    if (U < 1) {
        const X = yc(_, U);
        q = $ => {
            const W = Math.exp(-U * _ * $);
            return f - W * ((O + U * _ * z) / X * Math.sin(X * $) + z * Math.cos(X * $))
        }
    } else if (U === 1) q = X => f - Math.exp(-_ * X) * (z + (O + _ * z) * X);
    else {
        const X = _ * Math.sqrt(U * U - 1);
        q = $ => {
            const W = Math.exp(-U * _ * $),
                Z = Math.min(X * $, 300);
            return f - W * ((O + U * _ * z) * Math.sinh(Z) + X * z * Math.cosh(Z)) / X
        }
    }
    const J = {
        calculatedDuration: N && b || null,
        next: X => {
            const $ = q(X);
            if (N) d.done = X >= b;
            else {
                let W = X === 0 ? O : 0;
                U < 1 && (W = X === 0 ? Qe(O) : B0(q, X, $));
                const Z = Math.abs(W) <= r,
                    st = Math.abs(f - $) <= c;
                d.done = Z && st
            }
            return d.value = d.done ? f : $, d
        },
        toString: () => {
            const X = Math.min(af(J), vr),
                $ = U0(W => J.next(X * W).value, X, 30);
            return X + "ms " + $
        },
        toTransition: () => {}
    };
    return J
}
xr.applyToOptions = a => {
    const i = GS(a, 100, xr);
    return a.ease = i.ease, a.duration = Qe(i.duration), a.type = "keyframes", a
};

function vc({
    keyframes: a,
    velocity: i = 0,
    power: s = .8,
    timeConstant: r = 325,
    bounceDamping: c = 10,
    bounceStiffness: h = 500,
    modifyTarget: f,
    min: d,
    max: p,
    restDelta: m = .5,
    restSpeed: y
}) {
    const b = a[0],
        S = {
            done: !1,
            value: b
        },
        N = Z => d !== void 0 && Z < d || p !== void 0 && Z > p,
        O = Z => d === void 0 ? p : p === void 0 || Math.abs(d - Z) < Math.abs(p - Z) ? d : p;
    let U = s * i;
    const z = b + U,
        _ = f === void 0 ? z : f(z);
    _ !== z && (U = _ - b);
    const B = Z => -U * Math.exp(-Z / r),
        q = Z => _ + B(Z),
        J = Z => {
            const st = B(Z),
                yt = q(Z);
            S.done = Math.abs(st) <= m, S.value = S.done ? _ : yt
        };
    let X, $;
    const W = Z => {
        N(S.value) && (X = Z, $ = xr({
            keyframes: [S.value, O(S.value)],
            velocity: B0(q, Z, S.value),
            damping: c,
            stiffness: h,
            restDelta: m,
            restSpeed: y
        }))
    };
    return W(0), {
        calculatedDuration: null,
        next: Z => {
            let st = !1;
            return !$ && X === void 0 && (st = !0, J(Z), W(Z)), X !== void 0 && Z >= X ? $.next(Z - X) : (!st && J(Z), S)
        }
    }
}

function ZS(a, i, s) {
    const r = [],
        c = s || gn.mix || _0,
        h = a.length - 1;
    for (let f = 0; f < h; f++) {
        let d = c(a[f], a[f + 1]);
        if (i) {
            const p = Array.isArray(i) ? i[f] || Le : i;
            d = Ul(p, d)
        }
        r.push(d)
    }
    return r
}

function FS(a, i, {
    clamp: s = !0,
    ease: r,
    mixer: c
} = {}) {
    const h = a.length;
    if (Qc(h === i.length), h === 1) return () => i[0];
    if (h === 2 && i[0] === i[1]) return () => i[1];
    const f = a[0] === a[1];
    a[0] > a[h - 1] && (a = [...a].reverse(), i = [...i].reverse());
    const d = ZS(i, r, c),
        p = d.length,
        m = y => {
            if (f && y < a[0]) return i[0];
            let b = 0;
            if (p > 1)
                for (; b < a.length - 2 && !(y < a[b + 1]); b++);
            const S = Cl(a[b], a[b + 1], y);
            return d[b](S)
        };
    return s ? y => m(pn(a[0], a[h - 1], y)) : m
}

function JS(a, i) {
    const s = a[a.length - 1];
    for (let r = 1; r <= i; r++) {
        const c = Cl(0, i, r);
        a.push(Ot(s, 1, c))
    }
}

function $S(a) {
    const i = [0];
    return JS(i, a.length - 1), i
}

function WS(a, i) {
    return a.map(s => s * i)
}

function IS(a, i) {
    return a.map(() => i || w0).splice(0, a.length - 1)
}

function Al({
    duration: a = 300,
    keyframes: i,
    times: s,
    ease: r = "easeInOut"
}) {
    const c = cS(r) ? r.map(Vp) : Vp(r),
        h = {
            done: !1,
            value: i[0]
        },
        f = WS(s && s.length === i.length ? s : $S(i), a),
        d = FS(f, i, {
            ease: Array.isArray(c) ? c : IS(i, c)
        });
    return {
        calculatedDuration: a,
        next: p => (h.value = d(p), h.done = p >= a, h)
    }
}
const t2 = a => a !== null;

function lf(a, {
    repeat: i,
    repeatType: s = "loop"
}, r, c = 1) {
    const h = a.filter(t2),
        d = c < 0 || i && s !== "loop" && i % 2 === 1 ? 0 : h.length - 1;
    return !d || r === void 0 ? h[d] : r
}
const e2 = {
    decay: vc,
    inertia: vc,
    tween: Al,
    keyframes: Al,
    spring: xr
};

function H0(a) {
    typeof a.type == "string" && (a.type = e2[a.type])
}
class sf {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(i => {
            this.resolve = i
        })
    }
    notifyFinished() {
        this.resolve()
    }
    then(i, s) {
        return this.finished.then(i, s)
    }
}
const n2 = a => a / 100;
class rf extends sf {
    constructor(i) {
        super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.stop = () => {
            const {
                motionValue: s
            } = this.options;
            s && s.updatedAt !== fe.now() && this.tick(fe.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop?.())
        }, this.options = i, this.initAnimation(), this.play(), i.autoplay === !1 && this.pause()
    }
    initAnimation() {
        const {
            options: i
        } = this;
        H0(i);
        const {
            type: s = Al,
            repeat: r = 0,
            repeatDelay: c = 0,
            repeatType: h,
            velocity: f = 0
        } = i;
        let {
            keyframes: d
        } = i;
        const p = s || Al;
        p !== Al && typeof d[0] != "number" && (this.mixKeyframes = Ul(n2, _0(d[0], d[1])), d = [0, 100]);
        const m = p({
            ...i,
            keyframes: d
        });
        h === "mirror" && (this.mirroredGenerator = p({
            ...i,
            keyframes: [...d].reverse(),
            velocity: -f
        })), m.calculatedDuration === null && (m.calculatedDuration = af(m));
        const {
            calculatedDuration: y
        } = m;
        this.calculatedDuration = y, this.resolvedDuration = y + c, this.totalDuration = this.resolvedDuration * (r + 1) - c, this.generator = m
    }
    updateTime(i) {
        const s = Math.round(i - this.startTime) * this.playbackSpeed;
        this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = s
    }
    tick(i, s = !1) {
        const {
            generator: r,
            totalDuration: c,
            mixKeyframes: h,
            mirroredGenerator: f,
            resolvedDuration: d,
            calculatedDuration: p
        } = this;
        if (this.startTime === null) return r.next(0);
        const {
            delay: m = 0,
            keyframes: y,
            repeat: b,
            repeatType: S,
            repeatDelay: N,
            type: O,
            onUpdate: U,
            finalKeyframe: z
        } = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, i) : this.speed < 0 && (this.startTime = Math.min(i - c / this.speed, this.startTime)), s ? this.currentTime = i : this.updateTime(i);
        const _ = this.currentTime - m * (this.playbackSpeed >= 0 ? 1 : -1),
            B = this.playbackSpeed >= 0 ? _ < 0 : _ > c;
        this.currentTime = Math.max(_, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = c);
        let q = this.currentTime,
            J = r;
        if (b) {
            const Z = Math.min(this.currentTime, c) / d;
            let st = Math.floor(Z),
                yt = Z % 1;
            !yt && Z >= 1 && (yt = 1), yt === 1 && st--, st = Math.min(st, b + 1), !!(st % 2) && (S === "reverse" ? (yt = 1 - yt, N && (yt -= N / d)) : S === "mirror" && (J = f)), q = pn(0, 1, yt) * d
        }
        const X = B ? {
            done: !1,
            value: y[0]
        } : J.next(q);
        h && (X.value = h(X.value));
        let {
            done: $
        } = X;
        !B && p !== null && ($ = this.playbackSpeed >= 0 ? this.currentTime >= c : this.currentTime <= 0);
        const W = this.holdTime === null && (this.state === "finished" || this.state === "running" && $);
        return W && O !== vc && (X.value = lf(y, this.options, z, this.speed)), U && U(X.value), W && this.finish(), X
    }
    then(i, s) {
        return this.finished.then(i, s)
    }
    get duration() {
        return ze(this.calculatedDuration)
    }
    get iterationDuration() {
        const {
            delay: i = 0
        } = this.options || {};
        return this.duration + ze(i)
    }
    get time() {
        return ze(this.currentTime)
    }
    set time(i) {
        i = Qe(i), this.currentTime = i, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = i : this.driver && (this.startTime = this.driver.now() - i / this.playbackSpeed), this.driver?.start(!1)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(i) {
        this.updateTime(fe.now());
        const s = this.playbackSpeed !== i;
        this.playbackSpeed = i, s && (this.time = ze(this.currentTime))
    }
    play() {
        if (this.isStopped) return;
        const {
            driver: i = HS,
            startTime: s
        } = this.options;
        this.driver || (this.driver = i(c => this.tick(c))), this.options.onPlay?.();
        const r = this.driver.now();
        this.state === "finished" ? (this.updateFinished(), this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = s ?? r), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start()
    }
    pause() {
        this.state = "paused", this.updateTime(fe.now()), this.holdTime = this.currentTime
    }
    complete() {
        this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null
    }
    finish() {
        this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete?.()
    }
    cancel() {
        this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel?.()
    }
    teardown() {
        this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null
    }
    stopDriver() {
        this.driver && (this.driver.stop(), this.driver = void 0)
    }
    sample(i) {
        return this.startTime = 0, this.tick(i, !0)
    }
    attachTimeline(i) {
        return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver?.stop(), i.observe(this)
    }
}

function a2(a) {
    for (let i = 1; i < a.length; i++) a[i] ?? (a[i] = a[i - 1])
}
const pa = a => a * 180 / Math.PI,
    xc = a => {
        const i = pa(Math.atan2(a[1], a[0]));
        return bc(i)
    },
    i2 = {
        x: 4,
        y: 5,
        translateX: 4,
        translateY: 5,
        scaleX: 0,
        scaleY: 3,
        scale: a => (Math.abs(a[0]) + Math.abs(a[3])) / 2,
        rotate: xc,
        rotateZ: xc,
        skewX: a => pa(Math.atan(a[1])),
        skewY: a => pa(Math.atan(a[2])),
        skew: a => (Math.abs(a[1]) + Math.abs(a[2])) / 2
    },
    bc = a => (a = a % 360, a < 0 && (a += 360), a),
    Hp = xc,
    Gp = a => Math.sqrt(a[0] * a[0] + a[1] * a[1]),
    qp = a => Math.sqrt(a[4] * a[4] + a[5] * a[5]),
    l2 = {
        x: 12,
        y: 13,
        z: 14,
        translateX: 12,
        translateY: 13,
        translateZ: 14,
        scaleX: Gp,
        scaleY: qp,
        scale: a => (Gp(a) + qp(a)) / 2,
        rotateX: a => bc(pa(Math.atan2(a[6], a[5]))),
        rotateY: a => bc(pa(Math.atan2(-a[2], a[0]))),
        rotateZ: Hp,
        rotate: Hp,
        skewX: a => pa(Math.atan(a[4])),
        skewY: a => pa(Math.atan(a[1])),
        skew: a => (Math.abs(a[1]) + Math.abs(a[4])) / 2
    };

function Sc(a) {
    return a.includes("scale") ? 1 : 0
}

function Tc(a, i) {
    if (!a || a === "none") return Sc(i);
    const s = a.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, c;
    if (s) r = l2, c = s;
    else {
        const d = a.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = i2, c = d
    }
    if (!c) return Sc(i);
    const h = r[i],
        f = c[1].split(",").map(r2);
    return typeof h == "function" ? h(f) : f[h]
}
const s2 = (a, i) => {
    const {
        transform: s = "none"
    } = getComputedStyle(a);
    return Tc(s, i)
};

function r2(a) {
    return parseFloat(a.trim())
}
const yi = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
    vi = new Set(yi),
    kp = a => a === gi || a === it,
    o2 = new Set(["x", "y", "z"]),
    u2 = yi.filter(a => !o2.has(a));

function c2(a) {
    const i = [];
    return u2.forEach(s => {
        const r = a.getValue(s);
        r !== void 0 && (i.push([s, r.get()]), r.set(s.startsWith("scale") ? 1 : 0))
    }), i
}
const ya = {
    width: ({
        x: a
    }, {
        paddingLeft: i = "0",
        paddingRight: s = "0"
    }) => a.max - a.min - parseFloat(i) - parseFloat(s),
    height: ({
        y: a
    }, {
        paddingTop: i = "0",
        paddingBottom: s = "0"
    }) => a.max - a.min - parseFloat(i) - parseFloat(s),
    top: (a, {
        top: i
    }) => parseFloat(i),
    left: (a, {
        left: i
    }) => parseFloat(i),
    bottom: ({
        y: a
    }, {
        top: i
    }) => parseFloat(i) + (a.max - a.min),
    right: ({
        x: a
    }, {
        left: i
    }) => parseFloat(i) + (a.max - a.min),
    x: (a, {
        transform: i
    }) => Tc(i, "x"),
    y: (a, {
        transform: i
    }) => Tc(i, "y")
};
ya.translateX = ya.x;
ya.translateY = ya.y;
const va = new Set;
let Ac = !1,
    Ec = !1,
    Mc = !1;

function G0() {
    if (Ec) {
        const a = Array.from(va).filter(r => r.needsMeasurement),
            i = new Set(a.map(r => r.element)),
            s = new Map;
        i.forEach(r => {
            const c = c2(r);
            c.length && (s.set(r, c), r.render())
        }), a.forEach(r => r.measureInitialState()), i.forEach(r => {
            r.render();
            const c = s.get(r);
            c && c.forEach(([h, f]) => {
                r.getValue(h)?.set(f)
            })
        }), a.forEach(r => r.measureEndState()), a.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        })
    }
    Ec = !1, Ac = !1, va.forEach(a => a.complete(Mc)), va.clear()
}

function q0() {
    va.forEach(a => {
        a.readKeyframes(), a.needsMeasurement && (Ec = !0)
    })
}

function f2() {
    Mc = !0, q0(), G0(), Mc = !1
}
class of {
    constructor(i, s, r, c, h, f = !1) {
        this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...i], this.onComplete = s, this.name = r, this.motionValue = c, this.element = h, this.isAsync = f
    }
    scheduleResolve() {
        this.state = "scheduled", this.isAsync ? (va.add(this), Ac || (Ac = !0, Dt.read(q0), Dt.resolveKeyframes(G0))) : (this.readKeyframes(), this.complete())
    }
    readKeyframes() {
        const {
            unresolvedKeyframes: i,
            name: s,
            element: r,
            motionValue: c
        } = this;
        if (i[0] === null) {
            const h = c?.get(),
                f = i[i.length - 1];
            if (h !== void 0) i[0] = h;
            else if (r && s) {
                const d = r.readValue(s, f);
                d != null && (i[0] = d)
            }
            i[0] === void 0 && (i[0] = f), c && h === void 0 && c.set(i[0])
        }
        a2(i)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(i = !1) {
        this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, i), va.delete(this)
    }
    cancel() {
        this.state === "scheduled" && (va.delete(this), this.state = "pending")
    }
    resume() {
        this.state === "pending" && this.scheduleResolve()
    }
}
const h2 = a => a.startsWith("--");

function d2(a, i, s) {
    h2(i) ? a.style.setProperty(i, s) : a.style[i] = s
}
const m2 = Zc(() => window.ScrollTimeline !== void 0),
    p2 = {};

function g2(a, i) {
    const s = Zc(a);
    return () => p2[i] ?? s()
}
const k0 = g2(() => {
        try {
            document.createElement("div").animate({
                opacity: 0
            }, {
                easing: "linear(0, 1)"
            })
        } catch {
            return !1
        }
        return !0
    }, "linearEasing"),
    Sl = ([a, i, s, r]) => `cubic-bezier(${a}, ${i}, ${s}, ${r})`,
    Yp = {
        linear: "linear",
        ease: "ease",
        easeIn: "ease-in",
        easeOut: "ease-out",
        easeInOut: "ease-in-out",
        circIn: Sl([0, .65, .55, 1]),
        circOut: Sl([.55, 0, 1, .45]),
        backIn: Sl([.31, .01, .66, -.59]),
        backOut: Sl([.33, 1.53, .69, .99])
    };

function Y0(a, i) {
    if (a) return typeof a == "function" ? k0() ? U0(a, i) : "ease-out" : N0(a) ? Sl(a) : Array.isArray(a) ? a.map(s => Y0(s, i) || Yp.easeOut) : Yp[a]
}

function y2(a, i, s, {
    delay: r = 0,
    duration: c = 300,
    repeat: h = 0,
    repeatType: f = "loop",
    ease: d = "easeOut",
    times: p
} = {}, m = void 0) {
    const y = {
        [i]: s
    };
    p && (y.offset = p);
    const b = Y0(d, c);
    Array.isArray(b) && (y.easing = b);
    const S = {
        delay: r,
        duration: c,
        easing: Array.isArray(b) ? "linear" : b,
        fill: "both",
        iterations: h + 1,
        direction: f === "reverse" ? "alternate" : "normal"
    };
    return m && (S.pseudoElement = m), a.animate(y, S)
}

function X0(a) {
    return typeof a == "function" && "applyToOptions" in a
}

function v2({
    type: a,
    ...i
}) {
    return X0(a) && k0() ? a.applyToOptions(i) : (i.duration ?? (i.duration = 300), i.ease ?? (i.ease = "easeOut"), i)
}
class x2 extends sf {
    constructor(i) {
        if (super(), this.finishedTime = null, this.isStopped = !1, !i) return;
        const {
            element: s,
            name: r,
            keyframes: c,
            pseudoElement: h,
            allowFlatten: f = !1,
            finalKeyframe: d,
            onComplete: p
        } = i;
        this.isPseudoElement = !!h, this.allowFlatten = f, this.options = i, Qc(typeof i.type != "string");
        const m = v2(i);
        this.animation = y2(s, r, c, m, h), m.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
            if (this.finishedTime = this.time, !h) {
                const y = lf(c, this.options, d, this.speed);
                this.updateMotionValue ? this.updateMotionValue(y) : d2(s, r, y), this.animation.cancel()
            }
            p?.(), this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.animation.play(), this.state === "finished" && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.finish?.()
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped) return;
        this.isStopped = !0;
        const {
            state: i
        } = this;
        i === "idle" || i === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        this.isPseudoElement || this.animation.commitStyles?.()
    }
    get duration() {
        const i = this.animation.effect?.getComputedTiming?.().duration || 0;
        return ze(Number(i))
    }
    get iterationDuration() {
        const {
            delay: i = 0
        } = this.options || {};
        return this.duration + ze(i)
    }
    get time() {
        return ze(Number(this.animation.currentTime) || 0)
    }
    set time(i) {
        this.finishedTime = null, this.animation.currentTime = Qe(i)
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(i) {
        i < 0 && (this.finishedTime = null), this.animation.playbackRate = i
    }
    get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState
    }
    get startTime() {
        return Number(this.animation.startTime)
    }
    set startTime(i) {
        this.animation.startTime = i
    }
    attachTimeline({
        timeline: i,
        observe: s
    }) {
        return this.allowFlatten && this.animation.effect?.updateTiming({
            easing: "linear"
        }), this.animation.onfinish = null, i && m2() ? (this.animation.timeline = i, Le) : s(this)
    }
}
const K0 = {
    anticipate: A0,
    backInOut: T0,
    circInOut: M0
};

function b2(a) {
    return a in K0
}

function S2(a) {
    typeof a.ease == "string" && b2(a.ease) && (a.ease = K0[a.ease])
}
const Xp = 10;
class T2 extends x2 {
    constructor(i) {
        S2(i), H0(i), super(i), i.startTime && (this.startTime = i.startTime), this.options = i
    }
    updateMotionValue(i) {
        const {
            motionValue: s,
            onUpdate: r,
            onComplete: c,
            element: h,
            ...f
        } = this.options;
        if (!s) return;
        if (i !== void 0) {
            s.set(i);
            return
        }
        const d = new rf({
                ...f,
                autoplay: !1
            }),
            p = Qe(this.finishedTime ?? this.time);
        s.setWithVelocity(d.sample(p - Xp).value, d.sample(p).value, Xp), d.stop()
    }
}
const Kp = (a, i) => i === "zIndex" ? !1 : !!(typeof a == "number" || Array.isArray(a) || typeof a == "string" && (Pn.test(a) || a === "0") && !a.startsWith("url("));

function A2(a) {
    const i = a[0];
    if (a.length === 1) return !0;
    for (let s = 0; s < a.length; s++)
        if (a[s] !== i) return !0
}

function E2(a, i, s, r) {
    const c = a[0];
    if (c === null) return !1;
    if (i === "display" || i === "visibility") return !0;
    const h = a[a.length - 1],
        f = Kp(c, i),
        d = Kp(h, i);
    return !f || !d ? !1 : A2(a) || (s === "spring" || X0(s)) && r
}

function wc(a) {
    a.duration = 0, a.type = "keyframes"
}
const M2 = new Set(["opacity", "clipPath", "filter", "transform"]),
    w2 = Zc(() => Object.hasOwnProperty.call(Element.prototype, "animate"));

function N2(a) {
    const {
        motionValue: i,
        name: s,
        repeatDelay: r,
        repeatType: c,
        damping: h,
        type: f
    } = a;
    if (!(i?.owner?.current instanceof HTMLElement)) return !1;
    const {
        onUpdate: p,
        transformTemplate: m
    } = i.owner.getProps();
    return w2() && s && M2.has(s) && (s !== "transform" || !m) && !p && !r && c !== "mirror" && h !== 0 && f !== "inertia"
}
const C2 = 40;
class D2 extends sf {
    constructor({
        autoplay: i = !0,
        delay: s = 0,
        type: r = "keyframes",
        repeat: c = 0,
        repeatDelay: h = 0,
        repeatType: f = "loop",
        keyframes: d,
        name: p,
        motionValue: m,
        element: y,
        ...b
    }) {
        super(), this.stop = () => {
            this._animation && (this._animation.stop(), this.stopTimeline?.()), this.keyframeResolver?.cancel()
        }, this.createdAt = fe.now();
        const S = {
                autoplay: i,
                delay: s,
                type: r,
                repeat: c,
                repeatDelay: h,
                repeatType: f,
                name: p,
                motionValue: m,
                element: y,
                ...b
            },
            N = y?.KeyframeResolver || of;
        this.keyframeResolver = new N(d, (O, U, z) => this.onKeyframesResolved(O, U, S, !z), p, m, y), this.keyframeResolver?.scheduleResolve()
    }
    onKeyframesResolved(i, s, r, c) {
        this.keyframeResolver = void 0;
        const {
            name: h,
            type: f,
            velocity: d,
            delay: p,
            isHandoff: m,
            onUpdate: y
        } = r;
        this.resolvedAt = fe.now(), E2(i, h, f, d) || ((gn.instantAnimations || !p) && y?.(lf(i, r, s)), i[0] = i[i.length - 1], wc(r), r.repeat = 0);
        const S = {
                startTime: c ? this.resolvedAt ? this.resolvedAt - this.createdAt > C2 ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
                finalKeyframe: s,
                ...r,
                keyframes: i
            },
            N = !m && N2(S) ? new T2({
                ...S,
                element: S.motionValue.owner.current
            }) : new rf(S);
        N.finished.then(() => this.notifyFinished()).catch(Le), this.pendingTimeline && (this.stopTimeline = N.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = N
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(i, s) {
        return this.finished.finally(i).then(() => {})
    }
    get animation() {
        return this._animation || (this.keyframeResolver?.resume(), f2()), this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get iterationDuration() {
        return this.animation.iterationDuration
    }
    get time() {
        return this.animation.time
    }
    set time(i) {
        this.animation.time = i
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(i) {
        this.animation.speed = i
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(i) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(i) : this.pendingTimeline = i, () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        this._animation && this.animation.cancel(), this.keyframeResolver?.cancel()
    }
}
const j2 = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;

function R2(a) {
    const i = j2.exec(a);
    if (!i) return [, ];
    const [, s, r, c] = i;
    return [`--${s??r}`, c]
}

function P0(a, i, s = 1) {
    const [r, c] = R2(a);
    if (!r) return;
    const h = window.getComputedStyle(i).getPropertyValue(r);
    if (h) {
        const f = h.trim();
        return m0(f) ? parseFloat(f) : f
    }
    return Ic(c) ? P0(c, i, s + 1) : c
}

function uf(a, i) {
    return a?.[i] ?? a?.default ?? a
}
const Q0 = new Set(["width", "height", "top", "left", "right", "bottom", ...yi]),
    O2 = {
        test: a => a === "auto",
        parse: a => a
    },
    Z0 = a => i => i.test(a),
    F0 = [gi, it, Ze, Xn, AS, TS, O2],
    Pp = a => F0.find(Z0(a));

function V2(a) {
    return typeof a == "number" ? a === 0 : a !== null ? a === "none" || a === "0" || g0(a) : !0
}
const z2 = new Set(["brightness", "contrast", "saturate", "opacity"]);

function L2(a) {
    const [i, s] = a.slice(0, -1).split("(");
    if (i === "drop-shadow") return a;
    const [r] = s.match(tf) || [];
    if (!r) return a;
    const c = s.replace(r, "");
    let h = z2.has(i) ? 1 : 0;
    return r !== s && (h *= 100), i + "(" + h + c + ")"
}
const _2 = /\b([a-z-]*)\(.*?\)/gu,
    Nc = {
        ...Pn,
        getAnimatableNone: a => {
            const i = a.match(_2);
            return i ? i.map(L2).join(" ") : a
        }
    },
    Qp = {
        ...gi,
        transform: Math.round
    },
    U2 = {
        rotate: Xn,
        rotateX: Xn,
        rotateY: Xn,
        rotateZ: Xn,
        scale: ir,
        scaleX: ir,
        scaleY: ir,
        scaleZ: ir,
        skew: Xn,
        skewX: Xn,
        skewY: Xn,
        distance: it,
        translateX: it,
        translateY: it,
        translateZ: it,
        x: it,
        y: it,
        z: it,
        perspective: it,
        transformPerspective: it,
        opacity: Dl,
        originX: zp,
        originY: zp,
        originZ: it
    },
    cf = {
        borderWidth: it,
        borderTopWidth: it,
        borderRightWidth: it,
        borderBottomWidth: it,
        borderLeftWidth: it,
        borderRadius: it,
        radius: it,
        borderTopLeftRadius: it,
        borderTopRightRadius: it,
        borderBottomRightRadius: it,
        borderBottomLeftRadius: it,
        width: it,
        maxWidth: it,
        height: it,
        maxHeight: it,
        top: it,
        right: it,
        bottom: it,
        left: it,
        padding: it,
        paddingTop: it,
        paddingRight: it,
        paddingBottom: it,
        paddingLeft: it,
        margin: it,
        marginTop: it,
        marginRight: it,
        marginBottom: it,
        marginLeft: it,
        backgroundPositionX: it,
        backgroundPositionY: it,
        ...U2,
        zIndex: Qp,
        fillOpacity: Dl,
        strokeOpacity: Dl,
        numOctaves: Qp
    },
    B2 = {
        ...cf,
        color: kt,
        backgroundColor: kt,
        outlineColor: kt,
        fill: kt,
        stroke: kt,
        borderColor: kt,
        borderTopColor: kt,
        borderRightColor: kt,
        borderBottomColor: kt,
        borderLeftColor: kt,
        filter: Nc,
        WebkitFilter: Nc
    },
    J0 = a => B2[a];

function $0(a, i) {
    let s = J0(a);
    return s !== Nc && (s = Pn), s.getAnimatableNone ? s.getAnimatableNone(i) : void 0
}
const H2 = new Set(["auto", "none", "0"]);

function G2(a, i, s) {
    let r = 0,
        c;
    for (; r < a.length && !c;) {
        const h = a[r];
        typeof h == "string" && !H2.has(h) && jl(h).values.length && (c = a[r]), r++
    }
    if (c && s)
        for (const h of i) a[h] = $0(s, c)
}
class q2 extends of {
    constructor(i, s, r, c, h) {
        super(i, s, r, c, h, !0)
    }
    readKeyframes() {
        const {
            unresolvedKeyframes: i,
            element: s,
            name: r
        } = this;
        if (!s || !s.current) return;
        super.readKeyframes();
        for (let p = 0; p < i.length; p++) {
            let m = i[p];
            if (typeof m == "string" && (m = m.trim(), Ic(m))) {
                const y = P0(m, s.current);
                y !== void 0 && (i[p] = y), p === i.length - 1 && (this.finalKeyframe = m)
            }
        }
        if (this.resolveNoneKeyframes(), !Q0.has(r) || i.length !== 2) return;
        const [c, h] = i, f = Pp(c), d = Pp(h);
        if (f !== d)
            if (kp(f) && kp(d))
                for (let p = 0; p < i.length; p++) {
                    const m = i[p];
                    typeof m == "string" && (i[p] = parseFloat(m))
                } else ya[r] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        const {
            unresolvedKeyframes: i,
            name: s
        } = this, r = [];
        for (let c = 0; c < i.length; c++)(i[c] === null || V2(i[c])) && r.push(c);
        r.length && G2(i, r, s)
    }
    measureInitialState() {
        const {
            element: i,
            unresolvedKeyframes: s,
            name: r
        } = this;
        if (!i || !i.current) return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = ya[r](i.measureViewportBox(), window.getComputedStyle(i.current)), s[0] = this.measuredOrigin;
        const c = s[s.length - 1];
        c !== void 0 && i.getValue(r, c).jump(c, !1)
    }
    measureEndState() {
        const {
            element: i,
            name: s,
            unresolvedKeyframes: r
        } = this;
        if (!i || !i.current) return;
        const c = i.getValue(s);
        c && c.jump(this.measuredOrigin, !1);
        const h = r.length - 1,
            f = r[h];
        r[h] = ya[s](i.measureViewportBox(), window.getComputedStyle(i.current)), f !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = f), this.removedTransforms?.length && this.removedTransforms.forEach(([d, p]) => {
            i.getValue(d).set(p)
        }), this.resolveNoneKeyframes()
    }
}

function k2(a, i, s) {
    if (a instanceof EventTarget) return [a];
    if (typeof a == "string") {
        let r = document;
        const c = s?.[a] ?? r.querySelectorAll(a);
        return c ? Array.from(c) : []
    }
    return Array.from(a)
}
const W0 = (a, i) => i && typeof a == "number" ? i.transform(a) : a;

function I0(a) {
    return p0(a) && "offsetHeight" in a
}
const Zp = 30,
    Y2 = a => !isNaN(parseFloat(a));
class X2 {
    constructor(i, s = {}) {
        this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = r => {
            const c = fe.now();
            if (this.updatedAt !== c && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(r), this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents))
                for (const h of this.dependents) h.dirty()
        }, this.hasAnimated = !1, this.setCurrent(i), this.owner = s.owner
    }
    setCurrent(i) {
        this.current = i, this.updatedAt = fe.now(), this.canTrackVelocity === null && i !== void 0 && (this.canTrackVelocity = Y2(this.current))
    }
    setPrevFrameValue(i = this.current) {
        this.prevFrameValue = i, this.prevUpdatedAt = this.updatedAt
    }
    onChange(i) {
        return this.on("change", i)
    }
    on(i, s) {
        this.events[i] || (this.events[i] = new Fc);
        const r = this.events[i].add(s);
        return i === "change" ? () => {
            r(), Dt.read(() => {
                this.events.change.getSize() || this.stop()
            })
        } : r
    }
    clearListeners() {
        for (const i in this.events) this.events[i].clear()
    }
    attach(i, s) {
        this.passiveEffect = i, this.stopPassiveEffect = s
    }
    set(i) {
        this.passiveEffect ? this.passiveEffect(i, this.updateAndNotify) : this.updateAndNotify(i)
    }
    setWithVelocity(i, s, r) {
        this.set(s), this.prev = void 0, this.prevFrameValue = i, this.prevUpdatedAt = this.updatedAt - r
    }
    jump(i, s = !0) {
        this.updateAndNotify(i), this.prev = i, this.prevUpdatedAt = this.prevFrameValue = void 0, s && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        this.events.change?.notify(this.current)
    }
    addDependent(i) {
        this.dependents || (this.dependents = new Set), this.dependents.add(i)
    }
    removeDependent(i) {
        this.dependents && this.dependents.delete(i)
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const i = fe.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || i - this.updatedAt > Zp) return 0;
        const s = Math.min(this.updatedAt - this.prevUpdatedAt, Zp);
        return y0(parseFloat(this.current) - parseFloat(this.prevFrameValue), s)
    }
    start(i) {
        return this.stop(), new Promise(s => {
            this.hasAnimated = !0, this.animation = i(s), this.events.animationStart && this.events.animationStart.notify()
        }).then(() => {
            this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
        })
    }
    stop() {
        this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        this.dependents?.clear(), this.events.destroy?.notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
}

function hi(a, i) {
    return new X2(a, i)
}
const {
    schedule: ff
} = C0(queueMicrotask, !1), Ge = {
    x: !1,
    y: !1
};

function ty() {
    return Ge.x || Ge.y
}

function K2(a) {
    return a === "x" || a === "y" ? Ge[a] ? null : (Ge[a] = !0, () => {
        Ge[a] = !1
    }) : Ge.x || Ge.y ? null : (Ge.x = Ge.y = !0, () => {
        Ge.x = Ge.y = !1
    })
}

function ey(a, i) {
    const s = k2(a),
        r = new AbortController,
        c = {
            passive: !0,
            ...i,
            signal: r.signal
        };
    return [s, c, () => r.abort()]
}

function Fp(a) {
    return !(a.pointerType === "touch" || ty())
}

function P2(a, i, s = {}) {
    const [r, c, h] = ey(a, s), f = d => {
        if (!Fp(d)) return;
        const {
            target: p
        } = d, m = i(p, d);
        if (typeof m != "function" || !p) return;
        const y = b => {
            Fp(b) && (m(b), p.removeEventListener("pointerleave", y))
        };
        p.addEventListener("pointerleave", y, c)
    };
    return r.forEach(d => {
        d.addEventListener("pointerenter", f, c)
    }), h
}
const ny = (a, i) => i ? a === i ? !0 : ny(a, i.parentElement) : !1,
    hf = a => a.pointerType === "mouse" ? typeof a.button != "number" || a.button <= 0 : a.isPrimary !== !1,
    Q2 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);

function Z2(a) {
    return Q2.has(a.tagName) || a.tabIndex !== -1
}
const cr = new WeakSet;

function Jp(a) {
    return i => {
        i.key === "Enter" && a(i)
    }
}

function ic(a, i) {
    a.dispatchEvent(new PointerEvent("pointer" + i, {
        isPrimary: !0,
        bubbles: !0
    }))
}
const F2 = (a, i) => {
    const s = a.currentTarget;
    if (!s) return;
    const r = Jp(() => {
        if (cr.has(s)) return;
        ic(s, "down");
        const c = Jp(() => {
                ic(s, "up")
            }),
            h = () => ic(s, "cancel");
        s.addEventListener("keyup", c, i), s.addEventListener("blur", h, i)
    });
    s.addEventListener("keydown", r, i), s.addEventListener("blur", () => s.removeEventListener("keydown", r), i)
};

function $p(a) {
    return hf(a) && !ty()
}

function J2(a, i, s = {}) {
    const [r, c, h] = ey(a, s), f = d => {
        const p = d.currentTarget;
        if (!$p(d)) return;
        cr.add(p);
        const m = i(p, d),
            y = (N, O) => {
                window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", S), cr.has(p) && cr.delete(p), $p(N) && typeof m == "function" && m(N, {
                    success: O
                })
            },
            b = N => {
                y(N, p === window || p === document || s.useGlobalTarget || ny(p, N.target))
            },
            S = N => {
                y(N, !1)
            };
        window.addEventListener("pointerup", b, c), window.addEventListener("pointercancel", S, c)
    };
    return r.forEach(d => {
        (s.useGlobalTarget ? window : d).addEventListener("pointerdown", f, c), I0(d) && (d.addEventListener("focus", m => F2(m, c)), !Z2(d) && !d.hasAttribute("tabindex") && (d.tabIndex = 0))
    }), h
}

function ay(a) {
    return p0(a) && "ownerSVGElement" in a
}

function $2(a) {
    return ay(a) && a.tagName === "svg"
}
const ae = a => !!(a && a.getVelocity),
    W2 = [...F0, kt, Pn],
    I2 = a => W2.find(Z0(a)),
    df = E.createContext({
        transformPagePoint: a => a,
        isStatic: !1,
        reducedMotion: "never"
    });

function Wp(a, i) {
    if (typeof a == "function") return a(i);
    a != null && (a.current = i)
}

function tT(...a) {
    return i => {
        let s = !1;
        const r = a.map(c => {
            const h = Wp(c, i);
            return !s && typeof h == "function" && (s = !0), h
        });
        if (s) return () => {
            for (let c = 0; c < r.length; c++) {
                const h = r[c];
                typeof h == "function" ? h() : Wp(a[c], null)
            }
        }
    }
}

function eT(...a) {
    return E.useCallback(tT(...a), a)
}
class nT extends E.Component {
    getSnapshotBeforeUpdate(i) {
        const s = this.props.childRef.current;
        if (s && i.isPresent && !this.props.isPresent) {
            const r = s.offsetParent,
                c = I0(r) && r.offsetWidth || 0,
                h = this.props.sizeRef.current;
            h.height = s.offsetHeight || 0, h.width = s.offsetWidth || 0, h.top = s.offsetTop, h.left = s.offsetLeft, h.right = c - h.width - h.left
        }
        return null
    }
    componentDidUpdate() {}
    render() {
        return this.props.children
    }
}

function aT({
    children: a,
    isPresent: i,
    anchorX: s,
    root: r
}) {
    const c = E.useId(),
        h = E.useRef(null),
        f = E.useRef({
            width: 0,
            height: 0,
            top: 0,
            left: 0,
            right: 0
        }),
        {
            nonce: d
        } = E.useContext(df),
        p = eT(h, a?.ref);
    return E.useInsertionEffect(() => {
        const {
            width: m,
            height: y,
            top: b,
            left: S,
            right: N
        } = f.current;
        if (i || !h.current || !m || !y) return;
        const O = s === "left" ? `left: ${S}` : `right: ${N}`;
        h.current.dataset.motionPopId = c;
        const U = document.createElement("style");
        d && (U.nonce = d);
        const z = r ?? document.head;
        return z.appendChild(U), U.sheet && U.sheet.insertRule(`
          [data-motion-pop-id="${c}"] {
            position: absolute !important;
            width: ${m}px !important;
            height: ${y}px !important;
            ${O}px !important;
            top: ${b}px !important;
          }
        `), () => {
            z.contains(U) && z.removeChild(U)
        }
    }, [i]), v.jsx(nT, {
        isPresent: i,
        childRef: h,
        sizeRef: f,
        children: E.cloneElement(a, {
            ref: p
        })
    })
}
const iT = ({
    children: a,
    initial: i,
    isPresent: s,
    onExitComplete: r,
    custom: c,
    presenceAffectsLayout: h,
    mode: f,
    anchorX: d,
    root: p
}) => {
    const m = Yc(lT),
        y = E.useId();
    let b = !0,
        S = E.useMemo(() => (b = !1, {
            id: y,
            initial: i,
            isPresent: s,
            custom: c,
            onExitComplete: N => {
                m.set(N, !0);
                for (const O of m.values())
                    if (!O) return;
                r && r()
            },
            register: N => (m.set(N, !1), () => m.delete(N))
        }), [s, m, r]);
    return h && b && (S = {
        ...S
    }), E.useMemo(() => {
        m.forEach((N, O) => m.set(O, !1))
    }, [s]), E.useEffect(() => {
        !s && !m.size && r && r()
    }, [s]), f === "popLayout" && (a = v.jsx(aT, {
        isPresent: s,
        anchorX: d,
        root: p,
        children: a
    })), v.jsx(Mr.Provider, {
        value: S,
        children: a
    })
};

function lT() {
    return new Map
}

function iy(a = !0) {
    const i = E.useContext(Mr);
    if (i === null) return [!0, null];
    const {
        isPresent: s,
        onExitComplete: r,
        register: c
    } = i, h = E.useId();
    E.useEffect(() => {
        if (a) return c(h)
    }, [a]);
    const f = E.useCallback(() => a && r && r(h), [h, r, a]);
    return !s && r ? [!1, f] : [!0]
}
const lr = a => a.key || "";

function Ip(a) {
    const i = [];
    return E.Children.forEach(a, s => {
        E.isValidElement(s) && i.push(s)
    }), i
}
const sT = ({
        children: a,
        custom: i,
        initial: s = !0,
        onExitComplete: r,
        presenceAffectsLayout: c = !0,
        mode: h = "sync",
        propagate: f = !1,
        anchorX: d = "left",
        root: p
    }) => {
        const [m, y] = iy(f), b = E.useMemo(() => Ip(a), [a]), S = f && !m ? [] : b.map(lr), N = E.useRef(!0), O = E.useRef(b), U = Yc(() => new Map), [z, _] = E.useState(b), [B, q] = E.useState(b);
        d0(() => {
            N.current = !1, O.current = b;
            for (let $ = 0; $ < B.length; $++) {
                const W = lr(B[$]);
                S.includes(W) ? U.delete(W) : U.get(W) !== !0 && U.set(W, !1)
            }
        }, [B, S.length, S.join("-")]);
        const J = [];
        if (b !== z) {
            let $ = [...b];
            for (let W = 0; W < B.length; W++) {
                const Z = B[W],
                    st = lr(Z);
                S.includes(st) || ($.splice(W, 0, Z), J.push(Z))
            }
            return h === "wait" && J.length && ($ = J), q(Ip($)), _(b), null
        }
        const {
            forceRender: X
        } = E.useContext(kc);
        return v.jsx(v.Fragment, {
            children: B.map($ => {
                const W = lr($),
                    Z = f && !m ? !1 : b === B || S.includes(W),
                    st = () => {
                        if (U.has(W)) U.set(W, !0);
                        else return;
                        let yt = !0;
                        U.forEach(jt => {
                            jt || (yt = !1)
                        }), yt && (X?.(), q(O.current), f && y?.(), r && r())
                    };
                return v.jsx(iT, {
                    isPresent: Z,
                    initial: !N.current || s ? void 0 : !1,
                    custom: i,
                    presenceAffectsLayout: c,
                    mode: h,
                    root: p,
                    onExitComplete: Z ? void 0 : st,
                    anchorX: d,
                    children: $
                }, W)
            })
        })
    },
    ly = E.createContext({
        strict: !1
    }),
    tg = {
        animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"]
    },
    di = {};
for (const a in tg) di[a] = {
    isEnabled: i => tg[a].some(s => !!i[s])
};

function rT(a) {
    for (const i in a) di[i] = {
        ...di[i],
        ...a[i]
    }
}
const oT = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "ignoreStrict", "viewport"]);

function br(a) {
    return a.startsWith("while") || a.startsWith("drag") && a !== "draggable" || a.startsWith("layout") || a.startsWith("onTap") || a.startsWith("onPan") || a.startsWith("onLayout") || oT.has(a)
}
let sy = a => !br(a);

function uT(a) {
    typeof a == "function" && (sy = i => i.startsWith("on") ? !br(i) : a(i))
}
try {
    uT(require("@emotion/is-prop-valid").default)
} catch {}

function cT(a, i, s) {
    const r = {};
    for (const c in a) c === "values" && typeof a.values == "object" || (sy(c) || s === !0 && br(c) || !i && !br(c) || a.draggable && c.startsWith("onDrag")) && (r[c] = a[c]);
    return r
}
const wr = E.createContext({});

function Nr(a) {
    return a !== null && typeof a == "object" && typeof a.start == "function"
}

function Rl(a) {
    return typeof a == "string" || Array.isArray(a)
}
const mf = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
    pf = ["initial", ...mf];

function Cr(a) {
    return Nr(a.animate) || pf.some(i => Rl(a[i]))
}

function ry(a) {
    return !!(Cr(a) || a.variants)
}

function fT(a, i) {
    if (Cr(a)) {
        const {
            initial: s,
            animate: r
        } = a;
        return {
            initial: s === !1 || Rl(s) ? s : void 0,
            animate: Rl(r) ? r : void 0
        }
    }
    return a.inherit !== !1 ? i : {}
}

function hT(a) {
    const {
        initial: i,
        animate: s
    } = fT(a, E.useContext(wr));
    return E.useMemo(() => ({
        initial: i,
        animate: s
    }), [eg(i), eg(s)])
}

function eg(a) {
    return Array.isArray(a) ? a.join(" ") : a
}
const Ol = {};

function dT(a) {
    for (const i in a) Ol[i] = a[i], Wc(i) && (Ol[i].isCSSVariable = !0)
}

function oy(a, {
    layout: i,
    layoutId: s
}) {
    return vi.has(a) || a.startsWith("origin") || (i || s !== void 0) && (!!Ol[a] || a === "opacity")
}
const mT = {
        x: "translateX",
        y: "translateY",
        z: "translateZ",
        transformPerspective: "perspective"
    },
    pT = yi.length;

function gT(a, i, s) {
    let r = "",
        c = !0;
    for (let h = 0; h < pT; h++) {
        const f = yi[h],
            d = a[f];
        if (d === void 0) continue;
        let p = !0;
        if (typeof d == "number" ? p = d === (f.startsWith("scale") ? 1 : 0) : p = parseFloat(d) === 0, !p || s) {
            const m = W0(d, cf[f]);
            if (!p) {
                c = !1;
                const y = mT[f] || f;
                r += `${y}(${m}) `
            }
            s && (i[f] = m)
        }
    }
    return r = r.trim(), s ? r = s(i, c ? "" : r) : c && (r = "none"), r
}

function gf(a, i, s) {
    const {
        style: r,
        vars: c,
        transformOrigin: h
    } = a;
    let f = !1,
        d = !1;
    for (const p in i) {
        const m = i[p];
        if (vi.has(p)) {
            f = !0;
            continue
        } else if (Wc(p)) {
            c[p] = m;
            continue
        } else {
            const y = W0(m, cf[p]);
            p.startsWith("origin") ? (d = !0, h[p] = y) : r[p] = y
        }
    }
    if (i.transform || (f || s ? r.transform = gT(i, a.transform, s) : r.transform && (r.transform = "none")), d) {
        const {
            originX: p = "50%",
            originY: m = "50%",
            originZ: y = 0
        } = h;
        r.transformOrigin = `${p} ${m} ${y}`
    }
}
const yf = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});

function uy(a, i, s) {
    for (const r in i) !ae(i[r]) && !oy(r, s) && (a[r] = i[r])
}

function yT({
    transformTemplate: a
}, i) {
    return E.useMemo(() => {
        const s = yf();
        return gf(s, i, a), Object.assign({}, s.vars, s.style)
    }, [i])
}

function vT(a, i) {
    const s = a.style || {},
        r = {};
    return uy(r, s, a), Object.assign(r, yT(a, i)), r
}

function xT(a, i) {
    const s = {},
        r = vT(a, i);
    return a.drag && a.dragListener !== !1 && (s.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = a.drag === !0 ? "none" : `pan-${a.drag==="x"?"y":"x"}`), a.tabIndex === void 0 && (a.onTap || a.onTapStart || a.whileTap) && (s.tabIndex = 0), s.style = r, s
}
const bT = {
        offset: "stroke-dashoffset",
        array: "stroke-dasharray"
    },
    ST = {
        offset: "strokeDashoffset",
        array: "strokeDasharray"
    };

function TT(a, i, s = 1, r = 0, c = !0) {
    a.pathLength = 1;
    const h = c ? bT : ST;
    a[h.offset] = it.transform(-r);
    const f = it.transform(i),
        d = it.transform(s);
    a[h.array] = `${f} ${d}`
}

function cy(a, {
    attrX: i,
    attrY: s,
    attrScale: r,
    pathLength: c,
    pathSpacing: h = 1,
    pathOffset: f = 0,
    ...d
}, p, m, y) {
    if (gf(a, d, m), p) {
        a.style.viewBox && (a.attrs.viewBox = a.style.viewBox);
        return
    }
    a.attrs = a.style, a.style = {};
    const {
        attrs: b,
        style: S
    } = a;
    b.transform && (S.transform = b.transform, delete b.transform), (S.transform || b.transformOrigin) && (S.transformOrigin = b.transformOrigin ?? "50% 50%", delete b.transformOrigin), S.transform && (S.transformBox = y?.transformBox ?? "fill-box", delete b.transformBox), i !== void 0 && (b.x = i), s !== void 0 && (b.y = s), r !== void 0 && (b.scale = r), c !== void 0 && TT(b, c, h, f, !1)
}
const fy = () => ({
        ...yf(),
        attrs: {}
    }),
    hy = a => typeof a == "string" && a.toLowerCase() === "svg";

function AT(a, i, s, r) {
    const c = E.useMemo(() => {
        const h = fy();
        return cy(h, i, hy(r), a.transformTemplate, a.style), {
            ...h.attrs,
            style: {
                ...h.style
            }
        }
    }, [i]);
    if (a.style) {
        const h = {};
        uy(h, a.style, a), c.style = {
            ...h,
            ...c.style
        }
    }
    return c
}
const ET = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

function vf(a) {
    return typeof a != "string" || a.includes("-") ? !1 : !!(ET.indexOf(a) > -1 || /[A-Z]/u.test(a))
}

function MT(a, i, s, {
    latestValues: r
}, c, h = !1) {
    const d = (vf(a) ? AT : xT)(i, r, c, a),
        p = cT(i, typeof a == "string", h),
        m = a !== E.Fragment ? {
            ...p,
            ...d,
            ref: s
        } : {},
        {
            children: y
        } = i,
        b = E.useMemo(() => ae(y) ? y.get() : y, [y]);
    return E.createElement(a, {
        ...m,
        children: b
    })
}

function ng(a) {
    const i = [{}, {}];
    return a?.values.forEach((s, r) => {
        i[0][r] = s.get(), i[1][r] = s.getVelocity()
    }), i
}

function xf(a, i, s, r) {
    if (typeof i == "function") {
        const [c, h] = ng(r);
        i = i(s !== void 0 ? s : a.custom, c, h)
    }
    if (typeof i == "string" && (i = a.variants && a.variants[i]), typeof i == "function") {
        const [c, h] = ng(r);
        i = i(s !== void 0 ? s : a.custom, c, h)
    }
    return i
}

function fr(a) {
    return ae(a) ? a.get() : a
}

function wT({
    scrapeMotionValuesFromProps: a,
    createRenderState: i
}, s, r, c) {
    return {
        latestValues: NT(s, r, c, a),
        renderState: i()
    }
}

function NT(a, i, s, r) {
    const c = {},
        h = r(a, {});
    for (const S in h) c[S] = fr(h[S]);
    let {
        initial: f,
        animate: d
    } = a;
    const p = Cr(a),
        m = ry(a);
    i && m && !p && a.inherit !== !1 && (f === void 0 && (f = i.initial), d === void 0 && (d = i.animate));
    let y = s ? s.initial === !1 : !1;
    y = y || f === !1;
    const b = y ? d : f;
    if (b && typeof b != "boolean" && !Nr(b)) {
        const S = Array.isArray(b) ? b : [b];
        for (let N = 0; N < S.length; N++) {
            const O = xf(a, S[N]);
            if (O) {
                const {
                    transitionEnd: U,
                    transition: z,
                    ..._
                } = O;
                for (const B in _) {
                    let q = _[B];
                    if (Array.isArray(q)) {
                        const J = y ? q.length - 1 : 0;
                        q = q[J]
                    }
                    q !== null && (c[B] = q)
                }
                for (const B in U) c[B] = U[B]
            }
        }
    }
    return c
}
const dy = a => (i, s) => {
    const r = E.useContext(wr),
        c = E.useContext(Mr),
        h = () => wT(a, i, r, c);
    return s ? h() : Yc(h)
};

function bf(a, i, s) {
    const {
        style: r
    } = a, c = {};
    for (const h in r)(ae(r[h]) || i.style && ae(i.style[h]) || oy(h, a) || s?.getValue(h)?.liveStyle !== void 0) && (c[h] = r[h]);
    return c
}
const CT = dy({
    scrapeMotionValuesFromProps: bf,
    createRenderState: yf
});

function my(a, i, s) {
    const r = bf(a, i, s);
    for (const c in a)
        if (ae(a[c]) || ae(i[c])) {
            const h = yi.indexOf(c) !== -1 ? "attr" + c.charAt(0).toUpperCase() + c.substring(1) : c;
            r[h] = a[c]
        } return r
}
const DT = dy({
        scrapeMotionValuesFromProps: my,
        createRenderState: fy
    }),
    jT = Symbol.for("motionComponentSymbol");

function ri(a) {
    return a && typeof a == "object" && Object.prototype.hasOwnProperty.call(a, "current")
}

function RT(a, i, s) {
    return E.useCallback(r => {
        r && a.onMount && a.onMount(r), i && (r ? i.mount(r) : i.unmount()), s && (typeof s == "function" ? s(r) : ri(s) && (s.current = r))
    }, [i])
}
const Sf = a => a.replace(/([a-z])([A-Z])/gu, "$1-$2").toLowerCase(),
    OT = "framerAppearId",
    py = "data-" + Sf(OT),
    gy = E.createContext({});

function VT(a, i, s, r, c) {
    const {
        visualElement: h
    } = E.useContext(wr), f = E.useContext(ly), d = E.useContext(Mr), p = E.useContext(df).reducedMotion, m = E.useRef(null);
    r = r || f.renderer, !m.current && r && (m.current = r(a, {
        visualState: i,
        parent: h,
        props: s,
        presenceContext: d,
        blockInitialAnimation: d ? d.initial === !1 : !1,
        reducedMotionConfig: p
    }));
    const y = m.current,
        b = E.useContext(gy);
    y && !y.projection && c && (y.type === "html" || y.type === "svg") && zT(m.current, s, c, b);
    const S = E.useRef(!1);
    E.useInsertionEffect(() => {
        y && S.current && y.update(s, d)
    });
    const N = s[py],
        O = E.useRef(!!N && !window.MotionHandoffIsComplete?.(N) && window.MotionHasOptimisedAnimation?.(N));
    return d0(() => {
        y && (S.current = !0, window.MotionIsMounted = !0, y.updateFeatures(), y.scheduleRenderMicrotask(), O.current && y.animationState && y.animationState.animateChanges())
    }), E.useEffect(() => {
        y && (!O.current && y.animationState && y.animationState.animateChanges(), O.current && (queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete?.(N)
        }), O.current = !1), y.enteringChildren = void 0)
    }), y
}

function zT(a, i, s, r) {
    const {
        layoutId: c,
        layout: h,
        drag: f,
        dragConstraints: d,
        layoutScroll: p,
        layoutRoot: m,
        layoutCrossfade: y
    } = i;
    a.projection = new s(a.latestValues, i["data-framer-portal-id"] ? void 0 : yy(a.parent)), a.projection.setOptions({
        layoutId: c,
        layout: h,
        alwaysMeasureLayout: !!f || d && ri(d),
        visualElement: a,
        animationType: typeof h == "string" ? h : "both",
        initialPromotionConfig: r,
        crossfade: y,
        layoutScroll: p,
        layoutRoot: m
    })
}

function yy(a) {
    if (a) return a.options.allowProjection !== !1 ? a.projection : yy(a.parent)
}

function lc(a, {
    forwardMotionProps: i = !1
} = {}, s, r) {
    s && rT(s);
    const c = vf(a) ? DT : CT;

    function h(d, p) {
        let m;
        const y = {
                ...E.useContext(df),
                ...d,
                layoutId: LT(d)
            },
            {
                isStatic: b
            } = y,
            S = hT(d),
            N = c(d, b);
        if (!b && Xc) {
            _T();
            const O = UT(y);
            m = O.MeasureLayout, S.visualElement = VT(a, N, y, r, O.ProjectionNode)
        }
        return v.jsxs(wr.Provider, {
            value: S,
            children: [m && S.visualElement ? v.jsx(m, {
                visualElement: S.visualElement,
                ...y
            }) : null, MT(a, d, RT(N, S.visualElement, p), N, b, i)]
        })
    }
    h.displayName = `motion.${typeof a=="string"?a:`create(${a.displayName??a.name??""})`}`;
    const f = E.forwardRef(h);
    return f[jT] = a, f
}

function LT({
    layoutId: a
}) {
    const i = E.useContext(kc).id;
    return i && a !== void 0 ? i + "-" + a : a
}

function _T(a, i) {
    E.useContext(ly).strict
}

function UT(a) {
    const {
        drag: i,
        layout: s
    } = di;
    if (!i && !s) return {};
    const r = {
        ...i,
        ...s
    };
    return {
        MeasureLayout: i?.isEnabled(a) || s?.isEnabled(a) ? r.MeasureLayout : void 0,
        ProjectionNode: r.ProjectionNode
    }
}

function BT(a, i) {
    if (typeof Proxy > "u") return lc;
    const s = new Map,
        r = (h, f) => lc(h, f, a, i),
        c = (h, f) => r(h, f);
    return new Proxy(c, {
        get: (h, f) => f === "create" ? r : (s.has(f) || s.set(f, lc(f, void 0, a, i)), s.get(f))
    })
}

function vy({
    top: a,
    left: i,
    right: s,
    bottom: r
}) {
    return {
        x: {
            min: i,
            max: s
        },
        y: {
            min: a,
            max: r
        }
    }
}

function HT({
    x: a,
    y: i
}) {
    return {
        top: i.min,
        right: a.max,
        bottom: i.max,
        left: a.min
    }
}

function GT(a, i) {
    if (!i) return a;
    const s = i({
            x: a.left,
            y: a.top
        }),
        r = i({
            x: a.right,
            y: a.bottom
        });
    return {
        top: s.y,
        left: s.x,
        bottom: r.y,
        right: r.x
    }
}

function sc(a) {
    return a === void 0 || a === 1
}

function Cc({
    scale: a,
    scaleX: i,
    scaleY: s
}) {
    return !sc(a) || !sc(i) || !sc(s)
}

function da(a) {
    return Cc(a) || xy(a) || a.z || a.rotate || a.rotateX || a.rotateY || a.skewX || a.skewY
}

function xy(a) {
    return ag(a.x) || ag(a.y)
}

function ag(a) {
    return a && a !== "0%"
}

function Sr(a, i, s) {
    const r = a - s,
        c = i * r;
    return s + c
}

function ig(a, i, s, r, c) {
    return c !== void 0 && (a = Sr(a, c, r)), Sr(a, s, r) + i
}

function Dc(a, i = 0, s = 1, r, c) {
    a.min = ig(a.min, i, s, r, c), a.max = ig(a.max, i, s, r, c)
}

function by(a, {
    x: i,
    y: s
}) {
    Dc(a.x, i.translate, i.scale, i.originPoint), Dc(a.y, s.translate, s.scale, s.originPoint)
}
const lg = .999999999999,
    sg = 1.0000000000001;

function qT(a, i, s, r = !1) {
    const c = s.length;
    if (!c) return;
    i.x = i.y = 1;
    let h, f;
    for (let d = 0; d < c; d++) {
        h = s[d], f = h.projectionDelta;
        const {
            visualElement: p
        } = h.options;
        p && p.props.style && p.props.style.display === "contents" || (r && h.options.layoutScroll && h.scroll && h !== h.root && ui(a, {
            x: -h.scroll.offset.x,
            y: -h.scroll.offset.y
        }), f && (i.x *= f.x.scale, i.y *= f.y.scale, by(a, f)), r && da(h.latestValues) && ui(a, h.latestValues))
    }
    i.x < sg && i.x > lg && (i.x = 1), i.y < sg && i.y > lg && (i.y = 1)
}

function oi(a, i) {
    a.min = a.min + i, a.max = a.max + i
}

function rg(a, i, s, r, c = .5) {
    const h = Ot(a.min, a.max, c);
    Dc(a, i, s, h, r)
}

function ui(a, i) {
    rg(a.x, i.x, i.scaleX, i.scale, i.originX), rg(a.y, i.y, i.scaleY, i.scale, i.originY)
}

function Sy(a, i) {
    return vy(GT(a.getBoundingClientRect(), i))
}

function kT(a, i, s) {
    const r = Sy(a, s),
        {
            scroll: c
        } = i;
    return c && (oi(r.x, c.offset.x), oi(r.y, c.offset.y)), r
}
const og = () => ({
        translate: 0,
        scale: 1,
        origin: 0,
        originPoint: 0
    }),
    ci = () => ({
        x: og(),
        y: og()
    }),
    ug = () => ({
        min: 0,
        max: 0
    }),
    Ht = () => ({
        x: ug(),
        y: ug()
    }),
    jc = {
        current: null
    },
    Ty = {
        current: !1
    };

function YT() {
    if (Ty.current = !0, !!Xc)
        if (window.matchMedia) {
            const a = window.matchMedia("(prefers-reduced-motion)"),
                i = () => jc.current = a.matches;
            a.addEventListener("change", i), i()
        } else jc.current = !1
}
const XT = new WeakMap;

function KT(a, i, s) {
    for (const r in i) {
        const c = i[r],
            h = s[r];
        if (ae(c)) a.addValue(r, c);
        else if (ae(h)) a.addValue(r, hi(c, {
            owner: a
        }));
        else if (h !== c)
            if (a.hasValue(r)) {
                const f = a.getValue(r);
                f.liveStyle === !0 ? f.jump(c) : f.hasAnimated || f.set(c)
            } else {
                const f = a.getStaticValue(r);
                a.addValue(r, hi(f !== void 0 ? f : c, {
                    owner: a
                }))
            }
    }
    for (const r in s) i[r] === void 0 && a.removeValue(r);
    return i
}
const cg = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
class PT {
    scrapeMotionValuesFromProps(i, s, r) {
        return {}
    }
    constructor({
        parent: i,
        props: s,
        presenceContext: r,
        reducedMotionConfig: c,
        blockInitialAnimation: h,
        visualState: f
    }, d = {}) {
        this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.values = new Map, this.KeyframeResolver = of, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
            this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }, this.renderScheduledAt = 0, this.scheduleRender = () => {
            const S = fe.now();
            this.renderScheduledAt < S && (this.renderScheduledAt = S, Dt.render(this.render, !1, !0))
        };
        const {
            latestValues: p,
            renderState: m
        } = f;
        this.latestValues = p, this.baseTarget = {
            ...p
        }, this.initialValues = s.initial ? {
            ...p
        } : {}, this.renderState = m, this.parent = i, this.props = s, this.presenceContext = r, this.depth = i ? i.depth + 1 : 0, this.reducedMotionConfig = c, this.options = d, this.blockInitialAnimation = !!h, this.isControllingVariants = Cr(s), this.isVariantNode = ry(s), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(i && i.current);
        const {
            willChange: y,
            ...b
        } = this.scrapeMotionValuesFromProps(s, {}, this);
        for (const S in b) {
            const N = b[S];
            p[S] !== void 0 && ae(N) && N.set(p[S])
        }
    }
    mount(i) {
        this.current = i, XT.set(i, this), this.projection && !this.projection.instance && this.projection.mount(i), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((s, r) => this.bindToMotionValue(r, s)), Ty.current || YT(), this.shouldReduceMotion = this.reducedMotionConfig === "never" ? !1 : this.reducedMotionConfig === "always" ? !0 : jc.current, this.parent?.addChild(this), this.update(this.props, this.presenceContext)
    }
    unmount() {
        this.projection && this.projection.unmount(), Kn(this.notifyUpdate), Kn(this.render), this.valueSubscriptions.forEach(i => i()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent?.removeChild(this);
        for (const i in this.events) this.events[i].clear();
        for (const i in this.features) {
            const s = this.features[i];
            s && (s.unmount(), s.isMounted = !1)
        }
        this.current = null
    }
    addChild(i) {
        this.children.add(i), this.enteringChildren ?? (this.enteringChildren = new Set), this.enteringChildren.add(i)
    }
    removeChild(i) {
        this.children.delete(i), this.enteringChildren && this.enteringChildren.delete(i)
    }
    bindToMotionValue(i, s) {
        this.valueSubscriptions.has(i) && this.valueSubscriptions.get(i)();
        const r = vi.has(i);
        r && this.onBindTransform && this.onBindTransform();
        const c = s.on("change", f => {
            this.latestValues[i] = f, this.props.onUpdate && Dt.preRender(this.notifyUpdate), r && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender()
        });
        let h;
        window.MotionCheckAppearSync && (h = window.MotionCheckAppearSync(this, i, s)), this.valueSubscriptions.set(i, () => {
            c(), h && h(), s.owner && s.stop()
        })
    }
    sortNodePosition(i) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== i.type ? 0 : this.sortInstanceNodePosition(this.current, i.current)
    }
    updateFeatures() {
        let i = "animation";
        for (i in di) {
            const s = di[i];
            if (!s) continue;
            const {
                isEnabled: r,
                Feature: c
            } = s;
            if (!this.features[i] && c && r(this.props) && (this.features[i] = new c(this)), this.features[i]) {
                const h = this.features[i];
                h.isMounted ? h.update() : (h.mount(), h.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : Ht()
    }
    getStaticValue(i) {
        return this.latestValues[i]
    }
    setStaticValue(i, s) {
        this.latestValues[i] = s
    }
    update(i, s) {
        (i.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = i, this.prevPresenceContext = this.presenceContext, this.presenceContext = s;
        for (let r = 0; r < cg.length; r++) {
            const c = cg[r];
            this.propEventSubscriptions[c] && (this.propEventSubscriptions[c](), delete this.propEventSubscriptions[c]);
            const h = "on" + c,
                f = i[h];
            f && (this.propEventSubscriptions[c] = this.on(c, f))
        }
        this.prevMotionValues = KT(this, this.scrapeMotionValuesFromProps(i, this.prevProps, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(i) {
        return this.props.variants ? this.props.variants[i] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(i) {
        const s = this.getClosestVariantNode();
        if (s) return s.variantChildren && s.variantChildren.add(i), () => s.variantChildren.delete(i)
    }
    addValue(i, s) {
        const r = this.values.get(i);
        s !== r && (r && this.removeValue(i), this.bindToMotionValue(i, s), this.values.set(i, s), this.latestValues[i] = s.get())
    }
    removeValue(i) {
        this.values.delete(i);
        const s = this.valueSubscriptions.get(i);
        s && (s(), this.valueSubscriptions.delete(i)), delete this.latestValues[i], this.removeValueFromRenderState(i, this.renderState)
    }
    hasValue(i) {
        return this.values.has(i)
    }
    getValue(i, s) {
        if (this.props.values && this.props.values[i]) return this.props.values[i];
        let r = this.values.get(i);
        return r === void 0 && s !== void 0 && (r = hi(s === null ? void 0 : s, {
            owner: this
        }), this.addValue(i, r)), r
    }
    readValue(i, s) {
        let r = this.latestValues[i] !== void 0 || !this.current ? this.latestValues[i] : this.getBaseTargetFromProps(this.props, i) ?? this.readValueFromInstance(this.current, i, this.options);
        return r != null && (typeof r == "string" && (m0(r) || g0(r)) ? r = parseFloat(r) : !I2(r) && Pn.test(s) && (r = $0(i, s)), this.setBaseTarget(i, ae(r) ? r.get() : r)), ae(r) ? r.get() : r
    }
    setBaseTarget(i, s) {
        this.baseTarget[i] = s
    }
    getBaseTarget(i) {
        const {
            initial: s
        } = this.props;
        let r;
        if (typeof s == "string" || typeof s == "object") {
            const h = xf(this.props, s, this.presenceContext?.custom);
            h && (r = h[i])
        }
        if (s && r !== void 0) return r;
        const c = this.getBaseTargetFromProps(this.props, i);
        return c !== void 0 && !ae(c) ? c : this.initialValues[i] !== void 0 && r === void 0 ? void 0 : this.baseTarget[i]
    }
    on(i, s) {
        return this.events[i] || (this.events[i] = new Fc), this.events[i].add(s)
    }
    notify(i, ...s) {
        this.events[i] && this.events[i].notify(...s)
    }
    scheduleRenderMicrotask() {
        ff.render(this.render)
    }
}
class Ay extends PT {
    constructor() {
        super(...arguments), this.KeyframeResolver = q2
    }
    sortInstanceNodePosition(i, s) {
        return i.compareDocumentPosition(s) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(i, s) {
        return i.style ? i.style[s] : void 0
    }
    removeValueFromRenderState(i, {
        vars: s,
        style: r
    }) {
        delete s[i], delete r[i]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(), delete this.childSubscription);
        const {
            children: i
        } = this.props;
        ae(i) && (this.childSubscription = i.on("change", s => {
            this.current && (this.current.textContent = `${s}`)
        }))
    }
}

function Ey(a, {
    style: i,
    vars: s
}, r, c) {
    const h = a.style;
    let f;
    for (f in i) h[f] = i[f];
    c?.applyProjectionStyles(h, r);
    for (f in s) h.setProperty(f, s[f])
}

function QT(a) {
    return window.getComputedStyle(a)
}
class ZT extends Ay {
    constructor() {
        super(...arguments), this.type = "html", this.renderInstance = Ey
    }
    readValueFromInstance(i, s) {
        if (vi.has(s)) return this.projection?.isProjecting ? Sc(s) : s2(i, s);
        {
            const r = QT(i),
                c = (Wc(s) ? r.getPropertyValue(s) : r[s]) || 0;
            return typeof c == "string" ? c.trim() : c
        }
    }
    measureInstanceViewportBox(i, {
        transformPagePoint: s
    }) {
        return Sy(i, s)
    }
    build(i, s, r) {
        gf(i, s, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(i, s, r) {
        return bf(i, s, r)
    }
}
const My = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]);

function FT(a, i, s, r) {
    Ey(a, i, void 0, r);
    for (const c in i.attrs) a.setAttribute(My.has(c) ? c : Sf(c), i.attrs[c])
}
class JT extends Ay {
    constructor() {
        super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = Ht
    }
    getBaseTargetFromProps(i, s) {
        return i[s]
    }
    readValueFromInstance(i, s) {
        if (vi.has(s)) {
            const r = J0(s);
            return r && r.default || 0
        }
        return s = My.has(s) ? s : Sf(s), i.getAttribute(s)
    }
    scrapeMotionValuesFromProps(i, s, r) {
        return my(i, s, r)
    }
    build(i, s, r) {
        cy(i, s, this.isSVGTag, r.transformTemplate, r.style)
    }
    renderInstance(i, s, r, c) {
        FT(i, s, r, c)
    }
    mount(i) {
        this.isSVGTag = hy(i.tagName), super.mount(i)
    }
}
const $T = (a, i) => vf(a) ? new JT(i) : new ZT(i, {
    allowProjection: a !== E.Fragment
});

function fi(a, i, s) {
    const r = a.getProps();
    return xf(r, i, s !== void 0 ? s : r.custom, a)
}
const Rc = a => Array.isArray(a);

function WT(a, i, s) {
    a.hasValue(i) ? a.getValue(i).set(s) : a.addValue(i, hi(s))
}

function IT(a) {
    return Rc(a) ? a[a.length - 1] || 0 : a
}

function tA(a, i) {
    const s = fi(a, i);
    let {
        transitionEnd: r = {},
        transition: c = {},
        ...h
    } = s || {};
    h = {
        ...h,
        ...r
    };
    for (const f in h) {
        const d = IT(h[f]);
        WT(a, f, d)
    }
}

function eA(a) {
    return !!(ae(a) && a.add)
}

function Oc(a, i) {
    const s = a.getValue("willChange");
    if (eA(s)) return s.add(i);
    if (!s && gn.WillChange) {
        const r = new gn.WillChange("auto");
        a.addValue("willChange", r), r.add(i)
    }
}

function wy(a) {
    return a.props[py]
}
const nA = a => a !== null;

function aA(a, {
    repeat: i,
    repeatType: s = "loop"
}, r) {
    const c = a.filter(nA),
        h = i && s !== "loop" && i % 2 === 1 ? 0 : c.length - 1;
    return c[h]
}
const iA = {
        type: "spring",
        stiffness: 500,
        damping: 25,
        restSpeed: 10
    },
    lA = a => ({
        type: "spring",
        stiffness: 550,
        damping: a === 0 ? 2 * Math.sqrt(550) : 30,
        restSpeed: 10
    }),
    sA = {
        type: "keyframes",
        duration: .8
    },
    rA = {
        type: "keyframes",
        ease: [.25, .1, .35, 1],
        duration: .3
    },
    oA = (a, {
        keyframes: i
    }) => i.length > 2 ? sA : vi.has(a) ? a.startsWith("scale") ? lA(i[1]) : iA : rA;

function uA({
    when: a,
    delay: i,
    delayChildren: s,
    staggerChildren: r,
    staggerDirection: c,
    repeat: h,
    repeatType: f,
    repeatDelay: d,
    from: p,
    elapsed: m,
    ...y
}) {
    return !!Object.keys(y).length
}
const Tf = (a, i, s, r = {}, c, h) => f => {
    const d = uf(r, a) || {},
        p = d.delay || r.delay || 0;
    let {
        elapsed: m = 0
    } = r;
    m = m - Qe(p);
    const y = {
        keyframes: Array.isArray(s) ? s : [null, s],
        ease: "easeOut",
        velocity: i.getVelocity(),
        ...d,
        delay: -m,
        onUpdate: S => {
            i.set(S), d.onUpdate && d.onUpdate(S)
        },
        onComplete: () => {
            f(), d.onComplete && d.onComplete()
        },
        name: a,
        motionValue: i,
        element: h ? void 0 : c
    };
    uA(d) || Object.assign(y, oA(a, y)), y.duration && (y.duration = Qe(y.duration)), y.repeatDelay && (y.repeatDelay = Qe(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
    let b = !1;
    if ((y.type === !1 || y.duration === 0 && !y.repeatDelay) && (wc(y), y.delay === 0 && (b = !0)), (gn.instantAnimations || gn.skipAnimations) && (b = !0, wc(y), y.delay = 0), y.allowFlatten = !d.type && !d.ease, b && !h && i.get() !== void 0) {
        const S = aA(y.keyframes, d);
        if (S !== void 0) {
            Dt.update(() => {
                y.onUpdate(S), y.onComplete()
            });
            return
        }
    }
    return d.isSync ? new rf(y) : new D2(y)
};

function cA({
    protectedKeys: a,
    needsAnimating: i
}, s) {
    const r = a.hasOwnProperty(s) && i[s] !== !0;
    return i[s] = !1, r
}

function Ny(a, i, {
    delay: s = 0,
    transitionOverride: r,
    type: c
} = {}) {
    let {
        transition: h = a.getDefaultTransition(),
        transitionEnd: f,
        ...d
    } = i;
    r && (h = r);
    const p = [],
        m = c && a.animationState && a.animationState.getState()[c];
    for (const y in d) {
        const b = a.getValue(y, a.latestValues[y] ?? null),
            S = d[y];
        if (S === void 0 || m && cA(m, y)) continue;
        const N = {
                delay: s,
                ...uf(h || {}, y)
            },
            O = b.get();
        if (O !== void 0 && !b.isAnimating && !Array.isArray(S) && S === O && !N.velocity) continue;
        let U = !1;
        if (window.MotionHandoffAnimation) {
            const _ = wy(a);
            if (_) {
                const B = window.MotionHandoffAnimation(_, y, Dt);
                B !== null && (N.startTime = B, U = !0)
            }
        }
        Oc(a, y), b.start(Tf(y, b, S, a.shouldReduceMotion && Q0.has(y) ? {
            type: !1
        } : N, a, U));
        const z = b.animation;
        z && p.push(z)
    }
    return f && Promise.all(p).then(() => {
        Dt.update(() => {
            f && tA(a, f)
        })
    }), p
}

function Cy(a, i, s, r = 0, c = 1) {
    const h = Array.from(a).sort((m, y) => m.sortNodePosition(y)).indexOf(i),
        f = a.size,
        d = (f - 1) * r;
    return typeof s == "function" ? s(h, f) : c === 1 ? h * r : d - h * r
}

function Vc(a, i, s = {}) {
    const r = fi(a, i, s.type === "exit" ? a.presenceContext?.custom : void 0);
    let {
        transition: c = a.getDefaultTransition() || {}
    } = r || {};
    s.transitionOverride && (c = s.transitionOverride);
    const h = r ? () => Promise.all(Ny(a, r, s)) : () => Promise.resolve(),
        f = a.variantChildren && a.variantChildren.size ? (p = 0) => {
            const {
                delayChildren: m = 0,
                staggerChildren: y,
                staggerDirection: b
            } = c;
            return fA(a, i, p, m, y, b, s)
        } : () => Promise.resolve(),
        {
            when: d
        } = c;
    if (d) {
        const [p, m] = d === "beforeChildren" ? [h, f] : [f, h];
        return p().then(() => m())
    } else return Promise.all([h(), f(s.delay)])
}

function fA(a, i, s = 0, r = 0, c = 0, h = 1, f) {
    const d = [];
    for (const p of a.variantChildren) p.notify("AnimationStart", i), d.push(Vc(p, i, {
        ...f,
        delay: s + (typeof r == "function" ? 0 : r) + Cy(a.variantChildren, p, r, c, h)
    }).then(() => p.notify("AnimationComplete", i)));
    return Promise.all(d)
}

function hA(a, i, s = {}) {
    a.notify("AnimationStart", i);
    let r;
    if (Array.isArray(i)) {
        const c = i.map(h => Vc(a, h, s));
        r = Promise.all(c)
    } else if (typeof i == "string") r = Vc(a, i, s);
    else {
        const c = typeof i == "function" ? fi(a, i, s.custom) : i;
        r = Promise.all(Ny(a, c, s))
    }
    return r.then(() => {
        a.notify("AnimationComplete", i)
    })
}

function Dy(a, i) {
    if (!Array.isArray(i)) return !1;
    const s = i.length;
    if (s !== a.length) return !1;
    for (let r = 0; r < s; r++)
        if (i[r] !== a[r]) return !1;
    return !0
}
const dA = pf.length;

function jy(a) {
    if (!a) return;
    if (!a.isControllingVariants) {
        const s = a.parent ? jy(a.parent) || {} : {};
        return a.props.initial !== void 0 && (s.initial = a.props.initial), s
    }
    const i = {};
    for (let s = 0; s < dA; s++) {
        const r = pf[s],
            c = a.props[r];
        (Rl(c) || c === !1) && (i[r] = c)
    }
    return i
}
const mA = [...mf].reverse(),
    pA = mf.length;

function gA(a) {
    return i => Promise.all(i.map(({
        animation: s,
        options: r
    }) => hA(a, s, r)))
}

function yA(a) {
    let i = gA(a),
        s = fg(),
        r = !0;
    const c = p => (m, y) => {
        const b = fi(a, y, p === "exit" ? a.presenceContext?.custom : void 0);
        if (b) {
            const {
                transition: S,
                transitionEnd: N,
                ...O
            } = b;
            m = {
                ...m,
                ...O,
                ...N
            }
        }
        return m
    };

    function h(p) {
        i = p(a)
    }

    function f(p) {
        const {
            props: m
        } = a, y = jy(a.parent) || {}, b = [], S = new Set;
        let N = {},
            O = 1 / 0;
        for (let z = 0; z < pA; z++) {
            const _ = mA[z],
                B = s[_],
                q = m[_] !== void 0 ? m[_] : y[_],
                J = Rl(q),
                X = _ === p ? B.isActive : null;
            X === !1 && (O = z);
            let $ = q === y[_] && q !== m[_] && J;
            if ($ && r && a.manuallyAnimateOnMount && ($ = !1), B.protectedKeys = {
                    ...N
                }, !B.isActive && X === null || !q && !B.prevProp || Nr(q) || typeof q == "boolean") continue;
            const W = vA(B.prevProp, q);
            let Z = W || _ === p && B.isActive && !$ && J || z > O && J,
                st = !1;
            const yt = Array.isArray(q) ? q : [q];
            let jt = yt.reduce(c(_), {});
            X === !1 && (jt = {});
            const {
                prevResolvedValues: Vt = {}
            } = B, _e = {
                ...Vt,
                ...jt
            }, Te = Y => {
                Z = !0, S.has(Y) && (st = !0, S.delete(Y)), B.needsAnimating[Y] = !0;
                const P = a.getValue(Y);
                P && (P.liveStyle = !1)
            };
            for (const Y in _e) {
                const P = jt[Y],
                    ft = Vt[Y];
                if (N.hasOwnProperty(Y)) continue;
                let A = !1;
                Rc(P) && Rc(ft) ? A = !Dy(P, ft) : A = P !== ft, A ? P != null ? Te(Y) : S.add(Y) : P !== void 0 && S.has(Y) ? Te(Y) : B.protectedKeys[Y] = !0
            }
            B.prevProp = q, B.prevResolvedValues = jt, B.isActive && (N = {
                ...N,
                ...jt
            }), r && a.blockInitialAnimation && (Z = !1);
            const rt = $ && W;
            Z && (!rt || st) && b.push(...yt.map(Y => {
                const P = {
                    type: _
                };
                if (typeof Y == "string" && r && !rt && a.manuallyAnimateOnMount && a.parent) {
                    const {
                        parent: ft
                    } = a, A = fi(ft, Y);
                    if (ft.enteringChildren && A) {
                        const {
                            delayChildren: k
                        } = A.transition || {};
                        P.delay = Cy(ft.enteringChildren, a, k)
                    }
                }
                return {
                    animation: Y,
                    options: P
                }
            }))
        }
        if (S.size) {
            const z = {};
            if (typeof m.initial != "boolean") {
                const _ = fi(a, Array.isArray(m.initial) ? m.initial[0] : m.initial);
                _ && _.transition && (z.transition = _.transition)
            }
            S.forEach(_ => {
                const B = a.getBaseTarget(_),
                    q = a.getValue(_);
                q && (q.liveStyle = !0), z[_] = B ?? null
            }), b.push({
                animation: z
            })
        }
        let U = !!b.length;
        return r && (m.initial === !1 || m.initial === m.animate) && !a.manuallyAnimateOnMount && (U = !1), r = !1, U ? i(b) : Promise.resolve()
    }

    function d(p, m) {
        if (s[p].isActive === m) return Promise.resolve();
        a.variantChildren?.forEach(b => b.animationState?.setActive(p, m)), s[p].isActive = m;
        const y = f(p);
        for (const b in s) s[b].protectedKeys = {};
        return y
    }
    return {
        animateChanges: f,
        setActive: d,
        setAnimateFunction: h,
        getState: () => s,
        reset: () => {
            s = fg()
        }
    }
}

function vA(a, i) {
    return typeof i == "string" ? i !== a : Array.isArray(i) ? !Dy(i, a) : !1
}

function ha(a = !1) {
    return {
        isActive: a,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}

function fg() {
    return {
        animate: ha(!0),
        whileInView: ha(),
        whileHover: ha(),
        whileTap: ha(),
        whileDrag: ha(),
        whileFocus: ha(),
        exit: ha()
    }
}
class Qn {
    constructor(i) {
        this.isMounted = !1, this.node = i
    }
    update() {}
}
class xA extends Qn {
    constructor(i) {
        super(i), i.animationState || (i.animationState = yA(i))
    }
    updateAnimationControlsSubscription() {
        const {
            animate: i
        } = this.node.getProps();
        Nr(i) && (this.unmountControls = i.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {
            animate: i
        } = this.node.getProps(), {
            animate: s
        } = this.node.prevProps || {};
        i !== s && this.updateAnimationControlsSubscription()
    }
    unmount() {
        this.node.animationState.reset(), this.unmountControls?.()
    }
}
let bA = 0;
class SA extends Qn {
    constructor() {
        super(...arguments), this.id = bA++
    }
    update() {
        if (!this.node.presenceContext) return;
        const {
            isPresent: i,
            onExitComplete: s
        } = this.node.presenceContext, {
            isPresent: r
        } = this.node.prevPresenceContext || {};
        if (!this.node.animationState || i === r) return;
        const c = this.node.animationState.setActive("exit", !i);
        s && !i && c.then(() => {
            s(this.id)
        })
    }
    mount() {
        const {
            register: i,
            onExitComplete: s
        } = this.node.presenceContext || {};
        s && s(this.id), i && (this.unmount = i(this.id))
    }
    unmount() {}
}
const TA = {
    animation: {
        Feature: xA
    },
    exit: {
        Feature: SA
    }
};

function Vl(a, i, s, r = {
    passive: !0
}) {
    return a.addEventListener(i, s, r), () => a.removeEventListener(i, s)
}

function Gl(a) {
    return {
        point: {
            x: a.pageX,
            y: a.pageY
        }
    }
}
const AA = a => i => hf(i) && a(i, Gl(i));

function El(a, i, s, r) {
    return Vl(a, i, AA(s), r)
}
const Ry = 1e-4,
    EA = 1 - Ry,
    MA = 1 + Ry,
    Oy = .01,
    wA = 0 - Oy,
    NA = 0 + Oy;

function le(a) {
    return a.max - a.min
}

function CA(a, i, s) {
    return Math.abs(a - i) <= s
}

function hg(a, i, s, r = .5) {
    a.origin = r, a.originPoint = Ot(i.min, i.max, a.origin), a.scale = le(s) / le(i), a.translate = Ot(s.min, s.max, a.origin) - a.originPoint, (a.scale >= EA && a.scale <= MA || isNaN(a.scale)) && (a.scale = 1), (a.translate >= wA && a.translate <= NA || isNaN(a.translate)) && (a.translate = 0)
}

function Ml(a, i, s, r) {
    hg(a.x, i.x, s.x, r ? r.originX : void 0), hg(a.y, i.y, s.y, r ? r.originY : void 0)
}

function dg(a, i, s) {
    a.min = s.min + i.min, a.max = a.min + le(i)
}

function DA(a, i, s) {
    dg(a.x, i.x, s.x), dg(a.y, i.y, s.y)
}

function mg(a, i, s) {
    a.min = i.min - s.min, a.max = a.min + le(i)
}

function wl(a, i, s) {
    mg(a.x, i.x, s.x), mg(a.y, i.y, s.y)
}

function Ve(a) {
    return [a("x"), a("y")]
}
const Vy = ({
        current: a
    }) => a ? a.ownerDocument.defaultView : null,
    pg = (a, i) => Math.abs(a - i);

function jA(a, i) {
    const s = pg(a.x, i.x),
        r = pg(a.y, i.y);
    return Math.sqrt(s ** 2 + r ** 2)
}
class zy {
    constructor(i, s, {
        transformPagePoint: r,
        contextWindow: c = window,
        dragSnapToOrigin: h = !1,
        distanceThreshold: f = 3
    } = {}) {
        if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.updatePoint = () => {
                if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                const S = oc(this.lastMoveEventInfo, this.history),
                    N = this.startEvent !== null,
                    O = jA(S.offset, {
                        x: 0,
                        y: 0
                    }) >= this.distanceThreshold;
                if (!N && !O) return;
                const {
                    point: U
                } = S, {
                    timestamp: z
                } = It;
                this.history.push({
                    ...U,
                    timestamp: z
                });
                const {
                    onStart: _,
                    onMove: B
                } = this.handlers;
                N || (_ && _(this.lastMoveEvent, S), this.startEvent = this.lastMoveEvent), B && B(this.lastMoveEvent, S)
            }, this.handlePointerMove = (S, N) => {
                this.lastMoveEvent = S, this.lastMoveEventInfo = rc(N, this.transformPagePoint), Dt.update(this.updatePoint, !0)
            }, this.handlePointerUp = (S, N) => {
                this.end();
                const {
                    onEnd: O,
                    onSessionEnd: U,
                    resumeAnimation: z
                } = this.handlers;
                if (this.dragSnapToOrigin && z && z(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                const _ = oc(S.type === "pointercancel" ? this.lastMoveEventInfo : rc(N, this.transformPagePoint), this.history);
                this.startEvent && O && O(S, _), U && U(S, _)
            }, !hf(i)) return;
        this.dragSnapToOrigin = h, this.handlers = s, this.transformPagePoint = r, this.distanceThreshold = f, this.contextWindow = c || window;
        const d = Gl(i),
            p = rc(d, this.transformPagePoint),
            {
                point: m
            } = p,
            {
                timestamp: y
            } = It;
        this.history = [{
            ...m,
            timestamp: y
        }];
        const {
            onSessionStart: b
        } = s;
        b && b(i, oc(p, this.history)), this.removeListeners = Ul(El(this.contextWindow, "pointermove", this.handlePointerMove), El(this.contextWindow, "pointerup", this.handlePointerUp), El(this.contextWindow, "pointercancel", this.handlePointerUp))
    }
    updateHandlers(i) {
        this.handlers = i
    }
    end() {
        this.removeListeners && this.removeListeners(), Kn(this.updatePoint)
    }
}

function rc(a, i) {
    return i ? {
        point: i(a.point)
    } : a
}

function gg(a, i) {
    return {
        x: a.x - i.x,
        y: a.y - i.y
    }
}

function oc({
    point: a
}, i) {
    return {
        point: a,
        delta: gg(a, Ly(i)),
        offset: gg(a, RA(i)),
        velocity: OA(i, .1)
    }
}

function RA(a) {
    return a[0]
}

function Ly(a) {
    return a[a.length - 1]
}

function OA(a, i) {
    if (a.length < 2) return {
        x: 0,
        y: 0
    };
    let s = a.length - 1,
        r = null;
    const c = Ly(a);
    for (; s >= 0 && (r = a[s], !(c.timestamp - r.timestamp > Qe(i)));) s--;
    if (!r) return {
        x: 0,
        y: 0
    };
    const h = ze(c.timestamp - r.timestamp);
    if (h === 0) return {
        x: 0,
        y: 0
    };
    const f = {
        x: (c.x - r.x) / h,
        y: (c.y - r.y) / h
    };
    return f.x === 1 / 0 && (f.x = 0), f.y === 1 / 0 && (f.y = 0), f
}

function VA(a, {
    min: i,
    max: s
}, r) {
    return i !== void 0 && a < i ? a = r ? Ot(i, a, r.min) : Math.max(a, i) : s !== void 0 && a > s && (a = r ? Ot(s, a, r.max) : Math.min(a, s)), a
}

function yg(a, i, s) {
    return {
        min: i !== void 0 ? a.min + i : void 0,
        max: s !== void 0 ? a.max + s - (a.max - a.min) : void 0
    }
}

function zA(a, {
    top: i,
    left: s,
    bottom: r,
    right: c
}) {
    return {
        x: yg(a.x, s, c),
        y: yg(a.y, i, r)
    }
}

function vg(a, i) {
    let s = i.min - a.min,
        r = i.max - a.max;
    return i.max - i.min < a.max - a.min && ([s, r] = [r, s]), {
        min: s,
        max: r
    }
}

function LA(a, i) {
    return {
        x: vg(a.x, i.x),
        y: vg(a.y, i.y)
    }
}

function _A(a, i) {
    let s = .5;
    const r = le(a),
        c = le(i);
    return c > r ? s = Cl(i.min, i.max - r, a.min) : r > c && (s = Cl(a.min, a.max - c, i.min)), pn(0, 1, s)
}

function UA(a, i) {
    const s = {};
    return i.min !== void 0 && (s.min = i.min - a.min), i.max !== void 0 && (s.max = i.max - a.min), s
}
const zc = .35;

function BA(a = zc) {
    return a === !1 ? a = 0 : a === !0 && (a = zc), {
        x: xg(a, "left", "right"),
        y: xg(a, "top", "bottom")
    }
}

function xg(a, i, s) {
    return {
        min: bg(a, i),
        max: bg(a, s)
    }
}

function bg(a, i) {
    return typeof a == "number" ? a : a[i] || 0
}
const HA = new WeakMap;
class GA {
    constructor(i) {
        this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
            x: 0,
            y: 0
        }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = Ht(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = i
    }
    start(i, {
        snapToCursor: s = !1,
        distanceThreshold: r
    } = {}) {
        const {
            presenceContext: c
        } = this.visualElement;
        if (c && c.isPresent === !1) return;
        const h = b => {
                const {
                    dragSnapToOrigin: S
                } = this.getProps();
                S ? this.pauseAnimation() : this.stopAnimation(), s && this.snapToCursor(Gl(b).point)
            },
            f = (b, S) => {
                const {
                    drag: N,
                    dragPropagation: O,
                    onDragStart: U
                } = this.getProps();
                if (N && !O && (this.openDragLock && this.openDragLock(), this.openDragLock = K2(N), !this.openDragLock)) return;
                this.latestPointerEvent = b, this.latestPanInfo = S, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), Ve(_ => {
                    let B = this.getAxisMotionValue(_).get() || 0;
                    if (Ze.test(B)) {
                        const {
                            projection: q
                        } = this.visualElement;
                        if (q && q.layout) {
                            const J = q.layout.layoutBox[_];
                            J && (B = le(J) * (parseFloat(B) / 100))
                        }
                    }
                    this.originPoint[_] = B
                }), U && Dt.postRender(() => U(b, S)), Oc(this.visualElement, "transform");
                const {
                    animationState: z
                } = this.visualElement;
                z && z.setActive("whileDrag", !0)
            },
            d = (b, S) => {
                this.latestPointerEvent = b, this.latestPanInfo = S;
                const {
                    dragPropagation: N,
                    dragDirectionLock: O,
                    onDirectionLock: U,
                    onDrag: z
                } = this.getProps();
                if (!N && !this.openDragLock) return;
                const {
                    offset: _
                } = S;
                if (O && this.currentDirection === null) {
                    this.currentDirection = qA(_), this.currentDirection !== null && U && U(this.currentDirection);
                    return
                }
                this.updateAxis("x", S.point, _), this.updateAxis("y", S.point, _), this.visualElement.render(), z && z(b, S)
            },
            p = (b, S) => {
                this.latestPointerEvent = b, this.latestPanInfo = S, this.stop(b, S), this.latestPointerEvent = null, this.latestPanInfo = null
            },
            m = () => Ve(b => this.getAnimationState(b) === "paused" && this.getAxisMotionValue(b).animation?.play()),
            {
                dragSnapToOrigin: y
            } = this.getProps();
        this.panSession = new zy(i, {
            onSessionStart: h,
            onStart: f,
            onMove: d,
            onSessionEnd: p,
            resumeAnimation: m
        }, {
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: y,
            distanceThreshold: r,
            contextWindow: Vy(this.visualElement)
        })
    }
    stop(i, s) {
        const r = i || this.latestPointerEvent,
            c = s || this.latestPanInfo,
            h = this.isDragging;
        if (this.cancel(), !h || !c || !r) return;
        const {
            velocity: f
        } = c;
        this.startAnimation(f);
        const {
            onDragEnd: d
        } = this.getProps();
        d && Dt.postRender(() => d(r, c))
    }
    cancel() {
        this.isDragging = !1;
        const {
            projection: i,
            animationState: s
        } = this.visualElement;
        i && (i.isAnimationBlocked = !1), this.panSession && this.panSession.end(), this.panSession = void 0;
        const {
            dragPropagation: r
        } = this.getProps();
        !r && this.openDragLock && (this.openDragLock(), this.openDragLock = null), s && s.setActive("whileDrag", !1)
    }
    updateAxis(i, s, r) {
        const {
            drag: c
        } = this.getProps();
        if (!r || !sr(i, c, this.currentDirection)) return;
        const h = this.getAxisMotionValue(i);
        let f = this.originPoint[i] + r[i];
        this.constraints && this.constraints[i] && (f = VA(f, this.constraints[i], this.elastic[i])), h.set(f)
    }
    resolveConstraints() {
        const {
            dragConstraints: i,
            dragElastic: s
        } = this.getProps(), r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection?.layout, c = this.constraints;
        i && ri(i) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : i && r ? this.constraints = zA(r.layoutBox, i) : this.constraints = !1, this.elastic = BA(s), c !== this.constraints && r && this.constraints && !this.hasMutatedConstraints && Ve(h => {
            this.constraints !== !1 && this.getAxisMotionValue(h) && (this.constraints[h] = UA(r.layoutBox[h], this.constraints[h]))
        })
    }
    resolveRefConstraints() {
        const {
            dragConstraints: i,
            onMeasureDragConstraints: s
        } = this.getProps();
        if (!i || !ri(i)) return !1;
        const r = i.current,
            {
                projection: c
            } = this.visualElement;
        if (!c || !c.layout) return !1;
        const h = kT(r, c.root, this.visualElement.getTransformPagePoint());
        let f = LA(c.layout.layoutBox, h);
        if (s) {
            const d = s(HT(f));
            this.hasMutatedConstraints = !!d, d && (f = vy(d))
        }
        return f
    }
    startAnimation(i) {
        const {
            drag: s,
            dragMomentum: r,
            dragElastic: c,
            dragTransition: h,
            dragSnapToOrigin: f,
            onDragTransitionEnd: d
        } = this.getProps(), p = this.constraints || {}, m = Ve(y => {
            if (!sr(y, s, this.currentDirection)) return;
            let b = p && p[y] || {};
            f && (b = {
                min: 0,
                max: 0
            });
            const S = c ? 200 : 1e6,
                N = c ? 40 : 1e7,
                O = {
                    type: "inertia",
                    velocity: r ? i[y] : 0,
                    bounceStiffness: S,
                    bounceDamping: N,
                    timeConstant: 750,
                    restDelta: 1,
                    restSpeed: 10,
                    ...h,
                    ...b
                };
            return this.startAxisValueAnimation(y, O)
        });
        return Promise.all(m).then(d)
    }
    startAxisValueAnimation(i, s) {
        const r = this.getAxisMotionValue(i);
        return Oc(this.visualElement, i), r.start(Tf(i, r, 0, s, this.visualElement, !1))
    }
    stopAnimation() {
        Ve(i => this.getAxisMotionValue(i).stop())
    }
    pauseAnimation() {
        Ve(i => this.getAxisMotionValue(i).animation?.pause())
    }
    getAnimationState(i) {
        return this.getAxisMotionValue(i).animation?.state
    }
    getAxisMotionValue(i) {
        const s = `_drag${i.toUpperCase()}`,
            r = this.visualElement.getProps(),
            c = r[s];
        return c || this.visualElement.getValue(i, (r.initial ? r.initial[i] : void 0) || 0)
    }
    snapToCursor(i) {
        Ve(s => {
            const {
                drag: r
            } = this.getProps();
            if (!sr(s, r, this.currentDirection)) return;
            const {
                projection: c
            } = this.visualElement, h = this.getAxisMotionValue(s);
            if (c && c.layout) {
                const {
                    min: f,
                    max: d
                } = c.layout.layoutBox[s];
                h.set(i[s] - Ot(f, d, .5))
            }
        })
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current) return;
        const {
            drag: i,
            dragConstraints: s
        } = this.getProps(), {
            projection: r
        } = this.visualElement;
        if (!ri(s) || !r || !this.constraints) return;
        this.stopAnimation();
        const c = {
            x: 0,
            y: 0
        };
        Ve(f => {
            const d = this.getAxisMotionValue(f);
            if (d && this.constraints !== !1) {
                const p = d.get();
                c[f] = _A({
                    min: p,
                    max: p
                }, this.constraints[f])
            }
        });
        const {
            transformTemplate: h
        } = this.visualElement.getProps();
        this.visualElement.current.style.transform = h ? h({}, "") : "none", r.root && r.root.updateScroll(), r.updateLayout(), this.resolveConstraints(), Ve(f => {
            if (!sr(f, i, null)) return;
            const d = this.getAxisMotionValue(f),
                {
                    min: p,
                    max: m
                } = this.constraints[f];
            d.set(Ot(p, m, c[f]))
        })
    }
    addListeners() {
        if (!this.visualElement.current) return;
        HA.set(this.visualElement, this);
        const i = this.visualElement.current,
            s = El(i, "pointerdown", p => {
                const {
                    drag: m,
                    dragListener: y = !0
                } = this.getProps();
                m && y && this.start(p)
            }),
            r = () => {
                const {
                    dragConstraints: p
                } = this.getProps();
                ri(p) && p.current && (this.constraints = this.resolveRefConstraints())
            },
            {
                projection: c
            } = this.visualElement,
            h = c.addEventListener("measure", r);
        c && !c.layout && (c.root && c.root.updateScroll(), c.updateLayout()), Dt.read(r);
        const f = Vl(window, "resize", () => this.scalePositionWithinConstraints()),
            d = c.addEventListener("didUpdate", (({
                delta: p,
                hasLayoutChanged: m
            }) => {
                this.isDragging && m && (Ve(y => {
                    const b = this.getAxisMotionValue(y);
                    b && (this.originPoint[y] += p[y].translate, b.set(b.get() + p[y].translate))
                }), this.visualElement.render())
            }));
        return () => {
            f(), s(), h(), d && d()
        }
    }
    getProps() {
        const i = this.visualElement.getProps(),
            {
                drag: s = !1,
                dragDirectionLock: r = !1,
                dragPropagation: c = !1,
                dragConstraints: h = !1,
                dragElastic: f = zc,
                dragMomentum: d = !0
            } = i;
        return {
            ...i,
            drag: s,
            dragDirectionLock: r,
            dragPropagation: c,
            dragConstraints: h,
            dragElastic: f,
            dragMomentum: d
        }
    }
}

function sr(a, i, s) {
    return (i === !0 || i === a) && (s === null || s === a)
}

function qA(a, i = 10) {
    let s = null;
    return Math.abs(a.y) > i ? s = "y" : Math.abs(a.x) > i && (s = "x"), s
}
class kA extends Qn {
    constructor(i) {
        super(i), this.removeGroupControls = Le, this.removeListeners = Le, this.controls = new GA(i)
    }
    mount() {
        const {
            dragControls: i
        } = this.node.getProps();
        i && (this.removeGroupControls = i.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Le
    }
    unmount() {
        this.removeGroupControls(), this.removeListeners()
    }
}
const Sg = a => (i, s) => {
    a && Dt.postRender(() => a(i, s))
};
class YA extends Qn {
    constructor() {
        super(...arguments), this.removePointerDownListener = Le
    }
    onPointerDown(i) {
        this.session = new zy(i, this.createPanHandlers(), {
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: Vy(this.node)
        })
    }
    createPanHandlers() {
        const {
            onPanSessionStart: i,
            onPanStart: s,
            onPan: r,
            onPanEnd: c
        } = this.node.getProps();
        return {
            onSessionStart: Sg(i),
            onStart: Sg(s),
            onMove: r,
            onEnd: (h, f) => {
                delete this.session, c && Dt.postRender(() => c(h, f))
            }
        }
    }
    mount() {
        this.removePointerDownListener = El(this.node.current, "pointerdown", i => this.onPointerDown(i))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(), this.session && this.session.end()
    }
}
const hr = {
    hasAnimatedSinceResize: !0,
    hasEverUpdated: !1
};

function Tg(a, i) {
    return i.max === i.min ? 0 : a / (i.max - i.min) * 100
}
const bl = {
        correct: (a, i) => {
            if (!i.target) return a;
            if (typeof a == "string")
                if (it.test(a)) a = parseFloat(a);
                else return a;
            const s = Tg(a, i.target.x),
                r = Tg(a, i.target.y);
            return `${s}% ${r}%`
        }
    },
    XA = {
        correct: (a, {
            treeScale: i,
            projectionDelta: s
        }) => {
            const r = a,
                c = Pn.parse(a);
            if (c.length > 5) return r;
            const h = Pn.createTransformer(a),
                f = typeof c[0] != "number" ? 1 : 0,
                d = s.x.scale * i.x,
                p = s.y.scale * i.y;
            c[0 + f] /= d, c[1 + f] /= p;
            const m = Ot(d, p, .5);
            return typeof c[2 + f] == "number" && (c[2 + f] /= m), typeof c[3 + f] == "number" && (c[3 + f] /= m), h(c)
        }
    };
let uc = !1;
class KA extends E.Component {
    componentDidMount() {
        const {
            visualElement: i,
            layoutGroup: s,
            switchLayoutGroup: r,
            layoutId: c
        } = this.props, {
            projection: h
        } = i;
        dT(PA), h && (s.group && s.group.add(h), r && r.register && c && r.register(h), uc && h.root.didUpdate(), h.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }), h.setOptions({
            ...h.options,
            onExitComplete: () => this.safeToRemove()
        })), hr.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(i) {
        const {
            layoutDependency: s,
            visualElement: r,
            drag: c,
            isPresent: h
        } = this.props, {
            projection: f
        } = r;
        return f && (f.isPresent = h, uc = !0, c || i.layoutDependency !== s || s === void 0 || i.isPresent !== h ? f.willUpdate() : this.safeToRemove(), i.isPresent !== h && (h ? f.promote() : f.relegate() || Dt.postRender(() => {
            const d = f.getStack();
            (!d || !d.members.length) && this.safeToRemove()
        }))), null
    }
    componentDidUpdate() {
        const {
            projection: i
        } = this.props.visualElement;
        i && (i.root.didUpdate(), ff.postRender(() => {
            !i.currentAnimation && i.isLead() && this.safeToRemove()
        }))
    }
    componentWillUnmount() {
        const {
            visualElement: i,
            layoutGroup: s,
            switchLayoutGroup: r
        } = this.props, {
            projection: c
        } = i;
        uc = !0, c && (c.scheduleCheckAfterUnmount(), s && s.group && s.group.remove(c), r && r.deregister && r.deregister(c))
    }
    safeToRemove() {
        const {
            safeToRemove: i
        } = this.props;
        i && i()
    }
    render() {
        return null
    }
}

function _y(a) {
    const [i, s] = iy(), r = E.useContext(kc);
    return v.jsx(KA, {
        ...a,
        layoutGroup: r,
        switchLayoutGroup: E.useContext(gy),
        isPresent: i,
        safeToRemove: s
    })
}
const PA = {
    borderRadius: {
        ...bl,
        applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
    },
    borderTopLeftRadius: bl,
    borderTopRightRadius: bl,
    borderBottomLeftRadius: bl,
    borderBottomRightRadius: bl,
    boxShadow: XA
};

function QA(a, i, s) {
    const r = ae(a) ? a : hi(a);
    return r.start(Tf("", r, i, s)), r.animation
}
const ZA = (a, i) => a.depth - i.depth;
class FA {
    constructor() {
        this.children = [], this.isDirty = !1
    }
    add(i) {
        Kc(this.children, i), this.isDirty = !0
    }
    remove(i) {
        Pc(this.children, i), this.isDirty = !0
    }
    forEach(i) {
        this.isDirty && this.children.sort(ZA), this.isDirty = !1, this.children.forEach(i)
    }
}

function JA(a, i) {
    const s = fe.now(),
        r = ({
            timestamp: c
        }) => {
            const h = c - s;
            h >= i && (Kn(r), a(h - i))
        };
    return Dt.setup(r, !0), () => Kn(r)
}
const Uy = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
    $A = Uy.length,
    Ag = a => typeof a == "string" ? parseFloat(a) : a,
    Eg = a => typeof a == "number" || it.test(a);

function WA(a, i, s, r, c, h) {
    c ? (a.opacity = Ot(0, s.opacity ?? 1, IA(r)), a.opacityExit = Ot(i.opacity ?? 1, 0, tE(r))) : h && (a.opacity = Ot(i.opacity ?? 1, s.opacity ?? 1, r));
    for (let f = 0; f < $A; f++) {
        const d = `border${Uy[f]}Radius`;
        let p = Mg(i, d),
            m = Mg(s, d);
        if (p === void 0 && m === void 0) continue;
        p || (p = 0), m || (m = 0), p === 0 || m === 0 || Eg(p) === Eg(m) ? (a[d] = Math.max(Ot(Ag(p), Ag(m), r), 0), (Ze.test(m) || Ze.test(p)) && (a[d] += "%")) : a[d] = m
    }(i.rotate || s.rotate) && (a.rotate = Ot(i.rotate || 0, s.rotate || 0, r))
}

function Mg(a, i) {
    return a[i] !== void 0 ? a[i] : a.borderRadius
}
const IA = By(0, .5, E0),
    tE = By(.5, .95, Le);

function By(a, i, s) {
    return r => r < a ? 0 : r > i ? 1 : s(Cl(a, i, r))
}

function wg(a, i) {
    a.min = i.min, a.max = i.max
}

function Oe(a, i) {
    wg(a.x, i.x), wg(a.y, i.y)
}

function Ng(a, i) {
    a.translate = i.translate, a.scale = i.scale, a.originPoint = i.originPoint, a.origin = i.origin
}

function Cg(a, i, s, r, c) {
    return a -= i, a = Sr(a, 1 / s, r), c !== void 0 && (a = Sr(a, 1 / c, r)), a
}

function eE(a, i = 0, s = 1, r = .5, c, h = a, f = a) {
    if (Ze.test(i) && (i = parseFloat(i), i = Ot(f.min, f.max, i / 100) - f.min), typeof i != "number") return;
    let d = Ot(h.min, h.max, r);
    a === h && (d -= i), a.min = Cg(a.min, i, s, d, c), a.max = Cg(a.max, i, s, d, c)
}

function Dg(a, i, [s, r, c], h, f) {
    eE(a, i[s], i[r], i[c], i.scale, h, f)
}
const nE = ["x", "scaleX", "originX"],
    aE = ["y", "scaleY", "originY"];

function jg(a, i, s, r) {
    Dg(a.x, i, nE, s ? s.x : void 0, r ? r.x : void 0), Dg(a.y, i, aE, s ? s.y : void 0, r ? r.y : void 0)
}

function Rg(a) {
    return a.translate === 0 && a.scale === 1
}

function Hy(a) {
    return Rg(a.x) && Rg(a.y)
}

function Og(a, i) {
    return a.min === i.min && a.max === i.max
}

function iE(a, i) {
    return Og(a.x, i.x) && Og(a.y, i.y)
}

function Vg(a, i) {
    return Math.round(a.min) === Math.round(i.min) && Math.round(a.max) === Math.round(i.max)
}

function Gy(a, i) {
    return Vg(a.x, i.x) && Vg(a.y, i.y)
}

function zg(a) {
    return le(a.x) / le(a.y)
}

function Lg(a, i) {
    return a.translate === i.translate && a.scale === i.scale && a.originPoint === i.originPoint
}
class lE {
    constructor() {
        this.members = []
    }
    add(i) {
        Kc(this.members, i), i.scheduleRender()
    }
    remove(i) {
        if (Pc(this.members, i), i === this.prevLead && (this.prevLead = void 0), i === this.lead) {
            const s = this.members[this.members.length - 1];
            s && this.promote(s)
        }
    }
    relegate(i) {
        const s = this.members.findIndex(c => i === c);
        if (s === 0) return !1;
        let r;
        for (let c = s; c >= 0; c--) {
            const h = this.members[c];
            if (h.isPresent !== !1) {
                r = h;
                break
            }
        }
        return r ? (this.promote(r), !0) : !1
    }
    promote(i, s) {
        const r = this.lead;
        if (i !== r && (this.prevLead = r, this.lead = i, i.show(), r)) {
            r.instance && r.scheduleRender(), i.scheduleRender(), i.resumeFrom = r, s && (i.resumeFrom.preserveOpacity = !0), r.snapshot && (i.snapshot = r.snapshot, i.snapshot.latestValues = r.animationValues || r.latestValues), i.root && i.root.isUpdating && (i.isLayoutDirty = !0);
            const {
                crossfade: c
            } = i.options;
            c === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(i => {
            const {
                options: s,
                resumingFrom: r
            } = i;
            s.onExitComplete && s.onExitComplete(), r && r.options.onExitComplete && r.options.onExitComplete()
        })
    }
    scheduleRender() {
        this.members.forEach(i => {
            i.instance && i.scheduleRender(!1)
        })
    }
    removeLeadSnapshot() {
        this.lead && this.lead.snapshot && (this.lead.snapshot = void 0)
    }
}

function sE(a, i, s) {
    let r = "";
    const c = a.x.translate / i.x,
        h = a.y.translate / i.y,
        f = s?.z || 0;
    if ((c || h || f) && (r = `translate3d(${c}px, ${h}px, ${f}px) `), (i.x !== 1 || i.y !== 1) && (r += `scale(${1/i.x}, ${1/i.y}) `), s) {
        const {
            transformPerspective: m,
            rotate: y,
            rotateX: b,
            rotateY: S,
            skewX: N,
            skewY: O
        } = s;
        m && (r = `perspective(${m}px) ${r}`), y && (r += `rotate(${y}deg) `), b && (r += `rotateX(${b}deg) `), S && (r += `rotateY(${S}deg) `), N && (r += `skewX(${N}deg) `), O && (r += `skewY(${O}deg) `)
    }
    const d = a.x.scale * i.x,
        p = a.y.scale * i.y;
    return (d !== 1 || p !== 1) && (r += `scale(${d}, ${p})`), r || "none"
}
const cc = ["", "X", "Y", "Z"],
    rE = 1e3;
let oE = 0;

function fc(a, i, s, r) {
    const {
        latestValues: c
    } = i;
    c[a] && (s[a] = c[a], i.setStaticValue(a, 0), r && (r[a] = 0))
}

function qy(a) {
    if (a.hasCheckedOptimisedAppear = !0, a.root === a) return;
    const {
        visualElement: i
    } = a.options;
    if (!i) return;
    const s = wy(i);
    if (window.MotionHasOptimisedAnimation(s, "transform")) {
        const {
            layout: c,
            layoutId: h
        } = a.options;
        window.MotionCancelOptimisedAnimation(s, "transform", Dt, !(c || h))
    }
    const {
        parent: r
    } = a;
    r && !r.hasCheckedOptimisedAppear && qy(r)
}

function ky({
    attachResizeListener: a,
    defaultParent: i,
    measureScroll: s,
    checkIsScrollRoot: r,
    resetTransform: c
}) {
    return class {
        constructor(f = {}, d = i?.()) {
            this.id = oE++, this.animationId = 0, this.animationCommitId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
                x: 1,
                y: 1
            }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
            }, this.updateProjection = () => {
                this.projectionUpdateScheduled = !1, this.nodes.forEach(fE), this.nodes.forEach(pE), this.nodes.forEach(gE), this.nodes.forEach(hE)
            }, this.resolvedRelativeTargetAt = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = f, this.root = d ? d.root || d : this, this.path = d ? [...d.path, d] : [], this.parent = d, this.depth = d ? d.depth + 1 : 0;
            for (let p = 0; p < this.path.length; p++) this.path[p].shouldResetTransform = !0;
            this.root === this && (this.nodes = new FA)
        }
        addEventListener(f, d) {
            return this.eventHandlers.has(f) || this.eventHandlers.set(f, new Fc), this.eventHandlers.get(f).add(d)
        }
        notifyListeners(f, ...d) {
            const p = this.eventHandlers.get(f);
            p && p.notify(...d)
        }
        hasListeners(f) {
            return this.eventHandlers.has(f)
        }
        mount(f) {
            if (this.instance) return;
            this.isSVG = ay(f) && !$2(f), this.instance = f;
            const {
                layoutId: d,
                layout: p,
                visualElement: m
            } = this.options;
            if (m && !m.current && m.mount(f), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (p || d) && (this.isLayoutDirty = !0), a) {
                let y, b = 0;
                const S = () => this.root.updateBlockedByResize = !1;
                Dt.read(() => {
                    b = window.innerWidth
                }), a(f, () => {
                    const N = window.innerWidth;
                    N !== b && (b = N, this.root.updateBlockedByResize = !0, y && y(), y = JA(S, 250), hr.hasAnimatedSinceResize && (hr.hasAnimatedSinceResize = !1, this.nodes.forEach(Bg)))
                })
            }
            d && this.root.registerSharedNode(d, this), this.options.animate !== !1 && m && (d || p) && this.addEventListener("didUpdate", ({
                delta: y,
                hasLayoutChanged: b,
                hasRelativeLayoutChanged: S,
                layout: N
            }) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0, this.relativeTarget = void 0;
                    return
                }
                const O = this.options.transition || m.getDefaultTransition() || SE,
                    {
                        onLayoutAnimationStart: U,
                        onLayoutAnimationComplete: z
                    } = m.getProps(),
                    _ = !this.targetLayout || !Gy(this.targetLayout, N),
                    B = !b && S;
                if (this.options.layoutRoot || this.resumeFrom || B || b && (_ || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
                    const q = {
                        ...uf(O, "layout"),
                        onPlay: U,
                        onComplete: z
                    };
                    (m.shouldReduceMotion || this.options.layoutRoot) && (q.delay = 0, q.type = !1), this.startAnimation(q), this.setAnimationOrigin(y, B)
                } else b || Bg(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = N
            })
        }
        unmount() {
            this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
            const f = this.getStack();
            f && f.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Kn(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(yE), this.animationId++)
        }
        getTransformTemplate() {
            const {
                visualElement: f
            } = this.options;
            return f && f.getProps().transformTemplate
        }
        willUpdate(f = !0) {
            if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && qy(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
            this.isLayoutDirty = !0;
            for (let y = 0; y < this.path.length; y++) {
                const b = this.path[y];
                b.shouldResetTransform = !0, b.updateScroll("snapshot"), b.options.layoutRoot && b.willUpdate(!1)
            }
            const {
                layoutId: d,
                layout: p
            } = this.options;
            if (d === void 0 && !p) return;
            const m = this.getTransformTemplate();
            this.prevTransformTemplateValue = m ? m(this.latestValues, "") : void 0, this.updateSnapshot(), f && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(_g);
                return
            }
            if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(Ug);
                return
            }
            this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(mE), this.nodes.forEach(uE), this.nodes.forEach(cE)) : this.nodes.forEach(Ug), this.clearAllSnapshots();
            const d = fe.now();
            It.delta = pn(0, 1e3 / 60, d - It.timestamp), It.timestamp = d, It.isProcessing = !0, Iu.update.process(It), Iu.preRender.process(It), Iu.render.process(It), It.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0, ff.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(dE), this.sharedNodes.forEach(vE)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Dt.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            Dt.postRender(() => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            })
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !le(this.snapshot.measuredBox.x) && !le(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let p = 0; p < this.path.length; p++) this.path[p].updateScroll();
            const f = this.layout;
            this.layout = this.measure(!1), this.layoutCorrected = Ht(), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
            const {
                visualElement: d
            } = this.options;
            d && d.notify("LayoutMeasure", this.layout.layoutBox, f ? f.layoutBox : void 0)
        }
        updateScroll(f = "measure") {
            let d = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === f && (d = !1), d && this.instance) {
                const p = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: f,
                    isRoot: p,
                    offset: s(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : p
                }
            }
        }
        resetTransform() {
            if (!c) return;
            const f = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
                d = this.projectionDelta && !Hy(this.projectionDelta),
                p = this.getTransformTemplate(),
                m = p ? p(this.latestValues, "") : void 0,
                y = m !== this.prevTransformTemplateValue;
            f && this.instance && (d || da(this.latestValues) || y) && (c(this.instance, m), this.shouldResetTransform = !1, this.scheduleRender())
        }
        measure(f = !0) {
            const d = this.measurePageBox();
            let p = this.removeElementScroll(d);
            return f && (p = this.removeTransform(p)), TE(p), {
                animationId: this.root.animationId,
                measuredBox: d,
                layoutBox: p,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            const {
                visualElement: f
            } = this.options;
            if (!f) return Ht();
            const d = f.measureViewportBox();
            if (!(this.scroll?.wasRoot || this.path.some(AE))) {
                const {
                    scroll: m
                } = this.root;
                m && (oi(d.x, m.offset.x), oi(d.y, m.offset.y))
            }
            return d
        }
        removeElementScroll(f) {
            const d = Ht();
            if (Oe(d, f), this.scroll?.wasRoot) return d;
            for (let p = 0; p < this.path.length; p++) {
                const m = this.path[p],
                    {
                        scroll: y,
                        options: b
                    } = m;
                m !== this.root && y && b.layoutScroll && (y.wasRoot && Oe(d, f), oi(d.x, y.offset.x), oi(d.y, y.offset.y))
            }
            return d
        }
        applyTransform(f, d = !1) {
            const p = Ht();
            Oe(p, f);
            for (let m = 0; m < this.path.length; m++) {
                const y = this.path[m];
                !d && y.options.layoutScroll && y.scroll && y !== y.root && ui(p, {
                    x: -y.scroll.offset.x,
                    y: -y.scroll.offset.y
                }), da(y.latestValues) && ui(p, y.latestValues)
            }
            return da(this.latestValues) && ui(p, this.latestValues), p
        }
        removeTransform(f) {
            const d = Ht();
            Oe(d, f);
            for (let p = 0; p < this.path.length; p++) {
                const m = this.path[p];
                if (!m.instance || !da(m.latestValues)) continue;
                Cc(m.latestValues) && m.updateSnapshot();
                const y = Ht(),
                    b = m.measurePageBox();
                Oe(y, b), jg(d, m.latestValues, m.snapshot ? m.snapshot.layoutBox : void 0, y)
            }
            return da(this.latestValues) && jg(d, this.latestValues), d
        }
        setTargetDelta(f) {
            this.targetDelta = f, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
        }
        setOptions(f) {
            this.options = {
                ...this.options,
                ...f,
                crossfade: f.crossfade !== void 0 ? f.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== It.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(f = !1) {
            const d = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = d.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = d.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = d.isSharedProjectionDirty);
            const p = !!this.resumingFrom || this !== d;
            if (!(f || p && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent?.isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
            const {
                layout: y,
                layoutId: b
            } = this.options;
            if (!(!this.layout || !(y || b))) {
                if (this.resolvedRelativeTargetAt = It.timestamp, !this.targetDelta && !this.relativeTarget) {
                    const S = this.getClosestProjectingParent();
                    S && S.layout && this.animationProgress !== 1 ? (this.relativeParent = S, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Ht(), this.relativeTargetOrigin = Ht(), wl(this.relativeTargetOrigin, this.layout.layoutBox, S.layout.layoutBox), Oe(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                }
                if (!(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = Ht(), this.targetWithTransforms = Ht()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), DA(this.target, this.relativeTarget, this.relativeParent.target)) : this.targetDelta ? (this.resumingFrom ? this.target = this.applyTransform(this.layout.layoutBox) : Oe(this.target, this.layout.layoutBox), by(this.target, this.targetDelta)) : Oe(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget)) {
                    this.attemptToResolveRelativeTarget = !1;
                    const S = this.getClosestProjectingParent();
                    S && !!S.resumingFrom == !!this.resumingFrom && !S.options.layoutScroll && S.target && this.animationProgress !== 1 ? (this.relativeParent = S, this.forceRelativeParentToResolveTarget(), this.relativeTarget = Ht(), this.relativeTargetOrigin = Ht(), wl(this.relativeTargetOrigin, this.target, S.target), Oe(this.relativeTarget, this.relativeTargetOrigin)) : this.relativeParent = this.relativeTarget = void 0
                }
            }
        }
        getClosestProjectingParent() {
            if (!(!this.parent || Cc(this.parent.latestValues) || xy(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        calcProjection() {
            const f = this.getLead(),
                d = !!this.resumingFrom || this !== f;
            let p = !0;
            if ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (p = !1), d && (this.isSharedProjectionDirty || this.isTransformDirty) && (p = !1), this.resolvedRelativeTargetAt === It.timestamp && (p = !1), p) return;
            const {
                layout: m,
                layoutId: y
            } = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(m || y)) return;
            Oe(this.layoutCorrected, this.layout.layoutBox);
            const b = this.treeScale.x,
                S = this.treeScale.y;
            qT(this.layoutCorrected, this.treeScale, this.path, d), f.layout && !f.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (f.target = f.layout.layoutBox, f.targetWithTransforms = Ht());
            const {
                target: N
            } = f;
            if (!N) {
                this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
                return
            }!this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Ng(this.prevProjectionDelta.x, this.projectionDelta.x), Ng(this.prevProjectionDelta.y, this.projectionDelta.y)), Ml(this.projectionDelta, this.layoutCorrected, N, this.latestValues), (this.treeScale.x !== b || this.treeScale.y !== S || !Lg(this.projectionDelta.x, this.prevProjectionDelta.x) || !Lg(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", N))
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(f = !0) {
            if (this.options.visualElement?.scheduleRender(), f) {
                const d = this.getStack();
                d && d.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = ci(), this.projectionDelta = ci(), this.projectionDeltaWithTransform = ci()
        }
        setAnimationOrigin(f, d = !1) {
            const p = this.snapshot,
                m = p ? p.latestValues : {},
                y = {
                    ...this.latestValues
                },
                b = ci();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !d;
            const S = Ht(),
                N = p ? p.source : void 0,
                O = this.layout ? this.layout.source : void 0,
                U = N !== O,
                z = this.getStack(),
                _ = !z || z.members.length <= 1,
                B = !!(U && !_ && this.options.crossfade === !0 && !this.path.some(bE));
            this.animationProgress = 0;
            let q;
            this.mixTargetDelta = J => {
                const X = J / 1e3;
                Hg(b.x, f.x, X), Hg(b.y, f.y, X), this.setTargetDelta(b), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (wl(S, this.layout.layoutBox, this.relativeParent.layout.layoutBox), xE(this.relativeTarget, this.relativeTargetOrigin, S, X), q && iE(this.relativeTarget, q) && (this.isProjectionDirty = !1), q || (q = Ht()), Oe(q, this.relativeTarget)), U && (this.animationValues = y, WA(y, m, this.latestValues, X, B, _)), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = X
            }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(f) {
            this.notifyListeners("animationStart"), this.currentAnimation?.stop(), this.resumingFrom?.currentAnimation?.stop(), this.pendingAnimation && (Kn(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Dt.update(() => {
                hr.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = hi(0)), this.currentAnimation = QA(this.motionValue, [0, 1e3], {
                    ...f,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: d => {
                        this.mixTargetDelta(d), f.onUpdate && f.onUpdate(d)
                    },
                    onStop: () => {},
                    onComplete: () => {
                        f.onComplete && f.onComplete(), this.completeAnimation()
                    }
                }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
            })
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
            const f = this.getStack();
            f && f.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(rE), this.currentAnimation.stop()), this.completeAnimation()
        }
        applyTransformsToTarget() {
            const f = this.getLead();
            let {
                targetWithTransforms: d,
                target: p,
                layout: m,
                latestValues: y
            } = f;
            if (!(!d || !p || !m)) {
                if (this !== f && this.layout && m && Yy(this.options.animationType, this.layout.layoutBox, m.layoutBox)) {
                    p = this.target || Ht();
                    const b = le(this.layout.layoutBox.x);
                    p.x.min = f.target.x.min, p.x.max = p.x.min + b;
                    const S = le(this.layout.layoutBox.y);
                    p.y.min = f.target.y.min, p.y.max = p.y.min + S
                }
                Oe(d, p), ui(d, y), Ml(this.projectionDeltaWithTransform, this.layoutCorrected, d, y)
            }
        }
        registerSharedNode(f, d) {
            this.sharedNodes.has(f) || this.sharedNodes.set(f, new lE), this.sharedNodes.get(f).add(d);
            const m = d.options.initialPromotionConfig;
            d.promote({
                transition: m ? m.transition : void 0,
                preserveFollowOpacity: m && m.shouldPreserveFollowOpacity ? m.shouldPreserveFollowOpacity(d) : void 0
            })
        }
        isLead() {
            const f = this.getStack();
            return f ? f.lead === this : !0
        }
        getLead() {
            const {
                layoutId: f
            } = this.options;
            return f ? this.getStack()?.lead || this : this
        }
        getPrevLead() {
            const {
                layoutId: f
            } = this.options;
            return f ? this.getStack()?.prevLead : void 0
        }
        getStack() {
            const {
                layoutId: f
            } = this.options;
            if (f) return this.root.sharedNodes.get(f)
        }
        promote({
            needsReset: f,
            transition: d,
            preserveFollowOpacity: p
        } = {}) {
            const m = this.getStack();
            m && m.promote(this, p), f && (this.projectionDelta = void 0, this.needsReset = !0), d && this.setOptions({
                transition: d
            })
        }
        relegate() {
            const f = this.getStack();
            return f ? f.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {
                visualElement: f
            } = this.options;
            if (!f) return;
            let d = !1;
            const {
                latestValues: p
            } = f;
            if ((p.z || p.rotate || p.rotateX || p.rotateY || p.rotateZ || p.skewX || p.skewY) && (d = !0), !d) return;
            const m = {};
            p.z && fc("z", f, m, this.animationValues);
            for (let y = 0; y < cc.length; y++) fc(`rotate${cc[y]}`, f, m, this.animationValues), fc(`skew${cc[y]}`, f, m, this.animationValues);
            f.render();
            for (const y in m) f.setStaticValue(y, m[y]), this.animationValues && (this.animationValues[y] = m[y]);
            f.scheduleRender()
        }
        applyProjectionStyles(f, d) {
            if (!this.instance || this.isSVG) return;
            if (!this.isVisible) {
                f.visibility = "hidden";
                return
            }
            const p = this.getTransformTemplate();
            if (this.needsReset) {
                this.needsReset = !1, f.visibility = "", f.opacity = "", f.pointerEvents = fr(d?.pointerEvents) || "", f.transform = p ? p(this.latestValues, "") : "none";
                return
            }
            const m = this.getLead();
            if (!this.projectionDelta || !this.layout || !m.target) {
                this.options.layoutId && (f.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, f.pointerEvents = fr(d?.pointerEvents) || ""), this.hasProjected && !da(this.latestValues) && (f.transform = p ? p({}, "") : "none", this.hasProjected = !1);
                return
            }
            f.visibility = "";
            const y = m.animationValues || m.latestValues;
            this.applyTransformsToTarget();
            let b = sE(this.projectionDeltaWithTransform, this.treeScale, y);
            p && (b = p(y, b)), f.transform = b;
            const {
                x: S,
                y: N
            } = this.projectionDelta;
            f.transformOrigin = `${S.origin*100}% ${N.origin*100}% 0`, m.animationValues ? f.opacity = m === this ? y.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : f.opacity = m === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
            for (const O in Ol) {
                if (y[O] === void 0) continue;
                const {
                    correct: U,
                    applyTo: z,
                    isCSSVariable: _
                } = Ol[O], B = b === "none" ? y[O] : U(y[O], m);
                if (z) {
                    const q = z.length;
                    for (let J = 0; J < q; J++) f[z[J]] = B
                } else _ ? this.options.visualElement.renderState.vars[O] = B : f[O] = B
            }
            this.options.layoutId && (f.pointerEvents = m === this ? fr(d?.pointerEvents) || "" : "none")
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(f => f.currentAnimation?.stop()), this.root.nodes.forEach(_g), this.root.sharedNodes.clear()
        }
    }
}

function uE(a) {
    a.updateLayout()
}

function cE(a) {
    const i = a.resumeFrom?.snapshot || a.snapshot;
    if (a.isLead() && a.layout && i && a.hasListeners("didUpdate")) {
        const {
            layoutBox: s,
            measuredBox: r
        } = a.layout, {
            animationType: c
        } = a.options, h = i.source !== a.layout.source;
        c === "size" ? Ve(y => {
            const b = h ? i.measuredBox[y] : i.layoutBox[y],
                S = le(b);
            b.min = s[y].min, b.max = b.min + S
        }) : Yy(c, i.layoutBox, s) && Ve(y => {
            const b = h ? i.measuredBox[y] : i.layoutBox[y],
                S = le(s[y]);
            b.max = b.min + S, a.relativeTarget && !a.currentAnimation && (a.isProjectionDirty = !0, a.relativeTarget[y].max = a.relativeTarget[y].min + S)
        });
        const f = ci();
        Ml(f, s, i.layoutBox);
        const d = ci();
        h ? Ml(d, a.applyTransform(r, !0), i.measuredBox) : Ml(d, s, i.layoutBox);
        const p = !Hy(f);
        let m = !1;
        if (!a.resumeFrom) {
            const y = a.getClosestProjectingParent();
            if (y && !y.resumeFrom) {
                const {
                    snapshot: b,
                    layout: S
                } = y;
                if (b && S) {
                    const N = Ht();
                    wl(N, i.layoutBox, b.layoutBox);
                    const O = Ht();
                    wl(O, s, S.layoutBox), Gy(N, O) || (m = !0), y.options.layoutRoot && (a.relativeTarget = O, a.relativeTargetOrigin = N, a.relativeParent = y)
                }
            }
        }
        a.notifyListeners("didUpdate", {
            layout: s,
            snapshot: i,
            delta: d,
            layoutDelta: f,
            hasLayoutChanged: p,
            hasRelativeLayoutChanged: m
        })
    } else if (a.isLead()) {
        const {
            onExitComplete: s
        } = a.options;
        s && s()
    }
    a.options.transition = void 0
}

function fE(a) {
    a.parent && (a.isProjecting() || (a.isProjectionDirty = a.parent.isProjectionDirty), a.isSharedProjectionDirty || (a.isSharedProjectionDirty = !!(a.isProjectionDirty || a.parent.isProjectionDirty || a.parent.isSharedProjectionDirty)), a.isTransformDirty || (a.isTransformDirty = a.parent.isTransformDirty))
}

function hE(a) {
    a.isProjectionDirty = a.isSharedProjectionDirty = a.isTransformDirty = !1
}

function dE(a) {
    a.clearSnapshot()
}

function _g(a) {
    a.clearMeasurements()
}

function Ug(a) {
    a.isLayoutDirty = !1
}

function mE(a) {
    const {
        visualElement: i
    } = a.options;
    i && i.getProps().onBeforeLayoutMeasure && i.notify("BeforeLayoutMeasure"), a.resetTransform()
}

function Bg(a) {
    a.finishAnimation(), a.targetDelta = a.relativeTarget = a.target = void 0, a.isProjectionDirty = !0
}

function pE(a) {
    a.resolveTargetDelta()
}

function gE(a) {
    a.calcProjection()
}

function yE(a) {
    a.resetSkewAndRotation()
}

function vE(a) {
    a.removeLeadSnapshot()
}

function Hg(a, i, s) {
    a.translate = Ot(i.translate, 0, s), a.scale = Ot(i.scale, 1, s), a.origin = i.origin, a.originPoint = i.originPoint
}

function Gg(a, i, s, r) {
    a.min = Ot(i.min, s.min, r), a.max = Ot(i.max, s.max, r)
}

function xE(a, i, s, r) {
    Gg(a.x, i.x, s.x, r), Gg(a.y, i.y, s.y, r)
}

function bE(a) {
    return a.animationValues && a.animationValues.opacityExit !== void 0
}
const SE = {
        duration: .45,
        ease: [.4, 0, .1, 1]
    },
    qg = a => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(a),
    kg = qg("applewebkit/") && !qg("chrome/") ? Math.round : Le;

function Yg(a) {
    a.min = kg(a.min), a.max = kg(a.max)
}

function TE(a) {
    Yg(a.x), Yg(a.y)
}

function Yy(a, i, s) {
    return a === "position" || a === "preserve-aspect" && !CA(zg(i), zg(s), .2)
}

function AE(a) {
    return a !== a.root && a.scroll?.wasRoot
}
const EE = ky({
        attachResizeListener: (a, i) => Vl(a, "resize", i),
        measureScroll: () => ({
            x: document.documentElement.scrollLeft || document.body.scrollLeft,
            y: document.documentElement.scrollTop || document.body.scrollTop
        }),
        checkIsScrollRoot: () => !0
    }),
    hc = {
        current: void 0
    },
    Xy = ky({
        measureScroll: a => ({
            x: a.scrollLeft,
            y: a.scrollTop
        }),
        defaultParent: () => {
            if (!hc.current) {
                const a = new EE({});
                a.mount(window), a.setOptions({
                    layoutScroll: !0
                }), hc.current = a
            }
            return hc.current
        },
        resetTransform: (a, i) => {
            a.style.transform = i !== void 0 ? i : "none"
        },
        checkIsScrollRoot: a => window.getComputedStyle(a).position === "fixed"
    }),
    ME = {
        pan: {
            Feature: YA
        },
        drag: {
            Feature: kA,
            ProjectionNode: Xy,
            MeasureLayout: _y
        }
    };

function Xg(a, i, s) {
    const {
        props: r
    } = a;
    a.animationState && r.whileHover && a.animationState.setActive("whileHover", s === "Start");
    const c = "onHover" + s,
        h = r[c];
    h && Dt.postRender(() => h(i, Gl(i)))
}
class wE extends Qn {
    mount() {
        const {
            current: i
        } = this.node;
        i && (this.unmount = P2(i, (s, r) => (Xg(this.node, r, "Start"), c => Xg(this.node, c, "End"))))
    }
    unmount() {}
}
class NE extends Qn {
    constructor() {
        super(...arguments), this.isActive = !1
    }
    onFocus() {
        let i = !1;
        try {
            i = this.node.current.matches(":focus-visible")
        } catch {
            i = !0
        }!i || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
    }
    mount() {
        this.unmount = Ul(Vl(this.node.current, "focus", () => this.onFocus()), Vl(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}

function Kg(a, i, s) {
    const {
        props: r
    } = a;
    if (a.current instanceof HTMLButtonElement && a.current.disabled) return;
    a.animationState && r.whileTap && a.animationState.setActive("whileTap", s === "Start");
    const c = "onTap" + (s === "End" ? "" : s),
        h = r[c];
    h && Dt.postRender(() => h(i, Gl(i)))
}
class CE extends Qn {
    mount() {
        const {
            current: i
        } = this.node;
        i && (this.unmount = J2(i, (s, r) => (Kg(this.node, r, "Start"), (c, {
            success: h
        }) => Kg(this.node, c, h ? "End" : "Cancel")), {
            useGlobalTarget: this.node.props.globalTapTarget
        }))
    }
    unmount() {}
}
const Lc = new WeakMap,
    dc = new WeakMap,
    DE = a => {
        const i = Lc.get(a.target);
        i && i(a)
    },
    jE = a => {
        a.forEach(DE)
    };

function RE({
    root: a,
    ...i
}) {
    const s = a || document;
    dc.has(s) || dc.set(s, {});
    const r = dc.get(s),
        c = JSON.stringify(i);
    return r[c] || (r[c] = new IntersectionObserver(jE, {
        root: a,
        ...i
    })), r[c]
}

function OE(a, i, s) {
    const r = RE(i);
    return Lc.set(a, s), r.observe(a), () => {
        Lc.delete(a), r.unobserve(a)
    }
}
const VE = {
    some: 0,
    all: 1
};
class zE extends Qn {
    constructor() {
        super(...arguments), this.hasEnteredView = !1, this.isInView = !1
    }
    startObserver() {
        this.unmount();
        const {
            viewport: i = {}
        } = this.node.getProps(), {
            root: s,
            margin: r,
            amount: c = "some",
            once: h
        } = i, f = {
            root: s ? s.current : void 0,
            rootMargin: r,
            threshold: typeof c == "number" ? c : VE[c]
        }, d = p => {
            const {
                isIntersecting: m
            } = p;
            if (this.isInView === m || (this.isInView = m, h && !m && this.hasEnteredView)) return;
            m && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", m);
            const {
                onViewportEnter: y,
                onViewportLeave: b
            } = this.node.getProps(), S = m ? y : b;
            S && S(p)
        };
        return OE(this.node.current, f, d)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u") return;
        const {
            props: i,
            prevProps: s
        } = this.node;
        ["amount", "margin", "root"].some(LE(i, s)) && this.startObserver()
    }
    unmount() {}
}

function LE({
    viewport: a = {}
}, {
    viewport: i = {}
} = {}) {
    return s => a[s] !== i[s]
}
const _E = {
        inView: {
            Feature: zE
        },
        tap: {
            Feature: CE
        },
        focus: {
            Feature: NE
        },
        hover: {
            Feature: wE
        }
    },
    UE = {
        layout: {
            ProjectionNode: Xy,
            MeasureLayout: _y
        }
    },
    BE = {
        ...TA,
        ..._E,
        ...ME,
        ...UE
    },
    Ct = BT(BE, $T),
    Ky = "/assets/trace.svg",
    HE = "/assets/PhucTran.jpg",
    GE = "/assets/DaveNguyen.jpg",
    qE = "/assets/XuanTruc.jpg",
    kE = "/assets/CaoBao.jpg",
    YE = "/assets/Thanh.png",
    xi = {
        brand: {
            name: "OlaClass",
            tagline: "START SMALL GO BIG",
            description: "OlaClass cung cấp chương trình đào tạo trực tuyến chuyên nghiệp với Mentor cá nhân, giúp bạn phát triển kiến thức chuyên môn và kỹ năng thực tiễn. Chương trình được thiết kế để xây dựng lộ trình học tập bài bản, chuẩn bị cho bạn sẵn sàng bước vào thị trường công nghệ và nắm bắt cơ hội làm việc tại các công ty công nghệ hàng đầu."
        },
        stats: {
            courses: "5+",
            experience: "2+",
            offers: "10+"
        },
        courses: [{
            id: 1,
            title: "Khóa Ola Full Stack Dev",
            subtitle: "3 in 1 kiến thức: Fullstack - Thuật Toán - Luyện phỏng vấn",
            duration: "4-5 tháng",
            target: "Các bạn học sinh, sinh viên, người đi làm có đam mê học và làm về fullstack, kiếm việc CNTT ở Việt Nam, Mĩ",
            features: ["Full Stack Dev", "Luyện phỏng vấn thực chiến", "Học cùng Kỹ sư phần mềm Microsoft, FPT Software dày dặn kinh nghiệm"],
            detailContent: {
                description: "Học lập trình fullstack - dành cho học sinh, sinh viên, người đi làm có đam mê học và làm về fullstack, kiếm việc CNTT ở Việt Nam, Mĩ. Học trực tiếp cùng Kỹ sư phần mềm Microsoft (Mỹ), FPT Software",
                curriculum: "Lộ trình khóa học Ola Foundation",
                benefits: ["Xây dựng được sản phẩm đầu tay - Website cá nhân và mobile application hoàn chỉnh", "Nắm vững kiến thức lập trình cơ bản - Python/Java, HTML, CSS, JavaScript", "Phát triển tư duy thuật toán - Có khả năng giải quyết các bài toán thuật toán mức độ easy-medium trên LeetCode", "Sở hữu CV chuyên nghiệp - Biết cách tạo CV, profile LinkedIn và các tài liệu ứng tuyển hiệu quả", "Tự tin ứng tuyển thực tập - Có đủ kiến thức, kỹ năng và tài liệu để ứng tuyển vị trí thực tập trong lĩnh vực công nghệ"],
                highlights: ["Xây dựng sản phẩm thực tế (website cá nhân, ứng dụng mini)", "Học thuật toán qua bài tập thực tiễn", "Xây dựng CV & luyện phỏng vấn ứng tuyển đi làm tại các công ty công nghệ"]
            }
        }, {
            id: 2,
            title: "Ola Prep Program",
            subtitle: "Mentorship Program cho các bạn sinh viên muốn kiếm việc ở các công ty Big Tech ở Mĩ, với nhiều thành tích trong quá khứ đỗ vào công ty Jane Street (khó nhất thế giới), Microsoft, Google, Amazon, BCG, Bain,...",
            duration: "Cá nhân hóa",
            target: "Sinh viên muốn chuẩn bị phỏng vấn",
            features: ["Xây dựng resume cá nhân hóa", "Mock interview hàng tuần", "Mentor dày dặn kinh nghiệm hỗ trợ 24/24"],
            detailContent: {
                description: "Chương trình Mentorship cá nhân hóa giúp bạn chuẩn bị tốt nhất cho quá trình apply internship",
                curriculum: "Lộ trình Ola Prep Program",
                benefits: ["Mỗi người dạy chỉ nhận kèm 1:1 số lượng có hạn để đảm bảo chất lượng", "Làm việc cùng các Olaer – những người từng đi qua hành trình apply internship từ con số 0 và đang làm việc ở những công ty công nghệ hàng đầu tại Mỹ", "Cơ hội tham gia vào các dự án thật từ đối tác doanh nghiệp", "Luyện tập và chia sẻ kinh nghiệm về phỏng vấn Technical (LeetCode, System Design) và Behavior", "Hỗ trợ xây dựng dự án cá nhân phù hợp với định hướng của mỗi người", "Hỗ trợ tạo và chỉnh sửa hồ sơ chuyên sâu: Resume, LinkedIn, GitHub,... để tăng cơ hội vượt qua vòng hồ sơ", "Chia sẻ chiến thuật nộp đơn hiệu quả và đồng hành suốt quá trình cùng học viên để chỉnh sửa chiến thuật tùy theo định hướng cụ thể", "Chia sẻ kinh nghiệm tham gia những hội nghị lớn nơi bạn có cơ hội phỏng vấn trực tiếp với nhiều công ty lớn tại Mỹ"]
            }
        }, {
            id: 3,
            title: "Leetcode Beginner",
            subtitle: "Học về thuật toán cùng HSG Quốc Gia để ôn phỏng vấn vào các Big Tech Mĩ",
            duration: "8 tuần",
            target: "Người mới bắt đầu với thuật toán",
            features: ["Lộ trình học sát yêu cầu doanh nghiệp", "Học cùng Kỹ sư AI tại Tiktok(Mỹ)", "Luyện phỏng vấn giải thuật"],
            detailContent: {
                description: "Khóa học thuật toán dành cho người mới bắt đầu với lộ trình cá nhân hóa 8 tuần",
                curriculum: "Lộ trình học khóa Leetcode Beginner",
                benefits: ["Thực hành bài bản mỗi ngày: 1/3 lý thuyết + 2/3 thực hành giải thuật cùng giáo viên ngay trong buổi học, case study từ doanh nghiệp thực tế - không chỉ học mà còn ứng dụng được ngay khi đi làm", "Nội dung đào tạo sát thực tế, đảm bảo học viên tốt nghiệp đáp ứng tốt yêu cầu tuyển dụng", "Lộ trình cá nhân hóa 8 tuần đi từ cơ bản đến nâng cao, phù hợp với người mới bắt đầu", "Học trực tiếp cùng đội ngũ kỹ sư có kinh nghiệm thực tế với nhiều dự án lớn hàng chục triệu USD", "Hỗ trợ 1:1 - Giải đáp thắc mắc và hướng dẫn cá nhân hóa cho từng học viên", "Giao bài sau mỗi buổi, theo dõi tiến độ hàng tuần, mock interview cuối khóa để sẵn sàng phỏng vấn thật", "Cá nhân hóa lộ trình sau khóa học – học xong biết mình cần gì để đạt mục tiêu tiếp theo", "Hỗ trợ tìm việc sau khóa học, cam kết không phát sinh chi phí"]
            }
        }, {
            id: 4,
            title: "Leetcode Advanced",
            subtitle: "Học nâng cao kỹ năng thuật toán cùng HSG Quốc Gia để ôn phỏng vấn vào các Big Tech, Quant ở Mĩ",
            duration: "8 tuần",
            target: "Có kiến thức cơ bản về thuật toán",
            features: ["Giải quyết mọi bài thuật toán", "Học trực tiếp cùng kỹ sư Viettel dày dặn kinh nghiệm", "Cam kết hỗ trợ việc làm"],
            detailContent: {
                description: "Khóa học thuật toán nâng cao dành cho những ai đã có kiến thức cơ bản",
                curriculum: "Lộ trình học khóa Leetcode Advanced",
                benefits: ["Thực hành bài bản mỗi ngày: Luyện tập ngay trong buổi học, giải case study từ doanh nghiệp thực tế - không chỉ học mà còn ứng dụng được ngay khi đi làm", "Nội dung đào tạo sát thực tế, đảm bảo học viên tốt nghiệp đáp ứng tốt yêu cầu tuyển dụng", "Lộ trình cá nhân hóa 8 tuần chủ yếu tập trung vào mức độ nâng cao", "Học trực tiếp cùng Kỹ sư công nghệ Viettel, NHÌ HSG QUỐC GIA 2 NĂM LIÊN TIẾP & NHÌ ICPC ASIA REGIONAL!", "Hỗ trợ 1:1 - Giải đáp thắc mắc và hướng dẫn cá nhân hóa cho từng học viên cùng các kỹ sư Viettel, Microsoft, Tiktok (Mỹ)", "Giao bài sau mỗi buổi, theo dõi tiến độ hàng tuần, mock interview cuối khóa để sẵn sàng phỏng vấn thật", "Cá nhân hóa lộ trình sau khóa học – học xong biết mình cần gì để đạt mục tiêu tiếp theo", "Hỗ trợ tìm việc sau khóa học, cam kết không phát sinh chi phí!"]
            }
        }, {
            id: 5,
            title: "AI và ứng dụng",
            subtitle: "Khám phá thế giới AI",
            duration: "3 tháng",
            target: "Đứng trước kỉ nguyên AI, lớp Ola AI mở ra cho những bạn muốn tìm hiểu và tạo các ứng dụng về AI",
            features: ["AI ứng dụng"],
            detailContent: {
                description: "Đứng trước kỉ nguyên AI, lớp Ola AI mở ra cho những bạn muốn tìm hiểu và tạo các ứng dụng về AI",
                curriculum: "Nội dung đang được update",
                benefits: ["Thông tin chi tiết sẽ được cập nhật sớm"]
            }
        }],
        team: [{
            name: "Xuân Trúc",
            title: "Mentor - SWE @ Microsoft",
            image: qE,
            experience: ["Kinh nghiệm mentor có nhiều offer của mentee mùa hè 2025: Microsoft, Morgan Stanley, Bank of America", "CS Teaching Assistant (2 năm Java, Data Structure) @ DePauw", "SWE Intern Microsoft (Summer 2023)", "SWE Fulltime Microsoft"]
        }, {
            name: "Phúc Trần",
            title: "Instructor, SWE @ FPT ",
            image: HE,
            experience: ["Dev at FPT Software", "SWE Intern VHT (Viettel High Tech) (2022)", "Founder Fun Bug", "Co-founder OlaClass"]
        }, {
            name: "Dave Nguyễn",
            title: "Mentor, SWE @ Microsoft",
            image: GE,
            experience: ["Mentor có kinh nghiệm thực chiến với nhiều offer như Jane Street (Công ty Quant khó nhất thế giới, với mức lương khởi điểm hơn 350,000), Microsoft, Capital One,... từ mentee", "Thủ khoa NTT - Á Khoa Tin Trường HN-Amsterdam", "Co Founder Fundy.asia - ứng dụng group cashback với 50,000 users, raising 62,000 USD", "Top 10% Best Start-up Y-Combinator 2025", "Top 20 Best National Startup", "Founder Persimmon + AIGlow (Outsource projects in Southeast Asia), raising 25,000 USD", "SWE Intern Amazon, Microsoft", "SWE Fulltime Microsoft Level 60"]
        }, {
            name: "Hoàng Cao Bảo",
            title: "AI Engineer @ Tiktok ",
            image: kE,
            experience: ["Giải hơn 1.300+ bài LeetCode và đạt contest rating 2.526 (TOP 0.2% THẾ GIỚI)", "Đại diện Michigan State University tham dự ICPC Regional 4 năm liên tiếp, luôn nằm trong Top 25", "Tốt nghiệp xuất sắc với GPA 4.0, song ngành Khoa học Máy tính và Toán học tại Michigan State University", "Xuất bản 4 bài báo quốc tế đứng tên đầu về AI"]
        }, {
            name: "Thanh Nguyễn",
            title: "SWE @ Viettel ",
            image: YE,
            experience: ["Hiện đang làm việc tại Viettel Cyber Security sở hữu thành tích top 5% Châu Á", "Giải Nhì HSGQG môn Tin học năm 2021, 2022.", "Giải Nhì Cuộc thi ICPC Asia Regional năm 2022.", "Giải Ba Cuộc thi ICPC Asia Regional năm 2024.", "Giải Nhất Cuộc thi ICPC National năm 2022.", "Giải Nhì Cuộc thi ICPC National năm 2023, 2024.", "Top 11 vòng Chung kết cuộc thi VNOI Cup 2023.", "Huy chương Vàng kỳ thi Duyên hải Đồng bằng Bắc bộ môn Tin học năm 2020, 2021.", " Tham dự kỳ thi chọn Đội tuyển Quốc gia đi thi Olympic Tin học Quốc tế 2022.", "Giảng viên Trại hè miền Bắc năm 2025.", , ]
        }],
        companies: ["Jane Street", "Microsoft", "Google", "Amazon", "Bank of America", "Capital One", "Bain & Company", "BCG", "Morgan Stanley", "EY"],
        contact: {
            phone: "0378901937",
            facebook: "facebook.com/olaclass.aiglow",
            email: "olaclass.ai@gmail.com"
        }
    },
    XE = {
        hidden: {
            opacity: 0
        },
        visible: {
            opacity: 1
        }
    },
    KE = {
        hidden: {
            opacity: 0,
            scale: .98,
            y: 8
        },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 120,
                damping: 18
            }
        }
    };

function PE({
    open: a,
    onClose: i,
    onSubmit: s
}) {
    const r = E.useRef(null);
    E.useEffect(() => {
        if (a) {
            const d = setTimeout(() => r.current?.focus(), 50),
                p = m => {
                    m.key === "Escape" && i?.()
                };
            return window.addEventListener("keydown", p), () => {
                window.removeEventListener("keydown", p), clearTimeout(d)
            }
        }
    }, [a, i]);
    const c = d => {
            d.preventDefault();
            const p = new FormData(d.currentTarget),
                m = Object.fromEntries(p.entries());
            s?.(m), i?.()
        },
        h = xi.courses.map(d => ({
            value: d.title.toLowerCase().replace(/\s+/g, "-"),
            label: d.title
        })),
        f = h[0]?.value ?? "ola-foundation";
    return v.jsx(sT, {
        children: a && v.jsxs(Ct.div, {
            className: "fixed inset-0 z-50 flex items-center justify-center p-4",
            initial: "hidden",
            animate: "visible",
            exit: "hidden",
            variants: XE,
            children: [v.jsx("button", {
                "aria-label": "Đóng",
                className: "absolute inset-0 bg-black/60 backdrop-blur-sm",
                onClick: i
            }), v.jsxs(Ct.div, {
                role: "dialog",
                "aria-modal": "true",
                "aria-labelledby": "signup-title",
                className: "relative mx-4 w-full max-w-lg rounded-3xl bg-white shadow-2xl overflow-hidden",
                variants: KE,
                children: [v.jsxs("div", {
                    className: "bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-4 text-white",
                    children: [v.jsxs("div", {
                        className: "flex items-center justify-between",
                        children: [v.jsx("h3", {
                            id: "signup-title",
                            className: "text-2xl font-bold",
                            children: "🎓 Đăng ký tư vấn"
                        }), v.jsx("button", {
                            onClick: i,
                            "aria-label": "Đóng",
                            className: "h-8 w-8 grid place-items-center rounded-full hover:bg-white/20 text-white text-xl font-bold transition-colors",
                            children: "×"
                        })]
                    }), v.jsx("p", {
                        className: "text-blue-100 text-sm mt-1",
                        children: "Nhận tư vấn miễn phí về lộ trình học phù hợp"
                    })]
                }), v.jsxs("div", {
                    className: "p-6",
                    children: [v.jsxs("form", {
                        onSubmit: c,
                        className: "space-y-5",
                        children: [v.jsxs("div", {
                            children: [v.jsx("label", {
                                className: "block text-sm font-semibold text-gray-700 mb-2",
                                children: "👤 Họ và tên *"
                            }), v.jsx("input", {
                                ref: r,
                                type: "text",
                                name: "name",
                                required: !0,
                                className: "w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all",
                                placeholder: "VD: Nguyễn Văn An"
                            })]
                        }), v.jsxs("div", {
                            children: [v.jsx("label", {
                                className: "block text-sm font-semibold text-gray-700 mb-2",
                                children: "📧 Email *"
                            }), v.jsx("input", {
                                type: "email",
                                name: "email",
                                required: !0,
                                className: "w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all",
                                placeholder: "VD: vanan@gmail.com"
                            })]
                        }), v.jsxs("div", {
                            children: [v.jsx("label", {
                                className: "block text-sm font-semibold text-gray-700 mb-2",
                                children: "📱 Số điện thoại *"
                            }), v.jsx("input", {
                                type: "tel",
                                name: "phone",
                                required: !0,
                                className: "w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all",
                                placeholder: "VD: 0987654321"
                            })]
                        }), v.jsxs("div", {
                            children: [v.jsx("label", {
                                className: "block text-sm font-semibold text-gray-700 mb-2",
                                children: "🎯 Khóa học quan tâm"
                            }), v.jsx("select", {
                                name: "course",
                                className: "w-full rounded-xl border-2 border-gray-200 px-4 py-3 bg-white focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all",
                                defaultValue: f,
                                children: h.map(d => v.jsx("option", {
                                    value: d.value,
                                    children: d.label
                                }, d.value))
                            })]
                        }), v.jsxs("div", {
                            children: [v.jsx("label", {
                                className: "block text-sm font-semibold text-gray-700 mb-2",
                                children: "💭 Mục tiêu học tập (tùy chọn)"
                            }), v.jsx("textarea", {
                                name: "message",
                                rows: 3,
                                className: "w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all resize-none",
                                placeholder: "VD: Tôi muốn học để chuyển nghề sang IT, mục tiêu là làm việc tại các công ty công nghệ..."
                            })]
                        }), v.jsx("button", {
                            type: "submit",
                            className: "w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold py-3.5 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98]",
                            children: "🚀 Gửi đăng ký ngay"
                        })]
                    }), v.jsx("div", {
                        className: "mt-4 p-3 bg-blue-50 rounded-xl",
                        children: v.jsxs("p", {
                            className: "text-xs text-blue-700 text-center",
                            children: ["💡 ", v.jsx("strong", {
                                children: "Cam kết:"
                            }), " Tư vấn hoàn toàn miễn phí - Không phát sinh chi phí"]
                        })
                    })]
                })]
            })]
        })
    })
}
const li = a => ({
        initial: {
            opacity: 0,
            y: 50
        },
        animate: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                duration: .5,
                delay: a,
                ease: "easeInOut"
            }
        }
    }),
    QE = () => {
        const a = "https://docs.google.com/forms/d/e/1FAIpQLSdZYFAmNnrnnHBi9eBizXlPPYPi28Jvg0N8gnLfGMn6HklgKw/viewform",
            [i, s] = E.useState(!1),
            {
                brand: r,
                stats: c
            } = xi;
        return v.jsxs("section", {
            className: "bg-gradient-to-br from-blue-50 via-white to-purple-50 overflow-hidden relative pt-20 lg:pt-24 min-h-screen",
            children: [v.jsx("div", {
                className: "container mx-auto px-4 sm:px-6 lg:px-8",
                children: v.jsxs("div", {
                    className: "grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[calc(100vh-6rem)]",
                    children: [v.jsx("div", {
                        className: "flex flex-col justify-center py-8 lg:py-16 order-2 lg:order-1",
                        children: v.jsxs("div", {
                            className: "text-center lg:text-left space-y-6 lg:space-y-8",
                            children: [v.jsxs(Ct.div, {
                                variants: li(.2),
                                initial: "initial",
                                animate: "animate",
                                className: "inline-flex items-center px-4 py-2 bg-blue-100 text-blue-800 rounded-full text-sm font-medium mx-auto lg:mx-0 w-fit",
                                children: ["✨ ", r.tagline]
                            }), v.jsxs(Ct.h1, {
                                variants: li(.4),
                                initial: "initial",
                                animate: "animate",
                                className: "text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight",
                                children: [v.jsx("span", {
                                    className: "text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600",
                                    children: r.name
                                }), v.jsx("br", {}), v.jsxs("span", {
                                    className: "text-gray-900",
                                    children: ["Nền tảng đào tạo ", v.jsx("br", {
                                        className: "hidden sm:block"
                                    }), v.jsx("span", {
                                        className: "text-blue-600",
                                        children: "lập trình viên"
                                    }), " chuyên nghiệp"]
                                })]
                            }), v.jsxs(Ct.p, {
                                variants: li(.6),
                                initial: "initial",
                                animate: "animate",
                                className: "text-lg sm:text-xl text-gray-600 leading-relaxed max-w-2xl mx-auto lg:mx-0",
                                children: [r.description.substring(0, 200), "..."]
                            }), v.jsxs(Ct.div, {
                                variants: li(.7),
                                initial: "initial",
                                animate: "animate",
                                className: "grid grid-cols-3 gap-4 sm:gap-8 max-w-md mx-auto lg:mx-0",
                                children: [v.jsxs("div", {
                                    className: "text-center lg:text-left",
                                    children: [v.jsx("div", {
                                        className: "text-2xl sm:text-3xl font-bold text-blue-600",
                                        children: c.courses
                                    }), v.jsx("div", {
                                        className: "text-sm text-gray-500",
                                        children: "Khóa học"
                                    })]
                                }), v.jsxs("div", {
                                    className: "text-center lg:text-left",
                                    children: [v.jsx("div", {
                                        className: "text-2xl sm:text-3xl font-bold text-purple-600",
                                        children: c.experience
                                    }), v.jsx("div", {
                                        className: "text-sm text-gray-500",
                                        children: "Năm kinh nghiệm"
                                    })]
                                }), v.jsxs("div", {
                                    className: "text-center lg:text-left",
                                    children: [v.jsx("div", {
                                        className: "text-2xl sm:text-3xl font-bold text-green-600",
                                        children: c.offers
                                    }), v.jsx("div", {
                                        className: "text-sm text-gray-500",
                                        children: "Job offers"
                                    })]
                                })]
                            }), v.jsxs(Ct.div, {
                                variants: li(.8),
                                initial: "initial",
                                animate: "animate",
                                className: "flex flex-col sm:flex-row gap-4 justify-center lg:justify-start",
                                children: [v.jsxs("button", {
                                    type: "button",
                                    onClick: () => window.open(a, "_blank"),
                                    className: "group inline-flex items-center justify-center gap-2 rounded-full bg-blue-600 px-8 py-4 text-white font-semibold shadow-lg hover:shadow-xl hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 active:scale-95 transition-all duration-200",
                                    "aria-label": "Khám phá ngay",
                                    children: ["Khám phá ngay", v.jsx("span", {
                                        className: "transition-transform duration-200 group-hover:translate-x-1",
                                        children: "→"
                                    })]
                                }), v.jsxs("button", {
                                    type: "button",
                                    onClick: () => s(!0),
                                    className: "inline-flex items-center justify-center gap-2 rounded-full border-2 border-gray-300 px-8 py-4 text-gray-700 font-semibold hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 transition-all duration-200",
                                    children: ["Tư vấn miễn phí", v.jsx("span", {
                                        children: "📞"
                                    })]
                                })]
                            })]
                        })
                    }), v.jsx("div", {
                        className: "relative flex items-center justify-center order-1 lg:order-2 py-8 lg:py-16",
                        children: v.jsxs(Ct.div, {
                            variants: li(1),
                            initial: "initial",
                            animate: "animate",
                            className: "relative",
                            children: [v.jsx("img", {
                                src: Ky,
                                alt: "OlaClass learning platform illustration",
                                className: "w-full max-w-md sm:max-w-lg lg:max-w-xl xl:max-w-2xl drop-shadow-2xl"
                            }), v.jsx("div", {
                                className: "absolute top-4 left-4 bg-white rounded-xl p-3 shadow-lg animate-bounce",
                                children: v.jsx("div", {
                                    className: "text-2xl",
                                    children: "💻"
                                })
                            }), v.jsx("div", {
                                className: "absolute top-1/3 -right-4 bg-blue-500 text-white rounded-full p-3 shadow-lg animate-pulse",
                                children: v.jsx("div", {
                                    className: "text-xl",
                                    children: "🚀"
                                })
                            }), v.jsx("div", {
                                className: "absolute bottom-8 left-8 bg-purple-500 text-white rounded-xl p-3 shadow-lg",
                                children: v.jsx("div", {
                                    className: "text-xl",
                                    children: "⭐"
                                })
                            })]
                        })
                    })]
                })
            }), v.jsx("div", {
                className: "absolute top-1/4 left-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"
            }), v.jsx("div", {
                className: "absolute top-1/3 right-10 w-32 h-32 bg-purple-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"
            }), v.jsx("div", {
                className: "absolute bottom-1/4 left-1/3 w-32 h-32 bg-pink-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"
            }), i && v.jsx(PE, {
                open: i,
                onClose: () => s(!1)
            })]
        })
    },
    ZE = ({
        service: a,
        isOpen: i,
        onClose: s
    }) => {
        if (!i || !a) return null;
        const {
            title: r,
            subtitle: c,
            duration: h,
            target: f,
            features: d = [],
            detailContent: p = {}
        } = a, {
            description: m,
            highlights: y = [],
            curriculum: b,
            benefits: S = []
        } = p;
        return v.jsx("div", {
            className: "fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm",
            children: v.jsxs("div", {
                className: "bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto relative shadow-2xl",
                children: [v.jsx("div", {
                    className: "sticky top-0 bg-blue-600 rounded-t-3xl p-6 text-white",
                    children: v.jsxs("div", {
                        className: "flex justify-between items-start",
                        children: [v.jsxs("div", {
                            children: [v.jsx("h2", {
                                className: "text-3xl font-bold mb-2",
                                children: r
                            }), v.jsx("p", {
                                className: "text-blue-100 text-lg",
                                children: c
                            })]
                        }), v.jsx("button", {
                            onClick: s,
                            className: "p-2 hover:bg-white/20 rounded-full transition-colors",
                            "aria-label": "Đóng",
                            children: v.jsx("span", {
                                className: "text-2xl leading-none",
                                children: "×"
                            })
                        })]
                    })
                }), v.jsxs("div", {
                    className: "p-6 lg:p-8 space-y-8",
                    children: [v.jsxs("div", {
                        className: "grid md:grid-cols-2 gap-6",
                        children: [v.jsx("div", {
                            className: "bg-blue-50 rounded-xl p-4",
                            children: v.jsxs("div", {
                                className: "flex items-center text-blue-800",
                                children: [v.jsx("span", {
                                    className: "mr-3",
                                    children: "⏰"
                                }), v.jsxs("div", {
                                    children: [v.jsx("span", {
                                        className: "font-medium",
                                        children: "Thời gian:"
                                    }), v.jsx("span", {
                                        className: "ml-2",
                                        children: h
                                    })]
                                })]
                            })
                        }), v.jsx("div", {
                            className: "bg-purple-50 rounded-xl p-4",
                            children: v.jsxs("div", {
                                className: "flex items-center text-purple-800",
                                children: [v.jsx("span", {
                                    className: "mr-3",
                                    children: "👥"
                                }), v.jsxs("div", {
                                    children: [v.jsx("span", {
                                        className: "font-medium",
                                        children: "Đối tượng:"
                                    }), v.jsx("span", {
                                        className: "ml-2",
                                        children: f
                                    })]
                                })]
                            })
                        })]
                    }), m && v.jsxs("div", {
                        className: "bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-6",
                        children: [v.jsxs("h3", {
                            className: "text-xl font-bold text-gray-900 mb-3 flex items-center",
                            children: [v.jsx("span", {
                                className: "mr-2",
                                children: "📖"
                            }), "Mô tả khóa học"]
                        }), v.jsx("p", {
                            className: "text-gray-700 leading-relaxed",
                            children: m
                        })]
                    }), d.length > 0 && v.jsxs("div", {
                        children: [v.jsxs("h3", {
                            className: "text-xl font-bold text-gray-900 mb-4 flex items-center",
                            children: [v.jsx("span", {
                                className: "mr-2",
                                children: "⭐"
                            }), "Điểm nổi bật"]
                        }), v.jsx("div", {
                            className: "grid gap-3",
                            children: d.map((N, O) => v.jsxs("div", {
                                className: "flex items-start bg-green-50 rounded-xl p-4 border border-green-100",
                                children: [v.jsx("span", {
                                    className: "mr-3 mt-0.5 text-green-600",
                                    children: "✅"
                                }), v.jsx("span", {
                                    className: "text-gray-700 leading-relaxed",
                                    children: N
                                })]
                            }, O))
                        })]
                    }), y.length > 0 && v.jsxs("div", {
                        children: [v.jsxs("h3", {
                            className: "text-xl font-bold text-gray-900 mb-4 flex items-center",
                            children: [v.jsx("span", {
                                className: "mr-2",
                                children: "🎯"
                            }), "Điểm nổi bật đặc biệt"]
                        }), v.jsx("div", {
                            className: "grid gap-3",
                            children: y.map((N, O) => v.jsxs("div", {
                                className: "flex items-start bg-yellow-50 rounded-xl p-4 border border-yellow-100",
                                children: [v.jsx("span", {
                                    className: "mr-3 mt-0.5 text-yellow-600",
                                    children: "⭐"
                                }), v.jsx("span", {
                                    className: "text-gray-700 leading-relaxed",
                                    children: N
                                })]
                            }, O))
                        })]
                    }), S.length > 0 && v.jsxs("div", {
                        children: [v.jsxs("h3", {
                            className: "text-xl font-bold text-gray-900 mb-4 flex items-center",
                            children: [v.jsx("span", {
                                className: "mr-2",
                                children: "🎓"
                            }), b || "Lợi ích khóa học"]
                        }), v.jsx("div", {
                            className: "bg-gray-50 rounded-2xl p-6",
                            children: v.jsx("div", {
                                className: "space-y-3",
                                children: S.map((N, O) => v.jsxs("div", {
                                    className: "flex items-start",
                                    children: [v.jsx("span", {
                                        className: "mr-3 mt-0.5 text-blue-600",
                                        children: "�"
                                    }), v.jsx("span", {
                                        className: "text-gray-700 leading-relaxed",
                                        children: N
                                    })]
                                }, O))
                            })
                        })]
                    }), v.jsxs("div", {
                        className: "bg-blue-600 rounded-2xl p-6 lg:p-8 text-white text-center",
                        children: [v.jsx("h4", {
                            className: "text-2xl font-bold mb-3",
                            children: "Quan tâm khóa học này?"
                        }), v.jsx("p", {
                            className: "mb-6 opacity-90 text-lg",
                            children: "Đăng ký ngay để được tư vấn chi tiết và nhận ưu đãi đặc biệt"
                        }), v.jsxs("div", {
                            className: "flex flex-col sm:flex-row gap-4 justify-center",
                            children: [v.jsx("button", {
                                onClick: () => window.open("https://docs.google.com/forms/d/e/1FAIpQLSdZYFAmNnrnnHBi9eBizXlPPYPi28Jvg0N8gnLfGMn6HklgKw/viewform", "_blank"),
                                className: "bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105",
                                children: "Đăng ký ngay"
                            }), v.jsx("button", {
                                onClick: s,
                                className: "border-2 border-white text-white px-8 py-3 rounded-xl font-bold hover:bg-white hover:text-blue-600 transition-colors",
                                children: "Xem khóa khác"
                            })]
                        })]
                    })]
                })]
            })
        })
    },
    FE = a => ({
        initial: {
            opacity: 0,
            y: 50
        },
        animate: {
            opacity: 1,
            y: 0,
            transition: {
                duration: .6,
                delay: a,
                ease: "easeOut"
            }
        }
    }),
    JE = () => {
        const [a, i] = E.useState(!1), [s, r] = E.useState(null), c = f => {
            r(f), i(!0)
        }, {
            courses: h
        } = xi;
        return v.jsxs("section", {
            className: "bg-gradient-to-b from-white to-gray-50 py-16 lg:py-24",
            children: [v.jsxs("div", {
                className: "container mx-auto px-4 sm:px-6 lg:px-8",
                children: [v.jsxs(Ct.div, {
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0,
                        amount: .3
                    },
                    transition: {
                        duration: .6
                    },
                    className: "text-center mb-12 lg:mb-16",
                    children: [v.jsx("h2", {
                        className: "text-4xl lg:text-5xl font-bold text-gray-900 mb-4",
                        children: "Chương trình học của chúng tôi"
                    }), v.jsx("p", {
                        className: "text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed",
                        children: "Khám phá các khóa học được thiết kế chuyên biệt để giúp bạn thành công trong lĩnh vực công nghệ"
                    })]
                }), v.jsx("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8",
                    children: h.map((f, d) => v.jsxs(Ct.div, {
                        variants: FE(d * .1),
                        initial: "initial",
                        whileInView: "animate",
                        viewport: {
                            once: !0,
                            amount: .2
                        },
                        className: "group bg-white rounded-2xl p-6 lg:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 cursor-pointer transform hover:-translate-y-2",
                        onClick: () => c(f),
                        children: [v.jsxs("div", {
                            className: "flex items-center justify-between mb-4",
                            children: [v.jsx("div", {
                                className: "inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-sm font-medium rounded-full",
                                children: f.duration
                            }), v.jsx("div", {
                                className: "w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg",
                                children: f.id
                            })]
                        }), v.jsx("h3", {
                            className: "text-xl lg:text-2xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors",
                            children: f.title
                        }), v.jsx("p", {
                            className: "text-gray-600 mb-4 leading-relaxed",
                            children: f.subtitle
                        }), v.jsx("div", {
                            className: "mb-6",
                            children: v.jsxs("span", {
                                className: "inline-flex items-center px-2 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg",
                                children: ["👥 ", f.target]
                            })
                        }), v.jsxs("div", {
                            className: "space-y-2 mb-6",
                            children: [f.features.slice(0, 2).map((p, m) => v.jsxs("div", {
                                className: "flex items-start gap-2",
                                children: [v.jsx("span", {
                                    className: "text-green-500 mt-1",
                                    children: "✓"
                                }), v.jsx("span", {
                                    className: "text-sm text-gray-600 leading-relaxed",
                                    children: p
                                })]
                            }, m)), f.features.length > 2 && v.jsxs("div", {
                                className: "text-sm text-blue-600 font-medium",
                                children: ["+", f.features.length - 2, " tính năng khác"]
                            })]
                        }), v.jsxs("button", {
                            className: "w-full bg-blue-600 text-white py-3 px-6 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 group-hover:shadow-lg",
                            onClick: p => {
                                p.stopPropagation(), c(f)
                            },
                            children: ["Xem chi tiết", v.jsx("span", {
                                className: "ml-2",
                                children: "→"
                            })]
                        })]
                    }, f.id))
                }), v.jsx(Ct.div, {
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0,
                        amount: .3
                    },
                    transition: {
                        duration: .6,
                        delay: .3
                    },
                    className: "text-center mt-12 lg:mt-16",
                    children: v.jsxs("div", {
                        className: "bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 lg:p-12 text-white",
                        children: [v.jsx("h3", {
                            className: "text-2xl lg:text-3xl font-bold mb-4",
                            children: "Không chắc khóa học nào phù hợp?"
                        }), v.jsx("p", {
                            className: "text-blue-100 mb-6 text-lg max-w-2xl mx-auto",
                            children: "Đăng ký tư vấn miễn phí để được định hướng lộ trình học tập phù hợp nhất"
                        }), v.jsx("button", {
                            className: "bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105",
                            children: "Tư vấn miễn phí ngay"
                        })]
                    })
                })]
            }), v.jsx(ZE, {
                service: s,
                isOpen: a,
                onClose: () => i(!1)
            })]
        })
    },
    $E = () => {
        const [a, i] = E.useState(null), {
            team: s
        } = xi, r = {
            hidden: {
                opacity: 0,
                y: 30
            },
            visible: c => ({
                opacity: 1,
                y: 0,
                transition: {
                    delay: c * .1,
                    duration: .6,
                    ease: "easeOut"
                }
            })
        };
        return v.jsxs("section", {
            className: "py-16 lg:py-24 bg-gradient-to-b from-gray-50 to-white",
            children: [v.jsxs("div", {
                className: "container mx-auto px-4 sm:px-6 lg:px-8",
                children: [v.jsxs(Ct.div, {
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0,
                        amount: .3
                    },
                    transition: {
                        duration: .6
                    },
                    className: "text-center mb-12 lg:mb-16",
                    children: [v.jsx("h2", {
                        className: "text-4xl lg:text-5xl font-bold text-gray-900 mb-4",
                        children: "Đội ngũ mentor của chúng tôi"
                    }), v.jsx("p", {
                        className: "text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed",
                        children: "Những chuyên gia hàng đầu từ các công ty công nghệ lớn, sẵn sàng chia sẻ kinh nghiệm và đồng hành cùng bạn"
                    })]
                }), v.jsx("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8",
                    children: s.map((c, h) => v.jsxs(Ct.div, {
                        custom: h,
                        variants: r,
                        initial: "hidden",
                        whileInView: "visible",
                        viewport: {
                            once: !0,
                            amount: .3
                        },
                        className: "group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-blue-200 transform hover:-translate-y-2",
                        children: [v.jsx("div", {
                            className: "relative bg-blue-500 p-6 text-center",
                            children: v.jsxs("div", {
                                className: "relative inline-block",
                                children: [v.jsx("img", {
                                    src: c.image,
                                    alt: c.name,
                                    className: "w-24 h-24 lg:w-28 lg:h-28 rounded-full object-cover border-4 border-white shadow-lg mx-auto group-hover:scale-105 transition-transform duration-300",
                                    loading: "lazy"
                                }), v.jsx("div", {
                                    className: "absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-2 border-white flex items-center justify-center",
                                    children: v.jsx("span", {
                                        className: "text-white text-xs",
                                        children: "✓"
                                    })
                                })]
                            })
                        }), v.jsxs("div", {
                            className: "p-6",
                            children: [v.jsx("h3", {
                                className: "text-xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors",
                                children: c.name
                            }), v.jsx("p", {
                                className: "text-blue-600 font-medium text-sm mb-3",
                                children: c.title
                            }), v.jsxs("div", {
                                className: "space-y-2 mb-4",
                                children: [c.experience.slice(0, 2).map((f, d) => v.jsxs("div", {
                                    className: "flex items-start gap-2",
                                    children: [v.jsx("span", {
                                        className: "text-blue-500 mt-1 text-xs",
                                        children: "▶"
                                    }), v.jsx("span", {
                                        className: "text-sm text-gray-600 leading-relaxed line-clamp-2",
                                        children: f
                                    })]
                                }, d)), c.experience.length > 2 && v.jsxs("div", {
                                    className: "text-sm text-blue-600 font-medium",
                                    children: ["+", c.experience.length - 2, " kinh nghiệm khác"]
                                })]
                            }), v.jsxs("button", {
                                onClick: () => i(c),
                                className: "w-full bg-blue-600 text-white py-2.5 px-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 group-hover:shadow-lg",
                                children: ["Xem chi tiết", v.jsx("span", {
                                    className: "ml-2",
                                    children: "→"
                                })]
                            })]
                        })]
                    }, c.name))
                }), v.jsx(Ct.div, {
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0,
                        amount: .3
                    },
                    transition: {
                        duration: .6,
                        delay: .3
                    },
                    className: "text-center mt-12 lg:mt-16",
                    children: v.jsxs("div", {
                        className: "bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 lg:p-12 text-white",
                        children: [v.jsx("h3", {
                            className: "text-2xl lg:text-3xl font-bold mb-4",
                            children: "Sẵn sàng học cùng các mentor hàng đầu?"
                        }), v.jsx("p", {
                            className: "text-blue-100 mb-6 text-lg max-w-2xl mx-auto",
                            children: "Đăng ký ngay để được kết nối với mentor phù hợp và bắt đầu hành trình phát triển sự nghiệp của bạn"
                        }), v.jsx("button", {
                            className: "bg-white text-blue-600 px-8 py-4 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105",
                            children: "Kết nối với mentor ngay"
                        })]
                    })
                })]
            }), a && v.jsx("div", {
                className: "fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm",
                children: v.jsxs(Ct.div, {
                    initial: {
                        opacity: 0,
                        scale: .95
                    },
                    animate: {
                        opacity: 1,
                        scale: 1
                    },
                    exit: {
                        opacity: 0,
                        scale: .95
                    },
                    className: "bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl",
                    children: [v.jsx("div", {
                        className: "bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white rounded-t-3xl",
                        children: v.jsxs("div", {
                            className: "flex items-center justify-between",
                            children: [v.jsxs("div", {
                                className: "flex items-center gap-4",
                                children: [v.jsx("img", {
                                    src: a.image,
                                    alt: a.name,
                                    className: "w-16 h-16 rounded-full object-cover border-2 border-white"
                                }), v.jsxs("div", {
                                    children: [v.jsx("h3", {
                                        className: "text-2xl font-bold",
                                        children: a.name
                                    }), v.jsx("p", {
                                        className: "text-blue-100",
                                        children: a.title
                                    })]
                                })]
                            }), v.jsx("button", {
                                onClick: () => i(null),
                                className: "p-2 hover:bg-white/20 rounded-full transition-colors",
                                "aria-label": "Đóng",
                                children: v.jsx("span", {
                                    className: "text-2xl leading-none",
                                    children: "×"
                                })
                            })]
                        })
                    }), v.jsxs("div", {
                        className: "p-6 lg:p-8",
                        children: [v.jsxs("h4", {
                            className: "text-xl font-bold text-gray-900 mb-4 flex items-center",
                            children: [v.jsx("span", {
                                className: "mr-2",
                                children: "🏆"
                            }), "Kinh nghiệm & Thành tựu"]
                        }), v.jsx("div", {
                            className: "space-y-4",
                            children: a.experience.map((c, h) => v.jsxs("div", {
                                className: "flex items-start gap-3 p-4 bg-gray-50 rounded-xl border border-gray-100",
                                children: [v.jsx("span", {
                                    className: "text-blue-600 mt-1",
                                    children: "🔸"
                                }), v.jsx("span", {
                                    className: "text-gray-700 leading-relaxed",
                                    children: c
                                })]
                            }, h))
                        }), v.jsxs("div", {
                            className: "mt-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-6 text-white text-center",
                            children: [v.jsxs("h5", {
                                className: "text-lg font-bold mb-2",
                                children: ["Muốn học cùng ", a.name, "?"]
                            }), v.jsx("p", {
                                className: "text-blue-100 mb-4",
                                children: "Đăng ký tư vấn để được ghép đôi với mentor phù hợp"
                            }), v.jsx("button", {
                                onClick: () => {
                                    i(null)
                                },
                                className: "bg-white text-blue-600 px-6 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors",
                                children: "Đăng ký tư vấn"
                            })]
                        })]
                    })]
                })
            })]
        })
    };

function WE(a) {
    return pi({
        attr: {
            viewBox: "0 0 512 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"
            },
            child: []
        }]
    })(a)
}

function Pg(a) {
    return pi({
        attr: {
            viewBox: "0 0 512 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M502.3 190.8c3.9-3.1 9.7-.2 9.7 4.7V400c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V195.6c0-5 5.7-7.8 9.7-4.7 22.4 17.4 52.1 39.5 154.1 113.6 21.1 15.4 56.7 47.8 92.2 47.6 35.7.3 72-32.8 92.3-47.6 102-74.1 131.6-96.3 154-113.7zM256 320c23.2.4 56.6-29.2 73.4-41.4 132.7-96.3 142.8-104.7 173.4-128.7 5.8-4.5 9.2-11.5 9.2-18.9v-19c0-26.5-21.5-48-48-48H48C21.5 64 0 85.5 0 112v19c0 7.4 3.4 14.3 9.2 18.9 30.6 23.9 40.7 32.4 173.4 128.7 16.8 12.2 50.2 41.8 73.4 41.4z"
            },
            child: []
        }]
    })(a)
}

function IE(a) {
    return pi({
        attr: {
            viewBox: "0 0 384 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M172.268 501.67C26.97 291.031 0 269.413 0 192 0 85.961 85.961 0 192 0s192 85.961 192 192c0 77.413-26.97 99.031-172.268 309.67-9.535 13.774-29.93 13.773-39.464 0zM192 272c44.183 0 80-35.817 80-80s-35.817-80-80-80-80 35.817-80 80 35.817 80 80 80z"
            },
            child: []
        }]
    })(a)
}

function Qg(a) {
    return pi({
        attr: {
            viewBox: "0 0 512 512"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M493.4 24.6l-104-24c-11.3-2.6-22.9 3.3-27.5 13.9l-48 112c-4.2 9.8-1.4 21.3 6.9 28l60.6 49.6c-36 76.7-98.9 140.5-177.2 177.2l-49.6-60.6c-6.8-8.3-18.2-11.1-28-6.9l-112 48C3.9 366.5-2 378.1.6 389.4l24 104C27.1 504.2 36.7 512 48 512c256.1 0 464-207.5 464-464 0-11.2-7.7-20.9-18.6-23.4z"
            },
            child: []
        }]
    })(a)
}

function t3() {
    const {
        brand: a,
        courses: i,
        contact: s
    } = xi, r = c => {
        const h = document.querySelector(c);
        h && h.scrollIntoView({
            behavior: "smooth",
            block: "start"
        })
    };
    return v.jsxs("footer", {
        className: "bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white",
        children: [v.jsx("div", {
            className: "bg-blue-600 py-12",
            children: v.jsx("div", {
                className: "container mx-auto px-4 sm:px-6 lg:px-8 text-center",
                children: v.jsxs(Ct.div, {
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0,
                        amount: .3
                    },
                    transition: {
                        duration: .6
                    },
                    children: [v.jsx("h3", {
                        className: "text-2xl lg:text-3xl font-bold mb-4",
                        children: "🚀 Sẵn sàng bắt đầu hành trình lập trình?"
                    }), v.jsx("p", {
                        className: "text-blue-100 mb-6 text-lg max-w-2xl mx-auto",
                        children: "Đăng ký ngay để nhận tư vấn miễn phí và cập nhật thông tin khóa học mới nhất"
                    }), v.jsxs("div", {
                        className: "flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto",
                        children: [v.jsx("input", {
                            type: "email",
                            placeholder: "Nhập email của bạn",
                            className: "flex-1 px-4 py-3 rounded-xl text-gray-900 focus:outline-none focus:ring-2 focus:ring-white bg-white placeholder-gray-500"
                        }), v.jsx("button", {
                            className: "bg-white text-blue-600 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors shadow-lg hover:shadow-xl transform hover:scale-105",
                            children: "Đăng ký"
                        })]
                    })]
                })
            })
        }), v.jsx("div", {
            className: "py-16",
            children: v.jsxs("div", {
                className: "container mx-auto px-4 sm:px-6 lg:px-8",
                children: [v.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12",
                    children: [v.jsxs(Ct.div, {
                        initial: {
                            opacity: 0,
                            y: 30
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0,
                            amount: .3
                        },
                        transition: {
                            duration: .6
                        },
                        className: "lg:col-span-2",
                        children: [v.jsxs("div", {
                            className: "flex items-center gap-3 mb-6",
                            children: [v.jsx("img", {
                                src: h0,
                                alt: "OlaClass",
                                className: "h-12 w-auto"
                            }), v.jsx("span", {
                                className: "text-2xl font-bold",
                                children: a.name
                            })]
                        }), v.jsxs("p", {
                            className: "text-gray-300 leading-relaxed mb-6 max-w-md",
                            children: [a.description.substring(0, 150), "..."]
                        }), v.jsxs("div", {
                            className: "space-y-3",
                            children: [v.jsxs("div", {
                                className: "flex items-center gap-3 text-gray-300",
                                children: [v.jsx(Qg, {
                                    className: "text-blue-400"
                                }), v.jsx("span", {
                                    children: s.phone
                                })]
                            }), v.jsxs("div", {
                                className: "flex items-center gap-3 text-gray-300",
                                children: [v.jsx(Pg, {
                                    className: "text-blue-400"
                                }), v.jsx("span", {
                                    children: s.email
                                })]
                            }), v.jsxs("div", {
                                className: "flex items-center gap-3 text-gray-300",
                                children: [v.jsx(IE, {
                                    className: "text-blue-400"
                                }), v.jsx("span", {
                                    children: "Hà Nội, Việt Nam"
                                })]
                            })]
                        })]
                    }), v.jsxs(Ct.div, {
                        initial: {
                            opacity: 0,
                            y: 30
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0,
                            amount: .3
                        },
                        transition: {
                            duration: .6,
                            delay: .1
                        },
                        children: [v.jsx("h3", {
                            className: "text-xl font-bold mb-6 text-white",
                            children: "Liên kết nhanh"
                        }), v.jsxs("ul", {
                            className: "space-y-3",
                            children: [v.jsx("li", {
                                children: v.jsx("button", {
                                    onClick: () => r("#home"),
                                    className: "text-gray-300 hover:text-white transition-colors hover:underline",
                                    children: "Trang chủ"
                                })
                            }), v.jsx("li", {
                                children: v.jsx("button", {
                                    onClick: () => r("#services"),
                                    className: "text-gray-300 hover:text-white transition-colors hover:underline",
                                    children: "Khóa học"
                                })
                            }), v.jsx("li", {
                                children: v.jsx("button", {
                                    onClick: () => r("#team"),
                                    className: "text-gray-300 hover:text-white transition-colors hover:underline",
                                    children: "Đội ngũ"
                                })
                            }), v.jsx("li", {
                                children: v.jsx("button", {
                                    onClick: () => r("#achievements"),
                                    className: "text-gray-300 hover:text-white transition-colors hover:underline",
                                    children: "Thành tựu"
                                })
                            }), v.jsx("li", {
                                children: v.jsx("button", {
                                    onClick: () => r("#contact"),
                                    className: "text-gray-300 hover:text-white transition-colors hover:underline",
                                    children: "Liên hệ"
                                })
                            })]
                        })]
                    }), v.jsxs(Ct.div, {
                        initial: {
                            opacity: 0,
                            y: 30
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0,
                            amount: .3
                        },
                        transition: {
                            duration: .6,
                            delay: .2
                        },
                        children: [v.jsx("h3", {
                            className: "text-xl font-bold mb-6 text-white",
                            children: "Khóa học nổi bật"
                        }), v.jsx("ul", {
                            className: "space-y-3",
                            children: i.slice(0, 4).map((c, h) => v.jsx("li", {
                                children: v.jsx("a", {
                                    href: "#services",
                                    onClick: f => {
                                        f.preventDefault(), r("#services")
                                    },
                                    className: "text-gray-300 hover:text-white transition-colors text-sm hover:underline block",
                                    children: c.title
                                })
                            }, c.id))
                        })]
                    })]
                }), v.jsx(Ct.div, {
                    initial: {
                        opacity: 0,
                        y: 30
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0,
                        amount: .3
                    },
                    transition: {
                        duration: .6,
                        delay: .3
                    },
                    className: "mt-12 pt-8 border-t border-gray-700",
                    children: v.jsxs("div", {
                        className: "flex flex-col md:flex-row justify-between items-center gap-6",
                        children: [v.jsxs("div", {
                            className: "flex items-center gap-6",
                            children: [v.jsx("span", {
                                className: "text-gray-300 font-medium",
                                children: "Kết nối với chúng tôi:"
                            }), v.jsxs("div", {
                                className: "flex gap-4",
                                children: [v.jsx("a", {
                                    href: `https://${s.facebook}`,
                                    target: "_blank",
                                    rel: "noopener noreferrer",
                                    className: "w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors",
                                    "aria-label": "Facebook",
                                    children: v.jsx(WE, {})
                                }), v.jsx("a", {
                                    href: `mailto:${s.email}`,
                                    className: "w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors",
                                    "aria-label": "Email",
                                    children: v.jsx(Pg, {})
                                }), v.jsx("a", {
                                    href: `tel:${s.phone}`,
                                    className: "w-10 h-10 bg-green-600 rounded-full flex items-center justify-center hover:bg-green-700 transition-colors",
                                    "aria-label": "Phone",
                                    children: v.jsx(Qg, {})
                                })]
                            })]
                        }), v.jsxs("div", {
                            className: "flex items-center gap-4 text-sm text-gray-400",
                            children: [v.jsxs("span", {
                                className: "flex items-center gap-2",
                                children: [v.jsx("span", {
                                    className: "text-green-400",
                                    children: "✓"
                                }), "Cam kết chất lượng"]
                            }), v.jsxs("span", {
                                className: "flex items-center gap-2",
                                children: [v.jsx("span", {
                                    className: "text-blue-400",
                                    children: "🛡️"
                                }), "Bảo mật thông tin"]
                            }), v.jsxs("span", {
                                className: "flex items-center gap-2",
                                children: [v.jsx("span", {
                                    className: "text-purple-400",
                                    children: "⭐"
                                }), "Hỗ trợ 24/7"]
                            })]
                        })]
                    })
                })]
            })
        }), v.jsx("div", {
            className: "bg-gray-900 py-6",
            children: v.jsx("div", {
                className: "container mx-auto px-4 sm:px-6 lg:px-8",
                children: v.jsxs("div", {
                    className: "flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400",
                    children: [v.jsxs("p", {
                        children: ["© ", new Date().getFullYear(), " ", a.name, ". Tất cả quyền được bảo lưu."]
                    }), v.jsxs("div", {
                        className: "flex gap-6",
                        children: [v.jsx("a", {
                            href: "#",
                            className: "hover:text-white transition-colors",
                            children: "Điều khoản sử dụng"
                        }), v.jsx("a", {
                            href: "#",
                            className: "hover:text-white transition-colors",
                            children: "Chính sách bảo mật"
                        }), v.jsx("a", {
                            href: "#",
                            className: "hover:text-white transition-colors",
                            children: "Hỗ trợ"
                        })]
                    })]
                })
            })
        })]
    })
}
const dr = {
        SMOOTH_TAU: .25,
        MIN_COPIES: 2,
        COPY_HEADROOM: 2
    },
    e3 = a => typeof a == "number" ? `${a}px` : a ?? void 0,
    Yn = (...a) => a.filter(Boolean).join(" "),
    n3 = (a, i, s) => {
        E.useEffect(() => {
            if (!window.ResizeObserver) {
                const c = () => a();
                return window.addEventListener("resize", c), a(), () => window.removeEventListener("resize", c)
            }
            const r = i.map(c => {
                if (!c.current) return null;
                const h = new ResizeObserver(a);
                return h.observe(c.current), h
            });
            return a(), () => {
                r.forEach(c => c?.disconnect())
            }
        }, s)
    },
    a3 = (a, i, s) => {
        E.useEffect(() => {
            const r = a.current?.querySelectorAll("img") ?? [];
            if (r.length === 0) {
                i();
                return
            }
            let c = r.length;
            const h = () => {
                c -= 1, c === 0 && i()
            };
            return r.forEach(f => {
                const d = f;
                d.complete ? h() : (d.addEventListener("load", h, {
                    once: !0
                }), d.addEventListener("error", h, {
                    once: !0
                }))
            }), () => {
                r.forEach(f => {
                    f.removeEventListener("load", h), f.removeEventListener("error", h)
                })
            }
        }, s)
    },
    i3 = (a, i, s, r, c) => {
        const h = E.useRef(null),
            f = E.useRef(null),
            d = E.useRef(0),
            p = E.useRef(0);
        E.useEffect(() => {
            const m = a.current;
            if (!m) return;
            const y = typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            if (s > 0 && (d.current = (d.current % s + s) % s, m.style.transform = `translate3d(${-d.current}px, 0, 0)`), y) return m.style.transform = "translate3d(0, 0, 0)", () => {
                f.current = null
            };
            const b = S => {
                f.current === null && (f.current = S);
                const N = Math.max(0, S - f.current) / 1e3;
                f.current = S;
                const O = c && r ? 0 : i,
                    U = 1 - Math.exp(-N / dr.SMOOTH_TAU);
                if (p.current += (O - p.current) * U, s > 0) {
                    let z = d.current + p.current * N;
                    z = (z % s + s) % s, d.current = z;
                    const _ = -d.current;
                    m.style.transform = `translate3d(${_}px, 0, 0)`
                }
                h.current = requestAnimationFrame(b)
            };
            return h.current = requestAnimationFrame(b), () => {
                h.current !== null && (cancelAnimationFrame(h.current), h.current = null), f.current = null
            }
        }, [i, s, r, c, a])
    },
    Py = E.memo(({
        logos: a,
        speed: i = 120,
        direction: s = "left",
        width: r = "100%",
        logoHeight: c = 28,
        gap: h = 32,
        pauseOnHover: f = !0,
        fadeOut: d = !1,
        fadeOutColor: p,
        scaleOnHover: m = !1,
        ariaLabel: y = "Partner logos",
        className: b,
        style: S
    }) => {
        const N = E.useRef(null),
            O = E.useRef(null),
            U = E.useRef(null),
            [z, _] = E.useState(0),
            [B, q] = E.useState(dr.MIN_COPIES),
            [J, X] = E.useState(!1),
            $ = E.useMemo(() => {
                const rt = Math.abs(i),
                    V = s === "left" ? 1 : -1,
                    Y = i < 0 ? -1 : 1;
                return rt * V * Y
            }, [i, s]),
            W = E.useCallback(() => {
                const rt = N.current?.clientWidth ?? 0,
                    V = U.current?.getBoundingClientRect?.()?.width ?? 0;
                if (V > 0) {
                    _(Math.ceil(V));
                    const Y = Math.ceil(rt / V) + dr.COPY_HEADROOM;
                    q(Math.max(dr.MIN_COPIES, Y))
                }
            }, []);
        n3(W, [N, U], [a, h, c]), a3(U, W, [a, h, c]), i3(O, $, z, J, f);
        const Z = E.useMemo(() => ({
                "--logoloop-gap": `${h}px`,
                "--logoloop-logoHeight": `${c}px`,
                ...p && {
                    "--logoloop-fadeColor": p
                }
            }), [h, c, p]),
            st = E.useMemo(() => Yn("relative overflow-x-hidden group", "[--logoloop-gap:32px]", "[--logoloop-logoHeight:28px]", "[--logoloop-fadeColorAuto:#ffffff]", "dark:[--logoloop-fadeColorAuto:#0b0b0b]", m && "py-[calc(var(--logoloop-logoHeight)*0.1)]", b), [m, b]),
            yt = E.useCallback(() => {
                f && X(!0)
            }, [f]),
            jt = E.useCallback(() => {
                f && X(!1)
            }, [f]),
            Vt = E.useCallback((rt, V) => {
                const Y = "node" in rt,
                    P = Y ? v.jsx("span", {
                        className: Yn("inline-flex items-center", "motion-reduce:transition-none", m && "transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/item:scale-120"),
                        "aria-hidden": !!rt.href && !rt.ariaLabel,
                        children: rt.node
                    }) : v.jsx("img", {
                        className: Yn("h-[var(--logoloop-logoHeight)] w-auto block object-contain", "rounded-lg bg-white/90 p-2 ring-1 ring-gray-200 shadow-sm", "[-webkit-user-drag:none] pointer-events-none", "[image-rendering:-webkit-optimize-contrast]", "motion-reduce:transition-none", m && "transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] group-hover/item:scale-120"),
                        src: rt.src,
                        srcSet: rt.srcSet,
                        sizes: rt.sizes,
                        width: rt.width,
                        height: rt.height,
                        alt: rt.alt ?? "",
                        title: rt.title,
                        loading: "lazy",
                        decoding: "async",
                        draggable: !1
                    }),
                    ft = Y ? rt.ariaLabel ?? rt.title : rt.alt ?? rt.title,
                    A = rt.href ? v.jsx("a", {
                        className: Yn("inline-flex items-center no-underline rounded", "transition-opacity duration-200 ease-linear", "hover:opacity-80", "focus-visible:outline focus-visible:outline-current focus-visible:outline-offset-2"),
                        href: rt.href,
                        "aria-label": ft || "logo link",
                        target: "_blank",
                        rel: "noreferrer noopener",
                        children: P
                    }) : P;
                return v.jsx("li", {
                    className: Yn("flex-none mr-[var(--logoloop-gap)] text-[length:var(--logoloop-logoHeight)] leading-[1]", m && "overflow-visible group/item"),
                    role: "listitem",
                    children: A
                }, V)
            }, [m]),
            _e = E.useMemo(() => Array.from({
                length: B
            }, (rt, V) => v.jsx("ul", {
                className: "flex items-center",
                role: "list",
                "aria-hidden": V > 0,
                ref: V === 0 ? U : void 0,
                children: a.map((Y, P) => Vt(Y, `${V}-${P}`))
            }, `copy-${V}`)), [B, a, Vt]),
            Te = E.useMemo(() => ({
                width: e3(r) ?? "100%",
                ...Z,
                ...S
            }), [r, Z, S]);
        return v.jsxs("div", {
            ref: N,
            className: st,
            style: Te,
            role: "region",
            "aria-label": y,
            onMouseEnter: yt,
            onMouseLeave: jt,
            children: [d && v.jsxs(v.Fragment, {
                children: [v.jsx("div", {
                    "aria-hidden": !0,
                    className: Yn("pointer-events-none absolute inset-y-0 left-0 z-[1]", "w-[clamp(24px,8%,120px)]", "bg-[linear-gradient(to_right,var(--logoloop-fadeColor,var(--logoloop-fadeColorAuto))_0%,rgba(0,0,0,0)_100%)]")
                }), v.jsx("div", {
                    "aria-hidden": !0,
                    className: Yn("pointer-events-none absolute inset-y-0 right-0 z-[1]", "w-[clamp(24px,8%,120px)]", "bg-[linear-gradient(to_left,var(--logoloop-fadeColor,var(--logoloop-fadeColorAuto))_0%,rgba(0,0,0,0)_100%)]")
                })]
            }), v.jsx("div", {
                className: Yn("flex w-max will-change-transform select-none", "motion-reduce:transform-none"),
                ref: O,
                children: _e
            })]
        })
    });
Py.displayName = "LogoLoop";
const l3 = "/assets/Pic1.png",
    s3 = "/assets/Pic2.png",
    r3 = "/assets/Pic3.png",
    o3 = "/assets/Pic4.png",
    u3 = "/assets/Pic5.png",
    c3 = "/assets/Pic6.png",
    f3 = [{
        src: l3,
        alt: "Company 1",
        href: "https://www.facebook.com/olaclass.edu"
    }, {
        src: s3,
        alt: "Company 2",
        href: "https://www.facebook.com/olaclass.edu"
    }, {
        src: r3,
        alt: "Company 3",
        href: "https://www.facebook.com/olaclass.edu"
    }, {
        src: o3,
        alt: "Company 4",
        href: "https://www.facebook.com/olaclass.edu"
    }, {
        src: u3,
        alt: "Company 5",
        href: "https://www.facebook.com/olaclass.edu"
    }, {
        src: c3,
        alt: "Company 6",
        href: "https://www.facebook.com/olaclass.edu"
    }];

function h3() {
    return v.jsxs("section", {
        className: "container mx-auto px-6 md:px-10 lg:px-16 pt-2 pb-4",
        children: [v.jsx("h2", {
            className: "text-3xl md:text-4xl font-bold text-left mb-4",
            children: "Tin tức"
        }), v.jsx("div", {
            className: "relative overflow-hidden",
            children: v.jsx(Py, {
                logos: f3,
                speed: 110,
                direction: "left",
                logoHeight: 350,
                gap: 28,
                pauseOnHover: !0,
                scaleOnHover: !0,
                fadeOut: !0,
                fadeOutColor: "#ffffff",
                ariaLabel: "Technology partners"
            })
        })]
    })
}

function d3(a = {
    threshold: .2
}) {
    const i = E.useRef(null),
        [s, r] = E.useState(!1);
    return E.useEffect(() => {
        const c = i.current;
        if (!c) return;
        const h = new IntersectionObserver(f => {
            f.forEach(d => {
                r(d.isIntersecting)
            })
        }, a);
        return h.observe(c), () => {
            h.unobserve(c), h.disconnect()
        }
    }, [a]), {
        ref: i,
        inView: s
    }
}

function m3(a, {
    duration: i = 1500,
    start: s = 0,
    enabled: r = !1
} = {}) {
    const [c, h] = E.useState(s);
    return E.useEffect(() => {
        if (!r) {
            h(s);
            return
        }
        let f, d;
        const p = y => 1 - Math.pow(1 - y, 3),
            m = y => {
                d || (d = y);
                const b = Math.min((y - d) / i, 1),
                    S = p(b),
                    N = Math.round(s + (a - s) * S);
                h(N), b < 1 && (f = requestAnimationFrame(m))
            };
        return f = requestAnimationFrame(m), () => cancelAnimationFrame(f)
    }, [a, i, s, r]), c
}
const p3 = () => {
    const {
        ref: a,
        inView: i
    } = d3({
        threshold: .25
    }), {
        companies: s
    } = xi, r = E.useMemo(() => [{
        id: 1,
        target: 60,
        suffix: "+",
        title: "Job Offers",
        desc: "Số lượng offer công việc học viên nhận được từ các công ty hàng đầu",
        locale: "en-US",
        duration: 1400,
        icon: "💼",
        color: "from-blue-500 to-cyan-500"
    }, {
        id: 2,
        target: 13e3,
        suffix: " USD",
        title: "Mức lương cao nhất",
        desc: "Mức lương tháng cao nhất mà học viên đạt được sau khóa học",
        locale: "en-US",
        duration: 1700,
        icon: "💰",
        color: "from-green-500 to-emerald-500"
    }, {
        id: 3,
        target: 96,
        suffix: "%",
        title: "Tỷ lệ có việc làm",
        desc: "Học viên có việc làm trong vòng 6 tháng sau khi hoàn thành khóa học",
        locale: "en-US",
        duration: 1500,
        icon: "📈",
        color: "from-purple-500 to-pink-500"
    }, {
        id: 4,
        target: s.length,
        suffix: "+",
        title: "Đối tác tuyển dụng",
        desc: "Các công ty hàng đầu tin tưởng và tuyển dụng học viên OlaClass",
        locale: "en-US",
        duration: 1300,
        icon: "🏢",
        color: "from-orange-500 to-red-500"
    }], [s.length]), c = r.map(f => m3(f.target, {
        duration: f.duration,
        start: 0,
        enabled: i
    })), h = (f, d) => new Intl.NumberFormat(d).format(f);
    return v.jsx("section", {
        ref: a,
        className: "relative py-16 lg:py-24 bg-gradient-to-br from-blue-50 via-white to-purple-50",
        children: v.jsxs("div", {
            className: "container mx-auto px-4 sm:px-6 lg:px-8",
            children: [v.jsxs(Ct.div, {
                initial: {
                    opacity: 0,
                    y: 30
                },
                whileInView: {
                    opacity: 1,
                    y: 0
                },
                viewport: {
                    once: !0,
                    amount: .3
                },
                transition: {
                    duration: .6
                },
                className: "text-center mb-12 lg:mb-16",
                children: [v.jsx("h2", {
                    className: "text-4xl lg:text-5xl font-bold text-gray-900 mb-4",
                    children: "Thành tựu nổi bật"
                }), v.jsx("p", {
                    className: "text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed",
                    children: "Con số biết nói - Minh chứng cho chất lượng đào tạo và sự thành công của học viên OlaClass"
                })]
            }), v.jsxs("div", {
                className: "grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 items-center",
                children: [v.jsx(Ct.div, {
                    initial: {
                        opacity: 0,
                        x: -50
                    },
                    whileInView: {
                        opacity: 1,
                        x: 0
                    },
                    viewport: {
                        once: !0,
                        amount: .3
                    },
                    transition: {
                        duration: .8
                    },
                    className: "order-2 md:order-1",
                    children: v.jsxs("div", {
                        className: "relative mx-auto w-full max-w-lg",
                        children: [v.jsx("img", {
                            src: Ky,
                            alt: "Achievement illustration",
                            className: "w-full h-auto drop-shadow-2xl"
                        }), v.jsx("div", {
                            className: "absolute top-8 left-8 bg-white rounded-xl p-3 shadow-lg animate-bounce",
                            children: v.jsx("span", {
                                className: "text-2xl",
                                children: "🎯"
                            })
                        }), v.jsx("div", {
                            className: "absolute top-1/3 -right-4 bg-blue-500 text-white rounded-full p-3 shadow-lg animate-pulse",
                            children: v.jsx("span", {
                                className: "text-xl",
                                children: "📊"
                            })
                        }), v.jsx("div", {
                            className: "absolute bottom-12 left-12 bg-green-500 text-white rounded-xl p-3 shadow-lg",
                            children: v.jsx("span", {
                                className: "text-xl",
                                children: "✨"
                            })
                        })]
                    })
                }), v.jsxs("div", {
                    className: "order-1 md:order-2 space-y-6",
                    children: [v.jsx("div", {
                        className: "grid grid-cols-1 sm:grid-cols-2 gap-6",
                        children: r.map((f, d) => v.jsxs(Ct.div, {
                            initial: {
                                opacity: 0,
                                y: 30
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: !0,
                                amount: .3
                            },
                            transition: {
                                duration: .6,
                                delay: d * .1
                            },
                            className: "group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 hover:border-blue-200 transform hover:-translate-y-1",
                            children: [v.jsx("div", {
                                className: `w-12 h-12 bg-gradient-to-br ${f.color} rounded-xl flex items-center justify-center text-white text-xl mb-4 group-hover:scale-110 transition-transform duration-300`,
                                children: f.icon
                            }), v.jsxs("div", {
                                className: "flex items-baseline gap-2 mb-2",
                                children: [v.jsx("span", {
                                    className: "text-3xl lg:text-4xl font-bold text-gray-900",
                                    children: h(c[d], f.locale)
                                }), v.jsx("span", {
                                    className: "text-lg lg:text-xl font-semibold text-gray-600",
                                    children: f.suffix
                                })]
                            }), v.jsx("h3", {
                                className: "text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors",
                                children: f.title
                            }), v.jsx("p", {
                                className: "text-sm text-gray-600 leading-relaxed",
                                children: f.desc
                            })]
                        }, f.id))
                    }), v.jsxs(Ct.div, {
                        initial: {
                            opacity: 0,
                            y: 30
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0,
                            amount: .3
                        },
                        transition: {
                            duration: .6,
                            delay: .4
                        },
                        className: "bg-white rounded-2xl p-6 shadow-lg border border-gray-100",
                        children: [v.jsx("h4", {
                            className: "text-lg font-bold text-gray-900 mb-4 text-center",
                            children: "🏢 Đối tác tuyển dụng hàng đầu"
                        }), v.jsx("div", {
                            className: "flex flex-wrap justify-center items-center gap-4",
                            children: s.map((f, d) => v.jsx("span", {
                                className: "px-3 py-2 bg-gradient-to-r from-blue-50 to-purple-50 text-blue-800 rounded-lg text-sm font-medium border border-blue-100 hover:bg-gradient-to-r hover:from-blue-100 hover:to-purple-100 transition-colors",
                                children: f
                            }, d))
                        })]
                    })]
                })]
            })]
        })
    })
};

function g3() {
    return v.jsxs("main", {
        className: "overflow-x-hidden bg-white text-dark",
        children: [v.jsx(aS, {}), v.jsx("div", {
            id: "home",
            children: v.jsx(QE, {})
        }), v.jsx("div", {
            id: "services",
            children: v.jsx(JE, {})
        }), v.jsx("div", {
            id: "achievements",
            children: v.jsx(p3, {})
        }), v.jsx("div", {
            id: "team",
            children: v.jsx($E, {})
        }), v.jsx(h3, {}), v.jsx("div", {
            id: "contact",
            children: v.jsx(t3, {})
        })]
    })
}
Mb.createRoot(document.getElementById("root")).render(v.jsx(E.StrictMode, {
    children: v.jsx(B1, {
        children: v.jsx(g3, {})
    })
}));