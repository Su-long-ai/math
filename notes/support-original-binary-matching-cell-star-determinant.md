# Integer star determinants directly in the original old-prime matching cell

This note is about **untouched original roots**, with no companion arithmetic, changed score weights, or second marked prime. It strengthens one original same-residue cell by a fixed power and gives a new smaller-cell bank bound. It does not claim a second unrestricted \(1/P\), and at critical height its unconditional pooled exponent is not better than the parent's already verified Lai–Wu specialization.

Let \(A\subset[-M,M]\cap\mathbb Z\), \(n=|A|\), \(L=M^{o(1)}\). Keep the given old prime \(p\nmid 6A_0\) and whatever genuine \(p\)-injective roster was taken. Through the fixed integral depression \(3A_0 x+B_0\) and an invertible affine rescaling of scores, one may work with \(f(x)=x^3+\kappa x\), \(\kappa\in\mathbb Z\) fixed. It changes \(M\) only by a fixed factor, and leaves all original integer equality and good-\(p\) marks equivalent. For noncentered genuine pairs \(a\ne b\), use
\[
 B_{p,r}=\{(s,w)=(a+b,f(a)+f(b)):w\equiv r\bmod p,\quad s\not\equiv0\bmod p\}.
\]
Denote this finite set by \(B\), \(m=|B|\). The unordered pair can be read uniquely given its actual \((s,w)\). More strongly, if two points of \(B\) have the same \(s\bmod p\), the formula
\[
4w=s^3+4\kappa s+3s(a-b)^2
\]
gives the same unordered pair modulo \(p\), and genuine raw injection identifies their integer roots. Thus horizontally \(B\) is simple, even modulo \(p\). If scores are also injective modulo \(p\) on the original roster then \(B\) is a matching of raw roots (a given raw root forces its mate); in particular \(m\le n\). The general result below only needs horizontal simplicity and the line cap, not the matching condition for its local proof.

