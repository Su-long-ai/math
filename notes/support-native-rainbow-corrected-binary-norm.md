# Exact corrected binary norm: a paid large-height cut on rainbow twists

**Proved.** For the pure-cube native rainbow, the local binary CM curves have a distinguished exact lift over \(\mathbf Q(\sqrt{-3})\). Its parameter is controlled by a positive Eisenstein norm. Exact repetitions and all small-rational-height exact isomorphisms between distinct edge curves can be removed from the **same** signed trace at power-small cost. Small square-moment differences can be removed even before the signed test. This does not show that all global twist classes differ, or bound the unrestricted moment.

## 1. The exact parameter versus the original nonzero carry

On either the upper or lower physical quartet of a true edge write
\[
 L=x+u-a-b,\quad U=x^2+u^2-a^2-b^2,\quad
 h=x^3+u^3-a^3-b^3,\quad K=(x-a)(x-b)(u-a)(u-b).
\]
The true (usually nonzero) \(h\) must not be set to zero over \(\mathbf Q\). Instead the identity \(12K=L^4+3U^2-4hL\) gives the exact corrected parameter
\[
 \Lambda=L^4+3U^2=12K+4hL>0,\qquad
 K^\dagger=\Lambda/12=K+hL/3 .
\]
Positivity follows because \(L=U=0\) would make the two unordered physical pairs equal. At the original large \(q\), \(q\mid h\) and \(K\not\equiv0\bmod q\), so \(K^\dagger\equiv K\bmod q\). The actual point \((L,3U)\) lies on the exact quartic
\[
 y^2=-3l^4+36K^\dagger .
\]
Over \(F=\mathbf Q(\sqrt{-3})\) the original formula \(X=2A_0(y+A_0l^2),\ Z=2A_0lX\) with \(A_0^2=-3\) gives
\[
 {\cal E}_{K^\dagger}:\quad Z^2=X^3+432K^\dagger X
\]
and \(X\ne0\). This is the exact rational-field predecessor of the [two absolute local CM curves](support-native-rainbow-binary-fixed-cm-palette.md), not a point on either one of those two absolute curves over \(F\) unless an additional rational-field fourth root is supplied. It is also not the individual-chord curve.

For two nonzero \(K^\dagger\)'s, the two displayed short Weierstrass models are isomorphic as elliptic curves over \(F\) exactly when their ratio is a fourth power in \(F^\times\). If the ratio is a positive rational, an element of \(F\) whose fourth power equals that ratio must be real or purely imaginary under its complex embedding. Hence the ratio lies in \((\mathbf Q^\times)^4\) or \(9(\mathbf Q^\times)^4\), and these are also sufficient. Reduction may merge such twist information into only two classes at each \(q\); it must not be used in the reverse direction.

## 2. Single-source fibres and a stronger ordinary-square exclusion

Fix one actual source record with exact \(t\), and fix a desired \(\Lambda>0\). The expression \(L^2+\sqrt{-3}\,U\) is an Eisenstein integer of norm \(\Lambda\). It divides \(\Lambda\) in the Eisenstein integer ring. This Euclidean ring has six units and at most two prime factors above each rational prime; its divisors of a positive integer \(\Lambda\) consequently number \(\Lambda^{o(1)}\). In particular \((L,U)\) have only polynomial-height subpower-many possibilities (including at most two signs of \(L\)). Given the source pair and \(L,U\), the actual target pair has prescribed sum and sum of squares, so is fixed up to its bounded ordering. The remaining target pair then has a fixed exact score from \(t\), with subpower divisor-many possible true lifts. This applies to the upper and to the lower encoding; it also runs with source and target interchanged since \(\Lambda\) is symmetric. No modulus and no \(q\)-sieve pays for this fibre.

Even \(|U|\le B\) gives degree at most \((B+1)n^{o(1)}\) at a fixed old vertex. For each of these \(O(B+1)\) integer \(U\)'s the target pair has a prescribed nonnegative sum of squares. The Gaussian divisor bound fixes its two ordered integer roots up to \(M^{o(1)}\) choices; then charge the opposite target pair by its true exact score as above. This is stronger than separately listing small \(L\) and \(U\). Thus on thick cells \(N_t\ge n^{1+\eta}\) with actual retained density \(n^{-o(1)}\), delete all edges whose upper or lower \(|U|\le n^{1+\eta-\varepsilon_0}\) for any fixed \(0<\varepsilon_0<1+\eta\). It is a power-small loss on the old positive graph; perform the small-\(R\) signed test after the deletion, without changing either pad. In the surviving old rainbow both corresponding \(\Lambda\)'s are \(\gg n^{2+2\eta-2\varepsilon_0}\).

