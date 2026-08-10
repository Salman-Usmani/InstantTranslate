
# Full React Native Application Modernization & Legacy Code Migration

You are a senior React Native architect and native Android/iOS engineer.

Your task is to **fully modernize this existing React Native application**, not simply upgrade its React Native version.

The target is **React Native 0.86.2**.

The objective is to bring the application to a **modern, production-grade React Native architecture**, including JavaScript, React, Android, iOS, native modules, dependencies, project structure, performance, and development tooling.

---

# CRITICAL EXPECTATION

I do NOT want a compatibility-only upgrade.

Do NOT assume that code is acceptable simply because it still works on React Native 0.86.2.

You must actively search for **old, legacy, deprecated, unnecessarily complicated, or outdated implementations** and migrate them to the modern approach recommended for the target stack.

For example:

If the project contains an old implementation and there is now a documented modern React Native / Android / iOS / library API that replaces it:

**replace the old implementation.**

Do not preserve old code merely because it technically works.

The final codebase should look like an application that was **designed for the modern React Native ecosystem**, not an old application patched until it runs on RN 0.86.2.

---

# 1. FIRST: COMPLETE CODEBASE AUDIT

Before changing code, inspect the entire repository.

Do NOT immediately start upgrading dependencies.

Inspect:

* package.json
* lockfile
* src/
* Android/
* iOS/
* Metro configuration
* Babel configuration
* ESLint configuration
* Prettier configuration
* TypeScript/JavaScript configuration
* Gradle files
* Gradle wrapper
* Kotlin configuration
* Java source
* Kotlin source
* Objective-C source
* Swift source
* Podfile
* Podfile.lock
* AndroidManifest.xml
* ProGuard/R8 rules
* native resources
* scripts
* environment configuration
* CI/CD configuration

Also inspect the actual application code.

Search for:

* deprecated APIs
* legacy React patterns
* legacy React Native APIs
* obsolete native module patterns
* old Android APIs
* old iOS APIs
* deprecated libraries
* abandoned libraries
* duplicate implementations
* unnecessary abstractions
* unnecessary wrappers
* dead code
* commented-out code
* duplicated business logic
* oversized components
* oversized hooks
* API calls inside UI components
* business logic inside JSX
* navigation logic mixed with UI
* storage logic mixed with UI
* Firebase logic mixed with presentation
* native code that can now be replaced by modern APIs
* unnecessary useEffect
* incorrect useEffect
* unnecessary useMemo
* unnecessary useCallback
* stale closures
* memory leaks
* uncleaned listeners
* uncleaned subscriptions
* uncleaned timers
* obsolete workarounds
* hacks added for older RN versions
* platform-specific hacks that are no longer necessary

---

# 2. CREATE A MODERNIZATION INVENTORY

Before implementation, classify findings into:

### A. Must upgrade

Examples:

* RN version
* incompatible native dependencies
* obsolete build tooling
* deprecated APIs
* broken New Architecture support

### B. Must migrate

Examples:

* legacy native modules
* deprecated React Native APIs
* old Android APIs
* old iOS APIs
* old navigation patterns
* old state/data patterns

### C. Should refactor

Examples:

* huge components
* mixed responsibilities
* duplicated logic
* poor folder structure
* repeated API logic
* repeated validation
* repeated formatting

### D. Should remove

Examples:

* dead code
* unused dependencies
* obsolete compatibility code
* unused native modules
* obsolete workarounds

### E. Keep

Only keep code that is already modern and appropriate.

Do not refactor good code just to create unnecessary churn.

---

# 3. REACT NATIVE 0.86.2

Upgrade the project to exactly:

**React Native 0.86.2**

Use the React version officially compatible with RN 0.86.2.

Do not silently upgrade to another React Native major/minor version.

Do not downgrade back to legacy architecture simply because a dependency requires it.

Instead:

1. identify the incompatible dependency
2. find a modern compatible version
3. upgrade it
4. replace it if necessary

---

# 4. NEW ARCHITECTURE

The application must use the modern React Native architecture.

Audit:

* Fabric
* TurboModules
* JSI
* Hermes
* Codegen
* native component integrations

Enable New Architecture.

Then audit native dependencies for New Architecture compatibility.

If a dependency uses legacy native-module architecture:

### First choice:

