# C02 checkpoint 12 — canonical same-first-line lane splits into fixed-\(J\) Hilbert thinness or second-lift spread

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED reduction of main's remaining canonical C-lane. Scalar eighth remains open.

Main's corrected canonical partition removes equal full labels
\[
(a,U,V)
\]
at Hilbert-diagonal scale and leaves three cross-label lanes.  The third lane is

\[
a(q)=a(q'),\qquad
U(q)=U(q'),\qquad
V(q)\ne V(q').
\tag{C}
\]

Thus both records lie on one canonical **exact first line**
\[
L=(a,U).
\]

Checkpoints 10--11 apply directly to this lane with the primitive line
direction
\[
(k,m)=(1,a).
\]
They give a sharp alternative:

1. off a three-defect homogeneous resonance, every fixed \(J\) block of
   lane C is Hilbert-diagonal after direct-summing all first lines;
2. on the three-defect resonance, any large physical fibre must spread over
   many exact second lifts \(V\), because one full label \((a,U,V)\) is
   already divisor-thin by the integrated C04 full-label theorem.

So the unresolved same-first-line lane is precisely a
**\(J\)-spread or \(V\)-spread problem**.

## 1. Canonical first line is a B01 exact line

For one cleaned first-prime record,
\[
j=x-y,\qquad j'=z-w,
\]
and main's canonical state uses
\[
a\equiv j(j')^{-1}\pmod p,
\]
\[
U=\frac{j-aj'}p,\qquad
V=\frac{q'-aq}p.
\]
The exact first-line equation is
\[
\boxed{
j-aj'=pU.
}
\tag{1}
\]
This is checkpoint 10 with
\[
k=1,\qquad m=a.
\]
On the off-diagonal-capable branch main already has
\[
a\ne1,\qquad U\ne0.
\tag{2}
\]

Writing
\[
h=j-j',
\]
(1) gives
\[
\boxed{
j'=\frac{h-pU}{a-1},
\qquad
j=\frac{ah-pU}{a-1}.
}
\tag{3}
\]
Thus the two chord gaps are fixed by \((p,a,U,h)\).

## 2. Three-defect resonance menu for one canonical first line

Fix
\[
(p,t,a,U),\qquad t\ne0.
\]
Checkpoint 10 gives a genuine cubic resonance polynomial in \(h\).
Specializing \(k=1,m=a\), its leading coefficient is
\[
a^2+a+1>0.
\]
Therefore there is a set
\[
\boxed{
\mathcal E_{p,t,a,U}\subset\mathbb Z,
\qquad
|\mathcal E_{p,t,a,U}|\le3,
}
\tag{4}
\]
such that for every
\[
h\notin\mathcal E_{p,t,a,U},
\]
the physical record fibre with fixed
\[
(p,t,a,U,h)
\]
has size
\[
\boxed{M^{o(1)}.}
\tag{5}
\]

For \(h\in\mathcal E\), the binary norm becomes homogeneous and may carry
linear physical mass.  Checkpoint 11 shows that each such fibre has one
fixed native graph gap and hence projects to a matching in the simple A05
graph.

## 3. Fixed \(t,J\) leaves divisor-many defect pairs

For two same-level records, let
\[
\Psi_t(h)
=
\frac{h^4+4\kappa h^2-4th}{3},
\qquad
J=\Psi_t(h)-\Psi_t(h').
\]
For \(J\ne0\),
\[
\delta=h-h'\mid3J
\]
and, after fixing \(t,J,\delta\), the relation is a genuine cubic in \(h\).
Hence
\[
\boxed{
\#\{(h,h'):
\Psi_t(h)-\Psi_t(h')=J\}
=
M^{o(1)}.
}
\tag{6}
\]

## 4. Fixed first line + fixed \(J\) has subpower nonresonant physical pairs

Fix
\[
(p,t,a,U,J),\qquad J\ne0,
\]
and restrict lane C to
\[
h,h'\notin\mathcal E_{p,t,a,U}.
\]
By (6), there are only \(M^{o(1)}\) defect pairs.  By (5), each defect
has only \(M^{o(1)}\) physical records on the first line.  Therefore
\[
\boxed{
\#\{(q,q'):
\begin{array}{l}
(a(q),U(q))=(a(q'),U(q'))=(a,U),\\
D(q)=D(q')=t,\quad J(q,q')=J,\\
h(q),h(q')\notin\mathcal E_{p,t,a,U}
\end{array}
\}
\le M^{o(1)}.
}
\tag{7}
\]

Imposing \(V(q)\ne V(q')\), endpoint-disjointness, row colors, A02 codes or
root privacy only deletes pairs.

## 5. Weighted Hilbert bound and free direct sum over first lines

Let \(w_q\ge0\) be arbitrary physical record amplitudes, including genuine
row-normalized amplitudes.

For fixed
\[
(p,t,a,U,J)
\]
let \(E_{a,U,J}^{\rm nr}\) be the unordered pair graph from (7).
Since it has only \(M^{o(1)}\) physical edges, its maximum degree is
\(M^{o(1)}\).  Hence
\[
\sum_{\{q,q'\}\in E_{a,U,J}^{\rm nr}}
w_qw_{q'}
\le
M^{o(1)}
\sum_{q:\,(a(q),U(q))=(a,U)}w_q^2.
\tag{8}
\]

Every physical record has one deterministic canonical first line
\((a,U)\).  Therefore these line spaces are disjoint Hilbert coordinates.
Summing (8) over all \((a,U)\) costs no cardinality factor:
\[
\boxed{
\sum_{a,U}
\sum_{\{q,q'\}\in E_{a,U,J}^{\rm nr}}
w_qw_{q'}
\le
M^{o(1)}
\sum_qw_q^2.
}
\tag{9}
\]

Thus for **one prescribed nonzero \(J\)**, the entire nonresonant same-first-line
C-lane is at the underlying Hilbert diagonal scale.

For a menu \(\mathcal J\),
\[
\sum_{J\in\mathcal J}
\sum_{a,U}
\sum_{\{q,q'\}\in E_{a,U,J}^{\rm nr}}
w_qw_{q'}
\le
|\mathcal J|M^{o(1)}
\sum_qw_q^2.
\tag{10}
\]
The point is not to sum a large \(J\)-menu absolutely, but to identify the
only remaining frequency variable exactly.

## 6. Resonant part is necessarily second-lift rich

Now take one of the at-most-three resonant defects
\[
h\in\mathcal E_{p,t,a,U}.
\]
The integrated C04/C02 full-label theorem proves, on the off-diagonal-capable
branch \(a\ne1,U\ne0\),
\[
\boxed{
\#\{q:(p,t,a,U,V)\text{ fixed}\}
\le M^{o(1)}
}
\tag{11}
\]
globally across all anchors.

Therefore if the resonant \((p,t,a,U,h)\) fibre contains \(R\) physical
records, then its set of second lifts satisfies
\[
\boxed{
\#\{V\}
\ge
R\,M^{-o(1)}.
}
\tag{12}
\]

So the homogeneous norm branch cannot concentrate on a finite second-lift
menu.  Its possible linear mass is genuinely \(V\)-rich.

Because there are at most three resonant \(h\)'s per first line, the entire
resonant part of one line is a union of at most three fixed-gap matchings,
each of which must spread over its actual second-lift values if it is large.

## 7. Exact normal form for main's C-lane

After removing equal full labels, every same-first-line pair with
\(V\ne V'\) is now in exactly one of:

### C1. nonresonant \(J\)-lane
Both defects lie outside \(\mathcal E_{p,t,a,U}\).

For each prescribed \(J\ne0\), (9) is Hilbert-diagonal.  Any large
positive collapse must therefore sum coherently over many exact \(J\)'s.

### C2. homogeneous resonance / second-lift lane
At least one defect lies in the three-value resonance menu.

The graph support is fixed-gap/matching type, while (11)--(12) force any
large physical fibre to use many exact \(V\)'s.

Thus
\[
\boxed{
\text{canonical C-lane}
=
\text{\(J\)-spread nonresonant part}
\ \cup\
\text{\(V\)-spread resonant part}.
}
\tag{13}
\]

This is stronger than the generic statement “same first line but different
second lift remains”: it identifies which exact variable must be retained
before a positive collapse.

## 8. Relation to the other two canonical lanes

Main's corrected partition is:

- A: \(a\ne a'\), hence slope/cofactor-phase separated;
- B: \(a=a'\), \(U\ne U'\), hence first-lift separated;
- C: \(a=a'\), \(U=U'\), \(V\ne V'\).

Checkpoint 12 refines C into C1/C2.  Therefore every unresolved cross-label
pair is now attached to one of the explicit coordinates
\[
\boxed{
\phi(a),\quad U,\quad J,\quad V.
}
\tag{14}
\]

The equal-label diagonal itself is already divisor-thin and paid.

## 9. Successor

The highest-value analytic target is now a **four-lane square function**
that keeps the corresponding coordinate before absolute values:

1. slope-separated A: true cofactor phase \(\phi(a)\);
2. first-lift B: integer \(U\)-frequency;
3. nonresonant same-line C1: exact \(J\)-frequency;
4. resonant same-line C2: exact second-lift \(V\)-frequency.

Checkpoint 12 proves the physical fibres needed for lane C.  It does not
claim the cross-frequency orthogonality required to sum all \(J\) or \(V\)
values.  A01's rank-one chirp obstruction remains mandatory: any analytic
square function must keep the genuine score-row / exact-carry structure.
