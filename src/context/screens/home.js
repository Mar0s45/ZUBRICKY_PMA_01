import { useContext, useState } from 'react';
import { View, Text, Button, Pressable, StyleSheet } from 'react-native';
import { AuthContext } from '../AuthContext';

const START_STEPS = [
  { id: '1', title: 'Get acceptance letter from university', done: false },
  { id: '2', title: 'Check if you need a visa', done: false },
  { id: '3', title: 'Find accommodation', done: false },
  { id: '4', title: 'Get health insurance', done: false },
  { id: '5', title: 'Open a local bank account', done: false },
  { id: '6', title: 'Register your address at the city office', done: false },
];

export default function HomeScreen() {
  const { signOut } = useContext(AuthContext);
  const [steps, setSteps] = useState(START_STEPS);

  const toggleStep = (id) => {
    setSteps(steps.map((step) =>
      step.id === id ? { ...step, done: !step.done } : step
    ));
  };

  const doneCount = steps.filter((step) => step.done).length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Your moving checklist</Text>
      <Text style={styles.progress}>{doneCount} / {steps.length} done</Text>

      {steps.map((step) => (
        <Pressable key={step.id} style={styles.step} onPress={() => toggleStep(step.id)}>
          <Text style={[styles.stepText, step.done && styles.stepDone]}>
            {step.done ? '✅' : '⬜'} {step.title}
          </Text>
        </Pressable>
      ))}

      <View style={styles.signOut}>
        <Button title="Sign out" onPress={signOut} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { fontSize: 26, fontWeight: 'bold' },
  progress: { fontSize: 16, color: 'gray', marginBottom: 15 },
  step: { padding: 15, backgroundColor: '#eef6ff', borderRadius: 10, marginBottom: 8 },
  stepText: { fontSize: 16 },
  stepDone: { textDecorationLine: 'line-through', color: 'gray' },
  signOut: { marginTop: 20 },
});