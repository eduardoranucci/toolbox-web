import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

import { STORAGE_KEYS } from '@/config/constants';
import type { ParseResponse } from '@/types';

interface XmlParserStore {
  parsedData: ParseResponse['data'] | null;
  setParsedData: (data: ParseResponse['data']) => void;
  clearData: () => void;
}

export const useXmlParserStore = create<XmlParserStore>()(
  persist(
    (set) => ({
      parsedData: null,
      setParsedData: (data) => set({ parsedData: data }),
      clearData: () => set({ parsedData: null }),
    }),
    {
      name: STORAGE_KEYS.XML_PARSER,
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
