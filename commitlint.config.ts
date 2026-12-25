import defaultConfig from '@mheob/commitlint-config';

export default {
	...defaultConfig,
	prompt: {
		...defaultConfig.prompt,
		allowEmptyScopes: true,
		scopes: ['deps', 'release', 'repo'],
	},
};
