# A fixed five-root prefix can have linearly many true alternate-score denominator names

This is an explicit local obstruction for the [two-horizontal denominator-only score branch](support-two-flip-ratio-five-root-and-denominator.md). It is **not** for the separate curvature bank, not an unrestricted scalar counterexample, and not a counterexample on the original high-excess growing-old-\(D_0\) stock. The old true \(t\) here is fixed. It shows why a universal prefix-only small support cannot be read solely from the denominator branch and polynomial height: even the exact same five actual roots can have many different legitimate superlinear \(q\)'s surviving in actual reduced denominators.

## 1. Fixed real old row and target tail; true integer exact level

Use pure cubes and the fixed real prefix
\[
                 E=(63,45,54,1),\qquad d=11 .
\]
The true old exact level is \(t=1459\), because \(11^3+2\cdot4^3=1^3+2\cdot9^3=1459\). For each positive integer \(m\) take the true original target row
\[
                   F_m=(24m^3+4,\ 24m^3-4,\ 24m^2,\ 11).
\]
Indeed \((24m^3+4)^3-(24m^3-4)^3-(24m^2)^3=128\), so its exact \(t\) is \(1459\). These are physical positive integer roots, private against the fixed \(E\) and against each other for \(m\) large. Their original true upper score difference from the source is
\[
           g_E-g_{F_m}=158794-24^3m^6 =: -P_0(m).
\]
For later use, \(P_0\) is irreducible over \(\mathbb Q\): \(158794=2\cdot79397\) with \(79397\) prime, and the integer sextic is Eisenstein at \(79397\).

Let \(B\) be a large integer, \(Q\asymp B^{1+\gamma}\) for any fixed \(\gamma>0\), and choose \(B\) distinct primes \(q_i\sim Q\) in the fixed progression \(-1\bmod (12\cdot79397)\). This is possible by the prime number theorem for the fixed progression. Such a prime is \(2\bmod3\) and \(158794/24^3\) is a quadratic residue: its square class is \(3\cdot79397\), and quadratic reciprocity gives both factors square at the indicated primes. Thus there is a root \(m_i^0\bmod q_i\) of \(P_0\) (the sixth powers in the field are the nonzero squares). Exclude finitely many \(q\) at the start, including the divisors of the fixed nonzero \(W=2g_E-t\). Every possible collision within the signed list of the eight roots for one such marked row is the vanishing, modulo \(q_i\), of a nonzero polynomial of degree at most three in \(m_i^0\) (or of a fixed nonzero integer). Irreducibility of \(P_0\) makes each corresponding nontrivial resultant nonzero. Thus all signed residues of its own eight actual roots are distinct at the selected \(q_i\), for **either** native root choice, after omitting a finite absolute prime set.

## 2. Honest whole-set raw dictionary with polynomial height

The cross effects of all the other rows can be handled without a simultaneous arbitrary CRT of the fixed prefix. Independently choose
\(m_i=m_i^0+q_i t_i\) with \(t_i\) uniform in an integer interval of length \(\asymp Q\) at height \(\asymp Q\). The actual roots are now \(O(Q^6)\). At a fixed selected \(q_i\) the signed residues of its own marked record are fixed. For every other \(j\), \(q_j\) is a unit modulo \(q_i\), so each residue of \(m_j\) has probability \(O(1/Q)\). A cross-signed collision with one of the three actual varying roots of \(F_{m_j}\) is a nonzero univariate equation of degree at most three (all leading coefficients are units), hence also has probability \(O(1/Q)\). Therefore the expected number of marked indices failing whole-set signed raw eligibility for one of their actual eight roots is \(O(B^2/Q)=o(B)\). Duplicate integer \(m_i\)'s have the same expected \(o(B)\) bound (at most one choice of \(t_j\) for each fixed \(m_i\)). Choose the lifts and remove \(o(B)\) failed rows, removing also one side of duplicates. This only improves the eligibility of the remaining rows. Outside the shared constant tail, the three integer root shapes have distinct residues modulo \(24\) and are injective in \(m_i\); hence the remaining real set has \(n=3(B-o(B))+5\) roots and height \(M=O(n^{6(1+\gamma)})\).

This gives precisely the actual signed-raw eligibility used in the denominator decoder: at the marked prime for a retained tuple, all eight of its actual roots are distinguished, with sign, from all distinct roots of the resulting set. It does not assert the entire set is raw-injective at every selected prime independent of the marked tuple.

## 3. Actual reduced denominator and the scope

For each retained row \(F_{m_i}\), the real fresh prime \(q_i\) is superlinear in the actual set size and divides the true nonzero \(g_E-g_{F_{m_i}}\). The two true rational horizontals used in the ratio are live in the exact integers: \(jk-JK=954-(192m_i^2-88)\ne0\), \(j+K=24m_i^2+7\), \(k+J=61\); the unrotated gap differences are native units by the signed injectivity and equal native scores. The other score numerator reduces to the fixed unit \(W\) at \(q_i\). As in the preceding score-branch proof, the literal exact reduced denominator of \(H(E,F_{m_i}^\diamond)/H(E,F_{m_i})\) really contains its \(q_i\). Each such denominator has polynomial height and hence contains only \(O_\gamma(1)\) primes of this large size. Therefore even the **exact denominator labels** are \(\gg_\gamma n\) distinct on this unchanged five-root prefix. Any one polynomial-height supplied prefix support has only boundedly many such large primes; for each of them the eligible denominator receiver on the fixed \(E+d\) gives only subpower many possible targets. The same is true up to a subpower factor for a subpower-sized preassigned collection of such supports. This is stronger than varying a finite set of merely admissible residues.

The first genuine exact level is still \(1459\); it is **not** a growing superlinear old conductor. The fibres of this chosen prefix also do not establish a supercritical scalar energy. What fails here is pricing a success-prime or denominator menu from only the general branch equations, signs and polynomial height at a fixed five-root prefix. A valid global saving must use additional information from the original over-root-count old source or its excess.

[Exact regression](../experiments/check_support_fixed_prefix_score_denominator_labels.js) verifies the fixed eight-slot identity, finite whole-set signed raw screens, the exact reduced denominators and reconstruction from their marked primes on a finite sample of the same real fixed prefix.
