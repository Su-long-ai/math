# A04: classify and eliminate the outer-triple degeneracy

Status: **PROVED.**

The second-eliminant checkpoint left one possible bad branch:
[
mathcal Q_{012}(Y,Z)
=
mathcal K_{012}(D_{01}(Y,Z),D_{02}(Y,Z))
equiv0.
]
This note classifies that branch completely.

For three distinct unordered outer pairs, degeneracy forces all three
ordinary pair sums to be equal.  There are only (O(n^4)) such outer
triples, compared with the (n^{6-o(1)}) rich triples forced by the marked
pair graph.  Hence the degenerate branch is globally negligible by two full
powers.

## 1. Symmetric coordinates for the inner pair

For
[
U_i=(x_i,w_i),
]
write
[
s_i=x_i+w_i,qquad p_i=x_iw_i.
]
For the inner pair ((y,z)), put
[
S=y+z,qquad V=yz.
]

The pair resultant is
[
R(U_i,(y,z))
=
p_i^2+V^2+p_i(S^2-2V)-p_is_iS+s_i^2V-s_iVS.
]
Therefore
[
D_{0i}:=R(U_0,(y,z))-R(U_i,(y,z))
]
is
[
oxed{
egin{aligned}
D_{0i}(S,V)
={}&(p_0-p_i)S^2-(s_0-s_i)SV\
&+igl(s_0^2-s_i^2-2(p_0-p_i)igr)V\
&-(p_0s_0-p_is_i)S+(p_0^2-p_i^2).
end{aligned}}
	ag{1}
]
In particular each (D_{0i}) is affine-linear in (V).

## 2. The Jacobian has two decisive coefficients

Let
[
J_{012}(S,V)
=
det
egin{pmatrix}
partial_S D_{01}&partial_VD_{01}\
partial_SD_{02}&partial_VD_{02}
end{pmatrix}.
	ag{2}
]
Define the pair-coefficient determinant
[
Delta_{012}
=
det
egin{pmatrix}
1&s_0&p_0\
1&s_1&p_1\
1&s_2&p_2
end{pmatrix}.
	ag{3}
]

Exact expansion of (2) gives
[
[S^2]J_{012}=2Delta_{012},
	ag{4}
]
and
[
[V]J_{012}
=
2Delta_{012}
+
(s_0-s_1)(s_0-s_2)(s_1-s_2).
	ag{5}
]

These two coefficients already classify the zero Jacobian.

If
[
J_{012}equiv0,
]
then (4) gives
[
Delta_{012}=0,
]
and (5) gives
[
(s_0-s_1)(s_0-s_2)(s_1-s_2)=0.
	ag{6}
]

So at least two of the three ordinary pair sums are equal.

## 3. For distinct pair vertices, two equal sums force all three equal

Suppose for example
[
s_0=s_1
e s_2.
]
Because (U_0,U_1) are distinct unordered pairs, the same sum cannot have
the same product:
[
p_0
e p_1.
]
But then
[
Delta_{012}
=
(p_0-p_1)(s_2-s_0)

e0,
]
contradicting (4).

The cases (s_0=s_2
e s_1) and (s_1=s_2
e s_0) are identical.

Hence
[
oxed{
J_{012}equiv0
quadLongrightarrowquad
s_0=s_1=s_2
}
	ag{7}
]
for three distinct unordered outer-pair vertices.

Conversely, when all three sums are equal, (1) shows that both row
differences are functions of the same one-dimensional inner expression, so
the Jacobian indeed vanishes.

## 4. The second-eliminant degeneracy implies zero Jacobian

The polynomial
[
mathcal K_{012}(D_1,D_2)
]
from the second-eliminant theorem is nonzero.

If
[
mathcal Q_{012}(Y,Z)
=
mathcal K_{012}(D_{01}(Y,Z),D_{02}(Y,Z))
equiv0,
]
then the two polynomials (D_{01},D_{02}) are algebraically dependent over
(mathbb Q).  In characteristic zero, algebraic dependence of two
polynomials in two variables forces their Jacobian to vanish identically.

Changing from ((y,z)) to the symmetric coordinates ((S,V)) does not
alter that conclusion on the polynomial ring.  Therefore (7) applies:
[
oxed{
mathcal Q_{012}equiv0
quadLongrightarrowquad
x_0+w_0=x_1+w_1=x_2+w_2.
}
	ag{8}
]

Thus the abstract algebraic degeneracy from the previous checkpoint is
nothing more than a common ordinary pair-sum branch.

## 5. There are only (O(n^4)) degenerate outer triples

For an integer sum (s), let
[
r_+(s)
=
#{(x,w)in A^2:x+w=s}.
]
Then
[
r_+(s)le n,qquad
sum_s r_+(s)=n^2.
]
The number of ordered outer-pair triples with one common ordinary sum is
[
sum_s r_+(s)^3
le
(max_s r_+(s))^2sum_s r_+(s)
le n^4.
	ag{9}
]

By the rich-triple theorem, the marked root-pair graph has
[
n^{6-o(1)}
]
ordered outer triples with
[
n^{2-o(1)}
]
common marked inner neighbors.

Therefore only a power-negligible fraction of rich triples can be
second-eliminant degenerate.

## 6. Final root-free transfer on almost every rich triple

For
[
n^{6-o(1)}
]
rich ordered outer triples, after discarding the (O(n^4)) equal-sum
degeneracies and the (O(n)) zero values inside each remaining fan, we have
[
n^{2-o(1)}
]
common inner neighbors satisfying
[
oxed{
0
e
mathcal K_{012}
igl(D_{01}(V),D_{02}(V)igr),
qquad
p(V)mid
mathcal K_{012}
igl(D_{01}(V),D_{02}(V)igr).
}
	ag{10}
]

Here
[
p(V)asymp n^{2-o(1)},
]
and
[
deg_{D_1}mathcal K,deg_{D_2}mathcal Kle36,
]
with polynomial-height integer coefficients depending only on the six outer
roots.

Thus the broad defect graph has now produced a genuine root-free arithmetic
object:

> a power-scale family of rich three-row fans in which a large genuine
> first prime divides a nonzero bounded-degree polynomial of two achieved
> resultant differences.

No residual generic algebraic-degeneracy branch remains.

## 7. What remains

The new target is analytic/arithmetic rather than graph-existence:

[
pmidmathcal K(D_1,D_2),
quad
pasymp n^2,
quad
(D_1,D_2)	ext{ achieved by the same actual inner pair}.
]

The next step is to test A09's sparse-moduli machinery against this
polynomial-value modulus condition.  If a direct large sieve is still too
weak, the exact loss can now be measured on a fixed bounded-degree
polynomial rather than on an unspecified resultant denominator.
