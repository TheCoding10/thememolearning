import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext.jsx';
import { ACTIONS } from '../context/appReducer.js';
import { HEART_TOKEN_COST } from '../data/constants.js';
import { LESSONS_LIST, LESSON_EXAMPLES, LESSON_PRACTICE, LESSON_QUIZZES, QUIZ_QUESTIONS } from '../data/logicProofData.js';

const LESSON_CONTENT = {
  1: {
    badge: 'Core Concept', badgeBg: '#dbeafe', badgeColor: '#1d4ed8',
    intro: 'Logic is the study of valid reasoning. In geometry, every proof is a chain of logical statements, each justified by a definition, postulate, or theorem. Logic gives us the language and rules to build those chains correctly.',
    paragraphs: [
      'A statement (proposition) is any sentence with a definite truth value - either TRUE or FALSE, never both. Questions, commands, and open sentences (like "x + 3 = 7" with no given value of x) are not statements. In geometry, statements include definitions, postulates, and theorems - all have fixed truth values within the system.',
      'Compound statements combine simple statements using logical connectives. The CONJUNCTION (p ∧ q, "AND") is true only when both components are true. The DISJUNCTION (p ∨ q, "OR") is true when at least one component is true. The NEGATION (~p, "NOT") flips the truth value. These three operations, combined with truth tables, allow us to determine the truth value of any compound statement.',
      'De Morgan\'s Laws connect negation with conjunction and disjunction: ~(p ∧ q) ≡ ~p ∨ ~q, and ~(p ∨ q) ≡ ~p ∧ ~q. These laws are essential for writing the negation of compound geometric statements. A tautology (always true) and contradiction (always false) are the extreme cases of compound statements.',
    ],
    greenTitle: '✅ Logic fundamentals:',
    greenItems: ['Statement: sentence with definite truth value (T or F)', 'Conjunction (AND): true only when BOTH are true', 'Disjunction (OR): false only when BOTH are false', 'De Morgan: ~(p∧q) ≡ ~p∨~q and ~(p∨q) ≡ ~p∧~q'],
    redTitle: '❌ Logic errors:',
    redItems: ['"x+3=7" is a statement (WRONG - no truth value without x)', 'p∧q is true when at least one is true (WRONG - need BOTH)', '~(p∧q) = ~p∧~q (WRONG - De Morgan gives ~p∨~q)', 'Confusing tautology (always T) with contradiction (always F)'],
    visualIcon: '🧠', visualTitle: 'Truth table for p ∧ q and p ∨ q',
    visualEquation: 'T∧T=T, T∧F=F, F∧T=F, F∧F=F | T∨T=T, T∨F=T, F∨T=T, F∨F=F',
    visualBody: 'AND requires both. OR requires at least one. These two rules govern all compound logical reasoning.',
    insightTitle: 'Logic is the grammar of mathematical proof',
    insightBody: 'Every step in a geometric proof is a statement, and every connection between steps is a logical rule. Mastering AND, OR, NOT, and their truth tables means you understand the foundation of ALL proofs in geometry - not just the ones in this unit.',
  },
  2: {
    badge: 'Conditional Statements', badgeBg: '#d1fae5', badgeColor: '#065f46',
    intro: 'A conditional statement "If p, then q" (p → q) is the fundamental building block of geometric reasoning. The hypothesis (p) is the given condition; the conclusion (q) is what follows. A conditional is false only when the hypothesis is true but the conclusion is false.',
    paragraphs: [
      'Almost every geometric theorem is a conditional: "If two lines are parallel, then alternate interior angles are congruent." "If a triangle is equilateral, then all angles are 60°." Identifying the hypothesis and conclusion in every theorem is the first step toward using that theorem correctly in a proof. The theorem applies only when the hypothesis is satisfied.',
      'The truth table for p → q has a key asymmetry: a false hypothesis makes the conditional true regardless of the conclusion (vacuous truth). This means "If 2+2=5, then the moon is made of cheese" is logically TRUE. While this seems odd, it preserves the logical consistency of the system. In geometry, you never actually have false hypotheses in proofs - you only apply theorems when their hypotheses are satisfied.',
      'To disprove a conditional, one counterexample is sufficient - a specific case where the hypothesis is true but the conclusion is false. This is why counterexamples are so powerful in mathematics: they demolish universal claims instantly. When trying to decide if a statement is true, always attempt to find a counterexample before trying to prove it.',
    ],
    greenTitle: '✅ Conditional statement rules:',
    greenItems: ['p→q: hypothesis is p (the "if"), conclusion is q (the "then")', 'FALSE only when: p=T and q=F (broken promise)', 'False hypothesis → conditional is TRUE (vacuously)', 'One counterexample disproves any conditional'],
    redTitle: '❌ Conditional errors:',
    redItems: ['Confusing hypothesis and conclusion', 'Thinking a false conditional can have a false hypothesis', 'Needing many counterexamples to disprove (one is enough)', 'Assuming the converse is true because the original is'],
    visualIcon: '→', visualTitle: 'Truth table for p → q',
    visualEquation: 'T→T=T | T→F=F (only false case) | F→T=T | F→F=T',
    visualBody: 'The conditional fails (is false) ONLY when the hypothesis is true but the conclusion does not follow.',
    insightTitle: 'Every geometric theorem is a conditional',
    insightBody: 'When you use a theorem in a proof, you are applying a conditional: you verify the hypothesis (the Given matches the "if" part), and then the conclusion follows automatically. Seeing theorems as conditionals makes applying them in proofs mechanical and reliable.',
  },
  3: {
    badge: 'Converse, Inverse & Contrapositive', badgeBg: '#fef3c7', badgeColor: '#b45309',
    intro: 'Every conditional p → q has three related statements. The contrapositive (~q → ~p) is logically equivalent to the original. The converse (q → p) and inverse (~p → ~q) are equivalent to each other but NOT to the original.',
    paragraphs: [
      'The four forms: Original (p→q), Converse (q→p), Inverse (~p→~q), Contrapositive (~q→~p). To build each: converse swaps, inverse negates, contrapositive does both. The equivalence relationships are: Original ≡ Contrapositive, and Converse ≡ Inverse. These equivalences are not assumptions - they can be verified with truth tables.',
      'The most important application: since p→q ≡ ~q→~p, any proven theorem can also be used "in reverse" via its contrapositive. If "parallel lines → equal alternate interior angles" is true, then "unequal alternate interior angles → lines not parallel" is also true - it is the same theorem in contrapositive form. Recognising this expands your toolkit in proofs significantly.',
      'The most common error in all of logic: assuming the converse of a true statement is also true. "All squares are rectangles" is true, but "all rectangles are squares" is false. This error appears in everyday reasoning constantly ("if you study hard, you get an A" does not mean "if you got an A, you studied hard"). In geometry proofs, never use the converse of a theorem unless you have separately verified the converse is also true.',
    ],
    greenTitle: '✅ The four related conditionals:',
    greenItems: ['Converse: swap p and q → q→p', 'Inverse: negate both → ~p→~q', 'Contrapositive: swap AND negate → ~q→~p', 'Original ≡ Contrapositive (always)'],
    redTitle: '❌ Converse/contrapositive errors:',
    redItems: ['Assuming converse is true because original is (WRONG)', 'Confusing contrapositive with converse', 'Inverse swaps instead of negates (WRONG - inverse only negates)', 'Using converse of a theorem in a proof without verification'],
    visualIcon: '↔', visualTitle: 'Equivalence diagram',
    visualEquation: 'p→q ≡ ~q→~p | q→p ≡ ~p→~q | Original ≠ Converse',
    visualBody: 'The diagonal pairs are equivalent. The horizontal pairs (original/converse) are NOT equivalent in general.',
    insightTitle: 'Contrapositive = free extra theorem',
    insightBody: 'Every true theorem gives you a free contrapositive theorem. "Parallel lines → equal alt. interior angles" immediately gives "unequal alt. interior angles → lines not parallel" - at no extra proof cost. Always look for the contrapositive when the direct approach stalls in a proof.',
  },
  4: {
    badge: 'Biconditionals', badgeBg: '#ede9fe', badgeColor: '#7c3aed',
    intro: 'A biconditional p ↔ q ("p if and only if q") combines p→q AND q→p. It is true when both components have the same truth value. All geometric definitions are biconditionals - they work in both directions.',
    paragraphs: [
      'The biconditional p ↔ q is true in exactly two cases: when both p and q are true, or when both are false. It is false when they differ. The phrase "if and only if" (abbreviated "iff") signals a biconditional. In geometry, definitions always use "iff" implicitly - the definition applies exactly when all conditions are met, and all conditions hold exactly when the defined term applies.',
      'To write a valid biconditional from a conditional, both the conditional AND its converse must be true. If "squares are rectangles" (true) and "rectangles are squares" (false), no valid biconditional exists - the definition of square requires the right angle condition too. Always check BOTH directions before claiming a biconditional.',
      'The Laws of Detachment and Syllogism are the two fundamental deductive rules. Detachment: p→q and p give q. Syllogism: p→q and q→r give p→r. These two laws, applied repeatedly, are the engine of every geometric proof. Every chain of reasoning in a proof is ultimately a sequence of detachments and syllogisms, even when not stated explicitly.',
    ],
    greenTitle: '✅ Biconditional rules:',
    greenItems: ['p↔q true when p and q have SAME truth value', 'Requires BOTH p→q and q→p to be true', 'All geometric definitions are biconditionals', 'Law of Detachment: p→q and p → conclude q'],
    redTitle: '❌ Biconditional errors:',
    redItems: ['Writing p↔q when only one direction is true', 'p↔q false only when both differ - not just when p is false', 'Affirming the consequent (p→q, q → p is INVALID)', 'Denying the antecedent (p→q, ~p → ~q is INVALID)'],
    visualIcon: '↔', visualTitle: 'Biconditional truth table',
    visualEquation: 'T↔T=T | T↔F=F | F↔T=F | F↔F=T',
    visualBody: 'True when both match. False when they differ. Definitions in geometry satisfy this - both directions hold by definition.',
    insightTitle: 'Definitions are your most powerful proof tools',
    insightBody: 'Because definitions are biconditionals, they let you reason in BOTH directions. "M is the midpoint of AB" means AM = MB (forward direction). And AM = MB means M is the midpoint (backward direction). In any proof involving a midpoint, you use the backward direction to establish the midpoint definition applies, then the forward direction to conclude AM = MB.',
  },
  5: {
    badge: 'Inductive Reasoning', badgeBg: '#fee2e2', badgeColor: '#b91c1c',
    intro: 'Inductive reasoning observes patterns in specific cases and formulates a general conjecture. It is the way mathematicians discover theorems. However, inductive reasoning does NOT prove - a conjecture, no matter how many cases support it, requires deductive proof to become a theorem.',
    paragraphs: [
      'The process: observe cases, identify a pattern, state a conjecture as a general claim. For example, observing that triangle angle sums are always 180° for many specific triangles leads to the conjecture "The sum of interior angles of any triangle is 180°." This conjecture is correct - but the observation alone does not make it a theorem. Only a deductive proof (using postulates and properties) does.',
      'Counterexamples are the nemesis of conjectures. One specific case where the hypothesis holds but the conclusion fails immediately disproves a universal conjecture. This is the power of counterexamples: while proving requires establishing truth for ALL cases, disproving requires only ONE failure. Always search for counterexamples before investing time in a proof.',
      'Number sequences and geometric patterns are the most common settings for inductive reasoning in geometry. Arithmetic sequences (constant difference), geometric sequences (constant ratio), and quadratic sequences (constant second difference) each have formulas for the nth term. Recognising the type of sequence and writing the general formula is itself a form of inductive reasoning.',
    ],
    greenTitle: '✅ Inductive reasoning:',
    greenItems: ['Observe specific cases → identify pattern → conjecture', 'One counterexample DISPROVES a conjecture', 'Conjecture ≠ theorem - proof is still required', 'Arithmetic nth term: aₙ = a₁+(n−1)d'],
    redTitle: '❌ Inductive reasoning errors:',
    redItems: ['Treating a conjecture as proven because many cases work', 'Needing multiple counterexamples (one is enough)', 'Confusing inductive (pattern-based) with deductive (rule-based)', 'Declaring a theorem prime without exhausting all cases'],
    visualIcon: '🔍', visualTitle: 'Inductive reasoning process',
    visualEquation: 'Cases → Pattern → Conjecture → (PROOF needed) → Theorem',
    visualBody: 'Inductive reasoning generates conjectures. Deductive reasoning proves them. Both are essential to mathematics.',
    insightTitle: 'Inductive reasoning discovers; deductive reasoning proves',
    insightBody: 'Mathematicians use inductive reasoning to find what might be true, then deductive reasoning to prove it actually is. The interior angle sum formula (n−2)·180° was observed inductively for specific polygons, then proved deductively by dividing the polygon into triangles. Both steps are indispensable.',
  },
  6: {
    badge: 'Deductive Reasoning', badgeBg: '#f0f9ff', badgeColor: '#0369a1',
    intro: 'Deductive reasoning uses accepted facts (definitions, postulates, theorems) to reach guaranteed conclusions. If the premises are true and the argument is valid, the conclusion MUST be true. This is the foundation of every geometric proof.',
    paragraphs: [
      'The Law of Detachment (Modus Ponens): given p→q is true and p is true, q must be true. This is the most basic rule of deductive inference. Every time you apply a theorem in a proof - "since AB ∥ CD (p), alternate interior angles are congruent (q)" - you are applying the Law of Detachment. The theorem is p→q; the given information establishes p; the conclusion q follows automatically.',
      'The Law of Syllogism chains two conditionals: if p→q and q→r, then p→r. This is how long proof chains work - each theorem connects to the next, and the chain carries the reasoning from the Given to the Prove. A proof with five steps is really five applications of detachment or syllogism, each citing the specific theorem or definition providing the conditional.',
      'Invalid argument forms cause proof errors. Affirming the Consequent (p→q, q, therefore p) and Denying the Antecedent (p→q, ~p, therefore ~q) are the two most common invalid forms. Both appear in everyday reasoning and are intuitively tempting but logically wrong. Recognising them prevents a large class of proof errors.',
    ],
    greenTitle: '✅ Deductive reasoning laws:',
    greenItems: ['Detachment: p→q and p → conclude q', 'Syllogism: p→q and q→r → conclude p→r', 'Both guarantee conclusions when premises are true', 'Indirect proof: assume ~(Prove), derive contradiction, conclude Prove'],
    redTitle: '❌ Invalid argument forms:',
    redItems: ['Affirming consequent: p→q, q → p (INVALID)', 'Denying antecedent: p→q, ~p → ~q (INVALID)', 'Applying syllogism to non-matching middle terms', 'Using inductive reasoning where deductive proof is needed'],
    visualIcon: '⚙️', visualTitle: 'Laws of Deductive Reasoning',
    visualEquation: 'Detachment: [p→q, p] → q | Syllogism: [p→q, q→r] → p→r',
    visualBody: 'Both laws guarantee truth. Detachment applies a rule to a fact. Syllogism chains two rules into one longer rule.',
    insightTitle: 'Every proof step uses Detachment or Syllogism',
    insightBody: 'When you write a proof step and its reason, you are applying Detachment: the reason is p→q (the theorem), the previous statements establish p (the hypothesis), and the new statement is q (the conclusion). Seeing this structure in every step makes proof-writing systematic rather than mysterious.',
  },
  7: {
    badge: 'Properties & Justifications', badgeBg: '#ecfdf5', badgeColor: '#059669',
    intro: 'Geometric proofs require a specific vocabulary of justifications: Properties of Equality (reflexive, symmetric, transitive, addition, subtraction, multiplication, division, substitution), Properties of Congruence, postulates, and theorems. Every proof step cites exactly one of these.',
    paragraphs: [
      'Properties of Equality are the algebraic backbone of geometric proofs. The Reflexive Property (a = a) seems trivial but is essential when a figure appears in both triangles of a proof (a shared side or angle is congruent to itself). The Transitive Property (a=b and b=c → a=c) handles chains of equality. The Substitution Property replaces one expression with an equal one anywhere in an equation.',
      'The Segment Addition Postulate (B between A and C → AB+BC=AC) and Angle Addition Postulate (D inside ∠ABC → m∠ABD+m∠DBC=m∠ABC) are the two postulates used most frequently in early geometry proofs. They establish how lengths and angle measures combine. The definition of midpoint (AM=MB) and angle bisector (equal half-angles) are the most-used definitions.',
      'Postulates are accepted without proof and serve as the axioms of the system. Theorems have been proved and can be used as reasons in subsequent proofs. Understanding the hierarchy - definitions → postulates → theorems - is essential for knowing which reason is appropriate at each proof step. Using a theorem as a reason is only valid once that theorem has been established.',
    ],
    greenTitle: '✅ Key proof justifications:',
    greenItems: ['Reflexive: a=a (self-congruence, critical for shared sides)', 'Segment/Angle Addition Postulates', 'Definition of Midpoint: AM=MB; Angle Bisector: equal half-angles', 'Congruence Properties: Reflexive, Symmetric, Transitive'],
    redTitle: '❌ Justification errors:',
    redItems: ['Using "Algebra" or "Math" as a reason (must be specific property name)', 'Confusing postulate (no proof) with theorem (proved)', 'Using a theorem before it has been established in the course', 'Forgetting the Reflexive Property for shared sides in triangle proofs'],
    visualIcon: '📋', visualTitle: 'Property reference',
    visualEquation: 'Reflexive: a=a | Symmetric: a=b→b=a | Transitive: a=b,b=c→a=c',
    visualBody: 'These three properties of equality apply identically to congruence. They are the most-cited reasons in early geometric proofs.',
    insightTitle: 'One reason per statement - always',
    insightBody: 'Each statement in a two-column proof gets exactly ONE reason. If a step requires two properties (e.g., substitution AND addition), it must be broken into two separate steps. Combining steps without a reason for each is a proof error. Writing extra steps is never wrong; skipping steps always risks losing points.',
  },
  8: {
    badge: 'Two-Column Proof', badgeBg: '#fdf4ff', badgeColor: '#7c3aed',
    intro: 'A two-column proof presents geometric reasoning as a table of statements (left) and reasons (right). It begins with the Given, ends with exactly the Prove statement, and every intermediate step is justified by a definition, postulate, property, or theorem.',
    paragraphs: [
      'The structure is rigid by design: first line is the Given (reason: "Given"), last line is the Prove statement, and every line in between flows logically from previous lines. This rigidity is a feature, not a bug - it forces complete, unambiguous reasoning. A reader should be able to check each step independently without inferring missing logic.',
      'Planning before writing is essential. Start by marking the Given on the diagram. Identify what you need to prove. Work backwards from the Prove: "To establish this, I need..." Work forwards from the Given: "From this, I can conclude..." The meeting point of these two chains is where the proof connects. Only then start writing the formal two-column proof.',
      'Common proof patterns: (1) use the definition of midpoint or angle bisector to set two segments or angles equal, then use the Addition/Subtraction property to reach a new equality; (2) use supplementary/complementary definitions to write a sum equation, substitute known values, solve algebraically, cite the result; (3) use the Vertical Angles Theorem directly. Recognising these patterns by type makes proof-writing systematic.',
    ],
    greenTitle: '✅ Two-column proof structure:',
    greenItems: ['First line: Given information | Reason: Given', 'Last line: exactly the Prove statement', 'Every step cites one specific reason', 'Work both forwards (from Given) and backwards (from Prove)'],
    redTitle: '❌ Two-column proof errors:',
    redItems: ['Last statement does not match Prove exactly', 'Vague reasons: "by math" or "obvious"', 'Skipping steps - every inference needs its own line', 'Forgetting to mark the diagram before writing the proof'],
    visualIcon: '📝', visualTitle: 'Two-column proof format',
    visualEquation: 'Statement | Reason\nGiven info | Given\n... | ...\nProve statement | Final theorem/property',
    visualBody: 'The table format forces explicit justification of every step. No reasoning is implicit - everything is stated and cited.',
    insightTitle: 'Work backwards from the Prove',
    insightBody: '"To prove m∠A = 40°, I need m∠A + something = 80°, which means I need the bisector..." Working backwards reveals exactly what intermediate steps are needed. Then write the proof forwards. This backwards-then-forwards strategy prevents staring at a blank proof for minutes.',
  },
  9: {
    badge: 'Algebraic Proofs', badgeBg: '#fff7ed', badgeColor: '#c2410c',
    intro: 'Algebraic proofs use Properties of Equality as reasons to justify every algebraic manipulation. Instead of simply "doing the algebra," you name each property used - Distributive, Addition, Subtraction, Multiplication, Division, Substitution - making the reasoning explicit and verifiable.',
    paragraphs: [
      'The structure is identical to geometric proofs: Statement | Reason, starting with Given and ending with what was to be proved. The key difference is that the reasons are algebraic properties rather than geometric postulates or theorems. The Distributive Property justifies expanding brackets. The Addition/Subtraction Properties justify moving terms across an equation. The Division Property justifies dividing both sides.',
      'Mixed algebraic-geometric proofs are the most common type in geometry: a midpoint or angle bisector definition provides an equation, the Segment or Angle Addition Postulate provides a sum equation, substitution combines them, and then algebraic steps (with named properties) complete the solution. Every step - geometric and algebraic - must have an explicit reason.',
      'The most frequent error in algebraic proofs is combining two steps into one without naming both reasons. For example, going from "2x + 10 = 20" directly to "x = 5" skips the Subtraction Property (giving "2x = 10") and the Division Property (giving "x = 5"). Each manipulation must appear as its own step with its own property name.',
    ],
    greenTitle: '✅ Algebraic proof reasons:',
    greenItems: ['Distributive: a(b+c) = ab+ac', 'Addition/Subtraction Property of Equality', 'Multiplication/Division Property of Equality', 'Substitution Property: replace equal expressions'],
    redTitle: '❌ Algebraic proof errors:',
    redItems: ['"Algebra" as a reason (must name specific property)', 'Combining two steps into one row', 'Missing the Distributive step when expanding', 'Not verifying the solution in the original equation'],
    visualIcon: '🔢', visualTitle: 'Algebraic proof template',
    visualEquation: '2(3x−1)=16 | Given → 6x−2=16 | Distributive → x=3 | Division',
    visualBody: 'Every row names a specific property. No step is skipped. The reasons tell a complete story of the algebraic manipulation.',
    insightTitle: 'Name the property, not the operation',
    insightBody: 'Write "Division Property of Equality," not "divide both sides by 2." Write "Distributive Property," not "expand." Write "Addition Property of Equality," not "add 5 to both sides." The property name is the reason; the operation is implicit in the statement column.',
  },
  10: {
    badge: 'Proof Strategies', badgeBg: '#fef9c3', badgeColor: '#854d0e',
    intro: 'Geometric proofs come in five formats: two-column, paragraph, flow, indirect (contradiction), and coordinate. The logical content is the same in all formats - only the presentation differs. Choosing the right format for each proof type makes the reasoning clearest.',
    paragraphs: [
      'Coordinate proofs are powerful for proving properties of specific classes of figures. Place the figure strategically - one vertex at the origin, sides along the axes - and use variables to represent general dimensions. Then compute midpoints, distances, and slopes algebraically. The key: use variables, not specific numbers, so the proof applies to ALL figures of that type, not just one example.',
      'Indirect proof (proof by contradiction) shines when the direct approach is unclear but the negation of the conclusion quickly leads to an impossible situation. The template: assume ~(Prove), derive consequences using valid logic, arrive at a statement that contradicts a known truth (a postulate, theorem, or given), conclude the assumption was false, therefore the Prove is true.',
      'All proof formats require the same three elements: a clear statement of what is given, a clear statement of what is proved, and a complete logical chain connecting them. A proof without a clearly stated Given or Prove is incomplete. A chain with a missing logical link is invalid. Check all three elements before declaring a proof complete.',
    ],
    greenTitle: '✅ Proof strategy guide:',
    greenItems: ['Two-column: clearest format, best for beginners', 'Coordinate: best for distance/midpoint/slope claims', 'Indirect: best when negation leads quickly to contradiction', 'Paragraph: best for short, simple arguments'],
    redTitle: '❌ Proof strategy errors:',
    redItems: ['Coordinate proof with specific numbers (not general)', 'Indirect proof forgetting to state the assumption clearly', 'Paragraph proof omitting reasons for key steps', 'Choosing a proof format that obscures the key logical step'],
    visualIcon: '🗺️', visualTitle: 'Proof format decision guide',
    visualEquation: 'Angle/segment claim → Two-column | Distance/midpoint → Coordinate | Hard direct proof → Indirect',
    visualBody: 'The logical content is identical across formats. Choose the format that makes the reasoning most transparent for the specific problem.',
    insightTitle: 'Place figures conveniently for coordinate proofs',
    insightBody: 'In a coordinate proof, place one vertex at the origin (0,0) and align sides with the axes whenever possible. Use even-numbered variables (2a, 2b) so midpoints are integers. This strategic placement is not cheating - it is choosing the most convenient reference frame. Any placement works, but convenient placement makes the algebra much shorter.',
  },
};

