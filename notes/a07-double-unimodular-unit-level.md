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



### The right exterior gap is strictly shorter

In fact
\[
\boxed{r<p,\qquad h=r-p<0.}
\tag{15a}
\]

Suppose instead \(r\ge p\).  Since \(f\) is increasing on the retained
tail,
\[
f(c+r)-f(c)
\ge
f(c+p)-f(c).
\]
But the difference of equal-length \(p\)-chord increments is exact:
\[
[f(c+p)-f(c)]-[f(a+p)-f(a)]
=
3p(c-a)(c+a+p).
\]
All factors are positive integers, so the right side is at least three.
Therefore
\[
f(c+r)-f(c)-[f(a+p)-f(a)]
\]
cannot equal \(\pm1\), contradiction.

Thus every unit record has a strict left-to-right gap contraction.

Combined with the adjacent-gap norm resonance
\[
h(3X^2+h^2+16\kappa)=16\epsilon,
\]
the unit-level coprimalities imply that a nonzero homogeneous resonance can
only have
\[
\boxed{h=-1.}
\tag{15b}
\]
Then \(X^2\), and hence \(p\), is fixed by the cubic coefficients and
\(\epsilon\); usually no integral resonant value exists at all.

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



## 5.1. The unit level is primitive in the \((h,q,R)\) coordinates

Let
\[
\mathfrak q=a^2-b^2-c^2+d^2
\]
be the ordinary square defect, and let
\[
\mathcal R=(a-b)(a-c)(d-b)(d-c)
\]
be the four-point resultant.

In the adjacent-gap coordinates,
\[
\mathcal R
=
p\,r\,(p+q)(q+r).
\tag{19}
\]
Recall
\[
h=r-p.
\]

We already know
\[
(h,p)=(h,r)=1.
\]
Also
\[
\boxed{(h,p+q)=1.}
\tag{20}
\]
Indeed if a prime \(\ell\mid h\) and \(\ell\mid p+q\), then modulo \(\ell\)
we have
\[
r\equiv p,\qquad q\equiv-p,
\]
so
\[
c\equiv a,\qquad d\equiv b.
\]
The unit scalar defect then vanishes modulo \(\ell\), contradicting
\(\epsilon=\pm1\).  Since
\[
q+r=(p+q)+h,
\]
the same holds for \(q+r\).

Therefore
\[
\boxed{
(h,\mathcal R)=1.
}
\tag{21}
\]

There is also an exact square-defect congruence.  Since
\[
\mathfrak q
=
r(c+d)-p(a+b),
\]
reducing modulo \(h=r-p\) gives
\[
\boxed{
\mathfrak q
\equiv
2p(p+q)
\pmod h.
}
\tag{22}
\]
Likewise
\[
\boxed{
\mathcal R
\equiv
p^2(p+q)^2
\pmod h.
}
\tag{23}
\]

The unit level forces
\[
(h,6)=1.
\tag{24}
\]
For \(\ell=2,3\), the congruence \(u^3\equiv u\pmod\ell\) gives
\[
\epsilon
\equiv
(1+\kappa)h
\pmod\ell,
\]
so \(\ell\mid h\) would contradict \(\epsilon=\pm1\).

Combining (20), (22), and (24),
\[
\boxed{
(h,\mathfrak q)=1.
}
\tag{25}
\]

Thus the unit-level residual lies in the completely primitive sector of the
fixed-level resultant surface:
\[
(h,\mathfrak q)=
(h,\mathcal R)=1.
\]

As a check, (22)--(23) give
\[
\mathfrak q^2\equiv4\mathcal R\pmod h,
\]
which is exactly the reduction modulo \(h\) of the four-point resultant
identity
\[
12\mathcal R
=
h^4+4\kappa h^2+3\mathfrak q^2-4\epsilon h.
\]



## 5.2. Shared conductor primes have unique physical-root provenance

