# C02 checkpoint — the Jacobian-exception curve family has bounded full-curve multiplicity

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED coefficient-map quasi-finiteness for the explicit \(\Delta_2\) family. Scalar eighth remains OPEN.

Write the live two-edge Jacobian exception as
\[
H(B_1,L_1,B_2,L_2)=0
\]
from
\`c02-explicit-two-edge-jacobian-factorization.md\`.

For a fixed first shape
\[
s=(B,L),
\]
let
\[
H_s(B_2,L_2):=H(B,L,B_2,L_2).
\]

The previous checkpoint proved
\[
H_s\not\equiv0
\]
for every live \(B\ne0\).

This checkpoint proves more:

\[
\boxed{
\text{one complete specialized polynomial }[H_s]
\text{ in projective coefficient space comes from only }O(1)
\text{ live first shapes }s.
}
\]

So the exceptional incidence family has no power-sized duplicate full
curves.

---

## 1. Three normalized coefficient invariants

The coefficient
\[
[B_2^4L_2^4]H_s=105B^8
\]
is nonzero on the live chart \(B\ne0\).

Normalize all coefficients by this one.

Define the first invariant, up to an irrelevant nonzero constant, by
\[
\boxed{
U(B,L)
=
\frac{14BL+5B+16L}{B^2}.
}
\tag{1}
\]

It comes from the normalized coefficient of
\[
B_2^5L_2^3.
\]

Use two further normalized coefficients:
\[
\boxed{
V(B,L)
=
\frac{
21B^4-924B^3L-352B^3
+1365B^2L^2-285B^2L+175B^2
+2940BL^2+1029BL+1680L^2
}{
B^4
},
}
\tag{2}
\]
from \(B_2^5L_2^2\), and
\[
\boxed{
W(B,L)
=
-\frac{
2B^3L+7B^3
-383B^2L^2-215B^2L-49B^2
-826BL^2-289BL-472L^2
}{
B^4
},
}
\tag{3}
\]
from \(B_2^6\).

If two specialized polynomials \(H_s,H_{s'}\) are proportional, then their
normalized coefficient vectors agree, hence
\[
U(s)=U(s'),\qquad
V(s)=V(s'),\qquad
W(s)=W(s').
\tag{4}
\]

---

## 2. Two explicit Jacobian minors have no common curve

Compute
\[
J_{UV}
=
\det
\begin{pmatrix}
\partial_B U&\partial_L U\\
\partial_B V&\partial_L V
\end{pmatrix}.
\]

After removing the nonzero live denominator \(B^6\),
\[
\boxed{
J_{UV}^{\rm num}
=
-7\Bigl(
44B^3+408B^2L-99B^2
+360BL^2+84BL-65B+48L
\Bigr).
}
\tag{5}
\]

Likewise
\[
J_{UW}
=
\det
\begin{pmatrix}
\partial_B U&\partial_L U\\
\partial_B W&\partial_L W
\end{pmatrix},
\]
and after removing \(B^6\),
\[
\boxed{
J_{UW}^{\rm num}
=
-\Bigl(
88B^3+788B^2L-185B^2
+692BL^2+168BL-123B+96L
\Bigr).
}
\tag{6}
\]

A direct Euclidean calculation in
\[
\mathbf Q[B,L]
\]
gives
\[
\boxed{
\gcd\bigl(J_{UV}^{\rm num},J_{UW}^{\rm num}\bigr)=1.
}
\tag{7}
\]

Therefore their common zero set is zero-dimensional.

---

## 3. The coefficient map has no positive-dimensional fibre

Consider
\[
\Phi:(B,L)\longmapsto(U,V,W).
\]

Suppose one fibre of \(\Phi\) contained an irreducible curve \(C\).

Along the smooth generic point of \(C\), the differential of \(\Phi\) would
have rank at most one.

Hence every \(2\times2\) Jacobian minor would vanish on \(C\), in particular
both (5) and (6).

Then the defining polynomial of \(C\) would divide both
\[
J_{UV}^{\rm num},\qquad J_{UW}^{\rm num},
\]
contradicting (7).

Thus
\[
\boxed{
\Phi\text{ has no positive-dimensional fibre on }B\ne0.
}
\tag{8}
\]

Since \(\Phi\) is a fixed bounded-degree rational map, every zero-dimensional
fibre has uniformly bounded cardinality:
\[
\boxed{
\#\Phi^{-1}(u,v,w)=O(1).
}
\tag{9}
\]

---

## 4. Bounded duplicate specialized curves

If
\[
H_s
\]
and
\[
H_{s'}
\]
define the same full algebraic curve with the same multiplicities, their
polynomials are proportional.

By normalization at \(B_2^4L_2^4\), proportionality gives equality of all
normalized coefficients, in particular (4).

Then (9) gives
\[
\boxed{
\#\{s':[H_{s'}]=[H_s]\}=O(1).
}
\tag{10}
\]

So the physical exceptional-curve family cannot have a power-sized
multiplicity coming from repeated identical \(H\)-curves.

Restoring the C01 fixed-shape physical multiplicity only contributes
\(M^{o(1)}\).

---

## 5. Symmetric statement

The exact determinant factor satisfies the symmetric nonvertical
coefficient
\[
[B_1^4L_1^4]H=105B_2^8.
\]

Repeating the coefficient-map argument with the two edge-shape pairs
interchanged gives the same bounded duplicate multiplicity for the reverse
curve family
\[
H(\cdot,\cdot,B_2,L_2)=0.
\]

Thus neither incidence direction has a repeated-full-curve obstruction.

---

## 6. What remains for Pach--Sharir

For two **distinct irreducible specialized curves**, Bézout already gives
\(O(1)\) intersection.

The remaining issue is narrower:

> two different specialized polynomials \(H_s,H_{s'}\) may be reducible and
> share one proper irreducible component without being proportional.

That common-component branch is now the only obstruction to treating the
\(\Delta_2=0\) shape relation as a standard bounded-multiplicity
point--curve family.

Equivalently, the next algebraic target is to classify the parameter pairs
\[
(s,s')
\]
for which
\[
\gcd(H_s,H_{s'})\ne1.
\]

No full-curve replication, vertical plane, horizontal plane, or local
Jacobian degeneracy remains.

No global STATUS.md or HANDOFF.md edit is made.
