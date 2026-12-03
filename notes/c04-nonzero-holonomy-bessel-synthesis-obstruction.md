# C04 checkpoint 32 — arbitrary prescribed nonzero holonomy has subpower closing fibre, but holonomy synthesis is the exact remaining obstruction

**Issue:** #25  
**Branch:** research/c04-codegree-transfer  
**Status:** PROVED prefix-retained joint-holonomy Bessel theorem for every prescribed additive holonomy; PROVED synthesis no-go. Scalar eighth remains OPEN.

C02's joint-holonomy closing theorem is stated on the physical zero-voltage selector
\[
H_\zeta=0
\]
because that is the branch carrying the genuine additive projector.

Its arithmetic proof does not use the value \(0\).

For a two-port common-boundary word
\[
(e_1,e_2,e_3,e_4)
\]
with oriented additive B04 coordinates \(\zeta(e_i)\) and the one physical multiplicative B09 coordinates
\[
\nu(e_i)=\lambda(e_i)/\mu(e_i),
\]
fix any prescribed
\[
H_0\in\mathbf F_p
\]
and impose
\[
\boxed{
\sum_{i=1}^4\epsilon_i\zeta(e_i)=H_0,
}
\tag{1}
\]
\[
\boxed{
\prod_{i=1}^4\nu(e_i)^{\epsilon_i}=1.
}
\tag{2}
\]

Then, after fixing any three decorated physical edges,
\[
\boxed{
\#\{e_4:(1),(2)\text{ hold}\}\le M^{o(1)}.
}
\tag{3}
\]

The same theorem holds for \(H_0\ne0\).

Consequently, **with the three-edge prefix retained as a Hilbert coordinate**, the analysis map
\[
e_4\longmapsto(H_\zeta,H_\nu)
\]
has subpower norm.

This completely removes arithmetic closing multiplicity from the nonzero-holonomy branch.

However, there is a separate and sharp operator obstruction:

> after the actual one-character average has imposed \(H_\nu=1\), the scalar problem does not contain a projector onto one prescribed nonzero \(H_\zeta\).

