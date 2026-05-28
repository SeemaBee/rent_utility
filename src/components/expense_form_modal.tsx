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
import CommonDatePicker from './common_date_picker';
import DropdownComponent, {DropdownItem} from './common_drop_down';
import {Formik} from 'formik';
import * as Yup from 'yup';
import Loader from './loader';
import Toast from 'react-native-toast-message';
import {useDispatch, useSelector} from 'react-redux';
import {RootState} from '../store';
import {
  ExpenseEntry,
  addExpense,
  updateExpense,
} from '../store/slices/accountingSlice';
import {
  createExpenseApi,
  updateExpenseApi,
} from '../api/accounting/accountingAPI';
import {format} from 'date-fns';

type Props = {
  isVisible: boolean;
  onClose: () => void;
  editEntry?: ExpenseEntry | null;
};

const ExpenseFormModal = ({isVisible, onClose, editEntry}: Props) => {
  const dispatch = useDispatch();
  const expenseCategories = useSelector((state: RootState) =>
    state.accounting.categories.filter(
      c => c.type === 'expense' && !c.isDeleted,
    ),
  );

  const [showLoader, setShowLoader] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date>(
    editEntry ? new Date(editEntry.date) : new Date(),
  );
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(
    editEntry?.categoryId ?? '',
  );

  const isEdit = !!editEntry;

  const categoryOptions: DropdownItem[] = expenseCategories.map(c => ({
    label: c.id,
    value: c.name,
  }));

  const validationSchema = Yup.object().shape({
    amount: Yup.number()
      .typeError('Amount must be a number')
      .positive('Amount must be positive')
      .required('Amount is required'),
    description: Yup.string(),
  });

  const handleSubmit = async (values: any, actions: any) => {
    if (!selectedCategoryId) {
      Toast.show({
        type: 'error',
        text1: 'Missing Field',
        text2: 'Please select a category',
      });
      return;
    }
    Keyboard.dismiss();
    setShowLoader(true);
    try {
      const entryData = {
        date: format(selectedDate, 'yyyy-MM-dd'),
        amount: parseFloat(values.amount),
        categoryId: selectedCategoryId,
        description: values.description.trim(),
      };
      if (isEdit && editEntry) {
        const resp = await updateExpenseApi({...entryData, id: editEntry.id});
        dispatch(updateExpense(resp.data));
        Toast.show({type: 'success', text1: 'Updated', text2: resp.message});
      } else {
        const resp = await createExpenseApi(entryData);
        dispatch(addExpense(resp.data));
        Toast.show({type: 'success', text1: 'Added', text2: resp.message});
      }
      actions.resetForm();
      setSelectedCategoryId('');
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
          {isEdit ? 'Edit Expense' : 'Add Expense'}
        </CommonText>
        <Formik
          initialValues={{
            amount: editEntry ? String(editEntry.amount) : '',
            description: editEntry?.description ?? '',
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize>
          {({handleChange, handleSubmit: formSubmit, values, errors, touched}) => (
            <ScrollView showsVerticalScrollIndicator={false}>
              <CustomTextInput
                value={values.amount}
                label="Amount"
                onChangeText={handleChange('amount')}
                iconName="cash-outline"
                placeholder="0.00"
                keyboardType="decimal-pad"
                error={
                  touched.amount && errors.amount
                    ? String(errors.amount)
                    : undefined
                }
              />
              <CommonDatePicker
                label="Date"
                initialValue={selectedDate}
                onSelect={date => setSelectedDate(date)}
              />
              <DropdownComponent
                label="Category"
                data={categoryOptions}
                initialValue={
                  categoryOptions.find(
                    c => c.label === (editEntry?.categoryId ?? ''),
                  ) ?? null
                }
                placeHolderText="Select expense category"
                leadingIcon="pricetag-outline"
                onSelect={val => setSelectedCategoryId(val ?? '')}
              />
              <CustomTextInput
                value={values.description}
                label="Description (Optional)"
                onChangeText={handleChange('description')}
                iconName="create-outline"
                placeholder="What was this expense for?"
                multiline
                numberOfLines={3}
              />
              <CommonButton
                fullWidth
                label={isEdit ? 'Update Expense' : 'Add Expense'}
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
    maxHeight: '88%',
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

export default ExpenseFormModal;
