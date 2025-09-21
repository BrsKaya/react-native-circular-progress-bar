# React Native Circular Progress Bar

A beautiful animated circular progress bar component for React Native with smooth animations and customizable styling.

📱 Demo

![Circular Progress Bar Demo](./circular-progress-bar-demo.gif)

🚀 Installation
```bash
git clone https://github.com/BrsKaya/react-native-circular-progress-bar.git
cd react-native-circular-progress-bar/mobile
npm install
```

🛠️ Usage
```jsx
import CircleProgress from './animation/CircleProgress';

const App = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <CircleProgress
        width={300}
        value={75}
        maxValue={100}
        strokeWidth={25}
        progressColor="#8A8D56"
        backgroundColor="#C9CC99"
      />
    </View>
  );
};
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `width` | number | 280 | Width and height of the circular progress bar |
| `value` | number | 10 | Current progress value |
| `maxValue` | number | 100 | Maximum progress value |
| `strokeWidth` | number | 16 | Width of the progress stroke |
| `progressColor` | string | "#8A8D56" | Color of the progress stroke |
| `backgroundColor` | string | "#C9CC99" | Color of the background stroke |
| `marginTop` | number | 0 | Top margin of the component |

🏃‍♂️ Run
```bash
# iOS
npm run ios

# Android
npm run android

# Web
npm run web
```

📦 Dependencies
- react-native-reanimated
- react-native-svg
- expo
- react-native-gesture-handler

⭐ Star this repo if you like it!
