/* @ds-bundle: {"format":4,"namespace":"HPFitnessBoutiqueDesignSystem_4410d8","components":[{"name":"Highlight","sourcePath":"components/brand/Highlight.jsx"},{"name":"LocationBadge","sourcePath":"components/brand/LocationBadge.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"OutlineHeading","sourcePath":"components/brand/OutlineHeading.jsx"},{"name":"Tag","sourcePath":"components/brand/Tag.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Component2","sourcePath":"components/core/Component2.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"Modal","sourcePath":"components/core/Modal.jsx"},{"name":"Footer","sourcePath":"components/layout/Footer.jsx"},{"name":"Topbar","sourcePath":"components/layout/Topbar.jsx"}],"sourceHashes":{"components/brand/Highlight.jsx":"2343d39e9fb1","components/brand/LocationBadge.jsx":"95ca43d5fc73","components/brand/Logo.jsx":"e3dbf64976eb","components/brand/OutlineHeading.jsx":"d4de5db143af","components/brand/Tag.jsx":"51ec91fc9604","components/core/Button.jsx":"3c7d0f7e05da","components/core/Card.jsx":"a464ecd267a7","components/core/Component2.jsx":"4bcca9c30381","components/core/Input.jsx":"ab7062c20a36","components/core/Modal.jsx":"9f66782312ca","components/layout/Footer.jsx":"2f7961101412","components/layout/Topbar.jsx":"1e6f94c9a302","ui_kits/landing_page/Hero.jsx":"b3becdf595b2","ui_kits/landing_page/OfferForm.jsx":"df6c72fd6b9d","ui_kits/landing_page/ThankYou.jsx":"2f8692322625","ui_kits/lp_estudantes/AcessoSection.jsx":"97fa2f2cc3e2","ui_kits/lp_estudantes/FaqSection.jsx":"ecb6387c9b23","ui_kits/lp_estudantes/FormEstudantes.jsx":"6653c4bf5118","ui_kits/lp_estudantes/HeroEstudantes.jsx":"bda9a4a6b5ff","ui_kits/lp_estudantes/ObrigadoEstudantes.jsx":"77451474da34","ui_kits/lp_estudantes/ParceriaSection.jsx":"67644159198d","ui_kits/lp_estudantes/PerfisSection.jsx":"b97df861d79b","ui_kits/lp_estudantes/ProvaSocialSection.jsx":"595eb52295e0","ui_kits/lp_estudantes/SobreSection.jsx":"654e9fb5e708","ui_kits/lp_estudantes/VideoSection.jsx":"367d67921b73","ui_kits/social/SlideDark.jsx":"b0f7b1cc4e81","ui_kits/social/SlideLime.jsx":"218d2483be96","ui_kits/social/SlideOffer.jsx":"bdc18fbbc010","ui_kits/social/SlidePhotoHook.jsx":"2457d420a6d7"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.HPFitnessBoutiqueDesignSystem_4410d8 = window.HPFitnessBoutiqueDesignSystem_4410d8 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Highlight.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Highlight({
  tone = 'lime',
  style,
  children,
  ...rest
}) {
  const tones = {
    lime: {
      background: 'var(--highlight-bg)',
      color: 'var(--highlight-fg)'
    },
    dark: {
      background: 'var(--surface-dark)',
      color: 'var(--text-on-dark)'
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline',
      padding: '0.06em 0.18em',
      boxDecorationBreak: 'clone',
      WebkitBoxDecorationBreak: 'clone',
      ...tones[tone],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Highlight });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Highlight.jsx", error: String((e && e.message) || e) }); }

// components/brand/LocationBadge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function LocationBadge({
  city = 'Em Leiria',
  tone = 'light',
  size = 34,
  style,
  ...rest
}) {
  const color = tone === 'light' ? 'var(--text-on-dark)' : 'var(--text-on-lime)';
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.28em',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: size,
      lineHeight: 1,
      textTransform: 'uppercase',
      color,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("svg", {
    width: "0.9em",
    height: "0.9em",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "var(--accent)",
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style: {
      marginTop: '-0.12em'
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "3"
  })), city);
}
Object.assign(__ds_scope, { LocationBadge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/LocationBadge.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SRC = {
  branco: '../../assets/logo-hp-branco.png',
  preto: '../../assets/logo-hp-preto.png',
  'verde-claro': '../../assets/logo-hp-verde-claro.png',
  'verde-escuro': '../../assets/logo-hp-verde-escuro.png',
  clinic: '../../assets/logo-hpclinic.png'
};
function Logo({
  variant = 'verde-claro',
  height = 67,
  base = '../..',
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("img", _extends({
    src: SRC[variant].replace('../..', base),
    alt: variant === 'clinic' ? 'HPClinic' : 'HP Fitness Boutique',
    style: {
      height,
      width: 'auto',
      display: 'block',
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/brand/OutlineHeading.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function OutlineHeading({
  as: Tag = 'p',
  size = 'var(--fs-display-6)',
  color = 'var(--text-on-dark)',
  stroke = 'var(--outline-stroke)',
  style,
  children,
  ...rest
}) {
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: size,
      lineHeight: 'var(--lh-display)',
      textTransform: 'uppercase',
      color: 'transparent',
      WebkitTextStroke: stroke + ' ' + color,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { OutlineHeading });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/OutlineHeading.jsx", error: String((e && e.message) || e) }); }

// components/brand/Tag.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Tag({
  skew = true,
  size = 'var(--fs-display-6)',
  style,
  children = 'Vagas limitadas',
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-block',
      padding: '14px 26px',
      background: 'var(--surface-lime)',
      color: 'var(--text-on-lime)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: size,
      lineHeight: 'var(--lh-display-loose)',
      textTransform: 'uppercase',
      transform: skew ? 'rotate(var(--tag-skew))' : 'none',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Tag.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const SIZES = {
  lg: {
    fontSize: 'var(--fs-label)',
    padding: 'var(--btn-pad-y) var(--btn-pad-x)'
  },
  md: {
    fontSize: '18px',
    padding: '18px 34px'
  },
  sm: {
    fontSize: '15px',
    padding: '13px 26px'
  }
};
function Button({
  variant = 'lime',
  size = 'lg',
  fullWidth = false,
  disabled = false,
  href,
  onClick,
  style,
  children = 'Quero inscrever-me',
  ...rest
}) {
  const palette = {
    lime: {
      background: 'var(--surface-lime)',
      color: 'var(--text-on-lime)',
      border: 'none'
    },
    dark: {
      background: 'var(--surface-dark)',
      color: 'var(--text-on-dark-accent)',
      border: 'none'
    },
    outline: {
      background: 'transparent',
      color: 'var(--text-on-dark)',
      border: '2px solid var(--text-on-dark)'
    }
  }[variant];
  const Tag = href ? 'a' : 'button';
  return /*#__PURE__*/React.createElement(Tag, _extends({
    "data-component": "Component 2",
    href: href,
    onClick: disabled ? undefined : onClick,
    "aria-disabled": disabled || undefined,
    style: {
      display: fullWidth ? 'flex' : 'inline-flex',
      width: fullWidth ? '100%' : undefined,
      alignItems: 'center',
      justifyContent: 'center',
      boxSizing: 'border-box',
      borderRadius: 'var(--radius-pill)',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      letterSpacing: 'var(--ls-label)',
      lineHeight: 'var(--lh-flat)',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
      textDecoration: 'none',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transition: 'transform var(--dur-fast) var(--ease-brand), opacity var(--dur-fast) var(--ease-brand)',
      ...palette,
      ...SIZES[size],
      ...style
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = 'scale(0.97)';
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = 'none';
    },
    onMouseLeave: e => {
      e.currentTarget.style.transform = 'none';
      e.currentTarget.style.opacity = disabled ? 0.4 : 1;
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.opacity = 0.88;
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Card({
  tone = 'light',
  padding = 'var(--space-8)',
  elevated = true,
  style,
  children,
  ...rest
}) {
  const tones = {
    light: {
      background: 'var(--surface-card)',
      color: 'var(--text-on-light)'
    },
    dark: {
      background: 'var(--surface-dark)',
      color: 'var(--text-on-dark)'
    },
    lime: {
      background: 'var(--surface-lime)',
      color: 'var(--text-on-lime)'
    }
  };
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      boxSizing: 'border-box',
      borderRadius: 'var(--radius-field)',
      padding,
      boxShadow: elevated ? 'var(--shadow-card)' : 'none',
      fontFamily: 'var(--font-core)',
      ...tones[tone],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Component2.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Kit-name alias for the Figma component family "Component 2".
 * Prefer `Button` in new work — this export exists so the kit's own
 * vocabulary resolves for anyone reading the Figma file.
 */
function Component2({
  propriedade1 = 'Padrão',
  ...rest
}) {
  return /*#__PURE__*/React.createElement(__ds_scope.Button, _extends({
    variant: propriedade1 === 'Variante 2' ? 'dark' : 'lime'
  }, rest));
}
Object.assign(__ds_scope, { Component2 });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Component2.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Input({
  placeholder = 'Email',
  type = 'text',
  value,
  onChange,
  style,
  ...rest
}) {
  return /*#__PURE__*/React.createElement("input", _extends({
    type: type,
    placeholder: placeholder,
    value: value,
    onChange: onChange,
    style: {
      boxSizing: 'border-box',
      width: '100%',
      height: 'var(--field-h)',
      padding: '0 var(--field-pad-x)',
      borderRadius: 'var(--radius-field)',
      border: 'none',
      outline: 'none',
      background: 'var(--surface-field)',
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-body-sm)',
      lineHeight: '20px',
      color: 'var(--text-body)',
      ...style
    },
    onFocus: e => {
      e.currentTarget.style.boxShadow = 'inset 0 0 0 2px var(--accent)';
    },
    onBlur: e => {
      e.currentTarget.style.boxShadow = 'none';
    }
  }, rest));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/Modal.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Modal({
  open = true,
  title,
  onClose,
  width = 687,
  children,
  style,
  ...rest
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--surface-scrim)',
      zIndex: 40
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    style: {
      position: 'relative',
      boxSizing: 'border-box',
      width,
      maxWidth: '92%',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-field)',
      boxShadow: 'var(--shadow-card)',
      padding: '63px 71px 60px',
      ...style
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Fechar",
    style: {
      position: 'absolute',
      top: 26,
      right: 26,
      width: 28,
      height: 28,
      padding: 0,
      border: 'none',
      background: 'transparent',
      cursor: 'pointer',
      color: 'var(--hp-dark)'
    }
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 24 24",
    width: "18",
    height: "18",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18M6 6l12 12"
  }))), title && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 28px',
      textAlign: 'center',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-7)',
      lineHeight: '25px',
      color: 'var(--text-on-light)'
    }
  }, title), children));
}
Object.assign(__ds_scope, { Modal });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Modal.jsx", error: String((e && e.message) || e) }); }

