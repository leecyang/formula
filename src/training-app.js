import React from "react";
import * as Y from "react/jsx-runtime";
import katex from "katex";
import { formulasAreEquivalent } from "./formula-equivalence.js";

const l = React;
const _a = katex;

const va = {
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
                label: `6`,
                template: `6`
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
                icon: `fraction`,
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
                trust: context => context.command === `\\htmlClass`,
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
        attemptedIds: [],
        correctIds: [],
        questionResults: {},
        attempts: 0,
        correctAttempts: 0
    }
}

const resultPriority = {
    wrong: 1,
    revealed: 2,
    correct: 3
};

function applyResultLocally(day, action) {
    let questionResults = {
            ...(day?.questionResults ?? {})
        },
        previous = questionResults[action.questionId];
    if (!previous || resultPriority[action.result] > resultPriority[previous]) questionResults[action.questionId] = action.result;
    let attemptedIds = Object.keys(questionResults),
        answeredIds = attemptedIds.filter(id => questionResults[id] === `correct` || questionResults[id] === `revealed`),
        correctIds = attemptedIds.filter(id => questionResults[id] === `correct`);
    return {
        ...day,
        questionResults,
        attemptedIds,
        answeredIds,
        correctIds,
        attempts: attemptedIds.length,
        correctAttempts: correctIds.length
    }
}

function za(e, t) {
    let n = t.completedAt ? 0 : -1,
        r = 0;
    for (;;) {
        let t = e[ja(n)];
        if (!t?.completedAt) break;
        r += 1, --n
    }
    return r
}

