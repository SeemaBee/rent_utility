import {
  View,
  StyleSheet,
  TouchableOpacity,
  Platform,
  Keyboard,
} from "react-native";
import React, { useEffect, useState } from "react";
import { moderateScale } from "react-native-size-matters";
import COLORS from "../constants/colors";
import CommonText from "./common_text";
import Ionicons from "react-native-vector-icons/Ionicons";
import { Fonts } from "../constants/fonts";
import CustomTextInput from "./custom_input";
import CommonButton from "./common_button";
import CustomDropDown, { DropdownItem } from "./common_drop_down";
import CommonDatePicker from "./common_date_picker";
import ReactNativeModal from "react-native-modal";
import Container from "./container";
import { ImageIcon } from "../assets/svg";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { Formik } from "formik";
import * as Yup from "yup";
import { nameRegex, phoneRegex } from "../constants/regex";
import {
  Asset,
  CameraOptions,
  launchCamera,
  launchImageLibrary,
} from "react-native-image-picker";
import { format } from "date-fns";
import { addFlatApi } from "../api/dashboard/dashboardAPI";
import Toast from "react-native-toast-message";
import Loader from "./loader";
import { setFlats } from "../store/slices/flatSlice";

type Props = {
  isModalVisible: boolean;
  onClose: () => void;
};

export type BuildingItem = {
  id: number;
  name: string;
  address: string;
  no_of_flats: number;
};

const AddFlatModal = ({ isModalVisible, onClose }: Props) => {
  const buildings = useSelector((state: RootState) => state.building.buildings);
  const flats = useSelector((state: RootState) => state.flat.flats);
  const [buildingData, setBuildingData] = useState<DropdownItem[]>([]);
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [setFieldValueRef, setSetFieldValueRef] = useState<any>(null);
  const [imageName, setImageName] = useState("");
  const [imageType, setImageType] = useState("");
  const [showLoader, setShowLoader] = useState(false);

  const dispatch = useDispatch();

  const validationSchema = Yup.object().shape({
    flatNumber: Yup.string().required("Required"),
    buildingId: Yup.string().required("Required"),
    tenantName: Yup.string()
      .matches(nameRegex, "Please enter valid name")
      .required("Required"),
    tenantPhone: Yup.string()
      .max(10)
      .matches(phoneRegex, "Please enter valid name")
      .required("Required"),
    rentAmount: Yup.string().required("Required"),
    rentDueDate: Yup.string().required("Required"),
    aadharImage: Yup.string().required("Required"),
  });

  useEffect(() => {
    if (buildings.length > 0) {
      const data: DropdownItem[] = buildings.map((item: BuildingItem) => ({
        value: item.name,
        label: String(item.id),
      }));
      setBuildingData(data);
    }
  }, [buildings]);

  const handleFormSubmit = async (values: any, actions: any) => {
    Keyboard.dismiss();
    const formData = new FormData();
    formData.append("flat_number", values.flatNumber);
    formData.append("building_id", values.buildingId);
    formData.append("rent_due_date", values.rentDueDate);
    formData.append("rent_amount", values.rentAmount);
    formData.append("tenant_name", values.tenantName);
    formData.append("phone_number", values.tenantPhone);
    formData.append("country_code", "IN");
    formData.append("aadhar_image", {
      uri:
        Platform.OS === "android"
          ? values.aadharImage
          : values.aadharImage.replace("file://", ""),
      name: imageName,
      type: imageType,
    });
    try {
      setShowLoader(true);
      const resp = await addFlatApi(formData);
      console.log("response - ", resp);
      if (resp) {
        const newFlat = resp.data;
        const updatedFlats = [...flats, newFlat];
        dispatch(setFlats(updatedFlats));
        actions.resetForm();
        Toast.show({ type: "success", text1: "Success", text2: resp.message });
        onClose();
      }
    } catch (error: any) {
      Toast.show({ type: "error", text1: "Error", text2: error.message });
    } finally {
      setShowLoader(false);
    }
  };

  const handleImageResult = (asset: Asset | undefined) => {
    if (asset && asset?.uri && setFieldValueRef) {
      setImageType(asset.type ?? "");
      setImageName(asset.fileName ?? "");
      setFieldValueRef("aadharImage", asset.uri);
    }
  };

  const options: CameraOptions = {
    mediaType: "photo",
    maxWidth: 1080,
    maxHeight: 1080,
    quality: 0.2,
    saveToPhotos: false,
  };
  const openCamera = async () => {
    setShowImagePicker(false);
    const result = await launchCamera(options);
    handleImageResult(result.assets?.[0]);
  };

  const openGallery = async () => {
    setShowImagePicker(false);
    const result = await launchImageLibrary(options);
    handleImageResult(result.assets?.[0]);
  };

  return (
    <ReactNativeModal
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
        <CommonText style={styles.title}>Add New Flat</CommonText>
        <Formik
          initialValues={{
            flatNumber: "",
            buildingId: "",
            tenantName: "",
            tenantPhone: "",
            rentAmount: "",
            rentDueDate: "",
            aadharImage: "",
          }}
          validationSchema={validationSchema}
          onSubmit={(values, actions) => handleFormSubmit(values, actions)}
        >
          {({
            handleChange,
            handleSubmit,
            setFieldValue,
            values,
            errors,
            touched,
          }) => {
            if (!setFieldValueRef) setSetFieldValueRef(() => setFieldValue);
            return (
              <Container
                boxStyle={styles.flx}
                contentStyle={styles.contentStyle}
              >
                <CustomTextInput
                  value={values.flatNumber}
                  label="Flat Number"
                  onChangeText={handleChange("flatNumber")}
                  iconName="bed-outline"
                  placeholder="Enter Flat number"
                  error={touched.flatNumber ? errors.flatNumber : ""}
                />
                <CustomDropDown
                  label="Select Building"
                  initialValue={null}
                  data={buildingData}
                  placeHolderText="Select Building..."
                  leadingIcon={"business-outline"}
                  onSelect={(val) => {
                    setFieldValue("buildingId", val);
                  }}
                />
                <CustomTextInput
                  value={values.tenantName}
                  label="Tenant Name"
                  onChangeText={handleChange("tenantName")}
                  iconName="person-outline"
                  placeholder="Enter tenant name"
                  autoCapitalize="words"
                  error={touched.tenantName ? errors.tenantName : ""}
                />
                <CustomTextInput
                  value={values.tenantPhone}
                  label="Phone Number"
                  onChangeText={handleChange("tenantPhone")}
                  iconName="person-outline"
                  placeholder="Enter tenant phone number"
                  keyboardType="phone-pad"
                  maxLength={10}
                  error={touched.tenantPhone ? errors.tenantPhone : ""}
                />
                <CustomTextInput
                  value={values.rentAmount}
                  label="Rent Amount"
                  onChangeText={handleChange("rentAmount")}
                  iconName="business-outline"
                  placeholder="Enter rent amount"
                  keyboardType="numeric"
                  error={touched.rentAmount ? errors.rentAmount : ""}
                />
                <CommonDatePicker
                  label="Rent Due Date"
                  onSelect={(date) => {
                    console.log(
                      "formatted date - ",
                      `${format(date, "MMM dd, yyyy")}`
                    );
                    const formattedDate = format(date, "yyyy-MM-dd");
                    setFieldValue("rentDueDate", formattedDate);
                  }}
                />
                <TouchableOpacity
                  activeOpacity={0.8}
                  onPress={() => setShowImagePicker(true)}
                  style={styles.imageBox}
                >
                  <View style={styles.image}>
                    <ImageIcon />
                  </View>
                  <CommonText>
                    {values.aadharImage
                      ? "Change Aadhar Image"
                      : "Upload Aadhar Image"}
                  </CommonText>
                </TouchableOpacity>
                <CommonButton
                  fullWidth={true}
                  label="Save Flat"
                  onPress={() => handleSubmit()}
                />
              </Container>
            );
          }}
        </Formik>
      </View>
      <ReactNativeModal
        isVisible={showImagePicker}
        style={styles.modalBox}
        onBackdropPress={() => setShowImagePicker(false)}
        onBackButtonPress={() => setShowImagePicker(false)}
      >
        <View style={styles.imagePickerContainer}>
          <View style={styles.titleBox}>
            <View style={styles.empty} />
            <CommonText style={styles.imageBoxTitle}>
              Upload Aadhar Image
            </CommonText>
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => setShowImagePicker(false)}
            >
              <Ionicons
                name="close-circle-sharp"
                size={moderateScale(25)}
                color={COLORS.grey}
              />
            </TouchableOpacity>
          </View>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.buttonBox}
              onPress={openCamera}
            >
              <CommonText style={styles.selectionText}>Take Photo</CommonText>
              <Ionicons
                name="camera-outline"
                size={moderateScale(20)}
                color={COLORS.white}
              />
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity
              activeOpacity={0.8}
              style={styles.buttonBox}
              onPress={openGallery}
            >
              <CommonText style={styles.selectionText}>Choose Photo</CommonText>
              <Ionicons
                name="images-outline"
                size={moderateScale(20)}
                color={COLORS.white}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ReactNativeModal>
      <Loader show={showLoader} />
    </ReactNativeModal>
  );
};

