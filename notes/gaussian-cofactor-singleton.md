# A singleton Gaussian cofactor shear with quadratic norm tags

This is a positive signed-prime **extraction**, not the scalar eighth-moment upper bound. It replaces the size-\(K\) family of ordinary integer shears by one fixed algebraic slope. It does not prove the unperturbed integer-slope case \(\lambda=0\).

Use the integral depressed cubic \(f(X)=X^3+kX\) on the actual affine copy of \(A\subset[1,M]\), \(|A|=n\), and put \(T=\int |F|^8\). For an actual ordered chord \(e=(X,Y)\), let \(h_e=X-Y,\ C_e=X^2+XY+Y^2+k,\ V_e=h_eC_e\). Work on the fixed injective tail with positive cofactor. Removing its bounded omitted head costs \(O_\eta(M^\eta n^5)\): fix a marked head root and one additional actual endpoint, then the shifted six-root count is at most \(\int|F|^6\ll_\eta M^\eta n^4\). The sixth estimate follows by writing three binary scores, bounding the nonzero last score by the divisor bound, and using the scalar fourth moment for the zero last score. Any repeat anywhere among the eight roots also costs \(O_\eta(M^\eta n^5)\), by exposing its common actual root and using the same shifted sixth bound, including same-sign repeats.

Use the true role equation and labels
\[
 V_1-V_2+V_s-V_4=0,\qquad d=V_1-V_2=V_4-V_s,\quad
 C=C_1-C_2,\quad L=h_1,\quad H=h_s .
\]
Delete \(dLH=0\). The \(d=0\) branch costs \(O_\eta(M^\eta n^4)\), by two scalar fourth moments; \(L=0\) or \(H=0\) is a repeat. Let \(U_d(C,L)\) be the genuine inner count and \(B_d(H)\) the outer ordinary-gap count. Their paired total is \(J=T-O_\eta(M^\eta n^5)\).

## 1. True signed prime average with no slope averaging

For an ordinary gap profile
\[
 B_d(h)=\sum_{\substack{s\ {\rm actual}\\h_s=h}}r_V(d+V_s),\qquad h\ne0,
\]
one has \(\sum_{d,h}B_d(h)^2\ll_\eta M^\eta n^4\). In its expansion the two actual companion chords fix the difference \(w\) between the two scores of the common-gap chords. If \(w\ne0\), writing the common gap \(h\) and lower endpoints \(b,b+z\) gives \(w=\pm3hz(2b+z+h)\). A signed factorization fixes \(h,z,b\) in divisor-many ways after the at most \(n^4\) choices of the companion chords. If \(w=0\), each actual common-gap chord has at most two same-gap equal-score mates, and the two companion chords have \(O_\eta(M^\eta n^2)\) choices by the scalar fourth moment. The inner ordinary marginal \(\sum_CU_d(C,L)\) is bounded by \(B_{-d}(L)\): once \(e_1\) has gap \(L\), the score of \(e_2\) is \(V_1-d\). In particular
\[
 \sum_{d,C,L}U_d(C,L)^2\ll_\eta M^\eta n^4,\qquad
 \sum_d\Bigl(\sum_{C,L}U_d(C,L)\Bigr)^2\le T.
\]

Take primes \(\mathcal P=\{p\in[P_0,2P_0]:p\equiv1\bmod4\}\) and for each fix one root \(\iota_p^2=-1\bmod p\), independently of every tuple. Let \(u_{d,p}\) be the pushforward of the true \((C,L)\) table by \(a=C+\iota_p L\bmod p\), and \(b_{d,p}\) the true \(H\) profile modulo \(p\). For two **distinct exact labels** to collide after this pushforward, necessarily
\[
 p\mid(\Delta C)^2+(\Delta L)^2\ne0.
\]
This nonzero integer has polynomial height and only \(O(\log(2M)/\log(2P_0))\) prime labels in this band. For exact joint diagonal pairs use the preceding fourth-scale norm. Modular collision expansion thus gives
\[
 \sum_{p,d}\operatorname{Var}(u_{d,p})
 \ll_\eta M^\eta P_0n^4+\frac{\log(2M)}{\log(2P_0)}T.
\]
For outer gaps, additive Parseval and the additive large sieve over the separated nonzero fractions \(j/p\) give
\[
 \sum_{p,d}\operatorname{Var}(b_{d,p})
 \ll_\eta M^\eta \frac{M+P_0^2}{P_0}\,n^4.
\]
The latter uses the ordinary support \(h=O(M)\), not the squared height of the cofactor. Restricting both profiles to units and recentering with their unit means only lowers the variances; dropping \(d\) divisible by \(p\) also only decreases these sums.

On units, \(a\mapsto d/a\) is a permutation, so the sum of genuine weighted aligned counts over \(p,d\) equals its unit principal term up to Cauchy error bounded by the square root of the product of these two variance bounds. The principal term is \(J\sum_{p\in\mathcal P}(p-1)^{-1}\) up to \(O(J\log(2M)/(P_0\log(2P_0)))\). Indeed every genuine tuple excluded from it at \(p\) satisfies \(p\mid dH(C^2+L^2)\); this is a fixed nonzero integer of polynomial height, since \(dLH\ne0\). Count its prime labels and weight each by \(1/(p-1)\). No cofactor magnitude truncation or exact zero slope deletion was made.

