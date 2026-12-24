/* Loan engine. Pure functions, no DOM. Rules come from Problem Statement P11, Module 2. */
(function (root) {
  'use strict';

  var SCHEMES = {
    micro: { id: 'micro', rate: 6.5, quarters: 12, moratorium: 1, maxProject: 140000, maxLoan: 125000 },
    term: { id: 'term', rate: 8, quarters: 28, moratorium: 2, maxProject: 5000000, maxLoan: 4500000 }
  };
  var MARGIN_SHARE = 0.10;

  // Planning assumption (not from the problem statement): how a project budget is split.
  var DEFAULT_SPLIT = { equipment: 0.70, working: 0.20, reserve: 0.10 };

  function pickScheme(projectCost) {
    // The statement leaves exactly 1.40 lakh undefined; we treat it as Micro Finance.
    return projectCost <= SCHEMES.micro.maxProject ? SCHEMES.micro : SCHEMES.term;
  }

  function schedule(loan, scheme) {
    var r = scheme.rate / 100 / 4;
    var n = scheme.quarters - scheme.moratorium;
    var instalment = Math.round(loan * r / (1 - Math.pow(1 + r, -n)));
    var rows = [], balance = loan;
    for (var q = 1; q <= scheme.quarters; q++) {
      var interest = Math.round(balance * r);
      var inMoratorium = q <= scheme.moratorium;
      var principal = inMoratorium ? 0 : instalment - interest;
      if (q === scheme.quarters) principal = balance; // last payment absorbs rounding
      balance -= principal;
      rows.push({ quarter: q, moratorium: inMoratorium, interest: interest, principal: principal, payment: interest + principal, balance: balance });
    }
    return { rows: rows, instalment: instalment };
  }

  function plan(savings, split) {
    savings = Math.round(Number(savings));
    if (!isFinite(savings) || savings <= 0) throw new RangeError('savings must be a positive amount');
    split = split || DEFAULT_SPLIT;

    var wanted = Math.round(savings / MARGIN_SHARE);
    var overLimit = wanted > SCHEMES.term.maxProject;
    var project = Math.min(wanted, SCHEMES.term.maxProject);
    var scheme = pickScheme(project);
    var uncapped = Math.round(project * (1 - MARGIN_SHARE));
    var loan = Math.min(uncapped, scheme.maxLoan);
    var own = project - loan;
    var s = schedule(loan, scheme);
    var totalInterest = s.rows.reduce(function (a, x) { return a + x.interest; }, 0);
    var working = Math.round(project * split.working);
    var reserve = Math.round(project * split.reserve);

    return {
      savings: savings, project: project, loan: loan, own: own,
      scheme: scheme, overLimit: overLimit, loanCapped: loan < uncapped,
      shortfall: Math.max(0, own - savings), leftover: Math.max(0, savings - own),
      instalment: s.instalment, moratoriumPayment: s.rows[0].payment,
      monthlyNeed: Math.ceil(s.instalment / 3),
      rows: s.rows, totalInterest: totalInterest, totalPaid: loan + totalInterest,
      budget: { equipment: project - working - reserve, working: working, reserve: reserve },
      monthlyOperating: Math.round(working / 3) // working capital is sized to cover 3 months
    };
  }

  var api = { SCHEMES: SCHEMES, plan: plan, schedule: schedule, pickScheme: pickScheme };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Finance = api;
})(typeof window !== 'undefined' ? window : globalThis);
