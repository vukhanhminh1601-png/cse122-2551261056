'use strict';

const BINARY_OPERATORS = new Set(['+', '−', '×', '÷']);
const ALL_OPERATORS = new Set(['+', '−', '×', '÷', '%']);
const MAX_EXPRESSION_LENGTH = 60;

/**
 * Đảm bảo kết quả số hữu hạn, ném lỗi OVERFLOW nếu tràn số.
 * @param {number} value
 * @returns {number}
 */
const ensureFinite = (value) => {
    if (!Number.isFinite(value)) {
        throw new Error('OVERFLOW');
    }
    return value;
};

/**
 * Chuẩn hóa ký tự hiển thị thành ký tự toán học ASCII.
 * @param {string} raw
 * @returns {string}
 */
const normalizeExpression = (raw) =>
    String(raw)
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/−/g, '-')
        .replace(/\s+/g, '');

/**
 * Tách biểu thức thành mảng token hợp lệ (số, toán tử, dấu ngoặc).
 * @param {string} expr
 * @returns {Array<{type: string, value: number|string}>}
 */
const tokenizeExpression = (expr) => {
    const tokens = [];
    let index = 0;

    while (index < expr.length) {
        const ch = expr[index];

        if ((ch >= '0' && ch <= '9') || ch === '.') {
            let numStr = '';
            let dotCount = 0;

            while (index < expr.length && ((expr[index] >= '0' && expr[index] <= '9') || expr[index] === '.')) {
                if (expr[index] === '.') {
                    dotCount += 1;
                }
                numStr += expr[index];
                index += 1;
            }

            if (dotCount > 1 || numStr === '.') {
                throw new Error('SYNTAX_ERROR');
            }

            if (index < expr.length && (expr[index] === 'e' || expr[index] === 'E')) {
                numStr += expr[index];
                index += 1;
                if (index < expr.length && (expr[index] === '+' || expr[index] === '-')) {
                    numStr += expr[index];
                    index += 1;
                }
                let expDigits = 0;
                while (index < expr.length && expr[index] >= '0' && expr[index] <= '9') {
                    numStr += expr[index];
                    index += 1;
                    expDigits += 1;
                }
                if (expDigits === 0) {
                    throw new Error('SYNTAX_ERROR');
                }
            }

            tokens.push({ type: 'number', value: ensureFinite(Number(numStr)) });
            continue;
        }

        if ('+-*/%()'.includes(ch)) {
            tokens.push({ type: 'op', value: ch });
            index += 1;
            continue;
        }

        throw new Error('SYNTAX_ERROR');
    }

    return tokens;
};

/**
 * Tính giá trị biểu thức toán học an toàn bằng parser đệ quy (không dùng eval).
 * @param {string} raw
 * @returns {number}
 */
const evaluateExpression = (raw) => {
    const normalized = normalizeExpression(raw);
    if (!normalized) {
        return 0;
    }
    if (normalized.length > MAX_EXPRESSION_LENGTH) {
        throw new Error('SYNTAX_ERROR');
    }

    const tokens = tokenizeExpression(normalized);
    let pos = 0;

    const peek = () => tokens[pos] || null;
    const consume = () => {
        const tok = tokens[pos];
        pos += 1;
        return tok;
    };

    const parsePrimary = () => {
        const tok = peek();
        if (!tok) {
            throw new Error('SYNTAX_ERROR');
        }
        if (tok.type === 'number') {
            consume();
            return tok.value;
        }
        if (tok.value === '(') {
            consume();
            const value = parseExpression();
            const closing = consume();
            if (!closing || closing.value !== ')') {
                throw new Error('SYNTAX_ERROR');
            }
            return value;
        }
        throw new Error('SYNTAX_ERROR');
    };

    const parsePostfix = () => {
        let value = parsePrimary();
        while (peek() && peek().value === '%') {
            const afterPercent = tokens[pos + 1];
            const startsOperand = afterPercent && (afterPercent.type === 'number' || afterPercent.value === '(');
            if (startsOperand) {
                break;
            }
            consume();
            value /= 100;
        }
        return value;
    };

    const parseUnary = () => {
        const tok = peek();
        if (tok && (tok.value === '+' || tok.value === '-')) {
            consume();
            const operand = parseUnary();
            return tok.value === '-' ? -operand : operand;
        }
        return parsePostfix();
    };

    const parseTerm = () => {
        let value = parseUnary();
        while (peek() && (peek().value === '*' || peek().value === '/' || peek().value === '%')) {
            const op = consume().value;
            const right = parseUnary();
            if (op === '*') {
                value = ensureFinite(value * right);
            } else if (op === '/') {
                if (right === 0) {
                    throw new Error('DIV_ZERO');
                }
                value = ensureFinite(value / right);
            } else {
                if (right === 0) {
                    throw new Error('DIV_ZERO');
                }
                value = ensureFinite(value % right);
            }
        }
        return value;
    };

    const parseExpression = () => {
        let value = parseTerm();
        while (peek() && (peek().value === '+' || peek().value === '-')) {
            const op = consume().value;
            const right = parseTerm();
            value = ensureFinite(op === '+' ? value + right : value - right);
        }
        return value;
    };

    const result = ensureFinite(parseExpression());
    if (pos !== tokens.length) {
        throw new Error('SYNTAX_ERROR');
    }
    return result;
};

