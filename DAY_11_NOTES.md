# Day 11 Notes: Expo Unit Testing with Jest

Today's focus was on setting up Jest and React Native Testing Library (RNTL) in an Expo workspace, implementing validation utilities, building reusable UI components, and writing unit tests to verify their functionality.

---

## 1. Environment & Configuration Setup

### Dependencies Installed
- **Jest**: Core testing runner. (`jest`, `@types/jest`)
- **Jest Expo Preset**: Configures Jest for the React Native/Expo environment. (`jest-expo`)
- **React Native Testing Library**: Simplifies testing React Native components. (`@testing-library/react-native`)
- **Test Renderers**: `react-test-renderer` and `test-renderer` for component rendering assertion.

### Configuration (`package.json`)
```json
{
  "scripts": {
    "test": "jest"
  },
  "jest": {
    "preset": "jest-expo"
  }
}
```

---

## 2. Utility Validation Testing
* **File**: `src/utils/validation.ts`
* **Test File**: `src/utils/__tests__/validation.test.ts`

### Function: `validateTaskTitle`
Checks task title inputs under three rules:
1. Cannot be empty or whitespace-only.
2. Cannot exceed 80 characters.
3. Valid otherwise.

### Test Cases
- Empty strings (`""`) and whitespace-only (`"   "`) return invalid with error message `"Task title cannot be empty."`.
- Long titles (> 80 characters) return invalid with error message `"Task title cannot exceed 80 characters."`.
- Valid title strings return `{ isValid: true }`.

---

## 3. Component Integration & Testing
* **File**: `src/components/TaskBadge.tsx`
* **Test File**: `src/components/__tests__/TaskBadge.test.tsx`

### Component: `TaskBadge`
A simple button wrapper using `TouchableOpacity` and `Text` displaying a label. Includes a `testID` identifier for testing.

### Test Cases
- **Rendering**: Verifies the text label renders correctly on screen using `getByText`.
- **Interaction**: Mocks the callback using `jest.fn()`, simulates a user tap using `fireEvent.press` on the `testID="task-badge-button"`, and asserts that the mock function is called exactly once.

---

## 4. Run Commands

To run all Jest test suites:
```bash
npm test
```
*Result: 2 Test Suites passed, 5 tests total.*
