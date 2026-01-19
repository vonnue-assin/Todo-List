'use client';

import { useEffect } from 'react';

import { SeedMainTodo } from '../lib/seed';
import { MAIN_TODO, SEED_KEY } from '../constants/constants';

export const useSeedLocalStorage = () => {
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const hasSeeded = localStorage.getItem(SEED_KEY);

    if (!hasSeeded) {
      localStorage.setItem(MAIN_TODO, JSON.stringify(SeedMainTodo));
      localStorage.setItem(SEED_KEY, 'true');
      console.log('Seeded the default todos');
    }
  }, []);
};
