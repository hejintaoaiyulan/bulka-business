import { onShow } from "@dcloudio/uni-app";
import { $t } from "@/i18n-helper";

export const useNavigationTitle = (title) => {
  onShow(() => {
    const key = typeof title === "function" ? title() : title;
    uni.setNavigationBarTitle({ title: $t(key) });
  });
};
