import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider } from './context/AppProvider.jsx';

const LandingPage = lazy(() => import('./pages/LandingPage.jsx'));
const OnboardingPage = lazy(() => import('./pages/OnboardingPage.jsx'));
const HomePage = lazy(() => import('./pages/HomePage.jsx'));
const DashboardPage = lazy(() => import('./pages/DashboardPage.jsx'));

const MathHubPage = lazy(() => import('./pages/MathHubPage.jsx'));
const PhysicsHubPage = lazy(() => import('./pages/PhysicsHubPage.jsx'));
const CSHubPage = lazy(() => import('./pages/CSHubPage.jsx'));
const FinanceHubPage = lazy(() => import('./pages/FinanceHubPage.jsx'));

const MathCoursePage = lazy(() => import('./pages/MathCoursePage.jsx'));
const PhysicsCoursePage = lazy(() => import('./pages/PhysicsCoursePage.jsx'));
const CSCoursePage = lazy(() => import('./pages/CSCoursePage.jsx'));
const FinanceCoursePage = lazy(() => import('./pages/FinanceCoursePage.jsx'));
const PersonalFinancePathPage = lazy(() => import('./pages/PersonalFinancePathPage.jsx'));
const PythonPathPage = lazy(() => import('./pages/PythonPathPage.jsx'));
const JavaScriptPathPage = lazy(() => import('./pages/JavaScriptPathPage.jsx'));
const OOPPathPage = lazy(() => import('./pages/OOPPathPage.jsx'));
const DataStructuresPathPage = lazy(() => import('./pages/DataStructuresPathPage.jsx'));
const DSWhyDataStructuresLessonPage = lazy(() => import('./pages/DSWhyDataStructuresLessonPage.jsx'));
const DSAbstractDataTypesLessonPage = lazy(() => import('./pages/DSAbstractDataTypesLessonPage.jsx'));
const DSLinkedListsLessonPage = lazy(() => import('./pages/DSLinkedListsLessonPage.jsx'));
const DSStacksLessonPage = lazy(() => import('./pages/DSStacksLessonPage.jsx'));
const DSQueuesLessonPage = lazy(() => import('./pages/DSQueuesLessonPage.jsx'));
const DSHashTablesLessonPage = lazy(() => import('./pages/DSHashTablesLessonPage.jsx'));
const DSBinaryTreesLessonPage = lazy(() => import('./pages/DSBinaryTreesLessonPage.jsx'));
const DSBinarySearchTreesLessonPage = lazy(() => import('./pages/DSBinarySearchTreesLessonPage.jsx'));
const DSHeapsLessonPage = lazy(() => import('./pages/DSHeapsLessonPage.jsx'));
const DSGraphsLessonPage = lazy(() => import('./pages/DSGraphsLessonPage.jsx'));
const DSBalancedTreesLessonPage = lazy(() => import('./pages/DSBalancedTreesLessonPage.jsx'));
const DSTriesLessonPage = lazy(() => import('./pages/DSTriesLessonPage.jsx'));
const AlgorithmsPathPage = lazy(() => import('./pages/AlgorithmsPathPage.jsx'));
const AlgoWhatIsAnAlgorithmLessonPage = lazy(() => import('./pages/AlgoWhatIsAnAlgorithmLessonPage.jsx'));
const AlgoBasicSortingLessonPage = lazy(() => import('./pages/AlgoBasicSortingLessonPage.jsx'));
const AlgoMergeQuickSortLessonPage = lazy(() => import('./pages/AlgoMergeQuickSortLessonPage.jsx'));
const AlgoBinarySearchLessonPage = lazy(() => import('./pages/AlgoBinarySearchLessonPage.jsx'));
const AlgoRecursionBacktrackingLessonPage = lazy(() => import('./pages/AlgoRecursionBacktrackingLessonPage.jsx'));
const AlgoBFSDFSLessonPage = lazy(() => import('./pages/AlgoBFSDFSLessonPage.jsx'));
const AlgoShortestPathsLessonPage = lazy(() => import('./pages/AlgoShortestPathsLessonPage.jsx'));
const AlgoMinimumSpanningTreesLessonPage = lazy(() => import('./pages/AlgoMinimumSpanningTreesLessonPage.jsx'));
const AlgoDynamicProgrammingLessonPage = lazy(() => import('./pages/AlgoDynamicProgrammingLessonPage.jsx'));
const AlgoGreedyAlgorithmsLessonPage = lazy(() => import('./pages/AlgoGreedyAlgorithmsLessonPage.jsx'));
const AlgoDivideAndConquerLessonPage = lazy(() => import('./pages/AlgoDivideAndConquerLessonPage.jsx'));
const ComputerSystemsPathPage = lazy(() => import('./pages/ComputerSystemsPathPage.jsx'));
const OperatingSystemsPathPage = lazy(() => import('./pages/OperatingSystemsPathPage.jsx'));
const DatabasesPathPage = lazy(() => import('./pages/DatabasesPathPage.jsx'));
const ComputerNetworksPathPage = lazy(() => import('./pages/ComputerNetworksPathPage.jsx'));
const SoftwareEngineeringPathPage = lazy(() => import('./pages/SoftwareEngineeringPathPage.jsx'));
const CSIntroToCSPathPage = lazy(() => import('./pages/CSIntroToCSPathPage.jsx'));
const CSWhatIsCSLessonPage = lazy(() => import('./pages/CSWhatIsCSLessonPage.jsx'));
const CSHowComputersWorkLessonPage = lazy(() => import('./pages/CSHowComputersWorkLessonPage.jsx'));
const CSBinaryDataInfoLessonPage = lazy(() => import('./pages/CSBinaryDataInfoLessonPage.jsx'));
const CSAlgorithmsProblemSolvingLessonPage = lazy(() => import('./pages/CSAlgorithmsProblemSolvingLessonPage.jsx'));
const CSIntroToProgrammingLessonPage = lazy(() => import('./pages/CSIntroToProgrammingLessonPage.jsx'));
const CSVariablesDataTypesLessonPage = lazy(() => import('./pages/CSVariablesDataTypesLessonPage.jsx'));
const CSControlFlowLessonPage = lazy(() => import('./pages/CSControlFlowLessonPage.jsx'));
const CSLoopsIterationLessonPage = lazy(() => import('./pages/CSLoopsIterationLessonPage.jsx'));
const CSFunctionsModularityLessonPage = lazy(() => import('./pages/CSFunctionsModularityLessonPage.jsx'));
const CSDebuggingErrorsTestingLessonPage = lazy(() => import('./pages/CSDebuggingErrorsTestingLessonPage.jsx'));
const JSIntroLessonPage = lazy(() => import('./pages/JSIntroLessonPage.jsx'));
const JSSyntaxLessonPage = lazy(() => import('./pages/JSSyntaxLessonPage.jsx'));
const JSVariablesLessonPage = lazy(() => import('./pages/JSVariablesLessonPage.jsx'));
const JSOperatorsExpressionsLessonPage = lazy(() => import('./pages/JSOperatorsExpressionsLessonPage.jsx'));
const JSConsoleIOLessonPage = lazy(() => import('./pages/JSConsoleIOLessonPage.jsx'));
const JSControlFlowLessonPage = lazy(() => import('./pages/JSControlFlowLessonPage.jsx'));
const JSLoopsLessonPage = lazy(() => import('./pages/JSLoopsLessonPage.jsx'));
const JSFunctionsLessonPage = lazy(() => import('./pages/JSFunctionsLessonPage.jsx'));
const JSArraysLessonPage = lazy(() => import('./pages/JSArraysLessonPage.jsx'));
const JSObjectsLessonPage = lazy(() => import('./pages/JSObjectsLessonPage.jsx'));
const JSStringsLessonPage = lazy(() => import('./pages/JSStringsLessonPage.jsx'));
const JSDomLessonPage = lazy(() => import('./pages/JSDomLessonPage.jsx'));
const JSEventsLessonPage = lazy(() => import('./pages/JSEventsLessonPage.jsx'));
const OOPIntroLessonPage = lazy(() => import('./pages/OOPIntroLessonPage.jsx'));
const OOPWhyOOPLessonPage = lazy(() => import('./pages/OOPWhyOOPLessonPage.jsx'));
const OOPClassesObjectsLessonPage = lazy(() => import('./pages/OOPClassesObjectsLessonPage.jsx'));
const OOPAttributesMethodsLessonPage = lazy(() => import('./pages/OOPAttributesMethodsLessonPage.jsx'));
const OOPCreatingObjectsLessonPage = lazy(() => import('./pages/OOPCreatingObjectsLessonPage.jsx'));
const OOPConstructorsLessonPage = lazy(() => import('./pages/OOPConstructorsLessonPage.jsx'));
const OOPEncapsulationLessonPage = lazy(() => import('./pages/OOPEncapsulationLessonPage.jsx'));
const OOPInheritanceLessonPage = lazy(() => import('./pages/OOPInheritanceLessonPage.jsx'));
const OOPPolymorphismLessonPage = lazy(() => import('./pages/OOPPolymorphismLessonPage.jsx'));
const OOPAbstractionLessonPage = lazy(() => import('./pages/OOPAbstractionLessonPage.jsx'));
const OOPCompositionVsInheritanceLessonPage = lazy(() => import('./pages/OOPCompositionVsInheritanceLessonPage.jsx'));
const OOPDesignMistakesLessonPage = lazy(() => import('./pages/OOPDesignMistakesLessonPage.jsx'));
const OOPRealSoftwareLessonPage = lazy(() => import('./pages/OOPRealSoftwareLessonPage.jsx'));
const OOPStaticMembersLessonPage = lazy(() => import('./pages/OOPStaticMembersLessonPage.jsx'));
const OOPSolidPrinciplesLessonPage = lazy(() => import('./pages/OOPSolidPrinciplesLessonPage.jsx'));
const OOPDesignPatternsLessonPage = lazy(() => import('./pages/OOPDesignPatternsLessonPage.jsx'));
const OOPUMLClassDiagramsLessonPage = lazy(() => import('./pages/OOPUMLClassDiagramsLessonPage.jsx'));
const CSIntroToProgrammingPathPage = lazy(() => import('./pages/CSIntroToProgrammingPathPage.jsx'));
const CSIntroProgVariablesLessonPage = lazy(() => import('./pages/CSIntroProgVariablesLessonPage.jsx'));
const CSIntroProgControlFlowLessonPage = lazy(() => import('./pages/CSIntroProgControlFlowLessonPage.jsx'));
const CSIntroProgFunctionsLessonPage = lazy(() => import('./pages/CSIntroProgFunctionsLessonPage.jsx'));
const CSIntroProgListsArraysLessonPage = lazy(() => import('./pages/CSIntroProgListsArraysLessonPage.jsx'));
const CSIntroProgStringsLessonPage = lazy(() => import('./pages/CSIntroProgStringsLessonPage.jsx'));
const CSIntroProgDebuggingLessonPage = lazy(() => import('./pages/CSIntroProgDebuggingLessonPage.jsx'));
const CSIntroProgDesignLessonPage = lazy(() => import('./pages/CSIntroProgDesignLessonPage.jsx'));
const PLCPathPage = lazy(() => import('./pages/PLCPathPage.jsx'));
const TOCPathPage = lazy(() => import('./pages/TOCPathPage.jsx'));
const PythonIntroLessonPage = lazy(() => import('./pages/PythonIntroLessonPage.jsx'));
const PythonSyntaxLessonPage = lazy(() => import('./pages/PythonSyntaxLessonPage.jsx'));
const PythonVariablesLessonPage = lazy(() => import('./pages/PythonVariablesLessonPage.jsx'));
const PythonInputOutputLessonPage = lazy(() => import('./pages/PythonInputOutputLessonPage.jsx'));
const PythonConditionalsLessonPage = lazy(() => import('./pages/PythonConditionalsLessonPage.jsx'));
const PythonLoopsLessonPage = lazy(() => import('./pages/PythonLoopsLessonPage.jsx'));
const PythonFunctionsLessonPage = lazy(() => import('./pages/PythonFunctionsLessonPage.jsx'));
const PythonListsTuplesLessonPage = lazy(() => import('./pages/PythonListsTuplesLessonPage.jsx'));
const PythonDictSetsLessonPage = lazy(() => import('./pages/PythonDictSetsLessonPage.jsx'));
const PythonStringsLessonPage = lazy(() => import('./pages/PythonStringsLessonPage.jsx'));
const PythonErrorsLessonPage = lazy(() => import('./pages/PythonErrorsLessonPage.jsx'));
const PythonFilesLessonPage = lazy(() => import('./pages/PythonFilesLessonPage.jsx'));
const PythonIntroQuizPage = lazy(() => import('./pages/PythonIntroQuizPage.jsx'));
const PythonSyntaxQuizPage = lazy(() => import('./pages/PythonSyntaxQuizPage.jsx'));
const PythonVariablesQuizPage = lazy(() => import('./pages/PythonVariablesQuizPage.jsx'));
const PythonInputOutputQuizPage = lazy(() => import('./pages/PythonInputOutputQuizPage.jsx'));
const PythonConditionalsQuizPage = lazy(() => import('./pages/PythonConditionalsQuizPage.jsx'));
const PythonLoopsQuizPage = lazy(() => import('./pages/PythonLoopsQuizPage.jsx'));
const PythonFunctionsQuizPage = lazy(() => import('./pages/PythonFunctionsQuizPage.jsx'));
const PythonListsTuplesQuizPage = lazy(() => import('./pages/PythonListsTuplesQuizPage.jsx'));
const PythonDictSetsQuizPage = lazy(() => import('./pages/PythonDictSetsQuizPage.jsx'));
const PythonStringsQuizPage = lazy(() => import('./pages/PythonStringsQuizPage.jsx'));
const PythonErrorsQuizPage = lazy(() => import('./pages/PythonErrorsQuizPage.jsx'));
const PythonFilesQuizPage = lazy(() => import('./pages/PythonFilesQuizPage.jsx'));
const PersonalFinanceSequentialPage = lazy(() => import('./pages/PersonalFinanceSequentialPage.jsx'));
const MoneyMindsetSequentialPage = lazy(() => import('./pages/MoneyMindsetSequentialPage.jsx'));
const IncomePaychecksSequentialPage = lazy(() => import('./pages/IncomePaychecksSequentialPage.jsx'));
const BudgetingBasicsSequentialPage = lazy(() => import('./pages/BudgetingBasicsSequentialPage.jsx'));
const TrackingSpendingSequentialPage = lazy(() => import('./pages/TrackingSpendingSequentialPage.jsx'));
const SavingMoneySequentialPage = lazy(() => import('./pages/SavingMoneySequentialPage.jsx'));
const EmergencyFundsSequentialPage = lazy(() => import('./pages/EmergencyFundsSequentialPage.jsx'));
const BankingBasicsSequentialPage = lazy(() => import('./pages/BankingBasicsSequentialPage.jsx'));
const CreditCardsSequentialPage = lazy(() => import('./pages/CreditCardsSequentialPage.jsx'));
const CreditScoresReportsSequentialPage = lazy(() => import('./pages/CreditScoresReportsSequentialPage.jsx'));
const LoansAndDebtSequentialPage = lazy(() => import('./pages/LoansAndDebtSequentialPage.jsx'));
const DebtRepaymentStrategiesSequentialPage = lazy(() => import('./pages/DebtRepaymentStrategiesSequentialPage.jsx'));
const InvestingBasicsSequentialPage = lazy(() => import('./pages/InvestingBasicsSequentialPage.jsx'));
const RetirementPlanningSequentialPage = lazy(() => import('./pages/RetirementPlanningSequentialPage.jsx'));
const TaxesInsuranceSequentialPage = lazy(() => import('./pages/TaxesInsuranceSequentialPage.jsx'));
const Algebra1PathPage = lazy(() => import('./pages/Algebra1PathPage.jsx'));
const SolvingLinearEquationsPage = lazy(() => import('./pages/SolvingLinearEquationsPage.jsx'));
const LinearFunctionsPage = lazy(() => import('./pages/LinearFunctionsPage.jsx'));
const SolvingGraphingInequalitiesPage = lazy(() => import('./pages/SolvingGraphingInequalitiesPage.jsx'));
const SystemsOfEquationsPage = lazy(() => import('./pages/SystemsOfEquationsPage.jsx'));
const ExponentsPage = lazy(() => import('./pages/ExponentsPage.jsx'));
const PolynomialsPage = lazy(() => import('./pages/PolynomialsPage.jsx'));
const FactoringPage = lazy(() => import('./pages/FactoringPage.jsx'));
const QuadraticFunctionsPage = lazy(() => import('./pages/QuadraticFunctionsPage.jsx'));
const RationalExpressionsPage = lazy(() => import('./pages/RationalExpressionsPage.jsx'));
const RadicalsPage = lazy(() => import('./pages/RadicalsPage.jsx'));
const GeometryPathPage = lazy(() => import('./pages/GeometryPathPage.jsx'));
const LogicProofPage = lazy(() => import('./pages/LogicProofPage.jsx'));
const PointsLinesPage = lazy(() => import('./pages/PointsLinesPage.jsx'));
const SegmentsAnglesPage = lazy(() => import('./pages/SegmentsAnglesPage.jsx'));
const PhysicsMechanicsPathPage = lazy(() => import('./pages/PhysicsMechanicsPathPage.jsx'));
const PhysicsComputationalPathPage = lazy(() => import('./pages/PhysicsComputationalPathPage.jsx'));
const PhysicsEM2AlgebraPathPage = lazy(() => import('./pages/PhysicsEM2AlgebraPathPage.jsx'));
const PhysicsMechanicsCalcPathPage = lazy(() => import('./pages/PhysicsMechanicsCalcPathPage.jsx'));
const PhysicsEM2CalcPathPage = lazy(() => import('./pages/PhysicsEM2CalcPathPage.jsx'));
const PhysicsModernPathPage = lazy(() => import('./pages/PhysicsModernPathPage.jsx'));
const PhysicsMathMethodsPathPage = lazy(() => import('./pages/PhysicsMathMethodsPathPage.jsx'));
const PhysicsClassicalMechPathPage = lazy(() => import('./pages/PhysicsClassicalMechPathPage.jsx'));
const PhysicsThermodynamicsPathPage = lazy(() => import('./pages/PhysicsThermodynamicsPathPage.jsx'));
const PhysicsWavesPathPage = lazy(() => import('./pages/PhysicsWavesPathPage.jsx'));
const PhysicsOpticsPathPage = lazy(() => import('./pages/PhysicsOpticsPathPage.jsx'));
const PhysicsEM1PathPage = lazy(() => import('./pages/PhysicsEM1PathPage.jsx'));
const PhysicsEM2PathPage = lazy(() => import('./pages/PhysicsEM2PathPage.jsx'));
const PhysicsQM1PathPage = lazy(() => import('./pages/PhysicsQM1PathPage.jsx'));
const PhysicsQM2PathPage = lazy(() => import('./pages/PhysicsQM2PathPage.jsx'));
const PhysicsStatMechPathPage = lazy(() => import('./pages/PhysicsStatMechPathPage.jsx'));
const MathCalc1PathPage = lazy(() => import('./pages/MathCalc1PathPage.jsx'));
const MathLinearAlgebraPathPage = lazy(() => import('./pages/MathLinearAlgebraPathPage.jsx'));
const MathMultivariableCalcPathPage = lazy(() => import('./pages/MathMultivariableCalcPathPage.jsx'));
const MathPrecalculusPathPage = lazy(() => import('./pages/MathPrecalculusPathPage.jsx'));
const MathCalc2PathPage = lazy(() => import('./pages/MathCalc2PathPage.jsx'));
const MathTrigonometryPathPage = lazy(() => import('./pages/MathTrigonometryPathPage.jsx'));
const MathAlgebra2PathPage = lazy(() => import('./pages/MathAlgebra2PathPage.jsx'));
const FinanceCryptoPathPage = lazy(() => import('./pages/FinanceCryptoPathPage.jsx'));
const FinanceRealEstatePathPage = lazy(() => import('./pages/FinanceRealEstatePathPage.jsx'));
const FinanceBankingPathPage = lazy(() => import('./pages/FinanceBankingPathPage.jsx'));
const FinanceMarketsPathPage = lazy(() => import('./pages/FinanceMarketsPathPage.jsx'));
const FinancePortfolioPathPage = lazy(() => import('./pages/FinancePortfolioPathPage.jsx'));
const FinanceBondsPathPage = lazy(() => import('./pages/FinanceBondsPathPage.jsx'));
const FinanceETFsPathPage = lazy(() => import('./pages/FinanceETFsPathPage.jsx'));
const FinanceInvestingFoundationsPathPage = lazy(() => import('./pages/FinanceInvestingFoundationsPathPage.jsx'));
const FinanceStockMarketPathPage = lazy(() => import('./pages/FinanceStockMarketPathPage.jsx'));
const FinanceBehavioralPathPage = lazy(() => import('./pages/FinanceBehavioralPathPage.jsx'));
const FinanceFinancialLiteracyPathPage = lazy(() => import('./pages/FinanceFinancialLiteracyPathPage.jsx'));

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Suspense fallback={<div style={{ minHeight: '100vh', background: '#fff' }} />}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/onboarding" element={<OnboardingPage />} />
            <Route path="/home" element={<HomePage />} />
            <Route path="/dashboard" element={<DashboardPage />} />

            <Route path="/subjects/math" element={<MathHubPage />} />
            <Route path="/subjects/physics" element={<PhysicsHubPage />} />
            <Route path="/subjects/cs" element={<CSHubPage />} />
            <Route path="/subjects/finance" element={<FinanceHubPage />} />

            <Route path="/courses/cs/python/intro" element={<PythonIntroLessonPage />} />
            <Route path="/courses/cs/python/intro-quiz" element={<PythonIntroQuizPage />} />
            <Route path="/courses/cs/python/syntax-quiz" element={<PythonSyntaxQuizPage />} />
            <Route path="/courses/cs/python/syntax" element={<PythonSyntaxLessonPage />} />
            <Route path="/courses/cs/python/variables" element={<PythonVariablesLessonPage />} />
            <Route path="/courses/cs/python/variables-quiz" element={<PythonVariablesQuizPage />} />
            <Route path="/courses/cs/python/input-output-quiz" element={<PythonInputOutputQuizPage />} />
            <Route path="/courses/cs/python/conditionals-quiz" element={<PythonConditionalsQuizPage />} />
            <Route path="/courses/cs/python/loops-quiz" element={<PythonLoopsQuizPage />} />
            <Route path="/courses/cs/python/functions-quiz" element={<PythonFunctionsQuizPage />} />
            <Route path="/courses/cs/python/lists-tuples-quiz" element={<PythonListsTuplesQuizPage />} />
            <Route path="/courses/cs/python/dicts-sets-quiz" element={<PythonDictSetsQuizPage />} />
            <Route path="/courses/cs/python/strings-quiz" element={<PythonStringsQuizPage />} />
            <Route path="/courses/cs/python/errors-quiz" element={<PythonErrorsQuizPage />} />
            <Route path="/courses/cs/python/files-quiz" element={<PythonFilesQuizPage />} />
            <Route path="/courses/cs/python/input-output" element={<PythonInputOutputLessonPage />} />
            <Route path="/courses/cs/python/conditionals" element={<PythonConditionalsLessonPage />} />
            <Route path="/courses/cs/python/loops" element={<PythonLoopsLessonPage />} />
            <Route path="/courses/cs/python/functions" element={<PythonFunctionsLessonPage />} />
            <Route path="/courses/cs/python/lists-tuples" element={<PythonListsTuplesLessonPage />} />
            <Route path="/courses/cs/python/dicts-sets" element={<PythonDictSetsLessonPage />} />
            <Route path="/courses/cs/python/strings" element={<PythonStringsLessonPage />} />
            <Route path="/courses/cs/python/errors" element={<PythonErrorsLessonPage />} />
            <Route path="/courses/cs/python/files" element={<PythonFilesLessonPage />} />
            <Route path="/courses/cs/intro-to-computer-science/what-is-cs" element={<CSWhatIsCSLessonPage />} />
            <Route path="/courses/cs/intro-to-computer-science/how-computers-work" element={<CSHowComputersWorkLessonPage />} />
            <Route path="/courses/cs/intro-to-computer-science/binary-data-information" element={<CSBinaryDataInfoLessonPage />} />
            <Route path="/courses/cs/intro-to-computer-science/algorithms-problem-solving" element={<CSAlgorithmsProblemSolvingLessonPage />} />
            <Route path="/courses/cs/intro-to-computer-science/introduction-to-programming" element={<CSIntroToProgrammingLessonPage />} />
            <Route path="/courses/cs/intro-to-computer-science/variables-data-types-expressions" element={<CSVariablesDataTypesLessonPage />} />
            <Route path="/courses/cs/intro-to-computer-science/control-flow" element={<CSControlFlowLessonPage />} />
            <Route path="/courses/cs/intro-to-computer-science/loops-and-iteration" element={<CSLoopsIterationLessonPage />} />
            <Route path="/courses/cs/intro-to-computer-science/functions-and-modularity" element={<CSFunctionsModularityLessonPage />} />
            <Route path="/courses/cs/intro-to-computer-science/debugging-errors-testing" element={<CSDebuggingErrorsTestingLessonPage />} />
            <Route path="/courses/cs/intro-to-computer-science" element={<CSIntroToCSPathPage />} />
            <Route path="/courses/cs/intro-to-programming/variables-data-types" element={<CSIntroProgVariablesLessonPage />} />
            <Route path="/courses/cs/intro-to-programming/control-flow" element={<CSIntroProgControlFlowLessonPage />} />
            <Route path="/courses/cs/intro-to-programming/functions" element={<CSIntroProgFunctionsLessonPage />} />
            <Route path="/courses/cs/intro-to-programming/lists-arrays" element={<CSIntroProgListsArraysLessonPage />} />
            <Route path="/courses/cs/intro-to-programming/strings-text-processing" element={<CSIntroProgStringsLessonPage />} />
            <Route path="/courses/cs/intro-to-programming/debugging-error-handling" element={<CSIntroProgDebuggingLessonPage />} />
            <Route path="/courses/cs/intro-to-programming/program-design-pseudocode" element={<CSIntroProgDesignLessonPage />} />
            <Route path="/courses/cs/intro-to-programming" element={<CSIntroToProgrammingPathPage />} />
            <Route path="/courses/cs/python" element={<PythonPathPage />} />
            <Route path="/courses/cs/javascript/intro" element={<JSIntroLessonPage />} />
            <Route path="/courses/cs/javascript/syntax" element={<JSSyntaxLessonPage />} />
            <Route path="/courses/cs/javascript/variables" element={<JSVariablesLessonPage />} />
            <Route path="/courses/cs/javascript/operators" element={<JSOperatorsExpressionsLessonPage />} />
            <Route path="/courses/cs/javascript/console-io" element={<JSConsoleIOLessonPage />} />
            <Route path="/courses/cs/javascript/control-flow" element={<JSControlFlowLessonPage />} />
            <Route path="/courses/cs/javascript/loops" element={<JSLoopsLessonPage />} />
            <Route path="/courses/cs/javascript/functions" element={<JSFunctionsLessonPage />} />
            <Route path="/courses/cs/javascript/arrays" element={<JSArraysLessonPage />} />
            <Route path="/courses/cs/javascript/objects" element={<JSObjectsLessonPage />} />
            <Route path="/courses/cs/javascript/strings" element={<JSStringsLessonPage />} />
            <Route path="/courses/cs/javascript/dom" element={<JSDomLessonPage />} />
            <Route path="/courses/cs/javascript/events" element={<JSEventsLessonPage />} />
            <Route path="/courses/cs/javascript" element={<JavaScriptPathPage />} />
            <Route path="/courses/cs/oop/intro" element={<OOPIntroLessonPage />} />
            <Route path="/courses/cs/oop/why-oop" element={<OOPWhyOOPLessonPage />} />
            <Route path="/courses/cs/oop/classes-objects" element={<OOPClassesObjectsLessonPage />} />
            <Route path="/courses/cs/oop/attributes-methods" element={<OOPAttributesMethodsLessonPage />} />
            <Route path="/courses/cs/oop/creating-objects"   element={<OOPCreatingObjectsLessonPage />} />
            <Route path="/courses/cs/oop/constructors"       element={<OOPConstructorsLessonPage />} />
            <Route path="/courses/cs/oop/encapsulation"     element={<OOPEncapsulationLessonPage />} />
            <Route path="/courses/cs/oop/inheritance"      element={<OOPInheritanceLessonPage />} />
            <Route path="/courses/cs/oop/polymorphism"    element={<OOPPolymorphismLessonPage />} />
            <Route path="/courses/cs/oop/abstraction"    element={<OOPAbstractionLessonPage />} />
            <Route path="/courses/cs/oop/composition-vs-inheritance" element={<OOPCompositionVsInheritanceLessonPage />} />
            <Route path="/courses/cs/oop/design-mistakes"           element={<OOPDesignMistakesLessonPage />} />
            <Route path="/courses/cs/oop/oop-in-real-software"     element={<OOPRealSoftwareLessonPage />} />
            <Route path="/courses/cs/oop/static-members"           element={<OOPStaticMembersLessonPage />} />
            <Route path="/courses/cs/oop/solid-principles"         element={<OOPSolidPrinciplesLessonPage />} />
            <Route path="/courses/cs/oop/design-patterns"          element={<OOPDesignPatternsLessonPage />} />
            <Route path="/courses/cs/oop/uml-class-diagrams"       element={<OOPUMLClassDiagramsLessonPage />} />
            <Route path="/courses/cs/oop" element={<OOPPathPage />} />
            <Route path="/courses/cs/data-structures/why-data-structures" element={<DSWhyDataStructuresLessonPage />} />
            <Route path="/courses/cs/data-structures/abstract-data-types" element={<DSAbstractDataTypesLessonPage />} />
            <Route path="/courses/cs/data-structures/linked-lists" element={<DSLinkedListsLessonPage />} />
            <Route path="/courses/cs/data-structures/stacks" element={<DSStacksLessonPage />} />
            <Route path="/courses/cs/data-structures/queues" element={<DSQueuesLessonPage />} />
            <Route path="/courses/cs/data-structures/hash-tables" element={<DSHashTablesLessonPage />} />
            <Route path="/courses/cs/data-structures/binary-trees" element={<DSBinaryTreesLessonPage />} />
            <Route path="/courses/cs/data-structures/binary-search-trees" element={<DSBinarySearchTreesLessonPage />} />
            <Route path="/courses/cs/data-structures/heaps" element={<DSHeapsLessonPage />} />
            <Route path="/courses/cs/data-structures/graphs" element={<DSGraphsLessonPage />} />
            <Route path="/courses/cs/data-structures/balanced-trees" element={<DSBalancedTreesLessonPage />} />
            <Route path="/courses/cs/data-structures/tries" element={<DSTriesLessonPage />} />
            <Route path="/courses/cs/data-structures" element={<DataStructuresPathPage />} />
            <Route path="/courses/cs/algorithms/what-is-an-algorithm" element={<AlgoWhatIsAnAlgorithmLessonPage />} />
            <Route path="/courses/cs/algorithms/basic-sorting" element={<AlgoBasicSortingLessonPage />} />
            <Route path="/courses/cs/algorithms/merge-quick-sort" element={<AlgoMergeQuickSortLessonPage />} />
            <Route path="/courses/cs/algorithms/binary-search" element={<AlgoBinarySearchLessonPage />} />
            <Route path="/courses/cs/algorithms/recursion-backtracking" element={<AlgoRecursionBacktrackingLessonPage />} />
            <Route path="/courses/cs/algorithms/bfs-dfs" element={<AlgoBFSDFSLessonPage />} />
            <Route path="/courses/cs/algorithms/shortest-paths" element={<AlgoShortestPathsLessonPage />} />
            <Route path="/courses/cs/algorithms/minimum-spanning-trees" element={<AlgoMinimumSpanningTreesLessonPage />} />
            <Route path="/courses/cs/algorithms/dynamic-programming" element={<AlgoDynamicProgrammingLessonPage />} />
            <Route path="/courses/cs/algorithms/greedy-algorithms" element={<AlgoGreedyAlgorithmsLessonPage />} />
            <Route path="/courses/cs/algorithms/divide-and-conquer" element={<AlgoDivideAndConquerLessonPage />} />
            <Route path="/courses/cs/algorithms" element={<AlgorithmsPathPage />} />
            <Route path="/courses/cs/computer-systems" element={<ComputerSystemsPathPage />} />
            <Route path="/courses/cs/operating-systems" element={<OperatingSystemsPathPage />} />
            <Route path="/courses/cs/databases" element={<DatabasesPathPage />} />
            <Route path="/courses/cs/computer-networks" element={<ComputerNetworksPathPage />} />
            <Route path="/courses/cs/software-engineering" element={<SoftwareEngineeringPathPage />} />
            <Route path="/courses/cs/programming-languages-compilers" element={<PLCPathPage />} />
            <Route path="/courses/cs/theory-of-computation" element={<TOCPathPage />} />
            <Route path="/courses/math/algebra-1/solving-linear-equations" element={<SolvingLinearEquationsPage />} />
            <Route path="/courses/math/algebra-1/linear-functions" element={<LinearFunctionsPage />} />
            <Route path="/courses/math/algebra-1/solving-graphing-inequalities" element={<SolvingGraphingInequalitiesPage />} />
            <Route path="/courses/math/algebra-1/systems-of-equations-inequalities" element={<SystemsOfEquationsPage />} />
            <Route path="/courses/math/algebra-1/exponents-exponential-functions" element={<ExponentsPage />} />
            <Route path="/courses/math/algebra-1/polynomials" element={<PolynomialsPage />} />
            <Route path="/courses/math/algebra-1/factoring" element={<FactoringPage />} />
            <Route path="/courses/math/algebra-1/quadratic-functions-equations" element={<QuadraticFunctionsPage />} />
            <Route path="/courses/math/algebra-1/rational-expressions-equations" element={<RationalExpressionsPage />} />
            <Route path="/courses/math/algebra-1/radicals-radical-functions" element={<RadicalsPage />} />
            <Route path="/courses/math/algebra-1" element={<Algebra1PathPage />} />
            <Route path="/courses/math/geometry/logic-proof" element={<LogicProofPage />} />
            <Route path="/courses/math/geometry/points-lines-planes" element={<PointsLinesPage />} />
            <Route path="/courses/math/geometry/segments-angles" element={<SegmentsAnglesPage />} />
            <Route path="/courses/math/geometry" element={<GeometryPathPage />} />
            <Route path="/courses/math/calculus-1" element={<MathCalc1PathPage />} />
            <Route path="/courses/math/linear-algebra" element={<MathLinearAlgebraPathPage />} />
            <Route path="/courses/math/multivariable-calculus" element={<MathMultivariableCalcPathPage />} />
            <Route path="/courses/math/precalculus" element={<MathPrecalculusPathPage />} />
            <Route path="/courses/math/calculus-2" element={<MathCalc2PathPage />} />
            <Route path="/courses/math/trigonometry" element={<MathTrigonometryPathPage />} />
            <Route path="/courses/math/algebra-2" element={<MathAlgebra2PathPage />} />
            <Route path="/courses/math/:courseSlug" element={<MathCoursePage />} />
            <Route path="/courses/physics/physics-1-mechanics-algebra-based" element={<PhysicsMechanicsPathPage />} />
            <Route path="/courses/physics/physics-2-electricity-magnetism-algebra-based" element={<PhysicsEM2AlgebraPathPage />} />
            <Route path="/courses/physics/physics-1-mechanics-calculus-based" element={<PhysicsMechanicsCalcPathPage />} />
            <Route path="/courses/physics/physics-2-electricity-magnetism-calculus-based" element={<PhysicsEM2CalcPathPage />} />
            <Route path="/courses/physics/modern-physics" element={<PhysicsModernPathPage />} />
            <Route path="/courses/physics/mathematical-methods-for-physics" element={<PhysicsMathMethodsPathPage />} />
            <Route path="/courses/physics/classical-mechanics" element={<PhysicsClassicalMechPathPage />} />
            <Route path="/courses/physics/thermodynamics" element={<PhysicsThermodynamicsPathPage />} />
            <Route path="/courses/physics/waves-oscillations" element={<PhysicsWavesPathPage />} />
            <Route path="/courses/physics/optics" element={<PhysicsOpticsPathPage />} />
            <Route path="/courses/physics/electricity-magnetism-1" element={<PhysicsEM1PathPage />} />
            <Route path="/courses/physics/electricity-magnetism-2" element={<PhysicsEM2PathPage />} />
            <Route path="/courses/physics/quantum-mechanics-1" element={<PhysicsQM1PathPage />} />
            <Route path="/courses/physics/quantum-mechanics-2" element={<PhysicsQM2PathPage />} />
            <Route path="/courses/physics/statistical-mechanics" element={<PhysicsStatMechPathPage />} />
            <Route path="/courses/physics/computational-physics" element={<PhysicsComputationalPathPage />} />
            <Route path="/courses/physics/:courseSlug" element={<PhysicsCoursePage />} />
            <Route path="/courses/cs/:courseSlug" element={<CSCoursePage />} />
            <Route path="/courses/finance/personal-finance/sequential" element={<PersonalFinanceSequentialPage />} />
            <Route path="/courses/finance/personal-finance/money-mindset/sequential" element={<MoneyMindsetSequentialPage />} />
            <Route path="/courses/finance/personal-finance/income-paychecks/sequential" element={<IncomePaychecksSequentialPage />} />
            <Route path="/courses/finance/personal-finance/budgeting-basics/sequential" element={<BudgetingBasicsSequentialPage />} />
            <Route path="/courses/finance/personal-finance/tracking-spending/sequential" element={<TrackingSpendingSequentialPage />} />
            <Route path="/courses/finance/personal-finance/saving-money/sequential" element={<SavingMoneySequentialPage />} />
            <Route path="/courses/finance/personal-finance/emergency-funds/sequential" element={<EmergencyFundsSequentialPage />} />
            <Route path="/courses/finance/personal-finance/banking-basics/sequential" element={<BankingBasicsSequentialPage />} />
            <Route path="/courses/finance/personal-finance/credit-cards/sequential" element={<CreditCardsSequentialPage />} />
            <Route path="/courses/finance/personal-finance/credit-scores-reports/sequential" element={<CreditScoresReportsSequentialPage />} />
            <Route path="/courses/finance/personal-finance/loans-and-debt/sequential" element={<LoansAndDebtSequentialPage />} />
            <Route path="/courses/finance/personal-finance/debt-repayment-strategies/sequential" element={<DebtRepaymentStrategiesSequentialPage />} />
            <Route path="/courses/finance/personal-finance/investing-basics/sequential" element={<InvestingBasicsSequentialPage />} />
            <Route path="/courses/finance/personal-finance/retirement-planning/sequential" element={<RetirementPlanningSequentialPage />} />
            <Route path="/courses/finance/personal-finance/taxes-insurance/sequential" element={<TaxesInsuranceSequentialPage />} />
            <Route path="/courses/finance/personal-finance" element={<PersonalFinancePathPage />} />
            <Route path="/courses/finance/crypto-digital-assets" element={<FinanceCryptoPathPage />} />
            <Route path="/courses/finance/real-estate-investing" element={<FinanceRealEstatePathPage />} />
            <Route path="/courses/finance/banking-financial-institutions" element={<FinanceBankingPathPage />} />
            <Route path="/courses/finance/financial-markets-institutions" element={<FinanceMarketsPathPage />} />
            <Route path="/courses/finance/portfolio-building-risk-management" element={<FinancePortfolioPathPage />} />
            <Route path="/courses/finance/bonds-fixed-income" element={<FinanceBondsPathPage />} />
            <Route path="/courses/finance/etfs-index-funds" element={<FinanceETFsPathPage />} />
            <Route path="/courses/finance/investing-foundations" element={<FinanceInvestingFoundationsPathPage />} />
            <Route path="/courses/finance/stock-market-basics" element={<FinanceStockMarketPathPage />} />
            <Route path="/courses/finance/behavioral-finance" element={<FinanceBehavioralPathPage />} />
            <Route path="/courses/finance/financial-literacy-budgeting" element={<FinanceFinancialLiteracyPathPage />} />
            <Route path="/courses/finance/:courseSlug" element={<FinanceCoursePage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </AppProvider>
    </BrowserRouter>
  );
}