Thus for \(M\asymp n^2,\ T\ge n^{5+\delta},\ P_0\asymp n^a,\ 1<a<1+\delta\), the variance error is \(o(T/\log n)\), after taking the exponent in \(M^\eta\) sufficiently small. The fixed split-prime band has \(\sum_{p\in\mathcal P}(p-1)^{-1}\asymp1/\log n\). On alignment one has
\[
 u=d-HC,\quad v=HL\ne0,\qquad
 u-\iota_pv\equiv0\bmod p,\qquad p\mid N=u^2+v^2>0.
\]
Each tuple contributes to only \(O(1)\) primes by the height of \(N\), so all repeats can be discarded after the prime aggregation for \(O_\eta(M^\eta n^5)\). The surviving genuine distinct-root tuples contribute \(\gg T/\log n\). This uses one fixed algebraic slope and one embedding per prime; unit deletions and centered comparisons are all for these same actual chord weights.

## 2. Supplied exact norms have third-scale or second-scale counts

Uniformly in an integer \(N>0\), count first the \(O_\eta(M^\eta)\) representations \(u^2+v^2=N\) of attainable height (the sum-of-two-squares divisor bound). Since \(v=HL\ne0\), its signed divisor choices give \(O_\eta(M^\eta)\) pairs \((H,L)\). Fix these and choose the two genuine chords \(s,1\), at most \(n^2\) choices by their prescribed gaps. Then
\[
                (h_2-H)C_2=(h_1-H)C_1-u
\]
is a fixed row. If it is nonzero, \(h_2-H\) is a signed divisor and the cofactor is fixed; the gap and cofactor fix the chord up to bounded square lifts. The exact score \(V_4=V_1-V_2+V_s\) is then fixed; it costs divisor-many when nonzero and at most \(n\) when zero. If the row is zero, positive \(C_2\) forces \(h_2=H\). When \(V_4\ne0\), choose this second chord in at most \(n\) ways before the fourth score is fixed. When \(V_4=0\), the equation \(V_2=V_1+V_s\), together with \(h_2=H\ne0\), fixes \(C_2\) and hence the second chord up to bounded lifts; again the zero-score fourth chord costs at most \(n\). Therefore the complete supplied exact norm count is \(O_\eta(M^\eta n^3)\).

We may also discard \(h_2=H\) globally at fourth-scale cost. Indeed \(V_2-V_s=V_1-V_4\) with two actual chords of the same gap on the left. If the right side is nonzero, choose \(1,4\) and apply the same-gap divisor factorization used in §1. If it is zero, scalar equal-score pairs \(1,4\) cost \(O_\eta(M^\eta n^2)\), and each chord \(s\) has at most two same-gap equal-score mates. Thus the \(h_2=H\) branch costs \(O_\eta(M^\eta n^4)\) before prime labeling, and the exact nonzero norm bounds its prime labels as well. On the surviving distinct-root branch \(V_4\ne0\), and \(h_2\ne H\) now forces a nonzero row. At each supplied \(N\) its count drops to
\[
                               O_\eta(M^\eta n^2).
\]
In particular a list of at most \(n^3\) supplied norms has fifth-scale cost on the pruned branch. No proof places the prime-aligned norms into such a list. Their available height is \(O(M^6)\), and this is an actual limitation of deducing a generic upper from the per-norm bound.

## 3. Optional bounded real variant

The same proof works with the fixed real slope \(\sqrt2-1\): use split primes for \(2\), and replace the modular pushforward by \(C+(\sqrt2_p-1)L\). For different exact labels the relevant nonzero integer is \((\Delta C-\Delta L)^2-2(\Delta L)^2\). The aligned fixed norm is \((u+v)^2-2v^2\ne0\), with the same \(u=d-HC,\ v=HL\); the unit-pruning norm is now the nonzero \((C-L)^2-2L^2\). At a fixed nonzero norm, polynomial-height pairs have divisor-many lifts: \(\mathbb Z[\sqrt2]\) is norm Euclidean by rounding the two rational coordinates, so an element of norm \(N\) divides the integer \(N\) and there are divisor-many classes up to units. Both embeddings are polynomial bounded; since their product is the nonzero norm, units relating any two such elements lie in a polynomial-size multiplicative range, which contains only \(O(\log M)\) units. The last assertion follows from discrete unit separation (any positive unit exceeding 1 has conjugate \(\pm u^{-1}\) and nonzero integer \(\sqrt2\)-coefficient, hence \(u\ge1+\sqrt2\)). After recovering \((u,v)\) the same third- and second-scale proofs apply.

These are algebraic, not small integer, slopes in the prime fields. They give no signed lower at \(\lambda=0\); replacing the algebraic selector by the zero integer slope would discard precisely the additional exact gap information that makes the modular collision accounting work.
