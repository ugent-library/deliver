# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Log progress, results and errors of the `gc files` and `expire folders` CLI commands (run as separate Nomad jobs)

### Fixed

### Security

## [v.1.1.9] - 2026-10-29

### Security

- Rebuild the image with Go 1.27.3 and the current Alpine CA bundle because of the eMudhra intermediate CA key compromise (CVE-2026-111943)
- Pin the base images and upgrade Alpine packages on every image build
- Add Docker ARG "SNAPSHOT_EPOCH" to bypass the build cache, so the Alpine package upgrade runs on every build

## [v1.1.8] - 2026-09-28

### Added

- Allow space admins to rename a space

## [v1.1.7] - 2026-03-16

### Added

- Hide "download all" button on folder share page when sum of file sizes exceed maximum limit
- Block zip download at controller level when sum of file sizes exceed maximum limit
- Add confirmation dialogue that warns operators when the sum exceeds the limit

## [v1.1.6] - 2026-01-21

Security update

## [v1.1.5] - 2024-06-12

### Added

- Ignore all .env files
- Use Docker volumes in devcontainer
- Added hotkey "n" to the "+ Make new folder" button in the folder view
- Removed Laravel Mix and added [esbuild](https://esbuild.github.io/) for asset bundling
- Display popup warning when leaving the files page while not all uploads have finished

### Fixed

## [v1.1.4] - 2024-03-28

### Added

- Added search box for folders
- Added pagination for folders to reduce page loading time
- Added sorting on folder expiration date
- Updated manual link to new manual environment
- Added tests for new features

### Fixed

## [v1.1.3]

### Added

- Remove temporary status messages for migration

### Fixed

## [v1.1.2]

### Added

- Temporary status messages for migration

### Fixed

## [v1.1.1] - 2024-01-29

### Added

- #107: Dev containers
- Cypress tests
- CSP policy
- Better websocket hub (CatBird)
- /health endpoint
- Major Go code refactor
- #86: Make timezone configurable

### Fixed

- #109: Fix validation on unique folder and space names

## [v1.1.0] - 2023-07-06

### Added

- Download all files as a zip archive
- Show banner in dev and test environments
- Switch to Bootstrap 5
- /info endpoint
- Major Go code refactor

### Fixed

## [v1.0.3] - 2023-03-30

### Added

### Fixed

- #69: Include filename in Content-Disposition header

## [v1.0.2] - 2023-03-09

### Added

- Feedback link

### Fixed

- Small ux improvements
- #67: Close modal after file delete

## [v1.0.1] - 2023-03-09

### Added

- This changelog
- #63: Add link to manual

### Fixed

- #66: Increase real estate in folder list by removing delete button

## [v1.0.0] - 2023-03-08

## Added

- Initial release

[unreleased]: https://github.com/ugent-library/deliver/compare/v1.1.6...HEAD
[v1.1.6]: https://github.com/ugent-library/deliver/compare/v1.1.5...v1.1.6
[v1.1.5]: https://github.com/ugent-library/deliver/compare/v1.1.4...v1.1.5
[v1.1.4]: https://github.com/ugent-library/deliver/compare/v1.1.3...v1.1.4
[v1.1.3]: https://github.com/ugent-library/deliver/compare/v1.1.2...v1.1.3
[v1.1.2]: https://github.com/ugent-library/deliver/compare/v1.1.1...v1.1.2
[v1.1.1]: https://github.com/ugent-library/deliver/compare/v1.1.0...v1.1.1
[v1.1.0]: https://github.com/ugent-library/deliver/compare/v1.0.3...v1.1.0
[v1.0.3]: https://github.com/ugent-library/deliver/compare/v1.0.2...v1.0.3
[v1.0.2]: https://github.com/ugent-library/deliver/compare/v1.0.1...v1.0.2
[v1.0.1]: https://github.com/ugent-library/deliver/compare/v1.0.0...v1.0.1