Upgrade it.

### Second choice:

Replace it with a maintained alternative.

### Third choice:

If absolutely necessary, isolate the dependency and document why it remains.

Do NOT keep legacy architecture enabled just to avoid migration work.

---

# 5. CUSTOM NATIVE MODULES — VERY IMPORTANT

This is one of the most important parts of the task.

Find **every custom native module** in the project.

Inspect:

```text
android/
ios/
```

and identify:

* ReactPackage implementations
* ReactContextBaseJavaModule
* old NativeModule implementations
* old event emitter implementations
* old bridge-based native modules
* native UI managers
* old ViewManager implementations
* custom native components
* native event bridges
* Java/Kotlin modules
* Objective-C/Swift modules

For each one determine:

1. Is it still necessary?
2. Can React Native 0.86.2 provide this functionality directly?
3. Can an existing maintained library provide it?
4. Can it use the modern TurboModule architecture?
5. Can it use Codegen?
6. Is there a modern JSI-based implementation?
7. Is the current implementation using deprecated bridge APIs?

If a custom module is still required:

**migrate it to the modern React Native native-module architecture where appropriate.**

Do not simply make the old module compile.

---

# 6. ANDROID NATIVE CODE

Modernize all Android native code.

Prefer:

* Kotlin
* coroutines
* structured concurrency
* lifecycle-aware APIs
* modern Android APIs
* AndroidX
* Activity Result APIs
* modern permission APIs
* modern lifecycle APIs
* modern background-work APIs
* ViewModel where appropriate
* StateFlow/Flow where appropriate
* sealed classes/data classes where useful
* dependency injection only when justified

Avoid:

* deprecated Android APIs
* AsyncTask
* Handler-based work where modern alternatives exist
* manual thread management where coroutines are appropriate
* GlobalScope
* static Activity references
* memory-leaking Context references
* deprecated permission APIs
* deprecated lifecycle patterns
* obsolete Activity result APIs
* reflection when avoidable
* hidden APIs
* unnecessary Java code
* old React Native bridge implementations

If existing Java code is being actively modified as part of modernization, prefer migrating it to Kotlin when doing so provides a clear benefit.

Do not convert thousands of lines of stable Java solely for cosmetic reasons.

---

# 7. KOTLIN / GRADLE / ANDROID TOOLCHAIN

Determine the newest **compatible** versions for RN 0.86.2.

Do not blindly select the globally newest versions.

Evaluate:

* Kotlin
* Android Gradle Plugin
* Gradle
* JDK
* NDK
* compileSdk
* targetSdk
* minSdk
* build tools

Target:

* compileSdk 36
* targetSdk 36
* modern Android Gradle tooling
* modern Kotlin
* modern JDK
* compatible NDK

The final combination must be mutually compatible.

Document the final versions and why they were selected.

---

# 8. MODERN ANDROID REQUIREMENTS

Audit the application for Android 15/16 behavior.

Specifically check:

* edge-to-edge
* status bars
* navigation bars
* safe areas
* keyboard behavior
* dialogs
* bottom sheets
* fullscreen UI
* WebViews
* permissions
* notifications
* foreground services
* background behavior
* display/window APIs
* orientation
* predictive back
* deep links
* exported components

Remove old workarounds where the modern Android/RN APIs now solve the problem.

Do not keep hacks that were only necessary for older Android versions.

---

# 9. 16 KB MEMORY PAGE SUPPORT

Audit all native dependencies for 16 KB memory-page compatibility.

Inspect:

* `.so` libraries
* prebuilt native binaries
* NDK-built libraries
* third-party native modules
* APK/AAB native libraries

Upgrade or replace incompatible native dependencies.

Do not assume React Native itself being compatible means the entire application is compatible.

---

# 10. IOS NATIVE MODERNIZATION

Audit all iOS native code.

Modernize:

* Swift
* Objective-C
* React Native modules
* event emitters
* native UI components
* lifecycle handling
* permissions
* URL handling
* push notifications
* background tasks
* WebViews
* Podfile
* build settings

Prefer Swift for newly written native code.

If existing Objective-C code is being substantially modified, consider migrating it to Swift where appropriate.

Do not blindly rewrite stable native code.

---

# 11. REACT CODE MODERNIZATION

This is another critical requirement.

