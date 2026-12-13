export interface PayoutProviderOption {
  value: string;
  label: string;
  icon: string;
}

type PayoutType = "bank_account" | "e_wallet";

export const PAYOUT_PROVIDERS: Record<PayoutType, PayoutProviderOption[]> = {
  bank_account: [
    {
      value: "bca",
      label: "Bank Central Asia",
      icon: "/img/payout/bca.svg",
    },
    {
      value: "mandiri",
      label: "Bank Mandiri",
      icon: "/img/payout/mandiri.svg",
    },
    {
      value: "bri",
      label: "Bank Rakyat Indonesia",
      icon: "/img/payout/bri.svg",
    },
    {
      value: "bni",
      label: "Bank Negara Indonesia",
      icon: "/img/payout/bni.svg",
    },
    {
      value: "cimb",
      label: "CIMB Niaga",
      icon: "/img/payout/cimb.svg",
    },
    {
      value: "permata",
      label: "Bank Permata",
      icon: "/img/payout/permata.svg",
    },
    {
      value: "bsi",
      label: "Bank Syariah Indonesia",
      icon: "/img/payout/bsi.svg",
    },
    {
      value: "jago",
      label: "Bank Jago",
      icon: "/img/payout/jago.svg",
    },
    {
      value: "seabank",
      label: "SeaBank Indonesia",
      icon: "/img/payout/seabank.svg",
    },
  ],
  e_wallet: [
    { value: "gopay", label: "GoPay", icon: "/img/payout/gopay.svg" },
    { value: "ovo", label: "OVO", icon: "/img/payout/ovo.svg" },
    { value: "dana", label: "DANA", icon: "/img/payout/dana.svg" },
    {
      value: "shopeepay",
      label: "ShopeePay",
      icon: "/img/payout/shopeepay.svg",
    },
    {
      value: "linkaja",
      label: "LinkAja",
      icon: "/img/payout/linkaja.svg",
    },
  ],
};

export const formatPayoutType = (type: string) => {
  switch (type) {
    case "bank_account":
      return "Bank Account";
    case "e_wallet":
      return "E-Wallet";
    default:
      return type;
  }
};
