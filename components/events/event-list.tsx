import { Dummy_data } from "@/data/dummy";
import { FlatList, View } from "react-native";
import { RefreshControl } from "react-native-gesture-handler";
import EventItem from "./event-item";

const EventList = ({ data, onRefresh, refreshing }) => {
  const renderItem = ({ item }) => {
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
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
          />
        }
      />
    </View>
  );
};

export default EventList;