Collapsing the orthogonal \(H_\zeta\)-coordinate back to one scalar has norm
\[
\sqrt{\#\operatorname{supp}H_\zeta}.
\]

A family may have **one physical completion per holonomy value** and still saturate that synthesis norm.  Thus no fixed-\(H\) fibre theorem, even fibre \(1\), can by itself pay the nonzero-holonomy branch.

This checkpoint identifies the exact missing object:

\[
\boxed{
\text{a genuine signed/orthogonal synthesis mechanism across nonzero return holonomies}.
}
\tag{4}
\]

It is not another codegree theorem.

---

## 1. Uniform extension of the C02 closing theorem

Work on the exact C02 two-port common-boundary carrier.

Fix three decorated edges
\[
e_1,e_2,e_3.
\]

The original exact scalar level \(t_0\) gives an
\[
M^{o(1)}
\]
menu for the missing fourth source port by the binary cubic-difference theorem.

For one candidate fourth source chord, equation (1) uniquely fixes
\[
\boxed{
\zeta_4
=
\epsilon_4
\left(
H_0-\sum_{i=1}^3\epsilon_i\zeta(e_i)
\right).
}
\tag{5}
\]

Equation (2) uniquely fixes
\[
\boxed{
\nu_4
=
\left(
\prod_{i=1}^3\nu(e_i)^{\epsilon_i}
\right)^{-\epsilon_4}.
}
\tag{6}
\]

C01's all-row fixed-source \((\zeta,\nu)\)-fibre theorem leaves only \(O(1)\) physical target chords for every nonzero carrier pair
\[
(\zeta_4,\nu_4).
\]

The original fixed-\(t_0\) provenance above one selected target chord costs only
\[
M^{o(1)}.
\]

Therefore (3) follows exactly as in the \(H_0=0\) proof.

If (5) lands on a removed zero-voltage/denominator lane, that completion is not in the generic nonzero branch and remains on its separate ledger.

No step uses
\[
H_0=0.
\]

---

## 2. Prefix-retained weighted Bessel form

Let
\[
\pi=(e_1,e_2,e_3)
\]
be an admissible decorated prefix.

Attach arbitrary Hilbert-valued coefficients
\[
v_{\pi,e}\in\mathcal K
\]
to eligible closing edges.

For
\[
H\in\mathbf F_p,\qquad
u\in\mathbf F_p^\times
\]
define
\[
B_\pi(H,u)
=
\sum_{\substack{e:\\
H_\zeta(\pi,e)=H\\
H_\nu(\pi,e)=u}}
v_{\pi,e}.
\tag{7}
\]

The uniform closing theorem gives a fibre bound
\[
\boxed{
\#\{e:H_\zeta=H,\ H_\nu=u\}\le D,
\qquad
D=M^{o(1)}.
}
\tag{8}
\]

Hence Cauchy in each fibre gives
\[
\|B_\pi(H,u)\|^2
\le
D
\sum_{\substack{e:\\H_\zeta=H\\H_\nu=u}}
\|v_{\pi,e}\|^2.
\]

Summing the disjoint fibres,
\[
\boxed{
\sum_{H,u}
\|B_\pi(H,u)\|^2
\le
D
\sum_e\|v_{\pi,e}\|^2.
}
\tag{9}
\]

Direct-sum the prefix:
\[
\boxed{
\sum_{\pi,H,u}
\|B_\pi(H,u)\|^2
\le
D
\sum_{\pi,e}
\|v_{\pi,e}\|^2.
}
\tag{10}
\]

Thus the physical arithmetic analysis map
\[
(\pi,e)\mapsto(\pi,H_\zeta,H_\nu)
\]
has norm
\[
M^{o(1)}.
\]

This is the decorated two-port analogue of checkpoint 31's quartic fixed-boundary Bessel theorem.

---

## 3. The actual Mellin average legally selects \(H_\nu=1\)

C03's character-index audit proves that the A03 centered-residue expansion carries one genuine multiplicative character average through the B09 operator.

At fourth-trace level, multiplicative orthogonality imposes exactly
\[
\boxed{
H_\nu=1.
}
\tag{11}
\]

Therefore the physical scalar proof may restrict (10) to \(u=1\) at no invented-character cost:
\[
\boxed{
\sum_{\pi,H}
\|B_\pi(H,1)\|^2
\le
D
\sum_{\pi,e}
\|v_{\pi,e}\|^2.
}
\tag{12}
\]

This is a legitimate piece of the scalar proof order.

---

## 4. Why the zero-holonomy branch is different

On
\[
H_\zeta=0,
\]
C03/C01 identify a genuine additive projector already present in the equal-voltage branch.

Therefore the physical proof may select
\[
H_\zeta=0
\]
before synthesis.

Combining that projector with (11) gives the fully legitimate joint selector
\[
(H_\zeta,H_\nu)=(0,1),
\]
and C02's subpower closing theorem applies.

This is why the equal-voltage branch can use the sparse character/Jacobi trace.

---

## 5. Nonzero holonomy has no corresponding projector

On the complementary branch
\[
H_\zeta\ne0,
\]
the scalar identity does not prescribe one value
\[
H_\zeta=H_0.
\]

The orthogonal decomposition (12) exists mathematically, but the scalar quantity wants the synthesis
\[
\boxed{
S_\pi
=
\sum_{H\ne0}B_\pi(H,1).
}
\tag{13}
\]

Let
\[
L_\pi
=
\#\{H\ne0:B_\pi(H,1)\ne0\}.
\]

Cauchy gives exactly
\[
\boxed{
\|S_\pi\|^2
\le
L_\pi
\sum_{H\ne0}\|B_\pi(H,1)\|^2.
}
\tag{14}
\]

No arithmetic closing theorem changes the factor \(L_\pi\).

Indeed the synthesis map
\[
\Sigma:
\ell^2(\operatorname{supp}H)\to\mathbf C,
\qquad
(a_H)\mapsto\sum_H a_H
\]
has exact norm
\[
\boxed{
\|\Sigma\|=\sqrt{L_\pi}.
}
\tag{15}
\]

---

## 6. Sharp abstract saturation with fibre one

Take any \(L\ge1\).

Choose \(L\) distinct nonzero holonomy values
\[
H_1,\ldots,H_L.
\]

For one fixed prefix, place exactly one eligible closing edge \(e_j\) in each cell
\[
(H_\zeta,H_\nu)=(H_j,1).
\]

Give all cells the same scalar coefficient
\[
v_{\pi,e_j}=1.
\]

Then every joint cell has fibre exactly one, so the strongest possible arithmetic codegree theorem holds.

But
\[
\sum_H|B_\pi(H,1)|^2=L,
\]
while
\[
\left|
\sum_HB_\pi(H,1)
\right|^2
=L^2.
\]

Thus the synthesis loss is exactly
\[
L.
\]

Equivalently the operator norm loss is
\[
\sqrt L,
\]
attaining (15).

So even a **perfect injective** map
\[
e\mapsto H_\zeta
\]
does not solve the nonzero branch.

This rules out the shortcut
\[
\text{broad/distinct holonomy values}
\Longrightarrow
\text{small scalar sum}.
\]

Broad support is useful only if accompanied by a signed transform that the scalar identity actually retains.

---

## 7. Relation to C04 checkpoints 17 and 31

Checkpoint 17 proves that for a fixed two-chord prefix and target holonomy \(H\), the closing physical chord fibre is at most \(4n\).

Checkpoint 31 shows that retaining one physical closing boundary root improves this to
\[
4.
\]

Checkpoint 32 says that even replacing \(4\) by \(1\) would not by itself close the nonzero branch after the holonomy coordinate is forgotten.

Therefore the local algebraic fibre problem is now exhausted.

The live issue is genuinely spectral/operator-theoretic.

---

## 8. What kind of result can still close branch B

Any successful theorem must supply one of the following.

### A. A physical phase depending nontrivially on \(H_\zeta\)

For example a genuine scalar coefficient of the form
\[
e_p(\xi H_\zeta),
\qquad
\chi(f(H_\zeta)),
\]
with an actual average over \(\xi\) or \(\chi\) in the original expansion.

No such second phase is currently on the ledger; it may not be invented.

### B. A return-germ operator with orthogonal \(H\)-blocks

If the B04 return representation itself maps distinct nonzero holonomy values into orthogonal Hilbert sectors **before** scalar synthesis, then (12) can be retained.

This must be proved from the physical operator, not by declaring \(H\) an external label.

### C. A structural theorem forcing small \(L_\pi\)

This would contradict the known broad-holonomy branch unless additional physical constraints are used.  Pure fixed-H codegree cannot do it.

### D. A reduction of large synthesis to an already-paid identity branch

For example, show that coherent addition across many nonzero \(H\)'s forces the two-level/equal-voltage Jacobi configuration or another paid A05/B08 lane.

This is currently the most plausible purely arithmetic route.

---

## 9. Exact successor

Do not spend another pass improving the fixed-\(H\) closing fibre.

The next target is:

> assume a prefix family has large scalar synthesis across many nonzero \(H_\zeta\).  Use the retained B03 turn code / B04 return germ / A05 two-switch palette to prove that such coherence forces an already-paid coboundary or identity configuration.

Equivalently, find a **non-coboundary signed synthesis theorem**, not a new incidence bound.

No global STATUS.md or HANDOFF.md edit is made.
