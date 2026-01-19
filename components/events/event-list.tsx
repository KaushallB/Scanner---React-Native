import { Dummy_data } from "@/data/dummy";
import { FlatList, View } from "react-native";
import { RefreshControl } from "react-native-gesture-handler";
import EventItem from "./event-item";

const EventList = () => {
  const renderItem = ({ item }) => {
    return <EventItem id={item.id} title={item.title} description={item.description} />;
  };
  return (
    <View>
      <FlatList
        data={Dummy_data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            refreshing={false}
            onRefresh={() => console.log("Refreshing...")}
          />
        }
      />
    </View>
  );
};

export default EventList;
