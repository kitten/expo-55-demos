import { createContext, useContext, useState, type ReactNode } from 'react';

type MailState = {
  selectedMailboxId: string;
  selectedEmailId: string | null;
  setSelectedMailboxId: (id: string) => void;
  setSelectedEmailId: (id: string | null) => void;
};

const MailContext = createContext<MailState>({
  selectedMailboxId: 'inbox',
  selectedEmailId: null,
  setSelectedMailboxId: () => {},
  setSelectedEmailId: () => {},
});

export function MailProvider({ children }: { children: ReactNode }) {
  const [selectedMailboxId, setSelectedMailboxId] = useState('inbox');
  const [selectedEmailId, setSelectedEmailId] = useState<string | null>(null);

  return (
    <MailContext.Provider
      value={{ selectedMailboxId, selectedEmailId, setSelectedMailboxId, setSelectedEmailId }}
    >
      {children}
    </MailContext.Provider>
  );
}

export const useMail = () => useContext(MailContext);