const formulaCursorTex = {
    normal: `\\htmlClass{formula-input-caret formula-input-caret-normal}{\\color{#315e9b}{\\rule[-0.28em]{1.5pt}{0.9em}}}`,
    fraction: `\\htmlClass{formula-input-caret formula-input-caret-fraction}{\\color{#315e9b}{\\rule[-0.2em]{1.3pt}{0.76em}}}`,
    script: `\\htmlClass{formula-input-caret formula-input-caret-script}{\\color{#315e9b}{\\rule[-0.15em]{1.15pt}{0.66em}}}`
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
            let renderedSlot = slot ? renderFormulaNodes(slot, cursor, [...path, index, slotIndex], slotContext) : ``;
            // Preserve visible width for a new, empty fraction. Without it KaTeX
            // sizes the bar only to the narrow cursor.
            if (node.parts[0] === `\\frac{` && slot?.length === 0) renderedSlot += `\\phantom{00}`;
            return part + renderedSlot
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

function Ba({
    initialHistory = {},
    onRecordResult,
    username,
    onSignOut
}) {
    let [e, t] = (0, l.useState)(!1), [n, r] = (0, l.useState)(`equivalent`), [i, a] = (0, l.useState)(initialHistory), [o, s] = (0, l.useState)(Aa()), [c, u] = (0, l.useState)(0), [answerNodes, f] = (0, l.useState)([]), [cursor, setCursor] = (0, l.useState)({
        path: [],
        index: 0
    }), [questionHistory, setQuestionHistory] = (0, l.useState)([]), [p, m] = (0, l.useState)(`idle`), [h, g] = (0, l.useState)(`basic`), [_, v] = (0, l.useState)(``), [y, b] = (0, l.useState)(0), [pendingResult, setPendingResult] = (0, l.useState)(null), [savingCount, setSavingCount] = (0, l.useState)(0), [showFormulaSummary, setShowFormulaSummary] = (0, l.useState)(!1), formulaDisplayRef = (0, l.useRef)(null);
    (0, l.useEffect)(() => {
        queueMicrotask(() => {
            let e = Aa(),
                r = new Set(initialHistory[e]?.answeredIds ?? []),
                i = Na(Ta.equivalent, `${e}-equivalent-0`).findIndex(e => !r.has(e.id));
            s(e), u(i === -1 ? 0 : i);
            t(!0)
        })
    }, []);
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
        isSaving = savingCount > 0,
        persistResult = async action => {
            setSavingCount(count => count + 1);
            try {
                await onRecordResult({
                    practiceDate: action.practiceDate,
                    questionId: action.questionId,
                    result: action.result
                });
                setPendingResult(pending => pending?.id === action.id ? null : pending)
            } catch {
                setPendingResult(action), v(`进度保存失败，请检查网络后重试。`)
            } finally {
                setSavingCount(count => Math.max(0, count - 1))
            }
        },
        submitResult = (result, status) => {
            if (!te) return;
            let action = {
                id: `${o}-${te.id}-${Date.now()}`,
                practiceDate: o,
                questionId: te.id,
                result,
                status
            };
            a(history => ({
                ...history,
                [action.practiceDate]: applyResultLocally(history[action.practiceDate] ?? Ra(), action)
            })), m(status), v(``), persistResult(action)
        },
        ue = () => {
            if (te) {
                if (!d.trim()) {
                    v(`先用下方公式键写下答案，再检查。`);
                    return
                }
                v(``), La(te, submittedAnswer) ? submitResult(`correct`, `correct`) : submitResult(`wrong`, `wrong`)
            }
        },
        T = () => {
            te && (f([{
                type: `atom`,
                tex: answerWithoutAutomaticSuffix(te.answer, autoSuffix)
            }]), setCursor({
                path: [],
                index: 1
            }), submitResult(`revealed`, `revealed`))
        },
        retrySave = () => {
            pendingResult && !isSaving && persistResult(pendingResult)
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
            let question = w[previous.module]?.[previous.index],
                previousResult = question ? S.questionResults?.[question.id] : null;
            setQuestionHistory(history => history.slice(0, -1)), r(previous.module), u(previous.index);
            if (question && previousResult) {
                let previousSuffix = automaticAnswerSuffix(question);
                f([{
                    type: `atom`,
                    tex: answerWithoutAutomaticSuffix(question.answer, previousSuffix)
                }]), setCursor({
                    path: [],
                    index: 1
                }), m(`reviewed`), v(`这道题已作答，已展示正确答案。`)
            } else se()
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
                cursorElement = container?.querySelector(`.formula-input-caret`);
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
        if (!showFormulaSummary) return;
        let closeOnEscape = event => {
            event.key === `Escape` && setShowFormulaSummary(!1)
        };
        document.addEventListener(`keydown`, closeOnEscape);
        return () => document.removeEventListener(`keydown`, closeOnEscape)
    }, [showFormulaSummary]);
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
        D = p === `correct` || p === `revealed` || p === `reviewed` ? `${promptWithBoundary}${te.answer}` : `${promptWithBoundary}${renderFormulaNodes(answerNodes,cursor)}${renderedAutoSuffix}`,
        keyboardHint = n === `integral` ? `已自动补全 +C` : n === `taylor` ? `已自动补全无穷小项` : `光标位置智能插入`;
    return (0, Y.jsxs)(`main`, {
        className: `site-shell`,
        "aria-busy": isSaving,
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
            }), (0, Y.jsxs)(`div`, {
                className: `account-controls`,
                children: [(0, Y.jsx)(`button`, {
                    type: `button`,
                    className: `formula-summary-button`,
                    onClick: () => setShowFormulaSummary(!0),
                    children: `全部公式`
                }), (0, Y.jsx)(`span`, {
                    children: username
                }), (0, Y.jsx)(`button`, {
                    type: `button`,
                    onClick: onSignOut,
                    children: `退出`
                })]
            })]
        }), showFormulaSummary ? (0, Y.jsx)(`div`, {
            className: `formula-summary-backdrop`,
            role: `presentation`,
            onMouseDown: () => setShowFormulaSummary(!1),
            children: (0, Y.jsxs)(`section`, {
                className: `formula-summary-dialog`,
                role: `dialog`,
                "aria-modal": `true`,
                "aria-labelledby": `formula-summary-title`,
                onMouseDown: event => event.stopPropagation(),
                children: [(0, Y.jsxs)(`div`, {
                    className: `formula-summary-head`,
                    children: [(0, Y.jsxs)(`div`, {
                        children: [(0, Y.jsx)(`p`, {
                            children: `FORMULA CATALOG`
                        }), (0, Y.jsx)(`h2`, {
                            id: `formula-summary-title`,
                            children: `全部公式总结`
                        })]
                    }), (0, Y.jsx)(`button`, {
                        type: `button`,
                        onClick: () => setShowFormulaSummary(!1),
                        "aria-label": `关闭全部公式总结`,
                        children: `×`
                    })]
                }), (0, Y.jsxs)(`div`, {
                    className: `formula-summary-legend`,
                    children: [(0, Y.jsxs)(`span`, {
                        className: `legend-correct`,
                        children: [(0, Y.jsx)(`i`, {}), `已答对`]
                    }), (0, Y.jsxs)(`span`, {
                        className: `legend-incorrect`,
                        children: [(0, Y.jsx)(`i`, {}), `已看答案 / 待订正`]
                    }), (0, Y.jsxs)(`span`, {
                        className: `legend-pending`,
                        children: [(0, Y.jsx)(`i`, {}), `未作答`]
                    })]
                }), (0, Y.jsx)(`div`, {
                    className: `formula-summary-content`,
                    children: Oa.map(moduleName => (0, Y.jsxs)(`section`, {
                        className: `formula-summary-module`,
                        children: [(0, Y.jsxs)(`div`, {
                            className: `formula-summary-module-head`,
                            children: [(0, Y.jsx)(`h3`, {
                                children: va[moduleName].label
                            }), (0, Y.jsxs)(`span`, {
                                children: [Ta[moduleName].filter(question => C.has(question.id)).length, `/`, Ta[moduleName].length]
                            })]
                        }), (0, Y.jsx)(`div`, {
                            className: `formula-summary-grid`,
                            children: Ta[moduleName].map(question => {
                                let result = S.questionResults?.[question.id],
                                    statusClass = result === `correct` ? `completed-correct` : result ? `completed-incorrect` : `pending`,
                                    statusLabel = result === `correct` ? `已答对` : result === `revealed` ? `已看答案` : result === `wrong` ? `待订正` : `未作答`;
                                return (0, Y.jsxs)(`article`, {
                                    className: `formula-summary-item ${statusClass}`,
                                    children: [(0, Y.jsx)(`span`, {
                                        className: `formula-summary-status`,
                                        children: statusLabel
                                    }), (0, Y.jsx)(Fa, {
                                        tex: `${question.prompt}{}${question.answer}`,
                                        display: !0,
                                        className: `formula-summary-formula`
                                    }), question.condition ? (0, Y.jsxs)(`small`, {
                                        children: [`条件：`, (0, Y.jsx)(Fa, {
                                            tex: question.condition
                                        })]
                                    }) : null]
                                }, question.id)
                            })
                        })]
                    }, moduleName))
                })]
            })
        }) : null, isSaving || pendingResult ? (0, Y.jsxs)(`div`, {
            className: `sync-banner${pendingResult && !isSaving ? ` sync-error` : ``}`,
            role: pendingResult && !isSaving ? `alert` : `status`,
            children: [(0, Y.jsx)(`span`, {
                children: isSaving ? `正在保存进度，请稍候…` : `进度尚未保存，请检查网络。`
            }), pendingResult && !isSaving ? (0, Y.jsx)(`button`, {
                type: `button`,
                onClick: retrySave,
                children: `重试保存`
            }) : null]
        }) : null, (0, Y.jsx)(`nav`, {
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
                            className: `${e.wide ? `wide ` : ``}${e.icon === `fraction` ? `fraction-key` : ``}`,
                            onClick: () => fe(e.template),
                            "aria-label": e.label,
                            children: e.icon === `fraction` ? (0, Y.jsxs)(`span`, {
                                className: `fraction-key-icon`,
                                "aria-hidden": `true`,
                                children: [(0, Y.jsx)(`i`, {
                                    className: `fraction-key-box`
                                }), (0, Y.jsx)(`i`, {
                                    className: `fraction-key-bar`
                                }), (0, Y.jsx)(`i`, {
                                    className: `fraction-key-box`
                                })]
                            }) : e.label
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
                            children: p === `correct` ? `写对了` : p === `wrong` ? `还差一点` : p === `reviewed` ? `这题已作答` : `已显示答案`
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
                }), p === `reviewed` ? null : (0, Y.jsxs)(`div`, {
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

export const QUESTION_COUNT = wa.length;
export const QUESTION_IDS = new Set(wa.map(question => question.id));
export const CATALOG_VERSION = `2026-07-v1`;
export { Ba as TrainingApp };
