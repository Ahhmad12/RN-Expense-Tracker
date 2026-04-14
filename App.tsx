import {SafeAreaProvider} from 'react-native-safe-area-context';
import {ExpenseTrackerScreen} from './src/presentation/screens/ExpenseTrackerScreen';

function App() {
  return (
    <SafeAreaProvider>
      <ExpenseTrackerScreen />
    </SafeAreaProvider>
  );
}

export default App;