Write \(N_{c,r}(h)=\#\{(z,z')\in B^2:z'-z=(h,c)\}\). The exact sum \(\sum_{c,h}N_{c,r}(h)^2\) is \(E(B)\). It includes repeated/doubled vertices and \(c=0\); deleting any such records or only keeping proper eight-root data can only decrease the bounds. Purely diagonal terms of size \(m^2\) should never be compared to an off-diagonal-only target.

## 1. Same-prime structural exception: adaptive determinant and slope menus

Every nonvertical affine line has at most \(L\) points of \(B\), uniformly even if chosen after the data. If it has two integer points it has rational slope and intercept of polynomial height. On \(w=\lambda s+\mu\), if \(\mu\ne0\), clearing denominators in the displayed identity gives \(s\) a divisor of a prescribed nonzero integer; the true \(a-b\) is then read up to sign. If \(\mu=0\), the noncentered condition removes \(s=0\) and one fixes the positive-definite norm \(s^2+3(a-b)^2=4(\lambda-\kappa)\), with at most \(L\) integral representations (factor in the Eisenstein integers; zero norm has just the zero pair). A vertical line has at most one point in this old cell by horizontal simplicity.

Choose a complete genuine first four-root vertex \((z_1,z_2)\) with \(c=w_2-w_1\ne0\) and \(p\mid c\), and put \(h=s_2-s_1\ne0\). In a true original planar parallelogram \((z_1,z_2,z_3,z_4)\), \(z_4=z_3+z_2-z_1\). Consequently any exact reading of the cross determinant
\[
 \Delta=h(w_3-w_1)-c(s_3-s_1)
\]
puts \(z_3\) on one true nonvertical rational affine line and reads the opposite pair as well, with at most \(L\) physical choices. All four binary scores are congruent at the same old \(p\), so \(p\mid\Delta\), but the reading is **exact**. An arbitrary \(J\)-element list for \(\Delta\) or \(\Delta/p\), chosen for each complete physical first vertex and named \(p\), therefore costs at most \(LJ n^4\) marked records over a bank \(p\asymp P\) (and \(LJ n^4/P\) on bank average). The only bank enumeration is over the \(L\) divisors of its genuine \(c\). Collinear parallelograms (\(\Delta=0\)), or any \(LJ\)-size menu for the factor of \(\Delta/p\) supported outside a predetermined polynomial-height integer after allowing its supported part by Rankin, are in this scope. This is a cross-determinant receiver, not a new supply of short determinant menus.

Dually, if after just \(z_1\) a \(J\)-element rational direction list for \(c/h\) is given (before naming \(p\)), read \(z_2\) on the line up to \(L\), then only \(L\) old prime divisors of \(c\), then at most \(n\) matching old-cell points \(z_3\). This alternative whole-bank price is \(LJ n^3\). The two adaptive budgets are not interchangeable.

## 2. A genuine determinant carrier for a multiple translated star

Fix \(j\ge2\) integer offsets \(v_i=(h_i,c_i)\) of polynomial height, \(v_1=0\) and all \(h_i\) distinct. On a true star
\[
 U=\{z:\ z+v_i\in B\text{ for every }i\}
\]
the original physical pair difference in slot \(i\) gives a **nonzero** integer \(D_i\), \(|D_i|\ll M\), with
\[
D_i^2=\frac{4(w+c_i)-(s+h_i)^3-4\kappa(s+h_i)}{3(s+h_i)}.
\]
No new integer roots are inserted here. The \(D_i\) need not be ordered or pairwise distinct. Only the offsets' horizontal components are distinct. Set
\[
\alpha_j=2^{j-1}(1+(j-1)/2),\qquad \beta>\alpha_j^{-1/2}.
\]
Then all \(U\) lies in one nonzero rational plane curve of degree \(O_{j,\beta}(M^\beta)\).

Here are the precise adaptations of the two-dimensional determinant argument in [Lai–Wu, arXiv:2611.32210v2, Section 5, Lemmas 5.1–5.2 and Remark 5.4](https://arxiv.org/html/2611.32210v2#S5). Their *graph* hypotheses and their small horizontal window are not used. In the determinant calculation the horizontal weight is now 1.

* Use base \(\mathbb Q(s,D_1)\), where \(4w=s^3+4\kappa s+3sD_1^2\). For \(i\ge2\) write \(R_i=D_i^2\) as a rational function of this base. At \(s=-h_i\), \(R_i\) has a simple pole with leading coefficient a nonzero affine function of \(D_1^2\) (coefficient \(-h_i\) in numerator after dividing by 3). Every other \(R_l\) is a nonzero unit there, with a nonzero \(D_1^2\) term. The \(R_i\) are therefore independent quadratic classes, and by looking at the maximum pole order at each \(s=-h_i\), \(s^aD_1^b\) and \(R_i^aD_1^b\) (\(a\ge1\) in the second family) are independent over \(\mathbb Q\). Multiply each by the distinct sign products \(\prod_{i\ge2}D_i^{\epsilon_i}\). Taking \(a+b\le H\) or \(2a+b\le H\), respectively, gives \(S=\alpha_jH^2/2+O_j(H)\) columns with weight sum \(\alpha_jH^3/3+O_j(H^2)\), for \(H=\lfloor M^\beta\rfloor\).
* At a sufficiently large good auxiliary prime \(\ell\), the radicands are units away from bad evaluation rows. For most \(s\bmod\ell\) their \(j\) linear branch locations in \(w\) are distinct: every pairwise difference is a quadratic in \(s\) with nonzero leading coefficient since the \(h_i\)'s are distinct mod \(\ell\). The elementary expansion of the product of \(j\) square indicators and the one-variable Weil bound gives at most \(\ell^2(1+O_j(\ell^{-1/2}))\) good residue classes of \((s,D_1,\dots,D_j)\). Any row at which \(D_i\) or \(s+h_i\) vanishes mod \(\ell\) is removed just for that auxiliary prime. The relevant integer for each row is nonzero and polynomial height. The sum of \((\log\ell)/\ell\) over its prime divisors is \(O_j(\log\log M)\): split at \(\log M\), then bound the large-prime portion by its log-height. The same applies to globally excluded divisors of \(6\prod_{i<l}(h_i-h_l)\). The given old \(p\) is not used as a new arithmetic divisor in this step.
* On each good residue class the \(D_i\)'s are analytic functions of two residue coordinates by Hensel (e.g. \(s,D_1\)); for a block of \(u\) rows each minor has valuation at least the sum of the smallest \(u\) degrees of distinct monomials in two variables, \((2\sqrt2/3)u^{3/2}+O(u)\). Laplace divide a minor into residue blocks and use Hölder. For a minor of size \(d=\lfloor(1-\nu)S\rfloor\), summing over \(\ell\le M^{\beta-\eta}\) yields log-size lower bound \((2\sqrt2/3)d^{3/2}(\beta-\eta-o(1))\log M\) if the minor is nonzero. The \(O(d)\) per-prime error sums to \(o(d^{3/2}\log M)\), and the averaged bad rows cost \(O_j(d^{3/2}\log\log M)\). The weight-sum upper bound, divided by \((2\sqrt2/3)d^{3/2}\log M\), is at most \(\alpha_j^{-1/2}(1-\nu)^{-3/2}+o(1)\). Choose fixed \(\nu,\eta>0\) sufficiently small for strict contradiction. If there are fewer than \(d\) rows the rank defect is automatic. A nonzero rational linear relation of the columns therefore vanishes on all \(U\).
* The relation is nonzero in the function field by independence. Take the norm down to \(\mathbb Q(s,w)\) by all sign choices (the \(D_1\) sign is included), then clear the finitely many denominators \(s+h_i\). Their exponents are \(O_j(H)\). This gives the desired genuine nonzero plane polynomial of degree \(O_j(H)\); each integer lift in our star is a zero. The argument needs neither positive original roots nor prime horizontal steps.

## 3. Replace the prime-product exit by a true energy exit

Write \(k=j-1\), \(E=E(B)\). If \(E\ll Lm^2\) there is nothing to prove. Otherwise choose a dyad of \(d\) distinct nonzero difference vectors with multiplicities \(R\) within a factor 2, and \(dR^2\gg E/L\). True directed edges with these vectors number \(\asymp dR\), so \(D=dR/m\) is their mean outgoing degree. At least a constant share leave vertices of degree at least \(D/2\). Since each center has disjoint horizontal neighbor positions, the number of ordered such \(k\)-stars with distinct offsets is \(\gg mD^k\) (a bounded \(D\) case is already \(E\ll Lm^2\)). The offsets are nonzero horizontally and distinct horizontally. There are at most \(d^k\) choices of the **whole** ordered offset list, so one leaves a true high-degree center set
\[
 |U|\gg_k m(R/m)^k.
\]
Each \(x\in U\) is still a degree \(\gg D\) physical vertex into the full \(B\) along the same \(d\) differences. This is what couples the determinant to the original event.

Write \(Z=M^\beta\) and remove the \(O(LZ)\) points on the line components of the carrier of §2. If this loses more than half of \(U\), then \(|U|\ll LZ\), which is already adequate for the following upper. Otherwise call the retained center set \(U_0\), \(|U_0|\gg|U|\). For the nonlinear components of total degree \(O(Z)\), ordinary intersections with a nonzero translate are bounded in total by \(O(Z^2)\) by Bézout. The only exception is a translated component equal to another component; a nonlinear irreducible curve cannot be stabilized by a nonzero translation (iterating it would put a whole line in the curve). Thus at most \(O(Z^2)\) exceptional translations exist, and the trivial multiplicity \(|U_0|\) handles each. It follows that \(E(U_0)\ll Z^2|U_0|^2\).

On the other hand, the original edges from \(U_0\) into \(B\) along the \(d\) differences give
\[
 \frac{|U_0|^2D^2}{d}
 \ll \sum_v r_{B-U_0}(v)^2
 \le\sqrt{E(B)E(U_0)}.
\]
Hence \(E(U_0)\gg |U_0|^4E/(Lm^4)\) by the dyad identity. This gives \(|U|\ll L Zm^2/\sqrt E\), also valid in the line-dominated case because \(E\le m^3\). Finally use \(R\gg E/(Lm^2)\) to deduce the true unweighted local upper
\[
\boxed{\quad
 E(B_{p,r})\ll L\left[m^2+M^{2\beta/(2j-1)}m^{3-1/(2j-1)}\right].
 \quad}
\]
The same applies to any genuine subroster, since all proofs above are local to the chosen actual matching cell. This is a different use of the determinant carrier from Lai–Wu's prime-product exit. It does not assume that either component of a planar binary difference is itself a prime or a single cubic chord.

## 4. Bank price, narrowly stated

By the divisor bound for each noncentral exact binary score, its representation count is at most \(L\). For distinct exact scores a nonzero difference of polynomial height names \(L\) primes in the actual bank; for identical exact scores count all primes. Consequently
\[
 \sum_{p,r}m_{p,r}^2\ll L(n^4+Pn^2).
\]
For a subcollection of actual cells with \(m\le K\), combine with the boxed bound to give
\[
 \sum_{p,r\colon m\le K} E(B_{p,r})
 \ll L(n^4+Pn^2)(1+M^{2\beta/(2j-1)}K^{1-1/(2j-1)}).
\]
There is no claim that all prime cells have the generic size \(n^2/P\). At critical height take \(j=7,\ \beta=8/125>1/16\); for \(m\asymp n\) the local saving over the cubic cardinality bound is \(93/1625>1/18\). For \(P=n^{1+\sigma}\le n^2\), on actual small cells \(m\le L n^2/P\) this gives pooled exponent \(5-\sigma-(1-\sigma-32/125)/13\); that exponent is below \(4.9\) when \(12\sigma>1.3-1+32/125\), i.e. \(\sigma>139/3000\). Over all cells, the trivial \(K=n\) gives pooled exponent \(5-93/1625\), weaker than the [current unmarked \(J_2\) specialization](https://github.com/Su-long-ai/math/blob/9d1756e25526aae541ffeb02c794cddf2fbb20c0/checkpoints/original-lai-wu-v2-critical-menu-and-denominator-energy.md) at critical height. The result gives a genuine new variance price in smaller cells, not a universal second \(1/P\) and not an unrestricted scalar closure.

For completeness the marked improvement extends to **every fixed polynomial-height range** \(M\le n^C\), even where the explicit application of the unmarked restriction estimate no longer gives a strict power. Choose fixed \(j=j(C)\) and \(\beta>\alpha_j^{-1/2}\) with \(2C\beta<1/2\). Since \(m\le n\), for \(P\le n^2\) the entire genuine marked bank then satisfies
\[
  \sum_{p,c,r,h}N_{c,r}(h)^2\ll L n^{5-\epsilon_C},\qquad
  \epsilon_C=\frac1{2(2j-1)}.
\]
This includes an arbitrary prime-dependent cleaned raw/score-injective subroster. It does not admit removal of the same-score-residue condition or of the near-linear old-bank factors in any comparison to a scalar lower ledger.

For any prescribed exact horizontal offset \(H_{p,c,r}\) per old cell, the cross count
\(\sum_hN_{c,r}(h)N_{c,r}(h+H_{p,c,r})\) is no larger than that cell's squared sum by Cauchy–Schwarz. More generally, let \(q_{p,c,r}=\sum_hN_{c,r}(h)\) and \(V=\sum_{p,c,r}q_{p,c,r}^2\) on the genuine original stock, with no assumption about its modulus normalization. For a \(J\)-element menu of raw \(h\) values predicted for the opposite vertex after seeing each first complete physical vertex, the total same-prime marked count captured is at most
\[
  \sqrt{J V\sum_{p,c,r,h}N_{c,r}(h)^2}.
\]
These formulas keep the two native conditions and the actual true normalization. They cannot substitute \(T/P\) for \(V\) without a separate estimate.

[GitHub Actions regression #48868936314](https://github.com/Su-long-ai/math/actions/runs/48868936314/job/150279836097) checks an unchanged real nonpure original alphabet with \(f=x^3+125x\), \(167\) actual raw and score-injective roots at the same \(p=251\), and a matching cell of 54 literal pair points. The original eight private roots use the actual four pairs \((2,12),(1,9),(6,17),(3,16)\); their exact side is \((h,c)=(-4,-1506)\) and \(\Delta=-4518=-18p\), so this is a genuine old mark with only one \(p\) power in the cross determinant, not an algebraic demand for \(p^2\). The later unit row tests use a literal seven-offset star and an auxiliary \(q=101\), and verify 9664 actual square-root lifts on 94 usable horizontal residues. The values \(E(B)=5786,\ E(U)=6,\ \sum_v r_{B-U}(v)^2=112\) come from the genuine two-center first side. This is finite verification of the typed arithmetic and energy inequalities, not a finite proof of the asymptotic bound or a refutation of a second average \(1/P\).
