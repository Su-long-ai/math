# C04 checkpoint 91 — one-port fixed-lift autocorrelation cannot itself be an exact curve

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED algebraic dimension no-go / minimal companion-state requirement. Scalar eighth remains OPEN at companion-port synchronization or an equivalent exact-code augmentation.

C02's latest same-center reduction gives, on one synchronized exact-\(h\) strip, a fixed physical center-pair \(f\), one nonzero canonical lift difference \(d\), one nontrivial physical one-port relative label \(b\in G_q\), and
\[
K^{1-O(\varepsilon)-o(1)}
\]
physical target-record pairs
\[
(y,y+d)
\]
satisfying
\[
\ell_f(y+d)\ell_f(y)^{-1}=b.
\tag{1}
\]

The desired next step was phrased conditionally:

> if the rich fixed-lift relation (1) lies on one bounded-degree characteristic-zero curve, the existing cross-prime/Bombieri--Pila payment applies.

This checkpoint shows that such a curve **cannot be obtained from the one-port equations alone**.

After fixing the exact nonzero record level on both target records and fixing their literal upper pair-score translation, the ambient pair-record variety is five-dimensional.  A one-port group label contributes only two scalar equations.  Therefore every nonempty irreducible fixed-label fibre has dimension at least three.

So:
\[
\boxed{
\text{fixed exact lift/score translation}
+
\text{one-port relative }(\zeta,\nu)
\not\Longrightarrow
\text{curve}.
}
\tag{2}
\]

This is not merely an equation-count warning: it is an immediate fibre-dimension theorem.

The missing degrees are exactly the unused companion-root data of the two outer records.

Consequently the minimal locally viable successor is to retain the **companion port on the same two physical records**, or another two-scalar exact physical code which sees those unused companions.

---

## 1. The physical target-record variety

After one fixed role choice, write one outer record as
\[
s=(a,a_2;\,v,v_2)
\]
with exact nonzero signed level
\[
\boxed{
P(a)+P(a_2)-P(v)-P(v_2)=h.
}
\tag{3}
\]

The selected chord seen by one physical port is one of the four positive-negative chords; after finite role refinement write it as
\[
d(s)=(a,v).
\tag{4}
\]

The unused roots
\[
a_2,\ v_2
\]
remain genuine physical coordinates of the record.

Let
\[
V_h
=
\{
(a,a_2,v,v_2):
P(a)+P(a_2)-P(v)-P(v_2)=h
\}.
\tag{5}
\]

Because \(P\) is a nonconstant cubic and \(h\ne0\), every live component has
\[
\boxed{\dim V_h=3.}
\tag{6}
\]

The synchronized strip is a sparse physical subset of \(V_h(\mathbf Z)\); the present argument concerns the ambient characteristic-zero geometry before imposing that sparse sampling.

---

## 2. Two records with one fixed exact score translation form a fivefold

Take two target records
\[
s=(a,a_2;v,v_2),
\qquad
s'=(a',a_2';v',v_2')
\]
on the same exact level \(h\).

