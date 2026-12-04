# C4 / B09 crossed-principal rank-drop separates into one-pair target-critical carriers

**Branch:** \`research/c4-crossed-principal-jacobian-20261204\`  
**Status:** PROVED a structural rank-drop reduction on the actual native same-score carrier. Away from one-pair identically-principal components, every fixed-source rank-drop fibre has only \(O_P(p)=O_P(n)\) residue target pairs and therefore \(O_P(nM^{o(1)})\) physical C4 completions. The unrestricted scalar eighth remains OPEN.

This note follows the exact native \(4\to6\) Jacobian witness in
\`notes/c4-b09-crossed-principal-jacobian-rank.md\`.

The point is that the six-equation determinant should **not** be expanded as one large rational polynomial. The native C4 incidence equations and the two crossed principal residuals have a block structure which makes the rank-drop mechanism transparent.

The result is:

> if the two literal crossed B09 principal equations fail to contribute two independent differentials, then at least one of the two root-disjoint pairings is already target-critical on its own product of two native same-score chord curves.

For fixed source connectors, such a target-critical locus is at most one-dimensional unless that one principal residual vanishes identically on a two-dimensional target component. Hence it has \(O_P(p)\) residue points. The only power-dangerous exception is precisely the already-known one-pair dimension-two modular principal escape.

---

## 1. Native block decomposition

Fix the four matching-0 source roots
\[
S=(a_0,a_1,a_2,a_3)
\]
and source connector chords
\[
c_{02},c_{13},c_{03},c_{12}.
\]

Write the four target chords as
\[
Y_{02}=e_{02},\quad
Y_{13}=e_{13},\quad
Y_{03}=e_{03},\quad
Y_{12}=e_{12}.
\]

At the bank-first native prime
\[
p\mid t_0,
\]
each target chord has the same score residue as its source connector.

For
\[
V(x,y)=P_\kappa(x)-P_\kappa(y),
\]
put
\[
\boxed{
G_{ij}(S,Y_{ij})
=
V(Y_{ij})-V(c_{ij}(S)).
}
\tag{1}
\]

The native incidence surface is
\[
\boxed{
G_{02}=G_{13}=G_{03}=G_{12}=0.
}
\tag{2}
\]

Crucially, with \(S\) fixed, every \(G_{ij}\) depends on **only one** target chord block.

---

## 2. The two principal residuals use disjoint target blocks

Use the exact clean principal residual
\[
\Pi(a,b,a',b')
\]
from the preceding checkpoint.

Define
\[
\boxed{
\Pi_1
=
\Pi(c_{02},Y_{02},c_{13},Y_{13}),
}
\tag{3}
\]
\[
\boxed{
\Pi_2
=
\Pi(c_{03},Y_{03},c_{12},Y_{12}).
}
\tag{4}
\]

Thus, after the source quartet \(S\) is fixed,

- \(\Pi_1\) depends only on \((Y_{02},Y_{13})\);
- \(\Pi_2\) depends only on \((Y_{03},Y_{12})\).

There is no shared target variable between the two principal equations.

This is the key structural fact.

---

## 3. Clean tangent lines of the four same-score curves

For one target block
\[
Y=(x,y),
\]
the native score equation is
\[
G(Y)=P_\kappa(x)-P_\kappa(y)-s=0
\]
for one fixed nonzero score residue \(s\).

Its target gradient is
\[
d_YG
=
\bigl(P_\kappa'(x),-P_\kappa'(y)\bigr).
\tag{5}
\]

Away from the bounded derivative-critical set
\[
P_\kappa'(x)=P_\kappa'(y)=0,
\tag{6}
\]
the same-score curve is smooth and has a one-dimensional target tangent line
\[
\boxed{
L_Y:=\ker d_YG.
}
\tag{7}
\]

The derivative-critical points are a fixed bounded-degree lane and may be kept in the existing derivative/critical exceptional ledger.

For the four target chords write
\[
L_{02},L_{13},L_{03},L_{12}.
\]

With source variables frozen, the target tangent space of the native incidence surface is the direct sum
\[
\boxed{
\mathcal T_{\rm tar}
=
L_{02}\oplus L_{13}\oplus L_{03}\oplus L_{12}.
}
\tag{8}
\]

---

## 4. Linear-algebra separation of the two principal differentials

Restrict the two principal differentials to (8).

By target-block disjointness,
\[
d\Pi_2
\equiv0
\quad\text{on}\quad
L_{02}\oplus L_{13},
\tag{9}
\]
while
\[
d\Pi_1
\equiv0
\quad\text{on}\quad
L_{03}\oplus L_{12}.
\tag{10}
\]

Suppose
\[
d\Pi_1|_{L_{02}\oplus L_{13}}\ne0
\tag{11}
\]
and
\[
d\Pi_2|_{L_{03}\oplus L_{12}}\ne0.
\tag{12}
\]

Then the classes of \(d\Pi_1,d\Pi_2\) in the cotangent space modulo the four incidence differentials are automatically linearly independent.

Indeed, if
\[
\alpha\,d\Pi_1+\beta\,d\Pi_2
\]
vanishes on the native tangent space, restrict first to
\[
L_{02}\oplus L_{13}.
\]
Equation (9) gives
\[
\alpha\,d\Pi_1=0,
\]
so (11) forces
\[
\alpha=0.
\]

Restricting to
\[
L_{03}\oplus L_{12}
\]
then gives
\[
\beta=0
\]
by (10)--(12).

Therefore
\[
\boxed{
(11)+(12)
\Longrightarrow
\operatorname{rank}
D(G_{02},G_{13},G_{03},G_{12},\Pi_1,\Pi_2)
=6.
}
\tag{13}
\]

No large determinant expansion is needed.

---

## 5. Exact rank-drop dichotomy

The contrapositive of (13) is
\[
\boxed{
\operatorname{rank}<6
\Longrightarrow
\mathcal C_1\cup\mathcal C_2,
}
\tag{14}
\]
where
\[
\mathcal C_1:
\quad
d\Pi_1|_{L_{02}\oplus L_{13}}=0,
\tag{15}
\]
and
\[
\mathcal C_2:
\quad
d\Pi_2|_{L_{03}\oplus L_{12}}=0.
\tag{16}
\]

Thus every joint principal rank-drop point is already critical for **one individual root-disjoint pairing** with the source quartet frozen.

This is stronger than saying that some \(6\times6\) minor vanishes: it identifies which physical port carries the failure.

---

## 6. Algebraic form of one target-critical carrier

Fix the source connectors for pairing \(02|13\).

The two target same-score curves are
\[
\mathcal C_{02}:
G_{02}=0,
\qquad
\mathcal C_{13}:
G_{13}=0.
\]

Their product
\[
\mathcal S_1
=
\mathcal C_{02}\times\mathcal C_{13}
\]
has dimension two on the clean chart.

The principal equation
\[
\Pi_1=0
\]
is one bounded-degree rational equation on \(\mathcal S_1\). Saturate by

- all B09 denominators;
- the four lambda-difference collision factors already paid by the five-root supplier;
- the derivative-critical factors (6).

Then the target-critical locus is exactly
\[
\boxed{
\Pi_1=0,
\qquad
d\Pi_1|_{T\mathcal S_1}=0.
}
\tag{17}
\]

Equivalently it is cut by
\[
G_{02},\quad G_{13},\quad \Pi_1
\]
together with the \(3\times3\) Jacobian minors in the four target-root variables.

The same construction gives \(\mathcal C_2\) for pairing \(03|12\).

All degrees are absolute \(O_P(1)\).

---

## 7. Fixed-source dimension bound

Take one irreducible two-dimensional component
\[
Z\subset\mathcal S_1
\]
of the clean target product.

There are two cases.

### A. \(\Pi_1\) is not identically zero on \(Z\)

Then
\[
Z\cap\{\Pi_1=0\}
\]
has dimension at most one.

The additional target-critical conditions in (17) only decrease dimension.

Hence
\[
\boxed{
\dim(\mathcal C_1\cap Z)\le1.
}
\tag{18}
\]

Because all degrees are bounded independently of \(p\), the elementary finite-field degree bound gives
\[
\boxed{
\#(\mathcal C_1\cap Z)(\mathbf F_p)
\ll_P p.
}
\tag{19}
\]

At the root scale
\[
p\asymp n,
\]
this is
\[
O_P(n).
\]

Global root injectivity turns each residue target chord pair into at most one retained physical target pair. Exact lift / canonical C4 completion contributes only \(M^{o(1)}\).

Therefore
\[
\boxed{
\text{fixed clean source pair + non-identical target-critical lane}
\Longrightarrow
O_P(nM^{o(1)})
\text{ physical C4 completions.}
}
\tag{20}
\]

This is exactly the desired one-power codegree scale.

### B. \(\Pi_1\) vanishes identically on a two-dimensional component

Then an entire two-dimensional product component is B09 principal:
\[
\boxed{
\Pi_1|_Z\equiv0.
}
\tag{21}
\]

This is not a new Jacobian phenomenon. It is precisely a **one-pair dimension-two modular principal escape**.

It must be routed to the already-existing corrected B09 rank-one correspondence analysis.

The same dichotomy holds for pairing \(03|12\).

---

## 8. Joint rank-drop is therefore not a new two-pair geometry

Combine (14), (20), and (21).

For a fixed source quartet, every clean joint-principal rank-drop state is in one of:

1. pairing \(02|13\) has only
   \[
   O_P(nM^{o(1)})
   \]
   target-critical completions;
2. pairing \(03|12\) has only
   \[
   O_P(nM^{o(1)})
   \]
   target-critical completions;
3. one of the pairings lies on an already-known two-dimensional modular rank-one principal component.

Thus
\[
\boxed{
\text{new joint-Jacobian rank-drop}
\Longrightarrow
\text{one-pair target-critical }O(n)\text{ fibre}
\quad\text{or}\quad
\text{one-pair identically-principal component}.
}
\tag{22}
\]

There is no additional mysterious *joint-Jacobian* rank-drop carrier to factor. This statement is only about the critical locus. It does **not** count the generic rank-six double-principal locus, which may still have a two-dimensional source projection.

---

## 9. Interaction with the q-projective exceptional analysis

The remaining dangerous alternative in (22) is exactly where the transverse-q branch is designed to act.

On a superlinear one-pair modular rank-one family, the direct q supplier gives dense pairs with
\[
q\mid\Delta
\]
and the true q-projective B09-\(\Lambda\) action.

The companion q-projective note further splits that old escape into

- projectively varying q phase;
- projectively constant ordinary-label direction;
- signed-gap collision.

Therefore the newest C4 Jacobian reduction and the q branch now meet at the **same** residual: the one-pair dimension-two B09 correspondence.

No new A02 denominator or second character is needed.

---

## 10. Consequence for the short C4 P0

On the actual native root-injective C4 carrier:

- generic simultaneous principality is codimension two beyond native incidence;
- joint rank-drop with no one-pair dimension-two escape has fixed-source \(O(nM^{o(1)})\) completion count;
- the only power-dangerous principal branch is the already-typed one-pair modular rank-one correspondence.

Hence the short-branch **Jacobian** problem can now be organized as
\[
\boxed{
\text{generic rank-six double-principal locus}
\;\sqcup\;
\text{one-pair target-critical }O(n)
\;\sqcup\;
\text{one-pair identically-principal component}.
}
\tag{23}
\]

The first term is still genuinely live for counting. In particular, the known source-\(\mu\)-dominance fixture shows that the generic double-principal tangent may project with full rank two to the source-\(\mu\) plane. Therefore this note does **not** close the generic principal population. Its value is narrower: it removes joint Jacobian rank-drop as an additional source of excess and leaves the target-horizontal connector coupling as the live generic residual.

The remaining global scalar issue also still includes the weighted positive-to-signed / closed-carrier transfer. No nonprincipal lower is inferred here.

**Main scalar eighth remains OPEN.**


---

## 11. Compatibility check against the genuine source-mu-dominating double-principal fixture

The independent branch fixture
\`successor-c4-double-principal-source-mu-dominance.md\`
uses
\[
P(x)=x^3-x,\qquad p=41,
\]
source roots
\[
(a_0,a_1,a_2,a_3)=(-8,-6,9,1),
\]
and targets
\[
e_{02}=(15,18),\quad e_{13}=(-11,5),\quad
e_{03}=(-18,-16),\quad e_{12}=(-13,-3).
\]

Its common exact transition increment is
\[
1230,
\qquad
41\mid1230,
\]
so it is an actual native-level test for the present theorem.

Re-evaluating the literal principal residuals in the native system gives
\[
\boxed{
\operatorname{rank}_{\mathbf F_{41}}
D(G_{02},G_{13},G_{03},G_{12})=4,
}
\tag{24}
\]
\[
\boxed{
\operatorname{rank}_{\mathbf F_{41}}
D(G_{02},G_{13},G_{03},G_{12},\Pi_1,\Pi_2)=6.
}
\tag{25}
\]

Even more directly, freeze the source quartet. In the four target variables of the first pairing,
\[
\boxed{
\operatorname{rank}_{\mathbf F_{41}}
D_{(e_{02},e_{13})}(G_{02},G_{13},\Pi_1)=3,
}
\tag{26}
\]
and for the second pairing,
\[
\boxed{
\operatorname{rank}_{\mathbf F_{41}}
D_{(e_{03},e_{12})}(G_{03},G_{12},\Pi_2)=3.
}
\tag{27}
\]

Thus the genuine source-\(\mu\)-dominating double-principal point is **not** in either target-critical carrier (15)--(16).

This resolves a possible confusion:

- source-\(\mu\) dominance is a real generic placement obstruction;
- target-critical rank-drop is a different, narrower exceptional locus;
- the present theorem pays only the latter.

Therefore the correct generic successor remains the target-horizontal connector coupling from the main handoff.
