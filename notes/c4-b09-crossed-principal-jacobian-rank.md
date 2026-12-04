# C4 / B09 crossed-principal Jacobian — the two actual principal equations cut independently

**Branch:** \`research/c4-crossed-principal-jacobian-20261204\`  
**Base:** main \`8e124039f34c5d2681c9b504c5bd59b1f1700ba1\`  
**Status:** PROVED an exact clean simultaneous-principal rank witness, including the actual native-level strengthening from codimension 4 to codimension 6. The unrestricted scalar eighth remains OPEN; the remaining exceptional branch is the principal-Jacobian rank-drop carrier.

Main already proves that the two bare horizontal \(\mu\)-products have a genuinely two-dimensional image on the hollow \(C_4\) incidence variety. This note checks the stronger and directly relevant statement: the two **actual B09 principal equations** themselves are independent on a clean simultaneous-principal point.

The answer is yes.

At one native good prime \(p=79\) for
\[
P(X)=X^3-X,
\]
there is a twelve-root clean residue configuration satisfying

- the three common-transition incidence equations;
- both root-disjoint B09 principal equations;
- all four side lambda differences nonzero;
- all displayed B09 denominators nonzero;

and the Jacobian ranks are
\[
\boxed{\operatorname{rank}D(F_1,F_2,F_3)=3,}
\]
\[
\boxed{\operatorname{rank}D(F_1,F_2,F_3,\Pi_1,\Pi_2)=5.}
\]

Thus the two principal equations contribute two genuinely new local constraints. A dimension-two joint-principal escape cannot be generic. Any failure of the expected codimension is forced onto the explicit bounded-degree rank-drop locus of this five-equation Jacobian.

---

## 1. Principal residual on one root-disjoint transition pair

For a chord
\[
c=(x,y),
\]
write
\[
j(c)=x-y,\qquad
Q_\kappa(c)=x^2+xy+y^2+\kappa,
\]
and
\[
\lambda(c)=\frac{Q_\kappa(c)}{j(c)}.
\]

Use the literal symmetric B09 kernel
\[
\mu((x,y),(z,w))
=
\frac{
(z-x)Q_\kappa(w,y)-(w-y)Q_\kappa(z,x)
}{
(z-x)Q_\kappa(z,x)
}.
\]

For a ladder pair
\[
(a,b),\qquad (a',b'),
\]
the principal identity is
\[
\frac{
(\lambda_b-\lambda_a)(\lambda_{b'}-\lambda_{a'})
}{
(\lambda_{a'}-\lambda_a)(\lambda_{b'}-\lambda_b)
}
=
\frac{
\mu(a,b)\mu(a',b')
}{
\mu(a,a')\mu(b,b')
}.
\]

On the clean chart define the cross-multiplied residual
\[
\boxed{
\begin{aligned}
\Pi(a,b,a',b')
={}&
(\lambda_b-\lambda_a)(\lambda_{b'}-\lambda_{a'})
\mu(a,a')\mu(b,b')
\\
&-
(\lambda_{a'}-\lambda_a)(\lambda_{b'}-\lambda_b)
\mu(a,b)\mu(a',b').
\end{aligned}
}
\tag{1}
\]

Then
\[
\Pi=0
\]
is exactly B09 principality.

---

## 2. Hollow C4 variables and incidence equations

Use matching-0 source roots
\[
a_0,a_1,a_2,a_3
\]
and target chords
\[
e_{02},e_{13},e_{03},e_{12}.
\]

Put
\[
c_{02}=(a_0,a_2),\quad
c_{13}=(a_1,a_3),\quad
c_{03}=(a_0,a_3),\quad
c_{12}=(a_1,a_2).
\]

For any chord \(c=(x,y)\), use
\[
V(c)=P(x)-P(y).
\]
Changing every orientation sign simultaneously would not change the equal-increment equations below.

Define
\[
T_{ij}=V(e_{ij})-V(c_{ij}),
\]
and
\[
F_1=T_{13}-T_{02},\qquad
F_2=T_{03}-T_{02},\qquad
F_3=T_{12}-T_{02}.
\tag{2}
\]

The two root-disjoint principal residuals are
\[
\boxed{
\Pi_1=\Pi(c_{02},e_{02},c_{13},e_{13}),
}
\tag{3}
\]
\[
\boxed{
\Pi_2=\Pi(c_{03},e_{03},c_{12},e_{12}).
}
\tag{4}
\]

---

## 3. Exact clean witness modulo 79

Take
\[
\kappa=-1,\qquad p=79,
\]
and source roots
\[
\boxed{
(a_0,a_1,a_2,a_3)=(17,72,8,32).
}
\tag{5}
\]

Take target chords
\[
\boxed{
e_{02}=(1,61),\qquad
e_{13}=(29,59),
}
\tag{6}
\]
\[
\boxed{
e_{03}=(3,11),\qquad
e_{12}=(53,51).
}
\tag{7}
\]

All twelve displayed residues are distinct.

The source/target chord scores are
\[
\begin{array}{c|cc}
ij & V(c_{ij}) & V(e_{ij})\\
\hline
02&47&47\\
13&29&29\\
03&47&47\\
12&29&29
\end{array}
\pmod{79}.
\tag{8}
\]

Thus
\[
T_{02}=T_{13}=T_{03}=T_{12}=0
\]
and hence
\[
F_1=F_2=F_3=0.
\]

This is exactly the native modular situation \(p\mid t_0\).

---

## 4. Both B09 pairings are principal and clean

The one-chord lambda values are
\[
\begin{array}{c|cc}
ij & \lambda(c_{ij}) & \lambda(e_{ij})\\
\hline
02&63&66\\
13&37&57\\
03&29&39\\
12&70&27
\end{array}
\pmod{79}.
\tag{9}
\]

For the pairing \(02|13\), the four relevant lambda differences are all nonzero. The same is true for \(03|12\).

The vertical symmetric factors are
\[
\mu(c_{02},e_{02})=59,\quad
\mu(c_{13},e_{13})=73,
\]
\[
\mu(c_{03},e_{03})=65,\quad
\mu(c_{12},e_{12})=20.
\tag{10}
\]

The horizontal factors are
\[
\mu(c_{02},c_{13})=1,\qquad
\mu(e_{02},e_{13})=73,
\]
\[
\mu(c_{03},c_{12})=78,\qquad
\mu(e_{03},e_{12})=65.
\tag{11}
\]

All displayed factors are nonzero.

Direct substitution gives
\[
\boxed{
\operatorname{CR}_{\lambda,1}
=
\operatorname{CR}_{\mu,1}
=
59,
}
\tag{12}
\]
\[
\boxed{
\operatorname{CR}_{\lambda,2}
=
\operatorname{CR}_{\mu,2}
=
59
}
\tag{13}
\]
modulo \(79\).

Hence
\[
\boxed{\Pi_1=\Pi_2=0.}
\tag{14}
\]

Note that the horizontal source value \(1\) in (11) is harmless: the **mu cross-ratio** is \(59\ne1\), so this is not the already-paid unit-cross-ratio terminal.

---

## 5. Jacobian ranks

Use the twelve variables
\[
(a_0,a_1,a_2,a_3,
x_{02},y_{02},
x_{13},y_{13},
x_{03},y_{03},
x_{12},y_{12}).
\tag{15}
\]

At the witness above,
\[
\boxed{
\operatorname{rank}_{\mathbf F_{79}}
D(F_1,F_2,F_3)=3.
}
\tag{16}
\]

After adjoining the two actual principal residuals,
\[
\boxed{
\operatorname{rank}_{\mathbf F_{79}}
D(F_1,F_2,F_3,\Pi_1,\Pi_2)=5.
}
\tag{17}
\]

A convenient incidence \(3\times3\) minor is nonzero with determinant
\[
39\pmod{79},
\]
and a convenient full \(5\times5\) minor is nonzero with determinant
\[
\boxed{77\pmod{79}.}
\tag{18}
\]

Thus neither principal differential lies in the span of the incidence differentials, and the two principal differentials remain independent modulo that span.

---

## 6. Consequence for the generic crossed-principal geometry

The bare hollow incidence variety has local codimension three.

At the clean simultaneous-principal witness, imposing
\[
\Pi_1=\Pi_2=0
\]
raises the local codimension to five.

Therefore the two principal equations do exactly what the current dimension count requires:
\[
\boxed{
\text{generic rank-two horizontal freedom}
\quad\xrightarrow{\Pi_1,\Pi_2}\quad
\text{two independent cuts}.
}
\tag{19}
\]

In particular there is no universal algebraic identity forcing the two crossed principal equations to be dependent on the clean hollow carrier.

The only surviving dimension-drop mechanism is the vanishing of the relevant \(5\times5\) principal-Jacobian minors after saturation by the standard denominator / lambda-collision factors.

That is an explicit bounded-degree algebraic carrier.

---

## 7. Characteristic-zero interpretation

All equations are rational functions with integer coefficients in the roots and \(\kappa\), and every denominator used above is a unit modulo \(79\).

After clearing only those unit denominators, the nonzero \(5\times5\) minor (18) gives a smooth codimension-five solution modulo \(79\).

By the multivariate Hensel / implicit-function criterion, after fixing a complementary set of seven coordinates, the solution lifts to a \(79\)-adic characteristic-zero solution of the same five equations.

Thus the rank-five phenomenon is not a purely inseparable or finite-characteristic accident.

This is an algebraic statement; it does not claim that the lifted \(79\)-adic point is itself one of the original integer physical C4 states.

---

## 8. What this closes and what remains

**Closed:**

- the bare horizontal-\(\mu\) rank-two image is not merely expected to be cut by two principal equations;
- the two **literal** B09 principal residuals are demonstrably independent at a clean simultaneous-principal point;
- generic joint-principal dimension-two escape is therefore not an algebraic necessity.

**Still open:**

- classify/pay the rank-drop locus where all appropriate principal-Jacobian \(5\times5\) minors vanish;
- transfer that bounded-degree exceptional carrier to the actual root-private / exact-score / original-weighted physical population;
- retain nonprincipal B09 mass before positive collapse on the complementary branch.

The next exact target is now:
\[
\boxed{
\text{factor or eliminate the saturated principal-Jacobian rank-drop locus.}
}
\tag{20}
\]

No new projector, second character, or characteristic-zero exactification of a one-prime equality is used.

**Main scalar eighth remains OPEN.**


---

## 9. Native-level strengthening: rank \(4\to6\)

The ambient calculation above lets the common transition residue \(t_0\bmod p\) vary. On the actual bank-first native carrier one has
\[
p\mid t_0,
\]
so modulo the measuring prime every transition is individually same-score:
\[
\boxed{
T_{02}=T_{13}=T_{03}=T_{12}=0.
}
\tag{21}
\]

Thus the correct native incidence system is
\[
\boxed{
G_0=T_{02},\quad
G_1=T_{13}-T_{02},\quad
G_2=T_{03}-T_{02},\quad
G_3=T_{12}-T_{02}.
}
\tag{22}
\]

At the same twelve-root witness (5)--(7),
\[
\boxed{
\operatorname{rank}_{\mathbf F_{79}}
D(G_0,G_1,G_2,G_3)=4,
}
\tag{23}
\]
while
\[
\boxed{
\operatorname{rank}_{\mathbf F_{79}}
D(G_0,G_1,G_2,G_3,\Pi_1,\Pi_2)=6.
}
\tag{24}
\]

A convenient native-incidence \(4\times4\) pivot minor uses columns
\[
(0,1,2,4)
\]
and has determinant
\[
\boxed{6\pmod{79}.}
\tag{25}
\]

A convenient full \(6\times6\) pivot minor uses columns
\[
(0,1,2,3,4,5)
\]
and has determinant
\[
\boxed{43\pmod{79}.}
\tag{26}
\]

Therefore the two literal principal equations remain independent **after the true native constraint \(t_0\equiv0\pmod p\) is imposed**.

This is the version relevant to the bank-first \(p\mid t_0\) C4 carrier. The earlier \(3\to5\) statement should be read as the corresponding free-\(t_0\) ambient calculation.

The exceptional locus to classify is therefore the saturated rank-drop carrier for the six-equation native system
\[
(G_0,G_1,G_2,G_3,\Pi_1,\Pi_2),
\]
not merely the ambient five-equation system.

The regression has been strengthened accordingly.
