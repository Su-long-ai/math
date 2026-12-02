# Native B04 contour carries and a tied-q paired-path cap

This is a consequence of the
[fixed-profile nonidentity theorem](support-audit-b04-a05-weighted-prefix-transfer.md)
on genuine pure-cube native cycles. All graph edges are actual
four-root records. No correlation of entire contours is inferred
from a single common \(q\) row. These bounds do not replace the
four-pad operator, count arbitrary moving profiles, or prove E8.

Use original root diameter \(M\), \(n\) actual roots, and
polynomial-height integral pure coordinates \(W\) (an affine
pure normalization is allowed). For a native \(p\mid t\ne0\)
assume actual score-injective support modulo \(p\), \(W,W'\)
and \(h=W'-W\) units, and the existing exact/native leading
gates. At each stored or reversed step use its actual
\((\alpha,L)\), oriented level \(t_i=\varepsilon_i t\).
Let
\[
 H_i(X,Y)=A_{2,i}(Y-X)^3+3A_{1,i}X(Y-X)^2
                       +3(\alpha_i-1)X^2(Y-X),
 \qquad G_i(r)=H_i(1,r).
\]
In particular \(H_i(W_i,W_{i+1})=\varepsilon_i t\) on
the actual cycle. Let \(m=2k\) throughout.

## 1. One scalar controls all the first projective carries

Put \(d=v_p(t)\ge1\), \(\tau=t/p^d\bmod p\).
A depth-\((d+1)\) contour here is the word of **actual**
oriented pairs \((\alpha_i,L_i)\bmod p^{d+1}\), together
with the word of actual nonunit branch residues
\(r_i=W_{i+1}/W_i\bmod p\). These are the two quadratic
branches, since native \(p\mid t\) and \(p\nmid h_i\).
For each residue take the Hensel lift \(\Gamma_i\) of
\(G_i(r)=0\) to \(p^{d+1}\). It is determined by this very
contour, not by a prime or branch selected after the fact.
Write \(P_i=\prod_{j<i}\Gamma_j\) and \(\Lambda_i=P_i\bmod p\)
(\(P_0=1\)). For \(Z_0=W_0^3\), Taylor gives
\[
 {W_{i+1}\over W_i}\equiv
 \Gamma_i\left(1+p^d\,{\eta_i\over Z_0}\right)\pmod{p^{d+1}},
 \qquad
 \eta_i={\varepsilon_i\tau\over
   \bar\Gamma_i G_i'(\bar\Gamma_i)\Lambda_i^3}\quad(\bmod p).
\]
All displayed denominators are units. Multiplying and
using \(2d\ge d+1\), with \(S_i=\sum_{j<i}\eta_j\),
gives at every intermediate true vertex
\[
             W_i/W_0\equiv P_i(1+p^d S_i/Z_0)
                                      \pmod{p^{d+1}} .
\]
The terminal product first requires \(P_m\equiv1\bmod p^d\),
and then
\[
      (P_m-1)/p^d+S_m/Z_0\equiv0\pmod p .
\]
If \(S_m\ne0\), the contour permits at most one physical
start: the equation pins \(Z_0\) modulo \(p\), and the
actual cube-score injectivity pins the true root. The
remaining graph roots are fixed modulo \(p\) by the
branch word, and the two actual companion coordinates
are the marked affine expressions from the same shapes.
Thus all actual roots are fixed. Omitting the branch
word loses at most \(2^m\) lifts. Two different true
starts on the same contour necessarily have
\(P_m\equiv1\bmod p^{d+1}\) and \(S_m=0\).

The same formula still constrains this zero-terminal
case. On two aligned true cycles in a fixed contour,
all normalized projective lift differences are scalar
multiples of one fixed vector; for graph vertices,
\[
 p^{-d}(W_i'/W_0'-W_i/W_0)
       \equiv \Lambda_i S_i\bigl(Z_0'^{-1}-Z_0^{-1}\bigr)\pmod p .
\]
The companion coordinates are fixed affine
combinations of adjacent normalized vertices at this
depth, so they obey the same single-scalar law.
In particular the first-step coefficient is nonzero
(\(\eta_0\ne0\)). Three or more aligned cycles do not
have independently choosable projective carries.
This is a necessary condition on jointly lifted
contours; it does not prove that many edges force
such an aligned contour.

One can express the shallow obstruction in actual
ordinary labels. On the oriented edge set
\(Q_i=A_i^2-B_i^2-W_{i+1}^2+W_i^2\), its signed square
defect. Direct differentiation and the exact cubic
level give
\[
 {\partial H_i\over\partial Y}(W_i,W_{i+1})
       ={3(\varepsilon_i t-W_iQ_i)\over W_{i+1}-W_i}.
\]
Combining this with
\(\partial_Y H_i=W_i^2G_i'(W_{i+1}/W_i)\) shows that
\(S_m=0\) is precisely
\[
 \sum_i \varepsilon_i\,{W_{i+1}-W_i\over W_iW_{i+1}Q_i}=0
                                                 \quad(\bmod p).
\]
On reversing an edge both its gap and \(Q_i\) change
sign; \(\varepsilon_i\) accounts for traversal.
The **exact rational** rooted edge fibre of the
summand without \(\varepsilon_i\) is divisor size:
fix \(W\), the true level, and the value
\((W'-W)/(WW'Q)=a/b\ne0\) in lowest terms.
Then \(W'(b-aWQ)=bW\), so \(W'\mid bW\).
For each choice \(Q\) and the actual companion cube
difference are fixed; a nonzero cube difference
has divisor-size completions. This does not by
itself bound the corresponding modular fibre.

## 2. A uniform deep-contour cap and a necessary saturation test

For a fixed exact shape word take \(T_i=W_i/W_0\) and
\(U=t/W_0^3\). The normalized equations are
\(H_i(T_i,T_{i+1})=\varepsilon_i U,\ T_0=T_m=1\).
The equal-endpoint eliminant can be chosen explicitly:
\[
 F_0(Y,U)=Y-1,\qquad
 F_{j+1}(Y,U)=\operatorname{Res}_{T}
       \left(F_j(T,U),\,[H_j(T,Y)-\varepsilon_j U]/A_{2,j}\right),
 \qquad K(U)=F_m(1,U).
\]
Every \(F_j\) is monic in its endpoint variable; the
resultant propagates the exact multiset of reachable
endpoints over a generic \(U\). Thus \(K\) is nonzero
on a fixed nonidentity profile. If it vanished identically,
a component would realize a closed normalized path over
generic \(U\); adjoining \(W_0^3=t/U\) would give a
positive-dimensional closure of the same profile in
cube coordinates. This contradicts precisely the
[long-arc nonidentity result](support-prefix-trace-half-cycle-innovation.md)
with its gates, not merely nonzero first local jet.

The coefficients of \(K\) are polynomial-height
rationals of bounded degree and depend on a fixed
list of bounded-size rational operations in the shape
coefficients. Their denominators at the native \(p\)
are units. If two words have the same shapes modulo
\(p^b\), their eliminants agree modulo \(p^b\).
For one such exact word put
\[
             J(V)=K(p^d V),\qquad
             \ell=\min_j v_p([V^j]J).
\]
If \(\ell<b\), every actual cycle on the same contour
forces \(V=(t/p^d)Z_0^{-1}\bmod p\) to be a root
of the **same nonzero** reduced polynomial \(p^{-\ell}J\).
This gives at most \(\deg J\) actual starts and
\(O_k(1)\) actual cycles, allowing all boundedly many
branch choices. Conversely, more than \(\deg J\)
distinct physical starts on one depth-\(b\) contour
force every coefficient of \(J\) to be divisible
by \(p^b\), by evaluation at the distinct residues and
a unit Vandermonde. In original coefficients this is
\[
                    v_p([U^j]K)\ge \max(0,b-dj).
\]
Thus a genuinely populated shallow contour has a
simultaneous coefficient divisibility condition,
not just a bare leading product constraint.

Since \(p\ge M^\nu\) for fixed \(\nu>0\), both \(d\)
and the minimum valuation of the nonzero polynomial
of height \(M^{O_k(1)}\) are \(O_{k,\nu}(1)\).
A fixed sufficiently deep \(p^{B_k}\) contour therefore
always has \(O_k(1)\) lifts. All choices retain their
own native \(p,t\). At an already tied different prime
\(q\) with polynomial scale, unit shape denominators
and leading coefficients and actual cube-score
injectivity, the same argument uses \(d_q=v_q(t)\)
and includes \(d_q=0\). In fact at a fixed exact
profile only boundedly many polynomial-scale \(q\)
can kill every coefficient of \(K\) or its
denominator/leading gates, by the nonzero coefficient
and the exact polynomial-height divisors. This is
a per-profile statement, not a bound on the
number of shallow or deep profiles.

## 3. A genuine tied-q pair budget in a low-height p-homothety subcase

Take \(q\) the **existing independent crossing prime**
between two native cycles (or parts of them), \(q\ne p\),
\(q\nmid t\). Its actual condition on an aligned edge is
equality of the absolute first chord residue
\(a_e=W_i^3-W_{i+1}^3\) in the original native orientation.
It is not equality of a full shape profile modulo \(q\).
Assume actual cube-score injectivity on the participating
q-clean support and \(q\)-unit common affine score scale.
A matched run of \(\ell\) edges is required to have equal
stored orientations and matched \(q\) rows at **every**
edge in that run. The same \(q\) remains fixed.

For the extra p-condition suppose all corresponding
vertices in the run satisfy
\(W'\equiv \lambda W\pmod p\) for a single \(\lambda\ne1\).
This holds for example on an aligned mod-\(p\) shape
and branch word, with \(\lambda\) the ratio of its
two actual starting roots. It is not supplied by
an isolated \(q\) match. Suppose \(\lambda=u/v\bmod p\)
has a primitive representative of rational height
at most \(H\), with \(p\nmid uv\). Over the q-clean
support equality of the true q row forces the same
\(\sigma=W'^3-W^3\bmod q\) at both endpoints of
a matched edge, hence across the run. It cannot
be zero: q-score injectivity would give \(W'=W\),
contrary to the nontrivial p-unit homothety.

Fix \(\lambda,\sigma\). In unshifted integer
coordinates \(W'= (uW+pc)/v\). There are
\(O(1+HM/p)\) possible actual carries. The same
count uses original physical diameter in an affine
pure normalization \(W=A x+B\): \(p\nmid A\) makes
\(v x'-u x\) lie in one rational integer residue
class modulo \(p\), and its actual integer range
has diameter \(O(HM)\); each such original carry
gives one of the displayed \(c\)'s, independently
of the possibly large translation \(B\).
For each \(c\) the q-condition is the cubic
\[
 (u^3-v^3)W^3+3u^2pcW^2+3up^2c^2W+p^3c^3-v^3\sigma
                                                 \equiv0\pmod q .
\]
It is never identically zero, for \(q>3\): if the cubic
coefficient vanishes then both \(u,v\) are units
by primitivity. A nonzero \(c\bmod q\) gives a
nonzero quadratic coefficient, while \(c=0\bmod q\)
leaves a nonzero constant. Thus there are at most
three actual \(W\)'s per carry on the q-clean support.
In particular the actual vertex-pair bank size
\(r_\sigma\ll 1+HM/p\).

For fixed \(\lambda\), the p-injective support makes
\(W\mapsto W'\) a partial actual map, so
\(\sum_\sigma r_\sigma\le n\). On the simple physical
graph the paired run is determined by its vertices
and this map (an unthinned exact binary completion
would only cost subpower). Hence the number of true
ordered matched \(\ell\)-runs is
\[
 \ll_\ell \sum_\sigma r_\sigma^{\ell+1}
      \ll_\ell n (1+HM/p)^\ell .
\]
Union over a rational height-\(H\) slope menu incurs
\(O(H^2)\) as stated. A matched closed cycle uses only
\(m\) distinct vertices and obeys the analogous power
\(m-1\). In particular at near-original-height \(p\)
and \(H=n^{o(1)}\), a **fixed existing q** has only
\(n^{1+o(1)}\) such paired edge collisions (\(\ell=1\))
or bounded-length paired runs. A pair of genuine
distinct native rows itself attaches only
divisor-many \(q\mid a_e-a_f\); this does not bound
how much of the unrestricted operator lies in the
low-height slope/menu subcase.

The exact high-contour and paired-run caps thus
give two independent necessary structures, with
different hypotheses. High-height p homotheties,
mismatched native branches, and isolated \(q\)
crossings having no p-homothety coupling may still
dominate. In particular no same-q whole-word agreement
or new safety on the original four pads is claimed.

[Exact regression](../experiments/check_support_native_contour_carries.py)
checks the first-depth formula on actual pure closed
roots with native \(p\mid t\), a nonzero return
eliminant specialization, the crossed voltage
identity, and finite p/q-homothety pair banks.
