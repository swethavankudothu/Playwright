module.exports = {
  default: {
    require: [
      'src/support/world.js',
      'src/support/hooks.js',
      'src/step-definitions/tricentis-insurance.steps.js',
      'src/step-definitions/sauce-demo.steps.js'
    ],
    format: ['progress-bar'],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    timeout: 60000, // 60 seconds timeout for all steps
    retry: 1,
    retryTagFilter: '@retry',
    parallel: 1, // Sequential execution by default
    paths: ['src/features/tricentis-insurance.feature', 'src/features/sauce-demo.feature'],
    failFast: false,
    strict: true,
    dryRun: false,
    exit: true
  },
  parallel: {
    require: [
      'src/support/world.js',
      'src/support/hooks.js',
      'src/step-definitions/tricentis-insurance.steps.js',
      'src/step-definitions/sauce-demo.steps.js'
    ],
    format: ['progress-bar'],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    timeout: 60000, // 60 seconds
    retry: 1,
    retryTagFilter: '@retry',
    parallel: 2, // Run 2 scenarios in parallel
    paths: ['src/features/tricentis-insurance.feature', 'src/features/sauce-demo.feature'],
    failFast: false,
    strict: true,
    dryRun: false,
    exit: true
  },
  parallel4: {
    require: [
      'src/support/world.js',
      'src/support/hooks.js',
      'src/step-definitions/tricentis-insurance.steps.js',
      'src/step-definitions/sauce-demo.steps.js'
    ],
    format: ['progress-bar'],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    timeout: 60000, // 60 seconds
    retry: 1,
    retryTagFilter: '@retry',
    parallel: 4, // Run 4 scenarios in parallel
    paths: ['src/features/tricentis-insurance.feature', 'src/features/sauce-demo.feature'],
    failFast: false,
    strict: true,
    dryRun: false,
    exit: true
  }
};