/**
 * Định dạng kết quả số gọn sạch, loại bỏ sai số dấu phẩy động.
 * @param {number} value
 * @returns {string}
 */
const formatResult = (value) => {
    ensureFinite(value);
    const cleaned = Object.is(value, -0) ? 0 : Number(value.toPrecision(12));
    return String(cleaned);
};

/**
 * Gợi ý dấu ngoặc phù hợp tiếp theo dựa trên biểu thức hiện tại.
 * @param {string} expr
 * @returns {string}
 */
const getNextParen = (expr) => {
    let openCount = 0;
    for (const ch of expr) {
        if (ch === '(') openCount += 1;
        else if (ch === ')') openCount -= 1;
    }

    const last = expr.slice(-1);
    const endsWithValue = (last >= '0' && last <= '9') || last === ')' || last === '%';

    if (openCount > 0 && endsWithValue) {
        return ')';
    }
    if (endsWithValue) {
        return '×(';
    }
    return '(';
};

/**
 * Định dạng biểu thức hiển thị có khoảng trắng quanh phép tính để dễ đọc.
 * @param {string} expr
 * @returns {string}
 */
const formatDisplayExpression = (expr) => {
    let out = '';
    for (let i = 0; i < expr.length; i += 1) {
        const ch = expr[i];
        const prev = i > 0 ? expr[i - 1] : '';
        const next = i + 1 < expr.length ? expr[i + 1] : '';

        if (ch === '+' || ch === '×' || ch === '÷') {
            out += ` ${ch} `;
        } else if (ch === '−') {
            const isUnary = i === 0 || prev === '(' || BINARY_OPERATORS.has(prev);
            out += isUnary ? '−' : ' − ';
        } else if (ch === '%') {
            const isModulo = (next >= '0' && next <= '9') || next === '(';
            out += isModulo ? ' % ' : '%';
        } else {
            out += ch;
        }
    }
    return out.replace(/\s+/g, ' ').trim();
};

