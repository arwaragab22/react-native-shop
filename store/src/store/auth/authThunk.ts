import { createAsyncThunk } from "@reduxjs/toolkit";
import {
  EmailAuthProvider,
  createUserWithEmailAndPassword,
  reauthenticateWithCredential,
  reload,
  signInWithEmailAndPassword,
  updatePassword,
  updateProfile,
  verifyBeforeUpdateEmail,
} from "firebase/auth";
import type { Loginuser, User } from "../Types";
import { auth } from "@/lib/firebase";

function authCode(error: unknown) {
  if (typeof error === "object" && error !== null && "code" in error && typeof error.code === "string") {
    return error.code;
  }
  return "unknown";
}

async function reauthenticate(currentPassword: string) {
  const user = auth.currentUser;
  if (!user?.email) {
    throw { code: "auth/no-user" };
  }
  const credential = EmailAuthProvider.credential(user.email, currentPassword);
  await reauthenticateWithCredential(user, credential);
}

export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (data: User) => {
    const response = await createUserWithEmailAndPassword(auth, data.email, data.password);
    const displayName = data.name.trim();
    await updateProfile(response.user, { displayName });
    return {
      uid: response.user.uid,
      email: response.user.email,
      displayName: response.user.displayName ?? displayName,
      photoURL: response.user.photoURL,
    };
  },
);

export const loginuser = createAsyncThunk(
  "auth/loginuser",
  async (data: Loginuser) => {
    const response = await signInWithEmailAndPassword(auth, data.email, data.password);
    return {
      uid: response.user.uid,
      email: response.user.email,
      displayName: response.user.displayName,
      photoURL: response.user.photoURL,
    };
  },
);

type ProfileUpdate = {
  name: string;
  email: string;
  currentPassword?: string;
};

type ProfileUpdateResult = {
  uid: string;
  email: string | null;
  displayName: string | null;
  emailVerificationSent: boolean;
};

export const updateUserProfile = createAsyncThunk<
  ProfileUpdateResult,
  ProfileUpdate,
  { rejectValue: string }
>(
  "auth/updateUserProfile",
  async (data, { rejectWithValue }) => {
    const user = auth.currentUser;
    if (!user) return rejectWithValue("auth/no-user");

    try {
      if (data.currentPassword) {
        await reauthenticate(data.currentPassword);
      }

      const displayName = data.name.trim();
      if (displayName !== (user.displayName ?? "")) {
        await updateProfile(user, { displayName });
        await reload(user);
      }

      const nextEmail = data.email.trim();
      let emailVerificationSent = false;
      if (nextEmail !== (user.email ?? "")) {
        await verifyBeforeUpdateEmail(user, nextEmail);
        emailVerificationSent = true;
      }

      return {
        uid: user.uid,
        email: user.email,
        displayName: user.displayName || displayName,
        emailVerificationSent,
      };
    } catch (error) {
      return rejectWithValue(authCode(error));
    }
  },
);

type PasswordUpdate = {
  password: string;
  currentPassword?: string;
};

export const updateUserPassword = createAsyncThunk<
  void,
  PasswordUpdate,
  { rejectValue: string }
>(
  "auth/updateUserPassword",
  async (data, { rejectWithValue }) => {
    const user = auth.currentUser;
    if (!user) return rejectWithValue("auth/no-user");

    try {
      if (data.currentPassword) {
        await reauthenticate(data.currentPassword);
      }
      await updatePassword(user, data.password);
    } catch (error) {
      return rejectWithValue(authCode(error));
    }
  },
);