Do NOT simply make old React code work with React 19/RN 0.86.2.

Search for old React patterns.

Examples:

### Bad / legacy patterns

* unnecessary lifecycle-style effects
* effects used for derived state
* effects used for simple event handling
* duplicated state
* state that can be derived
* excessive prop drilling
* unnecessary context
* class components where migration is beneficial
* obsolete refs
* imperative workarounds
* unnecessary force updates
* complicated synchronization effects

Replace them with modern React patterns where appropriate.

---

# 12. useEffect AUDIT

Audit **every useEffect individually**.

For every effect ask:

> Why does this effect exist?

Classify it as:

1. Synchronizing with an external system
2. Subscription/listener
3. Async side effect
4. Lifecycle-related external interaction
5. Actually unnecessary

Remove effects that only calculate derived values.

Remove effects that respond to events that should happen directly in an event handler.

Remove effects that synchronize state that does not need synchronization.

Fix:

* dependency arrays
* stale closures
* cleanup
* race conditions
* async cancellation

Do not preserve an effect merely because it currently works.

---

# 13. MEMOIZATION

Do not blindly add:

* useMemo
* useCallback
* React.memo

Use them only when there is an actual reason.

However, maintain existing project conventions where a specific API requires memoization.

For example:

`useFocusEffect` must receive a memoized callback.

The objective is **intentional performance optimization**, not maximum memoization.

---

# 14. COMPONENT ARCHITECTURE

Audit every major component.

Separate:

### Presentation

UI rendering.

### Business logic

Application rules.

### Data access

API/database/network.

### State

Local or global state.

### Side effects

Subscriptions, listeners, storage, analytics, etc.

A component should not become a dumping ground for all of these responsibilities.

Refactor oversized components into meaningful units.

Do not split components arbitrarily.

---

# 15. FOLDER STRUCTURE

Move away from a purely technical folder structure.

Prefer a feature-oriented structure.

Example:

```text
src/
  app/
    navigation/
    providers/
    configuration/

  features/
    feature-a/
      screens/
      components/
      hooks/
      services/
      api/
      utils/
      constants/

    feature-b/
      ...

  components/
    common/

  services/
    api/
    storage/
    notifications/
    analytics/

  hooks/
    common/

  utils/
    date/
    validation/
    formatting/

  constants/

  assets/

  i18n/
```

Adapt this to the actual application.

Do NOT create unnecessary abstraction layers.

The structure should make it obvious:

> "Where does the code for this feature belong?"

---

# 16. SOLID

Apply SOLID principles based on actual responsibility boundaries.

Do not perform artificial SOLID refactoring.

Focus especially on:

* Single Responsibility
* Dependency Inversion
* small focused services
* reusable components
* isolated business logic
* separation of infrastructure from UI

Avoid creating:

* BaseService
* BaseComponent
* GenericManager
* AbstractFactoryFactory
* excessive interfaces
* unnecessary dependency injection frameworks

unless they solve a real problem.

---

# 17. API / GRAPHQL / DATA LAYER

Audit the entire data layer.

Separate:

```text
UI
↓
hooks
↓
services/repositories
↓
API/GraphQL/Firebase
```

where appropriate.

UI components should not contain large data-access implementations.

Centralize:

* authentication
* API configuration
* error handling
* data transformation
* caching
* cancellation
* subscriptions
* Firebase listeners
* persistence

Remove duplicated data-access logic.

---

# 18. FIREBASE / REAL-TIME LISTENERS

Audit every listener.

Check:

* onSnapshot
* subscriptions
* realtime listeners
* event listeners

Every subscription must have correct cleanup.

Ensure listeners do not:

* duplicate
* survive screen unmount
* create stale closures
* update unmounted screens
* accumulate after navigation

Modernize old Firebase APIs to the current modular API where applicable.

Do not keep compatibility wrappers around old Firebase APIs unless necessary.

---

# 19. NAVIGATION

Audit navigation.

Look for:

* duplicated navigation logic
* incorrect listeners
* obsolete navigation patterns
* unnecessary effects for navigation
* incorrect back handling
* deep-link handling
* beforeRemove handlers
* hardware back handlers

Use modern navigation APIs.

Make navigation responsibilities explicit.

---

# 20. LISTS / PERFORMANCE

Audit:

