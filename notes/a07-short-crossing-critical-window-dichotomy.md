# A07 — pointwise short-crossing-chord cut and critical-window dichotomy

**Status: PROVED fixed-level reduction.**  The unrestricted generic nonzero
fixed-level target remains open.

This is a direct pointwise theorem on one nonzero scalar level.  It uses the
critical physical spacing (M/n) rather than a Fourier heavy inverse.

Pass to the standard integral depressed coordinate and delete the fixed
(O_P(1)) initial roots so that
\[
f(u)=u^3+\kappa u
\]
is injective on the retained one-sign tail.  Constant rescaling of physical
distance by the depressed-coordinate map is harmless.

Let (A) be the retained actual root set, (|A|=n), and define the local
occupancy function
\[
\mu_A(H)
=
\max_{I:\ |I|\le 2H+1}|A\cap I|.
\tag{1}
\]
Fix a nonzero four-distinct level
\[
\tau=f(x)-f(y)-f(z)+f(w)\ne0.
\tag{2}
\]
The positive slots are (x,w) and the negative slots are (y,z).

## 1. A fixed nonzero binary difference has divisor-many lifts

For (D\ne0),
\[
f(u)-f(v)
=
(u-v)(u^2+uv+v^2+\kappa)=D.
\tag{3}
\]
Choose the signed divisor (d=u-v\mid D).  Then
\[
3u^2-3du+d^2+\kappa=D/d
\tag{4}
\]
is quadratic in (u).  Therefore
\[
\boxed{
\#\{(u,v)\in A^2:f(u)-f(v)=D\}
\ll_{P,\eta}M^\eta.
}
\tag{5}
\]
If (D=0), injectivity on the retained tail forces (u=v).

This is the only arithmetic input needed below.

## 2. One short opposite-sign chord costs local occupancy

Fix one ordered opposite-sign slot pair, for example ((x,y)), and count
records from (2) with
\[
|x-y|\le H.
\tag{6}
\]
There are at most
\[
n\mu_A(H)
\tag{7}
\]
actual ordered choices for ((x,y)).

For a chosen pair put
\[
D=\tau-[f(x)-f(y)].
\]
The remaining endpoints obey
\[
f(w)-f(z)=D.
\tag{8}
\]
If (D=0), then (w=z), forbidden by four-distinctness.  Thus (5) gives
only (M^\eta) completions.

Hence for each one of the four positive-negative slot pairings,
\[
\#\{\text{records with that cross-gap }\le H\}
\ll M^\eta n\mu_A(H).
\tag{9}
\]
Taking the union of the four choices gives

\[
\boxed{
c_\tau^{\rm short}(H)
\ll_{P,\eta}
M^\eta n\mu_A(H).
}
\tag{10}
\]

The same conclusion for the original fixed cubic follows after restoring the
fixed affine coordinate change and the (O_P(1)) deleted roots.


### 2.1. The sharper critical-bin \(L^2\) form

Partition the integer line into half-open intervals \(I_j\) of length \(H\)
and put
\[
m_j=|A\cap I_j|.
\]
Every ordered pair with \(|u-v|\le H\) lies either in one bin or in two
adjacent bins. Therefore
\[
\#\{(u,v)\in A^2:|u-v|\le H\}
\le
\sum_jm_j^2+2\sum_jm_jm_{j+1}
\le
3\sum_jm_j^2.
\tag{10a}
\]
Repeating the proof of (10) gives the stronger bound
\[
\boxed{
c_\tau^{\rm short}(H)
\ll_{P,\eta}
M^\eta\sum_jm_j^2.
}
\tag{10b}
\]

This version records whether the bad level itself is reusing dense physical
windows; it does not get distracted by one irrelevant dense cluster
elsewhere in the input.

