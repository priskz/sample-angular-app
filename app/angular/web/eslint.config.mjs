import tseslint from '@typescript-eslint/eslint-plugin'
import tsparser from '@typescript-eslint/parser'
import angular from '@angular-eslint/eslint-plugin'
import angularTemplate from '@angular-eslint/eslint-plugin-template'
import angularTemplateParser from '@angular-eslint/template-parser'
import stylistic from '@stylistic/eslint-plugin'

export default [
	{
		files: ['**/*.ts'],
		languageOptions: {
			parser: tsparser,
			parserOptions: {
				project: './tsconfig.json',
			},
		},
		plugins: {
			'@typescript-eslint': tseslint,
			'@angular-eslint': angular,
			'@stylistic': stylistic,
		},
		rules: {
			...tseslint.configs.recommended.rules,
			...angular.configs.recommended.rules,
			'@typescript-eslint/no-explicit-any': 'warn',
			'@angular-eslint/component-selector': [
				'error',
				{
					type: 'element',
					prefix: 'app',
					style: 'kebab-case',
				},
			],
			'@angular-eslint/directive-selector': [
				'error',
				{
					type: 'attribute',
					prefix: 'app',
					style: 'camelCase',
				},
			],

			// Formatting — @stylistic handles TS formatting (Prettier excluded from .ts)
			'@stylistic/brace-style': ['error', 'allman', { allowSingleLine: true }],
			'@stylistic/indent': ['error', 'tab'],
			'@stylistic/semi': ['error', 'never'],
			'@stylistic/quotes': ['error', 'single', { avoidEscape: true }],
			'@stylistic/comma-dangle': ['error', 'always-multiline'],
			'@stylistic/space-before-function-paren': ['error', 'never'],
			'@stylistic/object-curly-spacing': ['error', 'always'],
			'@stylistic/array-bracket-spacing': ['error', 'never'],
			'@stylistic/keyword-spacing': ['error', { before: true, after: true }],
			'@stylistic/space-infix-ops': 'error',
			'@stylistic/no-trailing-spaces': 'error',
			'@stylistic/eol-last': ['error', 'always'],
			'@stylistic/no-multiple-empty-lines': ['error', { max: 1 }],
			'@stylistic/comma-spacing': ['error', { before: false, after: true }],
			'@stylistic/space-before-blocks': 'off',
			'@stylistic/function-call-spacing': ['error', 'never'],
			'@stylistic/type-annotation-spacing': 'error',
		},
	},
	{
		files: ['**/*.html'],
		languageOptions: {
			parser: angularTemplateParser,
		},
		plugins: {
			'@angular-eslint/template': angularTemplate,
		},
		rules: {
			...angularTemplate.configs.recommended.rules,
		},
	},
	{
		ignores: ['dist/', 'node_modules/'],
	},
]
