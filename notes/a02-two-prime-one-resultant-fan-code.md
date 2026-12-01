# A02 — two genuine first primes plus one resultant difference form a near-injective fan code

**Status: PROVED on the generic outer-pair branch.**

A01's current rich-triple theorem uses three genuine first primes, while the
two-resultant map uses two exact resultant differences.  One can lower both
dimensions simultaneously:

\[
\boxed{(p_0,p_1,D_{01})}
\]

already has subpower physical fibre for a fixed generic outer pair
\((U_0,U_1)\).

This is a direct A02 resultant-incidence statement.

## 1. Symmetric coordinates for the inner pair

Let

\[
U_i=(u_i,v_i),\qquad
s_i=u_i+v_i,\qquad
r_i=u_iv_i,\qquad
Q_i=u_i^2+v_i^2.
\]

For the common inner pair

\[
V=(y,z),
\qquad
S=y+z,\qquad
R=yz,
\]

the cross resultant is

\[
\mathcal R_i(V)
=
(u_i-y)(u_i-z)(v_i-y)(v_i-z).
\]

A01's exact expansion gives

\[
\mathcal R_i
=
R^2-s_iRS+r_iS^2+Q_iR-s_ir_iS+r_i^2.
\]

Hence the difference

\[
D=D_{01}=\mathcal R_0-\mathcal R_1
\]

has the form

\[
\boxed{
D=A(S)R+B(S),
}
\tag{1}
\]

where

\[
A(S)
=
(Q_0-Q_1)-S(s_0-s_1)
\tag{2}
\]

is linear and

\[
B(S)
=
(r_0-r_1)S^2-(s_0r_0-s_1r_1)S+(r_0^2-r_1^2)
\tag{3}
\]

is quadratic.

## 2. The pair score is also linear in \(R\)

For

\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]

the inner pair score is

\[
T(V)=P(y)+P(z)
\]

and in \((S,R)\) coordinates

\[
\boxed{
T(V)
=
H(S)-L(S)R,
}
\tag{4}
\]

with

\[
H(S)=aS^3+bS^2+cS+2d,
\qquad
L(S)=3aS+2b.
\tag{5}
\]

Thus both the resultant difference and the score are linear in the same
inner product \(R=yz\).

## 3. Two assigned first primes give two quartics in \(S\)

Let \(p_0,p_1\) be the genuine first primes assigned to the two edges
\((U_0,V)\), \((U_1,V)\).  Then

\[
T(V)\equiv T(U_i)\pmod{p_i},
\qquad i=0,1.
\tag{6}
\]

Fix an exact integer

\[
D=d_1.
\]

Multiply (4) by \(A(S)\) and use

\[
A(S)R=d_1-B(S).
\]

For each \(i\), every physical solution satisfies

\[
\boxed{
F_i(S;d_1)
:=
A(S)\bigl(H(S)-T(U_i)\bigr)
-
L(S)\bigl(d_1-B(S)\bigr)
\equiv0\pmod{p_i}.
}
\tag{7}
\]

The degree is at most four.

The \(S^4\)-coefficient is

\[
-a(s_0-s_1).
\tag{8}
\]

Therefore on the generic branch

\[
s_0\ne s_1,
\qquad
p_i\nmid a(s_0-s_1),
\tag{9}
\]

each \(F_i\) is a genuine nonzero degree-at-most-four polynomial modulo its
assigned prime.

Hence \(S\bmod p_i\) has at most four possibilities for each \(i\).

For distinct \(p_0,p_1\), CRT leaves at most sixteen residues modulo

\[
p_0p_1=M^{2-o(1)}.
\tag{10}
\]

But the physical pair sum satisfies

\[
2\le S\le2M.
\]

Thus every CRT residue has at most \(M^{o(1)}\) physical integer lifts, and

\[
\boxed{
S\text{ has }M^{o(1)}\text{ possibilities}.
}
\tag{11}
\]

## 4. Recover \(R\) and the inner pair

For a candidate \(S\), if

\[
A(S)\ne0,
\]

equation (1) fixes

\[
R=\frac{d_1-B(S)}{A(S)}
\]

uniquely.  The physical pair \((y,z)\) is then recovered, up to order, from

\[
X^2-SX+R=0.
\]

So there are at most two ordered physical lifts.

If \(A(S)=0\), there is only one exceptional \(S\).  A physical solution must
also have \(B(S)=d_1\).  Then the score congruences (6) determine \(R\)
modulo \(p_0p_1\) provided \(L(S)\) is a unit for the two primes.  Since

\[
|R|\le M^2
\]

and \(p_0p_1=M^{2-o(1)}\), this again gives only \(M^{o(1)}\) physical
possibilities.

The further subcase \(L(S)\equiv0\pmod{p_i}\) is exceptional for at most one
integer \(S\) per fixed polynomial and one first-range prime divisor of the
nonzero integer \(L(S)\).  It can be included in the same \(M^{o(1)}\)
exception budget or deleted as a bounded prime menu.

Therefore

\[
\boxed{
\#\{V:
p_0(V)=p_0,\ p_1(V)=p_1,\ D_{01}(V)=d_1\}
=
M^{o(1)}
}
\tag{12}
\]

for a fixed generic outer pair.

## 5. The genericity exceptions are negligible on the rich-fan scale

The exact equality

\[
s_0=s_1
\]

is a fixed-sum ruling.  Globally, outer pair-pairs with equal sum have at most

\[
E_+(A)\le n^3
\]

choices, and adjoining a third outer pair gives at most \(n^5\) ordered
triples, negligible against A04/A01's \(n^{6-o(1)}\) rich-triple reservoir.

For a fixed unequal outer pair, a first-range prime satisfying

\[
p\mid a(s_0-s_1)
\]

belongs to a bounded divisor menu because \(|s_0-s_1|=O(M)\).  A01's
rich-star prime theorem gives at most \(n^{1+o(1)}\) neighbors on any fixed
first prime.  Such exceptional prime colors are therefore negligible inside
an \(n^{2-o(1)}\) common-neighbor fan.

Thus (12) applies to almost all of the generic rich-fan mass.

## 6. Consequence: maximal \((p_0,p_1,D_{01})\) support

A generic rich outer pair inside a rich triple fan has

\[
n^{2-o(1)}
\]

common inner neighbors after the standard deletions.

Since (12) has subpower fibre,

\[
\boxed{
\#\{(p_0(V),p_1(V),D_{01}(V)):V\}
=
n^{2-o(1)}.
}
\tag{13}
\]

This is a lower-dimensional near-bijection than A01's existing:

* triple-prime code \((p_0,p_1,p_2)\);
* two-resultant code \((D_{01},D_{02})\);
* combined triple-prime / two-resultant transfer.

It uses only **two genuine primes and one achieved resultant difference**.

## 7. Why this is useful

The live signed obstruction is cross-prime.  A code involving only two first
primes is easier to feed into pairwise large-sieve or sparse-moduli estimates
than the triple-prime code, while the exact resultant coordinate keeps the
physical provenance that one-prime row models lose.

The next target is therefore:

> exploit the near-injective \((p_0,p_1,D_{01})\) fan code in a signed
> two-prime estimate, or prove that any failure forces concentration of
> \(D_{01}\) on one of the already-paid resultant curves.
