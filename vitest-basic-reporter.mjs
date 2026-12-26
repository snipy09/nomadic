// The `basic` reporter that `vitest run --reporter=basic` asks for; vitest 4 dropped the built-in one.
// Aliased to `basic` in vitest.config.ts.
export default class BasicReporter {
  onTestRunEnd(testModules, unhandledErrors) {
    let passed = 0;
    let failed = 0;
    let skipped = 0;
    let failedFiles = 0;
    let passedFiles = 0;
    for (const mod of testModules) {
      const fileFailed = mod.state?.() === 'failed';
      if (fileFailed) failedFiles++;
      else if (mod.state?.() === 'passed') passedFiles++;
      let hasFailure = false;
      for (const test of mod.children.allTests()) {
        const state = test.result().state;
        if (state === 'passed') passed++;
        else if (state === 'failed') {
          failed++;
          hasFailure = true;
          console.log(` FAIL  ${test.fullName}`);
          for (const err of test.result().errors ?? []) {
            console.log(
              `       ${String(err.message ?? err)
                .split('\n')
                .slice(0, 6)
                .join('\n       ')}`
            );
          }
        } else skipped++;
      }
      for (const err of mod.errors?.() ?? []) {
        hasFailure = true;
        console.log(` ERROR ${mod.moduleId}\n       ${String(err.message ?? err).split('\n')[0]}`);
      }
      if (fileFailed || hasFailure) console.log(` FAIL  ${mod.moduleId}`);
    }
    console.log(
      `\n Test Files  ${failedFiles ? `${failedFiles} failed | ` : ''}${passedFiles} passed (${testModules.length})`
    );
    console.log(
      `      Tests  ${failed ? `${failed} failed | ` : ''}${passed} passed${skipped ? ` | ${skipped} skipped` : ''} (${passed + failed + skipped})`
    );
    if (unhandledErrors?.length) {
      console.log(` Unhandled Errors  ${unhandledErrors.length}`);
      for (const err of unhandledErrors) console.log(`       ${String(err).split('\n')[0]}`);
    }
  }
}
