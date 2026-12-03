# C03 checkpoint 92 — fixed total path voltage does not type the one-edge CP45 character theorem

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED operator-scope correction. Scalar eighth remains OPEN on the \(m>2\) return-Sidon branch.

The current harmonic-row route reaches a common-boundary theta of native
alternating three-edge B03 arms.  After C08/C01 return-Sidon thinning, one
has one fixed first differing Laurent order
\[
2\le m\le17.
\]

For
\[
m>2,
\]
all retained arms have the same order-two coefficient, hence the same
**total three-edge B04 voltage**
\[
\mathfrak v(F).
\]

C04 checkpoint 45 proves a strong one-character fourth-moment theorem on a
different object:

> one **fixed source chord** \(c\), one **fixed one-edge voltage**
> \(\zeta(c,d)\), and variable target chord \(d\).

The two statements cannot be identified.

A three-edge arm has oriented edge voltages
\[
\zeta_1,\zeta_2,\zeta_3
\]
and
\[
\boxed{
\mathfrak v(F)
=
\varepsilon_1\zeta_1
+\varepsilon_2\zeta_2
+\varepsilon_3\zeta_3
}
\tag{1}
\]
with the native alternating orientation signs.

Fixing the sum (1) does **not** fix any one \(\zeta_i\), and the
common-boundary theta does not have a common internal source chord on which
CP45 could be applied.

Therefore the sentence

\[
m>2
\Longrightarrow
\text{CP45 applies directly to the theta}
\]

is not justified.

This is only a scope correction; CP45 itself remains correct on its rooted
one-edge fibres.

## 1. What \(c_2\) fixes on a path

For one all-unity B04 edge,
\[
c_2(e)
=
9a_P^2\zeta(e).
\]

For a composed physical arm
\[
F=e_3\circ e_2\circ e_1
\]
the first tangent-to-identity Laurent coefficient is additive:
\[
c_2(F)
=
c_2(e_1)+c_2(e_2)+c_2(e_3)
\]
with the physical traversal signs absorbed into the oriented edge
coordinates. Hence
\[
\boxed{
c_2(F)
=
9a_P^2\mathfrak v(F).
}
\tag{2}
\]

On the return-Sidon branch with \(m>2\),
\[
c_2(F_i)=c_2(F_j)
\]
for all arms, so only
\[
\boxed{
\mathfrak v(F_i)=V_0
}
\tag{3}
\]
is fixed.

Equation (3) is one scalar constraint on the three one-edge voltages.  It
does not imply
\[
\zeta_1=\zeta_1^0,
\qquad
\zeta_2=\zeta_2^0,
\qquad
\zeta_3=\zeta_3^0.
\]

Already at the formal label level, for any varying \(a,b\),
\[
(\zeta_1,\zeta_2,\zeta_3)
=
(a,b,V_0-a-b)
\]
has the same total voltage.

No arithmetic theorem in the current path construction identifies one of
these coordinates across all theta arms.

## 2. Common boundary is not a common one-edge source chord

The C08 theta arms share exactly the two graph boundary roots and are
pairwise internally root-private.

A native three-edge arm has two internal graph vertices.  Distinct arms have
different internal vertices after the conflict-free extraction.

Thus even if the first graph boundary root is common, the first **physical
source chord/record state** used by CP45 need not be common across arms.
Likewise for the middle and final edges.

Consequently CP45's hypothesis
\[
\boxed{
c\text{ fixed}
}
\]
is not supplied by common-boundary theta extraction.

Pigeonholing a common edge source is not free: the entire point of the theta
is that the nonboundary physical roots are private.

## 3. Six-jet rank confirms that total voltage is only one coordinate

C08 checkpoint 34 proves that on the actual alternating level pattern the
map from the six physical shape variables
\[
(B_1,L_1,B_2,L_2,B_3,L_3)
\]
to
\[
(c_2,c_5,c_8,c_{11},c_{14},c_{17})
\]
has full rank six off a bounded-degree exceptional hypersurface.

Therefore, generically, prescribing only
\[
c_2
\]
leaves a five-dimensional algebraic shape family before physical sparse-set
restriction.

This does not by itself construct a large physical fixed-\(c_2\) fibre, but
it rules out the idea that fixed total voltage algebraically collapses a
three-edge arm to the one-edge situation of CP45.

## 4. What CP45 legitimately says

CP45 remains a valid theorem of the form
\[
\boxed{
\text{fixed one-edge source }c
+
\text{fixed one-edge }\zeta
\Longrightarrow
\text{one-character fourth-moment gain}.
}
\tag{4}
\]

Its fixed \((c,\zeta,\nu)\) target fibre is \(M^{o(1)}\).

The \(m>2\) theta supplies only
\[
\boxed{
\text{fixed common path boundary}
+
\text{fixed total path voltage }V_0.
}
\tag{5}
\]

There is no implication from (5) to (4).

## 5. Correct physical multiplicative coordinate on a three-edge arm

The next legal theorem must stay at path level.

For one oriented three-edge arm
\[
F=(e_1,e_2,e_3),
\]
let
\[
\Theta_{\rm path}(F)
\]
denote the multiplicative phase obtained by multiplying/inverting the
already-existing physical one-port B09 quotient phases according to the
actual scalar traversal convention.

No new character is introduced: the scalar operator already evaluates
\[
\chi(\Theta_{\rm path}(F))
\]
with the same physical Mellin character.

The correct \(m>2\) target is therefore a collision/fibre theorem for
\[
\boxed{
\bigl(
\mathfrak v(F),
\Theta_{\rm path}(F)
\bigr)
}
\tag{6}
\]
on the native alternating three-edge path carrier with common boundary and
the existing B03 exact codes retained.

A sufficient weighted statement is:

\[
\boxed{
\text{fixed common boundary}
+
\mathfrak v=V_0
+
\Theta_{\rm path}=Q_0
\Longrightarrow
\text{subpower weighted path fibre},
}
\tag{7}
\]

or, more generally, a matching-cover / \(L^2\)-collision bound strong enough
to gain a fixed power on the polynomial theta.

## 6. Existing two-edge theorems are not yet the same object

C04 checkpoints 46/48 prove an excellent theorem for an actual **two-edge
walk through one fixed center**:
the genuine graph-voltage/physical-character half-label has subpower colour
degree and weighted collision
\[
\sum_\ell\rho_q(\ell)^2
\ll
M^{o(1)}j_qp_q.
\]

But the three-edge theta has no common internal center across its arms.

Therefore that theorem also cannot simply be substituted for (7).
It may become useful only after a decomposition which keeps the varying
center as a legitimate Hilbert coordinate and pays its synthesis.

## 7. Updated \(m>2\) frontier

**CLOSED**

- fixed-\(\Delta_m\) fibre on a return-Sidon subtheta: already \(O(1)\);
- exact-germ local colour: \(M^{o(1)}\);
- \(m=2\): existing voltage spectrum is legal.

**NOT LEGITIMATE**

- inventing a new Fourier projector in \(\Delta_m\);
- treating fixed total path voltage as fixed one-edge voltage;
- treating common path boundary as a common CP45 source chord.

**NEXT**

Prove a path-level same-character collision theorem for
\[
(\mathfrak v,\Theta_{\rm path})
\]
on the native alternating three-edge carrier, or exhibit the first genuine
large algebraic fibre.  This is the smallest correctly typed spectral
successor for the \(m>2\) harmonic-theta branch.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
