import {
  View,
  Image,
  FlatList,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, {useMemo, useState} from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {useNavigation} from '@react-navigation/native';
import {NativeStackNavigationProp} from '@react-navigation/native-stack';
import {moderateScale} from 'react-native-size-matters';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import Toast from 'react-native-toast-message';
import {format} from 'date-fns';

import {getStyles} from './AccountingScreen.styles';
import {GradientHeader} from '../../../assets/png';
import CommonHeader from '../../../components/common_header';
import CommonText from '../../../components/common_text';
import FAB from '../../../components/fab';
import SearchBox from '../../../components/search_box';
import IncomeFormModal from '../../../components/income_form_modal';
import ExpenseFormModal from '../../../components/expense_form_modal';
import COLORS from '../../../constants/colors';
import {RootState} from '../../../store';
import {
  IncomeEntry,
  ExpenseEntry,
  deleteIncome,
  deleteExpense,
} from '../../../store/slices/accountingSlice';
import {deleteIncomeApi, deleteExpenseApi} from '../../../api/accounting/accountingAPI';
import {AllNavParamList} from '../../../navigation/AllNavParamList';

type Nav = NativeStackNavigationProp<AllNavParamList>;

// ─── Tab Switcher ─────────────────────────────────────────────────────────────

const TABS = ['Overview', 'Income', 'Expenses'] as const;
type TabName = (typeof TABS)[number];

const TabSwitcher = ({
  active,
  onChange,
  styles,
}: {
  active: TabName;
  onChange: (t: TabName) => void;
  styles: ReturnType<typeof getStyles>;
}) => (
  <View style={styles.tabBar}>
    {TABS.map(tab => (
      <TouchableOpacity
        key={tab}
        style={[styles.tabItem, active === tab && styles.activeTabItem]}
        activeOpacity={0.8}
        onPress={() => onChange(tab)}>
        <CommonText
          style={[styles.tabLabel, active === tab && styles.activeTabLabel]}>
          {tab}
        </CommonText>
      </TouchableOpacity>
    ))}
  </View>
);

// ─── Formatting helpers ───────────────────────────────────────────────────────

const formatCurrency = (val: number) =>
  `$${val.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;

const formatDate = (d: string) => {
  try {
    return format(new Date(d), 'MMM dd, yyyy');
  } catch {
    return d;
  }
};

// ─── Main Screen ──────────────────────────────────────────────────────────────

const AccountingScreen = () => {
  const styles = getStyles();
  const dispatch = useDispatch();
  const navigation = useNavigation<Nav>();

  const {categories, income, expenses} = useSelector(
    (s: RootState) => s.accounting,
  );

  const [activeTab, setActiveTab] = useState<TabName>('Overview');
  const [incomeSearch, setIncomeSearch] = useState('');
  const [expenseSearch, setExpenseSearch] = useState('');
  const [showIncomeModal, setShowIncomeModal] = useState(false);
  const [showExpenseModal, setShowExpenseModal] = useState(false);
  const [editIncomeEntry, setEditIncomeEntry] = useState<IncomeEntry | null>(
    null,
  );
  const [editExpenseEntry, setEditExpenseEntry] =
    useState<ExpenseEntry | null>(null);

  // ── Computed stats ────────────────────────────────────────────────────────
  const totalIncome = useMemo(
    () => income.reduce((s, e) => s + e.amount, 0),
    [income],
  );
  const totalExpenses = useMemo(
    () => expenses.reduce((s, e) => s + e.amount, 0),
    [expenses],
  );
  const netPL = totalIncome - totalExpenses;

  // ── Category breakdown (top 5 expense categories) ────────────────────────
  const categoryBreakdown = useMemo(() => {
    const map = new Map<string, number>();
    expenses.forEach(e => {
      map.set(e.categoryId, (map.get(e.categoryId) ?? 0) + e.amount);
    });
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([catId, total]) => ({
        name: categories.find(c => c.id === catId)?.name ?? catId,
        total,
        pct: totalExpenses > 0 ? Math.round((total / totalExpenses) * 100) : 0,
      }));
  }, [expenses, categories, totalExpenses]);

  // ── Recent transactions (last 8, combined) ────────────────────────────────
  const recentTransactions = useMemo(() => {
    const inc = income.map(e => ({...e, kind: 'income' as const}));
    const exp = expenses.map(e => ({...e, kind: 'expense' as const, source: ''}));
    return [...inc, ...exp]
      .sort((a, b) => (a.date < b.date ? 1 : -1))
      .slice(0, 8);
  }, [income, expenses]);

  // ── Filtered lists ────────────────────────────────────────────────────────
  const filteredIncome = useMemo(() => {
    const q = incomeSearch.toLowerCase();
    if (!q) return income;
    return income.filter(
      e =>
        e.source.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        (categories.find(c => c.id === e.categoryId)?.name ?? '')
          .toLowerCase()
          .includes(q),
    );
  }, [income, incomeSearch, categories]);

  const filteredExpenses = useMemo(() => {
    const q = expenseSearch.toLowerCase();
    if (!q) return expenses;
    return expenses.filter(
      e =>
        e.description.toLowerCase().includes(q) ||
        (categories.find(c => c.id === e.categoryId)?.name ?? '')
          .toLowerCase()
          .includes(q),
    );
  }, [expenses, expenseSearch, categories]);

  // ── Delete handlers ───────────────────────────────────────────────────────
  const handleDeleteIncome = (id: string) => {
    Alert.alert('Delete Income', 'Are you sure you want to delete this entry?', [
      {text: 'Cancel', style: 'cancel'},
      {
        text: 'Delete',
        style: 'destructive',
        onPress: async () => {
          try {
            const resp = await deleteIncomeApi(id);
            dispatch(deleteIncome(resp.data.id));
            Toast.show({type: 'success', text1: 'Deleted', text2: resp.message});
          } catch (err: any) {
            Toast.show({type: 'error', text1: 'Error', text2: err.message});
          }
        },
      },
    ]);
  };

  const handleDeleteExpense = (id: string) => {
    Alert.alert(
      'Delete Expense',
      'Are you sure you want to delete this entry?',
      [
        {text: 'Cancel', style: 'cancel'},
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            try {
              const resp = await deleteExpenseApi(id);
              dispatch(deleteExpense(resp.data.id));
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
      ],
    );
  };

  // ── Render helpers ────────────────────────────────────────────────────────
  const getCategoryName = (id: string) =>
    categories.find(c => c.id === id)?.name ?? 'Unknown';

  const renderIncomeCard = ({item}: {item: IncomeEntry}) => (
    <View style={[styles.entryCard, styles.incomeCard]}>
      <View style={styles.entryCardTop}>
        <View>
          <CommonText style={[styles.entryAmount, styles.incomeColor]}>
            +{formatCurrency(item.amount)}
          </CommonText>
          <View style={styles.entryCategoryBadge}>
            <CommonText style={styles.entryCategoryText}>
              {getCategoryName(item.categoryId)}
            </CommonText>
          </View>
        </View>
        <View style={styles.entryCardActions}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => {
              setEditIncomeEntry(item);
              setShowIncomeModal(true);
            }}>
            <Ionicons
              name="pencil-outline"
              size={moderateScale(18)}
              color={COLORS.secondary}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => handleDeleteIncome(item.id)}>
            <Ionicons
              name="trash-outline"
              size={moderateScale(18)}
              color={COLORS.error}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.entryMeta}>
        <Ionicons
          name="business-outline"
          size={moderateScale(12)}
          color={COLORS.placeholderText}
        />
        <CommonText style={styles.entryMetaText}>{item.source}</CommonText>
        <CommonText style={styles.entryMetaText}>·</CommonText>
        <Ionicons
          name="calendar-outline"
          size={moderateScale(12)}
          color={COLORS.placeholderText}
        />
        <CommonText style={styles.entryMetaText}>
          {formatDate(item.date)}
        </CommonText>
      </View>
      {!!item.description && (
        <CommonText style={styles.entryDesc}>{item.description}</CommonText>
      )}
    </View>
  );

  const renderExpenseCard = ({item}: {item: ExpenseEntry}) => (
    <View style={[styles.entryCard, styles.expenseCard]}>
      <View style={styles.entryCardTop}>
        <View>
          <CommonText style={[styles.entryAmount, styles.expenseColor]}>
            -{formatCurrency(item.amount)}
          </CommonText>
          <View style={styles.entryCategoryBadge}>
            <CommonText style={styles.entryCategoryText}>
              {getCategoryName(item.categoryId)}
            </CommonText>
          </View>
        </View>
        <View style={styles.entryCardActions}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => {
              setEditExpenseEntry(item);
              setShowExpenseModal(true);
            }}>
            <Ionicons
              name="pencil-outline"
              size={moderateScale(18)}
              color={COLORS.secondary}
            />
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => handleDeleteExpense(item.id)}>
            <Ionicons
              name="trash-outline"
              size={moderateScale(18)}
              color={COLORS.error}
            />
          </TouchableOpacity>
        </View>
      </View>
      <View style={styles.entryMeta}>
        <Ionicons
          name="calendar-outline"
          size={moderateScale(12)}
          color={COLORS.placeholderText}
        />
        <CommonText style={styles.entryMetaText}>
          {formatDate(item.date)}
        </CommonText>
      </View>
      {!!item.description && (
        <CommonText style={styles.entryDesc}>{item.description}</CommonText>
      )}
    </View>
  );

  // ── Overview tab ──────────────────────────────────────────────────────────
  const renderOverview = () => (
    <ScrollView
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}>
      {/* Net P&L */}
      <View style={styles.netCard}>
        <CommonText style={styles.netLabel}>Net Profit / Loss</CommonText>
        <CommonText
          style={[
            styles.netAmount,
            netPL >= 0 ? styles.profitText : styles.lossText,
          ]}>
          {netPL >= 0 ? '+' : ''}
          {formatCurrency(netPL)}
        </CommonText>
        <View style={styles.netSubRow}>
          <Ionicons
            name={netPL >= 0 ? 'trending-up' : 'trending-down'}
            size={moderateScale(14)}
            color={netPL >= 0 ? '#4ADE80' : '#F87171'}
          />
          <CommonText style={styles.netSubText}>
            {netPL >= 0 ? 'Profitable' : 'Running at a loss'} this period
          </CommonText>
        </View>
      </View>

      {/* Total Income & Expenses */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Ionicons
            name="arrow-up-circle-outline"
            size={moderateScale(20)}
            color={COLORS.success}
            style={styles.statIcon}
          />
          <CommonText style={styles.statLabel}>Total Income</CommonText>
          <CommonText style={[styles.statAmount, styles.incomeColor]}>
            {formatCurrency(totalIncome)}
          </CommonText>
        </View>
        <View style={styles.statCard}>
          <Ionicons
            name="arrow-down-circle-outline"
            size={moderateScale(20)}
            color={COLORS.error}
            style={styles.statIcon}
          />
          <CommonText style={styles.statLabel}>Total Expenses</CommonText>
          <CommonText style={[styles.statAmount, styles.expenseColor]}>
            {formatCurrency(totalExpenses)}
          </CommonText>
        </View>
      </View>

      {/* Transaction count row */}
      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Ionicons
            name="receipt-outline"
            size={moderateScale(20)}
            color={COLORS.secondary}
            style={styles.statIcon}
          />
          <CommonText style={styles.statLabel}>Income Entries</CommonText>
          <CommonText style={styles.statAmount}>{income.length}</CommonText>
        </View>
        <View style={styles.statCard}>
          <Ionicons
            name="wallet-outline"
            size={moderateScale(20)}
            color={COLORS.secondary}
            style={styles.statIcon}
          />
          <CommonText style={styles.statLabel}>Expense Entries</CommonText>
          <CommonText style={styles.statAmount}>{expenses.length}</CommonText>
        </View>
      </View>

      {/* Category Breakdown */}
      {categoryBreakdown.length > 0 && (
        <View style={styles.insightCard}>
          <View style={styles.sectionHeader}>
            <CommonText style={styles.sectionTitle}>
              Top Expense Categories
            </CommonText>
          </View>
          {categoryBreakdown.map((item, idx) => (
            <View key={idx} style={styles.categoryRow}>
              <View style={styles.categoryRowLeft}>
                <View style={styles.categoryDot} />
                <CommonText style={styles.categoryName}>{item.name}</CommonText>
              </View>
              <CommonText style={styles.categoryAmount}>
                {formatCurrency(item.total)}
              </CommonText>
              <CommonText
                style={[
                  styles.categoryAmount,
                  {
                    color: COLORS.placeholderText,
                    marginLeft: moderateScale(8),
                    minWidth: moderateScale(36),
                    textAlign: 'right',
                  },
                ]}>
                {item.pct}%
              </CommonText>
            </View>
          ))}
        </View>
      )}

      {/* Recent Transactions */}
      <View style={styles.insightCard}>
        <View style={styles.sectionHeader}>
          <CommonText style={styles.sectionTitle}>
            Recent Transactions
          </CommonText>
        </View>
        {recentTransactions.length === 0 ? (
          <CommonText style={{color: COLORS.placeholderText, fontSize: 12}}>
            No transactions yet
          </CommonText>
        ) : (
          recentTransactions.map((item, idx) => (
            <View key={idx} style={styles.txRow}>
              <View style={styles.txLeft}>
                <View
                  style={[
                    styles.txIcon,
                    item.kind === 'income'
                      ? styles.txIncomeIcon
                      : styles.txExpenseIcon,
                  ]}>
                  <Ionicons
                    name={
                      item.kind === 'income'
                        ? 'arrow-up'
                        : 'arrow-down'
                    }
                    size={moderateScale(16)}
                    color={
                      item.kind === 'income' ? COLORS.success : COLORS.error
                    }
                  />
                </View>
                <View style={{flex: 1}}>
                  <CommonText style={styles.txTitle} numberOfLines={1}>
                    {item.kind === 'income'
                      ? (item as any).source
                      : getCategoryName(item.categoryId)}
                  </CommonText>
                  <CommonText style={styles.txSub} numberOfLines={1}>
                    {formatDate(item.date)}
                    {item.description ? ` · ${item.description}` : ''}
                  </CommonText>
                </View>
              </View>
              <CommonText
                style={[
                  styles.txAmount,
                  item.kind === 'income'
                    ? styles.incomeColor
                    : styles.expenseColor,
                ]}>
                {item.kind === 'income' ? '+' : '-'}
                {formatCurrency(item.amount)}
              </CommonText>
            </View>
          ))
        )}
      </View>
    </ScrollView>
  );

  // ── Income tab ────────────────────────────────────────────────────────────
  const renderIncome = () => (
    <>
      <View style={styles.searchWrap}>
        <SearchBox value={incomeSearch} onChange={setIncomeSearch} />
      </View>
      <FlatList
        data={filteredIncome}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={renderIncomeCard}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Ionicons
              name="cash-outline"
              size={moderateScale(48)}
              color={COLORS.border}
            />
            <CommonText style={styles.emptyText}>
              No income entries yet.{'\n'}Tap + to add your first income.
            </CommonText>
          </View>
        }
      />
      <FAB
        onPress={() => {
          setEditIncomeEntry(null);
          setShowIncomeModal(true);
        }}
      />
    </>
  );

  // ── Expenses tab ──────────────────────────────────────────────────────────
  const renderExpenses = () => (
    <>
      <View style={styles.searchWrap}>
        <SearchBox value={expenseSearch} onChange={setExpenseSearch} />
      </View>
      <FlatList
        data={filteredExpenses}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={renderExpenseCard}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Ionicons
              name="wallet-outline"
              size={moderateScale(48)}
              color={COLORS.border}
            />
            <CommonText style={styles.emptyText}>
              No expense entries yet.{'\n'}Tap + to add your first expense.
            </CommonText>
          </View>
        }
      />
      <FAB
        onPress={() => {
          setEditExpenseEntry(null);
          setShowExpenseModal(true);
        }}
      />
    </>
  );

  // ── Root render ───────────────────────────────────────────────────────────
  return (
    <View style={styles.container}>
      <Image source={GradientHeader} style={styles.gradientHeader} />
      <CommonHeader />

      {/* Screen header row */}
      <View style={styles.headerRow}>
        <CommonText style={styles.headerTitle}>Accounting</CommonText>
        <TouchableOpacity
          style={styles.categoryBtn}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('CategoryScreen')}>
          <MaterialIcons
            name="category"
            size={moderateScale(14)}
            color={COLORS.white}
          />
          <CommonText style={styles.categoryBtnText}>Categories</CommonText>
        </TouchableOpacity>
      </View>

      {/* Tab switcher */}
      <TabSwitcher
        active={activeTab}
        onChange={setActiveTab}
        styles={styles}
      />

      {/* Content */}
      {activeTab === 'Overview' && renderOverview()}
      {activeTab === 'Income' && renderIncome()}
      {activeTab === 'Expenses' && renderExpenses()}

      {/* Modals */}
      <IncomeFormModal
        isVisible={showIncomeModal}
        editEntry={editIncomeEntry}
        onClose={() => {
          setShowIncomeModal(false);
          setEditIncomeEntry(null);
        }}
      />
      <ExpenseFormModal
        isVisible={showExpenseModal}
        editEntry={editExpenseEntry}
        onClose={() => {
          setShowExpenseModal(false);
          setEditExpenseEntry(null);
        }}
      />
    </View>
  );
};

export default AccountingScreen;
