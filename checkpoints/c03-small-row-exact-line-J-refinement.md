# C03 checkpoint 59 — refine the hard small-row block to the exact \((L,L',J)\) code; generic cells are near-atomic

**Branch:** research/c03-normalization-audit  
**Issue:** #24  
**Status:** PROVED weighted refinement of the C02 exact-line \(L^2\) spread. Scalar eighth remains OPEN on either the signed transform of the generic code or the explicit homogeneous-resonance branch.

C02 proves that a hard small-row dyadic covariance block is \(L^2\)-delocalized in the pair of deterministic B01 exact-line labels
\[
(L,L').
\]

That is not yet the coordinate needed by A01's cofactor chirp: one exact line
\[
L=(k,m,U)
\]
does **not** fix the physical chord gaps. The ordinary defect \(h\) may vary, and
\[
r=\frac{pU-kh}{k-m},
\qquad
j=\frac{pU-mh}{k-m}.
\]

C02 checkpoint 10 supplies exactly the missing refinement. Once one also fixes the nonzero exact potential difference
\[
J=\Psi(q)-\Psi(q'),
\]
the defect pair \((h,h')\), and hence the physical gap pair \((j,r;j',r')\), has only \(M^{o(1)}\) possibilities outside three explicit resonance defects per line.

This checkpoint converts that fibre theorem into a weighted code-collision statement.

## 1. Hard dyadic block

Fix the hard exact level \(t\) and one ordered dyadic live block
\[
N_g\asymp G,
\qquad
N_h\asymp H,
\]
with row-normalized mass
\[
\boxed{
D=D_{G,H}(t)
\ge
n^{2+2\delta-o(1)}
}
\tag{1}
\]
and
\[
GH<n^{1+o(1)}.
\]

Every physical live edge in the block has weight
\[
\asymp \frac1{GH}.
\tag{2}
\]

Assign to each endpoint record its deterministic B01 exact-line label
\[
L=(k,m,U).
\]

For a line \(L\), C02 checkpoint 10 defines an exceptional defect set
\[
\mathcal E(L)
\]
with
\[
\boxed{|\mathcal E(L)|\le3.}
\tag{3}
\]

## 2. Generic versus resonance edge split

Call an ordered physical edge
\[
(q,q')
\]
**generic-line** if
\[
h(q)\notin\mathcal E(L(q)),
\qquad
h(q')\notin\mathcal E(L(q')).
\tag{4}
\]

Let
\[
D_{\rm gen}
\]
be the total row-normalized mass of such edges, and
\[
D_{\rm res}=D-D_{\rm gen}.
\]

Then exactly one of the following holds:

### Generic-majority branch
\[
\boxed{
D_{\rm gen}\ge D/2.
}
\tag{5}
\]

### Homogeneous-resonance branch
\[
\boxed{
D_{\rm res}\ge D/2.
}
\tag{6}
\]

The second branch is explicit: every retained edge has at least one endpoint whose line/defect pair satisfies
\[
\boxed{
h(j^2+jr+r^2+4\kappa)=4t
}
\tag{7}
\]
with \(j,r\) themselves given by the line/defect formula.

Thus no unspecified failure remains in the generic fibre theorem.

## 3. The exact refined code

On the generic-majority branch, attach to each edge the code
\[
\boxed{
\mathcal C(q,q')
=
\bigl(
L(q),L(q'),J(q,q')
\bigr),
}
\tag{8}
\]
where
\[
J(q,q')=\Psi(q)-\Psi(q')\ne0.
\]

C02 checkpoint 10 proves:
\[
\boxed{
(t,J,L,L')\text{ fixed}
\Longrightarrow
M^{o(1)}
\text{ physical record pairs}
}
\tag{9}
\]
under (4).

Therefore one exact refined-code cell contains at most
\[
M^{o(1)}
\]
physical edges.

Using (2), its row-normalized mass obeys
\[
\boxed{
D_{L,L',J}
\ll
\frac{M^{o(1)}}{GH}.
}
\tag{10}
\]

## 4. Refined collision energy

The cells partition the generic edge mass:
\[
\sum_{L,L',J}
D_{L,L',J}
=
D_{\rm gen}.
\]

By (10),
\[
\begin{aligned}
\sum_{L,L',J}D_{L,L',J}^2
&\le
\left(
\max_{L,L',J}D_{L,L',J}
\right)
D_{\rm gen}
\\
&\ll
\boxed{
M^{o(1)}
\frac{D_{\rm gen}}{GH}.
}
\end{aligned}
\tag{11}
\]

Hence the effective exact-code support is
\[
N_{\rm eff}^{L,L',J}
:=
\frac{D_{\rm gen}^2}
{\sum D_{L,L',J}^2}
\]
and
\[
\boxed{
N_{\rm eff}^{L,L',J}
\gg
M^{-o(1)}
D_{\rm gen}\,GH.
}
\tag{12}
\]

On the generic-majority branch,
\[
D_{\rm gen}\ge D/2,
\]
so
\[
\boxed{
N_{\rm eff}^{L,L',J}
\ge
n^{2+2\delta-o(1)}GH.
}
\tag{13}
\]

This is stronger by an \(n^2\)-scale factor than the coarse line-pair support lower
\[
n^{2\delta-o(1)}GH.
\]

## 5. The refined code recovers the A01 physical gap pair up to subpower multiplicity

For fixed
\[
(t,J)
\]
C02 gives only \(M^{o(1)}\) possible defect pairs
\[
(h,h').
\tag{14}
\]

For one fixed line/defect pair,
\[
r=\frac{pU-kh}{k-m},
\qquad
j=\frac{pU-mh}{k-m}
\tag{15}
\]
are fixed exactly.

Thus
\[
\boxed{
(L,L',J)
\Longrightarrow
M^{o(1)}
\text{ possible physical gap quadruples }
(j,r;j',r').
}
\tag{16}
\]

Moreover, outside the resonance menu, each fixed line/defect has only \(M^{o(1)}\) record lifts.

Therefore the refined code is a legitimate bounded-charge interface to any later transform whose arithmetic index is the actual chord gap, including A01's complete cofactor-chirp frame.

This is the coordinate-typing repair absent from the coarse line-pair \(L^2\) theorem.

## 6. What (16) does not yet prove

The A01 chirp phase also depends on the physical endpoint coordinate, not only on the gap.

The exact complete-field orthogonality
\[
q_j(y)-q_k(y)
=
(j-k)(3ay+a(j+k)+b)
\]
is a theorem about the pair
\[
(j,y).
\]

Equation (16) supplies the correct \(j\)-typing but does **not** make the physical endpoint coefficient separable in \(j\) and \(y\).

Thus A01's rank-one chirp obstruction is not bypassed merely by the large support (13).

The next signed theorem must use the refined-code \(L^2\) mass (11), not just its support cardinality.

## 7. The homogeneous-resonance branch is now isolated exactly

If (6) holds, at least half the hard block mass has one endpoint satisfying its line-specific cubic resonance
\[
\mathcal R_{p,t,k,m,U}(h)=0.
\]

For fixed line there are only three such \(h\)'s, but the line itself varies.

At a resonant line/defect,
\[
3jS^2=3rT^2,
\tag{17}
\]
so the physical record lies on a homogeneous binary norm cone.

This is precisely the branch on which a single exact line may carry linear physical mass.

It should therefore be attacked as a structured conic/matching branch, not fed into the generic chirp estimate.

## 8. Exact successor split

### Generic-majority branch

Prove a row-conditioned signed estimate whose input norm is
\[
\sum_{L,L',J}D_{L,L',J}^2.
\]

Because (16) recovers the true gap pair with subpower multiplicity, the only remaining obstruction is endpoint nonseparability. A viable theorem must combine:

- the exact \(J\)-potential difference;
- the actual gap pair;
- and the reciprocal row weights

before using cofactor chirp orthogonality.

### Resonance-majority branch

Exploit
\[
jS^2=rT^2
\]
together with the primitive line equation
\[
kj-mr=pU.
\]

Classify when the homogeneous cone admits a large physical subset across many exact lines. The A08 affine matching examples are the mandatory negative control.

## 9. Verdict

**PROVED:** on the generic part, the exact
\[
(L,L',J)
\]
code is near-atomic and \(L^2\)-delocalized at scale
\[
DGH.
\]

**PROVED:** this code recovers the true A01 gap pair up to \(M^{o(1)}\) ambiguity.

**EXPLICIT ALTERNATIVE:** at least half the block lies on the line-specific homogeneous norm resonance.

No global STATUS.md or HANDOFF.md edit is made.
