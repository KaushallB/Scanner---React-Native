import { FlatList, View } from "react-native";
import { RefreshControl } from "react-native-gesture-handler";
import EventItem from "./event-item";

type EventListProps = { data: any[]; onRefresh?: () => void };

const EventList = ({ data, onRefresh }: EventListProps) => {
  const renderItem = ({ item }: { item: any }) => {
    return (
      <EventItem
        id={item.id}
        name={item.name}
        description={item.description}
        qrCode={item.qr_code}
      />
    );
  };
  return (
    <View>
      <FlatList
        data={data}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl refreshing={false} onRefresh={onRefresh} />
        }
      />
    </View>
  );
};

export default EventList;
