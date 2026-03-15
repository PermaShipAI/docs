// PermaShip.ai — Automation Readiness Scorecard
(function () {
  var QUESTIONS = [
    {
      text: 'How do you currently trigger deployments to production?',
      options: [
        { label: 'Manually — someone runs commands or clicks a button each time', score: 0 },
        { label: 'Scripted — we have scripts, but a human still kicks them off', score: 1 },
        { label: 'Fully automated — commits or merges trigger the pipeline with no manual steps', score: 2 }
      ]
    },
    {
      text: 'How does your team handle code review and approval before merging?',
      options: [
        { label: 'Ad-hoc — whoever is around takes a look when they can', score: 0 },
        { label: 'Informal process — we have norms but no enforced rules', score: 1 },
        { label: 'Formal gates — branch protection rules, required reviewers, and merge checks are enforced', score: 2 }
      ]
    },
    {
      text: 'How would you describe your automated test coverage?',
      options: [
        { label: 'Minimal — a handful of tests or none at all', score: 0 },
        { label: 'Moderate — key paths are covered but gaps exist', score: 1 },
        { label: 'Comprehensive — unit, integration, and end-to-end tests run on every change', score: 2 }
      ]
    },
    {
      text: 'What is your typical change lead time from commit to production?',
      options: [
        { label: 'Weeks — changes queue up and batch releases happen infrequently', score: 0 },
        { label: 'Days — we aim for frequent releases but the process still takes time', score: 1 },
        { label: 'Hours — changes reach production the same day they are merged', score: 2 }
      ]
    },
    {
      text: 'How do you handle security and compliance checks in your pipeline?',
      options: [
        { label: 'Manual — reviews happen outside the pipeline, if at all', score: 0 },
        { label: 'Automated scans — tools run but findings don\'t always block deploys', score: 1 },
        { label: 'Policy-enforced — security and compliance gates are required steps that must pass', score: 2 }
      ]
    },
    {
      text: 'How observable is your deployment pipeline?',
      options: [
        { label: 'Black box — we find out something failed when users complain', score: 0 },
        { label: 'Partial — some logs and alerts exist but coverage is incomplete', score: 1 },
        { label: 'Full observability — structured logs, metrics, traces, and alerts cover every stage', score: 2 }
      ]
    }
  ];

  var TIERS = [
    {
      maxScore: 30,
      label: 'Manual',
      description: 'Your team still relies heavily on manual steps throughout the delivery process. This creates bottlenecks, increases error risk, and slows you down. The biggest wins come from automating your deployment trigger and adding a basic CI pipeline.'
    },
    {
      maxScore: 55,
      label: 'Emerging',
      description: 'You have made a solid start — scripts and some automation are in place — but consistency is still a challenge. Standardising your pipeline, closing test coverage gaps, and enforcing merge gates will unlock significantly faster delivery.'
    },
    {
      maxScore: 80,
      label: 'Advanced',
      description: 'Your automation practices are strong. Deployments are frequent and largely reliable. Focus now on tightening your feedback loops: faster test runs, policy-as-code for security, and end-to-end pipeline observability will take you to the next level.'
    },
    {
      maxScore: 100,
      label: 'Optimized',
      description: 'You are operating at the top of the automation maturity curve. Deployments are automatic, safe, and fully observable. Your focus can shift to continuous optimisation — reducing latency, improving recovery time, and scaling reliability across more services.'
    }
  ];

  var currentQ = 0;
  var answers = [];

  var elQuestions, elResult, elStep, elQuestionText, elOptions, elScoreValue, elScoreTier, elScoreDesc, elCta;

  function init() {
    elQuestions = document.getElementById('scorecard-questions');
    elResult = document.getElementById('scorecard-result');
    elStep = document.getElementById('scorecard-step');
    elQuestionText = document.getElementById('scorecard-question-text');
    elOptions = document.getElementById('scorecard-options');
    elScoreValue = document.getElementById('scorecard-score-value');
    elScoreTier = document.getElementById('scorecard-score-tier');
    elScoreDesc = document.getElementById('scorecard-score-desc');
    elCta = document.getElementById('scorecard-cta');

    if (!elQuestions || !elResult) return;

    elCta.addEventListener('click', function () {
      if (window.gtag) {
        gtag('event', 'soft_cta_clicked', {
          cta_destination: '/product',
          cta_label: 'See how PermaShip can help \u2192'
        });
      }
    });

    renderQuestion(currentQ);
  }

  function renderQuestion(i) {
    var q = QUESTIONS[i];
    elStep.textContent = 'Question ' + (i + 1) + ' of ' + QUESTIONS.length;
    elQuestionText.textContent = q.text;

    // Clear previous options
    elOptions.innerHTML = '';

    q.options.forEach(function (opt, idx) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = opt.label;
      btn.className = [
        'w-full text-left px-5 py-4',
        'bg-harbor-navy border border-fog-gray/20 rounded-surface',
        'text-dock-white text-sm leading-snug',
        'hover:border-wake-teal hover:text-wake-teal',
        'transition-colors duration-200',
        'cursor-pointer'
      ].join(' ');
      btn.addEventListener('click', function () {
        handleAnswer(i, opt.score);
      });
      elOptions.appendChild(btn);
    });
  }

  function handleAnswer(i, score) {
    answers.push(score);
    currentQ += 1;

    if (currentQ === QUESTIONS.length) {
      showResult();
    } else {
      renderQuestion(currentQ);
    }
  }

  function showResult() {
    var sum = answers.reduce(function (acc, v) { return acc + v; }, 0);
    var normalizedScore = Math.round((sum / 12) * 100);

    var tier = TIERS[TIERS.length - 1];
    for (var t = 0; t < TIERS.length; t++) {
      if (normalizedScore <= TIERS[t].maxScore) {
        tier = TIERS[t];
        break;
      }
    }

    elScoreValue.textContent = normalizedScore + '%';
    elScoreTier.textContent = tier.label;
    elScoreDesc.textContent = tier.description;

    if (window.gtag) {
      gtag('event', 'assessment_completed', {
        score: normalizedScore,
        tier: tier.label
      });
    }

    elQuestions.classList.add('hidden');
    elResult.classList.remove('hidden');
  }

  document.addEventListener('DOMContentLoaded', init);
})();
