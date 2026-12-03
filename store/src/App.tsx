import "./App.css";

import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { useAppDispatch } from "./store/store";
import { fetchCateogies } from "./store/cateogry/cateogrythunk";
import { useAuthListener } from "./features/auth/hooks/useAuthListener";
import { useSyncCart } from "./features/cart/hook/useSyncCart";

function App() {
    useAuthListener();
    useSyncCart();

  const { i18n } = useTranslation();
  useEffect(() => {
    const isArabic = i18n.language.startsWith("ar");
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
    document.documentElement.lang = isArabic ? "ar" : "en";
  }, [i18n.language]);
  const dispatch = useAppDispatch();

useEffect(() => {
  dispatch(fetchCateogies());
}, [dispatch]);
  return null;
}

export default App;
