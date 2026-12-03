# C04 checkpoint 50 — native same-carry private fans feed the physical graph half-label energy with no shared-row hypothesis

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED weighted transfer lemma / exact remaining hypotheses. Scalar eighth remains OPEN.

Main now supplies, for almost all of the original super-fifth same-\(t\) cross-plane mass, two distinct score planes carrying private same-carry record fans
\[
\mathcal F_L,\mathcal F_R,
\qquad
|\mathcal F_L|,|\mathcal F_R|\gg n^{\delta-\eta},
\]
with all underlying roots and signed \(P\)-score residues mutually separated.

The owner-routing question is whether C04's literal graph-voltage / one-character machinery can act on this source **without** silently replacing the native graph by an old A05/C08 local graph.

The answer is yes at the label-energy level.

The corrected C04 checkpoint 48 gives the physically typed half-label
\[
\Lambda(q,r)
=
(H_{\rm gr}(q,r),Q_{\rm phys}(q,r)),
\]
where
\[
H_{\rm gr}
=
W_{\rm gr}(c,d)-W_{\rm gr}(c',d')
\]
and, after the legitimate reorientation of the negative crossed leg,
\[
Q_{\rm phys}
=
\theta(c,d)\theta(c',d')
\]
up to the fixed row gauge.

On the genuine CP47 clean chart, fixing one endpoint record and one value of \(\Lambda\) leaves only \(M^{o(1)}\) possible opposite endpoint records across **all** old score rows. Hence every half-label class is a bipartite graph of degree
\[
\Delta=M^{o(1)}.
\]

This checkpoint proves the exact weighted consequence for the new private fans and isolates the only remaining losses.

---

## 1. No shared old row or extra anchor is required

Let
\[
L\subseteq \mathcal F_L,
\qquad
R\subseteq \mathcal F_R
\]
be any retained collections of exact-\(t\) records.

Let
\[
E\subseteq L\times R
\]
be the actual crossed-record pairs that lie on the CP47 generic graph-voltage chart.

No assumption is made that records in \(L\), or records in \(R\), share an old A01 score row.

