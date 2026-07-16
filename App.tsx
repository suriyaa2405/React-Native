import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';

export default function App() {

  const name = "Spiderman";
  const company = "Marvel";
  const experience = 10;
  const a = 20;
  const b = 30;
  const course = "React Native";
  const duration = 20;

 function greet() {
   return "Welcome to React Native";
 }
  return (
    <View style={styles.container}>
      <View style={styles.box}>
        <Text> Box 1 </Text>
      </View>
            <View style={styles.box}>
        <Text> Box 1 </Text>
      </View>
            <View style={styles.box}>
        <Text> Box 1 { " "}
          <Text> React native Info</Text>
        </Text>
      </View>
      <Text style={styles.heading}>User Information</Text>
      <Text>Name: {name}</Text>
      <Text>Company: {company}</Text>
      <Text>Experience: {experience} years</Text>
      <Text>A: {a}</Text>
      <Text>B: {b}</Text>
      <Text>Sum: {a + b}</Text>
      <Text>Greet: {greet()}</Text>
      <Text>Course: {course}</Text>
      <Text>Duration: {duration} days</Text>
      <Text>{duration >= 30 ? "Course Completed" : "Course in Progress"}</Text>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: 'lightblue',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
});
 