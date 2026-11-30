# A uniform hidden-row curve selector, and the exceptional cube branch

Use the [partial-transpose hidden-row setting](math-residual-1129/notes/crt-resultant-offdiagonal-and-hidden-row.md) with three primes $p\asymp n^a,q\asymp n^b,r\asymp n^c$, $s=a+b+c<1$ and $n\asymp\sqrt M$. Rotate the index so that the three unexposed roots are $x=x_0$, $y=y_0$, $z=y_3$. Expose the other five actual roots $x_1,y_1,x_2,y_2,x_3$ and let $z_0=x_3$. The unknown $x,y$ share the hidden $p$ row, and $z,z_0$ share a known $p$ row. Put
\[
  u=(x-y)/p,\quad v=(z_0-z)/p,\quad
  W=x_1^3-y_1^3+x_2^3-y_2^3+x_3^3 .
\]
All eight roots are distinct, so $u,v\ne0$. The exact cubic relation is
\[
 x^3-y^3=z^3-W,\qquad
 u(3y^2+3puy+p^2u^2)=T(v):=\frac{(z_0-pv)^3-W}{p}.
\]
Admissibility implies $z_0^3\equiv W\pmod p$, so $T\in\mathbb Z[v]$. If divisibility fails there are no lifts.

## 1. Adaptive curves with nonzero specialization resultant

After the five actual anchors and the three primes, prescribe a nonzero polynomial $F(u,v)$ of bounded degree and coefficient height $M^{O(1)}$. Divide out any power of $u$, which does not change the retained zero set. Suppose
\[
              \mathcal R=\operatorname{Res}_v(F(0,v),T(v))\ne0.
\]
For every selected solution, $u$ divides $T(v)$ by the exact equation and divides $F(0,v)$ because $F(u,v)=0$. The integer resultant identity (e.g. from the Sylvester adjugate) implies $u\mid\mathcal R$. The resultant has polynomial height at fixed degree, so the signed nonzero choices for $u$ number $O_\eta(M^\eta)$. For each of them with $F(u,\cdot)$ not identically zero, the polynomial gives boundedly many $v$. Then the actual root $z=z_0-pv$ is fixed. The fixed nonzero cube difference $x^3-y^3=z^3-W$ gives divisor-many actual ordered $x,y$, uniformly. This uses no artificial completion of missing root labels.

The branch $F(u,\cdot)\equiv0$ consists of boundedly many vertical lines, discussed separately below; if the selector has no such line there is no exception. In particular, when $W$ is **not an integer cube**, $T$ is irreducible over $\mathbb Q$ since $(z_0-pv)^3-W$ is. Every selector of total degree at most two after stripping $u$, with no vertical component, is automatically allowed. For higher bounded degree it suffices that $F(0,v)$ not be a multiple of $T$; it need not be irreducible or nonvanishing elsewhere.

A list of $J$ such adaptive selectors gives $O_\eta(M^\eta J)$ lifts per five anchors. The five-anchor budget is
\[
 p^3q^3r^4 D_{pqr}^5=n^{5-2a-2b-c+O(\delta)}.
\]
Thus this subcount is negligible compared with the inverse for $J\le n^{1-a-b-2c-\rho}$ with $\rho>0$ allowing the trim and divisor losses. This does **not** supply a selector on the generic branch.

## 2. The cube exception in $W$ is removable

Take the four anchors $x_1,y_1,x_2,x_3$ first and put $U=x_1^3-y_1^3+x_2^3+x_3^3$. The fifth $y_2$ has all of its CRT vertex labels already determined by these four, namely $a_2$ from $x_2$, $b_3$ from $x_3$, and $c_2$ from $x_1$. If $W=w^3$, then $w^3+y_2^3=U$. For $U\ne0$ this gives only divisor-many $y_2$, removing a full factor $D_{pqr}$ in the anchor budget. If $U=0$, then modulo the inert prime $p$ the $x_1,y_1$ pair cancels and $a_2^3+a_3^3=0$, hence $a_2+a_3=0$ because cubing is bijective. This saves a full $p$ label, with no claim of an exact ordinary cancellation.

In either branch, after the five anchors the missing $z=y_3$ lies in the already determined $(p,r)$ class with residues $a_3$ and $c_3$ (the latter is visible from $x_2$); choose it in $D_{pr}$ ways, then complete the nonzero difference $x^3-y^3$ by divisors. Thus the cube branch has bound
\[
 O_\eta\bigl(M^\eta(p^3q^3r^4 D_{pqr}^4+p^2q^3r^4 D_{pqr}^5)D_{pr}\bigr).
\]
The uncut budget here exceeds the inverse by $n^{b+c+O(\delta)}$. The two savings make this branch negligible in the additional range $a+2b+2c<1$ and $a>b+c$, with fixed gaps. This is compatible with $a>5/6$ and small $b,c$.

## 3. Vertical lines: exact-length modular saving

