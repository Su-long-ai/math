# A07 — primitive determinant and derivative-conductor normal form

**Status: PROVED structural reduction.**  This is an all-integer fixed-level theorem.
It does not prove the full generic bound
\[
c_\tau\ll M^\eta n,
\]
but it sharpens the canonical shifted two-sum reduction in a way that uses
both the fixed level and the physical cubic derivative.

Work after the usual fixed (O_P(1)) tail cleanup in the integral depressed
coordinate
\[
f(u)=u^3+\kappa u,
\]
so all retained roots have one sign and every attained same-sign binary
score is nonzero.  For one record
\[
\tau=f(x)+f(w)-f(y)-f(z)\ne0
\]
put
\[
s=x+w,\qquad r=y+z,
\]
and
\[
a=x^2-xw+w^2+\kappa,\qquad
b=y^2-yz+z^2+\kappa.
\]
Then
\[
f(x)+f(w)=sa,\qquad f(y)+f(z)=rb,
\]
hence
\[
\boxed{\tau=sa-rb.} \tag{1}
\]

The point of the note is that (1) has much more arithmetic structure than a
generic difference of two products.

## 1. Fixed determinant and row primitive parts

Let
\[
g=(s,r),\qquad h=(a,b)
\]
denote positive gcds.  Since (g\mid sa-rb) and (h\mid sa-rb),
both divide (\tau).  More strongly, write
\[
s=gs_0,\quad r=gr_0,\qquad
a=ha_0,\quad b=hb_0,
\]
with
\[
(s_0,r_0)=1,\qquad(a_0,b_0)=1.
\]
Then (1) becomes
\[
\boxed{
gh\mid\tau,\qquad
s_0a_0-r_0b_0=\frac{\tau}{gh}.
} \tag{2}
\]

Equivalently the matrix
\[
\mathcal M=
\begin{pmatrix}
s_0&r_0\\
b_0&a_0
\end{pmatrix}
\]
has prescribed nonzero determinant (\tau/(gh)), while both of its rows
are primitive.

Two further cross-gcds are automatically supported on this primitive
determinant:
\[
(s_0,b_0)\mid\frac{\tau}{gh},\qquad
(r_0,a_0)\mid\frac{\tau}{gh}. \tag{3}
\]
Thus away from the prime support of the reduced determinant these two
cross pairs are also coprime.

For (\tau=\pm1), necessarily (g=h=1), and the surviving matrix is
unimodular:
\[
s a-r b=\pm1,\qquad
(s,r)=(a,b)=(s,b)=(r,a)=1. \tag{4}
\]
This gives a clean integer fallback exactly on the levels where no useful
large level prime exists.

## 2. Internal pair gcd is exactly a derivative conductor

The two entries belonging to one physical same-sign pair have an exact
derivative interpretation.  Since
\[
a-f'(x)=(x+w)(w-2x),\qquad
a-f'(w)=(x+w)(x-2w),
\]
we have
\[
\boxed{
(s,a)=(s,f'(x))=(s,f'(w)).
} \tag{5}
\]
Likewise
\[
\boxed{
(r,b)=(r,f'(y))=(r,f'(z)).
} \tag{6}
\]

Define
\[
c_U=(s,a),\qquad c_V=(r,b).
\]
If (d=(c_U,c_V)), then (d\) divides all four factors
(s,a,r,b).  Therefore (d^2\mid sa) and (d^2\mid rb), so
\[
\boxed{(c_U,c_V)^2\mid\tau.} \tag{7}
\]
In (p)-adic form,
\[
2\min(v_p(c_U),v_p(c_V))\le v_p(\tau). \tag{8}
\]

This identifies the only allowed double divisibility inside one physical
pair with the derivative conductor already used by the composite-prefix
machinery on main.

## 3. Unique-corner prime colouring away from the level

Let (p\nmid\tau).  From (1), (p) cannot divide either of the pairs
\[
(s,r),\quad(a,b),\quad(s,b),\quad(r,a),
\]
because in each case both terms (sa) and (rb) would vanish modulo (p).

Consequently, if an off-level prime divides two of the four factors
\[
s,r,a,b,
\]
the only possibilities are
\[
\boxed{p\mid s,a\quad\text{or}\quad p\mid r,b.} \tag{9}
\]
By (5)--(6), these are precisely the outer or inner derivative-conductor
corners.  An off-level prime can never be shared between the two physical
same-sign pairs.

