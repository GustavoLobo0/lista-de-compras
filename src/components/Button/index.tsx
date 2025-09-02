import { styles } from "../Button/styles";

import { TouchableOpacity, TouchableOpacityProps, Text } from "react-native";

type props = TouchableOpacityProps & {
  text: string;
  onPress?: () => void;
};

export function Button({ text, ...rest }: props) {
  return (
    <TouchableOpacity style={styles.button} {...rest}>
      <Text style={styles.buttonText}>{text}</Text>
    </TouchableOpacity>
  );
}
