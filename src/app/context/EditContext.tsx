import { createContext, useContext, useState, ReactNode, useEffect } from 'react';

interface PortfolioData {
  name: string;
  title: string;
  bio: string;
  aboutText1: string;
  aboutText2: string;
  email: string;
  github: string;
  linkedin: string;
  twitter: string;
}

interface EditContextType {
  isEditMode: boolean;
  toggleEditMode: () => void;
  data: PortfolioData;
  updateData: (key: keyof PortfolioData, value: string) => void;
}

const defaultData: PortfolioData = {
  name: "Karine Moussaoui",
  title: "Étudiante Cybersécurité & Développeuse",
  bio: "Passionnée par la cybersécurité et le développement logiciel. Je construis des applications sécurisées et explore les défis techniques avec curiosité. Actuellement en Master Cybersécurité à l'EPITA 🔐",
  aboutText1: "Salut ! Je suis étudiante en Master Cybersécurité à l'EPITA, passionnée par le développement sécurisé et la recherche de vulnérabilités. Mon parcours m'a permis d'acquérir de solides compétences techniques, que ce soit en développement d'applications ou en analyse de sécurité.",
  aboutText2: "Je m'intéresse autant au développement qu'aux systèmes, réseaux et à la sécurité. Curieuse, rigoureuse et créative, j'analyse rapidement de nouveaux environnements et j'aime relever des défis techniques dans ces domaines variés.",
  email: "karinemoussaoui9@gmail.com",
  github: "@karineiii",
  linkedin: "Karine Moussaoui",
  twitter: "@karineiii"
};

const EditContext = createContext<EditContextType | undefined>(undefined);

export function EditProvider({ children }: { children: ReactNode }) {
  const [isEditMode, setIsEditMode] = useState(false);
  const [data, setData] = useState<PortfolioData>(defaultData);

  // Load data from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('portfolioData');
    if (saved) {
      try {
        setData(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to load saved data');
      }
    }
  }, []);

  // Save data to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('portfolioData', JSON.stringify(data));
  }, [data]);

  const toggleEditMode = () => {
    setIsEditMode(!isEditMode);
  };

  const updateData = (key: keyof PortfolioData, value: string) => {
    setData(prev => ({ ...prev, [key]: value }));
  };

  return (
    <EditContext.Provider value={{ isEditMode, toggleEditMode, data, updateData }}>
      {children}
    </EditContext.Provider>
  );
}

export function useEdit() {
  const context = useContext(EditContext);
  if (!context) {
    throw new Error('useEdit must be used within EditProvider');
  }
  return context;
}