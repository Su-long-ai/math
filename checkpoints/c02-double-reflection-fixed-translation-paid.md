# C02 checkpoint — double one-port reflection is paid by the fixed exact translation

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED payment of the simultaneous nontrivial-reflection sublane in the fixed-target rank-drop ledger. Scalar eighth remains OPEN on the mixed label-/score-tangency branches.

Use:

- \`c02-dual-source-gap-label-curve-reflection.md\`;
- C08 \`c08-cp90-port-separated-rankdrop-split.md\`;
- C08 uniform exact pair-score fibre.

Work with the depressed odd cubic
\[
P_\kappa(u)=u^3+\kappa u.
\]

Let the two center states be
\[
x=(X,j_1,j_2),
\qquad
y=(Y,\ell_1,\ell_2),
\]
and let their exact upper pair scores be
\[
C(x)=P_\kappa(X-j_1)+P_\kappa(X-j_2),
\]
\[
C(y)=P_\kappa(Y-\ell_1)+P_\kappa(Y-\ell_2).
\]

Fix the exact center translation
\[
\boxed{
T_*=C(y)-C(x)\ne0.
}
\tag{1}
\]

Suppose both fixed physical target ports lie on the **nontrivial one-port
reflection carrier** classified by C02.  Write their target gaps as
\[
r_L=z_L-w_L,
\qquad
r_R=z_R-w_R.
\]

The left reflection gives
\[
\boxed{
Y=2r_L-X,\qquad
\ell_1=2r_L-j_1,
}
\tag{2}
\]
while the right reflection gives
\[
\boxed{
Y=2r_R-X,\qquad
\ell_2=2r_R-j_2.
}
\tag{3}
\]

Therefore a simultaneous double-reflection point must satisfy
\[
\boxed{
r_L=r_R=:r.
}
\tag{4}
\]

Then
\[
Y-\ell_i
=
(2r-X)-(2r-j_i)
=
j_i-X
=
-(X-j_i),
\qquad i=1,2.
\]
Since \(P_\kappa\) is odd,
\[
P_\kappa(Y-\ell_i)
=
-P_\kappa(X-j_i).
\]
Hence
\[
\boxed{
C(y)=-C(x).
}
\tag{5}
\]

Combining (1) and (5),
\[
T_*
=
-2C(x),
\]
so
\[
\boxed{
C(x)=-T_*/2,
\qquad
C(y)=T_*/2.
}
\tag{6}
\]

Thus the absolute exact score is **not free** on the double-reflection lane:
the already-fixed exact translation determines both endpoint scores.

C08's uniform exact pair-score theorem says that at the fixed exact
four-root level \(h\), one prescribed exact upper pair score supports only
\[
M^{o(1)}
\]
physical center records, uniformly in the score. Therefore
\[
\boxed{
\#\{
(x,y):
\text{fixed }h,\ T_*,
\text{ double reflection}
\}
\le M^{o(1)}.
}
\tag{7}
\]

So the simultaneous reflection carrier is target-safe and cannot support a
power-rich fixed-target rank-drop fibre.

---

## 1. Equality of the two target gaps

The reflection theorem is a statement about the same two moving center
anchors \(X,Y\) against one literal fixed target chord.

For the left target,
\[
Y=2r_L-X.
\]
For the right target,
\[
Y=2r_R-X.
\]
Subtracting gives
\[
2(r_L-r_R)=0.
\]
In characteristic zero,
\[
r_L=r_R.
\]

Thus if the two fixed targets have different literal gaps, the
double-reflection branch is empty before any score argument.

---

## 2. Oddness makes the center scores opposite

After (4), the reflected gaps satisfy
\[
\ell_i=2r-j_i.
\]
Therefore
\[
Y-\ell_i
=
j_i-X.
\]

The depressed cubic is odd:
\[
P_\kappa(-u)=-P_\kappa(u).
\]
Hence
\[
\begin{aligned}
C(y)
&=
P_\kappa(j_1-X)+P_\kappa(j_2-X)\\
&=
-P_\kappa(X-j_1)-P_\kappa(X-j_2)\\
&=
-C(x).
\end{aligned}
\]

No modular reduction is used here.  This is a literal
characteristic-zero identity.

---

## 3. Fixed translation kills the remaining absolute score

The CP89/CP90 terminal branch already fixes
\[
T_*=C(y)-C(x).
\]
Together with
\[
C(y)=-C(x),
\]
this gives (6).

Thus the double-reflection branch automatically supplies the absolute score
which CP90 otherwise needs as the sixth coordinate.

There is no separate absolute-score dispersion problem on this lane.

---

## 4. Physical fibre

The uniform exact pair-score theorem gives, for every exact integer \(S\),
\[
\#\{r:
t(r)=h,\ C(r)=S\}
\le M^{o(1)}.
\]

Apply it with
\[
S=-T_*/2
\]
to the first center and
\[
S=T_*/2
\]
to the second.

If either half-score is not an allowed exact integer score, the lane is
empty. Otherwise each endpoint has subpower multiplicity, hence so does the
ordered center pair.

All fixed p-row, q-column, role, target, root-private and exact-lift
conditions only delete candidates.

---

## 5. Mixed identity/reflection is empty on the clean positive tail

The one-port translated-coincidence classification also has the trivial
identity branch
\[
Y=X,\qquad \ell=j.
\]

Suppose one port is identity and the other is a nontrivial reflection.
Then
\[
Y=X
\]
and
\[
Y=2r-X,
\]
so
\[
X=r.
\]

But the reflection carrier also requires
\[
(X-r)^2=wz.
\]
Hence
\[
wz=0.
\]

On the physical retained one-sign positive tail the fixed target chord has
\[
z,w>0,
\]
so
\[
wz\ne0.
\]

Therefore the mixed identity/reflection branch is empty on the live chart.
If one works before the positive-tail deletion, \(wz=0\) is a finite
target-zero/standard-degenerate lane and is routed to the existing chart
exception ledger.

---

## 6. Rank-drop ledger update

C08 splits true fixed-target rank drop into:

1. one-port local degeneration \(J_LJ_R=0\);
2. label-only tangency \(h_x\parallel h_y\);
3. score-coupled tangency
   \[
   \alpha_x-\alpha_y
   \in\operatorname{span}\{h_x,h_y\}.
   \]

The one-port reflection theorem identifies the only nontrivial
positive-dimensional translated-coincidence carrier on a single clean port.

This checkpoint shows:

\[
\boxed{
\text{reflection on both ports}
\Longrightarrow
M^{o(1)}
\text{ physical center pairs at fixed }T_*\ne0.
}
\tag{8}
\]

Thus a genuinely power-rich two-port rank-drop component cannot be built by
simply taking the known reflection carrier on both shores.

The remaining high-value cases are:

- one port lies on its local/reflection exceptional locus while the other
  port supplies a score-coupled tangency;
- both ports are locally immersive and the pair lies on the genuine
  label-only or score-coupled tangency surface without reducing to the
  one-port reflection.

These are now the only two-port tangency mechanisms requiring new
classification.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.
