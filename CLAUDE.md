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
│   │   ├── WTextInput.tsx    Text field with a symbol prefix, used by CurrencyExchangeScreen
│   │   ├── WSelect.tsx       Native picker from @expo/ui, used by CurrencyExchangeScreen
│   │   ├── WSelectControl.ios.tsx / .android.tsx   The picker itself (SwiftUI / Compose)
│   │   ├── WSelectControlProps.ts   Props shared by both pickers
│   │   └── WButton.tsx       Unused, kept for later test components
│   └── Utils/
│       └── Colors.ts         Colours used by WButton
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

## Adding a screen

1. Create `src/Screens/<Name>Screen/index.tsx`, exporting `<Name>Screen`.
2. Register it in `src/AppStack.tsx` with the route name `<Name>`, including its
   route type.
3. To list it on the Landing screen, add it to `screens` in the same file.

A bottom tab needs an icon for each platform: an SF Symbol on iOS and a drawable
on Android.
