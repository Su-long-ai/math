# Arbitrary-stride adaptive AP covers and skinny two-dimensional GAPs

This is a **counterexample reduction**, not an absolute cubic eighth-moment bound. It strengthens the adaptive AP conclusion of [primitive rectangle axes](support-primitive-rectangle-axes.md): the progression step need **not** divide the opposite shift, or any fixed function of it. The tradeoff is the sufficient, shorter length bound \(M^{2-\zeta}\), any fixed \(0<\zeta<1\). It also covers a two-dimensional GAP with a sufficiently small positive power of \(n\) on its shorter coordinate, independently of the heights, common divisor, signs, or ramification of its generators. The balanced rank-two case is not proved.

## 1. Source, exact scores, and statement

Use the **same** affine-hereditary maximizing source as in [primitive rectangle axes, §1](support-primitive-rectangle-axes.md). We record the needed hypotheses explicitly. Let \(A\subset[1,M]\) be the actual roots, \(n=|A|\), \(n\le M\le n^{O(1)}\), and \(F(X)=a_3 X^3+a_2 X^2+a_1X\) the primitive integer representative of polynomial coefficient height. Write
\[
   S_C(\alpha)=\sum_{x\in C}e(\alpha F(x)),\qquad
   T=\int_0^1 |S_A|^8\ge n^{5+\delta}.
\]
For some fixed \(\varepsilon>0\), every actual subset \(C\) of a physical AP whose integer index interval has \(H\) terms, \(1\le H\le M+O(1)\), satisfies
\[
     \|S_C\|_8^8\ll T(H/M)^\varepsilon (|C|/n)^5 .       \tag{1}
\]
We only need the fifth exponent here; the source's stronger hereditary exponent may be dropped. The affine parameter change is valid in the affine-closed maximizing family. In particular, this property is **not** supplied by maximizing over subsets of a single fixed unrescaled polynomial.

Let \(r(v)\) be the count of actual ordered binary chords with nonzero integer score \(v=F(x)-F(y)\), with \(r(0)=0\). Uniformly \(r(v)\le n^{o(1)}\) for \(v\ne0\): enumerate the true nonzero divisor \(x-y\) of \(v\), then solve the resulting genuine quadratic in one root. A rectangle is
\[
   a-b=c-d=t,\qquad a-c=b-d=u .
\]
Every score has only its actual binary roots and multiplicity. Set \(r_u(b)=r(b)r(b-u)\), \(R_u=\sum_b r_u(b)\), so that \(\sum_u R_u\le n^4\) and \(\sum_u R_u^2\le T\) by the original ordered eighth equality.

For fixed \(0<\zeta<1\), there is \(c_*>0\) such that, uniformly for any \(K\ge1\),
\[
   \sum_u \Big(\sup_{\Gamma}\sum_{b\in\Gamma}r_u(b)\Big)^2
      \ll K T n^{-c_*},                                  \tag{2}
\]
where \(\Gamma\), chosen independently for each \(u\), may be any union of at most \(K\) integer APs of at most \(M^{2-\zeta}\) terms **provided the roots have first passed the Archimedean deletion in §3 below**. The discarded true rectangles themselves cost a fixed negative power of \(T\); restoring them costs that error once. This makes the conclusion uniform for arbitrary adaptive menus of \(J_0\) candidates for \(b\) per rooted first pair \((a,c)\). By Cauchy, their true count, on the clean roots, is
\[
         \ll J_0 K^{1/2} T n^{-c_*/2}.                    \tag{3}
\]
In particular a skinny rank-two GAP \(v+d[0,L-1]+d'[0,K-1]\) with \(L\le M^{2-\zeta}\) and \(K\le n^\beta\) is negligible if \(\beta<c_*\) with slack. The presentation need not be proper; \(d,d'\) may be zero or negative. A different GAP can be specified separately for every true rooted source pair. Compact rank-two volume \(\le M^{1+o(1)}\) automatically meets the long-side bound for fixed \(0<\zeta<1\), but does not automatically meet the short-side bound.

## 2. Adaptive derivative deletion on the original measure

