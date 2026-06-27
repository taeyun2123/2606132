import { auth } from './firebase.js';
import { 
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword, 
  signOut,
  onAuthStateChanged
} from "firebase/auth";

// 학생: 구글 로그인
export const signInStudentWithGoogle = async () => {
  try {
    const provider = new GoogleAuthProvider();
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error) {
    console.error("구글 로그인 에러:", error);
    throw error;
  }
};

// 교사: 로그인 기능 (이메일 + 비밀번호)
export const signInTeacher = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    console.error("교사 로그인 에러:", error);
    throw error;
  }
};

// 로그아웃 기능
export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("로그아웃 에러:", error);
    throw error;
  }
};

// 인증 상태 감지 (로그인 여부 확인)
export const monitorAuthState = (callback) => {
  onAuthStateChanged(auth, callback);
};
