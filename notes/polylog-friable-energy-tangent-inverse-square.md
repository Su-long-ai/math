
# Paying the large shift generator at the exact tangent corner

This is a continuation of the [exact rational tangent ledger](polylog-friable-energy-signed-cross-moduli.md#8-a-fixed-power-bound-for-the-clean-exact-tangent-component).
It does **not** prove the smooth additive-energy target. It improves the
count of compatible *exact rational* pairs at a common large nonzero
integer shift, not the corresponding modular or signed-weighted count.

## 1. Short inverse-square receiver modulo a smooth source

Let \(M\) be an odd squarefree modulus with \(P^+(M)\le M^{o(1)}\),
\(C\) a unit, \(R=M^\rho\) with \(\rho\) in a fixed neighborhood
of \(1/3\), and \(J_0<M\). In the following bounds \(M^{o(1)}\)
is uniform in the unit \(C\) and in the interval locations.
For \(1\le s\le M^{1/48}\), set
\[
 K_M(r;s)=\sum_{x\bmod M:\ r x^2=C}e_M(sx).
\]
The two elementary residue-class Cauchy steps of the
[\(q\)-van der Corput method](https://arxiv.org/pdf/1603.07060)
give
\[
 \left|\sum_{r\in I,\ |I|\le R}K_M(r;s)\right|
       \ll M^{3\rho/4+1/16+o(1)}.                         \tag{1}
\]
The details below verify the relevant complete correlation instead of
assuming an unspecified trace-function hypothesis.

Factor \(M=M_1M_2M_3\) with pairwise coprime factors,
\(M_2,M_3=M^{1/4+o(1)}\) and \(M_1=M^{1/2+o(1)}\), putting
the primes dividing \(2s\) into \(M_3\); greedy completion is possible
because the prescribed factor is at most \(2s\) and the remaining
prime factors are subpower. Under CRT the local additive coefficient
is \(s\) times a unit. Freeze the \(M_3\) part by shifts \(hM_3\),
\(1\le h\ll R/M_3\). For the resulting two-shift sum, freeze its
\(M_2\) part by shifts \(kM_2\), \(1\le k\ll R/M_2\).
One such step, on a bounded-product trace over an interval of length
at most \(R\), bounds the squared sum by \(M^{o(1)}\) times
\[
 RQ+R\ \mathbb E_{1\le h\le\lfloor R/Q\rfloor}|S_h|
\]
where \(Q\) is the factor frozen and \(S_h\) is the remaining
shift correlation over the genuine overlap interval. To see this,
extend the nonperiodic factor by zero, average its translates
by \(hQ\) before Cauchy, and split the diagonal \(h=h'\)
from the nonzero differences; the extended support has length
\(O(R)\). The bounded-product factors cost only \(M^{o(1)}\).

For the final four-shift correlation at a prime \(p\mid M_1\),
write \(a=hM_3\), \(b=kM_2\). If \(p\nmid hk\), the multiset
\(0,a,b,a+b\) always has a unique offset, also when \(a=\pm b\)
because \(p\) is odd. On the curve with a square root
\(x_i^2=C/(r+d_i)\) at each distinct offset \(d_i\), all the
square classes are independent: each has an odd valuation at its
own pole. The multiquadratic curve is thus geometrically connected,
and has bounded genus by tame Riemann--Hurwitz (degree at most 16
and at most five branch places). At a repeated offset each choice
of the repeated roots reduces to a sign choice on this curve.
At the unique offset the signed root phase has a **simple pole**:
the cover has ramification index two there, the other roots are
regular, and the linear completion twist in \(r\) is regular.
The phase is not an Artin--Schreier coboundary. The complete
additive Weil bound on this curve is \(O(\sqrt p)\), uniformly in
the linear twist; the poles and omitted points have bounded total
degree. For \(p\mid hk\) use the trivial \(O(p)\) bound.
CRT and interval completion therefore give
\(M^{o(1)}\sqrt{M_1}\sqrt{(M_1,hk)}\). The latter gcd loss
has average \(M^{o(1)}\), since
\(\sqrt{(M_1,hk)}\le\sqrt{(M_1,h)}\sqrt{(M_1,k)}\) and
\[
 H^{-1}\sum_{1\le j\le H}\sqrt{(M_1,j)}
 \le \sum_{u\mid M_1}u^{-1/2}=M^{o(1)} .
\]
There is no \(+1\) loss for large \(u\): the averaged differences are
positive integers divisible by \(u\). Combining the two Cauchy
steps and taking the square root of the averaged inner bound
gives
\[
 |S|^2\ll M^{o(1)}
 \left(RM_3+R(RM_2+R\sqrt{M_1})^{1/2}\right).
\]
Near \(\rho=1/3\) this is exactly (1).

Apply the interval Erdős--Turán inequality to the multiset of roots
\(x/M\) for \(r\in I\), whose cardinality is at most \(R M^{o(1)}\).
With truncation \(M^{1/48}\), (1) gives, for intervals of length \(J_0\),
\[
 \#\{r\in I,\ j\in I': rj^2=C\pmod M\}
 \ll M^{o(1)}\left(RJ_0/M+R M^{-1/48}
                 +M^{3\rho/4+1/16}\right).              \tag{2}
\]
The critical \(R=M^{1/3+o(1)}, J_0=M^{5/6+o(1)}\) count is
\(M^{5/16+o(1)}\), a saving of \(M^{1/48}\) over the
single-modular-root-per-\(r\) bound. We only use this locally in
\(\rho\); no uniform statement at short \(R\) is inferred.


The same derivation can be balanced for \(R=X^\rho\) and
\(M=X^{1-o(1)}\), with \(\rho\) in a fixed small neighborhood
of \(1/3\). Put
\[
 \sigma=(4\rho-1)/14,\qquad
 M_3=X^{\rho-2\sigma+o(1)},\quad
 M_2=X^{\rho-4\sigma+o(1)},\quad
 M_1=X^{2\rho-8\sigma+o(1)} .
\]
These exponents sum to \(1\); \(M_1>R\) in this range,
and \(s\le X^\sigma\) fits within the frozen factor.
The three \(S\)-bounds balance at \(X^{\rho-\sigma+o(1)}\).
If \(r\le X^\rho\) and \(j=O(X/\sqrt r)\), first pay
\(r\le X^{\rho-\sigma}\) by the elementary per-\(r\) count.
Apply the balanced estimate on the remaining \(r\)-interval
with \(J_0=O(X^{1-(\rho-\sigma)/2})\).
The expected-volume term has exponent \(\rho-(\rho-\sigma)/2\),
which is smaller than \(\rho-\sigma\) here. This gives
\[
 \#\{r\le X^\rho,\ j=O(X/\sqrt r):
          rj^2=C\pmod M\}
     \ll X^{(10\rho+1)/14+o(1)}.                         \tag{3a}
\]

## 2. Removing the small shift-generator gate for large real shifts

Work with two distinct actual words on the same rational tangent line,
with common nonzero shift \(h\). Suppose
\[
 \begin{gathered}
  |h|,\ |a|\ge X^{1-o(1)},\qquad J=bc-ad\ne0,\\
  \ell_h,\ \ell_a,\ (h,J),\ (a,bc),\
  \gcd(a,b),\ \gcd(c,d),\ \gcd(a,c),\ \gcd(b,d)\le X^{o(1)}.
 \end{gathered}
\]
Here \(\ell_n^2\) is the largest square dividing \(|n|\); a
hypothesis on each source row gcd is made because either row can
be dominant. Then this ordered pair inventory is
\(O(X^{3/2-1/180+o(1)})\), **without** assuming a small shift
generator. The AP occupancy used below is the same for the
actual smooth-stock coordinates as in section 8 of the signed ledger.

Let \(K\) be primitive affine direction height, \(B\) primitive
Plücker height, \(\delta=\delta_H\), and \(U,V\) contact heights;
transpose and rename the coordinates in the line incidence so
that \(U\ge V\). A transposed row is an original column, which is why the gcd gate
covers both. We use the **original** \(a,bc\) when applying (2).
By section 8, \(B=K\delta X^{o(1)}\) and for each source there
are only \(X^{o(1)}\) rays; each ray has at most
\(X^{o(1)}(X/K)^{1/3}\) actual mates.

Strip from \(\delta\) extra prime powers and primes dividing \(J\),
leaving a squarefree \(D=\delta X^{o(1)}\) in the sense that
\(\delta/D=X^{o(1)}\). Indeed \(\delta\mid h\);
the discarded extra prime powers are bounded by \(\ell_h^2\).
In the adapted basis of section 8 write the two primitive line
generators as \(R=uv^{\mathsf T}\) and the quotient pair
\((A_0,B_0)\), with source scale \(\beta\). We have
\[
 H(R)=\bar u\,\bar v,\qquad
 H(D_{\rm line})=A_0\bar u\,\bar w_1+B_0\bar z\,\bar v ,
\]
where a bar is the sum of a vector's two coordinates and
\(w_1\) is the primitive row dual to the complementary
unimodular column (up to sign). For \(p\mid D\),
\(p\nmid J=\pm\beta^2 A_0B_0\). The first displayed identity
makes at least one contact sum zero modulo \(p\); the second,
using unimodularity, makes the other zero too. Thus
\(D\mid\bar u,\bar v\). The nonaxis case has both sums nonzero,
so \(D\ll V\le U\).

Fix a \(D\) in its dyad, one \(v\) of height \(V\) with
\(0\ne \bar v=0\bmod D\), the actual dominant row \(i\),
and its divisors \(u_i,A_0\) as in the small-height incidence.
The other coordinate of \(u\) is \(-u_i+Dk\), and the determinant
recovery congruence becomes the homogeneous lattice
\[
      D \xi_i k+\beta B_0=0\pmod {u_i}
\]
(up to harmless signs). Its determinant is \(\gg U X^{-o(1)}\):
\((\beta,u_i)\) divides \(\xi_i\) as
\(\xi_i=\alpha u_i+\beta B_0 z_i\), and
\((u_i,\xi_i)\) is bounded by the actual row gcd.
The containing rectangle is
\(|k|\ll U/D,\ |B_0|\ll B/V^2\).

Adjoin the lattice origin even though it is not an admissible
source. If the resulting rectangle stock is noncollinear,
triangulation bounds its size by \(X^{o(1)}B/(D V^2)\).
If collinear, the two parameters are integral multiples of a
primitive direction; neither coordinate can be zero on an
admissible point (\(k=0\) is an axis, \(B_0=0\) is degenerate).
The recovered other actual row is affine in that multiplier,
with at least one nonconstant coordinate since \(gu_{\rm other}\)
is nonconstant. Actual smoothness and AP occupancy bound this
count by
\(X^{o(1)}\min(U/D,B/V^2)^{1/3}\).
There are \(O(V^2/D)\) admissible \(v\)'s for fixed \(D\),
since their nonzero sum is a multiple of \(D\) and \(D\ll V\).
Summing \(O(D)\) possible \(D\)'s in a dyad cancels this
divisibility factor. Dyadic splitting, the admissible
source-row bound \(N^2\le X^{2/3+o(1)}\), and the mate cap now
give the following two pair bounds:
\[
 X^{1+o(1)}K^{2/3}\quad\hbox{(noncollinear)},\qquad
 X^{1+o(1)}V^2K^{-1/3}\min(U/D,B/V^2)^{1/3}\quad\hbox{(collinear)}.
                                                               \tag{3}
\]
The first follows because \(B\le KD X^{o(1)}\). Pair it with
the trivial source bound \(N^4(X/K)^{1/3}\); their minimum is
at most \(X^{13/9+o(1)}\).

For the second, write \(\kappa,d,u,v\) for the base-\(X\)
logarithms of \(K,D,U,V\); ignore subpower slack until the end.
The Plücker minors bound \(A_0U^2,B_0V^2\) in absolute value
by \(B\). Hence the positive squarefree part \(r\) of \(J\)
is at most \(X^\rho\), where \(\rho=2(\kappa+d-u-v)\),
since \(J=\pm\beta^2A_0B_0\).
For fixed original roots \(a,b,c\) and sign, \(J=\pm rj^2\)
imposes \(rj^2=\pm bc\pmod M\), with
\(M=\operatorname{rad}(|a|)/( \operatorname{rad}(|a|),2bc)\)
odd, squarefree, friable, and \(X^{1-o(1)}\).
For each \(r\) this has \(X^{o(1)}\) \(j\)'s of
size \(O(X/\sqrt r)\): each residue has at most
\(2^{\omega(M)}\) unit square roots and there are \(X^{o(1)}\)
periods if needed. The fourth root is recovered from \(J\).
Consequently the three exponents whose minimum is available are
\[
 \begin{split}
 a_1&=1+2v-\kappa/3+\min(u-d,\kappa+d-2v)/3,\\
 a_2&=5/3-\kappa/3,\qquad
 a_3=4/3+\rho-\kappa/3 .
 \end{split}
\]
To see exactly where saving is needed, set \(\eta=1/180\)
and assume all three are at least \(3/2-\eta\).
Then
\[
 \kappa\le1/2+3\eta,\quad
 u+v\le5\kappa/6+d-1/12+\eta/2,\quad
 5v\ge19/12+\kappa/6-7\eta/2 .
\]
The last bound uses \(a_1\) with the minimum replaced by \(u-d\).
Since \(d\le v\le u\), one also has
\(v\le5\kappa/6-1/12+\eta/2\), forcing
\[
 \kappa\ge1/2-3\eta/2,\qquad
 \rho\ge1/6+\kappa/3-\eta\ge1/3-3\eta/2 .
\]
A sharper upper for \(\rho\) uses \(w=u+v-d\ge v\).
The \(a_1\) inequality with the same minimum bound gives
\(5v+w\ge3/2+\kappa-3\eta\), so
\(w\ge1/4+\kappa/6-\eta/2\) and
\(\rho=2(\kappa-w)\le5\kappa/3-1/2+\eta\).
In particular \(\rho\le1/3+6\eta\); this entire interval
lies within the range of (3a). The source exponent \(a_3\)
can therefore be replaced by \(4/3-\kappa/3+(10\rho+1)/14\).
Using the last upper for \(\rho\), this grows with \(\kappa\),
and at \(\kappa=1/2+3\eta\) it is
\(3/2-1/42+23\eta/7=3/2-\eta\).
If any former bound was below \(3/2-\eta\), it already
suffices. Subpower slack is absorbed in the \(o(1)\) exponent.
The separately counted axes remain below this scale.

This leaves three explicit gaps: sources outside these large-shift
and primitive/squarepart gates, genuinely modular compatible
tangencies, and showing the signed weak fourth moment is bounded
by these inventories. In particular the inverse-square gain at
a squarefree **source** modulus is not a statement about small
ordinary \(p^2\) in the original signed Gram.
