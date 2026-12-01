function f({ element: s, config: e, result: t, debug: l }) {
  l && (console.log("Validation Debugging:"), console.log(`Element: ${s}`), console.log("Configuration:", e), console.log(`Result: ${t.isValid}`), t.isValid || console.log(`Error: ${t.errorMessage}`));
}
function g(s, e) {
  return e && typeof e == "function" && e(s), s;
}
function V({ element: s, config: e = {}, callback: t = null, debug: l = !1 }) {
  var a, o, d, c, m, h, M, p;
  const u = {
    required: "The value is required.",
    invalid: "The value must be a valid number.",
    positive: "The value must be positive.",
    negative: "The value must be negative.",
    integer: "The value must be an integer.",
    min: `The value must be greater than or equal to ${e.min}.`,
    max: `The value must be less than or equal to ${e.max}.`,
    length: `The value must have exactly ${e.length} digits.`
  };
  let i = !0, r = null;
  if (e.required && (s == null || s === "") && (i = !1, r = ((a = e.customMessage) == null ? void 0 : a.required) || u.required), i && isNaN(Number(s)) && (i = !1, r = ((o = e.customMessage) == null ? void 0 : o.invalid) || u.invalid), i && e.positive && Number(s) <= 0 && (i = !1, r = ((d = e.customMessage) == null ? void 0 : d.positive) || u.positive), i && e.negative && Number(s) >= 0 && (i = !1, r = ((c = e.customMessage) == null ? void 0 : c.negative) || u.negative), i && e.integer && !Number.isInteger(Number(s)) && (i = !1, r = ((m = e.customMessage) == null ? void 0 : m.integer) || u.integer), i && e.min !== void 0 && Number(s) < e.min && (i = !1, r = ((h = e.customMessage) == null ? void 0 : h.min) || u.min), i && e.max !== void 0 && Number(s) > e.max && (i = !1, r = ((M = e.customMessage) == null ? void 0 : M.max) || u.max), i && e.length !== void 0 && String(s).replace(".", "").length !== e.length && (i = !1, r = ((p = e.customMessage) == null ? void 0 : p.length) || u.length), i && typeof e.customValidation == "function") {
    const v = e.customValidation(Number(s));
    v.isValid || (i = !1, r = v.errorMessage);
  }
  const n = { isValid: i, errorMessage: r };
  return f({ element: s, config: e, result: n, debug: l }), g(n, t);
}
function E({ element: s, config: e = {}, callback: t = null, debug: l = !1 }) {
  var d, c, m;
  const u = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, i = /^[^\s@]+@(?!gmail\.com|yahoo\.com|outlook\.com)(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/, r = {
    corporate: "The email must be associated with your company domain. Personal email providers such as Gmail, Yahoo, or Outlook are not permitted",
    invalid: "Please enter a valid email address",
    required: "This field is required"
  };
  let n = !0, a = null;
  if (e.required && !s.trim() && (n = !1, a = ((d = e.customMessage) == null ? void 0 : d.required) || r.required), n && s && !u.test(s) && (n = !1, a = ((c = e.customMessage) == null ? void 0 : c.invalid) || r.invalid), n && e.type === "corporate" && !i.test(s) && (n = !1, a = ((m = e.customMessage) == null ? void 0 : m.corporate) || r.corporate), n && e.customValidation) {
    const h = e.customValidation(s);
    h.isValid || (n = !1, a = h.errorMessage);
  }
  const o = { isValid: n, errorMessage: a };
  return f({ element: s, config: e, result: o, debug: l }), g(o, t);
}
function q({ element: s, config: e = {}, callback: t = null, debug: l = !1 }) {
  var a, o, d, c;
  const u = {
    required: "This field is required",
    minLength: `The field must be at least ${e.minLength} characters long`,
    maxLength: `The field cannot be longer than ${e.maxLength} characters`,
    pattern: "The field format is invalid"
  };
  let i = !0, r = null;
  if (e.required && (!s || s.trim() === "") && (i = !1, r = ((a = e.customMessage) == null ? void 0 : a.required) || u.required), i && e.minLength && s.length < e.minLength && (i = !1, r = ((o = e.customMessage) == null ? void 0 : o.minLength) || u.minLength), i && e.maxLength && s.length > e.maxLength && (i = !1, r = ((d = e.customMessage) == null ? void 0 : d.maxLength) || u.maxLength), i && e.pattern && !e.pattern.test(s) && (i = !1, r = ((c = e.customMessage) == null ? void 0 : c.pattern) || u.pattern), i && e.customValidation) {
    const m = e.customValidation(s);
    m.isValid || (i = !1, r = m.errorMessage);
  }
  const n = { isValid: i, errorMessage: r };
  return f({ element: s, config: e, result: n, debug: l }), g(n, t);
}
function y({ element: s, config: e = {}, callback: t = null, debug: l = !1 }) {
  var a, o;
  const u = {
    required: "Please select a valid option.",
    customValidation: "The selected option is not allowed."
  };
  let i = !0, r = null;
  if (e.required && (!s || s === "") && (i = !1, r = ((a = e.customMessage) == null ? void 0 : a.required) || u.required), i && e.customValidation) {
    const d = e.customValidation(s);
    d.isValid || (i = !1, r = d.errorMessage || ((o = e.customMessage) == null ? void 0 : o.customValidation) || u.customValidation);
  }
  const n = { isValid: i, errorMessage: r };
  return f({ element: s, config: e, result: n, debug: l }), g(n, t);
}
function N({ elements: s, config: e = {}, callback: t = null, debug: l = !1 }) {
  const { minRequired: u = 1, customMessage: i = {} } = e;
  let n = Array.from(s).filter((d) => d.checked).length >= u, a = n ? null : i.minRequired || `Please select at least ${u} options.`;
  const o = { isValid: n, errorMessage: a };
  return l && f({
    element: s,
    // Providing NodeList as 'element' for debugging context
    config: e,
    result: o,
    debug: l
  }), g(o, t);
}
function L({ elements: s, config: e = {}, callback: t = null, debug: l = !1 }) {
  const { customMessage: u = {} } = e;
  let r = Array.from(s).filter((o) => o.checked).length > 0, n = r ? null : u.required || "Please select an option.";
  const a = { isValid: r, errorMessage: n };
  return l && f({
    element: s,
    // Providing NodeList as 'element' for debugging context
    config: e,
    result: a,
    debug: l
  }), g(a, t);
}
function T({ element: s, config: e = {}, callback: t = null, debug: l = !1 }) {
  const { required: u = !0, allowedTypes: i = [], maxSize: r, customMessage: n = {} } = e;
  let a = !0, o = null;
  u && !s && (a = !1, o = n.required || "Please select a file."), a && s && i.length > 0 && !i.includes(s.type) && (a = !1, o = n.type || "Invalid file type. Please upload a valid file format."), a && s && r && s.size > r && (a = !1, o = n.size || `File size should not exceed ${r / 1024 / 1024}MB.`);
  const d = { isValid: a, errorMessage: o };
  return l && f({
    element: s,
    // File object as 'element' for debugging context
    config: e,
    result: d,
    debug: l
  }), g(d, t);
}
function $({ element: s, config: e = {}, callback: t = null, debug: l = !1 }) {
  const { step: u, customValidation: i, customMessage: r = {} } = e, n = e.min ?? 0;
  let a = V({ element: s, config: { ...e, customValidation: void 0 } });
  if (a.isValid && u > 0 && s !== "" && s !== null && s !== void 0) {
    const o = (Number(s) - n) / u;
    Math.abs(o - Math.round(o)) > 1e-9 && (a = {
      isValid: !1,
      errorMessage: r.step || `The value must be a multiple of ${u}, counting from ${n}.`
    });
  }
  if (a.isValid && typeof i == "function") {
    const o = i(Number(s));
    o.isValid || (a = { isValid: !1, errorMessage: o.errorMessage });
  }
  return f({ element: s, config: e, result: a, debug: l }), g(a, t);
}
const x = {
  group: "c--form-group-a",
  // wraps label + control + error message
  input: "c--form-input-a",
  // wrapper that receives the --error / --valid modifiers
  file: "c--form-file-a",
  // file inputs receive the modifiers directly
  range: "c--form-range-a",
  // wraps a range input + its live value (`__title`), receives the modifiers
  error: "c--form-error-a"
  // element that shows the error message
};
class S {
  constructor({
    element: e,
    fields: t,
    submitButtonSelector: l = null,
    beforeSubmit: u = null,
    onSubmit: i = null,
    onError: r = null,
    validators: n = {},
    classNames: a = {}
  }) {
    if (!e) throw new Error("A form element is required.");
    this.fields = t || [], this.beforeSubmit = u, this.onSubmit = i, this.onError = r, this.classNames = { ...x, ...a }, this.DOM = {
      form: e,
      // scoped to the form (important when multiple forms exist)
      submitButton: this.resolveSubmitButton(e, l)
    }, this.validators = {
      isString: q,
      isEmail: E,
      isNumber: V,
      isSelect: y,
      isCheckbox: N,
      isRadio: L,
      isFile: T,
      isRange: $,
      ...n
    }, this._listeners = [], this.init(), this.events();
  }
  init() {
    this.initializeFields();
  }
  events() {
    this.initializeSubmit();
  }
  getValidator(e) {
    if (typeof e == "function") return e;
    if (typeof e == "string") {
      const t = this.validators[e];
      if (!t) throw new Error(`Validator "${e}" is not registered.`);
      return t;
    }
    throw new Error("validationFunction must be a function or a string key.");
  }
  // Runs one field: single input, group (checkbox/radio) or file.
  runField(e) {
    var a;
    const { element: t, elements: l, validationFunction: u, config: i } = e, r = this.getValidator(u);
    if (l) {
      const o = r({ elements: l, config: i });
      return this.updateFieldState(e, o), o;
    }
    if (!(t instanceof Element))
      throw new Error("Field must include `element` (DOM Element) or `elements` (NodeList).");
    if (t.tagName === "INPUT" && t.type === "file") {
      const o = r({ element: ((a = t.files) == null ? void 0 : a[0]) || null, config: i });
      return this.updateFieldState(e, o), o;
    }
    const n = r({ element: t.value, config: i });
    return this.updateFieldState(e, n), n;
  }
  initializeFields() {
    this.fields.forEach((e) => {
      const { element: t, elements: l, on: u } = e;
      if (t instanceof Element && t.tagName === "INPUT" && t.type === "range") {
        const { range: a } = this.classNames, o = (d) => {
          var m;
          const c = (m = t.closest(`.${a}`)) == null ? void 0 : m.querySelector(`.${a}__title`);
          c && (c.textContent = t.value), typeof e.onInput == "function" && e.onInput({ value: t.value, element: t, event: d });
        };
        t.addEventListener("input", o), this._listeners.push({ target: t, event: "input", handler: o });
      }
      if (u === null) return;
      const i = u || "blur", r = t || l && l[0];
      if (!r) throw new Error("Each field must have `element` or `elements`.");
      const n = () => this.runField(e);
      r.addEventListener(i, n), this._listeners.push({ target: r, event: i, handler: n });
    });
  }
  updateFieldState(e, t) {
    const { group: l, input: u, file: i, range: r, error: n } = this.classNames, { element: a, elements: o } = e, d = a || o && o[0];
    if (!(d instanceof Element)) return;
    const c = d.closest(`.${l}`);
    let m = c == null ? void 0 : c.querySelector(`.${n}`);
    if (!m && c && (m = document.createElement("span"), m.classList.add(n), c.appendChild(m)), o) {
      m && (m.textContent = t.isValid ? "" : t.errorMessage);
      return;
    }
    m && (m.textContent = t.isValid ? "" : t.errorMessage);
    const h = d.tagName === "INPUT" && d.type === "file", p = d.tagName === "INPUT" && d.type === "range" ? d.closest(`.${r}`) : null, v = h ? i : p ? r : u, b = h ? d : p || d.closest(`.${u}`);
    b && (b.classList.toggle(`${v}--valid`, t.isValid), b.classList.toggle(`${v}--error`, !t.isValid));
  }
  validateAllFields() {
    const e = [];
    return this.fields.forEach((t) => {
      const l = this.runField(t);
      l != null && l.isValid || e.push({ field: t, errorMessage: (l == null ? void 0 : l.errorMessage) || "Invalid field" });
    }), e;
  }
  initializeSubmit() {
    if (this.DOM.submitButton) {
      const t = (l) => {
        l.preventDefault(), this.handleValidation();
      };
      this.DOM.submitButton.addEventListener("click", t), this._listeners.push({ target: this.DOM.submitButton, event: "click", handler: t });
    }
    const e = (t) => {
      t.preventDefault(), this.handleValidation();
    };
    this.DOM.form.addEventListener("submit", e), this._listeners.push({ target: this.DOM.form, event: "submit", handler: e });
  }
  handleValidation() {
    if (this.beforeSubmit && this.beforeSubmit() === !1) return;
    const e = this.validateAllFields();
    e.length === 0 ? this.onSubmit && this.onSubmit() : this.onError && this.onError(e);
  }
  resolveSubmitButton(e, t) {
    if (!t) return null;
    if (t instanceof Element) return t;
    if (typeof t == "string") return e.querySelector(t);
    throw new Error("submitButtonSelector must be a selector string or a DOM Element.");
  }
  destroy() {
    this._listeners.forEach(({ target: e, event: t, handler: l }) => {
      e.removeEventListener(t, l);
    }), this._listeners = [];
  }
}
export {
  S as Form,
  N as isCheckbox,
  E as isEmail,
  T as isFile,
  V as isNumber,
  L as isRadio,
  $ as isRange,
  y as isSelect,
  q as isString
};
