# Branches and releasing

Changes move one way: `development` -> `test` -> `main`.

1. Work on `development` and push. Wait for CI.
2. Open a pull request `development` -> `test`. Test the plugin, then merge with a merge commit (not squash).
3. Open a pull request `test` -> `main`, and merge it the same way when CI is green. `main` is the released code.

Before a release:

1. Stop `npm start` and run `npm run build`. `build/` must hold the production build: CI fails on `.map` files.
2. Use one version in `index.php` (header and `TSB_VERSION`) and `Stable tag` in `readme.txt`, and add the changelog to `readme.txt`.
3. If the bpl-tools version changed, update its tag in `.github/workflows/ci.yml`.
4. Name the new tag in `readme.txt` (Source Code and Build), and after the release tag that commit `v<version>`. Never move a tag, and never edit a released SVN tag.
5. Package only what `.github/scripts/stage-dist.sh <folder>` copies.

Do not edit `.github/baseline/block-contract.json` to make CI pass, unless the owner approved changing blocks already saved on users' sites.