const LESSON_VISUALS = {
  1:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#eff6ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#1e40af" fontFamily="sans-serif">Truth Tables: ∧ and ∨</text>
      <rect x={8} y={20} width={124} height={90} rx={6} fill="white" stroke="#93c5fd" strokeWidth={1.5}/>
      <text x={70} y={34} textAnchor="middle" fontSize={9} fontWeight={800} fill="#1d4ed8" fontFamily="sans-serif">p ∧ q  (AND)</text>
      {[['T','T','T','#166534','#dcfce7'],['T','F','F','#b91c1c','#fee2e2'],['F','T','F','#b91c1c','#fee2e2'],['F','F','F','#b91c1c','#fee2e2']].map(([p,q,r,tc,bg],i)=>(
        <g key={i}><rect x={10} y={38+i*17} width={120} height={15} rx={3} fill={bg}/>
        <text x={35} y={49+i*17} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{p}</text>
        <text x={70} y={49+i*17} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{q}</text>
        <text x={105} y={49+i*17} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{r}</text></g>
      ))}
      <rect x={148} y={20} width={124} height={90} rx={6} fill="white" stroke="#93c5fd" strokeWidth={1.5}/>
      <text x={210} y={34} textAnchor="middle" fontSize={9} fontWeight={800} fill="#1d4ed8" fontFamily="sans-serif">p ∨ q  (OR)</text>
      {[['T','T','T','#166534','#dcfce7'],['T','F','T','#166534','#dcfce7'],['F','T','T','#166534','#dcfce7'],['F','F','F','#b91c1c','#fee2e2']].map(([p,q,r,tc,bg],i)=>(
        <g key={i}><rect x={150} y={38+i*17} width={120} height={15} rx={3} fill={bg}/>
        <text x={175} y={49+i*17} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{p}</text>
        <text x={210} y={49+i*17} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{q}</text>
        <text x={245} y={49+i*17} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{r}</text></g>
      ))}
      <rect x={8} y={118} width={264} height={22} rx={5} fill="#fef3c7"/>
      <text x={140} y={133} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">De Morgan: ~(p∧q) ≡ ~p∨~q | ~(p∨q) ≡ ~p∧~q</text>
      <rect x={8} y={146} width={264} height={22} rx={5} fill="#dbeafe"/>
      <text x={140} y={161} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">Tautology: p∨~p = always T | Contradiction: p∧~p = always F</text>
      <rect x={8} y={174} width={264} height={22} rx={5} fill="#fee2e2"/>
      <text x={140} y={189} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">AND needs BOTH true | OR needs AT LEAST ONE true</text>
    </svg>
  ),
  2:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0fdf4"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Conditional p → q Truth Table</text>
      <rect x={8} y={20} width={264} height={90} rx={6} fill="white" stroke="#86efac" strokeWidth={1.5}/>
      <text x={50} y={34} textAnchor="middle" fontSize={8} fontWeight={800} fill="#374151" fontFamily="sans-serif">p</text>
      <text x={100} y={34} textAnchor="middle" fontSize={8} fontWeight={800} fill="#374151" fontFamily="sans-serif">q</text>
      <text x={200} y={34} textAnchor="middle" fontSize={8} fontWeight={800} fill="#374151" fontFamily="sans-serif">p → q</text>
      {[['T','T','T','TRUE - promise kept','#166534','#dcfce7'],
        ['T','F','F','FALSE - promise broken','#b91c1c','#fee2e2'],
        ['F','T','T','TRUE - vacuously','#059669','#d1fae5'],
        ['F','F','T','TRUE - vacuously','#059669','#d1fae5']].map(([p,q,r,note,tc,bg],i)=>(
        <g key={i}><rect x={10} y={38+i*17} width={260} height={15} rx={3} fill={bg}/>
        <text x={50} y={49+i*17} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{p}</text>
        <text x={100} y={49+i*17} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{q}</text>
        <text x={165} y={49+i*17} textAnchor="middle" fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{r}</text>
        <text x={250} y={49+i*17} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{note}</text></g>
      ))}
      <rect x={8} y={116} width={264} height={22} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={131} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ FALSE only when hypothesis is TRUE and conclusion is FALSE</text>
      <rect x={8} y={144} width={264} height={22} rx={5} fill="#fef3c7"/>
      <text x={140} y={159} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">One counterexample (T→F row) disproves any conditional</text>
      <rect x={8} y={172} width={264} height={22} rx={5} fill="#dbeafe"/>
      <text x={140} y={187} textAnchor="middle" fontSize={8} fontWeight={700} fill="#1d4ed8" fontFamily="sans-serif">p → q ≡ ~q → ~p (contrapositive always equivalent)</text>
    </svg>
  ),
  3:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fffbeb"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Four Related Conditionals</text>
      <rect x={8} y={20} width={264} height={24} rx={5} fill="#1d4ed8"/>
      <text x={140} y={36} textAnchor="middle" fontSize={10} fontWeight={700} fill="white" fontFamily="monospace">Original: p → q</text>
      {[['Converse','q → p','Swap p and q','Not necessarily equivalent','#059669','#d1fae5','52'],
        ['Inverse','~p → ~q','Negate both','Equivalent to converse','#b45309','#fef3c7','84'],
        ['Contrapositive','~q → ~p','Swap AND negate','ALWAYS equivalent to original','#7c3aed','#ede9fe','116']].map(([name,form,how,note,tc,bg,y])=>(
        <g key={name}>
          <rect x={8} y={Number(y)} width={264} height={26} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+13} fontSize={8} fontWeight={800} fill={tc} fontFamily="sans-serif">{name}:</text>
          <text x={90} y={Number(y)+13} fontSize={9} fontWeight={700} fill={tc} fontFamily="monospace">{form}</text>
          <text x={264} y={Number(y)+22} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{note}</text>
        </g>
      ))}
      <rect x={8} y={148} width={264} height={22} rx={5} fill="#166534"/>
      <text x={140} y={163} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">Original ≡ Contrapositive | Converse ≡ Inverse</text>
      <rect x={8} y={176} width={264} height={18} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={188} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ Converse is NOT equivalent to original - never assume it is!</text>
    </svg>
  ),
  4:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#faf5ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Biconditional and Logic Laws</text>
      <rect x={8} y={20} width={264} height={50} rx={6} fill="white" stroke="#c4b5fd" strokeWidth={1.5}/>
      <text x={140} y={34} textAnchor="middle" fontSize={9} fontWeight={800} fill="#7c3aed" fontFamily="sans-serif">p ↔ q  (p if and only if q)</text>
      {[['T↔T=T','T↔F=F','F↔T=F','F↔F=T']].map(([a,b,c,d])=>(
        <g key="bic">
          {[[a,'#dcfce7','#166534'],[b,'#fee2e2','#b91c1c'],[c,'#fee2e2','#b91c1c'],[d,'#dcfce7','#166534']].map(([v,bg,tc],i)=>(
            <g key={i}><rect x={10+i*64} y={42} width={60} height={22} rx={3} fill={bg}/>
            <text x={40+i*64} y={57} textAnchor="middle" fontSize={9} fontWeight={700} fill={tc} fontFamily="monospace">{v}</text></g>
          ))}
        </g>
      ))}
      <rect x={8} y={78} width={264} height={30} rx={5} fill="#dbeafe"/>
      <text x={140} y={91} textAnchor="middle" fontSize={8} fontWeight={800} fill="#1d4ed8" fontFamily="sans-serif">Law of Detachment (Modus Ponens)</text>
      <text x={140} y={103} textAnchor="middle" fontSize={8} fill="#1d4ed8" fontFamily="monospace">p→q is true + p is true → conclude q</text>
      <rect x={8} y={114} width={264} height={30} rx={5} fill="#d1fae5"/>
      <text x={140} y={127} textAnchor="middle" fontSize={8} fontWeight={800} fill="#166534" fontFamily="sans-serif">Law of Syllogism (Chain Rule)</text>
      <text x={140} y={139} textAnchor="middle" fontSize={8} fill="#166534" fontFamily="monospace">p→q and q→r → conclude p→r</text>
      <rect x={8} y={150} width={264} height={30} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={163} textAnchor="middle" fontSize={8} fontWeight={800} fill="#b91c1c" fontFamily="sans-serif">⚠ Invalid: Affirming Consequent</text>
      <text x={140} y={175} textAnchor="middle" fontSize={8} fill="#b91c1c" fontFamily="monospace">p→q + q → p  ✗ NEVER valid!</text>
    </svg>
  ),
  5:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff5f5"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Inductive Reasoning</text>
      <rect x={8} y={20} width={264} height={24} rx={5} fill="#b91c1c"/>
      <text x={140} y={36} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="sans-serif">Cases → Pattern → Conjecture → (Proof) → Theorem</text>
      {[['Observe','1+3=4=2², 1+3+5=9=3², 1+3+5+7=16=4²','#1d4ed8','#dbeafe','52'],
        ['Pattern','Sum of first n odd numbers = n²','#7c3aed','#ede9fe','82'],
        ['Conjecture','Stated as general claim','#b45309','#fef3c7','112'],
        ['Counterexample','1 example where p=T, q=F disproves it','#b91c1c','#fee2e2','142']].map(([lbl,val,tc,bg,y])=>(
        <g key={lbl}>
          <rect x={8} y={Number(y)} width={264} height={26} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+13} fontSize={7} fontWeight={700} fill={tc} fontFamily="sans-serif">{lbl}:</text>
          <text x={90} y={Number(y)+17} fontSize={7} fill={tc} fontFamily="sans-serif">{val}</text>
        </g>
      ))}
      <rect x={8} y={174} width={264} height={20} rx={5} fill="#fef3c7"/>
      <text x={140} y={188} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b45309" fontFamily="sans-serif">Conjecture ≠ Theorem - deductive proof is always required!</text>
    </svg>
  ),
  6:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#f0f9ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#0369a1" fontFamily="sans-serif">Deductive Reasoning Laws</text>
      <rect x={8} y={20} width={264} height={52} rx={6} fill="#dbeafe" stroke="#93c5fd" strokeWidth={1}/>
      <text x={140} y={34} textAnchor="middle" fontSize={9} fontWeight={800} fill="#1d4ed8" fontFamily="sans-serif">LAW OF DETACHMENT</text>
      <text x={140} y={48} textAnchor="middle" fontSize={8} fill="#1d4ed8" fontFamily="monospace">Premise 1: p → q  (true)</text>
      <text x={140} y={62} textAnchor="middle" fontSize={8} fill="#1d4ed8" fontFamily="monospace">Premise 2: p  (true)  →  Conclusion: q</text>
      <rect x={8} y={78} width={264} height={52} rx={6} fill="#d1fae5" stroke="#6ee7b7" strokeWidth={1}/>
      <text x={140} y={92} textAnchor="middle" fontSize={9} fontWeight={800} fill="#166534" fontFamily="sans-serif">LAW OF SYLLOGISM</text>
      <text x={140} y={106} textAnchor="middle" fontSize={8} fill="#166534" fontFamily="monospace">p → q  AND  q → r  →  Conclusion: p → r</text>
      <text x={140} y={120} textAnchor="middle" fontSize={7} fill="#166534" fontFamily="sans-serif">The middle link q drops out</text>
      <rect x={8} y={136} width={264} height={38} rx={6} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={150} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ INVALID FORMS (never use in proofs)</text>
      <text x={140} y={163} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="monospace">p→q, q → p  (Affirming Consequent) ✗</text>
      <text x={140} y={172} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="monospace">p→q, ~p → ~q  (Denying Antecedent) ✗</text>
      <rect x={8} y={180} width={264} height={16} rx={4} fill="#166534"/>
      <text x={140} y={191} textAnchor="middle" fontSize={7} fontWeight={700} fill="white" fontFamily="sans-serif">Deduction GUARANTEES truth when premises are true and form is valid</text>
    </svg>
  ),
  7:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#ecfdf5"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#166534" fontFamily="sans-serif">Properties Used in Proofs</text>
      {[['Reflexive','a = a  |  AB ≅ AB','Self-equality/congruence','#1d4ed8','#dbeafe','20'],
        ['Symmetric','a=b → b=a  |  AB≅CD → CD≅AB','Reverse equality','#7c3aed','#ede9fe','50'],
        ['Transitive','a=b, b=c → a=c','Chain equality','#059669','#d1fae5','80'],
        ['Addition','a=b → a+c=b+c','Add same to both sides','#b45309','#fef3c7','110'],
        ['Subtraction','a=b → a−c=b−c','Subtract same from both','#0369a1','#e0f2fe','140'],
        ['Division','a=b → a/c=b/c (c≠0)','Divide both sides','#b91c1c','#fee2e2','170']].map(([name,rule,note,tc,bg,y])=>(
        <g key={name}>
          <rect x={8} y={Number(y)} width={264} height={26} rx={4} fill={bg}/>
          <text x={14} y={Number(y)+13} fontSize={7} fontWeight={800} fill={tc} fontFamily="sans-serif">{name}:</text>
          <text x={75} y={Number(y)+13} fontSize={7} fontWeight={700} fill={tc} fontFamily="monospace">{rule}</text>
          <text x={264} y={Number(y)+23} textAnchor="end" fontSize={6} fill={tc} fontFamily="sans-serif">{note}</text>
        </g>
      ))}
    </svg>
  ),
  8:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fdf4ff"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#7c3aed" fontFamily="sans-serif">Two-Column Proof Structure</text>
      <rect x={8} y={20} width={264} height={22} rx={5} fill="#7c3aed"/>
      <text x={140} y={35} textAnchor="middle" fontSize={9} fontWeight={700} fill="white" fontFamily="sans-serif">Statement  |  Reason</text>
      {[['Given information','Given','#166534','#dcfce7'],
        ['Step 2 (from step 1)','Definition / Postulate','#1d4ed8','#dbeafe'],
        ['Step 3 (from step 2)','Property / Theorem','#7c3aed','#ede9fe'],
        ['...','...','#b45309','#fef3c7'],
        ['PROVE statement','Final theorem/property','#b91c1c','#fee2e2']].map(([s,r,tc,bg],i)=>(
        <g key={i}>
          <rect x={8} y={46+i*26} width={264} height={22} rx={4} fill={bg}/>
          <text x={14} y={61+i*26} fontSize={8} fontWeight={700} fill={tc} fontFamily="sans-serif">{s}</text>
          <text x={264} y={61+i*26} textAnchor="end" fontSize={8} fill={tc} fontFamily="sans-serif">{r}</text>
        </g>
      ))}
      <rect x={8} y={178} width={264} height={18} rx={4} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={191} textAnchor="middle" fontSize={7} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">Every step = one reason. No vague reasons. Last = Prove exactly.</text>
    </svg>
  ),
  9:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fff7ed"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#c2410c" fontFamily="sans-serif">Algebraic Proof Template</text>
      <rect x={8} y={20} width={264} height={20} rx={4} fill="#c2410c"/>
      <text x={140} y={34} textAnchor="middle" fontSize={8} fontWeight={700} fill="white" fontFamily="sans-serif">Given: 2(3x−1)=16   Prove: x=3</text>
      {[['2(3x−1) = 16','Given','#1d4ed8','#dbeafe'],
        ['6x − 2 = 16','Distributive Property','#7c3aed','#ede9fe'],
        ['6x = 18','Addition Property of Equality','#059669','#d1fae5'],
        ['x = 3','Division Property of Equality','#166534','#dcfce7']].map(([s,r,tc,bg],i)=>(
        <g key={i}>
          <rect x={8} y={44+i*28} width={264} height={24} rx={4} fill={bg}/>
          <text x={14} y={60+i*28} fontSize={8} fontWeight={700} fill={tc} fontFamily="monospace">{s}</text>
          <text x={264} y={60+i*28} textAnchor="end" fontSize={7} fill={tc} fontFamily="sans-serif">{r}</text>
        </g>
      ))}
      <rect x={8} y={160} width={264} height={32} rx={5} fill="#fee2e2" stroke="#fca5a5" strokeWidth={1}/>
      <text x={140} y={173} textAnchor="middle" fontSize={8} fontWeight={700} fill="#b91c1c" fontFamily="sans-serif">⚠ "Algebra" is NOT a valid reason</text>
      <text x={140} y={186} textAnchor="middle" fontSize={7} fill="#b91c1c" fontFamily="sans-serif">Name the specific property: Distributive, Addition, Division, etc.</text>
    </svg>
  ),
  10:(
    <svg width="100%" viewBox="0 0 280 200" style={{display:'block',borderRadius:8}}>
      <rect width="280" height="200" fill="#fef9c3"/>
      <text x={140} y={14} textAnchor="middle" fontSize={10} fontWeight={700} fill="#854d0e" fontFamily="sans-serif">Proof Types Decision Guide</text>
      {[['Two-Column','Angle/segment relationships, general geometry','Most common, clearest format','#1d4ed8','#dbeafe','20'],
        ['Coordinate','Distance, midpoint, slope, parallel/perp lines','Place vertex at origin; use variables','#7c3aed','#ede9fe','60'],
        ['Indirect','Hard direct proof; negation leads to contradiction','Assume ~Prove → contradiction → done','#b91c1c','#fee2e2','100'],
        ['Paragraph','Short proofs (2–4 steps)','All reasons still cited in prose','#059669','#d1fae5','140']].map(([type,use,tip,tc,bg,y])=>(
        <g key={type}>
          <rect x={8} y={Number(y)} width={264} height={34} rx={5} fill={bg}/>
          <text x={14} y={Number(y)+13} fontSize={8} fontWeight={800} fill={tc} fontFamily="sans-serif">{type}:</text>
          <text x={14} y={Number(y)+24} fontSize={7} fill={tc} fontFamily="sans-serif">Use: {use}</text>
          <text x={264} y={Number(y)+24} textAnchor="end" fontSize={6} fill={tc} fontFamily="sans-serif">Tip: {tip}</text>
        </g>
      ))}
      <rect x={8} y={180} width={264} height={16} rx={4} fill="#166534"/>
      <text x={140} y={191} textAnchor="middle" fontSize={7} fontWeight={700} fill="white" fontFamily="sans-serif">All formats have identical logical content - only presentation differs</text>
    </svg>
  ),
};

