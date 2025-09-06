
import React, { createContext, useState, useContext, ReactNode } from 'react';

const MAX_COMPARE_ITEMS = 4;

interface ComparisonContextType {
  comparisonList: number[];
  addToCompare: (id: number) => void;
  removeFromCompare: (id: number) => void;
  clearComparison: () => void;
  isInCompare: (id: number) => boolean;
  isCompareFull: boolean;
}

const ComparisonContext = createContext<ComparisonContextType | undefined>(undefined);

export const ComparisonProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [comparisonList, setComparisonList] = useState<number[]>([]);

  const isCompareFull = comparisonList.length >= MAX_COMPARE_ITEMS;

  const addToCompare = (id: number) => {
    if (!isCompareFull && !comparisonList.includes(id)) {
      setComparisonList(prev => [...prev, id]);
    }
  };

  const removeFromCompare = (id: number) => {
    setComparisonList(prev => prev.filter(itemId => itemId !== id));
  };

  const clearComparison = () => {
    setComparisonList([]);
  };

  const isInCompare = (id: number) => comparisonList.includes(id);

  return (
    <ComparisonContext.Provider value={{
      comparisonList,
      addToCompare,
      removeFromCompare,
      clearComparison,
      isInCompare,
      isCompareFull
    }}>
      {children}
    </ComparisonContext.Provider>
  );
};

export const useComparison = (): ComparisonContextType => {
  const context = useContext(ComparisonContext);
  if (context === undefined) {
    throw new Error('useComparison must be used within a ComparisonProvider');
  }
  return context;
};
