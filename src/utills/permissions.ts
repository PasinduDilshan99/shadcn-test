export const permissions = {
  menu: {
    PAGE_ACC_DEPOSIT: 'trxn_acc_deposit',
    PAGE_ACC_WITHDRAW: 'trxn_acc_withdraw',
    PAGE_BANK_DEPOSIT: 'trxn_bank_deposit',
    PAGE_PAY_UTILITIES: 'trxn_pay_utilities',
    PAGE_BULK_TRANSFER: 'trxn_bulk_transfer',
    PAGE_MY_PROFILE: 'my_profile',
    PAGE_REPORT_MENU: 'trxn_report_menu',
    PAGE_AC_TRNSFR_RET_TO_RET: 'trxn_ac_trnsfr_ret_to_ret',
    PAGE_AC_TRNSFR_RET_TO_RET_APPROVE: 'trxn_ac_trnsfr_ret_to_ret_approve',
    PAGE_BULK_DISBURSEMENT_NEW: 'trxn_bulk_disbursement',
    PAGE_GOODS_PURCHASE: 'trxn_goods_purchase',
    PAGE_RECYCLED_FUND_CLAIMED: 'trxn_recycled_fund_claimed',
    PAGE_BULK_PAY_UTILITIES: 'trxn_bulk_pay_utilities',
    PAGE_RPT_TRXN_LEDGER_RES: 'rpt_trxn_ledger_res',
    PAGE_RPT_RETAILER_TXN: 'trxn_rpt_trxn_details',
    PAGE_RES_MOB_PAY: 'trxn_res_mob_pay',
    PAGE_RES_RES_TOPUP: 'trxn_res_res_topup'
  },
  access: {
    MMBANK_ENABLE_BRANCH_ACCESS: 'mmbank_enable_branch_access',
    MMBANK_ENABLE_USERID_ACCESS: 'mmbank_enable_users_access',
    DISABLE_ROLE_VIEW_ACCESS: 'mmbank_disable_role_view_access',
    TRANSFER_FUND_TO_DC_ACCOUNT: 'txrn_fund_transfer_to_dc_access'
  },
  portal: {
    PAGE_WALLET_TRXN_HOME: 'trxn_wallet_trxn_home',
    PAGE_WALLET_RPT_HOME: 'per_report_web',
    PAGE_MANAGE_USER: 'per_user_management_web'
  }
} as const;