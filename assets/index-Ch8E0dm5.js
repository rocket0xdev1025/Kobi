(function () {
  const l = document.createElement("link").relList;
  if (l && l.supports && l.supports("modulepreload")) return;
  for (const c of document.querySelectorAll('link[rel="modulepreload"]')) o(c);
  new MutationObserver((c) => {
    for (const d of c)
      if (d.type === "childList")
        for (const h of d.addedNodes)
          h.tagName === "LINK" && h.rel === "modulepreload" && o(h);
  }).observe(document, { childList: !0, subtree: !0 });
  function u(c) {
    const d = {};
    return (
      c.integrity && (d.integrity = c.integrity),
      c.referrerPolicy && (d.referrerPolicy = c.referrerPolicy),
      c.crossOrigin === "use-credentials"
        ? (d.credentials = "include")
        : c.crossOrigin === "anonymous"
        ? (d.credentials = "omit")
        : (d.credentials = "same-origin"),
      d
    );
  }
  function o(c) {
    if (c.ep) return;
    c.ep = !0;
    const d = u(c);
    fetch(c.href, d);
  }
})();
function V1(i) {
  return i && i.__esModule && Object.prototype.hasOwnProperty.call(i, "default")
    ? i.default
    : i;
}
var Or = { exports: {} },
  ul = {};
var Im;
function j1() {
  if (Im) return ul;
  Im = 1;
  var i = Symbol.for("react.transitional.element"),
    l = Symbol.for("react.fragment");
  function u(o, c, d) {
    var h = null;
    if (
      (d !== void 0 && (h = "" + d),
      c.key !== void 0 && (h = "" + c.key),
      "key" in c)
    ) {
      d = {};
      for (var y in c) y !== "key" && (d[y] = c[y]);
    } else d = c;
    return (
      (c = d.ref),
      { $$typeof: i, type: o, key: h, ref: c !== void 0 ? c : null, props: d }
    );
  }
  return (ul.Fragment = l), (ul.jsx = u), (ul.jsxs = u), ul;
}
var tp;
function N1() {
  return tp || ((tp = 1), (Or.exports = j1())), Or.exports;
}
var M = N1(),
  Rr = { exports: {} },
  ut = {};
var ep;
function _1() {
  if (ep) return ut;
  ep = 1;
  var i = Symbol.for("react.transitional.element"),
    l = Symbol.for("react.portal"),
    u = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    c = Symbol.for("react.profiler"),
    d = Symbol.for("react.consumer"),
    h = Symbol.for("react.context"),
    y = Symbol.for("react.forward_ref"),
    g = Symbol.for("react.suspense"),
    p = Symbol.for("react.memo"),
    v = Symbol.for("react.lazy"),
    S = Symbol.for("react.activity"),
    T = Symbol.iterator;
  function O(x) {
    return x === null || typeof x != "object"
      ? null
      : ((x = (T && x[T]) || x["@@iterator"]),
        typeof x == "function" ? x : null);
  }
  var j = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    L = Object.assign,
    X = {};
  function q(x, _, G) {
    (this.props = x),
      (this.context = _),
      (this.refs = X),
      (this.updater = G || j);
  }
  (q.prototype.isReactComponent = {}),
    (q.prototype.setState = function (x, _) {
      if (typeof x != "object" && typeof x != "function" && x != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, x, _, "setState");
    }),
    (q.prototype.forceUpdate = function (x) {
      this.updater.enqueueForceUpdate(this, x, "forceUpdate");
    });
  function Y() {}
  Y.prototype = q.prototype;
  function U(x, _, G) {
    (this.props = x),
      (this.context = _),
      (this.refs = X),
      (this.updater = G || j);
  }
  var F = (U.prototype = new Y());
  (F.constructor = U), L(F, q.prototype), (F.isPureReactComponent = !0);
  var k = Array.isArray;
  function lt() {}
  var $ = { H: null, A: null, T: null, S: null },
    tt = Object.prototype.hasOwnProperty;
  function At(x, _, G) {
    var Z = G.ref;
    return {
      $$typeof: i,
      type: x,
      key: _,
      ref: Z !== void 0 ? Z : null,
      props: G,
    };
  }
  function Vt(x, _) {
    return At(x.type, _, x.props);
  }
  function ne(x) {
    return typeof x == "object" && x !== null && x.$$typeof === i;
  }
  function zt(x) {
    var _ = { "=": "=0", ":": "=2" };
    return (
      "$" +
      x.replace(/[=:]/g, function (G) {
        return _[G];
      })
    );
  }
  var ge = /\/+/g;
  function se(x, _) {
    return typeof x == "object" && x !== null && x.key != null
      ? zt("" + x.key)
      : _.toString(36);
  }
  function ae(x) {
    switch (x.status) {
      case "fulfilled":
        return x.value;
      case "rejected":
        throw x.reason;
      default:
        switch (
          (typeof x.status == "string"
            ? x.then(lt, lt)
            : ((x.status = "pending"),
              x.then(
                function (_) {
                  x.status === "pending" &&
                    ((x.status = "fulfilled"), (x.value = _));
                },
                function (_) {
                  x.status === "pending" &&
                    ((x.status = "rejected"), (x.reason = _));
                }
              )),
          x.status)
        ) {
          case "fulfilled":
            return x.value;
          case "rejected":
            throw x.reason;
        }
    }
    throw x;
  }
  function R(x, _, G, Z, st) {
    var et = typeof x;
    (et === "undefined" || et === "boolean") && (x = null);
    var yt = !1;
    if (x === null) yt = !0;
    else
      switch (et) {
        case "bigint":
        case "string":
        case "number":
          yt = !0;
          break;
        case "object":
          switch (x.$$typeof) {
            case i:
            case l:
              yt = !0;
              break;
            case v:
              return (yt = x._init), R(yt(x._payload), _, G, Z, st);
          }
      }
    if (yt)
      return (
        (st = st(x)),
        (yt = Z === "" ? "." + se(x, 0) : Z),
        k(st)
          ? ((G = ""),
            yt != null && (G = yt.replace(ge, "$&/") + "/"),
            R(st, _, G, "", function (mi) {
              return mi;
            }))
          : st != null &&
            (ne(st) &&
              (st = Vt(
                st,
                G +
                  (st.key == null || (x && x.key === st.key)
                    ? ""
                    : ("" + st.key).replace(ge, "$&/") + "/") +
                  yt
              )),
            _.push(st)),
        1
      );
    yt = 0;
    var Nt = Z === "" ? "." : Z + ":";
    if (k(x))
      for (var bt = 0; bt < x.length; bt++)
        (Z = x[bt]), (et = Nt + se(Z, bt)), (yt += R(Z, _, G, et, st));
    else if (((bt = O(x)), typeof bt == "function"))
      for (x = bt.call(x), bt = 0; !(Z = x.next()).done; )
        (Z = Z.value), (et = Nt + se(Z, bt++)), (yt += R(Z, _, G, et, st));
    else if (et === "object") {
      if (typeof x.then == "function") return R(ae(x), _, G, Z, st);
      throw (
        ((_ = String(x)),
        Error(
          "Objects are not valid as a React child (found: " +
            (_ === "[object Object]"
              ? "object with keys {" + Object.keys(x).join(", ") + "}"
              : _) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    }
    return yt;
  }
  function H(x, _, G) {
    if (x == null) return x;
    var Z = [],
      st = 0;
    return (
      R(x, Z, "", "", function (et) {
        return _.call(G, et, st++);
      }),
      Z
    );
  }
  function K(x) {
    if (x._status === -1) {
      var _ = x._result;
      (_ = _()),
        _.then(
          function (G) {
            (x._status === 0 || x._status === -1) &&
              ((x._status = 1), (x._result = G));
          },
          function (G) {
            (x._status === 0 || x._status === -1) &&
              ((x._status = 2), (x._result = G));
          }
        ),
        x._status === -1 && ((x._status = 0), (x._result = _));
    }
    if (x._status === 1) return x._result.default;
    throw x._result;
  }
  var at =
      typeof reportError == "function"
        ? reportError
        : function (x) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var _ = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof x == "object" &&
                  x !== null &&
                  typeof x.message == "string"
                    ? String(x.message)
                    : String(x),
                error: x,
              });
              if (!window.dispatchEvent(_)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", x);
              return;
            }
            console.error(x);
          },
    ct = {
      map: H,
      forEach: function (x, _, G) {
        H(
          x,
          function () {
            _.apply(this, arguments);
          },
          G
        );
      },
      count: function (x) {
        var _ = 0;
        return (
          H(x, function () {
            _++;
          }),
          _
        );
      },
      toArray: function (x) {
        return (
          H(x, function (_) {
            return _;
          }) || []
        );
      },
      only: function (x) {
        if (!ne(x))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return x;
      },
    };
  return (
    (ut.Activity = S),
    (ut.Children = ct),
    (ut.Component = q),
    (ut.Fragment = u),
    (ut.Profiler = c),
    (ut.PureComponent = U),
    (ut.StrictMode = o),
    (ut.Suspense = g),
    (ut.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = $),
    (ut.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function (x) {
        return $.H.useMemoCache(x);
      },
    }),
    (ut.cache = function (x) {
      return function () {
        return x.apply(null, arguments);
      };
    }),
    (ut.cacheSignal = function () {
      return null;
    }),
    (ut.cloneElement = function (x, _, G) {
      if (x == null)
        throw Error(
          "The argument must be a React element, but you passed " + x + "."
        );
      var Z = L({}, x.props),
        st = x.key;
      if (_ != null)
        for (et in (_.key !== void 0 && (st = "" + _.key), _))
          !tt.call(_, et) ||
            et === "key" ||
            et === "__self" ||
            et === "__source" ||
            (et === "ref" && _.ref === void 0) ||
            (Z[et] = _[et]);
      var et = arguments.length - 2;
      if (et === 1) Z.children = G;
      else if (1 < et) {
        for (var yt = Array(et), Nt = 0; Nt < et; Nt++)
          yt[Nt] = arguments[Nt + 2];
        Z.children = yt;
      }
      return At(x.type, st, Z);
    }),
    (ut.createContext = function (x) {
      return (
        (x = {
          $$typeof: h,
          _currentValue: x,
          _currentValue2: x,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
        }),
        (x.Provider = x),
        (x.Consumer = { $$typeof: d, _context: x }),
        x
      );
    }),
    (ut.createElement = function (x, _, G) {
      var Z,
        st = {},
        et = null;
      if (_ != null)
        for (Z in (_.key !== void 0 && (et = "" + _.key), _))
          tt.call(_, Z) &&
            Z !== "key" &&
            Z !== "__self" &&
            Z !== "__source" &&
            (st[Z] = _[Z]);
      var yt = arguments.length - 2;
      if (yt === 1) st.children = G;
      else if (1 < yt) {
        for (var Nt = Array(yt), bt = 0; bt < yt; bt++)
          Nt[bt] = arguments[bt + 2];
        st.children = Nt;
      }
      if (x && x.defaultProps)
        for (Z in ((yt = x.defaultProps), yt))
          st[Z] === void 0 && (st[Z] = yt[Z]);
      return At(x, et, st);
    }),
    (ut.createRef = function () {
      return { current: null };
    }),
    (ut.forwardRef = function (x) {
      return { $$typeof: y, render: x };
    }),
    (ut.isValidElement = ne),
    (ut.lazy = function (x) {
      return { $$typeof: v, _payload: { _status: -1, _result: x }, _init: K };
    }),
    (ut.memo = function (x, _) {
      return { $$typeof: p, type: x, compare: _ === void 0 ? null : _ };
    }),
    (ut.startTransition = function (x) {
      var _ = $.T,
        G = {};
      $.T = G;
      try {
        var Z = x(),
          st = $.S;
        st !== null && st(G, Z),
          typeof Z == "object" &&
            Z !== null &&
            typeof Z.then == "function" &&
            Z.then(lt, at);
      } catch (et) {
        at(et);
      } finally {
        _ !== null && G.types !== null && (_.types = G.types), ($.T = _);
      }
    }),
    (ut.unstable_useCacheRefresh = function () {
      return $.H.useCacheRefresh();
    }),
    (ut.use = function (x) {
      return $.H.use(x);
    }),
    (ut.useActionState = function (x, _, G) {
      return $.H.useActionState(x, _, G);
    }),
    (ut.useCallback = function (x, _) {
      return $.H.useCallback(x, _);
    }),
    (ut.useContext = function (x) {
      return $.H.useContext(x);
    }),
    (ut.useDebugValue = function () {}),
    (ut.useDeferredValue = function (x, _) {
      return $.H.useDeferredValue(x, _);
    }),
    (ut.useEffect = function (x, _) {
      return $.H.useEffect(x, _);
    }),
    (ut.useEffectEvent = function (x) {
      return $.H.useEffectEvent(x);
    }),
    (ut.useId = function () {
      return $.H.useId();
    }),
    (ut.useImperativeHandle = function (x, _, G) {
      return $.H.useImperativeHandle(x, _, G);
    }),
    (ut.useInsertionEffect = function (x, _) {
      return $.H.useInsertionEffect(x, _);
    }),
    (ut.useLayoutEffect = function (x, _) {
      return $.H.useLayoutEffect(x, _);
    }),
    (ut.useMemo = function (x, _) {
      return $.H.useMemo(x, _);
    }),
    (ut.useOptimistic = function (x, _) {
      return $.H.useOptimistic(x, _);
    }),
    (ut.useReducer = function (x, _, G) {
      return $.H.useReducer(x, _, G);
    }),
    (ut.useRef = function (x) {
      return $.H.useRef(x);
    }),
    (ut.useState = function (x) {
      return $.H.useState(x);
    }),
    (ut.useSyncExternalStore = function (x, _, G) {
      return $.H.useSyncExternalStore(x, _, G);
    }),
    (ut.useTransition = function () {
      return $.H.useTransition();
    }),
    (ut.version = "19.2.4"),
    ut
  );
}
var np;
function uu() {
  return np || ((np = 1), (Rr.exports = _1())), Rr.exports;
}
var it = uu(),
  Vr = { exports: {} },
  ol = {},
  jr = { exports: {} },
  Nr = {};
var ap;
function B1() {
  return (
    ap ||
      ((ap = 1),
      (function (i) {
        function l(R, H) {
          var K = R.length;
          R.push(H);
          t: for (; 0 < K; ) {
            var at = (K - 1) >>> 1,
              ct = R[at];
            if (0 < c(ct, H)) (R[at] = H), (R[K] = ct), (K = at);
            else break t;
          }
        }
        function u(R) {
          return R.length === 0 ? null : R[0];
        }
        function o(R) {
          if (R.length === 0) return null;
          var H = R[0],
            K = R.pop();
          if (K !== H) {
            R[0] = K;
            t: for (var at = 0, ct = R.length, x = ct >>> 1; at < x; ) {
              var _ = 2 * (at + 1) - 1,
                G = R[_],
                Z = _ + 1,
                st = R[Z];
              if (0 > c(G, K))
                Z < ct && 0 > c(st, G)
                  ? ((R[at] = st), (R[Z] = K), (at = Z))
                  : ((R[at] = G), (R[_] = K), (at = _));
              else if (Z < ct && 0 > c(st, K))
                (R[at] = st), (R[Z] = K), (at = Z);
              else break t;
            }
          }
          return H;
        }
        function c(R, H) {
          var K = R.sortIndex - H.sortIndex;
          return K !== 0 ? K : R.id - H.id;
        }
        if (
          ((i.unstable_now = void 0),
          typeof performance == "object" &&
            typeof performance.now == "function")
        ) {
          var d = performance;
          i.unstable_now = function () {
            return d.now();
          };
        } else {
          var h = Date,
            y = h.now();
          i.unstable_now = function () {
            return h.now() - y;
          };
        }
        var g = [],
          p = [],
          v = 1,
          S = null,
          T = 3,
          O = !1,
          j = !1,
          L = !1,
          X = !1,
          q = typeof setTimeout == "function" ? setTimeout : null,
          Y = typeof clearTimeout == "function" ? clearTimeout : null,
          U = typeof setImmediate < "u" ? setImmediate : null;
        function F(R) {
          for (var H = u(p); H !== null; ) {
            if (H.callback === null) o(p);
            else if (H.startTime <= R)
              o(p), (H.sortIndex = H.expirationTime), l(g, H);
            else break;
            H = u(p);
          }
        }
        function k(R) {
          if (((L = !1), F(R), !j))
            if (u(g) !== null) (j = !0), lt || ((lt = !0), zt());
            else {
              var H = u(p);
              H !== null && ae(k, H.startTime - R);
            }
        }
        var lt = !1,
          $ = -1,
          tt = 5,
          At = -1;
        function Vt() {
          return X ? !0 : !(i.unstable_now() - At < tt);
        }
        function ne() {
          if (((X = !1), lt)) {
            var R = i.unstable_now();
            At = R;
            var H = !0;
            try {
              t: {
                (j = !1), L && ((L = !1), Y($), ($ = -1)), (O = !0);
                var K = T;
                try {
                  e: {
                    for (
                      F(R), S = u(g);
                      S !== null && !(S.expirationTime > R && Vt());

                    ) {
                      var at = S.callback;
                      if (typeof at == "function") {
                        (S.callback = null), (T = S.priorityLevel);
                        var ct = at(S.expirationTime <= R);
                        if (((R = i.unstable_now()), typeof ct == "function")) {
                          (S.callback = ct), F(R), (H = !0);
                          break e;
                        }
                        S === u(g) && o(g), F(R);
                      } else o(g);
                      S = u(g);
                    }
                    if (S !== null) H = !0;
                    else {
                      var x = u(p);
                      x !== null && ae(k, x.startTime - R), (H = !1);
                    }
                  }
                  break t;
                } finally {
                  (S = null), (T = K), (O = !1);
                }
                H = void 0;
              }
            } finally {
              H ? zt() : (lt = !1);
            }
          }
        }
        var zt;
        if (typeof U == "function")
          zt = function () {
            U(ne);
          };
        else if (typeof MessageChannel < "u") {
          var ge = new MessageChannel(),
            se = ge.port2;
          (ge.port1.onmessage = ne),
            (zt = function () {
              se.postMessage(null);
            });
        } else
          zt = function () {
            q(ne, 0);
          };
        function ae(R, H) {
          $ = q(function () {
            R(i.unstable_now());
          }, H);
        }
        (i.unstable_IdlePriority = 5),
          (i.unstable_ImmediatePriority = 1),
          (i.unstable_LowPriority = 4),
          (i.unstable_NormalPriority = 3),
          (i.unstable_Profiling = null),
          (i.unstable_UserBlockingPriority = 2),
          (i.unstable_cancelCallback = function (R) {
            R.callback = null;
          }),
          (i.unstable_forceFrameRate = function (R) {
            0 > R || 125 < R
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (tt = 0 < R ? Math.floor(1e3 / R) : 5);
          }),
          (i.unstable_getCurrentPriorityLevel = function () {
            return T;
          }),
          (i.unstable_next = function (R) {
            switch (T) {
              case 1:
              case 2:
              case 3:
                var H = 3;
                break;
              default:
                H = T;
            }
            var K = T;
            T = H;
            try {
              return R();
            } finally {
              T = K;
            }
          }),
          (i.unstable_requestPaint = function () {
            X = !0;
          }),
          (i.unstable_runWithPriority = function (R, H) {
            switch (R) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                R = 3;
            }
            var K = T;
            T = R;
            try {
              return H();
            } finally {
              T = K;
            }
          }),
          (i.unstable_scheduleCallback = function (R, H, K) {
            var at = i.unstable_now();
            switch (
              (typeof K == "object" && K !== null
                ? ((K = K.delay),
                  (K = typeof K == "number" && 0 < K ? at + K : at))
                : (K = at),
              R)
            ) {
              case 1:
                var ct = -1;
                break;
              case 2:
                ct = 250;
                break;
              case 5:
                ct = 1073741823;
                break;
              case 4:
                ct = 1e4;
                break;
              default:
                ct = 5e3;
            }
            return (
              (ct = K + ct),
              (R = {
                id: v++,
                callback: H,
                priorityLevel: R,
                startTime: K,
                expirationTime: ct,
                sortIndex: -1,
              }),
              K > at
                ? ((R.sortIndex = K),
                  l(p, R),
                  u(g) === null &&
                    R === u(p) &&
                    (L ? (Y($), ($ = -1)) : (L = !0), ae(k, K - at)))
                : ((R.sortIndex = ct),
                  l(g, R),
                  j || O || ((j = !0), lt || ((lt = !0), zt()))),
              R
            );
          }),
          (i.unstable_shouldYield = Vt),
          (i.unstable_wrapCallback = function (R) {
            var H = T;
            return function () {
              var K = T;
              T = H;
              try {
                return R.apply(this, arguments);
              } finally {
                T = K;
              }
            };
          });
      })(Nr)),
    Nr
  );
}
var ip;
function U1() {
  return ip || ((ip = 1), (jr.exports = B1())), jr.exports;
}
var _r = { exports: {} },
  ie = {};
var lp;
function L1() {
  if (lp) return ie;
  lp = 1;
  var i = uu();
  function l(g) {
    var p = "https://react.dev/errors/" + g;
    if (1 < arguments.length) {
      p += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var v = 2; v < arguments.length; v++)
        p += "&args[]=" + encodeURIComponent(arguments[v]);
    }
    return (
      "Minified React error #" +
      g +
      "; visit " +
      p +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function u() {}
  var o = {
      d: {
        f: u,
        r: function () {
          throw Error(l(522));
        },
        D: u,
        C: u,
        L: u,
        m: u,
        X: u,
        S: u,
        M: u,
      },
      p: 0,
      findDOMNode: null,
    },
    c = Symbol.for("react.portal");
  function d(g, p, v) {
    var S =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: c,
      key: S == null ? null : "" + S,
      children: g,
      containerInfo: p,
      implementation: v,
    };
  }
  var h = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(g, p) {
    if (g === "font") return "";
    if (typeof p == "string") return p === "use-credentials" ? p : "";
  }
  return (
    (ie.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o),
    (ie.createPortal = function (g, p) {
      var v =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!p || (p.nodeType !== 1 && p.nodeType !== 9 && p.nodeType !== 11))
        throw Error(l(299));
      return d(g, p, null, v);
    }),
    (ie.flushSync = function (g) {
      var p = h.T,
        v = o.p;
      try {
        if (((h.T = null), (o.p = 2), g)) return g();
      } finally {
        (h.T = p), (o.p = v), o.d.f();
      }
    }),
    (ie.preconnect = function (g, p) {
      typeof g == "string" &&
        (p
          ? ((p = p.crossOrigin),
            (p =
              typeof p == "string"
                ? p === "use-credentials"
                  ? p
                  : ""
                : void 0))
          : (p = null),
        o.d.C(g, p));
    }),
    (ie.prefetchDNS = function (g) {
      typeof g == "string" && o.d.D(g);
    }),
    (ie.preinit = function (g, p) {
      if (typeof g == "string" && p && typeof p.as == "string") {
        var v = p.as,
          S = y(v, p.crossOrigin),
          T = typeof p.integrity == "string" ? p.integrity : void 0,
          O = typeof p.fetchPriority == "string" ? p.fetchPriority : void 0;
        v === "style"
          ? o.d.S(g, typeof p.precedence == "string" ? p.precedence : void 0, {
              crossOrigin: S,
              integrity: T,
              fetchPriority: O,
            })
          : v === "script" &&
            o.d.X(g, {
              crossOrigin: S,
              integrity: T,
              fetchPriority: O,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
      }
    }),
    (ie.preinitModule = function (g, p) {
      if (typeof g == "string")
        if (typeof p == "object" && p !== null) {
          if (p.as == null || p.as === "script") {
            var v = y(p.as, p.crossOrigin);
            o.d.M(g, {
              crossOrigin: v,
              integrity: typeof p.integrity == "string" ? p.integrity : void 0,
              nonce: typeof p.nonce == "string" ? p.nonce : void 0,
            });
          }
        } else p == null && o.d.M(g);
    }),
    (ie.preload = function (g, p) {
      if (
        typeof g == "string" &&
        typeof p == "object" &&
        p !== null &&
        typeof p.as == "string"
      ) {
        var v = p.as,
          S = y(v, p.crossOrigin);
        o.d.L(g, v, {
          crossOrigin: S,
          integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          nonce: typeof p.nonce == "string" ? p.nonce : void 0,
          type: typeof p.type == "string" ? p.type : void 0,
          fetchPriority:
            typeof p.fetchPriority == "string" ? p.fetchPriority : void 0,
          referrerPolicy:
            typeof p.referrerPolicy == "string" ? p.referrerPolicy : void 0,
          imageSrcSet:
            typeof p.imageSrcSet == "string" ? p.imageSrcSet : void 0,
          imageSizes: typeof p.imageSizes == "string" ? p.imageSizes : void 0,
          media: typeof p.media == "string" ? p.media : void 0,
        });
      }
    }),
    (ie.preloadModule = function (g, p) {
      if (typeof g == "string")
        if (p) {
          var v = y(p.as, p.crossOrigin);
          o.d.m(g, {
            as: typeof p.as == "string" && p.as !== "script" ? p.as : void 0,
            crossOrigin: v,
            integrity: typeof p.integrity == "string" ? p.integrity : void 0,
          });
        } else o.d.m(g);
    }),
    (ie.requestFormReset = function (g) {
      o.d.r(g);
    }),
    (ie.unstable_batchedUpdates = function (g, p) {
      return g(p);
    }),
    (ie.useFormState = function (g, p, v) {
      return h.H.useFormState(g, p, v);
    }),
    (ie.useFormStatus = function () {
      return h.H.useHostTransitionStatus();
    }),
    (ie.version = "19.2.4"),
    ie
  );
}
var sp;
function H1() {
  if (sp) return _r.exports;
  sp = 1;
  function i() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (l) {
        console.error(l);
      }
  }
  return i(), (_r.exports = L1()), _r.exports;
}
var up;
function q1() {
  if (up) return ol;
  up = 1;
  var i = U1(),
    l = uu(),
    u = H1();
  function o(t) {
    var e = "https://react.dev/errors/" + t;
    if (1 < arguments.length) {
      e += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        e += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  function c(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function d(t) {
    var e = t,
      n = t;
    if (t.alternate) for (; e.return; ) e = e.return;
    else {
      t = e;
      do (e = t), (e.flags & 4098) !== 0 && (n = e.return), (t = e.return);
      while (t);
    }
    return e.tag === 3 ? n : null;
  }
  function h(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function y(t) {
    if (t.tag === 31) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function g(t) {
    if (d(t) !== t) throw Error(o(188));
  }
  function p(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = d(t)), e === null)) throw Error(o(188));
      return e !== t ? null : t;
    }
    for (var n = t, a = e; ; ) {
      var s = n.return;
      if (s === null) break;
      var r = s.alternate;
      if (r === null) {
        if (((a = s.return), a !== null)) {
          n = a;
          continue;
        }
        break;
      }
      if (s.child === r.child) {
        for (r = s.child; r; ) {
          if (r === n) return g(s), t;
          if (r === a) return g(s), e;
          r = r.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== a.return) (n = s), (a = r);
      else {
        for (var f = !1, m = s.child; m; ) {
          if (m === n) {
            (f = !0), (n = s), (a = r);
            break;
          }
          if (m === a) {
            (f = !0), (a = s), (n = r);
            break;
          }
          m = m.sibling;
        }
        if (!f) {
          for (m = r.child; m; ) {
            if (m === n) {
              (f = !0), (n = r), (a = s);
              break;
            }
            if (m === a) {
              (f = !0), (a = r), (n = s);
              break;
            }
            m = m.sibling;
          }
          if (!f) throw Error(o(189));
        }
      }
      if (n.alternate !== a) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? t : e;
  }
  function v(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t;
    for (t = t.child; t !== null; ) {
      if (((e = v(t)), e !== null)) return e;
      t = t.sibling;
    }
    return null;
  }
  var S = Object.assign,
    T = Symbol.for("react.element"),
    O = Symbol.for("react.transitional.element"),
    j = Symbol.for("react.portal"),
    L = Symbol.for("react.fragment"),
    X = Symbol.for("react.strict_mode"),
    q = Symbol.for("react.profiler"),
    Y = Symbol.for("react.consumer"),
    U = Symbol.for("react.context"),
    F = Symbol.for("react.forward_ref"),
    k = Symbol.for("react.suspense"),
    lt = Symbol.for("react.suspense_list"),
    $ = Symbol.for("react.memo"),
    tt = Symbol.for("react.lazy"),
    At = Symbol.for("react.activity"),
    Vt = Symbol.for("react.memo_cache_sentinel"),
    ne = Symbol.iterator;
  function zt(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (ne && t[ne]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var ge = Symbol.for("react.client.reference");
  function se(t) {
    if (t == null) return null;
    if (typeof t == "function")
      return t.$$typeof === ge ? null : t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case L:
        return "Fragment";
      case q:
        return "Profiler";
      case X:
        return "StrictMode";
      case k:
        return "Suspense";
      case lt:
        return "SuspenseList";
      case At:
        return "Activity";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case j:
          return "Portal";
        case U:
          return t.displayName || "Context";
        case Y:
          return (t._context.displayName || "Context") + ".Consumer";
        case F:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case $:
          return (
            (e = t.displayName || null), e !== null ? e : se(t.type) || "Memo"
          );
        case tt:
          (e = t._payload), (t = t._init);
          try {
            return se(t(e));
          } catch {}
      }
    return null;
  }
  var ae = Array.isArray,
    R = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    H = u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
    K = { pending: !1, data: null, method: null, action: null },
    at = [],
    ct = -1;
  function x(t) {
    return { current: t };
  }
  function _(t) {
    0 > ct || ((t.current = at[ct]), (at[ct] = null), ct--);
  }
  function G(t, e) {
    ct++, (at[ct] = t.current), (t.current = e);
  }
  var Z = x(null),
    st = x(null),
    et = x(null),
    yt = x(null);
  function Nt(t, e) {
    switch ((G(et, e), G(st, t), G(Z, null), e.nodeType)) {
      case 9:
      case 11:
        t = (t = e.documentElement) && (t = t.namespaceURI) ? xm(t) : 0;
        break;
      default:
        if (((t = e.tagName), (e = e.namespaceURI)))
          (e = xm(e)), (t = Am(e, t));
        else
          switch (t) {
            case "svg":
              t = 1;
              break;
            case "math":
              t = 2;
              break;
            default:
              t = 0;
          }
    }
    _(Z), G(Z, t);
  }
  function bt() {
    _(Z), _(st), _(et);
  }
  function mi(t) {
    t.memoizedState !== null && G(yt, t);
    var e = Z.current,
      n = Am(e, t.type);
    e !== n && (G(st, t), G(Z, n));
  }
  function El(t) {
    st.current === t && (_(Z), _(st)),
      yt.current === t && (_(yt), (al._currentValue = K));
  }
  var fu, Pc;
  function Fn(t) {
    if (fu === void 0)
      try {
        throw Error();
      } catch (n) {
        var e = n.stack.trim().match(/\n( *(at )?)/);
        (fu = (e && e[1]) || ""),
          (Pc =
            -1 <
            n.stack.indexOf(`
    at`)
              ? " (<anonymous>)"
              : -1 < n.stack.indexOf("@")
              ? "@unknown:0:0"
              : "");
      }
    return (
      `
` +
      fu +
      t +
      Pc
    );
  }
  var hu = !1;
  function du(t, e) {
    if (!t || hu) return "";
    hu = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function () {
          try {
            if (e) {
              var B = function () {
                throw Error();
              };
              if (
                (Object.defineProperty(B.prototype, "props", {
                  set: function () {
                    throw Error();
                  },
                }),
                typeof Reflect == "object" && Reflect.construct)
              ) {
                try {
                  Reflect.construct(B, []);
                } catch (z) {
                  var C = z;
                }
                Reflect.construct(t, [], B);
              } else {
                try {
                  B.call();
                } catch (z) {
                  C = z;
                }
                t.call(B.prototype);
              }
            } else {
              try {
                throw Error();
              } catch (z) {
                C = z;
              }
              (B = t()) &&
                typeof B.catch == "function" &&
                B.catch(function () {});
            }
          } catch (z) {
            if (z && C && typeof z.stack == "string") return [z.stack, C.stack];
          }
          return [null, null];
        },
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      s &&
        s.configurable &&
        Object.defineProperty(a.DetermineComponentFrameRoot, "name", {
          value: "DetermineComponentFrameRoot",
        });
      var r = a.DetermineComponentFrameRoot(),
        f = r[0],
        m = r[1];
      if (f && m) {
        var b = f.split(`
`),
          w = m.split(`
`);
        for (
          s = a = 0;
          a < b.length && !b[a].includes("DetermineComponentFrameRoot");

        )
          a++;
        for (; s < w.length && !w[s].includes("DetermineComponentFrameRoot"); )
          s++;
        if (a === b.length || s === w.length)
          for (
            a = b.length - 1, s = w.length - 1;
            1 <= a && 0 <= s && b[a] !== w[s];

          )
            s--;
        for (; 1 <= a && 0 <= s; a--, s--)
          if (b[a] !== w[s]) {
            if (a !== 1 || s !== 1)
              do
                if ((a--, s--, 0 > s || b[a] !== w[s])) {
                  var V =
                    `
` + b[a].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      V.includes("<anonymous>") &&
                      (V = V.replace("<anonymous>", t.displayName)),
                    V
                  );
                }
              while (1 <= a && 0 <= s);
            break;
          }
      }
    } finally {
      (hu = !1), (Error.prepareStackTrace = n);
    }
    return (n = t ? t.displayName || t.name : "") ? Fn(n) : "";
  }
  function rg(t, e) {
    switch (t.tag) {
      case 26:
      case 27:
      case 5:
        return Fn(t.type);
      case 16:
        return Fn("Lazy");
      case 13:
        return t.child !== e && e !== null
          ? Fn("Suspense Fallback")
          : Fn("Suspense");
      case 19:
        return Fn("SuspenseList");
      case 0:
      case 15:
        return du(t.type, !1);
      case 11:
        return du(t.type.render, !1);
      case 1:
        return du(t.type, !0);
      case 31:
        return Fn("Activity");
      default:
        return "";
    }
  }
  function $c(t) {
    try {
      var e = "",
        n = null;
      do (e += rg(t, n)), (n = t), (t = t.return);
      while (t);
      return e;
    } catch (a) {
      return (
        `
Error generating stack: ` +
        a.message +
        `
` +
        a.stack
      );
    }
  }
  var mu = Object.prototype.hasOwnProperty,
    pu = i.unstable_scheduleCallback,
    yu = i.unstable_cancelCallback,
    cg = i.unstable_shouldYield,
    fg = i.unstable_requestPaint,
    ve = i.unstable_now,
    hg = i.unstable_getCurrentPriorityLevel,
    Ic = i.unstable_ImmediatePriority,
    tf = i.unstable_UserBlockingPriority,
    Ml = i.unstable_NormalPriority,
    dg = i.unstable_LowPriority,
    ef = i.unstable_IdlePriority,
    mg = i.log,
    pg = i.unstable_setDisableYieldValue,
    pi = null,
    Se = null;
  function bn(t) {
    if (
      (typeof mg == "function" && pg(t),
      Se && typeof Se.setStrictMode == "function")
    )
      try {
        Se.setStrictMode(pi, t);
      } catch {}
  }
  var be = Math.clz32 ? Math.clz32 : vg,
    yg = Math.log,
    gg = Math.LN2;
  function vg(t) {
    return (t >>>= 0), t === 0 ? 32 : (31 - ((yg(t) / gg) | 0)) | 0;
  }
  var Dl = 256,
    wl = 262144,
    Cl = 4194304;
  function Wn(t) {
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
        return t & 261888;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t & 3932160;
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
        return t;
    }
  }
  function zl(t, e, n) {
    var a = t.pendingLanes;
    if (a === 0) return 0;
    var s = 0,
      r = t.suspendedLanes,
      f = t.pingedLanes;
    t = t.warmLanes;
    var m = a & 134217727;
    return (
      m !== 0
        ? ((a = m & ~r),
          a !== 0
            ? (s = Wn(a))
            : ((f &= m),
              f !== 0
                ? (s = Wn(f))
                : n || ((n = m & ~t), n !== 0 && (s = Wn(n)))))
        : ((m = a & ~r),
          m !== 0
            ? (s = Wn(m))
            : f !== 0
            ? (s = Wn(f))
            : n || ((n = a & ~t), n !== 0 && (s = Wn(n)))),
      s === 0
        ? 0
        : e !== 0 &&
          e !== s &&
          (e & r) === 0 &&
          ((r = s & -s),
          (n = e & -e),
          r >= n || (r === 32 && (n & 4194048) !== 0))
        ? e
        : s
    );
  }
  function yi(t, e) {
    return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0;
  }
  function Sg(t, e) {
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
        return -1;
    }
  }
  function nf() {
    var t = Cl;
    return (Cl <<= 1), (Cl & 62914560) === 0 && (Cl = 4194304), t;
  }
  function gu(t) {
    for (var e = [], n = 0; 31 > n; n++) e.push(t);
    return e;
  }
  function gi(t, e) {
    (t.pendingLanes |= e),
      e !== 268435456 &&
        ((t.suspendedLanes = 0), (t.pingedLanes = 0), (t.warmLanes = 0));
  }
  function bg(t, e, n, a, s, r) {
    var f = t.pendingLanes;
    (t.pendingLanes = n),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.warmLanes = 0),
      (t.expiredLanes &= n),
      (t.entangledLanes &= n),
      (t.errorRecoveryDisabledLanes &= n),
      (t.shellSuspendCounter = 0);
    var m = t.entanglements,
      b = t.expirationTimes,
      w = t.hiddenUpdates;
    for (n = f & ~n; 0 < n; ) {
      var V = 31 - be(n),
        B = 1 << V;
      (m[V] = 0), (b[V] = -1);
      var C = w[V];
      if (C !== null)
        for (w[V] = null, V = 0; V < C.length; V++) {
          var z = C[V];
          z !== null && (z.lane &= -536870913);
        }
      n &= ~B;
    }
    a !== 0 && af(t, a, 0),
      r !== 0 && s === 0 && t.tag !== 0 && (t.suspendedLanes |= r & ~(f & ~e));
  }
  function af(t, e, n) {
    (t.pendingLanes |= e), (t.suspendedLanes &= ~e);
    var a = 31 - be(e);
    (t.entangledLanes |= e),
      (t.entanglements[a] = t.entanglements[a] | 1073741824 | (n & 261930));
  }
  function lf(t, e) {
    var n = (t.entangledLanes |= e);
    for (t = t.entanglements; n; ) {
      var a = 31 - be(n),
        s = 1 << a;
      (s & e) | (t[a] & e) && (t[a] |= e), (n &= ~s);
    }
  }
  function sf(t, e) {
    var n = e & -e;
    return (
      (n = (n & 42) !== 0 ? 1 : vu(n)),
      (n & (t.suspendedLanes | e)) !== 0 ? 0 : n
    );
  }
  function vu(t) {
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
        t = 0;
    }
    return t;
  }
  function Su(t) {
    return (
      (t &= -t),
      2 < t ? (8 < t ? ((t & 134217727) !== 0 ? 32 : 268435456) : 8) : 2
    );
  }
  function uf() {
    var t = H.p;
    return t !== 0 ? t : ((t = window.event), t === void 0 ? 32 : Qm(t.type));
  }
  function of(t, e) {
    var n = H.p;
    try {
      return (H.p = t), e();
    } finally {
      H.p = n;
    }
  }
  var Tn = Math.random().toString(36).slice(2),
    Wt = "__reactFiber$" + Tn,
    ce = "__reactProps$" + Tn,
    Sa = "__reactContainer$" + Tn,
    bu = "__reactEvents$" + Tn,
    Tg = "__reactListeners$" + Tn,
    xg = "__reactHandles$" + Tn,
    rf = "__reactResources$" + Tn,
    vi = "__reactMarker$" + Tn;
  function Tu(t) {
    delete t[Wt], delete t[ce], delete t[bu], delete t[Tg], delete t[xg];
  }
  function ba(t) {
    var e = t[Wt];
    if (e) return e;
    for (var n = t.parentNode; n; ) {
      if ((e = n[Sa] || n[Wt])) {
        if (
          ((n = e.alternate),
          e.child !== null || (n !== null && n.child !== null))
        )
          for (t = Om(t); t !== null; ) {
            if ((n = t[Wt])) return n;
            t = Om(t);
          }
        return e;
      }
      (t = n), (n = t.parentNode);
    }
    return null;
  }
  function Ta(t) {
    if ((t = t[Wt] || t[Sa])) {
      var e = t.tag;
      if (
        e === 5 ||
        e === 6 ||
        e === 13 ||
        e === 31 ||
        e === 26 ||
        e === 27 ||
        e === 3
      )
        return t;
    }
    return null;
  }
  function Si(t) {
    var e = t.tag;
    if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
    throw Error(o(33));
  }
  function xa(t) {
    var e = t[rf];
    return (
      e ||
        (e = t[rf] =
          { hoistableStyles: new Map(), hoistableScripts: new Map() }),
      e
    );
  }
  function kt(t) {
    t[vi] = !0;
  }
  var cf = new Set(),
    ff = {};
  function Pn(t, e) {
    Aa(t, e), Aa(t + "Capture", e);
  }
  function Aa(t, e) {
    for (ff[t] = e, t = 0; t < e.length; t++) cf.add(e[t]);
  }
  var Ag = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ),
    hf = {},
    df = {};
  function Eg(t) {
    return mu.call(df, t)
      ? !0
      : mu.call(hf, t)
      ? !1
      : Ag.test(t)
      ? (df[t] = !0)
      : ((hf[t] = !0), !1);
  }
  function Ol(t, e, n) {
    if (Eg(e))
      if (n === null) t.removeAttribute(e);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            t.removeAttribute(e);
            return;
          case "boolean":
            var a = e.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              t.removeAttribute(e);
              return;
            }
        }
        t.setAttribute(e, "" + n);
      }
  }
  function Rl(t, e, n) {
    if (n === null) t.removeAttribute(e);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(e);
          return;
      }
      t.setAttribute(e, "" + n);
    }
  }
  function tn(t, e, n, a) {
    if (a === null) t.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          t.removeAttribute(n);
          return;
      }
      t.setAttributeNS(e, n, "" + a);
    }
  }
  function Ce(t) {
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
        return "";
    }
  }
  function mf(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function Mg(t, e, n) {
    var a = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
    if (
      !t.hasOwnProperty(e) &&
      typeof a < "u" &&
      typeof a.get == "function" &&
      typeof a.set == "function"
    ) {
      var s = a.get,
        r = a.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return s.call(this);
          },
          set: function (f) {
            (n = "" + f), r.call(this, f);
          },
        }),
        Object.defineProperty(t, e, { enumerable: a.enumerable }),
        {
          getValue: function () {
            return n;
          },
          setValue: function (f) {
            n = "" + f;
          },
          stopTracking: function () {
            (t._valueTracker = null), delete t[e];
          },
        }
      );
    }
  }
  function xu(t) {
    if (!t._valueTracker) {
      var e = mf(t) ? "checked" : "value";
      t._valueTracker = Mg(t, e, "" + t[e]);
    }
  }
  function pf(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var n = e.getValue(),
      a = "";
    return (
      t && (a = mf(t) ? (t.checked ? "true" : "false") : t.value),
      (t = a),
      t !== n ? (e.setValue(t), !0) : !1
    );
  }
  function Vl(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  var Dg = /[\n"\\]/g;
  function ze(t) {
    return t.replace(Dg, function (e) {
      return "\\" + e.charCodeAt(0).toString(16) + " ";
    });
  }
  function Au(t, e, n, a, s, r, f, m) {
    (t.name = ""),
      f != null &&
      typeof f != "function" &&
      typeof f != "symbol" &&
      typeof f != "boolean"
        ? (t.type = f)
        : t.removeAttribute("type"),
      e != null
        ? f === "number"
          ? ((e === 0 && t.value === "") || t.value != e) &&
            (t.value = "" + Ce(e))
          : t.value !== "" + Ce(e) && (t.value = "" + Ce(e))
        : (f !== "submit" && f !== "reset") || t.removeAttribute("value"),
      e != null
        ? Eu(t, f, Ce(e))
        : n != null
        ? Eu(t, f, Ce(n))
        : a != null && t.removeAttribute("value"),
      s == null && r != null && (t.defaultChecked = !!r),
      s != null &&
        (t.checked = s && typeof s != "function" && typeof s != "symbol"),
      m != null &&
      typeof m != "function" &&
      typeof m != "symbol" &&
      typeof m != "boolean"
        ? (t.name = "" + Ce(m))
        : t.removeAttribute("name");
  }
  function yf(t, e, n, a, s, r, f, m) {
    if (
      (r != null &&
        typeof r != "function" &&
        typeof r != "symbol" &&
        typeof r != "boolean" &&
        (t.type = r),
      e != null || n != null)
    ) {
      if (!((r !== "submit" && r !== "reset") || e != null)) {
        xu(t);
        return;
      }
      (n = n != null ? "" + Ce(n) : ""),
        (e = e != null ? "" + Ce(e) : n),
        m || e === t.value || (t.value = e),
        (t.defaultValue = e);
    }
    (a = a ?? s),
      (a = typeof a != "function" && typeof a != "symbol" && !!a),
      (t.checked = m ? t.checked : !!a),
      (t.defaultChecked = !!a),
      f != null &&
        typeof f != "function" &&
        typeof f != "symbol" &&
        typeof f != "boolean" &&
        (t.name = f),
      xu(t);
  }
  function Eu(t, e, n) {
    (e === "number" && Vl(t.ownerDocument) === t) ||
      t.defaultValue === "" + n ||
      (t.defaultValue = "" + n);
  }
  function Ea(t, e, n, a) {
    if (((t = t.options), e)) {
      e = {};
      for (var s = 0; s < n.length; s++) e["$" + n[s]] = !0;
      for (n = 0; n < t.length; n++)
        (s = e.hasOwnProperty("$" + t[n].value)),
          t[n].selected !== s && (t[n].selected = s),
          s && a && (t[n].defaultSelected = !0);
    } else {
      for (n = "" + Ce(n), e = null, s = 0; s < t.length; s++) {
        if (t[s].value === n) {
          (t[s].selected = !0), a && (t[s].defaultSelected = !0);
          return;
        }
        e !== null || t[s].disabled || (e = t[s]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function gf(t, e, n) {
    if (
      e != null &&
      ((e = "" + Ce(e)), e !== t.value && (t.value = e), n == null)
    ) {
      t.defaultValue !== e && (t.defaultValue = e);
      return;
    }
    t.defaultValue = n != null ? "" + Ce(n) : "";
  }
  function vf(t, e, n, a) {
    if (e == null) {
      if (a != null) {
        if (n != null) throw Error(o(92));
        if (ae(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), (e = n);
    }
    (n = Ce(e)),
      (t.defaultValue = n),
      (a = t.textContent),
      a === n && a !== "" && a !== null && (t.value = a),
      xu(t);
  }
  function Ma(t, e) {
    if (e) {
      var n = t.firstChild;
      if (n && n === t.lastChild && n.nodeType === 3) {
        n.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var wg = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Sf(t, e, n) {
    var a = e.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === ""
      ? a
        ? t.setProperty(e, "")
        : e === "float"
        ? (t.cssFloat = "")
        : (t[e] = "")
      : a
      ? t.setProperty(e, n)
      : typeof n != "number" || n === 0 || wg.has(e)
      ? e === "float"
        ? (t.cssFloat = n)
        : (t[e] = ("" + n).trim())
      : (t[e] = n + "px");
  }
  function bf(t, e, n) {
    if (e != null && typeof e != "object") throw Error(o(62));
    if (((t = t.style), n != null)) {
      for (var a in n)
        !n.hasOwnProperty(a) ||
          (e != null && e.hasOwnProperty(a)) ||
          (a.indexOf("--") === 0
            ? t.setProperty(a, "")
            : a === "float"
            ? (t.cssFloat = "")
            : (t[a] = ""));
      for (var s in e)
        (a = e[s]), e.hasOwnProperty(s) && n[s] !== a && Sf(t, s, a);
    } else for (var r in e) e.hasOwnProperty(r) && Sf(t, r, e[r]);
  }
  function Mu(t) {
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
        return !0;
    }
  }
  var Cg = new Map([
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
      ["xHeight", "x-height"],
    ]),
    zg =
      /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function jl(t) {
    return zg.test("" + t)
      ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')"
      : t;
  }
  function en() {}
  var Du = null;
  function wu(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var Da = null,
    wa = null;
  function Tf(t) {
    var e = Ta(t);
    if (e && (t = e.stateNode)) {
      var n = t[ce] || null;
      t: switch (((t = e.stateNode), e.type)) {
        case "input":
          if (
            (Au(
              t,
              n.value,
              n.defaultValue,
              n.defaultValue,
              n.checked,
              n.defaultChecked,
              n.type,
              n.name
            ),
            (e = n.name),
            n.type === "radio" && e != null)
          ) {
            for (n = t; n.parentNode; ) n = n.parentNode;
            for (
              n = n.querySelectorAll(
                'input[name="' + ze("" + e) + '"][type="radio"]'
              ),
                e = 0;
              e < n.length;
              e++
            ) {
              var a = n[e];
              if (a !== t && a.form === t.form) {
                var s = a[ce] || null;
                if (!s) throw Error(o(90));
                Au(
                  a,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name
                );
              }
            }
            for (e = 0; e < n.length; e++)
              (a = n[e]), a.form === t.form && pf(a);
          }
          break t;
        case "textarea":
          gf(t, n.value, n.defaultValue);
          break t;
        case "select":
          (e = n.value), e != null && Ea(t, !!n.multiple, e, !1);
      }
    }
  }
  var Cu = !1;
  function xf(t, e, n) {
    if (Cu) return t(e, n);
    Cu = !0;
    try {
      var a = t(e);
      return a;
    } finally {
      if (
        ((Cu = !1),
        (Da !== null || wa !== null) &&
          (bs(), Da && ((e = Da), (t = wa), (wa = Da = null), Tf(e), t)))
      )
        for (e = 0; e < t.length; e++) Tf(t[e]);
    }
  }
  function bi(t, e) {
    var n = t.stateNode;
    if (n === null) return null;
    var a = n[ce] || null;
    if (a === null) return null;
    n = a[e];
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
        (a = !a.disabled) ||
          ((t = t.type),
          (a = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !a);
        break t;
      default:
        t = !1;
    }
    if (t) return null;
    if (n && typeof n != "function") throw Error(o(231, e, typeof n));
    return n;
  }
  var nn = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    zu = !1;
  if (nn)
    try {
      var Ti = {};
      Object.defineProperty(Ti, "passive", {
        get: function () {
          zu = !0;
        },
      }),
        window.addEventListener("test", Ti, Ti),
        window.removeEventListener("test", Ti, Ti);
    } catch {
      zu = !1;
    }
  var xn = null,
    Ou = null,
    Nl = null;
  function Af() {
    if (Nl) return Nl;
    var t,
      e = Ou,
      n = e.length,
      a,
      s = "value" in xn ? xn.value : xn.textContent,
      r = s.length;
    for (t = 0; t < n && e[t] === s[t]; t++);
    var f = n - t;
    for (a = 1; a <= f && e[n - a] === s[r - a]; a++);
    return (Nl = s.slice(t, 1 < a ? 1 - a : void 0));
  }
  function _l(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function Bl() {
    return !0;
  }
  function Ef() {
    return !1;
  }
  function fe(t) {
    function e(n, a, s, r, f) {
      (this._reactName = n),
        (this._targetInst = s),
        (this.type = a),
        (this.nativeEvent = r),
        (this.target = f),
        (this.currentTarget = null);
      for (var m in t)
        t.hasOwnProperty(m) && ((n = t[m]), (this[m] = n ? n(r) : r[m]));
      return (
        (this.isDefaultPrevented = (
          r.defaultPrevented != null ? r.defaultPrevented : r.returnValue === !1
        )
          ? Bl
          : Ef),
        (this.isPropagationStopped = Ef),
        this
      );
    }
    return (
      S(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var n = this.nativeEvent;
          n &&
            (n.preventDefault
              ? n.preventDefault()
              : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            (this.isDefaultPrevented = Bl));
        },
        stopPropagation: function () {
          var n = this.nativeEvent;
          n &&
            (n.stopPropagation
              ? n.stopPropagation()
              : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            (this.isPropagationStopped = Bl));
        },
        persist: function () {},
        isPersistent: Bl,
      }),
      e
    );
  }
  var $n = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Ul = fe($n),
    xi = S({}, $n, { view: 0, detail: 0 }),
    Og = fe(xi),
    Ru,
    Vu,
    Ai,
    Ll = S({}, xi, {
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
      getModifierState: Nu,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== Ai &&
              (Ai && t.type === "mousemove"
                ? ((Ru = t.screenX - Ai.screenX), (Vu = t.screenY - Ai.screenY))
                : (Vu = Ru = 0),
              (Ai = t)),
            Ru);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : Vu;
      },
    }),
    Mf = fe(Ll),
    Rg = S({}, Ll, { dataTransfer: 0 }),
    Vg = fe(Rg),
    jg = S({}, xi, { relatedTarget: 0 }),
    ju = fe(jg),
    Ng = S({}, $n, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    _g = fe(Ng),
    Bg = S({}, $n, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    Ug = fe(Bg),
    Lg = S({}, $n, { data: 0 }),
    Df = fe(Lg),
    Hg = {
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
      MozPrintableKey: "Unidentified",
    },
    qg = {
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
      224: "Meta",
    },
    Yg = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function Gg(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = Yg[t])
      ? !!e[t]
      : !1;
  }
  function Nu() {
    return Gg;
  }
  var Xg = S({}, xi, {
      key: function (t) {
        if (t.key) {
          var e = Hg[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = _l(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
          ? qg[t.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Nu,
      charCode: function (t) {
        return t.type === "keypress" ? _l(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? _l(t)
          : t.type === "keydown" || t.type === "keyup"
          ? t.keyCode
          : 0;
      },
    }),
    Kg = fe(Xg),
    Zg = S({}, Ll, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    wf = fe(Zg),
    Qg = S({}, xi, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Nu,
    }),
    Jg = fe(Qg),
    kg = S({}, $n, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    Fg = fe(kg),
    Wg = S({}, Ll, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
          ? -t.wheelDeltaX
          : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
          ? -t.wheelDeltaY
          : "wheelDelta" in t
          ? -t.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    Pg = fe(Wg),
    $g = S({}, $n, { newState: 0, oldState: 0 }),
    Ig = fe($g),
    tv = [9, 13, 27, 32],
    _u = nn && "CompositionEvent" in window,
    Ei = null;
  nn && "documentMode" in document && (Ei = document.documentMode);
  var ev = nn && "TextEvent" in window && !Ei,
    Cf = nn && (!_u || (Ei && 8 < Ei && 11 >= Ei)),
    zf = " ",
    Of = !1;
  function Rf(t, e) {
    switch (t) {
      case "keyup":
        return tv.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function Vf(t) {
    return (t = t.detail), typeof t == "object" && "data" in t ? t.data : null;
  }
  var Ca = !1;
  function nv(t, e) {
    switch (t) {
      case "compositionend":
        return Vf(e);
      case "keypress":
        return e.which !== 32 ? null : ((Of = !0), zf);
      case "textInput":
        return (t = e.data), t === zf && Of ? null : t;
      default:
        return null;
    }
  }
  function av(t, e) {
    if (Ca)
      return t === "compositionend" || (!_u && Rf(t, e))
        ? ((t = Af()), (Nl = Ou = xn = null), (Ca = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return Cf && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var iv = {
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
    week: !0,
  };
  function jf(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!iv[t.type] : e === "textarea";
  }
  function Nf(t, e, n, a) {
    Da ? (wa ? wa.push(a) : (wa = [a])) : (Da = a),
      (e = ws(e, "onChange")),
      0 < e.length &&
        ((n = new Ul("onChange", "change", null, n, a)),
        t.push({ event: n, listeners: e }));
  }
  var Mi = null,
    Di = null;
  function lv(t) {
    ym(t, 0);
  }
  function Hl(t) {
    var e = Si(t);
    if (pf(e)) return t;
  }
  function _f(t, e) {
    if (t === "change") return e;
  }
  var Bf = !1;
  if (nn) {
    var Bu;
    if (nn) {
      var Uu = "oninput" in document;
      if (!Uu) {
        var Uf = document.createElement("div");
        Uf.setAttribute("oninput", "return;"),
          (Uu = typeof Uf.oninput == "function");
      }
      Bu = Uu;
    } else Bu = !1;
    Bf = Bu && (!document.documentMode || 9 < document.documentMode);
  }
  function Lf() {
    Mi && (Mi.detachEvent("onpropertychange", Hf), (Di = Mi = null));
  }
  function Hf(t) {
    if (t.propertyName === "value" && Hl(Di)) {
      var e = [];
      Nf(e, Di, t, wu(t)), xf(lv, e);
    }
  }
  function sv(t, e, n) {
    t === "focusin"
      ? (Lf(), (Mi = e), (Di = n), Mi.attachEvent("onpropertychange", Hf))
      : t === "focusout" && Lf();
  }
  function uv(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return Hl(Di);
  }
  function ov(t, e) {
    if (t === "click") return Hl(e);
  }
  function rv(t, e) {
    if (t === "input" || t === "change") return Hl(e);
  }
  function cv(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var Te = typeof Object.is == "function" ? Object.is : cv;
  function wi(t, e) {
    if (Te(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var n = Object.keys(t),
      a = Object.keys(e);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var s = n[a];
      if (!mu.call(e, s) || !Te(t[s], e[s])) return !1;
    }
    return !0;
  }
  function qf(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function Yf(t, e) {
    var n = qf(t);
    t = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (((a = t + n.textContent.length), t <= e && a >= e))
          return { node: n, offset: e - t };
        t = a;
      }
      t: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break t;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = qf(n);
    }
  }
  function Gf(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
        ? !1
        : e && e.nodeType === 3
        ? Gf(t, e.parentNode)
        : "contains" in t
        ? t.contains(e)
        : t.compareDocumentPosition
        ? !!(t.compareDocumentPosition(e) & 16)
        : !1
      : !1;
  }
  function Xf(t) {
    t =
      t != null &&
      t.ownerDocument != null &&
      t.ownerDocument.defaultView != null
        ? t.ownerDocument.defaultView
        : window;
    for (var e = Vl(t.document); e instanceof t.HTMLIFrameElement; ) {
      try {
        var n = typeof e.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) t = e.contentWindow;
      else break;
      e = Vl(t.document);
    }
    return e;
  }
  function Lu(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  var fv = nn && "documentMode" in document && 11 >= document.documentMode,
    za = null,
    Hu = null,
    Ci = null,
    qu = !1;
  function Kf(t, e, n) {
    var a =
      n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    qu ||
      za == null ||
      za !== Vl(a) ||
      ((a = za),
      "selectionStart" in a && Lu(a)
        ? (a = { start: a.selectionStart, end: a.selectionEnd })
        : ((a = (
            (a.ownerDocument && a.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (a = {
            anchorNode: a.anchorNode,
            anchorOffset: a.anchorOffset,
            focusNode: a.focusNode,
            focusOffset: a.focusOffset,
          })),
      (Ci && wi(Ci, a)) ||
        ((Ci = a),
        (a = ws(Hu, "onSelect")),
        0 < a.length &&
          ((e = new Ul("onSelect", "select", null, e, n)),
          t.push({ event: e, listeners: a }),
          (e.target = za))));
  }
  function In(t, e) {
    var n = {};
    return (
      (n[t.toLowerCase()] = e.toLowerCase()),
      (n["Webkit" + t] = "webkit" + e),
      (n["Moz" + t] = "moz" + e),
      n
    );
  }
  var Oa = {
      animationend: In("Animation", "AnimationEnd"),
      animationiteration: In("Animation", "AnimationIteration"),
      animationstart: In("Animation", "AnimationStart"),
      transitionrun: In("Transition", "TransitionRun"),
      transitionstart: In("Transition", "TransitionStart"),
      transitioncancel: In("Transition", "TransitionCancel"),
      transitionend: In("Transition", "TransitionEnd"),
    },
    Yu = {},
    Zf = {};
  nn &&
    ((Zf = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Oa.animationend.animation,
      delete Oa.animationiteration.animation,
      delete Oa.animationstart.animation),
    "TransitionEvent" in window || delete Oa.transitionend.transition);
  function ta(t) {
    if (Yu[t]) return Yu[t];
    if (!Oa[t]) return t;
    var e = Oa[t],
      n;
    for (n in e) if (e.hasOwnProperty(n) && n in Zf) return (Yu[t] = e[n]);
    return t;
  }
  var Qf = ta("animationend"),
    Jf = ta("animationiteration"),
    kf = ta("animationstart"),
    hv = ta("transitionrun"),
    dv = ta("transitionstart"),
    mv = ta("transitioncancel"),
    Ff = ta("transitionend"),
    Wf = new Map(),
    Gu =
      "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  Gu.push("scrollEnd");
  function qe(t, e) {
    Wf.set(t, e), Pn(e, [t]);
  }
  var ql =
      typeof reportError == "function"
        ? reportError
        : function (t) {
            if (
              typeof window == "object" &&
              typeof window.ErrorEvent == "function"
            ) {
              var e = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message:
                  typeof t == "object" &&
                  t !== null &&
                  typeof t.message == "string"
                    ? String(t.message)
                    : String(t),
                error: t,
              });
              if (!window.dispatchEvent(e)) return;
            } else if (
              typeof process == "object" &&
              typeof process.emit == "function"
            ) {
              process.emit("uncaughtException", t);
              return;
            }
            console.error(t);
          },
    Oe = [],
    Ra = 0,
    Xu = 0;
  function Yl() {
    for (var t = Ra, e = (Xu = Ra = 0); e < t; ) {
      var n = Oe[e];
      Oe[e++] = null;
      var a = Oe[e];
      Oe[e++] = null;
      var s = Oe[e];
      Oe[e++] = null;
      var r = Oe[e];
      if (((Oe[e++] = null), a !== null && s !== null)) {
        var f = a.pending;
        f === null ? (s.next = s) : ((s.next = f.next), (f.next = s)),
          (a.pending = s);
      }
      r !== 0 && Pf(n, s, r);
    }
  }
  function Gl(t, e, n, a) {
    (Oe[Ra++] = t),
      (Oe[Ra++] = e),
      (Oe[Ra++] = n),
      (Oe[Ra++] = a),
      (Xu |= a),
      (t.lanes |= a),
      (t = t.alternate),
      t !== null && (t.lanes |= a);
  }
  function Ku(t, e, n, a) {
    return Gl(t, e, n, a), Xl(t);
  }
  function ea(t, e) {
    return Gl(t, null, null, e), Xl(t);
  }
  function Pf(t, e, n) {
    t.lanes |= n;
    var a = t.alternate;
    a !== null && (a.lanes |= n);
    for (var s = !1, r = t.return; r !== null; )
      (r.childLanes |= n),
        (a = r.alternate),
        a !== null && (a.childLanes |= n),
        r.tag === 22 &&
          ((t = r.stateNode), t === null || t._visibility & 1 || (s = !0)),
        (t = r),
        (r = r.return);
    return t.tag === 3
      ? ((r = t.stateNode),
        s &&
          e !== null &&
          ((s = 31 - be(n)),
          (t = r.hiddenUpdates),
          (a = t[s]),
          a === null ? (t[s] = [e]) : a.push(e),
          (e.lane = n | 536870912)),
        r)
      : null;
  }
  function Xl(t) {
    if (50 < Wi) throw ((Wi = 0), (tr = null), Error(o(185)));
    for (var e = t.return; e !== null; ) (t = e), (e = t.return);
    return t.tag === 3 ? t.stateNode : null;
  }
  var Va = {};
  function pv(t, e, n, a) {
    (this.tag = t),
      (this.key = n),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.refCleanup = this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = a),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function xe(t, e, n, a) {
    return new pv(t, e, n, a);
  }
  function Zu(t) {
    return (t = t.prototype), !(!t || !t.isReactComponent);
  }
  function an(t, e) {
    var n = t.alternate;
    return (
      n === null
        ? ((n = xe(t.tag, e, t.key, t.mode)),
          (n.elementType = t.elementType),
          (n.type = t.type),
          (n.stateNode = t.stateNode),
          (n.alternate = t),
          (t.alternate = n))
        : ((n.pendingProps = e),
          (n.type = t.type),
          (n.flags = 0),
          (n.subtreeFlags = 0),
          (n.deletions = null)),
      (n.flags = t.flags & 65011712),
      (n.childLanes = t.childLanes),
      (n.lanes = t.lanes),
      (n.child = t.child),
      (n.memoizedProps = t.memoizedProps),
      (n.memoizedState = t.memoizedState),
      (n.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (n.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (n.sibling = t.sibling),
      (n.index = t.index),
      (n.ref = t.ref),
      (n.refCleanup = t.refCleanup),
      n
    );
  }
  function $f(t, e) {
    t.flags &= 65011714;
    var n = t.alternate;
    return (
      n === null
        ? ((t.childLanes = 0),
          (t.lanes = e),
          (t.child = null),
          (t.subtreeFlags = 0),
          (t.memoizedProps = null),
          (t.memoizedState = null),
          (t.updateQueue = null),
          (t.dependencies = null),
          (t.stateNode = null))
        : ((t.childLanes = n.childLanes),
          (t.lanes = n.lanes),
          (t.child = n.child),
          (t.subtreeFlags = 0),
          (t.deletions = null),
          (t.memoizedProps = n.memoizedProps),
          (t.memoizedState = n.memoizedState),
          (t.updateQueue = n.updateQueue),
          (t.type = n.type),
          (e = n.dependencies),
          (t.dependencies =
            e === null
              ? null
              : { lanes: e.lanes, firstContext: e.firstContext })),
      t
    );
  }
  function Kl(t, e, n, a, s, r) {
    var f = 0;
    if (((a = t), typeof t == "function")) Zu(t) && (f = 1);
    else if (typeof t == "string")
      f = b1(t, n, Z.current)
        ? 26
        : t === "html" || t === "head" || t === "body"
        ? 27
        : 5;
    else
      t: switch (t) {
        case At:
          return (t = xe(31, n, e, s)), (t.elementType = At), (t.lanes = r), t;
        case L:
          return na(n.children, s, r, e);
        case X:
          (f = 8), (s |= 24);
          break;
        case q:
          return (
            (t = xe(12, n, e, s | 2)), (t.elementType = q), (t.lanes = r), t
          );
        case k:
          return (t = xe(13, n, e, s)), (t.elementType = k), (t.lanes = r), t;
        case lt:
          return (t = xe(19, n, e, s)), (t.elementType = lt), (t.lanes = r), t;
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case U:
                f = 10;
                break t;
              case Y:
                f = 9;
                break t;
              case F:
                f = 11;
                break t;
              case $:
                f = 14;
                break t;
              case tt:
                (f = 16), (a = null);
                break t;
            }
          (f = 29),
            (n = Error(o(130, t === null ? "null" : typeof t, ""))),
            (a = null);
      }
    return (
      (e = xe(f, n, e, s)), (e.elementType = t), (e.type = a), (e.lanes = r), e
    );
  }
  function na(t, e, n, a) {
    return (t = xe(7, t, a, e)), (t.lanes = n), t;
  }
  function Qu(t, e, n) {
    return (t = xe(6, t, null, e)), (t.lanes = n), t;
  }
  function If(t) {
    var e = xe(18, null, null, 0);
    return (e.stateNode = t), e;
  }
  function Ju(t, e, n) {
    return (
      (e = xe(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = n),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  var th = new WeakMap();
  function Re(t, e) {
    if (typeof t == "object" && t !== null) {
      var n = th.get(t);
      return n !== void 0
        ? n
        : ((e = { value: t, source: e, stack: $c(e) }), th.set(t, e), e);
    }
    return { value: t, source: e, stack: $c(e) };
  }
  var ja = [],
    Na = 0,
    Zl = null,
    zi = 0,
    Ve = [],
    je = 0,
    An = null,
    Je = 1,
    ke = "";
  function ln(t, e) {
    (ja[Na++] = zi), (ja[Na++] = Zl), (Zl = t), (zi = e);
  }
  function eh(t, e, n) {
    (Ve[je++] = Je), (Ve[je++] = ke), (Ve[je++] = An), (An = t);
    var a = Je;
    t = ke;
    var s = 32 - be(a) - 1;
    (a &= ~(1 << s)), (n += 1);
    var r = 32 - be(e) + s;
    if (30 < r) {
      var f = s - (s % 5);
      (r = (a & ((1 << f) - 1)).toString(32)),
        (a >>= f),
        (s -= f),
        (Je = (1 << (32 - be(e) + s)) | (n << s) | a),
        (ke = r + t);
    } else (Je = (1 << r) | (n << s) | a), (ke = t);
  }
  function ku(t) {
    t.return !== null && (ln(t, 1), eh(t, 1, 0));
  }
  function Fu(t) {
    for (; t === Zl; )
      (Zl = ja[--Na]), (ja[Na] = null), (zi = ja[--Na]), (ja[Na] = null);
    for (; t === An; )
      (An = Ve[--je]),
        (Ve[je] = null),
        (ke = Ve[--je]),
        (Ve[je] = null),
        (Je = Ve[--je]),
        (Ve[je] = null);
  }
  function nh(t, e) {
    (Ve[je++] = Je),
      (Ve[je++] = ke),
      (Ve[je++] = An),
      (Je = e.id),
      (ke = e.overflow),
      (An = t);
  }
  var Pt = null,
    Ot = null,
    pt = !1,
    En = null,
    Ne = !1,
    Wu = Error(o(519));
  function Mn(t) {
    var e = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1]
          ? "text"
          : "HTML",
        ""
      )
    );
    throw (Oi(Re(e, t)), Wu);
  }
  function ah(t) {
    var e = t.stateNode,
      n = t.type,
      a = t.memoizedProps;
    switch (((e[Wt] = t), (e[ce] = a), n)) {
      case "dialog":
        ht("cancel", e), ht("close", e);
        break;
      case "iframe":
      case "object":
      case "embed":
        ht("load", e);
        break;
      case "video":
      case "audio":
        for (n = 0; n < $i.length; n++) ht($i[n], e);
        break;
      case "source":
        ht("error", e);
        break;
      case "img":
      case "image":
      case "link":
        ht("error", e), ht("load", e);
        break;
      case "details":
        ht("toggle", e);
        break;
      case "input":
        ht("invalid", e),
          yf(
            e,
            a.value,
            a.defaultValue,
            a.checked,
            a.defaultChecked,
            a.type,
            a.name,
            !0
          );
        break;
      case "select":
        ht("invalid", e);
        break;
      case "textarea":
        ht("invalid", e), vf(e, a.value, a.defaultValue, a.children);
    }
    (n = a.children),
      (typeof n != "string" && typeof n != "number" && typeof n != "bigint") ||
      e.textContent === "" + n ||
      a.suppressHydrationWarning === !0 ||
      bm(e.textContent, n)
        ? (a.popover != null && (ht("beforetoggle", e), ht("toggle", e)),
          a.onScroll != null && ht("scroll", e),
          a.onScrollEnd != null && ht("scrollend", e),
          a.onClick != null && (e.onclick = en),
          (e = !0))
        : (e = !1),
      e || Mn(t, !0);
  }
  function ih(t) {
    for (Pt = t.return; Pt; )
      switch (Pt.tag) {
        case 5:
        case 31:
        case 13:
          Ne = !1;
          return;
        case 27:
        case 3:
          Ne = !0;
          return;
        default:
          Pt = Pt.return;
      }
  }
  function _a(t) {
    if (t !== Pt) return !1;
    if (!pt) return ih(t), (pt = !0), !1;
    var e = t.tag,
      n;
    if (
      ((n = e !== 3 && e !== 27) &&
        ((n = e === 5) &&
          ((n = t.type),
          (n =
            !(n !== "form" && n !== "button") || pr(t.type, t.memoizedProps))),
        (n = !n)),
      n && Ot && Mn(t),
      ih(t),
      e === 13)
    ) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(o(317));
      Ot = zm(t);
    } else if (e === 31) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(o(317));
      Ot = zm(t);
    } else
      e === 27
        ? ((e = Ot), Hn(t.type) ? ((t = br), (br = null), (Ot = t)) : (Ot = e))
        : (Ot = Pt ? Be(t.stateNode.nextSibling) : null);
    return !0;
  }
  function aa() {
    (Ot = Pt = null), (pt = !1);
  }
  function Pu() {
    var t = En;
    return (
      t !== null &&
        (pe === null ? (pe = t) : pe.push.apply(pe, t), (En = null)),
      t
    );
  }
  function Oi(t) {
    En === null ? (En = [t]) : En.push(t);
  }
  var $u = x(null),
    ia = null,
    sn = null;
  function Dn(t, e, n) {
    G($u, e._currentValue), (e._currentValue = n);
  }
  function un(t) {
    (t._currentValue = $u.current), _($u);
  }
  function Iu(t, e, n) {
    for (; t !== null; ) {
      var a = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), a !== null && (a.childLanes |= e))
          : a !== null && (a.childLanes & e) !== e && (a.childLanes |= e),
        t === n)
      )
        break;
      t = t.return;
    }
  }
  function to(t, e, n, a) {
    var s = t.child;
    for (s !== null && (s.return = t); s !== null; ) {
      var r = s.dependencies;
      if (r !== null) {
        var f = s.child;
        r = r.firstContext;
        t: for (; r !== null; ) {
          var m = r;
          r = s;
          for (var b = 0; b < e.length; b++)
            if (m.context === e[b]) {
              (r.lanes |= n),
                (m = r.alternate),
                m !== null && (m.lanes |= n),
                Iu(r.return, n, t),
                a || (f = null);
              break t;
            }
          r = m.next;
        }
      } else if (s.tag === 18) {
        if (((f = s.return), f === null)) throw Error(o(341));
        (f.lanes |= n),
          (r = f.alternate),
          r !== null && (r.lanes |= n),
          Iu(f, n, t),
          (f = null);
      } else f = s.child;
      if (f !== null) f.return = s;
      else
        for (f = s; f !== null; ) {
          if (f === t) {
            f = null;
            break;
          }
          if (((s = f.sibling), s !== null)) {
            (s.return = f.return), (f = s);
            break;
          }
          f = f.return;
        }
      s = f;
    }
  }
  function Ba(t, e, n, a) {
    t = null;
    for (var s = e, r = !1; s !== null; ) {
      if (!r) {
        if ((s.flags & 524288) !== 0) r = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var f = s.alternate;
        if (f === null) throw Error(o(387));
        if (((f = f.memoizedProps), f !== null)) {
          var m = s.type;
          Te(s.pendingProps.value, f.value) ||
            (t !== null ? t.push(m) : (t = [m]));
        }
      } else if (s === yt.current) {
        if (((f = s.alternate), f === null)) throw Error(o(387));
        f.memoizedState.memoizedState !== s.memoizedState.memoizedState &&
          (t !== null ? t.push(al) : (t = [al]));
      }
      s = s.return;
    }
    t !== null && to(e, t, n, a), (e.flags |= 262144);
  }
  function Ql(t) {
    for (t = t.firstContext; t !== null; ) {
      if (!Te(t.context._currentValue, t.memoizedValue)) return !0;
      t = t.next;
    }
    return !1;
  }
  function la(t) {
    (ia = t),
      (sn = null),
      (t = t.dependencies),
      t !== null && (t.firstContext = null);
  }
  function $t(t) {
    return lh(ia, t);
  }
  function Jl(t, e) {
    return ia === null && la(t), lh(t, e);
  }
  function lh(t, e) {
    var n = e._currentValue;
    if (((e = { context: e, memoizedValue: n, next: null }), sn === null)) {
      if (t === null) throw Error(o(308));
      (sn = e),
        (t.dependencies = { lanes: 0, firstContext: e }),
        (t.flags |= 524288);
    } else sn = sn.next = e;
    return n;
  }
  var yv =
      typeof AbortController < "u"
        ? AbortController
        : function () {
            var t = [],
              e = (this.signal = {
                aborted: !1,
                addEventListener: function (n, a) {
                  t.push(a);
                },
              });
            this.abort = function () {
              (e.aborted = !0),
                t.forEach(function (n) {
                  return n();
                });
            };
          },
    gv = i.unstable_scheduleCallback,
    vv = i.unstable_NormalPriority,
    Yt = {
      $$typeof: U,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0,
    };
  function eo() {
    return { controller: new yv(), data: new Map(), refCount: 0 };
  }
  function Ri(t) {
    t.refCount--,
      t.refCount === 0 &&
        gv(vv, function () {
          t.controller.abort();
        });
  }
  var Vi = null,
    no = 0,
    Ua = 0,
    La = null;
  function Sv(t, e) {
    if (Vi === null) {
      var n = (Vi = []);
      (no = 0),
        (Ua = sr()),
        (La = {
          status: "pending",
          value: void 0,
          then: function (a) {
            n.push(a);
          },
        });
    }
    return no++, e.then(sh, sh), e;
  }
  function sh() {
    if (--no === 0 && Vi !== null) {
      La !== null && (La.status = "fulfilled");
      var t = Vi;
      (Vi = null), (Ua = 0), (La = null);
      for (var e = 0; e < t.length; e++) (0, t[e])();
    }
  }
  function bv(t, e) {
    var n = [],
      a = {
        status: "pending",
        value: null,
        reason: null,
        then: function (s) {
          n.push(s);
        },
      };
    return (
      t.then(
        function () {
          (a.status = "fulfilled"), (a.value = e);
          for (var s = 0; s < n.length; s++) (0, n[s])(e);
        },
        function (s) {
          for (a.status = "rejected", a.reason = s, s = 0; s < n.length; s++)
            (0, n[s])(void 0);
        }
      ),
      a
    );
  }
  var uh = R.S;
  R.S = function (t, e) {
    (Kd = ve()),
      typeof e == "object" &&
        e !== null &&
        typeof e.then == "function" &&
        Sv(t, e),
      uh !== null && uh(t, e);
  };
  var sa = x(null);
  function ao() {
    var t = sa.current;
    return t !== null ? t : wt.pooledCache;
  }
  function kl(t, e) {
    e === null ? G(sa, sa.current) : G(sa, e.pool);
  }
  function oh() {
    var t = ao();
    return t === null ? null : { parent: Yt._currentValue, pool: t };
  }
  var Ha = Error(o(460)),
    io = Error(o(474)),
    Fl = Error(o(542)),
    Wl = { then: function () {} };
  function rh(t) {
    return (t = t.status), t === "fulfilled" || t === "rejected";
  }
  function ch(t, e, n) {
    switch (
      ((n = t[n]),
      n === void 0 ? t.push(e) : n !== e && (e.then(en, en), (e = n)),
      e.status)
    ) {
      case "fulfilled":
        return e.value;
      case "rejected":
        throw ((t = e.reason), hh(t), t);
      default:
        if (typeof e.status == "string") e.then(en, en);
        else {
          if (((t = wt), t !== null && 100 < t.shellSuspendCounter))
            throw Error(o(482));
          (t = e),
            (t.status = "pending"),
            t.then(
              function (a) {
                if (e.status === "pending") {
                  var s = e;
                  (s.status = "fulfilled"), (s.value = a);
                }
              },
              function (a) {
                if (e.status === "pending") {
                  var s = e;
                  (s.status = "rejected"), (s.reason = a);
                }
              }
            );
        }
        switch (e.status) {
          case "fulfilled":
            return e.value;
          case "rejected":
            throw ((t = e.reason), hh(t), t);
        }
        throw ((oa = e), Ha);
    }
  }
  function ua(t) {
    try {
      var e = t._init;
      return e(t._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function"
        ? ((oa = n), Ha)
        : n;
    }
  }
  var oa = null;
  function fh() {
    if (oa === null) throw Error(o(459));
    var t = oa;
    return (oa = null), t;
  }
  function hh(t) {
    if (t === Ha || t === Fl) throw Error(o(483));
  }
  var qa = null,
    ji = 0;
  function Pl(t) {
    var e = ji;
    return (ji += 1), qa === null && (qa = []), ch(qa, t, e);
  }
  function Ni(t, e) {
    (e = e.props.ref), (t.ref = e !== void 0 ? e : null);
  }
  function $l(t, e) {
    throw e.$$typeof === T
      ? Error(o(525))
      : ((t = Object.prototype.toString.call(e)),
        Error(
          o(
            31,
            t === "[object Object]"
              ? "object with keys {" + Object.keys(e).join(", ") + "}"
              : t
          )
        ));
  }
  function dh(t) {
    function e(E, A) {
      if (t) {
        var D = E.deletions;
        D === null ? ((E.deletions = [A]), (E.flags |= 16)) : D.push(A);
      }
    }
    function n(E, A) {
      if (!t) return null;
      for (; A !== null; ) e(E, A), (A = A.sibling);
      return null;
    }
    function a(E) {
      for (var A = new Map(); E !== null; )
        E.key !== null ? A.set(E.key, E) : A.set(E.index, E), (E = E.sibling);
      return A;
    }
    function s(E, A) {
      return (E = an(E, A)), (E.index = 0), (E.sibling = null), E;
    }
    function r(E, A, D) {
      return (
        (E.index = D),
        t
          ? ((D = E.alternate),
            D !== null
              ? ((D = D.index), D < A ? ((E.flags |= 67108866), A) : D)
              : ((E.flags |= 67108866), A))
          : ((E.flags |= 1048576), A)
      );
    }
    function f(E) {
      return t && E.alternate === null && (E.flags |= 67108866), E;
    }
    function m(E, A, D, N) {
      return A === null || A.tag !== 6
        ? ((A = Qu(D, E.mode, N)), (A.return = E), A)
        : ((A = s(A, D)), (A.return = E), A);
    }
    function b(E, A, D, N) {
      var I = D.type;
      return I === L
        ? V(E, A, D.props.children, N, D.key)
        : A !== null &&
          (A.elementType === I ||
            (typeof I == "object" &&
              I !== null &&
              I.$$typeof === tt &&
              ua(I) === A.type))
        ? ((A = s(A, D.props)), Ni(A, D), (A.return = E), A)
        : ((A = Kl(D.type, D.key, D.props, null, E.mode, N)),
          Ni(A, D),
          (A.return = E),
          A);
    }
    function w(E, A, D, N) {
      return A === null ||
        A.tag !== 4 ||
        A.stateNode.containerInfo !== D.containerInfo ||
        A.stateNode.implementation !== D.implementation
        ? ((A = Ju(D, E.mode, N)), (A.return = E), A)
        : ((A = s(A, D.children || [])), (A.return = E), A);
    }
    function V(E, A, D, N, I) {
      return A === null || A.tag !== 7
        ? ((A = na(D, E.mode, N, I)), (A.return = E), A)
        : ((A = s(A, D)), (A.return = E), A);
    }
    function B(E, A, D) {
      if (
        (typeof A == "string" && A !== "") ||
        typeof A == "number" ||
        typeof A == "bigint"
      )
        return (A = Qu("" + A, E.mode, D)), (A.return = E), A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case O:
            return (
              (D = Kl(A.type, A.key, A.props, null, E.mode, D)),
              Ni(D, A),
              (D.return = E),
              D
            );
          case j:
            return (A = Ju(A, E.mode, D)), (A.return = E), A;
          case tt:
            return (A = ua(A)), B(E, A, D);
        }
        if (ae(A) || zt(A))
          return (A = na(A, E.mode, D, null)), (A.return = E), A;
        if (typeof A.then == "function") return B(E, Pl(A), D);
        if (A.$$typeof === U) return B(E, Jl(E, A), D);
        $l(E, A);
      }
      return null;
    }
    function C(E, A, D, N) {
      var I = A !== null ? A.key : null;
      if (
        (typeof D == "string" && D !== "") ||
        typeof D == "number" ||
        typeof D == "bigint"
      )
        return I !== null ? null : m(E, A, "" + D, N);
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case O:
            return D.key === I ? b(E, A, D, N) : null;
          case j:
            return D.key === I ? w(E, A, D, N) : null;
          case tt:
            return (D = ua(D)), C(E, A, D, N);
        }
        if (ae(D) || zt(D)) return I !== null ? null : V(E, A, D, N, null);
        if (typeof D.then == "function") return C(E, A, Pl(D), N);
        if (D.$$typeof === U) return C(E, A, Jl(E, D), N);
        $l(E, D);
      }
      return null;
    }
    function z(E, A, D, N, I) {
      if (
        (typeof N == "string" && N !== "") ||
        typeof N == "number" ||
        typeof N == "bigint"
      )
        return (E = E.get(D) || null), m(A, E, "" + N, I);
      if (typeof N == "object" && N !== null) {
        switch (N.$$typeof) {
          case O:
            return (
              (E = E.get(N.key === null ? D : N.key) || null), b(A, E, N, I)
            );
          case j:
            return (
              (E = E.get(N.key === null ? D : N.key) || null), w(A, E, N, I)
            );
          case tt:
            return (N = ua(N)), z(E, A, D, N, I);
        }
        if (ae(N) || zt(N)) return (E = E.get(D) || null), V(A, E, N, I, null);
        if (typeof N.then == "function") return z(E, A, D, Pl(N), I);
        if (N.$$typeof === U) return z(E, A, D, Jl(A, N), I);
        $l(A, N);
      }
      return null;
    }
    function Q(E, A, D, N) {
      for (
        var I = null, gt = null, P = A, rt = (A = 0), mt = null;
        P !== null && rt < D.length;
        rt++
      ) {
        P.index > rt ? ((mt = P), (P = null)) : (mt = P.sibling);
        var vt = C(E, P, D[rt], N);
        if (vt === null) {
          P === null && (P = mt);
          break;
        }
        t && P && vt.alternate === null && e(E, P),
          (A = r(vt, A, rt)),
          gt === null ? (I = vt) : (gt.sibling = vt),
          (gt = vt),
          (P = mt);
      }
      if (rt === D.length) return n(E, P), pt && ln(E, rt), I;
      if (P === null) {
        for (; rt < D.length; rt++)
          (P = B(E, D[rt], N)),
            P !== null &&
              ((A = r(P, A, rt)),
              gt === null ? (I = P) : (gt.sibling = P),
              (gt = P));
        return pt && ln(E, rt), I;
      }
      for (P = a(P); rt < D.length; rt++)
        (mt = z(P, E, rt, D[rt], N)),
          mt !== null &&
            (t &&
              mt.alternate !== null &&
              P.delete(mt.key === null ? rt : mt.key),
            (A = r(mt, A, rt)),
            gt === null ? (I = mt) : (gt.sibling = mt),
            (gt = mt));
      return (
        t &&
          P.forEach(function (Kn) {
            return e(E, Kn);
          }),
        pt && ln(E, rt),
        I
      );
    }
    function nt(E, A, D, N) {
      if (D == null) throw Error(o(151));
      for (
        var I = null, gt = null, P = A, rt = (A = 0), mt = null, vt = D.next();
        P !== null && !vt.done;
        rt++, vt = D.next()
      ) {
        P.index > rt ? ((mt = P), (P = null)) : (mt = P.sibling);
        var Kn = C(E, P, vt.value, N);
        if (Kn === null) {
          P === null && (P = mt);
          break;
        }
        t && P && Kn.alternate === null && e(E, P),
          (A = r(Kn, A, rt)),
          gt === null ? (I = Kn) : (gt.sibling = Kn),
          (gt = Kn),
          (P = mt);
      }
      if (vt.done) return n(E, P), pt && ln(E, rt), I;
      if (P === null) {
        for (; !vt.done; rt++, vt = D.next())
          (vt = B(E, vt.value, N)),
            vt !== null &&
              ((A = r(vt, A, rt)),
              gt === null ? (I = vt) : (gt.sibling = vt),
              (gt = vt));
        return pt && ln(E, rt), I;
      }
      for (P = a(P); !vt.done; rt++, vt = D.next())
        (vt = z(P, E, rt, vt.value, N)),
          vt !== null &&
            (t &&
              vt.alternate !== null &&
              P.delete(vt.key === null ? rt : vt.key),
            (A = r(vt, A, rt)),
            gt === null ? (I = vt) : (gt.sibling = vt),
            (gt = vt));
      return (
        t &&
          P.forEach(function (R1) {
            return e(E, R1);
          }),
        pt && ln(E, rt),
        I
      );
    }
    function Dt(E, A, D, N) {
      if (
        (typeof D == "object" &&
          D !== null &&
          D.type === L &&
          D.key === null &&
          (D = D.props.children),
        typeof D == "object" && D !== null)
      ) {
        switch (D.$$typeof) {
          case O:
            t: {
              for (var I = D.key; A !== null; ) {
                if (A.key === I) {
                  if (((I = D.type), I === L)) {
                    if (A.tag === 7) {
                      n(E, A.sibling),
                        (N = s(A, D.props.children)),
                        (N.return = E),
                        (E = N);
                      break t;
                    }
                  } else if (
                    A.elementType === I ||
                    (typeof I == "object" &&
                      I !== null &&
                      I.$$typeof === tt &&
                      ua(I) === A.type)
                  ) {
                    n(E, A.sibling),
                      (N = s(A, D.props)),
                      Ni(N, D),
                      (N.return = E),
                      (E = N);
                    break t;
                  }
                  n(E, A);
                  break;
                } else e(E, A);
                A = A.sibling;
              }
              D.type === L
                ? ((N = na(D.props.children, E.mode, N, D.key)),
                  (N.return = E),
                  (E = N))
                : ((N = Kl(D.type, D.key, D.props, null, E.mode, N)),
                  Ni(N, D),
                  (N.return = E),
                  (E = N));
            }
            return f(E);
          case j:
            t: {
              for (I = D.key; A !== null; ) {
                if (A.key === I)
                  if (
                    A.tag === 4 &&
                    A.stateNode.containerInfo === D.containerInfo &&
                    A.stateNode.implementation === D.implementation
                  ) {
                    n(E, A.sibling),
                      (N = s(A, D.children || [])),
                      (N.return = E),
                      (E = N);
                    break t;
                  } else {
                    n(E, A);
                    break;
                  }
                else e(E, A);
                A = A.sibling;
              }
              (N = Ju(D, E.mode, N)), (N.return = E), (E = N);
            }
            return f(E);
          case tt:
            return (D = ua(D)), Dt(E, A, D, N);
        }
        if (ae(D)) return Q(E, A, D, N);
        if (zt(D)) {
          if (((I = zt(D)), typeof I != "function")) throw Error(o(150));
          return (D = I.call(D)), nt(E, A, D, N);
        }
        if (typeof D.then == "function") return Dt(E, A, Pl(D), N);
        if (D.$$typeof === U) return Dt(E, A, Jl(E, D), N);
        $l(E, D);
      }
      return (typeof D == "string" && D !== "") ||
        typeof D == "number" ||
        typeof D == "bigint"
        ? ((D = "" + D),
          A !== null && A.tag === 6
            ? (n(E, A.sibling), (N = s(A, D)), (N.return = E), (E = N))
            : (n(E, A), (N = Qu(D, E.mode, N)), (N.return = E), (E = N)),
          f(E))
        : n(E, A);
    }
    return function (E, A, D, N) {
      try {
        ji = 0;
        var I = Dt(E, A, D, N);
        return (qa = null), I;
      } catch (P) {
        if (P === Ha || P === Fl) throw P;
        var gt = xe(29, P, null, E.mode);
        return (gt.lanes = N), (gt.return = E), gt;
      }
    };
  }
  var ra = dh(!0),
    mh = dh(!1),
    wn = !1;
  function lo(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null,
    };
  }
  function so(t, e) {
    (t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          callbacks: null,
        });
  }
  function Cn(t) {
    return { lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function zn(t, e, n) {
    var a = t.updateQueue;
    if (a === null) return null;
    if (((a = a.shared), (St & 2) !== 0)) {
      var s = a.pending;
      return (
        s === null ? (e.next = e) : ((e.next = s.next), (s.next = e)),
        (a.pending = e),
        (e = Xl(t)),
        Pf(t, null, n),
        e
      );
    }
    return Gl(t, a, e, n), Xl(t);
  }
  function _i(t, e, n) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (n & 4194048) !== 0))
    ) {
      var a = e.lanes;
      (a &= t.pendingLanes), (n |= a), (e.lanes = n), lf(t, n);
    }
  }
  function uo(t, e) {
    var n = t.updateQueue,
      a = t.alternate;
    if (a !== null && ((a = a.updateQueue), n === a)) {
      var s = null,
        r = null;
      if (((n = n.firstBaseUpdate), n !== null)) {
        do {
          var f = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null,
          };
          r === null ? (s = r = f) : (r = r.next = f), (n = n.next);
        } while (n !== null);
        r === null ? (s = r = e) : (r = r.next = e);
      } else s = r = e;
      (n = {
        baseState: a.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: r,
        shared: a.shared,
        callbacks: a.callbacks,
      }),
        (t.updateQueue = n);
      return;
    }
    (t = n.lastBaseUpdate),
      t === null ? (n.firstBaseUpdate = e) : (t.next = e),
      (n.lastBaseUpdate = e);
  }
  var oo = !1;
  function Bi() {
    if (oo) {
      var t = La;
      if (t !== null) throw t;
    }
  }
  function Ui(t, e, n, a) {
    oo = !1;
    var s = t.updateQueue;
    wn = !1;
    var r = s.firstBaseUpdate,
      f = s.lastBaseUpdate,
      m = s.shared.pending;
    if (m !== null) {
      s.shared.pending = null;
      var b = m,
        w = b.next;
      (b.next = null), f === null ? (r = w) : (f.next = w), (f = b);
      var V = t.alternate;
      V !== null &&
        ((V = V.updateQueue),
        (m = V.lastBaseUpdate),
        m !== f &&
          (m === null ? (V.firstBaseUpdate = w) : (m.next = w),
          (V.lastBaseUpdate = b)));
    }
    if (r !== null) {
      var B = s.baseState;
      (f = 0), (V = w = b = null), (m = r);
      do {
        var C = m.lane & -536870913,
          z = C !== m.lane;
        if (z ? (dt & C) === C : (a & C) === C) {
          C !== 0 && C === Ua && (oo = !0),
            V !== null &&
              (V = V.next =
                {
                  lane: 0,
                  tag: m.tag,
                  payload: m.payload,
                  callback: null,
                  next: null,
                });
          t: {
            var Q = t,
              nt = m;
            C = e;
            var Dt = n;
            switch (nt.tag) {
              case 1:
                if (((Q = nt.payload), typeof Q == "function")) {
                  B = Q.call(Dt, B, C);
                  break t;
                }
                B = Q;
                break t;
              case 3:
                Q.flags = (Q.flags & -65537) | 128;
              case 0:
                if (
                  ((Q = nt.payload),
                  (C = typeof Q == "function" ? Q.call(Dt, B, C) : Q),
                  C == null)
                )
                  break t;
                B = S({}, B, C);
                break t;
              case 2:
                wn = !0;
            }
          }
          (C = m.callback),
            C !== null &&
              ((t.flags |= 64),
              z && (t.flags |= 8192),
              (z = s.callbacks),
              z === null ? (s.callbacks = [C]) : z.push(C));
        } else
          (z = {
            lane: C,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null,
          }),
            V === null ? ((w = V = z), (b = B)) : (V = V.next = z),
            (f |= C);
        if (((m = m.next), m === null)) {
          if (((m = s.shared.pending), m === null)) break;
          (z = m),
            (m = z.next),
            (z.next = null),
            (s.lastBaseUpdate = z),
            (s.shared.pending = null);
        }
      } while (!0);
      V === null && (b = B),
        (s.baseState = b),
        (s.firstBaseUpdate = w),
        (s.lastBaseUpdate = V),
        r === null && (s.shared.lanes = 0),
        (Nn |= f),
        (t.lanes = f),
        (t.memoizedState = B);
    }
  }
  function ph(t, e) {
    if (typeof t != "function") throw Error(o(191, t));
    t.call(e);
  }
  function yh(t, e) {
    var n = t.callbacks;
    if (n !== null)
      for (t.callbacks = null, t = 0; t < n.length; t++) ph(n[t], e);
  }
  var Ya = x(null),
    Il = x(0);
  function gh(t, e) {
    (t = yn), G(Il, t), G(Ya, e), (yn = t | e.baseLanes);
  }
  function ro() {
    G(Il, yn), G(Ya, Ya.current);
  }
  function co() {
    (yn = Il.current), _(Ya), _(Il);
  }
  var Ae = x(null),
    _e = null;
  function On(t) {
    var e = t.alternate;
    G(Ht, Ht.current & 1),
      G(Ae, t),
      _e === null &&
        (e === null || Ya.current !== null || e.memoizedState !== null) &&
        (_e = t);
  }
  function fo(t) {
    G(Ht, Ht.current), G(Ae, t), _e === null && (_e = t);
  }
  function vh(t) {
    t.tag === 22
      ? (G(Ht, Ht.current), G(Ae, t), _e === null && (_e = t))
      : Rn();
  }
  function Rn() {
    G(Ht, Ht.current), G(Ae, Ae.current);
  }
  function Ee(t) {
    _(Ae), _e === t && (_e = null), _(Ht);
  }
  var Ht = x(0);
  function ts(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var n = e.memoizedState;
        if (n !== null && ((n = n.dehydrated), n === null || vr(n) || Sr(n)))
          return e;
      } else if (
        e.tag === 19 &&
        (e.memoizedProps.revealOrder === "forwards" ||
          e.memoizedProps.revealOrder === "backwards" ||
          e.memoizedProps.revealOrder === "unstable_legacy-backwards" ||
          e.memoizedProps.revealOrder === "together")
      ) {
        if ((e.flags & 128) !== 0) return e;
      } else if (e.child !== null) {
        (e.child.return = e), (e = e.child);
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      (e.sibling.return = e.return), (e = e.sibling);
    }
    return null;
  }
  var on = 0,
    ot = null,
    Et = null,
    Gt = null,
    es = !1,
    Ga = !1,
    ca = !1,
    ns = 0,
    Li = 0,
    Xa = null,
    Tv = 0;
  function Bt() {
    throw Error(o(321));
  }
  function ho(t, e) {
    if (e === null) return !1;
    for (var n = 0; n < e.length && n < t.length; n++)
      if (!Te(t[n], e[n])) return !1;
    return !0;
  }
  function mo(t, e, n, a, s, r) {
    return (
      (on = r),
      (ot = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (R.H = t === null || t.memoizedState === null ? ed : zo),
      (ca = !1),
      (r = n(a, s)),
      (ca = !1),
      Ga && (r = bh(e, n, a, s)),
      Sh(t),
      r
    );
  }
  function Sh(t) {
    R.H = Yi;
    var e = Et !== null && Et.next !== null;
    if (((on = 0), (Gt = Et = ot = null), (es = !1), (Li = 0), (Xa = null), e))
      throw Error(o(300));
    t === null ||
      Xt ||
      ((t = t.dependencies), t !== null && Ql(t) && (Xt = !0));
  }
  function bh(t, e, n, a) {
    ot = t;
    var s = 0;
    do {
      if ((Ga && (Xa = null), (Li = 0), (Ga = !1), 25 <= s))
        throw Error(o(301));
      if (((s += 1), (Gt = Et = null), t.updateQueue != null)) {
        var r = t.updateQueue;
        (r.lastEffect = null),
          (r.events = null),
          (r.stores = null),
          r.memoCache != null && (r.memoCache.index = 0);
      }
      (R.H = nd), (r = e(n, a));
    } while (Ga);
    return r;
  }
  function xv() {
    var t = R.H,
      e = t.useState()[0];
    return (
      (e = typeof e.then == "function" ? Hi(e) : e),
      (t = t.useState()[0]),
      (Et !== null ? Et.memoizedState : null) !== t && (ot.flags |= 1024),
      e
    );
  }
  function po() {
    var t = ns !== 0;
    return (ns = 0), t;
  }
  function yo(t, e, n) {
    (e.updateQueue = t.updateQueue), (e.flags &= -2053), (t.lanes &= ~n);
  }
  function go(t) {
    if (es) {
      for (t = t.memoizedState; t !== null; ) {
        var e = t.queue;
        e !== null && (e.pending = null), (t = t.next);
      }
      es = !1;
    }
    (on = 0), (Gt = Et = ot = null), (Ga = !1), (Li = ns = 0), (Xa = null);
  }
  function ue() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Gt === null ? (ot.memoizedState = Gt = t) : (Gt = Gt.next = t), Gt;
  }
  function qt() {
    if (Et === null) {
      var t = ot.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = Et.next;
    var e = Gt === null ? ot.memoizedState : Gt.next;
    if (e !== null) (Gt = e), (Et = t);
    else {
      if (t === null)
        throw ot.alternate === null ? Error(o(467)) : Error(o(310));
      (Et = t),
        (t = {
          memoizedState: Et.memoizedState,
          baseState: Et.baseState,
          baseQueue: Et.baseQueue,
          queue: Et.queue,
          next: null,
        }),
        Gt === null ? (ot.memoizedState = Gt = t) : (Gt = Gt.next = t);
    }
    return Gt;
  }
  function as() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Hi(t) {
    var e = Li;
    return (
      (Li += 1),
      Xa === null && (Xa = []),
      (t = ch(Xa, t, e)),
      (e = ot),
      (Gt === null ? e.memoizedState : Gt.next) === null &&
        ((e = e.alternate),
        (R.H = e === null || e.memoizedState === null ? ed : zo)),
      t
    );
  }
  function is(t) {
    if (t !== null && typeof t == "object") {
      if (typeof t.then == "function") return Hi(t);
      if (t.$$typeof === U) return $t(t);
    }
    throw Error(o(438, String(t)));
  }
  function vo(t) {
    var e = null,
      n = ot.updateQueue;
    if ((n !== null && (e = n.memoCache), e == null)) {
      var a = ot.alternate;
      a !== null &&
        ((a = a.updateQueue),
        a !== null &&
          ((a = a.memoCache),
          a != null &&
            (e = {
              data: a.data.map(function (s) {
                return s.slice();
              }),
              index: 0,
            })));
    }
    if (
      (e == null && (e = { data: [], index: 0 }),
      n === null && ((n = as()), (ot.updateQueue = n)),
      (n.memoCache = e),
      (n = e.data[e.index]),
      n === void 0)
    )
      for (n = e.data[e.index] = Array(t), a = 0; a < t; a++) n[a] = Vt;
    return e.index++, n;
  }
  function rn(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function ls(t) {
    var e = qt();
    return So(e, Et, t);
  }
  function So(t, e, n) {
    var a = t.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = n;
    var s = t.baseQueue,
      r = a.pending;
    if (r !== null) {
      if (s !== null) {
        var f = s.next;
        (s.next = r.next), (r.next = f);
      }
      (e.baseQueue = s = r), (a.pending = null);
    }
    if (((r = t.baseState), s === null)) t.memoizedState = r;
    else {
      e = s.next;
      var m = (f = null),
        b = null,
        w = e,
        V = !1;
      do {
        var B = w.lane & -536870913;
        if (B !== w.lane ? (dt & B) === B : (on & B) === B) {
          var C = w.revertLane;
          if (C === 0)
            b !== null &&
              (b = b.next =
                {
                  lane: 0,
                  revertLane: 0,
                  gesture: null,
                  action: w.action,
                  hasEagerState: w.hasEagerState,
                  eagerState: w.eagerState,
                  next: null,
                }),
              B === Ua && (V = !0);
          else if ((on & C) === C) {
            (w = w.next), C === Ua && (V = !0);
            continue;
          } else
            (B = {
              lane: 0,
              revertLane: w.revertLane,
              gesture: null,
              action: w.action,
              hasEagerState: w.hasEagerState,
              eagerState: w.eagerState,
              next: null,
            }),
              b === null ? ((m = b = B), (f = r)) : (b = b.next = B),
              (ot.lanes |= C),
              (Nn |= C);
          (B = w.action),
            ca && n(r, B),
            (r = w.hasEagerState ? w.eagerState : n(r, B));
        } else
          (C = {
            lane: B,
            revertLane: w.revertLane,
            gesture: w.gesture,
            action: w.action,
            hasEagerState: w.hasEagerState,
            eagerState: w.eagerState,
            next: null,
          }),
            b === null ? ((m = b = C), (f = r)) : (b = b.next = C),
            (ot.lanes |= B),
            (Nn |= B);
        w = w.next;
      } while (w !== null && w !== e);
      if (
        (b === null ? (f = r) : (b.next = m),
        !Te(r, t.memoizedState) && ((Xt = !0), V && ((n = La), n !== null)))
      )
        throw n;
      (t.memoizedState = r),
        (t.baseState = f),
        (t.baseQueue = b),
        (a.lastRenderedState = r);
    }
    return s === null && (a.lanes = 0), [t.memoizedState, a.dispatch];
  }
  function bo(t) {
    var e = qt(),
      n = e.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = t;
    var a = n.dispatch,
      s = n.pending,
      r = e.memoizedState;
    if (s !== null) {
      n.pending = null;
      var f = (s = s.next);
      do (r = t(r, f.action)), (f = f.next);
      while (f !== s);
      Te(r, e.memoizedState) || (Xt = !0),
        (e.memoizedState = r),
        e.baseQueue === null && (e.baseState = r),
        (n.lastRenderedState = r);
    }
    return [r, a];
  }
  function Th(t, e, n) {
    var a = ot,
      s = qt(),
      r = pt;
    if (r) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = e();
    var f = !Te((Et || s).memoizedState, n);
    if (
      (f && ((s.memoizedState = n), (Xt = !0)),
      (s = s.queue),
      Ao(Eh.bind(null, a, s, t), [t]),
      s.getSnapshot !== e || f || (Gt !== null && Gt.memoizedState.tag & 1))
    ) {
      if (
        ((a.flags |= 2048),
        Ka(9, { destroy: void 0 }, Ah.bind(null, a, s, n, e), null),
        wt === null)
      )
        throw Error(o(349));
      r || (on & 127) !== 0 || xh(a, e, n);
    }
    return n;
  }
  function xh(t, e, n) {
    (t.flags |= 16384),
      (t = { getSnapshot: e, value: n }),
      (e = ot.updateQueue),
      e === null
        ? ((e = as()), (ot.updateQueue = e), (e.stores = [t]))
        : ((n = e.stores), n === null ? (e.stores = [t]) : n.push(t));
  }
  function Ah(t, e, n, a) {
    (e.value = n), (e.getSnapshot = a), Mh(e) && Dh(t);
  }
  function Eh(t, e, n) {
    return n(function () {
      Mh(e) && Dh(t);
    });
  }
  function Mh(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var n = e();
      return !Te(t, n);
    } catch {
      return !0;
    }
  }
  function Dh(t) {
    var e = ea(t, 2);
    e !== null && ye(e, t, 2);
  }
  function To(t) {
    var e = ue();
    if (typeof t == "function") {
      var n = t;
      if (((t = n()), ca)) {
        bn(!0);
        try {
          n();
        } finally {
          bn(!1);
        }
      }
    }
    return (
      (e.memoizedState = e.baseState = t),
      (e.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: rn,
        lastRenderedState: t,
      }),
      e
    );
  }
  function wh(t, e, n, a) {
    return (t.baseState = n), So(t, Et, typeof a == "function" ? a : rn);
  }
  function Av(t, e, n, a, s) {
    if (os(t)) throw Error(o(485));
    if (((t = e.action), t !== null)) {
      var r = {
        payload: s,
        action: t,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function (f) {
          r.listeners.push(f);
        },
      };
      R.T !== null ? n(!0) : (r.isTransition = !1),
        a(r),
        (n = e.pending),
        n === null
          ? ((r.next = e.pending = r), Ch(e, r))
          : ((r.next = n.next), (e.pending = n.next = r));
    }
  }
  function Ch(t, e) {
    var n = e.action,
      a = e.payload,
      s = t.state;
    if (e.isTransition) {
      var r = R.T,
        f = {};
      R.T = f;
      try {
        var m = n(s, a),
          b = R.S;
        b !== null && b(f, m), zh(t, e, m);
      } catch (w) {
        xo(t, e, w);
      } finally {
        r !== null && f.types !== null && (r.types = f.types), (R.T = r);
      }
    } else
      try {
        (r = n(s, a)), zh(t, e, r);
      } catch (w) {
        xo(t, e, w);
      }
  }
  function zh(t, e, n) {
    n !== null && typeof n == "object" && typeof n.then == "function"
      ? n.then(
          function (a) {
            Oh(t, e, a);
          },
          function (a) {
            return xo(t, e, a);
          }
        )
      : Oh(t, e, n);
  }
  function Oh(t, e, n) {
    (e.status = "fulfilled"),
      (e.value = n),
      Rh(e),
      (t.state = n),
      (e = t.pending),
      e !== null &&
        ((n = e.next),
        n === e ? (t.pending = null) : ((n = n.next), (e.next = n), Ch(t, n)));
  }
  function xo(t, e, n) {
    var a = t.pending;
    if (((t.pending = null), a !== null)) {
      a = a.next;
      do (e.status = "rejected"), (e.reason = n), Rh(e), (e = e.next);
      while (e !== a);
    }
    t.action = null;
  }
  function Rh(t) {
    t = t.listeners;
    for (var e = 0; e < t.length; e++) (0, t[e])();
  }
  function Vh(t, e) {
    return e;
  }
  function jh(t, e) {
    if (pt) {
      var n = wt.formState;
      if (n !== null) {
        t: {
          var a = ot;
          if (pt) {
            if (Ot) {
              e: {
                for (var s = Ot, r = Ne; s.nodeType !== 8; ) {
                  if (!r) {
                    s = null;
                    break e;
                  }
                  if (((s = Be(s.nextSibling)), s === null)) {
                    s = null;
                    break e;
                  }
                }
                (r = s.data), (s = r === "F!" || r === "F" ? s : null);
              }
              if (s) {
                (Ot = Be(s.nextSibling)), (a = s.data === "F!");
                break t;
              }
            }
            Mn(a);
          }
          a = !1;
        }
        a && (e = n[0]);
      }
    }
    return (
      (n = ue()),
      (n.memoizedState = n.baseState = e),
      (a = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Vh,
        lastRenderedState: e,
      }),
      (n.queue = a),
      (n = $h.bind(null, ot, a)),
      (a.dispatch = n),
      (a = To(!1)),
      (r = Co.bind(null, ot, !1, a.queue)),
      (a = ue()),
      (s = { state: e, dispatch: null, action: t, pending: null }),
      (a.queue = s),
      (n = Av.bind(null, ot, s, r, n)),
      (s.dispatch = n),
      (a.memoizedState = t),
      [e, n, !1]
    );
  }
  function Nh(t) {
    var e = qt();
    return _h(e, Et, t);
  }
  function _h(t, e, n) {
    if (
      ((e = So(t, e, Vh)[0]),
      (t = ls(rn)[0]),
      typeof e == "object" && e !== null && typeof e.then == "function")
    )
      try {
        var a = Hi(e);
      } catch (f) {
        throw f === Ha ? Fl : f;
      }
    else a = e;
    e = qt();
    var s = e.queue,
      r = s.dispatch;
    return (
      n !== e.memoizedState &&
        ((ot.flags |= 2048),
        Ka(9, { destroy: void 0 }, Ev.bind(null, s, n), null)),
      [a, r, t]
    );
  }
  function Ev(t, e) {
    t.action = e;
  }
  function Bh(t) {
    var e = qt(),
      n = Et;
    if (n !== null) return _h(e, n, t);
    qt(), (e = e.memoizedState), (n = qt());
    var a = n.queue.dispatch;
    return (n.memoizedState = t), [e, a, !1];
  }
  function Ka(t, e, n, a) {
    return (
      (t = { tag: t, create: n, deps: a, inst: e, next: null }),
      (e = ot.updateQueue),
      e === null && ((e = as()), (ot.updateQueue = e)),
      (n = e.lastEffect),
      n === null
        ? (e.lastEffect = t.next = t)
        : ((a = n.next), (n.next = t), (t.next = a), (e.lastEffect = t)),
      t
    );
  }
  function Uh() {
    return qt().memoizedState;
  }
  function ss(t, e, n, a) {
    var s = ue();
    (ot.flags |= t),
      (s.memoizedState = Ka(
        1 | e,
        { destroy: void 0 },
        n,
        a === void 0 ? null : a
      ));
  }
  function us(t, e, n, a) {
    var s = qt();
    a = a === void 0 ? null : a;
    var r = s.memoizedState.inst;
    Et !== null && a !== null && ho(a, Et.memoizedState.deps)
      ? (s.memoizedState = Ka(e, r, n, a))
      : ((ot.flags |= t), (s.memoizedState = Ka(1 | e, r, n, a)));
  }
  function Lh(t, e) {
    ss(8390656, 8, t, e);
  }
  function Ao(t, e) {
    us(2048, 8, t, e);
  }
  function Mv(t) {
    ot.flags |= 4;
    var e = ot.updateQueue;
    if (e === null) (e = as()), (ot.updateQueue = e), (e.events = [t]);
    else {
      var n = e.events;
      n === null ? (e.events = [t]) : n.push(t);
    }
  }
  function Hh(t) {
    var e = qt().memoizedState;
    return (
      Mv({ ref: e, nextImpl: t }),
      function () {
        if ((St & 2) !== 0) throw Error(o(440));
        return e.impl.apply(void 0, arguments);
      }
    );
  }
  function qh(t, e) {
    return us(4, 2, t, e);
  }
  function Yh(t, e) {
    return us(4, 4, t, e);
  }
  function Gh(t, e) {
    if (typeof e == "function") {
      t = t();
      var n = e(t);
      return function () {
        typeof n == "function" ? n() : e(null);
      };
    }
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function Xh(t, e, n) {
    (n = n != null ? n.concat([t]) : null), us(4, 4, Gh.bind(null, e, t), n);
  }
  function Eo() {}
  function Kh(t, e) {
    var n = qt();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    return e !== null && ho(e, a[1]) ? a[0] : ((n.memoizedState = [t, e]), t);
  }
  function Zh(t, e) {
    var n = qt();
    e = e === void 0 ? null : e;
    var a = n.memoizedState;
    if (e !== null && ho(e, a[1])) return a[0];
    if (((a = t()), ca)) {
      bn(!0);
      try {
        t();
      } finally {
        bn(!1);
      }
    }
    return (n.memoizedState = [a, e]), a;
  }
  function Mo(t, e, n) {
    return n === void 0 || ((on & 1073741824) !== 0 && (dt & 261930) === 0)
      ? (t.memoizedState = e)
      : ((t.memoizedState = n), (t = Qd()), (ot.lanes |= t), (Nn |= t), n);
  }
  function Qh(t, e, n, a) {
    return Te(n, e)
      ? n
      : Ya.current !== null
      ? ((t = Mo(t, n, a)), Te(t, e) || (Xt = !0), t)
      : (on & 42) === 0 || ((on & 1073741824) !== 0 && (dt & 261930) === 0)
      ? ((Xt = !0), (t.memoizedState = n))
      : ((t = Qd()), (ot.lanes |= t), (Nn |= t), e);
  }
  function Jh(t, e, n, a, s) {
    var r = H.p;
    H.p = r !== 0 && 8 > r ? r : 8;
    var f = R.T,
      m = {};
    (R.T = m), Co(t, !1, e, n);
    try {
      var b = s(),
        w = R.S;
      if (
        (w !== null && w(m, b),
        b !== null && typeof b == "object" && typeof b.then == "function")
      ) {
        var V = bv(b, a);
        qi(t, e, V, we(t));
      } else qi(t, e, a, we(t));
    } catch (B) {
      qi(t, e, { then: function () {}, status: "rejected", reason: B }, we());
    } finally {
      (H.p = r),
        f !== null && m.types !== null && (f.types = m.types),
        (R.T = f);
    }
  }
  function Dv() {}
  function Do(t, e, n, a) {
    if (t.tag !== 5) throw Error(o(476));
    var s = kh(t).queue;
    Jh(
      t,
      s,
      e,
      K,
      n === null
        ? Dv
        : function () {
            return Fh(t), n(a);
          }
    );
  }
  function kh(t) {
    var e = t.memoizedState;
    if (e !== null) return e;
    e = {
      memoizedState: K,
      baseState: K,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: rn,
        lastRenderedState: K,
      },
      next: null,
    };
    var n = {};
    return (
      (e.next = {
        memoizedState: n,
        baseState: n,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: rn,
          lastRenderedState: n,
        },
        next: null,
      }),
      (t.memoizedState = e),
      (t = t.alternate),
      t !== null && (t.memoizedState = e),
      e
    );
  }
  function Fh(t) {
    var e = kh(t);
    e.next === null && (e = t.alternate.memoizedState),
      qi(t, e.next.queue, {}, we());
  }
  function wo() {
    return $t(al);
  }
  function Wh() {
    return qt().memoizedState;
  }
  function Ph() {
    return qt().memoizedState;
  }
  function wv(t) {
    for (var e = t.return; e !== null; ) {
      switch (e.tag) {
        case 24:
        case 3:
          var n = we();
          t = Cn(n);
          var a = zn(e, t, n);
          a !== null && (ye(a, e, n), _i(a, e, n)),
            (e = { cache: eo() }),
            (t.payload = e);
          return;
      }
      e = e.return;
    }
  }
  function Cv(t, e, n) {
    var a = we();
    (n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
      os(t)
        ? Ih(e, n)
        : ((n = Ku(t, e, n, a)), n !== null && (ye(n, t, a), td(n, e, a)));
  }
  function $h(t, e, n) {
    var a = we();
    qi(t, e, n, a);
  }
  function qi(t, e, n, a) {
    var s = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    };
    if (os(t)) Ih(e, s);
    else {
      var r = t.alternate;
      if (
        t.lanes === 0 &&
        (r === null || r.lanes === 0) &&
        ((r = e.lastRenderedReducer), r !== null)
      )
        try {
          var f = e.lastRenderedState,
            m = r(f, n);
          if (((s.hasEagerState = !0), (s.eagerState = m), Te(m, f)))
            return Gl(t, e, s, 0), wt === null && Yl(), !1;
        } catch {}
      if (((n = Ku(t, e, s, a)), n !== null))
        return ye(n, t, a), td(n, e, a), !0;
    }
    return !1;
  }
  function Co(t, e, n, a) {
    if (
      ((a = {
        lane: 2,
        revertLane: sr(),
        gesture: null,
        action: a,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      os(t))
    ) {
      if (e) throw Error(o(479));
    } else (e = Ku(t, n, a, 2)), e !== null && ye(e, t, 2);
  }
  function os(t) {
    var e = t.alternate;
    return t === ot || (e !== null && e === ot);
  }
  function Ih(t, e) {
    Ga = es = !0;
    var n = t.pending;
    n === null ? (e.next = e) : ((e.next = n.next), (n.next = e)),
      (t.pending = e);
  }
  function td(t, e, n) {
    if ((n & 4194048) !== 0) {
      var a = e.lanes;
      (a &= t.pendingLanes), (n |= a), (e.lanes = n), lf(t, n);
    }
  }
  var Yi = {
    readContext: $t,
    use: is,
    useCallback: Bt,
    useContext: Bt,
    useEffect: Bt,
    useImperativeHandle: Bt,
    useLayoutEffect: Bt,
    useInsertionEffect: Bt,
    useMemo: Bt,
    useReducer: Bt,
    useRef: Bt,
    useState: Bt,
    useDebugValue: Bt,
    useDeferredValue: Bt,
    useTransition: Bt,
    useSyncExternalStore: Bt,
    useId: Bt,
    useHostTransitionStatus: Bt,
    useFormState: Bt,
    useActionState: Bt,
    useOptimistic: Bt,
    useMemoCache: Bt,
    useCacheRefresh: Bt,
  };
  Yi.useEffectEvent = Bt;
  var ed = {
      readContext: $t,
      use: is,
      useCallback: function (t, e) {
        return (ue().memoizedState = [t, e === void 0 ? null : e]), t;
      },
      useContext: $t,
      useEffect: Lh,
      useImperativeHandle: function (t, e, n) {
        (n = n != null ? n.concat([t]) : null),
          ss(4194308, 4, Gh.bind(null, e, t), n);
      },
      useLayoutEffect: function (t, e) {
        return ss(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        ss(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var n = ue();
        e = e === void 0 ? null : e;
        var a = t();
        if (ca) {
          bn(!0);
          try {
            t();
          } finally {
            bn(!1);
          }
        }
        return (n.memoizedState = [a, e]), a;
      },
      useReducer: function (t, e, n) {
        var a = ue();
        if (n !== void 0) {
          var s = n(e);
          if (ca) {
            bn(!0);
            try {
              n(e);
            } finally {
              bn(!1);
            }
          }
        } else s = e;
        return (
          (a.memoizedState = a.baseState = s),
          (t = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: s,
          }),
          (a.queue = t),
          (t = t.dispatch = Cv.bind(null, ot, t)),
          [a.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = ue();
        return (t = { current: t }), (e.memoizedState = t);
      },
      useState: function (t) {
        t = To(t);
        var e = t.queue,
          n = $h.bind(null, ot, e);
        return (e.dispatch = n), [t.memoizedState, n];
      },
      useDebugValue: Eo,
      useDeferredValue: function (t, e) {
        var n = ue();
        return Mo(n, t, e);
      },
      useTransition: function () {
        var t = To(!1);
        return (
          (t = Jh.bind(null, ot, t.queue, !0, !1)),
          (ue().memoizedState = t),
          [!1, t]
        );
      },
      useSyncExternalStore: function (t, e, n) {
        var a = ot,
          s = ue();
        if (pt) {
          if (n === void 0) throw Error(o(407));
          n = n();
        } else {
          if (((n = e()), wt === null)) throw Error(o(349));
          (dt & 127) !== 0 || xh(a, e, n);
        }
        s.memoizedState = n;
        var r = { value: n, getSnapshot: e };
        return (
          (s.queue = r),
          Lh(Eh.bind(null, a, r, t), [t]),
          (a.flags |= 2048),
          Ka(9, { destroy: void 0 }, Ah.bind(null, a, r, n, e), null),
          n
        );
      },
      useId: function () {
        var t = ue(),
          e = wt.identifierPrefix;
        if (pt) {
          var n = ke,
            a = Je;
          (n = (a & ~(1 << (32 - be(a) - 1))).toString(32) + n),
            (e = "_" + e + "R_" + n),
            (n = ns++),
            0 < n && (e += "H" + n.toString(32)),
            (e += "_");
        } else (n = Tv++), (e = "_" + e + "r_" + n.toString(32) + "_");
        return (t.memoizedState = e);
      },
      useHostTransitionStatus: wo,
      useFormState: jh,
      useActionState: jh,
      useOptimistic: function (t) {
        var e = ue();
        e.memoizedState = e.baseState = t;
        var n = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null,
        };
        return (
          (e.queue = n),
          (e = Co.bind(null, ot, !0, n)),
          (n.dispatch = e),
          [t, e]
        );
      },
      useMemoCache: vo,
      useCacheRefresh: function () {
        return (ue().memoizedState = wv.bind(null, ot));
      },
      useEffectEvent: function (t) {
        var e = ue(),
          n = { impl: t };
        return (
          (e.memoizedState = n),
          function () {
            if ((St & 2) !== 0) throw Error(o(440));
            return n.impl.apply(void 0, arguments);
          }
        );
      },
    },
    zo = {
      readContext: $t,
      use: is,
      useCallback: Kh,
      useContext: $t,
      useEffect: Ao,
      useImperativeHandle: Xh,
      useInsertionEffect: qh,
      useLayoutEffect: Yh,
      useMemo: Zh,
      useReducer: ls,
      useRef: Uh,
      useState: function () {
        return ls(rn);
      },
      useDebugValue: Eo,
      useDeferredValue: function (t, e) {
        var n = qt();
        return Qh(n, Et.memoizedState, t, e);
      },
      useTransition: function () {
        var t = ls(rn)[0],
          e = qt().memoizedState;
        return [typeof t == "boolean" ? t : Hi(t), e];
      },
      useSyncExternalStore: Th,
      useId: Wh,
      useHostTransitionStatus: wo,
      useFormState: Nh,
      useActionState: Nh,
      useOptimistic: function (t, e) {
        var n = qt();
        return wh(n, Et, t, e);
      },
      useMemoCache: vo,
      useCacheRefresh: Ph,
    };
  zo.useEffectEvent = Hh;
  var nd = {
    readContext: $t,
    use: is,
    useCallback: Kh,
    useContext: $t,
    useEffect: Ao,
    useImperativeHandle: Xh,
    useInsertionEffect: qh,
    useLayoutEffect: Yh,
    useMemo: Zh,
    useReducer: bo,
    useRef: Uh,
    useState: function () {
      return bo(rn);
    },
    useDebugValue: Eo,
    useDeferredValue: function (t, e) {
      var n = qt();
      return Et === null ? Mo(n, t, e) : Qh(n, Et.memoizedState, t, e);
    },
    useTransition: function () {
      var t = bo(rn)[0],
        e = qt().memoizedState;
      return [typeof t == "boolean" ? t : Hi(t), e];
    },
    useSyncExternalStore: Th,
    useId: Wh,
    useHostTransitionStatus: wo,
    useFormState: Bh,
    useActionState: Bh,
    useOptimistic: function (t, e) {
      var n = qt();
      return Et !== null
        ? wh(n, Et, t, e)
        : ((n.baseState = t), [t, n.queue.dispatch]);
    },
    useMemoCache: vo,
    useCacheRefresh: Ph,
  };
  nd.useEffectEvent = Hh;
  function Oo(t, e, n, a) {
    (e = t.memoizedState),
      (n = n(a, e)),
      (n = n == null ? e : S({}, e, n)),
      (t.memoizedState = n),
      t.lanes === 0 && (t.updateQueue.baseState = n);
  }
  var Ro = {
    enqueueSetState: function (t, e, n) {
      t = t._reactInternals;
      var a = we(),
        s = Cn(a);
      (s.payload = e),
        n != null && (s.callback = n),
        (e = zn(t, s, a)),
        e !== null && (ye(e, t, a), _i(e, t, a));
    },
    enqueueReplaceState: function (t, e, n) {
      t = t._reactInternals;
      var a = we(),
        s = Cn(a);
      (s.tag = 1),
        (s.payload = e),
        n != null && (s.callback = n),
        (e = zn(t, s, a)),
        e !== null && (ye(e, t, a), _i(e, t, a));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var n = we(),
        a = Cn(n);
      (a.tag = 2),
        e != null && (a.callback = e),
        (e = zn(t, a, n)),
        e !== null && (ye(e, t, n), _i(e, t, n));
    },
  };
  function ad(t, e, n, a, s, r, f) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(a, r, f)
        : e.prototype && e.prototype.isPureReactComponent
        ? !wi(n, a) || !wi(s, r)
        : !0
    );
  }
  function id(t, e, n, a) {
    (t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(n, a),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(n, a),
      e.state !== t && Ro.enqueueReplaceState(e, e.state, null);
  }
  function fa(t, e) {
    var n = e;
    if ("ref" in e) {
      n = {};
      for (var a in e) a !== "ref" && (n[a] = e[a]);
    }
    if ((t = t.defaultProps)) {
      n === e && (n = S({}, n));
      for (var s in t) n[s] === void 0 && (n[s] = t[s]);
    }
    return n;
  }
  function ld(t) {
    ql(t);
  }
  function sd(t) {
    console.error(t);
  }
  function ud(t) {
    ql(t);
  }
  function rs(t, e) {
    try {
      var n = t.onUncaughtError;
      n(e.value, { componentStack: e.stack });
    } catch (a) {
      setTimeout(function () {
        throw a;
      });
    }
  }
  function od(t, e, n) {
    try {
      var a = t.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: e.tag === 1 ? e.stateNode : null,
      });
    } catch (s) {
      setTimeout(function () {
        throw s;
      });
    }
  }
  function Vo(t, e, n) {
    return (
      (n = Cn(n)),
      (n.tag = 3),
      (n.payload = { element: null }),
      (n.callback = function () {
        rs(t, e);
      }),
      n
    );
  }
  function rd(t) {
    return (t = Cn(t)), (t.tag = 3), t;
  }
  function cd(t, e, n, a) {
    var s = n.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var r = a.value;
      (t.payload = function () {
        return s(r);
      }),
        (t.callback = function () {
          od(e, n, a);
        });
    }
    var f = n.stateNode;
    f !== null &&
      typeof f.componentDidCatch == "function" &&
      (t.callback = function () {
        od(e, n, a),
          typeof s != "function" &&
            (_n === null ? (_n = new Set([this])) : _n.add(this));
        var m = a.stack;
        this.componentDidCatch(a.value, {
          componentStack: m !== null ? m : "",
        });
      });
  }
  function zv(t, e, n, a, s) {
    if (
      ((n.flags |= 32768),
      a !== null && typeof a == "object" && typeof a.then == "function")
    ) {
      if (
        ((e = n.alternate),
        e !== null && Ba(e, n, s, !0),
        (n = Ae.current),
        n !== null)
      ) {
        switch (n.tag) {
          case 31:
          case 13:
            return (
              _e === null ? Ts() : n.alternate === null && Ut === 0 && (Ut = 3),
              (n.flags &= -257),
              (n.flags |= 65536),
              (n.lanes = s),
              a === Wl
                ? (n.flags |= 16384)
                : ((e = n.updateQueue),
                  e === null ? (n.updateQueue = new Set([a])) : e.add(a),
                  ar(t, a, s)),
              !1
            );
          case 22:
            return (
              (n.flags |= 65536),
              a === Wl
                ? (n.flags |= 16384)
                : ((e = n.updateQueue),
                  e === null
                    ? ((e = {
                        transitions: null,
                        markerInstances: null,
                        retryQueue: new Set([a]),
                      }),
                      (n.updateQueue = e))
                    : ((n = e.retryQueue),
                      n === null ? (e.retryQueue = new Set([a])) : n.add(a)),
                  ar(t, a, s)),
              !1
            );
        }
        throw Error(o(435, n.tag));
      }
      return ar(t, a, s), Ts(), !1;
    }
    if (pt)
      return (
        (e = Ae.current),
        e !== null
          ? ((e.flags & 65536) === 0 && (e.flags |= 256),
            (e.flags |= 65536),
            (e.lanes = s),
            a !== Wu && ((t = Error(o(422), { cause: a })), Oi(Re(t, n))))
          : (a !== Wu && ((e = Error(o(423), { cause: a })), Oi(Re(e, n))),
            (t = t.current.alternate),
            (t.flags |= 65536),
            (s &= -s),
            (t.lanes |= s),
            (a = Re(a, n)),
            (s = Vo(t.stateNode, a, s)),
            uo(t, s),
            Ut !== 4 && (Ut = 2)),
        !1
      );
    var r = Error(o(520), { cause: a });
    if (
      ((r = Re(r, n)),
      Fi === null ? (Fi = [r]) : Fi.push(r),
      Ut !== 4 && (Ut = 2),
      e === null)
    )
      return !0;
    (a = Re(a, n)), (n = e);
    do {
      switch (n.tag) {
        case 3:
          return (
            (n.flags |= 65536),
            (t = s & -s),
            (n.lanes |= t),
            (t = Vo(n.stateNode, a, t)),
            uo(n, t),
            !1
          );
        case 1:
          if (
            ((e = n.type),
            (r = n.stateNode),
            (n.flags & 128) === 0 &&
              (typeof e.getDerivedStateFromError == "function" ||
                (r !== null &&
                  typeof r.componentDidCatch == "function" &&
                  (_n === null || !_n.has(r)))))
          )
            return (
              (n.flags |= 65536),
              (s &= -s),
              (n.lanes |= s),
              (s = rd(s)),
              cd(s, t, n, a),
              uo(n, s),
              !1
            );
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var jo = Error(o(461)),
    Xt = !1;
  function It(t, e, n, a) {
    e.child = t === null ? mh(e, null, n, a) : ra(e, t.child, n, a);
  }
  function fd(t, e, n, a, s) {
    n = n.render;
    var r = e.ref;
    if ("ref" in a) {
      var f = {};
      for (var m in a) m !== "ref" && (f[m] = a[m]);
    } else f = a;
    return (
      la(e),
      (a = mo(t, e, n, f, r, s)),
      (m = po()),
      t !== null && !Xt
        ? (yo(t, e, s), cn(t, e, s))
        : (pt && m && ku(e), (e.flags |= 1), It(t, e, a, s), e.child)
    );
  }
  function hd(t, e, n, a, s) {
    if (t === null) {
      var r = n.type;
      return typeof r == "function" &&
        !Zu(r) &&
        r.defaultProps === void 0 &&
        n.compare === null
        ? ((e.tag = 15), (e.type = r), dd(t, e, r, a, s))
        : ((t = Kl(n.type, null, a, e, e.mode, s)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((r = t.child), !Yo(t, s))) {
      var f = r.memoizedProps;
      if (
        ((n = n.compare), (n = n !== null ? n : wi), n(f, a) && t.ref === e.ref)
      )
        return cn(t, e, s);
    }
    return (
      (e.flags |= 1),
      (t = an(r, a)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function dd(t, e, n, a, s) {
    if (t !== null) {
      var r = t.memoizedProps;
      if (wi(r, a) && t.ref === e.ref)
        if (((Xt = !1), (e.pendingProps = a = r), Yo(t, s)))
          (t.flags & 131072) !== 0 && (Xt = !0);
        else return (e.lanes = t.lanes), cn(t, e, s);
    }
    return No(t, e, n, a, s);
  }
  function md(t, e, n, a) {
    var s = a.children,
      r = t !== null ? t.memoizedState : null;
    if (
      (t === null &&
        e.stateNode === null &&
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      a.mode === "hidden")
    ) {
      if ((e.flags & 128) !== 0) {
        if (((r = r !== null ? r.baseLanes | n : n), t !== null)) {
          for (a = e.child = t.child, s = 0; a !== null; )
            (s = s | a.lanes | a.childLanes), (a = a.sibling);
          a = s & ~r;
        } else (a = 0), (e.child = null);
        return pd(t, e, r, n, a);
      }
      if ((n & 536870912) !== 0)
        (e.memoizedState = { baseLanes: 0, cachePool: null }),
          t !== null && kl(e, r !== null ? r.cachePool : null),
          r !== null ? gh(e, r) : ro(),
          vh(e);
      else
        return (
          (a = e.lanes = 536870912),
          pd(t, e, r !== null ? r.baseLanes | n : n, n, a)
        );
    } else
      r !== null
        ? (kl(e, r.cachePool), gh(e, r), Rn(), (e.memoizedState = null))
        : (t !== null && kl(e, null), ro(), Rn());
    return It(t, e, s, n), e.child;
  }
  function Gi(t, e) {
    return (
      (t !== null && t.tag === 22) ||
        e.stateNode !== null ||
        (e.stateNode = {
          _visibility: 1,
          _pendingMarkers: null,
          _retryCache: null,
          _transitions: null,
        }),
      e.sibling
    );
  }
  function pd(t, e, n, a, s) {
    var r = ao();
    return (
      (r = r === null ? null : { parent: Yt._currentValue, pool: r }),
      (e.memoizedState = { baseLanes: n, cachePool: r }),
      t !== null && kl(e, null),
      ro(),
      vh(e),
      t !== null && Ba(t, e, a, !0),
      (e.childLanes = s),
      null
    );
  }
  function cs(t, e) {
    return (
      (e = hs({ mode: e.mode, children: e.children }, t.mode)),
      (e.ref = t.ref),
      (t.child = e),
      (e.return = t),
      e
    );
  }
  function yd(t, e, n) {
    return (
      ra(e, t.child, null, n),
      (t = cs(e, e.pendingProps)),
      (t.flags |= 2),
      Ee(e),
      (e.memoizedState = null),
      t
    );
  }
  function Ov(t, e, n) {
    var a = e.pendingProps,
      s = (e.flags & 128) !== 0;
    if (((e.flags &= -129), t === null)) {
      if (pt) {
        if (a.mode === "hidden")
          return (t = cs(e, a)), (e.lanes = 536870912), Gi(null, t);
        if (
          (fo(e),
          (t = Ot)
            ? ((t = Cm(t, Ne)),
              (t = t !== null && t.data === "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: An !== null ? { id: Je, overflow: ke } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (n = If(t)),
                (n.return = e),
                (e.child = n),
                (Pt = e),
                (Ot = null)))
            : (t = null),
          t === null)
        )
          throw Mn(e);
        return (e.lanes = 536870912), null;
      }
      return cs(e, a);
    }
    var r = t.memoizedState;
    if (r !== null) {
      var f = r.dehydrated;
      if ((fo(e), s))
        if (e.flags & 256) (e.flags &= -257), (e = yd(t, e, n));
        else if (e.memoizedState !== null)
          (e.child = t.child), (e.flags |= 128), (e = null);
        else throw Error(o(558));
      else if (
        (Xt || Ba(t, e, n, !1), (s = (n & t.childLanes) !== 0), Xt || s)
      ) {
        if (
          ((a = wt),
          a !== null && ((f = sf(a, n)), f !== 0 && f !== r.retryLane))
        )
          throw ((r.retryLane = f), ea(t, f), ye(a, t, f), jo);
        Ts(), (e = yd(t, e, n));
      } else
        (t = r.treeContext),
          (Ot = Be(f.nextSibling)),
          (Pt = e),
          (pt = !0),
          (En = null),
          (Ne = !1),
          t !== null && nh(e, t),
          (e = cs(e, a)),
          (e.flags |= 4096);
      return e;
    }
    return (
      (t = an(t.child, { mode: a.mode, children: a.children })),
      (t.ref = e.ref),
      (e.child = t),
      (t.return = e),
      t
    );
  }
  function fs(t, e) {
    var n = e.ref;
    if (n === null) t !== null && t.ref !== null && (e.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object") throw Error(o(284));
      (t === null || t.ref !== n) && (e.flags |= 4194816);
    }
  }
  function No(t, e, n, a, s) {
    return (
      la(e),
      (n = mo(t, e, n, a, void 0, s)),
      (a = po()),
      t !== null && !Xt
        ? (yo(t, e, s), cn(t, e, s))
        : (pt && a && ku(e), (e.flags |= 1), It(t, e, n, s), e.child)
    );
  }
  function gd(t, e, n, a, s, r) {
    return (
      la(e),
      (e.updateQueue = null),
      (n = bh(e, a, n, s)),
      Sh(t),
      (a = po()),
      t !== null && !Xt
        ? (yo(t, e, r), cn(t, e, r))
        : (pt && a && ku(e), (e.flags |= 1), It(t, e, n, r), e.child)
    );
  }
  function vd(t, e, n, a, s) {
    if ((la(e), e.stateNode === null)) {
      var r = Va,
        f = n.contextType;
      typeof f == "object" && f !== null && (r = $t(f)),
        (r = new n(a, r)),
        (e.memoizedState =
          r.state !== null && r.state !== void 0 ? r.state : null),
        (r.updater = Ro),
        (e.stateNode = r),
        (r._reactInternals = e),
        (r = e.stateNode),
        (r.props = a),
        (r.state = e.memoizedState),
        (r.refs = {}),
        lo(e),
        (f = n.contextType),
        (r.context = typeof f == "object" && f !== null ? $t(f) : Va),
        (r.state = e.memoizedState),
        (f = n.getDerivedStateFromProps),
        typeof f == "function" && (Oo(e, n, f, a), (r.state = e.memoizedState)),
        typeof n.getDerivedStateFromProps == "function" ||
          typeof r.getSnapshotBeforeUpdate == "function" ||
          (typeof r.UNSAFE_componentWillMount != "function" &&
            typeof r.componentWillMount != "function") ||
          ((f = r.state),
          typeof r.componentWillMount == "function" && r.componentWillMount(),
          typeof r.UNSAFE_componentWillMount == "function" &&
            r.UNSAFE_componentWillMount(),
          f !== r.state && Ro.enqueueReplaceState(r, r.state, null),
          Ui(e, a, r, s),
          Bi(),
          (r.state = e.memoizedState)),
        typeof r.componentDidMount == "function" && (e.flags |= 4194308),
        (a = !0);
    } else if (t === null) {
      r = e.stateNode;
      var m = e.memoizedProps,
        b = fa(n, m);
      r.props = b;
      var w = r.context,
        V = n.contextType;
      (f = Va), typeof V == "object" && V !== null && (f = $t(V));
      var B = n.getDerivedStateFromProps;
      (V =
        typeof B == "function" ||
        typeof r.getSnapshotBeforeUpdate == "function"),
        (m = e.pendingProps !== m),
        V ||
          (typeof r.UNSAFE_componentWillReceiveProps != "function" &&
            typeof r.componentWillReceiveProps != "function") ||
          ((m || w !== f) && id(e, r, a, f)),
        (wn = !1);
      var C = e.memoizedState;
      (r.state = C),
        Ui(e, a, r, s),
        Bi(),
        (w = e.memoizedState),
        m || C !== w || wn
          ? (typeof B == "function" && (Oo(e, n, B, a), (w = e.memoizedState)),
            (b = wn || ad(e, n, b, a, C, w, f))
              ? (V ||
                  (typeof r.UNSAFE_componentWillMount != "function" &&
                    typeof r.componentWillMount != "function") ||
                  (typeof r.componentWillMount == "function" &&
                    r.componentWillMount(),
                  typeof r.UNSAFE_componentWillMount == "function" &&
                    r.UNSAFE_componentWillMount()),
                typeof r.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof r.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = a),
                (e.memoizedState = w)),
            (r.props = a),
            (r.state = w),
            (r.context = f),
            (a = b))
          : (typeof r.componentDidMount == "function" && (e.flags |= 4194308),
            (a = !1));
    } else {
      (r = e.stateNode),
        so(t, e),
        (f = e.memoizedProps),
        (V = fa(n, f)),
        (r.props = V),
        (B = e.pendingProps),
        (C = r.context),
        (w = n.contextType),
        (b = Va),
        typeof w == "object" && w !== null && (b = $t(w)),
        (m = n.getDerivedStateFromProps),
        (w =
          typeof m == "function" ||
          typeof r.getSnapshotBeforeUpdate == "function") ||
          (typeof r.UNSAFE_componentWillReceiveProps != "function" &&
            typeof r.componentWillReceiveProps != "function") ||
          ((f !== B || C !== b) && id(e, r, a, b)),
        (wn = !1),
        (C = e.memoizedState),
        (r.state = C),
        Ui(e, a, r, s),
        Bi();
      var z = e.memoizedState;
      f !== B ||
      C !== z ||
      wn ||
      (t !== null && t.dependencies !== null && Ql(t.dependencies))
        ? (typeof m == "function" && (Oo(e, n, m, a), (z = e.memoizedState)),
          (V =
            wn ||
            ad(e, n, V, a, C, z, b) ||
            (t !== null && t.dependencies !== null && Ql(t.dependencies)))
            ? (w ||
                (typeof r.UNSAFE_componentWillUpdate != "function" &&
                  typeof r.componentWillUpdate != "function") ||
                (typeof r.componentWillUpdate == "function" &&
                  r.componentWillUpdate(a, z, b),
                typeof r.UNSAFE_componentWillUpdate == "function" &&
                  r.UNSAFE_componentWillUpdate(a, z, b)),
              typeof r.componentDidUpdate == "function" && (e.flags |= 4),
              typeof r.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof r.componentDidUpdate != "function" ||
                (f === t.memoizedProps && C === t.memoizedState) ||
                (e.flags |= 4),
              typeof r.getSnapshotBeforeUpdate != "function" ||
                (f === t.memoizedProps && C === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = a),
              (e.memoizedState = z)),
          (r.props = a),
          (r.state = z),
          (r.context = b),
          (a = V))
        : (typeof r.componentDidUpdate != "function" ||
            (f === t.memoizedProps && C === t.memoizedState) ||
            (e.flags |= 4),
          typeof r.getSnapshotBeforeUpdate != "function" ||
            (f === t.memoizedProps && C === t.memoizedState) ||
            (e.flags |= 1024),
          (a = !1));
    }
    return (
      (r = a),
      fs(t, e),
      (a = (e.flags & 128) !== 0),
      r || a
        ? ((r = e.stateNode),
          (n =
            a && typeof n.getDerivedStateFromError != "function"
              ? null
              : r.render()),
          (e.flags |= 1),
          t !== null && a
            ? ((e.child = ra(e, t.child, null, s)),
              (e.child = ra(e, null, n, s)))
            : It(t, e, n, s),
          (e.memoizedState = r.state),
          (t = e.child))
        : (t = cn(t, e, s)),
      t
    );
  }
  function Sd(t, e, n, a) {
    return aa(), (e.flags |= 256), It(t, e, n, a), e.child;
  }
  var _o = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null,
  };
  function Bo(t) {
    return { baseLanes: t, cachePool: oh() };
  }
  function Uo(t, e, n) {
    return (t = t !== null ? t.childLanes & ~n : 0), e && (t |= De), t;
  }
  function bd(t, e, n) {
    var a = e.pendingProps,
      s = !1,
      r = (e.flags & 128) !== 0,
      f;
    if (
      ((f = r) ||
        (f =
          t !== null && t.memoizedState === null ? !1 : (Ht.current & 2) !== 0),
      f && ((s = !0), (e.flags &= -129)),
      (f = (e.flags & 32) !== 0),
      (e.flags &= -33),
      t === null)
    ) {
      if (pt) {
        if (
          (s ? On(e) : Rn(),
          (t = Ot)
            ? ((t = Cm(t, Ne)),
              (t = t !== null && t.data !== "&" ? t : null),
              t !== null &&
                ((e.memoizedState = {
                  dehydrated: t,
                  treeContext: An !== null ? { id: Je, overflow: ke } : null,
                  retryLane: 536870912,
                  hydrationErrors: null,
                }),
                (n = If(t)),
                (n.return = e),
                (e.child = n),
                (Pt = e),
                (Ot = null)))
            : (t = null),
          t === null)
        )
          throw Mn(e);
        return Sr(t) ? (e.lanes = 32) : (e.lanes = 536870912), null;
      }
      var m = a.children;
      return (
        (a = a.fallback),
        s
          ? (Rn(),
            (s = e.mode),
            (m = hs({ mode: "hidden", children: m }, s)),
            (a = na(a, s, n, null)),
            (m.return = e),
            (a.return = e),
            (m.sibling = a),
            (e.child = m),
            (a = e.child),
            (a.memoizedState = Bo(n)),
            (a.childLanes = Uo(t, f, n)),
            (e.memoizedState = _o),
            Gi(null, a))
          : (On(e), Lo(e, m))
      );
    }
    var b = t.memoizedState;
    if (b !== null && ((m = b.dehydrated), m !== null)) {
      if (r)
        e.flags & 256
          ? (On(e), (e.flags &= -257), (e = Ho(t, e, n)))
          : e.memoizedState !== null
          ? (Rn(), (e.child = t.child), (e.flags |= 128), (e = null))
          : (Rn(),
            (m = a.fallback),
            (s = e.mode),
            (a = hs({ mode: "visible", children: a.children }, s)),
            (m = na(m, s, n, null)),
            (m.flags |= 2),
            (a.return = e),
            (m.return = e),
            (a.sibling = m),
            (e.child = a),
            ra(e, t.child, null, n),
            (a = e.child),
            (a.memoizedState = Bo(n)),
            (a.childLanes = Uo(t, f, n)),
            (e.memoizedState = _o),
            (e = Gi(null, a)));
      else if ((On(e), Sr(m))) {
        if (((f = m.nextSibling && m.nextSibling.dataset), f)) var w = f.dgst;
        (f = w),
          (a = Error(o(419))),
          (a.stack = ""),
          (a.digest = f),
          Oi({ value: a, source: null, stack: null }),
          (e = Ho(t, e, n));
      } else if (
        (Xt || Ba(t, e, n, !1), (f = (n & t.childLanes) !== 0), Xt || f)
      ) {
        if (
          ((f = wt),
          f !== null && ((a = sf(f, n)), a !== 0 && a !== b.retryLane))
        )
          throw ((b.retryLane = a), ea(t, a), ye(f, t, a), jo);
        vr(m) || Ts(), (e = Ho(t, e, n));
      } else
        vr(m)
          ? ((e.flags |= 192), (e.child = t.child), (e = null))
          : ((t = b.treeContext),
            (Ot = Be(m.nextSibling)),
            (Pt = e),
            (pt = !0),
            (En = null),
            (Ne = !1),
            t !== null && nh(e, t),
            (e = Lo(e, a.children)),
            (e.flags |= 4096));
      return e;
    }
    return s
      ? (Rn(),
        (m = a.fallback),
        (s = e.mode),
        (b = t.child),
        (w = b.sibling),
        (a = an(b, { mode: "hidden", children: a.children })),
        (a.subtreeFlags = b.subtreeFlags & 65011712),
        w !== null ? (m = an(w, m)) : ((m = na(m, s, n, null)), (m.flags |= 2)),
        (m.return = e),
        (a.return = e),
        (a.sibling = m),
        (e.child = a),
        Gi(null, a),
        (a = e.child),
        (m = t.child.memoizedState),
        m === null
          ? (m = Bo(n))
          : ((s = m.cachePool),
            s !== null
              ? ((b = Yt._currentValue),
                (s = s.parent !== b ? { parent: b, pool: b } : s))
              : (s = oh()),
            (m = { baseLanes: m.baseLanes | n, cachePool: s })),
        (a.memoizedState = m),
        (a.childLanes = Uo(t, f, n)),
        (e.memoizedState = _o),
        Gi(t.child, a))
      : (On(e),
        (n = t.child),
        (t = n.sibling),
        (n = an(n, { mode: "visible", children: a.children })),
        (n.return = e),
        (n.sibling = null),
        t !== null &&
          ((f = e.deletions),
          f === null ? ((e.deletions = [t]), (e.flags |= 16)) : f.push(t)),
        (e.child = n),
        (e.memoizedState = null),
        n);
  }
  function Lo(t, e) {
    return (
      (e = hs({ mode: "visible", children: e }, t.mode)),
      (e.return = t),
      (t.child = e)
    );
  }
  function hs(t, e) {
    return (t = xe(22, t, null, e)), (t.lanes = 0), t;
  }
  function Ho(t, e, n) {
    return (
      ra(e, t.child, null, n),
      (t = Lo(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function Td(t, e, n) {
    t.lanes |= e;
    var a = t.alternate;
    a !== null && (a.lanes |= e), Iu(t.return, e, n);
  }
  function qo(t, e, n, a, s, r) {
    var f = t.memoizedState;
    f === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: a,
          tail: n,
          tailMode: s,
          treeForkCount: r,
        })
      : ((f.isBackwards = e),
        (f.rendering = null),
        (f.renderingStartTime = 0),
        (f.last = a),
        (f.tail = n),
        (f.tailMode = s),
        (f.treeForkCount = r));
  }
  function xd(t, e, n) {
    var a = e.pendingProps,
      s = a.revealOrder,
      r = a.tail;
    a = a.children;
    var f = Ht.current,
      m = (f & 2) !== 0;
    if (
      (m ? ((f = (f & 1) | 2), (e.flags |= 128)) : (f &= 1),
      G(Ht, f),
      It(t, e, a, n),
      (a = pt ? zi : 0),
      !m && t !== null && (t.flags & 128) !== 0)
    )
      t: for (t = e.child; t !== null; ) {
        if (t.tag === 13) t.memoizedState !== null && Td(t, n, e);
        else if (t.tag === 19) Td(t, n, e);
        else if (t.child !== null) {
          (t.child.return = t), (t = t.child);
          continue;
        }
        if (t === e) break t;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) break t;
          t = t.return;
        }
        (t.sibling.return = t.return), (t = t.sibling);
      }
    switch (s) {
      case "forwards":
        for (n = e.child, s = null; n !== null; )
          (t = n.alternate),
            t !== null && ts(t) === null && (s = n),
            (n = n.sibling);
        (n = s),
          n === null
            ? ((s = e.child), (e.child = null))
            : ((s = n.sibling), (n.sibling = null)),
          qo(e, !1, s, n, r, a);
        break;
      case "backwards":
      case "unstable_legacy-backwards":
        for (n = null, s = e.child, e.child = null; s !== null; ) {
          if (((t = s.alternate), t !== null && ts(t) === null)) {
            e.child = s;
            break;
          }
          (t = s.sibling), (s.sibling = n), (n = s), (s = t);
        }
        qo(e, !0, n, null, r, a);
        break;
      case "together":
        qo(e, !1, null, null, void 0, a);
        break;
      default:
        e.memoizedState = null;
    }
    return e.child;
  }
  function cn(t, e, n) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (Nn |= e.lanes),
      (n & e.childLanes) === 0)
    )
      if (t !== null) {
        if ((Ba(t, e, n, !1), (n & e.childLanes) === 0)) return null;
      } else return null;
    if (t !== null && e.child !== t.child) throw Error(o(153));
    if (e.child !== null) {
      for (
        t = e.child, n = an(t, t.pendingProps), e.child = n, n.return = e;
        t.sibling !== null;

      )
        (t = t.sibling),
          (n = n.sibling = an(t, t.pendingProps)),
          (n.return = e);
      n.sibling = null;
    }
    return e.child;
  }
  function Yo(t, e) {
    return (t.lanes & e) !== 0
      ? !0
      : ((t = t.dependencies), !!(t !== null && Ql(t)));
  }
  function Rv(t, e, n) {
    switch (e.tag) {
      case 3:
        Nt(e, e.stateNode.containerInfo),
          Dn(e, Yt, t.memoizedState.cache),
          aa();
        break;
      case 27:
      case 5:
        mi(e);
        break;
      case 4:
        Nt(e, e.stateNode.containerInfo);
        break;
      case 10:
        Dn(e, e.type, e.memoizedProps.value);
        break;
      case 31:
        if (e.memoizedState !== null) return (e.flags |= 128), fo(e), null;
        break;
      case 13:
        var a = e.memoizedState;
        if (a !== null)
          return a.dehydrated !== null
            ? (On(e), (e.flags |= 128), null)
            : (n & e.child.childLanes) !== 0
            ? bd(t, e, n)
            : (On(e), (t = cn(t, e, n)), t !== null ? t.sibling : null);
        On(e);
        break;
      case 19:
        var s = (t.flags & 128) !== 0;
        if (
          ((a = (n & e.childLanes) !== 0),
          a || (Ba(t, e, n, !1), (a = (n & e.childLanes) !== 0)),
          s)
        ) {
          if (a) return xd(t, e, n);
          e.flags |= 128;
        }
        if (
          ((s = e.memoizedState),
          s !== null &&
            ((s.rendering = null), (s.tail = null), (s.lastEffect = null)),
          G(Ht, Ht.current),
          a)
        )
          break;
        return null;
      case 22:
        return (e.lanes = 0), md(t, e, n, e.pendingProps);
      case 24:
        Dn(e, Yt, t.memoizedState.cache);
    }
    return cn(t, e, n);
  }
  function Ad(t, e, n) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps) Xt = !0;
      else {
        if (!Yo(t, n) && (e.flags & 128) === 0) return (Xt = !1), Rv(t, e, n);
        Xt = (t.flags & 131072) !== 0;
      }
    else (Xt = !1), pt && (e.flags & 1048576) !== 0 && eh(e, zi, e.index);
    switch (((e.lanes = 0), e.tag)) {
      case 16:
        t: {
          var a = e.pendingProps;
          if (((t = ua(e.elementType)), (e.type = t), typeof t == "function"))
            Zu(t)
              ? ((a = fa(t, a)), (e.tag = 1), (e = vd(null, e, t, a, n)))
              : ((e.tag = 0), (e = No(null, e, t, a, n)));
          else {
            if (t != null) {
              var s = t.$$typeof;
              if (s === F) {
                (e.tag = 11), (e = fd(null, e, t, a, n));
                break t;
              } else if (s === $) {
                (e.tag = 14), (e = hd(null, e, t, a, n));
                break t;
              }
            }
            throw ((e = se(t) || t), Error(o(306, e, "")));
          }
        }
        return e;
      case 0:
        return No(t, e, e.type, e.pendingProps, n);
      case 1:
        return (a = e.type), (s = fa(a, e.pendingProps)), vd(t, e, a, s, n);
      case 3:
        t: {
          if ((Nt(e, e.stateNode.containerInfo), t === null))
            throw Error(o(387));
          a = e.pendingProps;
          var r = e.memoizedState;
          (s = r.element), so(t, e), Ui(e, a, null, n);
          var f = e.memoizedState;
          if (
            ((a = f.cache),
            Dn(e, Yt, a),
            a !== r.cache && to(e, [Yt], n, !0),
            Bi(),
            (a = f.element),
            r.isDehydrated)
          )
            if (
              ((r = { element: a, isDehydrated: !1, cache: f.cache }),
              (e.updateQueue.baseState = r),
              (e.memoizedState = r),
              e.flags & 256)
            ) {
              e = Sd(t, e, a, n);
              break t;
            } else if (a !== s) {
              (s = Re(Error(o(424)), e)), Oi(s), (e = Sd(t, e, a, n));
              break t;
            } else
              for (
                t = e.stateNode.containerInfo,
                  t.nodeType === 9
                    ? (t = t.body)
                    : (t = t.nodeName === "HTML" ? t.ownerDocument.body : t),
                  Ot = Be(t.firstChild),
                  Pt = e,
                  pt = !0,
                  En = null,
                  Ne = !0,
                  n = mh(e, null, a, n),
                  e.child = n;
                n;

              )
                (n.flags = (n.flags & -3) | 4096), (n = n.sibling);
          else {
            if ((aa(), a === s)) {
              e = cn(t, e, n);
              break t;
            }
            It(t, e, a, n);
          }
          e = e.child;
        }
        return e;
      case 26:
        return (
          fs(t, e),
          t === null
            ? (n = Nm(e.type, null, e.pendingProps, null))
              ? (e.memoizedState = n)
              : pt ||
                ((n = e.type),
                (t = e.pendingProps),
                (a = Cs(et.current).createElement(n)),
                (a[Wt] = e),
                (a[ce] = t),
                te(a, n, t),
                kt(a),
                (e.stateNode = a))
            : (e.memoizedState = Nm(
                e.type,
                t.memoizedProps,
                e.pendingProps,
                t.memoizedState
              )),
          null
        );
      case 27:
        return (
          mi(e),
          t === null &&
            pt &&
            ((a = e.stateNode = Rm(e.type, e.pendingProps, et.current)),
            (Pt = e),
            (Ne = !0),
            (s = Ot),
            Hn(e.type) ? ((br = s), (Ot = Be(a.firstChild))) : (Ot = s)),
          It(t, e, e.pendingProps.children, n),
          fs(t, e),
          t === null && (e.flags |= 4194304),
          e.child
        );
      case 5:
        return (
          t === null &&
            pt &&
            ((s = a = Ot) &&
              ((a = u1(a, e.type, e.pendingProps, Ne)),
              a !== null
                ? ((e.stateNode = a),
                  (Pt = e),
                  (Ot = Be(a.firstChild)),
                  (Ne = !1),
                  (s = !0))
                : (s = !1)),
            s || Mn(e)),
          mi(e),
          (s = e.type),
          (r = e.pendingProps),
          (f = t !== null ? t.memoizedProps : null),
          (a = r.children),
          pr(s, r) ? (a = null) : f !== null && pr(s, f) && (e.flags |= 32),
          e.memoizedState !== null &&
            ((s = mo(t, e, xv, null, null, n)), (al._currentValue = s)),
          fs(t, e),
          It(t, e, a, n),
          e.child
        );
      case 6:
        return (
          t === null &&
            pt &&
            ((t = n = Ot) &&
              ((n = o1(n, e.pendingProps, Ne)),
              n !== null
                ? ((e.stateNode = n), (Pt = e), (Ot = null), (t = !0))
                : (t = !1)),
            t || Mn(e)),
          null
        );
      case 13:
        return bd(t, e, n);
      case 4:
        return (
          Nt(e, e.stateNode.containerInfo),
          (a = e.pendingProps),
          t === null ? (e.child = ra(e, null, a, n)) : It(t, e, a, n),
          e.child
        );
      case 11:
        return fd(t, e, e.type, e.pendingProps, n);
      case 7:
        return It(t, e, e.pendingProps, n), e.child;
      case 8:
        return It(t, e, e.pendingProps.children, n), e.child;
      case 12:
        return It(t, e, e.pendingProps.children, n), e.child;
      case 10:
        return (
          (a = e.pendingProps),
          Dn(e, e.type, a.value),
          It(t, e, a.children, n),
          e.child
        );
      case 9:
        return (
          (s = e.type._context),
          (a = e.pendingProps.children),
          la(e),
          (s = $t(s)),
          (a = a(s)),
          (e.flags |= 1),
          It(t, e, a, n),
          e.child
        );
      case 14:
        return hd(t, e, e.type, e.pendingProps, n);
      case 15:
        return dd(t, e, e.type, e.pendingProps, n);
      case 19:
        return xd(t, e, n);
      case 31:
        return Ov(t, e, n);
      case 22:
        return md(t, e, n, e.pendingProps);
      case 24:
        return (
          la(e),
          (a = $t(Yt)),
          t === null
            ? ((s = ao()),
              s === null &&
                ((s = wt),
                (r = eo()),
                (s.pooledCache = r),
                r.refCount++,
                r !== null && (s.pooledCacheLanes |= n),
                (s = r)),
              (e.memoizedState = { parent: a, cache: s }),
              lo(e),
              Dn(e, Yt, s))
            : ((t.lanes & n) !== 0 && (so(t, e), Ui(e, null, null, n), Bi()),
              (s = t.memoizedState),
              (r = e.memoizedState),
              s.parent !== a
                ? ((s = { parent: a, cache: a }),
                  (e.memoizedState = s),
                  e.lanes === 0 &&
                    (e.memoizedState = e.updateQueue.baseState = s),
                  Dn(e, Yt, a))
                : ((a = r.cache),
                  Dn(e, Yt, a),
                  a !== s.cache && to(e, [Yt], n, !0))),
          It(t, e, e.pendingProps.children, n),
          e.child
        );
      case 29:
        throw e.pendingProps;
    }
    throw Error(o(156, e.tag));
  }
  function fn(t) {
    t.flags |= 4;
  }
  function Go(t, e, n, a, s) {
    if (((e = (t.mode & 32) !== 0) && (e = !1), e)) {
      if (((t.flags |= 16777216), (s & 335544128) === s))
        if (t.stateNode.complete) t.flags |= 8192;
        else if (Wd()) t.flags |= 8192;
        else throw ((oa = Wl), io);
    } else t.flags &= -16777217;
  }
  function Ed(t, e) {
    if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0)
      t.flags &= -16777217;
    else if (((t.flags |= 16777216), !Hm(e)))
      if (Wd()) t.flags |= 8192;
      else throw ((oa = Wl), io);
  }
  function ds(t, e) {
    e !== null && (t.flags |= 4),
      t.flags & 16384 &&
        ((e = t.tag !== 22 ? nf() : 536870912), (t.lanes |= e), (ka |= e));
  }
  function Xi(t, e) {
    if (!pt)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var n = null; e !== null; )
            e.alternate !== null && (n = e), (e = e.sibling);
          n === null ? (t.tail = null) : (n.sibling = null);
          break;
        case "collapsed":
          n = t.tail;
          for (var a = null; n !== null; )
            n.alternate !== null && (a = n), (n = n.sibling);
          a === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (a.sibling = null);
      }
  }
  function Rt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      n = 0,
      a = 0;
    if (e)
      for (var s = t.child; s !== null; )
        (n |= s.lanes | s.childLanes),
          (a |= s.subtreeFlags & 65011712),
          (a |= s.flags & 65011712),
          (s.return = t),
          (s = s.sibling);
    else
      for (s = t.child; s !== null; )
        (n |= s.lanes | s.childLanes),
          (a |= s.subtreeFlags),
          (a |= s.flags),
          (s.return = t),
          (s = s.sibling);
    return (t.subtreeFlags |= a), (t.childLanes = n), e;
  }
  function Vv(t, e, n) {
    var a = e.pendingProps;
    switch ((Fu(e), e.tag)) {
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
        return (
          (n = e.stateNode),
          (a = null),
          t !== null && (a = t.memoizedState.cache),
          e.memoizedState.cache !== a && (e.flags |= 2048),
          un(Yt),
          bt(),
          n.pendingContext &&
            ((n.context = n.pendingContext), (n.pendingContext = null)),
          (t === null || t.child === null) &&
            (_a(e)
              ? fn(e)
              : t === null ||
                (t.memoizedState.isDehydrated && (e.flags & 256) === 0) ||
                ((e.flags |= 1024), Pu())),
          Rt(e),
          null
        );
      case 26:
        var s = e.type,
          r = e.memoizedState;
        return (
          t === null
            ? (fn(e),
              r !== null ? (Rt(e), Ed(e, r)) : (Rt(e), Go(e, s, null, a, n)))
            : r
            ? r !== t.memoizedState
              ? (fn(e), Rt(e), Ed(e, r))
              : (Rt(e), (e.flags &= -16777217))
            : ((t = t.memoizedProps),
              t !== a && fn(e),
              Rt(e),
              Go(e, s, t, a, n)),
          null
        );
      case 27:
        if (
          (El(e),
          (n = et.current),
          (s = e.type),
          t !== null && e.stateNode != null)
        )
          t.memoizedProps !== a && fn(e);
        else {
          if (!a) {
            if (e.stateNode === null) throw Error(o(166));
            return Rt(e), null;
          }
          (t = Z.current),
            _a(e) ? ah(e) : ((t = Rm(s, a, n)), (e.stateNode = t), fn(e));
        }
        return Rt(e), null;
      case 5:
        if ((El(e), (s = e.type), t !== null && e.stateNode != null))
          t.memoizedProps !== a && fn(e);
        else {
          if (!a) {
            if (e.stateNode === null) throw Error(o(166));
            return Rt(e), null;
          }
          if (((r = Z.current), _a(e))) ah(e);
          else {
            var f = Cs(et.current);
            switch (r) {
              case 1:
                r = f.createElementNS("http://www.w3.org/2000/svg", s);
                break;
              case 2:
                r = f.createElementNS("http://www.w3.org/1998/Math/MathML", s);
                break;
              default:
                switch (s) {
                  case "svg":
                    r = f.createElementNS("http://www.w3.org/2000/svg", s);
                    break;
                  case "math":
                    r = f.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    (r = f.createElement("div")),
                      (r.innerHTML = "<script></script>"),
                      (r = r.removeChild(r.firstChild));
                    break;
                  case "select":
                    (r =
                      typeof a.is == "string"
                        ? f.createElement("select", { is: a.is })
                        : f.createElement("select")),
                      a.multiple
                        ? (r.multiple = !0)
                        : a.size && (r.size = a.size);
                    break;
                  default:
                    r =
                      typeof a.is == "string"
                        ? f.createElement(s, { is: a.is })
                        : f.createElement(s);
                }
            }
            (r[Wt] = e), (r[ce] = a);
            t: for (f = e.child; f !== null; ) {
              if (f.tag === 5 || f.tag === 6) r.appendChild(f.stateNode);
              else if (f.tag !== 4 && f.tag !== 27 && f.child !== null) {
                (f.child.return = f), (f = f.child);
                continue;
              }
              if (f === e) break t;
              for (; f.sibling === null; ) {
                if (f.return === null || f.return === e) break t;
                f = f.return;
              }
              (f.sibling.return = f.return), (f = f.sibling);
            }
            e.stateNode = r;
            t: switch ((te(r, s, a), s)) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break t;
              case "img":
                a = !0;
                break t;
              default:
                a = !1;
            }
            a && fn(e);
          }
        }
        return (
          Rt(e),
          Go(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, n),
          null
        );
      case 6:
        if (t && e.stateNode != null) t.memoizedProps !== a && fn(e);
        else {
          if (typeof a != "string" && e.stateNode === null) throw Error(o(166));
          if (((t = et.current), _a(e))) {
            if (
              ((t = e.stateNode),
              (n = e.memoizedProps),
              (a = null),
              (s = Pt),
              s !== null)
            )
              switch (s.tag) {
                case 27:
                case 5:
                  a = s.memoizedProps;
              }
            (t[Wt] = e),
              (t = !!(
                t.nodeValue === n ||
                (a !== null && a.suppressHydrationWarning === !0) ||
                bm(t.nodeValue, n)
              )),
              t || Mn(e, !0);
          } else (t = Cs(t).createTextNode(a)), (t[Wt] = e), (e.stateNode = t);
        }
        return Rt(e), null;
      case 31:
        if (((n = e.memoizedState), t === null || t.memoizedState !== null)) {
          if (((a = _a(e)), n !== null)) {
            if (t === null) {
              if (!a) throw Error(o(318));
              if (
                ((t = e.memoizedState),
                (t = t !== null ? t.dehydrated : null),
                !t)
              )
                throw Error(o(557));
              t[Wt] = e;
            } else
              aa(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4);
            Rt(e), (t = !1);
          } else
            (n = Pu()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = n),
              (t = !0);
          if (!t) return e.flags & 256 ? (Ee(e), e) : (Ee(e), null);
          if ((e.flags & 128) !== 0) throw Error(o(558));
        }
        return Rt(e), null;
      case 13:
        if (
          ((a = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (((s = _a(e)), a !== null && a.dehydrated !== null)) {
            if (t === null) {
              if (!s) throw Error(o(318));
              if (
                ((s = e.memoizedState),
                (s = s !== null ? s.dehydrated : null),
                !s)
              )
                throw Error(o(317));
              s[Wt] = e;
            } else
              aa(),
                (e.flags & 128) === 0 && (e.memoizedState = null),
                (e.flags |= 4);
            Rt(e), (s = !1);
          } else
            (s = Pu()),
              t !== null &&
                t.memoizedState !== null &&
                (t.memoizedState.hydrationErrors = s),
              (s = !0);
          if (!s) return e.flags & 256 ? (Ee(e), e) : (Ee(e), null);
        }
        return (
          Ee(e),
          (e.flags & 128) !== 0
            ? ((e.lanes = n), e)
            : ((n = a !== null),
              (t = t !== null && t.memoizedState !== null),
              n &&
                ((a = e.child),
                (s = null),
                a.alternate !== null &&
                  a.alternate.memoizedState !== null &&
                  a.alternate.memoizedState.cachePool !== null &&
                  (s = a.alternate.memoizedState.cachePool.pool),
                (r = null),
                a.memoizedState !== null &&
                  a.memoizedState.cachePool !== null &&
                  (r = a.memoizedState.cachePool.pool),
                r !== s && (a.flags |= 2048)),
              n !== t && n && (e.child.flags |= 8192),
              ds(e, e.updateQueue),
              Rt(e),
              null)
        );
      case 4:
        return bt(), t === null && cr(e.stateNode.containerInfo), Rt(e), null;
      case 10:
        return un(e.type), Rt(e), null;
      case 19:
        if ((_(Ht), (a = e.memoizedState), a === null)) return Rt(e), null;
        if (((s = (e.flags & 128) !== 0), (r = a.rendering), r === null))
          if (s) Xi(a, !1);
          else {
            if (Ut !== 0 || (t !== null && (t.flags & 128) !== 0))
              for (t = e.child; t !== null; ) {
                if (((r = ts(t)), r !== null)) {
                  for (
                    e.flags |= 128,
                      Xi(a, !1),
                      t = r.updateQueue,
                      e.updateQueue = t,
                      ds(e, t),
                      e.subtreeFlags = 0,
                      t = n,
                      n = e.child;
                    n !== null;

                  )
                    $f(n, t), (n = n.sibling);
                  return (
                    G(Ht, (Ht.current & 1) | 2),
                    pt && ln(e, a.treeForkCount),
                    e.child
                  );
                }
                t = t.sibling;
              }
            a.tail !== null &&
              ve() > vs &&
              ((e.flags |= 128), (s = !0), Xi(a, !1), (e.lanes = 4194304));
          }
        else {
          if (!s)
            if (((t = ts(r)), t !== null)) {
              if (
                ((e.flags |= 128),
                (s = !0),
                (t = t.updateQueue),
                (e.updateQueue = t),
                ds(e, t),
                Xi(a, !0),
                a.tail === null &&
                  a.tailMode === "hidden" &&
                  !r.alternate &&
                  !pt)
              )
                return Rt(e), null;
            } else
              2 * ve() - a.renderingStartTime > vs &&
                n !== 536870912 &&
                ((e.flags |= 128), (s = !0), Xi(a, !1), (e.lanes = 4194304));
          a.isBackwards
            ? ((r.sibling = e.child), (e.child = r))
            : ((t = a.last),
              t !== null ? (t.sibling = r) : (e.child = r),
              (a.last = r));
        }
        return a.tail !== null
          ? ((t = a.tail),
            (a.rendering = t),
            (a.tail = t.sibling),
            (a.renderingStartTime = ve()),
            (t.sibling = null),
            (n = Ht.current),
            G(Ht, s ? (n & 1) | 2 : n & 1),
            pt && ln(e, a.treeForkCount),
            t)
          : (Rt(e), null);
      case 22:
      case 23:
        return (
          Ee(e),
          co(),
          (a = e.memoizedState !== null),
          t !== null
            ? (t.memoizedState !== null) !== a && (e.flags |= 8192)
            : a && (e.flags |= 8192),
          a
            ? (n & 536870912) !== 0 &&
              (e.flags & 128) === 0 &&
              (Rt(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : Rt(e),
          (n = e.updateQueue),
          n !== null && ds(e, n.retryQueue),
          (n = null),
          t !== null &&
            t.memoizedState !== null &&
            t.memoizedState.cachePool !== null &&
            (n = t.memoizedState.cachePool.pool),
          (a = null),
          e.memoizedState !== null &&
            e.memoizedState.cachePool !== null &&
            (a = e.memoizedState.cachePool.pool),
          a !== n && (e.flags |= 2048),
          t !== null && _(sa),
          null
        );
      case 24:
        return (
          (n = null),
          t !== null && (n = t.memoizedState.cache),
          e.memoizedState.cache !== n && (e.flags |= 2048),
          un(Yt),
          Rt(e),
          null
        );
      case 25:
        return null;
      case 30:
        return null;
    }
    throw Error(o(156, e.tag));
  }
  function jv(t, e) {
    switch ((Fu(e), e.tag)) {
      case 1:
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          un(Yt),
          bt(),
          (t = e.flags),
          (t & 65536) !== 0 && (t & 128) === 0
            ? ((e.flags = (t & -65537) | 128), e)
            : null
        );
      case 26:
      case 27:
      case 5:
        return El(e), null;
      case 31:
        if (e.memoizedState !== null) {
          if ((Ee(e), e.alternate === null)) throw Error(o(340));
          aa();
        }
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 13:
        if (
          (Ee(e), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(o(340));
          aa();
        }
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return _(Ht), null;
      case 4:
        return bt(), null;
      case 10:
        return un(e.type), null;
      case 22:
      case 23:
        return (
          Ee(e),
          co(),
          t !== null && _(sa),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 24:
        return un(Yt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Md(t, e) {
    switch ((Fu(e), e.tag)) {
      case 3:
        un(Yt), bt();
        break;
      case 26:
      case 27:
      case 5:
        El(e);
        break;
      case 4:
        bt();
        break;
      case 31:
        e.memoizedState !== null && Ee(e);
        break;
      case 13:
        Ee(e);
        break;
      case 19:
        _(Ht);
        break;
      case 10:
        un(e.type);
        break;
      case 22:
      case 23:
        Ee(e), co(), t !== null && _(sa);
        break;
      case 24:
        un(Yt);
    }
  }
  function Ki(t, e) {
    try {
      var n = e.updateQueue,
        a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var s = a.next;
        n = s;
        do {
          if ((n.tag & t) === t) {
            a = void 0;
            var r = n.create,
              f = n.inst;
            (a = r()), (f.destroy = a);
          }
          n = n.next;
        } while (n !== s);
      }
    } catch (m) {
      xt(e, e.return, m);
    }
  }
  function Vn(t, e, n) {
    try {
      var a = e.updateQueue,
        s = a !== null ? a.lastEffect : null;
      if (s !== null) {
        var r = s.next;
        a = r;
        do {
          if ((a.tag & t) === t) {
            var f = a.inst,
              m = f.destroy;
            if (m !== void 0) {
              (f.destroy = void 0), (s = e);
              var b = n,
                w = m;
              try {
                w();
              } catch (V) {
                xt(s, b, V);
              }
            }
          }
          a = a.next;
        } while (a !== r);
      }
    } catch (V) {
      xt(e, e.return, V);
    }
  }
  function Dd(t) {
    var e = t.updateQueue;
    if (e !== null) {
      var n = t.stateNode;
      try {
        yh(e, n);
      } catch (a) {
        xt(t, t.return, a);
      }
    }
  }
  function wd(t, e, n) {
    (n.props = fa(t.type, t.memoizedProps)), (n.state = t.memoizedState);
    try {
      n.componentWillUnmount();
    } catch (a) {
      xt(t, e, a);
    }
  }
  function Zi(t, e) {
    try {
      var n = t.ref;
      if (n !== null) {
        switch (t.tag) {
          case 26:
          case 27:
          case 5:
            var a = t.stateNode;
            break;
          case 30:
            a = t.stateNode;
            break;
          default:
            a = t.stateNode;
        }
        typeof n == "function" ? (t.refCleanup = n(a)) : (n.current = a);
      }
    } catch (s) {
      xt(t, e, s);
    }
  }
  function Fe(t, e) {
    var n = t.ref,
      a = t.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (s) {
          xt(t, e, s);
        } finally {
          (t.refCleanup = null),
            (t = t.alternate),
            t != null && (t.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (s) {
          xt(t, e, s);
        }
      else n.current = null;
  }
  function Cd(t) {
    var e = t.type,
      n = t.memoizedProps,
      a = t.stateNode;
    try {
      t: switch (e) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break t;
        case "img":
          n.src ? (a.src = n.src) : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (s) {
      xt(t, t.return, s);
    }
  }
  function Xo(t, e, n) {
    try {
      var a = t.stateNode;
      e1(a, t.type, n, e), (a[ce] = e);
    } catch (s) {
      xt(t, t.return, s);
    }
  }
  function zd(t) {
    return (
      t.tag === 5 ||
      t.tag === 3 ||
      t.tag === 26 ||
      (t.tag === 27 && Hn(t.type)) ||
      t.tag === 4
    );
  }
  function Ko(t) {
    t: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || zd(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;

      ) {
        if (
          (t.tag === 27 && Hn(t.type)) ||
          t.flags & 2 ||
          t.child === null ||
          t.tag === 4
        )
          continue t;
        (t.child.return = t), (t = t.child);
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function Zo(t, e, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      (t = t.stateNode),
        e
          ? (n.nodeType === 9
              ? n.body
              : n.nodeName === "HTML"
              ? n.ownerDocument.body
              : n
            ).insertBefore(t, e)
          : ((e =
              n.nodeType === 9
                ? n.body
                : n.nodeName === "HTML"
                ? n.ownerDocument.body
                : n),
            e.appendChild(t),
            (n = n._reactRootContainer),
            n != null || e.onclick !== null || (e.onclick = en));
    else if (
      a !== 4 &&
      (a === 27 && Hn(t.type) && ((n = t.stateNode), (e = null)),
      (t = t.child),
      t !== null)
    )
      for (Zo(t, e, n), t = t.sibling; t !== null; )
        Zo(t, e, n), (t = t.sibling);
  }
  function ms(t, e, n) {
    var a = t.tag;
    if (a === 5 || a === 6)
      (t = t.stateNode), e ? n.insertBefore(t, e) : n.appendChild(t);
    else if (
      a !== 4 &&
      (a === 27 && Hn(t.type) && (n = t.stateNode), (t = t.child), t !== null)
    )
      for (ms(t, e, n), t = t.sibling; t !== null; )
        ms(t, e, n), (t = t.sibling);
  }
  function Od(t) {
    var e = t.stateNode,
      n = t.memoizedProps;
    try {
      for (var a = t.type, s = e.attributes; s.length; )
        e.removeAttributeNode(s[0]);
      te(e, a, n), (e[Wt] = t), (e[ce] = n);
    } catch (r) {
      xt(t, t.return, r);
    }
  }
  var hn = !1,
    Kt = !1,
    Qo = !1,
    Rd = typeof WeakSet == "function" ? WeakSet : Set,
    Ft = null;
  function Nv(t, e) {
    if (((t = t.containerInfo), (dr = _s), (t = Xf(t)), Lu(t))) {
      if ("selectionStart" in t)
        var n = { start: t.selectionStart, end: t.selectionEnd };
      else
        t: {
          n = ((n = t.ownerDocument) && n.defaultView) || window;
          var a = n.getSelection && n.getSelection();
          if (a && a.rangeCount !== 0) {
            n = a.anchorNode;
            var s = a.anchorOffset,
              r = a.focusNode;
            a = a.focusOffset;
            try {
              n.nodeType, r.nodeType;
            } catch {
              n = null;
              break t;
            }
            var f = 0,
              m = -1,
              b = -1,
              w = 0,
              V = 0,
              B = t,
              C = null;
            e: for (;;) {
              for (
                var z;
                B !== n || (s !== 0 && B.nodeType !== 3) || (m = f + s),
                  B !== r || (a !== 0 && B.nodeType !== 3) || (b = f + a),
                  B.nodeType === 3 && (f += B.nodeValue.length),
                  (z = B.firstChild) !== null;

              )
                (C = B), (B = z);
              for (;;) {
                if (B === t) break e;
                if (
                  (C === n && ++w === s && (m = f),
                  C === r && ++V === a && (b = f),
                  (z = B.nextSibling) !== null)
                )
                  break;
                (B = C), (C = B.parentNode);
              }
              B = z;
            }
            n = m === -1 || b === -1 ? null : { start: m, end: b };
          } else n = null;
        }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (
      mr = { focusedElem: t, selectionRange: n }, _s = !1, Ft = e;
      Ft !== null;

    )
      if (
        ((e = Ft), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null)
      )
        (t.return = e), (Ft = t);
      else
        for (; Ft !== null; ) {
          switch (((e = Ft), (r = e.alternate), (t = e.flags), e.tag)) {
            case 0:
              if (
                (t & 4) !== 0 &&
                ((t = e.updateQueue),
                (t = t !== null ? t.events : null),
                t !== null)
              )
                for (n = 0; n < t.length; n++)
                  (s = t[n]), (s.ref.impl = s.nextImpl);
              break;
            case 11:
            case 15:
              break;
            case 1:
              if ((t & 1024) !== 0 && r !== null) {
                (t = void 0),
                  (n = e),
                  (s = r.memoizedProps),
                  (r = r.memoizedState),
                  (a = n.stateNode);
                try {
                  var Q = fa(n.type, s);
                  (t = a.getSnapshotBeforeUpdate(Q, r)),
                    (a.__reactInternalSnapshotBeforeUpdate = t);
                } catch (nt) {
                  xt(n, n.return, nt);
                }
              }
              break;
            case 3:
              if ((t & 1024) !== 0) {
                if (
                  ((t = e.stateNode.containerInfo), (n = t.nodeType), n === 9)
                )
                  gr(t);
                else if (n === 1)
                  switch (t.nodeName) {
                    case "HEAD":
                    case "HTML":
                    case "BODY":
                      gr(t);
                      break;
                    default:
                      t.textContent = "";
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
              if ((t & 1024) !== 0) throw Error(o(163));
          }
          if (((t = e.sibling), t !== null)) {
            (t.return = e.return), (Ft = t);
            break;
          }
          Ft = e.return;
        }
  }
  function Vd(t, e, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        mn(t, n), a & 4 && Ki(5, n);
        break;
      case 1:
        if ((mn(t, n), a & 4))
          if (((t = n.stateNode), e === null))
            try {
              t.componentDidMount();
            } catch (f) {
              xt(n, n.return, f);
            }
          else {
            var s = fa(n.type, e.memoizedProps);
            e = e.memoizedState;
            try {
              t.componentDidUpdate(s, e, t.__reactInternalSnapshotBeforeUpdate);
            } catch (f) {
              xt(n, n.return, f);
            }
          }
        a & 64 && Dd(n), a & 512 && Zi(n, n.return);
        break;
      case 3:
        if ((mn(t, n), a & 64 && ((t = n.updateQueue), t !== null))) {
          if (((e = null), n.child !== null))
            switch (n.child.tag) {
              case 27:
              case 5:
                e = n.child.stateNode;
                break;
              case 1:
                e = n.child.stateNode;
            }
          try {
            yh(t, e);
          } catch (f) {
            xt(n, n.return, f);
          }
        }
        break;
      case 27:
        e === null && a & 4 && Od(n);
      case 26:
      case 5:
        mn(t, n), e === null && a & 4 && Cd(n), a & 512 && Zi(n, n.return);
        break;
      case 12:
        mn(t, n);
        break;
      case 31:
        mn(t, n), a & 4 && _d(t, n);
        break;
      case 13:
        mn(t, n),
          a & 4 && Bd(t, n),
          a & 64 &&
            ((t = n.memoizedState),
            t !== null &&
              ((t = t.dehydrated),
              t !== null && ((n = Xv.bind(null, n)), r1(t, n))));
        break;
      case 22:
        if (((a = n.memoizedState !== null || hn), !a)) {
          (e = (e !== null && e.memoizedState !== null) || Kt), (s = hn);
          var r = Kt;
          (hn = a),
            (Kt = e) && !r ? pn(t, n, (n.subtreeFlags & 8772) !== 0) : mn(t, n),
            (hn = s),
            (Kt = r);
        }
        break;
      case 30:
        break;
      default:
        mn(t, n);
    }
  }
  function jd(t) {
    var e = t.alternate;
    e !== null && ((t.alternate = null), jd(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 && ((e = t.stateNode), e !== null && Tu(e)),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null);
  }
  var jt = null,
    he = !1;
  function dn(t, e, n) {
    for (n = n.child; n !== null; ) Nd(t, e, n), (n = n.sibling);
  }
  function Nd(t, e, n) {
    if (Se && typeof Se.onCommitFiberUnmount == "function")
      try {
        Se.onCommitFiberUnmount(pi, n);
      } catch {}
    switch (n.tag) {
      case 26:
        Kt || Fe(n, e),
          dn(t, e, n),
          n.memoizedState
            ? n.memoizedState.count--
            : n.stateNode && ((n = n.stateNode), n.parentNode.removeChild(n));
        break;
      case 27:
        Kt || Fe(n, e);
        var a = jt,
          s = he;
        Hn(n.type) && ((jt = n.stateNode), (he = !1)),
          dn(t, e, n),
          tl(n.stateNode),
          (jt = a),
          (he = s);
        break;
      case 5:
        Kt || Fe(n, e);
      case 6:
        if (
          ((a = jt),
          (s = he),
          (jt = null),
          dn(t, e, n),
          (jt = a),
          (he = s),
          jt !== null)
        )
          if (he)
            try {
              (jt.nodeType === 9
                ? jt.body
                : jt.nodeName === "HTML"
                ? jt.ownerDocument.body
                : jt
              ).removeChild(n.stateNode);
            } catch (r) {
              xt(n, e, r);
            }
          else
            try {
              jt.removeChild(n.stateNode);
            } catch (r) {
              xt(n, e, r);
            }
        break;
      case 18:
        jt !== null &&
          (he
            ? ((t = jt),
              Dm(
                t.nodeType === 9
                  ? t.body
                  : t.nodeName === "HTML"
                  ? t.ownerDocument.body
                  : t,
                n.stateNode
              ),
              ni(t))
            : Dm(jt, n.stateNode));
        break;
      case 4:
        (a = jt),
          (s = he),
          (jt = n.stateNode.containerInfo),
          (he = !0),
          dn(t, e, n),
          (jt = a),
          (he = s);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Vn(2, n, e), Kt || Vn(4, n, e), dn(t, e, n);
        break;
      case 1:
        Kt ||
          (Fe(n, e),
          (a = n.stateNode),
          typeof a.componentWillUnmount == "function" && wd(n, e, a)),
          dn(t, e, n);
        break;
      case 21:
        dn(t, e, n);
        break;
      case 22:
        (Kt = (a = Kt) || n.memoizedState !== null), dn(t, e, n), (Kt = a);
        break;
      default:
        dn(t, e, n);
    }
  }
  function _d(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate), t !== null && ((t = t.memoizedState), t !== null))
    ) {
      t = t.dehydrated;
      try {
        ni(t);
      } catch (n) {
        xt(e, e.return, n);
      }
    }
  }
  function Bd(t, e) {
    if (
      e.memoizedState === null &&
      ((t = e.alternate),
      t !== null &&
        ((t = t.memoizedState), t !== null && ((t = t.dehydrated), t !== null)))
    )
      try {
        ni(t);
      } catch (n) {
        xt(e, e.return, n);
      }
  }
  function _v(t) {
    switch (t.tag) {
      case 31:
      case 13:
      case 19:
        var e = t.stateNode;
        return e === null && (e = t.stateNode = new Rd()), e;
      case 22:
        return (
          (t = t.stateNode),
          (e = t._retryCache),
          e === null && (e = t._retryCache = new Rd()),
          e
        );
      default:
        throw Error(o(435, t.tag));
    }
  }
  function ps(t, e) {
    var n = _v(t);
    e.forEach(function (a) {
      if (!n.has(a)) {
        n.add(a);
        var s = Kv.bind(null, t, a);
        a.then(s, s);
      }
    });
  }
  function de(t, e) {
    var n = e.deletions;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var s = n[a],
          r = t,
          f = e,
          m = f;
        t: for (; m !== null; ) {
          switch (m.tag) {
            case 27:
              if (Hn(m.type)) {
                (jt = m.stateNode), (he = !1);
                break t;
              }
              break;
            case 5:
              (jt = m.stateNode), (he = !1);
              break t;
            case 3:
            case 4:
              (jt = m.stateNode.containerInfo), (he = !0);
              break t;
          }
          m = m.return;
        }
        if (jt === null) throw Error(o(160));
        Nd(r, f, s),
          (jt = null),
          (he = !1),
          (r = s.alternate),
          r !== null && (r.return = null),
          (s.return = null);
      }
    if (e.subtreeFlags & 13886)
      for (e = e.child; e !== null; ) Ud(e, t), (e = e.sibling);
  }
  var Ye = null;
  function Ud(t, e) {
    var n = t.alternate,
      a = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        de(e, t),
          me(t),
          a & 4 && (Vn(3, t, t.return), Ki(3, t), Vn(5, t, t.return));
        break;
      case 1:
        de(e, t),
          me(t),
          a & 512 && (Kt || n === null || Fe(n, n.return)),
          a & 64 &&
            hn &&
            ((t = t.updateQueue),
            t !== null &&
              ((a = t.callbacks),
              a !== null &&
                ((n = t.shared.hiddenCallbacks),
                (t.shared.hiddenCallbacks = n === null ? a : n.concat(a)))));
        break;
      case 26:
        var s = Ye;
        if (
          (de(e, t),
          me(t),
          a & 512 && (Kt || n === null || Fe(n, n.return)),
          a & 4)
        ) {
          var r = n !== null ? n.memoizedState : null;
          if (((a = t.memoizedState), n === null))
            if (a === null)
              if (t.stateNode === null) {
                t: {
                  (a = t.type),
                    (n = t.memoizedProps),
                    (s = s.ownerDocument || s);
                  e: switch (a) {
                    case "title":
                      (r = s.getElementsByTagName("title")[0]),
                        (!r ||
                          r[vi] ||
                          r[Wt] ||
                          r.namespaceURI === "http://www.w3.org/2000/svg" ||
                          r.hasAttribute("itemprop")) &&
                          ((r = s.createElement(a)),
                          s.head.insertBefore(
                            r,
                            s.querySelector("head > title")
                          )),
                        te(r, a, n),
                        (r[Wt] = t),
                        kt(r),
                        (a = r);
                      break t;
                    case "link":
                      var f = Um("link", "href", s).get(a + (n.href || ""));
                      if (f) {
                        for (var m = 0; m < f.length; m++)
                          if (
                            ((r = f[m]),
                            r.getAttribute("href") ===
                              (n.href == null || n.href === ""
                                ? null
                                : n.href) &&
                              r.getAttribute("rel") ===
                                (n.rel == null ? null : n.rel) &&
                              r.getAttribute("title") ===
                                (n.title == null ? null : n.title) &&
                              r.getAttribute("crossorigin") ===
                                (n.crossOrigin == null ? null : n.crossOrigin))
                          ) {
                            f.splice(m, 1);
                            break e;
                          }
                      }
                      (r = s.createElement(a)),
                        te(r, a, n),
                        s.head.appendChild(r);
                      break;
                    case "meta":
                      if (
                        (f = Um("meta", "content", s).get(
                          a + (n.content || "")
                        ))
                      ) {
                        for (m = 0; m < f.length; m++)
                          if (
                            ((r = f[m]),
                            r.getAttribute("content") ===
                              (n.content == null ? null : "" + n.content) &&
                              r.getAttribute("name") ===
                                (n.name == null ? null : n.name) &&
                              r.getAttribute("property") ===
                                (n.property == null ? null : n.property) &&
                              r.getAttribute("http-equiv") ===
                                (n.httpEquiv == null ? null : n.httpEquiv) &&
                              r.getAttribute("charset") ===
                                (n.charSet == null ? null : n.charSet))
                          ) {
                            f.splice(m, 1);
                            break e;
                          }
                      }
                      (r = s.createElement(a)),
                        te(r, a, n),
                        s.head.appendChild(r);
                      break;
                    default:
                      throw Error(o(468, a));
                  }
                  (r[Wt] = t), kt(r), (a = r);
                }
                t.stateNode = a;
              } else Lm(s, t.type, t.stateNode);
            else t.stateNode = Bm(s, a, t.memoizedProps);
          else
            r !== a
              ? (r === null
                  ? n.stateNode !== null &&
                    ((n = n.stateNode), n.parentNode.removeChild(n))
                  : r.count--,
                a === null
                  ? Lm(s, t.type, t.stateNode)
                  : Bm(s, a, t.memoizedProps))
              : a === null &&
                t.stateNode !== null &&
                Xo(t, t.memoizedProps, n.memoizedProps);
        }
        break;
      case 27:
        de(e, t),
          me(t),
          a & 512 && (Kt || n === null || Fe(n, n.return)),
          n !== null && a & 4 && Xo(t, t.memoizedProps, n.memoizedProps);
        break;
      case 5:
        if (
          (de(e, t),
          me(t),
          a & 512 && (Kt || n === null || Fe(n, n.return)),
          t.flags & 32)
        ) {
          s = t.stateNode;
          try {
            Ma(s, "");
          } catch (Q) {
            xt(t, t.return, Q);
          }
        }
        a & 4 &&
          t.stateNode != null &&
          ((s = t.memoizedProps), Xo(t, s, n !== null ? n.memoizedProps : s)),
          a & 1024 && (Qo = !0);
        break;
      case 6:
        if ((de(e, t), me(t), a & 4)) {
          if (t.stateNode === null) throw Error(o(162));
          (a = t.memoizedProps), (n = t.stateNode);
          try {
            n.nodeValue = a;
          } catch (Q) {
            xt(t, t.return, Q);
          }
        }
        break;
      case 3:
        if (
          ((Rs = null),
          (s = Ye),
          (Ye = zs(e.containerInfo)),
          de(e, t),
          (Ye = s),
          me(t),
          a & 4 && n !== null && n.memoizedState.isDehydrated)
        )
          try {
            ni(e.containerInfo);
          } catch (Q) {
            xt(t, t.return, Q);
          }
        Qo && ((Qo = !1), Ld(t));
        break;
      case 4:
        (a = Ye),
          (Ye = zs(t.stateNode.containerInfo)),
          de(e, t),
          me(t),
          (Ye = a);
        break;
      case 12:
        de(e, t), me(t);
        break;
      case 31:
        de(e, t),
          me(t),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), ps(t, a)));
        break;
      case 13:
        de(e, t),
          me(t),
          t.child.flags & 8192 &&
            (t.memoizedState !== null) !=
              (n !== null && n.memoizedState !== null) &&
            (gs = ve()),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), ps(t, a)));
        break;
      case 22:
        s = t.memoizedState !== null;
        var b = n !== null && n.memoizedState !== null,
          w = hn,
          V = Kt;
        if (
          ((hn = w || s),
          (Kt = V || b),
          de(e, t),
          (Kt = V),
          (hn = w),
          me(t),
          a & 8192)
        )
          t: for (
            e = t.stateNode,
              e._visibility = s ? e._visibility & -2 : e._visibility | 1,
              s && (n === null || b || hn || Kt || ha(t)),
              n = null,
              e = t;
            ;

          ) {
            if (e.tag === 5 || e.tag === 26) {
              if (n === null) {
                b = n = e;
                try {
                  if (((r = b.stateNode), s))
                    (f = r.style),
                      typeof f.setProperty == "function"
                        ? f.setProperty("display", "none", "important")
                        : (f.display = "none");
                  else {
                    m = b.stateNode;
                    var B = b.memoizedProps.style,
                      C =
                        B != null && B.hasOwnProperty("display")
                          ? B.display
                          : null;
                    m.style.display =
                      C == null || typeof C == "boolean" ? "" : ("" + C).trim();
                  }
                } catch (Q) {
                  xt(b, b.return, Q);
                }
              }
            } else if (e.tag === 6) {
              if (n === null) {
                b = e;
                try {
                  b.stateNode.nodeValue = s ? "" : b.memoizedProps;
                } catch (Q) {
                  xt(b, b.return, Q);
                }
              }
            } else if (e.tag === 18) {
              if (n === null) {
                b = e;
                try {
                  var z = b.stateNode;
                  s ? wm(z, !0) : wm(b.stateNode, !1);
                } catch (Q) {
                  xt(b, b.return, Q);
                }
              }
            } else if (
              ((e.tag !== 22 && e.tag !== 23) ||
                e.memoizedState === null ||
                e === t) &&
              e.child !== null
            ) {
              (e.child.return = e), (e = e.child);
              continue;
            }
            if (e === t) break t;
            for (; e.sibling === null; ) {
              if (e.return === null || e.return === t) break t;
              n === e && (n = null), (e = e.return);
            }
            n === e && (n = null),
              (e.sibling.return = e.return),
              (e = e.sibling);
          }
        a & 4 &&
          ((a = t.updateQueue),
          a !== null &&
            ((n = a.retryQueue),
            n !== null && ((a.retryQueue = null), ps(t, n))));
        break;
      case 19:
        de(e, t),
          me(t),
          a & 4 &&
            ((a = t.updateQueue),
            a !== null && ((t.updateQueue = null), ps(t, a)));
        break;
      case 30:
        break;
      case 21:
        break;
      default:
        de(e, t), me(t);
    }
  }
  function me(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        for (var n, a = t.return; a !== null; ) {
          if (zd(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var s = n.stateNode,
              r = Ko(t);
            ms(t, r, s);
            break;
          case 5:
            var f = n.stateNode;
            n.flags & 32 && (Ma(f, ""), (n.flags &= -33));
            var m = Ko(t);
            ms(t, m, f);
            break;
          case 3:
          case 4:
            var b = n.stateNode.containerInfo,
              w = Ko(t);
            Zo(t, w, b);
            break;
          default:
            throw Error(o(161));
        }
      } catch (V) {
        xt(t, t.return, V);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function Ld(t) {
    if (t.subtreeFlags & 1024)
      for (t = t.child; t !== null; ) {
        var e = t;
        Ld(e),
          e.tag === 5 && e.flags & 1024 && e.stateNode.reset(),
          (t = t.sibling);
      }
  }
  function mn(t, e) {
    if (e.subtreeFlags & 8772)
      for (e = e.child; e !== null; ) Vd(t, e.alternate, e), (e = e.sibling);
  }
  function ha(t) {
    for (t = t.child; t !== null; ) {
      var e = t;
      switch (e.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Vn(4, e, e.return), ha(e);
          break;
        case 1:
          Fe(e, e.return);
          var n = e.stateNode;
          typeof n.componentWillUnmount == "function" && wd(e, e.return, n),
            ha(e);
          break;
        case 27:
          tl(e.stateNode);
        case 26:
        case 5:
          Fe(e, e.return), ha(e);
          break;
        case 22:
          e.memoizedState === null && ha(e);
          break;
        case 30:
          ha(e);
          break;
        default:
          ha(e);
      }
      t = t.sibling;
    }
  }
  function pn(t, e, n) {
    for (n = n && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null; ) {
      var a = e.alternate,
        s = t,
        r = e,
        f = r.flags;
      switch (r.tag) {
        case 0:
        case 11:
        case 15:
          pn(s, r, n), Ki(4, r);
          break;
        case 1:
          if (
            (pn(s, r, n),
            (a = r),
            (s = a.stateNode),
            typeof s.componentDidMount == "function")
          )
            try {
              s.componentDidMount();
            } catch (w) {
              xt(a, a.return, w);
            }
          if (((a = r), (s = a.updateQueue), s !== null)) {
            var m = a.stateNode;
            try {
              var b = s.shared.hiddenCallbacks;
              if (b !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < b.length; s++)
                  ph(b[s], m);
            } catch (w) {
              xt(a, a.return, w);
            }
          }
          n && f & 64 && Dd(r), Zi(r, r.return);
          break;
        case 27:
          Od(r);
        case 26:
        case 5:
          pn(s, r, n), n && a === null && f & 4 && Cd(r), Zi(r, r.return);
          break;
        case 12:
          pn(s, r, n);
          break;
        case 31:
          pn(s, r, n), n && f & 4 && _d(s, r);
          break;
        case 13:
          pn(s, r, n), n && f & 4 && Bd(s, r);
          break;
        case 22:
          r.memoizedState === null && pn(s, r, n), Zi(r, r.return);
          break;
        case 30:
          break;
        default:
          pn(s, r, n);
      }
      e = e.sibling;
    }
  }
  function Jo(t, e) {
    var n = null;
    t !== null &&
      t.memoizedState !== null &&
      t.memoizedState.cachePool !== null &&
      (n = t.memoizedState.cachePool.pool),
      (t = null),
      e.memoizedState !== null &&
        e.memoizedState.cachePool !== null &&
        (t = e.memoizedState.cachePool.pool),
      t !== n && (t != null && t.refCount++, n != null && Ri(n));
  }
  function ko(t, e) {
    (t = null),
      e.alternate !== null && (t = e.alternate.memoizedState.cache),
      (e = e.memoizedState.cache),
      e !== t && (e.refCount++, t != null && Ri(t));
  }
  function Ge(t, e, n, a) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) Hd(t, e, n, a), (e = e.sibling);
  }
  function Hd(t, e, n, a) {
    var s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Ge(t, e, n, a), s & 2048 && Ki(9, e);
        break;
      case 1:
        Ge(t, e, n, a);
        break;
      case 3:
        Ge(t, e, n, a),
          s & 2048 &&
            ((t = null),
            e.alternate !== null && (t = e.alternate.memoizedState.cache),
            (e = e.memoizedState.cache),
            e !== t && (e.refCount++, t != null && Ri(t)));
        break;
      case 12:
        if (s & 2048) {
          Ge(t, e, n, a), (t = e.stateNode);
          try {
            var r = e.memoizedProps,
              f = r.id,
              m = r.onPostCommit;
            typeof m == "function" &&
              m(
                f,
                e.alternate === null ? "mount" : "update",
                t.passiveEffectDuration,
                -0
              );
          } catch (b) {
            xt(e, e.return, b);
          }
        } else Ge(t, e, n, a);
        break;
      case 31:
        Ge(t, e, n, a);
        break;
      case 13:
        Ge(t, e, n, a);
        break;
      case 23:
        break;
      case 22:
        (r = e.stateNode),
          (f = e.alternate),
          e.memoizedState !== null
            ? r._visibility & 2
              ? Ge(t, e, n, a)
              : Qi(t, e)
            : r._visibility & 2
            ? Ge(t, e, n, a)
            : ((r._visibility |= 2),
              Za(t, e, n, a, (e.subtreeFlags & 10256) !== 0 || !1)),
          s & 2048 && Jo(f, e);
        break;
      case 24:
        Ge(t, e, n, a), s & 2048 && ko(e.alternate, e);
        break;
      default:
        Ge(t, e, n, a);
    }
  }
  function Za(t, e, n, a, s) {
    for (
      s = s && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child;
      e !== null;

    ) {
      var r = t,
        f = e,
        m = n,
        b = a,
        w = f.flags;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          Za(r, f, m, b, s), Ki(8, f);
          break;
        case 23:
          break;
        case 22:
          var V = f.stateNode;
          f.memoizedState !== null
            ? V._visibility & 2
              ? Za(r, f, m, b, s)
              : Qi(r, f)
            : ((V._visibility |= 2), Za(r, f, m, b, s)),
            s && w & 2048 && Jo(f.alternate, f);
          break;
        case 24:
          Za(r, f, m, b, s), s && w & 2048 && ko(f.alternate, f);
          break;
        default:
          Za(r, f, m, b, s);
      }
      e = e.sibling;
    }
  }
  function Qi(t, e) {
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; ) {
        var n = t,
          a = e,
          s = a.flags;
        switch (a.tag) {
          case 22:
            Qi(n, a), s & 2048 && Jo(a.alternate, a);
            break;
          case 24:
            Qi(n, a), s & 2048 && ko(a.alternate, a);
            break;
          default:
            Qi(n, a);
        }
        e = e.sibling;
      }
  }
  var Ji = 8192;
  function Qa(t, e, n) {
    if (t.subtreeFlags & Ji)
      for (t = t.child; t !== null; ) qd(t, e, n), (t = t.sibling);
  }
  function qd(t, e, n) {
    switch (t.tag) {
      case 26:
        Qa(t, e, n),
          t.flags & Ji &&
            t.memoizedState !== null &&
            T1(n, Ye, t.memoizedState, t.memoizedProps);
        break;
      case 5:
        Qa(t, e, n);
        break;
      case 3:
      case 4:
        var a = Ye;
        (Ye = zs(t.stateNode.containerInfo)), Qa(t, e, n), (Ye = a);
        break;
      case 22:
        t.memoizedState === null &&
          ((a = t.alternate),
          a !== null && a.memoizedState !== null
            ? ((a = Ji), (Ji = 16777216), Qa(t, e, n), (Ji = a))
            : Qa(t, e, n));
        break;
      default:
        Qa(t, e, n);
    }
  }
  function Yd(t) {
    var e = t.alternate;
    if (e !== null && ((t = e.child), t !== null)) {
      e.child = null;
      do (e = t.sibling), (t.sibling = null), (t = e);
      while (t !== null);
    }
  }
  function ki(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var a = e[n];
          (Ft = a), Xd(a, t);
        }
      Yd(t);
    }
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) Gd(t), (t = t.sibling);
  }
  function Gd(t) {
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        ki(t), t.flags & 2048 && Vn(9, t, t.return);
        break;
      case 3:
        ki(t);
        break;
      case 12:
        ki(t);
        break;
      case 22:
        var e = t.stateNode;
        t.memoizedState !== null &&
        e._visibility & 2 &&
        (t.return === null || t.return.tag !== 13)
          ? ((e._visibility &= -3), ys(t))
          : ki(t);
        break;
      default:
        ki(t);
    }
  }
  function ys(t) {
    var e = t.deletions;
    if ((t.flags & 16) !== 0) {
      if (e !== null)
        for (var n = 0; n < e.length; n++) {
          var a = e[n];
          (Ft = a), Xd(a, t);
        }
      Yd(t);
    }
    for (t = t.child; t !== null; ) {
      switch (((e = t), e.tag)) {
        case 0:
        case 11:
        case 15:
          Vn(8, e, e.return), ys(e);
          break;
        case 22:
          (n = e.stateNode),
            n._visibility & 2 && ((n._visibility &= -3), ys(e));
          break;
        default:
          ys(e);
      }
      t = t.sibling;
    }
  }
  function Xd(t, e) {
    for (; Ft !== null; ) {
      var n = Ft;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          Vn(8, n, e);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Ri(n.memoizedState.cache);
      }
      if (((a = n.child), a !== null)) (a.return = n), (Ft = a);
      else
        t: for (n = t; Ft !== null; ) {
          a = Ft;
          var s = a.sibling,
            r = a.return;
          if ((jd(a), a === n)) {
            Ft = null;
            break t;
          }
          if (s !== null) {
            (s.return = r), (Ft = s);
            break t;
          }
          Ft = r;
        }
    }
  }
  var Bv = {
      getCacheForType: function (t) {
        var e = $t(Yt),
          n = e.data.get(t);
        return n === void 0 && ((n = t()), e.data.set(t, n)), n;
      },
      cacheSignal: function () {
        return $t(Yt).controller.signal;
      },
    },
    Uv = typeof WeakMap == "function" ? WeakMap : Map,
    St = 0,
    wt = null,
    ft = null,
    dt = 0,
    Tt = 0,
    Me = null,
    jn = !1,
    Ja = !1,
    Fo = !1,
    yn = 0,
    Ut = 0,
    Nn = 0,
    da = 0,
    Wo = 0,
    De = 0,
    ka = 0,
    Fi = null,
    pe = null,
    Po = !1,
    gs = 0,
    Kd = 0,
    vs = 1 / 0,
    Ss = null,
    _n = null,
    Qt = 0,
    Bn = null,
    Fa = null,
    gn = 0,
    $o = 0,
    Io = null,
    Zd = null,
    Wi = 0,
    tr = null;
  function we() {
    return (St & 2) !== 0 && dt !== 0 ? dt & -dt : R.T !== null ? sr() : uf();
  }
  function Qd() {
    if (De === 0)
      if ((dt & 536870912) === 0 || pt) {
        var t = wl;
        (wl <<= 1), (wl & 3932160) === 0 && (wl = 262144), (De = t);
      } else De = 536870912;
    return (t = Ae.current), t !== null && (t.flags |= 32), De;
  }
  function ye(t, e, n) {
    ((t === wt && (Tt === 2 || Tt === 9)) || t.cancelPendingCommit !== null) &&
      (Wa(t, 0), Un(t, dt, De, !1)),
      gi(t, n),
      ((St & 2) === 0 || t !== wt) &&
        (t === wt &&
          ((St & 2) === 0 && (da |= n), Ut === 4 && Un(t, dt, De, !1)),
        We(t));
  }
  function Jd(t, e, n) {
    if ((St & 6) !== 0) throw Error(o(327));
    var a = (!n && (e & 127) === 0 && (e & t.expiredLanes) === 0) || yi(t, e),
      s = a ? qv(t, e) : nr(t, e, !0),
      r = a;
    do {
      if (s === 0) {
        Ja && !a && Un(t, e, 0, !1);
        break;
      } else {
        if (((n = t.current.alternate), r && !Lv(n))) {
          (s = nr(t, e, !1)), (r = !1);
          continue;
        }
        if (s === 2) {
          if (((r = e), t.errorRecoveryDisabledLanes & r)) var f = 0;
          else
            (f = t.pendingLanes & -536870913),
              (f = f !== 0 ? f : f & 536870912 ? 536870912 : 0);
          if (f !== 0) {
            e = f;
            t: {
              var m = t;
              s = Fi;
              var b = m.current.memoizedState.isDehydrated;
              if ((b && (Wa(m, f).flags |= 256), (f = nr(m, f, !1)), f !== 2)) {
                if (Fo && !b) {
                  (m.errorRecoveryDisabledLanes |= r), (da |= r), (s = 4);
                  break t;
                }
                (r = pe),
                  (pe = s),
                  r !== null && (pe === null ? (pe = r) : pe.push.apply(pe, r));
              }
              s = f;
            }
            if (((r = !1), s !== 2)) continue;
          }
        }
        if (s === 1) {
          Wa(t, 0), Un(t, e, 0, !0);
          break;
        }
        t: {
          switch (((a = t), (r = s), r)) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((e & 4194048) !== e) break;
            case 6:
              Un(a, e, De, !jn);
              break t;
            case 2:
              pe = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((e & 62914560) === e && ((s = gs + 300 - ve()), 10 < s)) {
            if ((Un(a, e, De, !jn), zl(a, 0, !0) !== 0)) break t;
            (gn = e),
              (a.timeoutHandle = Em(
                kd.bind(
                  null,
                  a,
                  n,
                  pe,
                  Ss,
                  Po,
                  e,
                  De,
                  da,
                  ka,
                  jn,
                  r,
                  "Throttled",
                  -0,
                  0
                ),
                s
              ));
            break t;
          }
          kd(a, n, pe, Ss, Po, e, De, da, ka, jn, r, null, -0, 0);
        }
      }
      break;
    } while (!0);
    We(t);
  }
  function kd(t, e, n, a, s, r, f, m, b, w, V, B, C, z) {
    if (
      ((t.timeoutHandle = -1),
      (B = e.subtreeFlags),
      B & 8192 || (B & 16785408) === 16785408)
    ) {
      (B = {
        stylesheets: null,
        count: 0,
        imgCount: 0,
        imgBytes: 0,
        suspenseyImages: [],
        waitingForImages: !0,
        waitingForViewTransition: !1,
        unsuspend: en,
      }),
        qd(e, r, B);
      var Q =
        (r & 62914560) === r ? gs - ve() : (r & 4194048) === r ? Kd - ve() : 0;
      if (((Q = x1(B, Q)), Q !== null)) {
        (gn = r),
          (t.cancelPendingCommit = Q(
            nm.bind(null, t, e, r, n, a, s, f, m, b, V, B, null, C, z)
          )),
          Un(t, r, f, !w);
        return;
      }
    }
    nm(t, e, r, n, a, s, f, m, b);
  }
  function Lv(t) {
    for (var e = t; ; ) {
      var n = e.tag;
      if (
        (n === 0 || n === 11 || n === 15) &&
        e.flags & 16384 &&
        ((n = e.updateQueue), n !== null && ((n = n.stores), n !== null))
      )
        for (var a = 0; a < n.length; a++) {
          var s = n[a],
            r = s.getSnapshot;
          s = s.value;
          try {
            if (!Te(r(), s)) return !1;
          } catch {
            return !1;
          }
        }
      if (((n = e.child), e.subtreeFlags & 16384 && n !== null))
        (n.return = e), (e = n);
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    }
    return !0;
  }
  function Un(t, e, n, a) {
    (e &= ~Wo),
      (e &= ~da),
      (t.suspendedLanes |= e),
      (t.pingedLanes &= ~e),
      a && (t.warmLanes |= e),
      (a = t.expirationTimes);
    for (var s = e; 0 < s; ) {
      var r = 31 - be(s),
        f = 1 << r;
      (a[r] = -1), (s &= ~f);
    }
    n !== 0 && af(t, n, e);
  }
  function bs() {
    return (St & 6) === 0 ? (Pi(0), !1) : !0;
  }
  function er() {
    if (ft !== null) {
      if (Tt === 0) var t = ft.return;
      else (t = ft), (sn = ia = null), go(t), (qa = null), (ji = 0), (t = ft);
      for (; t !== null; ) Md(t.alternate, t), (t = t.return);
      ft = null;
    }
  }
  function Wa(t, e) {
    var n = t.timeoutHandle;
    n !== -1 && ((t.timeoutHandle = -1), i1(n)),
      (n = t.cancelPendingCommit),
      n !== null && ((t.cancelPendingCommit = null), n()),
      (gn = 0),
      er(),
      (wt = t),
      (ft = n = an(t.current, null)),
      (dt = e),
      (Tt = 0),
      (Me = null),
      (jn = !1),
      (Ja = yi(t, e)),
      (Fo = !1),
      (ka = De = Wo = da = Nn = Ut = 0),
      (pe = Fi = null),
      (Po = !1),
      (e & 8) !== 0 && (e |= e & 32);
    var a = t.entangledLanes;
    if (a !== 0)
      for (t = t.entanglements, a &= e; 0 < a; ) {
        var s = 31 - be(a),
          r = 1 << s;
        (e |= t[s]), (a &= ~r);
      }
    return (yn = e), Yl(), n;
  }
  function Fd(t, e) {
    (ot = null),
      (R.H = Yi),
      e === Ha || e === Fl
        ? ((e = fh()), (Tt = 3))
        : e === io
        ? ((e = fh()), (Tt = 4))
        : (Tt =
            e === jo
              ? 8
              : e !== null &&
                typeof e == "object" &&
                typeof e.then == "function"
              ? 6
              : 1),
      (Me = e),
      ft === null && ((Ut = 1), rs(t, Re(e, t.current)));
  }
  function Wd() {
    var t = Ae.current;
    return t === null
      ? !0
      : (dt & 4194048) === dt
      ? _e === null
      : (dt & 62914560) === dt || (dt & 536870912) !== 0
      ? t === _e
      : !1;
  }
  function Pd() {
    var t = R.H;
    return (R.H = Yi), t === null ? Yi : t;
  }
  function $d() {
    var t = R.A;
    return (R.A = Bv), t;
  }
  function Ts() {
    (Ut = 4),
      jn || ((dt & 4194048) !== dt && Ae.current !== null) || (Ja = !0),
      ((Nn & 134217727) === 0 && (da & 134217727) === 0) ||
        wt === null ||
        Un(wt, dt, De, !1);
  }
  function nr(t, e, n) {
    var a = St;
    St |= 2;
    var s = Pd(),
      r = $d();
    (wt !== t || dt !== e) && ((Ss = null), Wa(t, e)), (e = !1);
    var f = Ut;
    t: do
      try {
        if (Tt !== 0 && ft !== null) {
          var m = ft,
            b = Me;
          switch (Tt) {
            case 8:
              er(), (f = 6);
              break t;
            case 3:
            case 2:
            case 9:
            case 6:
              Ae.current === null && (e = !0);
              var w = Tt;
              if (((Tt = 0), (Me = null), Pa(t, m, b, w), n && Ja)) {
                f = 0;
                break t;
              }
              break;
            default:
              (w = Tt), (Tt = 0), (Me = null), Pa(t, m, b, w);
          }
        }
        Hv(), (f = Ut);
        break;
      } catch (V) {
        Fd(t, V);
      }
    while (!0);
    return (
      e && t.shellSuspendCounter++,
      (sn = ia = null),
      (St = a),
      (R.H = s),
      (R.A = r),
      ft === null && ((wt = null), (dt = 0), Yl()),
      f
    );
  }
  function Hv() {
    for (; ft !== null; ) Id(ft);
  }
  function qv(t, e) {
    var n = St;
    St |= 2;
    var a = Pd(),
      s = $d();
    wt !== t || dt !== e
      ? ((Ss = null), (vs = ve() + 500), Wa(t, e))
      : (Ja = yi(t, e));
    t: do
      try {
        if (Tt !== 0 && ft !== null) {
          e = ft;
          var r = Me;
          e: switch (Tt) {
            case 1:
              (Tt = 0), (Me = null), Pa(t, e, r, 1);
              break;
            case 2:
            case 9:
              if (rh(r)) {
                (Tt = 0), (Me = null), tm(e);
                break;
              }
              (e = function () {
                (Tt !== 2 && Tt !== 9) || wt !== t || (Tt = 7), We(t);
              }),
                r.then(e, e);
              break t;
            case 3:
              Tt = 7;
              break t;
            case 4:
              Tt = 5;
              break t;
            case 7:
              rh(r)
                ? ((Tt = 0), (Me = null), tm(e))
                : ((Tt = 0), (Me = null), Pa(t, e, r, 7));
              break;
            case 5:
              var f = null;
              switch (ft.tag) {
                case 26:
                  f = ft.memoizedState;
                case 5:
                case 27:
                  var m = ft;
                  if (f ? Hm(f) : m.stateNode.complete) {
                    (Tt = 0), (Me = null);
                    var b = m.sibling;
                    if (b !== null) ft = b;
                    else {
                      var w = m.return;
                      w !== null ? ((ft = w), xs(w)) : (ft = null);
                    }
                    break e;
                  }
              }
              (Tt = 0), (Me = null), Pa(t, e, r, 5);
              break;
            case 6:
              (Tt = 0), (Me = null), Pa(t, e, r, 6);
              break;
            case 8:
              er(), (Ut = 6);
              break t;
            default:
              throw Error(o(462));
          }
        }
        Yv();
        break;
      } catch (V) {
        Fd(t, V);
      }
    while (!0);
    return (
      (sn = ia = null),
      (R.H = a),
      (R.A = s),
      (St = n),
      ft !== null ? 0 : ((wt = null), (dt = 0), Yl(), Ut)
    );
  }
  function Yv() {
    for (; ft !== null && !cg(); ) Id(ft);
  }
  function Id(t) {
    var e = Ad(t.alternate, t, yn);
    (t.memoizedProps = t.pendingProps), e === null ? xs(t) : (ft = e);
  }
  function tm(t) {
    var e = t,
      n = e.alternate;
    switch (e.tag) {
      case 15:
      case 0:
        e = gd(n, e, e.pendingProps, e.type, void 0, dt);
        break;
      case 11:
        e = gd(n, e, e.pendingProps, e.type.render, e.ref, dt);
        break;
      case 5:
        go(e);
      default:
        Md(n, e), (e = ft = $f(e, yn)), (e = Ad(n, e, yn));
    }
    (t.memoizedProps = t.pendingProps), e === null ? xs(t) : (ft = e);
  }
  function Pa(t, e, n, a) {
    (sn = ia = null), go(e), (qa = null), (ji = 0);
    var s = e.return;
    try {
      if (zv(t, s, e, n, dt)) {
        (Ut = 1), rs(t, Re(n, t.current)), (ft = null);
        return;
      }
    } catch (r) {
      if (s !== null) throw ((ft = s), r);
      (Ut = 1), rs(t, Re(n, t.current)), (ft = null);
      return;
    }
    e.flags & 32768
      ? (pt || a === 1
          ? (t = !0)
          : Ja || (dt & 536870912) !== 0
          ? (t = !1)
          : ((jn = t = !0),
            (a === 2 || a === 9 || a === 3 || a === 6) &&
              ((a = Ae.current),
              a !== null && a.tag === 13 && (a.flags |= 16384))),
        em(e, t))
      : xs(e);
  }
  function xs(t) {
    var e = t;
    do {
      if ((e.flags & 32768) !== 0) {
        em(e, jn);
        return;
      }
      t = e.return;
      var n = Vv(e.alternate, e, yn);
      if (n !== null) {
        ft = n;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        ft = e;
        return;
      }
      ft = e = t;
    } while (e !== null);
    Ut === 0 && (Ut = 5);
  }
  function em(t, e) {
    do {
      var n = jv(t.alternate, t);
      if (n !== null) {
        (n.flags &= 32767), (ft = n);
        return;
      }
      if (
        ((n = t.return),
        n !== null &&
          ((n.flags |= 32768), (n.subtreeFlags = 0), (n.deletions = null)),
        !e && ((t = t.sibling), t !== null))
      ) {
        ft = t;
        return;
      }
      ft = t = n;
    } while (t !== null);
    (Ut = 6), (ft = null);
  }
  function nm(t, e, n, a, s, r, f, m, b) {
    t.cancelPendingCommit = null;
    do As();
    while (Qt !== 0);
    if ((St & 6) !== 0) throw Error(o(327));
    if (e !== null) {
      if (e === t.current) throw Error(o(177));
      if (
        ((r = e.lanes | e.childLanes),
        (r |= Xu),
        bg(t, n, r, f, m, b),
        t === wt && ((ft = wt = null), (dt = 0)),
        (Fa = e),
        (Bn = t),
        (gn = n),
        ($o = r),
        (Io = s),
        (Zd = a),
        (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
          ? ((t.callbackNode = null),
            (t.callbackPriority = 0),
            Zv(Ml, function () {
              return um(), null;
            }))
          : ((t.callbackNode = null), (t.callbackPriority = 0)),
        (a = (e.flags & 13878) !== 0),
        (e.subtreeFlags & 13878) !== 0 || a)
      ) {
        (a = R.T), (R.T = null), (s = H.p), (H.p = 2), (f = St), (St |= 4);
        try {
          Nv(t, e, n);
        } finally {
          (St = f), (H.p = s), (R.T = a);
        }
      }
      (Qt = 1), am(), im(), lm();
    }
  }
  function am() {
    if (Qt === 1) {
      Qt = 0;
      var t = Bn,
        e = Fa,
        n = (e.flags & 13878) !== 0;
      if ((e.subtreeFlags & 13878) !== 0 || n) {
        (n = R.T), (R.T = null);
        var a = H.p;
        H.p = 2;
        var s = St;
        St |= 4;
        try {
          Ud(e, t);
          var r = mr,
            f = Xf(t.containerInfo),
            m = r.focusedElem,
            b = r.selectionRange;
          if (
            f !== m &&
            m &&
            m.ownerDocument &&
            Gf(m.ownerDocument.documentElement, m)
          ) {
            if (b !== null && Lu(m)) {
              var w = b.start,
                V = b.end;
              if ((V === void 0 && (V = w), "selectionStart" in m))
                (m.selectionStart = w),
                  (m.selectionEnd = Math.min(V, m.value.length));
              else {
                var B = m.ownerDocument || document,
                  C = (B && B.defaultView) || window;
                if (C.getSelection) {
                  var z = C.getSelection(),
                    Q = m.textContent.length,
                    nt = Math.min(b.start, Q),
                    Dt = b.end === void 0 ? nt : Math.min(b.end, Q);
                  !z.extend && nt > Dt && ((f = Dt), (Dt = nt), (nt = f));
                  var E = Yf(m, nt),
                    A = Yf(m, Dt);
                  if (
                    E &&
                    A &&
                    (z.rangeCount !== 1 ||
                      z.anchorNode !== E.node ||
                      z.anchorOffset !== E.offset ||
                      z.focusNode !== A.node ||
                      z.focusOffset !== A.offset)
                  ) {
                    var D = B.createRange();
                    D.setStart(E.node, E.offset),
                      z.removeAllRanges(),
                      nt > Dt
                        ? (z.addRange(D), z.extend(A.node, A.offset))
                        : (D.setEnd(A.node, A.offset), z.addRange(D));
                  }
                }
              }
            }
            for (B = [], z = m; (z = z.parentNode); )
              z.nodeType === 1 &&
                B.push({ element: z, left: z.scrollLeft, top: z.scrollTop });
            for (
              typeof m.focus == "function" && m.focus(), m = 0;
              m < B.length;
              m++
            ) {
              var N = B[m];
              (N.element.scrollLeft = N.left), (N.element.scrollTop = N.top);
            }
          }
          (_s = !!dr), (mr = dr = null);
        } finally {
          (St = s), (H.p = a), (R.T = n);
        }
      }
      (t.current = e), (Qt = 2);
    }
  }
  function im() {
    if (Qt === 2) {
      Qt = 0;
      var t = Bn,
        e = Fa,
        n = (e.flags & 8772) !== 0;
      if ((e.subtreeFlags & 8772) !== 0 || n) {
        (n = R.T), (R.T = null);
        var a = H.p;
        H.p = 2;
        var s = St;
        St |= 4;
        try {
          Vd(t, e.alternate, e);
        } finally {
          (St = s), (H.p = a), (R.T = n);
        }
      }
      Qt = 3;
    }
  }
  function lm() {
    if (Qt === 4 || Qt === 3) {
      (Qt = 0), fg();
      var t = Bn,
        e = Fa,
        n = gn,
        a = Zd;
      (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0
        ? (Qt = 5)
        : ((Qt = 0), (Fa = Bn = null), sm(t, t.pendingLanes));
      var s = t.pendingLanes;
      if (
        (s === 0 && (_n = null),
        Su(n),
        (e = e.stateNode),
        Se && typeof Se.onCommitFiberRoot == "function")
      )
        try {
          Se.onCommitFiberRoot(pi, e, void 0, (e.current.flags & 128) === 128);
        } catch {}
      if (a !== null) {
        (e = R.T), (s = H.p), (H.p = 2), (R.T = null);
        try {
          for (var r = t.onRecoverableError, f = 0; f < a.length; f++) {
            var m = a[f];
            r(m.value, { componentStack: m.stack });
          }
        } finally {
          (R.T = e), (H.p = s);
        }
      }
      (gn & 3) !== 0 && As(),
        We(t),
        (s = t.pendingLanes),
        (n & 261930) !== 0 && (s & 42) !== 0
          ? t === tr
            ? Wi++
            : ((Wi = 0), (tr = t))
          : (Wi = 0),
        Pi(0);
    }
  }
  function sm(t, e) {
    (t.pooledCacheLanes &= e) === 0 &&
      ((e = t.pooledCache), e != null && ((t.pooledCache = null), Ri(e)));
  }
  function As() {
    return am(), im(), lm(), um();
  }
  function um() {
    if (Qt !== 5) return !1;
    var t = Bn,
      e = $o;
    $o = 0;
    var n = Su(gn),
      a = R.T,
      s = H.p;
    try {
      (H.p = 32 > n ? 32 : n), (R.T = null), (n = Io), (Io = null);
      var r = Bn,
        f = gn;
      if (((Qt = 0), (Fa = Bn = null), (gn = 0), (St & 6) !== 0))
        throw Error(o(331));
      var m = St;
      if (
        ((St |= 4),
        Gd(r.current),
        Hd(r, r.current, f, n),
        (St = m),
        Pi(0, !1),
        Se && typeof Se.onPostCommitFiberRoot == "function")
      )
        try {
          Se.onPostCommitFiberRoot(pi, r);
        } catch {}
      return !0;
    } finally {
      (H.p = s), (R.T = a), sm(t, e);
    }
  }
  function om(t, e, n) {
    (e = Re(n, e)),
      (e = Vo(t.stateNode, e, 2)),
      (t = zn(t, e, 2)),
      t !== null && (gi(t, 2), We(t));
  }
  function xt(t, e, n) {
    if (t.tag === 3) om(t, t, n);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          om(e, t, n);
          break;
        } else if (e.tag === 1) {
          var a = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof a.componentDidCatch == "function" &&
              (_n === null || !_n.has(a)))
          ) {
            (t = Re(n, t)),
              (n = rd(2)),
              (a = zn(e, n, 2)),
              a !== null && (cd(n, a, e, t), gi(a, 2), We(a));
            break;
          }
        }
        e = e.return;
      }
  }
  function ar(t, e, n) {
    var a = t.pingCache;
    if (a === null) {
      a = t.pingCache = new Uv();
      var s = new Set();
      a.set(e, s);
    } else (s = a.get(e)), s === void 0 && ((s = new Set()), a.set(e, s));
    s.has(n) ||
      ((Fo = !0), s.add(n), (t = Gv.bind(null, t, e, n)), e.then(t, t));
  }
  function Gv(t, e, n) {
    var a = t.pingCache;
    a !== null && a.delete(e),
      (t.pingedLanes |= t.suspendedLanes & n),
      (t.warmLanes &= ~n),
      wt === t &&
        (dt & n) === n &&
        (Ut === 4 || (Ut === 3 && (dt & 62914560) === dt && 300 > ve() - gs)
          ? (St & 2) === 0 && Wa(t, 0)
          : (Wo |= n),
        ka === dt && (ka = 0)),
      We(t);
  }
  function rm(t, e) {
    e === 0 && (e = nf()), (t = ea(t, e)), t !== null && (gi(t, e), We(t));
  }
  function Xv(t) {
    var e = t.memoizedState,
      n = 0;
    e !== null && (n = e.retryLane), rm(t, n);
  }
  function Kv(t, e) {
    var n = 0;
    switch (t.tag) {
      case 31:
      case 13:
        var a = t.stateNode,
          s = t.memoizedState;
        s !== null && (n = s.retryLane);
        break;
      case 19:
        a = t.stateNode;
        break;
      case 22:
        a = t.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(e), rm(t, n);
  }
  function Zv(t, e) {
    return pu(t, e);
  }
  var Es = null,
    $a = null,
    ir = !1,
    Ms = !1,
    lr = !1,
    Ln = 0;
  function We(t) {
    t !== $a &&
      t.next === null &&
      ($a === null ? (Es = $a = t) : ($a = $a.next = t)),
      (Ms = !0),
      ir || ((ir = !0), Jv());
  }
  function Pi(t, e) {
    if (!lr && Ms) {
      lr = !0;
      do
        for (var n = !1, a = Es; a !== null; ) {
          if (t !== 0) {
            var s = a.pendingLanes;
            if (s === 0) var r = 0;
            else {
              var f = a.suspendedLanes,
                m = a.pingedLanes;
              (r = (1 << (31 - be(42 | t) + 1)) - 1),
                (r &= s & ~(f & ~m)),
                (r = r & 201326741 ? (r & 201326741) | 1 : r ? r | 2 : 0);
            }
            r !== 0 && ((n = !0), dm(a, r));
          } else
            (r = dt),
              (r = zl(
                a,
                a === wt ? r : 0,
                a.cancelPendingCommit !== null || a.timeoutHandle !== -1
              )),
              (r & 3) === 0 || yi(a, r) || ((n = !0), dm(a, r));
          a = a.next;
        }
      while (n);
      lr = !1;
    }
  }
  function Qv() {
    cm();
  }
  function cm() {
    Ms = ir = !1;
    var t = 0;
    Ln !== 0 && a1() && (t = Ln);
    for (var e = ve(), n = null, a = Es; a !== null; ) {
      var s = a.next,
        r = fm(a, e);
      r === 0
        ? ((a.next = null),
          n === null ? (Es = s) : (n.next = s),
          s === null && ($a = n))
        : ((n = a), (t !== 0 || (r & 3) !== 0) && (Ms = !0)),
        (a = s);
    }
    (Qt !== 0 && Qt !== 5) || Pi(t), Ln !== 0 && (Ln = 0);
  }
  function fm(t, e) {
    for (
      var n = t.suspendedLanes,
        a = t.pingedLanes,
        s = t.expirationTimes,
        r = t.pendingLanes & -62914561;
      0 < r;

    ) {
      var f = 31 - be(r),
        m = 1 << f,
        b = s[f];
      b === -1
        ? ((m & n) === 0 || (m & a) !== 0) && (s[f] = Sg(m, e))
        : b <= e && (t.expiredLanes |= m),
        (r &= ~m);
    }
    if (
      ((e = wt),
      (n = dt),
      (n = zl(
        t,
        t === e ? n : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1
      )),
      (a = t.callbackNode),
      n === 0 ||
        (t === e && (Tt === 2 || Tt === 9)) ||
        t.cancelPendingCommit !== null)
    )
      return (
        a !== null && a !== null && yu(a),
        (t.callbackNode = null),
        (t.callbackPriority = 0)
      );
    if ((n & 3) === 0 || yi(t, n)) {
      if (((e = n & -n), e === t.callbackPriority)) return e;
      switch ((a !== null && yu(a), Su(n))) {
        case 2:
        case 8:
          n = tf;
          break;
        case 32:
          n = Ml;
          break;
        case 268435456:
          n = ef;
          break;
        default:
          n = Ml;
      }
      return (
        (a = hm.bind(null, t)),
        (n = pu(n, a)),
        (t.callbackPriority = e),
        (t.callbackNode = n),
        e
      );
    }
    return (
      a !== null && a !== null && yu(a),
      (t.callbackPriority = 2),
      (t.callbackNode = null),
      2
    );
  }
  function hm(t, e) {
    if (Qt !== 0 && Qt !== 5)
      return (t.callbackNode = null), (t.callbackPriority = 0), null;
    var n = t.callbackNode;
    if (As() && t.callbackNode !== n) return null;
    var a = dt;
    return (
      (a = zl(
        t,
        t === wt ? a : 0,
        t.cancelPendingCommit !== null || t.timeoutHandle !== -1
      )),
      a === 0
        ? null
        : (Jd(t, a, e),
          fm(t, ve()),
          t.callbackNode != null && t.callbackNode === n
            ? hm.bind(null, t)
            : null)
    );
  }
  function dm(t, e) {
    if (As()) return null;
    Jd(t, e, !0);
  }
  function Jv() {
    l1(function () {
      (St & 6) !== 0 ? pu(Ic, Qv) : cm();
    });
  }
  function sr() {
    if (Ln === 0) {
      var t = Ua;
      t === 0 && ((t = Dl), (Dl <<= 1), (Dl & 261888) === 0 && (Dl = 256)),
        (Ln = t);
    }
    return Ln;
  }
  function mm(t) {
    return t == null || typeof t == "symbol" || typeof t == "boolean"
      ? null
      : typeof t == "function"
      ? t
      : jl("" + t);
  }
  function pm(t, e) {
    var n = e.ownerDocument.createElement("input");
    return (
      (n.name = e.name),
      (n.value = e.value),
      t.id && n.setAttribute("form", t.id),
      e.parentNode.insertBefore(n, e),
      (t = new FormData(t)),
      n.parentNode.removeChild(n),
      t
    );
  }
  function kv(t, e, n, a, s) {
    if (e === "submit" && n && n.stateNode === s) {
      var r = mm((s[ce] || null).action),
        f = a.submitter;
      f &&
        ((e = (e = f[ce] || null)
          ? mm(e.formAction)
          : f.getAttribute("formAction")),
        e !== null && ((r = e), (f = null)));
      var m = new Ul("action", "action", null, a, s);
      t.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function () {
              if (a.defaultPrevented) {
                if (Ln !== 0) {
                  var b = f ? pm(s, f) : new FormData(s);
                  Do(
                    n,
                    { pending: !0, data: b, method: s.method, action: r },
                    null,
                    b
                  );
                }
              } else
                typeof r == "function" &&
                  (m.preventDefault(),
                  (b = f ? pm(s, f) : new FormData(s)),
                  Do(
                    n,
                    { pending: !0, data: b, method: s.method, action: r },
                    r,
                    b
                  ));
            },
            currentTarget: s,
          },
        ],
      });
    }
  }
  for (var ur = 0; ur < Gu.length; ur++) {
    var or = Gu[ur],
      Fv = or.toLowerCase(),
      Wv = or[0].toUpperCase() + or.slice(1);
    qe(Fv, "on" + Wv);
  }
  qe(Qf, "onAnimationEnd"),
    qe(Jf, "onAnimationIteration"),
    qe(kf, "onAnimationStart"),
    qe("dblclick", "onDoubleClick"),
    qe("focusin", "onFocus"),
    qe("focusout", "onBlur"),
    qe(hv, "onTransitionRun"),
    qe(dv, "onTransitionStart"),
    qe(mv, "onTransitionCancel"),
    qe(Ff, "onTransitionEnd"),
    Aa("onMouseEnter", ["mouseout", "mouseover"]),
    Aa("onMouseLeave", ["mouseout", "mouseover"]),
    Aa("onPointerEnter", ["pointerout", "pointerover"]),
    Aa("onPointerLeave", ["pointerout", "pointerover"]),
    Pn(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    Pn(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    Pn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    Pn(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    Pn(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    Pn(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var $i =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    Pv = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle"
        .split(" ")
        .concat($i)
    );
  function ym(t, e) {
    e = (e & 4) !== 0;
    for (var n = 0; n < t.length; n++) {
      var a = t[n],
        s = a.event;
      a = a.listeners;
      t: {
        var r = void 0;
        if (e)
          for (var f = a.length - 1; 0 <= f; f--) {
            var m = a[f],
              b = m.instance,
              w = m.currentTarget;
            if (((m = m.listener), b !== r && s.isPropagationStopped()))
              break t;
            (r = m), (s.currentTarget = w);
            try {
              r(s);
            } catch (V) {
              ql(V);
            }
            (s.currentTarget = null), (r = b);
          }
        else
          for (f = 0; f < a.length; f++) {
            if (
              ((m = a[f]),
              (b = m.instance),
              (w = m.currentTarget),
              (m = m.listener),
              b !== r && s.isPropagationStopped())
            )
              break t;
            (r = m), (s.currentTarget = w);
            try {
              r(s);
            } catch (V) {
              ql(V);
            }
            (s.currentTarget = null), (r = b);
          }
      }
    }
  }
  function ht(t, e) {
    var n = e[bu];
    n === void 0 && (n = e[bu] = new Set());
    var a = t + "__bubble";
    n.has(a) || (gm(e, t, 2, !1), n.add(a));
  }
  function rr(t, e, n) {
    var a = 0;
    e && (a |= 4), gm(n, t, a, e);
  }
  var Ds = "_reactListening" + Math.random().toString(36).slice(2);
  function cr(t) {
    if (!t[Ds]) {
      (t[Ds] = !0),
        cf.forEach(function (n) {
          n !== "selectionchange" && (Pv.has(n) || rr(n, !1, t), rr(n, !0, t));
        });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[Ds] || ((e[Ds] = !0), rr("selectionchange", !1, e));
    }
  }
  function gm(t, e, n, a) {
    switch (Qm(e)) {
      case 2:
        var s = M1;
        break;
      case 8:
        s = D1;
        break;
      default:
        s = Mr;
    }
    (n = s.bind(null, e, n, t)),
      (s = void 0),
      !zu ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (s = !0),
      a
        ? s !== void 0
          ? t.addEventListener(e, n, { capture: !0, passive: s })
          : t.addEventListener(e, n, !0)
        : s !== void 0
        ? t.addEventListener(e, n, { passive: s })
        : t.addEventListener(e, n, !1);
  }
  function fr(t, e, n, a, s) {
    var r = a;
    if ((e & 1) === 0 && (e & 2) === 0 && a !== null)
      t: for (;;) {
        if (a === null) return;
        var f = a.tag;
        if (f === 3 || f === 4) {
          var m = a.stateNode.containerInfo;
          if (m === s) break;
          if (f === 4)
            for (f = a.return; f !== null; ) {
              var b = f.tag;
              if ((b === 3 || b === 4) && f.stateNode.containerInfo === s)
                return;
              f = f.return;
            }
          for (; m !== null; ) {
            if (((f = ba(m)), f === null)) return;
            if (((b = f.tag), b === 5 || b === 6 || b === 26 || b === 27)) {
              a = r = f;
              continue t;
            }
            m = m.parentNode;
          }
        }
        a = a.return;
      }
    xf(function () {
      var w = r,
        V = wu(n),
        B = [];
      t: {
        var C = Wf.get(t);
        if (C !== void 0) {
          var z = Ul,
            Q = t;
          switch (t) {
            case "keypress":
              if (_l(n) === 0) break t;
            case "keydown":
            case "keyup":
              z = Kg;
              break;
            case "focusin":
              (Q = "focus"), (z = ju);
              break;
            case "focusout":
              (Q = "blur"), (z = ju);
              break;
            case "beforeblur":
            case "afterblur":
              z = ju;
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
              z = Mf;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              z = Vg;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              z = Jg;
              break;
            case Qf:
            case Jf:
            case kf:
              z = _g;
              break;
            case Ff:
              z = Fg;
              break;
            case "scroll":
            case "scrollend":
              z = Og;
              break;
            case "wheel":
              z = Pg;
              break;
            case "copy":
            case "cut":
            case "paste":
              z = Ug;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              z = wf;
              break;
            case "toggle":
            case "beforetoggle":
              z = Ig;
          }
          var nt = (e & 4) !== 0,
            Dt = !nt && (t === "scroll" || t === "scrollend"),
            E = nt ? (C !== null ? C + "Capture" : null) : C;
          nt = [];
          for (var A = w, D; A !== null; ) {
            var N = A;
            if (
              ((D = N.stateNode),
              (N = N.tag),
              (N !== 5 && N !== 26 && N !== 27) ||
                D === null ||
                E === null ||
                ((N = bi(A, E)), N != null && nt.push(Ii(A, N, D))),
              Dt)
            )
              break;
            A = A.return;
          }
          0 < nt.length &&
            ((C = new z(C, Q, null, n, V)),
            B.push({ event: C, listeners: nt }));
        }
      }
      if ((e & 7) === 0) {
        t: {
          if (
            ((C = t === "mouseover" || t === "pointerover"),
            (z = t === "mouseout" || t === "pointerout"),
            C &&
              n !== Du &&
              (Q = n.relatedTarget || n.fromElement) &&
              (ba(Q) || Q[Sa]))
          )
            break t;
          if (
            (z || C) &&
            ((C =
              V.window === V
                ? V
                : (C = V.ownerDocument)
                ? C.defaultView || C.parentWindow
                : window),
            z
              ? ((Q = n.relatedTarget || n.toElement),
                (z = w),
                (Q = Q ? ba(Q) : null),
                Q !== null &&
                  ((Dt = d(Q)),
                  (nt = Q.tag),
                  Q !== Dt || (nt !== 5 && nt !== 27 && nt !== 6)) &&
                  (Q = null))
              : ((z = null), (Q = w)),
            z !== Q)
          ) {
            if (
              ((nt = Mf),
              (N = "onMouseLeave"),
              (E = "onMouseEnter"),
              (A = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((nt = wf),
                (N = "onPointerLeave"),
                (E = "onPointerEnter"),
                (A = "pointer")),
              (Dt = z == null ? C : Si(z)),
              (D = Q == null ? C : Si(Q)),
              (C = new nt(N, A + "leave", z, n, V)),
              (C.target = Dt),
              (C.relatedTarget = D),
              (N = null),
              ba(V) === w &&
                ((nt = new nt(E, A + "enter", Q, n, V)),
                (nt.target = D),
                (nt.relatedTarget = Dt),
                (N = nt)),
              (Dt = N),
              z && Q)
            )
              e: {
                for (nt = $v, E = z, A = Q, D = 0, N = E; N; N = nt(N)) D++;
                N = 0;
                for (var I = A; I; I = nt(I)) N++;
                for (; 0 < D - N; ) (E = nt(E)), D--;
                for (; 0 < N - D; ) (A = nt(A)), N--;
                for (; D--; ) {
                  if (E === A || (A !== null && E === A.alternate)) {
                    nt = E;
                    break e;
                  }
                  (E = nt(E)), (A = nt(A));
                }
                nt = null;
              }
            else nt = null;
            z !== null && vm(B, C, z, nt, !1),
              Q !== null && Dt !== null && vm(B, Dt, Q, nt, !0);
          }
        }
        t: {
          if (
            ((C = w ? Si(w) : window),
            (z = C.nodeName && C.nodeName.toLowerCase()),
            z === "select" || (z === "input" && C.type === "file"))
          )
            var gt = _f;
          else if (jf(C))
            if (Bf) gt = rv;
            else {
              gt = uv;
              var P = sv;
            }
          else
            (z = C.nodeName),
              !z ||
              z.toLowerCase() !== "input" ||
              (C.type !== "checkbox" && C.type !== "radio")
                ? w && Mu(w.elementType) && (gt = _f)
                : (gt = ov);
          if (gt && (gt = gt(t, w))) {
            Nf(B, gt, n, V);
            break t;
          }
          P && P(t, C, w),
            t === "focusout" &&
              w &&
              C.type === "number" &&
              w.memoizedProps.value != null &&
              Eu(C, "number", C.value);
        }
        switch (((P = w ? Si(w) : window), t)) {
          case "focusin":
            (jf(P) || P.contentEditable === "true") &&
              ((za = P), (Hu = w), (Ci = null));
            break;
          case "focusout":
            Ci = Hu = za = null;
            break;
          case "mousedown":
            qu = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (qu = !1), Kf(B, n, V);
            break;
          case "selectionchange":
            if (fv) break;
          case "keydown":
          case "keyup":
            Kf(B, n, V);
        }
        var rt;
        if (_u)
          t: {
            switch (t) {
              case "compositionstart":
                var mt = "onCompositionStart";
                break t;
              case "compositionend":
                mt = "onCompositionEnd";
                break t;
              case "compositionupdate":
                mt = "onCompositionUpdate";
                break t;
            }
            mt = void 0;
          }
        else
          Ca
            ? Rf(t, n) && (mt = "onCompositionEnd")
            : t === "keydown" &&
              n.keyCode === 229 &&
              (mt = "onCompositionStart");
        mt &&
          (Cf &&
            n.locale !== "ko" &&
            (Ca || mt !== "onCompositionStart"
              ? mt === "onCompositionEnd" && Ca && (rt = Af())
              : ((xn = V),
                (Ou = "value" in xn ? xn.value : xn.textContent),
                (Ca = !0))),
          (P = ws(w, mt)),
          0 < P.length &&
            ((mt = new Df(mt, t, null, n, V)),
            B.push({ event: mt, listeners: P }),
            rt
              ? (mt.data = rt)
              : ((rt = Vf(n)), rt !== null && (mt.data = rt)))),
          (rt = ev ? nv(t, n) : av(t, n)) &&
            ((mt = ws(w, "onBeforeInput")),
            0 < mt.length &&
              ((P = new Df("onBeforeInput", "beforeinput", null, n, V)),
              B.push({ event: P, listeners: mt }),
              (P.data = rt))),
          kv(B, t, w, n, V);
      }
      ym(B, e);
    });
  }
  function Ii(t, e, n) {
    return { instance: t, listener: e, currentTarget: n };
  }
  function ws(t, e) {
    for (var n = e + "Capture", a = []; t !== null; ) {
      var s = t,
        r = s.stateNode;
      if (
        ((s = s.tag),
        (s !== 5 && s !== 26 && s !== 27) ||
          r === null ||
          ((s = bi(t, n)),
          s != null && a.unshift(Ii(t, s, r)),
          (s = bi(t, e)),
          s != null && a.push(Ii(t, s, r))),
        t.tag === 3)
      )
        return a;
      t = t.return;
    }
    return [];
  }
  function $v(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5 && t.tag !== 27);
    return t || null;
  }
  function vm(t, e, n, a, s) {
    for (var r = e._reactName, f = []; n !== null && n !== a; ) {
      var m = n,
        b = m.alternate,
        w = m.stateNode;
      if (((m = m.tag), b !== null && b === a)) break;
      (m !== 5 && m !== 26 && m !== 27) ||
        w === null ||
        ((b = w),
        s
          ? ((w = bi(n, r)), w != null && f.unshift(Ii(n, w, b)))
          : s || ((w = bi(n, r)), w != null && f.push(Ii(n, w, b)))),
        (n = n.return);
    }
    f.length !== 0 && t.push({ event: e, listeners: f });
  }
  var Iv = /\r\n?/g,
    t1 = /\u0000|\uFFFD/g;
  function Sm(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        Iv,
        `
`
      )
      .replace(t1, "");
  }
  function bm(t, e) {
    return (e = Sm(e)), Sm(t) === e;
  }
  function Mt(t, e, n, a, s, r) {
    switch (n) {
      case "children":
        typeof a == "string"
          ? e === "body" || (e === "textarea" && a === "") || Ma(t, a)
          : (typeof a == "number" || typeof a == "bigint") &&
            e !== "body" &&
            Ma(t, "" + a);
        break;
      case "className":
        Rl(t, "class", a);
        break;
      case "tabIndex":
        Rl(t, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Rl(t, n, a);
        break;
      case "style":
        bf(t, a, r);
        break;
      case "data":
        if (e !== "object") {
          Rl(t, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (e !== "a" || n !== "href")) {
          t.removeAttribute(n);
          break;
        }
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "symbol" ||
          typeof a == "boolean"
        ) {
          t.removeAttribute(n);
          break;
        }
        (a = jl("" + a)), t.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          t.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof r == "function" &&
            (n === "formAction"
              ? (e !== "input" && Mt(t, e, "name", s.name, s, null),
                Mt(t, e, "formEncType", s.formEncType, s, null),
                Mt(t, e, "formMethod", s.formMethod, s, null),
                Mt(t, e, "formTarget", s.formTarget, s, null))
              : (Mt(t, e, "encType", s.encType, s, null),
                Mt(t, e, "method", s.method, s, null),
                Mt(t, e, "target", s.target, s, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          t.removeAttribute(n);
          break;
        }
        (a = jl("" + a)), t.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (t.onclick = en);
        break;
      case "onScroll":
        a != null && ht("scroll", t);
        break;
      case "onScrollEnd":
        a != null && ht("scrollend", t);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(o(61));
          if (((n = a.__html), n != null)) {
            if (s.children != null) throw Error(o(60));
            t.innerHTML = n;
          }
        }
        break;
      case "multiple":
        t.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        t.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (
          a == null ||
          typeof a == "function" ||
          typeof a == "boolean" ||
          typeof a == "symbol"
        ) {
          t.removeAttribute("xlink:href");
          break;
        }
        (n = jl("" + a)),
          t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", n);
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        a != null && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(n, "" + a)
          : t.removeAttribute(n);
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
        a && typeof a != "function" && typeof a != "symbol"
          ? t.setAttribute(n, "")
          : t.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0
          ? t.setAttribute(n, "")
          : a !== !1 &&
            a != null &&
            typeof a != "function" &&
            typeof a != "symbol"
          ? t.setAttribute(n, a)
          : t.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null &&
        typeof a != "function" &&
        typeof a != "symbol" &&
        !isNaN(a) &&
        1 <= a
          ? t.setAttribute(n, a)
          : t.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a)
          ? t.removeAttribute(n)
          : t.setAttribute(n, a);
        break;
      case "popover":
        ht("beforetoggle", t), ht("toggle", t), Ol(t, "popover", a);
        break;
      case "xlinkActuate":
        tn(t, "http://www.w3.org/1999/xlink", "xlink:actuate", a);
        break;
      case "xlinkArcrole":
        tn(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", a);
        break;
      case "xlinkRole":
        tn(t, "http://www.w3.org/1999/xlink", "xlink:role", a);
        break;
      case "xlinkShow":
        tn(t, "http://www.w3.org/1999/xlink", "xlink:show", a);
        break;
      case "xlinkTitle":
        tn(t, "http://www.w3.org/1999/xlink", "xlink:title", a);
        break;
      case "xlinkType":
        tn(t, "http://www.w3.org/1999/xlink", "xlink:type", a);
        break;
      case "xmlBase":
        tn(t, "http://www.w3.org/XML/1998/namespace", "xml:base", a);
        break;
      case "xmlLang":
        tn(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", a);
        break;
      case "xmlSpace":
        tn(t, "http://www.w3.org/XML/1998/namespace", "xml:space", a);
        break;
      case "is":
        Ol(t, "is", a);
        break;
      case "innerText":
      case "textContent":
        break;
      default:
        (!(2 < n.length) ||
          (n[0] !== "o" && n[0] !== "O") ||
          (n[1] !== "n" && n[1] !== "N")) &&
          ((n = Cg.get(n) || n), Ol(t, n, a));
    }
  }
  function hr(t, e, n, a, s, r) {
    switch (n) {
      case "style":
        bf(t, a, r);
        break;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a)) throw Error(o(61));
          if (((n = a.__html), n != null)) {
            if (s.children != null) throw Error(o(60));
            t.innerHTML = n;
          }
        }
        break;
      case "children":
        typeof a == "string"
          ? Ma(t, a)
          : (typeof a == "number" || typeof a == "bigint") && Ma(t, "" + a);
        break;
      case "onScroll":
        a != null && ht("scroll", t);
        break;
      case "onScrollEnd":
        a != null && ht("scrollend", t);
        break;
      case "onClick":
        a != null && (t.onclick = en);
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
        if (!ff.hasOwnProperty(n))
          t: {
            if (
              n[0] === "o" &&
              n[1] === "n" &&
              ((s = n.endsWith("Capture")),
              (e = n.slice(2, s ? n.length - 7 : void 0)),
              (r = t[ce] || null),
              (r = r != null ? r[n] : null),
              typeof r == "function" && t.removeEventListener(e, r, s),
              typeof a == "function")
            ) {
              typeof r != "function" &&
                r !== null &&
                (n in t
                  ? (t[n] = null)
                  : t.hasAttribute(n) && t.removeAttribute(n)),
                t.addEventListener(e, a, s);
              break t;
            }
            n in t
              ? (t[n] = a)
              : a === !0
              ? t.setAttribute(n, "")
              : Ol(t, n, a);
          }
    }
  }
  function te(t, e, n) {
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
        ht("error", t), ht("load", t);
        var a = !1,
          s = !1,
          r;
        for (r in n)
          if (n.hasOwnProperty(r)) {
            var f = n[r];
            if (f != null)
              switch (r) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, e));
                default:
                  Mt(t, e, r, f, n, null);
              }
          }
        s && Mt(t, e, "srcSet", n.srcSet, n, null),
          a && Mt(t, e, "src", n.src, n, null);
        return;
      case "input":
        ht("invalid", t);
        var m = (r = f = s = null),
          b = null,
          w = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var V = n[a];
            if (V != null)
              switch (a) {
                case "name":
                  s = V;
                  break;
                case "type":
                  f = V;
                  break;
                case "checked":
                  b = V;
                  break;
                case "defaultChecked":
                  w = V;
                  break;
                case "value":
                  r = V;
                  break;
                case "defaultValue":
                  m = V;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (V != null) throw Error(o(137, e));
                  break;
                default:
                  Mt(t, e, a, V, n, null);
              }
          }
        yf(t, r, m, b, w, f, s, !1);
        return;
      case "select":
        ht("invalid", t), (a = f = r = null);
        for (s in n)
          if (n.hasOwnProperty(s) && ((m = n[s]), m != null))
            switch (s) {
              case "value":
                r = m;
                break;
              case "defaultValue":
                f = m;
                break;
              case "multiple":
                a = m;
              default:
                Mt(t, e, s, m, n, null);
            }
        (e = r),
          (n = f),
          (t.multiple = !!a),
          e != null ? Ea(t, !!a, e, !1) : n != null && Ea(t, !!a, n, !0);
        return;
      case "textarea":
        ht("invalid", t), (r = s = a = null);
        for (f in n)
          if (n.hasOwnProperty(f) && ((m = n[f]), m != null))
            switch (f) {
              case "value":
                a = m;
                break;
              case "defaultValue":
                s = m;
                break;
              case "children":
                r = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(o(91));
                break;
              default:
                Mt(t, e, f, m, n, null);
            }
        vf(t, a, s, r);
        return;
      case "option":
        for (b in n)
          n.hasOwnProperty(b) &&
            ((a = n[b]), a != null) &&
            (b === "selected"
              ? (t.selected =
                  a && typeof a != "function" && typeof a != "symbol")
              : Mt(t, e, b, a, n, null));
        return;
      case "dialog":
        ht("beforetoggle", t), ht("toggle", t), ht("cancel", t), ht("close", t);
        break;
      case "iframe":
      case "object":
        ht("load", t);
        break;
      case "video":
      case "audio":
        for (a = 0; a < $i.length; a++) ht($i[a], t);
        break;
      case "image":
        ht("error", t), ht("load", t);
        break;
      case "details":
        ht("toggle", t);
        break;
      case "embed":
      case "source":
      case "link":
        ht("error", t), ht("load", t);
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
        for (w in n)
          if (n.hasOwnProperty(w) && ((a = n[w]), a != null))
            switch (w) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, e));
              default:
                Mt(t, e, w, a, n, null);
            }
        return;
      default:
        if (Mu(e)) {
          for (V in n)
            n.hasOwnProperty(V) &&
              ((a = n[V]), a !== void 0 && hr(t, e, V, a, n, void 0));
          return;
        }
    }
    for (m in n)
      n.hasOwnProperty(m) && ((a = n[m]), a != null && Mt(t, e, m, a, n, null));
  }
  function e1(t, e, n, a) {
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
        var s = null,
          r = null,
          f = null,
          m = null,
          b = null,
          w = null,
          V = null;
        for (z in n) {
          var B = n[z];
          if (n.hasOwnProperty(z) && B != null)
            switch (z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                b = B;
              default:
                a.hasOwnProperty(z) || Mt(t, e, z, null, a, B);
            }
        }
        for (var C in a) {
          var z = a[C];
          if (((B = n[C]), a.hasOwnProperty(C) && (z != null || B != null)))
            switch (C) {
              case "type":
                r = z;
                break;
              case "name":
                s = z;
                break;
              case "checked":
                w = z;
                break;
              case "defaultChecked":
                V = z;
                break;
              case "value":
                f = z;
                break;
              case "defaultValue":
                m = z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null) throw Error(o(137, e));
                break;
              default:
                z !== B && Mt(t, e, C, z, a, B);
            }
        }
        Au(t, f, m, b, w, V, r, s);
        return;
      case "select":
        z = f = m = C = null;
        for (r in n)
          if (((b = n[r]), n.hasOwnProperty(r) && b != null))
            switch (r) {
              case "value":
                break;
              case "multiple":
                z = b;
              default:
                a.hasOwnProperty(r) || Mt(t, e, r, null, a, b);
            }
        for (s in a)
          if (
            ((r = a[s]),
            (b = n[s]),
            a.hasOwnProperty(s) && (r != null || b != null))
          )
            switch (s) {
              case "value":
                C = r;
                break;
              case "defaultValue":
                m = r;
                break;
              case "multiple":
                f = r;
              default:
                r !== b && Mt(t, e, s, r, a, b);
            }
        (e = m),
          (n = f),
          (a = z),
          C != null
            ? Ea(t, !!n, C, !1)
            : !!a != !!n &&
              (e != null ? Ea(t, !!n, e, !0) : Ea(t, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        z = C = null;
        for (m in n)
          if (
            ((s = n[m]),
            n.hasOwnProperty(m) && s != null && !a.hasOwnProperty(m))
          )
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                Mt(t, e, m, null, a, s);
            }
        for (f in a)
          if (
            ((s = a[f]),
            (r = n[f]),
            a.hasOwnProperty(f) && (s != null || r != null))
          )
            switch (f) {
              case "value":
                C = s;
                break;
              case "defaultValue":
                z = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(o(91));
                break;
              default:
                s !== r && Mt(t, e, f, s, a, r);
            }
        gf(t, C, z);
        return;
      case "option":
        for (var Q in n)
          (C = n[Q]),
            n.hasOwnProperty(Q) &&
              C != null &&
              !a.hasOwnProperty(Q) &&
              (Q === "selected" ? (t.selected = !1) : Mt(t, e, Q, null, a, C));
        for (b in a)
          (C = a[b]),
            (z = n[b]),
            a.hasOwnProperty(b) &&
              C !== z &&
              (C != null || z != null) &&
              (b === "selected"
                ? (t.selected =
                    C && typeof C != "function" && typeof C != "symbol")
                : Mt(t, e, b, C, a, z));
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
        for (var nt in n)
          (C = n[nt]),
            n.hasOwnProperty(nt) &&
              C != null &&
              !a.hasOwnProperty(nt) &&
              Mt(t, e, nt, null, a, C);
        for (w in a)
          if (
            ((C = a[w]),
            (z = n[w]),
            a.hasOwnProperty(w) && C !== z && (C != null || z != null))
          )
            switch (w) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (C != null) throw Error(o(137, e));
                break;
              default:
                Mt(t, e, w, C, a, z);
            }
        return;
      default:
        if (Mu(e)) {
          for (var Dt in n)
            (C = n[Dt]),
              n.hasOwnProperty(Dt) &&
                C !== void 0 &&
                !a.hasOwnProperty(Dt) &&
                hr(t, e, Dt, void 0, a, C);
          for (V in a)
            (C = a[V]),
              (z = n[V]),
              !a.hasOwnProperty(V) ||
                C === z ||
                (C === void 0 && z === void 0) ||
                hr(t, e, V, C, a, z);
          return;
        }
    }
    for (var E in n)
      (C = n[E]),
        n.hasOwnProperty(E) &&
          C != null &&
          !a.hasOwnProperty(E) &&
          Mt(t, e, E, null, a, C);
    for (B in a)
      (C = a[B]),
        (z = n[B]),
        !a.hasOwnProperty(B) ||
          C === z ||
          (C == null && z == null) ||
          Mt(t, e, B, C, a, z);
  }
  function Tm(t) {
    switch (t) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function n1() {
    if (typeof performance.getEntriesByType == "function") {
      for (
        var t = 0, e = 0, n = performance.getEntriesByType("resource"), a = 0;
        a < n.length;
        a++
      ) {
        var s = n[a],
          r = s.transferSize,
          f = s.initiatorType,
          m = s.duration;
        if (r && m && Tm(f)) {
          for (f = 0, m = s.responseEnd, a += 1; a < n.length; a++) {
            var b = n[a],
              w = b.startTime;
            if (w > m) break;
            var V = b.transferSize,
              B = b.initiatorType;
            V &&
              Tm(B) &&
              ((b = b.responseEnd), (f += V * (b < m ? 1 : (m - w) / (b - w))));
          }
          if ((--a, (e += (8 * (r + f)) / (s.duration / 1e3)), t++, 10 < t))
            break;
        }
      }
      if (0 < t) return e / t / 1e6;
    }
    return navigator.connection &&
      ((t = navigator.connection.downlink), typeof t == "number")
      ? t
      : 5;
  }
  var dr = null,
    mr = null;
  function Cs(t) {
    return t.nodeType === 9 ? t : t.ownerDocument;
  }
  function xm(t) {
    switch (t) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Am(t, e) {
    if (t === 0)
      switch (e) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return t === 1 && e === "foreignObject" ? 0 : t;
  }
  function pr(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      typeof e.children == "bigint" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var yr = null;
  function a1() {
    var t = window.event;
    return t && t.type === "popstate"
      ? t === yr
        ? !1
        : ((yr = t), !0)
      : ((yr = null), !1);
  }
  var Em = typeof setTimeout == "function" ? setTimeout : void 0,
    i1 = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Mm = typeof Promise == "function" ? Promise : void 0,
    l1 =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Mm < "u"
        ? function (t) {
            return Mm.resolve(null).then(t).catch(s1);
          }
        : Em;
  function s1(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Hn(t) {
    return t === "head";
  }
  function Dm(t, e) {
    var n = e,
      a = 0;
    do {
      var s = n.nextSibling;
      if ((t.removeChild(n), s && s.nodeType === 8))
        if (((n = s.data), n === "/$" || n === "/&")) {
          if (a === 0) {
            t.removeChild(s), ni(e);
            return;
          }
          a--;
        } else if (
          n === "$" ||
          n === "$?" ||
          n === "$~" ||
          n === "$!" ||
          n === "&"
        )
          a++;
        else if (n === "html") tl(t.ownerDocument.documentElement);
        else if (n === "head") {
          (n = t.ownerDocument.head), tl(n);
          for (var r = n.firstChild; r; ) {
            var f = r.nextSibling,
              m = r.nodeName;
            r[vi] ||
              m === "SCRIPT" ||
              m === "STYLE" ||
              (m === "LINK" && r.rel.toLowerCase() === "stylesheet") ||
              n.removeChild(r),
              (r = f);
          }
        } else n === "body" && tl(t.ownerDocument.body);
      n = s;
    } while (n);
    ni(e);
  }
  function wm(t, e) {
    var n = t;
    t = 0;
    do {
      var a = n.nextSibling;
      if (
        (n.nodeType === 1
          ? e
            ? ((n._stashedDisplay = n.style.display),
              (n.style.display = "none"))
            : ((n.style.display = n._stashedDisplay || ""),
              n.getAttribute("style") === "" && n.removeAttribute("style"))
          : n.nodeType === 3 &&
            (e
              ? ((n._stashedText = n.nodeValue), (n.nodeValue = ""))
              : (n.nodeValue = n._stashedText || "")),
        a && a.nodeType === 8)
      )
        if (((n = a.data), n === "/$")) {
          if (t === 0) break;
          t--;
        } else (n !== "$" && n !== "$?" && n !== "$~" && n !== "$!") || t++;
      n = a;
    } while (n);
  }
  function gr(t) {
    var e = t.firstChild;
    for (e && e.nodeType === 10 && (e = e.nextSibling); e; ) {
      var n = e;
      switch (((e = e.nextSibling), n.nodeName)) {
        case "HTML":
        case "HEAD":
        case "BODY":
          gr(n), Tu(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      t.removeChild(n);
    }
  }
  function u1(t, e, n, a) {
    for (; t.nodeType === 1; ) {
      var s = n;
      if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
        if (!a && (t.nodeName !== "INPUT" || t.type !== "hidden")) break;
      } else if (a) {
        if (!t[vi])
          switch (e) {
            case "meta":
              if (!t.hasAttribute("itemprop")) break;
              return t;
            case "link":
              if (
                ((r = t.getAttribute("rel")),
                r === "stylesheet" && t.hasAttribute("data-precedence"))
              )
                break;
              if (
                r !== s.rel ||
                t.getAttribute("href") !==
                  (s.href == null || s.href === "" ? null : s.href) ||
                t.getAttribute("crossorigin") !==
                  (s.crossOrigin == null ? null : s.crossOrigin) ||
                t.getAttribute("title") !== (s.title == null ? null : s.title)
              )
                break;
              return t;
            case "style":
              if (t.hasAttribute("data-precedence")) break;
              return t;
            case "script":
              if (
                ((r = t.getAttribute("src")),
                (r !== (s.src == null ? null : s.src) ||
                  t.getAttribute("type") !== (s.type == null ? null : s.type) ||
                  t.getAttribute("crossorigin") !==
                    (s.crossOrigin == null ? null : s.crossOrigin)) &&
                  r &&
                  t.hasAttribute("async") &&
                  !t.hasAttribute("itemprop"))
              )
                break;
              return t;
            default:
              return t;
          }
      } else if (e === "input" && t.type === "hidden") {
        var r = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && t.getAttribute("name") === r) return t;
      } else return t;
      if (((t = Be(t.nextSibling)), t === null)) break;
    }
    return null;
  }
  function o1(t, e, n) {
    if (e === "") return null;
    for (; t.nodeType !== 3; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !n) ||
        ((t = Be(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function Cm(t, e) {
    for (; t.nodeType !== 8; )
      if (
        ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") &&
          !e) ||
        ((t = Be(t.nextSibling)), t === null)
      )
        return null;
    return t;
  }
  function vr(t) {
    return t.data === "$?" || t.data === "$~";
  }
  function Sr(t) {
    return (
      t.data === "$!" ||
      (t.data === "$?" && t.ownerDocument.readyState !== "loading")
    );
  }
  function r1(t, e) {
    var n = t.ownerDocument;
    if (t.data === "$~") t._reactRetry = e;
    else if (t.data !== "$?" || n.readyState !== "loading") e();
    else {
      var a = function () {
        e(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), (t._reactRetry = a);
    }
  }
  function Be(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (
          ((e = t.data),
          e === "$" ||
            e === "$!" ||
            e === "$?" ||
            e === "$~" ||
            e === "&" ||
            e === "F!" ||
            e === "F")
        )
          break;
        if (e === "/$" || e === "/&") return null;
      }
    }
    return t;
  }
  var br = null;
  function zm(t) {
    t = t.nextSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "/$" || n === "/&") {
          if (e === 0) return Be(t.nextSibling);
          e--;
        } else
          (n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&") ||
            e++;
      }
      t = t.nextSibling;
    }
    return null;
  }
  function Om(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var n = t.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (e === 0) return t;
          e--;
        } else (n !== "/$" && n !== "/&") || e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  function Rm(t, e, n) {
    switch (((e = Cs(n)), t)) {
      case "html":
        if (((t = e.documentElement), !t)) throw Error(o(452));
        return t;
      case "head":
        if (((t = e.head), !t)) throw Error(o(453));
        return t;
      case "body":
        if (((t = e.body), !t)) throw Error(o(454));
        return t;
      default:
        throw Error(o(451));
    }
  }
  function tl(t) {
    for (var e = t.attributes; e.length; ) t.removeAttributeNode(e[0]);
    Tu(t);
  }
  var Ue = new Map(),
    Vm = new Set();
  function zs(t) {
    return typeof t.getRootNode == "function"
      ? t.getRootNode()
      : t.nodeType === 9
      ? t
      : t.ownerDocument;
  }
  var vn = H.d;
  H.d = { f: c1, r: f1, D: h1, C: d1, L: m1, m: p1, X: g1, S: y1, M: v1 };
  function c1() {
    var t = vn.f(),
      e = bs();
    return t || e;
  }
  function f1(t) {
    var e = Ta(t);
    e !== null && e.tag === 5 && e.type === "form" ? Fh(e) : vn.r(t);
  }
  var Ia = typeof document > "u" ? null : document;
  function jm(t, e, n) {
    var a = Ia;
    if (a && typeof e == "string" && e) {
      var s = ze(e);
      (s = 'link[rel="' + t + '"][href="' + s + '"]'),
        typeof n == "string" && (s += '[crossorigin="' + n + '"]'),
        Vm.has(s) ||
          (Vm.add(s),
          (t = { rel: t, crossOrigin: n, href: e }),
          a.querySelector(s) === null &&
            ((e = a.createElement("link")),
            te(e, "link", t),
            kt(e),
            a.head.appendChild(e)));
    }
  }
  function h1(t) {
    vn.D(t), jm("dns-prefetch", t, null);
  }
  function d1(t, e) {
    vn.C(t, e), jm("preconnect", t, e);
  }
  function m1(t, e, n) {
    vn.L(t, e, n);
    var a = Ia;
    if (a && t && e) {
      var s = 'link[rel="preload"][as="' + ze(e) + '"]';
      e === "image" && n && n.imageSrcSet
        ? ((s += '[imagesrcset="' + ze(n.imageSrcSet) + '"]'),
          typeof n.imageSizes == "string" &&
            (s += '[imagesizes="' + ze(n.imageSizes) + '"]'))
        : (s += '[href="' + ze(t) + '"]');
      var r = s;
      switch (e) {
        case "style":
          r = ti(t);
          break;
        case "script":
          r = ei(t);
      }
      Ue.has(r) ||
        ((t = S(
          {
            rel: "preload",
            href: e === "image" && n && n.imageSrcSet ? void 0 : t,
            as: e,
          },
          n
        )),
        Ue.set(r, t),
        a.querySelector(s) !== null ||
          (e === "style" && a.querySelector(el(r))) ||
          (e === "script" && a.querySelector(nl(r))) ||
          ((e = a.createElement("link")),
          te(e, "link", t),
          kt(e),
          a.head.appendChild(e)));
    }
  }
  function p1(t, e) {
    vn.m(t, e);
    var n = Ia;
    if (n && t) {
      var a = e && typeof e.as == "string" ? e.as : "script",
        s =
          'link[rel="modulepreload"][as="' + ze(a) + '"][href="' + ze(t) + '"]',
        r = s;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          r = ei(t);
      }
      if (
        !Ue.has(r) &&
        ((t = S({ rel: "modulepreload", href: t }, e)),
        Ue.set(r, t),
        n.querySelector(s) === null)
      ) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(nl(r))) return;
        }
        (a = n.createElement("link")),
          te(a, "link", t),
          kt(a),
          n.head.appendChild(a);
      }
    }
  }
  function y1(t, e, n) {
    vn.S(t, e, n);
    var a = Ia;
    if (a && t) {
      var s = xa(a).hoistableStyles,
        r = ti(t);
      e = e || "default";
      var f = s.get(r);
      if (!f) {
        var m = { loading: 0, preload: null };
        if ((f = a.querySelector(el(r)))) m.loading = 5;
        else {
          (t = S({ rel: "stylesheet", href: t, "data-precedence": e }, n)),
            (n = Ue.get(r)) && Tr(t, n);
          var b = (f = a.createElement("link"));
          kt(b),
            te(b, "link", t),
            (b._p = new Promise(function (w, V) {
              (b.onload = w), (b.onerror = V);
            })),
            b.addEventListener("load", function () {
              m.loading |= 1;
            }),
            b.addEventListener("error", function () {
              m.loading |= 2;
            }),
            (m.loading |= 4),
            Os(f, e, a);
        }
        (f = { type: "stylesheet", instance: f, count: 1, state: m }),
          s.set(r, f);
      }
    }
  }
  function g1(t, e) {
    vn.X(t, e);
    var n = Ia;
    if (n && t) {
      var a = xa(n).hoistableScripts,
        s = ei(t),
        r = a.get(s);
      r ||
        ((r = n.querySelector(nl(s))),
        r ||
          ((t = S({ src: t, async: !0 }, e)),
          (e = Ue.get(s)) && xr(t, e),
          (r = n.createElement("script")),
          kt(r),
          te(r, "link", t),
          n.head.appendChild(r)),
        (r = { type: "script", instance: r, count: 1, state: null }),
        a.set(s, r));
    }
  }
  function v1(t, e) {
    vn.M(t, e);
    var n = Ia;
    if (n && t) {
      var a = xa(n).hoistableScripts,
        s = ei(t),
        r = a.get(s);
      r ||
        ((r = n.querySelector(nl(s))),
        r ||
          ((t = S({ src: t, async: !0, type: "module" }, e)),
          (e = Ue.get(s)) && xr(t, e),
          (r = n.createElement("script")),
          kt(r),
          te(r, "link", t),
          n.head.appendChild(r)),
        (r = { type: "script", instance: r, count: 1, state: null }),
        a.set(s, r));
    }
  }
  function Nm(t, e, n, a) {
    var s = (s = et.current) ? zs(s) : null;
    if (!s) throw Error(o(446));
    switch (t) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string"
          ? ((e = ti(n.href)),
            (n = xa(s).hoistableStyles),
            (a = n.get(e)),
            a ||
              ((a = { type: "style", instance: null, count: 0, state: null }),
              n.set(e, a)),
            a)
          : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (
          n.rel === "stylesheet" &&
          typeof n.href == "string" &&
          typeof n.precedence == "string"
        ) {
          t = ti(n.href);
          var r = xa(s).hoistableStyles,
            f = r.get(t);
          if (
            (f ||
              ((s = s.ownerDocument || s),
              (f = {
                type: "stylesheet",
                instance: null,
                count: 0,
                state: { loading: 0, preload: null },
              }),
              r.set(t, f),
              (r = s.querySelector(el(t))) &&
                !r._p &&
                ((f.instance = r), (f.state.loading = 5)),
              Ue.has(t) ||
                ((n = {
                  rel: "preload",
                  as: "style",
                  href: n.href,
                  crossOrigin: n.crossOrigin,
                  integrity: n.integrity,
                  media: n.media,
                  hrefLang: n.hrefLang,
                  referrerPolicy: n.referrerPolicy,
                }),
                Ue.set(t, n),
                r || S1(s, t, n, f.state))),
            e && a === null)
          )
            throw Error(o(528, ""));
          return f;
        }
        if (e && a !== null) throw Error(o(529, ""));
        return null;
      case "script":
        return (
          (e = n.async),
          (n = n.src),
          typeof n == "string" &&
          e &&
          typeof e != "function" &&
          typeof e != "symbol"
            ? ((e = ei(n)),
              (n = xa(s).hoistableScripts),
              (a = n.get(e)),
              a ||
                ((a = {
                  type: "script",
                  instance: null,
                  count: 0,
                  state: null,
                }),
                n.set(e, a)),
              a)
            : { type: "void", instance: null, count: 0, state: null }
        );
      default:
        throw Error(o(444, t));
    }
  }
  function ti(t) {
    return 'href="' + ze(t) + '"';
  }
  function el(t) {
    return 'link[rel="stylesheet"][' + t + "]";
  }
  function _m(t) {
    return S({}, t, { "data-precedence": t.precedence, precedence: null });
  }
  function S1(t, e, n, a) {
    t.querySelector('link[rel="preload"][as="style"][' + e + "]")
      ? (a.loading = 1)
      : ((e = t.createElement("link")),
        (a.preload = e),
        e.addEventListener("load", function () {
          return (a.loading |= 1);
        }),
        e.addEventListener("error", function () {
          return (a.loading |= 2);
        }),
        te(e, "link", n),
        kt(e),
        t.head.appendChild(e));
  }
  function ei(t) {
    return '[src="' + ze(t) + '"]';
  }
  function nl(t) {
    return "script[async]" + t;
  }
  function Bm(t, e, n) {
    if ((e.count++, e.instance === null))
      switch (e.type) {
        case "style":
          var a = t.querySelector('style[data-href~="' + ze(n.href) + '"]');
          if (a) return (e.instance = a), kt(a), a;
          var s = S({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null,
          });
          return (
            (a = (t.ownerDocument || t).createElement("style")),
            kt(a),
            te(a, "style", s),
            Os(a, n.precedence, t),
            (e.instance = a)
          );
        case "stylesheet":
          s = ti(n.href);
          var r = t.querySelector(el(s));
          if (r) return (e.state.loading |= 4), (e.instance = r), kt(r), r;
          (a = _m(n)),
            (s = Ue.get(s)) && Tr(a, s),
            (r = (t.ownerDocument || t).createElement("link")),
            kt(r);
          var f = r;
          return (
            (f._p = new Promise(function (m, b) {
              (f.onload = m), (f.onerror = b);
            })),
            te(r, "link", a),
            (e.state.loading |= 4),
            Os(r, n.precedence, t),
            (e.instance = r)
          );
        case "script":
          return (
            (r = ei(n.src)),
            (s = t.querySelector(nl(r)))
              ? ((e.instance = s), kt(s), s)
              : ((a = n),
                (s = Ue.get(r)) && ((a = S({}, n)), xr(a, s)),
                (t = t.ownerDocument || t),
                (s = t.createElement("script")),
                kt(s),
                te(s, "link", a),
                t.head.appendChild(s),
                (e.instance = s))
          );
        case "void":
          return null;
        default:
          throw Error(o(443, e.type));
      }
    else
      e.type === "stylesheet" &&
        (e.state.loading & 4) === 0 &&
        ((a = e.instance), (e.state.loading |= 4), Os(a, n.precedence, t));
    return e.instance;
  }
  function Os(t, e, n) {
    for (
      var a = n.querySelectorAll(
          'link[rel="stylesheet"][data-precedence],style[data-precedence]'
        ),
        s = a.length ? a[a.length - 1] : null,
        r = s,
        f = 0;
      f < a.length;
      f++
    ) {
      var m = a[f];
      if (m.dataset.precedence === e) r = m;
      else if (r !== s) break;
    }
    r
      ? r.parentNode.insertBefore(t, r.nextSibling)
      : ((e = n.nodeType === 9 ? n.head : n), e.insertBefore(t, e.firstChild));
  }
  function Tr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.title == null && (t.title = e.title);
  }
  function xr(t, e) {
    t.crossOrigin == null && (t.crossOrigin = e.crossOrigin),
      t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy),
      t.integrity == null && (t.integrity = e.integrity);
  }
  var Rs = null;
  function Um(t, e, n) {
    if (Rs === null) {
      var a = new Map(),
        s = (Rs = new Map());
      s.set(n, a);
    } else (s = Rs), (a = s.get(n)), a || ((a = new Map()), s.set(n, a));
    if (a.has(t)) return a;
    for (
      a.set(t, null), n = n.getElementsByTagName(t), s = 0;
      s < n.length;
      s++
    ) {
      var r = n[s];
      if (
        !(
          r[vi] ||
          r[Wt] ||
          (t === "link" && r.getAttribute("rel") === "stylesheet")
        ) &&
        r.namespaceURI !== "http://www.w3.org/2000/svg"
      ) {
        var f = r.getAttribute(e) || "";
        f = t + f;
        var m = a.get(f);
        m ? m.push(r) : a.set(f, [r]);
      }
    }
    return a;
  }
  function Lm(t, e, n) {
    (t = t.ownerDocument || t),
      t.head.insertBefore(
        n,
        e === "title" ? t.querySelector("head > title") : null
      );
  }
  function b1(t, e, n) {
    if (n === 1 || e.itemProp != null) return !1;
    switch (t) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (
          typeof e.precedence != "string" ||
          typeof e.href != "string" ||
          e.href === ""
        )
          break;
        return !0;
      case "link":
        if (
          typeof e.rel != "string" ||
          typeof e.href != "string" ||
          e.href === "" ||
          e.onLoad ||
          e.onError
        )
          break;
        return e.rel === "stylesheet"
          ? ((t = e.disabled), typeof e.precedence == "string" && t == null)
          : !0;
      case "script":
        if (
          e.async &&
          typeof e.async != "function" &&
          typeof e.async != "symbol" &&
          !e.onLoad &&
          !e.onError &&
          e.src &&
          typeof e.src == "string"
        )
          return !0;
    }
    return !1;
  }
  function Hm(t) {
    return !(t.type === "stylesheet" && (t.state.loading & 3) === 0);
  }
  function T1(t, e, n, a) {
    if (
      n.type === "stylesheet" &&
      (typeof a.media != "string" || matchMedia(a.media).matches !== !1) &&
      (n.state.loading & 4) === 0
    ) {
      if (n.instance === null) {
        var s = ti(a.href),
          r = e.querySelector(el(s));
        if (r) {
          (e = r._p),
            e !== null &&
              typeof e == "object" &&
              typeof e.then == "function" &&
              (t.count++, (t = Vs.bind(t)), e.then(t, t)),
            (n.state.loading |= 4),
            (n.instance = r),
            kt(r);
          return;
        }
        (r = e.ownerDocument || e),
          (a = _m(a)),
          (s = Ue.get(s)) && Tr(a, s),
          (r = r.createElement("link")),
          kt(r);
        var f = r;
        (f._p = new Promise(function (m, b) {
          (f.onload = m), (f.onerror = b);
        })),
          te(r, "link", a),
          (n.instance = r);
      }
      t.stylesheets === null && (t.stylesheets = new Map()),
        t.stylesheets.set(n, e),
        (e = n.state.preload) &&
          (n.state.loading & 3) === 0 &&
          (t.count++,
          (n = Vs.bind(t)),
          e.addEventListener("load", n),
          e.addEventListener("error", n));
    }
  }
  var Ar = 0;
  function x1(t, e) {
    return (
      t.stylesheets && t.count === 0 && Ns(t, t.stylesheets),
      0 < t.count || 0 < t.imgCount
        ? function (n) {
            var a = setTimeout(function () {
              if ((t.stylesheets && Ns(t, t.stylesheets), t.unsuspend)) {
                var r = t.unsuspend;
                (t.unsuspend = null), r();
              }
            }, 6e4 + e);
            0 < t.imgBytes && Ar === 0 && (Ar = 62500 * n1());
            var s = setTimeout(function () {
              if (
                ((t.waitingForImages = !1),
                t.count === 0 &&
                  (t.stylesheets && Ns(t, t.stylesheets), t.unsuspend))
              ) {
                var r = t.unsuspend;
                (t.unsuspend = null), r();
              }
            }, (t.imgBytes > Ar ? 50 : 800) + e);
            return (
              (t.unsuspend = n),
              function () {
                (t.unsuspend = null), clearTimeout(a), clearTimeout(s);
              }
            );
          }
        : null
    );
  }
  function Vs() {
    if (
      (this.count--,
      this.count === 0 && (this.imgCount === 0 || !this.waitingForImages))
    ) {
      if (this.stylesheets) Ns(this, this.stylesheets);
      else if (this.unsuspend) {
        var t = this.unsuspend;
        (this.unsuspend = null), t();
      }
    }
  }
  var js = null;
  function Ns(t, e) {
    (t.stylesheets = null),
      t.unsuspend !== null &&
        (t.count++,
        (js = new Map()),
        e.forEach(A1, t),
        (js = null),
        Vs.call(t));
  }
  function A1(t, e) {
    if (!(e.state.loading & 4)) {
      var n = js.get(t);
      if (n) var a = n.get(null);
      else {
        (n = new Map()), js.set(t, n);
        for (
          var s = t.querySelectorAll(
              "link[data-precedence],style[data-precedence]"
            ),
            r = 0;
          r < s.length;
          r++
        ) {
          var f = s[r];
          (f.nodeName === "LINK" || f.getAttribute("media") !== "not all") &&
            (n.set(f.dataset.precedence, f), (a = f));
        }
        a && n.set(null, a);
      }
      (s = e.instance),
        (f = s.getAttribute("data-precedence")),
        (r = n.get(f) || a),
        r === a && n.set(null, s),
        n.set(f, s),
        this.count++,
        (a = Vs.bind(this)),
        s.addEventListener("load", a),
        s.addEventListener("error", a),
        r
          ? r.parentNode.insertBefore(s, r.nextSibling)
          : ((t = t.nodeType === 9 ? t.head : t),
            t.insertBefore(s, t.firstChild)),
        (e.state.loading |= 4);
    }
  }
  var al = {
    $$typeof: U,
    Provider: null,
    Consumer: null,
    _currentValue: K,
    _currentValue2: K,
    _threadCount: 0,
  };
  function E1(t, e, n, a, s, r, f, m, b) {
    (this.tag = 1),
      (this.containerInfo = t),
      (this.pingCache = this.current = this.pendingChildren = null),
      (this.timeoutHandle = -1),
      (this.callbackNode =
        this.next =
        this.pendingContext =
        this.context =
        this.cancelPendingCommit =
          null),
      (this.callbackPriority = 0),
      (this.expirationTimes = gu(-1)),
      (this.entangledLanes =
        this.shellSuspendCounter =
        this.errorRecoveryDisabledLanes =
        this.expiredLanes =
        this.warmLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = gu(0)),
      (this.hiddenUpdates = gu(null)),
      (this.identifierPrefix = a),
      (this.onUncaughtError = s),
      (this.onCaughtError = r),
      (this.onRecoverableError = f),
      (this.pooledCache = null),
      (this.pooledCacheLanes = 0),
      (this.formState = b),
      (this.incompleteTransitions = new Map());
  }
  function qm(t, e, n, a, s, r, f, m, b, w, V, B) {
    return (
      (t = new E1(t, e, n, f, b, w, V, B, m)),
      (e = 1),
      r === !0 && (e |= 24),
      (r = xe(3, null, null, e)),
      (t.current = r),
      (r.stateNode = t),
      (e = eo()),
      e.refCount++,
      (t.pooledCache = e),
      e.refCount++,
      (r.memoizedState = { element: a, isDehydrated: n, cache: e }),
      lo(r),
      t
    );
  }
  function Ym(t) {
    return t ? ((t = Va), t) : Va;
  }
  function Gm(t, e, n, a, s, r) {
    (s = Ym(s)),
      a.context === null ? (a.context = s) : (a.pendingContext = s),
      (a = Cn(e)),
      (a.payload = { element: n }),
      (r = r === void 0 ? null : r),
      r !== null && (a.callback = r),
      (n = zn(t, a, e)),
      n !== null && (ye(n, t, e), _i(n, t, e));
  }
  function Xm(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var n = t.retryLane;
      t.retryLane = n !== 0 && n < e ? n : e;
    }
  }
  function Er(t, e) {
    Xm(t, e), (t = t.alternate) && Xm(t, e);
  }
  function Km(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = ea(t, 67108864);
      e !== null && ye(e, t, 67108864), Er(t, 67108864);
    }
  }
  function Zm(t) {
    if (t.tag === 13 || t.tag === 31) {
      var e = we();
      e = vu(e);
      var n = ea(t, e);
      n !== null && ye(n, t, e), Er(t, e);
    }
  }
  var _s = !0;
  function M1(t, e, n, a) {
    var s = R.T;
    R.T = null;
    var r = H.p;
    try {
      (H.p = 2), Mr(t, e, n, a);
    } finally {
      (H.p = r), (R.T = s);
    }
  }
  function D1(t, e, n, a) {
    var s = R.T;
    R.T = null;
    var r = H.p;
    try {
      (H.p = 8), Mr(t, e, n, a);
    } finally {
      (H.p = r), (R.T = s);
    }
  }
  function Mr(t, e, n, a) {
    if (_s) {
      var s = Dr(a);
      if (s === null) fr(t, e, a, Bs, n), Jm(t, a);
      else if (C1(s, t, e, n, a)) a.stopPropagation();
      else if ((Jm(t, a), e & 4 && -1 < w1.indexOf(t))) {
        for (; s !== null; ) {
          var r = Ta(s);
          if (r !== null)
            switch (r.tag) {
              case 3:
                if (((r = r.stateNode), r.current.memoizedState.isDehydrated)) {
                  var f = Wn(r.pendingLanes);
                  if (f !== 0) {
                    var m = r;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; f; ) {
                      var b = 1 << (31 - be(f));
                      (m.entanglements[1] |= b), (f &= ~b);
                    }
                    We(r), (St & 6) === 0 && ((vs = ve() + 500), Pi(0));
                  }
                }
                break;
              case 31:
              case 13:
                (m = ea(r, 2)), m !== null && ye(m, r, 2), bs(), Er(r, 2);
            }
          if (((r = Dr(a)), r === null && fr(t, e, a, Bs, n), r === s)) break;
          s = r;
        }
        s !== null && a.stopPropagation();
      } else fr(t, e, a, null, n);
    }
  }
  function Dr(t) {
    return (t = wu(t)), wr(t);
  }
  var Bs = null;
  function wr(t) {
    if (((Bs = null), (t = ba(t)), t !== null)) {
      var e = d(t);
      if (e === null) t = null;
      else {
        var n = e.tag;
        if (n === 13) {
          if (((t = h(e)), t !== null)) return t;
          t = null;
        } else if (n === 31) {
          if (((t = y(e)), t !== null)) return t;
          t = null;
        } else if (n === 3) {
          if (e.stateNode.current.memoizedState.isDehydrated)
            return e.tag === 3 ? e.stateNode.containerInfo : null;
          t = null;
        } else e !== t && (t = null);
      }
    }
    return (Bs = t), null;
  }
  function Qm(t) {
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
        switch (hg()) {
          case Ic:
            return 2;
          case tf:
            return 8;
          case Ml:
          case dg:
            return 32;
          case ef:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Cr = !1,
    qn = null,
    Yn = null,
    Gn = null,
    il = new Map(),
    ll = new Map(),
    Xn = [],
    w1 =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
        " "
      );
  function Jm(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        qn = null;
        break;
      case "dragenter":
      case "dragleave":
        Yn = null;
        break;
      case "mouseover":
      case "mouseout":
        Gn = null;
        break;
      case "pointerover":
      case "pointerout":
        il.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ll.delete(e.pointerId);
    }
  }
  function sl(t, e, n, a, s, r) {
    return t === null || t.nativeEvent !== r
      ? ((t = {
          blockedOn: e,
          domEventName: n,
          eventSystemFlags: a,
          nativeEvent: r,
          targetContainers: [s],
        }),
        e !== null && ((e = Ta(e)), e !== null && Km(e)),
        t)
      : ((t.eventSystemFlags |= a),
        (e = t.targetContainers),
        s !== null && e.indexOf(s) === -1 && e.push(s),
        t);
  }
  function C1(t, e, n, a, s) {
    switch (e) {
      case "focusin":
        return (qn = sl(qn, t, e, n, a, s)), !0;
      case "dragenter":
        return (Yn = sl(Yn, t, e, n, a, s)), !0;
      case "mouseover":
        return (Gn = sl(Gn, t, e, n, a, s)), !0;
      case "pointerover":
        var r = s.pointerId;
        return il.set(r, sl(il.get(r) || null, t, e, n, a, s)), !0;
      case "gotpointercapture":
        return (
          (r = s.pointerId), ll.set(r, sl(ll.get(r) || null, t, e, n, a, s)), !0
        );
    }
    return !1;
  }
  function km(t) {
    var e = ba(t.target);
    if (e !== null) {
      var n = d(e);
      if (n !== null) {
        if (((e = n.tag), e === 13)) {
          if (((e = h(n)), e !== null)) {
            (t.blockedOn = e),
              of(t.priority, function () {
                Zm(n);
              });
            return;
          }
        } else if (e === 31) {
          if (((e = y(n)), e !== null)) {
            (t.blockedOn = e),
              of(t.priority, function () {
                Zm(n);
              });
            return;
          }
        } else if (e === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function Us(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var n = Dr(t.nativeEvent);
      if (n === null) {
        n = t.nativeEvent;
        var a = new n.constructor(n.type, n);
        (Du = a), n.target.dispatchEvent(a), (Du = null);
      } else return (e = Ta(n)), e !== null && Km(e), (t.blockedOn = n), !1;
      e.shift();
    }
    return !0;
  }
  function Fm(t, e, n) {
    Us(t) && n.delete(e);
  }
  function z1() {
    (Cr = !1),
      qn !== null && Us(qn) && (qn = null),
      Yn !== null && Us(Yn) && (Yn = null),
      Gn !== null && Us(Gn) && (Gn = null),
      il.forEach(Fm),
      ll.forEach(Fm);
  }
  function Ls(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Cr ||
        ((Cr = !0),
        i.unstable_scheduleCallback(i.unstable_NormalPriority, z1)));
  }
  var Hs = null;
  function Wm(t) {
    Hs !== t &&
      ((Hs = t),
      i.unstable_scheduleCallback(i.unstable_NormalPriority, function () {
        Hs === t && (Hs = null);
        for (var e = 0; e < t.length; e += 3) {
          var n = t[e],
            a = t[e + 1],
            s = t[e + 2];
          if (typeof a != "function") {
            if (wr(a || n) === null) continue;
            break;
          }
          var r = Ta(n);
          r !== null &&
            (t.splice(e, 3),
            (e -= 3),
            Do(r, { pending: !0, data: s, method: n.method, action: a }, a, s));
        }
      }));
  }
  function ni(t) {
    function e(b) {
      return Ls(b, t);
    }
    qn !== null && Ls(qn, t),
      Yn !== null && Ls(Yn, t),
      Gn !== null && Ls(Gn, t),
      il.forEach(e),
      ll.forEach(e);
    for (var n = 0; n < Xn.length; n++) {
      var a = Xn[n];
      a.blockedOn === t && (a.blockedOn = null);
    }
    for (; 0 < Xn.length && ((n = Xn[0]), n.blockedOn === null); )
      km(n), n.blockedOn === null && Xn.shift();
    if (((n = (t.ownerDocument || t).$$reactFormReplay), n != null))
      for (a = 0; a < n.length; a += 3) {
        var s = n[a],
          r = n[a + 1],
          f = s[ce] || null;
        if (typeof r == "function") f || Wm(n);
        else if (f) {
          var m = null;
          if (r && r.hasAttribute("formAction")) {
            if (((s = r), (f = r[ce] || null))) m = f.formAction;
            else if (wr(s) !== null) continue;
          } else m = f.action;
          typeof m == "function" ? (n[a + 1] = m) : (n.splice(a, 3), (a -= 3)),
            Wm(n);
        }
      }
  }
  function Pm() {
    function t(r) {
      r.canIntercept &&
        r.info === "react-transition" &&
        r.intercept({
          handler: function () {
            return new Promise(function (f) {
              return (s = f);
            });
          },
          focusReset: "manual",
          scroll: "manual",
        });
    }
    function e() {
      s !== null && (s(), (s = null)), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var r = navigation.currentEntry;
        r &&
          r.url != null &&
          navigation.navigate(r.url, {
            state: r.getState(),
            info: "react-transition",
            history: "replace",
          });
      }
    }
    if (typeof navigation == "object") {
      var a = !1,
        s = null;
      return (
        navigation.addEventListener("navigate", t),
        navigation.addEventListener("navigatesuccess", e),
        navigation.addEventListener("navigateerror", e),
        setTimeout(n, 100),
        function () {
          (a = !0),
            navigation.removeEventListener("navigate", t),
            navigation.removeEventListener("navigatesuccess", e),
            navigation.removeEventListener("navigateerror", e),
            s !== null && (s(), (s = null));
        }
      );
    }
  }
  function zr(t) {
    this._internalRoot = t;
  }
  (qs.prototype.render = zr.prototype.render =
    function (t) {
      var e = this._internalRoot;
      if (e === null) throw Error(o(409));
      var n = e.current,
        a = we();
      Gm(n, a, t, e, null, null);
    }),
    (qs.prototype.unmount = zr.prototype.unmount =
      function () {
        var t = this._internalRoot;
        if (t !== null) {
          this._internalRoot = null;
          var e = t.containerInfo;
          Gm(t.current, 2, null, t, null, null), bs(), (e[Sa] = null);
        }
      });
  function qs(t) {
    this._internalRoot = t;
  }
  qs.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = uf();
      t = { blockedOn: null, target: t, priority: e };
      for (var n = 0; n < Xn.length && e !== 0 && e < Xn[n].priority; n++);
      Xn.splice(n, 0, t), n === 0 && km(t);
    }
  };
  var $m = l.version;
  if ($m !== "19.2.4") throw Error(o(527, $m, "19.2.4"));
  H.findDOMNode = function (t) {
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(o(188))
        : ((t = Object.keys(t).join(",")), Error(o(268, t)));
    return (
      (t = p(e)),
      (t = t !== null ? v(t) : null),
      (t = t === null ? null : t.stateNode),
      t
    );
  };
  var O1 = {
    bundleType: 0,
    version: "19.2.4",
    rendererPackageName: "react-dom",
    currentDispatcherRef: R,
    reconcilerVersion: "19.2.4",
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Ys = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Ys.isDisabled && Ys.supportsFiber)
      try {
        (pi = Ys.inject(O1)), (Se = Ys);
      } catch {}
  }
  return (
    (ol.createRoot = function (t, e) {
      if (!c(t)) throw Error(o(299));
      var n = !1,
        a = "",
        s = ld,
        r = sd,
        f = ud;
      return (
        e != null &&
          (e.unstable_strictMode === !0 && (n = !0),
          e.identifierPrefix !== void 0 && (a = e.identifierPrefix),
          e.onUncaughtError !== void 0 && (s = e.onUncaughtError),
          e.onCaughtError !== void 0 && (r = e.onCaughtError),
          e.onRecoverableError !== void 0 && (f = e.onRecoverableError)),
        (e = qm(t, 1, !1, null, null, n, a, null, s, r, f, Pm)),
        (t[Sa] = e.current),
        cr(t),
        new zr(e)
      );
    }),
    (ol.hydrateRoot = function (t, e, n) {
      if (!c(t)) throw Error(o(299));
      var a = !1,
        s = "",
        r = ld,
        f = sd,
        m = ud,
        b = null;
      return (
        n != null &&
          (n.unstable_strictMode === !0 && (a = !0),
          n.identifierPrefix !== void 0 && (s = n.identifierPrefix),
          n.onUncaughtError !== void 0 && (r = n.onUncaughtError),
          n.onCaughtError !== void 0 && (f = n.onCaughtError),
          n.onRecoverableError !== void 0 && (m = n.onRecoverableError),
          n.formState !== void 0 && (b = n.formState)),
        (e = qm(t, 1, !0, e, n ?? null, a, s, b, r, f, m, Pm)),
        (e.context = Ym(null)),
        (n = e.current),
        (a = we()),
        (a = vu(a)),
        (s = Cn(a)),
        (s.callback = null),
        zn(n, s, a),
        (n = a),
        (e.current.lanes = n),
        gi(e, n),
        We(e),
        (t[Sa] = e.current),
        cr(t),
        new qs(e)
      );
    }),
    (ol.version = "19.2.4"),
    ol
  );
}
var op;
function Y1() {
  if (op) return Vr.exports;
  op = 1;
  function i() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i);
      } catch (l) {
        console.error(l);
      }
  }
  return i(), (Vr.exports = q1()), Vr.exports;
}
var G1 = Y1();
const Ey = it.createContext({});
function X1(i) {
  const l = it.useRef(null);
  return l.current === null && (l.current = i()), l.current;
}
const K1 = typeof window < "u",
  Z1 = K1 ? it.useLayoutEffect : it.useEffect,
  xc = it.createContext(null);
function Ac(i, l) {
  i.indexOf(l) === -1 && i.push(l);
}
function Is(i, l) {
  const u = i.indexOf(l);
  u > -1 && i.splice(u, 1);
}
const Ie = (i, l, u) => (u > l ? l : u < i ? i : u);
let Ec = () => {};
const Sn = {},
  My = (i) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(i);
function Dy(i) {
  return typeof i == "object" && i !== null;
}
const wy = (i) => /^0[^.\s]+$/u.test(i);
function Cy(i) {
  let l;
  return () => (l === void 0 && (l = i()), l);
}
const He = (i) => i,
  Q1 = (i, l) => (u) => l(i(u)),
  bl = (...i) => i.reduce(Q1),
  pl = (i, l, u) => {
    const o = l - i;
    return o === 0 ? 1 : (u - i) / o;
  };
class Mc {
  constructor() {
    this.subscriptions = [];
  }
  add(l) {
    return Ac(this.subscriptions, l), () => Is(this.subscriptions, l);
  }
  notify(l, u, o) {
    const c = this.subscriptions.length;
    if (c)
      if (c === 1) this.subscriptions[0](l, u, o);
      else
        for (let d = 0; d < c; d++) {
          const h = this.subscriptions[d];
          h && h(l, u, o);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const Ze = (i) => i * 1e3,
  Le = (i) => i / 1e3;
function zy(i, l) {
  return l ? i * (1e3 / l) : 0;
}
const Oy = (i, l, u) =>
    (((1 - 3 * u + 3 * l) * i + (3 * u - 6 * l)) * i + 3 * l) * i,
  J1 = 1e-7,
  k1 = 12;
function F1(i, l, u, o, c) {
  let d,
    h,
    y = 0;
  do (h = l + (u - l) / 2), (d = Oy(h, o, c) - i), d > 0 ? (u = h) : (l = h);
  while (Math.abs(d) > J1 && ++y < k1);
  return h;
}
function Tl(i, l, u, o) {
  if (i === l && u === o) return He;
  const c = (d) => F1(d, 0, 1, i, u);
  return (d) => (d === 0 || d === 1 ? d : Oy(c(d), l, o));
}
const Ry = (i) => (l) => l <= 0.5 ? i(2 * l) / 2 : (2 - i(2 * (1 - l))) / 2,
  Vy = (i) => (l) => 1 - i(1 - l),
  jy = Tl(0.33, 1.53, 0.69, 0.99),
  Dc = Vy(jy),
  Ny = Ry(Dc),
  _y = (i) =>
    (i *= 2) < 1 ? 0.5 * Dc(i) : 0.5 * (2 - Math.pow(2, -10 * (i - 1))),
  wc = (i) => 1 - Math.sin(Math.acos(i)),
  By = Vy(wc),
  Uy = Ry(wc),
  W1 = Tl(0.42, 0, 1, 1),
  P1 = Tl(0, 0, 0.58, 1),
  Ly = Tl(0.42, 0, 0.58, 1),
  $1 = (i) => Array.isArray(i) && typeof i[0] != "number",
  Hy = (i) => Array.isArray(i) && typeof i[0] == "number",
  I1 = {
    linear: He,
    easeIn: W1,
    easeInOut: Ly,
    easeOut: P1,
    circIn: wc,
    circInOut: Uy,
    circOut: By,
    backIn: Dc,
    backInOut: Ny,
    backOut: jy,
    anticipate: _y,
  },
  tS = (i) => typeof i == "string",
  rp = (i) => {
    if (Hy(i)) {
      Ec(i.length === 4);
      const [l, u, o, c] = i;
      return Tl(l, u, o, c);
    } else if (tS(i)) return I1[i];
    return i;
  },
  Gs = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
function eS(i, l) {
  let u = new Set(),
    o = new Set(),
    c = !1,
    d = !1;
  const h = new WeakSet();
  let y = { delta: 0, timestamp: 0, isProcessing: !1 };
  function g(v) {
    h.has(v) && (p.schedule(v), i()), v(y);
  }
  const p = {
    schedule: (v, S = !1, T = !1) => {
      const j = T && c ? u : o;
      return S && h.add(v), j.has(v) || j.add(v), v;
    },
    cancel: (v) => {
      o.delete(v), h.delete(v);
    },
    process: (v) => {
      if (((y = v), c)) {
        d = !0;
        return;
      }
      (c = !0),
        ([u, o] = [o, u]),
        u.forEach(g),
        u.clear(),
        (c = !1),
        d && ((d = !1), p.process(v));
    },
  };
  return p;
}
const nS = 40;
function qy(i, l) {
  let u = !1,
    o = !0;
  const c = { delta: 0, timestamp: 0, isProcessing: !1 },
    d = () => (u = !0),
    h = Gs.reduce((U, F) => ((U[F] = eS(d)), U), {}),
    {
      setup: y,
      read: g,
      resolveKeyframes: p,
      preUpdate: v,
      update: S,
      preRender: T,
      render: O,
      postRender: j,
    } = h,
    L = () => {
      const U = Sn.useManualTiming ? c.timestamp : performance.now();
      (u = !1),
        Sn.useManualTiming ||
          (c.delta = o ? 1e3 / 60 : Math.max(Math.min(U - c.timestamp, nS), 1)),
        (c.timestamp = U),
        (c.isProcessing = !0),
        y.process(c),
        g.process(c),
        p.process(c),
        v.process(c),
        S.process(c),
        T.process(c),
        O.process(c),
        j.process(c),
        (c.isProcessing = !1),
        u && l && ((o = !1), i(L));
    },
    X = () => {
      (u = !0), (o = !0), c.isProcessing || i(L);
    };
  return {
    schedule: Gs.reduce((U, F) => {
      const k = h[F];
      return (
        (U[F] = (lt, $ = !1, tt = !1) => (u || X(), k.schedule(lt, $, tt))), U
      );
    }, {}),
    cancel: (U) => {
      for (let F = 0; F < Gs.length; F++) h[Gs[F]].cancel(U);
    },
    state: c,
    steps: h,
  };
}
const {
  schedule: Ct,
  cancel: Jn,
  state: ee,
  steps: Br,
} = qy(typeof requestAnimationFrame < "u" ? requestAnimationFrame : He, !0);
let Qs;
function aS() {
  Qs = void 0;
}
const oe = {
    now: () => (
      Qs === void 0 &&
        oe.set(
          ee.isProcessing || Sn.useManualTiming
            ? ee.timestamp
            : performance.now()
        ),
      Qs
    ),
    set: (i) => {
      (Qs = i), queueMicrotask(aS);
    },
  },
  Yy = (i) => (l) => typeof l == "string" && l.startsWith(i),
  Gy = Yy("--"),
  iS = Yy("var(--"),
  Cc = (i) => (iS(i) ? lS.test(i.split("/*")[0].trim()) : !1),
  lS =
    /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function cp(i) {
  return typeof i != "string" ? !1 : i.split("/*")[0].includes("var(--");
}
const fi = {
    test: (i) => typeof i == "number",
    parse: parseFloat,
    transform: (i) => i,
  },
  yl = { ...fi, transform: (i) => Ie(0, 1, i) },
  Xs = { ...fi, default: 1 },
  fl = (i) => Math.round(i * 1e5) / 1e5,
  zc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function sS(i) {
  return i == null;
}
const uS =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  Oc = (i, l) => (u) =>
    !!(
      (typeof u == "string" && uS.test(u) && u.startsWith(i)) ||
      (l && !sS(u) && Object.prototype.hasOwnProperty.call(u, l))
    ),
  Xy = (i, l, u) => (o) => {
    if (typeof o != "string") return o;
    const [c, d, h, y] = o.match(zc);
    return {
      [i]: parseFloat(c),
      [l]: parseFloat(d),
      [u]: parseFloat(h),
      alpha: y !== void 0 ? parseFloat(y) : 1,
    };
  },
  oS = (i) => Ie(0, 255, i),
  Ur = { ...fi, transform: (i) => Math.round(oS(i)) },
  ya = {
    test: Oc("rgb", "red"),
    parse: Xy("red", "green", "blue"),
    transform: ({ red: i, green: l, blue: u, alpha: o = 1 }) =>
      "rgba(" +
      Ur.transform(i) +
      ", " +
      Ur.transform(l) +
      ", " +
      Ur.transform(u) +
      ", " +
      fl(yl.transform(o)) +
      ")",
  };
function rS(i) {
  let l = "",
    u = "",
    o = "",
    c = "";
  return (
    i.length > 5
      ? ((l = i.substring(1, 3)),
        (u = i.substring(3, 5)),
        (o = i.substring(5, 7)),
        (c = i.substring(7, 9)))
      : ((l = i.substring(1, 2)),
        (u = i.substring(2, 3)),
        (o = i.substring(3, 4)),
        (c = i.substring(4, 5)),
        (l += l),
        (u += u),
        (o += o),
        (c += c)),
    {
      red: parseInt(l, 16),
      green: parseInt(u, 16),
      blue: parseInt(o, 16),
      alpha: c ? parseInt(c, 16) / 255 : 1,
    }
  );
}
const Ir = { test: Oc("#"), parse: rS, transform: ya.transform },
  xl = (i) => ({
    test: (l) =>
      typeof l == "string" && l.endsWith(i) && l.split(" ").length === 1,
    parse: parseFloat,
    transform: (l) => `${l}${i}`,
  }),
  Zn = xl("deg"),
  $e = xl("%"),
  J = xl("px"),
  cS = xl("vh"),
  fS = xl("vw"),
  fp = {
    ...$e,
    parse: (i) => $e.parse(i) / 100,
    transform: (i) => $e.transform(i * 100),
  },
  ii = {
    test: Oc("hsl", "hue"),
    parse: Xy("hue", "saturation", "lightness"),
    transform: ({ hue: i, saturation: l, lightness: u, alpha: o = 1 }) =>
      "hsla(" +
      Math.round(i) +
      ", " +
      $e.transform(fl(l)) +
      ", " +
      $e.transform(fl(u)) +
      ", " +
      fl(yl.transform(o)) +
      ")",
  },
  Zt = {
    test: (i) => ya.test(i) || Ir.test(i) || ii.test(i),
    parse: (i) =>
      ya.test(i) ? ya.parse(i) : ii.test(i) ? ii.parse(i) : Ir.parse(i),
    transform: (i) =>
      typeof i == "string"
        ? i
        : i.hasOwnProperty("red")
        ? ya.transform(i)
        : ii.transform(i),
    getAnimatableNone: (i) => {
      const l = Zt.parse(i);
      return (l.alpha = 0), Zt.transform(l);
    },
  },
  hS =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function dS(i) {
  return (
    isNaN(i) &&
    typeof i == "string" &&
    (i.match(zc)?.length || 0) + (i.match(hS)?.length || 0) > 0
  );
}
const Ky = "number",
  Zy = "color",
  mS = "var",
  pS = "var(",
  hp = "${}",
  yS =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function gl(i) {
  const l = i.toString(),
    u = [],
    o = { color: [], number: [], var: [] },
    c = [];
  let d = 0;
  const y = l
    .replace(
      yS,
      (g) => (
        Zt.test(g)
          ? (o.color.push(d), c.push(Zy), u.push(Zt.parse(g)))
          : g.startsWith(pS)
          ? (o.var.push(d), c.push(mS), u.push(g))
          : (o.number.push(d), c.push(Ky), u.push(parseFloat(g))),
        ++d,
        hp
      )
    )
    .split(hp);
  return { values: u, split: y, indexes: o, types: c };
}
function Qy(i) {
  return gl(i).values;
}
function Jy(i) {
  const { split: l, types: u } = gl(i),
    o = l.length;
  return (c) => {
    let d = "";
    for (let h = 0; h < o; h++)
      if (((d += l[h]), c[h] !== void 0)) {
        const y = u[h];
        y === Ky
          ? (d += fl(c[h]))
          : y === Zy
          ? (d += Zt.transform(c[h]))
          : (d += c[h]);
      }
    return d;
  };
}
const gS = (i) =>
  typeof i == "number" ? 0 : Zt.test(i) ? Zt.getAnimatableNone(i) : i;
function vS(i) {
  const l = Qy(i);
  return Jy(i)(l.map(gS));
}
const Qe = {
  test: dS,
  parse: Qy,
  createTransformer: Jy,
  getAnimatableNone: vS,
};
function Lr(i, l, u) {
  return (
    u < 0 && (u += 1),
    u > 1 && (u -= 1),
    u < 1 / 6
      ? i + (l - i) * 6 * u
      : u < 1 / 2
      ? l
      : u < 2 / 3
      ? i + (l - i) * (2 / 3 - u) * 6
      : i
  );
}
function SS({ hue: i, saturation: l, lightness: u, alpha: o }) {
  (i /= 360), (l /= 100), (u /= 100);
  let c = 0,
    d = 0,
    h = 0;
  if (!l) c = d = h = u;
  else {
    const y = u < 0.5 ? u * (1 + l) : u + l - u * l,
      g = 2 * u - y;
    (c = Lr(g, y, i + 1 / 3)), (d = Lr(g, y, i)), (h = Lr(g, y, i - 1 / 3));
  }
  return {
    red: Math.round(c * 255),
    green: Math.round(d * 255),
    blue: Math.round(h * 255),
    alpha: o,
  };
}
function tu(i, l) {
  return (u) => (u > 0 ? l : i);
}
const _t = (i, l, u) => i + (l - i) * u,
  Hr = (i, l, u) => {
    const o = i * i,
      c = u * (l * l - o) + o;
    return c < 0 ? 0 : Math.sqrt(c);
  },
  bS = [Ir, ya, ii],
  TS = (i) => bS.find((l) => l.test(i));
function dp(i) {
  const l = TS(i);
  if (!l) return !1;
  let u = l.parse(i);
  return l === ii && (u = SS(u)), u;
}
const mp = (i, l) => {
    const u = dp(i),
      o = dp(l);
    if (!u || !o) return tu(i, l);
    const c = { ...u };
    return (d) => (
      (c.red = Hr(u.red, o.red, d)),
      (c.green = Hr(u.green, o.green, d)),
      (c.blue = Hr(u.blue, o.blue, d)),
      (c.alpha = _t(u.alpha, o.alpha, d)),
      ya.transform(c)
    );
  },
  tc = new Set(["none", "hidden"]);
function xS(i, l) {
  return tc.has(i) ? (u) => (u <= 0 ? i : l) : (u) => (u >= 1 ? l : i);
}
function AS(i, l) {
  return (u) => _t(i, l, u);
}
function Rc(i) {
  return typeof i == "number"
    ? AS
    : typeof i == "string"
    ? Cc(i)
      ? tu
      : Zt.test(i)
      ? mp
      : DS
    : Array.isArray(i)
    ? ky
    : typeof i == "object"
    ? Zt.test(i)
      ? mp
      : ES
    : tu;
}
function ky(i, l) {
  const u = [...i],
    o = u.length,
    c = i.map((d, h) => Rc(d)(d, l[h]));
  return (d) => {
    for (let h = 0; h < o; h++) u[h] = c[h](d);
    return u;
  };
}
function ES(i, l) {
  const u = { ...i, ...l },
    o = {};
  for (const c in u)
    i[c] !== void 0 && l[c] !== void 0 && (o[c] = Rc(i[c])(i[c], l[c]));
  return (c) => {
    for (const d in o) u[d] = o[d](c);
    return u;
  };
}
function MS(i, l) {
  const u = [],
    o = { color: 0, var: 0, number: 0 };
  for (let c = 0; c < l.values.length; c++) {
    const d = l.types[c],
      h = i.indexes[d][o[d]],
      y = i.values[h] ?? 0;
    (u[c] = y), o[d]++;
  }
  return u;
}
const DS = (i, l) => {
  const u = Qe.createTransformer(l),
    o = gl(i),
    c = gl(l);
  return o.indexes.var.length === c.indexes.var.length &&
    o.indexes.color.length === c.indexes.color.length &&
    o.indexes.number.length >= c.indexes.number.length
    ? (tc.has(i) && !c.values.length) || (tc.has(l) && !o.values.length)
      ? xS(i, l)
      : bl(ky(MS(o, c), c.values), u)
    : tu(i, l);
};
function Fy(i, l, u) {
  return typeof i == "number" && typeof l == "number" && typeof u == "number"
    ? _t(i, l, u)
    : Rc(i)(i, l);
}
const wS = (i) => {
    const l = ({ timestamp: u }) => i(u);
    return {
      start: (u = !0) => Ct.update(l, u),
      stop: () => Jn(l),
      now: () => (ee.isProcessing ? ee.timestamp : oe.now()),
    };
  },
  Wy = (i, l, u = 10) => {
    let o = "";
    const c = Math.max(Math.round(l / u), 2);
    for (let d = 0; d < c; d++)
      o += Math.round(i(d / (c - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${o.substring(0, o.length - 2)})`;
  },
  eu = 2e4;
function Vc(i) {
  let l = 0;
  const u = 50;
  let o = i.next(l);
  for (; !o.done && l < eu; ) (l += u), (o = i.next(l));
  return l >= eu ? 1 / 0 : l;
}
function CS(i, l = 100, u) {
  const o = u({ ...i, keyframes: [0, l] }),
    c = Math.min(Vc(o), eu);
  return {
    type: "keyframes",
    ease: (d) => o.next(c * d).value / l,
    duration: Le(c),
  };
}
const zS = 5;
function Py(i, l, u) {
  const o = Math.max(l - zS, 0);
  return zy(u - i(o), l - o);
}
const Lt = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  qr = 0.001;
function OS({
  duration: i = Lt.duration,
  bounce: l = Lt.bounce,
  velocity: u = Lt.velocity,
  mass: o = Lt.mass,
}) {
  let c,
    d,
    h = 1 - l;
  (h = Ie(Lt.minDamping, Lt.maxDamping, h)),
    (i = Ie(Lt.minDuration, Lt.maxDuration, Le(i))),
    h < 1
      ? ((c = (p) => {
          const v = p * h,
            S = v * i,
            T = v - u,
            O = ec(p, h),
            j = Math.exp(-S);
          return qr - (T / O) * j;
        }),
        (d = (p) => {
          const S = p * h * i,
            T = S * u + u,
            O = Math.pow(h, 2) * Math.pow(p, 2) * i,
            j = Math.exp(-S),
            L = ec(Math.pow(p, 2), h);
          return ((-c(p) + qr > 0 ? -1 : 1) * ((T - O) * j)) / L;
        }))
      : ((c = (p) => {
          const v = Math.exp(-p * i),
            S = (p - u) * i + 1;
          return -qr + v * S;
        }),
        (d = (p) => {
          const v = Math.exp(-p * i),
            S = (u - p) * (i * i);
          return v * S;
        }));
  const y = 5 / i,
    g = VS(c, d, y);
  if (((i = Ze(i)), isNaN(g)))
    return { stiffness: Lt.stiffness, damping: Lt.damping, duration: i };
  {
    const p = Math.pow(g, 2) * o;
    return { stiffness: p, damping: h * 2 * Math.sqrt(o * p), duration: i };
  }
}
const RS = 12;
function VS(i, l, u) {
  let o = u;
  for (let c = 1; c < RS; c++) o = o - i(o) / l(o);
  return o;
}
function ec(i, l) {
  return i * Math.sqrt(1 - l * l);
}
const jS = ["duration", "bounce"],
  NS = ["stiffness", "damping", "mass"];
function pp(i, l) {
  return l.some((u) => i[u] !== void 0);
}
function _S(i) {
  let l = {
    velocity: Lt.velocity,
    stiffness: Lt.stiffness,
    damping: Lt.damping,
    mass: Lt.mass,
    isResolvedFromDuration: !1,
    ...i,
  };
  if (!pp(i, NS) && pp(i, jS))
    if (((l.velocity = 0), i.visualDuration)) {
      const u = i.visualDuration,
        o = (2 * Math.PI) / (u * 1.2),
        c = o * o,
        d = 2 * Ie(0.05, 1, 1 - (i.bounce || 0)) * Math.sqrt(c);
      l = { ...l, mass: Lt.mass, stiffness: c, damping: d };
    } else {
      const u = OS({ ...i, velocity: 0 });
      (l = { ...l, ...u, mass: Lt.mass }), (l.isResolvedFromDuration = !0);
    }
  return l;
}
function nu(i = Lt.visualDuration, l = Lt.bounce) {
  const u =
    typeof i != "object"
      ? { visualDuration: i, keyframes: [0, 1], bounce: l }
      : i;
  let { restSpeed: o, restDelta: c } = u;
  const d = u.keyframes[0],
    h = u.keyframes[u.keyframes.length - 1],
    y = { done: !1, value: d },
    {
      stiffness: g,
      damping: p,
      mass: v,
      duration: S,
      velocity: T,
      isResolvedFromDuration: O,
    } = _S({ ...u, velocity: -Le(u.velocity || 0) }),
    j = T || 0,
    L = p / (2 * Math.sqrt(g * v)),
    X = h - d,
    q = Le(Math.sqrt(g / v)),
    Y = Math.abs(X) < 5;
  o || (o = Y ? Lt.restSpeed.granular : Lt.restSpeed.default),
    c || (c = Y ? Lt.restDelta.granular : Lt.restDelta.default);
  let U;
  if (L < 1) {
    const k = ec(q, L);
    U = (lt) => {
      const $ = Math.exp(-L * q * lt);
      return (
        h -
        $ * (((j + L * q * X) / k) * Math.sin(k * lt) + X * Math.cos(k * lt))
      );
    };
  } else if (L === 1) U = (k) => h - Math.exp(-q * k) * (X + (j + q * X) * k);
  else {
    const k = q * Math.sqrt(L * L - 1);
    U = (lt) => {
      const $ = Math.exp(-L * q * lt),
        tt = Math.min(k * lt, 300);
      return (
        h - ($ * ((j + L * q * X) * Math.sinh(tt) + k * X * Math.cosh(tt))) / k
      );
    };
  }
  const F = {
    calculatedDuration: (O && S) || null,
    next: (k) => {
      const lt = U(k);
      if (O) y.done = k >= S;
      else {
        let $ = k === 0 ? j : 0;
        L < 1 && ($ = k === 0 ? Ze(j) : Py(U, k, lt));
        const tt = Math.abs($) <= o,
          At = Math.abs(h - lt) <= c;
        y.done = tt && At;
      }
      return (y.value = y.done ? h : lt), y;
    },
    toString: () => {
      const k = Math.min(Vc(F), eu),
        lt = Wy(($) => F.next(k * $).value, k, 30);
      return k + "ms " + lt;
    },
    toTransition: () => {},
  };
  return F;
}
nu.applyToOptions = (i) => {
  const l = CS(i, 100, nu);
  return (
    (i.ease = l.ease), (i.duration = Ze(l.duration)), (i.type = "keyframes"), i
  );
};
function nc({
  keyframes: i,
  velocity: l = 0,
  power: u = 0.8,
  timeConstant: o = 325,
  bounceDamping: c = 10,
  bounceStiffness: d = 500,
  modifyTarget: h,
  min: y,
  max: g,
  restDelta: p = 0.5,
  restSpeed: v,
}) {
  const S = i[0],
    T = { done: !1, value: S },
    O = (tt) => (y !== void 0 && tt < y) || (g !== void 0 && tt > g),
    j = (tt) =>
      y === void 0
        ? g
        : g === void 0 || Math.abs(y - tt) < Math.abs(g - tt)
        ? y
        : g;
  let L = u * l;
  const X = S + L,
    q = h === void 0 ? X : h(X);
  q !== X && (L = q - S);
  const Y = (tt) => -L * Math.exp(-tt / o),
    U = (tt) => q + Y(tt),
    F = (tt) => {
      const At = Y(tt),
        Vt = U(tt);
      (T.done = Math.abs(At) <= p), (T.value = T.done ? q : Vt);
    };
  let k, lt;
  const $ = (tt) => {
    O(T.value) &&
      ((k = tt),
      (lt = nu({
        keyframes: [T.value, j(T.value)],
        velocity: Py(U, tt, T.value),
        damping: c,
        stiffness: d,
        restDelta: p,
        restSpeed: v,
      })));
  };
  return (
    $(0),
    {
      calculatedDuration: null,
      next: (tt) => {
        let At = !1;
        return (
          !lt && k === void 0 && ((At = !0), F(tt), $(tt)),
          k !== void 0 && tt >= k ? lt.next(tt - k) : (!At && F(tt), T)
        );
      },
    }
  );
}
function BS(i, l, u) {
  const o = [],
    c = u || Sn.mix || Fy,
    d = i.length - 1;
  for (let h = 0; h < d; h++) {
    let y = c(i[h], i[h + 1]);
    if (l) {
      const g = Array.isArray(l) ? l[h] || He : l;
      y = bl(g, y);
    }
    o.push(y);
  }
  return o;
}
function US(i, l, { clamp: u = !0, ease: o, mixer: c } = {}) {
  const d = i.length;
  if ((Ec(d === l.length), d === 1)) return () => l[0];
  if (d === 2 && l[0] === l[1]) return () => l[1];
  const h = i[0] === i[1];
  i[0] > i[d - 1] && ((i = [...i].reverse()), (l = [...l].reverse()));
  const y = BS(l, o, c),
    g = y.length,
    p = (v) => {
      if (h && v < i[0]) return l[0];
      let S = 0;
      if (g > 1) for (; S < i.length - 2 && !(v < i[S + 1]); S++);
      const T = pl(i[S], i[S + 1], v);
      return y[S](T);
    };
  return u ? (v) => p(Ie(i[0], i[d - 1], v)) : p;
}
function LS(i, l) {
  const u = i[i.length - 1];
  for (let o = 1; o <= l; o++) {
    const c = pl(0, l, o);
    i.push(_t(u, 1, c));
  }
}
function HS(i) {
  const l = [0];
  return LS(l, i.length - 1), l;
}
function qS(i, l) {
  return i.map((u) => u * l);
}
function YS(i, l) {
  return i.map(() => l || Ly).splice(0, i.length - 1);
}
function hl({
  duration: i = 300,
  keyframes: l,
  times: u,
  ease: o = "easeInOut",
}) {
  const c = $1(o) ? o.map(rp) : rp(o),
    d = { done: !1, value: l[0] },
    h = qS(u && u.length === l.length ? u : HS(l), i),
    y = US(h, l, { ease: Array.isArray(c) ? c : YS(l, c) });
  return {
    calculatedDuration: i,
    next: (g) => ((d.value = y(g)), (d.done = g >= i), d),
  };
}
const GS = (i) => i !== null;
function jc(i, { repeat: l, repeatType: u = "loop" }, o, c = 1) {
  const d = i.filter(GS),
    y = c < 0 || (l && u !== "loop" && l % 2 === 1) ? 0 : d.length - 1;
  return !y || o === void 0 ? d[y] : o;
}
const XS = { decay: nc, inertia: nc, tween: hl, keyframes: hl, spring: nu };
function $y(i) {
  typeof i.type == "string" && (i.type = XS[i.type]);
}
class Nc {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((l) => {
      this.resolve = l;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(l, u) {
    return this.finished.then(l, u);
  }
}
const KS = (i) => i / 100;
class _c extends Nc {
  constructor(l) {
    super(),
      (this.state = "idle"),
      (this.startTime = null),
      (this.isStopped = !1),
      (this.currentTime = 0),
      (this.holdTime = null),
      (this.playbackSpeed = 1),
      (this.stop = () => {
        const { motionValue: u } = this.options;
        u && u.updatedAt !== oe.now() && this.tick(oe.now()),
          (this.isStopped = !0),
          this.state !== "idle" && (this.teardown(), this.options.onStop?.());
      }),
      (this.options = l),
      this.initAnimation(),
      this.play(),
      l.autoplay === !1 && this.pause();
  }
  initAnimation() {
    const { options: l } = this;
    $y(l);
    const {
      type: u = hl,
      repeat: o = 0,
      repeatDelay: c = 0,
      repeatType: d,
      velocity: h = 0,
    } = l;
    let { keyframes: y } = l;
    const g = u || hl;
    g !== hl &&
      typeof y[0] != "number" &&
      ((this.mixKeyframes = bl(KS, Fy(y[0], y[1]))), (y = [0, 100]));
    const p = g({ ...l, keyframes: y });
    d === "mirror" &&
      (this.mirroredGenerator = g({
        ...l,
        keyframes: [...y].reverse(),
        velocity: -h,
      })),
      p.calculatedDuration === null && (p.calculatedDuration = Vc(p));
    const { calculatedDuration: v } = p;
    (this.calculatedDuration = v),
      (this.resolvedDuration = v + c),
      (this.totalDuration = this.resolvedDuration * (o + 1) - c),
      (this.generator = p);
  }
  updateTime(l) {
    const u = Math.round(l - this.startTime) * this.playbackSpeed;
    this.holdTime !== null
      ? (this.currentTime = this.holdTime)
      : (this.currentTime = u);
  }
  tick(l, u = !1) {
    const {
      generator: o,
      totalDuration: c,
      mixKeyframes: d,
      mirroredGenerator: h,
      resolvedDuration: y,
      calculatedDuration: g,
    } = this;
    if (this.startTime === null) return o.next(0);
    const {
      delay: p = 0,
      keyframes: v,
      repeat: S,
      repeatType: T,
      repeatDelay: O,
      type: j,
      onUpdate: L,
      finalKeyframe: X,
    } = this.options;
    this.speed > 0
      ? (this.startTime = Math.min(this.startTime, l))
      : this.speed < 0 &&
        (this.startTime = Math.min(l - c / this.speed, this.startTime)),
      u ? (this.currentTime = l) : this.updateTime(l);
    const q = this.currentTime - p * (this.playbackSpeed >= 0 ? 1 : -1),
      Y = this.playbackSpeed >= 0 ? q < 0 : q > c;
    (this.currentTime = Math.max(q, 0)),
      this.state === "finished" &&
        this.holdTime === null &&
        (this.currentTime = c);
    let U = this.currentTime,
      F = o;
    if (S) {
      const tt = Math.min(this.currentTime, c) / y;
      let At = Math.floor(tt),
        Vt = tt % 1;
      !Vt && tt >= 1 && (Vt = 1),
        Vt === 1 && At--,
        (At = Math.min(At, S + 1)),
        At % 2 &&
          (T === "reverse"
            ? ((Vt = 1 - Vt), O && (Vt -= O / y))
            : T === "mirror" && (F = h)),
        (U = Ie(0, 1, Vt) * y);
    }
    const k = Y ? { done: !1, value: v[0] } : F.next(U);
    d && (k.value = d(k.value));
    let { done: lt } = k;
    !Y &&
      g !== null &&
      (lt =
        this.playbackSpeed >= 0
          ? this.currentTime >= c
          : this.currentTime <= 0);
    const $ =
      this.holdTime === null &&
      (this.state === "finished" || (this.state === "running" && lt));
    return (
      $ && j !== nc && (k.value = jc(v, this.options, X, this.speed)),
      L && L(k.value),
      $ && this.finish(),
      k
    );
  }
  then(l, u) {
    return this.finished.then(l, u);
  }
  get duration() {
    return Le(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: l = 0 } = this.options || {};
    return this.duration + Le(l);
  }
  get time() {
    return Le(this.currentTime);
  }
  set time(l) {
    (l = Ze(l)),
      (this.currentTime = l),
      this.startTime === null ||
      this.holdTime !== null ||
      this.playbackSpeed === 0
        ? (this.holdTime = l)
        : this.driver &&
          (this.startTime = this.driver.now() - l / this.playbackSpeed),
      this.driver?.start(!1);
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(l) {
    this.updateTime(oe.now());
    const u = this.playbackSpeed !== l;
    (this.playbackSpeed = l), u && (this.time = Le(this.currentTime));
  }
  play() {
    if (this.isStopped) return;
    const { driver: l = wS, startTime: u } = this.options;
    this.driver || (this.driver = l((c) => this.tick(c))),
      this.options.onPlay?.();
    const o = this.driver.now();
    this.state === "finished"
      ? (this.updateFinished(), (this.startTime = o))
      : this.holdTime !== null
      ? (this.startTime = o - this.holdTime)
      : this.startTime || (this.startTime = u ?? o),
      this.state === "finished" &&
        this.speed < 0 &&
        (this.startTime += this.calculatedDuration),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start();
  }
  pause() {
    (this.state = "paused"),
      this.updateTime(oe.now()),
      (this.holdTime = this.currentTime);
  }
  complete() {
    this.state !== "running" && this.play(),
      (this.state = "finished"),
      (this.holdTime = null);
  }
  finish() {
    this.notifyFinished(),
      this.teardown(),
      (this.state = "finished"),
      this.options.onComplete?.();
  }
  cancel() {
    (this.holdTime = null),
      (this.startTime = 0),
      this.tick(0),
      this.teardown(),
      this.options.onCancel?.();
  }
  teardown() {
    (this.state = "idle"),
      this.stopDriver(),
      (this.startTime = this.holdTime = null);
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(l) {
    return (this.startTime = 0), this.tick(l, !0);
  }
  attachTimeline(l) {
    return (
      this.options.allowFlatten &&
        ((this.options.type = "keyframes"),
        (this.options.ease = "linear"),
        this.initAnimation()),
      this.driver?.stop(),
      l.observe(this)
    );
  }
}
function ZS(i) {
  for (let l = 1; l < i.length; l++) i[l] ?? (i[l] = i[l - 1]);
}
const ga = (i) => (i * 180) / Math.PI,
  ac = (i) => {
    const l = ga(Math.atan2(i[1], i[0]));
    return ic(l);
  },
  QS = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (i) => (Math.abs(i[0]) + Math.abs(i[3])) / 2,
    rotate: ac,
    rotateZ: ac,
    skewX: (i) => ga(Math.atan(i[1])),
    skewY: (i) => ga(Math.atan(i[2])),
    skew: (i) => (Math.abs(i[1]) + Math.abs(i[2])) / 2,
  },
  ic = (i) => ((i = i % 360), i < 0 && (i += 360), i),
  yp = ac,
  gp = (i) => Math.sqrt(i[0] * i[0] + i[1] * i[1]),
  vp = (i) => Math.sqrt(i[4] * i[4] + i[5] * i[5]),
  JS = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: gp,
    scaleY: vp,
    scale: (i) => (gp(i) + vp(i)) / 2,
    rotateX: (i) => ic(ga(Math.atan2(i[6], i[5]))),
    rotateY: (i) => ic(ga(Math.atan2(-i[2], i[0]))),
    rotateZ: yp,
    rotate: yp,
    skewX: (i) => ga(Math.atan(i[4])),
    skewY: (i) => ga(Math.atan(i[1])),
    skew: (i) => (Math.abs(i[1]) + Math.abs(i[4])) / 2,
  };
function lc(i) {
  return i.includes("scale") ? 1 : 0;
}
function sc(i, l) {
  if (!i || i === "none") return lc(l);
  const u = i.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let o, c;
  if (u) (o = JS), (c = u);
  else {
    const y = i.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    (o = QS), (c = y);
  }
  if (!c) return lc(l);
  const d = o[l],
    h = c[1].split(",").map(FS);
  return typeof d == "function" ? d(h) : h[d];
}
const kS = (i, l) => {
  const { transform: u = "none" } = getComputedStyle(i);
  return sc(u, l);
};
function FS(i) {
  return parseFloat(i.trim());
}
const hi = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  di = new Set(hi),
  Sp = (i) => i === fi || i === J,
  WS = new Set(["x", "y", "z"]),
  PS = hi.filter((i) => !WS.has(i));
function $S(i) {
  const l = [];
  return (
    PS.forEach((u) => {
      const o = i.getValue(u);
      o !== void 0 &&
        (l.push([u, o.get()]), o.set(u.startsWith("scale") ? 1 : 0));
    }),
    l
  );
}
const Qn = {
  width: ({ x: i }, { paddingLeft: l = "0", paddingRight: u = "0" }) =>
    i.max - i.min - parseFloat(l) - parseFloat(u),
  height: ({ y: i }, { paddingTop: l = "0", paddingBottom: u = "0" }) =>
    i.max - i.min - parseFloat(l) - parseFloat(u),
  top: (i, { top: l }) => parseFloat(l),
  left: (i, { left: l }) => parseFloat(l),
  bottom: ({ y: i }, { top: l }) => parseFloat(l) + (i.max - i.min),
  right: ({ x: i }, { left: l }) => parseFloat(l) + (i.max - i.min),
  x: (i, { transform: l }) => sc(l, "x"),
  y: (i, { transform: l }) => sc(l, "y"),
};
Qn.translateX = Qn.x;
Qn.translateY = Qn.y;
const va = new Set();
let uc = !1,
  oc = !1,
  rc = !1;
function Iy() {
  if (oc) {
    const i = Array.from(va).filter((o) => o.needsMeasurement),
      l = new Set(i.map((o) => o.element)),
      u = new Map();
    l.forEach((o) => {
      const c = $S(o);
      c.length && (u.set(o, c), o.render());
    }),
      i.forEach((o) => o.measureInitialState()),
      l.forEach((o) => {
        o.render();
        const c = u.get(o);
        c &&
          c.forEach(([d, h]) => {
            o.getValue(d)?.set(h);
          });
      }),
      i.forEach((o) => o.measureEndState()),
      i.forEach((o) => {
        o.suspendedScrollY !== void 0 && window.scrollTo(0, o.suspendedScrollY);
      });
  }
  (oc = !1), (uc = !1), va.forEach((i) => i.complete(rc)), va.clear();
}
function t0() {
  va.forEach((i) => {
    i.readKeyframes(), i.needsMeasurement && (oc = !0);
  });
}
function IS() {
  (rc = !0), t0(), Iy(), (rc = !1);
}
class Bc {
  constructor(l, u, o, c, d, h = !1) {
    (this.state = "pending"),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.unresolvedKeyframes = [...l]),
      (this.onComplete = u),
      (this.name = o),
      (this.motionValue = c),
      (this.element = d),
      (this.isAsync = h);
  }
  scheduleResolve() {
    (this.state = "scheduled"),
      this.isAsync
        ? (va.add(this),
          uc || ((uc = !0), Ct.read(t0), Ct.resolveKeyframes(Iy)))
        : (this.readKeyframes(), this.complete());
  }
  readKeyframes() {
    const {
      unresolvedKeyframes: l,
      name: u,
      element: o,
      motionValue: c,
    } = this;
    if (l[0] === null) {
      const d = c?.get(),
        h = l[l.length - 1];
      if (d !== void 0) l[0] = d;
      else if (o && u) {
        const y = o.readValue(u, h);
        y != null && (l[0] = y);
      }
      l[0] === void 0 && (l[0] = h), c && d === void 0 && c.set(l[0]);
    }
    ZS(l);
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete(l = !1) {
    (this.state = "complete"),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, l),
      va.delete(this);
  }
  cancel() {
    this.state === "scheduled" && (va.delete(this), (this.state = "pending"));
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const tb = (i) => i.startsWith("--");
function eb(i, l, u) {
  tb(l) ? i.style.setProperty(l, u) : (i.style[l] = u);
}
const nb = {};
function e0(i, l) {
  const u = Cy(i);
  return () => nb[l] ?? u();
}
const ab = e0(() => window.ScrollTimeline !== void 0, "scrollTimeline"),
  n0 = e0(() => {
    try {
      document
        .createElement("div")
        .animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  cl = ([i, l, u, o]) => `cubic-bezier(${i}, ${l}, ${u}, ${o})`,
  bp = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: cl([0, 0.65, 0.55, 1]),
    circOut: cl([0.55, 0, 1, 0.45]),
    backIn: cl([0.31, 0.01, 0.66, -0.59]),
    backOut: cl([0.33, 1.53, 0.69, 0.99]),
  };
function a0(i, l) {
  if (i)
    return typeof i == "function"
      ? n0()
        ? Wy(i, l)
        : "ease-out"
      : Hy(i)
      ? cl(i)
      : Array.isArray(i)
      ? i.map((u) => a0(u, l) || bp.easeOut)
      : bp[i];
}
function ib(
  i,
  l,
  u,
  {
    delay: o = 0,
    duration: c = 300,
    repeat: d = 0,
    repeatType: h = "loop",
    ease: y = "easeOut",
    times: g,
  } = {},
  p = void 0
) {
  const v = { [l]: u };
  g && (v.offset = g);
  const S = a0(y, c);
  Array.isArray(S) && (v.easing = S);
  const T = {
    delay: o,
    duration: c,
    easing: Array.isArray(S) ? "linear" : S,
    fill: "both",
    iterations: d + 1,
    direction: h === "reverse" ? "alternate" : "normal",
  };
  return p && (T.pseudoElement = p), i.animate(v, T);
}
function i0(i) {
  return typeof i == "function" && "applyToOptions" in i;
}
function lb({ type: i, ...l }) {
  return i0(i) && n0()
    ? i.applyToOptions(l)
    : (l.duration ?? (l.duration = 300), l.ease ?? (l.ease = "easeOut"), l);
}
class l0 extends Nc {
  constructor(l) {
    if (
      (super(),
      (this.finishedTime = null),
      (this.isStopped = !1),
      (this.manualStartTime = null),
      !l)
    )
      return;
    const {
      element: u,
      name: o,
      keyframes: c,
      pseudoElement: d,
      allowFlatten: h = !1,
      finalKeyframe: y,
      onComplete: g,
    } = l;
    (this.isPseudoElement = !!d),
      (this.allowFlatten = h),
      (this.options = l),
      Ec(typeof l.type != "string");
    const p = lb(l);
    (this.animation = ib(u, o, c, p, d)),
      p.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !d)) {
          const v = jc(c, this.options, y, this.speed);
          this.updateMotionValue && this.updateMotionValue(v),
            eb(u, o, v),
            this.animation.cancel();
        }
        g?.(), this.notifyFinished();
      });
  }
  play() {
    this.isStopped ||
      ((this.manualStartTime = null),
      this.animation.play(),
      this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {}
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: l } = this;
    l === "idle" ||
      l === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
      this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    const l = this.options?.element;
    !this.isPseudoElement && l?.isConnected && this.animation.commitStyles?.();
  }
  get duration() {
    const l = this.animation.effect?.getComputedTiming?.().duration || 0;
    return Le(Number(l));
  }
  get iterationDuration() {
    const { delay: l = 0 } = this.options || {};
    return this.duration + Le(l);
  }
  get time() {
    return Le(Number(this.animation.currentTime) || 0);
  }
  set time(l) {
    (this.manualStartTime = null),
      (this.finishedTime = null),
      (this.animation.currentTime = Ze(l));
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(l) {
    l < 0 && (this.finishedTime = null), (this.animation.playbackRate = l);
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(l) {
    this.manualStartTime = this.animation.startTime = l;
  }
  attachTimeline({ timeline: l, observe: u }) {
    return (
      this.allowFlatten &&
        this.animation.effect?.updateTiming({ easing: "linear" }),
      (this.animation.onfinish = null),
      l && ab() ? ((this.animation.timeline = l), He) : u(this)
    );
  }
}
const s0 = { anticipate: _y, backInOut: Ny, circInOut: Uy };
function sb(i) {
  return i in s0;
}
function ub(i) {
  typeof i.ease == "string" && sb(i.ease) && (i.ease = s0[i.ease]);
}
const Yr = 10;
class ob extends l0 {
  constructor(l) {
    ub(l),
      $y(l),
      super(l),
      l.startTime !== void 0 && (this.startTime = l.startTime),
      (this.options = l);
  }
  updateMotionValue(l) {
    const {
      motionValue: u,
      onUpdate: o,
      onComplete: c,
      element: d,
      ...h
    } = this.options;
    if (!u) return;
    if (l !== void 0) {
      u.set(l);
      return;
    }
    const y = new _c({ ...h, autoplay: !1 }),
      g = Math.max(Yr, oe.now() - this.startTime),
      p = Ie(0, Yr, g - Yr);
    u.setWithVelocity(y.sample(Math.max(0, g - p)).value, y.sample(g).value, p),
      y.stop();
  }
}
const Tp = (i, l) =>
  l === "zIndex"
    ? !1
    : !!(
        typeof i == "number" ||
        Array.isArray(i) ||
        (typeof i == "string" &&
          (Qe.test(i) || i === "0") &&
          !i.startsWith("url("))
      );
function rb(i) {
  const l = i[0];
  if (i.length === 1) return !0;
  for (let u = 0; u < i.length; u++) if (i[u] !== l) return !0;
}
function cb(i, l, u, o) {
  const c = i[0];
  if (c === null) return !1;
  if (l === "display" || l === "visibility") return !0;
  const d = i[i.length - 1],
    h = Tp(c, l),
    y = Tp(d, l);
  return !h || !y ? !1 : rb(i) || ((u === "spring" || i0(u)) && o);
}
function cc(i) {
  (i.duration = 0), (i.type = "keyframes");
}
const fb = new Set(["opacity", "clipPath", "filter", "transform"]),
  hb = Cy(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function db(i) {
  const {
    motionValue: l,
    name: u,
    repeatDelay: o,
    repeatType: c,
    damping: d,
    type: h,
  } = i;
  if (!(l?.owner?.current instanceof HTMLElement)) return !1;
  const { onUpdate: g, transformTemplate: p } = l.owner.getProps();
  return (
    hb() &&
    u &&
    fb.has(u) &&
    (u !== "transform" || !p) &&
    !g &&
    !o &&
    c !== "mirror" &&
    d !== 0 &&
    h !== "inertia"
  );
}
const mb = 40;
class pb extends Nc {
  constructor({
    autoplay: l = !0,
    delay: u = 0,
    type: o = "keyframes",
    repeat: c = 0,
    repeatDelay: d = 0,
    repeatType: h = "loop",
    keyframes: y,
    name: g,
    motionValue: p,
    element: v,
    ...S
  }) {
    super(),
      (this.stop = () => {
        this._animation && (this._animation.stop(), this.stopTimeline?.()),
          this.keyframeResolver?.cancel();
      }),
      (this.createdAt = oe.now());
    const T = {
        autoplay: l,
        delay: u,
        type: o,
        repeat: c,
        repeatDelay: d,
        repeatType: h,
        name: g,
        motionValue: p,
        element: v,
        ...S,
      },
      O = v?.KeyframeResolver || Bc;
    (this.keyframeResolver = new O(
      y,
      (j, L, X) => this.onKeyframesResolved(j, L, T, !X),
      g,
      p,
      v
    )),
      this.keyframeResolver?.scheduleResolve();
  }
  onKeyframesResolved(l, u, o, c) {
    this.keyframeResolver = void 0;
    const {
      name: d,
      type: h,
      velocity: y,
      delay: g,
      isHandoff: p,
      onUpdate: v,
    } = o;
    (this.resolvedAt = oe.now()),
      cb(l, d, h, y) ||
        ((Sn.instantAnimations || !g) && v?.(jc(l, o, u)),
        (l[0] = l[l.length - 1]),
        cc(o),
        (o.repeat = 0));
    const T = {
        startTime: c
          ? this.resolvedAt
            ? this.resolvedAt - this.createdAt > mb
              ? this.resolvedAt
              : this.createdAt
            : this.createdAt
          : void 0,
        finalKeyframe: u,
        ...o,
        keyframes: l,
      },
      O = !p && db(T),
      j = T.motionValue?.owner?.current,
      L = O ? new ob({ ...T, element: j }) : new _c(T);
    L.finished
      .then(() => {
        this.notifyFinished();
      })
      .catch(He),
      this.pendingTimeline &&
        ((this.stopTimeline = L.attachTimeline(this.pendingTimeline)),
        (this.pendingTimeline = void 0)),
      (this._animation = L);
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(l, u) {
    return this.finished.finally(l).then(() => {});
  }
  get animation() {
    return (
      this._animation || (this.keyframeResolver?.resume(), IS()),
      this._animation
    );
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(l) {
    this.animation.time = l;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(l) {
    this.animation.speed = l;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(l) {
    return (
      this._animation
        ? (this.stopTimeline = this.animation.attachTimeline(l))
        : (this.pendingTimeline = l),
      () => this.stop()
    );
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    this._animation && this.animation.cancel(), this.keyframeResolver?.cancel();
  }
}
function u0(i, l, u, o = 0, c = 1) {
  const d = Array.from(i)
      .sort((p, v) => p.sortNodePosition(v))
      .indexOf(l),
    h = i.size,
    y = (h - 1) * o;
  return typeof u == "function" ? u(d, h) : c === 1 ? d * o : y - d * o;
}
const yb = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function gb(i) {
  const l = yb.exec(i);
  if (!l) return [,];
  const [, u, o, c] = l;
  return [`--${u ?? o}`, c];
}
function o0(i, l, u = 1) {
  const [o, c] = gb(i);
  if (!o) return;
  const d = window.getComputedStyle(l).getPropertyValue(o);
  if (d) {
    const h = d.trim();
    return My(h) ? parseFloat(h) : h;
  }
  return Cc(c) ? o0(c, l, u + 1) : c;
}
const vb = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  Sb = (i) => ({
    type: "spring",
    stiffness: 550,
    damping: i === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  bb = { type: "keyframes", duration: 0.8 },
  Tb = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  xb = (i, { keyframes: l }) =>
    l.length > 2
      ? bb
      : di.has(i)
      ? i.startsWith("scale")
        ? Sb(l[1])
        : vb
      : Tb,
  Ab = (i) => i !== null;
function Eb(i, { repeat: l, repeatType: u = "loop" }, o) {
  const c = i.filter(Ab),
    d = l && u !== "loop" && l % 2 === 1 ? 0 : c.length - 1;
  return c[d];
}
function r0(i, l) {
  if (i?.inherit && l) {
    const { inherit: u, ...o } = i;
    return { ...l, ...o };
  }
  return i;
}
function Uc(i, l) {
  const u = i?.[l] ?? i?.default ?? i;
  return u !== i ? r0(u, i) : u;
}
function Mb({
  when: i,
  delay: l,
  delayChildren: u,
  staggerChildren: o,
  staggerDirection: c,
  repeat: d,
  repeatType: h,
  repeatDelay: y,
  from: g,
  elapsed: p,
  ...v
}) {
  return !!Object.keys(v).length;
}
const Lc =
  (i, l, u, o = {}, c, d) =>
  (h) => {
    const y = Uc(o, i) || {},
      g = y.delay || o.delay || 0;
    let { elapsed: p = 0 } = o;
    p = p - Ze(g);
    const v = {
      keyframes: Array.isArray(u) ? u : [null, u],
      ease: "easeOut",
      velocity: l.getVelocity(),
      ...y,
      delay: -p,
      onUpdate: (T) => {
        l.set(T), y.onUpdate && y.onUpdate(T);
      },
      onComplete: () => {
        h(), y.onComplete && y.onComplete();
      },
      name: i,
      motionValue: l,
      element: d ? void 0 : c,
    };
    Mb(y) || Object.assign(v, xb(i, v)),
      v.duration && (v.duration = Ze(v.duration)),
      v.repeatDelay && (v.repeatDelay = Ze(v.repeatDelay)),
      v.from !== void 0 && (v.keyframes[0] = v.from);
    let S = !1;
    if (
      ((v.type === !1 || (v.duration === 0 && !v.repeatDelay)) &&
        (cc(v), v.delay === 0 && (S = !0)),
      (Sn.instantAnimations || Sn.skipAnimations || c?.shouldSkipAnimations) &&
        ((S = !0), cc(v), (v.delay = 0)),
      (v.allowFlatten = !y.type && !y.ease),
      S && !d && l.get() !== void 0)
    ) {
      const T = Eb(v.keyframes, y);
      if (T !== void 0) {
        Ct.update(() => {
          v.onUpdate(T), v.onComplete();
        });
        return;
      }
    }
    return y.isSync ? new _c(v) : new pb(v);
  };
function xp(i) {
  const l = [{}, {}];
  return (
    i?.values.forEach((u, o) => {
      (l[0][o] = u.get()), (l[1][o] = u.getVelocity());
    }),
    l
  );
}
function Hc(i, l, u, o) {
  if (typeof l == "function") {
    const [c, d] = xp(o);
    l = l(u !== void 0 ? u : i.custom, c, d);
  }
  if (
    (typeof l == "string" && (l = i.variants && i.variants[l]),
    typeof l == "function")
  ) {
    const [c, d] = xp(o);
    l = l(u !== void 0 ? u : i.custom, c, d);
  }
  return l;
}
function ri(i, l, u) {
  const o = i.getProps();
  return Hc(o, l, u !== void 0 ? u : o.custom, i);
}
const c0 = new Set([
    "width",
    "height",
    "top",
    "left",
    "right",
    "bottom",
    ...hi,
  ]),
  Ap = 30,
  Db = (i) => !isNaN(parseFloat(i));
class wb {
  constructor(l, u = {}) {
    (this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (o) => {
        const c = oe.now();
        if (
          (this.updatedAt !== c && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(o),
          this.current !== this.prev &&
            (this.events.change?.notify(this.current), this.dependents))
        )
          for (const d of this.dependents) d.dirty();
      }),
      (this.hasAnimated = !1),
      this.setCurrent(l),
      (this.owner = u.owner);
  }
  setCurrent(l) {
    (this.current = l),
      (this.updatedAt = oe.now()),
      this.canTrackVelocity === null &&
        l !== void 0 &&
        (this.canTrackVelocity = Db(this.current));
  }
  setPrevFrameValue(l = this.current) {
    (this.prevFrameValue = l), (this.prevUpdatedAt = this.updatedAt);
  }
  onChange(l) {
    return this.on("change", l);
  }
  on(l, u) {
    this.events[l] || (this.events[l] = new Mc());
    const o = this.events[l].add(u);
    return l === "change"
      ? () => {
          o(),
            Ct.read(() => {
              this.events.change.getSize() || this.stop();
            });
        }
      : o;
  }
  clearListeners() {
    for (const l in this.events) this.events[l].clear();
  }
  attach(l, u) {
    (this.passiveEffect = l), (this.stopPassiveEffect = u);
  }
  set(l) {
    this.passiveEffect
      ? this.passiveEffect(l, this.updateAndNotify)
      : this.updateAndNotify(l);
  }
  setWithVelocity(l, u, o) {
    this.set(u),
      (this.prev = void 0),
      (this.prevFrameValue = l),
      (this.prevUpdatedAt = this.updatedAt - o);
  }
  jump(l, u = !0) {
    this.updateAndNotify(l),
      (this.prev = l),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      u && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(l) {
    this.dependents || (this.dependents = new Set()), this.dependents.add(l);
  }
  removeDependent(l) {
    this.dependents && this.dependents.delete(l);
  }
  get() {
    return this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const l = oe.now();
    if (
      !this.canTrackVelocity ||
      this.prevFrameValue === void 0 ||
      l - this.updatedAt > Ap
    )
      return 0;
    const u = Math.min(this.updatedAt - this.prevUpdatedAt, Ap);
    return zy(parseFloat(this.current) - parseFloat(this.prevFrameValue), u);
  }
  start(l) {
    return (
      this.stop(),
      new Promise((u) => {
        (this.hasAnimated = !0),
          (this.animation = l(u)),
          this.events.animationStart && this.events.animationStart.notify();
      }).then(() => {
        this.events.animationComplete && this.events.animationComplete.notify(),
          this.clearAnimation();
      })
    );
  }
  stop() {
    this.animation &&
      (this.animation.stop(),
      this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation();
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    this.dependents?.clear(),
      this.events.destroy?.notify(),
      this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect();
  }
}
function ci(i, l) {
  return new wb(i, l);
}
const fc = (i) => Array.isArray(i);
function Cb(i, l, u) {
  i.hasValue(l) ? i.getValue(l).set(u) : i.addValue(l, ci(u));
}
function zb(i) {
  return fc(i) ? i[i.length - 1] || 0 : i;
}
function Ob(i, l) {
  const u = ri(i, l);
  let { transitionEnd: o = {}, transition: c = {}, ...d } = u || {};
  d = { ...d, ...o };
  for (const h in d) {
    const y = zb(d[h]);
    Cb(i, h, y);
  }
}
const le = (i) => !!(i && i.getVelocity);
function Rb(i) {
  return !!(le(i) && i.add);
}
function hc(i, l) {
  const u = i.getValue("willChange");
  if (Rb(u)) return u.add(l);
  if (!u && Sn.WillChange) {
    const o = new Sn.WillChange("auto");
    i.addValue("willChange", o), o.add(l);
  }
}
function qc(i) {
  return i.replace(/([A-Z])/g, (l) => `-${l.toLowerCase()}`);
}
const Vb = "framerAppearId",
  f0 = "data-" + qc(Vb);
function h0(i) {
  return i.props[f0];
}
function jb({ protectedKeys: i, needsAnimating: l }, u) {
  const o = i.hasOwnProperty(u) && l[u] !== !0;
  return (l[u] = !1), o;
}
function d0(i, l, { delay: u = 0, transitionOverride: o, type: c } = {}) {
  let { transition: d, transitionEnd: h, ...y } = l;
  const g = i.getDefaultTransition();
  d = d ? r0(d, g) : g;
  const p = d?.reduceMotion;
  o && (d = o);
  const v = [],
    S = c && i.animationState && i.animationState.getState()[c];
  for (const T in y) {
    const O = i.getValue(T, i.latestValues[T] ?? null),
      j = y[T];
    if (j === void 0 || (S && jb(S, T))) continue;
    const L = { delay: u, ...Uc(d || {}, T) },
      X = O.get();
    if (
      X !== void 0 &&
      !O.isAnimating &&
      !Array.isArray(j) &&
      j === X &&
      !L.velocity
    )
      continue;
    let q = !1;
    if (window.MotionHandoffAnimation) {
      const F = h0(i);
      if (F) {
        const k = window.MotionHandoffAnimation(F, T, Ct);
        k !== null && ((L.startTime = k), (q = !0));
      }
    }
    hc(i, T);
    const Y = p ?? i.shouldReduceMotion;
    O.start(Lc(T, O, j, Y && c0.has(T) ? { type: !1 } : L, i, q));
    const U = O.animation;
    U && v.push(U);
  }
  if (h) {
    const T = () =>
      Ct.update(() => {
        h && Ob(i, h);
      });
    v.length ? Promise.all(v).then(T) : T();
  }
  return v;
}
function dc(i, l, u = {}) {
  const o = ri(i, l, u.type === "exit" ? i.presenceContext?.custom : void 0);
  let { transition: c = i.getDefaultTransition() || {} } = o || {};
  u.transitionOverride && (c = u.transitionOverride);
  const d = o ? () => Promise.all(d0(i, o, u)) : () => Promise.resolve(),
    h =
      i.variantChildren && i.variantChildren.size
        ? (g = 0) => {
            const {
              delayChildren: p = 0,
              staggerChildren: v,
              staggerDirection: S,
            } = c;
            return Nb(i, l, g, p, v, S, u);
          }
        : () => Promise.resolve(),
    { when: y } = c;
  if (y) {
    const [g, p] = y === "beforeChildren" ? [d, h] : [h, d];
    return g().then(() => p());
  } else return Promise.all([d(), h(u.delay)]);
}
function Nb(i, l, u = 0, o = 0, c = 0, d = 1, h) {
  const y = [];
  for (const g of i.variantChildren)
    g.notify("AnimationStart", l),
      y.push(
        dc(g, l, {
          ...h,
          delay:
            u +
            (typeof o == "function" ? 0 : o) +
            u0(i.variantChildren, g, o, c, d),
        }).then(() => g.notify("AnimationComplete", l))
      );
  return Promise.all(y);
}
function _b(i, l, u = {}) {
  i.notify("AnimationStart", l);
  let o;
  if (Array.isArray(l)) {
    const c = l.map((d) => dc(i, d, u));
    o = Promise.all(c);
  } else if (typeof l == "string") o = dc(i, l, u);
  else {
    const c = typeof l == "function" ? ri(i, l, u.custom) : l;
    o = Promise.all(d0(i, c, u));
  }
  return o.then(() => {
    i.notify("AnimationComplete", l);
  });
}
const Bb = { test: (i) => i === "auto", parse: (i) => i },
  m0 = (i) => (l) => l.test(i),
  p0 = [fi, J, $e, Zn, fS, cS, Bb],
  Ep = (i) => p0.find(m0(i));
function Ub(i) {
  return typeof i == "number"
    ? i === 0
    : i !== null
    ? i === "none" || i === "0" || wy(i)
    : !0;
}
const Lb = new Set(["brightness", "contrast", "saturate", "opacity"]);
function Hb(i) {
  const [l, u] = i.slice(0, -1).split("(");
  if (l === "drop-shadow") return i;
  const [o] = u.match(zc) || [];
  if (!o) return i;
  const c = u.replace(o, "");
  let d = Lb.has(l) ? 1 : 0;
  return o !== u && (d *= 100), l + "(" + d + c + ")";
}
const qb = /\b([a-z-]*)\(.*?\)/gu,
  mc = {
    ...Qe,
    getAnimatableNone: (i) => {
      const l = i.match(qb);
      return l ? l.map(Hb).join(" ") : i;
    },
  },
  pc = {
    ...Qe,
    getAnimatableNone: (i) => {
      const l = Qe.parse(i);
      return Qe.createTransformer(i)(
        l.map((o) =>
          typeof o == "number"
            ? 0
            : typeof o == "object"
            ? { ...o, alpha: 1 }
            : o
        )
      );
    },
  },
  Mp = { ...fi, transform: Math.round },
  Yb = {
    rotate: Zn,
    rotateX: Zn,
    rotateY: Zn,
    rotateZ: Zn,
    scale: Xs,
    scaleX: Xs,
    scaleY: Xs,
    scaleZ: Xs,
    skew: Zn,
    skewX: Zn,
    skewY: Zn,
    distance: J,
    translateX: J,
    translateY: J,
    translateZ: J,
    x: J,
    y: J,
    z: J,
    perspective: J,
    transformPerspective: J,
    opacity: yl,
    originX: fp,
    originY: fp,
    originZ: J,
  },
  Yc = {
    borderWidth: J,
    borderTopWidth: J,
    borderRightWidth: J,
    borderBottomWidth: J,
    borderLeftWidth: J,
    borderRadius: J,
    borderTopLeftRadius: J,
    borderTopRightRadius: J,
    borderBottomRightRadius: J,
    borderBottomLeftRadius: J,
    width: J,
    maxWidth: J,
    height: J,
    maxHeight: J,
    top: J,
    right: J,
    bottom: J,
    left: J,
    inset: J,
    insetBlock: J,
    insetBlockStart: J,
    insetBlockEnd: J,
    insetInline: J,
    insetInlineStart: J,
    insetInlineEnd: J,
    padding: J,
    paddingTop: J,
    paddingRight: J,
    paddingBottom: J,
    paddingLeft: J,
    paddingBlock: J,
    paddingBlockStart: J,
    paddingBlockEnd: J,
    paddingInline: J,
    paddingInlineStart: J,
    paddingInlineEnd: J,
    margin: J,
    marginTop: J,
    marginRight: J,
    marginBottom: J,
    marginLeft: J,
    marginBlock: J,
    marginBlockStart: J,
    marginBlockEnd: J,
    marginInline: J,
    marginInlineStart: J,
    marginInlineEnd: J,
    fontSize: J,
    backgroundPositionX: J,
    backgroundPositionY: J,
    ...Yb,
    zIndex: Mp,
    fillOpacity: yl,
    strokeOpacity: yl,
    numOctaves: Mp,
  },
  Gb = {
    ...Yc,
    color: Zt,
    backgroundColor: Zt,
    outlineColor: Zt,
    fill: Zt,
    stroke: Zt,
    borderColor: Zt,
    borderTopColor: Zt,
    borderRightColor: Zt,
    borderBottomColor: Zt,
    borderLeftColor: Zt,
    filter: mc,
    WebkitFilter: mc,
    mask: pc,
    WebkitMask: pc,
  },
  y0 = (i) => Gb[i],
  Xb = new Set([mc, pc]);
function g0(i, l) {
  let u = y0(i);
  return (
    Xb.has(u) || (u = Qe), u.getAnimatableNone ? u.getAnimatableNone(l) : void 0
  );
}
const Kb = new Set(["auto", "none", "0"]);
function Zb(i, l, u) {
  let o = 0,
    c;
  for (; o < i.length && !c; ) {
    const d = i[o];
    typeof d == "string" && !Kb.has(d) && gl(d).values.length && (c = i[o]),
      o++;
  }
  if (c && u) for (const d of l) i[d] = g0(u, c);
}
class Qb extends Bc {
  constructor(l, u, o, c, d) {
    super(l, u, o, c, d, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: l, element: u, name: o } = this;
    if (!u || !u.current) return;
    super.readKeyframes();
    for (let v = 0; v < l.length; v++) {
      let S = l[v];
      if (typeof S == "string" && ((S = S.trim()), Cc(S))) {
        const T = o0(S, u.current);
        T !== void 0 && (l[v] = T),
          v === l.length - 1 && (this.finalKeyframe = S);
      }
    }
    if ((this.resolveNoneKeyframes(), !c0.has(o) || l.length !== 2)) return;
    const [c, d] = l,
      h = Ep(c),
      y = Ep(d),
      g = cp(c),
      p = cp(d);
    if (g !== p && Qn[o]) {
      this.needsMeasurement = !0;
      return;
    }
    if (h !== y)
      if (Sp(h) && Sp(y))
        for (let v = 0; v < l.length; v++) {
          const S = l[v];
          typeof S == "string" && (l[v] = parseFloat(S));
        }
      else Qn[o] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: l, name: u } = this,
      o = [];
    for (let c = 0; c < l.length; c++) (l[c] === null || Ub(l[c])) && o.push(c);
    o.length && Zb(l, o, u);
  }
  measureInitialState() {
    const { element: l, unresolvedKeyframes: u, name: o } = this;
    if (!l || !l.current) return;
    o === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = Qn[o](
        l.measureViewportBox(),
        window.getComputedStyle(l.current)
      )),
      (u[0] = this.measuredOrigin);
    const c = u[u.length - 1];
    c !== void 0 && l.getValue(o, c).jump(c, !1);
  }
  measureEndState() {
    const { element: l, name: u, unresolvedKeyframes: o } = this;
    if (!l || !l.current) return;
    const c = l.getValue(u);
    c && c.jump(this.measuredOrigin, !1);
    const d = o.length - 1,
      h = o[d];
    (o[d] = Qn[u](l.measureViewportBox(), window.getComputedStyle(l.current))),
      h !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = h),
      this.removedTransforms?.length &&
        this.removedTransforms.forEach(([y, g]) => {
          l.getValue(y).set(g);
        }),
      this.resolveNoneKeyframes();
  }
}
const Jb = new Set(["opacity", "clipPath", "filter", "transform"]);
function v0(i, l, u) {
  if (i == null) return [];
  if (i instanceof EventTarget) return [i];
  if (typeof i == "string") {
    let o = document;
    const c = u?.[i] ?? o.querySelectorAll(i);
    return c ? Array.from(c) : [];
  }
  return Array.from(i).filter((o) => o != null);
}
const S0 = (i, l) => (l && typeof i == "number" ? l.transform(i) : i);
function kb(i) {
  return Dy(i) && "offsetHeight" in i;
}
const { schedule: Gc } = qy(queueMicrotask, !1),
  Ke = { x: !1, y: !1 };
function b0() {
  return Ke.x || Ke.y;
}
function Fb(i) {
  return i === "x" || i === "y"
    ? Ke[i]
      ? null
      : ((Ke[i] = !0),
        () => {
          Ke[i] = !1;
        })
    : Ke.x || Ke.y
    ? null
    : ((Ke.x = Ke.y = !0),
      () => {
        Ke.x = Ke.y = !1;
      });
}
function T0(i, l) {
  const u = v0(i),
    o = new AbortController(),
    c = { passive: !0, ...l, signal: o.signal };
  return [u, c, () => o.abort()];
}
function Wb(i) {
  return !(i.pointerType === "touch" || b0());
}
function Pb(i, l, u = {}) {
  const [o, c, d] = T0(i, u);
  return (
    o.forEach((h) => {
      let y = !1,
        g = !1,
        p;
      const v = () => {
          h.removeEventListener("pointerleave", j);
        },
        S = (X) => {
          p && (p(X), (p = void 0)), v();
        },
        T = (X) => {
          (y = !1),
            window.removeEventListener("pointerup", T),
            window.removeEventListener("pointercancel", T),
            g && ((g = !1), S(X));
        },
        O = () => {
          (y = !0),
            window.addEventListener("pointerup", T, c),
            window.addEventListener("pointercancel", T, c);
        },
        j = (X) => {
          if (X.pointerType !== "touch") {
            if (y) {
              g = !0;
              return;
            }
            S(X);
          }
        },
        L = (X) => {
          if (!Wb(X)) return;
          g = !1;
          const q = l(h, X);
          typeof q == "function" &&
            ((p = q), h.addEventListener("pointerleave", j, c));
        };
      h.addEventListener("pointerenter", L, c),
        h.addEventListener("pointerdown", O, c);
    }),
    d
  );
}
const x0 = (i, l) => (l ? (i === l ? !0 : x0(i, l.parentElement)) : !1),
  Xc = (i) =>
    i.pointerType === "mouse"
      ? typeof i.button != "number" || i.button <= 0
      : i.isPrimary !== !1,
  $b = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function Ib(i) {
  return $b.has(i.tagName) || i.isContentEditable === !0;
}
const tT = new Set(["INPUT", "SELECT", "TEXTAREA"]);
function eT(i) {
  return tT.has(i.tagName) || i.isContentEditable === !0;
}
const Js = new WeakSet();
function Dp(i) {
  return (l) => {
    l.key === "Enter" && i(l);
  };
}
function Gr(i, l) {
  i.dispatchEvent(
    new PointerEvent("pointer" + l, { isPrimary: !0, bubbles: !0 })
  );
}
const nT = (i, l) => {
  const u = i.currentTarget;
  if (!u) return;
  const o = Dp(() => {
    if (Js.has(u)) return;
    Gr(u, "down");
    const c = Dp(() => {
        Gr(u, "up");
      }),
      d = () => Gr(u, "cancel");
    u.addEventListener("keyup", c, l), u.addEventListener("blur", d, l);
  });
  u.addEventListener("keydown", o, l),
    u.addEventListener("blur", () => u.removeEventListener("keydown", o), l);
};
function wp(i) {
  return Xc(i) && !b0();
}
const Cp = new WeakSet();
function aT(i, l, u = {}) {
  const [o, c, d] = T0(i, u),
    h = (y) => {
      const g = y.currentTarget;
      if (!wp(y) || Cp.has(y)) return;
      Js.add(g), u.stopPropagation && Cp.add(y);
      const p = l(g, y),
        v = (O, j) => {
          window.removeEventListener("pointerup", S),
            window.removeEventListener("pointercancel", T),
            Js.has(g) && Js.delete(g),
            wp(O) && typeof p == "function" && p(O, { success: j });
        },
        S = (O) => {
          v(
            O,
            g === window ||
              g === document ||
              u.useGlobalTarget ||
              x0(g, O.target)
          );
        },
        T = (O) => {
          v(O, !1);
        };
      window.addEventListener("pointerup", S, c),
        window.addEventListener("pointercancel", T, c);
    };
  return (
    o.forEach((y) => {
      (u.useGlobalTarget ? window : y).addEventListener("pointerdown", h, c),
        kb(y) &&
          (y.addEventListener("focus", (p) => nT(p, c)),
          !Ib(y) && !y.hasAttribute("tabindex") && (y.tabIndex = 0));
    }),
    d
  );
}
function Kc(i) {
  return Dy(i) && "ownerSVGElement" in i;
}
const ks = new WeakMap();
let Fs;
const A0 = (i, l, u) => (o, c) =>
    c && c[0]
      ? c[0][i + "Size"]
      : Kc(o) && "getBBox" in o
      ? o.getBBox()[l]
      : o[u],
  iT = A0("inline", "width", "offsetWidth"),
  lT = A0("block", "height", "offsetHeight");
function sT({ target: i, borderBoxSize: l }) {
  ks.get(i)?.forEach((u) => {
    u(i, {
      get width() {
        return iT(i, l);
      },
      get height() {
        return lT(i, l);
      },
    });
  });
}
function uT(i) {
  i.forEach(sT);
}
function oT() {
  typeof ResizeObserver > "u" || (Fs = new ResizeObserver(uT));
}
function rT(i, l) {
  Fs || oT();
  const u = v0(i);
  return (
    u.forEach((o) => {
      let c = ks.get(o);
      c || ((c = new Set()), ks.set(o, c)), c.add(l), Fs?.observe(o);
    }),
    () => {
      u.forEach((o) => {
        const c = ks.get(o);
        c?.delete(l), c?.size || Fs?.unobserve(o);
      });
    }
  );
}
const Ws = new Set();
let li;
function cT() {
  (li = () => {
    const i = {
      get width() {
        return window.innerWidth;
      },
      get height() {
        return window.innerHeight;
      },
    };
    Ws.forEach((l) => l(i));
  }),
    window.addEventListener("resize", li);
}
function fT(i) {
  return (
    Ws.add(i),
    li || cT(),
    () => {
      Ws.delete(i),
        !Ws.size &&
          typeof li == "function" &&
          (window.removeEventListener("resize", li), (li = void 0));
    }
  );
}
function zp(i, l) {
  return typeof i == "function" ? fT(i) : rT(i, l);
}
function hT(i) {
  return Kc(i) && i.tagName === "svg";
}
const dT = [...p0, Zt, Qe],
  mT = (i) => dT.find(m0(i)),
  Op = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  si = () => ({ x: Op(), y: Op() }),
  Rp = () => ({ min: 0, max: 0 }),
  Jt = () => ({ x: Rp(), y: Rp() }),
  pT = new WeakMap();
function ou(i) {
  return i !== null && typeof i == "object" && typeof i.start == "function";
}
function vl(i) {
  return typeof i == "string" || Array.isArray(i);
}
const Zc = [
    "animate",
    "whileInView",
    "whileFocus",
    "whileHover",
    "whileTap",
    "whileDrag",
    "exit",
  ],
  Qc = ["initial", ...Zc];
function ru(i) {
  return ou(i.animate) || Qc.some((l) => vl(i[l]));
}
function E0(i) {
  return !!(ru(i) || i.variants);
}
function yT(i, l, u) {
  for (const o in l) {
    const c = l[o],
      d = u[o];
    if (le(c)) i.addValue(o, c);
    else if (le(d)) i.addValue(o, ci(c, { owner: i }));
    else if (d !== c)
      if (i.hasValue(o)) {
        const h = i.getValue(o);
        h.liveStyle === !0 ? h.jump(c) : h.hasAnimated || h.set(c);
      } else {
        const h = i.getStaticValue(o);
        i.addValue(o, ci(h !== void 0 ? h : c, { owner: i }));
      }
  }
  for (const o in u) l[o] === void 0 && i.removeValue(o);
  return l;
}
const yc = { current: null },
  M0 = { current: !1 },
  gT = typeof window < "u";
function vT() {
  if (((M0.current = !0), !!gT))
    if (window.matchMedia) {
      const i = window.matchMedia("(prefers-reduced-motion)"),
        l = () => (yc.current = i.matches);
      i.addEventListener("change", l), l();
    } else yc.current = !1;
}
const Vp = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
let au = {};
function D0(i) {
  au = i;
}
function ST() {
  return au;
}
class bT {
  scrapeMotionValuesFromProps(l, u, o) {
    return {};
  }
  constructor(
    {
      parent: l,
      props: u,
      presenceContext: o,
      reducedMotionConfig: c,
      skipAnimations: d,
      blockInitialAnimation: h,
      visualState: y,
    },
    g = {}
  ) {
    (this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.shouldSkipAnimations = !1),
      (this.values = new Map()),
      (this.KeyframeResolver = Bc),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.hasBeenMounted = !1),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(
            this.current,
            this.renderState,
            this.props.style,
            this.projection
          ));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const O = oe.now();
        this.renderScheduledAt < O &&
          ((this.renderScheduledAt = O), Ct.render(this.render, !1, !0));
      });
    const { latestValues: p, renderState: v } = y;
    (this.latestValues = p),
      (this.baseTarget = { ...p }),
      (this.initialValues = u.initial ? { ...p } : {}),
      (this.renderState = v),
      (this.parent = l),
      (this.props = u),
      (this.presenceContext = o),
      (this.depth = l ? l.depth + 1 : 0),
      (this.reducedMotionConfig = c),
      (this.skipAnimationsConfig = d),
      (this.options = g),
      (this.blockInitialAnimation = !!h),
      (this.isControllingVariants = ru(u)),
      (this.isVariantNode = E0(u)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(l && l.current));
    const { willChange: S, ...T } = this.scrapeMotionValuesFromProps(
      u,
      {},
      this
    );
    for (const O in T) {
      const j = T[O];
      p[O] !== void 0 && le(j) && j.set(p[O]);
    }
  }
  mount(l) {
    if (this.hasBeenMounted)
      for (const u in this.initialValues)
        this.values.get(u)?.jump(this.initialValues[u]),
          (this.latestValues[u] = this.initialValues[u]);
    (this.current = l),
      pT.set(l, this),
      this.projection && !this.projection.instance && this.projection.mount(l),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((u, o) => this.bindToMotionValue(o, u)),
      this.reducedMotionConfig === "never"
        ? (this.shouldReduceMotion = !1)
        : this.reducedMotionConfig === "always"
        ? (this.shouldReduceMotion = !0)
        : (M0.current || vT(), (this.shouldReduceMotion = yc.current)),
      (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
      this.parent?.addChild(this),
      this.update(this.props, this.presenceContext),
      (this.hasBeenMounted = !0);
  }
  unmount() {
    this.projection && this.projection.unmount(),
      Jn(this.notifyUpdate),
      Jn(this.render),
      this.valueSubscriptions.forEach((l) => l()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent?.removeChild(this);
    for (const l in this.events) this.events[l].clear();
    for (const l in this.features) {
      const u = this.features[l];
      u && (u.unmount(), (u.isMounted = !1));
    }
    this.current = null;
  }
  addChild(l) {
    this.children.add(l),
      this.enteringChildren ?? (this.enteringChildren = new Set()),
      this.enteringChildren.add(l);
  }
  removeChild(l) {
    this.children.delete(l),
      this.enteringChildren && this.enteringChildren.delete(l);
  }
  bindToMotionValue(l, u) {
    if (
      (this.valueSubscriptions.has(l) && this.valueSubscriptions.get(l)(),
      u.accelerate && Jb.has(l) && this.current instanceof HTMLElement)
    ) {
      const {
          factory: h,
          keyframes: y,
          times: g,
          ease: p,
          duration: v,
        } = u.accelerate,
        S = new l0({
          element: this.current,
          name: l,
          keyframes: y,
          times: g,
          ease: p,
          duration: Ze(v),
        }),
        T = h(S);
      this.valueSubscriptions.set(l, () => {
        T(), S.cancel();
      });
      return;
    }
    const o = di.has(l);
    o && this.onBindTransform && this.onBindTransform();
    const c = u.on("change", (h) => {
      (this.latestValues[l] = h),
        this.props.onUpdate && Ct.preRender(this.notifyUpdate),
        o && this.projection && (this.projection.isTransformDirty = !0),
        this.scheduleRender();
    });
    let d;
    typeof window < "u" &&
      window.MotionCheckAppearSync &&
      (d = window.MotionCheckAppearSync(this, l, u)),
      this.valueSubscriptions.set(l, () => {
        c(), d && d(), u.owner && u.stop();
      });
  }
  sortNodePosition(l) {
    return !this.current ||
      !this.sortInstanceNodePosition ||
      this.type !== l.type
      ? 0
      : this.sortInstanceNodePosition(this.current, l.current);
  }
  updateFeatures() {
    let l = "animation";
    for (l in au) {
      const u = au[l];
      if (!u) continue;
      const { isEnabled: o, Feature: c } = u;
      if (
        (!this.features[l] &&
          c &&
          o(this.props) &&
          (this.features[l] = new c(this)),
        this.features[l])
      ) {
        const d = this.features[l];
        d.isMounted ? d.update() : (d.mount(), (d.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current
      ? this.measureInstanceViewportBox(this.current, this.props)
      : Jt();
  }
  getStaticValue(l) {
    return this.latestValues[l];
  }
  setStaticValue(l, u) {
    this.latestValues[l] = u;
  }
  update(l, u) {
    (l.transformTemplate || this.props.transformTemplate) &&
      this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = l),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = u);
    for (let o = 0; o < Vp.length; o++) {
      const c = Vp[o];
      this.propEventSubscriptions[c] &&
        (this.propEventSubscriptions[c](),
        delete this.propEventSubscriptions[c]);
      const d = "on" + c,
        h = l[d];
      h && (this.propEventSubscriptions[c] = this.on(c, h));
    }
    (this.prevMotionValues = yT(
      this,
      this.scrapeMotionValuesFromProps(l, this.prevProps || {}, this),
      this.prevMotionValues
    )),
      this.handleChildMotionValue && this.handleChildMotionValue();
  }
  getProps() {
    return this.props;
  }
  getVariant(l) {
    return this.props.variants ? this.props.variants[l] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode
      ? this
      : this.parent
      ? this.parent.getClosestVariantNode()
      : void 0;
  }
  addVariantChild(l) {
    const u = this.getClosestVariantNode();
    if (u)
      return (
        u.variantChildren && u.variantChildren.add(l),
        () => u.variantChildren.delete(l)
      );
  }
  addValue(l, u) {
    const o = this.values.get(l);
    u !== o &&
      (o && this.removeValue(l),
      this.bindToMotionValue(l, u),
      this.values.set(l, u),
      (this.latestValues[l] = u.get()));
  }
  removeValue(l) {
    this.values.delete(l);
    const u = this.valueSubscriptions.get(l);
    u && (u(), this.valueSubscriptions.delete(l)),
      delete this.latestValues[l],
      this.removeValueFromRenderState(l, this.renderState);
  }
  hasValue(l) {
    return this.values.has(l);
  }
  getValue(l, u) {
    if (this.props.values && this.props.values[l]) return this.props.values[l];
    let o = this.values.get(l);
    return (
      o === void 0 &&
        u !== void 0 &&
        ((o = ci(u === null ? void 0 : u, { owner: this })),
        this.addValue(l, o)),
      o
    );
  }
  readValue(l, u) {
    let o =
      this.latestValues[l] !== void 0 || !this.current
        ? this.latestValues[l]
        : this.getBaseTargetFromProps(this.props, l) ??
          this.readValueFromInstance(this.current, l, this.options);
    return (
      o != null &&
        (typeof o == "string" && (My(o) || wy(o))
          ? (o = parseFloat(o))
          : !mT(o) && Qe.test(u) && (o = g0(l, u)),
        this.setBaseTarget(l, le(o) ? o.get() : o)),
      le(o) ? o.get() : o
    );
  }
  setBaseTarget(l, u) {
    this.baseTarget[l] = u;
  }
  getBaseTarget(l) {
    const { initial: u } = this.props;
    let o;
    if (typeof u == "string" || typeof u == "object") {
      const d = Hc(this.props, u, this.presenceContext?.custom);
      d && (o = d[l]);
    }
    if (u && o !== void 0) return o;
    const c = this.getBaseTargetFromProps(this.props, l);
    return c !== void 0 && !le(c)
      ? c
      : this.initialValues[l] !== void 0 && o === void 0
      ? void 0
      : this.baseTarget[l];
  }
  on(l, u) {
    return this.events[l] || (this.events[l] = new Mc()), this.events[l].add(u);
  }
  notify(l, ...u) {
    this.events[l] && this.events[l].notify(...u);
  }
  scheduleRenderMicrotask() {
    Gc.render(this.render);
  }
}
class w0 extends bT {
  constructor() {
    super(...arguments), (this.KeyframeResolver = Qb);
  }
  sortInstanceNodePosition(l, u) {
    return l.compareDocumentPosition(u) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(l, u) {
    const o = l.style;
    return o ? o[u] : void 0;
  }
  removeValueFromRenderState(l, { vars: u, style: o }) {
    delete u[l], delete o[l];
  }
  handleChildMotionValue() {
    this.childSubscription &&
      (this.childSubscription(), delete this.childSubscription);
    const { children: l } = this.props;
    le(l) &&
      (this.childSubscription = l.on("change", (u) => {
        this.current && (this.current.textContent = `${u}`);
      }));
  }
}
class kn {
  constructor(l) {
    (this.isMounted = !1), (this.node = l);
  }
  update() {}
}
function C0({ top: i, left: l, right: u, bottom: o }) {
  return { x: { min: l, max: u }, y: { min: i, max: o } };
}
function TT({ x: i, y: l }) {
  return { top: l.min, right: i.max, bottom: l.max, left: i.min };
}
function xT(i, l) {
  if (!l) return i;
  const u = l({ x: i.left, y: i.top }),
    o = l({ x: i.right, y: i.bottom });
  return { top: u.y, left: u.x, bottom: o.y, right: o.x };
}
function Xr(i) {
  return i === void 0 || i === 1;
}
function gc({ scale: i, scaleX: l, scaleY: u }) {
  return !Xr(i) || !Xr(l) || !Xr(u);
}
function pa(i) {
  return (
    gc(i) ||
    z0(i) ||
    i.z ||
    i.rotate ||
    i.rotateX ||
    i.rotateY ||
    i.skewX ||
    i.skewY
  );
}
function z0(i) {
  return jp(i.x) || jp(i.y);
}
function jp(i) {
  return i && i !== "0%";
}
function iu(i, l, u) {
  const o = i - u,
    c = l * o;
  return u + c;
}
function Np(i, l, u, o, c) {
  return c !== void 0 && (i = iu(i, c, o)), iu(i, u, o) + l;
}
function vc(i, l = 0, u = 1, o, c) {
  (i.min = Np(i.min, l, u, o, c)), (i.max = Np(i.max, l, u, o, c));
}
function O0(i, { x: l, y: u }) {
  vc(i.x, l.translate, l.scale, l.originPoint),
    vc(i.y, u.translate, u.scale, u.originPoint);
}
const _p = 0.999999999999,
  Bp = 1.0000000000001;
function AT(i, l, u, o = !1) {
  const c = u.length;
  if (!c) return;
  l.x = l.y = 1;
  let d, h;
  for (let y = 0; y < c; y++) {
    (d = u[y]), (h = d.projectionDelta);
    const { visualElement: g } = d.options;
    (g && g.props.style && g.props.style.display === "contents") ||
      (o &&
        d.options.layoutScroll &&
        d.scroll &&
        d !== d.root &&
        oi(i, { x: -d.scroll.offset.x, y: -d.scroll.offset.y }),
      h && ((l.x *= h.x.scale), (l.y *= h.y.scale), O0(i, h)),
      o && pa(d.latestValues) && oi(i, d.latestValues));
  }
  l.x < Bp && l.x > _p && (l.x = 1), l.y < Bp && l.y > _p && (l.y = 1);
}
function ui(i, l) {
  (i.min = i.min + l), (i.max = i.max + l);
}
function Up(i, l, u, o, c = 0.5) {
  const d = _t(i.min, i.max, c);
  vc(i, l, u, d, o);
}
function oi(i, l) {
  Up(i.x, l.x, l.scaleX, l.scale, l.originX),
    Up(i.y, l.y, l.scaleY, l.scale, l.originY);
}
function R0(i, l) {
  return C0(xT(i.getBoundingClientRect(), l));
}
function ET(i, l, u) {
  const o = R0(i, u),
    { scroll: c } = l;
  return c && (ui(o.x, c.offset.x), ui(o.y, c.offset.y)), o;
}
const MT = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  DT = hi.length;
function wT(i, l, u) {
  let o = "",
    c = !0;
  for (let d = 0; d < DT; d++) {
    const h = hi[d],
      y = i[h];
    if (y === void 0) continue;
    let g = !0;
    if (typeof y == "number") g = y === (h.startsWith("scale") ? 1 : 0);
    else {
      const p = parseFloat(y);
      g = h.startsWith("scale") ? p === 1 : p === 0;
    }
    if (!g || u) {
      const p = S0(y, Yc[h]);
      if (!g) {
        c = !1;
        const v = MT[h] || h;
        o += `${v}(${p}) `;
      }
      u && (l[h] = p);
    }
  }
  return (o = o.trim()), u ? (o = u(l, c ? "" : o)) : c && (o = "none"), o;
}
function Jc(i, l, u) {
  const { style: o, vars: c, transformOrigin: d } = i;
  let h = !1,
    y = !1;
  for (const g in l) {
    const p = l[g];
    if (di.has(g)) {
      h = !0;
      continue;
    } else if (Gy(g)) {
      c[g] = p;
      continue;
    } else {
      const v = S0(p, Yc[g]);
      g.startsWith("origin") ? ((y = !0), (d[g] = v)) : (o[g] = v);
    }
  }
  if (
    (l.transform ||
      (h || u
        ? (o.transform = wT(l, i.transform, u))
        : o.transform && (o.transform = "none")),
    y)
  ) {
    const { originX: g = "50%", originY: p = "50%", originZ: v = 0 } = d;
    o.transformOrigin = `${g} ${p} ${v}`;
  }
}
function V0(i, { style: l, vars: u }, o, c) {
  const d = i.style;
  let h;
  for (h in l) d[h] = l[h];
  c?.applyProjectionStyles(d, o);
  for (h in u) d.setProperty(h, u[h]);
}
function Lp(i, l) {
  return l.max === l.min ? 0 : (i / (l.max - l.min)) * 100;
}
const rl = {
    correct: (i, l) => {
      if (!l.target) return i;
      if (typeof i == "string")
        if (J.test(i)) i = parseFloat(i);
        else return i;
      const u = Lp(i, l.target.x),
        o = Lp(i, l.target.y);
      return `${u}% ${o}%`;
    },
  },
  CT = {
    correct: (i, { treeScale: l, projectionDelta: u }) => {
      const o = i,
        c = Qe.parse(i);
      if (c.length > 5) return o;
      const d = Qe.createTransformer(i),
        h = typeof c[0] != "number" ? 1 : 0,
        y = u.x.scale * l.x,
        g = u.y.scale * l.y;
      (c[0 + h] /= y), (c[1 + h] /= g);
      const p = _t(y, g, 0.5);
      return (
        typeof c[2 + h] == "number" && (c[2 + h] /= p),
        typeof c[3 + h] == "number" && (c[3 + h] /= p),
        d(c)
      );
    },
  },
  Sc = {
    borderRadius: {
      ...rl,
      applyTo: [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
    },
    borderTopLeftRadius: rl,
    borderTopRightRadius: rl,
    borderBottomLeftRadius: rl,
    borderBottomRightRadius: rl,
    boxShadow: CT,
  };
function j0(i, { layout: l, layoutId: u }) {
  return (
    di.has(i) ||
    i.startsWith("origin") ||
    ((l || u !== void 0) && (!!Sc[i] || i === "opacity"))
  );
}
function kc(i, l, u) {
  const o = i.style,
    c = l?.style,
    d = {};
  if (!o) return d;
  for (const h in o)
    (le(o[h]) ||
      (c && le(c[h])) ||
      j0(h, i) ||
      u?.getValue(h)?.liveStyle !== void 0) &&
      (d[h] = o[h]);
  return d;
}
function zT(i) {
  return window.getComputedStyle(i);
}
class OT extends w0 {
  constructor() {
    super(...arguments), (this.type = "html"), (this.renderInstance = V0);
  }
  readValueFromInstance(l, u) {
    if (di.has(u)) return this.projection?.isProjecting ? lc(u) : kS(l, u);
    {
      const o = zT(l),
        c = (Gy(u) ? o.getPropertyValue(u) : o[u]) || 0;
      return typeof c == "string" ? c.trim() : c;
    }
  }
  measureInstanceViewportBox(l, { transformPagePoint: u }) {
    return R0(l, u);
  }
  build(l, u, o) {
    Jc(l, u, o.transformTemplate);
  }
  scrapeMotionValuesFromProps(l, u, o) {
    return kc(l, u, o);
  }
}
const RT = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  VT = { offset: "strokeDashoffset", array: "strokeDasharray" };
function jT(i, l, u = 1, o = 0, c = !0) {
  i.pathLength = 1;
  const d = c ? RT : VT;
  (i[d.offset] = `${-o}`), (i[d.array] = `${l} ${u}`);
}
const NT = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function N0(
  i,
  {
    attrX: l,
    attrY: u,
    attrScale: o,
    pathLength: c,
    pathSpacing: d = 1,
    pathOffset: h = 0,
    ...y
  },
  g,
  p,
  v
) {
  if ((Jc(i, y, p), g)) {
    i.style.viewBox && (i.attrs.viewBox = i.style.viewBox);
    return;
  }
  (i.attrs = i.style), (i.style = {});
  const { attrs: S, style: T } = i;
  S.transform && ((T.transform = S.transform), delete S.transform),
    (T.transform || S.transformOrigin) &&
      ((T.transformOrigin = S.transformOrigin ?? "50% 50%"),
      delete S.transformOrigin),
    T.transform &&
      ((T.transformBox = v?.transformBox ?? "fill-box"), delete S.transformBox);
  for (const O of NT) S[O] !== void 0 && ((T[O] = S[O]), delete S[O]);
  l !== void 0 && (S.x = l),
    u !== void 0 && (S.y = u),
    o !== void 0 && (S.scale = o),
    c !== void 0 && jT(S, c, d, h, !1);
}
const _0 = new Set([
    "baseFrequency",
    "diffuseConstant",
    "kernelMatrix",
    "kernelUnitLength",
    "keySplines",
    "keyTimes",
    "limitingConeAngle",
    "markerHeight",
    "markerWidth",
    "numOctaves",
    "targetX",
    "targetY",
    "surfaceScale",
    "specularConstant",
    "specularExponent",
    "stdDeviation",
    "tableValues",
    "viewBox",
    "gradientTransform",
    "pathLength",
    "startOffset",
    "textLength",
    "lengthAdjust",
  ]),
  B0 = (i) => typeof i == "string" && i.toLowerCase() === "svg";
function _T(i, l, u, o) {
  V0(i, l, void 0, o);
  for (const c in l.attrs) i.setAttribute(_0.has(c) ? c : qc(c), l.attrs[c]);
}
function U0(i, l, u) {
  const o = kc(i, l, u);
  for (const c in i)
    if (le(i[c]) || le(l[c])) {
      const d =
        hi.indexOf(c) !== -1
          ? "attr" + c.charAt(0).toUpperCase() + c.substring(1)
          : c;
      o[d] = i[c];
    }
  return o;
}
class BT extends w0 {
  constructor() {
    super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = Jt);
  }
  getBaseTargetFromProps(l, u) {
    return l[u];
  }
  readValueFromInstance(l, u) {
    if (di.has(u)) {
      const o = y0(u);
      return (o && o.default) || 0;
    }
    return (u = _0.has(u) ? u : qc(u)), l.getAttribute(u);
  }
  scrapeMotionValuesFromProps(l, u, o) {
    return U0(l, u, o);
  }
  build(l, u, o) {
    N0(l, u, this.isSVGTag, o.transformTemplate, o.style);
  }
  renderInstance(l, u, o, c) {
    _T(l, u, o, c);
  }
  mount(l) {
    (this.isSVGTag = B0(l.tagName)), super.mount(l);
  }
}
const UT = Qc.length;
function L0(i) {
  if (!i) return;
  if (!i.isControllingVariants) {
    const u = i.parent ? L0(i.parent) || {} : {};
    return i.props.initial !== void 0 && (u.initial = i.props.initial), u;
  }
  const l = {};
  for (let u = 0; u < UT; u++) {
    const o = Qc[u],
      c = i.props[o];
    (vl(c) || c === !1) && (l[o] = c);
  }
  return l;
}
function H0(i, l) {
  if (!Array.isArray(l)) return !1;
  const u = l.length;
  if (u !== i.length) return !1;
  for (let o = 0; o < u; o++) if (l[o] !== i[o]) return !1;
  return !0;
}
const LT = [...Zc].reverse(),
  HT = Zc.length;
function qT(i) {
  return (l) =>
    Promise.all(l.map(({ animation: u, options: o }) => _b(i, u, o)));
}
function YT(i) {
  let l = qT(i),
    u = Hp(),
    o = !0,
    c = !1;
  const d = (p) => (v, S) => {
    const T = ri(i, S, p === "exit" ? i.presenceContext?.custom : void 0);
    if (T) {
      const { transition: O, transitionEnd: j, ...L } = T;
      v = { ...v, ...L, ...j };
    }
    return v;
  };
  function h(p) {
    l = p(i);
  }
  function y(p) {
    const { props: v } = i,
      S = L0(i.parent) || {},
      T = [],
      O = new Set();
    let j = {},
      L = 1 / 0;
    for (let q = 0; q < HT; q++) {
      const Y = LT[q],
        U = u[Y],
        F = v[Y] !== void 0 ? v[Y] : S[Y],
        k = vl(F),
        lt = Y === p ? U.isActive : null;
      lt === !1 && (L = q);
      let $ = F === S[Y] && F !== v[Y] && k;
      if (
        ($ && (o || c) && i.manuallyAnimateOnMount && ($ = !1),
        (U.protectedKeys = { ...j }),
        (!U.isActive && lt === null) ||
          (!F && !U.prevProp) ||
          ou(F) ||
          typeof F == "boolean")
      )
        continue;
      if (Y === "exit" && U.isActive && lt !== !0) {
        U.prevResolvedValues && (j = { ...j, ...U.prevResolvedValues });
        continue;
      }
      const tt = GT(U.prevProp, F);
      let At = tt || (Y === p && U.isActive && !$ && k) || (q > L && k),
        Vt = !1;
      const ne = Array.isArray(F) ? F : [F];
      let zt = ne.reduce(d(Y), {});
      lt === !1 && (zt = {});
      const { prevResolvedValues: ge = {} } = U,
        se = { ...ge, ...zt },
        ae = (K) => {
          (At = !0),
            O.has(K) && ((Vt = !0), O.delete(K)),
            (U.needsAnimating[K] = !0);
          const at = i.getValue(K);
          at && (at.liveStyle = !1);
        };
      for (const K in se) {
        const at = zt[K],
          ct = ge[K];
        if (j.hasOwnProperty(K)) continue;
        let x = !1;
        fc(at) && fc(ct) ? (x = !H0(at, ct)) : (x = at !== ct),
          x
            ? at != null
              ? ae(K)
              : O.add(K)
            : at !== void 0 && O.has(K)
            ? ae(K)
            : (U.protectedKeys[K] = !0);
      }
      (U.prevProp = F),
        (U.prevResolvedValues = zt),
        U.isActive && (j = { ...j, ...zt }),
        (o || c) && i.blockInitialAnimation && (At = !1);
      const R = $ && tt;
      At &&
        (!R || Vt) &&
        T.push(
          ...ne.map((K) => {
            const at = { type: Y };
            if (
              typeof K == "string" &&
              (o || c) &&
              !R &&
              i.manuallyAnimateOnMount &&
              i.parent
            ) {
              const { parent: ct } = i,
                x = ri(ct, K);
              if (ct.enteringChildren && x) {
                const { delayChildren: _ } = x.transition || {};
                at.delay = u0(ct.enteringChildren, i, _);
              }
            }
            return { animation: K, options: at };
          })
        );
    }
    if (O.size) {
      const q = {};
      if (typeof v.initial != "boolean") {
        const Y = ri(i, Array.isArray(v.initial) ? v.initial[0] : v.initial);
        Y && Y.transition && (q.transition = Y.transition);
      }
      O.forEach((Y) => {
        const U = i.getBaseTarget(Y),
          F = i.getValue(Y);
        F && (F.liveStyle = !0), (q[Y] = U ?? null);
      }),
        T.push({ animation: q });
    }
    let X = !!T.length;
    return (
      o &&
        (v.initial === !1 || v.initial === v.animate) &&
        !i.manuallyAnimateOnMount &&
        (X = !1),
      (o = !1),
      (c = !1),
      X ? l(T) : Promise.resolve()
    );
  }
  function g(p, v) {
    if (u[p].isActive === v) return Promise.resolve();
    i.variantChildren?.forEach((T) => T.animationState?.setActive(p, v)),
      (u[p].isActive = v);
    const S = y(p);
    for (const T in u) u[T].protectedKeys = {};
    return S;
  }
  return {
    animateChanges: y,
    setActive: g,
    setAnimateFunction: h,
    getState: () => u,
    reset: () => {
      (u = Hp()), (c = !0);
    },
  };
}
function GT(i, l) {
  return typeof l == "string" ? l !== i : Array.isArray(l) ? !H0(l, i) : !1;
}
function ma(i = !1) {
  return {
    isActive: i,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {},
  };
}
function Hp() {
  return {
    animate: ma(!0),
    whileInView: ma(),
    whileHover: ma(),
    whileTap: ma(),
    whileDrag: ma(),
    whileFocus: ma(),
    exit: ma(),
  };
}
function qp(i, l) {
  (i.min = l.min), (i.max = l.max);
}
function Xe(i, l) {
  qp(i.x, l.x), qp(i.y, l.y);
}
function Yp(i, l) {
  (i.translate = l.translate),
    (i.scale = l.scale),
    (i.originPoint = l.originPoint),
    (i.origin = l.origin);
}
const q0 = 1e-4,
  XT = 1 - q0,
  KT = 1 + q0,
  Y0 = 0.01,
  ZT = 0 - Y0,
  QT = 0 + Y0;
function re(i) {
  return i.max - i.min;
}
function JT(i, l, u) {
  return Math.abs(i - l) <= u;
}
function Gp(i, l, u, o = 0.5) {
  (i.origin = o),
    (i.originPoint = _t(l.min, l.max, i.origin)),
    (i.scale = re(u) / re(l)),
    (i.translate = _t(u.min, u.max, i.origin) - i.originPoint),
    ((i.scale >= XT && i.scale <= KT) || isNaN(i.scale)) && (i.scale = 1),
    ((i.translate >= ZT && i.translate <= QT) || isNaN(i.translate)) &&
      (i.translate = 0);
}
function dl(i, l, u, o) {
  Gp(i.x, l.x, u.x, o ? o.originX : void 0),
    Gp(i.y, l.y, u.y, o ? o.originY : void 0);
}
function Xp(i, l, u) {
  (i.min = u.min + l.min), (i.max = i.min + re(l));
}
function kT(i, l, u) {
  Xp(i.x, l.x, u.x), Xp(i.y, l.y, u.y);
}
function Kp(i, l, u) {
  (i.min = l.min - u.min), (i.max = i.min + re(l));
}
function lu(i, l, u) {
  Kp(i.x, l.x, u.x), Kp(i.y, l.y, u.y);
}
function Zp(i, l, u, o, c) {
  return (
    (i -= l), (i = iu(i, 1 / u, o)), c !== void 0 && (i = iu(i, 1 / c, o)), i
  );
}
function FT(i, l = 0, u = 1, o = 0.5, c, d = i, h = i) {
  if (
    ($e.test(l) &&
      ((l = parseFloat(l)), (l = _t(h.min, h.max, l / 100) - h.min)),
    typeof l != "number")
  )
    return;
  let y = _t(d.min, d.max, o);
  i === d && (y -= l),
    (i.min = Zp(i.min, l, u, y, c)),
    (i.max = Zp(i.max, l, u, y, c));
}
function Qp(i, l, [u, o, c], d, h) {
  FT(i, l[u], l[o], l[c], l.scale, d, h);
}
const WT = ["x", "scaleX", "originX"],
  PT = ["y", "scaleY", "originY"];
function Jp(i, l, u, o) {
  Qp(i.x, l, WT, u ? u.x : void 0, o ? o.x : void 0),
    Qp(i.y, l, PT, u ? u.y : void 0, o ? o.y : void 0);
}
function kp(i) {
  return i.translate === 0 && i.scale === 1;
}
function G0(i) {
  return kp(i.x) && kp(i.y);
}
function Fp(i, l) {
  return i.min === l.min && i.max === l.max;
}
function $T(i, l) {
  return Fp(i.x, l.x) && Fp(i.y, l.y);
}
function Wp(i, l) {
  return (
    Math.round(i.min) === Math.round(l.min) &&
    Math.round(i.max) === Math.round(l.max)
  );
}
function X0(i, l) {
  return Wp(i.x, l.x) && Wp(i.y, l.y);
}
function Pp(i) {
  return re(i.x) / re(i.y);
}
function $p(i, l) {
  return (
    i.translate === l.translate &&
    i.scale === l.scale &&
    i.originPoint === l.originPoint
  );
}
function Pe(i) {
  return [i("x"), i("y")];
}
function IT(i, l, u) {
  let o = "";
  const c = i.x.translate / l.x,
    d = i.y.translate / l.y,
    h = u?.z || 0;
  if (
    ((c || d || h) && (o = `translate3d(${c}px, ${d}px, ${h}px) `),
    (l.x !== 1 || l.y !== 1) && (o += `scale(${1 / l.x}, ${1 / l.y}) `),
    u)
  ) {
    const {
      transformPerspective: p,
      rotate: v,
      rotateX: S,
      rotateY: T,
      skewX: O,
      skewY: j,
    } = u;
    p && (o = `perspective(${p}px) ${o}`),
      v && (o += `rotate(${v}deg) `),
      S && (o += `rotateX(${S}deg) `),
      T && (o += `rotateY(${T}deg) `),
      O && (o += `skewX(${O}deg) `),
      j && (o += `skewY(${j}deg) `);
  }
  const y = i.x.scale * l.x,
    g = i.y.scale * l.y;
  return (y !== 1 || g !== 1) && (o += `scale(${y}, ${g})`), o || "none";
}
const K0 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
  t2 = K0.length,
  Ip = (i) => (typeof i == "string" ? parseFloat(i) : i),
  ty = (i) => typeof i == "number" || J.test(i);
function e2(i, l, u, o, c, d) {
  c
    ? ((i.opacity = _t(0, u.opacity ?? 1, n2(o))),
      (i.opacityExit = _t(l.opacity ?? 1, 0, a2(o))))
    : d && (i.opacity = _t(l.opacity ?? 1, u.opacity ?? 1, o));
  for (let h = 0; h < t2; h++) {
    const y = `border${K0[h]}Radius`;
    let g = ey(l, y),
      p = ey(u, y);
    if (g === void 0 && p === void 0) continue;
    g || (g = 0),
      p || (p = 0),
      g === 0 || p === 0 || ty(g) === ty(p)
        ? ((i[y] = Math.max(_t(Ip(g), Ip(p), o), 0)),
          ($e.test(p) || $e.test(g)) && (i[y] += "%"))
        : (i[y] = p);
  }
  (l.rotate || u.rotate) && (i.rotate = _t(l.rotate || 0, u.rotate || 0, o));
}
function ey(i, l) {
  return i[l] !== void 0 ? i[l] : i.borderRadius;
}
const n2 = Z0(0, 0.5, By),
  a2 = Z0(0.5, 0.95, He);
function Z0(i, l, u) {
  return (o) => (o < i ? 0 : o > l ? 1 : u(pl(i, l, o)));
}
function i2(i, l, u) {
  const o = le(i) ? i : ci(i);
  return o.start(Lc("", o, l, u)), o.animation;
}
function Sl(i, l, u, o = { passive: !0 }) {
  return i.addEventListener(l, u, o), () => i.removeEventListener(l, u);
}
const l2 = (i, l) => i.depth - l.depth;
class s2 {
  constructor() {
    (this.children = []), (this.isDirty = !1);
  }
  add(l) {
    Ac(this.children, l), (this.isDirty = !0);
  }
  remove(l) {
    Is(this.children, l), (this.isDirty = !0);
  }
  forEach(l) {
    this.isDirty && this.children.sort(l2),
      (this.isDirty = !1),
      this.children.forEach(l);
  }
}
function u2(i, l) {
  const u = oe.now(),
    o = ({ timestamp: c }) => {
      const d = c - u;
      d >= l && (Jn(o), i(d - l));
    };
  return Ct.setup(o, !0), () => Jn(o);
}
function Ps(i) {
  return le(i) ? i.get() : i;
}
class o2 {
  constructor() {
    this.members = [];
  }
  add(l) {
    Ac(this.members, l);
    for (let u = this.members.length - 1; u >= 0; u--) {
      const o = this.members[u];
      if (o === l || o === this.lead || o === this.prevLead) continue;
      const c = o.instance;
      (!c || c.isConnected === !1) &&
        !o.snapshot &&
        (Is(this.members, o), o.unmount());
    }
    l.scheduleRender();
  }
  remove(l) {
    if (
      (Is(this.members, l),
      l === this.prevLead && (this.prevLead = void 0),
      l === this.lead)
    ) {
      const u = this.members[this.members.length - 1];
      u && this.promote(u);
    }
  }
  relegate(l) {
    for (let u = this.members.indexOf(l) - 1; u >= 0; u--) {
      const o = this.members[u];
      if (o.isPresent !== !1 && o.instance?.isConnected !== !1)
        return this.promote(o), !0;
    }
    return !1;
  }
  promote(l, u) {
    const o = this.lead;
    if (l !== o && ((this.prevLead = o), (this.lead = l), l.show(), o)) {
      o.updateSnapshot(), l.scheduleRender();
      const { layoutDependency: c } = o.options,
        { layoutDependency: d } = l.options;
      (c === void 0 || c !== d) &&
        ((l.resumeFrom = o),
        u && (o.preserveOpacity = !0),
        o.snapshot &&
          ((l.snapshot = o.snapshot),
          (l.snapshot.latestValues = o.animationValues || o.latestValues)),
        l.root?.isUpdating && (l.isLayoutDirty = !0)),
        l.options.crossfade === !1 && o.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((l) => {
      l.options.onExitComplete?.(), l.resumingFrom?.options.onExitComplete?.();
    });
  }
  scheduleRender() {
    this.members.forEach((l) => l.instance && l.scheduleRender(!1));
  }
  removeLeadSnapshot() {
    this.lead?.snapshot && (this.lead.snapshot = void 0);
  }
}
const $s = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
  Kr = ["", "X", "Y", "Z"],
  r2 = 1e3;
let c2 = 0;
function Zr(i, l, u, o) {
  const { latestValues: c } = l;
  c[i] && ((u[i] = c[i]), l.setStaticValue(i, 0), o && (o[i] = 0));
}
function Q0(i) {
  if (((i.hasCheckedOptimisedAppear = !0), i.root === i)) return;
  const { visualElement: l } = i.options;
  if (!l) return;
  const u = h0(l);
  if (window.MotionHasOptimisedAnimation(u, "transform")) {
    const { layout: c, layoutId: d } = i.options;
    window.MotionCancelOptimisedAnimation(u, "transform", Ct, !(c || d));
  }
  const { parent: o } = i;
  o && !o.hasCheckedOptimisedAppear && Q0(o);
}
function J0({
  attachResizeListener: i,
  defaultParent: l,
  measureScroll: u,
  checkIsScrollRoot: o,
  resetTransform: c,
}) {
  return class {
    constructor(h = {}, y = l?.()) {
      (this.id = c2++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.layoutVersion = 0),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          (this.projectionUpdateScheduled = !1),
            this.nodes.forEach(d2),
            this.nodes.forEach(g2),
            this.nodes.forEach(v2),
            this.nodes.forEach(m2);
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.linkedParentVersion = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = h),
        (this.root = y ? y.root || y : this),
        (this.path = y ? [...y.path, y] : []),
        (this.parent = y),
        (this.depth = y ? y.depth + 1 : 0);
      for (let g = 0; g < this.path.length; g++)
        this.path[g].shouldResetTransform = !0;
      this.root === this && (this.nodes = new s2());
    }
    addEventListener(h, y) {
      return (
        this.eventHandlers.has(h) || this.eventHandlers.set(h, new Mc()),
        this.eventHandlers.get(h).add(y)
      );
    }
    notifyListeners(h, ...y) {
      const g = this.eventHandlers.get(h);
      g && g.notify(...y);
    }
    hasListeners(h) {
      return this.eventHandlers.has(h);
    }
    mount(h) {
      if (this.instance) return;
      (this.isSVG = Kc(h) && !hT(h)), (this.instance = h);
      const { layoutId: y, layout: g, visualElement: p } = this.options;
      if (
        (p && !p.current && p.mount(h),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (g || y) && (this.isLayoutDirty = !0),
        i)
      ) {
        let v,
          S = 0;
        const T = () => (this.root.updateBlockedByResize = !1);
        Ct.read(() => {
          S = window.innerWidth;
        }),
          i(h, () => {
            const O = window.innerWidth;
            O !== S &&
              ((S = O),
              (this.root.updateBlockedByResize = !0),
              v && v(),
              (v = u2(T, 250)),
              $s.hasAnimatedSinceResize &&
                (($s.hasAnimatedSinceResize = !1), this.nodes.forEach(iy)));
          });
      }
      y && this.root.registerSharedNode(y, this),
        this.options.animate !== !1 &&
          p &&
          (y || g) &&
          this.addEventListener(
            "didUpdate",
            ({
              delta: v,
              hasLayoutChanged: S,
              hasRelativeLayoutChanged: T,
              layout: O,
            }) => {
              if (this.isTreeAnimationBlocked()) {
                (this.target = void 0), (this.relativeTarget = void 0);
                return;
              }
              const j =
                  this.options.transition || p.getDefaultTransition() || A2,
                { onLayoutAnimationStart: L, onLayoutAnimationComplete: X } =
                  p.getProps(),
                q = !this.targetLayout || !X0(this.targetLayout, O),
                Y = !S && T;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                Y ||
                (S && (q || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                const U = { ...Uc(j, "layout"), onPlay: L, onComplete: X };
                (p.shouldReduceMotion || this.options.layoutRoot) &&
                  ((U.delay = 0), (U.type = !1)),
                  this.startAnimation(U),
                  this.setAnimationOrigin(v, Y);
              } else
                S || iy(this),
                  this.isLead() &&
                    this.options.onExitComplete &&
                    this.options.onExitComplete();
              this.targetLayout = O;
            }
          );
    }
    unmount() {
      this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
      const h = this.getStack();
      h && h.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        Jn(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return (
        this.isAnimationBlocked ||
        (this.parent && this.parent.isTreeAnimationBlocked()) ||
        !1
      );
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0),
        this.nodes && this.nodes.forEach(S2),
        this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: h } = this.options;
      return h && h.getProps().transformTemplate;
    }
    willUpdate(h = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation &&
          !this.hasCheckedOptimisedAppear &&
          Q0(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let v = 0; v < this.path.length; v++) {
        const S = this.path[v];
        (S.shouldResetTransform = !0),
          S.updateScroll("snapshot"),
          S.options.layoutRoot && S.willUpdate(!1);
      }
      const { layoutId: y, layout: g } = this.options;
      if (y === void 0 && !g) return;
      const p = this.getTransformTemplate();
      (this.prevTransformTemplateValue = p ? p(this.latestValues, "") : void 0),
        this.updateSnapshot(),
        h && this.notifyListeners("willUpdate");
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(ny);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(ay);
        return;
      }
      (this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(y2),
            this.nodes.forEach(f2),
            this.nodes.forEach(h2))
          : this.nodes.forEach(ay),
        this.clearAllSnapshots();
      const y = oe.now();
      (ee.delta = Ie(0, 1e3 / 60, y - ee.timestamp)),
        (ee.timestamp = y),
        (ee.isProcessing = !0),
        Br.update.process(ee),
        Br.preRender.process(ee),
        Br.render.process(ee),
        (ee.isProcessing = !1);
    }
    didUpdate() {
      this.updateScheduled ||
        ((this.updateScheduled = !0), Gc.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      this.nodes.forEach(p2), this.sharedNodes.forEach(b2);
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0),
        Ct.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      Ct.postRender(() => {
        this.isLayoutDirty
          ? this.root.didUpdate()
          : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot ||
        !this.instance ||
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !re(this.snapshot.measuredBox.x) &&
          !re(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) &&
          !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let g = 0; g < this.path.length; g++) this.path[g].updateScroll();
      const h = this.layout;
      (this.layout = this.measure(!1)),
        this.layoutVersion++,
        (this.layoutCorrected = Jt()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox);
      const { visualElement: y } = this.options;
      y &&
        y.notify(
          "LayoutMeasure",
          this.layout.layoutBox,
          h ? h.layoutBox : void 0
        );
    }
    updateScroll(h = "measure") {
      let y = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === h &&
          (y = !1),
        y && this.instance)
      ) {
        const g = o(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: h,
          isRoot: g,
          offset: u(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : g,
        };
      }
    }
    resetTransform() {
      if (!c) return;
      const h =
          this.isLayoutDirty ||
          this.shouldResetTransform ||
          this.options.alwaysMeasureLayout,
        y = this.projectionDelta && !G0(this.projectionDelta),
        g = this.getTransformTemplate(),
        p = g ? g(this.latestValues, "") : void 0,
        v = p !== this.prevTransformTemplateValue;
      h &&
        this.instance &&
        (y || pa(this.latestValues) || v) &&
        (c(this.instance, p),
        (this.shouldResetTransform = !1),
        this.scheduleRender());
    }
    measure(h = !0) {
      const y = this.measurePageBox();
      let g = this.removeElementScroll(y);
      return (
        h && (g = this.removeTransform(g)),
        E2(g),
        {
          animationId: this.root.animationId,
          measuredBox: y,
          layoutBox: g,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      const { visualElement: h } = this.options;
      if (!h) return Jt();
      const y = h.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(M2))) {
        const { scroll: p } = this.root;
        p && (ui(y.x, p.offset.x), ui(y.y, p.offset.y));
      }
      return y;
    }
    removeElementScroll(h) {
      const y = Jt();
      if ((Xe(y, h), this.scroll?.wasRoot)) return y;
      for (let g = 0; g < this.path.length; g++) {
        const p = this.path[g],
          { scroll: v, options: S } = p;
        p !== this.root &&
          v &&
          S.layoutScroll &&
          (v.wasRoot && Xe(y, h), ui(y.x, v.offset.x), ui(y.y, v.offset.y));
      }
      return y;
    }
    applyTransform(h, y = !1) {
      const g = Jt();
      Xe(g, h);
      for (let p = 0; p < this.path.length; p++) {
        const v = this.path[p];
        !y &&
          v.options.layoutScroll &&
          v.scroll &&
          v !== v.root &&
          oi(g, { x: -v.scroll.offset.x, y: -v.scroll.offset.y }),
          pa(v.latestValues) && oi(g, v.latestValues);
      }
      return pa(this.latestValues) && oi(g, this.latestValues), g;
    }
    removeTransform(h) {
      const y = Jt();
      Xe(y, h);
      for (let g = 0; g < this.path.length; g++) {
        const p = this.path[g];
        if (!p.instance || !pa(p.latestValues)) continue;
        gc(p.latestValues) && p.updateSnapshot();
        const v = Jt(),
          S = p.measurePageBox();
        Xe(v, S),
          Jp(y, p.latestValues, p.snapshot ? p.snapshot.layoutBox : void 0, v);
      }
      return pa(this.latestValues) && Jp(y, this.latestValues), y;
    }
    setTargetDelta(h) {
      (this.targetDelta = h),
        this.root.scheduleUpdateProjection(),
        (this.isProjectionDirty = !0);
    }
    setOptions(h) {
      this.options = {
        ...this.options,
        ...h,
        crossfade: h.crossfade !== void 0 ? h.crossfade : !0,
      };
    }
    clearMeasurements() {
      (this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1);
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== ee.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(h = !1) {
      const y = this.getLead();
      this.isProjectionDirty || (this.isProjectionDirty = y.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = y.isTransformDirty),
        this.isSharedProjectionDirty ||
          (this.isSharedProjectionDirty = y.isSharedProjectionDirty);
      const g = !!this.resumingFrom || this !== y;
      if (
        !(
          h ||
          (g && this.isSharedProjectionDirty) ||
          this.isProjectionDirty ||
          this.parent?.isProjectionDirty ||
          this.attemptToResolveRelativeTarget ||
          this.root.updateBlockedByResize
        )
      )
        return;
      const { layout: v, layoutId: S } = this.options;
      if (!this.layout || !(v || S)) return;
      this.resolvedRelativeTargetAt = ee.timestamp;
      const T = this.getClosestProjectingParent();
      T &&
        this.linkedParentVersion !== T.layoutVersion &&
        !T.options.layoutRoot &&
        this.removeRelativeTarget(),
        !this.targetDelta &&
          !this.relativeTarget &&
          (T && T.layout
            ? this.createRelativeTarget(
                T,
                this.layout.layoutBox,
                T.layout.layoutBox
              )
            : this.removeRelativeTarget()),
        !(!this.relativeTarget && !this.targetDelta) &&
          (this.target ||
            ((this.target = Jt()), (this.targetWithTransforms = Jt())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              kT(this.target, this.relativeTarget, this.relativeParent.target))
            : this.targetDelta
            ? (this.resumingFrom
                ? (this.target = this.applyTransform(this.layout.layoutBox))
                : Xe(this.target, this.layout.layoutBox),
              O0(this.target, this.targetDelta))
            : Xe(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
            ((this.attemptToResolveRelativeTarget = !1),
            T &&
            !!T.resumingFrom == !!this.resumingFrom &&
            !T.options.layoutScroll &&
            T.target &&
            this.animationProgress !== 1
              ? this.createRelativeTarget(T, this.target, T.target)
              : (this.relativeParent = this.relativeTarget = void 0)));
    }
    getClosestProjectingParent() {
      if (
        !(
          !this.parent ||
          gc(this.parent.latestValues) ||
          z0(this.parent.latestValues)
        )
      )
        return this.parent.isProjecting()
          ? this.parent
          : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(h, y, g) {
      (this.relativeParent = h),
        (this.linkedParentVersion = h.layoutVersion),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = Jt()),
        (this.relativeTargetOrigin = Jt()),
        lu(this.relativeTargetOrigin, y, g),
        Xe(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const h = this.getLead(),
        y = !!this.resumingFrom || this !== h;
      let g = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (g = !1),
        y &&
          (this.isSharedProjectionDirty || this.isTransformDirty) &&
          (g = !1),
        this.resolvedRelativeTargetAt === ee.timestamp && (g = !1),
        g)
      )
        return;
      const { layout: p, layoutId: v } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating ||
          (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(p || v))
      )
        return;
      Xe(this.layoutCorrected, this.layout.layoutBox);
      const S = this.treeScale.x,
        T = this.treeScale.y;
      AT(this.layoutCorrected, this.treeScale, this.path, y),
        h.layout &&
          !h.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((h.target = h.layout.layoutBox), (h.targetWithTransforms = Jt()));
      const { target: O } = h;
      if (!O) {
        this.prevProjectionDelta &&
          (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      !this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (Yp(this.prevProjectionDelta.x, this.projectionDelta.x),
          Yp(this.prevProjectionDelta.y, this.projectionDelta.y)),
        dl(this.projectionDelta, this.layoutCorrected, O, this.latestValues),
        (this.treeScale.x !== S ||
          this.treeScale.y !== T ||
          !$p(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !$p(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", O));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(h = !0) {
      if ((this.options.visualElement?.scheduleRender(), h)) {
        const y = this.getStack();
        y && y.scheduleRender();
      }
      this.resumingFrom &&
        !this.resumingFrom.instance &&
        (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      (this.prevProjectionDelta = si()),
        (this.projectionDelta = si()),
        (this.projectionDeltaWithTransform = si());
    }
    setAnimationOrigin(h, y = !1) {
      const g = this.snapshot,
        p = g ? g.latestValues : {},
        v = { ...this.latestValues },
        S = si();
      (!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !y);
      const T = Jt(),
        O = g ? g.source : void 0,
        j = this.layout ? this.layout.source : void 0,
        L = O !== j,
        X = this.getStack(),
        q = !X || X.members.length <= 1,
        Y = !!(L && !q && this.options.crossfade === !0 && !this.path.some(x2));
      this.animationProgress = 0;
      let U;
      (this.mixTargetDelta = (F) => {
        const k = F / 1e3;
        ly(S.x, h.x, k),
          ly(S.y, h.y, k),
          this.setTargetDelta(S),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (lu(T, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            T2(this.relativeTarget, this.relativeTargetOrigin, T, k),
            U && $T(this.relativeTarget, U) && (this.isProjectionDirty = !1),
            U || (U = Jt()),
            Xe(U, this.relativeTarget)),
          L &&
            ((this.animationValues = v), e2(v, p, this.latestValues, k, Y, q)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = k);
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0);
    }
    startAnimation(h) {
      this.notifyListeners("animationStart"),
        this.currentAnimation?.stop(),
        this.resumingFrom?.currentAnimation?.stop(),
        this.pendingAnimation &&
          (Jn(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = Ct.update(() => {
          ($s.hasAnimatedSinceResize = !0),
            this.motionValue || (this.motionValue = ci(0)),
            this.motionValue.jump(0, !1),
            (this.currentAnimation = i2(this.motionValue, [0, 1e3], {
              ...h,
              velocity: 0,
              isSync: !0,
              onUpdate: (y) => {
                this.mixTargetDelta(y), h.onUpdate && h.onUpdate(y);
              },
              onStop: () => {},
              onComplete: () => {
                h.onComplete && h.onComplete(), this.completeAnimation();
              },
            })),
            this.resumingFrom &&
              (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0);
        }));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const h = this.getStack();
      h && h.exitAnimationComplete(),
        (this.resumingFrom =
          this.currentAnimation =
          this.animationValues =
            void 0),
        this.notifyListeners("animationComplete");
    }
    finishAnimation() {
      this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(r2),
        this.currentAnimation.stop()),
        this.completeAnimation();
    }
    applyTransformsToTarget() {
      const h = this.getLead();
      let {
        targetWithTransforms: y,
        target: g,
        layout: p,
        latestValues: v,
      } = h;
      if (!(!y || !g || !p)) {
        if (
          this !== h &&
          this.layout &&
          p &&
          k0(this.options.animationType, this.layout.layoutBox, p.layoutBox)
        ) {
          g = this.target || Jt();
          const S = re(this.layout.layoutBox.x);
          (g.x.min = h.target.x.min), (g.x.max = g.x.min + S);
          const T = re(this.layout.layoutBox.y);
          (g.y.min = h.target.y.min), (g.y.max = g.y.min + T);
        }
        Xe(y, g),
          oi(y, v),
          dl(this.projectionDeltaWithTransform, this.layoutCorrected, y, v);
      }
    }
    registerSharedNode(h, y) {
      this.sharedNodes.has(h) || this.sharedNodes.set(h, new o2()),
        this.sharedNodes.get(h).add(y);
      const p = y.options.initialPromotionConfig;
      y.promote({
        transition: p ? p.transition : void 0,
        preserveFollowOpacity:
          p && p.shouldPreserveFollowOpacity
            ? p.shouldPreserveFollowOpacity(y)
            : void 0,
      });
    }
    isLead() {
      const h = this.getStack();
      return h ? h.lead === this : !0;
    }
    getLead() {
      const { layoutId: h } = this.options;
      return h ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: h } = this.options;
      return h ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: h } = this.options;
      if (h) return this.root.sharedNodes.get(h);
    }
    promote({ needsReset: h, transition: y, preserveFollowOpacity: g } = {}) {
      const p = this.getStack();
      p && p.promote(this, g),
        h && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        y && this.setOptions({ transition: y });
    }
    relegate() {
      const h = this.getStack();
      return h ? h.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: h } = this.options;
      if (!h) return;
      let y = !1;
      const { latestValues: g } = h;
      if (
        ((g.z ||
          g.rotate ||
          g.rotateX ||
          g.rotateY ||
          g.rotateZ ||
          g.skewX ||
          g.skewY) &&
          (y = !0),
        !y)
      )
        return;
      const p = {};
      g.z && Zr("z", h, p, this.animationValues);
      for (let v = 0; v < Kr.length; v++)
        Zr(`rotate${Kr[v]}`, h, p, this.animationValues),
          Zr(`skew${Kr[v]}`, h, p, this.animationValues);
      h.render();
      for (const v in p)
        h.setStaticValue(v, p[v]),
          this.animationValues && (this.animationValues[v] = p[v]);
      h.scheduleRender();
    }
    applyProjectionStyles(h, y) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        h.visibility = "hidden";
        return;
      }
      const g = this.getTransformTemplate();
      if (this.needsReset) {
        (this.needsReset = !1),
          (h.visibility = ""),
          (h.opacity = ""),
          (h.pointerEvents = Ps(y?.pointerEvents) || ""),
          (h.transform = g ? g(this.latestValues, "") : "none");
        return;
      }
      const p = this.getLead();
      if (!this.projectionDelta || !this.layout || !p.target) {
        this.options.layoutId &&
          ((h.opacity =
            this.latestValues.opacity !== void 0
              ? this.latestValues.opacity
              : 1),
          (h.pointerEvents = Ps(y?.pointerEvents) || "")),
          this.hasProjected &&
            !pa(this.latestValues) &&
            ((h.transform = g ? g({}, "") : "none"), (this.hasProjected = !1));
        return;
      }
      h.visibility = "";
      const v = p.animationValues || p.latestValues;
      this.applyTransformsToTarget();
      let S = IT(this.projectionDeltaWithTransform, this.treeScale, v);
      g && (S = g(v, S)), (h.transform = S);
      const { x: T, y: O } = this.projectionDelta;
      (h.transformOrigin = `${T.origin * 100}% ${O.origin * 100}% 0`),
        p.animationValues
          ? (h.opacity =
              p === this
                ? v.opacity ?? this.latestValues.opacity ?? 1
                : this.preserveOpacity
                ? this.latestValues.opacity
                : v.opacityExit)
          : (h.opacity =
              p === this
                ? v.opacity !== void 0
                  ? v.opacity
                  : ""
                : v.opacityExit !== void 0
                ? v.opacityExit
                : 0);
      for (const j in Sc) {
        if (v[j] === void 0) continue;
        const { correct: L, applyTo: X, isCSSVariable: q } = Sc[j],
          Y = S === "none" ? v[j] : L(v[j], p);
        if (X) {
          const U = X.length;
          for (let F = 0; F < U; F++) h[X[F]] = Y;
        } else
          q ? (this.options.visualElement.renderState.vars[j] = Y) : (h[j] = Y);
      }
      this.options.layoutId &&
        (h.pointerEvents = p === this ? Ps(y?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      this.root.nodes.forEach((h) => h.currentAnimation?.stop()),
        this.root.nodes.forEach(ny),
        this.root.sharedNodes.clear();
    }
  };
}
function f2(i) {
  i.updateLayout();
}
function h2(i) {
  const l = i.resumeFrom?.snapshot || i.snapshot;
  if (i.isLead() && i.layout && l && i.hasListeners("didUpdate")) {
    const { layoutBox: u, measuredBox: o } = i.layout,
      { animationType: c } = i.options,
      d = l.source !== i.layout.source;
    c === "size"
      ? Pe((v) => {
          const S = d ? l.measuredBox[v] : l.layoutBox[v],
            T = re(S);
          (S.min = u[v].min), (S.max = S.min + T);
        })
      : k0(c, l.layoutBox, u) &&
        Pe((v) => {
          const S = d ? l.measuredBox[v] : l.layoutBox[v],
            T = re(u[v]);
          (S.max = S.min + T),
            i.relativeTarget &&
              !i.currentAnimation &&
              ((i.isProjectionDirty = !0),
              (i.relativeTarget[v].max = i.relativeTarget[v].min + T));
        });
    const h = si();
    dl(h, u, l.layoutBox);
    const y = si();
    d ? dl(y, i.applyTransform(o, !0), l.measuredBox) : dl(y, u, l.layoutBox);
    const g = !G0(h);
    let p = !1;
    if (!i.resumeFrom) {
      const v = i.getClosestProjectingParent();
      if (v && !v.resumeFrom) {
        const { snapshot: S, layout: T } = v;
        if (S && T) {
          const O = Jt();
          lu(O, l.layoutBox, S.layoutBox);
          const j = Jt();
          lu(j, u, T.layoutBox),
            X0(O, j) || (p = !0),
            v.options.layoutRoot &&
              ((i.relativeTarget = j),
              (i.relativeTargetOrigin = O),
              (i.relativeParent = v));
        }
      }
    }
    i.notifyListeners("didUpdate", {
      layout: u,
      snapshot: l,
      delta: y,
      layoutDelta: h,
      hasLayoutChanged: g,
      hasRelativeLayoutChanged: p,
    });
  } else if (i.isLead()) {
    const { onExitComplete: u } = i.options;
    u && u();
  }
  i.options.transition = void 0;
}
function d2(i) {
  i.parent &&
    (i.isProjecting() || (i.isProjectionDirty = i.parent.isProjectionDirty),
    i.isSharedProjectionDirty ||
      (i.isSharedProjectionDirty = !!(
        i.isProjectionDirty ||
        i.parent.isProjectionDirty ||
        i.parent.isSharedProjectionDirty
      )),
    i.isTransformDirty || (i.isTransformDirty = i.parent.isTransformDirty));
}
function m2(i) {
  i.isProjectionDirty = i.isSharedProjectionDirty = i.isTransformDirty = !1;
}
function p2(i) {
  i.clearSnapshot();
}
function ny(i) {
  i.clearMeasurements();
}
function ay(i) {
  i.isLayoutDirty = !1;
}
function y2(i) {
  const { visualElement: l } = i.options;
  l && l.getProps().onBeforeLayoutMeasure && l.notify("BeforeLayoutMeasure"),
    i.resetTransform();
}
function iy(i) {
  i.finishAnimation(),
    (i.targetDelta = i.relativeTarget = i.target = void 0),
    (i.isProjectionDirty = !0);
}
function g2(i) {
  i.resolveTargetDelta();
}
function v2(i) {
  i.calcProjection();
}
function S2(i) {
  i.resetSkewAndRotation();
}
function b2(i) {
  i.removeLeadSnapshot();
}
function ly(i, l, u) {
  (i.translate = _t(l.translate, 0, u)),
    (i.scale = _t(l.scale, 1, u)),
    (i.origin = l.origin),
    (i.originPoint = l.originPoint);
}
function sy(i, l, u, o) {
  (i.min = _t(l.min, u.min, o)), (i.max = _t(l.max, u.max, o));
}
function T2(i, l, u, o) {
  sy(i.x, l.x, u.x, o), sy(i.y, l.y, u.y, o);
}
function x2(i) {
  return i.animationValues && i.animationValues.opacityExit !== void 0;
}
const A2 = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  uy = (i) =>
    typeof navigator < "u" &&
    navigator.userAgent &&
    navigator.userAgent.toLowerCase().includes(i),
  oy = uy("applewebkit/") && !uy("chrome/") ? Math.round : He;
function ry(i) {
  (i.min = oy(i.min)), (i.max = oy(i.max));
}
function E2(i) {
  ry(i.x), ry(i.y);
}
function k0(i, l, u) {
  return (
    i === "position" || (i === "preserve-aspect" && !JT(Pp(l), Pp(u), 0.2))
  );
}
function M2(i) {
  return i !== i.root && i.scroll?.wasRoot;
}
const D2 = J0({
    attachResizeListener: (i, l) => Sl(i, "resize", l),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
      y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
    }),
    checkIsScrollRoot: () => !0,
  }),
  Qr = { current: void 0 },
  F0 = J0({
    measureScroll: (i) => ({ x: i.scrollLeft, y: i.scrollTop }),
    defaultParent: () => {
      if (!Qr.current) {
        const i = new D2({});
        i.mount(window), i.setOptions({ layoutScroll: !0 }), (Qr.current = i);
      }
      return Qr.current;
    },
    resetTransform: (i, l) => {
      i.style.transform = l !== void 0 ? l : "none";
    },
    checkIsScrollRoot: (i) => window.getComputedStyle(i).position === "fixed",
  }),
  W0 = it.createContext({
    transformPagePoint: (i) => i,
    isStatic: !1,
    reducedMotion: "never",
  });
function w2(i = !0) {
  const l = it.useContext(xc);
  if (l === null) return [!0, null];
  const { isPresent: u, onExitComplete: o, register: c } = l,
    d = it.useId();
  it.useEffect(() => {
    if (i) return c(d);
  }, [i]);
  const h = it.useCallback(() => i && o && o(d), [d, o, i]);
  return !u && o ? [!1, h] : [!0];
}
const P0 = it.createContext({ strict: !1 }),
  cy = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  };
let fy = !1;
function C2() {
  if (fy) return;
  const i = {};
  for (const l in cy) i[l] = { isEnabled: (u) => cy[l].some((o) => !!u[o]) };
  D0(i), (fy = !0);
}
function $0() {
  return C2(), ST();
}
function z2(i) {
  const l = $0();
  for (const u in i) l[u] = { ...l[u], ...i[u] };
  D0(l);
}
const O2 = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "propagate",
  "ignoreStrict",
  "viewport",
]);
function su(i) {
  return (
    i.startsWith("while") ||
    (i.startsWith("drag") && i !== "draggable") ||
    i.startsWith("layout") ||
    i.startsWith("onTap") ||
    i.startsWith("onPan") ||
    i.startsWith("onLayout") ||
    O2.has(i)
  );
}
let I0 = (i) => !su(i);
function R2(i) {
  typeof i == "function" && (I0 = (l) => (l.startsWith("on") ? !su(l) : i(l)));
}
try {
  R2(require("@emotion/is-prop-valid").default);
} catch {}
function V2(i, l, u) {
  const o = {};
  for (const c in i)
    (c === "values" && typeof i.values == "object") ||
      ((I0(c) ||
        (u === !0 && su(c)) ||
        (!l && !su(c)) ||
        (i.draggable && c.startsWith("onDrag"))) &&
        (o[c] = i[c]));
  return o;
}
const cu = it.createContext({});
function j2(i, l) {
  if (ru(i)) {
    const { initial: u, animate: o } = i;
    return {
      initial: u === !1 || vl(u) ? u : void 0,
      animate: vl(o) ? o : void 0,
    };
  }
  return i.inherit !== !1 ? l : {};
}
function N2(i) {
  const { initial: l, animate: u } = j2(i, it.useContext(cu));
  return it.useMemo(() => ({ initial: l, animate: u }), [hy(l), hy(u)]);
}
function hy(i) {
  return Array.isArray(i) ? i.join(" ") : i;
}
const Fc = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function tg(i, l, u) {
  for (const o in l) !le(l[o]) && !j0(o, u) && (i[o] = l[o]);
}
function _2({ transformTemplate: i }, l) {
  return it.useMemo(() => {
    const u = Fc();
    return Jc(u, l, i), Object.assign({}, u.vars, u.style);
  }, [l]);
}
function B2(i, l) {
  const u = i.style || {},
    o = {};
  return tg(o, u, i), Object.assign(o, _2(i, l)), o;
}
function U2(i, l) {
  const u = {},
    o = B2(i, l);
  return (
    i.drag &&
      i.dragListener !== !1 &&
      ((u.draggable = !1),
      (o.userSelect = o.WebkitUserSelect = o.WebkitTouchCallout = "none"),
      (o.touchAction =
        i.drag === !0 ? "none" : `pan-${i.drag === "x" ? "y" : "x"}`)),
    i.tabIndex === void 0 &&
      (i.onTap || i.onTapStart || i.whileTap) &&
      (u.tabIndex = 0),
    (u.style = o),
    u
  );
}
const eg = () => ({ ...Fc(), attrs: {} });
function L2(i, l, u, o) {
  const c = it.useMemo(() => {
    const d = eg();
    return (
      N0(d, l, B0(o), i.transformTemplate, i.style),
      { ...d.attrs, style: { ...d.style } }
    );
  }, [l]);
  if (i.style) {
    const d = {};
    tg(d, i.style, i), (c.style = { ...d, ...c.style });
  }
  return c;
}
const H2 = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function Wc(i) {
  return typeof i != "string" || i.includes("-")
    ? !1
    : !!(H2.indexOf(i) > -1 || /[A-Z]/u.test(i));
}
function q2(i, l, u, { latestValues: o }, c, d = !1, h) {
  const g = (h ?? Wc(i) ? L2 : U2)(l, o, c, i),
    p = V2(l, typeof i == "string", d),
    v = i !== it.Fragment ? { ...p, ...g, ref: u } : {},
    { children: S } = l,
    T = it.useMemo(() => (le(S) ? S.get() : S), [S]);
  return it.createElement(i, { ...v, children: T });
}
function Y2({ scrapeMotionValuesFromProps: i, createRenderState: l }, u, o, c) {
  return { latestValues: G2(u, o, c, i), renderState: l() };
}
function G2(i, l, u, o) {
  const c = {},
    d = o(i, {});
  for (const T in d) c[T] = Ps(d[T]);
  let { initial: h, animate: y } = i;
  const g = ru(i),
    p = E0(i);
  l &&
    p &&
    !g &&
    i.inherit !== !1 &&
    (h === void 0 && (h = l.initial), y === void 0 && (y = l.animate));
  let v = u ? u.initial === !1 : !1;
  v = v || h === !1;
  const S = v ? y : h;
  if (S && typeof S != "boolean" && !ou(S)) {
    const T = Array.isArray(S) ? S : [S];
    for (let O = 0; O < T.length; O++) {
      const j = Hc(i, T[O]);
      if (j) {
        const { transitionEnd: L, transition: X, ...q } = j;
        for (const Y in q) {
          let U = q[Y];
          if (Array.isArray(U)) {
            const F = v ? U.length - 1 : 0;
            U = U[F];
          }
          U !== null && (c[Y] = U);
        }
        for (const Y in L) c[Y] = L[Y];
      }
    }
  }
  return c;
}
const ng = (i) => (l, u) => {
    const o = it.useContext(cu),
      c = it.useContext(xc),
      d = () => Y2(i, l, o, c);
    return u ? d() : X1(d);
  },
  X2 = ng({ scrapeMotionValuesFromProps: kc, createRenderState: Fc }),
  K2 = ng({ scrapeMotionValuesFromProps: U0, createRenderState: eg }),
  Z2 = Symbol.for("motionComponentSymbol");
function Q2(i, l, u) {
  const o = it.useRef(u);
  it.useInsertionEffect(() => {
    o.current = u;
  });
  const c = it.useRef(null);
  return it.useCallback(
    (d) => {
      d && i.onMount?.(d), l && (d ? l.mount(d) : l.unmount());
      const h = o.current;
      if (typeof h == "function")
        if (d) {
          const y = h(d);
          typeof y == "function" && (c.current = y);
        } else c.current ? (c.current(), (c.current = null)) : h(d);
      else h && (h.current = d);
    },
    [l]
  );
}
const ag = it.createContext({});
function ai(i) {
  return (
    i &&
    typeof i == "object" &&
    Object.prototype.hasOwnProperty.call(i, "current")
  );
}
function J2(i, l, u, o, c, d) {
  const { visualElement: h } = it.useContext(cu),
    y = it.useContext(P0),
    g = it.useContext(xc),
    p = it.useContext(W0),
    v = p.reducedMotion,
    S = p.skipAnimations,
    T = it.useRef(null),
    O = it.useRef(!1);
  (o = o || y.renderer),
    !T.current &&
      o &&
      ((T.current = o(i, {
        visualState: l,
        parent: h,
        props: u,
        presenceContext: g,
        blockInitialAnimation: g ? g.initial === !1 : !1,
        reducedMotionConfig: v,
        skipAnimations: S,
        isSVG: d,
      })),
      O.current && T.current && (T.current.manuallyAnimateOnMount = !0));
  const j = T.current,
    L = it.useContext(ag);
  j &&
    !j.projection &&
    c &&
    (j.type === "html" || j.type === "svg") &&
    k2(T.current, u, c, L);
  const X = it.useRef(!1);
  it.useInsertionEffect(() => {
    j && X.current && j.update(u, g);
  });
  const q = u[f0],
    Y = it.useRef(
      !!q &&
        typeof window < "u" &&
        !window.MotionHandoffIsComplete?.(q) &&
        window.MotionHasOptimisedAnimation?.(q)
    );
  return (
    Z1(() => {
      (O.current = !0),
        j &&
          ((X.current = !0),
          (window.MotionIsMounted = !0),
          j.updateFeatures(),
          j.scheduleRenderMicrotask(),
          Y.current && j.animationState && j.animationState.animateChanges());
    }),
    it.useEffect(() => {
      j &&
        (!Y.current && j.animationState && j.animationState.animateChanges(),
        Y.current &&
          (queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete?.(q);
          }),
          (Y.current = !1)),
        (j.enteringChildren = void 0));
    }),
    j
  );
}
function k2(i, l, u, o) {
  const {
    layoutId: c,
    layout: d,
    drag: h,
    dragConstraints: y,
    layoutScroll: g,
    layoutRoot: p,
    layoutCrossfade: v,
  } = l;
  (i.projection = new u(
    i.latestValues,
    l["data-framer-portal-id"] ? void 0 : ig(i.parent)
  )),
    i.projection.setOptions({
      layoutId: c,
      layout: d,
      alwaysMeasureLayout: !!h || (y && ai(y)),
      visualElement: i,
      animationType: typeof d == "string" ? d : "both",
      initialPromotionConfig: o,
      crossfade: v,
      layoutScroll: g,
      layoutRoot: p,
    });
}
function ig(i) {
  if (i) return i.options.allowProjection !== !1 ? i.projection : ig(i.parent);
}
function Jr(i, { forwardMotionProps: l = !1, type: u } = {}, o, c) {
  o && z2(o);
  const d = u ? u === "svg" : Wc(i),
    h = d ? K2 : X2;
  function y(p, v) {
    let S;
    const T = { ...it.useContext(W0), ...p, layoutId: F2(p) },
      { isStatic: O } = T,
      j = N2(p),
      L = h(p, O);
    if (!O && typeof window < "u") {
      W2();
      const X = P2(T);
      (S = X.MeasureLayout),
        (j.visualElement = J2(i, L, T, c, X.ProjectionNode, d));
    }
    return M.jsxs(cu.Provider, {
      value: j,
      children: [
        S && j.visualElement
          ? M.jsx(S, { visualElement: j.visualElement, ...T })
          : null,
        q2(i, p, Q2(L, j.visualElement, v), L, O, l, d),
      ],
    });
  }
  y.displayName = `motion.${
    typeof i == "string" ? i : `create(${i.displayName ?? i.name ?? ""})`
  }`;
  const g = it.forwardRef(y);
  return (g[Z2] = i), g;
}
function F2({ layoutId: i }) {
  const l = it.useContext(Ey).id;
  return l && i !== void 0 ? l + "-" + i : i;
}
function W2(i, l) {
  it.useContext(P0).strict;
}
function P2(i) {
  const l = $0(),
    { drag: u, layout: o } = l;
  if (!u && !o) return {};
  const c = { ...u, ...o };
  return {
    MeasureLayout:
      u?.isEnabled(i) || o?.isEnabled(i) ? c.MeasureLayout : void 0,
    ProjectionNode: c.ProjectionNode,
  };
}
function $2(i, l) {
  if (typeof Proxy > "u") return Jr;
  const u = new Map(),
    o = (d, h) => Jr(d, h, i, l),
    c = (d, h) => o(d, h);
  return new Proxy(c, {
    get: (d, h) =>
      h === "create"
        ? o
        : (u.has(h) || u.set(h, Jr(h, void 0, i, l)), u.get(h)),
  });
}
const I2 = (i, l) =>
  l.isSVG ?? Wc(i)
    ? new BT(l)
    : new OT(l, { allowProjection: i !== it.Fragment });
class tx extends kn {
  constructor(l) {
    super(l), l.animationState || (l.animationState = YT(l));
  }
  updateAnimationControlsSubscription() {
    const { animate: l } = this.node.getProps();
    ou(l) && (this.unmountControls = l.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: l } = this.node.getProps(),
      { animate: u } = this.node.prevProps || {};
    l !== u && this.updateAnimationControlsSubscription();
  }
  unmount() {
    this.node.animationState.reset(), this.unmountControls?.();
  }
}
let ex = 0;
class nx extends kn {
  constructor() {
    super(...arguments), (this.id = ex++);
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: l, onExitComplete: u } = this.node.presenceContext,
      { isPresent: o } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || l === o) return;
    const c = this.node.animationState.setActive("exit", !l);
    u &&
      !l &&
      c.then(() => {
        u(this.id);
      });
  }
  mount() {
    const { register: l, onExitComplete: u } = this.node.presenceContext || {};
    u && u(this.id), l && (this.unmount = l(this.id));
  }
  unmount() {}
}
const ax = { animation: { Feature: tx }, exit: { Feature: nx } };
function Al(i) {
  return { point: { x: i.pageX, y: i.pageY } };
}
const ix = (i) => (l) => Xc(l) && i(l, Al(l));
function ml(i, l, u, o) {
  return Sl(i, l, ix(u), o);
}
const lg = ({ current: i }) => (i ? i.ownerDocument.defaultView : null),
  dy = (i, l) => Math.abs(i - l);
function lx(i, l) {
  const u = dy(i.x, l.x),
    o = dy(i.y, l.y);
  return Math.sqrt(u ** 2 + o ** 2);
}
const my = new Set(["auto", "scroll"]);
class sg {
  constructor(
    l,
    u,
    {
      transformPagePoint: o,
      contextWindow: c = window,
      dragSnapToOrigin: d = !1,
      distanceThreshold: h = 3,
      element: y,
    } = {}
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.scrollPositions = new Map()),
      (this.removeScrollListeners = null),
      (this.onElementScroll = (O) => {
        this.handleScroll(O.target);
      }),
      (this.onWindowScroll = () => {
        this.handleScroll(window);
      }),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        const O = Fr(this.lastMoveEventInfo, this.history),
          j = this.startEvent !== null,
          L = lx(O.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
        if (!j && !L) return;
        const { point: X } = O,
          { timestamp: q } = ee;
        this.history.push({ ...X, timestamp: q });
        const { onStart: Y, onMove: U } = this.handlers;
        j ||
          (Y && Y(this.lastMoveEvent, O),
          (this.startEvent = this.lastMoveEvent)),
          U && U(this.lastMoveEvent, O);
      }),
      (this.handlePointerMove = (O, j) => {
        (this.lastMoveEvent = O),
          (this.lastMoveEventInfo = kr(j, this.transformPagePoint)),
          Ct.update(this.updatePoint, !0);
      }),
      (this.handlePointerUp = (O, j) => {
        this.end();
        const { onEnd: L, onSessionEnd: X, resumeAnimation: q } = this.handlers;
        if (
          ((this.dragSnapToOrigin || !this.startEvent) && q && q(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const Y = Fr(
          O.type === "pointercancel"
            ? this.lastMoveEventInfo
            : kr(j, this.transformPagePoint),
          this.history
        );
        this.startEvent && L && L(O, Y), X && X(O, Y);
      }),
      !Xc(l))
    )
      return;
    (this.dragSnapToOrigin = d),
      (this.handlers = u),
      (this.transformPagePoint = o),
      (this.distanceThreshold = h),
      (this.contextWindow = c || window);
    const g = Al(l),
      p = kr(g, this.transformPagePoint),
      { point: v } = p,
      { timestamp: S } = ee;
    this.history = [{ ...v, timestamp: S }];
    const { onSessionStart: T } = u;
    T && T(l, Fr(p, this.history)),
      (this.removeListeners = bl(
        ml(this.contextWindow, "pointermove", this.handlePointerMove),
        ml(this.contextWindow, "pointerup", this.handlePointerUp),
        ml(this.contextWindow, "pointercancel", this.handlePointerUp)
      )),
      y && this.startScrollTracking(y);
  }
  startScrollTracking(l) {
    let u = l.parentElement;
    for (; u; ) {
      const o = getComputedStyle(u);
      (my.has(o.overflowX) || my.has(o.overflowY)) &&
        this.scrollPositions.set(u, { x: u.scrollLeft, y: u.scrollTop }),
        (u = u.parentElement);
    }
    this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }),
      window.addEventListener("scroll", this.onElementScroll, { capture: !0 }),
      window.addEventListener("scroll", this.onWindowScroll),
      (this.removeScrollListeners = () => {
        window.removeEventListener("scroll", this.onElementScroll, {
          capture: !0,
        }),
          window.removeEventListener("scroll", this.onWindowScroll);
      });
  }
  handleScroll(l) {
    const u = this.scrollPositions.get(l);
    if (!u) return;
    const o = l === window,
      c = o
        ? { x: window.scrollX, y: window.scrollY }
        : { x: l.scrollLeft, y: l.scrollTop },
      d = { x: c.x - u.x, y: c.y - u.y };
    (d.x === 0 && d.y === 0) ||
      (o
        ? this.lastMoveEventInfo &&
          ((this.lastMoveEventInfo.point.x += d.x),
          (this.lastMoveEventInfo.point.y += d.y))
        : this.history.length > 0 &&
          ((this.history[0].x -= d.x), (this.history[0].y -= d.y)),
      this.scrollPositions.set(l, c),
      Ct.update(this.updatePoint, !0));
  }
  updateHandlers(l) {
    this.handlers = l;
  }
  end() {
    this.removeListeners && this.removeListeners(),
      this.removeScrollListeners && this.removeScrollListeners(),
      this.scrollPositions.clear(),
      Jn(this.updatePoint);
  }
}
function kr(i, l) {
  return l ? { point: l(i.point) } : i;
}
function py(i, l) {
  return { x: i.x - l.x, y: i.y - l.y };
}
function Fr({ point: i }, l) {
  return {
    point: i,
    delta: py(i, ug(l)),
    offset: py(i, sx(l)),
    velocity: ux(l, 0.1),
  };
}
function sx(i) {
  return i[0];
}
function ug(i) {
  return i[i.length - 1];
}
function ux(i, l) {
  if (i.length < 2) return { x: 0, y: 0 };
  let u = i.length - 1,
    o = null;
  const c = ug(i);
  for (; u >= 0 && ((o = i[u]), !(c.timestamp - o.timestamp > Ze(l))); ) u--;
  if (!o) return { x: 0, y: 0 };
  o === i[0] &&
    i.length > 2 &&
    c.timestamp - o.timestamp > Ze(l) * 2 &&
    (o = i[1]);
  const d = Le(c.timestamp - o.timestamp);
  if (d === 0) return { x: 0, y: 0 };
  const h = { x: (c.x - o.x) / d, y: (c.y - o.y) / d };
  return h.x === 1 / 0 && (h.x = 0), h.y === 1 / 0 && (h.y = 0), h;
}
function ox(i, { min: l, max: u }, o) {
  return (
    l !== void 0 && i < l
      ? (i = o ? _t(l, i, o.min) : Math.max(i, l))
      : u !== void 0 && i > u && (i = o ? _t(u, i, o.max) : Math.min(i, u)),
    i
  );
}
function yy(i, l, u) {
  return {
    min: l !== void 0 ? i.min + l : void 0,
    max: u !== void 0 ? i.max + u - (i.max - i.min) : void 0,
  };
}
function rx(i, { top: l, left: u, bottom: o, right: c }) {
  return { x: yy(i.x, u, c), y: yy(i.y, l, o) };
}
function gy(i, l) {
  let u = l.min - i.min,
    o = l.max - i.max;
  return l.max - l.min < i.max - i.min && ([u, o] = [o, u]), { min: u, max: o };
}
function cx(i, l) {
  return { x: gy(i.x, l.x), y: gy(i.y, l.y) };
}
function fx(i, l) {
  let u = 0.5;
  const o = re(i),
    c = re(l);
  return (
    c > o
      ? (u = pl(l.min, l.max - o, i.min))
      : o > c && (u = pl(i.min, i.max - c, l.min)),
    Ie(0, 1, u)
  );
}
function hx(i, l) {
  const u = {};
  return (
    l.min !== void 0 && (u.min = l.min - i.min),
    l.max !== void 0 && (u.max = l.max - i.min),
    u
  );
}
const bc = 0.35;
function dx(i = bc) {
  return (
    i === !1 ? (i = 0) : i === !0 && (i = bc),
    { x: vy(i, "left", "right"), y: vy(i, "top", "bottom") }
  );
}
function vy(i, l, u) {
  return { min: Sy(i, l), max: Sy(i, u) };
}
function Sy(i, l) {
  return typeof i == "number" ? i : i[l] || 0;
}
const mx = new WeakMap();
class px {
  constructor(l) {
    (this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = Jt()),
      (this.latestPointerEvent = null),
      (this.latestPanInfo = null),
      (this.visualElement = l);
  }
  start(l, { snapToCursor: u = !1, distanceThreshold: o } = {}) {
    const { presenceContext: c } = this.visualElement;
    if (c && c.isPresent === !1) return;
    const d = (S) => {
        u && this.snapToCursor(Al(S).point), this.stopAnimation();
      },
      h = (S, T) => {
        const { drag: O, dragPropagation: j, onDragStart: L } = this.getProps();
        if (
          O &&
          !j &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = Fb(O)),
          !this.openDragLock)
        )
          return;
        (this.latestPointerEvent = S),
          (this.latestPanInfo = T),
          (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          Pe((q) => {
            let Y = this.getAxisMotionValue(q).get() || 0;
            if ($e.test(Y)) {
              const { projection: U } = this.visualElement;
              if (U && U.layout) {
                const F = U.layout.layoutBox[q];
                F && (Y = re(F) * (parseFloat(Y) / 100));
              }
            }
            this.originPoint[q] = Y;
          }),
          L && Ct.update(() => L(S, T), !1, !0),
          hc(this.visualElement, "transform");
        const { animationState: X } = this.visualElement;
        X && X.setActive("whileDrag", !0);
      },
      y = (S, T) => {
        (this.latestPointerEvent = S), (this.latestPanInfo = T);
        const {
          dragPropagation: O,
          dragDirectionLock: j,
          onDirectionLock: L,
          onDrag: X,
        } = this.getProps();
        if (!O && !this.openDragLock) return;
        const { offset: q } = T;
        if (j && this.currentDirection === null) {
          (this.currentDirection = gx(q)),
            this.currentDirection !== null && L && L(this.currentDirection);
          return;
        }
        this.updateAxis("x", T.point, q),
          this.updateAxis("y", T.point, q),
          this.visualElement.render(),
          X && Ct.update(() => X(S, T), !1, !0);
      },
      g = (S, T) => {
        (this.latestPointerEvent = S),
          (this.latestPanInfo = T),
          this.stop(S, T),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null);
      },
      p = () => {
        const { dragSnapToOrigin: S } = this.getProps();
        (S || this.constraints) && this.startAnimation({ x: 0, y: 0 });
      },
      { dragSnapToOrigin: v } = this.getProps();
    this.panSession = new sg(
      l,
      {
        onSessionStart: d,
        onStart: h,
        onMove: y,
        onSessionEnd: g,
        resumeAnimation: p,
      },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: v,
        distanceThreshold: o,
        contextWindow: lg(this.visualElement),
        element: this.visualElement.current,
      }
    );
  }
  stop(l, u) {
    const o = l || this.latestPointerEvent,
      c = u || this.latestPanInfo,
      d = this.isDragging;
    if ((this.cancel(), !d || !c || !o)) return;
    const { velocity: h } = c;
    this.startAnimation(h);
    const { onDragEnd: y } = this.getProps();
    y && Ct.postRender(() => y(o, c));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: l, animationState: u } = this.visualElement;
    l && (l.isAnimationBlocked = !1), this.endPanSession();
    const { dragPropagation: o } = this.getProps();
    !o &&
      this.openDragLock &&
      (this.openDragLock(), (this.openDragLock = null)),
      u && u.setActive("whileDrag", !1);
  }
  endPanSession() {
    this.panSession && this.panSession.end(), (this.panSession = void 0);
  }
  updateAxis(l, u, o) {
    const { drag: c } = this.getProps();
    if (!o || !Ks(l, c, this.currentDirection)) return;
    const d = this.getAxisMotionValue(l);
    let h = this.originPoint[l] + o[l];
    this.constraints &&
      this.constraints[l] &&
      (h = ox(h, this.constraints[l], this.elastic[l])),
      d.set(h);
  }
  resolveConstraints() {
    const { dragConstraints: l, dragElastic: u } = this.getProps(),
      o =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : this.visualElement.projection?.layout,
      c = this.constraints;
    l && ai(l)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : l && o
      ? (this.constraints = rx(o.layoutBox, l))
      : (this.constraints = !1),
      (this.elastic = dx(u)),
      c !== this.constraints &&
        !ai(l) &&
        o &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        Pe((d) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(d) &&
            (this.constraints[d] = hx(o.layoutBox[d], this.constraints[d]));
        });
  }
  resolveRefConstraints() {
    const { dragConstraints: l, onMeasureDragConstraints: u } = this.getProps();
    if (!l || !ai(l)) return !1;
    const o = l.current,
      { projection: c } = this.visualElement;
    if (!c || !c.layout) return !1;
    const d = ET(o, c.root, this.visualElement.getTransformPagePoint());
    let h = cx(c.layout.layoutBox, d);
    if (u) {
      const y = u(TT(h));
      (this.hasMutatedConstraints = !!y), y && (h = C0(y));
    }
    return h;
  }
  startAnimation(l) {
    const {
        drag: u,
        dragMomentum: o,
        dragElastic: c,
        dragTransition: d,
        dragSnapToOrigin: h,
        onDragTransitionEnd: y,
      } = this.getProps(),
      g = this.constraints || {},
      p = Pe((v) => {
        if (!Ks(v, u, this.currentDirection)) return;
        let S = (g && g[v]) || {};
        h && (S = { min: 0, max: 0 });
        const T = c ? 200 : 1e6,
          O = c ? 40 : 1e7,
          j = {
            type: "inertia",
            velocity: o ? l[v] : 0,
            bounceStiffness: T,
            bounceDamping: O,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...d,
            ...S,
          };
        return this.startAxisValueAnimation(v, j);
      });
    return Promise.all(p).then(y);
  }
  startAxisValueAnimation(l, u) {
    const o = this.getAxisMotionValue(l);
    return (
      hc(this.visualElement, l), o.start(Lc(l, o, 0, u, this.visualElement, !1))
    );
  }
  stopAnimation() {
    Pe((l) => this.getAxisMotionValue(l).stop());
  }
  getAxisMotionValue(l) {
    const u = `_drag${l.toUpperCase()}`,
      o = this.visualElement.getProps(),
      c = o[u];
    return (
      c ||
      this.visualElement.getValue(l, (o.initial ? o.initial[l] : void 0) || 0)
    );
  }
  snapToCursor(l) {
    Pe((u) => {
      const { drag: o } = this.getProps();
      if (!Ks(u, o, this.currentDirection)) return;
      const { projection: c } = this.visualElement,
        d = this.getAxisMotionValue(u);
      if (c && c.layout) {
        const { min: h, max: y } = c.layout.layoutBox[u],
          g = d.get() || 0;
        d.set(l[u] - _t(h, y, 0.5) + g);
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: l, dragConstraints: u } = this.getProps(),
      { projection: o } = this.visualElement;
    if (!ai(u) || !o || !this.constraints) return;
    this.stopAnimation();
    const c = { x: 0, y: 0 };
    Pe((h) => {
      const y = this.getAxisMotionValue(h);
      if (y && this.constraints !== !1) {
        const g = y.get();
        c[h] = fx({ min: g, max: g }, this.constraints[h]);
      }
    });
    const { transformTemplate: d } = this.visualElement.getProps();
    (this.visualElement.current.style.transform = d ? d({}, "") : "none"),
      o.root && o.root.updateScroll(),
      o.updateLayout(),
      (this.constraints = !1),
      this.resolveConstraints(),
      Pe((h) => {
        if (!Ks(h, l, null)) return;
        const y = this.getAxisMotionValue(h),
          { min: g, max: p } = this.constraints[h];
        y.set(_t(g, p, c[h]));
      }),
      this.visualElement.render();
  }
  addListeners() {
    if (!this.visualElement.current) return;
    mx.set(this.visualElement, this);
    const l = this.visualElement.current,
      u = ml(l, "pointerdown", (p) => {
        const { drag: v, dragListener: S = !0 } = this.getProps(),
          T = p.target,
          O = T !== l && eT(T);
        v && S && !O && this.start(p);
      });
    let o;
    const c = () => {
        const { dragConstraints: p } = this.getProps();
        ai(p) &&
          p.current &&
          ((this.constraints = this.resolveRefConstraints()),
          o ||
            (o = yx(l, p.current, () =>
              this.scalePositionWithinConstraints()
            )));
      },
      { projection: d } = this.visualElement,
      h = d.addEventListener("measure", c);
    d && !d.layout && (d.root && d.root.updateScroll(), d.updateLayout()),
      Ct.read(c);
    const y = Sl(window, "resize", () => this.scalePositionWithinConstraints()),
      g = d.addEventListener(
        "didUpdate",
        ({ delta: p, hasLayoutChanged: v }) => {
          this.isDragging &&
            v &&
            (Pe((S) => {
              const T = this.getAxisMotionValue(S);
              T &&
                ((this.originPoint[S] += p[S].translate),
                T.set(T.get() + p[S].translate));
            }),
            this.visualElement.render());
        }
      );
    return () => {
      y(), u(), h(), g && g(), o && o();
    };
  }
  getProps() {
    const l = this.visualElement.getProps(),
      {
        drag: u = !1,
        dragDirectionLock: o = !1,
        dragPropagation: c = !1,
        dragConstraints: d = !1,
        dragElastic: h = bc,
        dragMomentum: y = !0,
      } = l;
    return {
      ...l,
      drag: u,
      dragDirectionLock: o,
      dragPropagation: c,
      dragConstraints: d,
      dragElastic: h,
      dragMomentum: y,
    };
  }
}
function by(i) {
  let l = !0;
  return () => {
    if (l) {
      l = !1;
      return;
    }
    i();
  };
}
function yx(i, l, u) {
  const o = zp(i, by(u)),
    c = zp(l, by(u));
  return () => {
    o(), c();
  };
}
function Ks(i, l, u) {
  return (l === !0 || l === i) && (u === null || u === i);
}
function gx(i, l = 10) {
  let u = null;
  return Math.abs(i.y) > l ? (u = "y") : Math.abs(i.x) > l && (u = "x"), u;
}
class vx extends kn {
  constructor(l) {
    super(l),
      (this.removeGroupControls = He),
      (this.removeListeners = He),
      (this.controls = new px(l));
  }
  mount() {
    const { dragControls: l } = this.node.getProps();
    l && (this.removeGroupControls = l.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || He);
  }
  update() {
    const { dragControls: l } = this.node.getProps(),
      { dragControls: u } = this.node.prevProps || {};
    l !== u &&
      (this.removeGroupControls(),
      l && (this.removeGroupControls = l.subscribe(this.controls)));
  }
  unmount() {
    this.removeGroupControls(),
      this.removeListeners(),
      this.controls.isDragging || this.controls.endPanSession();
  }
}
const Wr = (i) => (l, u) => {
  i && Ct.update(() => i(l, u), !1, !0);
};
class Sx extends kn {
  constructor() {
    super(...arguments), (this.removePointerDownListener = He);
  }
  onPointerDown(l) {
    this.session = new sg(l, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: lg(this.node),
    });
  }
  createPanHandlers() {
    const {
      onPanSessionStart: l,
      onPanStart: u,
      onPan: o,
      onPanEnd: c,
    } = this.node.getProps();
    return {
      onSessionStart: Wr(l),
      onStart: Wr(u),
      onMove: Wr(o),
      onEnd: (d, h) => {
        delete this.session, c && Ct.postRender(() => c(d, h));
      },
    };
  }
  mount() {
    this.removePointerDownListener = ml(this.node.current, "pointerdown", (l) =>
      this.onPointerDown(l)
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    this.removePointerDownListener(), this.session && this.session.end();
  }
}
let Pr = !1;
class bx extends it.Component {
  componentDidMount() {
    const {
        visualElement: l,
        layoutGroup: u,
        switchLayoutGroup: o,
        layoutId: c,
      } = this.props,
      { projection: d } = l;
    d &&
      (u.group && u.group.add(d),
      o && o.register && c && o.register(d),
      Pr && d.root.didUpdate(),
      d.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }),
      d.setOptions({
        ...d.options,
        layoutDependency: this.props.layoutDependency,
        onExitComplete: () => this.safeToRemove(),
      })),
      ($s.hasEverUpdated = !0);
  }
  getSnapshotBeforeUpdate(l) {
    const {
        layoutDependency: u,
        visualElement: o,
        drag: c,
        isPresent: d,
      } = this.props,
      { projection: h } = o;
    return (
      h &&
        ((h.isPresent = d),
        l.layoutDependency !== u &&
          h.setOptions({ ...h.options, layoutDependency: u }),
        (Pr = !0),
        c || l.layoutDependency !== u || u === void 0 || l.isPresent !== d
          ? h.willUpdate()
          : this.safeToRemove(),
        l.isPresent !== d &&
          (d
            ? h.promote()
            : h.relegate() ||
              Ct.postRender(() => {
                const y = h.getStack();
                (!y || !y.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { projection: l } = this.props.visualElement;
    l &&
      (l.root.didUpdate(),
      Gc.postRender(() => {
        !l.currentAnimation && l.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const {
        visualElement: l,
        layoutGroup: u,
        switchLayoutGroup: o,
      } = this.props,
      { projection: c } = l;
    (Pr = !0),
      c &&
        (c.scheduleCheckAfterUnmount(),
        u && u.group && u.group.remove(c),
        o && o.deregister && o.deregister(c));
  }
  safeToRemove() {
    const { safeToRemove: l } = this.props;
    l && l();
  }
  render() {
    return null;
  }
}
function og(i) {
  const [l, u] = w2(),
    o = it.useContext(Ey);
  return M.jsx(bx, {
    ...i,
    layoutGroup: o,
    switchLayoutGroup: it.useContext(ag),
    isPresent: l,
    safeToRemove: u,
  });
}
const Tx = {
  pan: { Feature: Sx },
  drag: { Feature: vx, ProjectionNode: F0, MeasureLayout: og },
};
function Ty(i, l, u) {
  const { props: o } = i;
  i.animationState &&
    o.whileHover &&
    i.animationState.setActive("whileHover", u === "Start");
  const c = "onHover" + u,
    d = o[c];
  d && Ct.postRender(() => d(l, Al(l)));
}
class xx extends kn {
  mount() {
    const { current: l } = this.node;
    l &&
      (this.unmount = Pb(
        l,
        (u, o) => (Ty(this.node, o, "Start"), (c) => Ty(this.node, c, "End"))
      ));
  }
  unmount() {}
}
class Ax extends kn {
  constructor() {
    super(...arguments), (this.isActive = !1);
  }
  onFocus() {
    let l = !1;
    try {
      l = this.node.current.matches(":focus-visible");
    } catch {
      l = !0;
    }
    !l ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0),
      (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1),
      (this.isActive = !1));
  }
  mount() {
    this.unmount = bl(
      Sl(this.node.current, "focus", () => this.onFocus()),
      Sl(this.node.current, "blur", () => this.onBlur())
    );
  }
  unmount() {}
}
function xy(i, l, u) {
  const { props: o } = i;
  if (i.current instanceof HTMLButtonElement && i.current.disabled) return;
  i.animationState &&
    o.whileTap &&
    i.animationState.setActive("whileTap", u === "Start");
  const c = "onTap" + (u === "End" ? "" : u),
    d = o[c];
  d && Ct.postRender(() => d(l, Al(l)));
}
class Ex extends kn {
  mount() {
    const { current: l } = this.node;
    if (!l) return;
    const { globalTapTarget: u, propagate: o } = this.node.props;
    this.unmount = aT(
      l,
      (c, d) => (
        xy(this.node, d, "Start"),
        (h, { success: y }) => xy(this.node, h, y ? "End" : "Cancel")
      ),
      { useGlobalTarget: u, stopPropagation: o?.tap === !1 }
    );
  }
  unmount() {}
}
const Tc = new WeakMap(),
  $r = new WeakMap(),
  Mx = (i) => {
    const l = Tc.get(i.target);
    l && l(i);
  },
  Dx = (i) => {
    i.forEach(Mx);
  };
function wx({ root: i, ...l }) {
  const u = i || document;
  $r.has(u) || $r.set(u, {});
  const o = $r.get(u),
    c = JSON.stringify(l);
  return o[c] || (o[c] = new IntersectionObserver(Dx, { root: i, ...l })), o[c];
}
function Cx(i, l, u) {
  const o = wx(l);
  return (
    Tc.set(i, u),
    o.observe(i),
    () => {
      Tc.delete(i), o.unobserve(i);
    }
  );
}
const zx = { some: 0, all: 1 };
class Ox extends kn {
  constructor() {
    super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1);
  }
  startObserver() {
    this.unmount();
    const { viewport: l = {} } = this.node.getProps(),
      { root: u, margin: o, amount: c = "some", once: d } = l,
      h = {
        root: u ? u.current : void 0,
        rootMargin: o,
        threshold: typeof c == "number" ? c : zx[c],
      },
      y = (g) => {
        const { isIntersecting: p } = g;
        if (
          this.isInView === p ||
          ((this.isInView = p), d && !p && this.hasEnteredView)
        )
          return;
        p && (this.hasEnteredView = !0),
          this.node.animationState &&
            this.node.animationState.setActive("whileInView", p);
        const { onViewportEnter: v, onViewportLeave: S } = this.node.getProps(),
          T = p ? v : S;
        T && T(g);
      };
    return Cx(this.node.current, h, y);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: l, prevProps: u } = this.node;
    ["amount", "margin", "root"].some(Rx(l, u)) && this.startObserver();
  }
  unmount() {}
}
function Rx({ viewport: i = {} }, { viewport: l = {} } = {}) {
  return (u) => i[u] !== l[u];
}
const Vx = {
    inView: { Feature: Ox },
    tap: { Feature: Ex },
    focus: { Feature: Ax },
    hover: { Feature: xx },
  },
  jx = { layout: { ProjectionNode: F0, MeasureLayout: og } },
  Nx = { ...ax, ...Vx, ...Tx, ...jx },
  W = $2(Nx, I2);
function _x() {
  const i = [0.22, 1, 0.36, 1],
    l = {
      hidden: {},
      show: { transition: { staggerChildren: 0.12, delayChildren: 0.1 } },
    },
    u = {
      hidden: { opacity: 0, y: 22 },
      show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: i } },
    },
    o = {
      hidden: { opacity: 0, y: 18, scale: 0.98 },
      show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.65, ease: i },
      },
    };
  return M.jsxs("section", {
    className: "relative",
    id: "about",
    children: [
      M.jsx("img", {
        src: "/images/about-bg.png",
        alt: "",
        className:
          "absolute md:right-0 md:top-0 top-[60%] md:w-[60%] w-full md:scale-100 scale-110 right-6 -z-1 ",
      }),
      M.jsxs(W.div, {
        className:
          "grid grid-cols-1 md:grid-cols-12 px-[10vw] md:py-[5vw] py-10 text-white",
        variants: l,
        initial: "hidden",
        whileInView: "show",
        viewport: { once: !0, amount: 0.25 },
        children: [
          M.jsxs("div", {
            className: "md:col-span-5 col-span-full md:space-y-10",
            children: [
              M.jsx(W.img, {
                variants: u,
                src: "/images/about-h.png",
                alt: "",
                className: "md:translate-x-0 -translate-x-7",
              }),
              M.jsxs(W.p, {
                variants: u,
                className: "md:text-xl text-2xl",
                children: [
                  "KOBI is a royal Siamese ",
                  M.jsx("br", { className: "md:hidden block" }),
                  " cat from Thailand ",
                  M.jsx("br", { className: "" }),
                  " He left the throne — ",
                  M.jsx("br", {}),
                  "and chose the people instead.",
                ],
              }),
              M.jsx(W.div, {
                variants: l,
                className: "grid md:grid-cols-3 gap-2 md:gap-5 mt-5 xl:pr-20",
                children: [
                  { t: "Pure meme", e: "🐱✨" },
                  { t: "Pure culture", e: "🌎👑" },
                  { t: "Pure Base energy", e: "🔵🚀" },
                ].map((c, d) =>
                  M.jsxs(
                    W.div,
                    {
                      variants: o,
                      whileHover: { y: -4, scale: 1.02 },
                      whileTap: { scale: 0.98 },
                      className:
                        "p-3 rounded-md text-xl 2xl:text-2xl text-[#FFDD00] bg-white/10",
                      children: [
                        c.e,
                        " ",
                        M.jsx("br", { className: "md:block hidden" }),
                        " ",
                        c.t,
                      ],
                    },
                    d
                  )
                ),
              }),
            ],
          }),
          M.jsxs("div", {
            className: "md:col-span-7 col-span-full relative mt-10 md:mt-0",
            children: [
              M.jsx("img", {
                src: "/images/cloud.png",
                alt: "",
                className:
                  "absolute -top-6 left-6 w-14 md:w-20 opacity-90 pointer-events-none animate-cloud-lr",
              }),
              M.jsx("img", {
                src: "/images/cloud.png",
                alt: "",
                className:
                  "absolute top-20 right-8 w-10 md:w-16 opacity-80 pointer-events-none animate-cloud-rl",
              }),
              M.jsx("img", {
                src: "/images/cloud.png",
                alt: "",
                className:
                  "absolute bottom-10 left-14 w-10 md:w-14 opacity-75 pointer-events-none animate-cloud-rl",
              }),
              M.jsx("img", {
                src: "/images/about-main.png",
                alt: "",
                className: "relative z-10 md:scale-100 scale-125",
                animate: { y: [0, -14, 0] },
                transition: { duration: 3.2, repeat: 1 / 0, ease: "easeInOut" },
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Bx() {
  const i = [0.22, 1, 0.36, 1],
    l = {
      hidden: { opacity: 0, x: -30 },
      show: { opacity: 1, x: 0, transition: { duration: 1, ease: i } },
    },
    u = {
      hidden: { opacity: 0, x: 30 },
      show: {
        opacity: 1,
        x: 0,
        transition: { duration: 1.1, ease: i, delay: 0.1 },
      },
    },
    o = {
      hidden: {},
      show: { transition: { staggerChildren: 0.22, delayChildren: 0.15 } },
    },
    c = {
      hidden: { opacity: 0, y: 18, rotate: -6, scale: 0.92 },
      show: {
        opacity: 1,
        y: 0,
        rotate: 0,
        scale: 1,
        transition: { duration: 1, ease: i },
      },
    };
  return M.jsxs("section", {
    className:
      "bg-linear-to-b to-[#6B00CD] from-[#8730D6] text-white md:pt-[5vw] md:pb-[5vw] pt-20 pb-10 -mt-10 z-10 relative md:rounded-bl-[10%] rounded-bl-0 border-b-4 border-black ",
    children: [
      M.jsxs(W.div, {
        className: "md:w-[50%] md:px-0 px-5 mx-auto",
        initial: "hidden",
        whileInView: "show",
        viewport: { once: !0, amount: 0.3 },
        children: [
          M.jsx(W.img, { variants: l, src: "/images/art-h.png", alt: "" }),
          M.jsxs(W.p, {
            variants: u,
            className: "md:text-xl text-2xl text-center",
            children: [
              "Every piece builds the ",
              M.jsx("br", { className: "md:hidden block" }),
              " legend — ",
              M.jsx("br", {}),
              " from royal origins to",
              " ",
              M.jsx("br", { className: "md:hidden block" }),
              " full degen evolution. ",
              M.jsx("br", {}),
              "More drops coming. ",
              M.jsx("br", {}),
              "The lore keeps ",
              M.jsx("br", { className: "md:hidden block" }),
              " expanding.",
            ],
          }),
        ],
      }),
      M.jsxs(W.div, {
        className:
          "grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-5 md:px-10 px-5 mt-5 items-center",
        variants: o,
        initial: "hidden",
        whileInView: "show",
        viewport: { once: !0, amount: 0.25 },
        children: [
          [
            "/images/art1.png",
            "/images/art2.png",
            "/images/art3.png",
            "/images/art4.png",
          ].map((d, h) =>
            M.jsx(
              W.img,
              {
                src: d,
                alt: "",
                variants: c,
                whileHover: { scale: 1.02, transition: { duration: 0.35 } },
                className: "",
              },
              d
            )
          ),
          M.jsx(W.img, {
            src: "/images/art5.png",
            alt: "",
            variants: c,
            whileHover: { scale: 1.02, transition: { duration: 0.35 } },
            className: "md:block hidden",
          }),
        ],
      }),
      M.jsx(W.div, {
        className:
          "grid md:grid-cols-4 grid-cols-2 gap-3 md:gap-5 md:px-32 px-5 items-center",
        variants: o,
        initial: "hidden",
        whileInView: "show",
        viewport: { once: !0, amount: 0.25 },
        children: [
          "/images/art6.png",
          "/images/art7.png",
          "/images/art8.png",
          "/images/art9.png",
        ].map((d) =>
          M.jsx(
            W.img,
            {
              src: d,
              alt: "",
              variants: c,
              whileHover: { scale: 1.02, transition: { duration: 0.35 } },
            },
            d
          )
        ),
      }),
    ],
  });
}
function Ux() {
  const [i, l] = it.useState(!1),
    u = "0xBf4fe28Ce51824d3a57269bC3ddfE6FB4Da78453",
    o = {
      hidden: {},
      show: { transition: { staggerChildren: 0.18, delayChildren: 0.12 } },
    },
    c = {
      hidden: { opacity: 0, y: 14, scale: 0.98 },
      show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      },
    },
    d = async () => {
      try {
        await navigator.clipboard.writeText(u),
          l(!0),
          setTimeout(() => l(!1), 1200);
      } catch {
        const y = document.createElement("textarea");
        (y.value = u),
          document.body.appendChild(y),
          y.select(),
          document.execCommand("copy"),
          document.body.removeChild(y),
          l(!0),
          setTimeout(() => l(!1), 1200);
      }
    };
  return M.jsx("section", {
    children: M.jsxs("div", {
      className: "ca_section",
      children: [
        M.jsxs("div", {
          className: "social",
          children: [
            M.jsx("h5", { children: "get on:" }),
            M.jsx(W.div, {
              className: "ca_links",
              variants: o,
              initial: "hidden",
              whileInView: "show",
              viewport: { once: !0, amount: 0.35 },
              children: [
                "/images/link-1.png",
                "/images/link-2.png",
                "/images/link-3.png",
                "/images/link-4.png",
              ].map((h, y) =>
                M.jsx(
                  W.a,
                  {
                    href: "",
                    variants: c,
                    whileTap: { scale: 0.98 },
                    children: M.jsx("img", {
                      src: h,
                      alt: "links",
                      className: "hover:scale-105 transition duration-300",
                    }),
                  },
                  y
                )
              ),
            }),
          ],
        }),
        M.jsxs("div", {
          className: "ca",
          children: [
            M.jsx("h5", { children: u }),
            M.jsx(W.button, {
              type: "button",
              onClick: d,
              whileHover: { y: -1 },
              whileTap: { scale: 0.97 },
              className: "cursor-pointer",
              children: M.jsxs(
                W.span,
                {
                  initial: { opacity: 0, y: 6 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.2 },
                  className: "flex items-center gap-2",
                  children: [
                    M.jsxs("svg", {
                      width: "21",
                      height: "21",
                      viewBox: "0 0 21 21",
                      fill: "none",
                      xmlns: "http://www.w3.org/2000/svg",
                      children: [
                        M.jsx("path", {
                          d: "M12.492 6.25391L2.0795 6.26891C0.931002 6.27061 -0.00159794 7.20591 2.05569e-06 8.35441L0.0150014 18.7669C0.0167014 19.9154 0.952002 20.848 2.1005 20.8464L12.513 20.8314C13.6615 20.8297 14.5941 19.8944 14.5925 18.7459L14.5775 8.33341C14.5758 7.18491 13.6405 6.25231 12.492 6.25391Z",
                          fill: "#170D07",
                        }),
                        M.jsx("path", {
                          d: "M18.7342 2.18808e-06L8.32169 0.0150016C7.76939 0.0158016 7.23999 0.235902 6.84999 0.627102C6.46009 1.0182 6.24139 1.5482 6.24219 2.1005L6.24519 4.183L14.5752 4.171C15.1275 4.1702 15.6575 4.3888 16.0486 4.7788C16.4397 5.1688 16.6599 5.6982 16.6607 6.2505L16.6727 14.5804L18.7552 14.5774C19.3075 14.5767 19.8369 14.3565 20.2268 13.9654C20.6168 13.5743 20.8355 13.0443 20.8347 12.492L20.8197 2.0795C20.8189 1.5272 20.5987 0.997802 20.2076 0.607802C19.8165 0.217802 19.2865 -0.000797812 18.7342 2.18808e-06Z",
                          fill: "#170D07",
                        }),
                      ],
                    }),
                    i ? "copied!" : "copy address",
                  ],
                },
                i ? "copied" : "copy"
              ),
            }),
          ],
        }),
      ],
    }),
  });
}
function Lx() {
  const i = [0.16, 1, 0.3, 1],
    l = {
      hidden: {},
      show: { transition: { staggerChildren: 0.35, delayChildren: 0.2 } },
    },
    u = {
      hidden: { opacity: 0, y: 26, scale: 0.98 },
      show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 1.4, ease: i },
      },
    },
    o = {
      hidden: { opacity: 0, x: -40, rotate: -3, scale: 0.98 },
      show: {
        opacity: 1,
        x: 0,
        rotate: 0,
        scale: 1,
        transition: { duration: 1.5, ease: i },
      },
    },
    c = {
      hidden: { opacity: 0, x: 40, rotate: 3, scale: 0.98 },
      show: {
        opacity: 1,
        x: 0,
        rotate: 0,
        scale: 1,
        transition: { duration: 1.5, ease: i },
      },
    };
  return M.jsxs(W.div, {
    className: "md:pt-10 md:pb-10 pb-5 pt-14 md:px-0 px-5",
    variants: l,
    initial: "hidden",
    whileInView: "show",
    viewport: { once: !0, amount: 0.25 },
    children: [
      M.jsx(W.img, {
        src: "/images/footer-h.png",
        alt: "",
        className:
          "md:w-[70%] w-full md:scale-100 scale-150 mx-auto md:translate-x-0 translate-x-2",
        variants: u,
      }),
      M.jsxs(W.p, {
        className:
          "md:w-[40%] mx-auto text-center md:mt-5 mt-10 text-white md:text-xl text-2xl",
        variants: o,
        children: [
          "DISCLAIMER:",
          M.jsx("br", {}),
          M.jsx("br", {}),
          "KOBI is a meme-based digital asset created for entertainment and community purposes only. It has no intrinsic value and should not be considered financial advice or an investment.",
        ],
      }),
      M.jsx(W.p, {
        className: "text-[#FFDD00] text-center mt-5 md:text-base text-lg",
        variants: c,
        children: "© 2026 KOBI . All rights reserved.",
      }),
    ],
  });
}
function Hx() {
  const i = {
      hidden: {},
      show: { transition: { staggerChildren: 0.5, delayChildren: 0.25 } },
    },
    l = {
      hidden: { opacity: 0, y: 24, scale: 0.98 },
      show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      },
    };
  return M.jsx("div", {
    className: "hero md:h-[67vw] h-[77vh]",
    children: M.jsxs(W.div, {
      className: "md:flex hidden items-center social_main",
      variants: i,
      initial: "hidden",
      whileInView: "show",
      viewport: { once: !0, amount: 0.3 },
      children: [
        M.jsx(W.a, {
          href: "https://x.com/Kobicatofficial",
          variants: l,
          children: M.jsxs("div", {
            className: "social_box",
            children: [
              M.jsx("div", {
                children: M.jsx("img", { src: "/images/x-b.png", alt: "" }),
              }),
              M.jsxs("div", {
                children: [
                  M.jsxs("h3", {
                    children: ["follow us", M.jsx("br", {}), "on our twitter"],
                  }),
                  M.jsx("p", { children: "@Kobicatofficial" }),
                ],
              }),
            ],
          }),
        }),
        M.jsx(W.a, {
          href: "",
          variants: l,
          children: M.jsxs("div", {
            className: "social_box_2",
            children: [
              M.jsx("div", {
                children: M.jsx("img", { src: "/images/t-b.png", alt: "" }),
              }),
              M.jsxs("div", {
                children: [
                  M.jsxs("h3", {
                    children: [
                      "official telegram",
                      M.jsx("br", {}),
                      "join us on our",
                    ],
                  }),
                  M.jsx("p", { children: "@Kobicatofficial" }),
                ],
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
function qx() {
  const i = [0.22, 1, 0.36, 1],
    l = {
      hidden: {},
      show: { transition: { staggerChildren: 0.18, delayChildren: 0.12 } },
    },
    u = {
      hidden: { opacity: 0, y: 26 },
      show: { opacity: 1, y: 0, transition: { duration: 1, ease: i } },
    },
    o = {
      hidden: { opacity: 0, y: 28, scale: 0.98 },
      show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 1.05, ease: i },
      },
    },
    c = {
      hidden: { opacity: 0, scale: 0.92 },
      show: { opacity: 1, scale: 1, transition: { duration: 1.3, ease: i } },
    };
  return M.jsxs("section", {
    className:
      "bg-linear-to-b to-[#6B00CD] from-[#7CC8FF] text-white md:pt-[8vw] pt-32 -mt-24 relative",
    id: "howtobuy",
    children: [
      M.jsxs("div", {
        children: [
          M.jsx("img", {
            src: "/images/cloud.png",
            alt: "",
            className:
              "md:w-[15vw] w-40 absolute md:-left-16 -left-10 md:top-40 top-32 animate-cloud-lr pointer-events-none",
          }),
          M.jsx("img", {
            src: "/images/cloud.png",
            alt: "",
            className:
              "md:w-[12vw] w-20 absolute md:-right-16 -right-10 top-60 animate-cloud-rl pointer-events-none",
          }),
          M.jsx("img", {
            src: "/images/cloud.png",
            alt: "",
            className:
              "md:w-[15vw] w-24 md:block hidden absolute md:-left-16 -left-10 bottom-0 animate-cloud-lr pointer-events-none",
          }),
          M.jsx("img", {
            src: "/images/cloud.png",
            alt: "",
            className:
              "md:w-[12vw] w-20 md:block hidden absolute md:-right-16 -right-10 bottom-20 animate-cloud-rl pointer-events-none",
          }),
        ],
      }),
      M.jsxs(W.div, {
        className: "md:w-[50%] md:px-0 px-5 mx-auto",
        variants: l,
        initial: "hidden",
        whileInView: "show",
        viewport: { once: !0, amount: 0.25 },
        children: [
          M.jsx(W.img, {
            variants: u,
            src: "/images/howtobuy-h.png",
            alt: "",
            className: "relative z-10",
          }),
          M.jsx(W.a, {
            variants: u,
            href: "",
            whileHover: { scale: 1.03 },
            whileTap: { scale: 0.98 },
            transition: { duration: 0.35, ease: i },
            children: M.jsx("img", {
              src: "/images/buy-kobi.png",
              alt: "",
              className: "md:w-[15vw] w-64 mx-auto",
            }),
          }),
        ],
      }),
      M.jsx(W.img, {
        src: "/images/howtobuy-main.png",
        alt: "",
        className: "md:block hidden -mt-[10vw]",
        variants: c,
        initial: "hidden",
        whileInView: "show",
        viewport: { once: !0, amount: 0.2 },
      }),
      M.jsx(W.img, {
        src: "/images/howtobuy-main-mobile.png",
        alt: "",
        className: "md:hidden block",
        variants: c,
        initial: "hidden",
        whileInView: "show",
        viewport: { once: !0, amount: 0.2 },
      }),
      M.jsxs(W.div, {
        className:
          "grid md:grid-cols-2 gap-5 md:gap-10 mx-auto md:w-[50%] md:-mt-[25vw] -mt-72 md:px-0 px-5",
        variants: l,
        initial: "hidden",
        whileInView: "show",
        viewport: { once: !0, amount: 0.2 },
        children: [
          M.jsxs(W.div, {
            variants: o,
            children: [
              M.jsx(W.a, {
                href: "#",
                whileHover: { y: -2, scale: 1.01 },
                whileTap: { scale: 0.98 },
                transition: { duration: 0.35, ease: i },
                children: M.jsx("img", { src: "/images/buy-1.png", alt: "" }),
              }),
              M.jsxs(W.ul, {
                className:
                  "bg-[#BA6EFF] p-5 border-3 border-black shadow-[0px_3px_0px_0px_rgba(0,0,0,1)] rounded-2xl md:mt-5 mt-3 list-disc pl-10",
                initial: { opacity: 0, y: 18 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0, amount: 0.3 },
                transition: { duration: 1, ease: i, delay: 0.1 },
                children: [
                  M.jsx("li", { children: "go to Toshimart " }),
                  M.jsx("li", { children: "connect wallet (base network)" }),
                  M.jsx("li", {
                    children:
                      "make sure you have Base eth (gas fees) and Toshi for the swap ",
                  }),
                  M.jsx("li", { children: "find KOBI the CAT" }),
                  M.jsx("li", { children: "Buy with Toshi on Base" }),
                  M.jsx("li", { children: "You're in" }),
                ],
              }),
            ],
          }),
          M.jsxs(W.div, {
            variants: o,
            children: [
              M.jsx(W.a, {
                href: "#",
                whileHover: { y: -2, scale: 1.01 },
                whileTap: { scale: 0.98 },
                transition: { duration: 0.35, ease: i },
                children: M.jsx("img", { src: "/images/buy-2.png", alt: "" }),
              }),
              M.jsxs(W.ul, {
                className:
                  "bg-[#BA6EFF] p-5 border-3 border-black shadow-[0px_3px_0px_0px_rgba(0,0,0,1)] rounded-2xl md:mt-5 mt-3 list-disc pl-10",
                initial: { opacity: 0, y: 18 },
                whileInView: { opacity: 1, y: 0 },
                viewport: { once: !0, amount: 0.3 },
                transition: { duration: 1, ease: i, delay: 0.15 },
                children: [
                  M.jsx("li", { children: "Go to UNISWAP" }),
                  M.jsx("li", {
                    children: "Connect your wallet (Base network)",
                  }),
                  M.jsx("li", { children: "Search for KOBI the CAT" }),
                  M.jsx("li", { children: "Buy using ETH on Base" }),
                  M.jsx("li", { children: "You’re in 😼👑" }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Yx() {
  const i = [0.16, 1, 0.3, 1],
    l = {
      hidden: {},
      show: { transition: { staggerChildren: 0.35, delayChildren: 0.2 } },
    },
    u = {
      hidden: { opacity: 0, x: 45, rotate: 4, scale: 0.96 },
      show: {
        opacity: 1,
        x: 0,
        rotate: 0,
        scale: 1,
        transition: { duration: 1.4, ease: i },
      },
    },
    o = {
      y: [0, -14, 0],
      transition: { duration: 7.5, repeat: 1 / 0, ease: "easeInOut" },
    };
  return M.jsx("section", {
    className: "join text-white md:-mt-20 -mt-10",
    children: M.jsxs("div", {
      className:
        "grid md:grid-cols-2 gap-10 md:px-[10vw] px-5 md:pt-[10vw] pt-20 md:pb-[5vw] pb-14",
      children: [
        M.jsx(W.div, {
          initial: { opacity: 0, y: 50, rotate: -4, scale: 0.95 },
          whileInView: { opacity: 1, y: 0, rotate: 0, scale: 1 },
          viewport: { once: !0, amount: 0.25 },
          transition: { duration: 1.6, ease: i },
          children: M.jsx(W.img, {
            src: "/images/join-main.png",
            alt: "",
            className: "md:w-[85%] scale-125",
            animate: o,
          }),
        }),
        M.jsxs(W.div, {
          className: "flex flex-col justify-center",
          variants: l,
          initial: "hidden",
          whileInView: "show",
          viewport: { once: !0, amount: 0.25 },
          children: [
            M.jsx(W.img, {
              src: "/images/join-h.png",
              alt: "",
              className: "md:-translate-x-10 -translate-x-1",
              variants: u,
            }),
            M.jsxs(W.p, {
              className: "md:text-xl text-2xl mb-5 md:text-start text-center",
              variants: u,
              children: [
                "Launched on Toshimart. ",
                M.jsx("br", {}),
                " Built on Base. ",
                M.jsx("br", {}),
                "Powered by community. ",
                M.jsx("br", {}),
                "The throne is empty.",
                M.jsx("br", {}),
                "KOBI. ",
                M.jsx("br", {}),
                "Sit.",
              ],
            }),
            M.jsx(W.a, {
              href: "",
              variants: u,
              whileHover: {
                y: -2,
                scale: 1.03,
                transition: { duration: 0.45 },
              },
              whileTap: { scale: 0.98 },
              children: M.jsx("img", {
                src: "/images/join-btn.png",
                alt: "",
                className: "md:w-[15vw] w-66 mx-auto md:mx-0",
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
var Zs = {},
  Ay;
function Gx() {
  if (Ay) return Zs;
  Ay = 1;
  function i(d) {
    if (typeof window > "u") return;
    const h = document.createElement("style");
    return (
      h.setAttribute("type", "text/css"),
      (h.innerHTML = d),
      document.head.appendChild(h),
      d
    );
  }
  Object.defineProperty(Zs, "__esModule", { value: !0 });
  var l = uu();
  function u(d) {
    return d && typeof d == "object" && "default" in d ? d : { default: d };
  }
  var o = u(l);
  i(`.rfm-marquee-container {
  overflow-x: hidden;
  display: flex;
  flex-direction: row;
  position: relative;
  width: var(--width);
  transform: var(--transform);
}
.rfm-marquee-container:hover div {
  animation-play-state: var(--pause-on-hover);
}
.rfm-marquee-container:active div {
  animation-play-state: var(--pause-on-click);
}

.rfm-overlay {
  position: absolute;
  width: 100%;
  height: 100%;
}
.rfm-overlay::before, .rfm-overlay::after {
  background: linear-gradient(to right, var(--gradient-color), rgba(255, 255, 255, 0));
  content: "";
  height: 100%;
  position: absolute;
  width: var(--gradient-width);
  z-index: 2;
  pointer-events: none;
  touch-action: none;
}
.rfm-overlay::after {
  right: 0;
  top: 0;
  transform: rotateZ(180deg);
}
.rfm-overlay::before {
  left: 0;
  top: 0;
}

.rfm-marquee {
  flex: 0 0 auto;
  min-width: var(--min-width);
  z-index: 1;
  display: flex;
  flex-direction: row;
  align-items: center;
  animation: scroll var(--duration) linear var(--delay) var(--iteration-count);
  animation-play-state: var(--play);
  animation-delay: var(--delay);
  animation-direction: var(--direction);
}
@keyframes scroll {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-100%);
  }
}

.rfm-initial-child-container {
  flex: 0 0 auto;
  display: flex;
  min-width: auto;
  flex-direction: row;
  align-items: center;
}

.rfm-child {
  transform: var(--transform);
}`);
  const c = l.forwardRef(function (
    {
      style: h = {},
      className: y = "",
      autoFill: g = !1,
      play: p = !0,
      pauseOnHover: v = !1,
      pauseOnClick: S = !1,
      direction: T = "left",
      speed: O = 50,
      delay: j = 0,
      loop: L = 0,
      gradient: X = !1,
      gradientColor: q = "white",
      gradientWidth: Y = 200,
      onFinish: U,
      onCycleComplete: F,
      onMount: k,
      children: lt,
    },
    $
  ) {
    const [tt, At] = l.useState(0),
      [Vt, ne] = l.useState(0),
      [zt, ge] = l.useState(1),
      [se, ae] = l.useState(!1),
      R = l.useRef(null),
      H = $ || R,
      K = l.useRef(null),
      at = l.useCallback(() => {
        if (K.current && H.current) {
          const et = H.current.getBoundingClientRect(),
            yt = K.current.getBoundingClientRect();
          let Nt = et.width,
            bt = yt.width;
          (T === "up" || T === "down") && ((Nt = et.height), (bt = yt.height)),
            ge(g && Nt && bt && bt < Nt ? Math.ceil(Nt / bt) : 1),
            At(Nt),
            ne(bt);
        }
      }, [g, H, T]);
    l.useEffect(() => {
      if (se && (at(), K.current && H.current)) {
        const et = new ResizeObserver(() => at());
        return (
          et.observe(H.current),
          et.observe(K.current),
          () => {
            et && et.disconnect();
          }
        );
      }
    }, [at, H, se]),
      l.useEffect(() => {
        at();
      }, [at, lt]),
      l.useEffect(() => {
        ae(!0);
      }, []),
      l.useEffect(() => {
        typeof k == "function" && k();
      }, []);
    const ct = l.useMemo(
        () => (g ? (Vt * zt) / O : Vt < tt ? tt / O : Vt / O),
        [g, tt, Vt, zt, O]
      ),
      x = l.useMemo(
        () =>
          Object.assign(Object.assign({}, h), {
            "--pause-on-hover": !p || v ? "paused" : "running",
            "--pause-on-click": !p || (v && !S) || S ? "paused" : "running",
            "--width": T === "up" || T === "down" ? "100vh" : "100%",
            "--transform":
              T === "up"
                ? "rotate(-90deg)"
                : T === "down"
                ? "rotate(90deg)"
                : "none",
          }),
        [h, p, v, S, T]
      ),
      _ = l.useMemo(
        () => ({
          "--gradient-color": q,
          "--gradient-width": typeof Y == "number" ? `${Y}px` : Y,
        }),
        [q, Y]
      ),
      G = l.useMemo(
        () => ({
          "--play": p ? "running" : "paused",
          "--direction": T === "left" ? "normal" : "reverse",
          "--duration": `${ct}s`,
          "--delay": `${j}s`,
          "--iteration-count": L ? `${L}` : "infinite",
          "--min-width": g ? "auto" : "100%",
        }),
        [p, T, ct, j, L, g]
      ),
      Z = l.useMemo(
        () => ({
          "--transform":
            T === "up"
              ? "rotate(90deg)"
              : T === "down"
              ? "rotate(-90deg)"
              : "none",
        }),
        [T]
      ),
      st = l.useCallback(
        (et) =>
          [...Array(Number.isFinite(et) && et >= 0 ? et : 0)].map((yt, Nt) =>
            o.default.createElement(
              l.Fragment,
              { key: Nt },
              l.Children.map(lt, (bt) =>
                o.default.createElement(
                  "div",
                  { style: Z, className: "rfm-child" },
                  bt
                )
              )
            )
          ),
        [Z, lt]
      );
    return se
      ? o.default.createElement(
          "div",
          { ref: H, style: x, className: "rfm-marquee-container " + y },
          X &&
            o.default.createElement("div", {
              style: _,
              className: "rfm-overlay",
            }),
          o.default.createElement(
            "div",
            {
              className: "rfm-marquee",
              style: G,
              onAnimationIteration: F,
              onAnimationEnd: U,
            },
            o.default.createElement(
              "div",
              { className: "rfm-initial-child-container", ref: K },
              l.Children.map(lt, (et) =>
                o.default.createElement(
                  "div",
                  { style: Z, className: "rfm-child" },
                  et
                )
              )
            ),
            st(zt - 1)
          ),
          o.default.createElement(
            "div",
            { className: "rfm-marquee", style: G },
            st(zt)
          )
        )
      : null;
  });
  return (Zs.default = c), Zs;
}
var Xx = Gx();
const Kx = V1(Xx);
function Zx() {
  const i = [0.22, 1, 0.36, 1],
    l = {
      hidden: { opacity: 0, y: 26 },
      show: { opacity: 1, y: 0, transition: { duration: 1.05, ease: i } },
    },
    u = {
      y: [0, -10, 0],
      transition: { duration: 5.5, repeat: 1 / 0, ease: "easeInOut" },
    };
  return M.jsxs("section", {
    className: "text-white md:-mt-[7vw] mt-16 relative z-50",
    children: [
      M.jsx("img", {
        src: "/images/cloud.png",
        alt: "",
        className:
          "md:w-[10vw] w-20 absolute top-[40%] md:top-40 animate-cloud-lr pointer-events-none",
      }),
      M.jsx("img", {
        src: "/images/cloud.png",
        alt: "",
        className:
          "md:w-[10vw] w-20 absolute top-[20%] animate-cloud-rl pointer-events-none",
      }),
      M.jsx(W.div, {
        variants: l,
        className: "md:mt-10 md:mb-20 mb-8",
        children: M.jsx(W.img, {
          src: "/images/meet-h.png",
          alt: "",
          className: "w-full md:w-[40%] mx-auto mb-6",
          whileHover: { scale: 1.01 },
          transition: { duration: 0.35, ease: i },
        }),
      }),
      M.jsx(W.img, {
        src: "/images/meet-main.png",
        alt: "meet",
        className: "md:w-[70%] w-[90%] mx-auto md:-mt-10 md:block hidden",
        initial: { opacity: 0, y: 26 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: !0, amount: 0.2 },
        transition: { duration: 1.1, ease: i },
        animate: u,
      }),
      M.jsx(W.img, {
        src: "/images/meet-main-mobile.png",
        alt: "meet",
        className: "md:w-[70%] w-[87%] mx-auto md:-mt-10 mt-5 md:hidden block",
        initial: { opacity: 0, y: 26 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: !0, amount: 0.2 },
        transition: { duration: 1.1, ease: i },
        animate: u,
      }),
      M.jsx(W.img, {
        src: "/images/meet-c.png",
        alt: "",
        className: "absolute bottom-0 left-10 md:w-60 w-20 md:block hidden",
        initial: { opacity: 0, x: -18 },
        whileInView: { opacity: 1, x: 0 },
        viewport: { once: !0, amount: 0.2 },
        transition: { duration: 1, ease: i },
      }),
      M.jsx(W.div, {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: !0, amount: 0.2 },
        transition: { duration: 1, ease: i },
        children: M.jsx(Kx, {
          className:
            "bg-[#FFDA1B] border-y-2 border-black md:pt-3 pt-1 md:pb-1 -rotate-3 -mt-20 md:-mt-26",
          children: [1, 2, 3, 4, 5, 6, 7, 8].map((o, c) =>
            M.jsx(
              "img",
              {
                src: "/images/slide.png",
                alt: "",
                className: "md:w-[20vw] w-60 mx-3",
              },
              c
            )
          ),
        }),
      }),
    ],
  });
}
function Qx() {
  const i = [0.22, 1, 0.36, 1],
    l = {
      hidden: { opacity: 0, y: -18, scale: 0.98 },
      show: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
          duration: 1,
          ease: i,
          staggerChildren: 0.5,
          delayChildren: 0.08,
        },
      },
    },
    u = {
      hidden: { opacity: 0, y: -10 },
      show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: i } },
    },
    o = { y: -2, transition: { duration: 0.2, ease: "easeOut" } };
  return M.jsx("div", {
    className: "",
    children: M.jsxs(W.nav, {
      variants: l,
      initial: "hidden",
      animate: "show",
      className:
        "bg-[#FAFDFF] md:pl-[2vw] md:pr-5 pr-2 rounded-full flex md:items-center justify-between fixed z-999 left-1/2 -translate-x-1/2 md:top-5 top-2 mt-5 md:w-[55%] w-[85%] md:border-4 border-3 border-black shadow-[0px_3px_0px_0px_rgba(0,0,0,1)]",
      children: [
        M.jsx(W.div, {
          variants: u,
          className: "md:flex hidden items-center gap-5 text-lg",
          children: [
            { href: "#about", label: "about" },
            { href: "#howtobuy", label: "how to buy" },
            { href: "#roadmap", label: "roadmap" },
          ].map((c) =>
            M.jsx(
              W.a,
              {
                href: c.href,
                variants: u,
                whileHover: o,
                whileTap: { scale: 0.98 },
                children: c.label,
              },
              c.href
            )
          ),
        }),
        M.jsx(W.div, {
          variants: u,
          whileHover: { rotate: -2, scale: 1.03 },
          whileTap: { scale: 0.98 },
          children: M.jsx("img", {
            src: "/images/logo.png",
            alt: "logo",
            className: "md:w-[4vw] w-12 translate-y-1 scale-[1.8]",
          }),
        }),
        M.jsxs(W.div, {
          variants: u,
          className: "flex items-center gap-2",
          children: [
            M.jsx(W.a, {
              href: "#",
              variants: u,
              whileHover: o,
              whileTap: { scale: 0.96 },
              children: M.jsx("img", {
                src: "/images/t.png",
                alt: "",
                className: "md:w-[3vw] w-9",
              }),
            }),
            M.jsx(W.a, {
              href: "https://x.com/Kobicatofficial",
              variants: u,
              whileHover: o,
              whileTap: { scale: 0.96 },
              children: M.jsx("img", {
                src: "/images/x.png",
                alt: "",
                className: "md:w-[3vw] w-9",
              }),
            }),
            M.jsx(W.a, {
              href: "/KOBI_Whitepaper_EDITABLE.pdf",
              target: "_blank",
              variants: u,
              whileHover: {
                y: -2,
                scale: 1.02,
                transition: { duration: 0.22, ease: i },
              },
              whileTap: { scale: 0.98 },
              children: M.jsx("img", {
                src: "/images/buy.png",
                alt: "",
                className: "md:w-[10vw] w-28",
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
function Jx() {
  const i = [0.16, 1, 0.3, 1],
    l = {
      hidden: {},
      show: { transition: { staggerChildren: 0.55, delayChildren: 0.3 } },
    },
    u = {
      hidden: { opacity: 0, y: 40, rotate: -10, scale: 0.88 },
      show: {
        opacity: 1,
        y: 0,
        rotate: 0,
        scale: 1,
        transition: { duration: 1.6, ease: i },
      },
    },
    o = {
      hidden: { opacity: 0, x: -60, rotate: -6, scale: 0.95 },
      show: {
        opacity: 1,
        x: 0,
        rotate: 0,
        scale: 1,
        transition: { duration: 1.7, ease: i },
      },
    };
  return M.jsxs("section", {
    className: "md:py-[5vw] py-10 md:mt-0 mt-8 md:px-[10vw] px-5 relative ",
    id: "roadmap",
    children: [
      M.jsx("img", {
        src: "/images/roadmap-h.png",
        alt: "",
        className: "md:w-[90%] md:hidden block",
      }),
      M.jsx("img", {
        src: "/images/cloud.png",
        alt: "",
        className:
          "md:w-[10vw] w-28 absolute -left-10 top-[50%] animate-cloud-lr pointer-events-none",
      }),
      M.jsx("img", {
        src: "/images/cloud.png",
        alt: "",
        className:
          "md:w-[8vw] w-20 absolute -right-10 bottom-60 animate-cloud-rl pointer-events-none",
      }),
      M.jsxs("div", {
        className: "grid md:grid-cols-12 grid-cols-1 gap-5 md:gap-10",
        children: [
          M.jsxs("div", {
            className:
              "flex flex-col justify-center items-center col-span-full md:col-span-5 md:order-1 order-2",
            children: [
              M.jsx(W.img, {
                src: "/images/roadmap-h.png",
                alt: "",
                className: "w-[90%] md:block hidden",
                variants: o,
                initial: "hidden",
                whileInView: "show",
                viewport: { once: !0, amount: 0.25 },
              }),
              M.jsxs(W.div, {
                className: "flex flex-col justify-center items-center",
                variants: l,
                initial: "hidden",
                whileInView: "show",
                viewport: { once: !0, amount: 0.25 },
                children: [
                  M.jsx(W.img, {
                    src: "/images/phase-1.png",
                    alt: "",
                    className: "md:w-[80%]",
                    variants: u,
                    whileHover: {
                      rotate: 1.5,
                      scale: 1.02,
                      transition: { duration: 0.5 },
                    },
                  }),
                  M.jsx(W.img, {
                    src: "/images/phase-2.png",
                    alt: "",
                    className: "md:w-[80%] md:-mt-10 -mt-5 md:ml-[20vw]",
                    variants: u,
                    whileHover: {
                      rotate: -1.5,
                      scale: 1.02,
                      transition: { duration: 0.5 },
                    },
                  }),
                  M.jsx(W.img, {
                    src: "/images/phase-3.png",
                    alt: "",
                    className: "md:w-[80%] md:ml-0 -ml-4 md:-mt-10",
                    variants: u,
                    whileHover: {
                      rotate: 1.5,
                      scale: 1.02,
                      transition: { duration: 0.5 },
                    },
                  }),
                ],
              }),
            ],
          }),
          M.jsx("div", {
            className:
              "md:col-span-7 col-span-full md:order-2 order-1 overflow-hidden",
            children: M.jsx(W.img, {
              src: "/images/roadmap-main.png",
              alt: "",
              initial: { opacity: 0, y: -60, scale: 0.96 },
              whileInView: { opacity: 1, y: 0, scale: 1 },
              viewport: { once: !0, amount: 0.2 },
              animate: { y: [0, 28, 0] },
              transition: {
                opacity: { duration: 3.6, ease: [0.16, 1, 0.3, 1] },
                scale: { duration: 3.6, ease: [0.16, 1, 0.3, 1] },
                y: { duration: 7.5, repeat: 1 / 0, ease: "easeInOut" },
              },
              className: "w-full",
            }),
          }),
        ],
      }),
    ],
  });
}
function kx() {
  return M.jsxs("div", {
    children: [
      M.jsx(Qx, {}),
      M.jsx(Hx, {}),
      M.jsx(Ux, {}),
      M.jsx(_x, {}),
      M.jsx(Zx, {}),
      M.jsx(Bx, {}),
      M.jsx(qx, {}),
      M.jsx(Jx, {}),
      M.jsx(Yx, {}),
      M.jsx(Lx, {}),
    ],
  });
}
G1.createRoot(document.getElementById("root")).render(
  M.jsx(it.StrictMode, { children: M.jsx(kx, {}) })
);
