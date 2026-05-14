import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type UserRole = 'student' | 'teacher';

export interface User {
  id: string;
  name: string;
  role: UserRole;
  grade?: string;
  school: string;
  booksRead: number;
  currentStreak: number;
  totalPoints: number;
  avatar: string;
  borrowedBooks: string[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  rating: number;
  available: boolean;
  gradient: readonly [string, string];
  pages: number;
  language: string;
  summary: string;
  borrowedBy: string | null;
  dueDate: string | null;
  totalBorrows: number;
}

interface AppContextType {
  isOnboarded: boolean;
  isAuthenticated: boolean;
  currentUser: User | null;
  books: Book[];
  completeOnboarding: () => Promise<void>;
  login: (name: string, role: UserRole) => Promise<void>;
  logout: () => Promise<void>;
  borrowBook: (bookId: string) => void;
  returnBook: (bookId: string) => void;
}

const MOCK_BOOKS: Book[] = [
  { id: '1', title: 'Wings of Fire', author: 'APJ Abdul Kalam', category: 'Biography', rating: 4.8, available: true, gradient: ['#6366F1', '#8B5CF6'] as const, pages: 234, language: 'English', summary: 'The inspiring autobiography of Dr. APJ Abdul Kalam covering his journey from humble beginnings to becoming India\'s Missile Man and President.', borrowedBy: null, dueDate: null, totalBorrows: 47 },
  { id: '2', title: 'Swami and Friends', author: 'R.K. Narayan', category: 'Fiction', rating: 4.5, available: false, gradient: ['#14B8A6', '#0D9488'] as const, pages: 187, language: 'English/Kannada', summary: 'A beloved classic about childhood friendships set in the fictional South Indian town of Malgudi, filled with warmth and nostalgia.', borrowedBy: 'Priya S.', dueDate: '2026-05-20', totalBorrows: 38 },
  { id: '3', title: 'Malgudi Days', author: 'R.K. Narayan', category: 'Fiction', rating: 4.7, available: true, gradient: ['#F59E0B', '#D97706'] as const, pages: 268, language: 'English', summary: 'A collection of short stories set in Malgudi capturing the essence of everyday Indian life with humor and insight.', borrowedBy: null, dueDate: null, totalBorrows: 52 },
  { id: '4', title: 'Discovery of India', author: 'Jawaharlal Nehru', category: 'History', rating: 4.6, available: true, gradient: ['#EC4899', '#BE185D'] as const, pages: 542, language: 'English', summary: 'Written during imprisonment, this masterwork explores India\'s rich history, philosophy, and cultural heritage across millennia.', borrowedBy: null, dueDate: null, totalBorrows: 29 },
  { id: '5', title: 'Kuvempu Kavana', author: 'Kuvempu', category: 'Kannada', rating: 4.9, available: true, gradient: ['#8B5CF6', '#7C3AED'] as const, pages: 312, language: 'Kannada', summary: 'A masterpiece of Kannada literature by the legendary poet Kuvempu, celebrating rural Karnataka\'s natural beauty and culture.', borrowedBy: null, dueDate: null, totalBorrows: 41 },
  { id: '6', title: 'The Jungle Book', author: 'Rudyard Kipling', category: 'Children', rating: 4.4, available: true, gradient: ['#06B6D4', '#0891B2'] as const, pages: 241, language: 'English', summary: 'The unforgettable adventures of Mowgli, a boy raised by wolves in the Indian jungle among fascinating animal characters.', borrowedBy: null, dueDate: null, totalBorrows: 63 },
  { id: '7', title: 'Panchatantra', author: 'Vishnu Sharma', category: 'Children', rating: 4.6, available: true, gradient: ['#F97316', '#EA580C'] as const, pages: 178, language: 'English/Kannada', summary: 'Ancient Indian collection of animal fables teaching wisdom, strategy, and moral values through captivating stories.', borrowedBy: null, dueDate: null, totalBorrows: 71 },
  { id: '8', title: 'India After Gandhi', author: 'Ramachandra Guha', category: 'History', rating: 4.5, available: false, gradient: ['#10B981', '#059669'] as const, pages: 898, language: 'English', summary: 'A comprehensive narrative history of independent India covering its political, social, and economic transformations.', borrowedBy: 'Arjun K.', dueDate: '2026-05-25', totalBorrows: 22 },
  { id: '9', title: 'Chandrashekhar', author: 'Bankim Chandra', category: 'Fiction', rating: 4.3, available: true, gradient: ['#E11D48', '#9F1239'] as const, pages: 198, language: 'English/Kannada', summary: 'A historical novel set in 18th century Bengal exploring love, sacrifice, and the struggle against colonial rule.', borrowedBy: null, dueDate: null, totalBorrows: 18 },
  { id: '10', title: 'My Experiments with Truth', author: 'Mahatma Gandhi', category: 'Biography', rating: 4.8, available: true, gradient: ['#0EA5E9', '#0284C7'] as const, pages: 424, language: 'English', summary: 'Gandhi\'s autobiography chronicling his moral and spiritual journey from childhood through his development of nonviolent resistance.', borrowedBy: null, dueDate: null, totalBorrows: 55 },
];

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [books, setBooks] = useState<Book[]>(MOCK_BOOKS);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadState = async () => {
      try {
        const [onboarded, userData] = await Promise.all([
          AsyncStorage.getItem('np_onboarded'),
          AsyncStorage.getItem('np_user'),
        ]);
        if (onboarded === 'true') setIsOnboarded(true);
        if (userData) {
          const user = JSON.parse(userData) as User;
          setCurrentUser(user);
          setIsAuthenticated(true);
        }
      } catch {}
      setLoading(false);
    };
    loadState();
  }, []);

  const completeOnboarding = useCallback(async () => {
    await AsyncStorage.setItem('np_onboarded', 'true');
    setIsOnboarded(true);
  }, []);

  const login = useCallback(async (name: string, role: UserRole) => {
    const user: User = {
      id: Date.now().toString(),
      name,
      role,
      grade: role === 'student' ? '8th Grade' : undefined,
      school: 'Govt. High School, Mysuru',
      booksRead: role === 'student' ? 12 : 0,
      currentStreak: role === 'student' ? 7 : 0,
      totalPoints: role === 'student' ? 840 : 0,
      avatar: name.charAt(0).toUpperCase(),
      borrowedBooks: [],
    };
    await AsyncStorage.setItem('np_user', JSON.stringify(user));
    setCurrentUser(user);
    setIsAuthenticated(true);
  }, []);

  const logout = useCallback(async () => {
    await AsyncStorage.removeItem('np_user');
    setCurrentUser(null);
    setIsAuthenticated(false);
  }, []);

  const borrowBook = useCallback((bookId: string) => {
    setBooks(prev => prev.map(b =>
      b.id === bookId ? { ...b, available: false, borrowedBy: currentUser?.name ?? 'You', dueDate: new Date(Date.now() + 14 * 86400000).toISOString().split('T')[0] } : b
    ));
    if (currentUser) {
      const updated = { ...currentUser, borrowedBooks: [...currentUser.borrowedBooks, bookId] };
      setCurrentUser(updated);
      AsyncStorage.setItem('np_user', JSON.stringify(updated));
    }
  }, [currentUser]);

  const returnBook = useCallback((bookId: string) => {
    setBooks(prev => prev.map(b =>
      b.id === bookId ? { ...b, available: true, borrowedBy: null, dueDate: null } : b
    ));
    if (currentUser) {
      const updated = {
        ...currentUser,
        borrowedBooks: currentUser.borrowedBooks.filter(id => id !== bookId),
        booksRead: currentUser.booksRead + 1,
        totalPoints: currentUser.totalPoints + 50,
        currentStreak: currentUser.currentStreak + 1,
      };
      setCurrentUser(updated);
      AsyncStorage.setItem('np_user', JSON.stringify(updated));
    }
  }, [currentUser]);

  if (loading) return null;

  return (
    <AppContext.Provider value={{ isOnboarded, isAuthenticated, currentUser, books, completeOnboarding, login, logout, borrowBook, returnBook }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
