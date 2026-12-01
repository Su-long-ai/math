# A01 — exact shared-weight switching factorization

Status: **PROVED signed identity / reduction.**  The final cross-prime
estimate remains OPEN.

This note isolates the part of the same-prime collision reservoir that
uses the **actual complex root weights before absolute values**.

Let a pair vertex be
\[
U=(x,w)
\]
and define
\[
T(U)=P(x)+P(w),
\qquad
B_U(\alpha)=u_xu_w\,e(\alpha T(U)).
\]
For an oriented edge \(e=(U,V)\), the genuine four-root Fourier monomial is
\[
\boxed{
E_{U,V}(\alpha)
=
B_U(\alpha)\overline{B_V(\alpha)}.
}
\tag{1}
\]
This identity includes both the true complex root weights and the exact
integer Fourier phase.

## 1. Same-level \(L^2\) collisions refactor through switching chords

Take two diagonal records
\[
e_{00}=(U_0,V_0),
\qquad
e_{11}=(U_1,V_1)
\]
on the same exact scalar level:
\[
T(U_0)-T(V_0)
=
T(U_1)-T(V_1)
=
t.
\tag{2}
\]
Put the switching offset
\[
\Delta_{\rm sw}
=
T(U_1)-T(U_0)
=
T(V_1)-T(V_0).
\tag{3}
\]

The complex weight appearing in the \(L^2\) collision is
\[
E_{U_0,V_0}\,
\overline{E_{U_1,V_1}}.
\]
Using (1),
\[
\boxed{
E_{U_0,V_0}\,
\overline{E_{U_1,V_1}}
=
\bigl(B_{U_0}\overline{B_{U_1}}\bigr)
\bigl(B_{V_1}\overline{B_{V_0}}\bigr).
}
\tag{4}
\]

The first factor is a genuine pair-vertex chord of exact frequency
\[
T(U_0)-T(U_1)=-\Delta_{\rm sw},
\]
and the second is a genuine pair-vertex chord of exact frequency
\[
T(V_1)-T(V_0)=+\Delta_{\rm sw}.
\]

Thus every same-level weighted collision factors **exactly**, with no
triangle inequality, into two opposite switching-frequency chords.

This is the signed version of the cross-switch.

## 2. Four-edge multiplicative identity

Whenever the two crossed monomials are written down,
\[
e_{01}=(U_0,V_1),
\qquad
e_{10}=(U_1,V_0),
\]
one also has the exact pointwise identity
\[
\boxed{
E_{00}E_{11}=E_{01}E_{10}.
}
\tag{5}
\]
Indeed both sides equal
\[
B_{U_0}B_{U_1}
\overline{B_{V_0}B_{V_1}}.
\]

At the frequency level,
\[
t_{00}+t_{11}
=
t_{01}+t_{10}
=
2t,
\]
so (5) includes the exact Fourier phases, not only the coefficient
magnitudes.

The crossed edges need **not** themselves be marked.  The identity is an
algebraic identity of the original root weights and pair-score phases.

## 3. The switching frequency is a unit at the actual first prime

A02's first-prime feature-equality deletion proves that, in the
same-\((p,t)\) colored reservoir, the branch
\[
p\mid\Delta_{\rm sw}
\]
costs only
\[
M^\eta n^5.
\]
The same is true for
\[
p\mid a,\quad
p\mid b,\quad
p\mid(a-b),\quad
p\mid\xi,\quad
p\mid\zeta,\quad
p\mid W_\square.
\]

Therefore the super-fifth A01 reservoir may assume
\[
\boxed{
p\mid t,
\qquad
p\nmid
\Delta_{\rm sw}\,a\,b\,(a-b)\,\xi\,\zeta\,W_\square.
}
\tag{6}
\]

This gives a sharp dichotomy:

- the two original diagonal edges are \(p\)-zero in scalar frequency;
- the switching chords in (4) have nonzero, opposite frequencies modulo
  the same actual first prime.

So the natural signed large-sieve variable after one \(L^2\) expansion is
\(\Delta_{\rm sw}\), not the original heavy level \(t\).

## 4. Exact matrix form with the real conditional normalization

Fix one colored heavy cell \((p,t)\).
Let
\[
\mathcal E_{p,t}
\]
be its actual marked edges \(e=(U,V)\), and let
\[
\lambda_e\ge0
\]
be the exact positive base weight inherited from the first-prime
conditional walk.  The weighted Fourier coefficient is
\[
C_{p,t}
=
\sum_{(U,V)\in\mathcal E_{p,t}}
\lambda_{U,V}\,
B_U\overline{B_V}.
\tag{7}
\]

Then
\[
\boxed{
|C_{p,t}|^2
=
\sum_{\substack{(U_0,V_0),(U_1,V_1)\in\mathcal E_{p,t}}}
\lambda_{00}\lambda_{11}\,
\bigl(B_{U_0}\overline{B_{U_1}}\bigr)
\bigl(B_{V_1}\overline{B_{V_0}}\bigr).
}
\tag{8}
\]

Every summand in (8) has the matched switching frequency (3).
Thus (8) is a bilinear form on the pair-vertex difference space.

The important limitation is equally explicit:
\[
\lambda_{00}\lambda_{11}
\]
still couples the outer and inner switching chords through the **original
two diagonal marked edges**.  It does not factor as an outer weight times
an inner weight in general.

So replacing (8) by the product of two unrestricted switching-chord sums
would be invalid.  This is precisely where the rich-star / rectangle
provenance and the \((p,\Omega)\) code must enter.

## 5. Interface with the A02 switching formula

On the surviving pure-cubic normalized colored reservoir,
\[
6\Delta_\square R
=
abK(h,a,b)
+
2\Delta_{\rm sw}(a-b)
+
3cd,
\]
and \(W_\square=9cd\).  Since all denominators in (6) are units,
\[
\boxed{
\Delta_{\rm sw}
\equiv
\bigl(
18\Delta_\square R
-
3abK(h,a,b)
-
W_\square
\bigr)
\bigl(6(a-b)\bigr)^{-1}
\pmod p.
}
\tag{9}
\]

Thus the nonzero switching frequency in the exact factorization (4) is
already a rational affine function modulo the **actual common first
prime** of the mixed-resultant and centered labels.

This is the clean signed A01/A02 interface:

1. the \(L^2\) collision weight is exactly a product of two true
   switching-chord weights;
2. the switching frequency is a unit modulo \(p\);
3. its residue is determined by the colored mixed-resultant data.

## 6. What is now ruled out

A proof should not take absolute values in (8) before using the common
prime and the shared-root code.  Doing so collapses the exact factorization
back to the fifth/sixth-scale unweighted collision count.

Likewise, the switching chords should not be treated as independently
chosen unrestricted pair-differences: the diagonal normalization
\(\lambda_{00}\lambda_{11}\) is the remaining coupling.

The next viable estimate is therefore a **weighted switching-chord
dispersion inequality** for the incidence kernel
\[
(U_0,V_0;U_1,V_1)
\longmapsto
\lambda_{00}\lambda_{11},
\]
using either:

- the rich-star almost-injective \((p,\Omega)\) code;
- the joint \((p,\Omega,D_{\rm sec})\) constant-fibre code;
- or the A02/A03 broad \(W_\square\) / mixed-resultant image.

This is the first formulation in A01 that simultaneously preserves the
true complex weights, the exact Fourier phase, the real first-prime mark,
and the shared-root provenance.