Their exact upper pair scores are
\[
S(s)=P(a)+P(a_2),
\qquad
S(s')=P(a')+P(a_2').
\tag{7}
\]

A fixed canonical CRT lift difference \(d=(\Delta\rho,\Delta L)\) fixes the literal exact score translation
\[
\boxed{
U
=
S(s')-S(s)
=
\Delta\rho+pq\,\Delta L.
}
\tag{8}
\]

Therefore the ambient fixed-lift pair variety is
\[
X_{h,U}
=
\{
(s,s')\in V_h\times V_h:
S(s')-S(s)=U
\}.
\tag{9}
\]

The product \(V_h\times V_h\) has dimension six.  Equation (8) is one genuine nonconstant polynomial equation: varying \(a'\), for example, changes \(S(s')\).

Hence on every live component not contained in a degenerate score-constant locus,
\[
\boxed{
\dim X_{h,U}=5.
}
\tag{10}
\]

Even without asserting equality on an exceptional component, every component relevant to the fixed-\(U\) fibre has dimension at least five by the principal ideal theorem.

---

## 3. The one-port relative label has only two scalar coordinates

Fix the physical center-pair \(f\).

For one selected target chord \(d(s)\), its genuine one-port label is
\[
F_f(s)
=
\ell_f(s)
=
\bigl(
Z_f(d(s)),\,
Q_f(d(s))
\bigr)
\in
\mathbf G_a\times\mathbf G_m.
\tag{11}
\]

Crucially, after the role is fixed, (11) depends only on the selected cross-chord roots in (4).  The unused companion roots enter the record/lift equations but are not independently seen by this one port.

The fixed autocorrelation label in (1) is the rational map
\[
\Phi_f:
X_{h,U}
\dashrightarrow
G_q,
\qquad
\Phi_f(s,s')
=
F_f(s')F_f(s)^{-1}.
\tag{12}
\]

Its target has dimension
\[
\dim G_q=2.
\]

For every prescribed live value \(b\), the fibre-dimension theorem gives, on every nonempty irreducible component,
\[
\boxed{
\dim \Phi_f^{-1}(b)
\ge
5-2
=
3.
}
\tag{13}
\]

No generic-rank calculation can improve this lower bound.

Thus a bounded-degree curve cannot be forced from the data
\[
(h,U,b)
\]
alone.

---

## 4. Why uniform exact pair-score multiplicity does not change the algebraic dimension

The repository proves the strong arithmetic theorem
\[
\boxed{
S\text{ fixed}
\Longrightarrow
M^{o(1)}
\text{ physical pair-score representations}.
}
\tag{14}
\]

That theorem is essential for the integer problem, but it is an arithmetic divisor bound on the sparse physical root set.

It does **not** turn the complex algebraic pair-score surface
\[
P(a)+P(a_2)=S
\]
into a zero-dimensional variety.

Therefore one cannot use (14) to claim that the ambient three-dimensional fibre in (13) is already one exact algebraic curve.

To invoke the existing cross-prime/Bombieri--Pila curve payment, one must first produce a genuine characteristic-zero curve using additional equations.

---

## 5. Companion completion is dimensionally minimal

Suppose the same two physical target records are also read through the second center port.

After finite role refinement, this gives another genuine relative label
\[
\Psi_f(s,s')
\in
\mathbf G_a\times\mathbf G_m,
\tag{15}
\]
contributing two more scalar coordinates.

The combined map
\[
(\Phi_f,\Psi_f):
X_{h,U}
\dashrightarrow
G_q\times G_q
\tag{16}
\]
has a four-dimensional target.

Therefore fixed companion-complete labels may leave fibre dimension as small as
\[
\boxed{
5-4=1.
}
\tag{17}
\]

This is exactly the curve dimension needed by the already-integrated rich-carrier payment.

So the dimension ledger identifies the minimal viable local theorem:

\[
\boxed{
\text{same two outer records}
+
\text{fixed exact translation}
+
\text{both physical port labels}
\Longrightarrow
\text{generic bounded-degree curve}.
}
\tag{18}
\]

One port alone can never provide it.

---

## 6. Interface with C02's two simultaneous autocorrelations

C02 currently gives the same shift-pair \(a\ne b\) and therefore inverse physical labels on the two ports:
\[
b_L=a^{-1}b,
\qquad
b_R=b_L^{-1}.
\tag{19}
\]

It also gives fixed nonzero canonical lift differences
\[
d_L,\qquad d_R
\tag{20}
\]
and power-rich matchings on each port.

However, the left and right matchings are presently allowed to use **different pairs of strip records**.

Thus (17) cannot yet be invoked.

The exact remaining combinatorial/physical bridge is now:

> synchronize the two same-center autocorrelations onto the same outer-record pair, or retain an equivalent companion-root code on one of them.

If that bridge is proved, the local algebra becomes curve-scale rather than threefold-scale.

---

## 7. Alternative exact codes that would also suffice

The second port is not the only possible completion.

Any two additional scalar physical equations which genuinely see the unused companion roots can dimensionally replace it, for example a suitable pair from:

- A02 natural coordinates \((\Delta\Sigma,\Delta\Tau)\);
- a B03 exact companion turn pair;
- a fixed same-sign companion pair score/divided difference;
- a second non-coboundary physical voltage.

They must be present in the actual proof order.  Merely fixing congruence p-rows or q-columns does not count as characteristic-zero equations.

---

## 8. Verdict and successor

\[
\boxed{
\text{C02 same-center one-port autocorrelation is a 3D ambient fibre, not a curve.}
}
\]

Therefore C04 should not spend time trying to factor a one-port resultant into a terminal curve.

The highest-value successor is companion synchronization:

1. either prove that a polynomial portion of the simultaneous left/right C02 autocorrelation can be placed on the same target-record pairs;
2. or attach a two-scalar companion code to one rich one-port matching at subpower cost;
3. then compute the combined rank on \(X_{h,U}\) and classify its one-dimensional exceptional components.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
