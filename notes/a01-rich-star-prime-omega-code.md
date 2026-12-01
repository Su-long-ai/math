# A01 — one-star first-prime/cofactor-determinant code has fibre ≤ 9

Status: **PROVED.**  This is the shared-root successor to the rowwise
genericity obstruction found by A08.

## 1. Setup on one actual outer star

Write an actual marked record in root-pair form
\[
U=(x,w),\qquad V=(y,z),
\]
so
\[
t(U,V)=P(x)+P(w)-P(y)-P(z).
\]
Fix \(U\) and a good first prime \(p\) attached to the edge \((U,V)\).
Then
\[
P(y)+P(z)\equiv P(x)+P(w)\pmod p.
\tag{1}
\]

Use the two crossing first chords
\[
(x,y),\qquad(z,w),
\]
with
\[
j=x-y,\qquad j'=z-w,
\]
and cubic cofactors
\[
q=Q_P(x,y),\qquad q'=Q_P(z,w).
\]
Define the A01 cofactor determinant
\[
\boxed{
\Omega(U,V)=jq'-j'q.
}
\tag{2}
\]

The root core for the first-prime inverse has injective
\(P(A_p)\bmod p\), hence also injective root residues.

## 2. The prime equation is an irreducible pair-sum cubic

Put
\[
C_U=P(x)+P(w).
\]
The prime equation is the plane cubic
\[
H_U(y,z)=P(y)+P(z)-C_U=0.
\tag{3}
\]

Use the same nonexceptional pair-sum condition as in A04's
prime/resultant double-star lemma.  After the affine depression
\(u=3ay+b,\ v=3az+b\), the curve is
\[
u^3+v^3+\kappa(u+v)=C_0(U).
\]
When
\[
C_0(U)\not\equiv0\pmod p,
\tag{4}
\]
this polynomial is absolutely irreducible: in the symmetric coordinates
\(s=u+v,\ m=uv\) it is primitive and linear in \(m\), with coprime
coefficients.

On the standard positive one-sign tail, only \(O_P(1)\) first-range
primes for a fixed \(U\) violate (4), exactly as in A04.

## 3. The cofactor determinant is a genuinely different cubic

For fixed \(x,w\), equation
\[
\Omega(U,V)=\omega
\tag{5}
\]
is a polynomial equation of total degree at most three in \((y,z)\).

Its degree-three homogeneous part is
\[
\boxed{
-a\,yz(y+z).
}
\tag{6}
\]
Indeed
\[
(x-y)Q_P(z,w)-(z-w)Q_P(x,y)
\]
has leading terms
\[
(-y)(az^2)-z(ay^2).
\]

The prime pair-sum cubic (3) has degree-three homogeneous part
\[
\boxed{
a(y^3+z^3).
}
\tag{7}
\]
For \(p\nmid a\), (6) and (7) are not proportional: the latter has
nonzero \(y^3,z^3\) coefficients and the former does not.

Therefore, under the irreducibility condition (4),
\[
H_U(y,z)=0
\]
and
\[
\Omega(U,V)-\omega=0
\]
have no common irreducible component.

## 4. Constant fibre

Both equations have degree at most three.  Bézout therefore gives
\[
\boxed{
\#\{(y,z)\in\overline{\mathbf F}_p^2:
p\mid t(U,V),\ \Omega(U,V)=\omega\}
\le9.
}
\tag{8}
\]

The injective root core gives at most one actual lift per residue pair, so
the same bound holds for genuine inner pair vertices:
\[
\boxed{
\#\{V\in(A'_p)^2:
(U,V)\text{ carries }p,\ 
\Omega(U,V)=\omega\}
\le9.
}
\tag{9}
\]

This bound does not require fixing the common score row \(g\), the secant
determinant, a resultant value, or a second outer pair.

## 5. Exceptional pair-sum primes

For one fixed \(U\), the exceptional condition
\[
C_0(U)\equiv0\pmod p
\]
uses only \(O_P(1)\) first-range primes unless the corresponding fixed
integer vanishes identically on the excluded finite initial tail.

For one such prime, injectivity of \(P(A'_p)\) implies that (1) has at
most \(n\) actual ordered inner pairs: choose \(y\), then the residue
\(P(z)\) is fixed and has at most one root in the core.

Thus the total exceptional contribution for one outer star is only
\[
O_P(n).
\tag{10}
\]

## 6. Rich-star consequence

The retained marked root-pair graph has
\[
|E|=n^{4-o(1)}
\]
on at most \(n^2\) outer and \(n^2\) inner pair vertices.  Hence there are
\[
n^{2-o(1)}
\]
outer vertices \(U\) with degree
\[
n^{2-o(1)}.
\]

Fix such a rich \(U\).  Remove the \(O(n^{1+o(1)})\) neighbors using
exceptional first primes.  For every remaining neighbor choose its
attached first prime \(p(V)\).  By (9), the code
\[
\boxed{
V\longmapsto \bigl(p(V),\Omega(U,V)\bigr)
}
\tag{11}
\]
has fibre at most nine.

Therefore
\[
\boxed{
\#\{(p(V),\Omega(U,V)):V\in N(U)\}
=
n^{2-o(1)}.
}
\tag{12}
\]

For one fixed first prime \(p\), the pair-sum congruence (1) itself has at
most \(n\) actual solutions, so the prime support of a rich star is
\[
n^{1-o(1)}.
\tag{13}
\]

Thus every rich shared-root star is forced to disperse almost injectively
in a **genuine first-prime × cofactor-determinant code**.

## 7. Relation to A04 and A08

A04 proved an analogous constant fibre for
\[
(p,\ R(U_0,V)-R(U_1,V))
\]
after fixing two outer pairs \(U_0,U_1\).

The present result needs only one outer pair, at the cost of using A01's
cofactor determinant instead of a row-resultant difference.

A08 proved that independent generic prime rows can be glued by giving
each row essentially private roots.  Equation (12) identifies the
missing quantitative hypothesis: once one outer pair is reused
\(n^{2-o(1)}\) times, the local rows cannot remain algebraically private;
their \((p,\Omega)\) code is forced to occupy the full two-dimensional
scale.

## 8. What remains

The code (12) is still not a denominator transfer:
\[
p\nmid\Omega
\]
on the retained family, rather than \(p\mid\Omega\).

The next A01 target is therefore a **signed rich-star estimate** using the
factorized edge weights.  On a fixed outer star,
\[
u_xu_w\overline{u_yu_z}
\]
has a common outer factor, so the arbitrary Fourier weights are much more
separable than in the unrestricted gap kernel.  This is the first place
where the A08 shared-root requirement and A01's signed-kernel program
meet directly.
