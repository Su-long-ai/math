# Simultaneous exact translations of the original chord alphabets

**Proved in the critical low-fold model; not an unrestricted bound.** Fix
an integral cubic \(f\), \(M=n^{2+o(1)}\), and \(X\subset[-M,M]\) of size
\(n\). Let \(S=f(X)\) and assume \(|jS|\le n^{2+o(1)}\) for each fixed
\(j\). Write \(L=n^{o(1)}\) for a changing factor, uniform at fixed
exponents. Unlike an ordinary translation test which evaluates \(f\) at
arguments not necessarily in \(X\), every word below uses actual roots of
\(X\). The common displacement is a true integer **score** shift, not
a shift by which \(X\) is invariant.

For a bank of \(k\ge2\) independent primes \(p_i\asymp n^{\beta_i}\),
\(0<\beta_i<1\) fixed, choose disjoint dyads when exponents coincide.
Set \(D=\prod_i p_i\), \(\kappa=\sum_i\beta_i<2\), \(Q=n^2/D\). Define
\[
 C_i=\{f(x)-f(y)\ne0:x,y\in X,\ p_i\mid x-y\},\qquad
 R_i(h)=|\{(u,v)\in C_i^2:u-v=h\}|.
\]
For almost all bank tuples there are at least \(Q/L\) different nonzero
\(h\in D\mathbb Z\) with
\[
                         R_i(h)\ \ge\ |C_i|/L\qquad(1\le i\le k).       \tag{1}
\]
Each \(C_i\) has size between \(n^2/(Lp_i)\) and \(Ln^2/p_i\). Across
the bank there are \(n^{2-o(1)}\) distinct actual \(h\) with this
property for some tuple of primes. In particular if the first bank's
exponent is small, all those \(h\) have at least
\(n^{2-\beta_1-o(1)}\) true four-root difference representations.

If \(\kappa<1\), the same statements hold with the simultaneous extra
condition \(h=f(u)-f(v)\) for actual \(u,v\in X\).
For \(f(x)=x^3\) and primes \(p_i\equiv2\bmod3\), this anchor also
has \(D\mid u-v\), since cubing is a permutation modulo each \(p_i\).
Thus on every axis it participates in true six-root relations with
three actual raw-congruent chord pairs. No identity between the
individual raw gaps on different axes is inferred.

## 1. Quotient volume from fully independent ordinary primes

The elementary binary difference divisor bound gives
\(|\{(x,y)\in X^2:f(x)-f(y)=c\}|\le L\) for \(c\ne0\):
\(x-y\) divides \(c\) and after its choice one solves a quadratic.
At zero there are at most \(3n\) pairs. Thus the fourth moment is at
most \(Ln^2\) and \(Y=2S\) has size \(n^{2+o(1)}\) by Cauchy.
Every fixed signed fold has size \(\le Ln^2\) by the Ruzsa triangle
inequality with intermediary \(-Y\) and the given bounds on positive
folds.

The number of bank tuples is the product of the dyadic scales
up to subpower factors, and is thus between \(D/L\) and \(LD\). Moduli that
vary within the bank are denoted by the same letter \(D\) here;
a modulus has at most \(k!\) names. Summing the number of ordered
congruences of two elements of \(Y\) over this bank, a nonzero integer
difference of polynomial height occurs for divisor-many moduli.
The bank average is consequently at most
\(L(|Y|+|Y|^2/D)\). By Markov and Cauchy, at almost every tuple,
\(|Y\bmod D|\ge D/L\). The losses can decrease to zero in exponent
slowly enough; this elementary argument is for independent ordinary
factors, not a claim about independent powers sharing primes.

Put \(Z=2S-2S\). Add one representative of each occupied class of
\(Y\bmod D\) to elements of an arbitrary single class of \(Z\bmod
D\). This operation is injective in both choices and lands in \(Z+Y\).
It follows, **uniformly over translations** at every good tuple, that
\[
                        |Z\cap(a+D\mathbb Z)|\le LQ.                    \tag{2}
\]
For each \(p_i\), Cauchy in the true raw residue classes gives at least
\(n^2/p_i-O_f(n)\) ordered nonzero score chords. Factorization converts
this to \(|C_i|\ge n^2/(Lp_i)\). The converse follows from the
[all-grid theorem](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md);
alternatively it follows for almost all individual bank primes by
summing divisors of nonzero raw differences. A union bound suffices
for the latter variant. With that variant the argument only
requires polynomial height, not the critical exponent two.

## 2. A single Cauchy argument over all actual cells

Write \(B_{ij}=C_i\cap(j+D\mathbb Z)\). Only \(D/p_i\) of these cells
may be nonempty. Fix one nonempty actual cell on each axis. On their
product consider the integer map
\[
                   (b_1,\ldots,b_k)\longmapsto
                           (b_1-b_2,\ldots,b_1-b_k).
\]
Each coordinate lies in \(Z\) and a fixed residue class, so by (2)
the image has cardinality at most \((LQ)^{k-1}\). Two tuples agree
in their images precisely when the coordinatewise shifts all equal
the same \(h\). Therefore
\[
             \sum_h\prod_i r_{B_{ij_i}-B_{ij_i}}(h)
              \ \ge\ \frac{\prod_i|B_{ij_i}|^2}{(LQ)^{k-1}}.
\]
Sum over *all* cell tuples. A shift divisible by \(D\) stays within
each cell, and every other shift contributes zero. Hence
\[
 \sum_{D\mid h}\prod_i R_i(h)
 \ \ge\ (LQ)^{1-k}\prod_i\sum_j|B_{ij}|^2
 \ \ge\ \frac{Q}{L}\prod_i |C_i|.                                     \tag{3}
\]
The last inequality is Cauchy over \(D/p_i\) cells and the lower
bound on \(|C_i|\). These are unweighted distinct score alphabets;
choosing a genuine representation for each score gives bona fide
ordered records and requires no model section.

The zero displacement contributes exactly \(\prod_i|C_i|\),
negligible as \(Q\ge n^{2-\kappa-o(1)}\). All possible displacements
lie in the at most \(LQ\) elements of \(Z\cap D\mathbb Z\); always
\(R_i(h)\le |C_i|\). The part where any one \(R_i(h)\) is below a
sufficiently small subpower multiple of \(|C_i|\) is negligible in
(3). This proves (1). Any fixed nonzero \(h\) has divisor-many
possible moduli \(D\) and at most \(k!\) names per modulus, proving
the distinct count across the bank.

## 3. Adding one actual two-root anchor

Fix \(s_0\in S\). Repeat the preceding cell argument with the
extra alphabet \(S-s_0\subset S-S\), still using (2).
Its sum of squared \(D\)-cell occupancies is at least \(|S|^2/D\ge
Q/9\), so the extra image factor \(LQ\) does not change the lower
bound \(Q\prod_i|C_i|/L\). The zero displacement now costs
\(|S|\prod_i|C_i|\), and is negligible only when \(\kappa<1\)
in this argument. Each nonzero displacement has at most \(L\) anchor
representations by the binary divisor bound; this allows the same
pruning and counting of distinct shifts. In particular one cannot
assume the anchoring survives for \(D>n\) from this proof.

**Remaining test.** A common displacement of score alphabets in
(1) is not a supplied shorter list of raw root differences, a short
ordinary translation inside \(X\), or a nonzero phase on the original
eighth-moment winner. Without one further true transfer the sharp
scalar fifth-scale bound and the global near-six contradiction remain
open.