Suppose a vertical selector fixes a nonzero $u$, and write $L=|pu|$. Then $z^3\equiv W\pmod L$ holds from the exact score. Neither $q$ nor $r$ divides $L$: the two hidden roots $x,y$ have different consecutive labels modulo both small primes. Moreover $u$ determines the missing $q$ label of $z$ since $z\equiv x\equiv y+pu\pmod q$ and the $q$ label of $y$ is already an anchor label. The $r$ label of $z$ is known independently.

For each prime power $\ell^e\Vert L$, if $v_\ell(W)\ge e$ the cube congruence forces $z\equiv0\pmod{\ell^{\lceil e/3\rceil}}$; otherwise solubility forces $v_\ell(W)=3j<e$, and after dividing the unit cube has at most three classes modulo $\ell^{e-3j}$, each giving one class for $z$ modulo $\ell^{e-2j}$. The latter unit bound follows from cyclic units at odd primes and the trivial cubing kernel on the $2$-primary unit group. CRT therefore gives divisor-many original residue classes modulo one divisor $D$ of $L$ with
\[
                 D\ge \frac{L}{\gcd(L,W)^{2/3}}.
\]
The independent known labels modulo $q,r$ enlarge this modulus by $qr$. Thus, for fixed $u$, at most
\[
 O_\eta\left(M^\eta \left(1+\frac{M\gcd(L,W)^{2/3}}{Lqr}\right)\right)
\]
actual $z$ are possible, before the final divisor count for $x,y$. If $L\ge M n^{-\gamma}$ and $\gcd(L,W)\le n^\tau$, this meets the hidden-row margin whenever $\gamma+\tfrac23\tau<1-a-c$ with a fixed gap for all losses. The bound alone does not handle arbitrary short lengths or large gcd.

### Trim large gcds without assuming primitiveness

There is a power range in which all long vertical selectors can be handled, including large $\gcd(L,W)$, if the near-maximal-moment inverse is rerun after a justified arithmetic trim. Fix $c<\lambda<1-s$ and $d_0>4\lambda$ with fixed gaps. For $d\ge n^{d_0}$, put $A_d=\{x\in A:d\mid x\}$. The divisor sum gives $\sum_d |A_d|\ll_\eta M^\eta n$, so there are $O_\eta(M^\eta n^\lambda)$ divisors $d$ with $|A_d|>n^{1-\lambda}$.