Suppose again \(m\ge n^{1+\delta}\), and assume a fixed positive proportion
of the bad level lies in the short-cross sector at \(H\asymp n\). Then
\[
\sum_jm_j^2\ge n^{1+\delta-o(1)}.
\tag{10c}
\]
For any fixed \(\xi>0\), put
\[
B=n^{\delta-\xi}.
\]
The close pairs whose two endpoint bins both have occupancy at most \(B\)
are at most \(3Bn\), so the corresponding fixed-level records are only
\[
n^{1+\delta-\xi+o(1)}=o(m).
\tag{10d}
\]
After deleting them, every retained short chord touches a bin with
\(m_j>B\). There are at most
\[
\boxed{
n/B=n^{1-\delta+\xi}
}
\tag{10e}
\]
such heavy bins, and the other endpoint lies in that bin or an adjacent
one.

Thus the concentrated side of the dichotomy can be sharpened to:

> if a positive fraction of a superlinear fixed level is carried by
> \(O(n)\)-short cross chords, then—after \(o(m)\) deletion—those records
> genuinely reuse a menu of at most \(n^{1-\delta+\xi}\) critical windows,
> each containing at least \(n^{\delta-\xi}\) actual roots.

This is still a polynomial-size menu, not yet the bounded/subpower menu
needed for immediate absorption by the strongest commensurate-template
result.



## 2.2. The same \(L^2\) cut pays all six short physical pairs

The preceding argument was stated for positive-negative slot pairs, but the
same-sign pairs are even simpler on the canonical one-sign tail.

If
\[
|x-w|\le H,
\]
choose the actual positive-side pair \((x,w)\).  Its exact binary sum score
\[
S=f(x)+f(w)
\]
is fixed.  The negative-side pair must satisfy
\[
f(y)+f(z)=S-\tau.
\]
By the canonical binary same-sign divisor theorem, every attained nonzero
right side has \(M^{o(1)}\) actual lifts, while the zero score has no tail
solution.  Thus this same-sign short sector is also
\[
\ll M^\eta\sum_jm_j^2.
\]
The same holds for \((y,z)\).

Taking the union over all six unordered pairs among the four record roots,
\[
\boxed{
c_\tau^{\rm any\text{-}short}(H)
\ll_{P,\eta}
M^\eta\sum_jm_j^2.
}
\tag{10f}
\]

Consequently every occurrence of "all four cross gaps are \(>H\)" in the
long alternative may be strengthened, at the same cost, to
\[
\boxed{
\text{all six pairwise physical distances among the four roots are \(>H\).}
}
\tag{10g}
\]

For the same-sign pair differences
\[
d=x-w,\qquad e=y-z,
\]
the two cofactor identities are
\[
4(a-\kappa)=s^2+3d^2,\qquad
4(b-\kappa)=r^2+3e^2.
\tag{10h}
\]
Hence on the long branch
\[
a-\kappa>\frac34H^2,\qquad
b-\kappa>\frac34H^2.
\tag{10i}
\]
For \(H\to\infty\), in particular
\[
|a|,|b|\gg_P H^2.
\tag{10j}
\]

Together with the four cross gaps,
\[
|R|>H^4,
\tag{10k}
\]
and the full four-root Vandermonde obeys
\[
\boxed{
\prod_{1\le i<j\le4}|u_i-u_j|>H^6.
}
\tag{10l}
\]

Thus the physical long branch is separated not only on the resultant
crosses but also inside both quadratic-norm rows of the primitive
determinant normal form.



## 2.3. Unconditional separation at the excess scale \(m/n\)

Because the actual physical roots are distinct integers, there is a universal
packing bound
\[
\#\{(u,v)\in A^2:u\ne v,\ |u-v|\le H\}
\ll n(1+H).
\tag{10m}
\]
Combining this with the all-six fixed-pair completion argument gives
\[
\boxed{
c_\tau^{\rm any\text{-}short}(H)
\ll_{P,\eta}
M^\eta n(1+H).
}
\tag{10n}
\]