There are four natural derivative conductors attached to the two
unimodular matrices:
\[
C_{ad}=(S,A),\qquad
C_{bc}=(T,B),
\]
\[
D_{ab}=(p,L),\qquad
D_{cd}=(r,R).
\tag{26}
\]
Their endpoint meanings are exact:
\[
C_{ad}\mid f'(a),f'(d),\qquad
C_{bc}\mid f'(b),f'(c),
\]
\[
D_{ab}\mid f'(a),f'(b),\qquad
D_{cd}\mid f'(c),f'(d).
\tag{27}
\]

The two conductors belonging to one determinant are coprime:
\[
(C_{ad},C_{bc})=1,\qquad
(D_{ab},D_{cd})=1.
\tag{28}
\]

Define the four cross-shared moduli
\[
G_a=(C_{ad},D_{ab}),\qquad
G_b=(C_{bc},D_{ab}),
\]
\[
G_c=(C_{bc},D_{cd}),\qquad
G_d=(C_{ad},D_{cd}).
\tag{29}
\]
Then
\[
\boxed{
(G_x,G_y)=1\qquad(x\ne y).
}
\tag{30}
\]
Indeed any two distinct \(G_x,G_y\) lie in one of the coprime pairs in
(28).

Moreover each shared modulus has a unique physical-root provenance:
\[
\boxed{
G_a\mid f'(a),\quad
G_b\mid f'(b),\quad
G_c\mid f'(c),\quad
G_d\mid f'(d).
}
\tag{31}
\]
The associated root congruences are
\[
\begin{array}{c|cc}
 &\text{first congruence}&\text{second congruence}\\ \hline
G_a&b\equiv a&d\equiv-a\\
G_b&a\equiv b&c\equiv-b\\
G_c&b\equiv-c&d\equiv c\\
G_d&a\equiv-d&c\equiv d
\end{array}
\pmod{G_x}.
\tag{32}
\]

Thus every prime which divides at least two of the four conductor moduli in
(26) belongs to exactly one of the endpoint classes
\[
a,\ b,\ c,\ d.
\tag{33}
\]
There is no prime which can be shared by three conductor lanes, and no prime
can migrate between two different endpoint classes.

If from each conductor one removes the full primary components whose primes
occur in another conductor, the four remaining **private conductor parts**
have pairwise disjoint prime support.  Consequently the conductor system
decomposes canonically into

1. four pairwise-coprime endpoint-shared prime sets, and
2. four pairwise-coprime private prime sets.

This is the correct CRT decomposition for the four square-modulus
congruences.  Merely using the numerical gcds \(G_x\) without removing the
whole shared prime-primary support would lose higher valuations.

## 5.3. All four conductor tails are target-sized

The excess-scale annulus previously bounded only the two same-sign
conductors \(C_{ad},C_{bc}\).  The exterior-chord conductors satisfy the
same tail.

For \(C\ge1\),
\[
\boxed{
\#\{D_{ab}\ge C\}
+
\#\{D_{cd}\ge C\}
\ll_{P,\eta}
M^\eta n\left(1+\frac{M}{C}\right).
}
\tag{34}
\]

For example, fix \(a\).  Since
\[
D_{ab}\mid f'(a)
\]
there are only \(M^{o(1)}\) candidate divisors \(d\ge C\).
The condition
\[
d\mid p=b-a
\]
puts \(b\) in one residue class modulo \(d\), with
\(O(1+M/d)\) integer candidates.  Once \((a,b)\) is fixed, the opposite
cubic chord has one prescribed nonzero score and hence only \(M^{o(1)}\)
actual completions.  Sum over \(a\in A\).  The \(D_{cd}\) case is symmetric.

Therefore, on a bad unit level with excess-scale parameters
\[
H=\frac{m}{M^\varepsilon n},\qquad U=\frac{M}{H},
\]
one may after \(o(m)\) deletion impose simultaneously
\[
\boxed{
C_{ad},C_{bc},D_{ab},D_{cd}<U.
}
\tag{35}
\]

The unit residual is thus a four-lane derivative-conductor system, every
lane bounded away from the ambient scale and with all shared primes assigned
to one physical endpoint.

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
