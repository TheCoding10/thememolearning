import { useAppContext } from '../../context/AppContext.jsx';
import MathLearningPath from './MathLearningPath.jsx';
import FinanceLearningPath from './FinanceLearningPath.jsx';
import PythonLearningPath from './PythonLearningPath.jsx';
import PLCLearningPath from './PLCLearningPath.jsx';
import TOCLearningPath from './TOCLearningPath.jsx';
import QM1LearningPath from './QM1LearningPath.jsx';
import EM2LearningPath from './EM2LearningPath.jsx';
import EM2CalcLearningPath from './EM2CalcLearningPath.jsx';
import MechanicsLearningPath from './MechanicsLearningPath.jsx';
import MechanicsCalcLearningPath from './MechanicsCalcLearningPath.jsx';
import MathMethodsLearningPath from './MathMethodsLearningPath.jsx';
import ModernPhysicsLearningPath from './ModernPhysicsLearningPath.jsx';
import ClassicalMechLearningPath from './ClassicalMechLearningPath.jsx';
import ThermodynamicsLearningPath from './ThermodynamicsLearningPath.jsx';
import WavesLearningPath from './WavesLearningPath.jsx';
import OpticsLearningPath from './OpticsLearningPath.jsx';
import EM1LearningPath from './EM1LearningPath.jsx';
import EM2LearningPath2 from './EM2LearningPath2.jsx';
import QM2LearningPath from './QM2LearningPath.jsx';
import StatMechLearningPath from './StatMechLearningPath.jsx';
import Calc1LearningPath from './Calc1LearningPath.jsx';
import LinearAlgebraLearningPath from './LinearAlgebraLearningPath.jsx';
import MultivariableCalcLearningPath from './MultivariableCalcLearningPath.jsx';
import PrecalculusLearningPath from './PrecalculusLearningPath.jsx';
import Calc2LearningPath from './Calc2LearningPath.jsx';
import TrigonometryLearningPath from './TrigonometryLearningPath.jsx';
import Algebra2LearningPath from './Algebra2LearningPath.jsx';
import GeometryLearningPath from './GeometryLearningPath.jsx';
import CryptoLearningPath from './CryptoLearningPath.jsx';
import RealEstateLearningPath from './RealEstateLearningPath.jsx';
import BankingLearningPath from './BankingLearningPath.jsx';
import FinancialMarketsLearningPath from './FinancialMarketsLearningPath.jsx';
import PortfolioLearningPath from './PortfolioLearningPath.jsx';
import BondsLearningPath from './BondsLearningPath.jsx';
import ETFsLearningPath from './ETFsLearningPath.jsx';
import InvestingFoundationsLearningPath from './InvestingFoundationsLearningPath.jsx';
import StockMarketLearningPath from './StockMarketLearningPath.jsx';
import BehavioralFinanceLearningPath from './BehavioralFinanceLearningPath.jsx';
import FinancialLiteracyLearningPath from './FinancialLiteracyLearningPath.jsx';
import IntroToCSLearningPath from './IntroToCSLearningPath.jsx';
import IntroToProgrammingLearningPath from './IntroToProgrammingLearningPath.jsx';
import JavaScriptLearningPath from './JavaScriptLearningPath.jsx';
import OOPLearningPath from './OOPLearningPath.jsx';
import DataStructuresLearningPath from './DataStructuresLearningPath.jsx';
import AlgorithmsLearningPath from './AlgorithmsLearningPath.jsx';
import ComputerSystemsLearningPath from './ComputerSystemsLearningPath.jsx';
import OperatingSystemsLearningPath from './OperatingSystemsLearningPath.jsx';
import DatabasesLearningPath from './DatabasesLearningPath.jsx';
import ComputerNetworksLearningPath from './ComputerNetworksLearningPath.jsx';
import SoftwareEngineeringLearningPath from './SoftwareEngineeringLearningPath.jsx';
import RoadmapSkillTree from './RoadmapSkillTree.jsx';

