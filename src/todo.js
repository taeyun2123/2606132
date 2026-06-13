import { db } from './firebase.js';
import { 
  collection, 
  addDoc, 
  getDocs, 
  updateDoc, 
  deleteDoc, 
  doc, 
  query, 
  where 
} from "firebase/firestore";

const todosCollection = collection(db, "todos");

// 할 일 생성 (Create)
export const createTodo = async (userId, taskText) => {
  // TODO: 구현
};

// 할 일 읽기 (Read)
export const getTodos = async (userId) => {
  // TODO: 구현
};

// 할 일 수정 (Update)
export const updateTodo = async (todoId, updatedData) => {
  // TODO: 구현
};

// 할 일 삭제 (Delete)
export const deleteTodo = async (todoId) => {
  // TODO: 구현
};
