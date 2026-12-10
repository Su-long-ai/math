# Physical mixed differences, two normalizations, and the square-modulus large-sieve diagonal gain

**Unrestricted eighth moment OPEN.** This support note isolates what the genuine same-gap subtraction does and does not add to the [rank-free CRT receiver](support-rank-free-crt-short-square-gap-aperture.md). It uses ordinary integer equalities and the actual prime-marked ordered roots, not independent completions. Work in the fixed integral depression \(f(X)=X^3+\kappa X\) on a one-sign alphabet \(A\), \(|A|\asymp n\), \(M\asymp n^2\); assume \(|4f(A)-4f(A)|\le n^{h+o(1)}\) when invoking CRT, with \(h=3-\delta\) in the pinned application.

## 1. Actual four-root subtraction and the two single-label ceilings

Write a rectangle as \(y,y+d,y+s,y+d+s\), all in \(A\), with nonzero \(d\) marked by \(p^2\mid d\) for \(p\asymp Q=n^b\). Put \(t=2y+d+s\) and
\[
  z=f(y+d+s)-f(y+s)-f(y+d)+f(y)=3dst .
\]
The main term \(\kappa\) cancels. The variables \(d,s\) really can be exchanged (but the original prime stays attached to \(d\)). Away from \(s=0\), the one-sign restriction gives \(t\ne0\). Each nonzero \(z\) recovers at most \(n^{o(1)}\) physical rectangles: choose the signed divisors \(d,s,t\) and then \(y=(t-d-s)/2\). This costs the genuine unmarked \(\ll n^{h+o(1)}\) on a compact score core, before taking congruence savings.

For fixed \(s\), set \(X_s=\{y\in A:y+s\in A\}\), so \(|X_s|=r(s)\). The genuine quotient
\[
   z/s=3[(y+d)^2+s(y+d)-y^2-sy]
\]
is a quadratic difference on two members of the **same** \(X_s\). Its numerical height is \(O(n^4)\), but the physical number of possible quotients is at most \(r(s)^2\le n^2\). Thus a separate one-dimensional square CRT on this set, with the full normalized height, does not have a fixed margin for the sum over \(p\). Its formal size threshold \(kb+(4-2kb)_+\) is at least \(2\) for every \(k\). The same ceiling holds fixing \(t\) (instead of \(s\)): the two opposite pairs each have sum \(t\) and the quotient \(z/t=3ds\) is a difference of the squares of their signed radii, with size at most \(r_+(t)^2\le n^2\). Fixing **both** \(s,t\) reduces the quotient to \(3d\) of height \(n^2\), but then a single physical root names \(d\), giving size at most \(n\), and the corresponding threshold \(kb+(2-2kb)_+\) is at least \(1\). These are obstructions to those height-and-size CRT arguments, not counterexamples to direct estimates on the actual quadratics.

The additive ledger does survive exactly: when \(D_s\) is any set of genuine nonzero quotients \(z/s\), each difference of two members multiplies by \(s\) to land in \(4f(A)-4f(A)\). Hence the total \(\sum_s |(D_s-D_s)\setminus\{0\}|\le n^{h+o(1)}\) by signed divisors. Zero differences cost at most the number of nonempty labels, which is \(O(n^2)\). This can sum a **saving already proved** in each dyad; it does not improve the individual CRT threshold above. Separating labels by \(r(s)\) alone only makes the below-threshold quote smaller. Simply taking products of several such identical scalar congruence problems cannot improve their normalized heavy atom: both the cardinality and the selected atom ratio are raised to the same power.

## 2. An unconditional public advance controls the genuine raw diagonal

