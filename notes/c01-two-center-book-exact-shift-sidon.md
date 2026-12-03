# C01 successor — two-center books are exact-switch Sidon up to subpower

**Status: PROVED.**
This is a structural theorem for the A05 two-center induced book. It does
not by itself control the physical \(\beta=0\) signed evaluation.

The point is that the exact switching coordinate
\[
\tau=C_{\mathbf Z}(r')-C_{\mathbf Z}(r)
\]
has only \(M^{o(1)}\) multiplicity on the entire clean off-diagonal book,
not merely after one source record is fixed.

## 1. Two rooted sunflowers

Take the induced book supplied by the A05 two-center book checkpoint.

There are two distinct physical centers
\[
x,\qquad x',
\]
and paired petals
\[
(r_i,r'_i),\qquad 1\le i\le K,
\]
such that the centers occupy fixed record roles on their respective sides,
outside roots are disjoint inside each sunflower, and for \(i\ne j\),
\(r_i,r'_j\) are eight-root-distinct. All records lie on the same exact
nonzero scalar level \(t\) and the same genuine first prime \(p\).

Let
\[
C_{\mathbf Z}(r)=T(U_r),\qquad T(a,b)=P(a)+P(b)
\]
be A01's exact outer same-sign pair score.

## 2. On a rooted sunflower, \(C_{\mathbf Z}\) is a translate of one
physical root score

Because the center occupies one fixed record role, it belongs either to the
outer same-sign pair \(U_r\) for every petal, or to the inner same-sign pair
\(V_r\) for every petal.

If \(x\) lies in \(U_r\), let \(b_i\) be the other root of \(U_{r_i}\). Then
\[
\boxed{C_{\mathbf Z}(r_i)=P(x)+P(b_i).}
\tag{1}
\]

If \(x\) lies in \(V_r\), let \(b_i\) be its same-sign partner. Since every
record has
\[
T(U_r)-T(V_r)=t,
\]
we have
\[
\boxed{C_{\mathbf Z}(r_i)=P(x)+P(b_i)+t.}
\tag{2}
\]

Thus in either case
\[
\boxed{C_{\mathbf Z}(r_i)=c_x+P(b_i)}
\tag{3}
\]
with one fixed integer \(c_x\). Outside-root disjointness implies that the
partner roots \(b_i\) are pairwise distinct.

Similarly
\[
\boxed{C_{\mathbf Z}(r'_j)=c_{x'}+P(b'_j)}
\tag{4}
\]
with the \(b'_j\)'s pairwise distinct.

## 3. A fixed exact switching shift is a binary cubic difference fibre

For an off-diagonal book pair \(i\ne j\),
\[
\tau_{ij}
=
(c_{x'}-c_x)+P(b'_j)-P(b_i).
\tag{5}
\]

Fix \(\tau_0\). Then every realization satisfies
\[
P(b'_j)-P(b_i)
=
\tau_0-(c_{x'}-c_x)
=:d_0.
\tag{6}
\]

If \(d_0\ne0\), the standard binary cubic difference divisor theorem gives
\[
\#\{(a,b)\in A^2:P(a)-P(b)=d_0\}
\ll_{P,\eta}M^\eta.
\tag{7}
\]

If \(d_0=0\), then
\[
P(b'_j)\equiv P(b_i)\pmod p.
\]
The genuine first-prime root core is score-injective, so \(b'_j=b_i\).
But for \(i\ne j\) the induced-book property says \(r_i,r'_j\) share no
physical root. Hence this case has no off-diagonal realization.

Consequently
\[
\boxed{
\#\{(i,j):i\ne j,\ \tau_{ij}=\tau_0\}
\ll M^{o(1)}.
}
\tag{8}
\]

## 4. Exact shift support and energy

The book contains \(K(K-1)\) off-diagonal cross pairs. By (8),
\[
\boxed{
\#\{\tau_{ij}:i\ne j\}
\ge K^2M^{-o(1)}.
}
\tag{9}
\]

Put
\[
m(\tau)=\#\{(i,j):i\ne j,\ \tau_{ij}=\tau\}.
\]
Then
\[
\boxed{
\sum_\tau m(\tau)^2\le M^{o(1)}K^2.
}
\tag{10}
\]

More generally, for \(|c_{ij}|\le1\),
\[
\nu(\tau)=
\sum_{\substack{i\ne j\\\tau_{ij}=\tau}}c_{ij}
\]
satisfies
\[
\boxed{
\sum_\tau|\nu(\tau)|^2\le M^{o(1)}K^2.
}
\tag{11}
\]

Thus the exact switching distribution of the off-diagonal book is already
at the Sidon/diagonal energy scale.

## 5. Why this still does not solve \(\beta=0\)

At \(\beta=0\),
\[
\sum_\tau\nu(\tau)=\sum_{i\ne j}c_{ij}.
\]
Even with (11), Cauchy permits the trivial \(K^2\) scale. Therefore the
current \(\beta=0\) obstruction is not caused by many book pairs collapsing
to the same exact switching shift.

Any remaining coherence is across different exact shifts, exactly the
zero-mode phenomenon isolated earlier in C01.

## 6. Signed successor

Using (3)--(5),
\[
e(\beta\tau_{ij})
=
e(\beta(c_{x'}-c_x))
e(\beta P(b'_j))
e(-\beta P(b_i)).
\tag{12}
\]
Away from \(\beta=0\), the entire book therefore carries a rank-one cubic
chirp in the two partner-root variables.

The next useful theorem must exploit the retained A01/A02 multiplicative
character factor
\[
\chi(W_\square(r_i,r'_j))
\]
or a genuine cycle relation. Another exact-shift energy estimate cannot
improve (10).

No global STATUS/HANDOFF file is edited.
