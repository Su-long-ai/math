# C01 audit — fixed-center joint pair fibres are terminal; center recovery from (Z,Q) is algebraically impossible with only two labels

**Status: PROVED route-termination audit. Scalar eighth remains OPEN.**

The newest C01/C02/C07 joint-label results close the last local outer-pair
multiplicity on the live nonconstant-phase carrier:

\[
\boxed{
\text{fixed two full centers}
+
\text{fixed first outer pair}
+
\text{prescribed relative }(H,\nu)
\Longrightarrow
M^{o(1)}
\text{ opposite outer pairs}.
}
\tag{1}
\]

After the no-cost prime refinement used by C07, the pole-cancelled and aligned
exceptional lanes are also removed.  Thus the live fixed-center pair graph has
two-sided Schur degree \(M^{o(1)}\) everywhere.

This checkpoint records two consequences.

1. Inserted into the exact C08 joint collision normalization, (1) gives at
   most the already-audited global upper
   \[
   \boxed{
   \mathcal E_{H,\nu}
   \ll
   M^{o(1)}B_t^2J_t^6.
   }
   \tag{2}
   \]
   There is no additional \(p^{-1}\): C08 checkpoint 18 already contains the
   unique normalized additive-times-multiplicative Plancherel factor, and
   checkpoint 24 proves that both lower and upper acquire the same scalar
   normalization.

2. The tempting next pointwise theorem
   \[
   \text{fixed outer pair}+(Z,Q)
   \Longrightarrow
   M^{o(1)}\text{ center records}
   \]
   is not merely unproved.  It is false at the algebraic-dimension level.
   With the two target chords fixed, the exact-\(t\) center-record variety has
   dimension three, while the walk half-invariant \((Z,Q)\) has only two
   coordinates.  Hence every dominant algebraic branch has generic fibre
   dimension at least one.

Therefore no further **pointwise two-label fibre theorem** can remove the
remaining center replication.  A new gain must be genuinely aggregate
(spectral/incidence/energy), or must retain a third independent
center-sensitive physical invariant before positivity.

---

## 1. Exact global consequence of the new pair-state theorem

At one hard exact level \(t\), write
\[
m_R=\frac1{N_{g(R)}},
\qquad
J_t=\sum_Rm_R^2.
\]

For fixed center records \(r,\bar r\), give an outer pair
\[
x=(s,u)
\]
the true pair-state weight
\[
F(x)=m_sm_u.
\]

Then
\[
\|F\|_2^2
\le
\left(\sum_Rm_R^2\right)^2
=
J_t^2.
\tag{3}
\]

By (1), for every prescribed physical joint cell \(g=(H,\nu)\), the
fixed-center pair-state adjacency operator has
\[
\|A_g^{r,\bar r}\|_{2\to2}
\le M^{o(1)}.
\]
Hence
\[
\boxed{
M_g(r,\bar r)
:=
\sum_{x\sim_g y}F(x)F(y)
\le
M^{o(1)}J_t^2.
}
\tag{4}
\]

The exact four-edge word also carries the repeated center factor
\[
m_r^2m_{\bar r}^2.
\]
Summing centers gives
\[
\sum_{r,\bar r}m_r^2m_{\bar r}^2
=
J_t^2.
\]

Therefore every global joint cell satisfies
\[
\boxed{
M_g
\le
M^{o(1)}J_t^4.
}
\tag{5}
\]

This is the precise global content of the fixed-center Schur theorem.  It
does not control the distribution of the center mass among different cells.

---

## 2. Collision upper obtained from (5)

C08 checkpoint 18 defines
\[
\mathcal E_{H,\nu}
=
\sum_g M_g^2.
\]

Since all cell masses are nonnegative,
\[
\mathcal E_{H,\nu}
\le
\left(\max_gM_g\right)\sum_gM_g.
\tag{6}
\]

The total positive common-boundary word mass is
\[
\Theta_{\rm all}
=
\sum_gM_g.
\]

C03 checkpoint 43 gives
\[
\Theta_{\rm all}
\ll
B_t^2J_t^2.
\tag{7}
\]

Combining (5)--(7),
\[
\boxed{
\mathcal E_{H,\nu}
\ll
M^{o(1)}B_t^2J_t^6.
}
\tag{8}
\]

This is exactly the C02 checkpoint-42 / C08 checkpoint-24 generic exponent,
now valid on the whole live nonconstant-phase carrier after the latest C02/C07
exceptional-locus cleanup.

Thus removing the old free-root factor \(n\) is real, but it does **not**
create a new Fourier normalization or a new global center saving.

---

## 3. Exact hard-level exponent comparison

C08 checkpoint 24 gives the genuine collision lower
\[
\boxed{
\mathcal E_{H,\nu}
\ge
M^{-o(1)}
\frac{D_t^8}{n^{16}}.
}
\tag{9}
\]

