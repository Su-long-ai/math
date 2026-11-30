# A degree-three polynomial fibre with varying ordinary defect and no rational affine lines

There is a one-parameter family of distinct positive four-root blocks at one fixed nonzero pure-cube level, polynomial of degree three in its parameter, whose **ordinary defect is genuinely variable**. On a fixed arithmetic progression of parameters, none of its points lies on any rational affine line contained in that scalar level. Thus neither the degree-two polynomial obstruction in [the fixed-level audit](fixed-level-parametric-audit.md) nor the pure-cube rational-line deletion exhausts polynomial or low-complexity fixed-level points. The witness does not give a superlinear pointwise fibre in the true root cardinality, a high-energy example, or a bound on the open mixed CRT count.

## Integer parametrization and its identity

For integer \(t\) write
\[
\begin{split}
 a(t)&=4(1323t^3+147t^2-688t+3968),\\
 b(t)&=1323t^3-9408t^2+6592t+8128,\\
 c(t)&=4(1323t^3-147t^2-688t-3968),\\
 e(t)&=1323t^3+9408t^2+6592t-8128 .
\end{split}
\tag{1}
\]
Then
\[
  a^3+b^3-c^3-e^3=126\cdot4160^3,\qquad
  h(t)=a+b-c-e=-120(147t^2-400).
  \tag{2}
\]
All roots are positive and distinct for sufficiently large positive \(t\). The gaps within the matching \((a,c),(b,e)\) grow quadratically, whereas the two crossed gaps grow cubically. In particular the real resultant is nonzero for all sufficiently large \(t\).

Here is how the cubic parametrization arises. The affine seed \(A=(t+4,2t-1,t-4,2t+1)\) has score \(126\). Set \(u=(t+1/9,t/4-16/9,t-1/9,t/4+16/9)\), and put \(\epsilon=(+,+,-,-)\). Direct expansion gives
\[
 \sum_i\epsilon_i A_i^2u_i=0,\quad
 C:=\sum_i\epsilon_i u_i^3=-910/81,\quad
 Q:=\sum_i\epsilon_i A_i u_i^2=343t^2/72-56/9 .
\]
The first identity is tangency, and the scalar score along \(A+v u\) is \(126+3Qv^2+Cv^3\). The other root \(v=-3Q/C=27(49t^2-64)/1040\) is polynomial because \(C\) is a nonzero constant. Multiplying \(A+v u\) by \(4160\) gives exactly (1). This differs from a Vieta word on a fixed ordinary-defect surface: the ordinary defect in (2) cannot be fixed along the curve.

## A genuine line obstruction on \(t\equiv1\pmod {11}\)

Restrict (1) to \(t\equiv1\pmod {11}\). The four coordinates reduce to \(x=(3,2,6,10)\). A rational affine line through an integer point, contained in the scalar level, has a primitive integer direction \(w\). The coefficients of its parameter show that
\[
 \sum_i\epsilon_iw_i^3=\sum_i\epsilon_i x_iw_i^2
 =\sum_i\epsilon_i x_i^2w_i=0\pmod {11}.
\]
Primitivity leaves a nonzero projective vector modulo 11. Normalize its first nonzero entry to one. The cubic and linear equations admit exactly thirteen such directions; the quadratic values on those directions are, in lexicographic projective-chart enumeration,
\[
 7,6,2,1,4,2,3,7,9,1,4,6,1,
\]
all nonzero modulo 11. The [deterministic exact checker](../experiments/cubic_polynomial_fixed_level_checks.py) enumerates the \(11^3+11^2+11+1=1464\) possibilities and verifies this certificate alongside the full polynomial identities. Thus the restricted family avoids **every** rational affine line in that fixed level, not just the given seed line. It also has no constant ordinary defect, and only finitely many of its parameters have \(h(t)\mid126\cdot4160^3\), since each nonzero signed divisor has at most two preimages under (2).

The congruence-restricted family supplies \(\gg M^{1/3}\) positive integer points in \([1,M]^4\) at this fixed score, with the same order of actual input roots if one takes only their union. This is a lower bound linear in the number of used roots, not a superlinear counterexample. No CRT, length, or coprimality property beyond the explicitly described ones is inferred.
