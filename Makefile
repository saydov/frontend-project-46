install:
	npm ci

gendiff:
	node bin/gendiff.js -h

lint:
	npx eslint .

test:
	npm test

test-coverage:
	npm test -- --coverage

publish:
	npm publish --dry-run

.PHONY: install gendiff lint test test-coverage publish