Remove the union of these dense large-divisor classes. Partition that union into disjoint subsets, one contained in each designated $A_d$. Each subset can be divided by $d$ without changing its eighth moment. Apply [Hughes–Wooley, Theorem 4.1](https://www.math.purdue.edu/~twooley/publ/20210304kdv.pdf) at height $M/d$ and use Minkowski and Cauchy–Schwarz over the classes. The removed union has $L^8$ norm at most
\[
 O_\eta\left(M^\eta(M/n^{d_0})^{1/8}
                  \sqrt{n^\lambda n}\right)
       =O_\eta(M^\eta n^{3/4+\lambda/2-d_0/8}),
\]
which is $o(n^{3/4-\delta/8})$ for small $\eta,\delta$. Thus the retained set still has near-maximal eighth moment with at most a harmless adjustment to $\delta$. Rerun the CRT inverse on it using the original $n$ as the scale: all ambient bounds and degree trims use only the upper bound $|A_{\rm retained}|\le n$, and the phase lower bound follows from the retained moment. This is not a claim that the first removal deleted only $o(n)$ roots, or that the original phase set persists unchanged. On the new set every $A_d$ with $d\ge n^{d_0}$ has size at most $n^{1-\lambda}$.

Now average over the eligible prime triples. Sum the ordinary distinct-root alias budget for $pqr$ additionally over all these $d$. Each nonzero ordinary difference gives only $O(1)$ prime triples and
\[
    \sum_{d\ge n^{d_0}} |A_d|^2
          \le n^{1-\lambda}\sum_d |A_d|
          \ll_\eta M^\eta n^{2-\lambda}.
\]
After dividing by the number of triples and applying Markov, for most triples the sum over $d$ of alias counts is $\ll n^{2-\lambda-s+2\delta}$ (choose the subpower divisor exponent small enough). Delete every root in an intersection of a true CRT cell with some $A_d$, $d\ge n^{d_0}$, whose size exceeds $n^{1-\lambda-s+5\delta}$. The summed alias bound controls the union deletion at $O(n^{1-3\delta})$, even when intersections overlap. This leaves a degree cap uniform over all $d$ chosen adaptively after the anchors.

If $G=\gcd(L,W)\ge n^{3d_0}$, the cube congruence gives
\[
 d=\prod_{\ell\mid G}\ell^{\lceil v_\ell(G)/3\rceil}\mid z,
 \qquad d\ge G^{1/3}\ge n^{d_0}.
\]
The fixed $u$ already predicts the true $pqr$ cell for $z$. The new divisibility-coloured cap thus gives at most $n^{1-\lambda-s+5\delta}$ choices, below the required $n^{1-s-c}$ if $\lambda>c$ with fixed slack. If $G<n^{3d_0}$, the direct congruence bound above gives a power saving whenever
\[
                   \gamma+2d_0<1-a-c .
\]
One concrete choice is $a=.86,b=.03,c=.005,\lambda=.007,d_0=.03,\gamma=.07$ and sufficiently small $\eta,\delta$. Under such fixed inequalities all vertical selectors with length $|pu|\ge M n^{-\gamma}$ are harmless without any primitive or gcd restriction. No assertion is made for the short vertical branch or for forcing a curve selector on the remaining completions.

### Short gaps between any two of the eight roots can also be removed

Let $H=M n^{-\gamma}$ and fix $\lambda_s>b+c$ with $\gamma>4\lambda_s$ and $\lambda_s<1-s$. Partition $[1,M]$ into consecutive bins of length $H$ (rounding as needed). Remove bins of size greater than $n^{1-\lambda_s}$. The [uniform translated-interval cubic moment bound](math-residual-1129/notes/cubic-length-band-energy.md) and the same Minkowski/Cauchy argument give deleted $L^8$ norm $O_\eta(M^\eta n^{3/4+\lambda_s/2-\gamma/8})$. Thus one can rerun the inverse after this removal and the large-divisor removal above; each is measured against the original ambient scale.

Average ordinary aliases modulo $pqr$ summed over the remaining bins, using $\sum_I |A\cap I|^2\le n^{2-\lambda_s}$ and the bounded number of prime triples of any nonzero actual gap. As in the divisor trim, for most triples one may delete $O(n^{1-3\delta})$ roots and cap every true CRT cell in every retained bin at $n^{1-s-\lambda_s+O(\delta)}$. The same cap, up to a constant, applies to any interval of length $O(H)$ by covering it with boundedly many bins. All these labels may be used adaptively after the exposed roots.

Now mark any two actual positions at distance at most $H$. Choose a $p$-row containing neither position and leave its two actual roots unexposed; this is possible among the four distinct rows. Expose the other six with at most $p^3q^4r^4$ vertex label choices. Every CRT cell of these six is fixed, and one marked endpoint must fall in its own fixed cell within distance $H$ of the other endpoint. This saves a factor $n^{\lambda_s-O(\delta)}$ in the ordinary $D_{pqr}^6$ budget. The missing opposite pair has a prescribed nonzero cube difference and is lifted by divisors. Thus this entire branch costs
\[
 O_\eta(M^\eta n^{6-3a-2b-2c-\lambda_s+O(\delta)}),
\]
below the inverse when $\lambda_s>b+c$ with slack. There are only finitely many pairs of positions to mark. In particular all the vertical selectors in Section 3 can be restricted to $L>H$; under the compatible inequalities in that section **every vertical component of an adaptive curve selector is harmless**, without requiring longness or primitiveness as extra hypotheses there.

For one simultaneous parameter choice, take $a=.86,b=.005,c=.002$, $\lambda=.003,d_0=.013$, $\lambda_s=.009$, and $\gamma=.05$, with arbitrarily small auxiliary exponents relative to the displayed strict gaps. These satisfy $a+2b+2c<1$ for the cube exception, the vertical conditions, and the hidden-row margin conditions. One can therefore remove arbitrary adaptive affine lines and conics (of polynomial coefficient height) on this near-maximal partial-transpose stratum, without excluding vertical components.

## 4. Why an automatic selector is still missing

The exact affine surface already projects dominantly onto the $(u,v)$ plane over $\overline{\mathbb Q}$: for arbitrary $u\ne0,v$, solve the quadratic equation in $y$. The dominant-prime local situation behaves similarly, even when the five anchors are fixed $p$-adically. At any units $u,y$ and $z_0\equiv\sigma\ne0$, the derivative $T'(v)=-3(z_0-pv)^2$ is a $p$-adic unit. Starting modulo $p$, take any allowed hidden row $\lambda$ distinct from the exposed rows and any $u\ne0$, and solve
\[
   3\lambda^2u+3\sigma^2 v=(z_0^3-W)/p\pmod p .
\]
Avoiding $v=0$ still gives $\gg p^2$ projected residue pairs: at most two $\lambda$ give the same $(u,v)$. Hensel lifts $v$, with $p^2$-injection of both actual same-row pairs insured by $u,v\ne0\bmod p$. Moreover the derivative of this local implicit $v$ in $y$ is
\[
        dv/dy\equiv -2u\lambda/\sigma^2\not\equiv0\pmod p .
\]
So locally the projected points fill a $p$-adic open set. Neither an identity over the algebraic closure nor the dominant-prime local equations force a nonzero fixed curve selector. This does not constrain the much smaller set of actual bounded integer completions with the true small-prime partners. Finding such a selector would require an additional arithmetic, sparsity or inverse input.

One should also avoid a spurious resultant argument for a preassigned difference of four-root resultants: directly eliminating $y$ between the above cubic identity and a resultant difference that is quadratic in $y$ degenerates at $u=0$ (the first equation becomes the constant $-T(v)$ in $y$), and the naive projected specialization generally has a factor of $T(v)$. This is an obstruction only to invoking Section 1 about that elimination, not to a separate argument for preassigned actual resultant differences using another pair as the exposed gap.
