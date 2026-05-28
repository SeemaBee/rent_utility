import {
  View,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Keyboard,
} from 'react-native';
import React, {useState} from 'react';
import Modal from 'react-native-modal';
import {moderateScale} from 'react-native-size-matters';
import COLORS from '../constants/colors';
import CommonText from './common_text';
import Ionicons from 'react-native-vector-icons/Ionicons';
import {Fonts} from '../constants/fonts';
import CustomTextInput from './custom_input';
import CommonButton from './common_button';
import DropdownComponent, {DropdownItem} from './common_drop_down';
import {Formik} from 'formik';
import * as Yup from 'yup';
import Loader from './loader';
import Toast from 'react-native-toast-message';
import {useDispatch} from 'react-redux';
import {
  Category,
  CategoryType,
  addCategory,
  updateCategory,
} from '../store/slices/accountingSlice';
import {
  createCategoryApi,
  updateCategoryApi,
} from '../api/accounting/accountingAPI';

const TYPE_OPTIONS: DropdownItem[] = [
  {label: 'income', value: 'Income'},
  {label: 'expense', value: 'Expense'},
];

type Props = {
  isVisible: boolean;
  onClose: () => void;
  editCategory?: Category | null;
};

const CategoryFormModal = ({isVisible, onClose, editCategory}: Props) => {
  const dispatch = useDispatch();
  const [showLoader, setShowLoader] = useState(false);
  const [selectedType, setSelectedType] = useState<CategoryType>(
    editCategory?.type ?? 'expense',
  );

  const isEdit = !!editCategory;

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .min(2, 'Name too short')
      .required('Category name is required'),
    description: Yup.string(),
  });

  const handleSubmit = async (values: any, actions: any) => {
    Keyboard.dismiss();
    setShowLoader(true);
    try {
      if (isEdit && editCategory) {
        const updated: Category = {
          ...editCategory,
          name: values.name.trim(),
          type: selectedType,
          description: values.description.trim(),
        };
        const resp = await updateCategoryApi(updated);
        dispatch(updateCategory(resp.data));
        Toast.show({type: 'success', text1: 'Updated', text2: resp.message});
      } else {
        const resp = await createCategoryApi({
          name: values.name.trim(),
          type: selectedType,
          description: values.description.trim(),
        });
        dispatch(addCategory(resp.data));
        Toast.show({type: 'success', text1: 'Created', text2: resp.message});
      }
      actions.resetForm();
      onClose();
    } catch (error: any) {
      Toast.show({type: 'error', text1: 'Error', text2: error.message});
    } finally {
      setShowLoader(false);
    }
  };

  return (
    <Modal
      isVisible={isVisible}
      onBackButtonPress={onClose}
      onBackdropPress={onClose}
      style={styles.modalBox}>
      <View style={styles.container}>
        <TouchableOpacity onPress={onClose} style={styles.closeBtn}>
          <Ionicons
            name="close-circle"
            size={moderateScale(30)}
            color={COLORS.backgroundLight}
          />
        </TouchableOpacity>
        <CommonText style={styles.title}>
          {isEdit ? 'Edit Category' : 'New Category'}
        </CommonText>
        <Formik
          initialValues={{
            name: editCategory?.name ?? '',
            description: editCategory?.description ?? '',
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize>
          {({handleChange, handleSubmit: formSubmit, values, errors, touched}) => (
            <ScrollView showsVerticalScrollIndicator={false}>
              <CustomTextInput
                value={values.name}
                label="Category Name"
                onChangeText={handleChange('name')}
                iconName="pricetag-outline"
                placeholder="e.g. Marketing, Utilities"
                autoCapitalize="words"
                error={
                  touched.name && errors.name ? errors.name : undefined
                }
              />
              <DropdownComponent
                label="Category Type"
                data={TYPE_OPTIONS}
                initialValue={
                  TYPE_OPTIONS.find(
                    o => o.label === (editCategory?.type ?? 'expense'),
                  ) ?? null
                }
                placeHolderText="Select type"
                leadingIcon="swap-vertical-outline"
                onSelect={val =>
                  setSelectedType((val ?? 'expense') as CategoryType)
                }
              />
              <CustomTextInput
                value={values.description}
                label="Description (Optional)"
                onChangeText={handleChange('description')}
                iconName="document-text-outline"
                placeholder="Brief description of this category"
                multiline
                numberOfLines={3}
              />
              <CommonButton
                fullWidth
                label={isEdit ? 'Update Category' : 'Save Category'}
                onPress={() => formSubmit()}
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
  modalBox: {margin: 0, justifyContent: 'flex-end'},
  container: {
    width: '100%',
    maxHeight: '80%',
    padding: moderateScale(20),
    backgroundColor: COLORS.background,
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
  },
  closeBtn: {alignItems: 'flex-end'},
  title: {
    fontFamily: Fonts.semiBold,
    fontSize: Fonts.headingSmall,
    color: COLORS.black,
    marginBottom: moderateScale(24),
  },
});

export default CategoryFormModal;
