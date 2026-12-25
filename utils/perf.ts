// i: Thanks to https://github.com/sounisi5011 for this benchmarking script

import { performance } from 'node:perf_hooks';

function benchmark(name: string, testFunction: () => unknown): void {
	const RUNS = 99_999;
	const start = performance.now();
	for (let index = 0; index < RUNS; index++) {
		testFunction();
	}
	const end = performance.now();
	console.info(name, `${end - start}ms`);
}

/** What `indexOf` returns when the text is missing. */
const NOT_FOUND = -1;

const userAgent = 'npm/6.14.18 node/v18.16.0 linux x64 ci/github-actions';

// This is run first to avoid the effect of the dynamic optimization process in JS runtime
benchmark('do nothing', () => userAgent);

benchmark(`userAgent.split(' ')[0]`, () => userAgent.split(' ')[0]);
benchmark(`userAgent.split(' ', 1)[0]`, () => userAgent.split(' ', 1)[0]);
benchmark(`userAgent.indexOf(' ')`, () => {
	const userAgentSeparatorPosition = userAgent.indexOf(' ');
	return userAgentSeparatorPosition === NOT_FOUND
		? userAgent
		: userAgent.slice(0, userAgentSeparatorPosition);
});
