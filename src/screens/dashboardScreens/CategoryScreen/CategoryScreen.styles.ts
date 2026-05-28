import {StyleSheet} from 'react-native';
import {moderateScale} from 'react-native-size-matters';
import COLORS from '../../../constants/colors';
import {Fonts} from '../../../constants/fonts';

export const getStyles = () =>
  StyleSheet.create({
    // ── Root ────────────────────────────────────────────────────────────────
    container: {
      flex: 1,
      backgroundColor: COLORS.background,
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

    // ── Header ───────────────────────────────────────────────────────────────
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
    countBadge: {
      backgroundColor: COLORS.secondary,
      borderRadius: moderateScale(12),
      paddingHorizontal: moderateScale(10),
      paddingVertical: moderateScale(3),
    },
    countText: {
      color: COLORS.white,
      fontSize: Fonts.miniText,
      fontFamily: Fonts.medium,
    },

    // ── Filter tabs ──────────────────────────────────────────────────────────
    filterRow: {
      flexDirection: 'row',
      marginHorizontal: moderateScale(16),
      marginTop: moderateScale(16),
      marginBottom: moderateScale(4),
      backgroundColor: COLORS.white,
      borderRadius: moderateScale(10),
      borderWidth: 1,
      borderColor: COLORS.border,
      overflow: 'hidden',
    },
    filterTab: {
      flex: 1,
      paddingVertical: moderateScale(9),
      alignItems: 'center',
    },
    activeFilterTab: {
      backgroundColor: COLORS.primary,
    },
    filterLabel: {
      fontSize: Fonts.extraSmallText,
      fontFamily: Fonts.medium,
      color: COLORS.primary,
    },
    activeFilterLabel: {
      color: COLORS.white,
    },

    // ── Search ───────────────────────────────────────────────────────────────
    searchWrap: {
      paddingHorizontal: moderateScale(16),
      marginTop: moderateScale(10),
    },

    // ── List ─────────────────────────────────────────────────────────────────
    listContent: {
      paddingHorizontal: moderateScale(16),
      paddingBottom: moderateScale(110),
      paddingTop: moderateScale(8),
    },

    // ── Category card ────────────────────────────────────────────────────────
    categoryCard: {
      backgroundColor: COLORS.white,
      borderRadius: moderateScale(12),
      padding: moderateScale(14),
      marginBottom: moderateScale(10),
      elevation: 2,
      shadowColor: COLORS.black,
      shadowOffset: {width: 0, height: 1},
      shadowOpacity: 0.07,
      shadowRadius: 4,
      flexDirection: 'row',
      alignItems: 'center',
    },
    categoryIconWrap: {
      width: moderateScale(42),
      height: moderateScale(42),
      borderRadius: moderateScale(21),
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: moderateScale(12),
    },
    incomeIconBg: {backgroundColor: '#DCFCE7'},
    expenseIconBg: {backgroundColor: '#FEE2E2'},
    categoryInfo: {flex: 1},
    categoryName: {
      fontFamily: Fonts.semiBold,
      fontSize: Fonts.smallText,
      color: COLORS.textPrimary,
    },
    categoryDesc: {
      fontSize: Fonts.miniText,
      color: COLORS.placeholderText,
      marginTop: moderateScale(2),
    },
    badgeRow: {
      flexDirection: 'row',
      gap: moderateScale(6),
      marginTop: moderateScale(4),
      flexWrap: 'wrap',
    },
    typeBadge: {
      paddingHorizontal: moderateScale(8),
      paddingVertical: moderateScale(2),
      borderRadius: moderateScale(20),
    },
    incomeBadge: {backgroundColor: '#DCFCE7'},
    expenseBadge: {backgroundColor: '#FEE2E2'},
    typeBadgeText: {
      fontSize: Fonts.miniText,
      fontFamily: Fonts.medium,
    },
    incomeBadgeText: {color: '#16A34A'},
    expenseBadgeText: {color: '#DC2626'},
    systemBadge: {
      backgroundColor: COLORS.topTabColor,
      paddingHorizontal: moderateScale(8),
      paddingVertical: moderateScale(2),
      borderRadius: moderateScale(20),
    },
    systemBadgeText: {
      fontSize: Fonts.miniText,
      color: COLORS.grey,
      fontFamily: Fonts.medium,
    },
    deletedBadge: {
      backgroundColor: '#FEF3C7',
      paddingHorizontal: moderateScale(8),
      paddingVertical: moderateScale(2),
      borderRadius: moderateScale(20),
    },
    deletedBadgeText: {
      fontSize: Fonts.miniText,
      color: '#92400E',
      fontFamily: Fonts.medium,
    },
    cardActions: {
      flexDirection: 'row',
      gap: moderateScale(6),
    },
    actionBtn: {
      padding: moderateScale(6),
    },

    // ── Empty ────────────────────────────────────────────────────────────────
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

    // ── Divider ──────────────────────────────────────────────────────────────
    sectionDivider: {
      paddingHorizontal: moderateScale(16),
      paddingVertical: moderateScale(6),
      backgroundColor: COLORS.topTabColor,
    },
    sectionDividerText: {
      fontSize: Fonts.miniText,
      color: COLORS.placeholderText,
      fontFamily: Fonts.medium,
      textTransform: 'uppercase',
      letterSpacing: 0.5,
    },
  });
