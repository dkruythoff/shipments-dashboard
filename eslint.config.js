import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import vue from "eslint-plugin-vue";
import { defineConfig, globalIgnores } from "eslint/config";
import globals from "globals";
import tseslint from "typescript-eslint";

export default defineConfig(
	globalIgnores(["**/dist", "**/storybook-static", "**/.vitest-attachments"]),
	{
		files: ["**/*.{js,ts,vue}"],
		extends: [js.configs.recommended, tseslint.configs.recommended],
		rules: {
			// Leaving fields out with a rest pattern is how objects are trimmed.
			"@typescript-eslint/no-unused-vars": [
				"error",
				{ ignoreRestSiblings: true },
			],
		},
	},
	{
		files: ["**/*.vue"],
		extends: [vue.configs["flat/recommended"]],
		languageOptions: {
			parserOptions: { parser: tseslint.parser },
		},
	},
	{
		files: ["services/app-vue/src/**", "packages/ui-vue/src/**"],
		languageOptions: { globals: globals.browser },
	},
	{
		files: [
			"services/api/**",
			"packages/types/**",
			"**/scripts/**",
			"**/*.config.{js,ts}",
			"packages/ui-vue/.storybook/**",
		],
		languageOptions: { globals: globals.node },
	},
	// Last, so Prettier owns layout: it turns off rules that clash with it.
	prettier,
);