* FlatList
* SectionList
* FlashList if used
* carousels
* large data sets

Look for:

* unnecessary rerenders
* unstable keys
* expensive render functions
* nested lists
* unnecessary state updates
* bad virtualization configuration

Use the appropriate list implementation for the actual use case.

Do not optimize blindly.

---

# 21. ANIMATION

Audit all animation code.

Upgrade outdated animation patterns.

Ensure compatibility with the project's current Reanimated version.

Replace deprecated APIs.

Avoid old workarounds.

Do not introduce deprecated mechanisms simply because they are familiar.

Use current Reanimated APIs.

---

# 22. DATES / TIMEZONES

Centralize date/time behavior.

Do not allow individual components to implement inconsistent timezone logic.

Use the application's date utility layer consistently.

Audit:

* UTC conversion
* timezone conversion
* comparisons
* formatting
* parsing
* validation
* localization

Remove duplicated date logic.

---

# 23. STYLING

Standardize styling.

Prefer:

```javascript
StyleSheet.create()
```

Keep styles outside JSX where practical.

Centralize:

* colors
* spacing
* typography
* radii
* dimensions
* common styles

Prefer flexible layouts.

Avoid unnecessary fixed widths.

Do not preserve old styling hacks that are no longer required.

---

# 24. DEPENDENCY MODERNIZATION

Audit **every dependency**.

For each package determine:

* current installed version
* latest stable version
* RN 0.86.2 compatibility
* New Architecture compatibility
* maintenance status
* native compatibility
* whether it is deprecated
* whether it has a modern replacement

Then classify:

```text
KEEP
UPGRADE
REPLACE
REMOVE
INVESTIGATE
```

Do not leave an old dependency untouched merely because the application currently compiles.

If the package has a clear modern replacement, migrate to it.

---

# 25. NATIVE DEPENDENCY PRIORITY

Pay particular attention to packages involving:

* navigation
* animations
* Firebase
* storage
* permissions
* camera
* media
* image handling
* notifications
* deep linking
* WebViews
* device information
* networking
* authentication
* secure storage
* maps
* location
* payments
* file handling

These packages frequently contain native compatibility issues.

---

# 26. REMOVE LEGACY WORKAROUNDS

Search for comments and code such as:

```text
temporary fix
hack
workaround
legacy
TODO
FIXME
RN <version>
Android <version>
iOS <version>
old
deprecated
```

For each one determine whether it is still necessary.

If the workaround exists only because of an old RN/Android/iOS version:

**remove it.**

If it is still required:

document why.

---

# 27. SECURITY

Audit:

* secrets
* API keys
* tokens
* logs
* AsyncStorage usage
* secure storage
* WebViews
* deep links
* Android exported components
* permissions
* network security
* native configuration

Do not log sensitive data.

Do not move secrets into JavaScript merely for convenience.

---

# 28. ACCESSIBILITY

Audit:

* accessibilityLabel
* accessibilityRole
* accessibilityState
* focus
* screen readers
* touch targets
* dynamic text
* contrast
* keyboard navigation

Fix obvious accessibility problems.

---

# 29. CODE QUALITY

Standardize:

* naming
* imports
* file responsibilities
* error handling
* constants
* utility functions
* hooks
* services

Remove:

* unused imports
* dead code
* duplicate functions
* duplicate constants
* duplicate styles
* commented-out implementations

---

# 30. DO NOT REINTRODUCE OLD CODE

This is critical.

When implementing or modifying anything:

**DO NOT copy the existing implementation simply because it already exists.**

First ask:

> Is this still the recommended way to implement this in React Native 0.86.2 / React 19 / modern Android / modern iOS / the current version of this library?

If not:

**replace it with the modern implementation.**

This applies to:

* React
* React Native
* Android
* Kotlin
* Java
* iOS
* Swift
* Objective-C
* Firebase
* navigation
* storage
* permissions
* animations
* networking
* native modules
* event listeners
* lifecycle handling

The existing codebase is **not the source of truth for how new code should be written**.

Current official documentation is the source of truth.

---

# 31. NO "JUST MAKE IT WORK" IMPLEMENTATIONS

Do not solve migration problems by:

