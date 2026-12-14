import { createContext, useContext } from 'react';

export const BottomSpaceContext = createContext(0);

export const useBottomSpace = () => useContext(BottomSpaceContext);
