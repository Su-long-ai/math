# Medium cancellation primes: actual heavy cells and critical lifts

Use the notation of [weighted-original-triple-class-mean.md](weighted-original-triple-class-mean.md) and [weighted-triple-mixed-cube-mean.md](weighted-triple-mixed-cube-mean.md). For a fixed depressed \(F(T)=T^3+kT\), \(k\ne0\), three actual signed roots have \(S=X+Y+Z\), nonzero pair-sum product \(D=dV^3\), and score \(L=F(S)-3dV^3\). Write \(u_i=e_i t_i^3\) for the three pair sums with cube-free \(e_i>0\), and \(\prod_i e_i=d c^3\), so \(V=c\prod_i t_i\). Work with pairwise distinct actual root magnitudes on the one-sign tail and \(n\asymp M^{1/2}\).

There are two separate weighted-six bounds \(O_{P,\eta}(M^\eta n^3)\):
* **Regular.** Fix \(\rho\in[1/2,1]\) and \(\operatorname{rad}(d)\ge M^\rho\). Put \(\varepsilon_\rho=(1-\rho)/3\). If some \(p\mid c\) divides exactly two actual pair sums, with \(F'(S)\not\equiv0\pmod p\), we may count this whole marked branch when \(p\ge M^{\theta+\xi}\) for any fixed \(\xi>0\), where
  \[
   \theta=\max\{\varepsilon_\rho,\ 1/(4t)+\varepsilon_\rho/2\}
   \quad\text{and }t\ge 2\text{ is any fixed integer with }t\varepsilon_\rho\le1/2.
  \]
  In particular \(t=6\) at \(\rho=3/4\) gives \(p\ge M^{1/12+\xi}\).
* **Critical.** The same energy bound holds if the product \(q\) of all eligible odd primes \(p>6|k|+3\) dividing \(c\), each dividing exactly two actual pair sums and satisfying \(p\mid F'(S)\), is at least \(M^{1/14}\). No radical condition on \(d\) is needed on this branch. Thus one such prime \(p\ge M^{1/14}\) suffices.

Neither statement requires \(p\nmid d\). Large odd primes dividing all three actual pair sums instead divide all three actual roots and can be addressed by the separate actual-gcd cut. These are separable restrictions on actual triples. Applying Young to two controlled sides gives the corresponding marked \(n^5\) eight-slot bounds, without assuming the marked primes on the two sides agree.

## 1. Regular prime: light actual cells

Select any qualifying prime and choose one squared pair and one other pair vanishing modulo \(p\), using deterministic tie-breaking. Indeed, if exactly two pair sums are divisible by \(p\), then \(p\mid c\) forces at least one to be divisible by \(p^2\): the two nonzero cube-free residual exponents must sum to at least three. The two chosen edges share one vertex. Fix the other two actual roots \(X,Y\) so \(p\mid X-Y\ne0\), and enumerate \(p\) by divisors of this actual gap. The shared root is in a fixed residue modulo \(p^2\) prescribed by the already chosen endpoint of the squared pair.

Set \(K=C n M^{-\varepsilon_\rho}\), with \(C\) a sufficiently large constant to be chosen. In the light branch both actual \(p^2\)-cells of the squared pair have size at most \(K\) in their respective signed roles. The above enumeration gives total mass \(O(M^\eta n^2 K)\). The pointwise radical-stride estimate from the prior note gives at most \(O(M^\eta M^{\varepsilon_\rho})\) lifts at each label \((d,L)\), so the weighted light energy is \(O(M^\eta n^3)\).

## 2. Regular prime: heavy cells, full modulus, and higher intersections

Choose the larger of the two actual \(p^2\)-cells of the squared pair as the heavy cell \(B\), of size \(m>K\). Its opposite \(p^2\)-cell has size at most \(m\), and the third actual root has at most \(n\) choices, so this piece has mass \(W\le m^2 n\). Fix the finite role/orientation choices throughout, at constant cost.

For each fixed \((p,B)\) and \((d,L)\), let \(e=v_p(d)\), equal to \(0,1\), or \(2\). Since \(p\mid V\), the exact equation gives \(F(S)\equiv L\pmod{p^{3+e}}\). The regular roots modulo \(p\) lift uniquely all the way to this exponent. Combine with the radical of \(d/p^e\), which is coprime to \(p\). The pitch is at least \(p^3\operatorname{rad}(d)\): it equals this when \(e=0\), is equal again for \(e=1\), and is larger for \(e=2\). The number of progressions is subpower. Therefore the progression count of \(S\) in its physical interval is already subpower when \(p\ge M^{\varepsilon_\rho+\xi}\), and \(D,V\) are then fixed, with divisor-many actual lifts. We obtain
\[
 \mathcal E_{p,B}\ll M^\eta W,\qquad
 \mathcal E_{p,B}^{1/2}\ll M^\eta m\sqrt n .
\]
This is a bound at **fixed** prime and cell; the summation below is needed to allow varying marks.

Use actual root magnitudes as common universe (translate each signed residue by the fixed slot sign). Distinct cells for the same prime are disjoint. If \(t\) distinct cells have nonempty intersection, their primes are distinct, and CRT bounds the intersection size by \(J_t\ll_P 1+M/P^{2t}\), where \(P\) is the minimum allowed prime. If \(T=\sum_B|B|\), \(b\) is the number of heavy cells, and \(r(x)\) counts cells containing \(x\), then
\[
 \frac{T^t}{n^{t-1}}\le\sum_x r(x)^t
 \ll_t \sum_x\left(r(x)+\binom{r(x)}t\right)
 \ll_t T + J_t (T/K)^t.
\]
The middle inequality holds for all nonnegative integers \(r(x)\), including \(r(x)<t\). If \(t\varepsilon_\rho<1/2\) and \(\theta\ge 1/(4t)+\varepsilon_\rho/2\), the extra \(\xi\) makes \(J_t n^{t-1}/K^t=o(1)\). If \(t\varepsilon_\rho=1/2\), the power of \(M\) in \(K^t/n^{t-1}\) is zero, but the extra \(\xi\) still gives \(J_t=O_P(1)\) and \(C\) can be taken large enough, as \(n\asymp M^{1/2}\). Thus the last term can be absorbed and \(T=O_{P,t}(n)\). Minkowski on the true \((d,L)\) vectors gives \(O(M^\eta n^{3/2})\) for the norm of the sum of all heavy pieces, as required.

For comparison, a weaker argument that only uses the \(p^3\) pitch and a \(V/p\) box, without the known lower bound on \(\operatorname{rad}(d)\) in the pointwise pitch, gives at fixed \((p,B)\)
\[
 \mathcal E_{p,B}\ll M^\eta\big(W+M^{5/6}p^{-3/2}\sqrt W\big)
\]
when \(p^3\le M\). The two-box proof is the small-radical balance below with \(S\)-side \(M/p^3\) and \(V/p\)-side \(M/p\). For \(p^3>M\), take the pointwise bound \(M^\eta W\). The sharper bound just used guarantees \(M^\eta W\) already under \(p^3\operatorname{rad}(d)\ge M\).

## 3. Critical primes: eliminate the moving-modulus loss

For any eligible odd prime \(p>6|k|+3\) in the critical branch, exactly two vanishing pair sums imply that modulo \(p\) the roots are \(r,r,-r\) up to a simultaneous sign and permutation, with \(r\ne0\). Thus all three roots are \(\pm S\) modulo \(p\), so \(F'(X),F'(Y),F'(Z)\) are divisible by \(p\), since \(F'(T)=3T^2+k\) is even. At a critical residue \(s_0\bmod p\), \(p\mid F'(s_0)\) and \(p\nmid 3s_0\). Write \(S=s_0+pT\); from the required congruence \(p^3\mid F(S)-L\) first \(p^2\mid F(s_0)-L\), then
\[
 3s_0T^2+ \big(F'(s_0)/p\big)T+\big(F(s_0)-L\big)/p^2
 \equiv0\pmod p.
\]
This is a genuine quadratic in \(T\bmod p\), with at most two roots. Hence critical lifts admit at most six residues modulo \(p^2\) at each \((d,L)\).

Let \(q\) be the product of the selected critical primes. All three actual roots belong to the set counted by \(n_q=\#\{x:q\mid F'(x)\}\), where \(x\) runs over the actual magnitudes on the tail. They have nonzero derivative after removal of a finite head, so \(\sum_q n_q\ll M^\eta n\) by divisors. Also each selected prime divides \(\Delta_L=-4k^3-27L^2\) by the presence of a repeated reduction root. At every \(L\) with \(\Delta_L\ne0\), there are only divisor-many possible \(q\), and Cauchy–Schwarz at each \((d,L)\) shows the total energy is bounded by \(M^\eta\sum_q\mathcal E_q\), not a Minkowski sum. The finitely many \(L\) with \(\Delta_L=0\) separately cost \(O(M^\eta n^2)\) for this energy, by choosing one actual endpoint and factoring the residual two-root score (nonzero on the tail for \(D\ne0\)).

For fixed \(q\), combine the critical pitches by CRT. Discard the \(d_0\)-part of \(d\) supported on \(q\) at subpower cost and write \(d=d_0 d_1\). The ordinary sum \(S\) lies in subpower-many progressions of pitch \(q^2\operatorname{rad}(d_1)\), while \(V=qV_0\). If \(q^2\ge M\), the count at a label is subpower, and \(\mathcal E_q\ll M^\eta n_q^3\). Otherwise set \(H=M/q^2\), \(Q=M/q\). The progression curve with \(S\)-side \(H/\operatorname{rad}(d_1)\) and \(|V_0|\ll_P Q/d_1^{1/3}\) satisfies the same absolute-irreducibility and unequal-box bounds. At fixed \(d\), total mass is at most \(M^\eta Q d_1^{-1/3}\) by enumeration of \(V_0\) and factorization of \(D\). The small-radical summation of the previous note, for \(1\le R\le H\), gives \(M^\eta Q H^{1/3} R^{1/3}\). For larger radicals use the uniform fibre bound and mass \(n_q^3\), giving \(M^\eta n_q^3[1+(H/R)^{1/3}]\). Balance at \(R=(n_q^3/Q)^{3/2}\), clamped to \([1,H]\), and obtain
\[
  \mathcal E_q\ll M^\eta\big(n_q^3+H^{1/3}Q^{1/2}n_q^{3/2}\big)
      =M^\eta\big(n_q^3+M^{5/6}q^{-7/6}n_q^{3/2}\big).
\]
At the lower clamp the second term dominates the pointwise count times the mass; at the upper clamp it dominates \(Q H^{2/3}\), the bound for all radicals up to \(H\). For \(q\ge M^{1/14}\), summing the displayed bound using \(\sum n_q\ll M^\eta n\) gives \(O(M^\eta n^3)\) at critical size because \(M^{5/6}(M^{1/14})^{-7/6}=M^{3/4}\asymp n^{3/2}\).

## 4. Composite regular moduli and limitations

The regular argument works as written for square-free \(q\mid V\) whose square divides a single actual pair sum, with \(q\) dividing another actual pair sum, and every prime of \(q\) simple at \(S\). The two marked incidences are required jointly modulo \(q\). In the light branch enumerate \(q\mid X-Y\) from the actual gap. In the heavy branch use both squared endpoint cells, and pitch at least \(q^3\operatorname{rad}(d)\) as before. For different heavy moduli \(q_1,\dots,q_t\), the relevant intersection bound is \(O_P(1+M/\operatorname{lcm}(q_1,\ldots,q_t)^2)\). For example if \(q_i\ge M^\theta\) with pairwise gcds at most \(M^\kappa\), the same packing holds under
\[
 2t\theta-\kappa t(t-1)>1/2+t\varepsilon_\rho
\]
and \(t\varepsilon_\rho\le1/2\) (at equality again use a larger constant \(C\)). Arbitrary overlapping regular composite moduli and primes with different squared-edge orientations are not covered by this argument.

There is one additional composite regular exit without any heavy-cell packing. If a product \(q\) of regular cancellation primes is supported on \(d\) and \(q^3\operatorname{rad}(d)\ge M\), enumerate squarefree \(q\mid\operatorname{rad}(d)\) within each class label at divisor cost. Simple Hensel gives the same pitch \(q^3\operatorname{rad}(d)\), irrespective of the pair-slot orientation at each prime. Thus each such class fibre is subpower and the true weighted mean is at target scale. In particular, primes of \(c\) having residual exponent pattern \(2,2,0\) already belong to \(d\). For regular primes outside \(d\) the pattern is \(2,1,0\); a composite product \(q\) sharing the squared edge still allows the other edge to vary prime by prime. In the light-cell step one can enumerate from the actual exposed sum/difference product \((X+Z)(X-Z)\ne0\) rather than a single difference, while the heavy cells and their Hensel bound are unchanged. The remaining obstacle is overlapping label families, not the choice of the second edge on that common squared-pair branch.
