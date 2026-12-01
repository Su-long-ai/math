# A09 — Elekes–Rónyai removal of the zero mixed-resultant branch

Status: **PROVED external-theorem adaptation**.

This note closes the only concentration branch left by
A09 checkpoint 2.  Combined with the finite-field nonzero-fibre theorem,
the A04 root-pair rectangle reservoir must expand to
\(n^{8/5-o(1)}\) distinct nonzero exact mixed resultants.

## 1. External input: equal-value energy in the Elekes–Rónyai proof

Raz--Sharir--Solymosi,
*Polynomials vanishing on grids: The Elekes--Rónyai problem revisited*,
count the quadruples
\[
Q_f(A,B)
=
\{(a,b,a',b')\in(A\times B)^2:
f(a,b)=f(a',b')\}.
\]
Their incidence argument gives, for a constant-degree real bivariate
polynomial \(f\),
\[
|Q_f(A,B)|
\ll_d
|A|^{4/3}|B|^{4/3}+|A|^2+|B|^2,
\tag{1}
\]
unless \(f\) has one of the Elekes--Rónyai special forms
\[
f(u,v)=h(\varphi(u)+\psi(v))
\tag{2}
\]
or
\[
f(u,v)=h(\varphi(u)\psi(v)).
\tag{3}
\]
In the balanced case \(|A|=|B|=n\),
\[
|Q_f(A,B)|\ll_d n^{8/3}.
\tag{4}
\]

The paper phrases its main theorem as a range/grid statement, but the proof
of the non-special case is precisely the equal-value quadruple incidence
bound above: the curves are
\[
\gamma_{a,a'}=\{(x,y):f(a,x)=f(a',y)\},
\]
and the only obstruction to bounded multiplicity is the popular-component
case, which is then proved to force (2) or (3).

Source:
https://arxiv.org/abs/1401.7419

## 2. Fix an outer pair-pair

For an outer pair \(U=(x,w)\), write
\[
s=x+w,\qquad p=xw
\]
and
\[
g_U(T)=T^2-sT+p.
\]
For an inner pair \(V=(y,z)\),
\[
R(U,V)=(x-y)(x-z)(w-y)(w-z)
      =g_U(y)g_U(z).
\]

Fix two outer pair vertices
\[
U_0=(x_0,w_0),\qquad U_1=(x_1,w_1)
\]
and define
\[
F_{U_0,U_1}(y,z)
=
R(U_0,(y,z))-R(U_1,(y,z)).
\tag{5}
\]
Then the zero mixed rectangle condition is exactly
\[
\Delta_\square R=0
\iff
F_{U_0,U_1}(y_0,z_0)
=
F_{U_0,U_1}(y_1,z_1).
\tag{6}
\]

Put
\[
a=s_0-s_1,\qquad b=p_0-p_1,
\]
\[
c=-p_0s_0+p_1s_1,\qquad
d=-2b+s_0^2-s_1^2.
\]
With \(r=y+z\), \(v=yz\),
\[
F_{U_0,U_1}(y,z)
=
p_0^2-p_1^2
+b r^2+c r+d v-a r v.
\tag{7}
\]
Equivalently,
\[
\begin{aligned}
F_{U_0,U_1}(y,z)
={}&p_0^2-p_1^2
+b(y^2+2yz+z^2)+c(y+z)+d yz\\
&-a(y^2z+yz^2).
\end{aligned}
\tag{8}
\]

## 3. If \(s_0\ne s_1\), the polynomial is never Elekes–Rónyai special

Assume
\[
a=s_0-s_1\ne0.
\]
Then (8) has total degree \(3\), and
\[
\deg_y F=\deg_z F=2,
\tag{9}
\]
because the cubic part is
\[
-a\,yz(y+z).
\]

Suppose first that
\[
F=h(\varphi(y)+\psi(z)).
\]
Both \(\varphi,\psi\) must be nonconstant.  From (9),
\[
\deg h\deg\varphi=2,
\qquad
\deg h\deg\psi=2.
\]
Hence either:

