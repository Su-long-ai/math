# C01 checkpoint — every rank-one broad-score potential progression is target-safe for the native variance

**Status: PROVED rank-one progression closure for the broad-score BSG branch. Scalar eighth remains OPEN on higher-rank low-doubling carriers.**

The short-interval control family is only one representative of a larger
class.

Fix one modular three-code score plane
\[
C=C_0
\]
and let the physical potential values used by a carrier lie in
\[
Y\subset
y_0+d\{0,1,\ldots,L-1\}
\subset\mathbf F_p,
\qquad d\ne0.
\tag{1}
\]

Assume
\[
\boxed{
L\le p^{1/2+o(1)}.
}
\tag{2}
\]

Let \(f\) be any nonnegative physical three-code submeasure supported on
\[
\{C_0\}\times Y\times Y
\]
with the genuine A01 atom cap
\[
\boxed{
\|f\|_\infty\le n^{-2+o(1)},
}
\tag{3}
\]
and total mass
\[
\|f\|_1\le n^{o(1)}.
\tag{4}
\]

At the first-prime scale
\[
p=n^{2+o(1)},
\]
the native product energy on the \(\tau=0\) block satisfies
\[
\boxed{
\sum_{c\ne0}|N_{0,c}|^2
\le
n^{-2+o(1)}.
}
\tag{5}
\]

Therefore the centered nonprincipal variance satisfies
\[
\boxed{
\sum_{c\ne0}|N_{0,c}-\bar N_0|^2
\le
n^{-2+o(1)}.
}
\tag{6}
\]

So every rank-one Freiman/progression model of critical length is already
safe for the actual signed native block.

The remaining broad-score BSG obstruction must have genuinely higher
additive rank, or must fail the genuine atom/total-mass hypotheses.

---

## 1. Difference coordinates in the progression

Write
\[
a=y_0+d i,\qquad
a'=y_0+d i',
\]
\[
b=y_0+d j,\qquad
b'=y_0+d j',
\]
with
\[
0\le i,i',j,j'<L.
\]

Then
\[
a-a'=d u,
\qquad
b-b'=d v,
\tag{7}
\]
where
\[
|u|,|v|\le L-1.
\]

For a prescribed nonzero native product
\[
c=(a-a')(b-b')\in\mathbf F_p^\times,
\]
put
\[
c'=c d^{-2}.
\]
The condition is
\[
\boxed{
uv\equiv c'\pmod p.
}
\tag{8}
\]

Because \(c\ne0\), both \(u,v\) are nonzero.

---

## 2. There are only subpower many difference-value factor pairs

Choose the centered integer representative
\[
\widetilde c'\in[-(p-1)/2,(p-1)/2].
\]

Equation (8) implies
\[
uv
=
\widetilde c'+kp
\tag{9}
\]
for some integer \(k\).

By (2),
\[
|uv|
\le
L^2
\le
p^{1+o(1)}.
\]
Hence the number of possible \(k\)'s in (9) is
\[
\boxed{
p^{o(1)}.
}
\tag{10}
\]

For one fixed \(k\), the nonzero integer
\[
M_k=\widetilde c'+kp
\]
has size
\[
|M_k|\le p^{1+o(1)}.
\]

The number of ordered signed integer factor pairs
\[
uv=M_k
\]
is bounded by the divisor function:
\[
\boxed{
\#\{(u,v):uv=M_k\}
\le
p^{o(1)}.
}
\tag{11}
\]

Combining (10)--(11),
\[
\boxed{
\#\{(u,v):
0<|u|,|v|<L,\ uv\equiv c'\pmod p\}
\le
p^{o(1)}.
}
\tag{12}
\]

This is the exact rank-one arithmetic gain.

---

## 3. Restore the representation multiplicities inside Y

For an integer difference \(u\), let
\[
r_Y(u)
=
\#\{(a,a')\in Y^2:
a-a'=du\}.
\]

Trivially
\[
r_Y(u)\le |Y|\le L.
\tag{13}
\]

At the critical physical scale
\[
|Y|\le n^{1+o(1)}.
\]

Therefore the number of ordered code-point pairs with one fixed nonzero
native product \(c\) is at most
\[
\begin{aligned}
R_c^{\rm unw}
&\le
\sum_{\substack{u,v\\uv\equiv c'}}
r_Y(u)r_Y(v)\\
&\le
p^{o(1)}|Y|^2\\
&\le
\boxed{
n^{2+o(1)}.
}
\end{aligned}
\tag{14}
\]

No assumption that \(Y\) fills the progression is needed.

The support may also omit the diagonal or arbitrary physical records; this
only reduces \(R_c^{\rm unw}\).

---

## 4. Weighted fixed-product mass

Every code atom obeys (3), so one ordered code-point pair has weight at most
\[
n^{-4+o(1)}.
\]

Thus for every \(c\ne0\),
\[
\boxed{
N_{0,c}
\le
n^{-4+o(1)}
R_c^{\rm unw}
\le
n^{-2+o(1)}.
}
\tag{15}
\]

Also
\[
\sum_{c\ne0}N_{0,c}
\le
\|f\|_1^2
\le
n^{o(1)}.
\tag{16}
\]

Therefore
\[
\sum_{c\ne0}N_{0,c}^2
\le
\left(\max_{c\ne0}N_{0,c}\right)
\sum_{c\ne0}N_{0,c}
\le
\boxed{
n^{-2+o(1)}.
}
\tag{17}
\]

This proves (5).

The centered variance is the positive energy minus the principal
multiplicative mode, hence (6) follows immediately.

---

## 5. Why arbitrary progression step d causes no problem

The native product transforms as
\[
(a-a')(b-b')
=
d^2uv.
\]

The factor
\[
d^2
\]
is one common nonzero scalar on the entire carrier.

For a multiplicative character,
\[
\chi(d^2uv)
=
\chi(d^2)\chi(uv),
\]
so it is also a harmless global unit phase.

Thus the argument is affine/progression invariant; no normalization of
\(d\) is required inside the physical operator.

---

## 6. Relation to BSG/Freiman routing

C08's three-code BSG inverse may produce a low-doubling broad-score carrier.

This checkpoint shows:

> if its one-dimensional potential projection is contained in one
> arithmetic progression of critical length \(p^{1/2+o(1)}\), the carrier is
> already target-safe in the exact native variance.

Hence the remaining structured branch cannot be closed by exhibiting merely
rank-one additive structure.  It must either

1. have genuinely higher Freiman rank;
2. require progression length \(p^{1/2+\delta}\) for a fixed \(\delta>0\);
3. or exploit additional cross-row/physical replication not visible in the
   single potential set.

This is the signed analogue of C08's earlier exclusion of rank-one affine
three-code support, but it is stronger in a different direction: a
rank-one potential progression may support \(\Theta(n^2)\) physical code
points and nearly saturate positive Young, yet the centered native character
still pays it.

---

## 7. External-theorem boundary

Known finite-field small-doubling character-sum/expansion theorems provide
additional cancellation in some parameter regimes, but current black-box
results do not uniformly turn a bare
\[
|Y-Y|\le n^{o(1)}|Y|
\]
assumption at \(|Y|\asymp p^{1/2}\) into the rank-one model above.

So (5) should be used as a **closed rank-one branch**, not as a claimed
classification of all subpower-doubling carriers.

No global STATUS.md / HANDOFF edit is made.
