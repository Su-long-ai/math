# A07 — double-unimodular normal form at the unit fixed levels

**Status: PROVED special fixed-level reduction.**  This treats the no-prime
unit levels
\[
\tau=\pm1
\]
on the canonical one-sign depressed tail.  It does not prove the full
pointwise target, but gives two simultaneous unimodular factorizations of
every surviving record.

Let
\[
f(u)=u^3+\kappa u
\]
and discard the fixed initial set so that \(f\) is strictly increasing on
the retained positive integer tail.

Take four distinct retained roots and sort them
\[
a<b<c<d.
\]

## 1. A unit level forces the outer-inner sign pattern

There are six ways to choose the two positive-sign positions.

If the positive positions are \(\{1,2\}\) or \(\{3,4\}\), the absolute
scalar defect is a sum of two positive integer score gaps, hence at least
two.

If the positive positions are \(\{1,3\}\), then
\[
f(a)+f(c)-f(b)-f(d)
=
-\bigl(f(b)-f(a)\bigr)-\bigl(f(d)-f(c)\bigr),
\]
again of absolute value at least two.  The pattern \(\{2,4\}\) is its
negative.

Therefore a level \(\tau=\pm1\) can only use the two complementary patterns
\[
\boxed{
+\;-\;-\;+,
\qquad
-\;+\;+\;-.
}
\tag{1}
\]
After reversing all signs if necessary, write
\[
\epsilon
=
f(a)+f(d)-f(b)-f(c)
\in\{1,-1\}.
\tag{2}
\]

Thus the two same-sign roots are exactly the two outer roots.

## 2. First unimodular matrix: the two same-sign sums

Put
\[
S=a+d,\qquad T=b+c,
\]
and
\[
A=a^2-ad+d^2+\kappa,\qquad
B=b^2-bc+c^2+\kappa.
\]
Then
\[
f(a)+f(d)=SA,\qquad
f(b)+f(c)=TB,
\]
so
\[
\boxed{
SA-TB=\epsilon.
}
\tag{3}
\]

Hence
\[
\mathcal M_{\rm sum}
=
\begin{pmatrix}
S&T\\
B&A
\end{pmatrix}
\]
has determinant \(\epsilon\).  In particular
\[
\boxed{
(S,T)=(A,B)=(S,B)=(T,A)=1.
}
\tag{4}
\]

The two internal gcds
\[
c_{\rm out}=(S,A),
\qquad
c_{\rm in}=(T,B)
\]
are not forced to be one, but they are coprime:
\[
\boxed{
(c_{\rm out},c_{\rm in})=1.
}
\tag{5}
\]
They are the usual derivative conductors
\[
(S,A)=(S,f'(a))=(S,f'(d)),
\]
\[
(T,B)=(T,f'(b))=(T,f'(c)).
\]

## 3. Second unimodular matrix: the two exterior cubic chords

Let the three adjacent physical gaps be
\[
p=b-a>0,\qquad
q=c-b>0,\qquad
r=d-c>0.
\tag{6}
\]
Then (2) can be rewritten as
\[
\epsilon
=
\bigl(f(d)-f(c)\bigr)
-
\bigl(f(b)-f(a)\bigr).
\tag{7}
\]

Factor the two binary cubic differences:
\[
f(b)-f(a)
=
pL,
\qquad
L=a^2+ab+b^2+\kappa,
\]
\[
f(d)-f(c)
=
rR,
\qquad
R=c^2+cd+d^2+\kappa.
\]
Therefore
\[
\boxed{
rR-pL=\epsilon.
}
\tag{8}
\]

The second matrix
\[
\mathcal M_{\rm gap}
=
\begin{pmatrix}
r&p\\
L&R
\end{pmatrix}
\]
also has determinant \(\epsilon\).  Hence
\[
\boxed{
(r,p)=(R,L)=(r,L)=(p,R)=1.
}
\tag{9}
\]

