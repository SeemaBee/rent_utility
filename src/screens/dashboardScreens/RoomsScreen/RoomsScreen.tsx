import {
  View,
  Image,
  VirtualizedList,
  RefreshControl,
  Alert,
} from "react-native";
import React, { useCallback, useState } from "react";
import { GradientHeader } from "../../../assets/png";
import CommonHeader from "../../../components/common_header";
import BuildingCard from "../../../components/building_card";
import RoomCard from "../../../components/room_card";
import AddBuildingModal from "../../../components/add_building_modal";
import SearchBox from "../../../components/search_box";
import FAB from "../../../components/fab";
import AddFlatModal from "../../../components/addFlatModel";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AllNavParamList } from "../../../navigation/AllNavParamList";
import SwitchCard from "../../../components/switch_card";
import { getStyles } from "./RoomsScreen.styles";
import {
  deleteBuildingApi,
  deleteFlatApi,
  getBuildingApi,
  getFlatsApi,
} from "../../../api/dashboard/dashboardAPI";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import { setBuilding, setBuildings } from "../../../store/slices/buildingSlice";
import { RootState } from "../../../store";
import Loader from "../../../components/loader";
import { setFlats } from "../../../store/slices/flatSlice";
import CommonText from "../../../components/common_text";
import { useFocusEffect } from "@react-navigation/native";
import EditBuildingModal from "../../../components/edit_building_modal";

type NavigationProp = NativeStackNavigationProp<AllNavParamList, "RoomsScreen">;
type Props = {
  navigation: NavigationProp;
};

type BuildingItem = {
  id: number;
  name: string;
  address: string;
  no_of_flats: number;
};

type Tenant = {
  id: number;
  flat_id: number;
  aadhar_image: string;
  phone_number: string;
  tenant_name: string;
};

type FlatItem = {
  id: number;
  building_id: number;
  flat_number: string;
  rent_amount: string;
  rent_due_date: string;
  user_id: number;
  tenant: Tenant;
};

