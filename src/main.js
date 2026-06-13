import './style.css';
import { monitorAuthState } from './auth.js';

// DOM 요소 선택
const authContainer = document.getElementById('auth-container');
const todoContainer = document.getElementById('todo-container');

// 앱 초기화 및 인증 상태 감지
const initApp = () => {
  monitorAuthState((user) => {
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
  });
};

// 앱 실행
initApp();
