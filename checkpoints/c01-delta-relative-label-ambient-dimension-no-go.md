# C01 checkpoint — ambient \((\delta,H,\nu)\) center-pair finiteness is dimensionally impossible

**Status: PROVED route no-go / exact cross-prime successor. Scalar eighth remains OPEN.**

Fix one exact nonzero q-native level, one ordered outer pair \((s,u)\), and one deterministic two-port role refinement, so the two target chords are literally fixed.

A center record is then parameterized on the live chart by
\[
(X,j_1,j_2)\in\mathbf A^3,
\]
with the fourth center root recovered with bounded degree from the already-fixed exact level.

The genuine two-port half-label is
\[
F(r)=(C(r),Z(r),Q(r)),
\]
where
- \(C\) is the native q-score coordinate;
- \(Z\) is the true two-port graph voltage;
- \(Q\) is the actual B09 quotient half-label.

The main integrator theorem proves that
\[
r\mapsto(C,Z,Q)
\]
has generic rank three.

The exact C02 single-record code potential is
\[
\mathcal C(r)=(-\Psi(r),\Sigma(r),\Tau(r)),
\]
with bounded physical fibre on one exact level.

For two centers \(r,r'\), define the synchronized code shift
\[
\delta(r,r')
=
\mathcal C(r)-\mathcal C(r')\in\mathbf A^3,
\]
and the physical word-relative label
\[
H(r,r')=Z(r)-Z(r'),
\qquad
\nu(r,r')=Q(r)Q(r')^{-1}.
\]

Then the ambient rational map
\[
\boxed{
\Phi_{\rm pair}:
(r,r')
\longmapsto
(\delta,H,\nu)
}
\tag{1}
\]
has a six-dimensional source and a five-dimensional target.

Consequently **no ambient generic fixed-\((\delta,H,\nu)\) fibre theorem can be finite**. Every irreducible component of the generic source on which (1) is defined has generic fibre dimension at least one over its image.

Thus the desired complete-book strictness cannot come from a new pure-q local theorem of the form
\[
(\delta,H,\nu)\text{ fixed}
\Longrightarrow
O(1)\text{ center pairs}.
\]

The missing cut must use structure absent from the q-algebraic ambient problem. On the canonical synchronized CRT strip, that extra structure is exactly:

1. both center records lie in the same two fixed p-score rows;
2. they come from literal integer CRT cells, not arbitrary q-residue records;
3. the common exact q-level \(h\) and the transverse p-divisibility are retained;
4. root privacy and single-pair-per-cell ownership hold globally.

Hence the correct successor is **cross-prime cutting of the generic one-dimensional \((\delta,H,\nu)\)-fibre**, not another local q-fibre theorem.

---

## 1. Three-dimensional center chart

For fixed target chords
\[
d_1=(A,V),\qquad d_2=(B,W),
\]
write the center source ports
\[
c_1=(X,X-j_1),\qquad
c_2=(X,X-j_2).
\]

The fourth center root \(X_2\) is recovered from the fixed exact level \(t\) by
\[
P_\kappa(X_2)
=
t-P_\kappa(X)
+P_\kappa(X-j_1)
+P_\kappa(X-j_2).
\]

Thus the live center space is a bounded-degree cover of an open subset of
\[
\mathbf A^3_{X,j_1,j_2}.
\]

The main theorem proves that
\[
(C,Z,Q):
\mathbf A^3\dashrightarrow
\mathbf A^1\times\mathbf G_a\times\mathbf G_m
\]
has nonzero Jacobian on a Zariski-open set, confirming that this chart really has dimension three on the generic live locus.

---

## 2. Center-pair map has only five output dimensions

Take two independent centers
\[
r=(X,j_1,j_2),
\qquad
r'=(X',j_1',j_2').
\]

Before imposing the synchronized CRT-book restriction, the ordered pair space has dimension
\[
3+3=6.
\]

The exact synchronized code shift supplies three scalar coordinates:
\[
\delta
=
\mathcal C(r)-\mathcal C(r')
\in\mathbf A^3.
\]

The physical relative word label supplies two more:
\[
H=Z(r)-Z(r')\in\mathbf G_a,
\]
\[
\nu=Q(r)Q(r')^{-1}\in\mathbf G_m.
\]

Therefore the target of (1) has dimension at most
\[
3+1+1=5.
\]

By the fibre-dimension theorem,
\[
\boxed{
\dim \Phi_{\rm pair}^{-1}(y)\ge1
}
\tag{2}
\]
for generic \(y\) in the image.

No amount of bounded-degree elimination inside the q-field can turn (2) into a uniform zero-dimensional theorem.

---

## 3. Why the existing one-center rank theorem does not contradict this

For one center,
\[
r\mapsto(C,Z,Q)
\]
is a map
\[
3\to3
\]
and is generically finite.

For two centers, however, replacing the two absolute score coordinates
\[
(C(r),C(r'))
\]
by only their three-dimensional code difference plus the relative two-port label loses one scalar dimension overall:
\[
6\to5.
\]

Equivalently, the word operator is invariant under one generic simultaneous motion of the two centers inside the ambient pair variety.

So the one-center theorem is exactly sharp enough; it cannot be applied twice after only relative data have been retained.

---

## 4. The exact C02 code shift does not add a hidden sixth coordinate

The complete C02 code is a coboundary:
\[
\lambda(q,q')
=
\mathcal C(q')-\mathcal C(q).
\]

For fixed outers \((s,u)\), both port codes move diagonally as the center changes:
\[
\sigma_r=\mathcal C(s)-\mathcal C(r),
\qquad
\tau_r=\mathcal C(u)-\mathcal C(r).
\]

For two centers,
\[
\sigma_{r'}-\sigma_r
=
\tau_{r'}-\tau_r
=
\mathcal C(r)-\mathcal C(r')
=
\delta.
\]

Thus the two port-code differences are the **same three-vector**, not two independent code coordinates. They do not provide a sixth scalar invariant.

This is precisely why the generic C08 model with independently moving port codes is not faithful to the synchronized CRT book, but also why diagonal-code synchronization alone does not make the pair fibre finite.

---

## 5. Where the missing dimension can actually be cut

The canonical heavy strip is not an arbitrary q-residue subset.

Every center leaf comes from one literal CRT column and satisfies two fixed p-score-row conditions on the same four integer roots. These are transverse arithmetic restrictions at a different root-scale prime.

They are invisible in the q-algebraic dimension count above.

Hence a valid strictness theorem can now have only two forms.

### A. Cross-prime transverse intersection

Show that the generic one-dimensional q-fibre of fixed
\[
(\delta,H,\nu)
\]
meets the two fixed literal p-row conditions in only \(M^{o(1)}\) physical points, unless the fibre lifts to an exact bounded-degree characteristic-zero carrier.

### B. Rich-fibre carrier alternative

If one fixed or low-energy menu of \((\delta,H,\nu)\) captures polynomially many synchronized CRT centers, prove that these physical centers lie on a bounded-degree exact algebraic carrier of occupancy above the cross-prime incidence threshold. Then the existing cross-prime rich-carrier theorem pays it.

The second alternative must produce an **exact/literal** carrier. A modular q-critical curve alone is not enough.

---

## 6. Practical consequence

Do not pursue any of the following as the next C01 theorem:

- fixed \((H,\nu,\delta)\) has \(O(1)\) ambient q-fibre;
- adding the two diagonal port codes supplies two independent constraints;
- generic one-center rank three can simply be squared to get pair finiteness.

All three are ruled out by the same dimension ledger.

The next useful calculation is instead:

> eliminate the fixed-\((\delta,H,\nu)\) q-equations to obtain the generic one-dimensional center-pair curve, then restrict the literal score functions defining the two fixed p-rows to that curve. Prove that at least one p-row score function is nonconstant on every live generic component; a polynomially rich intersection would then force a bounded-degree exact carrier / exceptional component.

This is the sharp cross-prime interface requested by the complete-book frontier.

No global STATUS.md / HANDOFF.md edit is made.
