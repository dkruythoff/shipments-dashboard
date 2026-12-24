// One part of a BEM name: lowercase words joined by single hyphens.
const word = "[a-z][a-z0-9]*(?:-[a-z0-9]+)*";
// Everything the project ships lives in the `sd-` namespace.
const namespace = "sd-";

export default {
	extends: ["stylelint-config-standard"],
	ignoreFiles: ["**/dist/**", "**/storybook-static/**"],
	rules: {
		// Blank lines and comment placement are the author's grouping, as in
		// Prettier.
		"comment-empty-line-before": null,
		"custom-property-empty-line-before": null,
		"declaration-empty-line-before": null,
		// The grid-template longhands read better than the shorthand.
		"declaration-block-no-redundant-longhand-properties": [
			true,
			{ ignoreShorthands: ["grid-template"] },
		],
		"custom-property-pattern": [
			`^${namespace}${word}$`,
			{ message: `Expected a custom property named --${namespace}…` },
		],
		"import-notation": "string",
		"selector-class-pattern": [
			`^${namespace}${word}(?:__${word})?(?:--${word})?$`,
			{ message: `Expected a BEM class: ${namespace}block__element--modifier` },
		],
	},
};