- \(\deg h=1\), \(\deg\varphi=\deg\psi=2\), in which case there are no
  mixed monomials at all; or
- \(\deg h=2\), \(\deg\varphi=\deg\psi=1\), in which case the total degree
  is \(2\).

Both contradict (8).

Now suppose
\[
F=h(\varphi(y)\psi(z)).
\]
Again
\[
\deg h\deg\varphi
=
\deg h\deg\psi
=2.
\]
If \(\deg h=1\), both inner degrees are \(2\), so the total degree is \(4\).
If \(\deg h=2\), both inner degrees are \(1\), and the leading term of
\(h(\varphi\psi)\) again has total degree \(4\).
Both contradict the nonzero cubic term in (8).

Therefore every outer pair-pair with
\[
s_0\ne s_1
\]
produces a uniformly non-special degree-three polynomial.

## 4. Zero mixed-resultant rectangles with unequal outer sums

Apply (4) to (5), with both inner coordinate sets equal to the physical set
\(A\).  For each fixed ordered outer pair-pair with \(s_0\ne s_1\),
\[
\#\{(y_0,z_0,y_1,z_1)\in A^4:
\Delta_\square R=0\}
\ll n^{8/3}.
\tag{10}
\]

There are at most \(n^4\) ordered outer pair-pairs.  Summing (10),
\[
N_0(s_0\ne s_1)
\ll
n^{4+8/3}
=
n^{20/3}.
\tag{11}
\]

No graph-edge, scalar-level, distinct-root, or marking condition was used in
this upper; imposing the genuine A04 conditions only decreases the count.

## 5. Exact equal outer sums

If
\[
s_0=s_1,
\]
the number of ordered outer pair-pairs is
\[
\sum_s r_{A+A}(s)^2
=
E_+(A)
\le n^3,
\tag{12}
\]
since three roots determine the fourth.

For each such outer pair-pair, allow all \(n^4\) ordered inner pair-pairs.
Thus
\[
N_0(s_0=s_1)\le n^7.
\tag{13}
\]

Combining (11) and (13),
\[
\boxed{
N_0
=
\#\{\text{all physical pair rectangles with }\Delta_\square R=0\}
\ll n^7.
}
\tag{14}
\]

The \(n^7\) term is enough; no structural assumption on \(A\) is required.

## 6. Close the checkpoint-2 dichotomy

A04 supplies
\[
n^{8-o(1)}
\]
genuine eight-root-distinct root-pair rectangles in the high branch.
By (14), only \(O(n^7)\) have
\[
\Delta_\square R=0.
\]
Hence
\[
n^{8-o(1)}
\]
genuine rectangles have nonzero mixed resultant difference.

Checkpoint 2 proves that every fixed nonzero exact value
\(\lambda\) carries at most
\[
n^{32/5+o(1)}
\]
such rectangles. Therefore the number of distinct achieved nonzero exact
mixed resultant differences is
\[
\frac{n^{8-o(1)}}{n^{32/5+o(1)}}
=
\boxed{n^{8/5-o(1)}}.
\tag{15}
\]

So the previous alternative is eliminated:

\[
\boxed{
\text{the A04 high root-pair rectangle branch necessarily has }
|\Delta_\square R(\mathcal C)|\ge n^{8/5-o(1)}
\text{ on nonzero values.}
}
\]

This is a genuine root-level expansion theorem, not a label-only graph
consequence.

## 7. What remains after this external attachment

The mixed-resultant rectangle kernel is no longer allowed to concentrate
either:
- at zero; or
- on a sub-\(n^{8/5-o(1)}\) menu of nonzero exact values.

The next useful question is therefore not another zero-locus classification.
It is to feed this forced exact-value expansion into one of the surviving
global interfaces:

1. A03's four-row additive resultant normal form;
2. A02's quartic two-cell difference surface;
3. the dyadic-energy large-sieve mechanism from A09 checkpoint 1, if a
   signed phase can be attached to the achieved mixed-resultant label.

The first two require no new modulus transfer and are the preferred next
integration targets.
