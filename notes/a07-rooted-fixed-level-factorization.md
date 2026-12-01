# A07 — rooted fixed-level / ordinary-defect factorization

**Status: PROVED.** The unrestricted nonzero fixed-level target remains open.

This note supplies a root-incidence statement that was missing from the label-only broadness results. For a fixed scalar level and a fixed ordinary defect, prescribing **one physical root** leaves only divisor-many four-distinct completions.

Let
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
and pass to the integral depressed coordinate
\[
u=3ax+b.
\]
Up to the fixed nonzero scalar factor \(27a^2\), every balanced scalar level becomes
\[
\tau=f(u_1)-f(u_2)-f(u_3)+f(u_4),
\qquad f(u)=u^3+\kappa u.
\]
Write
\[
h=u_1-u_2-u_3+u_4.
\]

## 1. Exact rooted factorization

Fix \(u_1=x\) and \(h\), and put
\[
a_0=x-h,\qquad S=u_2+u_3.
\]
Then \(u_4=S-a_0\). A direct expansion gives the exact identity
\[
\boxed{
\tau-\bigl(f(x)-f(x-h)\bigr)
=
3(u_2+u_3)(u_2-x+h)(u_3-x+h).
}
\tag{1}
\]

Indeed,
\[
f(u_2)+f(u_3)=S^3-3u_2u_3S+\kappa S,
\]
while
\[
f(S-a_0)=S^3-3a_0S^2+3a_0^2S-a_0^3+\kappa(S-a_0),
\]
and subtraction leaves exactly (1).

This factorization is valid for every fixed integral cubic after the integral affine change of variables. No commensurate centre, pitch, resultant or prime mark is assumed.

## 2. Divisor-sized rooted \((\tau,h)\) fibres

Let
\[
N=\frac{\tau-(f(x)-f(x-h))}{3}.
\]

### Nonzero residual

If \(N\ne0\), every completion gives an ordered signed factorization
\[
(u_2+u_3)(u_2-a_0)(u_3-a_0)=N.
\]
All three factors have polynomial height in \(M\). Hence the ordered divisor bound gives
\[
O_{P,\eta}(M^\eta)
\]
possible triples of factors, and therefore at most that many endpoint pairs \((u_2,u_3)\). The relation among the three factors only reduces this number.

### Zero residual

If \(N=0\), then one of
\[
u_2+u_3=0,\qquad u_2=a_0,\qquad u_3=a_0
\]
holds.

The last two alternatives force an opposite-side cancellation:
\[
u_2=a_0\Longrightarrow u_4=u_3,\qquad
u_3=a_0\Longrightarrow u_4=u_2,
\]
and are absent on the four-distinct branch.

If \(u_2+u_3=0\), then in the original physical coordinates
\[
3a(x_2+x_3)+2b=0.
\]
Because \(P\) is fixed and \(x_2,x_3\in[1,M]\cap\mathbb Z\), this has only \(O_P(1)\) positive integer pairs. With \(x,h\) fixed, \(u_4=-a_0\) is also fixed.

Therefore for ordered four-distinct records,
\[
\boxed{
d_{\tau,h}(x)
:=
\#\{(u_2,u_3,u_4):u_1=x,\ \text{level }\tau,\ \text{defect }h\}
\ll_{P,\eta}M^\eta.
}
\tag{2}
\]
The same statement holds with any one of the four slots prescribed, after the corresponding permutation of signs.

## 3. Rooted defect dispersion

Let
\[
d_\tau(x)=\sum_h d_{\tau,h}(x)
\]
be the degree of a fixed root in one chosen slot of the four-distinct level hypergraph. From (2),
\[
\sum_h d_{\tau,h}(x)^2
\le
\bigl(\max_h d_{\tau,h}(x)\bigr)d_\tau(x)
\ll M^\eta d_\tau(x).
\tag{3}
\]
Consequently
\[
\boxed{
\#\{h:d_{\tau,h}(x)>0\}
\gg M^{-\eta}d_\tau(x).
}
\tag{4}
\]