const RoomsScreen = ({ navigation }: Props) => {
  const [showBuildingModal, setShowBuildingModal] = useState(false);
  const [showEditBuilding, setShowEditBuilding] = useState(false);
  const [showFlatModal, setShowFlatModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState(0);
  const [searchText, setSearchText] = useState("");
  const [page, setPage] = useState(1);
  const [flatPage, setFlatPage] = useState(1);
  const [refreshing, setRefreshing] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [hasMore, setHasMore] = useState(false);
  const [hasMoreFlats, setHasMoreFlats] = useState(false);

  const dispatch = useDispatch();
  const buildings = useSelector((state: RootState) => state.building.buildings);
  const flats = useSelector((state: RootState) => state.flat.flats);

  const styles = getStyles();

  useFocusEffect(
    useCallback(() => {
      loadBuildings(1, true);
      loadFlats(1, true);
    }, [])
  );

  const loadBuildings = async (pageNo: number, isRefresh = false) => {
    try {
      if (!isRefresh) setShowLoader(true);
      const { data } = await getBuildingApi({ page: pageNo });
      if (data) {
        const newBuildings = data.data || [];
        setHasMore(newBuildings.length == 10);
        if (isRefresh) {
          dispatch(setBuildings(newBuildings));
        } else {
          dispatch(setBuildings([...buildings, ...newBuildings]));
        }
      }
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Something went wrong",
      });
    } finally {
      setShowLoader(false);
      if (isRefresh) setRefreshing(false);
    }
  };

  const loadFlats = async (pageNo: number, isRefresh = false) => {
    try {
      if (!isRefresh) setShowLoader(true);
      const { data } = await getFlatsApi({ page: pageNo });
      if (data) {
        const newFlats = data.data || [];
        setHasMoreFlats(newFlats.length == 10);
        if (isRefresh) {
          dispatch(setFlats(newFlats));
        } else {
          dispatch(setFlats([...buildings, ...newFlats]));
        }
      }
    } catch (error) {
      Toast.show({
        type: "error",
        text1: "Error",
        text2: "Something went wrong",
      });
    } finally {
      setShowLoader(false);
      if (isRefresh) setRefreshing(false);
    }
  };

  const handleLoadMore = () => {
    if (hasMore && !showLoader) {
      const nextPage = page + 1;
      setPage(nextPage);
      loadBuildings(nextPage);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    setPage(1);
    loadBuildings(1, true);
  };

  const handleFlatLoadMore = () => {
    if (hasMoreFlats && !showLoader) {
      const nextPage = flatPage + 1;
      setFlatPage(nextPage);
      loadFlats(nextPage);
    }
  };

  const onFlatRefresh = () => {
    setRefreshing(true);
    setFlatPage(1);
    loadFlats(1, true);
  };

  const confirmBuildingDelete = (id: number) => {
    Alert.alert(
      "Are you sure?",
      "Are you sure you want to delete this building?",
      [
        {
          text: "Cancel",
          onPress: () => console.log("Cancel Pressed"),
          style: "cancel",
        },
        { text: "OK", onPress: () => handleBuildingDelete(id) },
      ]
    );
  };

  const handleBuildingDelete = async (id: number) => {
    try {
      setShowLoader(true);
      const resp = await deleteBuildingApi(id.toString());
      console.log("data - ", resp);
      if (resp) {
        const newBuildingsArr = buildings.filter(
          (building) => building.id !== id
        );
        const newFlatsArr = flats.filter((flats) => flats.building_id !== id);
        dispatch(setBuildings(newBuildingsArr));
        dispatch(setFlats(newFlatsArr));
        Toast.show({ type: "success", text1: "Success", text2: resp.message });
      }
    } catch (error: any) {
      Toast.show({ type: "error", text1: "Error", text2: error.message });
    } finally {
      setShowLoader(false);
    }
  };

  const confirmFlatDelete = (id: number) => {
    Alert.alert("Are you sure?", "Are you sure you want to delete this flat?", [
      {
        text: "Cancel",
        onPress: () => console.log("Cancel Pressed"),
        style: "cancel",
      },
      { text: "OK", onPress: () => handleFlatDelete(id) },
    ]);
  };

  const handleFlatDelete = async (id: number) => {
    try {
      setShowLoader(true);
      const data = await deleteFlatApi(id.toString());
      if (data) {
        const newFlatsArr = flats.filter((flat) => flat.id != id);
        dispatch(setFlats(newFlatsArr));
        Toast.show({ type: "success", text1: "Success", text2: data.message });
      }
    } catch (error: any) {
      Toast.show({ type: "error", text1: "Error", text2: error.message });
    } finally {
      setShowLoader(false);
    }
  };

  return (
    <View style={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <CommonHeader />
      <View style={styles.subContainer}>
        <SwitchCard
          onTabChange={(val) => {
            console.log("val - ", val);
            if (val === 0) {
              loadBuildings(1, true);
            } else {
              loadFlats(1, true);
            }
            setSelectedTab(val);
          }}
          label1="Building"
          label2="Flats"
          icon1="location-outline"
          icon2="bed-outline"
        />
        <SearchBox
          value={searchText}
          onChange={(text) => setSearchText(text)}
        />

        {selectedTab === 0 ? (
          <VirtualizedList<BuildingItem>
            data={buildings}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            getItemCount={() => buildings.length}
            renderItem={({ item }) => {
              return (
                <BuildingCard
                  onPress={() => {
                    dispatch(setBuilding(item));
                    navigation.navigate("BuildingDetailScreen");
                  }}
                  onDelete={() => confirmBuildingDelete(item.id)}
                  onEdit={() => {
                    dispatch(setBuilding(item));
                    setShowEditBuilding(true);
                  }}
                  item={item}
                />
              );
            }}
            initialNumToRender={10}
            getItem={(data, index) => data[index]}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => onRefresh()}
              />
            }
            onEndReached={() => handleLoadMore()}
            onEndReachedThreshold={0.5}
            ListFooterComponent={() =>
              showLoader && <Loader show={showLoader} />
            }
            ListEmptyComponent={() => (
              <View style={styles.emptyContainer}>
                <CommonText style={styles.emptyText}>
                  No Buildings added
                </CommonText>
              </View>
            )}
          />
        ) : (
          <VirtualizedList<FlatItem>
            data={flats}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            getItemCount={() => flats.length}
            renderItem={({ item }) => (
              <RoomCard
                onPress={() => {
                  // navigation.navigate("FlatDetailScreen", { id: `${item}` })
                }}
                onDelete={() => confirmFlatDelete(item.id)}
                item={item}
              />
            )}
            initialNumToRender={10}
            getItem={(data, index) => data[index]}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={() => onFlatRefresh()}
              />
            }
            onEndReached={() => handleFlatLoadMore()}
            onEndReachedThreshold={0.5}
            ListFooterComponent={() =>
              showLoader && <Loader show={showLoader} />
            }
            ListEmptyComponent={() => (
              <View style={styles.emptyContainer}>
                <CommonText style={styles.emptyText}>
                  {"No Flats added.\nAdd Flats to buildings."}
                </CommonText>
              </View>
            )}
          />
        )}

        <FAB
          onPress={() => {
            if (selectedTab === 0) {
              setShowBuildingModal(true);
            } else {
              if (buildings.length > 0) {
                setShowFlatModal(true);
              } else {
                Alert.alert(
                  "Rent And Utility Management",
                  "Please add building first."
                );
              }
            }
          }}
        />
      </View>
      {showBuildingModal && (
        <AddBuildingModal
          isModalVisible={showBuildingModal}
          onClose={() => setShowBuildingModal(false)}
        />
      )}
      {showEditBuilding && (
        <EditBuildingModal
          onClose={() => setShowEditBuilding(false)}
          isModalVisible={showEditBuilding}
        />
      )}
      {showFlatModal && (
        <AddFlatModal
          isModalVisible={showFlatModal}
          onClose={() => setShowFlatModal(false)}
        />
      )}
    </View>
  );
};

export default RoomsScreen;
