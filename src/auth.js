import { auth } from './firebase.js';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  onAuthStateChanged
} from "firebase/auth";

// 학생: 회원가입 기능 (이메일 + 비밀번호)
export const signUpStudent = async (email, password) => {
  // TODO: 구현
};

// 교사: 로그인 기능 (이메일 + 비밀번호)
export const signInTeacher = async (email, password) => {
  // TODO: 구현
};

// 로그아웃 기능
export const logout = async () => {
  // TODO: 구현
};

// 인증 상태 감지 (로그인 여부 확인)
export const monitorAuthState = (callback) => {
  onAuthStateChanged(auth, callback);
};
