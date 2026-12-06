# Audit of the true prime-square cold condition: interval stock, distributed hot stock, and the restricted sixth-moment interface

**Unrestricted scalar eighth moment OPEN.** This audits the relative
shared-Gram benchmark from
[the true normalized shape proof](support-kummer-normalized-shared-gram.md).
The comparison uses actual cubic equality levels, actual ordered
eight-root records, exact \((Z,C)\), and the actual unit/good
\(D^2-D'^2\) chart. The hot model is not hypothetical eighth-moment
excess and does not refute any cold bound restricted to true
maximizers of the global original objective.

## 1. Honest finite dictionary results

The reproducible [integer experiment](../experiments/support-shared-gram-cold-dictionary-audit.js)
uses the same two ordered rows, with \(D=s(U-V)\),
\(Z=(UV+s^2)/D\), and \(C=s(U+V)(UV-s^2)/D^2\). For each \(p\)
it computes exact mass in joint \((Z,C)\bmod p^2\) bins.
Within each bin it subtracts the true \(D^2\bmod p\) collisions
and then the exact rational shape ties on the remaining chart.
The native two \(t,u\) roots must be distinct and nontorsion in
that chart. The script also computes the actual eight raw
residue-vector collisions, with no independent shuffling.

* For \(A=[1,52]\) and the 48 largest nonzero exact four-row score
  bins in the canonical orientation, there are 33,558 true
  ordered octets with eight distinct raw roots and 33,040 exact
  distinct shapes. The maximum first-row bin width is 47.
  Across 24 sample primes the above generic **nonexact**
  sum is 15,152, about \(0.0645\cdot G^2/\overline p^{\,2}\),
  where \(\overline p\) is the actual sample mean prime.
* For the two-scale Mahler dictionary below, with 3,160
  distinct positive raw roots and 20 exact score levels,
  there are 27,040 true private-root octets and 13,520
  exact distinct shapes. Taking only its 10 designated hot
  primes, the same generic nonexact sum is 18,256,552,
  about \(138.2\cdot G^2/\overline p^{\,2}\).
  At every target prime the top live shape bucket has
  1,352 actual records. At \(p=19\), for example,
  the 1,827,560 generic nonexact collision count survives
  even though the raw fully aliased contribution is not
  being counted as a different \(D^2\) chart. These are
  unit-weight counts on selected symmetric true exact-score
  squares, not an all-eighth-moment measurement. Both
  observed stocks are far below fifth-power excess.
The two ratios are descriptive sample diagnostics, not
prime number theorem statements for these finite lists.

## 2. An asymptotic hot-prime obstruction even away from exact ties

Use two pure cubic Mahler arms at the same true score \(s=4097\),
with anchors \((r,k)=(16,1)\), \((1,2)\) in the script. For each
target prime \(p\) take \(k_0\) parameter values in each arm,
all congruent to a fixed regular base choice modulo \(p^2\).
Their actual \(s\) remains 4097 and the two projected shore
residues are fixed modulo \(p^2\). All cross-arm edges are real
cubic octets, with eight distinct raw roots after a greedy
constant-degree collision avoidance. That is possible because
only the arm anchor is constant and the two anchors are
different; each other root polynomial and the numerator
polynomial in the free parameter are nonconstant.

Take two genuine scalar dilates of this \(p\)-specific arm
dictionary, with scaling factors \(c_p,c'_p\). All four roots
of each actual row are multiplied by that integer, so its
true score and \(N\) are both multiplied by the cube; \(X,Y\)
and the normalized shapes are unchanged. The two actual
score levels are different, and \(D^2\) scales by \(c_p^{12}\)
or \(c_p'^{12}\). Choose these two units with distinct twelfth
powers modulo \(p\). Thus their cross-level shape collisions
are in the **generic** \(D^2-D'^2\) unit chart. Use weight 1
for both cross orientations in each exact square. Choose
the scales for different primes greedily so those exact
score levels are all different.

There is a positive-density prime set on which the fixed
base arms have the ordinary chart: after finitely many
nonzero unary/paired flags, their fixed nonzero rational
twist product is a unit square on a fixed progression
\(p\equiv1\bmod m\) by quadratic reciprocity. The prime
number theorem in that fixed progression permits \(B\)
target primes in one dyadic bank with \(B\asymp P_0/\log P_0\).
Use \(p>13\) and exclude the finitely many exceptional
base primes needed for the nonbranch conditions. All
integer parameters and scales can be chosen at fixed
polynomial height in the size of the resulting raw set:
at each step only polynomially many previous raw roots,
shape branches or levels are forbidden, each excludes
boundedly many next parameters, and the progression has
step \(p^2\). One may choose \(k_0\) a fixed power of
\(P_0\). Disallow all rational equalities or the four
Möbius branches with previous \(X,Y\) pairs in a greedy
build (or use independent partner arms for the two
scales). This leaves \(\gg k_0^4\) **nonexact**
shape collisions across the two target levels per \(p\);
the simple finite test used the same parameters in both
scales, so loses only the explicitly removed exact
diagonal \(O(k_0^2)\) there.

Consequently for this family of true stocks
\(G\asymp B k_0^2\), and every nominated prime satisfies
\(S_{2,p}^{\rm generic,nonexact}\gg k_0^4\). Thus
\[
          \sum_{p\ {\rm nominated}} S_{2,p}^{\rm generic,nonexact}
              \gg G^2/B \gg G^2/P_0 ,
\]
not \(LG^2/P_0^2\). Dropping a few isolated bad primes
cannot repair it. With \(n\asymp Bk_0\) real roots this
has \(G=O(n^2/B)\). This is a counterexample to a
**density-agnostic** cold step, not to the target inequality.
It is at allowed fixed polynomial height, not a near
maximizer at critical \(M\asymp n^2\). A proof on the
original hypothetical excess must use its actual high
amplitude or additional arithmetic, rather than the
bounded-height decoder or one of the usual unweighted
inverse-sieve statements alone.

For example, [Walsh, *The algebraicity of ill-distributed sets*,
Theorems 1.2–1.3](https://arxiv.org/pdf/1307.0259) concern an
upper bound on **occupied classes of the same set** modulo
primes (the finite-window theorem uses a specific logarithmic
window). Large mass in collision sums modulo prime squares
allows disjoint hot portions at different primes, as above;
neither that theorem nor replacing \(p\) by \(p^2\) gives
the missing implication. Even ignoring the different
moduli, a collision-energy lower does not supply a support
upper for the entire weighted set.

## 3. An exact restricted six-cube interface for the raw deepest chart

Let \(q=p^2\), \(A_r=A\cap(r+q\mathbb Z)\), and let
\(F_r(\alpha)=\sum_{x\in A_r}e(\alpha f(x))\).
For the actual deepest raw tie the two independent
original scalar equalities and eight raw congruences
are exactly counted on the full unweighted support by
\[
 \operatorname{Raw}_q
  =\int_{\mathbb T^2}\left|\sum_r F_r(\alpha)F_r(\beta)\right|^8
                     d\alpha\,d\beta
  \le \left[\int_{\mathbb T}
              \left(\sum_r |F_r(\alpha)|^2\right)^4d\alpha\right]^2.
\]
This dominates the corresponding privately oriented
raw subset. There is no replacement of phase or measure:
the identity is coefficient orthogonality and the
inequality is a single Cauchy inequality in the
genuine residue index \(r\). Put
\[
 E_{6,q}^{\rm matched}
       =\int\left(\sum_r|F_r|^2\right)^3,\qquad
 B_q=\max_r|A_r|.
\]
Since \(\sum_r |F_r|^2\le nB_q\), the precise sufficient
bound is
\[
          \operatorname{Raw}_q \le n^2 B_q^2
                            (E_{6,q}^{\rm matched})^2 .
\]
Here the matched sixth moment has **three** actual chord
gap conditions modulo \(q\), with their residues allowed
to differ; it is not the sixth moment on a single
residue and not a coefficient-label fibre. This is the
needed restricted six-cube receiver if using this route.
An unconditional \(E_6\ll Ln^3\) would also pay it
at a sufficiently small polynomial \(P_0\), but would
already settle the unrestricted target by
\(E_8\le n^2 E_6\). That is not an available input.

The elementary average
\(\sum_{p\asymp P_0} E_{6,p^2}^{\rm matched}
\ll L E_6 + n^3\#\{p\}\)
follows by charging each genuine nonzero matched gap to
its bounded prime support; the exact triple diagonal
costs \(n^3\) per \(p\). This by itself does not supply
the square-mean estimate at \(G^2/P_0^6\).
Cauchy interpolation \(E_6^2\le E_4 E_8\) with
\(E_4\ll Ln^2\) is also too weak at the small powered
window. Entirely same **exact** score and any true
exact raw overlap between replicas are different:
their global masses are bounded by \(Ln^4G\) and
\(Ln^5G\), respectively, from the original binary
divisor receiver, so the extra small prime window can
be absorbed with slack on hypothetical excess. The
unresolved cold step concerns distinct integers, not
the removed exact collisions.

## 4. A sharper optimizer-only raw criterion, and its exact missing exponent

Independently of the six-cube inequality, let \(w\ge0\) be an
actual weighted extremizer on the same palette, normalized
\(\|w\|_r=1\) at \(r=8/(5+\varkappa)\), with weighted optimum
\(T_w=K\) and original eight-linear estimate \(K\prod_i\|a_i\|_r\)
by Hölder. Put \(\mu(x)=w(x)^r\). For
\[
        b_q=\sum_{\substack{x\ne x'\\x=x'\bmod q}}
                           \mu(x)\mu(x')
\]
there is the exact tensorized upper
\[
       \operatorname{Raw}^{\rm no\ exact\ overlap}_{q,w}
                  \le T_w^2\, b_q^{5+\varkappa}.
\]
Indeed for the original pair-of-octets give the \(i\)-th
true two-copy slot the coefficient
\(w(x)w(x'){\bf1}_{x\ne x',\,x=x'\bmod q}\). Apply the
original multilinear extremal estimate to the first
copy with the second fixed, then again on the second
with the first \(\ell^r\) norms as weights. The input
norms are exactly \(b_q^{1/r}\). This step uses the
same optimizer bound twice; it does not assume independent
sampling of the eight output pairs. Removing exact physical
overlaps from a given application must be justified in the
applicable weighted normalization, not from this bound.

For \(q=p^2,\ p\asymp P_0=n^\gamma\), the plain divisor
charge gives \(\sum_p b_q=O(1)\), so on most primes it
only supplies \(b_q\le L/P_0\). Together with the tensor
bound this gives at best \(L T_w^2/P_0^{4+\varkappa}\)
on such a bank, not the \(LT_w^2/P_0^6\) relative second
moment needed here. A genuine weighted
\(b_q\le L P_0^{-7/(5+\varkappa)}\) on most retained primes
would suffice for this deepest raw branch by summing
the tensor estimate over the bank. This is a specific
prime-square raw pair-mass improvement, not a demand
for the full sharp power \(P_0^{-2}\). It is not inferred
from ordinary additive energy diffusion: the
Cauchy estimate with the **integer** progression of
possible differences is
\(b_q\ll\sqrt{M/q}\,E_+(\mu)^{1/2}\), still too large
in the critical \(M\asymp n^2\) sparse range for small
\(P_0\). Nor does this tensor condition directly pay
the separate ordinary \((Z,C)\)-match branch whose
eight raw coordinates need not agree.