const CONFETTI_COLORS=['#2563eb','#f59e0b','#10b981','#7c3aed','#ef4444','#06b6d4'];

export default function LogicProofPage() {
  const {state,dispatch}=useAppContext();
  const hearts=state.profile.hearts;
  const tokens=state.profile.tokens;
  const maxHearts=state.profile.maxHearts??5;

  const [activeLesson,setActiveLesson]=useState(1);
  const [xp,setXp]=useState(0);
  const [activeExample,setActiveExample]=useState(0);
  const [equationStep,setEquationStep]=useState(0);
  const [practiceIdx,setPracticeIdx]=useState(0);
  const [selectedAnswer,setSelectedAnswer]=useState(null);
  const [practiceCorrect,setPracticeCorrect]=useState(0);
  const [xpPops,setXpPops]=useState([]);
  const [answerStreak,setAnswerStreak]=useState(0);
  const [completedLessons,setCompletedLessons]=useState(new Set());
  const [completedSections,setCompletedSections]=useState(new Set([0]));
  const [exampleComplete,setExampleComplete]=useState([false,false,false]);
  const [practiceDone,setPracticeDone]=useState(false);
  const [lessonQuizStarted,setLessonQuizStarted]=useState(false);
  const [lessonQuizIdx,setLessonQuizIdx]=useState(0);
  const [lessonQuizSelected,setLessonQuizSelected]=useState(null);
  const [lessonQuizScore,setLessonQuizScore]=useState(0);
  const [lessonQuizDone,setLessonQuizDone]=useState(false);
  const [heartShopOpen,setHeartShopOpen]=useState(false);
  const [showConfetti,setShowConfetti]=useState(false);
  const [quizModalOpen,setQuizModalOpen]=useState(false);
  const scrollRef=useRef(null);

  const cps=LESSON_PRACTICE[activeLesson]||LESSON_PRACTICE[1];
  const ces=LESSON_EXAMPLES[activeLesson]||LESSON_EXAMPLES[1];
  const li=LESSON_CONTENT[activeLesson]||LESSON_CONTENT[1];
  const cl=LESSONS_LIST.find(l=>l.id===activeLesson)||LESSONS_LIST[0];
  const clq=activeLesson===11?QUIZ_QUESTIONS:(LESSON_QUIZZES[activeLesson]||[]);

  function addXP(a){setXp(p=>p+a);const id=Date.now()+Math.random();setXpPops(p=>[...p,{id,amount:a}]);setTimeout(()=>setXpPops(p=>p.filter(x=>x.id!==id)),2000);}
  function loseHeart(){dispatch({type:ACTIONS.ADJUST_HEARTS,payload:{amount:-1}});}
  function buyHearts(){const add=Math.min(1,maxHearts-hearts);const cost=add*HEART_TOKEN_COST;if(add<=0||tokens<cost)return;dispatch({type:ACTIONS.ADJUST_HEARTS,payload:{amount:add}});dispatch({type:ACTIONS.ADJUST_TOKENS,payload:{amount:-cost}});setHeartShopOpen(false);}
  function selectLesson(id){if(hearts===0&&id!==activeLesson)return;setActiveLesson(id);setPracticeIdx(0);setSelectedAnswer(null);setActiveExample(0);setEquationStep(0);setPracticeDone(false);setExampleComplete([false,false,false]);setLessonQuizStarted(false);setLessonQuizIdx(0);setLessonQuizSelected(null);setLessonQuizScore(0);setLessonQuizDone(false);setQuizModalOpen(false);if(scrollRef.current)scrollRef.current.scrollTop=0;}
  function advanceStep(){const ex=ces[activeExample];if(equationStep<ex.steps.length-1){setEquationStep(s=>s+1);}else if(!exampleComplete[activeExample]){const u=[...exampleComplete];u[activeExample]=true;setExampleComplete(u);addXP(25);setCompletedSections(p=>new Set([...p,activeExample+10]));}}
  function handlePracticeAnswer(idx){if(selectedAnswer!==null||hearts===0)return;setSelectedAnswer(idx);const q=cps[practiceIdx];if(idx===q.answer){addXP(10+answerStreak*2);setPracticeCorrect(c=>c+1);setAnswerStreak(s=>s+1);}else{setAnswerStreak(0);}}
  function nextPractice(){if(practiceIdx<cps.length-1){setPracticeIdx(p=>p+1);setSelectedAnswer(null);}else{setPracticeDone(true);setCompletedSections(p=>new Set([...p,1,2]));addXP(50);}}
  function handleLessonQuizAnswer(idx){if(lessonQuizSelected!==null||hearts===0)return;setLessonQuizSelected(idx);const q=clq[lessonQuizIdx];const tk=`LP::lesson-${activeLesson}::q${lessonQuizIdx}::reward`;const hk=`LP::lesson-${activeLesson}::q${lessonQuizIdx}::penalty`;if(idx===q.answer){addXP(q.xp||20);setLessonQuizScore(s=>s+1);dispatch({type:ACTIONS.CLAIM_SEQUENTIAL_REWARD,payload:{key:tk,tokens:5}});}else if(!state.profile.rewardClaims?.[hk]){loseHeart();dispatch({type:ACTIONS.CLAIM_SEQUENTIAL_REWARD,payload:{key:hk}});}}
  function nextLessonQuizQuestion(){if(lessonQuizIdx<clq.length-1){setLessonQuizIdx(q=>q+1);setLessonQuizSelected(null);}else{const final=lessonQuizScore+(lessonQuizSelected===clq[lessonQuizIdx]?.answer?1:0);const passed=final>=(activeLesson===11?15:3);setLessonQuizDone(true);setQuizModalOpen(false);if(passed){setCompletedLessons(p=>new Set([...p,activeLesson]));setShowConfetti(true);setTimeout(()=>setShowConfetti(false),4000);}}}

  const dC=d=>d==='Easy'?'#16a34a':d==='Medium'?'#d97706':'#dc2626';
  const dB=d=>d==='Easy'?'#dcfce7':d==='Medium'?'#fef3c7':'#fee2e2';
  const eC=d=>d==='Basic'?'#059669':d==='Intermediate'?'#2563eb':'#7c3aed';
  const eB=d=>d==='Basic'?'#d1fae5':d==='Intermediate'?'#dbeafe':'#ede9fe';
  function aB(idx,correct,sel){const b={width:'100%',padding:'14px 18px',borderRadius:12,border:'2px solid #e5e7eb',background:'#fff',cursor:sel===null?'pointer':'default',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.95rem',fontWeight:600,color:'#1e293b',textAlign:'left',transition:'all 0.2s'};if(sel===null)return b;if(idx===correct)return{...b,background:'#dcfce7',borderColor:'#16a34a',color:'#14532d'};if(idx===sel&&idx!==correct)return{...b,background:'#fee2e2',borderColor:'#dc2626',color:'#7f1d1d'};return{...b,opacity:0.5};}
  const dots=Array.from({length:20},(_,i)=>({id:i,color:CONFETTI_COLORS[i%6],top:`${10+Math.random()*70}%`,left:`${5+Math.random()*90}%`,size:8+Math.round(Math.random()*6),delay:`${(Math.random()*2).toFixed(2)}s`}));
  const qpt=activeLesson===11?15:3;
  const qdp=lessonQuizScore>=qpt;
  const cp=cps[practiceIdx];
  const ce=ces[activeExample];
  const cq=clq[lessonQuizIdx];

  return(
    <div style={{fontFamily:'Plus Jakarta Sans, sans-serif',background:'#f1f5f9',minHeight:'100vh'}}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes fadeSlideUp{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @keyframes xpBurst{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-60px) scale(1.4)}}
        @keyframes stepReveal{from{opacity:0;transform:translateX(-16px)}to{opacity:1;transform:translateX(0)}}
        @keyframes celebPop{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-80px) scale(0.5)}}
        @keyframes scaleIn{from{opacity:0;transform:scale(0.8)}to{opacity:1;transform:scale(1)}}
        .lp-row:not([data-active="true"]):hover{background:#eff6ff!important}
        .lp-ans:hover{transform:scale(1.01);box-shadow:0 2px 8px rgba(37,99,235,.12)}
        .lp-step:hover{background:#1d4ed8!important}
        .lp-tab:hover{background:rgba(37,99,235,.08)!important}
      `}</style>

      <nav style={{position:'sticky',top:0,zIndex:200,background:'#fff',borderBottom:'1px solid #e5e7eb',padding:'0 20px',height:56,display:'flex',alignItems:'center',justifyContent:'space-between',boxShadow:'0 1px 4px rgba(0,0,0,0.06)',gap:12}}>
        <Link to="/courses/math/geometry" style={{textDecoration:'none',flexShrink:0}}>
          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <img src="/MEMOIMAGE.png" alt="MemoLearning" style={{width:32,height:32,objectFit:'contain',flexShrink:0}}/>
            <span style={{fontWeight:800,fontSize:'0.95rem',color:'#1e293b',letterSpacing:'-0.01em'}}>MemoLearning</span>
          </div>
        </Link>
        <div style={{display:'flex',alignItems:'center',gap:6,flexWrap:'nowrap',overflow:'hidden'}}>
          {[['🔥',state.profile.streak??0,'day streak','#e5e7eb'],['⚡',xp,'XP','#e5e7eb'],['🪙',tokens,'tokens','#f59e0b']].map(([icon,val,lbl,border])=>(
            <div key={lbl} style={{display:'flex',alignItems:'center',gap:5,border:`1.5px solid ${border}`,borderRadius:999,padding:'4px 11px',fontSize:'0.78rem',fontWeight:600,color:'#374151',background:'#fff',whiteSpace:'nowrap'}}>
              <span style={{fontSize:'0.9rem'}}>{icon}</span><span style={{fontWeight:700}}>{val}</span><span style={{color:'#94a3b8',fontWeight:500}}>{lbl}</span>
            </div>
          ))}
          <div style={{display:'flex',alignItems:'center',gap:4,border:`1.5px solid ${hearts===0?'#dc2626':'#fca5a5'}`,borderRadius:999,padding:'4px 11px',background:'#fff',whiteSpace:'nowrap'}}>
            {Array.from({length:maxHearts},(_,i)=><span key={i} style={{fontSize:'0.85rem',opacity:i<hearts?1:0.2}}>❤️</span>)}
          </div>
        </div>
        <div style={{width:32,height:32,borderRadius:'50%',background:'linear-gradient(135deg,#7c3aed,#4f46e5)',display:'flex',alignItems:'center',justifyContent:'center',color:'#fff',fontWeight:800,fontSize:'0.82rem',cursor:'pointer',flexShrink:0}}>P</div>
      </nav>

      <div style={{display:'flex',gap:24,padding:'24px',alignItems:'flex-start',maxWidth:1280,margin:'0 auto',width:'100%'}}>
        <div style={{width:230,flexShrink:0,position:'sticky',top:68,height:'fit-content'}}>
          <div style={{background:'#fff',borderRadius:16,border:'1px solid #e5e7eb',boxShadow:'0 2px 16px rgba(0,0,0,0.07)',padding:14,display:'flex',flexDirection:'column',gap:10}}>
            <Link to="/courses/math/geometry" style={{textDecoration:'none'}}>
              <button style={{width:'100%',padding:'9px 14px',background:'#f8fafc',border:'1px solid #e2e8f0',borderRadius:10,fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.82rem',fontWeight:600,color:'#475569',cursor:'pointer',textAlign:'left',display:'flex',alignItems:'center',gap:6}}>← Back to Dashboard</button>
            </Link>
            <div style={{background:'#f59e0b',borderRadius:12,padding:'13px 16px',display:'flex',alignItems:'center',justifyContent:'center',gap:10}}>
              <span style={{fontSize:'1.2rem'}}>🪙</span><span style={{fontWeight:800,fontSize:'1.5rem',color:'#fff'}}>{tokens}</span>
            </div>
            <button onClick={()=>setHeartShopOpen(true)} style={{background:hearts===0?'#dc2626':'#2563eb',borderRadius:12,padding:'11px 14px',display:'flex',alignItems:'center',gap:5,border:'none',cursor:'pointer',width:'100%'}}>
              <span style={{color:'#fff',fontWeight:700,fontSize:'0.85rem',marginRight:2}}>Hearts:</span>
              {Array.from({length:maxHearts},(_,i)=><span key={i} style={{fontSize:'0.88rem',opacity:i<hearts?1:0.25}}>❤️</span>)}
            </button>
            <div style={{fontWeight:700,fontSize:'0.95rem',color:'#1e293b',paddingTop:2}}>Topics</div>
            <div style={{display:'flex',flexDirection:'column',gap:5}}>
              {LESSONS_LIST.map((lesson,i)=>{
                const done=completedLessons.has(lesson.id),cur=activeLesson===lesson.id,locked=hearts===0&&!cur;
                return(
                  <div key={lesson.id} className={locked?'':'lp-row'} onClick={()=>selectLesson(lesson.id)} data-active={cur?'true':undefined}
                    style={{display:'flex',alignItems:'flex-start',gap:10,padding:'10px 12px',background:cur?'#2563eb':'#fff',border:`1px solid ${cur?'#2563eb':'#e5e7eb'}`,borderRadius:10,cursor:locked?'not-allowed':'pointer',opacity:locked?0.5:1,transition:'background 0.15s'}}>
                    <div style={{width:24,height:24,borderRadius:'50%',flexShrink:0,marginTop:1,display:'flex',alignItems:'center',justifyContent:'center',fontSize:locked?'0.65rem':'0.72rem',fontWeight:700,background:done?'#16a34a':cur?'rgba(255,255,255,0.25)':'#f1f5f9',color:done?'#fff':cur?'#fff':'#64748b'}}>
                      {locked?'🔒':done?'✓':i+1}
                    </div>
                    <div style={{flex:1,minWidth:0}}>
                      <div style={{fontSize:'0.78rem',fontWeight:cur?700:done?600:500,color:cur?'#fff':done?'#15803d':'#374151',lineHeight:1.35}}>{lesson.title}</div>
                      {locked&&<div style={{fontSize:'0.65rem',color:'#dc2626',fontWeight:600,marginTop:2}}>Locked - no hearts</div>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{flex:1,minWidth:0,background:'#fff',borderRadius:16,border:'1px solid #e5e7eb',boxShadow:'0 2px 16px rgba(0,0,0,0.07)',overflow:'hidden'}}>
          <div style={{height:4,background:'#e5e7eb'}}>
            <div style={{height:'100%',background:'#2563eb',width:`${Math.max(5,(completedLessons.size/LESSONS_LIST.length)*100)}%`,transition:'width 0.4s'}}/>
          </div>
          <div ref={scrollRef} style={{padding:'24px 32px',overflowY:'auto',maxHeight:'calc(100vh - 84px)'}}>
            <div style={{fontSize:'0.82rem',color:'#94a3b8',marginBottom:18}}>Geometry → Logic &amp; Proof → {cl.title}</div>
            <div style={{display:'flex',alignItems:'center',gap:12,marginBottom:32}}>
              <span style={{fontSize:'2rem'}}>🧠</span>
              <h1 style={{margin:0,fontSize:'1.9rem',fontWeight:800,color:'#1e293b'}}>{cl.title}</h1>
            </div>

            <div style={{background:'#fff',borderRadius:16,padding:32,boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',animation:'fadeSlideUp 0.5s ease both',marginBottom:32}}>
              <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}>
                <span style={{background:li.badgeBg,color:li.badgeColor,borderRadius:999,padding:'4px 14px',fontSize:'0.8rem',fontWeight:700}}>📖 {li.badge}</span>
                {completedSections.has(0)&&<span style={{background:'#dcfce7',color:'#16a34a',borderRadius:999,padding:'4px 10px',fontSize:'0.78rem',fontWeight:700}}>✓ Read</span>}
              </div>
              <h2 style={{margin:'0 0 8px',fontSize:'1.7rem',fontWeight:800,color:'#1e293b'}}>{cl.title==='Final Challenge Quiz'?'Final Challenge':cl.title}</h2>
              <p style={{margin:'0 0 20px',color:'#64748b',fontSize:'0.95rem'}}>{li.intro}</p>
              <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:24}}>
                <div>
                  {li.paragraphs.map((t,pi)=><p key={pi} style={{margin:'0 0 14px',color:'#374151',lineHeight:1.8,fontSize:'0.97rem'}}>{t}</p>)}
                  <div style={{background:'#f0fdf4',border:'1px solid #86efac',borderRadius:10,padding:'14px 16px',marginBottom:14}}>
                    <div style={{fontWeight:700,fontSize:'0.82rem',color:'#166534',marginBottom:8}}>{li.greenTitle}</div>
                    {li.greenItems.map(it=><div key={it} style={{fontFamily:'monospace',fontSize:'0.97rem',fontWeight:700,color:'#15803d',marginBottom:4}}>  • {it}</div>)}
                  </div>
                  <div style={{background:'#fef2f2',border:'1px solid #fca5a5',borderRadius:10,padding:'14px 16px'}}>
                    <div style={{fontWeight:700,fontSize:'0.82rem',color:'#991b1b',marginBottom:8}}>{li.redTitle}</div>
                    {li.redItems.map(it=><div key={it} style={{fontFamily:'monospace',fontSize:'0.97rem',fontWeight:700,color:'#dc2626',marginBottom:4}}>  • {it}</div>)}
                  </div>
                </div>
                <div>
                  <div style={{borderRadius:14,marginBottom:16,overflow:'hidden',border:'1px solid #e5e7eb'}}>{LESSON_VISUALS[activeLesson]||null}</div>
                  <div style={{background:'#fef9c3',border:'1px solid #fde047',borderRadius:10,padding:'14px 16px'}}>
                    <div style={{fontWeight:700,color:'#854d0e',fontSize:'0.85rem',marginBottom:6}}>💡 {li.insightTitle}</div>
                    <p style={{margin:0,color:'#713f12',fontSize:'0.9rem',lineHeight:1.7}}>{li.insightBody}</p>
                  </div>
                </div>
              </div>
            </div>

            {activeLesson!==11&&(
              <div style={{background:'#fff',borderRadius:16,padding:32,boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',marginBottom:32}}>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}>
                  <span style={{background:'#f0fdf4',color:'#15803d',borderRadius:999,padding:'4px 14px',fontSize:'0.8rem',fontWeight:700}}>📊 Step-by-Step Examples</span>
                </div>
                <div style={{display:'flex',gap:10,flexWrap:'wrap',marginBottom:20}}>
                  {ces.map((ex,idx)=>(
                    <button key={ex.title} className="lp-tab" onClick={()=>{setActiveExample(idx);setEquationStep(0);}}
                      style={{borderRadius:999,padding:'9px 16px',fontWeight:700,cursor:'pointer',fontSize:'0.88rem',border:idx===activeExample?`2px solid ${eC(ex.difficulty)}`:'1.5px solid #e5e7eb',background:idx===activeExample?eB(ex.difficulty):'#f8fafc',color:idx===activeExample?eC(ex.difficulty):'#475569',transition:'all 0.15s'}}>
                      {exampleComplete[idx]?'✓ ':''}{ex.title}
                    </button>
                  ))}
                </div>
                {ce&&(
                  <div style={{display:'grid',gridTemplateColumns:'260px 1fr',gap:20}}>
                    <div style={{borderRadius:16,background:eB(ce.difficulty),border:`1px solid ${eC(ce.difficulty)}33`,padding:22}}>
                      <div style={{color:eC(ce.difficulty),fontSize:'0.76rem',fontWeight:800,letterSpacing:'.08em',textTransform:'uppercase',marginBottom:8}}>Example Focus</div>
                      <div style={{color:'#0f172a',fontWeight:800,fontSize:'1.05rem',marginBottom:12}}>{ce.title}</div>
                      <div style={{display:'inline-block',background:'#fff',border:`1px solid ${eC(ce.difficulty)}40`,borderRadius:8,padding:'5px 12px',fontSize:'0.78rem',fontWeight:700,color:eC(ce.difficulty),marginBottom:12}}>{ce.difficulty}</div>
                      <div style={{marginTop:8,fontSize:'0.8rem',color:'#64748b'}}>Step {equationStep+1} of {ce.steps.length}</div>
                      <div style={{marginTop:6,height:4,background:'#e5e7eb',borderRadius:999,overflow:'hidden'}}>
                        <div style={{height:'100%',background:eC(ce.difficulty),width:`${((equationStep+1)/ce.steps.length)*100}%`,transition:'width 0.3s'}}/>
                      </div>
                    </div>
                    <div style={{display:'flex',flexDirection:'column'}}>
                      {ce.steps.slice(0,equationStep+1).map((step,si)=>(
                        <div key={si} style={{border:'1px solid #e5e7eb',borderRadius:14,padding:'16px 18px',background:'#fff',marginBottom:12,animation:'stepReveal 0.3s ease both'}}>
                          <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:10}}>
                            <div style={{width:26,height:26,borderRadius:999,background:'#eff6ff',color:'#2563eb',display:'grid',placeItems:'center',fontWeight:800,fontSize:'0.8rem',flexShrink:0}}>{si+1}</div>
                            <div style={{fontWeight:800,color:'#1f2937'}}>{step.label}</div>
                          </div>
                          <div style={{color:'#374151',lineHeight:1.8,fontSize:'0.94rem',whiteSpace:'pre-wrap'}}>{step.content}</div>
                        </div>
                      ))}
                      {equationStep<ce.steps.length-1?(
                        <button className="lp-step" onClick={advanceStep} style={{alignSelf:'flex-start',background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 22px',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:'0.88rem',fontWeight:700,cursor:'pointer',transition:'background 0.15s'}}>Next Step →</button>
                      ):(
                        <div style={{display:'flex',alignItems:'center',gap:10}}>
                          <div style={{background:'#dcfce7',border:'1px solid #86efac',borderRadius:12,padding:'10px 18px',fontWeight:700,color:'#166534',fontSize:'0.88rem'}}>✓ Example complete! +25 XP</div>
                          {activeExample<ces.length-1&&<button onClick={()=>{setActiveExample(activeExample+1);setEquationStep(0);}} style={{background:'#f8fafc',border:'1px solid #e5e7eb',borderRadius:12,padding:'10px 16px',fontWeight:700,color:'#475569',cursor:'pointer',fontSize:'0.88rem'}}>Next Example →</button>}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeLesson!==11&&(
              <div style={{background:'#fff',borderRadius:16,padding:32,boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',marginBottom:32}}>
                <div style={{display:'flex',alignItems:'center',gap:10,marginBottom:18}}>
                  <span style={{background:'#fef3c7',color:'#b45309',borderRadius:999,padding:'4px 14px',fontSize:'0.8rem',fontWeight:700}}>✏️ Practice Check</span>
                </div>
                {practiceDone?(
                  <div style={{background:'#f0fdf4',border:'1px solid #86efac',borderRadius:14,padding:24,textAlign:'center',animation:'scaleIn 0.3s ease'}}>
                    <div style={{fontSize:'2rem',marginBottom:8}}>🎉</div>
                    <div style={{fontWeight:800,color:'#166534',fontSize:'1.1rem',marginBottom:6}}>Practice Complete!</div>
                    <div style={{color:'#475569',fontSize:'0.92rem'}}>You answered {practiceCorrect} of {cps.length} correctly. +50 XP</div>
                  </div>
                ):cp?(
                  <>
                    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:12,marginBottom:16,flexWrap:'wrap'}}>
                      <div style={{color:'#64748b',fontWeight:600,fontSize:'0.9rem'}}>Question {practiceIdx+1} of {cps.length}</div>
                      <div style={{background:dB(cp.difficulty),color:dC(cp.difficulty),borderRadius:999,padding:'5px 12px',fontSize:'0.78rem',fontWeight:800}}>{cp.difficulty}</div>
                    </div>
                    <div style={{background:'#f8fafc',border:'1px solid #e5e7eb',borderRadius:14,padding:'18px 20px',fontWeight:800,fontSize:'1.02rem',color:'#0f172a',marginBottom:14}}>{cp.question}</div>
                    <div style={{display:'grid',gap:10}}>
                      {cp.choices.map((opt,idx)=>(
                        <button key={opt} className="lp-ans" onClick={()=>handlePracticeAnswer(idx)} style={aB(idx,cp.answer,selectedAnswer)}>{opt}</button>
                      ))}
                    </div>
                    {selectedAnswer!==null&&(
                      <div style={{marginTop:16,borderRadius:14,padding:'16px 18px',background:selectedAnswer===cp.answer?'#f0fdf4':'#fef2f2',border:`1px solid ${selectedAnswer===cp.answer?'#86efac':'#fca5a5'}`,animation:'fadeSlideUp 0.3s ease'}}>
                        <div style={{fontWeight:800,color:selectedAnswer===cp.answer?'#166534':'#b91c1c',marginBottom:6}}>{selectedAnswer===cp.answer?'✅ Correct!':'❌ Review the reasoning'}</div>
                        <div style={{color:'#334155',lineHeight:1.7,fontSize:'0.94rem'}}>{cp.explanation}</div>
                        <button onClick={nextPractice} style={{marginTop:14,background:'#2563eb',color:'#fff',border:'none',borderRadius:12,padding:'11px 18px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'0.88rem'}}>{practiceIdx<cps.length-1?'Next Practice →':'Finish Practice'}</button>
                      </div>
                    )}
                  </>
                ):null}
              </div>
            )}

            <div style={{background:'#fff',borderRadius:20,padding:'36px 32px',boxShadow:'0 2px 16px rgba(0,0,0,0.07)',border:'1px solid #e5e7eb',marginBottom:32,textAlign:'center'}}>
              {lessonQuizDone?(
                <div style={{animation:'scaleIn 0.3s ease'}}>
                  <div style={{fontSize:'3rem',marginBottom:12}}>{qdp?'🏆':'📚'}</div>
                  <div style={{background:qdp?'#ede9fe':'#fee2e2',color:qdp?'#7c3aed':'#b91c1c',borderRadius:999,display:'inline-block',padding:'4px 14px',fontSize:'0.8rem',fontWeight:700,marginBottom:14}}>{activeLesson===11?'🏆 Final Quiz':'🗒️ Lesson Quiz'}</div>
                  <div style={{fontSize:'1.5rem',fontWeight:800,color:'#0f172a',marginBottom:8}}>{qdp?'Quiz Passed!':'Keep Practicing!'}</div>
                  <div style={{color:'#64748b',fontSize:'0.95rem',marginBottom:6}}>You scored <strong style={{color:'#0f172a'}}>{lessonQuizScore}</strong> out of <strong style={{color:'#0f172a'}}>{clq.length}</strong></div>
                  <div style={{color:'#64748b',fontSize:'0.88rem',marginBottom:24}}>{qdp?'Great work - lesson unlocked! ✓':`Score ${qpt} or higher to earn your lesson checkmark ✓`}</div>
                  <button onClick={()=>{setLessonQuizStarted(false);setLessonQuizIdx(0);setLessonQuizSelected(null);setLessonQuizScore(0);setLessonQuizDone(false);}} style={{background:'linear-gradient(135deg,#2563eb,#1d4ed8)',color:'#fff',border:'none',borderRadius:999,padding:'14px 32px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'0.95rem',boxShadow:'0 4px 16px rgba(37,99,235,0.35)'}}>Retry Quiz →</button>
                </div>
              ):(
                <>
                  <div style={{fontSize:'3.2rem',marginBottom:14}}>{activeLesson===11?'🏆':'📝'}</div>
                  <div style={{background:'#ede9fe',color:'#7c3aed',borderRadius:999,display:'inline-block',padding:'4px 14px',fontSize:'0.8rem',fontWeight:700,marginBottom:16}}>{activeLesson===11?'🏆 Final Challenge Quiz':'🗒️ Lesson Quiz'}</div>
                  <div style={{fontSize:'1.55rem',fontWeight:800,color:'#0f172a',marginBottom:10}}>{activeLesson===11?'Logic & Proof Final Quiz':`${cl.title} Quiz`}</div>
                  <div style={{color:'#64748b',fontSize:'0.93rem',marginBottom:6}}>{activeLesson===11?'20 questions covering all Logic & Proof topics':`${clq.length} questions on ${cl.title}`}</div>
                  <div style={{color:'#64748b',fontSize:'0.88rem',marginBottom:28}}>Score {qpt}/{clq.length} or higher to earn your lesson checkmark ✓</div>
                  <button onClick={()=>{setLessonQuizStarted(true);setQuizModalOpen(true);}} style={{background:'linear-gradient(135deg,#2563eb,#1d4ed8)',color:'#fff',border:'none',borderRadius:999,padding:'15px 36px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'1rem',boxShadow:'0 4px 20px rgba(37,99,235,0.4)'}}>Start Quiz →</button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {quizModalOpen&&cq&&(
        <div style={{position:'fixed',inset:0,zIndex:800,background:'linear-gradient(135deg,#1e3a8a 0%,#2563eb 55%,#1d4ed8 100%)',display:'flex',flexDirection:'column',fontFamily:'Plus Jakarta Sans, sans-serif'}}>
          <div style={{display:'flex',alignItems:'center',padding:'14px 20px',flexShrink:0}}>
            <button onClick={()=>{setQuizModalOpen(false);setLessonQuizStarted(false);setLessonQuizIdx(0);setLessonQuizSelected(null);setLessonQuizScore(0);}} style={{width:36,height:36,borderRadius:'50%',background:'rgba(255,255,255,0.18)',border:'none',color:'#fff',cursor:'pointer',fontSize:'1.1rem',fontWeight:800,display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0}}>✕</button>
            <div style={{flex:1,margin:'0 16px',height:6,borderRadius:999,background:'rgba(255,255,255,0.25)',overflow:'hidden'}}>
              <div style={{height:'100%',borderRadius:999,background:'#fff',width:`${(lessonQuizIdx/clq.length)*100}%`,transition:'width 0.4s'}}/>
            </div>
            <div style={{display:'flex',gap:8,flexShrink:0}}>
              <div style={{background:'rgba(255,255,255,0.15)',borderRadius:999,padding:'5px 12px',display:'flex',alignItems:'center',gap:5}}><span>🪙</span><span style={{color:'#fff',fontWeight:700,fontSize:'0.9rem'}}>{tokens}</span></div>
              <div style={{background:'rgba(255,255,255,0.15)',borderRadius:999,padding:'5px 12px',display:'flex',alignItems:'center',gap:5}}><span>❤️</span><span style={{color:'#fff',fontWeight:700,fontSize:'0.9rem'}}>{hearts}</span></div>
            </div>
          </div>
          <div style={{flex:1,display:'flex',flexDirection:'column',alignItems:'center',justifyContent:'center',padding:'24px 20px 40px'}}>
            <div style={{width:'100%',maxWidth:580}}>
              <div style={{textAlign:'center',color:'rgba(255,255,255,0.7)',fontSize:'0.75rem',fontWeight:700,letterSpacing:'0.12em',textTransform:'uppercase',marginBottom:18}}>Question {lessonQuizIdx+1} of {clq.length}</div>
              <div style={{textAlign:'center',color:'#fff',fontWeight:800,fontSize:'1.28rem',lineHeight:1.5,marginBottom:34}}>{cq.question}</div>
              <div style={{display:'flex',flexDirection:'column',gap:12}}>
                {cq.choices.map((opt,idx)=>{
                  const ltrs=['A','B','C','D'];
                  let bg='#fff',bc='transparent',tc='#1e293b',lb='#f1f5f9',lc='#475569';
                  if(lessonQuizSelected!==null){if(idx===cq.answer){bg='#dcfce7';bc='#16a34a';tc='#14532d';lb='#16a34a';lc='#fff';}else if(idx===lessonQuizSelected){bg='#fee2e2';bc='#dc2626';tc='#7f1d1d';lb='#dc2626';lc='#fff';}else{bg='rgba(255,255,255,0.55)';tc='#475569';}}
                  return(<button key={idx} onClick={()=>handleLessonQuizAnswer(idx)} disabled={lessonQuizSelected!==null} style={{display:'flex',alignItems:'center',gap:14,background:bg,border:`2px solid ${bc}`,borderRadius:14,padding:'16px 20px',cursor:lessonQuizSelected!==null?'default':'pointer',textAlign:'left',transition:'all 0.2s',width:'100%',fontFamily:'Plus Jakarta Sans, sans-serif'}}>
                    <div style={{width:32,height:32,borderRadius:'50%',background:lb,color:lc,display:'flex',alignItems:'center',justifyContent:'center',fontWeight:800,fontSize:'0.85rem',flexShrink:0}}>{ltrs[idx]}</div>
                    <span style={{fontWeight:600,fontSize:'0.97rem',color:tc,lineHeight:1.4}}>{opt}</span>
                  </button>);
                })}
              </div>
              {lessonQuizSelected!==null&&(<div style={{marginTop:24,textAlign:'center',animation:'fadeSlideUp 0.25s ease'}}>
                <button onClick={nextLessonQuizQuestion} style={{background:'#fff',color:'#1d4ed8',border:'none',borderRadius:999,padding:'14px 40px',fontFamily:'Plus Jakarta Sans, sans-serif',fontWeight:800,cursor:'pointer',fontSize:'1rem',boxShadow:'0 4px 16px rgba(0,0,0,0.2)'}}>{lessonQuizIdx<clq.length-1?'Next →':'Finish Quiz'}</button>
              </div>)}
            </div>
          </div>
        </div>
      )}

      {heartShopOpen&&(
        <div onClick={()=>setHeartShopOpen(false)} style={{position:'fixed',inset:0,background:'rgba(0,0,0,0.45)',zIndex:500,display:'flex',alignItems:'center',justifyContent:'center',padding:20}}>
          <div onClick={e=>e.stopPropagation()} style={{background:'#fff',borderRadius:20,padding:'28px 24px',maxWidth:400,width:'100%',boxShadow:'0 24px 64px rgba(0,0,0,0.22)',animation:'scaleIn 0.25s ease',fontFamily:'Plus Jakarta Sans, sans-serif'}}>
            <div style={{textAlign:'center',marginBottom:20}}><div style={{fontSize:48,marginBottom:10,lineHeight:1}}>❤️</div><h2 style={{margin:0,fontSize:22,fontWeight:800,color:'#111827'}}>Heart Shop</h2><p style={{margin:'6px 0 0',color:'#6b7280',fontSize:13}}>Restore your hearts to keep playing.</p></div>
            <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12,marginBottom:14}}>
              <div style={{background:'#eff6ff',border:'1px solid #bfdbfe',borderRadius:14,padding:'14px 16px',textAlign:'center'}}><div style={{color:'#6b7280',fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'.07em',marginBottom:6}}>Current Hearts</div><div style={{color:'#1d4ed8',fontSize:26,fontWeight:800}}>{hearts}/{maxHearts}</div></div>
              <div style={{background:'#fff7ed',border:'1px solid #fed7aa',borderRadius:14,padding:'14px 16px',textAlign:'center'}}><div style={{color:'#6b7280',fontSize:11,fontWeight:700,textTransform:'uppercase',letterSpacing:'.07em',marginBottom:6}}>Your Tokens</div><div style={{display:'flex',alignItems:'center',justifyContent:'center',gap:6,fontSize:26,fontWeight:800,color:'#c2410c'}}><span style={{fontSize:20}}>🪙</span><span>{tokens}</span></div></div>
            </div>
            <div style={{background:'#f9fafb',border:'1px solid #e5e7eb',borderRadius:14,padding:'12px 16px',marginBottom:14,textAlign:'center',color:'#374151',fontWeight:700,fontSize:15}}>1 Heart = {HEART_TOKEN_COST} Tokens</div>
            {hearts>=maxHearts?<div style={{background:'#f0fdf4',border:'1px solid #bbf7d0',borderRadius:14,padding:'12px 16px',color:'#166534',textAlign:'center',fontWeight:700,fontSize:14,marginBottom:16}}>Your hearts are already full.</div>:tokens<HEART_TOKEN_COST?<div style={{background:'#fef2f2',border:'1px solid #fecaca',borderRadius:14,padding:'12px 16px',color:'#991b1b',textAlign:'center',fontWeight:600,fontSize:14,marginBottom:16}}>Not enough tokens to buy hearts.</div>:<div style={{marginBottom:16}}/>}
            <div style={{display:'flex',gap:10}}>
              <button onClick={()=>setHeartShopOpen(false)} style={{flex:1,padding:'13px 0',background:'#f3f4f6',border:'1px solid #e5e7eb',borderRadius:12,fontWeight:700,color:'#374151',cursor:'pointer',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:14}}>Cancel</button>
              <button onClick={buyHearts} disabled={hearts>=maxHearts||tokens<HEART_TOKEN_COST} style={{flex:1.5,padding:'13px 0',background:hearts>=maxHearts||tokens<HEART_TOKEN_COST?'#d1d5db':'#2563eb',border:'none',borderRadius:12,fontWeight:800,color:hearts>=maxHearts||tokens<HEART_TOKEN_COST?'#9ca3af':'#fff',cursor:hearts>=maxHearts||tokens<HEART_TOKEN_COST?'not-allowed':'pointer',fontFamily:'Plus Jakarta Sans, sans-serif',fontSize:13}}>Buy 1 Heart ({HEART_TOKEN_COST} tokens)</button>
            </div>
          </div>
        </div>
      )}
      {xpPops.map(p=><div key={p.id} style={{position:'fixed',top:'20%',right:32,zIndex:999,background:'#fef9c3',border:'2px solid #fde047',borderRadius:999,padding:'8px 16px',fontWeight:800,color:'#854d0e',fontSize:'1rem',pointerEvents:'none',animation:'xpBurst 2s ease forwards'}}>+{p.amount} XP ⚡</div>)}
      {showConfetti&&dots.map(d=><div key={d.id} style={{position:'fixed',top:d.top,left:d.left,width:d.size,height:d.size,borderRadius:'50%',background:d.color,zIndex:998,pointerEvents:'none',animation:`celebPop 1.5s ${d.delay} ease forwards`}}/>)}
    </div>
  );
}