For any fixed sufficiently small \(\rho>0\), all original true rectangles with a nonzero recut \(t'\) and **some** one of their eight physical roots \(x\) satisfying
\[
      e\mid t',\quad e\mid F'(x),\quad e\ge n^\rho          \tag{4}
\]
are power-negligible. Here the modulus label \(e\) can depend on the entire true rectangle. There is no requirement that it divide the other axis.

First remove the at most two integral roots of \(F'\); (1) on a singleton and Hölder against the other seven slots do this at a fixed power. For each remaining divisor label \(e\), put \(A_e=\{x\in A:e\mid F'(x)\}\). The derivative is \(3a_3 X^2+2a_2X+a_1\); its content \(C_0=\gcd(3a_3,2a_2,a_1)\) divides **6**, even for a drifting polynomial. To see this, for \(p>3\) primitivity leaves a unit among the original three coefficients and no multiplier adds \(p\); for \(p=2,3\) a unit coefficient can gain at most one valuation. Dividing the derivative by \(C_0\) reduces the modulus to \(e'=e/\gcd(e,C_0)\).

For each prime power \(\ell^k\parallel e'\), all roots of the primitive quadratic are in at most two classes modulo \(\ell^{\lceil k/2\rceil}\). Otherwise choose three roots in distinct such classes and interpolate. Every Lagrange denominator has valuation \(\le2(\lceil k/2\rceil-1)<k\), so every interpolated coefficient is \(\ell\)-divisible, a contradiction. CRT gives \(n^{o(1)}\) classes of common pitch at least \(\sqrt{e'}\gg\sqrt e\). These are genuine affine root classes, so (1), followed by Minkowski, gives
\[
  \|S_{A_e}\|_8^2
   \ll n^{o(1)}T^{1/4}\min(M,\sqrt e)^{-\varepsilon/4}
                  (|A_e|/n)^{5/4}.                         \tag{5}
\]
We used an index height \(O(1+M/\sqrt e)\), with the \(\min\) handling sparse pitches larger than \(M\). Divisor labels range over polynomial-height nonzero \(F'(x)\), so \(\sum_e |A_e|\le n^{1+o(1)}\).

Orient the recut \(t'=b-b'=d-d'\). In either actual four-root block at this common level, put the slot marked by (4) into \(A_e\), leaving the other three roots unrestricted. The squared \(\ell^2\) norm of this signed four-root representation count is bounded by \(\|S_{A_e}\|_8^2\|S_A\|_8^6\), by Parseval and Hölder. Summing (5) gives at most \(T n^{-\rho\varepsilon/8+o(1)}\) for \(e\ge n^\rho\) (take \(\rho<1\)). Cauchy over \((e,t'\ne0)\) against the unrestricted complementary representation count costs at most \(T^{1/2}n^{o(1)}\), since that **nonzero** exact level has divisor-many \(e\). Thus (4) costs at most \(T n^{-\rho\varepsilon/16+o(1)}\), up to the bounded count of the marked root slot. This calculation works for the recut roots of \(b,b',d,d'\), regardless of what the incoming first pair or prime labels were. It does not condition on a marking on substitute roots. The separate diagonal \(t'=0\) costs \(n^{4+o(1)}\): use \(\sum_{u,b}r_u(b)^2\le (\max r)^2\sum_{u,b}r_u(b)\).

## 3. A real-width / effective-pitch bound

Remove roots within distance \(M^{1-\zeta/4}\) of the real part of either complex zero of the monic derivative. Each of the two discarded sets is in a true physical interval, so (1) and mixed Hölder with the other seven phases discard original eighth tuples at cost \(O(T M^{-\zeta\varepsilon/32})\). Elsewhere \(|F'|/|a_3|\gg M^{2-\zeta/2}\). There are only boundedly many retained real components, and on each the derivative has constant sign and the stated lower bound throughout the interval between any two of its points.

Fix \(s\ge1\) and one integer residue \(\lambda\) for \(F(x)\) mod \(s\). For a fixed \(e_0=\gcd(s,F'(x))\), the solutions lie in at most \(3^{\omega(s)}e_0^2\) residue classes of pitch \(s/e_0\). Indeed, for \(\ell^k\parallel s\) write \(r=v_\ell(e_0)\). If \(r=0\), a nonzero derivative gives at most three simple roots mod \(\ell\), each with a unique lift mod \(\ell^k\). If \(r\ge1\) and \(k-r\le r+1\), counting all classes mod \(\ell^{k-r}\) costs at most \(\ell^{2r}\), including \(r=k\). Otherwise each class mod \(\ell^{r+1}\) gives at most one class mod \(\ell^{k-r}\): for \(x'\equiv x\bmod \ell^{r+1}\), the integer Taylor expansion gives
\[
        v_\ell(F(x')-F(x))=v_\ell(x'-x)+r
\]
unless \(x'=x\), since the linear term then has strictly smaller valuation than the others. There are \(\ell^{r+1}\le\ell^{2r}\) potentially occupied coarse classes. CRT proves the claim for arbitrary, possibly ramified and composite, \(s\).

Now let \(F(x)\) lie in an entirely arbitrary integer AP of step \(s\ne0\) and \(J\le M^{2-\zeta}\) terms, and assume \(\gcd(|s|,F'(x))<E=n^\rho\). We can take \(s>0\) by reversing the progression. In each retained monotone root component its **integer score width** \(s(J-1)\) pulls back to physical root diameter
\[
           \ll sJ/(|a_3|M^{2-\zeta/2}).
\]
Combining with the \(s/e_0\) pitch and summing at most divisor-many \(e_0\mid s\) gives
\[
  \#\{x:\text{all these conditions}\}
        \ll n^{o(1)}E^2\big(1+ E J/(|a_3|M^{2-\zeta/2})\big)
        \ll n^{2\rho+o(1)}                                \tag{6}
\]
for \(\rho<\zeta/4\). This is where it matters not to confuse the **primitive integer step** \(s\) with a monic Archimedean width; the \(s\)'s cancel only after the physical inverse-image bound. When a used AP contains two distinct scores of polynomial height, its step has polynomial height as well. Any AP with at most one occupied score contributes only the cheap recut diagonal, even if its formal step is enormous.

## 4. Maximizing-set squares and arbitrary decks

For each actual \(u\), choose one maximizing \(\Gamma\) in (2). There are finitely many possible occupied subsets of the finite support, so the supremum is a maximum. Assign each exact score in the union to just one of its at most \(K\) APs (no properness or disjointness assumption on the supplied representation). If \(m_{u,j}\) are their actual \(r_u\)-masses, then \((\sum_jm_{u,j})^2\le K\sum_jm_{u,j}^2\).

In a squared row take two actual selections \(b,b'\); their opposite scores are \(d=b-u,d'=b'-u\), so the recut has \(t'=b-b'=d-d'\). When \(t'\ne0\), the step \(s\) of this row divides \(t'\), whether or not it divides \(u\). If any one of these eight roots has \(\gcd(s,F'(x))\ge n^\rho\), it is paid by (4): take that gcd as \(e\). The signed four-root blocks used in §2 are the **new**, actually counted recut blocks. This is the critical reason the step need not be attached to the old \(u\). All diagonal and derivative-exceptional recuts over all \(u,j\) cost at most the single global bound in §2, because each actual score was assigned only one row and \(u\) is determined by the same true pair.

For a remaining recut, first choose the rooted pair \(b',d'\); together across \(u\) these are at most \(n^4\) choices, and this fixes its row. Choose one actual physical root of \(b\) in at most \(n\) ways. Subtraction by its known score leaves the other root in a translated or reflected copy of the **same** AP, so (6) supplies at most \(n^{2\rho+o(1)}\) completions. The score \(d=b-u\) is now known and nonzero, with at most \(n^{o(1)}\) genuine lifts. The remaining sum over all chosen rows is \(\ll n^{5+2\rho+o(1)}\). Choose \(\rho<\min(\zeta/4,\delta/4,1/8)\). Combining the errors proves (2) with any sufficiently small fixed \(c_*\) below both \(\rho\varepsilon/16\) and \(\delta-2\rho\). Then Cauchy against the incoming \(\sum R_u^2\le T\) proves (3) for the arbitrarily adaptive choices. For the original positive weighted native/switched trace, \(p\mid t\ne0\) and \(q\mid u\ne0\) give only divisor-many labels per atom; the inverse row floors give the same \((PQ)^2/n^8\) factor before the outside \(n^{-4}\). Thus the power loss transfers to the established weighted lower scale, not to a different unweighted reservoir.

## 5. True scale-aware examples and exactly what they refute

**A proper rank-two carrier with wide true scores and primitive crossed recuts.** Take \(P(x)=x^3\) and
\[
  (U,V,R,S)=(289,78,2809,2808),\qquad
  C=U^3-V^3=R^3-S^3,\qquad 318^2UV=17^2RS .
\]
Let \(L\) run over primes \(2\bmod3\), \(N\asymp L^{1/4}\), and choose a prime \(h\asymp L/(100N)\) coprime to \(L\) and the fixed constants below (a fixed-factor interval suffices). Set \(D=318L,\ E=17L\). For \(1\le i\le N\) take the four actual roots
\[
 (DV^2+Uh i,\ DU^2+Vh i,\ ES^2+Rh i,\ ER^2+Sh i).
\]
They occupy four disjoint positive macroscopic intervals, and every root in a role is distinct. The two ordered true chord scores \(a_i,c_i\) have the same cubic and linear coefficients and zero quadratic coefficient in \(hi\). Hence \(a_i-c_i=u_0L^3\) for a fixed nonzero integer \(u_0\), and
\[
 a_i=a_0+C h^3i^3-K_1 C L^2h i,\qquad K_1=3\cdot318^2UV.
\]
The proper two-axis box has steps \(C h^3,-K_1C L^2h\) and side lengths \(O(N^3),O(N)\), volume \(O(L)\); properness follows since the second step divided by the common gcd is \(K_1L^2\gg N^3\). Its axis gcd contains \(h\), which is independent of the fixed \(u=u_0L^3\). For distinct \(i,j\), the score difference is \(Ch(i-j)[h^2(i^2+ij+j^2)-K_1L^2]\). As \(L\equiv2\bmod3\) and \(i,j<L\), it is not divisible by \(L\); thus its gcd with \(u\) divides the fixed \(|u_0|\). Adjacent score gaps have order \(L^3/N\) and total span order \(L^3\). With optional arbitrary padding to \(n\asymp L^{1/2}\) real roots in height \(M\asymp L\), this is a critical-volume \(O(n^2)\) proper rank-two presentation and an actual fixed-\(u\) bank of \(n^{1/2+o(1)}\) records. Subpower many windows of width \(M^{3-\kappa}\), any fixed \(\kappa>0\), cover only \(o(N)\) of these true scores. The example is not primitive as a presentation modulo its actual axis gcd, and does not claim a counterexample under that extra requirement.

**A sharper linear bank, already on a rank-one AP.** Take distinct primes \(A_1\in[L,1.01L]\), \(B_1\in[2L,2.01L]\), and integers \(r\in[10L,10.01L]\) coprime to \(A_1B_1\). For each \(r\) the physical roots
\[
 (B_1r+A_1^2,\ B_1r-A_1^2,\ A_1r+B_1^2,\ A_1r-B_1^2)
\]
again occupy four disjoint positive macroscopic intervals. Write \(s=6A_1^2B_1^2\). Directly,
\[
  a_r=sr^2+2A_1^6,\qquad c_r=sr^2+2B_1^6,\qquad
  u=2(A_1^6-B_1^6)\ne0 .
\]
You get \(n\asymp L,M\asymp L^2\) and a genuine linear-size bank whose scores lie in a single AP of \(O(n^2)\) terms, step \(s\asymp M^2\), with \(\gcd(s,u)\le6\). Every root has \(\gcd(s,3x^2)\le6\). Every pair \(r\ne r'\) gives an eight-distinct recut. For every fixed \(\eta>0\), at most \(n^{2-\eta/2+o(1)}+n^{1+o(1)}\) ordered pairs satisfy \(\gcd(a_r-a_{r'},u)\ge n^\eta\): factor a divisor \(e\mid u\) after removing \(\gcd(e,s)\le6\) across \((r-r')(r+r')\); one of the two factors is \(\gg n^{\eta/2}\), and one linear congruence then gives the bound. Again the score span is order \(M^3\) and subpower many submacroscopic intervals capture only \(o(n)\) of the scores.

These are real cubics, not synthetic residues. They refute an implication from rank at most two, macroscopic diameter and small crossed gcd to compact Archimedean windows or a deck step dividing the fixed \(u\). They are **not** superlinear banks, not height-extremal constructions, and do not contradict (2) or the scalar target. In particular, a universal per-bank sublinear estimate would already be false. The missing balanced case requires a further constraint beyond these generator and diameter tests.

[Exact finite regression](../experiments/support_arbitrary_stride_ap_skinny_gap.py): primitive derivative content and effective pitch, both true fixtures, physical root and rectangle distinctness. The finite check is illustration, not proof of an asymptotic estimate.
