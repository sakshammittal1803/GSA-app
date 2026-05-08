(function (root, factory) {
    const api = factory();
    if (typeof module === 'object' && module.exports) {
        module.exports = api;
    }
    if (root) {
        root.SorobanShared = api;
    }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
    'use strict';

    const SOURCE_CATEGORY_KEYS = [
        'without_formula',
        'small_plus',
        'small_minus',
        'big_plus',
        'big_minus',
        'combo_plus',
        'combo_minus',
        'mixed'
    ];

    const TYPE_TO_SOURCE_CATEGORIES = {
        'soroban-direct-plus': ['without_formula'],
        'soroban-direct-minus': ['without_formula'],
        'soroban-direct': ['without_formula'],
        'soroban-small-plus': ['small_plus'],
        'soroban-small-minus': ['small_minus'],
        'soroban-small': ['small_plus', 'small_minus'],
        'soroban-big-plus': ['big_plus'],
        'soroban-big-minus': ['big_minus'],
        'soroban-big': ['big_plus', 'big_minus'],
        'soroban-combo-plus': ['combo_plus'],
        'soroban-combo-minus': ['combo_minus'],
        'soroban-combo': ['combo_plus', 'combo_minus'],
        'soroban-mixed': ['small_plus', 'small_minus', 'big_plus', 'big_minus', 'combo_plus', 'combo_minus', 'mixed'],
        'soroban-combined-plus': ['small_plus', 'big_plus', 'combo_plus'],
        'soroban-combined-minus': ['small_minus', 'big_minus', 'combo_minus']
    };

    const DIGIT_PAIRS = {
        smallAdd: [
            [1, 4], [2, 4], [3, 4], [4, 4],
            [2, 3], [3, 3], [4, 3],
            [3, 2], [4, 2],
            [4, 1]
        ],
        smallSub: [
            [5, -4], [6, -4], [7, -4], [8, -4],
            [5, -3], [6, -3], [7, -3],
            [5, -2], [6, -2],
            [5, -1]
        ],
        bigAdd: [
            [9, 1],
            [8, 2], [9, 2],
            [7, 3], [8, 3], [9, 3],
            [6, 4], [7, 4], [8, 4], [9, 4],
            [5, 5], [6, 5], [7, 5], [8, 5], [9, 5],
            [4, 6], [9, 6],
            [3, 7], [4, 7], [8, 7], [9, 7],
            [2, 8], [3, 8], [4, 8], [7, 8], [8, 8], [9, 8],
            [1, 9], [2, 9], [3, 9], [4, 9], [6, 9], [7, 9], [8, 9], [9, 9]
        ],
        bigSub: [
            [10, -9], [11, -9], [12, -9], [13, -9], [14, -9], [15, -9], [16, -9], [17, -9], [18, -9],
            [10, -8], [11, -8], [12, -8], [15, -8], [16, -8], [17, -8],
            [10, -7], [11, -7], [15, -7], [16, -7],
            [10, -6], [15, -6],
            [10, -5], [11, -5], [12, -5], [13, -5], [14, -5],
            [10, -4], [11, -4], [12, -4], [13, -4],
            [10, -3], [11, -3], [12, -3],
            [10, -2], [11, -2],
            [10, -1]
        ],
        comboAdd: [
            [5, 6], [6, 6], [7, 6], [8, 6], [9, 6],
            [5, 7], [6, 7], [7, 7], [8, 7],
            [5, 8], [6, 8], [7, 8],
            [5, 9], [6, 9]
        ],
        comboSub: [
            [11, -6], [12, -6], [13, -6], [14, -6],
            [11, -7], [12, -7], [13, -7],
            [11, -8], [12, -8],
            [11, -9]
        ]
    };

    function buildExpression(nums) {
        return nums.map((value, index) => {
            if (index === 0) return String(value);
            return value < 0 ? `- ${Math.abs(value)}` : `+ ${value}`;
        }).join(' ');
    }

    function sumSequence(nums) {
        return nums.reduce((total, value) => total + value, 0);
    }

    function createQuestionFromSequence(nums) {
        const answer = sumSequence(nums);
        return {
            sequence: nums.slice(),
            nums: nums.slice(),
            answer,
            expr: `${buildExpression(nums)} = ${answer}`
        };
    }

    function getSequenceDigitCount(sequence) {
        return sequence.reduce((maxDigits, value) => {
            const digits = String(Math.abs(Number(value) || 0)).replace(/\D/g, '').length || 1;
            return Math.max(maxDigits, digits);
        }, 1);
    }

    function inferDirection(sequence) {
        let hasPlus = false;
        let hasMinus = false;
        for (let index = 1; index < sequence.length; index += 1) {
            const value = Number(sequence[index] || 0);
            if (value > 0) hasPlus = true;
            if (value < 0) hasMinus = true;
        }
        if (hasPlus && hasMinus) return 'both';
        if (hasMinus) return 'minus';
        return 'plus';
    }

    function getDirectAdditions(val) {
        const moves = [];
        for (let index = 1; index <= 4; index += 1) {
            if ((val % 5) + index <= 4) moves.push(index);
        }
        if (val < 5) moves.push(5);
        for (let index = 6; index <= 9; index += 1) {
            if (val < 5 && (val % 5) + (index - 5) <= 4) moves.push(index);
        }
        return moves;
    }

    function getDirectSubtractions(val) {
        const moves = [];
        for (let index = 1; index <= 4; index += 1) {
            if ((val % 5) >= index) moves.push(index);
        }
        if (val >= 5) moves.push(5);
        for (let index = 6; index <= 9; index += 1) {
            if (val >= 5 && (val % 5) >= (index - 5)) moves.push(index);
        }
        return moves;
    }

    function classifyAdditionValue(currentDigit, addValue) {
        if (addValue <= 0) return 'direct';
        if (getDirectAdditions(currentDigit).includes(addValue)) return 'direct';
        if (addValue <= 4 && currentDigit < 5) return 'small_plus';
        if ((currentDigit + addValue) >= 10 && currentDigit >= 5 && addValue >= 6) return 'combo_plus';
        if ((currentDigit + addValue) >= 10) return 'big_plus';
        return 'direct';
    }

    function classifySubtractionValue(currentDigit, subValue) {
        if (subValue <= 0) return 'direct';
        if (getDirectSubtractions(currentDigit).includes(subValue)) return 'direct';
        if (subValue <= 4 && currentDigit >= 5) return 'small_minus';
        if (currentDigit < subValue && currentDigit < 5 && subValue >= 6) return 'combo_minus';
        if (currentDigit < subValue) return 'big_minus';
        return 'direct';
    }

    function classifyAdditionStep(currentValue, delta) {
        const categories = new Set();
        let carry = 0;
        let workingCurrent = Math.floor(Math.abs(currentValue));
        let workingDelta = Math.floor(Math.abs(delta));

        while (workingCurrent > 0 || workingDelta > 0 || carry > 0) {
            const currentDigit = workingCurrent % 10;
            const addDigit = workingDelta % 10;
            const totalAdd = addDigit + carry;

            if (totalAdd === 0) {
                carry = 0;
            } else if (totalAdd >= 10) {
                carry = 1;
            } else {
                const category = classifyAdditionValue(currentDigit, totalAdd);
                if (category !== 'direct') categories.add(category);
                carry = (currentDigit + totalAdd) >= 10 ? 1 : 0;
            }

            workingCurrent = Math.floor(workingCurrent / 10);
            workingDelta = Math.floor(workingDelta / 10);
        }

        return {
            valid: true,
            categories: Array.from(categories)
        };
    }

    function classifySubtractionStep(currentValue, delta) {
        const categories = new Set();
        let borrow = 0;
        let workingCurrent = Math.floor(Math.abs(currentValue));
        let workingDelta = Math.floor(Math.abs(delta));

        while (workingCurrent > 0 || workingDelta > 0 || borrow > 0) {
            const currentDigit = workingCurrent % 10;
            const subDigit = workingDelta % 10;
            const totalSub = subDigit + borrow;

            if (totalSub === 0) {
                borrow = 0;
            } else if (totalSub >= 10) {
                borrow = 1;
            } else {
                const category = classifySubtractionValue(currentDigit, totalSub);
                if (category !== 'direct') categories.add(category);
                borrow = currentDigit < totalSub ? 1 : 0;
            }

            workingCurrent = Math.floor(workingCurrent / 10);
            workingDelta = Math.floor(workingDelta / 10);
        }

        return {
            valid: true,
            categories: Array.from(categories)
        };
    }

    function classifyStep(currentValue, delta) {
        if (!Number.isFinite(currentValue) || !Number.isFinite(delta)) {
            return { valid: false, categories: [] };
        }
        if (delta === 0) {
            return { valid: true, categories: [] };
        }
        if (delta > 0) {
            return classifyAdditionStep(currentValue, delta);
        }
        if (currentValue + delta < 0) {
            return { valid: false, categories: [] };
        }
        return classifySubtractionStep(currentValue, delta);
    }

    function classifySequence(sequence) {
        if (!Array.isArray(sequence) || sequence.length < 2) {
            return {
                valid: false,
                overallCategory: null,
                categoriesEncountered: [],
                direction: 'plus',
                answer: null
            };
        }

        const numbers = sequence.map(value => Number(value));
        if (numbers.some(value => !Number.isFinite(value))) {
            return {
                valid: false,
                overallCategory: null,
                categoriesEncountered: [],
                direction: 'plus',
                answer: null
            };
        }

        let runningTotal = numbers[0];
        if (runningTotal < 0) {
            return {
                valid: false,
                overallCategory: null,
                categoriesEncountered: [],
                direction: inferDirection(numbers),
                answer: null
            };
        }

        const encountered = new Set();
        const stepReports = [];

        for (let index = 1; index < numbers.length; index += 1) {
            const delta = numbers[index];
            const report = classifyStep(runningTotal, delta);
            if (!report.valid) {
                return {
                    valid: false,
                    overallCategory: null,
                    categoriesEncountered: Array.from(encountered),
                    direction: inferDirection(numbers),
                    answer: null
                };
            }

            report.categories.forEach(category => encountered.add(category));
            runningTotal += delta;
            if (runningTotal < 0) {
                return {
                    valid: false,
                    overallCategory: null,
                    categoriesEncountered: Array.from(encountered),
                    direction: inferDirection(numbers),
                    answer: null
                };
            }

            stepReports.push({
                before: runningTotal - delta,
                delta,
                categories: report.categories.slice()
            });
        }

        let overallCategory = 'without_formula';
        if (encountered.size === 1) {
            overallCategory = Array.from(encountered)[0];
        } else if (encountered.size > 1) {
            overallCategory = 'mixed';
        }

        return {
            valid: true,
            overallCategory,
            categoriesEncountered: Array.from(encountered),
            direction: inferDirection(numbers),
            answer: runningTotal,
            steps: stepReports
        };
    }

    function getSourceCategoriesForType(type) {
        return (TYPE_TO_SOURCE_CATEGORIES[type] || []).slice();
    }

    function matchesType(reportOrSequence, type) {
        const report = Array.isArray(reportOrSequence)
            ? classifySequence(reportOrSequence)
            : reportOrSequence;

        if (!report || !report.valid) return false;

        const encountered = Array.isArray(report.categoriesEncountered)
            ? report.categoriesEncountered
            : [];
        const isSubsetOf = (allowedCategories) =>
            encountered.length > 0 && encountered.every(category => allowedCategories.includes(category));

        switch (type) {
            case 'soroban-direct-plus':
                return report.overallCategory === 'without_formula' && report.direction === 'plus';
            case 'soroban-direct-minus':
                return report.overallCategory === 'without_formula' && report.direction === 'minus';
            case 'soroban-direct':
                return report.overallCategory === 'without_formula';
            case 'soroban-small-plus':
                return report.overallCategory === 'small_plus';
            case 'soroban-small-minus':
                return report.overallCategory === 'small_minus';
            case 'soroban-small':
                return isSubsetOf(['small_plus', 'small_minus']);
            case 'soroban-big-plus':
                return report.overallCategory === 'big_plus';
            case 'soroban-big-minus':
                return report.overallCategory === 'big_minus';
            case 'soroban-big':
                return isSubsetOf(['big_plus', 'big_minus']);
            case 'soroban-combo-plus':
                return report.overallCategory === 'combo_plus';
            case 'soroban-combo-minus':
                return report.overallCategory === 'combo_minus';
            case 'soroban-combo':
                return isSubsetOf(['combo_plus', 'combo_minus']);
            case 'soroban-combined-plus':
                return ['small_plus', 'big_plus', 'combo_plus'].includes(report.overallCategory);
            case 'soroban-combined-minus':
                return ['small_minus', 'big_minus', 'combo_minus'].includes(report.overallCategory);
            case 'soroban-mixed':
                return report.overallCategory !== 'without_formula';
            default:
                return false;
        }
    }

    function validateQuestionAgainstType(questionOrSequence, type) {
        const sequence = Array.isArray(questionOrSequence)
            ? questionOrSequence
            : (questionOrSequence?.nums || questionOrSequence?.sequence || []);
        const report = classifySequence(sequence);
        return {
            valid: matchesType(report, type),
            report
        };
    }

    function getSorobanDigitPairs(type) {
        if (type === 'soroban-small-plus') return { add: DIGIT_PAIRS.smallAdd.slice(), sub: [], formulaBased: true };
        if (type === 'soroban-big-plus') return { add: DIGIT_PAIRS.bigAdd.slice(), sub: [], formulaBased: true };
        if (type === 'soroban-combo-plus') return { add: DIGIT_PAIRS.comboAdd.slice(), sub: [], formulaBased: true };

        if (type === 'soroban-small-minus') return { add: DIGIT_PAIRS.smallAdd.slice(), sub: DIGIT_PAIRS.smallSub.slice(), forceMode: 'sub', formulaBased: true };
        if (type === 'soroban-big-minus') return { add: DIGIT_PAIRS.bigAdd.slice(), sub: DIGIT_PAIRS.bigSub.slice(), forceMode: 'sub', formulaBased: true };
        if (type === 'soroban-combo-minus') return { add: DIGIT_PAIRS.comboAdd.slice(), sub: DIGIT_PAIRS.comboSub.slice(), forceMode: 'sub', formulaBased: true };

        if (type === 'soroban-small') return { add: DIGIT_PAIRS.smallAdd.slice(), sub: DIGIT_PAIRS.smallSub.slice(), formulaBased: true };
        if (type === 'soroban-big') return { add: DIGIT_PAIRS.bigAdd.slice(), sub: DIGIT_PAIRS.bigSub.slice(), formulaBased: true };
        if (type === 'soroban-combo') return { add: DIGIT_PAIRS.comboAdd.slice(), sub: DIGIT_PAIRS.comboSub.slice(), formulaBased: true };

        if (type === 'soroban-mixed') {
            return {
                add: [...DIGIT_PAIRS.smallAdd, ...DIGIT_PAIRS.bigAdd, ...DIGIT_PAIRS.comboAdd],
                sub: [...DIGIT_PAIRS.smallSub, ...DIGIT_PAIRS.bigSub, ...DIGIT_PAIRS.comboSub],
                formulaBased: true
            };
        }

        if (type === 'soroban-combined-plus') {
            return {
                add: [...DIGIT_PAIRS.smallAdd, ...DIGIT_PAIRS.bigAdd, ...DIGIT_PAIRS.comboAdd],
                sub: [],
                formulaBased: true
            };
        }

        if (type === 'soroban-combined-minus') {
            return {
                add: [...DIGIT_PAIRS.smallAdd, ...DIGIT_PAIRS.bigAdd, ...DIGIT_PAIRS.comboAdd],
                sub: [...DIGIT_PAIRS.smallSub, ...DIGIT_PAIRS.bigSub, ...DIGIT_PAIRS.comboSub],
                forceMode: 'sub',
                formulaBased: true
            };
        }

        return null;
    }

    return {
        SOURCE_CATEGORY_KEYS,
        TYPE_TO_SOURCE_CATEGORIES,
        buildExpression,
        createQuestionFromSequence,
        getSequenceDigitCount,
        inferDirection,
        getDirectAdditions,
        getDirectSubtractions,
        classifyStep,
        classifySequence,
        getSourceCategoriesForType,
        getSorobanDigitPairs,
        matchesType,
        validateQuestionAgainstType
    };
});
