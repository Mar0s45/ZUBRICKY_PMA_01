
import { Pressable, StyleSheet, Text } from "react-native";

export default function ItemTask({ item }) {

  function changeStyle(e) {console.log(e)}

  return (
    <Pressable style={styles.itemContainer}>
      <Text>{item}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  itemContainer: {
    backgroundColor: "#ff0505",
    margin: 5,
  },
  taskTest: {
    color: "#ffffff",
    fontSize: 16,
    padding: 5,
    fontWeight: "bold",
  },
});
