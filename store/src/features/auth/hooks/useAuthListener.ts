import { auth } from "@/lib/firebase";
import { setuser } from "@/store/auth/authSlice";
import { useAppDispatch } from "@/store/store";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";

export function useAuthListener() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        dispatch(setuser(null));
        return;
      }

      dispatch(setuser({
        uid: user.uid,
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL,
      }));
    });

    return unsubscribe;
  }, [dispatch]);
}