For a related vertex-level statement, one old four-root record of specified exact \(t\) and vertex signed moments \(L_0=x+u-y-v,\ U_0=x^2+u^2-y^2-v^2\) has only \(O(n)\) true private realizations. Fixing its actual \(x\), let \(\Delta=x-L_0\) and \(B_0=x^2-U_0\). The two opposite roots have sum \(u+\Delta\) and sum of squares \(u^2+B_0\). Their cube sum is
\[
 u^3+\tfrac32(B_0-\Delta^2)u+\tfrac12(3\Delta B_0-\Delta^3).
\]
Thus the exact \(t\) equation fixes \(u\) linearly unless \(B_0-\Delta^2=0\). In that case the opposite pair is \(\{u,\Delta\}\), forbidden by privacy. The number of vertices of a fixed exact \(t\) and fixed \(\Lambda_0=L_0^4+3U_0^2>0\) is therefore \(n^{1+o(1)}\) by the same Eisenstein norm. This is a divisor-thin exact label, not a count at a fixed fourth-power class.

## 3. Low-height exact curve ratios are paid in the signed trace

Keep the native signed four-edge trace with normalizer and small modulus \(R=n^{\theta+o(1)}\), original vertex weights \(n^{-3+o(1)}\), density \(\rho_t=n^{-o(1)}\) and thick \(N_t\) as above. On **any two distinct** edge positions choose upper or lower encoding separately. For a ratio condition \(\Lambda_e/\Lambda_{e'}\in\mathcal M\) with a prescribed menu of \(J\) values, expose three of the four actual vertices so that one tested edge is known, and the other has exactly one missing endpoint. This is possible also for adjacent edges by leaving their nonshared endpoint last. The fibre proved in §2 bounds that vertex by \(Jn^{o(1)}\), uniformly in the other three vertices. The menu may depend on those revealed vertices, provided it cannot inspect the missing actual root record. This bounds the absolute signed trace mass by
\[
 O(Jn^{o(1)}N_t^3/n^{12}).
\]
The old primitive lower has size \(n^{-o(1)}\rho_t^4N_t^4/(R^4n^{12})\), so this deletion is power-small if \(J R^4\le n^{1+\eta-\varepsilon_1}\) for fixed \(\varepsilon_1>0\). Signs of individual terms are irrelevant to the deletion. This operation is not invoked for comparing upper to lower *within the same edge*, when no exposed reference need be available.

In particular this removes all exact repeated \(\Lambda\)'s across edges. It also removes every exact isomorphism of the two edge CM curves over \(F\) whose multiplier has bounded rational height \(H\): take
\[
 \mathcal M=\{(a/b)^4,9(a/b)^4:\ 0<|a|,|b|\le H\}
\]
and, if the comparison is in either direction, its inverses. Its size is \(O(H^2)\). A height up to \(n^{(1+\eta-4\theta-\varepsilon_1)/2}\) is paid, while the same original signed trace still has its lower. An exact fourth-power ratio of arbitrary height is not excluded.

## 4. Exact integer fixture

[The regression](../experiments/check_support_rainbow_corrected_binary_norm.js) uses the same sixteen true roots as the [rough CM high-order fixture](support-native-rainbow-rough-transverse-cm-orders.md). For the four edges with \(q=(10711,27127,84967,26647)\), the upper \(\Lambda\)'s are
\[
 (8491646124,\ 6391787868,\ 68125202604,\ 87945563484)
\]
and the lower ones are
\[
 (5341310208,\ 66930034428,\ 152801889804,\ 35830617408).
\]
The first edge has valuation \(1\) at \(13\) in both norms; the opposite third edge has valuation \(0\) in both. Thus neither of the corresponding exact curve pairs is isomorphic over \(F\), even though every local normalized edge point in the fixture lies on one of the same two absolute finite-field curves and has high order. This is an actual counterexample to a forced common exact CM twist, not an asymptotic bound on individual twist-class populations.

**Remaining interface.** To connect the four local elliptic groups by an exact global curve requires quantitative control of fourth-power classes rather than of the exact curve parameters or low-height isomorphisms. To use the local groups without a common exact twist requires a direct weighted estimate respecting their four old moduli. Neither is supplied by this norm cut.
