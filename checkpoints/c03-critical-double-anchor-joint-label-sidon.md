# C03 checkpoint 97 — the critical double-anchor fan is joint \((\zeta,\theta)\)-Sidon

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED a genuine existing-frequency fourth-moment theorem on the near-critical double-anchor carrier. Scalar eighth remains OPEN at embedding this rooted fan norm into the full native/B09 middle operator.

Checkpoint 96 refines the near-critical double-anchor book to a family
\[
\mathcal F_{\rm ph}=\{q_i\},
\qquad
|\mathcal F_{\rm ph}|=n^{1-o(1)},
\]
with:

- one common root \(x_*\);
- one common endpoint-disjoint record \(s_*\);
- pairwise root privacy outside \(x_*\);
- defect-, row-, row-difference-, and actual B09 quotient-phase-rainbow;
- one deterministic crossed B09 leg having fixed source chord
  \[
  c_*
  \]
  from \(s_*\) and fixed target boundary
  \[
  z=x_*.
  \]

On that same leg retain the **actual physical one-port joint label**
\[
\boxed{
\ell_i
=
(\zeta_i,\theta_i)
\in
G:=\mathbf F_p^+\times\mathbf F_p^\times,
}
\tag{1}
\]
where

- \(\zeta_i=\zeta(c_*;x_*,w_i)\) is the genuine B04/graph additive voltage;
- \(\theta_i=\theta(c_*;x_*,w_i)\) is the genuine B09 quotient phase.

Then the difference map
\[
\boxed{
(i,j)
\longmapsto
\ell_i\ell_j^{-1}
=
(\zeta_i-\zeta_j,\theta_i\theta_j^{-1})
}
\tag{2}
\]
has \(M^{o(1)}\) fibres on ordered arm pairs.

Equivalently, the critical fan is an \(M^{o(1)}\)-Sidon set in the exact
physical additive--multiplicative label group.

Consequently, for arbitrary complex or Hilbert-valued arm coefficients
\(a_i\),
\[
\boxed{
\frac1{p(p-1)}
\sum_{\xi,\chi}
\left|
\sum_i
a_i\,e_p(\xi\zeta_i)\chi(\theta_i)
\right|^4
\le
M^{o(1)}
\left(\sum_i|a_i|^2\right)^2.
}
\tag{3}
\]

This is a fourth-moment theorem for the **already-existing**
\((\xi,\chi)\) physical spectral pair.  No new return-frequency coordinate
is introduced.

## 1. Exact relative-label theorem already available

C01's one-port relative-label theorem fixes:

- two live source chords \(c_1,c_2\);
- one common target boundary root \(a\);
- two moving target companions \(v_1,v_2\);
- one prescribed relative physical label
  \[
  (H,T)\in
  \mathbf F_p\times\mathbf F_p^\times.
  \]

It proves that
\[
\zeta_{c_2,a}(v_2)-\zeta_{c_1,a}(v_1)=H,
\]
\[
\frac{\theta_{c_2,a}(v_2)}
{\theta_{c_1,a}(v_1)}
=T
\]
has only \(O_P(1)\) residue solutions, except for the literal identity
diagonal
\[
c_1=c_2,\qquad
(H,T)=(0,1),\qquad
v_1=v_2.
\tag{4}
\]

Restoring fixed exact-\(t\) physical record provenance costs only
\(M^{o(1)}\).

## 2. Apply it on the double-anchor fan

For every arm of checkpoint 96, the selected crossed leg has the same
source chord
\[
c_1=c_2=c_*
\]
and the same boundary
\[
a=x_*.
\]

For two arms \(q_i,q_j\), write their target companions
\[
w_i,w_j.
\]

Prescribing the relative fan label
\[
\ell_i\ell_j^{-1}
=
(H,T)
\]
is exactly the system
\[
\zeta(c_*;x_*,w_i)-\zeta(c_*;x_*,w_j)=H,
\]
\[
\theta(c_*;x_*,w_i)\theta(c_*;x_*,w_j)^{-1}=T.
\tag{5}
\]

Therefore, away from the identity diagonal, C01's theorem gives only
\[
O_P(1)
\]
companion pairs \((w_i,w_j)\).

Each visible companion pair lifts to only \(M^{o(1)}\) ordered full arm
pairs by the fixed exact-level cubic-difference completion used in
checkpoint 96.

Hence
\[
\boxed{
\#\{(i,j):
\ell_i\ell_j^{-1}=(H,T),\ i\ne j\}
\le
M^{o(1)}.
}
\tag{6}
\]

## 3. The identity relative label is also diagonal after phase-rainbow thinning

The only positive-dimensional exception of the relative-label theorem is
\[
(H,T)=(0,1).
\]

But checkpoint 96 thins the fan so that the individual quotient phases
\[
\theta_i
\]
are pairwise distinct.

Thus for
\[
i\ne j,
\]
\[
\theta_i\theta_j^{-1}\ne1.
\]

Therefore no off-diagonal arm pair in \(\mathcal F_{\rm ph}\) has
\[
\ell_i\ell_j^{-1}=(0,1).
\]

The identity fibre contains only the literal ordered diagonals
\[
(i,i).
\tag{7}
\]

