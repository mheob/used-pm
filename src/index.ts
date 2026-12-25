interface PackageManager {
	name: string;
	version: string;
}

function getCurrentPackageManager(): PackageManager | undefined {
	const userAgent = process.env.npm_config_user_agent;
	if (!userAgent) return undefined;

	const packageManager = userAgent.split(' ')[0];
	if (typeof packageManager !== 'string' || packageManager === '') return undefined;

	const separatorPosition = packageManager.indexOf('/');

	if (separatorPosition <= 0) {
		return {
			name: packageManager,
			version: '',
		};
	}

	return {
		name: packageManager.slice(0, separatorPosition),
		version: packageManager.slice(separatorPosition + 1),
	};
}

export default getCurrentPackageManager;
