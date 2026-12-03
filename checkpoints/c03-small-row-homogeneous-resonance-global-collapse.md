# C03 checkpoint 60 — the line-specific homogeneous resonance collapses globally to \(M^{o(1)}\) gap pairs and \(nM^{o(1)}\) records

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED global collapse of the resonance alternative from checkpoint 59. Scalar eighth remains OPEN, but a resonance-majority hard block now forces an explicit large reciprocal-mass inequality on the opposite side.

Checkpoint 59 split the hard small-row block into:

1. a generic exact \((L,L',J)\) near-atomic branch;
2. a branch where at least one endpoint satisfies its B01 line-specific homogeneous norm resonance.

The second branch looks line-dependent because every exact line has up to three exceptional defects. Globally, however, the resonance equation is much more rigid.

For the depressed cubic,
\[
\boxed{
h(j^2+jr+r^2+4\kappa)=4t,
\qquad
h=j-r,
}
\tag{1}
\]
and the exact level becomes
\[
\boxed{
jS^2=rT^2.
}
\tag{2}
\]

At one fixed nonzero exact level \(t\), equations (1)--(2) imply:

\[
\boxed{
\#\{(j,r)\text{ resonant physical gap pairs}\}
=
M^{o(1)}.
}
\tag{3}
\]

Consequently the entire resonant record set at level \(t\) has size only

\[
\boxed{
|\mathcal R_{\rm hom}(t)|
\le
nM^{o(1)}.
}
\tag{4}
\]

Thus a resonance-majority covariance block is a small-carrier/high-neighbour-load phenomenon, not a broad exact-line phenomenon.

## 1. The defect belongs to a global divisor menu

Clear the fixed denominator of \(\kappa\) once and absorb it into the \(M^{o(1)}\) divisor convention.

Equation (1) shows
\[
h\mid C_P\,t
\tag{5}
\]
for one fixed nonzero integer \(C_P\) depending only on the cubic normalization.

Since \(t\) has polynomial height,
\[
\boxed{
\#\{h:\text{resonance}\}
\le
M^{o(1)}.
}
\tag{6}
\]

This is a **global** statement. The union over all varying B01 exact lines does not create new defect values.

## 2. Homogeneous norm forces a square ratio

On a physical record the pair-sums
\[
S=A+B,\qquad T=C+D
\]
are positive.

Equation (2) with \(jr\ne0\) therefore forces
\[
jr>0.
\]

Write
\[
d=\gcd(|j|,|r|),
\qquad
|j|=da,\qquad |r|=db,
\qquad
\gcd(a,b)=1.
\]

Then
\[
aS^2=bT^2.
\tag{7}
\]

Because \((a,b)=1\), every prime valuation in \(a\) and \(b\) is even. Hence
\[
\boxed{
a=u^2,\qquad b=v^2
}
\tag{8}
\]
for coprime positive integers \(u,v\).

The common sign of \(j,r\) may be absorbed into one sign
\[
\sigma\in\{\pm1\},
\]
so
\[
\boxed{
j=\sigma d u^2,
\qquad
r=\sigma d v^2.
}
\tag{9}
\]

Equation \(h=j-r\) becomes
\[
\boxed{
h=\sigma d(u^2-v^2).
}
\tag{10}
\]

## 3. Fixed \(h\) leaves only divisor-many gap pairs

Fix one nonzero resonance defect \(h\).

From (10),
\[
d\mid |h|.
\]

For one divisor \(d\), put
\[
N=\frac{|h|}{d}.
\]

Then
\[
|u^2-v^2|=N,
\]
so
\[
|u-v|\,|u+v|=N.
\tag{11}
\]

The number of factor pairs of \(N\) is
\[
M^{o(1)}.
\]

Each factor pair determines \(u,v\) up to the bounded sign/parity choices.

Therefore
\[
\boxed{
h\text{ fixed}
\Longrightarrow
\#\{(j,r)\}
\le
M^{o(1)}.
}
\tag{12}
\]

Combining with the divisor menu (6) proves (3).

The zero-defect case \(h=0\) is outside the live B01 generic line chart and is already a separately paid degeneracy.

## 4. One resonant gap pair contains at most \(n\) physical records

Fix one resonant gap pair
\[
(j,r).
\]

Equation (7)--(9) gives, with \(S,T>0\),
\[
uS=vT.
\]

Because \((u,v)=1\),
\[
\boxed{
S=vL,\qquad T=uL
}
\tag{13}
\]
for one positive rational/integer parameter \(L\) with only bounded denominator coming from parity.

For a physical record, the first chord endpoints are
\[
A=\frac{S+j}{2},
\qquad
B=\frac{S-j}{2}.
\]

Thus choosing one physical endpoint \(A\in A\) determines \(S\), hence \(L\), and then all four endpoints
\[
A,B,C,D
\]
are fixed.

Therefore
\[
\boxed{
(j,r)\text{ fixed}
\Longrightarrow
\#\{\text{physical records}\}
\le n.
}
\tag{14}
\]

Restricting to the actual sparse set, exact rows, first-prime core, endpoint-disjoint support, or further B01/A02 labels only decreases this count.

Combining (3) and (14) gives (4).

## 5. Weighted resonant mass on a dyadic row side

Return to the checkpoint-59 dyadic block
\[
N_g\asymp G,\qquad N_h\asymp H.
\]

Let
\[
\mathcal R_{\rm hom}^G(t)
\]
be the resonant records on the \(G\)-side.

Every such record has reciprocal row weight
\[
\asymp G^{-1}.
\]

By (4),
\[
\boxed{
R_G^{\rm hom}
:=
\sum_{q\in\mathcal R_{\rm hom}^G(t)}
\frac1{N_{g(q)}}
\ll
M^{o(1)}
\frac nG.
}
\tag{15}
\]

Similarly
\[
\boxed{
R_H^{\rm hom}
\ll
M^{o(1)}
\frac nH.
}
\tag{16}
\]

Let the full reciprocal masses of the two dyadic record sides be
\[
A_G,\qquad A_H.
\]

The edge mass with a resonant \(G\)-endpoint is at most
\[
R_G^{\rm hom}A_H,
\]
and with a resonant \(H\)-endpoint at most
\[
R_H^{\rm hom}A_G.
\]

Therefore the whole resonance edge mass satisfies
\[
\boxed{
D_{\rm res}
\ll
M^{o(1)}
\left(
\frac nG A_H
+
\frac nH A_G
\right).
}
\tag{17}
\]

## 6. Consequence of resonance-majority

If checkpoint 59's resonance alternative holds,
\[
D_{\rm res}\ge D/2,
\]
then (17) forces at least one of
\[
\boxed{
A_H
\gg
M^{-o(1)}
\frac{DG}{n},
}
\tag{18}
\]
or
\[
\boxed{
A_G
\gg
M^{-o(1)}
\frac{DH}{n}.
}
\tag{19}
\]

Using the hard block lower
\[
D\ge n^{2+2\delta-o(1)},
\]
this becomes
\[
\boxed{
A_H
\ge
n^{1+2\delta-o(1)}G
}
\tag{20}
\]
or
\[
\boxed{
A_G
\ge
n^{1+2\delta-o(1)}H.
}
\tag{21}
\]

Thus resonance-majority forces a quantitatively massive opposite-side reciprocal record population.

## 7. Comparison with the five-thirds threshold

If, for example,
\[
G\ge n^{2/3-2\delta+\eta}
\]
for fixed \(\eta>0\), then (20) implies
\[
A_H\ge n^{5/3+\eta-o(1)}.
\]

Likewise with \(G,H\) interchanged.

Therefore on row scales above
\[
n^{2/3-2\delta}
\]
the homogeneous-resonance majority automatically lies in C01's five-thirds high-mass regime.

It is not paid merely by this observation, but it has been transferred from a line/conic problem into the already-isolated high-mass branch.

For smaller \(G,H\), equations (20)--(21) are still a stronger mass constraint than the generic hard-level lower and should be combined with C02's density-core / phase-lift spread rather than with another conic fibre theorem.

## 8. Sharpness

The \(O(n)\) count in (14) is qualitatively sharp: a homogeneous rational line of the conic can carry a linear physical matching as the scaling parameter \(L\) varies.

Thus one should not seek a subpower record count for a fixed resonant gap pair.

The gain is instead:

- only \(M^{o(1)}\) resonant gap pairs exist globally at fixed \(t\);
- hence the full resonance carrier has only \(nM^{o(1)}\) records;
- a hard covariance mass on that carrier forces the opposite side to be extremely heavy.

This is consistent with the mandatory A08 linear matching controls.

## 9. Updated small-row split

The hard small-row block now has two explicit successors.

### Generic branch
A near-atomic
\[
(L,L',J)
\]
code with collision norm
\[
\sum D_{L,L',J}^2
\ll
M^{o(1)}D/(GH),
\]
and bounded-charge recovery of the actual gap pair.

### Resonance branch
A carrier of at most
\[
nM^{o(1)}
\]
records on one side, forcing
\[
A_{\rm opposite}
\gg
DG/n
\quad\text{or}\quad
DH/n.
\]

No further classification of the homogeneous conic is needed merely to localize the obstruction.

## 10. Verdict

**PROVED:** all line-specific homogeneous resonances at fixed \(t\) use only \(M^{o(1)}\) exact gap pairs.

**PROVED:** the total physical resonance carrier has size \(nM^{o(1)}\).

**PROVED:** resonance-majority forces the explicit opposite-side mass inequalities (18)--(21).

No global STATUS.md or HANDOFF.md edit is made.