[Baier–Corrigan–Lynch–Zhao, *Clusters of Farey fractions with polynomial denominators and the large sieve*, arXiv:2611.38704v1, Theorem 5 and §7](https://arxiv.org/html/2611.38704v1) prove, for arbitrary complex coefficients on an interval of length \(M\) and reduced fractions \(a/q^2\) with \(q\le2Q\), a square-modulus large sieve constant
\[
          \ll Q^{o(1)}(Q^3+M+Q^{8/5} M^{3/5}).
\]
This is an unconditional recent preprint statement; its stated theorem does not assume Hooley's \(R^*\). The restriction to primes is a positive subfamily of that sum.

Consequently for any true subalphabet \(U\) of the same raw interval, the ordered nonzero prime-square edges satisfy
\[
 W(U):=\sum_{\substack{x,y\in U\\x\ne y}}
     1_{\{\exists\,p\asymp Q:\ p^2\mid x-y\}}
 \ll n^{o(1)}|U|\left[Q+\frac{M}{Q^2}
             +\frac{M^{3/5}}{Q^{2/5}}+\frac{|U|}{Q}\right].       \tag{1}
\]
Indeed first sum over all actual primes (this only increases the count). Use exact orthogonality \(p^{-2}\sum_{a\bmod p^2}|\sum_{x\in U}e(ax/p^2)|^2\) to count a \(p^2\)-fibre. The reduced terms are bounded by Theorem 5; the nonzero numerators that are multiples of \(p\) reduce to \(a'/p\), and the classical large sieve at denominator \(p\) bounds these by \(Q^{-2}(M+Q^2)|U|\). The zero numerators contribute \(\ll |U|^2/Q\). Finally deleting the positive diagonal does not invalidate the upper. No full-interval pointwise bound on a sparse exponential sum was applied.

For the native \(b=1/2+\beta\) with \(0<\beta<5/14\) (in particular the small \(\beta\) range of the pinned branch), (1) gives \(W(A)\ll n^{2-2\beta/5+o(1)}\). This exact off-diagonal bound pays the repeated-root cases \(s=0,\pm d\) at cost \(O(W(A))\), because for each actual oriented \(d\)-chord only one other chord can meet a specified one of those raw gaps. There is also the universal physical energy consequence
\[
 \sum_{\substack{d\ne0:\\\exists p\asymp Q,\ p^2\mid d}}r(d)^2
     = \sum_s W(X_s)\ll n^{3-2\beta/5+o(1)},
\]
since \(\sum_s|X_s|=|A|^2\). This uses real integer \(X_s\), not all residues allowed by the quadratic quotient. It is weaker than a supplied compact \(n^{3-\delta}\) estimate in the native parameter range \(\delta>2\beta+a\); its new utility there is diagonal control and the actual per-roster cost \(W(X_s)\ll |X_s|n^{1-2\beta/5+o(1)}\).

## 3. What a forced short partner genuinely buys, and what it does not

Let \(E_*\) be the true marked sum of \(r(d)^2\). Divide the real raw interval into \(O(1+M/H)\) ordinary pieces of length \(H=n^v\). For each genuine \(d\), Cauchy on the starts of its \(r(d)\) chords gives
\[
  \#\{\text{marked rectangles with }0<|s|\le H\}
       \gg (H/M) E_* - O(W(A))
\]
in the nontrivial \(H\le M\) range, with a fixed constant. If all repeated endpoints must be removed, the same \(O(W(A))\) subtraction handles \(s=\pm d\) too.

Without (1) the true pinned lower \(E_*\ge n^{2+2\delta-2a-o(1)}\) only ensures this yields off-diagonal records when \(v>2-2\delta+2a\); but \(|z|\ll n^{4+v}\) and the rank-free square CRT at score core exponent \(h=3-\delta\) requires \(4+v<2h\), i.e. \(v<2-2\delta\). The two requirements miss even for \(a=0\). With (1) they can be separated by taking
\[
     2-2\delta+2a-2\beta/5 <v< 2-2\delta
\]
if \(a<\beta/5\). This supplies genuine short-partner records without assuming their dominance, but not necessarily in an aperture covered by an integer choice of \(k\). More precisely \(4+v-h<kb<h\) would here require \(h+2a-2\beta/5<kb<h\). Since \(k\ge6\) already gives \(kb>3\), this forces \(\delta+(27/5)\beta>1/2+2a\). Under the native \(2\beta+a<\delta\), even the existence of such an integer \(k\) therefore requires \((37/10)\delta>1/2+(47/10)a\). In particular the small fixed-power-violation range \(\delta\le5/37\) is not reached by this deduction even if \(a\) is arbitrarily small. It does **not** give a contradiction: the generic lower after this metric loss is only \(n^{v+2\delta-2a-o(1)}\), about \(n^{2-2a}\) at the top of the strip. Even in the ideal CRT (ignore all exceptions and the integer rounding), the aperture alone has far less saving than the selection cost \(n^{2-v}\); the drop in its height barrier is only half of \(2-v\), and the resulting maximum-atom gain divides that drop by \(k\). Thus a full proof needs a stronger overlap/placement lower or another receiver, not just the ability to make \(s\) short.

There is a narrow useful depth seam. If the same true mark \(p^2\mid d\) also has \(p\mid s\) or \(p\mid t\), then \(p^3\mid z\), retaining the genuine \(p\); if \(p^2\) divides either partner, then \(p^4\mid z\). Outside the constant exceptional bank the prior CRT receiver at depth \(\rho=3\) can now use full height \(C=6\), for example with \(k=4\) when \(b=1/2+\beta\) and \(2+4\beta<h\). Exceptional true raw counts must still be paid; a preselected mark is not silently changed. If also \(|s|\le H\) and \(p\mid s\), its one-prime cost is at most \(O(n H M/p^3)\): first choose the \(\ll M/p^2\) raw \(d\)'s, one of at most \(n\) starts and then one of \(O(H/p)\) genuine offsets. There is no established density lower for this seam, and the generic portion \(p\nmid st\) does not supply the additional prime digit.
