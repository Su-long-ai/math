# Exact mixed Fejér combs on the original score ledger

**PROVED in the critical near-sixth low-fold model. The unrestricted eighth moment stays OPEN.**
This gives a continuum of simultaneous real/prime-power decoders, then
an **exact identity** for a signed trigonometric ledger, including its
original integer weights. The small extra denominator below belongs to
the averaging comb. No vertex, pair, or octet has to be discarded to
obtain the identity.

Let \(M=n^{2+o(1)}\), \(f(x)=a x^3+b x^2+c x+e\) a fixed integral cubic,
\(X\subset[-M,M]\cap\mathbb Z\), \(|X|=n\), \(S=f(X)\), and suppose
\[
                 |kS|\le n^{2+o(1)}\qquad(k\ge1\text{ fixed}).
\]
This is the [necessary model after extraction at near-sixth size](original-short-bohr-rank-and-single-log-eighth-saving.md#3-back-to-the-full-unrestricted-scalar-moment).
It is **not** assumed for every \(T_8\ge n^{5+\delta}\).
Write \(Z=lS-lS\), \(l\ge4\) fixed, \(F(t)=\sum_{x\in X} e(tf(x))\),
\(T_j=\int_{\mathbb T}|F|^j\), where \(e(t)=\exp(2\pi i t)\).
Here \(T_8=n^{6+o(1)}\) by Cauchy on \(4S\) and the fourth-moment bound.
Constants and all exponents in the claims below may be fixed before the
choice of a prime. We use \(L=n^{o(1)}\) for changing positive subpower
factors.

## 1. Sharp mixed windows

Let \(1\le t\le2\), \(A>0\), \(P=n^{\beta+o(1)}\), \(\beta>0\), and
\(h\) a fixed positive integer. Put
\[
                 Y_t=Z\cap[-A M^2 n^t,A M^2 n^t].
\]
For almost every \(p\asymp P\) in a fixed dyad of primes, and also for
almost every integer in that dyad,
\[
 \begin{split}
  |Y_t|&=n^{t+o(1)},\qquad
  |Y_t\bmod p^h|=n^{\min(t,h\beta)+o(1)},\\
  |Y_t\cap p^h\mathbb Z|&=n^{(t-h\beta)_++o(1)}.                         \tag{1}
 \end{split}
\]
The upper bound on the last line applies also to **any** interval of
this length and **any** residue, chosen after \(p\). It holds
simultaneously over any fixed finite list of \(h\)'s and over the whole
range of \(t\) with uniform subpower loss. One can use widths
\(A M^2 n^{t+o(1)}\) instead.

Indeed the [all-grid kernel bound](original-critical-all-grids-and-raw-square-lifting.md)
at stride one gives the first upper bound, also for any fixed sum or
difference of copies of \(Y_t\), since it only increases \(l,A\) by
fixed factors. For \(t>1\), take all single genuine chords with
\(0<|x-y|\le c_f\min(n^t,M)\), with \(c_f>0\) chosen sufficiently small
depending also on \(A\). Cauchy in raw intervals of that width supplies
\(n^{t-o(1)}\) such pairs after subtracting \(n\) for the diagonal.
Their nonzero actual score differences are represented at most \(L\)
times by the binary divisor estimate. This proves the lower bound.
At \(t=1\), use \(t'=1+\epsilon\), partition the resulting single
score gaps into \(O(n^\epsilon)\) intervals of length \(A M^2 n\),
and subtract a representative in a fullest one. This gives
\(n^{1-o(1)}\) different **two-chord** readings in the desired window.
The argument also applies to \(n^{1-o(1)}\) in place of \(n\) in
the width. Thus \(Y_t\) has small doubling, so
[physical extrapolation](original-typical-prime-powers-by-physical-extrapolation.md)
proves the residue count. For the upper bound in a translated window,
add one representative from each occupied residue of \(Y_t\) to every
candidate. These sums are distinct and lie in a translated window of
twice the width in \(2Z\). For the lower bound at residue zero use the
corresponding lower count for \((l' S-l' S)\) with \(l'=2\) in a
half-size window, then subtract from a most populated class. For
\(t\le h\beta\) zero itself suffices. Monotonicity and increasingly fine
fixed finite nets in \(t\) give the simultaneous assertion by diagonal
selection. Enlarging \(l,A\) by constants is harmless.

## 2. One additional denominator, simultaneous for almost all moduli

Fix finitely many dyads and powers as above, with \(h\beta\ge1\), and a
constant \(A\ge1\). There exists **one prime** \(q=n^{o(1)}\), independent
of \(p\), such that for almost every \(p\) in each indicated family,
writing \(D=p^h\),
\[
       z\in Z,\quad qD\mid z,\quad |z|\le A M^2D
                           \quad\Longrightarrow\quad z=0.                \tag{2}
\]
For \(1\le h\beta\le2\), the possible \(z\in D\mathbb Z\) in this
window already number at most \(L\) by (1); for \(h\beta>2\), use
physical extrapolation on all of \(Z\), of size \(n^{2+o(1)}\) and
small doubling. For the latter size, use the fourth moment for a
lower bound on \(2S\), and Plünnecke–Ruzsa on \(2S\) for fixed
signed folds. For each good \(p\), each possible nonzero \(z/D\)
forbids only \(O_f(\log n)\) primes. Choose a dyad \([Q,2Q]\) with
\(Q=n^{o(1)}\) increasing sufficiently fast that
\(L\log n=o(Q/\log Q)\), where \(L\) majorizes all the previous good
bounds. Averaging over its primes and then summing the exceptional
proportions over the finite families gives the assertion. No
coprimality assertion is needed, since the extra factor tests
\(z/D\).

In particular two true \(l\)-tuples agreeing in score modulo \(qD\)
and to within \(A M^2D\) in real score have the identical integer
score. This is uniqueness of the **total**, not uniqueness of the
tuple. It also gives a genuine short-row consequence. If \(h=3\)
and \(\beta\ge1/3\), color roots by \(f(x)\bmod q\); this uses at most
\(L\) common colors. Within one color, any row
\(x=x_0+p v\), \(|v|\le M^{2/3}\), has the following property:
two equal-length lists of at most \(l\) genuine \(v\)'s with equal
first and second power sums have equal cube sums. Indeed their score
difference is \(a p^3\Delta v^3\), bounded by \(2l|a|M^2p^3\), so take
\(A\ge2l|a|\) in (2). For \(1/3\le\beta\le2/3\), some such row and color
contains \(n^{1/3-o(1)}\) roots by the count
\(O(p+M^{1/3})\) of raw cells. The assertion holds simultaneously
on every row, not just a preselected residue. A corresponding
**fixed-order** Prouhet–Tarry–Escott supply at height the fourth power
of the row size would contradict it; a logarithmic-order supply alone
does not.

## 3. Exact real displacement and arbitrary weights on the original ledger

For \(R\ge1\) an integer let
\[
       K_R(u)=R^{-1}\left|\sum_{0\le j<R}e(ju)\right|^2,\qquad
       \widehat K_R(z)=(1-|z|/R)_+ .
\]
For an arbitrary trigonometric polynomial \(G\) supported on frequencies
in \(Z\), **every real center** \(\theta\), and all
\(1\le R\le A M^2 D\), put
\[
 \mathcal C_{D,R}G(\theta)=
   \frac1{qD}\sum_{b\bmod qD}\int_{\mathbb T} K_R(u)
                G\!\left(\theta+\frac b{qD}+u\right)\,du .
\]
Then for the *same* moduli as in (2),
\[
                \boxed{\quad \mathcal C_{D,R}G(\theta)=\int G.\quad}       \tag{3}
\]
On the individual frequency \(z\) the multiplier is precisely
\(1_{qD\mid z}(1-|z|/R)_+\), which proves (3).

Thus one can attach arbitrary complex weights to the actual \(l+l\)
records, including arbitrary dependence on the prime, both shores
and a previously selected genuine real displacement, and apply (3)
to the sum of their weighted characters of the signed total. The
right-hand side retains **exactly the original integer equalities
with those weights**. For instance, one can enforce a binary-score
match at this very \(p\) inside \(G\). Another instance, with the
same \(d\) on both sides, is
\[
     \mathcal C_{D,R}\bigl[|F(\cdot)|^4|F(\cdot+d)|^4\bigr](\theta)
               = H(d):=\int_{\mathbb T}|F(v)|^4|F(v+d)|^4\,dv .           \tag{4}
\]
There is no inference here that a large \(H(d)\) is close to \(T_8\).
For individual records there is no change to any \(x_i\) or its score.
The average does include the small independent \(q\)-grid; (3) with
\(q=1\) is **not** asserted.

## 4. Avoid any small menu of terminal digits without altering the ledger

Take \(h>j\ge1\) fixed with \((h-j)\beta\ge1\). Use (2) at both
\(D=p^h\) and \(D_0=p^{h-j}\), with the *same* \(q,p\).
Let \(G\ge0\) be as in §3. For every prescribed set \(B\) of
\(J\) residues modulo \(p^j\), possibly selected after \(p,\theta,G\),
the portion of (3) coming from \(b\bmod p^j\in B\) is at most
\[
            C J\left(\frac1{p^j}+\frac{R}{M^2 D}\right)\int G.           \tag{5}
\]
Here and below constants may depend on \(A\). Indeed fix one such
digit and write \(b=b_0+p^j b'\). The remaining average is the
coarser \(qD_0\)-comb at a translated center, with outer weight
\(p^{-j}\). Write \(R_0=\lfloor A M^2 D_0\rfloor\). For every center
the unweighted mean of the coarser teeth, as a nonnegative function
of \(u\), has mass \(O(\int G/R_0)\) on an interval of length
\(1/(2R_0)\), by (3) and \(K_{R_0}(u)\gg R_0\) at distance
\(\le1/(4R_0)\). By covering, any interval of length \(w\) has mass
\(\ll(w+1/R_0)\int G\). The elementary bound
\(K_R(u)\ll R/(1+R^2\|u\|^2)\) and summation on dyadic annuli give
an integral at most \(C(1+R/R_0)\int G\). Sum over the \(J\) digits.
For complex \(G\) with a nonnegative majorant \(G_0\) of the stated
frequency type, use the same upper bound on the absolute contribution
with \(\int G_0\) on the right. Arbitrary signed weights do not
automatically give an inexpensive majorant.

In particular, suppose \(H(d)\ge n^{6-o(1)}\), allowing an actual
\(d\) chosen after \(p\). Set \(R=\lfloor M^2D/n^\lambda\rfloor\),
\(0<\lambda<j\beta\), assuming also \(\lambda<4\).
For **every** real center \(\theta\), some absolute \(C_1\) suffices
to obtain at least \(n^{\lambda-o(1)}\) different digits
\(b\bmod p^j\) admitting a real \(|u|\le C_1/R\) with
\[
  v=\theta+\frac b{qD}+u,\qquad
                   |F(v)|,\ |F(v+d)|\ge n^{1-o(1)} .                     \tag{6}
\]
In fact in (4) the part where either modulus is below \(n^{1-\epsilon}\)
contributes at most \(2n^{4-4\epsilon}T_4\) by (3) applied to the
other fourth power. This is negligible for arbitrarily small fixed
\(\epsilon>0\), or sufficiently slowly decreasing \(\epsilon\).
The same interval argument at \(D\) itself shows the part
\(\|u\|>C_1/R\) contributes \(O(H(d)/C_1)\). Use (5) on the remaining
positive mass. One may exclude, in advance, any \(n^{\lambda-\eta}\)
digits for fixed \(\eta>0\). The assertion includes \(d=0\).
It supplies genuine angular neighbors at the **same difference**;
it does not say a particular nonzero difference \(d'\) has a large
\(H(d')\), nor that neighboring cancellation erases the central term.

For example at \(p\asymp n,\ h=2,\ j=1\), almost every such prime
admits the exact mean (3) at both depths, and (6) supplies
\(n^{\lambda-o(1)}\) distinct terminal digits for every
\(0<\lambda<1\) inside comb apertures \(n^{-6+\lambda+o(1)}\).
Neither a second secant parameter nor the integer target roots
are determined by a terminal digit.

## 5. At a genuine high anchor the auxiliary grid can be removed

Here is a useful distinction from the exact identity. Suppose
\[
        1\le(h-j)\beta\le t=h\beta-\lambda\le2,\qquad
                          0<\lambda\le j\beta .
\]
Assume \(G(v)=|F(v)|^4|F(v+d)|^4\) and \(\theta\) is an **actual
joint high angle**, i.e. \(G(\theta)\ge n^{8-o(1)}\). Take
\(R=\min(\lfloor M^2D/n^\lambda\rfloor,\lceil M^3\rceil)\), so that
\(R/M^2=n^{t+o(1)}\). Then at this same \(p,\theta,d\), at least
\(n^{\lambda-o(1)}\) different digits \(b\bmod p^j\) have an actual
lift \(b+p^j a\bmod D\) and
\[
 v=\theta+\frac{b+p^j a}{D}+u,\qquad
 |u|\le n^{o(1)}/R,\qquad
 |F(v)|,\ |F(v+d)|\ge n^{1-o(1)} .                                      \tag{7}
\]
This uses only the native prime denominator, not \(q\). It is an
existence and concentration statement, not the universal equality (3).
For example when \(p\asymp n\), \(h=2\), \(j=1\), every
\(0<\lambda\le1\) is allowed.

To prove it, put \(m=p^j\), \(B=m/n^\lambda\). Write \(U_b\) for the
average over \(a\bmod D_0\) of
\(\int K_R(u)G(\theta+(b+ma)/D+u)\,du\).
It is nonnegative. By (1), at most \(L B\) frequencies with
\(|z|<R\) survive the \(D_0\)-average, and at most \(L\) survive
the \(D\)-average. Each coefficient of \(G\) has modulus at most
\(\int G\le T_8\). Hence
\[
              \max_b U_b\le L B n^6,\qquad
              \mathbb E_b U_b\le L n^6 .
\]
The coarse central tooth \(a=b=0\) gives
\(U_0\ge L^{-1} n^8 R/(M^3D_0)\ge L^{-1} B n^6\):
the derivative bound \(\|F'\|_\infty\ll_f M^3 n\) keeps the actual
two moduli high on an interval of width \(L^{-1}M^{-3}\).
Now \(b\mapsto U_b\) has at most \(L B\) discrete Fourier modes,
even if several frequencies give the same mode. By Parseval and
Cauchy,
\[
                     \mathbb E_b U_b^2\ge U_0^2/(L B)\ge L^{-1}B n^{12}.
\]
Using the individual upper bound gives \(\mathbb E_b U_b\ge L^{-1}n^6\).

To extract actual angles, the same fine \(D\)-average applied to
either fourth power is at most \(L T_4\), using its nonnegativity
and (1). The low-peak contribution is consequently negligible,
as in §4. The fine Fejér average of \(G\) at **every** center is
at most \(L n^6\); covering intervals as in §4 bounds the part
\(\|u\|>C/R\) by \(O(Ln^6/C)\). Choose \(C=n^{o(1)}\) sufficiently
large compared with all subpower losses. The surviving positive
mass, divided by the per-digit cap \(L B n^6/m\), proves (7).

At \(p\asymp n,\ h=3,\ j=1\) there is an exact **discrete** version:
from the same joint high anchor there are \(n^{1-o(1)}\)
distinct \(b\bmod p\) and lifts \(a\bmod p^2\) with
\[
     v=\theta+(b+pa)/p^3,\qquad
     |F(v)|,\ |F(v+d)|\ge n^{1-o(1)} .                                    \tag{8}
\]
Here omit the Fejér filter, take \(B=1\), and use the full
\(p^2,p^3\) kernel caps from physical extrapolation. The central
term now gives \(U_0\ge G(\theta)/p^2\).
This is the endpoint joint-angle version of the
[true high top-digit argument](https://github.com/Su-long-ai/math/blob/4a3248b675040c5b8e16146c0251dcc7561c3fbb/notes/support-astra63-true-high-top-digit-neighbours.md).
In particular (8) from \(\theta=d=0\) gives actual rational high
angles with nonzero leading digit; it does not make the nearby
one-coordinate terms into the central two-sum expression.

[Finite regression](../experiments/original_exact_mixed_combs.py):
actual signed cubic scores, a nonzero short alias before hashing,
the exact filter simultaneously at two depths, and digit partition
identities. These checks are not an instance of an asymptotic
low-fold contradiction.