const initCalculator = () => {
    const expressionEl = document.getElementById('expression');
    const resultEl = document.getElementById('result');
    const keypadEl = document.getElementById('keypad');

    let currentExpression = '';
    let justEvaluated = false;
    let hasError = false;

    const renderScreen = (resultText = '0') => {
        expressionEl.textContent = formatDisplayExpression(currentExpression);
        resultEl.textContent = resultText;
    };

    const appendDigit = (digit) => {
        let nextResult = resultEl.textContent;
        if (justEvaluated || hasError) {
            currentExpression = '';
            justEvaluated = false;
            hasError = false;
            nextResult = '0';
        }

        if (currentExpression.length >= MAX_EXPRESSION_LENGTH) {
            return;
        }

        if (digit === '.') {
            const parts = currentExpression.split(/[+−×÷%()]/);
            const activeNumber = parts[parts.length - 1];
            if (activeNumber.includes('.')) {
                return;
            }
            const addition = activeNumber === '' ? '0.' : '.';
            if (currentExpression.length + addition.length > MAX_EXPRESSION_LENGTH) {
                return;
            }
            currentExpression += addition;
        } else {
            currentExpression += digit;
        }

        renderScreen(nextResult);
    };

    const appendOperator = (op) => {
        if (hasError) {
            currentExpression = '';
            hasError = false;
            justEvaluated = false;
        }
        justEvaluated = false;

        if (!currentExpression && op !== '−') {
            renderScreen('0');
            return;
        }

        const last = currentExpression.slice(-1);
        if (last === '(' && op !== '−') {
            return;
        }

        if (BINARY_OPERATORS.has(last) && op !== '−') {
            currentExpression = currentExpression.slice(0, -1) + op;
        } else {
            if (currentExpression.length >= MAX_EXPRESSION_LENGTH) {
                return;
            }
            currentExpression += op;
        }
        renderScreen(resultEl.textContent === 'Lỗi chia 0' || resultEl.textContent === 'Lỗi tràn số' || resultEl.textContent === 'Lỗi cú pháp' ? '0' : resultEl.textContent);
    };

    const handleParen = () => {
        let nextResult = resultEl.textContent;
        if (justEvaluated || hasError) {
            currentExpression = '';
            justEvaluated = false;
            hasError = false;
            nextResult = '0';
        }
        const paren = getNextParen(currentExpression);
        if (currentExpression.length + paren.length > MAX_EXPRESSION_LENGTH) {
            return;
        }
        currentExpression += paren;
        renderScreen(nextResult);
    };

    const clearAll = () => {
        currentExpression = '';
        justEvaluated = false;
        hasError = false;
        renderScreen('0');
    };

    const backspace = () => {
        if (justEvaluated || hasError) {
            clearAll();
            return;
        }
        currentExpression = currentExpression.slice(0, -1);
        renderScreen(currentExpression ? resultEl.textContent : '0');
    };

    const compute = () => {
        if (!currentExpression) {
            renderScreen('0');
            return;
        }
        try {
            const value = evaluateExpression(currentExpression);
            const formatted = formatResult(value);
            renderScreen(formatted);
            currentExpression = formatted;
            justEvaluated = true;
            hasError = false;
        } catch (err) {
            let message = 'Lỗi cú pháp';
            if (err.message === 'DIV_ZERO') {
                message = 'Lỗi chia 0';
            } else if (err.message === 'OVERFLOW') {
                message = 'Lỗi tràn số';
            }
            renderScreen(message);
            justEvaluated = true;
            hasError = true;
        }
    };

    keypadEl.addEventListener('click', (event) => {
        const btn = event.target.closest('button');
        if (!btn) {
            return;
        }

        const action = btn.dataset.action;
        const value = btn.dataset.value;

        if (action === 'clear') {
            clearAll();
        } else if (action === 'paren') {
            handleParen();
        } else if (action === 'equals') {
            compute();
        } else if (value) {
            if (ALL_OPERATORS.has(value)) {
                appendOperator(value);
            } else {
                appendDigit(value);
            }
        }
    });

    document.addEventListener('keydown', (event) => {
        const { key } = event;
        if ((key >= '0' && key <= '9') || key === '.') {
            appendDigit(key);
        } else if (key === '+') {
            appendOperator('+');
        } else if (key === '-') {
            appendOperator('−');
        } else if (key === '*') {
            appendOperator('×');
        } else if (key === '/') {
            event.preventDefault();
            appendOperator('÷');
        } else if (key === '%') {
            appendOperator('%');
        } else if (key === '(' || key === ')') {
            handleParen();
        } else if (key === 'Enter' || key === '=') {
            event.preventDefault();
            compute();
        } else if (key === 'Backspace') {
            backspace();
        } else if (key === 'Escape' || key === 'Delete' || key === 'c' || key === 'C') {
            clearAll();
        }
    });

    renderScreen('0');
};

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCalculator);
} else {
    initCalculator();
}