// components/layout/Footer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Footer({
  left = ['Todos os direitos reservados', 'Política de Privacidade'],
  right = ['© 2026 | HP Fitness Boutique', 'By Agência Get Digital'],
  base = '../..',
  style,
  ...rest
}) {
  const col = (lines, align) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-5)',
      textAlign: align
    }
  }, lines.map(l => /*#__PURE__*/React.createElement("span", {
    key: l,
    style: {
      fontFamily: 'var(--font-core)',
      fontSize: 'var(--fs-body)',
      lineHeight: '20px',
      color: 'var(--text-on-dark)'
    }
  }, l)));
  return /*#__PURE__*/React.createElement("footer", _extends({
    style: {
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 'var(--layout-footer-h)',
      padding: '0 var(--layout-gutter)',
      background: 'var(--surface-dark)',
      ...style
    }
  }, rest), col(left, 'left'), /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: "clinic",
    height: 109,
    base: base,
    style: {
      height: 109
    }
  }), col(right, 'right'));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Footer.jsx", error: String((e && e.message) || e) }); }

// components/layout/Topbar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Topbar({
  phone = '+351 244 000 000',
  tone = 'lime',
  base = '../..',
  style,
  children,
  ...rest
}) {
  const dark = tone === 'dark';
  return /*#__PURE__*/React.createElement("header", _extends({
    style: {
      boxSizing: 'border-box',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      height: 'var(--layout-topbar-h)',
      padding: '0 var(--layout-gutter)',
      background: dark ? 'var(--surface-dark)' : 'var(--surface-lime)',
      boxShadow: 'var(--shadow-bar)',
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: dark ? 'verde-claro' : 'verde-escuro',
    height: 67,
    base: base
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--space-7)'
    }
  }, children, phone && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-medium)',
      fontSize: 'var(--fs-body)',
      color: dark ? 'var(--text-on-dark)' : 'var(--text-on-lime)'
    }
  }, phone)));
}
Object.assign(__ds_scope, { Topbar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Topbar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing_page/Hero.jsx
try { (() => {
const {
  Button,
  Tag,
  Topbar,
  Footer
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
function Hero({
  onOpenForm
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 1920,
      height: 1293,
      overflow: 'hidden',
      background: 'var(--surface-light)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: -22,
      top: -2,
      width: 2287,
      height: 1153,
      background: 'url(../../assets/photo-hero-lp.png) 130.487% 46.768% / 100.002% 100.008% no-repeat'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: -22,
      top: 93,
      width: 1964,
      height: 1139,
      mixBlendMode: 'multiply',
      background: 'var(--surface-photo-scrim)',
      boxShadow: 'var(--shadow-photo)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 296,
      top: 174,
      width: 934
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-1)',
      lineHeight: 'var(--lh-display-loose)',
      color: 'var(--text-on-dark-accent)',
      textTransform: 'uppercase',
      textShadow: '0px 6.002px 6.002px rgba(0,0,0,0.25)'
    }
  }, "Oferta"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 26px',
      width: 828.614,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-3)',
      lineHeight: 1,
      color: 'var(--text-on-dark)'
    }
  }, "1 noite para 2 pessoas com pequeno-almo\xE7o"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginLeft: 493
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    size: "var(--fs-display-6)"
  }, "Vagas limitadas")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '54px 0 0',
      width: 828,
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-lead-3)',
      lineHeight: 1.1,
      color: 'var(--text-on-dark)'
    }
  }, "Treina na HP Fitness Boutique.", /*#__PURE__*/React.createElement("br", null), "Habilita-te a uma noite na natureza, para dois.")), /*#__PURE__*/React.createElement(Button, {
    onClick: onOpenForm,
    style: {
      position: 'absolute',
      left: 296,
      top: 1000
    }
  }, "Quero inscrever-me"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 1145
    }
  }, /*#__PURE__*/React.createElement(Footer, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      width: 1920
    }
  }, /*#__PURE__*/React.createElement(Topbar, {
    phone: "+351 244 000 000"
  })));
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing_page/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing_page/OfferForm.jsx
try { (() => {
const {
  Button,
  Input,
  Modal
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
function OfferForm({
  open,
  onClose,
  onSubmit
}) {
  const [v, setV] = React.useState({
    nome: '',
    email: '',
    tel: ''
  });
  const ready = v.nome && v.email && v.tel;
  return /*#__PURE__*/React.createElement(Modal, {
    open: open,
    onClose: onClose,
    title: "Preenche abaixo os teus dados para garantires a tua oferta:",
    width: 687
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 24,
      width: 545,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "Nome",
    value: v.nome,
    onChange: e => setV({
      ...v,
      nome: e.target.value
    })
  }), /*#__PURE__*/React.createElement(Input, {
    placeholder: "Email",
    type: "email",
    value: v.email,
    onChange: e => setV({
      ...v,
      email: e.target.value
    })
  }), /*#__PURE__*/React.createElement(Input, {
    placeholder: "Telem\xF3vel",
    type: "tel",
    value: v.tel,
    onChange: e => setV({
      ...v,
      tel: e.target.value
    })
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(Button, {
    disabled: !ready,
    onClick: () => ready && onSubmit()
  }, "Quero a oferta"))));
}
window.OfferForm = OfferForm;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing_page/OfferForm.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing_page/ThankYou.jsx
try { (() => {
const {
  Button,
  Topbar,
  Footer
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
const SOCIALS = [{
  icon: '../../assets/icons/facebook.svg',
  label: 'Facebook'
}, {
  icon: '../../assets/icons/instagram.svg',
  label: 'Instagram'
}];
function ThankYou({
  onRestart
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 1920,
      height: 1293,
      overflow: 'hidden',
      background: 'var(--surface-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: -22,
      top: -2,
      width: 2287,
      height: 1153,
      background: 'url(../../assets/photo-gym-03.png) center / cover no-repeat'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: -22,
      top: 93,
      width: 1964,
      height: 1139,
      mixBlendMode: 'multiply',
      background: 'var(--surface-photo-scrim)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 296,
      top: 423,
      width: 993
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-3)',
      lineHeight: 'var(--lh-display)',
      color: 'var(--text-on-dark)'
    }
  }, "J\xE1 sabes quem levas contigo?"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-3)',
      lineHeight: 'var(--lh-display)',
      color: 'var(--text-on-dark-accent)'
    }
  }, "A escapadinha \xE9 para dois."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '18px 0 0',
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-body-xl)',
      lineHeight: 1.25,
      color: 'var(--text-on-dark)'
    }
  }, "Trata do teu in\xEDcio na HP Fitness Boutique e ficas na corrida pela noite no Cooking and Nature.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 297,
      top: 798,
      display: 'flex',
      alignItems: 'center',
      gap: 17
    }
  }, /*#__PURE__*/React.createElement(Button, {
    href: "#",
    style: {
      gap: 17
    }
  }, "Falar no WhatsApp", /*#__PURE__*/React.createElement("img", {
    src: "../../assets/icons/whatsapp.svg",
    alt: "",
    style: {
      width: 26.519,
      height: 26.519
    }
  })), SOCIALS.map(s => /*#__PURE__*/React.createElement("a", {
    key: s.label,
    href: "#",
    "aria-label": s.label,
    style: {
      width: 72,
      height: 72,
      borderRadius: 36,
      background: 'var(--surface-lime)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: s.icon,
    alt: "",
    style: {
      width: 27,
      height: 27
    }
  })))), /*#__PURE__*/React.createElement("button", {
    onClick: onRestart,
    style: {
      position: 'absolute',
      right: 296,
      top: 1000,
      background: 'transparent',
      border: '1px solid var(--border-on-dark)',
      borderRadius: 'var(--radius-pill)',
      padding: '14px 26px',
      color: 'var(--text-on-dark)',
      fontFamily: 'var(--font-core)',
      fontSize: 16,
      cursor: 'pointer'
    }
  }, "\u2190 Voltar ao in\xEDcio"), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 1145
    }
  }, /*#__PURE__*/React.createElement(Footer, null)), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      width: 1920
    }
  }, /*#__PURE__*/React.createElement(Topbar, {
    phone: "+351 244 000 000"
  })));
}
window.ThankYou = ThankYou;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing_page/ThankYou.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lp_estudantes/AcessoSection.jsx
try { (() => {
const {
  Button,
  Card
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
const ITEMS = [['Strength Studio', 'sala de exercício com plano feito para ti (1:20)'], ['Move Studio', 'aulas de grupo, de Yoga a HIIT, para todos os ritmos (1:15)'], ['Box Studio', 'Cross Training e Hyrox, comunidade e intensidade (1:10)'], ['Personal Training', 'individual, a dois ou em grupo até 4 (1:1 / 1:2)'], ['Pilates Studio', 'Pilates de máquinas, para recuperação e longevidade (1:1)'], ['Nutrição', 'acompanhamento com a nutricionista Gabriela Novo, com plano e app'], ['Recovery Room com sauna', 'o espaço que fecha a experiência One With Nature'], ['Clínica do grupo (HPClinic)', 'fisioterapia com desconto para quem treina aqui']];
function AcessoSection({
  onOpenForm
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      boxSizing: 'border-box',
      width: 1920,
      background: 'var(--surface-lime)',
      padding: '130px var(--layout-gutter)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-6)',
      lineHeight: 1.14,
      textTransform: 'uppercase',
      color: 'var(--text-on-lime)'
    }
  }, "O que tens acesso:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 24,
      marginTop: 56
    }
  }, ITEMS.map(([t, d]) => /*#__PURE__*/React.createElement(Card, {
    key: t,
    tone: "dark",
    padding: "34px 40px",
    elevated: false,
    style: {
      display: 'grid',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-7)',
      textTransform: 'uppercase',
      color: 'var(--text-on-dark-accent)'
    }
  }, t), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-body)',
      lineHeight: 1.4,
      color: 'var(--text-on-dark)'
    }
  }, d)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 84,
      display: 'flex',
      alignItems: 'center',
      gap: 56,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      width: 760,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-6)',
      lineHeight: 1.14,
      textTransform: 'uppercase',
      color: 'var(--text-on-lime)'
    }
  }, "Seja qual for o teu momento no Polit\xE9cnico, h\xE1 aqui um lugar para ti."), /*#__PURE__*/React.createElement(Button, {
    variant: "dark",
    onClick: onOpenForm
  }, "Quero inscrever-me")));
}
window.AcessoSection = AcessoSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lp_estudantes/AcessoSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lp_estudantes/FaqSection.jsx
try { (() => {
const {
  Button
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
const FAQ = [['Tenho de ser do Politécnico para ter a condição?', 'A condição IPL é para a comunidade do Politécnico de Leiria: estudantes, docentes e ex-alunos.'], ['Fico preso a um contrato?', 'Não. Podes treinar sem fidelização longa, a ideia é experimentares a sério e decidires no teu tempo.'], ['Quais são os benefícios?', 'Tens 5€ de desconto nos pacotes Full Pass e oferta da inscrição a qualquer membro do IPL.'], ['Tenho horários irregulares por causa das aulas. Dá para treinar?', 'Dá. Tens várias aulas ao longo do dia e horários off-peak — encaixas o treino na tua semana, não o contrário.'], ['Nunca treinei / já treinei sozinho e desisti. Isto é para mim?', 'É mesmo para ti. O acompanhamento próximo e os grupos pequenos existem exatamente para não te sentires perdido.'], ['Posso conhecer o espaço primeiro?', 'Podes e recomendamos. Deixa os teus dados e marcamos a tua visita.']];
function FaqSection({
  onOpenForm
}) {
  const [open, setOpen] = React.useState(0);
  return /*#__PURE__*/React.createElement("section", {
    style: {
      boxSizing: 'border-box',
      width: 1920,
      background: 'var(--surface-dark)',
      padding: '130px var(--layout-gutter)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-6)',
      lineHeight: 1.14,
      textTransform: 'uppercase',
      color: 'var(--text-on-dark)'
    }
  }, "Perguntas frequentes"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 56,
      display: 'grid',
      gap: 2
    }
  }, FAQ.map(([q, a], i) => /*#__PURE__*/React.createElement("div", {
    key: q,
    style: {
      borderTop: '1px solid var(--border-on-dark)',
      paddingBottom: open === i ? 30 : 0
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setOpen(open === i ? -1 : i),
    style: {
      width: '100%',
      display: 'flex',
      gap: 32,
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '34px 0',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      textAlign: 'left'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-7)',
      textTransform: 'uppercase',
      color: open === i ? 'var(--text-on-dark-accent)' : 'var(--text-on-dark)'
    }
  }, q), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 'none',
      fontFamily: 'var(--font-core)',
      fontSize: 34,
      lineHeight: 1,
      color: 'var(--text-on-dark-accent)'
    }
  }, open === i ? '−' : '+')), open === i && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      width: 1100,
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-body-lg)',
      lineHeight: 1.4,
      color: 'var(--text-on-dark)'
    }
  }, a)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 96,
      display: 'flex',
      alignItems: 'center',
      gap: 56,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-6)',
      lineHeight: 1.14,
      textTransform: 'uppercase',
      color: 'var(--text-on-dark-accent)'
    }
  }, "Este ano, o teu s\xEDtio para treinar j\xE1 tem nome."), /*#__PURE__*/React.createElement(Button, {
    onClick: onOpenForm
  }, "Quero inscrever-me")));
}
window.FaqSection = FaqSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lp_estudantes/FaqSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lp_estudantes/FormEstudantes.jsx
try { (() => {
const {
  Button,
  Input,
  Modal
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
const PERFIL = ['Sou estudante do IPL', 'Trabalho no IPL', 'Sou ex-estudante'];
function FormEstudantes({
  open,
  onClose,
  onSubmit
}) {
  const [v, setV] = React.useState({
    nome: '',
    email: '',
    tel: ''
  });
  const [perfil, setPerfil] = React.useState(PERFIL[0]);
  const ready = v.nome && v.email && v.tel;
  return /*#__PURE__*/React.createElement(Modal, {
    open: open,
    onClose: onClose,
    width: 760,
    title: "Preenche abaixo os teus dados para garantires o teu lugar com condi\xE7\xE3o especial do IPL:"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 20,
      width: 545,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Input, {
    placeholder: "Nome",
    value: v.nome,
    onChange: e => setV({
      ...v,
      nome: e.target.value
    })
  }), /*#__PURE__*/React.createElement(Input, {
    placeholder: "Email",
    type: "email",
    value: v.email,
    onChange: e => setV({
      ...v,
      email: e.target.value
    })
  }), /*#__PURE__*/React.createElement(Input, {
    placeholder: "N\xFAmero de telem\xF3vel",
    type: "tel",
    value: v.tel,
    onChange: e => setV({
      ...v,
      tel: e.target.value
    })
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '10px 0 0',
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-medium)',
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-on-light)'
    }
  }, "Em qual te inseres:"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 10
    }
  }, PERFIL.map(p => /*#__PURE__*/React.createElement("label", {
    key: p,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '13px 20px',
      borderRadius: 'var(--radius-field)',
      background: perfil === p ? 'var(--surface-lime)' : 'var(--surface-field)',
      cursor: 'pointer',
      fontFamily: 'var(--font-core)',
      fontSize: 'var(--fs-body-sm)',
      color: 'var(--text-on-light)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 18,
      height: 18,
      borderRadius: 'var(--radius-circle)',
      flex: 'none',
      border: '2px solid var(--hp-dark)',
      background: perfil === p ? 'var(--hp-dark)' : 'transparent'
    }
  }), /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: "perfil",
    checked: perfil === p,
    onChange: () => setPerfil(p),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), p))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginTop: 14
    }
  }, /*#__PURE__*/React.createElement(Button, {
    disabled: !ready,
    onClick: () => ready && onSubmit()
  }, "Quero inscrever-me"))));
}
window.FormEstudantes = FormEstudantes;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lp_estudantes/FormEstudantes.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lp_estudantes/HeroEstudantes.jsx
try { (() => {
const {
  Button,
  Topbar,
  Tag
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
function HeroEstudantes({
  onOpenForm
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: 'relative',
      width: 1920,
      height: 1080,
      overflow: 'hidden',
      background: 'var(--surface-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'url(../../assets/photo-gym-01.jpg) 60% 45% / cover no-repeat'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(90deg, rgba(33,36,21,.92) 0%, rgba(33,36,21,.78) 42%, rgba(33,36,21,.35) 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      width: 1920
    }
  }, /*#__PURE__*/React.createElement(Topbar, {
    phone: "+351 244 000 000"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 'var(--layout-gutter)',
      top: 268,
      width: 1020
    }
  }, /*#__PURE__*/React.createElement(Tag, {
    size: "var(--fs-display-7)",
    style: {
      marginBottom: 42
    }
  }, "Condi\xE7\xE3o IPL"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-2)',
      lineHeight: 1.06,
      textTransform: 'uppercase',
      color: 'var(--text-on-dark)',
      textShadow: 'var(--shadow-display)'
    }
  }, "Chegaste a Leiria.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--text-on-dark-accent)'
    }
  }, "S\xF3 falta o teu s\xEDtio para treinar.")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '38px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-6)',
      lineHeight: 1.15,
      textTransform: 'uppercase',
      color: 'var(--text-on-dark)'
    }
  }, "\xC9s do Polit\xE9cnico de Leiria?", /*#__PURE__*/React.createElement("br", null), "Ent\xE3o isto tamb\xE9m \xE9 teu."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '32px 0 0',
      width: 900,
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-light)',
      fontSize: 'var(--fs-body-xl)',
      lineHeight: 1.32,
      color: 'var(--text-on-dark)'
    }
  }, "Estudas, d\xE1s aulas ou j\xE1 passaste pelo Polit\xE9cnico de Leiria? Tens uma condi\xE7\xE3o especial \xE0 tua espera e um espa\xE7o boutique onde treinas acompanhado"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 52
    }
  }, /*#__PURE__*/React.createElement(Button, {
    onClick: onOpenForm
  }, "Quero inscrever-me"))));
}
window.HeroEstudantes = HeroEstudantes;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lp_estudantes/HeroEstudantes.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lp_estudantes/ObrigadoEstudantes.jsx
try { (() => {
const {
  Button,
  Topbar,
  Footer,
  Highlight
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
const SOCIALS = [{
  icon: '../../assets/icons/facebook.svg',
  label: 'Facebook'
}, {
  icon: '../../assets/icons/instagram.svg',
  label: 'Instagram'
}];
function ObrigadoEstudantes({
  onRestart
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 1920,
      minHeight: 1293,
      overflow: 'hidden',
      background: 'var(--surface-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      right: 0,
      height: 1080,
      background: 'url(../../assets/photo-gym-04.jpg) 50% 35% / cover no-repeat'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      top: 0,
      right: 0,
      height: 1080,
      background: 'linear-gradient(180deg, rgba(33,36,21,.88) 0%, rgba(33,36,21,.72) 55%, var(--hp-dark) 100%)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 1920
    }
  }, /*#__PURE__*/React.createElement(Topbar, {
    phone: "+351 244 000 000"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      padding: '150px var(--layout-gutter) 120px',
      boxSizing: 'border-box',
      width: 1920
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-medium)',
      fontSize: 'var(--fs-caption)',
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: 'var(--text-on-dark-accent)'
    }
  }, "Da comunidade do Polit\xE9cnico para ti: recebido."), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: '28px 0 0',
      width: 1200,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-3)',
      lineHeight: 1.1,
      textTransform: 'uppercase',
      color: 'var(--text-on-dark)'
    }
  }, /*#__PURE__*/React.createElement(Highlight, null, "Bem-vindo \xE0 comunidade HP Fitness Boutique!")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '40px 0 0',
      width: 1000,
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-light)',
      fontSize: 'var(--fs-body-xl)',
      lineHeight: 1.32,
      color: 'var(--text-on-dark)'
    }
  }, "A nossa equipa vai falar contigo para te explicar a tua condi\xE7\xE3o IPL e tirar todas as d\xFAvidas."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '46px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-7)',
      textTransform: 'uppercase',
      color: 'var(--text-on-dark)'
    }
  }, "N\xE3o te apetece esperar?"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '12px 0 0',
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-body-lg)',
      color: 'var(--text-on-dark)'
    }
  }, "Fala j\xE1 connosco no WhatsApp, respondemos r\xE1pido."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 36,
      display: 'flex',
      alignItems: 'center',
      gap: 17
    }
  }, /*#__PURE__*/React.createElement(Button, {
    href: "#",
    style: {
      gap: 17
    }
  }, "Falar no WhatsApp", /*#__PURE__*/React.createElement("img", {
    src: "../../assets/icons/whatsapp.svg",
    alt: "",
    style: {
      width: 26.519,
      height: 26.519
    }
  })), SOCIALS.map(s => /*#__PURE__*/React.createElement("a", {
    key: s.label,
    href: "#",
    "aria-label": s.label,
    style: {
      width: 72,
      height: 72,
      borderRadius: 36,
      background: 'var(--surface-lime)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: s.icon,
    alt: "",
    style: {
      width: 27,
      height: 27
    }
  })))), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '80px 0 0',
      width: 1100,
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-light)',
      fontSize: 'var(--fs-body-xl)',
      lineHeight: 1.32,
      color: 'var(--text-on-dark)'
    }
  }, "E o melhor \xE9 mesmo veres o espa\xE7o com os teus olhos. Quando quiseres, vem conhecer o HP Fitness Boutique e sentir o One With Nature."), /*#__PURE__*/React.createElement("button", {
    onClick: onRestart,
    style: {
      marginTop: 64,
      background: 'transparent',
      border: '1px solid var(--border-on-dark)',
      borderRadius: 'var(--radius-pill)',
      padding: '14px 26px',
      color: 'var(--text-on-dark)',
      fontFamily: 'var(--font-core)',
      fontSize: 16,
      cursor: 'pointer'
    }
  }, "\u2190 Voltar \xE0 landing page")), /*#__PURE__*/React.createElement(Footer, null));
}
window.ObrigadoEstudantes = ObrigadoEstudantes;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lp_estudantes/ObrigadoEstudantes.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lp_estudantes/ParceriaSection.jsx
try { (() => {
const {
  Logo
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
function ParceriaSection() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      boxSizing: 'border-box',
      width: 1920,
      background: 'var(--surface-lime)',
      padding: '110px var(--layout-gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 96,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "verde-escuro",
    height: 120,
    style: {
      flex: 'none'
    }
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-6)',
      lineHeight: 1.15,
      textTransform: 'uppercase',
      color: 'var(--text-on-lime)'
    }
  }, "Uma parceria com o Polit\xE9cnico de Leiria."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '28px 0 0',
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-body-xl)',
      lineHeight: 1.34,
      color: 'var(--text-on-lime)'
    }
  }, "Se estudas, d\xE1s aulas ou j\xE1 passaste pelo IPL, fazes parte da comunidade que tem acesso a uma condi\xE7\xE3o pensada para ti e ao acompanhamento que s\xF3 um espa\xE7o boutique consegue dar."))));
}
window.ParceriaSection = ParceriaSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lp_estudantes/ParceriaSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lp_estudantes/PerfisSection.jsx
try { (() => {
const {
  Button
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
const PERFIS = [{
  title: 'És estudante e chegaste agora?',
  lead: 'Cidade nova, rotina por montar, orçamento contado, sabemos como é.',
  body: 'Tens uma condição feita a pensar no teu bolso, horários que encaixam nas aulas e acompanhamento desde o primeiro dia.',
  ideal: 'Move Studio, Strength Studio, Box Studio e horários off-peak.',
  cta: 'Sou estudante do IPL',
  photo: '../../assets/photo-gym-01.jpg'
}, {
  title: 'Trabalhas no Politécnico?',
  lead: 'Depois de um dia inteiro, o que precisas não é de um ginásio cheio e barulhento.',
  body: 'É de um espaço calmo, com quem te acompanha a sério e uma recovery room com sauna para desligar. Treino, recuperação e clínica no mesmo sítio.',
  ideal: 'Personal Training, Pilates Studio, Recovery Room e a clínica do grupo.',
  cta: 'Trabalho no IPL',
  photo: '../../assets/photo-gym-04.jpg'
}, {
  title: 'Estudaste no IPL e ficaste em Leiria?',
  lead: 'Continuas a fazer parte da comunidade e o teu treino pode crescer contigo.',
  body: 'Um sítio sério, com método e acompanhamento real, e a mesma condição IPL de sempre.',
  ideal: 'Box Studio (Cross Training e Hyrox), Strength Studio e Personal Training',
  cta: 'Já estudei no IPL',
  photo: '../../assets/photo-gym-02.jpg'
}];
function PerfisSection({
  onOpenForm
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      boxSizing: 'border-box',
      width: 1920,
      background: 'var(--surface-dark)',
      padding: '130px var(--layout-gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 40
    }
  }, PERFIS.map((p, i) => /*#__PURE__*/React.createElement("article", {
    key: p.title,
    style: {
      display: 'grid',
      gridTemplateColumns: i % 2 ? '520px 1fr' : '1fr 520px',
      gap: 72,
      alignItems: 'center'
    }
  }, i % 2 ? /*#__PURE__*/React.createElement("div", {
    style: {
      height: 420,
      borderRadius: 'var(--radius-field)',
      background: 'url(' + p.photo + ') 50% 45% / cover no-repeat'
    }
  }) : null, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-6)',
      lineHeight: 1.12,
      textTransform: 'uppercase',
      color: 'var(--text-on-dark-accent)'
    }
  }, p.title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '24px 0 0',
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-light)',
      fontSize: 'var(--fs-body-lg)',
      lineHeight: 1.38,
      color: 'var(--text-on-dark)'
    }
  }, p.lead), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '18px 0 0',
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-body-lg)',
      lineHeight: 1.38,
      color: 'var(--text-on-dark)'
    }
  }, p.body), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '26px 0 0',
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-medium)',
      fontSize: 'var(--fs-body)',
      lineHeight: 1.4,
      color: 'var(--text-on-dark-accent)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 'var(--fw-extrabold)'
    }
  }, "Ideal para ti:"), " ", p.ideal), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 34
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "md",
    onClick: onOpenForm
  }, p.cta))), i % 2 ? null : /*#__PURE__*/React.createElement("div", {
    style: {
      height: 420,
      borderRadius: 'var(--radius-field)',
      background: 'url(' + p.photo + ') 50% 45% / cover no-repeat'
    }
  })))));
}
window.PerfisSection = PerfisSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lp_estudantes/PerfisSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lp_estudantes/ProvaSocialSection.jsx
try { (() => {
function ProvaSocialSection() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      boxSizing: 'border-box',
      width: 1920,
      background: 'var(--surface-light)',
      padding: '120px var(--layout-gutter)'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-6)',
      lineHeight: 1.14,
      textTransform: 'uppercase',
      color: 'var(--text-on-light)'
    }
  }, "Da comunidade IPL para ti"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 48,
      display: 'grid',
      gridTemplateColumns: 'repeat(3,1fr)',
      gap: 24
    }
  }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      height: 320,
      borderRadius: 'var(--radius-field)',
      border: '1px dashed var(--border-subtle)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: 32,
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-body)',
      lineHeight: 1.4,
      color: 'var(--text-muted)'
    }
  }, "Espa\xE7o reservado para testemunho da comunidade IPL \u2014 prova social em falta")))));
}
window.ProvaSocialSection = ProvaSocialSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lp_estudantes/ProvaSocialSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lp_estudantes/SobreSection.jsx
try { (() => {
const {
  Button,
  Highlight
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
const PARAS = ['Somos um ginásio boutique: pequeno, pessoal, onde sabem mesmo o teu nome.', 'Madeira, plantas, luz natural e menos ruído: um espaço para treinar, respirar e recuperar, não para te perderes no meio de trezentas pessoas.', 'Do primeiro dia tens acompanhamento próximo e grupos pequenos (de 1:1 a 1:20, conforme o estúdio). Treinas ao teu ritmo, com quem te ajuda a não desistir.'];
function SobreSection({
  onOpenForm
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      boxSizing: 'border-box',
      width: 1920,
      background: 'var(--surface-light)',
      padding: '130px var(--layout-gutter)'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-medium)',
      fontSize: 'var(--fs-caption)',
      letterSpacing: '.14em',
      textTransform: 'uppercase',
      color: 'var(--text-muted)'
    }
  }, "O que \xE9 o HP Fitness Boutique"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: '26px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-4)',
      lineHeight: 1.1,
      textTransform: 'uppercase',
      color: 'var(--text-on-light)'
    }
  }, /*#__PURE__*/React.createElement(Highlight, null, "Aqui \xE9 diferente de prop\xF3sito.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: '0 96px',
      marginTop: 64,
      alignItems: 'start'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gap: 30
    }
  }, PARAS.map(p => /*#__PURE__*/React.createElement("p", {
    key: p,
    style: {
      margin: 0,
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-body-lg)',
      lineHeight: 1.42,
      color: 'var(--text-on-light)'
    }
  }, p)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-7)',
      lineHeight: 1.3,
      textTransform: 'uppercase',
      color: 'var(--text-on-light)'
    }
  }, "Mais natural, mais teu.", /*#__PURE__*/React.createElement("br", null), "\xC9 isto o One With Nature.")), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 620,
      borderRadius: 'var(--radius-field)',
      background: 'url(../../assets/photo-gym-01.jpg) 50% 45% / cover no-repeat'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 84,
      display: 'flex',
      alignItems: 'center',
      gap: 56,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-6)',
      lineHeight: 1.14,
      textTransform: 'uppercase',
      color: 'var(--text-on-light)'
    }
  }, "Falta a melhor parte: o que muda por seres do Polit\xE9cnico."), /*#__PURE__*/React.createElement(Button, {
    onClick: onOpenForm
  }, "Quero inscrever-me")));
}
window.SobreSection = SobreSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lp_estudantes/SobreSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/lp_estudantes/VideoSection.jsx
try { (() => {
const {
  Button
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
function VideoSection({
  onOpenForm
}) {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      boxSizing: 'border-box',
      width: 1920,
      background: 'var(--surface-dark)',
      padding: '120px var(--layout-gutter)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 1328,
      height: 747,
      borderRadius: 'var(--radius-field)',
      overflow: 'hidden',
      background: 'url(../../assets/photo-gym-02.jpg) 50% 45% / cover no-repeat',
      boxShadow: 'var(--shadow-card)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'var(--surface-photo-scrim)'
    }
  }), /*#__PURE__*/React.createElement("button", {
    "aria-label": "Reproduzir v\xEDdeo",
    style: {
      position: 'absolute',
      left: '50%',
      top: '50%',
      transform: 'translate(-50%,-50%)',
      width: 148,
      height: 148,
      borderRadius: 'var(--radius-circle)',
      border: 'none',
      background: 'var(--surface-lime)',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 0,
      height: 0,
      marginLeft: 10,
      borderStyle: 'solid',
      borderWidth: '26px 0 26px 42px',
      borderColor: 'transparent transparent transparent var(--hp-dark)'
    }
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      position: 'absolute',
      left: 56,
      bottom: 48,
      margin: 0,
      width: 780,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-7)',
      textTransform: 'uppercase',
      color: 'var(--text-on-dark)'
    }
  }, "Aqui \xE9 diferente de prop\xF3sito.")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 56
    }
  }, /*#__PURE__*/React.createElement(Button, {
    onClick: onOpenForm
  }, "Quero inscrever-me")));
}
window.VideoSection = VideoSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/lp_estudantes/VideoSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/SlideDark.jsx
try { (() => {
const {
  Logo,
  Highlight
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
function SlideDark({
  title,
  items = [],
  footnote
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 1080,
      height: 1350,
      overflow: 'hidden',
      background: 'var(--surface-dark)',
      padding: 72,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "verde-claro",
    height: 77
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '150px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-6)',
      lineHeight: 1.22,
      textTransform: 'uppercase',
      color: 'var(--text-on-dark)'
    }
  }, title), /*#__PURE__*/React.createElement("ul", {
    style: {
      margin: '48px 0 0',
      padding: '0 0 0 26px',
      display: 'grid',
      gap: 18
    }
  }, items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it,
    style: {
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-body-xl)',
      lineHeight: 1.3,
      color: 'var(--text-on-dark)'
    }
  }, it))), footnote && /*#__PURE__*/React.createElement("p", {
    style: {
      position: 'absolute',
      left: 72,
      right: 72,
      bottom: 96,
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-7)',
      textTransform: 'uppercase',
      color: 'var(--text-on-dark)'
    }
  }, /*#__PURE__*/React.createElement(Highlight, null, footnote)));
}
window.SlideDark = SlideDark;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/SlideDark.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/SlideLime.jsx
try { (() => {
const {
  Logo
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
function SlideLime({
  title,
  body = []
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 1080,
      height: 1350,
      overflow: 'hidden',
      background: 'var(--surface-lime)',
      padding: 72,
      boxSizing: 'border-box'
    }
  }, /*#__PURE__*/React.createElement(Logo, {
    variant: "verde-escuro",
    height: 77
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '160px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-6)',
      lineHeight: 1.2,
      textTransform: 'uppercase',
      color: 'var(--text-on-lime)'
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 44,
      display: 'grid',
      gap: 22
    }
  }, body.map((p, i) => /*#__PURE__*/React.createElement("p", {
    key: i,
    style: {
      margin: 0,
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-regular)',
      fontSize: 'var(--fs-body-xl)',
      lineHeight: 1.32,
      color: 'var(--text-on-lime)'
    }
  }, p))));
}
window.SlideLime = SlideLime;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/SlideLime.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/SlideOffer.jsx
try { (() => {
const {
  Button,
  Logo,
  OutlineHeading,
  LocationBadge
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
function SlideOffer({
  kicker = 'Oferta limitada',
  headline = '3 meses',
  sub = 'Sem compromisso!'
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 1080,
      height: 1350,
      overflow: 'hidden',
      background: 'var(--surface-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: -180,
      top: 0,
      width: 900,
      height: 1350,
      background: 'url(../../assets/photo-gym-04.jpg) 40% 40% / cover no-repeat',
      maskImage: 'linear-gradient(90deg, transparent 0%, #000 28%)',
      WebkitMaskImage: 'linear-gradient(90deg, transparent 0%, #000 28%)'
    }
  }), /*#__PURE__*/React.createElement(Logo, {
    variant: "verde-claro",
    height: 77,
    style: {
      position: 'absolute',
      left: 72,
      top: 72
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 72,
      top: 420,
      width: 640
    }
  }, /*#__PURE__*/React.createElement(OutlineHeading, {
    size: "var(--fs-display-6)"
  }, kicker), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '8px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-2)',
      lineHeight: 1,
      textTransform: 'uppercase',
      color: 'var(--text-on-dark-accent)'
    }
  }, headline), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '12px 0 0',
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-6)',
      lineHeight: 1,
      textTransform: 'uppercase',
      color: 'var(--text-on-dark)'
    }
  }, sub), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '40px 0 0',
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-light)',
      fontSize: 'var(--fs-body-lg)',
      letterSpacing: '0.04em',
      textTransform: 'uppercase',
      color: 'var(--text-on-dark)'
    }
  }, "HP Fitness Boutique"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 44
    }
  }, /*#__PURE__*/React.createElement(Button, {
    size: "md"
  }, "Quero a oferta"))), /*#__PURE__*/React.createElement(LocationBadge, {
    size: 40,
    style: {
      position: 'absolute',
      right: 72,
      bottom: 84
    }
  }));
}
window.SlideOffer = SlideOffer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/SlideOffer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/social/SlidePhotoHook.jsx
try { (() => {
const {
  Logo,
  Highlight
} = window.HPFitnessBoutiqueDesignSystem_4410d8;
function SlidePhotoHook({
  photo = '../../assets/photo-gym-01.jpg',
  hook,
  sub,
  kicker
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative',
      width: 1080,
      height: 1350,
      overflow: 'hidden',
      background: 'var(--surface-dark)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'url(' + photo + ') 50% 45% / cover no-repeat'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      inset: 0,
      background: 'linear-gradient(180deg, rgba(33,36,21,.15) 0%, rgba(33,36,21,.35) 45%, rgba(33,36,21,.88) 100%)'
    }
  }), /*#__PURE__*/React.createElement(Logo, {
    variant: "verde-claro",
    height: 77,
    style: {
      position: 'absolute',
      left: 72,
      top: 72
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 72,
      right: 96,
      bottom: 96
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontFamily: 'var(--font-display)',
      fontWeight: 'var(--fw-black)',
      fontSize: 'var(--fs-display-5)',
      lineHeight: 1.14,
      textTransform: 'uppercase',
      color: 'var(--text-on-dark)'
    }
  }, /*#__PURE__*/React.createElement(Highlight, {
    tone: "dark"
  }, hook)), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '20px 0 0',
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-light)',
      fontSize: 'var(--fs-body-xl)',
      lineHeight: 1.25,
      color: 'var(--text-on-dark)'
    }
  }, sub), kicker && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '34px 0 0',
      fontFamily: 'var(--font-core)',
      fontWeight: 'var(--fw-medium)',
      fontSize: 'var(--fs-body-lg)',
      color: 'var(--text-on-dark-accent)'
    }
  }, kicker)));
}
window.SlidePhotoHook = SlidePhotoHook;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/social/SlidePhotoHook.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Highlight = __ds_scope.Highlight;

__ds_ns.LocationBadge = __ds_scope.LocationBadge;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.OutlineHeading = __ds_scope.OutlineHeading;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Component2 = __ds_scope.Component2;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Modal = __ds_scope.Modal;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Topbar = __ds_scope.Topbar;

})();
