# Dependency Audit & Cleanup Plan

**Date**: 2025-12-29
**Version**: 5.20.1

## Executive Summary

- **Total Dependencies**: 230 (51 prod + 179 dev)
- **Bloat Score**: Medium (179 dev deps is high)
- **Security**: Needs updates (ESLint 8.x, TypeScript 5.5.x)
- **Potential Savings**: ~20-30 packages, 50-300MB

---

## Priority 1: Security Updates (Do First)

### Updates Required

```bash
# Update ESLint to v9.x
npm install eslint@^9.0.0 --save-dev

# Update TypeScript
npm install typescript@~5.7.0 --save-dev

# Update Babel runtime
npm install @babel/runtime@^7.26.0

# Update Axios for security patches
npm install axios@^1.7.10 --save-dev

# Update other security-critical packages
npm install webpack@^5.96.0 --save-dev
npm install semver@^7.6.3 --save-dev
```

### ESLint 9.x Migration Checklist

- [ ] Update eslint to 9.x
- [ ] Update @typescript-eslint/eslint-plugin to ^8.x (compatible)
- [ ] Update @typescript-eslint/parser to ^8.x (compatible)
- [ ] Update eslint-plugin-react to ^7.37.x
- [ ] Update eslint-plugin-import to ^2.31.x
- [ ] Test all linting rules still work
- [ ] Update any custom ESLint configs

---

## Priority 2: Bloat Reduction

### Option A: Full Biome Migration (Recommended)

**Remove these packages** (after full Biome adoption):
```bash
npm uninstall --save-dev \
  prettier \
  prettier-plugin-jsdoc \
  @ianvs/prettier-plugin-sort-imports \
  eslint-config-prettier
```

**Estimated savings**: ~20 packages, 50MB

**Migration steps**:
1. Review current .biome.json config
2. Migrate all Prettier rules to Biome
3. Migrate ESLint rules to Biome where possible
4. Update package.json scripts
5. Remove old config files
6. Test formatting and linting

### Option B: Audit @types Packages

```bash
# Install depcheck to find unused dependencies
npm install -g depcheck

# Run audit
depcheck --ignore-dirs=dist,es,lib,_site
```

**Potentially unused @types** (need verification):
- @types/gtag.js (if not using Google Analytics)
- @types/jquery (jQuery in a React project?)
- @types/spinnies
- @types/tar (if using tar-fs instead)

### Option C: Optimize Testing Setup