Combining (6)--(7), the complete difference multiplicity is
\[
\boxed{
r_{\mathcal F}(g)
:=
\#\{(i,j):\ell_i\ell_j^{-1}=g\}
\le
M^{o(1)}
}
\tag{8}
\]
for every nonidentity \(g\), while
\[
r_{\mathcal F}(1)=|\mathcal F_{\rm ph}|.
\]

This is the exact Sidon statement.

## 4. Unweighted energy

The additive--multiplicative energy is
\[
E_G(\mathcal F)
=
\sum_{g\in G}
r_{\mathcal F}(g)^2.
\]

By (8),
\[
\begin{aligned}
E_G(\mathcal F)
&=
|\mathcal F|^2
+
\sum_{g\ne1}r_{\mathcal F}(g)^2
\\
&\le
|\mathcal F|^2
+
M^{o(1)}
\sum_{g\ne1}r_{\mathcal F}(g)
\\
&\le
\boxed{
M^{o(1)}|\mathcal F|^2.
}
\end{aligned}
\tag{9}
\]

Thus the near-linear critical fan has essentially minimal possible
difference energy.

## 5. Weighted fourth moment

Let
\[
a_i\in\mathbb C
\]
be arbitrary coefficients and define
\[
F_{\xi,\chi}
=
\sum_i
a_i e_p(\xi\zeta_i)\chi(\theta_i).
\tag{10}
\]

Character orthogonality on
\[
G=\mathbf F_p^+\times\mathbf F_p^\times
\]
gives
\[
\frac1{|G|}
\sum_{\xi,\chi}
|F_{\xi,\chi}|^4
=
\sum_{\ell_i\ell_j^{-1}
=
\ell_k\ell_l^{-1}}
a_i\overline{a_j}\,
\overline{a_k}a_l.
\tag{11}
\]

Group the right side by one relative label \(g\):
\[
\sum_g
\left|
\sum_{\ell_i\ell_j^{-1}=g}
a_i\overline{a_j}
\right|^2.
\tag{12}
\]

For \(g\ne1\), the fibre contains at most \(M^{o(1)}\) ordered pairs, so
Cauchy inside the fibre gives
\[
\left|
\sum_{\ell_i\ell_j^{-1}=g}
a_i\overline{a_j}
\right|^2
\le
M^{o(1)}
\sum_{\ell_i\ell_j^{-1}=g}
|a_i|^2|a_j|^2.
\tag{13}
\]

For \(g=1\), phase-rainbow makes the fibre diagonal:
\[
\left|
\sum_i|a_i|^2
\right|^2.
\tag{14}
\]

Summing (13) over all \(g\ne1\), every ordered pair occurs once, so
\[
\sum_{g\ne1}
\left|
\sum_{\ell_i\ell_j^{-1}=g}
a_i\overline{a_j}
\right|^2
\le
M^{o(1)}
\left(\sum_i|a_i|^2\right)^2.
\tag{15}
\]

Together with (14), this proves (3).

The same proof works for Hilbert-valued arm amplitudes after replacing
scalar products by the standard Hilbert tensor square.

## 6. Why the spectral pair is legitimate

Both coordinates in (1) are already physical.

### Additive coordinate

The literal B04/graph voltage is the additive frequency used in the signed
two-port factorization.  C04's placement theorem shows that the positive
and reoriented negative crossed legs use
\[
+\xi,\qquad-\xi
\]
respectively; no auxiliary voltage projector is inserted.

### Multiplicative coordinate

\(\theta\) is the actual B09 quotient phase carried by the same crossed
transition, with the original physical Mellin character \(\chi\).

Hence (10) uses exactly the existing pair
\[
(\xi,\chi).
\]

This differs categorically from the unlicensed proposals to introduce new
frequencies dual to
\[
c_5,\ c_8,\ \mathcal A_{10},
\]
or an arbitrary full-series germ colour.

## 7. Critical-saturation consequence

The hardest near-critical book is therefore not spectrally coherent in its
one-leg physical label.

It contains
\[
n^{1-o(1)}
\]
arms, but their genuine joint-label energy is only
\[
n^{2+o(1)},
\]
not
\[
n^{3}
\quad\text{or}\quad
n^{4}.
\]

Thus any surviving P0-A extremizer must lose the gain **after** this
one-leg \((\xi,\chi)\) analysis map, when the opposite crossed leg / native
A03 factor and the full scalar synthesis are restored.

The critical saturation obstruction can no longer be attributed to a
hidden high-multiplicity rooted B09/B04 label.

## 8. Exact successor

Keep the fan label \(\ell_i=(\zeta_i,\theta_i)\) as the analysis state and
restore the opposite crossed transition as a Hilbert-valued coefficient.

The next exact question is:

> does the opposite-leg/native factor define an \(M^{o(1)}\)-norm
> Hilbert multiplier on the Sidon analysis space, or can it align
> coherently across \(n^{1-o(1)}\) distinct \(\ell_i\)'s?

Equivalently, construct the rooted critical-book slice of C01's refined
middle matrix
\[
\mathcal K^{\rm true}
\]
after the legal \((\zeta,\theta)\) analysis.  All one-leg label collisions
are now at diagonal scale.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
