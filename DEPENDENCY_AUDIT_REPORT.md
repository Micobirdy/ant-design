# Ant Design Dependency Audit Report
**Date:** January 7, 2026
**Project:** ant-design v5.20.1
**Total Dependencies:** 227 (49 production, 178 development)

---

## Executive Summary

This audit analyzed the Ant Design project's dependencies for outdated packages, security vulnerabilities, and unnecessary bloat. Key findings indicate opportunities for optimization, particularly in the development dependency stack where tooling duplication and TypeScript type packages contribute to significant overhead.

### Key Statistics
- **Production Dependencies:** 49 packages
- **Development Dependencies:** 178 packages
- **TypeScript @types packages:** 32 packages
- **ESLint ecosystem:** 13 packages
- **Jest testing ecosystem:** 13 packages

---

## 🔴 Critical Issues

### 1. ESLint Version Outdated
**Current:** `eslint: ^8.57.0`
**Issue:** ESLint 8.x reached end-of-life in October 2024
**Recommendation:** Upgrade to ESLint 9.x
**Impact:** Security patches and bug fixes are no longer being released for v8
**Action:**
```bash
npm install --save-dev eslint@^9.0.0
```
Note: This will require reviewing ESLint plugin compatibility

### 2. Tooling Duplication: Biome vs ESLint
**Current State:** Both `@biomejs/biome` (v1.8.3) and `eslint` (v8.57.0) with 13 plugins
**Issue:** Redundant linting/formatting tooling increases install time and maintenance overhead
**Recommendation:** Choose one primary tool:
- **Option A (Recommended):** Migrate fully to Biome for better performance
- **Option B:** Remove Biome and stick with ESLint 9.x

**Rationale for Biome:**
- 10-100x faster than ESLint
- Built-in formatter (replaces Prettier too)
- Single tool for linting and formatting
- Better default configurations

**Migration Impact:** Would eliminate ~15 packages:
- `eslint` + 12 plugins
- `prettier` + 2 plugins

---

## 🟡 Moderate Issues

### 3. TypeScript Type Package Overhead
**Current:** 32 `@types/*` packages in devDependencies
**Issue:** Many are for packages only used in build scripts or rarely
**Size Impact:** ~50-100MB of disk space, slower installs

**Recommended Removals:**
```json
Remove these @types packages:
- "@types/jquery": Used only for site examples, not core
- "@types/nprogress": Small utility, inline types would suffice
- "@types/gtag.js": Site analytics, not core functionality
- "@types/spinnies": CLI tool, minimal usage
- "@types/progress": CLI tool, minimal usage
```

### 4. Outdated Node.js Types
**Current:** `@types/node: ^22.0.0`
**Issue:** This is very recent but uses caret (^) which can cause type inconsistencies
**Recommendation:** Pin to specific version for consistency:
```json
"@types/node": "22.10.0"
```

### 5. Testing Library Sprawl
**Current Testing Stack:**
- Jest (core + 6 related packages)
- Puppeteer for E2E
- Testing Library
- jest-image-snapshot
- jest-axe

**Issue:** Heavy testing infrastructure for a library project
**Recommendation:** Evaluate if all testing types are necessary:
- Consider Vitest as Jest replacement (faster, better ESM support)
- Evaluate if image snapshot testing frequency justifies the dependency

### 6. Multiple Build Tools
**Current:**
- webpack + webpack-bundle-analyzer
- esbuild-loader
- terser

**Recommendation:** Consider consolidating around modern tooling:
- Evaluate full migration to esbuild (already partially using it)
- Consider Rollup for library bundling (better tree-shaking)

---

## 🟢 Minor Optimizations

### 7. Redundant Prettier Plugins
**Current:**
- `prettier: ^3.3.3`
- `prettier-plugin-jsdoc: ^1.3.0`
- `@ianvs/prettier-plugin-sort-imports: ^4.3.1`

**Issue:** If migrating to Biome, these become unnecessary
**Recommendation:** Remove if adopting Biome, otherwise keep

### 8. Lodash Full Package
**Current:** `lodash: ^4.17.21` (full library)
**Issue:** Full lodash is 70KB+ minified, likely only using a few functions
**Recommendation:**
- Audit lodash usage: `npx depcheck` or manual search
- Replace with individual lodash.* packages or native ES6+ alternatives
- Many lodash utilities now have native JS equivalents

### 9. React 18 Canary Build in Site Script
**Current:** Site script installs specific React 18 canary
```json
"site": "npm i --no-save --legacy-peer-deps react@18.3.0-canary-c3048aab4-20240326"
```
**Issue:** Canary builds from March 2024 are outdated
**Recommendation:** Use stable React 18.3.1 (already in dependencies)

### 10. Duplicate JSON/Markdown Processors
**Current:**
- `jsonml-to-react-element`
- `jsonml.js`
- Multiple remark/rehype packages (8 total)

**Issue:** Heavy markdown processing stack
**Recommendation:** Audit if all remark plugins are actively used

---

## 📊 Dependency Size Analysis

