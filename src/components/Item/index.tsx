import { styles } from "./styles";
import { View, Text, TouchableOpacity } from "react-native";
import { Trash2 } from "lucide-react-native";
import { StatusIcon } from "../StatusIcon";
import { FilterStatus } from "../../types/FilterStatus";

type ItemData = {
  status: FilterStatus;
  item: string;
}

type Props = {
  data: ItemData;
    onRemove: () => void;
    onStatusChange: () => void;
}

export function Item({ data, onRemove, onStatusChange }: Props) {
  return (
    <>
      <View style={styles.container}>
        <TouchableOpacity onPress={onStatusChange}>
          <StatusIcon status={data.status} />
        </TouchableOpacity>

        <Text style={styles.description}>{data.item}</Text>

        <TouchableOpacity onPress={onRemove}>
          <Trash2 size={18} color="#828282" />
        </TouchableOpacity>
      </View>
    </>
  );
}