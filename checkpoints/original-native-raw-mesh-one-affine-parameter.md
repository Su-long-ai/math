# One true affine mixing parameter and an additional raw mesh, at every fixed excess

**Proved signed supply with actual target decoding, not the
scalar upper.** At all fixed excesses one can simultaneously
enforce a native score chart, a nontrivial *common affine*
two-input/two-output mixing map, and a further raw divisor on
all four horizontal edges. The multiplier range and the
centre may be tested on prescribed short lists with the
tradeoff below. Each target is an actual root in a single
fixed alphabet. The two books have an equal **integer** lag,
not just equal labels or equal residues. The proof is by a
positive Fourier test and bounded lag clipping, not a claim
of equidistribution.

## 1. Statement and decoder

Use a monotone comparable shell of polynomial height, fixed
integral cubic \(z_x=f(x)\), \(n=|A|\), \(F_A(\theta)=
\sum_{x\in A}e(\theta z_x)\), \(G_A=|F_A|^4\), and
\[
 T=\int G_A^2\ge n^{5+\delta},\qquad
 H_A(d)=\int G_A(\theta)G_A(\theta+d)\,d\theta\ge T/L_0,
 \quad L_0=n^{o(1)}
\]
for fixed \(\delta>0\). Use \(L=n^{o(1)}\) for changing
losses; the binary sum and nonzero difference multiplicities
are at most \(L\) by the cubic divisor bound.

Here **\(q\)** is the native score prime, \(q\asymp n\);
one can also use \(q\asymp n^\beta,\ \beta\ge1\).
Use \(p\asymp n^\alpha\) for a fresh raw prime, or put
\(p=1\) for no auxiliary condition. Require fixed
\[
             \alpha\ge0,\qquad \alpha+\beta\le1+\delta-\eta,
             \qquad \eta>0 .
\]
For \(\alpha=0\) a fixed raw modulus is allowed. Take
\(m=pq\). For almost all pairs (or almost all \(q\) for
fixed \(p\)), fix one \(B\subset A\) with at most one root
per score residue mod \(q\), before any displacement or menus.
No hereditary, near-sixth or spectral isolation hypothesis is
needed.

