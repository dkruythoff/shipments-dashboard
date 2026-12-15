// One part of a BEM name: lowercase words joined by single hyphens.
const word = "[a-z][a-z0-9]*(?:-[a-z0-9]+)*";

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
		"import-notation": "string",
		"selector-class-pattern": [
			`^${word}(?:__${word})?(?:--${word})?$`,
			{ message: "Expected a BEM class name (block__element--modifier)" },
		],
	},
};