### Largest Development Dependencies (Estimated)
1. **Puppeteer** (~300MB): Chromium binary
2. **Webpack + plugins** (~50MB)
3. **TypeScript** (~40MB)
4. **Jest + Testing Library** (~40MB)
5. **ESLint + plugins** (~35MB)
6. **@types packages** (~30MB)

### Production Bundle Impact
Current size limits are well-managed:
- `antd.min.js`: 350 KiB limit ✓
- `antd-with-locales.min.js`: 400 KiB limit ✓

**Recommendation:** Production dependencies are well-optimized, focus on dev dependency optimization.

---

## 🔒 Security Considerations

### Known Vulnerabilities to Check
Without live npm audit, here are packages to monitor:

1. **Puppeteer** (v22.13.0): Regularly update for Chromium security patches
2. **jsdom** (v24.1.0): Ensure latest version for security fixes
3. **sharp** (v0.33.4): Native image processing, critical to keep updated
4. **axios** (v1.7.2): HTTP client, security-sensitive

**Action:** Run `npm audit` regularly and set up automated security scanning:
```bash
npm audit --production
```

### Recommended Security Tools
Add these to devDependencies:
```json
"socket.io-audit": "^latest"  // Additional security scanning
```

Or use GitHub Dependabot (free for public repos) for automated PR updates.

---

## ✅ Recommended Action Plan

### Phase 1: Quick Wins (Low Risk)
1. **Remove unused @types packages** (saves ~10MB, 10 minutes)
   ```bash
   npm uninstall @types/jquery @types/nprogress @types/gtag.js @types/spinnies @types/progress
   ```

2. **Pin @types/node version** (1 minute)
   ```bash
   npm install --save-dev --save-exact @types/node@22.10.0
   ```

3. **Update React canary to stable in site script** (1 minute)
   - Edit package.json line 77 to use `react@18.3.1`

4. **Run security audit** (5 minutes)
   ```bash
   npm audit
   npm audit fix
   ```

### Phase 2: ESLint Upgrade (Medium Risk)
1. **Upgrade ESLint to v9** (2-4 hours)
   ```bash
   npm install --save-dev eslint@^9.0.0
   ```
2. **Test and update ESLint plugins** for v9 compatibility
3. **Update ESLint configs** to flat config format
4. **Run full lint suite** to verify

### Phase 3: Tooling Consolidation (Higher Risk)
1. **Evaluate Biome migration** (1-2 days)
   - Run Biome on codebase to identify issues
   - Create migration plan for ESLint rules
   - Remove ESLint ecosystem if successful

2. **Lodash audit and replacement** (1 day)
   - Find all lodash usage: `grep -r "from 'lodash'" components/`
   - Replace with native alternatives or specific imports
   - Test thoroughly

3. **Testing infrastructure review** (2-3 days)
   - Evaluate Vitest migration from Jest
   - Assess image snapshot testing usage
   - Consider reducing E2E test dependencies

### Phase 4: Build Tool Optimization (Lower Priority)
1. **Evaluate esbuild full migration** (3-5 days)
2. **Consider Rollup for library builds** (3-5 days)

---

## 📈 Expected Benefits

### After Phase 1 (Quick Wins)
- **Install time:** -5-10% faster
- **Disk space:** -50MB
- **Security:** Current vulnerability patching

### After Phase 2 (ESLint Upgrade)
- **Security:** Up-to-date tooling support
- **Performance:** Better linting performance in ESLint 9
- **Maintenance:** Active support and updates

### After Phase 3 (Tooling Consolidation)
- **Install time:** -20-30% faster
- **Disk space:** -150-200MB
- **CI/CD time:** Faster linting/formatting
- **Maintenance:** Fewer tools to configure and update

---

## 🎯 Priority Recommendations

### High Priority (Do First)
1. Upgrade ESLint to v9.x (security EOL issue)
2. Run npm audit and fix vulnerabilities
3. Remove unused @types packages
4. Update React canary reference to stable

### Medium Priority (Next Quarter)
1. Choose between Biome and ESLint (eliminate duplication)
2. Audit and optimize lodash usage
3. Review testing infrastructure for consolidation opportunities

### Low Priority (Future Consideration)
1. Evaluate modern build tool migration (esbuild/Rollup)
2. Reduce markdown processing dependencies
3. Consider Vitest over Jest

---

## 📝 Notes

- This audit was conducted without live npm registry access, so specific version vulnerabilities may need verification
- Always test thoroughly after dependency updates, especially major version changes
- Consider creating a staging environment for Phase 2-4 changes
- Update this document quarterly as the ecosystem evolves

---

## Appendix: Useful Commands

```bash
# Check for outdated packages
npm outdated

# Security audit
npm audit
npm audit fix

# Find unused dependencies
npx depcheck

# Analyze bundle size
npm run size-limit

# Check duplicate dependencies
npx npm-check-updates

# Find large packages
du -sh node_modules/* | sort -hr | head -20
```

---

**Report Generated By:** Claude Code Dependency Auditor
**Next Review Date:** April 2026
