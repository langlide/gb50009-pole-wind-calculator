'use strict';
module.exports = function (calc, c) { return calc.windCalc(c.model, c.inputs); };
module.exports.assert = function (calc, a) { if (a.fn === 'w0FromV') return calc.w0FromV(a.args[0]); if (a.fn === 'muZ') return calc.muZ.apply(null, a.args); if (a.fn === 'sectionW') return calc.sectionW.apply(null, a.args); throw new Error('unknown ' + a.fn); };
