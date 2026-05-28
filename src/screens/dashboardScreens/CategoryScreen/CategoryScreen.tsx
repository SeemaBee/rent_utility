import {
  View,
  Image,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useMemo, useState} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {moderateScale} from 'react-native-size-matters';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Toast from 'react-native-toast-message';

import {getStyles} from './CategoryScreen.styles';
import {GradientHeader} from '../../../assets/png';
import CommonHeader from '../../../components/common_header';
import CommonText from '../../../components/common_text';
import FAB from '../../../components/fab';
import SearchBox from '../../../components/search_box';
import CategoryFormModal from '../../../components/category_form_modal';
import COLORS from '../../../constants/colors';
import {RootState} from '../../../store';
import {
  Category,
  softDeleteCategory,
} from '../../../store/slices/accountingSlice';
import {deleteCategoryApi} from '../../../api/accounting/accountingAPI';

// ─── Filter type ──────────────────────────────────────────────────────────────

type FilterType = 'all' | 'income' | 'expense';
const FILTERS: {label: string; value: FilterType}[] = [
  {label: 'All', value: 'all'},
  {label: 'Income', value: 'income'},
  {label: 'Expense', value: 'expense'},
];

// ─── Main Screen ──────────────────────────────────────────────────────────────

const CategoryScreen = () => {
  const styles = getStyles();
  const dispatch = useDispatch();
  const navigation = useNavigation();

  const {categories, income, expenses} = useSelector(
    (s: RootState) => s.accounting,
  );

  const [filter, setFilter] = useState<FilterType>('all');
  const [search, setSearch] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editCategory, setEditCategory] = useState<Category | null>(null);
  const [showDeleted, setShowDeleted] = useState(false);

  // ── Active categories (non-deleted unless showDeleted) ────────────────────
  const visibleCategories = useMemo(() => {
    let list = categories.filter(c =>
      showDeleted ? c.isDeleted : !c.isDeleted,
    );
    if (filter !== 'all') {
      list = list.filter(c => c.type === filter);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(
        c =>
          c.name.toLowerCase().includes(q) ||
          c.description.toLowerCase().includes(q),
      );
    }
    return list;
  }, [categories, filter, search, showDeleted]);

  const activeCount = useMemo(
    () => categories.filter(c => !c.isDeleted).length,
    [categories],
  );
  const deletedCount = useMemo(
    () => categories.filter(c => c.isDeleted).length,
    [categories],
  );

  // ── Check if category is in use ───────────────────────────────────────────
  const isCategoryInUse = (catId: string) =>
    income.some(i => i.categoryId === catId) ||
    expenses.some(e => e.categoryId === catId);

  // ── Delete handler ────────────────────────────────────────────────────────
  const handleDelete = (cat: Category) => {
    if (cat.isSystem) {
      Alert.alert(
        'System Category',
        `"${cat.name}" is a system category and cannot be deleted.`,
      );
      return;
    }
    const inUse = isCategoryInUse(cat.id);
    const message = inUse
      ? `"${cat.name}" is linked to existing entries. It will be soft-deleted and hidden from new entries.`
      : `Are you sure you want to delete "${cat.name}"?`;

    Alert.alert('Delete Category', message, [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            const resp = await deleteCategoryApi(cat.id);
            dispatch(softDeleteCategory(resp.data.id));
            Toast.show({
              type: 'success',
              text1: 'Deleted',
              text2: resp.message,
            });
          } catch (err: any) {
            Toast.show({type: 'error', text1: 'Error', text2: err.message});
          }
        },
      },
    ]);
  };

  // ── Render category card ──────────────────────────────────────────────────
  const renderCard = ({item}: {item: Category}) => {
    const isIncome = item.type === 'income';
    return (
      <View style={styles.categoryCard}>
        {/* Icon */}
        <View
          style={[
            styles.categoryIconWrap,
            isIncome ? styles.incomeIconBg : styles.expenseIconBg,
          ]}>
          <Ionicons
            name={isIncome ? 'arrow-up' : 'arrow-down'}
            size={moderateScale(18)}
            color={isIncome ? COLORS.success : COLORS.error}
          />
        </View>

        {/* Info */}
        <View style={styles.categoryInfo}>
          <CommonText style={styles.categoryName}>{item.name}</CommonText>
          {!!item.description && (
            <CommonText style={styles.categoryDesc} numberOfLines={1}>
              {item.description}
            </CommonText>
          )}
          <View style={styles.badgeRow}>
            <View
              style={[
                styles.typeBadge,
                isIncome ? styles.incomeBadge : styles.expenseBadge,
              ]}>
              <CommonText
                style={[
                  styles.typeBadgeText,
                  isIncome ? styles.incomeBadgeText : styles.expenseBadgeText,
                ]}>
                {isIncome ? 'Income' : 'Expense'}
              </CommonText>
            </View>
            {item.isSystem && (
              <View style={styles.systemBadge}>
                <CommonText style={styles.systemBadgeText}>System</CommonText>
              </View>
            )}
            {item.isDeleted && (
              <View style={styles.deletedBadge}>
                <CommonText style={styles.deletedBadgeText}>Deleted</CommonText>
              </View>
            )}
          </View>
        </View>

        {/* Actions (hide for deleted) */}
        {!item.isDeleted && (
          <View style={styles.cardActions}>
            <TouchableOpacity
              style={styles.actionBtn}
              onPress={() => {
                setEditCategory(item);
                setShowModal(true);
              }}>
              <Ionicons
                name="pencil-outline"
                size={moderateScale(18)}
                color={COLORS.secondary}
              />
            </TouchableOpacity>
            {!item.isSystem && (
              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => handleDelete(item)}>
                <Ionicons
                  name="trash-outline"
                  size={moderateScale(18)}
                  color={COLORS.error}
                />
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    );
  };

  // ── Header component for FlatList ─────────────────────────────────────────
  const ListHeader = () => (
    <>
      {/* Filter tabs */}
      <View style={styles.filterRow}>
        {FILTERS.map(f => (
          <TouchableOpacity
            key={f.value}
            style={[
              styles.filterTab,
              filter === f.value && styles.activeFilterTab,
            ]}
            activeOpacity={0.8}
            onPress={() => setFilter(f.value)}>
            <CommonText
              style={[
                styles.filterLabel,
                filter === f.value && styles.activeFilterLabel,
              ]}>
              {f.label}
            </CommonText>
          </TouchableOpacity>
        ))}
      </View>

      {/* Search */}
      <View style={styles.searchWrap}>
        <SearchBox value={search} onChange={setSearch} />
      </View>

      {/* Toggle deleted */}
      {deletedCount > 0 && (
        <TouchableOpacity
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            paddingHorizontal: moderateScale(16),
            paddingBottom: moderateScale(6),
            gap: moderateScale(4),
          }}
          onPress={() => setShowDeleted(prev => !prev)}>
          <MaterialIcons
            name={showDeleted ? 'visibility-off' : 'visibility'}
            size={moderateScale(14)}
            color={COLORS.primary}
          />
          <CommonText
            style={{
              fontSize: 11,
              color: COLORS.primary,
            }}>
            {showDeleted
              ? `Hide deleted (${deletedCount})`
              : `Show deleted (${deletedCount})`}
          </CommonText>
        </TouchableOpacity>
      )}
    </>
  );

  // ── Root render ───────────────────────────────────────────────────────────
  return (
    <View style={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <CommonHeader
        showBackIcon
        onBackPress={() => navigation.goBack()}
      />

      {/* Screen title row */}
      <View style={styles.headerRow}>
        <CommonText style={styles.headerTitle}>Categories</CommonText>
        <View style={styles.countBadge}>
          <CommonText style={styles.countText}>
            {activeCount} active
          </CommonText>
        </View>
      </View>

      <FlatList
        data={visibleCategories}
        keyExtractor={item => item.id}
        renderItem={renderCard}
        ListHeaderComponent={<ListHeader />}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Ionicons
              name="pricetags-outline"
              size={moderateScale(48)}
              color={COLORS.border}
            />
            <CommonText style={styles.emptyText}>
              No categories found.{'\n'}Tap + to create one.
            </CommonText>
          </View>
        }
      />

      <FAB
        onPress={() => {
          setEditCategory(null);
          setShowModal(true);
        }}
      />

      <CategoryFormModal
        isVisible={showModal}
        editCategory={editCategory}
        onClose={() => {
          setShowModal(false);
          setEditCategory(null);
        }}
      />
    </View>
  );
};

export default CategoryScreen;
