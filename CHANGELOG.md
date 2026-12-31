# Changelog

All notable changes to this project will be documented in this file.

## [0.5.0](https://github.com/rona-dinihari/node-tesseract/compare/dawnsparks-node-tesseract-v0.4.34...dawnsparks-node-tesseract-v0.5.0) (2026-12-31)


### Features

* add .npmrc for GitHub package registry authentication ([b3553c3](https://github.com/rona-dinihari/node-tesseract/commit/b3553c3f1c469d201e69d82ff023d0e3d338a3f1))
* add coverage script and update devDependencies in package.json ([96e53d1](https://github.com/rona-dinihari/node-tesseract/commit/96e53d13a4a6a5014e01976c52218c52b5ff5678))
* add Kubernetes deployment configuration and update CircleCI config ([fd93ad2](https://github.com/rona-dinihari/node-tesseract/commit/fd93ad261899decf716b3b2fcc6efd553910a87a))
* add release automation with Release Please configuration and manifest ([4fe1c48](https://github.com/rona-dinihari/node-tesseract/commit/4fe1c48c2ef828b79a897ae4e605b10293681c41))
* add sonar-project.properties for SonarQube configuration ([bcd3f12](https://github.com/rona-dinihari/node-tesseract/commit/bcd3f127267c6748624496c1cfa25f5f4ed66c05))
* add SonarLint configuration for connected mode ([17295fe](https://github.com/rona-dinihari/node-tesseract/commit/17295fea3feb47bd69d128aa27698f7bc460d22a))
* add SonarQube workflow for build and analysis ([ebbb689](https://github.com/rona-dinihari/node-tesseract/commit/ebbb689e960378c021f6524aec650ee301e74e19))
* **circleci:** add step to install Tesseract OCR in test job ([be68c23](https://github.com/rona-dinihari/node-tesseract/commit/be68c2324c1831c94d3224fe5ac7b0196df4b7ed))


### Bug Fixes

* add --access=public and --provenance flags to npm publish command ([23011d3](https://github.com/rona-dinihari/node-tesseract/commit/23011d373a4ff04635a3ab7370d4315904013add))
* add .npmignore and .scannerwork to .gitignore ([4d6cd29](https://github.com/rona-dinihari/node-tesseract/commit/4d6cd29e417df25a9e643c71ab8cab9ef36d0fcf))
* add context to deploy-app job in CircleCI workflow ([0580c92](https://github.com/rona-dinihari/node-tesseract/commit/0580c9290e199f23a07ba964af0d22811fd65e89))
* add missing quality gate status badge in README.md ([b295e3b](https://github.com/rona-dinihari/node-tesseract/commit/b295e3bc826726ca2d3fe5caa823490c2e6ba023))
* change build runner from windows to ubuntu for compatibility and disable Automatic Analysis ([bb9d642](https://github.com/rona-dinihari/node-tesseract/commit/bb9d642722b33ceb653f44ac38b2072d9fbabbae))
* **circleci:** correct installation command for Tesseract OCR ([71e0166](https://github.com/rona-dinihari/node-tesseract/commit/71e0166c3eea71717a6df2853837c9f9917c49ce))
* **circleci:** rename workflow from test-and-deploy to build-and-deploy ([c888dbf](https://github.com/rona-dinihari/node-tesseract/commit/c888dbf36e49134f5a9ea435aab5eb9f4bd1d3f6))
* **ci:** remove broken release status update jobs ([c1b52ef](https://github.com/rona-dinihari/node-tesseract/commit/c1b52ef0818db914beaccb01306731805b642cf7))
* **ci:** remove broken release status update jobs ([#24](https://github.com/rona-dinihari/node-tesseract/issues/24)) ([ba455d9](https://github.com/rona-dinihari/node-tesseract/commit/ba455d9aed6bcda6a754050c7308e92b08714f9e))
* **ci:** restrict mark job to tag-only triggers and fix environment name ([dfb739a](https://github.com/rona-dinihari/node-tesseract/commit/dfb739a21e350e02ec17583be88b3253345d9dba))
* **ci:** restrict mark job to tag-only triggers and fix environment name ([#28](https://github.com/rona-dinihari/node-tesseract/issues/28)) ([7a25693](https://github.com/rona-dinihari/node-tesseract/commit/7a256938438182f9a7a53bcc8b60171ee001ae5e))
* **ci:** update npm authentication method in CircleCI ([0257c66](https://github.com/rona-dinihari/node-tesseract/commit/0257c66db7b65b3b0934bc316e7b86ae16eadccd))
* **ci:** update npm authentication method in CircleCI ([#23](https://github.com/rona-dinihari/node-tesseract/issues/23)) ([21944b2](https://github.com/rona-dinihari/node-tesseract/commit/21944b20c8395964cbc03ee5a1e0287545b9c7ae))
* comment out sonar.sources property in sonar-project.properties ([ce9cfc8](https://github.com/rona-dinihari/node-tesseract/commit/ce9cfc8b3658f36cf89af9f425049d8d621bb279))
* correct indentation for SonarQube Scan step in build workflow ([74612b0](https://github.com/rona-dinihari/node-tesseract/commit/74612b0b2db856929512dc7b82ba8a6a18f31827))
* correct path for .npmrc file in CircleCI config ([d3d02bf](https://github.com/rona-dinihari/node-tesseract/commit/d3d02bf7faf3020d88bd6a4289d973718dacb9c5))
* correct sonar.organization to match GitHub username rona-dinihari ([8db8390](https://github.com/rona-dinihari/node-tesseract/commit/8db83907ae4d251d30d4e495ec48154d8ccca603))
* correct sonar.organization to rona-dinihari ([#33](https://github.com/rona-dinihari/node-tesseract/issues/33)) ([91b9d2b](https://github.com/rona-dinihari/node-tesseract/commit/91b9d2b0b052b9c7eb5da608cfcee48127ce3513))
* improve output file handling in Tesseract process ([1835572](https://github.com/rona-dinihari/node-tesseract/commit/1835572a8b3ede293bd995a882183ef0b894c910))
* move CircleCI context to workflow job level for publish and mark ([b214917](https://github.com/rona-dinihari/node-tesseract/commit/b214917966a5d75d9e8432282bbaba83598ce8ee))
* move CircleCI context to workflow job level to fix npm publish 404 ([#32](https://github.com/rona-dinihari/node-tesseract/issues/32)) ([84c2a71](https://github.com/rona-dinihari/node-tesseract/commit/84c2a71b3087b0c749bac2982d3e394f162c33f4))
* package.json & package-lock.json to reduce vulnerabilities ([3b9a65e](https://github.com/rona-dinihari/node-tesseract/commit/3b9a65e2d5d43a0dbdcd7abc5d49f6d2029da78e))
* package.json & package-lock.json to reduce vulnerabilities ([d2452cc](https://github.com/rona-dinihari/node-tesseract/commit/d2452ccfe50e019cc310bda9136b2bb0e18aa0a1))
* package.json & package-lock.json to reduce vulnerabilities ([2c67623](https://github.com/rona-dinihari/node-tesseract/commit/2c67623bf60b19e8011299b1986232d10379f90d))
* **readme:** correct formatting and update changelog entries ([1cda3eb](https://github.com/rona-dinihari/node-tesseract/commit/1cda3eb7c99b5e426545b4ccbaabd7841b8997cf))
* remove --auth-type=legacy and --provenance flags from npm publish command ([62e46cb](https://github.com/rona-dinihari/node-tesseract/commit/62e46cbaabde0f4d359b97b0082c951bdef05c37))
* remove .npmignore file as it is no longer needed ([6c84e98](https://github.com/rona-dinihari/node-tesseract/commit/6c84e98fdfd135dd726abba4a284d95369a9cd59))
* remove mark job from publish workflow in CircleCI config ([cde3f54](https://github.com/rona-dinihari/node-tesseract/commit/cde3f54bd19cdcd6e4892ccc59eca3bb1b45f806))
* remove unused glob dependency from package-lock.json and add glob override in package.json ([093d976](https://github.com/rona-dinihari/node-tesseract/commit/093d97629fa4e60dfcb19022a807b91561cbf1a3))
* reorder sonarcloud scan step and update context name in CircleCI config ([8c52da4](https://github.com/rona-dinihari/node-tesseract/commit/8c52da4422e348c608801505599ed5f1afb2e72e))
* replace parseInt with Number.parseInt for better clarity ([d183f92](https://github.com/rona-dinihari/node-tesseract/commit/d183f926b113c8ff12a1b6c1ce5a90b5639ab2d1))
* replace sonarcloud/scan with custom sonar-scanner command and remove sonar-project.properties file ([fac3dee](https://github.com/rona-dinihari/node-tesseract/commit/fac3dee21e40ef4cf2cd7c0c47c3fbdc171907b5))
* replace sonarcloud/scan with sonar-scanner command and add sonar-project.properties for SonarQube configuration ([b1fe218](https://github.com/rona-dinihari/node-tesseract/commit/b1fe218bd749fbfbf515ed63da600c13343884b5))
* update .gitignore to include .npmignore and ensure proper formatting ([737b3a0](https://github.com/rona-dinihari/node-tesseract/commit/737b3a0e884ba0810eb3518cc0cac06858d45511))
* update .npmrc and package.json for improved configuration and structure ([3f191cb](https://github.com/rona-dinihari/node-tesseract/commit/3f191cb7bce1b7fd3fa66f9865f22464a2c6d6f9))
* update .npmrc for correct registry and remove unnecessary fields ([e876a00](https://github.com/rona-dinihari/node-tesseract/commit/e876a008ea50a5df65feb8d338b4a798224c6201))
* update .npmrc with correct registry and authentication token format ([9e55020](https://github.com/rona-dinihari/node-tesseract/commit/9e55020f55752aa096531b71266275779cbbc8f9))
* update actions/checkout to a specific version for improved stability ([b46fb80](https://github.com/rona-dinihari/node-tesseract/commit/b46fb80a9e135fab62e68bc731350d99cd203088))
* update CircleCI config and npmignore for improved build process ([e46452e](https://github.com/rona-dinihari/node-tesseract/commit/e46452e76ef712fb0f8c71ae588e498ee2fcacb9))
* update job name and separate installation steps in CircleCI config ([ca5a8af](https://github.com/rona-dinihari/node-tesseract/commit/ca5a8af8fa0d932dfa57d6f3cf380d4a62ad4434))
* update minimatch version and add overrides in package.json ([318210d](https://github.com/rona-dinihari/node-tesseract/commit/318210d65df54d3477cc3f5f8c16510889c0d891))
* update mocha version to 10.8.2 in package.json and package-lock.json ([38ecfe2](https://github.com/rona-dinihari/node-tesseract/commit/38ecfe2edb8a5060715f450fb9cc8bbce67e9b64))
* update NODE_AUTH_TOKEN to use GITHUB_TOKEN for npm publish ([58f9417](https://github.com/rona-dinihari/node-tesseract/commit/58f94170571a51ca0756abcb581470a57e54d28b))
* update npm authentication handling in CircleCI config to use environment variables ([47a103a](https://github.com/rona-dinihari/node-tesseract/commit/47a103a63727c67d3a3836053f6e15f2e83971ee))
* update npm authentication handling in CircleCI config to use environment variables ([0dac7ec](https://github.com/rona-dinihari/node-tesseract/commit/0dac7ec89aabc9fb2a4200ca55d68113c5ce1a89))
* update npm ci command to ignore scripts in npm-publish.yml ([2693868](https://github.com/rona-dinihari/node-tesseract/commit/2693868db40fbe0834e19b3e22380c1a17551528))
* update npm registry authentication token format in .npmrc ([0da65c1](https://github.com/rona-dinihari/node-tesseract/commit/0da65c11a09f89a4e81cdc96650a351f93795024))
* update npm registry URL in .npmrc for authentication ([650d565](https://github.com/rona-dinihari/node-tesseract/commit/650d565df2b4da943c82ea7cd545e3229cf8fd10))
* update package.json publishConfig to include ignore patterns and bump fsevents version in package-lock.json ([aad27cb](https://github.com/rona-dinihari/node-tesseract/commit/aad27cb5176a59841a67c4f562a3f98a619863a9))
* update publish workflow to restrict mark job to main branch and version tags ([993cede](https://github.com/rona-dinihari/node-tesseract/commit/993ceded19c7b0b8d410f4c8a5ade956ebe15e01))
* update quality badge to reflect security issues in README ([353b8e8](https://github.com/rona-dinihari/node-tesseract/commit/353b8e8a5073cdda0e9803fc355fd1d2fc9bcbb9))
* update README to clarify Tesseract version support ([ebfe90f](https://github.com/rona-dinihari/node-tesseract/commit/ebfe90f72c9574414056395dab1992567859dcac))
* update README to include CircleCI badge ([d85ee57](https://github.com/rona-dinihari/node-tesseract/commit/d85ee57d6e08e354e88f2149be876ad0a2a13d5f))
* update release-please-action to a specific commit version ([e88ded0](https://github.com/rona-dinihari/node-tesseract/commit/e88ded0b2a115371c48edebf807552a4529b9074))
* update SonarCloud orb version and adjust context naming in CircleCI config ([a6b5994](https://github.com/rona-dinihari/node-tesseract/commit/a6b599446539b092bb40f7b0f55ae5bac6f6cc9d))
* update SonarCloud scan command and upgrade SonarCloud orb version ([a095298](https://github.com/rona-dinihari/node-tesseract/commit/a0952987274b98800bef411f0e708ee8ac0a9337))
* update SonarCloud scan configuration and organization details ([c289a73](https://github.com/rona-dinihari/node-tesseract/commit/c289a73692a5cc901a374fdca82d0b90af3ed03a))
* update SonarQube auth action to a specific version ([935f522](https://github.com/rona-dinihari/node-tesseract/commit/935f5226dd2ccb33884d05e7703b1a1695e80d1e))
* update version number to 0.4.7 in package.json and changelog ([caf3698](https://github.com/rona-dinihari/node-tesseract/commit/caf36985edb1e04b0c651a220a62f016289cec4d))
* update workflow filters to only trigger on main branch and all tags ([95bc35e](https://github.com/rona-dinihari/node-tesseract/commit/95bc35e2f9b95406a47ace09c42de6fbeab8766d))
* upgrade glob from 9.0.1 to 9.3.5 ([45bbf17](https://github.com/rona-dinihari/node-tesseract/commit/45bbf171f2d5fad7a219d04616f76380ab2f26ef))
* upgrade uuid from 3.3.2 to 3.4.0 ([e13407b](https://github.com/rona-dinihari/node-tesseract/commit/e13407b440b80f94b57d4ddf59c05dbdd2bab794))
* upgrade uuid from 9.0.0 to 9.0.1 ([747d42c](https://github.com/rona-dinihari/node-tesseract/commit/747d42c03068cafc7eb029cbe9cf0fcb8be86a28))
* use --auth-type=legacy for npm publish to avoid interactive web auth ([#35](https://github.com/rona-dinihari/node-tesseract/issues/35)) ([da1c856](https://github.com/rona-dinihari/node-tesseract/commit/da1c8568863ca2f5bc8bb086fe7ca9b2eb537081))
* use legacy auth type for npm publish to avoid interactive web flow ([052c84f](https://github.com/rona-dinihari/node-tesseract/commit/052c84feb61afc2e40d89cda55cd1a82bfb4de26))
* use Tesseract.options.binary instead of options.binary for command assembly ([5c41f3d](https://github.com/rona-dinihari/node-tesseract/commit/5c41f3d95d80ea928312db3e84e78048fcfee34c))

## 0.4.29

- feat: add SonarLint configuration for connected mode
- fix: update mocha version to 10.8.2 in package.json and package-lock.json

## 0.4.28

- Security update

## 0.4.15

- Security update

## 0.4.14

- Security update

## 0.4.7

- Security update

## 0.4.5

- Security update

## 0.4.4

- Audit fix

## 0.4.3

- Security update

## 0.4.2

- Polynomial regular expression used on uncontrolled data

## 0.4.1

- exec() to execFile()

## 0.4.0

- Fix injection vulnerability

## 0.3.3

- Returns extra orientation for psm 1

## 0.3.2

- Support Tesseract v4

## 0.2.7

- Adds output file extension detection

## 0.2.6

- Catches exception when deleting tmp files that do not exist

## 0.2.5

- Preserves whitespace and replaces tmp module

## 0.2.4

- Removes console logging for messaging

## 0.2.3

- The ability to set the binary path via the config object.
- Better installation documentation.

## 0.2.2

- Adds test coverage to utils module

## 0.2.1

- Strips leading and trailing whitespace from output by default

## 0.2.0

- Adds ability to pass options via a configuration object.

## 0.1.1

- Updates tmp module.

## 0.1.0

- Removes preprocessing functionality. See #3.

## 0.0.3

- Adds basic test coverage for process method

## 0.0.2

- Pulls in changes by [joscha](https://github.com/joscha) including: refactored to support tesseract 3.01, added language parameter, config parameter, documentation, Added support for custom preprocessors, OTB Preprocessor using ImageMagick 'convert'

## 0.0.1

- Initial version