* disabling New Architecture
* suppressing warnings
* adding compatibility flags
* using deprecated APIs
* adding `@Suppress`
* adding random Gradle flags
* downgrading dependencies
* disabling lint rules
* disabling compiler warnings
* adding arbitrary timeouts
* adding retries without understanding the problem
* wrapping everything in try/catch
* adding unnecessary useEffect
* adding arbitrary useCallback/useMemo
* copying old native code

Fix the underlying issue.

---

# 32. VALIDATION

After each major migration stage:

### JavaScript

Run:

* lint
* formatting
* tests
* bundling

### Android

Validate:

* debug build
* release build
* R8
* Hermes
* New Architecture
* API 36
* 16 KB page size
* permissions
* deep links
* notifications

### iOS

Validate:

* debug build
* release build where possible
* Pods
* Hermes
* New Architecture
* permissions
* deep links
* notifications

Do not consider the migration complete because Metro starts.

---

# 33. GIT SAFETY

Before making changes:

```text
git status
```

Inspect existing changes.

Never destroy existing work.

Do NOT use:

```text
git reset --hard
git clean -fd
```

Do not overwrite unrelated uncommitted changes.

---

# 34. IMPLEMENTATION STRATEGY

Follow this exact workflow:

## STEP 1 — AUDIT

Inspect the whole project.

Do not modify code yet.

Produce a concise report containing:

* current versions
* outdated tooling
* outdated dependencies
* legacy native modules
* legacy React code
* architectural problems
* folder structure problems
* major technical debt
* risks

## STEP 2 — PLAN

Create an ordered migration plan.

Prioritize:

1. toolchain
2. RN upgrade
3. native dependencies
4. New Architecture
5. native modules
6. React modernization
7. architecture
8. performance
9. cleanup

## STEP 3 — IMPLEMENT

Implement incrementally.

After each major phase, validate.

## STEP 4 — LEGACY SWEEP

After the migration appears complete, perform another repository-wide search specifically for old patterns.

This second sweep is mandatory.

Look for code that was accidentally left behind.

## STEP 5 — FINAL VALIDATION

Run the appropriate builds/tests/lint checks.

Fix regressions.

---

# 35. FINAL LEGACY SWEEP

Before declaring completion, explicitly search for:

* deprecated RN APIs
* old native modules
* old Java APIs
* old Android APIs
* old iOS APIs
* old Objective-C implementations
* obsolete Kotlin patterns
* obsolete Gradle configuration
* old Firebase APIs
* old navigation APIs
* unnecessary useEffects
* unnecessary state synchronization
* old event listener patterns
* obsolete workarounds
* dead dependencies
* dead files
* duplicate services
* duplicate hooks
* duplicate utilities
* duplicated business logic

The purpose of this sweep is to answer:

> "If a senior React Native developer opened this repository today, would they immediately recognize this as a modern RN 0.86.2 codebase?"

If the answer is no, continue modernizing.

---

# 36. FINAL REPORT

At the end provide:

## React Native

* previous version
* final version

## React

* previous version
* final version

## Android

* Kotlin
* AGP
* Gradle
* JDK
* NDK
* compileSdk
* targetSdk
* minSdk

## Architecture

* New Architecture status
* Hermes status
* TurboModules
* Fabric
* Codegen

## Dependencies

List:

* upgraded
* replaced
* removed
* intentionally kept

## Native Modules

For every custom native module:

* previous implementation
* new implementation
* reason for migration

## JavaScript

Summarize:

* major refactors
* hook modernization
* component modernization
* architecture changes

## Folder Structure

Explain the new structure.

## Performance

Explain meaningful improvements.

## Validation

List:

* lint
* tests
* Android build
* Android release build
* iOS build
* other validation

## Remaining Issues

Clearly list anything that could not be migrated and explain why.

---

# FINAL PRINCIPLE

The goal is NOT:

> "Make the old application run on React Native 0.86.2."

The goal is:

> **"Take the existing application and bring its entire implementation up to modern React Native 0.86.2-era engineering standards, replacing obsolete implementations with current recommended approaches wherever appropriate."**

The existing code is something to **audit**, not something to blindly preserve.

The existing architecture is something to **improve**, not something to copy.

The existing native modules are something to **modernize**, not merely make compile.

The existing dependencies are something to **evaluate**, not merely reinstall.

And every implementation decision should prefer the **current official approach** over a legacy approach that happens to still work.
