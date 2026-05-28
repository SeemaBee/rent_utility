import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Keyboard,
} from "react-native";
import React, { useEffect, useRef, useState } from "react";
import Modal from "react-native-modal";
import { moderateScale } from "react-native-size-matters";
import COLORS from "../constants/colors";
import CommonText from "./common_text";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Fonts } from "../constants/fonts";
import CustomTextInput from "./custom_input";
import CommonButton from "./common_button";
import { Formik } from "formik";
import * as Yup from "yup";
import { nameRegex } from "../constants/regex";
import Loader from "./loader";
import { addBuildingApi, editBuildingApi } from "../api/dashboard/dashboardAPI";
import Toast from "react-native-toast-message";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { setBuildings } from "../store/slices/buildingSlice";

type Props = {
  isModalVisible: boolean;
  onClose: () => void;
};

const EditBuildingModal = ({ isModalVisible, onClose }: Props) => {
  const buildings = useSelector((state: RootState) => state.building.buildings);
  const building = useSelector((state: RootState) => state.building.building);
  const [showLoader, setShowLoader] = useState(false);
  const addressRef = useRef<TextInput>(null);
  const flatsRef = useRef<TextInput>(null);
  const dispatch = useDispatch();

  const validationSchema = Yup.object().shape({
    buildingName: Yup.string()
      .matches(nameRegex, "Enter valid building name")
      .required("Required"),
    address: Yup.string().required("Required"),
    flats: Yup.string().required("Required"),
  });

  const handleFormSubmit = async (values: any, actions: any) => {
    Keyboard.dismiss();
    setShowLoader(true);
    try {
      const reqData = {
        name: values.buildingName,
        address: values.address,
        no_of_flats: values.flats,
      };
      const resp = await editBuildingApi(reqData, building.id);
      if (resp) {
        const ind = buildings.findIndex((item) => item.id == building.id);
        buildings[ind] = resp.data;
        dispatch(setBuildings(buildings));
        actions.resetForm();
        Toast.show({ type: "success", text1: "Success", text2: resp.message });
        onClose();
      }
    } catch (error: any) {
      console.log("error - ", error);
      Toast.show({ type: "error", text1: "Error", text2: error.message });
    } finally {
      setShowLoader(false);
    }
  };

  return (
    <Modal
      isVisible={isModalVisible}
      onBackButtonPress={() => onClose()}
      onBackdropPress={() => onClose()}
      style={styles.modalBox}
    >
      <View style={styles.container}>
        <TouchableOpacity onPress={() => onClose()} style={styles.backButton}>
          <Ionicons
            name="close-circle"
            size={moderateScale(30)}
            color={COLORS.backgroundLight}
          />
        </TouchableOpacity>
        <CommonText style={styles.title}>Edit Building</CommonText>
        <Formik
          initialValues={{
            buildingName: building.name,
            address: building.address,
            flats: building.no_of_flats.toString(),
          }}
          validationSchema={validationSchema}
          onSubmit={(values, actions) => handleFormSubmit(values, actions)}
        >
          {({ handleChange, handleSubmit, values, errors, touched }) => (
            <ScrollView showsVerticalScrollIndicator={false}>
              <CustomTextInput
                value={values.buildingName}
                label="Building Name"
                onChangeText={handleChange("buildingName")}
                iconName="business-outline"
                placeholder="Enter building name"
                error={
                  touched.buildingName && errors.buildingName
                    ? errors.buildingName
                    : undefined
                }
                autoCapitalize="words"
                onSubmit={() => addressRef.current?.focus()}
                returnKeyType="next"
              />
              <CustomTextInput
                ref={addressRef}
                value={values.address}
                label="Address"
                onChangeText={handleChange("address")}
                iconName="location-outline"
                placeholder="Enter address"
                error={
                  touched.address && errors.address ? errors.address : undefined
                }
                onSubmit={() => flatsRef.current?.focus()}
                returnKeyType="next"
              />
              <CustomTextInput
                ref={flatsRef}
                value={values.flats}
                label=" Number of Flats"
                onChangeText={handleChange("flats")}
                iconName="bed-outline"
                placeholder="Enter number of flats"
                error={touched.flats && errors.flats ? errors.flats : undefined}
                onSubmit={() => handleSubmit()}
                returnKeyType="done"
                keyboardType="number-pad"
              />
              <CommonButton
                fullWidth={true}
                label="Save Building"
                onPress={() => handleSubmit()}
              />
            </ScrollView>
          )}
        </Formik>
      </View>
      <Loader show={showLoader} />
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBox: {
    margin: 0,
    justifyContent: "flex-end",
  },
  container: {
    width: "100%",
    height: "80%",
    padding: moderateScale(20),
    backgroundColor: COLORS.background,
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: moderateScale(20),
  },
  backButton: { alignItems: "flex-end" },
  title: {
    fontFamily: Fonts.semiBold,
    fontSize: Fonts.headingSmall,
    color: COLORS.black,
    marginBottom: moderateScale(24),
  },
});

export default EditBuildingModal;
