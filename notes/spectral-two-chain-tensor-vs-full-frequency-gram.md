# Spectral branch — two-chain tensor trace and the full-frequency Gram projection obstruction

**Branch:** \`research/spectral-signed-positive-transfer\`  
**Status: PROVED exact tensorization + explicit physical counterexample to the naive all-\(\delta\) subkernel identification. The unrestricted scalar eighth remains OPEN.**

The newest main-integrator chain has already removed the former normalization
gates:

- the complete overlapping weighted cycle family is a lawful weighted
  Hilbert space;
- one-cycle and pair-cycle incidence preserve the original scalar products
  exactly;
- the root-scale globally root-injective all-\(\delta\) physical Gram has
  operator norm \(M^{o(1)}n^{-1}\);
- arbitrary literal B09/carry/role decorations are allowed as Hilbert
  contractions.

A tempting final step is therefore:

> tensor the two one-chain B09 traces and identify every local tensor
> transfer with a subkernel of the all-\(\delta\) covariance relation.

The tensorization is exact.  The subkernel identification is false.

An existing genuine 16-root parallel-ladder fixture gives a direct
counterexample even when

- the horizontal and vertical exact cubic increments are both divisible by
  the same native prime;
- all eight roots in the ladder cell are distinct modulo that prime;
- all four chord states lie in one native score row;
- the exact full raw-moment curl is zero.

What fails is precisely the additional full-frequency Gram projector:
the alternate pair-score \(T\) and potential-product \(\Phi\Phi\) invariants
do not match.

Thus the newest spectral P0 is not a representation or normalization gap.
It is:

\[
\boxed{
\text{prove that enough of the centered two-chain B09 trace survives the
genuine }(\gamma,r,s)\text{ Gram projection}.
}
\]

---

## 1. Exact two-chain tensor trace

For one retained weighted chain family, main proves
\[
S(\chi)
=
\operatorname{tr}(R_\chi L_\chi)^k,
\tag{1}
\]
where \(R_\chi,L_\chi\) act on the original weighted physical edge-state
space and retain the literal alternating B09 phase.

For two chain families \(L,R\),
\[
S_L(\chi)S_R(\chi)
=
\operatorname{tr}(R_{\chi,L}L_{\chi,L})^k\,
\operatorname{tr}(R_{\chi,R}L_{\chi,R})^k.
\]

Using
\[
\operatorname{tr}(A^k)\operatorname{tr}(B^k)
=
\operatorname{tr}\bigl((A\otimes B)^k\bigr),
\]
we obtain the exact identity
\[
\boxed{
S_L(\chi)S_R(\chi)
=
\operatorname{tr}
\left(
\bigl[
(R_{\chi,L}L_{\chi,L})
\otimes
(R_{\chi,R}L_{\chi,R})
\bigr]^k
\right).
}
\tag{2}
\]

Hence the natural state of the two-chain signed quantity is an ordered pair
of physical edge states
\[
(e,e').
\]

This is exactly the state type used by the weighted pair-cycle incidence
theorem.  No chain-copy map is needed.

The global alternating principal excess is therefore
\[
\boxed{
\mathcal P-\frac{S_L(\mathbf1)S_R(\mathbf1)}{p-1}
=
\frac1{p-1}
\sum_{\chi\ne\mathbf1}
\operatorname{tr}(T_\chi^k),
}
\tag{3}
\]
with
\[
T_\chi
:=
(R_{\chi,L}L_{\chi,L})
\otimes
(R_{\chi,R}L_{\chi,R}).
\tag{4}
\]

Equation (3) retains one physical character and the original chain weights
exactly once.

---

## 2. Why tensorization alone is not enough

The root-injective all-\(\delta\) operator is not the adjacency operator of
arbitrary endpoint-sharing tensor transfers.

After the genuine shared
\[
(\gamma,r,s)
\]
orthogonality, an input/output pair in the full-frequency Gram must satisfy
the alternate-pair equations
\[
T(U_0)=T(V_0)=T(U_1)=T(V_1)=:C
\tag{5}
\]
and
\[
\Phi(U_0)\Phi(V_0)
=
\Phi(U_1)\Phi(V_1).
\tag{6}
\]

Here
\[
T(x,y)=P(x)+P(y),
\qquad
\Phi(x,y)=\phi(x)+\phi(y),
\qquad
\phi(X)=3aX^2+2bX
\]
for
\[
P(X)=aX^3+bX^2+cX+d.
\]

These constraints are stronger than

- sharing graph endpoints;
- lying in the same native row;
- exact equality of the horizontal cubic increment;
- exact zero curl of the raw tag
  \((u-v,u^2-v^2,P(u)-P(v))\).

The last point is important: the raw tag controls **differences** of the
ordinary/quadratic moments along the ladder, while (5)--(6) contain
alternate **pair sums** and their nonlinear product.

There is no formal implication between them.

---

## 3. Existing genuine ladder fixture

Use the exact fixture already recorded in
\`integrator-parallel-ladder-s4-b09-holonomy.md\`:
\[
P(x)=x^3+2x,
\]
with first ladder cell
\[
a=(29,20),\qquad b=(23,13),
\]
\[
a'=(9,15),\qquad b'=(6,21).
\tag{7}
\]

The two parallel chains have horizontal increment
\[
D=-6417
\]
and vertical displacement
\[
\Delta=-19065.
\]

Take
\[
\boxed{p=31.}
\tag{8}
\]

Then
\[
31\mid6417,
\qquad
31\mid19065.
\tag{9}
\]

All eight roots in (7) are distinct modulo \(31\).

Moreover the four chord scores are all congruent:
\[
d(a)\equiv d(b)\equiv d(a')\equiv d(b')
\equiv 8
\pmod{31}.
\tag{10}
\]

Thus the fixture satisfies the strongest naive row-level compatibility one
could ask for:

- both horizontal records are native \(31\)-records;
- both vertical records are native \(31\)-records;
- the whole cell is root-injective modulo \(31\);
- the exact raw-moment curl is zero.

---

## 4. Direct full-frequency Gram test

Use the horizontal record in the first chain as input:
\[
(x,y)=a=(29,20),
\qquad
(x',y')=b=(23,13),
\]
and the horizontal record in the second chain as output:
\[
(u,v)=a'=(9,15),
\qquad
(u',v')=b'=(6,21).
\]

The C01 alternate pairs are
\[
U_0=(x,y')=(29,13),
\]
\[
V_0=(y,x')=(20,23),
\]
\[
U_1=(u',v)=(6,15),
\]
\[
V_1=(v',u)=(21,9).
\tag{11}
\]

For
\[
P(X)=X^3+2X,
\qquad
\phi(X)=3X^2,
\]
direct reduction modulo \(31\) gives

\[
\begin{array}{c|cc}
 & T & \Phi\\
\hline
U_0 & 10 & 23\\
V_0 & 10 & 28\\
U_1 & 6  & 8\\
V_1 & 6  & 16
\end{array}
\pmod{31}.
\tag{12}
\]

Therefore the input and output alternate pair-score invariants disagree:
\[
\boxed{
T(U_0)=T(V_0)=10
\ne
6=T(U_1)=T(V_1).
}
\tag{13}
\]

The potential products disagree as well:
\[
\Phi(U_0)\Phi(V_0)
\equiv
23\cdot28
\equiv24
\pmod{31},
\]
while
\[
\Phi(U_1)\Phi(V_1)
\equiv
8\cdot16
\equiv4
\pmod{31}.
\]

Hence
\[
\boxed{
24\ne4\pmod{31}.
}
\tag{14}
\]

So this genuine root-injective same-row exact ladder transition is **not**
in the full-frequency all-\(\delta\) Gram relation.

No B09 denominator issue is involved in the failure: equations (13)--(14)
already fail before inserting the multiplicative phase.

---

## 5. Consequence: the desired factorization cannot be a support identity

Let
\[
K_{\rm all-\delta}
\]
be the already-proved physical Gram block.

The example above rules out any argument of the form
\[
\boxed{
T_\chi
\text{ is automatically a subkernel of }
K_{\rm all-\delta}.
}
\tag{15}
\]

It also rules out a formal factorization
\[
T_\chi=A_\chi^*K_{\rm all-\delta}A_\chi
\tag{16}
\]
where \(A_\chi\) is merely the identity/incidence map on the existing ladder
states.

Any valid dilation must insert a **nontrivial full-frequency Gram
projection** which enforces (5)--(6).

That projector is the genuine
\[
(\gamma,r,s)
\]
orthogonality from C01.  It is not already implied by the long-ladder
geometry.

---

## 6. Correct decomposition of the remaining task

Let
\[
\Pi_{\rm Gram}
\]
denote, schematically, the orthogonal/full-frequency projection onto the
C01 Gram relation after the \((\gamma,r,s)\) variables are retained in the
lawful order.

Then the two-chain B09 tensor source has two pieces:
\[
T_\chi
=
\Pi_{\rm Gram}T_\chi\Pi_{\rm Gram}
+
\text{off-Gram terms},
\tag{17}
\]
where (17) is schematic unless the shared frequency variables are first
adjoined to the Hilbert space.

The first piece is exactly the one on which the root-injective theorem gives
\[
\boxed{
\|K_{\rm all-\delta}\|
\ll
M^{o(1)}n^{-1}.
}
\tag{18}
\]

The unresolved issue is the lower/coherence side:

> show that the centered scalar/B09 quantity forced by the positive
> long-cycle source has a target-large component in the Gram-projected
> sector, or pay the off-Gram sector by a separate positive/arithmetic
> theorem.

The fixture proves that the off-Gram sector is not empty even on perfectly
valid physical ladders.

---

## 7. Interaction with the centered hard-level kernel

The scalar principal subtraction gives
\[
K^\circ(t,t')
=
R_{t'-t}-\frac{R_tR_{t'}}{R_0}
\]
and, under
\[
d\mu(\alpha)
=
\frac{|S(\alpha)|^4}{R_0}\,d\alpha,
\]
the exact covariance form
\[
\frac{K^\circ(t,t')}{R_0}
=
\mathbb E_\mu
\psi_t(\alpha)\overline{\psi_{t'}(\alpha)}.
\tag{19}
\]

Equation (19) centers the **scalar shift direction**.

The counterexample above shows that scalar centering does not automatically
center/project the independent C01 full-frequency
\[
(\gamma,r,s)
\]
directions.

Thus the proof still contains two logically distinct projections:

1. scalar principal subtraction in \(L^2(\mu)\);
2. physical full-frequency Gram projection enforcing (5)--(6).

They may live in one larger Hilbert dilation, but one cannot be deleted in
favor of the other.

This prevents a double-counting error in which the \(n^{-1}\) all-\(\delta\)
saving is applied to the entire centered ladder source without proving
Gram-sector occupancy.

---

## 8. Strongest current spectral obstruction

All previously suspected polynomial losses are now absent:

- original row/scalar weights: typed;
- overlapping cycle copy load: paid;
- pair-cycle to covariance-state incidence: paid;
- root-scale residue lifting: paid by bank-first injectivity;
- cross-\(\delta\) union degree: \(O(n)\);
- literal B09 / carry / role placement: contractive;
- global principal/nonprincipal B09 split: exact;
- one-chain B09 sum: exact trace;
- two-chain product: exact tensor trace.

The remaining obstruction is therefore exactly

\[
\boxed{
\text{positive centered two-chain mass}
\quad\Longrightarrow\quad
\text{target-large full-frequency Gram-projected mass}.
}
\tag{20}
\]

Or, contrapositively:

\[
\boxed{
\text{large off-Gram centered ladder mass}
\quad\Longrightarrow\quad
\text{a separately payable physical/arithmetic carrier}.
}
\tag{21}
\]

This is strictly narrower than a generic signed-to-positive transfer.

---

## 9. Highest-value successor

The next theorem should keep the shared frequency variables rather than
projecting them away.

A useful target is an exact Hilbert dilation
\[
\mathcal A:
\mathsf H_{\rm pair-cycle}
\longrightarrow
L^2_{\gamma,r,s}\otimes\mathsf H_{\rm cov}
\tag{22}
\]
such that

1. \(\mathcal A\) is contractive with the original pair-cycle weights;
2. \(\mathcal A^*\mathcal A\) splits into a scalar/principal piece plus a
   centered full-frequency Gram piece;
3. the latter is supported on the already-proved all-\(\delta\) relation;
4. the complement of its range has an explicit physical interpretation
   (for example an exact raw-moment / potential degeneracy) rather than an
   anonymous loss.

If such a dilation captures a polynomial fraction of the centered positive
source, (18) supplies the missing one-power contraction immediately.

If not, the range defect of \(\mathcal A\) is the precise inverse object to
attack next.

The unrestricted scalar eighth remains OPEN.