This has an important consequence which requires no density hypothesis.
Suppose one nonzero level contains \(m\) four-distinct records and
\(m\ge M^{2\eta}n\).  Choose
\[
H_*=
\left\lfloor
\frac{m}{C_PM^\eta n}
\right\rfloor
\tag{10o}
\]
with the constant small enough.  Then (10n) removes at most \(m/2\)
records.  A surviving family of size at least \(m/2\) has
\[
\boxed{
\min_{i<j}|u_i-u_j|>H_*.
}
\tag{10p}
\]

For a fixed-power bad level
\[
m\ge n^{1+\delta},
\qquad
M\asymp n^2,
\]
take \(\eta\ll\delta\).  Then
\[
\boxed{
H_*\ge n^{\delta-o(1)}.
}
\tag{10q}
\]

On the one-sign tail,
\[
|s|=|x+w|>|x-w|>H_*,
\qquad
|r|=|y+z|>|y-z|>H_*.
\tag{10r}
\]
Together with (10h)--(10l), every surviving record satisfies
\[
\boxed{
|s|,|r|>n^{\delta-o(1)},
}
\tag{10s}
\]
\[
\boxed{
|a|,|b|>n^{2\delta-o(1)},
\qquad
|A_1|,|B_1|>n^{2\delta-o(1)},
}
\tag{10t}
\]
\[
\boxed{
|R|>n^{4\delta-o(1)},
\qquad
\prod_{i<j}|u_i-u_j|>n^{6\delta-o(1)}.
}
\tag{10u}
\]

Thus **superlinearity itself forces physical separation**.  The stronger
self-scaled density/long-gap dichotomy remains useful because, when no
density increment occurs, it upgrades \(H_*\) from \(m/n\) to the much larger
scale \(m n^{-\xi}\).  But the baseline polynomial separation (10q) is
unconditional.

## 3. Critical-scale bad-level dichotomy

Now assume
\[
M\asymp n^2
\]
and suppose a hypothetical bad nonzero level contains
\[
m=c_\tau\ge n^{1+\delta}
\tag{11}
\]
four-distinct records.

Take
\[
H\asymp n=M/n
\tag{12}
\]
in physical units.  If
\[
\mu_A(H)\le n^{\delta/2},
\tag{13}
\]
then (10) gives
\[
c_\tau^{\rm short}(H)
\le n^{1+\delta/2+o(1)}
=o(m).
\tag{14}
\]
Thus after deleting (o(m)) records, every surviving record satisfies all six pairwise separation inequalities; in particular the four cross inequalities
\[
|x-y|,|x-z|,|w-y|,|w-z|>H.
\tag{15}
\]

For the A07 opposite-sign product coordinates
\[
A_1=(x-y)(w-z),\qquad
B_1=(x-z)(w-y)
\]
and the resultant
\[
R=(x-y)(x-z)(w-y)(w-z)=A_1B_1,
\]
(15) yields the absolute lower bounds
\[
\boxed{
|A_1|>H^2,\qquad |B_1|>H^2,\qquad |R|>H^4.
}
\tag{16}
\]
At the critical choice (H\asymp n),
\[
|A_1|,|B_1|>n^{2-o(1)},\qquad |R|>n^{4-o(1)}.
\tag{17}
\]

On the other hand, if (13) fails, the actual input contains a genuine
critical physical window of length (O(n)) with at least
\[
n^{\delta/2}
\]
roots.

Therefore every fixed-power counterexample obeys the dichotomy

\[
\boxed{
\begin{array}{l}
\textbf{critical-window concentration: }
\mu_A(O(n))>n^{\delta/2},\\[2mm]
\text{or}\\[-1mm]
\textbf{long-cross-gap residual: after }o(m)\text{ deletion, all four
cross gaps exceed }n.
\end{array}
}
\tag{18}
\]

This is a physical inverse statement, not just another algebraic label
support bound.



## 3.1. Self-scaled dichotomy at the bad-level mass

