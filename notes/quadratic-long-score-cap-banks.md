# Decoupling broad actual long-chord banks in quadratic score caps

Many separated scalar bands can be handled as one bank, with an
\(\ell^2\) rather than \(\ell^1\) cost. The hypothesis is a short
Dirichlet template for their true scalar centers, together with
an explicit weighted allocation of actual endpoint pools.
For two broad marked banks this can remove their contribution
at the true fifth-power threshold. It does not force such a
template or endpoint allocation from large unrestricted energy.

## 1. A quadratic template for genuine long scores

Fix an integral cubic \(P(t)=a t^3+b t^2+c t+d_0\), a high
monotone tail of physical height \(X\), and centers \(r,s\asymp X\)
with \(r-s\asymp X>0\). Make the leading coefficient positive by
negating \(P\) if necessary; to change the chord orientation
conjugate its phase. For a true integral step \(D\ge1\), define
\[
       g_j=P(r+Dj)-P(s+Dj),\qquad 0\le j<J,
       \qquad J^2D\le c_P X .
\]
The centers are actual differences of two cubes for the pure
cubic, and of two genuine polynomial values otherwise; their
endpoint centers need not belong to the input \(A\). Their
scores are quadratic in \(j\), with
\[
  g'(j)=D(r-s)(3a(r+s+2Dj)+2b),\qquad
  \Delta^2 g_j=6aD^2(r-s)=:K .
\]
Both the first gaps and \(K\) are positive on the high tail,
of sizes \(X^2D\) and \(XD^2\), respectively. For \(J\ge3\)
set \(N=J^2\), \(D_1=g_1-g_0\), and scale all frequencies by
\(ND_1\). This gives the short generalized Dirichlet sequence
of [Fu–Guth–Maldague, Definition 3.1 and Theorem 8.1](https://arxiv.org/html/2104.00856v2#S8)
with \(\vartheta=NK/D_1\le1\) when the constant \(c_P\) is
small. Its admissible frequency patch widths are comparable
to \(\vartheta/N^2\) after normalizing, or \(K\) in the actual
score coordinates. These patches are disjoint since
\(K/D_1\ll D/X\). Cases \(J\le2\) can use Cauchy instead.

Choose three nested constant fractions of these patches, with
strict margins, called inner, middle and outer. For trigonometric
polynomials \(f_j\) with Fourier support in the middle patches,
\[
 \boxed{\displaystyle
    \Big\|\sum_j f_j\Big\|_{L^3(\mathbb T)}
         \ll_{P,\eta} M^\eta
                      \Big(\sum_j\|f_j\|_{L^3(\mathbb T)}^2\Big)^{1/2}. }
                                                               \tag{1}
\]
Here \(M\) bounds the original root height; any constant
extension for the templates is harmless. To prove (1),
select a smooth Fourier projector \(S_j\) supported in the
outer patch, equal to one on the middle patch, using the
translate/dilate of a fixed smooth bump. Its convolution
kernel has uniformly bounded \(L^1\) norm (periodize the real
kernel), so its torus \(L^p\) operator bound is uniform. The
linear operator \((h_j)_j\mapsto\sum_j S_jh_j\) is bounded
from \(\ell^2(L^2)\) to \(L^2\) by disjoint supports. At \(p=6\)
use Theorem 8.1 with \(q=2,L=L_1=1\): both powers of \(N\)
in its parentheses are zero, and \(\vartheta^{-1}\) is
polynomially bounded. The real estimate transfers to the
torus by multiplying each periodic function by the same
Schwartz cutoff \(\phi(\alpha/R)\) of compact Fourier
support, and sending \(R\to\infty\). The strict outer patch
margin preserves the support in the primary theorem;
divide by the common cutoff norm factor and take periodic
averages. Thus the same operator is bounded from
\(\ell^2(L^6)\) to \(L^6\) with norm \(O(M^\eta)\).
Interpolate these two linear estimates (the \(\ell^2\)
index norm is unchanged) and use \(S_j f_j=f_j\).
This justifies (1) on the Fourier-supported subspaces,
not by formally interpolating two unrelated estimates.

## 2. Positive enlargement within each actual cap

Take actual roots in \([X,2X]\) or any comparable high
dyadic range and suppose \(D\ll X^{3/4}\), so each score
patch has width \(O(X^{5/2})\). For every \(j\) take any actual
marked endpoint pairs in the **inner** score patch. Allow
nonnegative pair weights bounded by \(u_j(x)v_j(y)\), where
\(u_j,v_j\) are nonnegative weights on the two actual endpoint
pools. The pools can overlap across \(j\); no disjointness
is assumed for the following bound. Write
\[
           \Lambda=\left(\sum_j\|u_j\|_2^2\|v_j\|_2^2\right)^{1/2}.
\]
There is a phase \(G\) with nonnegative Fourier coefficients
majorizing all the marked counts, for which
\[
                          \|G\|_3\ll_{P,\eta}M^\eta\Lambda .       \tag{2}
\]
Indeed first enlarge each marked piece to all compatible
physical bin pairs for its scalar interval, exactly as in
[the narrow-band lemma](short-ap-sixth-and-adaptive-long-score-bands.md#2-exact-mixed-counts-from-three-moving-scalar-bands),
with the specified root product weights. The enlarged phase
has \(L^3\) norm \(O(M^\eta\|u_j\|_2\|v_j\|_2)\), but it
may contain scores outside the intended patch. Project it
back to the contiguous inner score interval. This keeps
nonnegative coefficients and all the required scores, and
has uniformly bounded \(L^3\) operator norm by the circle
Riesz projection theorem (difference of two translated
half-line projections). One can also avoid a sharp cutoff:
use a nonnegative smooth multiplier equal to one on the
inner interval and supported in the middle interval, with
uniformly bounded convolution \(L^1\) as in §1. The resulting
phase is a valid positive majorant, not an assertion of
odd-norm monotonicity for an arbitrarily masked family of
endpoint pairs. Apply (1) to the filtered phases. Disjoint
score supports ensure that one actual edge is not counted
in two different caps merely because its pools overlap.

For unit-weight pools this is \(\Lambda^2=\sum_j m_j^+m_j^-\).
If the pools within each of the two roles have total mass
\(O(n)\) and each has size \(O(n/J)\), then
\(\Lambda\ll n/\sqrt J\). For arbitrary reuse, the exact
sum in (2) is the parameter; for example one can bound it
by \(\min\{(\max_j m_j^+)\sum_j m_j^-,
(\max_j m_j^-)\sum_j m_j^+\}\). A uniform total occurrence
bound is not inferred just from the changing score centers.

## 3. Target-scale weighted application

In a true four-chord scalar equality first expose one actual
anchor edge \(e\), of score \(v_e\). On two of the other edges
allow independent families of the above kind, selected after
the entire anchor is seen. Denote their parameters by
\(\Lambda_1(e),\Lambda_2(e)\). The last edge is unrestricted.
Use each genuine phase or its conjugate according to the
sign of that edge. Positivity of the coefficients after
majorization and Hölder at three \(L^3\) factors give the
following upper at the exact opposite subtotal:
\[
       O_{P,\eta}\!left(M^\eta \Lambda_1(e)\Lambda_2(e)
                                             T_6^{1/3}\right),
       \qquad T_6=\int_{\mathbb T}|F_A|^6 .
\]
The unrestricted chord phase is \(|F_A|^2\). For a weighted
input, make its root weights nonnegative, use the same
weighted \(F_A\), and sum the last display with the original
anchor edge weights. With unit weights and uniform balanced
allocations of \(J\) caps in each marked bank, the original
absolute count on this sector is at most
\[
   M^\eta n^4T_6^{1/3}/J
       \ll M^\eta n^{13/3}T^{1/6}/J,
       \qquad T=\int_{\mathbb T}|F_A|^8 .                       \tag{3}
\]
For the last inequality use \(T_6\le\sqrt{T_4T}\) and the
nonzero binary divisor bound \(T_4\ll M^\eta n^2\). The same
fourth bound for nonnegative root weights has \(n\) replaced
by \(\sum_x w_x^2\): apply Cauchy on each score fiber using
its divisor-size unweighted multiplicity, and count the
zero score separately on the injective tail. At the actual
counterhypothesis \(T\ge n^{5+\delta}\), the ratio of (3) to
\(T\) is at most \(M^\eta n^{1/6-5\delta/6}/J\). In particular
\(J\ge n^{1/6+\xi}\) suffices for a strict power saving even
when \(\delta\) is small. If all three edges after the anchor
have such allocations, the absolute upper is instead
\(M^\eta n^5/J^{3/2}\), with no sixth-moment input.

This broad-band case is nonempty at \(X\asymp n^2\). For
example choose \(D\asymp X^{7/10}\) and
\(J\asymp c\sqrt{X/D}=n^{3/10+o(1)}\). Around each of the
actual centers \(r+Dj,s+Dj\) choose a disjoint small physical
interval of width \(\asymp D^2/X=X^{2/5+o(1)}\), with the
constant on the small side. All pairs across the two
corresponding intervals are genuinely long and their
scores lie in the inner patch, by \(|P'|\asymp X^2\).
One may fill each interval with \(\asymp n/J\) actual roots,
well below its available integer capacity. Here the score
caps have width \(X^{12/5+o(1)}\), greater than the
\(X^{7/3}\) width of the earlier unconditional two-band
criterion. This gives admissible banks, not an example
of large scalar energy.

## 4. A true length window gives automatic endpoint pools

Write \(D_u(y)=P(y+u)-P(y)\) for the true scalar chord at
signed ordinary length \(u\). Fix a positive center length
\(u_0\asymp U\), with \(U\le C X\), and use centers
\(g_j=D_{u_0}(s+Dj)\). The same derivative and second-gap
calculation now gives first gaps \(\asymp XUD\) and
curvature \(\asymp UD^2\); the short parameter
\(\vartheta\asymp J^2D/X\) is unchanged. In particular
this includes true long \(U\asymp X\), with negative
orientations handled by reversing the chord.

Suppose an actual chord has
\[
     |u-u_0|\ll UD^2/X^2,\qquad
     |D_u(y)-D_{u_0}(s+Dj)|\ll UD^2 ,
\]
with the score interval small enough to be an inner cap.
On the comparable high root ranges the two exact
derivatives obey
\(\partial_uD_u(y)=P'(y+u)\asymp X^2\) and
\(\partial_yD_{u_0}(y)=P'(y+u_0)-P'(y)\asymp XU\)
(both positive after the chosen orientation). First
replace \(u\) by \(u_0\) at cost \(O(UD^2)\) in score;
then the latter derivative gives
\[
  |y-(s+Dj)|\ll D^2/X,qquad
  |(y+u)-(s+u_0+Dj)|\ll D^2/X .
\]
Thus the two role pools are automatically the actual
roots in small intervals around the appropriate real
centers. In each role these intervals are disjoint because
\(D/X\) is sufficiently small. They have maximum possible
population \(B\ll 1+D^2/X\), even without a separate
assumption on root lightness, and each role's total
population is at most \(n\). Consequently
\(\Lambda^2\ll nB\).

For two such actual marked banks, with possibly different
centers and steps and widths still \(O(X^{5/2})\), (2)–(3)
give the true mixed upper
\[
      M^\eta n^3\sqrt{B_1B_2}\,T_6^{1/3}
       \ll M^\eta n^{10/3}\sqrt{B_1B_2}\,T^{1/6}.
\]
For instance, at \(X\asymp n^2\) and with both actual steps
\(D^{(1)},D^{(2)}\ll X^{7/10}\) we have
\(\sqrt{B_1B_2}\ll n^{4/5}\). This gives a fixed power
saving relative to \(T\ge n^{5+\delta}\), even at
\(\delta=0\), since \(4/5<5/6\). The long-score cap
widths at the upper end are \(X^{12/5}\), wider than
\(X^{7/3}\). This version uses a supplied true length
window but **no supplied endpoint partition**.

## 5. Fixed-depth nesting, with independent frequency buffers

There is an exact iterative version of (1). At each node
of a fixed-depth tree suppose its children have disjoint
frequency patches admitting the short-sequence inequality
above after an appropriate affine rescaling of that node's
frequency variable. The short-sequence parameters must be
of polynomial height for the same subpower bound, and there
must be a strict buffer for all supports in the child
patches, so the torus transference and smooth projections
apply at every node. For leaf phases \(G_\ell\) supported in
their respective patches the estimate becomes
\[
 \Big\|\sum_{\ell\ \mathrm{leaf}}G_\ell\Big\|_3
        \ll_{P,\eta,\mathrm{depth}} M^\eta
                \Big(\sum_{\ell\ \mathrm{leaf}}\|G_\ell\|_3^2\Big)^{1/2}.
\]
Induct by applying (1) to the child sums, then applying it
inside each child; the nested Euclidean sums of squares
flatten, and the finite number of subpower factors can be
absorbed into \(M^\eta\). This does not justify a hierarchy
of merely overlapping or interdependent bands without
verified frequency buffers. Nor does it supply an inverse
argument producing a single such template from unrestricted
long-chord energy.

The [exact finite check](../experiments/quadratic_long_score_cap_checks.py)
verifies the true quadratic gaps for a nonmonomial cubic,
the normalized cap width, and positive coefficient
enlargement on automatically pinned actual root pools.

## 6. Two direct weighted consequences of the same operator

The interpolation operator of §1 works for every fixed \(2\le p\le6\),
in particular \(p=4\). If all individual caps have width
\(\ll X^{7/3}\), use the sharp-eighth physical bin estimate of the
[short-score-band proof](short-ap-sixth-and-adaptive-long-score-bands.md#3-two-narrower-bands-or-larger-bands-with-light-physical-bins)
in the positive enlargement step. This upgrades (2) to
\(\|G\|_4\ll M^\eta\Lambda\). For **two adaptive broad banks** of
this narrower individual width, use \(L^4,L^4,L^2\) on the three
remaining phases after the exposed fourth edge: the unrestricted
chord phase has \(L^2\) norm \(\ll M^\eta n\). Thus the absolute
upper is \(M^\eta n\sum_e\Lambda_1(e)\Lambda_2(e)\), at most
\(M^\eta n^5/J\) for two balanced banks, each with \(J\) caps.
These are not just two contiguous intervals; the internal centers of
both unions must still obey their supplied template.

Conversely even the broader width of §2 gives a **one-bank**
bound when its data are fixed independently of the other three
chords. For \(H=|F_A|^2\), positivity before Hölder gives
\[
 \#\{\text{one fixed marked broad bank}\}
 \ll \|G\|_3\|H\|_{9/2}^3
 \ll M^\eta\Lambda\, n^{2/3}T^{2/3},
\]
by \(\|H\|_\infty\le n^2\). Relative to \(T\ge n^{5+\delta}\)
this is at most \(M^\eta(\Lambda/n)n^{-\delta/3}\); a power-size
balanced template makes it negligible even at \(\delta=0\).
If the broader bank is instead selected after one arbitrary fourth
chord, the valid comparison is
\(M^\eta\sum_e\Lambda(e)T_6^{2/3}\) by three \(L^3\) factors;
the fixed-bank inequality cannot be summed over adaptive anchors
without paying for them.