const styles = StyleSheet.create({
  modalBox: {
    margin: 0,
    justifyContent: "flex-end",
    flex: 1,
  },
  container: {
    width: "100%",
    height: "90%",
    padding: moderateScale(20),
    paddingBottom: 0,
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
  title: {
    fontFamily: Fonts.semiBold,
    fontSize: Fonts.headingSmall,
    color: COLORS.black,
  },
  flx: {
    width: "100%",
    height: moderateScale(400),
  },
  contentStyle: {
    flexGrow: 1,
    paddingVertical: moderateScale(25),
  },
  backButton: { alignItems: "flex-end" },
  imageBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
    marginBottom: moderateScale(10),
  },
  image: {
    width: moderateScale(40),
    height: moderateScale(40),
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.white,
    borderRadius: moderateScale(5),
    marginRight: moderateScale(10),
  },
  imagePickerContainer: {
    padding: moderateScale(15),
    borderTopLeftRadius: moderateScale(10),
    borderTopRightRadius: moderateScale(10),
    backgroundColor: COLORS.white,
  },
  titleBox: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  empty: {
    width: moderateScale(30),
  },
  imageBoxTitle: {
    color: COLORS.black,
    fontSize: Fonts.titleMedium,
    fontFamily: "PoppinsSemiBold",
  },
  buttonContainer: {
    paddingHorizontal: moderateScale(10),
    paddingVertical: moderateScale(5),
    backgroundColor: COLORS.primary,
    borderRadius: moderateScale(10),
    marginVertical: moderateScale(10),
  },
  buttonBox: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  selectionText: {
    color: COLORS.white,
    fontSize: Fonts.text,
  },
  divider: {
    height: moderateScale(1),
    backgroundColor: COLORS.grey,
    marginVertical: moderateScale(5),
  },
});

export default AddFlatModal;