Its internal gcds
\[
d_R=(r,R),
\qquad
d_L=(p,L)
\]
are again derivative conductors:
\[
(r,R)=(r,f'(c))=(r,f'(d)),
\]
\[
(p,L)=(p,f'(a))=(p,f'(b)),
\tag{10}
\]
and
\[
\boxed{
(d_R,d_L)=1.
}
\tag{11}
\]

Thus one unit-level record carries two genuinely different
\(\mathrm{GL}_2(\mathbf Z)\) determinant-one structures: one on the two
same-sign pair sums, and one on the two exterior adjacent chords.

## 4. The ordinary defect is coprime to all four linear factors

For the outer-inner sign pattern the ordinary signed defect is
\[
h=a-b-c+d=r-p.
\tag{12}
\]
Also
\[
S-T=(a+d)-(b+c)=r-p=h.
\tag{13}
\]

From \((S,T)=1\),
\[
(S,h)=(T,h)=1.
\]
From \((r,p)=1\),
\[
(r,h)=(p,h)=1.
\]
Therefore
\[
\boxed{
(h,STpr)=1.
}
\tag{14}
\]

In particular every prime divisor of the ordinary defect is excluded from
all four natural linear factors of the two unimodular decompositions.

The case \(h=0\) is impossible.  Indeed (9) would force
\(p=r=1\).  Then
\[
\epsilon
=
[f(c+1)-f(c)]-[f(a+1)-f(a)]
=
3(c-a)(c+a+1),
\]
which cannot equal \(\pm1\).

Thus
\[
\boxed{h\ne0.}
\tag{15}
\]

## 5. Internal conductors give square-modulus reciprocal congruences

Because
\[
c_{\rm out}\mid S,A,
\]
we have
\[
c_{\rm out}^2\mid SA.
\]
Equation (3) therefore gives
\[
\boxed{
TB\equiv-\epsilon\pmod{c_{\rm out}^2}.
}
\tag{16}
\]
Likewise
\[
\boxed{
SA\equiv\epsilon\pmod{c_{\rm in}^2}.
}
\tag{17}
\]

The exterior-chord conductors give the second pair
\[
\boxed{
pL\equiv-\epsilon\pmod{d_R^2},
\qquad
rR\equiv\epsilon\pmod{d_L^2}.
}
\tag{18}
\]

Because the conductor pairs in (5) and (11) are coprime, these are genuine
reciprocal square-modulus constraints, not two copies of the same common
factor.

No cancellation theorem for these varying square moduli is claimed here.
The point is to expose the exact arithmetic left in the no-prime unit
sector.

## 6. Interface with the excess-scale annulus

On a hypothetical bad unit level
\[
m\ge n^{1+\delta},
\qquad
M\asymp n^2,
\]
the excess-scale normal form may be imposed simultaneously.  Thus on a
positive-mass subfamily

- all six physical distances exceed
  \[
  H=n^{\delta-o(1)};
  \]
- all primitive same-sum determinant entries exceed \(H\);
- the same-sign derivative conductors are \(<U=M/H\).

The double-unimodular theorem adds:

- the two exterior gaps \(p,r\) are coprime;
- their difference \(h=r-p\) is nonzero and coprime to
  \(S,T,p,r\);
- both the same-sum and exterior-gap matrices have determinant \(\pm1\);
- there are two independent pairs of square-modulus reciprocal
  congruences (16)--(18).

This is a substantially narrower no-prime residual than a generic
unimodular \(2\times2\) matrix.

## 7. Successor

The next useful integer theorem should exploit the **simultaneous** presence
of the two unimodular matrices.

A theorem using only (3) is just the canonical shifted two-sum problem
again.  A theorem using only (8) is the same difficulty in exterior-chord
coordinates.  The new information is that both hold for the same ordered
quadruple, with
\[
S-T=r-p=h
\]
and with four derivative-conductor square moduli attached to overlapping
physical endpoints.

Potential successors:

1. control simultaneous large conductor products using the four congruences
   (16)--(18);
2. use the coprimality
   \[
   (h,STpr)=1
   \]
   inside the fixed-level resultant identity;
3. combine the two determinant-one structures on the homogeneous separated
   cycles, where all corresponding physical scales are already dyadically
   fixed.

No final count is claimed.