For
\[
q=(c,c')\in L,
\qquad
r=(d,d')\in R,
\]
the two native crossed legs are
\[
(c,d),\qquad(d',c').
\]
The full source record \(q\) already fixes both source ports.

Therefore, once
\[
\Lambda(q,r)=(H,Q)
\]
is fixed, C04 CP48 plus the all-boundary single-port graph-voltage/phase fibre theorem bounds the number of possible \(r\) by
\[
M^{o(1)}.
\]
The same statement holds after interchanging \(L\) and \(R\).

Thus for each label \(\lambda=(H,Q)\),
\[
E_\lambda
=
\{(q,r)\in E:\Lambda(q,r)=\lambda\}
\]
has
\[
\boxed{
\Delta(E_\lambda)\le \Delta=M^{o(1)}
}
\tag{1}
\]
on both bipartite sides.

This uses the **full source record**, not a shared graph anchor.

So the new mainline fan source does **not** fail because its alternatives lack a common old row.

---

## 2. Weighted matching-cover lemma

Assign arbitrary nonnegative vertex weights
\[
a_q\ge0\quad(q\in L),
\qquad
b_r\ge0\quad(r\in R).
\]
For each physical half-label define
\[
\rho_\lambda
=
\sum_{(q,r)\in E_\lambda}a_qb_r.
\]
Also set
\[
P
=
\sum_{\lambda}\rho_\lambda
=
\sum_{(q,r)\in E}a_qb_r,
\]
and
\[
A_2=\sum_{q\in L}a_q^2,
\qquad
B_2=\sum_{r\in R}b_r^2.
\]

By (1), König edge-colouring decomposes each \(E_\lambda\) into at most \(\Delta\) matchings.

For one matching \(\mathcal M\),
\[
\sum_{(q,r)\in\mathcal M}a_qb_r
\le
\left(\sum_{q\in L}a_q^2\right)^{1/2}
\left(\sum_{r\in R}b_r^2\right)^{1/2}
=
\sqrt{A_2B_2}.
\]
Therefore
\[
\boxed{
\rho_\lambda
\le
\Delta\sqrt{A_2B_2}.
}
\tag{2}
\]

Multiplying (2) by \(\rho_\lambda\) and summing over labels gives
\[
\boxed{
\sum_\lambda \rho_\lambda^2
\le
\Delta\sqrt{A_2B_2}\,P.
}
\tag{3}
\]

This is the exact weighted native-half-label collision theorem for the two private same-carry fans.

No row population has been replaced by an unweighted count in (3).

---

## 3. Effective-size form

If the generic crossed graph carries a positive proportion of the full product weight,
\[
P
\asymp
A_1B_1,
\qquad
A_1=\sum_{q\in L}a_q,
\quad
B_1=\sum_{r\in R}b_r,
\]
define effective weighted fan sizes
\[
K_L^{\rm eff}
=
\frac{A_1^2}{A_2},
\qquad
K_R^{\rm eff}
=
\frac{B_1^2}{B_2}.
\]
Then (3) becomes
\[
\boxed{
\frac{\sum_\lambda\rho_\lambda^2}{P^2}
\ll
\frac{M^{o(1)}}{\sqrt{K_L^{\rm eff}K_R^{\rm eff}}}.
}
\tag{4}
\]

Thus a polynomial effective fan on both sides gives a genuine power saving in the exact physical \((H_{\rm gr},Q_{\rm phys})\) collision energy.

This is precisely the native \((+\xi,\chi)\otimes(-\xi,\chi)\) spectrum from CP47/48; no new projector or second character is introduced.

---

## 4. Unweighted consequence for the new mainline private fans

Take
\[
a_q=b_r=1.
\]
If
\[
|L|=K_L,\qquad |R|=K_R,
\]
and the CP47 generic crossed graph satisfies
\[
|E|\gg K_LK_R,
\]
then
\[
A_2=K_L,\qquad B_2=K_R,\qquad P\asymp K_LK_R.
\]
Equation (3) gives
\[
\boxed{
\sum_\lambda |E_\lambda|^2
\le
M^{o(1)}K_L^{3/2}K_R^{3/2}.
}
\tag{5}
\]
Equivalently,
\[
\boxed{
\frac{\sum_\lambda |E_\lambda|^2}{|E|^2}
\ll
\frac{M^{o(1)}}{\sqrt{K_LK_R}}.
}
\tag{6}
\]

For the new support theorem
\[
K_L,K_R\gg n^{\delta-\eta},
\]
so a dense generic crossed graph would yield
\[
\boxed{
\frac{\sum_\lambda |E_\lambda|^2}{|E|^2}
\le
n^{-(\delta-\eta)+o(1)}.
}
\tag{7}
\]

Thus the private-fan source is already strong enough to force polynomial physical graph-label dispersion.

---

## 5. What the support theorem does and does not supply

The new same-carry fan theorem supplies:

1. the same genuine nonzero integer \(t\) on both sides;
2. two distinct true score planes;
3. polynomially many private records on each side;
4. mutual root and signed-score separation;
5. the original distinguished cross-plane pair inside the same construction.

Those are exactly the physical prerequisites for forming the native opposite-B09 crossed legs.

It does **not** yet supply either of the following quantitative statements.

### 5.1 Generic crossed-edge density

The theorem does not explicitly say that a positive proportion of
\[
\mathcal F_L\times\mathcal F_R
\]
lies on every denominator/nonzero chart used by CP47/f5ffde11.

If the generic graph is sparse, the mass has concentrated on a concrete chart-failure algebraic locus. That is now a sharply stated alternative, rather than a vague graph mismatch.

### 5.2 Weighted effective fan size

The support theorem is intentionally unweighted.

The newly constructed alternatives need not inherit the original distinguished records' old A01 row weights. Hence it does **not** imply
\[
K_L^{\rm eff},K_R^{\rm eff}\gg n^{\delta-\eta}.
\]

This is the real normalization interface.

The correct weighted target is not “all alternatives have the same row” but the weaker statement
\[
\boxed{
\frac{(\sum a_q)^2}{\sum a_q^2}
\gg n^{\delta_1},
\qquad
\frac{(\sum b_r)^2}{\sum b_r^2}
\gg n^{\delta_1}
}
\tag{8}
\]
for some fixed \(\delta_1>0\), on a positive portion of the native fan mass.

Once (8) and generic crossed-edge density hold, (4) gives the required physical half-label power saving immediately.

---

## 6. Exact obstruction if weight delocalization fails

Failure of (8) means the natural scalar mass of a polynomial-size private fan is concentrated on only
\[
n^{o(1)}
\]
effective records on one side.

Equivalently, there is a heavy old-row / heavy-record subfamily carrying a fixed power fraction of the fan weight.

This is a concrete inverse statement and is strictly stronger information than “the alternatives do not share an old row”.

So the next branch is a genuine dichotomy:

1. **weight-delocalized fan:** apply (4) and obtain a physical \((H_{\rm gr},Q_{\rm phys})\) collision saving;
2. **weight-concentrated fan:** extract the heavy old-row/record subfamily and feed it back to the existing harmonic-row / exact-\(t\) active-row inverse machinery.

No local graph-voltage theorem is missing on the first branch.

---

## 7. Successor

The highest-value next calculation is now quantitative and global:

- attach the **natural original row amplitudes** to the two private same-carry fans;
- prove a weighted generic-edge lower bound \(P\) or identify the exact CP47 chart-failure locus carrying the missing mass;
- dyadically split by effective vertex weight.

If both effective sizes are polynomial, checkpoint 50 pays the native graph-label collision.

If not, record the resulting heavy-row inverse and hand it directly to the active-row/harmonic-load branch.

Do not demand a common old row from the support theorem; that is stronger than necessary.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