**Current testing packages**:
- jest + 6 jest-* packages
- @testing-library/* (3 packages)
- puppeteer + jest-puppeteer
- jsdom

**Questions to answer**:
1. Do we need both jsdom AND puppeteer?
2. Can we move puppeteer to optionalDependencies?
3. Is jest-canvas-mock still needed?

**Recommendation**:
```json
{
  "optionalDependencies": {
    "puppeteer": "^22.13.0",
    "jest-puppeteer": "^10.0.1",
    "jest-image-snapshot": "^6.4.0"
  }
}
```

---

## Priority 3: Version Pinning Strategy

### Current Strategy
- Dependencies: Mix of `^` and `~`
- Many rc-* packages use `~` (patch-only updates)

### Recommended Strategy

**For internal @ant-design/* packages**:
```json
{
  "@ant-design/colors": "^7.1.0",
  "@ant-design/cssinjs": "^1.21.0",
  "@ant-design/icons": "^5.4.0"
}
```
Use `^` since you control these releases.

**For third-party critical packages**:
```json
{
  "react": ">=16.9.0",
  "dayjs": "^1.11.11",
  "classnames": "^2.5.1"
}
```
Use `^` for minor updates.

**For rc-component ecosystem**:
Keep `~` if you need strict version control, or switch to `^` if you trust the ecosystem.

---

## Priority 4: Package Organization

### Move to optionalDependencies

These are only needed for specific tasks:

```json
{
  "optionalDependencies": {
    "puppeteer": "^22.13.0",
    "jest-puppeteer": "^10.0.1",
    "jest-image-snapshot": "^6.4.0",
    "sharp": "^0.33.4",
    "ali-oss": "^6.20.0",
    "gh-pages": "^6.1.1"
  }
}
```

### Consider peerDependencies

For demo/documentation packages:

```json
{
  "peerDependencies": {
    "react": ">=16.9.0",
    "react-dom": ">=16.9.0"
  },
  "peerDependenciesMeta": {
    "@antv/g6": {
      "optional": true
    }
  }
}
```

---

## Detailed Package Analysis

### Production Dependencies (51) - ✅ GOOD

**Core UI Components** (no changes needed):
- @ant-design/* packages (5) - ✅ Essential
- @rc-component/* packages (5) - ✅ Essential
- rc-* packages (28) - ✅ Essential for UI components
- Utilities (13) - ✅ All necessary

**No bloat detected in production dependencies.**

### Dev Dependencies (179) - ⚠️ NEEDS REVIEW

#### Testing (28 packages)
```
jest, jest-axe, jest-canvas-mock, jest-environment-jsdom,
jest-environment-node, jest-image-snapshot, jest-puppeteer,
@testing-library/dom, @testing-library/jest-dom,
@testing-library/react, @testing-library/user-event,
puppeteer, mockdate, xhr-mock, etc.
```
**Action**: Move heavy packages (puppeteer, sharp) to optional

#### Linting/Formatting (30+ packages)
```
eslint + 15 eslint plugins
biome
prettier + 2 prettier plugins
```
**Action**: Migrate fully to Biome or Prettier+ESLint (not both)

#### Types (30 packages)
```
@types/* packages
```
**Action**: Run depcheck to remove unused

#### Build Tools (20+ packages)
```
webpack, esbuild-loader, terser, babel, typescript, etc.
```
**Action**: Review if all are needed

#### Documentation (15+ packages)
```
dumi, react-router-dom, prismjs, etc.
```
**Action**: Consider moving to separate docs package

---

## Recommended Immediate Actions

### Week 1: Security Updates
```bash
# Run these updates
npm update
npm install eslint@^9.0.0 --save-dev
npm install typescript@~5.7.0 --save-dev
npm audit fix
```

### Week 2: Audit
```bash
# Install audit tools
npm install -g depcheck npm-check

# Run audits
depcheck
npm-check -u
```

### Week 3: Cleanup
- Remove unused @types packages
- Move optional packages
- Consider Biome migration

### Week 4: Testing
- Run full test suite
- Run build process
- Verify documentation builds

---

## Monitoring & Maintenance

### Add to package.json scripts
```json
{
  "scripts": {
    "deps:check": "depcheck",
    "deps:outdated": "npm outdated",
    "deps:audit": "npm audit",
    "deps:update": "npm update && npm audit fix"
  }
}
```

### Schedule Regular Audits
- **Weekly**: `npm audit`
- **Monthly**: `npm outdated`
- **Quarterly**: Full dependency review

---

## Risk Assessment

| Change | Risk | Complexity | Impact |
|--------|------|------------|---------|
| Update TypeScript | Low | Low | High (better types) |
| Update ESLint 9.x | Medium | Medium | High (better linting) |
| Biome migration | Medium | High | High (fewer deps) |
| Remove @types | Low | Low | Medium (smaller install) |
| Optional deps | Low | Low | Low (CI optimization) |
| Update Babel | Low | Low | Medium (security) |

---

## Notes

- Current node_modules size: Unknown (not installed)
- Estimated size after cleanup: -50 to -350MB
- Breaking changes: ESLint 9.x requires config migration
- Documentation: Update contributing guide with new lint/format commands

---

## References

- [ESLint 9.x Migration Guide](https://eslint.org/docs/latest/use/migrate-to-9.0.0)
- [Biome vs Prettier comparison](https://biomejs.dev/guides/migrate-from-prettier/)
- [npm dependency best practices](https://docs.npmjs.com/cli/v10/configuring-npm/package-json)