export default function SkillTree() {
  const { state, openLessonPanel } = useAppContext();
  const { activeSubject, subjectData, selectedCourse } = state;
  const data = subjectData[activeSubject];

  if (!data) return null;

  if (activeSubject === 'math' && selectedCourse?.math === 'calculus-1') {
    return <Calc1LearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'math' && selectedCourse?.math === 'linear-algebra') {
    return <LinearAlgebraLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'math' && selectedCourse?.math === 'multivariable-calculus') {
    return <MultivariableCalcLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'math' && selectedCourse?.math === 'precalculus') {
    return <PrecalculusLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'math' && selectedCourse?.math === 'calculus-2') {
    return <Calc2LearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'math' && selectedCourse?.math === 'trigonometry') {
    return <TrigonometryLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'math' && selectedCourse?.math === 'algebra-2') {
    return <Algebra2LearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'math' && selectedCourse?.math === 'geometry') {
    return <GeometryLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'math') {
    return <MathLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'finance' && selectedCourse?.finance === 'personal-finance') {
    return <FinanceLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'finance' && selectedCourse?.finance === 'crypto-digital-assets') {
    return <CryptoLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'finance' && selectedCourse?.finance === 'real-estate-investing') {
    return <RealEstateLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'finance' && selectedCourse?.finance === 'banking-financial-institutions') {
    return <BankingLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'finance' && selectedCourse?.finance === 'financial-markets-institutions') {
    return <FinancialMarketsLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'finance' && selectedCourse?.finance === 'portfolio-building-risk-management') {
    return <PortfolioLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'finance' && selectedCourse?.finance === 'bonds-fixed-income') {
    return <BondsLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'finance' && selectedCourse?.finance === 'etfs-index-funds') {
    return <ETFsLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'finance' && selectedCourse?.finance === 'investing-foundations') {
    return <InvestingFoundationsLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'finance' && selectedCourse?.finance === 'stock-market-basics') {
    return <StockMarketLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'finance' && selectedCourse?.finance === 'behavioral-finance') {
    return <BehavioralFinanceLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'finance' && selectedCourse?.finance === 'financial-literacy-budgeting') {
    return <FinancialLiteracyLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'intro-to-computer-science') {
    return <IntroToCSLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'intro-to-programming') {
    return <IntroToProgrammingLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'python') {
    return <PythonLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'javascript') {
    return <JavaScriptLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'oop') {
    return <OOPLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'data-structures') {
    return <DataStructuresLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'algorithms') {
    return <AlgorithmsLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'computer-systems') {
    return <ComputerSystemsLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'operating-systems') {
    return <OperatingSystemsLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'databases') {
    return <DatabasesLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'computer-networks') {
    return <ComputerNetworksLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'software-engineering') {
    return <SoftwareEngineeringLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'programming-languages-compilers') {
    return <PLCLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'cs' && selectedCourse?.cs === 'theory-of-computation') {
    return <TOCLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'quantum-mechanics-1') {
    return <QM1LearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'physics-2-electricity-magnetism-algebra-based') {
    return <EM2LearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'physics-2-electricity-magnetism-calculus-based') {
    return <EM2CalcLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'physics-1-mechanics-algebra-based') {
    return <MechanicsLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'physics-1-mechanics-calculus-based') {
    return <MechanicsCalcLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'mathematical-methods-for-physics') {
    return <MathMethodsLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'modern-physics') {
    return <ModernPhysicsLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'classical-mechanics') {
    return <ClassicalMechLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'thermodynamics') {
    return <ThermodynamicsLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'waves-oscillations') {
    return <WavesLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'optics') {
    return <OpticsLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'electricity-magnetism-1') {
    return <EM1LearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'electricity-magnetism-2') {
    return <EM2LearningPath2 data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'quantum-mechanics-2') {
    return <QM2LearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  if (activeSubject === 'physics' && selectedCourse?.physics === 'statistical-mechanics') {
    return <StatMechLearningPath data={data} onNodeClick={openLessonPanel} />;
  }

  return <RoadmapSkillTree data={data} subject={activeSubject} onNodeClick={openLessonPanel} />;
}