This is a stronger prime-colouring statement than the earlier
level-supported gcd theorem for the (A,B,C) product coordinates: after the
canonical two-sum reduction, every off-level shared prime has a unique
physical pair provenance.

## 4. A target-sized low-primitive strip

The determinant normal form immediately removes a quantitatively large
family of apparently unstructured records.

For (K\ge1), let (\mathcal E_\tau(K)) be the retained four-distinct
records for which
\[
\min(|s_0|,|r_0|,|a_0|,|b_0|)\le K.
\]
Then
\[
\boxed{
|\mathcal E_\tau(K)|
\ll_{P,\eta} M^\eta K n.
} \tag{10}
\]

Proof.  If (|s_0|\le K), then (g\mid\tau), so there are only
(M^\eta K) possible integer values of (s=gs_0).  For fixed (s),
choose one actual endpoint (x\in A); then (w=s-x) is forced, giving at
most (n) actual outer pairs.  Their score (f(x)+f(w)) fixes the inner
same-sign score, which has (M^\eta) actual representations by the binary
cubic-sum divisor bound.  This gives (M^\eta K n).  The (r_0) case is
symmetric.

If (|a_0|\le K), then (h\mid\tau), so again there are only
(M^\eta K) possible values of (a=ha_0).  But now
\[
4(a-\kappa)=s^2+3(x-w)^2. \tag{11}
\]
On the one-sign tail the right side is nonzero, and the fixed binary
quadratic norm has only (M^\eta) integer representations.  Each outer
pair again leaves a fixed inner cubic sum with (M^\eta) lifts.  Thus this
sector is actually (M^\eta K).  The (b_0) case is symmetric.  Summing
the four cases proves (10).

Hence if a hypothetical bad level has
\[
m_\tau\ge n^{1+\delta}
\]
at (M\asymp n^2), then with (K=n^{\delta/2}) the low-primitive strip
contains only
\[
n^{1+\delta/2+o(1)}=o(m_\tau)
\]
records.  After deletion, every surviving record satisfies
\[
\boxed{
|s_0|,|r_0|,|a_0|,|b_0|>n^{\delta/2}.
} \tag{12}
\]

Thus a genuine counterexample cannot be carried by a short primitive row or
quadratic factor.

## 5. A critical-height tail for very large internal conductors

There is also a simple bound which genuinely uses the ambient height.
For (C\ge1), the number of fixed-level records with
\[
c_U\ge C
\]
is
\[
\boxed{
\ll_{P,\eta}
M^\eta n\left(1+\frac{M}{C}\right).
} \tag{13}
\]
The same holds with (c_V).

Indeed for a fixed actual (x), every possible (c_U\) divides
(f'(x)), and (c_U\mid x+w).  For each divisor (d\mid f'(x)) with
(d\ge C), the partner (w) lies in one residue class
(w\equiv-x\pmod d), containing (O(1+M/d)) integers in the physical
interval.  There are only (M^\eta) divisors of the polynomial-height
integer (f'(x)).  Sum over the (n) choices of (x), then complete the
opposite same-sign score in (M^\eta) ways.

At the critical scale (M\asymp n^2), a bad
(m_\tau\ge n^{1+\delta}) level may therefore discard the sector
\[
c_U\ge n^{2-\delta/2}
\quad\text{or}\quad
c_V\ge n^{2-\delta/2}
\]
at cost only (n^{1+\delta/2+o(1)}).  The surviving residual has neither a
small primitive determinant factor nor an almost-maximal derivative
conductor.

## 6. Strategic consequence

The canonical residual
\[
|\mathcal S_2(A)\cap(\mathcal S_2(A)+\tau)|
\]
can now be studied in a normal form which simultaneously sees:

1. a fixed nonzero determinant (2);
2. primitive row factors bounded below by a power on any bad level (12);
3. unique-corner prime provenance away from (\tau) (9);
4. derivative conductors on the only allowed double-divisibility corners
   (5)--(8);
5. a critical-height deletion for almost-maximal conductors (13).

This is the first A07 reduction after the canonical shifted-intersection
reformulation that genuinely couples its integer determinant structure to
the main-branch derivative-conductor machinery.  It is not another
pair-code injectivity statement.

The next high-value test is to combine the primitive determinant matrix with
the main composite-prefix rows: either a positive fraction of a bad
intersection has a reusable derivative-conductor modulus, or almost all
records lie in the primitive off-level regime where reciprocal congruences
from (2)--(3) can be attacked directly.  The (\tau=\pm1) case belongs
entirely to the latter regime.
