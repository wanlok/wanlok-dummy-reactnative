# File structure

React Native app named `Dummy`, using Expo modules.

```
.
├── index.js                  Entry point, registers App
├── app.json                  App name
├── src/
│   ├── App.tsx               Root component
│   ├── AppStack.tsx          Navigation: bottom tabs, stack, route types
│   ├── Screens/              One folder per screen, each with index.tsx
│   │   ├── CurrencyExchangeScreen/   Currency exchange form (amount, from, to), opened from the Landing menu
│   │   ├── LandingScreen/    Menu list, first screen of the Test tab
│   │   ├── LoanListScreen/   Loan list with hard-coded data
│   │   └── SettingsScreen/   Settings tab
│   ├── Component/            Shared components
│   │   ├── Divider.tsx       Used by LandingScreen
│   │   ├── WScrollView.tsx   ScrollView that keeps the focused WTextInput above the keyboard, used by CurrencyExchangeScreen
│   │   ├── WTextInput.tsx    Text field with a symbol prefix, used by CurrencyExchangeScreen
│   │   ├── WSelect.tsx       Native picker from @expo/ui, used by CurrencyExchangeScreen
│   │   ├── WSelectControl.ios.tsx / .android.tsx   The picker itself (SwiftUI / Compose)
│   │   ├── WSelectControlProps.ts   Props shared by both pickers
│   │   ├── WPressable.tsx    Pressable with Android ripple and iOS pressed colour, used by LandingScreen and WButton
│   │   └── WButton.tsx       Button built on WPressable, used by CurrencyExchangeScreen
│   ├── Context/              React contexts shared between components
│   │   └── FieldFocusContext.ts   Lets WTextInput tell the WScrollView around it that it got focus
│   └── Utils/
│       ├── Colors.ts         The colour palette, used everywhere
│       └── useKeyboardScroll.ts   Hook behind WScrollView: pads the content and scrolls the focused field above the keyboard
├── __tests__/
│   └── App.test.tsx          Render test for App
├── android/
│   └── app/src/main/
│       ├── java/com/wanlok/dummy/   MainActivity.kt, MainApplication.kt
│       ├── res/drawable/            Includes the Android tab icons (ic_tab_*.xml)
│       └── AndroidManifest.xml
├── ios/
│   ├── Dummy/                AppDelegate.swift, SceneDelegate.swift, Info.plist
│   ├── Dummy.xcworkspace     Open this in Xcode
│   └── Podfile
└── patches/                  patch-package patches, applied on yarn install
```

Config files at the root: `babel.config.js`, `metro.config.js`, `jest.config.js`,
`tsconfig.json`, `.eslintrc.js`, `.prettierrc.js`.

## Rules

- **Colours:** define every colour in `src/Utils/Colors.ts` as a 6-character
  uppercase hex, e.g. `#EEEEEE`, and use it from there (`Colors.white`). No
  hard-coded colours in components, and no named colours or `rgb()` in them. The
  one entry that isn't a hex is `transparent`, which is the string `'transparent'`.

## Adding a screen

1. Create `src/Screens/<Name>Screen/index.tsx`, exporting `<Name>Screen`.
2. Register it in `src/AppStack.tsx` with the route name `<Name>`, including its
   route type.
3. To list it on the Landing screen, add it to `screens` in the same file.

A bottom tab needs an icon for each platform: an SF Symbol on iOS and a drawable
on Android.

## Temporary workarounds

Remove these when the upstream issue is fixed.

- **Bottom button above the native tab bar** (`CurrencyExchangeScreen`): the native
  tab bar draws over the screen and reports no height or inset, so a footer pinned
  to the bottom ends up behind it. The screen's root is `SafeAreaView` from
  `react-native-screens/experimental` (`edges={{bottom: true}}`), whose bottom inset
  includes the tab bar. The module is experimental and may change in any release,
  so re-check after upgrading `react-native-screens`. Upstream issue:
  https://github.com/software-mansion/react-native-screens/issues/3627. Once it is
  fixed, replace the experimental `SafeAreaView` with the official API.