The estimate (10b) is useful at every physical scale, not just \(H\asymp n\).
Let the bad level have mass \(m>n\), fix \(\xi>0\), and set
\[
H_\xi=m\,n^{-\xi},
\tag{19}
\]
provided \(1\le H_\xi\le M\).  At the critical ambient height \(M\asymp n^2\),
a uniform distribution of \(n\) roots among length-\(H_\xi\) bins has
bin-energy scale
\[
E_{\rm base}(H_\xi)
\asymp
\frac{n^2}{M/H_\xi}
\asymp H_\xi.
\tag{20}
\]

Split the fixed-level records according to whether at least one cross gap is
at most \(H_\xi\).

* If the short-cross part contains at least \(m/2\) records, (10b) gives
  \[
  \sum_jm_j(H_\xi)^2
  \ge M^{-o(1)}m
  =
  n^{\xi-o(1)}H_\xi.
  \tag{21}
  \]
  Thus the **actual root distribution has an \(n^{\xi-o(1)}\) excess over
  the uniform \(L^2\) baseline at exactly the scale \(H_\xi\)**.  In
  particular
  \[
  \max_jm_j(H_\xi)
  \ge
  M^{-o(1)}\,m/n.
  \tag{22}
  \]
  If \(m=n^{1+\delta}\), one such interval of width
  \(n^{1+\delta-\xi}\) contains \(n^{\delta-o(1)}\) actual roots.

* Otherwise at least \(m/2\) records have all four cross gaps greater than
  \(H_\xi\).  On this retained subfamily
  \[
  |A_1|,|B_1|>H_\xi^2,
  \qquad
  |R|>H_\xi^4.
  \tag{23}
  \]
  For \(m=n^{1+\delta}\),
  \[
  |A_1|,|B_1|
  >
  n^{2+2\delta-2\xi},
  \qquad
  |R|>
  n^{4+4\delta-4\xi}.
  \tag{24}
  \]

Hence a fixed-power superlinear level cannot remain physically uniform and
simultaneously keep small cross products: its excess exponent is converted
either into a same-scale \(L^2\) density increment or directly into larger
absolute resultant factors.

This self-scaled form is stronger than fixing \(H\asymp n\) when
\(\delta>0\).  It is designed for iteration: on the concentrated branch one
can re-run the argument inside the dense physical windows, while on the
long-gap branch the absolute product lower bounds increase with the actual
bad-level mass.

## 4. Interaction with current A07 / A08 geometry

The long-gap side (18) strengthens the existing A07 generic-pair normal form:
not only are pairwise differences of (A_1,B_1,R) large; their individual
absolute sizes are now bounded below at the critical physical scale.  It can
therefore be combined directly with A03's gcd/quotient cuts and A07's
primitive determinant normal form.

The concentration side explains why the new A08 critical-height affine
taxicab model does not challenge the generic nonlinear residual.  That
construction consists of finitely many actual (O(n))-width root bands with
linear occupancy and, for the pure cube, lies on a rational affine line.
It is therefore simultaneously in the critical-window branch here and in
the already-paid pure-cube line / commensurate-template sectors.  Its
linear (n/4) fixed-level population shows that the target scale is sharp,
not that a superlinear bad level exists.

## 5. Successor

Use (18) as the physical first split before further local algebra.

1. **Concentrated branch:** (10b)--(10e) already force the bad short-chord
   mass onto at most \(n^{1-\delta+\xi}\) heavy critical windows. The next
   task is to compress this polynomial menu further, or exploit its weighted
   occupancy directly, before invoking the sharp cluster/commensurate
   theorems.
2. **Long-gap branch:** retain (17), the primitive determinant normal form,
   broad ordinary defect, and A03's fixed-power gcd removal.  The remaining
   records have large, essentially coprime cross-gap products and cannot be
   modeled by the current critical affine obstruction.

No claim is made that either successor is already closed.