So a high-degree physical root cannot concentrate its completions on a short ordinary-defect menu. This is a genuine root-incidence-to-label statement, unlike the earlier heavy-level support bounds which only controlled the aggregate label distribution.

For a fixed \((\tau,h)\) row, every physical root in every slot has degree \(M^{o(1)}\). Thus each row is a low-vertex-degree four-uniform record hypergraph.

Summing (3) over all \(\tau,x\) in one chosen slot gives the global rooted-cell collision budget
\[
\boxed{
\sum_{\tau,x,h} d_{\tau,h}(x)^2
\ll_{P,\eta}M^\eta n^4,
}
\tag{5}
\]
since the total number of ordered four-root records is at most \(n^4\).

## 4. Interface with A05

A05 identified
\[
B_3\ll M^\eta n
\]
as the next selector barrier after a hypothetical improvement in the unrooted \(B_4\) completion count. Equation (2) does **not** yet improve \(B_3\) itself, because one root can in principle occupy many different \(h\)-rows.

It does identify the exact remaining mechanism:

> a large rooted fixed-level degree can occur only by spreading over almost as many distinct ordinary defects as records.

Therefore a future rooted inverse theorem no longer needs to control repeated completions inside one defect row; those are already divisor-sized. It only has to rule out or exploit broad \(h\)-dispersion for a high-degree root.

This is precisely the root-incidence / label interface requested by A05.

## 5. Interface with A07 product coordinates

The rooted factorization is complementary to the three-product coordinate theorem in fixed-level-chord-product-fibres.md.

* There, a bad level is almost collision-free under the product coordinates \(A,B,C\).
* Here, after one root is pinned, it is almost collision-free under the ordinary defect \(h\).

Thus a genuine superlinear fixed level must be broad both globally in the quadratic product coordinates and locally, around every high-degree root, in the linear defect coordinate.

No final pointwise bound is claimed.


## 6. Rooted fibres are also divisor-sized in each resultant factor

There is a second direct root-incidence interface with the A07 product coordinates.

Fix the first root \(u_1=x\), the nonzero scalar level \(\tau\), and
\[
A=(u_1-u_2)(u_4-u_3).
\]
On the four-distinct branch,
\[
A\ne0.
\]
For every signed divisor
\[
d=u_1-u_2\mid A,
\]
the root
\[
u_2=x-d
\]
is fixed, and the second gap
\[
e=u_4-u_3=A/d
\]
is fixed.  Write \(u_4=u_3+e\).  The scalar equation becomes
\[
f(u_3+e)-f(u_3)
=
\tau-f(x)+f(x-d).
\tag{6}
\]
Since \(e\ne0\), the left side is a genuine quadratic polynomial in \(u_3\), with leading coefficient \(3e\).  Thus there are at most two possible \(u_3\)'s for each signed divisor \(d\).

Consequently
\[
\boxed{
d_{\tau,A}(x)\ll_{P,\eta}M^\eta.
}
\tag{7}
\]

Swapping the two negative slots gives the same conclusion for
\[
B=(u_1-u_3)(u_4-u_2):
\qquad
\boxed{
d_{\tau,B}(x)\ll_{P,\eta}M^\eta.
}
\tag{8}
\]

Hence every high-degree root is simultaneously broad in ordinary defect and in both internal resultant factors:
\[
\#\{h:d_{\tau,h}(x)>0\},
\quad
\#\{A:d_{\tau,A}(x)>0\},
\quad
\#\{B:d_{\tau,B}(x)>0\}
\gg M^{-\eta}d_\tau(x).
\tag{9}
\]

Equivalently, each of the rooted collision energies satisfies
\[
\sum_h d_{\tau,h}(x)^2,
\quad
\sum_A d_{\tau,A}(x)^2,
\quad
\sum_B d_{\tau,B}(x)^2
\ll M^\eta d_\tau(x).
\tag{10}
\]

This makes the A05 interface more rigid: a high physical vertex cannot be supported by repeated use of one ordinary-defect row **or** repeated use of one resultant-factor row.  It must spread in all three rooted projections.
