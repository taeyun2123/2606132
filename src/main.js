import './style.css';
import { monitorAuthState, signInStudentWithGoogle, signInTeacher } from './auth.js';

// DOM 요소 선택
const authContainer = document.getElementById('auth-container');
const todoContainer = document.getElementById('todo-container');
const ethicsGateContainer = document.getElementById('ethics-gate-container');
const agreeBtn = document.getElementById('agree-btn');

// 로그인 관련 DOM
const googleLoginBtn = document.getElementById('google-login-btn');
const teacherLoginForm = document.getElementById('teacher-login-form');
const teacherEmailInput = document.getElementById('teacher-email');
const teacherPasswordInput = document.getElementById('teacher-password');
const authErrorMsg = document.getElementById('auth-error-msg');

// 윤리 가이드 동의 상태 (접속 시마다 매번 확인)
let isEthicsAgreed = false;

// 인증 상태 감지 로직
const handleAuthState = (user) => {
  // 동의 전이라면 인증 상태가 변해도 메인 화면을 보여주지 않음
  if (!isEthicsAgreed) return; 

  if (user) {
    // 로그인 됨
    authContainer.style.display = 'none';
    todoContainer.style.display = 'block';
    // TODO: 할 일 목록 불러오기 및 렌더링
  } else {
    // 로그아웃 됨
    authContainer.style.display = 'block';
    todoContainer.style.display = 'none';
  }
};

// 앱 초기화
const initApp = () => {
  // 윤리 가이드 동의 버튼 이벤트 설정
  agreeBtn.addEventListener('click', () => {
    isEthicsAgreed = true;
    ethicsGateContainer.style.display = 'none';
    
    // 동의 후에 인증 상태 모니터링 시작하여 올바른 화면(auth 또는 todo) 렌더링
    monitorAuthState(handleAuthState);
  });

  // 학생 구글 로그인 이벤트
  googleLoginBtn.addEventListener('click', async () => {
    try {
      authErrorMsg.textContent = '';
      await signInStudentWithGoogle();
    } catch (error) {
      authErrorMsg.textContent = '구글 로그인에 실패했습니다. 다시 시도해 주세요.';
    }
  });

  // 교사 이메일 로그인 이벤트
  teacherLoginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      authErrorMsg.textContent = '';
      const email = teacherEmailInput.value;
      const password = teacherPasswordInput.value;
      await signInTeacher(email, password);
    } catch (error) {
      authErrorMsg.textContent = '이메일 또는 비밀번호가 올바르지 않습니다.';
    }
  });
};

// 앱 실행
initApp();
