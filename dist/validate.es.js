function c({ element: t, config: e, result: i, debug: l }) {
  l && (console.log("Validation Debugging:"), console.log(`Element: ${t}`), console.log("Configuration:", e), console.log(`Result: ${i.isValid}`), i.isValid || console.log(`Error: ${i.errorMessage}`));
}
function g(t, e) {
  return e && typeof e == "function" && e(t), t;
}
function b({ element: t, config: e = {}, callback: i = null, debug: l = !1 }) {
  var a, n, d, h, m, f, p, v;
  const o = {
    required: "The value is required.",
    invalid: "The value must be a valid number.",
    positive: "The value must be positive.",
    negative: "The value must be negative.",
    integer: "The value must be an integer.",
    min: `The value must be greater than or equal to ${e.min}.`,
    max: `The value must be less than or equal to ${e.max}.`,
    length: `The value must have exactly ${e.length} digits.`
  };
  let s = !0, r = null;
  if (e.required && (t == null || t === "") && (s = !1, r = ((a = e.customMessage) == null ? void 0 : a.required) || o.required), s && isNaN(Number(t)) && (s = !1, r = ((n = e.customMessage) == null ? void 0 : n.invalid) || o.invalid), s && e.positive && Number(t) <= 0 && (s = !1, r = ((d = e.customMessage) == null ? void 0 : d.positive) || o.positive), s && e.negative && Number(t) >= 0 && (s = !1, r = ((h = e.customMessage) == null ? void 0 : h.negative) || o.negative), s && e.integer && !Number.isInteger(Number(t)) && (s = !1, r = ((m = e.customMessage) == null ? void 0 : m.integer) || o.integer), s && e.min !== void 0 && Number(t) < e.min && (s = !1, r = ((f = e.customMessage) == null ? void 0 : f.min) || o.min), s && e.max !== void 0 && Number(t) > e.max && (s = !1, r = ((p = e.customMessage) == null ? void 0 : p.max) || o.max), s && e.length !== void 0 && String(t).replace(".", "").length !== e.length && (s = !1, r = ((v = e.customMessage) == null ? void 0 : v.length) || o.length), s && typeof e.customValidation == "function") {
    const M = e.customValidation(Number(t));
    M.isValid || (s = !1, r = M.errorMessage);
  }
  const u = { isValid: s, errorMessage: r };
  return c({ element: t, config: e, result: u, debug: l }), g(u, i);
}
function V({ element: t, config: e = {}, callback: i = null, debug: l = !1 }) {
  var d, h, m;
  const o = /^[^\s@]+@[^\s@]+\.[^\s@]+$/, s = /^[^\s@]+@(?!gmail\.com|yahoo\.com|outlook\.com)(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}$/, r = {
    corporate: "The email must be associated with your company domain. Personal email providers such as Gmail, Yahoo, or Outlook are not permitted",
    invalid: "Please enter a valid email address",
    required: "This field is required"
  };
  let u = !0, a = null;
  if (e.required && !t.trim() && (u = !1, a = ((d = e.customMessage) == null ? void 0 : d.required) || r.required), u && t && !o.test(t) && (u = !1, a = ((h = e.customMessage) == null ? void 0 : h.invalid) || r.invalid), u && e.type === "corporate" && !s.test(t) && (u = !1, a = ((m = e.customMessage) == null ? void 0 : m.corporate) || r.corporate), u && e.customValidation) {
    const f = e.customValidation(t);
    f.isValid || (u = !1, a = f.errorMessage);
  }
  const n = { isValid: u, errorMessage: a };
  return c({ element: t, config: e, result: n, debug: l }), g(n, i);
}
function q({ element: t, config: e = {}, callback: i = null, debug: l = !1 }) {
  var a, n, d, h;
  const o = {
    required: "This field is required",
    minLength: `The field must be at least ${e.minLength} characters long`,
    maxLength: `The field cannot be longer than ${e.maxLength} characters`,
    pattern: "The field format is invalid"
  };
  let s = !0, r = null;
  if (e.required && (!t || t.trim() === "") && (s = !1, r = ((a = e.customMessage) == null ? void 0 : a.required) || o.required), s && e.minLength && t.length < e.minLength && (s = !1, r = ((n = e.customMessage) == null ? void 0 : n.minLength) || o.minLength), s && e.maxLength && t.length > e.maxLength && (s = !1, r = ((d = e.customMessage) == null ? void 0 : d.maxLength) || o.maxLength), s && e.pattern && !e.pattern.test(t) && (s = !1, r = ((h = e.customMessage) == null ? void 0 : h.pattern) || o.pattern), s && e.customValidation) {
    const m = e.customValidation(t);
    m.isValid || (s = !1, r = m.errorMessage);
  }
  const u = { isValid: s, errorMessage: r };
  return c({ element: t, config: e, result: u, debug: l }), g(u, i);
}
function E({ element: t, config: e = {}, callback: i = null, debug: l = !1 }) {
  var a, n;
  const o = {
    required: "Please select a valid option.",
    customValidation: "The selected option is not allowed."
  };
  let s = !0, r = null;
  if (e.required && (!t || t === "") && (s = !1, r = ((a = e.customMessage) == null ? void 0 : a.required) || o.required), s && e.customValidation) {
    const d = e.customValidation(t);
    d.isValid || (s = !1, r = d.errorMessage || ((n = e.customMessage) == null ? void 0 : n.customValidation) || o.customValidation);
  }
  const u = { isValid: s, errorMessage: r };
  return c({ element: t, config: e, result: u, debug: l }), g(u, i);
}
function y({ elements: t, config: e = {}, callback: i = null, debug: l = !1 }) {
  const { minRequired: o = 1, customMessage: s = {} } = e;
  let u = Array.from(t).filter((d) => d.checked).length >= o, a = u ? null : s.minRequired || `Please select at least ${o} options.`;
  const n = { isValid: u, errorMessage: a };
  return l && c({
    element: t,
    // Providing NodeList as 'element' for debugging context
    config: e,
    result: n,
    debug: l
  }), g(n, i);
}
function L({ elements: t, config: e = {}, callback: i = null, debug: l = !1 }) {
  const { customMessage: o = {} } = e;
  let r = Array.from(t).filter((n) => n.checked).length > 0, u = r ? null : o.required || "Please select an option.";
  const a = { isValid: r, errorMessage: u };
  return l && c({
    element: t,
    // Providing NodeList as 'element' for debugging context
    config: e,
    result: a,
    debug: l
  }), g(a, i);
}
function x({ element: t, config: e = {}, callback: i = null, debug: l = !1 }) {
  const { required: o = !0, allowedTypes: s = [], maxSize: r, customMessage: u = {} } = e;
  let a = !0, n = null;
  o && !t && (a = !1, n = u.required || "Please select a file."), a && t && s.length > 0 && !s.includes(t.type) && (a = !1, n = u.type || "Invalid file type. Please upload a valid file format."), a && t && r && t.size > r && (a = !1, n = u.size || `File size should not exceed ${r / 1024 / 1024}MB.`);
  const d = { isValid: a, errorMessage: n };
  return l && c({
    element: t,
    // File object as 'element' for debugging context
    config: e,
    result: d,
    debug: l
  }), g(d, i);
}
function S({ element: t, config: e = {}, callback: i = null, debug: l = !1 }) {
  const { step: o, customValidation: s, customMessage: r = {} } = e, u = e.min ?? 0;
  let a = b({ element: t, config: { ...e, customValidation: void 0 } });
  if (a.isValid && o > 0 && t !== "" && t !== null && t !== void 0) {
    const n = (Number(t) - u) / o;
    Math.abs(n - Math.round(n)) > 1e-9 && (a = {
      isValid: !1,
      errorMessage: r.step || `The value must be a multiple of ${o}, counting from ${u}.`
    });
  }
  if (a.isValid && typeof s == "function") {
    const n = s(Number(t));
    n.isValid || (a = { isValid: !1, errorMessage: n.errorMessage });
  }
  return c({ element: t, config: e, result: a, debug: l }), g(a, i);
}
const N = {
  group: "c--form-group-a",
  // wraps label + control + error message
  input: "c--form-input-a",
  // wrapper that receives the --error / --valid modifiers
  file: "c--form-file-a",
  // file inputs receive the modifiers directly
  error: "c--form-error-a"
  // element that shows the error message
};
class T {
  constructor({
    element: e,
    fields: i,
    submitButtonSelector: l = null,
    beforeSubmit: o = null,
    onSubmit: s = null,
    onError: r = null,
    validators: u = {},
    classNames: a = {}
  }) {
    if (!e) throw new Error("A form element is required.");
    this.fields = i || [], this.beforeSubmit = o, this.onSubmit = s, this.onError = r, this.classNames = { ...N, ...a }, this.DOM = {
      form: e,
      // scoped to the form (important when multiple forms exist)
      submitButton: this.resolveSubmitButton(e, l)
    }, this.validators = {
      isString: q,
      isEmail: V,
      isNumber: b,
      isSelect: E,
      isCheckbox: y,
      isRadio: L,
      isFile: x,
      ...u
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
      const i = this.validators[e];
      if (!i) throw new Error(`Validator "${e}" is not registered.`);
      return i;
    }
    throw new Error("validationFunction must be a function or a string key.");
  }
  // Runs one field: single input, group (checkbox/radio) or file.
  runField(e) {
    var a;
    const { element: i, elements: l, validationFunction: o, config: s } = e, r = this.getValidator(o);
    if (l) {
      const n = r({ elements: l, config: s });
      return this.updateFieldState(e, n), n;
    }
    if (!(i instanceof Element))
      throw new Error("Field must include `element` (DOM Element) or `elements` (NodeList).");
    if (i.tagName === "INPUT" && i.type === "file") {
      const n = r({ element: ((a = i.files) == null ? void 0 : a[0]) || null, config: s });
      return this.updateFieldState(e, n), n;
    }
    const u = r({ element: i.value, config: s });
    return this.updateFieldState(e, u), u;
  }
  initializeFields() {
    this.fields.forEach((e) => {
      const { element: i, elements: l, on: o } = e;
      if (o === null) return;
      const s = o || "blur", r = i || l && l[0];
      if (!r) throw new Error("Each field must have `element` or `elements`.");
      const u = () => this.runField(e);
      r.addEventListener(s, u), this._listeners.push({ target: r, event: s, handler: u });
    });
  }
  updateFieldState(e, i) {
    const { group: l, input: o, file: s, error: r } = this.classNames, { element: u, elements: a } = e, n = u || a && a[0];
    if (!(n instanceof Element)) return;
    const d = n.closest(`.${l}`);
    let h = d == null ? void 0 : d.querySelector(`.${r}`);
    if (!h && d && (h = document.createElement("span"), h.classList.add(r), d.appendChild(h)), a) {
      h && (h.textContent = i.isValid ? "" : i.errorMessage);
      return;
    }
    const m = n.tagName === "INPUT" && n.type === "file", f = m ? n : n.closest(`.${o}`), p = m ? s : o;
    f && (f.classList.toggle(`${p}--valid`, i.isValid), f.classList.toggle(`${p}--error`, !i.isValid), h && (h.textContent = i.isValid ? "" : i.errorMessage));
  }
  validateAllFields() {
    const e = [];
    return this.fields.forEach((i) => {
      const l = this.runField(i);
      l != null && l.isValid || e.push({ field: i, errorMessage: (l == null ? void 0 : l.errorMessage) || "Invalid field" });
    }), e;
  }
  initializeSubmit() {
    if (this.DOM.submitButton) {
      const i = (l) => {
        l.preventDefault(), this.handleValidation();
      };
      this.DOM.submitButton.addEventListener("click", i), this._listeners.push({ target: this.DOM.submitButton, event: "click", handler: i });
    }
    const e = (i) => {
      i.preventDefault(), this.handleValidation();
    };
    this.DOM.form.addEventListener("submit", e), this._listeners.push({ target: this.DOM.form, event: "submit", handler: e });
  }
  handleValidation() {
    if (this.beforeSubmit && this.beforeSubmit() === !1) return;
    const e = this.validateAllFields();
    e.length === 0 ? this.onSubmit && this.onSubmit() : this.onError && this.onError(e);
  }
  resolveSubmitButton(e, i) {
    if (!i) return null;
    if (i instanceof Element) return i;
    if (typeof i == "string") return e.querySelector(i);
    throw new Error("submitButtonSelector must be a selector string or a DOM Element.");
  }
  destroy() {
    this._listeners.forEach(({ target: e, event: i, handler: l }) => {
      e.removeEventListener(i, l);
    }), this._listeners = [];
  }
}
export {
  T as Form,
  y as isCheckbox,
  V as isEmail,
  x as isFile,
  b as isNumber,
  L as isRadio,
  S as isRange,
  E as isSelect,
  q as isString
};