On the jointly selected hard level,
\[
B_t\le D_tn^{-\delta+o(1)},
\qquad
J_t\le D_tn^{-1-\delta+o(1)}.
\tag{10}
\]

Equation (8) becomes
\[
\boxed{
\mathcal E_{H,\nu}
\le
M^{o(1)}
D_t^8n^{-6-8\delta}.
}
\tag{11}
\]

Comparing (9) and (11), a contradiction would require
\[
-6-8\delta<-16,
\]
i.e.
\[
\boxed{\delta>5/4.}
\tag{12}
\]

For arbitrarily small fixed \(\delta>0\), the remaining exponent deficit is
\[
\boxed{
n^{10-8\delta-o(1)}.
}
\tag{13}
\]

The scalar \(n^{-32}\) factor from record normalization multiplies both
sides and cancels.  The \(1/[p(p-1)]\) in the joint Plancherel identity is
already responsible for (9); inserting another \(p^{-1}\) or
\([p(p-1)]^{-1}\) would double-count the projector normalization.

---

## 4. Why a reverse pointwise center fibre cannot be the next missing theorem

Fix the two physical target chords of one two-port walk:
\[
d_1=(A,V),
\qquad
d_2=(B,W),
\tag{14}
\]
on the live distinct-boundary chart.

A center record has, after the fixed role choice,
\[
r=(X,X_2;Y_1,Y_2)
\tag{15}
\]
with source ports
\[
c_1=(X,Y_1),
\qquad
c_2=(X,Y_2).
\]

The center exact-level equation is
\[
P(X)+P(X_2)-P(Y_1)-P(Y_2)=t.
\tag{16}
\]

Over the algebraic closure, use
\[
(X,Y_1,Y_2)
\]
as free coordinates.  Equation (16) is a cubic equation for \(X_2\), so the
center-record variety over the generic clean chart is a finite cover of
three-dimensional affine space.  In particular
\[
\boxed{\dim \mathcal R_t^{\rm center}=3.}
\tag{17}
\]

With the target chords (14) fixed, the genuine walk half-invariants are two
rational functions on this three-dimensional variety:
\[
Z(r;d_1,d_2)\in\mathbb G_a,
\qquad
Q(r;d_1,d_2)\in\mathbb G_m.
\tag{18}
\]

They are the same physical voltage and quotient-holonomy functions used in
C08 checkpoints 18--20.  Hence they define a rational map
\[
\Phi:
\mathcal R_t^{\rm center}
\dashrightarrow
\mathbb G_a\times\mathbb G_m.
\tag{19}
\]

The target has dimension two.  Therefore every dominant irreducible branch
obeys the fibre-dimension inequality
\[
\boxed{
\dim \Phi^{-1}(Z_0,Q_0)\ge1
}
\tag{20}
\]
for generic values in the image.

If the image has dimension \(<2\), the generic fibre is even larger.

Thus a statement of the form
\[
(d_1,d_2,Z,Q)\text{ fixed}
\Longrightarrow
O(1)\text{ algebraic center records}
\tag{21}
\]
cannot hold on the generic three-dimensional center carrier.

The outer records \(s,u\) lying above the fixed target chords have only
\(M^{o(1)}\) provenance, but this does not alter the center dimension.

Endpoint-disjointness and nonzero-denominator conditions are Zariski-open
deletions and likewise do not reduce (17).

---

## 5. Interpretation

The new pair-state theorem and the dimension audit separate the two sides
cleanly.

### Closed

- outer-pair free-root multiplicity at fixed centers;
- pole-cancelled / aligned label-curve exceptions;
- physical \((H,\nu)\) typing;
- joint Plancherel normalization;
- scalar record-weight normalization.

### Not available

- a second hidden \(p^{-1}\);
- a finite reverse center fibre from the same two labels \((Z,Q)\).

The remaining \(J_t^2\) center factor is therefore a genuine aggregate load,
not a missed local companion-root theorem.

---

## 6. Highest-value successors

Any useful continuation must do at least one of the following.

1. **Third center-sensitive physical invariant already present before
   positivity.**  It must reduce the one-dimensional generic center fibre
   without charging a larger Fourier-cell denominator than the gain it
   creates.

2. **Aggregate center incidence / energy theorem.**  Bound the weighted
   fibres of (19) on the actual root set substantially better than the
   ambient algebraic dimension suggests, using exact cubic arithmetic,
   shared-root lightness, or the A05/B03 selector structure.

3. **Stronger lower amplification.**  Improve the
   \(D_t^8/n^{16}\) collision lower so that the already-global upper (8)
   becomes contradictory.

The full-series B04/Heisenberg labels developed on C01 are candidates for
(1)--(2), because they are genuinely non-coboundary and depend on the
center/path state.  Another fixed-center \((H,\nu)\) fibre theorem is not.

No global STATUS.md or HANDOFF.md edit is made.