A book is an ordered pair of actual horizontal chords
\((x,y),(x',y')\in B^2\), both with endpoints equal modulo
\(p\). Put \(g(x,y)=z_x-z_y\). Require
\[
 u=g(x,y)=g(x',y')\pmod q,\qquad
 s=z_x-z_{x'}=z_y-z_{y'}\pmod q,\qquad
 v=g(x,y)-g(x',y')\in m\mathbb Z\setminus\{0\}.
\]
The two books must have identical integer \(v\) and all eight
roots must be distinct. Thus both \(u,s\ne0\) in each book.
The positive source roots in the first are \(x,y'\); those in
the second are \(x',y\).

Choose a nonnegative weight \(w\) on \(\mathbb F_q\) with
nonnegative Fourier transform, \(w(0)=1\) and
\[
       W=\sum w(t)\ge L' n^4 p q^2/T                              \tag{1}
\]
for a sufficiently large subpower \(L'\). The following two
options work separately.

* **Translation.** Label each book by \(t=s\). This is the
  [one-common-colour decoder](original-native-one-common-color.md)
  with an extra raw congruence in the other direction.
* **Affine mixing.** For any prescribed \(k\in\mathbb F_q^\times\)
  there is one centre \(c\in\mathbb F_q\). Discard \(u=c\) and
  set \(t=k s/(u-c)\). Require \(t\ne0,\pm k\).
  Alternatively, prescribe **any** list of centres
  \(\mathcal C\) of size
  \[
               |\mathcal C|\ge\max(2,L' n^5 q/T).                \tag{2}
  \]
  Then one can take \(c\in\mathcal C\) and a common \(k\ne0\)
  chosen in the field. This is a tradeoff: (2) is not asserted
  simultaneously with an arbitrarily fixed \(k\).

For both options there are weights \(0\le b_t(v)\le1\)
depending only on the two displayed labels \(t,v\), once the
chart and its parameters have been fixed, with
\[
 \boxed{\displaystyle
  \operatorname{Re}\sum_{\substack{\text{proper pairs of books}\\
                                   \text{same }t,\ \text{same }v}}
             w(t)b_t(v)e(-dv)
       \ \ge\ \frac{W T}{L p^3q^3}.}                             \tag{3}
\]
In particular one common nonzero \(t\) in the prescribed support
retains at least \(T/(L m^3)\) with its lag weight (or on a
lag superlevel set by layer cake). At \(d=0\) drop the lag
weight. At other displacements we do **not** discard it without
cost. The useful \(t\) and global affine parameters can depend
on the test and \(d\).

In the mixing option write \(A_1=z_x,\ A_2=z_{y'}\)
as field elements and \(\lambda=t/(k+t)\).
Since \(A_1-A_2=u+s\), the **true opposite targets** satisfy
\[
 \begin{pmatrix}z_y\\z_{x'}\end{pmatrix}
 =
 \begin{pmatrix}\lambda&1-\lambda\\1-\lambda&\lambda\end{pmatrix}
 \begin{pmatrix}A_1\\A_2\end{pmatrix}
 +\begin{pmatrix}-\lambda c\\ \lambda c\end{pmatrix}
                                \pmod q .                        \tag{4}
\]
The determinant \((t-k)/(t+k)\) is nonzero, and neither
mixing coefficient vanishes. For the second book use the
inverse. Each required score has at most one actual lift in
\(B\), or the record does not exist. If desired choose integer
representatives of \(k,c\) divisible by \(p\) and of \(t\)
coprime to \(p\), by CRT. The cleared equations also hold
modulo \(p\) by the raw rows, hence (4) then holds modulo
\(pq\) with those representatives. This is not an extra
independent digit assertion.

For example \(w(t)=r_{E-E}(t)/|E|\) works for **every** fixed
\(E\subset\mathbb F_q\) of sufficient size in (1). Dilated
intervals give \(O(|E|)\) candidate labels. At \(q\asymp n\)
one may take \(|E|=n^{1-\delta+\alpha+o(1)}\) and, in the
second version, \(|\mathcal C|=n^{1-\delta+o(1)}\). At
\(T=n^{6-o(1)}\) and fixed \(p\) both lists are subpower;
the free global scale \(k\) in that version is **not** counted
as a short list. It is not independently selected per source.

## 2. Price the chart and the lag before picking its label

Use the trimming and centering proof in
[§2 of the common-colour proof](original-native-one-common-color.md#2-a-fixed-genuinely-injective-alphabet).
First cap raw \(p\)-rows at \(Ln/p\); then cap score classes
mod \(q\) at a large subpower \(J\) and select one or no
root independently from each such class. The expected loads of
a fixed root are at most \(1+Ln/p\) and \(1+Ln/q\), respectively,
by the divisor average; a fixed \(p\) uses the trivial row
bound with a constant loss. For almost all pairs the discarded
set has eighth moment \(o(T/L_0^8)\) by the one-slot argument.
The independent centred error has expected eighth moment
\(O(n^4)\). Thus there is one \(B\) with the row cap and
score injectivity for which \(H_B(d)\ge T/L\) simultaneously
at all winning shifts. The same proof works above native scale
because there are at most \(n\) nonempty classes.

Put \(C(v)=\widehat G_B(v)\), so \(0\le C(v)\le Ln^2\).
On almost all pairs
\[
 \sum_{v\ne0:\,m\mid v} C(v)^2\le LT/m,\qquad
 \#\{\text{first books with }v\ne0\}\le Ln^4/(p^2 q).             \tag{5}
\]
The first estimate is the divisor test on the full original
\(G_A\). For the second, **before the \(q\)-dependent choices**
there are at most \(Ln^4/p^2\) ordered pairs of raw row chords
after the raw cap. Each nonzero lag has at most \(L\) possible
\(q\)'s. This absolute bound survives all subsequent restrictions.

## 3. A positive test on the first book

Let \(\mathcal E\) consist of the ordered nontrivial raw row
chords of \(B\). Put
\[
 U=\sum_{r\bmod p}|F_{B_r}|^2,\qquad
 V=U-|B|=\sum_{e\in\mathcal E} e(\theta g(e)).
\]
This \(V\) is real. We have
\(V^2\ge G_B/(2p^2)-n^2\), whence
\[
       \int V^2 G_B(\theta+d)\,d\theta \ge T/(Lp^2)
\]
since \(n^4p^2\) is power-smaller than \(T\).

For each horizontal residue \(u\ne0\) write \(V_u\) for
the partial sum of its chords. For any \(a_u\ne0\), weighting
two chords \(e=(x,y),e'=(x',y')\) of this \(u\) by
\(w(a_u(z_x-z_{x'}))\) gives
\[
 \sum_{e,e'\,:\,u} w(a_u(z_x-z_{x'})) e(\theta(g(e)-g(e')))
                 \ \ge\ (W/q)|V_u|^2 .
\]
Indeed each Fourier coefficient of the weight multiplies a
squared modulus; retain the constant frequency. Sum over \(u\)
and use Cauchy, giving \(W V^2/q^2\) in the translation case.

For mixing let \(a_u=k/(u-c)\), omitting \(u=c\). Average over
\(c\) uniformly in the full field or in the prescribed list.
For each \(u\) at least half the centres remain. To exclude
\(t=\pm k\) replace \(w(t)\) during the argument by
\[
 w_k(t)=w(t)\frac{\cos(\pi/q)+\cos(2\pi l t/q)}{1+\cos(\pi/q)},
                 \qquad l k=(q-1)/2\bmod q .
\]
This is nonnegative, at most \(w\), zero at both forbidden
labels, and has nonnegative Fourier transform (product on the
group). Its mass is at least \(W/3\) by the nonnegative
Fourier coefficient of \(w\) at \(l\). In the prescribed-list
case also average over all \(k\ne0\). The lower is thus
\(\gg W V^2/q^2\) on average. In the final statement one can
absorb \(w_k/w\) (taken zero at zeros) into \(b_t\), not
assume enlarging a signed weight is harmless.

Integrate against \(G_B(\theta+d)\). Pairs of horizontal
chords with an internal repetition, \(s=0\), or \(v=0\)
cost at most \(Ln^4/p\). Indeed \(|\mathcal E|\le Ln^2/p\).
At a prescribed nonzero horizontal residue, a shared endpoint
determines the second chord up to bounded choice, by score
injectivity; \(s=0\) gives identical chords. Zero integer lag
has at most \(L\) choices per first chord by the nonzero
difference bound. Each price is multiplied by at most \(Ln^2\)
from \(C\), and \(w\le w(0)=1\). By (1) the loss is affordable.
For \(R_t(v)\) the surviving first-book counts and
\(\omega=w\) or \(w_k\), this proves
\[
 \mathbb E\operatorname{Re}\sum_{t,v\ne0}
       \omega(t) R_t(v) C(v)e(-dv)
                       \ge W T/(L p^2 q^2),                       \tag{6}
\]
using the indicated parameter averages if any.

## 4. Clip separately, then pay contacts between books

Use the [integer clipping rule](original-raw-crt-rectangle-hexagon.md)
separately at each label:
\[
 B_t(v)=\min(1,C(v)/(K m R_t(v)))
\]
when \(R_t(v)>0\), zero otherwise. The difference between
\(R_t C\) and \(K m B_t R_t^2\) is nonnegative and at most
\(C^2/(4K m)\). Thus the weighted absolute error is
\(\le L W T/(K m^2)\) by (5). Choose a sufficiently large
subpower \(K\). Dividing (6) by \(K m\) yields the desired
scale with cross-book repetitions allowed. One need not assume
\(R_t(v)=R_t(-v)\).

For translation at fixed \(v,t\) and any single shared root
in specified slots, the other endpoint in its **vertical**
pair is determined by \(t\) modulo \(q\), hence uniquely.
The remaining two roots have a prescribed nonzero integer
score difference and cost \(L\). Thus all contacts cost at
most \(Ln^4/(p^2q)\) by (5), within (1).

For mixing, if the two horizontal residues agree, then so
do the vertical shifts whenever the labels agree. Use the
same price. For distinct \(u,u'\) and nonzero \(s,s'\) the
label collision requires
\[
                         s(u'-c)=s'(u-c).
\]
There is at most one such \(c\). Before this test the other
book at fixed shared root and \(v\) costs at most \(Ln/p\):
choose the horizontal mate then solve the complementary
nonzero difference. Averaging over the full field of centres
therefore gives at most \(Ln/(pq)\le L\) additional choices
on average. This proves the fixed-\(k\) version.

For a prescribed list of centres, also average over the
scale \(k\). For any nonzero ratio \(r\), the mean weight
\(\mathbb E_k w_k(kr)\le W/(q-1)\). Consequently all contacts
now cost at most
\[
           L \frac{W}{q}\frac{n^4}{p^2q}
                      \left(1+\frac{n}{p|\mathcal C|}\right).
\]
This is absorbed in (3) by \(pq\le T n^{-4-\eta+o(1)}\)
and (2). All estimates were for absolute losses, so a single
choice of the global parameters works after the averages.
This completes the proof.

## What still has to be proved

The cost \(m^3\) and the global chart cannot be ignored.
The affine map is on **scores** modulo an honest prime; a
bounded number of secant values on the entire high-mass
ledger has not been obtained. At \(d=0\), an upper bound
\(n^{5+o(1)}/m^3\) for the proper actual pairs at every
required affine test (or the corresponding averaged target)
would pay the supply. The lift equalities, including the
true lag, are essential. A concrete next test is whether
the integer lag distributions of the decoded maps and their
inverses can stay correlated at many admissible centres and
multipliers when the supplied raw meshes vary.
