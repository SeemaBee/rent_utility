import {StyleSheet} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import {useBottomTabBarHeight} from '@react-navigation/bottom-tabs';
import COLORS from '../../../constants/colors';
import {Fonts} from '../../../constants/fonts';

export const getStyles = () => {
  const bottomTabBarHeight = useBottomTabBarHeight();

  return StyleSheet.create({
    // ── Root ────────────────────────────────────────────────────────────────
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
      paddingBottom: bottomTabBarHeight,
    },
    gradientHeader: {
      width: '100%',
      height: moderateScale(100),
      position: 'absolute',
      resizeMode: 'stretch',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 0,
    },
    headerRow: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: moderateScale(20),
      paddingTop: moderateScale(10),
    },
    headerTitle: {
      fontFamily: Fonts.semiBold,
      fontSize: Fonts.largeText,
      color: COLORS.secondary,
    },
    categoryBtn: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: COLORS.secondary,
      paddingHorizontal: moderateScale(10),
      paddingVertical: moderateScale(6),
      borderRadius: moderateScale(20),
      gap: moderateScale(4),
    },
    categoryBtnText: {
      color: COLORS.white,
      fontSize: Fonts.miniText,
      fontFamily: Fonts.medium,
    },

    // ── 3-Tab Switcher ───────────────────────────────────────────────────────
    tabBar: {
      flexDirection: 'row',
      marginHorizontal: moderateScale(20),
      marginTop: moderateScale(16),
      marginBottom: moderateScale(12),
      backgroundColor: COLORS.white,
      borderRadius: moderateScale(12),
      borderWidth: 1,
      borderColor: COLORS.border,
      overflow: 'hidden',
    },
    tabItem: {
      flex: 1,
      paddingVertical: moderateScale(10),
      alignItems: 'center',
      justifyContent: 'center',
    },
    activeTabItem: {
      backgroundColor: COLORS.secondary,
    },
    tabLabel: {
      fontSize: Fonts.extraSmallText,
      fontFamily: Fonts.medium,
      color: COLORS.secondary,
    },
    activeTabLabel: {
      color: COLORS.white,
    },

    // ── Scroll / List ────────────────────────────────────────────────────────
    scrollContent: {
      paddingHorizontal: moderateScale(16),
      paddingBottom: moderateScale(20),
    },
    listContent: {
      paddingHorizontal: moderateScale(16),
      paddingBottom: moderateScale(100),
    },

    // ── Summary Cards ────────────────────────────────────────────────────────
    netCard: {
      borderRadius: moderateScale(16),
      padding: moderateScale(20),
      marginBottom: moderateScale(12),
      backgroundColor: COLORS.secondary,
      elevation: 4,
      shadowColor: COLORS.black,
      shadowOffset: {width: 0, height: 2},
      shadowOpacity: 0.15,
      shadowRadius: 6,
    },
    netLabel: {
      color: COLORS.secondaryLight,
      fontSize: Fonts.smallText,
      fontFamily: Fonts.medium,
      marginBottom: moderateScale(4),
    },
    netAmount: {
      color: COLORS.white,
      fontSize: Fonts.titleMedium,
      fontFamily: Fonts.bold,
    },
    profitText: {color: '#4ADE80'},
    lossText: {color: '#F87171'},
    netSubRow: {
      flexDirection: 'row',
      alignItems: 'center',
      marginTop: moderateScale(6),
      gap: moderateScale(4),
    },
    netSubText: {
      color: COLORS.secondaryLight,
      fontSize: Fonts.miniText,
    },

    statsRow: {
      flexDirection: 'row',
      gap: moderateScale(10),
      marginBottom: moderateScale(12),
    },
    statCard: {
      flex: 1,
      borderRadius: moderateScale(12),
      padding: moderateScale(14),
      backgroundColor: COLORS.white,
      elevation: 2,
      shadowColor: COLORS.black,
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.08,
      shadowRadius: 4,
    },
    statLabel: {
      fontSize: Fonts.miniText,
      color: COLORS.placeholderText,
      fontFamily: Fonts.medium,
      marginBottom: moderateScale(4),
    },
    statAmount: {
      fontSize: Fonts.text,
      fontFamily: Fonts.bold,
    },
    incomeColor: {color: COLORS.success},
    expenseColor: {color: COLORS.error},
    statIcon: {marginBottom: moderateScale(6)},

    // ── Section headers ──────────────────────────────────────────────────────
    sectionHeader: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: moderateScale(10),
      marginTop: moderateScale(8),
    },
    sectionTitle: {
      fontFamily: Fonts.semiBold,
      fontSize: Fonts.smallText,
      color: COLORS.secondary,
    },
    seeAllText: {
      fontSize: Fonts.miniText,
      color: COLORS.primary,
      fontFamily: Fonts.medium,
    },

    // ── Category breakdown ───────────────────────────────────────────────────
    categoryRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: moderateScale(8),
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: COLORS.border,
    },
    categoryRowLeft: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: moderateScale(8),
      flex: 1,
    },
    categoryDot: {
      width: moderateScale(8),
      height: moderateScale(8),
      borderRadius: moderateScale(4),
      backgroundColor: COLORS.primary,
    },
    categoryName: {
      fontSize: Fonts.extraSmallText,
      color: COLORS.grey,
      flex: 1,
    },
    categoryAmount: {
      fontSize: Fonts.extraSmallText,
      fontFamily: Fonts.semiBold,
      color: COLORS.error,
    },

    // ── Transaction row ──────────────────────────────────────────────────────
    txRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: moderateScale(10),
      borderBottomWidth: StyleSheet.hairlineWidth,
      borderBottomColor: COLORS.border,
    },
    txLeft: {flexDirection: 'row', alignItems: 'center', gap: moderateScale(10), flex: 1},
    txIcon: {
      width: moderateScale(36),
      height: moderateScale(36),
      borderRadius: moderateScale(18),
      justifyContent: 'center',
      alignItems: 'center',
    },
    txIncomeIcon: {backgroundColor: '#DCFCE7'},
    txExpenseIcon: {backgroundColor: '#FEE2E2'},
    txTitle: {
      fontSize: Fonts.extraSmallText,
      fontFamily: Fonts.medium,
      color: COLORS.textPrimary,
    },
    txSub: {
      fontSize: Fonts.miniText,
      color: COLORS.placeholderText,
      marginTop: moderateScale(2),
    },
    txAmount: {
      fontSize: Fonts.smallText,
      fontFamily: Fonts.semiBold,
    },

    // ── Entry list card ──────────────────────────────────────────────────────
    entryCard: {
      backgroundColor: COLORS.white,
      borderRadius: moderateScale(12),
      padding: moderateScale(14),
      marginBottom: moderateScale(10),
      elevation: 2,
      shadowColor: COLORS.black,
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.07,
      shadowRadius: 4,
      borderLeftWidth: moderateScale(4),
    },
    incomeCard: {borderLeftColor: COLORS.success},
    expenseCard: {borderLeftColor: COLORS.error},
    entryCardTop: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
    },
    entryAmount: {
      fontSize: Fonts.largeText,
      fontFamily: Fonts.bold,
    },
    entryCardActions: {
      flexDirection: 'row',
      gap: moderateScale(8),
    },
    actionBtn: {
      padding: moderateScale(4),
    },
    entryCategoryBadge: {
      alignSelf: 'flex-start',
      backgroundColor: COLORS.background,
      paddingHorizontal: moderateScale(8),
      paddingVertical: moderateScale(3),
      borderRadius: moderateScale(20),
      marginTop: moderateScale(6),
    },
    entryCategoryText: {
      fontSize: Fonts.miniText,
      color: COLORS.secondary,
      fontFamily: Fonts.medium,
    },
    entryMeta: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: moderateScale(4),
      marginTop: moderateScale(6),
    },
    entryMetaText: {
      fontSize: Fonts.miniText,
      color: COLORS.placeholderText,
    },
    entryDesc: {
      fontSize: Fonts.miniText,
      color: COLORS.grey,
      marginTop: moderateScale(4),
    },

    // ── Search ───────────────────────────────────────────────────────────────
    searchWrap: {
      paddingHorizontal: moderateScale(16),
      marginBottom: moderateScale(4),
    },

    // ── Empty state ──────────────────────────────────────────────────────────
    emptyWrap: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingTop: moderateScale(60),
    },
    emptyText: {
      color: COLORS.placeholderText,
      fontSize: Fonts.smallText,
      marginTop: moderateScale(12),
      textAlign: 'center',
    },

    // ── Insight card ─────────────────────────────────────────────────────────
    insightCard: {
      backgroundColor: COLORS.white,
      borderRadius: moderateScale(12),
      padding: moderateScale(14),
      marginBottom: moderateScale(12),
      elevation: 2,
      shadowColor: COLORS.black,
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.07,
      shadowRadius: 4,
    },
  });
};
