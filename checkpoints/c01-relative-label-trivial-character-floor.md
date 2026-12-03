# C01 checkpoint — the trivial relative-label character is the exact spectral floor

**Status: PROVED sharp no-go for the boundary-coherent autocorrelation route. Scalar eighth remains OPEN.**

The preceding checkpoint proves
\[
E_{\rm C08}
=
\frac1{|G|}
\sum_{\gamma\in\widehat G}
S_\gamma^2,
\qquad
S_\gamma
=
\sum_\beta
|\widehat{\mu_\beta}(\gamma)|^2,
\]
for
\[
G=\mathbf F_p\times\mathbf F_p^\times.
\]

It is tempting to continue by proving a stronger uniform spectral-load bound
\[
S_\gamma\ll p^{-1+o(1)}\sum_\beta P_\beta^2.
\]

This is impossible, for a structural reason that also explains the current
C08 exponent barrier.

For the trivial character
\[
\gamma=1,
\]
one has exactly
\[
\widehat{\mu_\beta}(1)=P_\beta.
\]
Therefore
\[
\boxed{
S_1
=
\sum_\beta P_\beta^2
=
\Theta_\beta.
}
\tag{1}
\]

Hence the trivial character contributes
\[
\boxed{
\frac{\Theta_\beta^2}{|G|}
}
\tag{2}
\]
to the full relative-label collision energy.

But C08's generic Cauchy lower
\[
E_{\rm C08}
\ge
\Theta_\beta^2/[p(p-1)]
\]
is exactly (2), because
\[
|G|=p(p-1).
\]

Thus the current C08 lower can be saturated by the trivial Fourier mode
alone.  No argument that only upper-bounds the total autocorrelation energy
can contradict this lower unless it proves additional nontrivial spectral
mass or changes the multilinear object.

This is not a normalization accident.  It is an exact positive spectral
floor.

---

## 1. Exact decomposition into trivial and centered energy

Write
\[
G_0=|G|=p(p-1).
\]
Then
\[
E_{\rm C08}
=
\frac{\Theta_\beta^2}{G_0}
+
\frac1{G_0}
\sum_{\gamma\ne1}S_\gamma^2.
\tag{3}
\]

Equivalently define the centered relative-label distribution
\[
R(g)
=
\sum_\beta\rho_\beta(g)
-
\frac{\Theta_\beta}{G_0}.
\]
Then
\[
\boxed{
\|R\|_2^2
=
\frac1{G_0}
\sum_{\gamma\ne1}S_\gamma^2,
}
\tag{4}
\]
and
\[
\boxed{
E_{\rm C08}
=
\Theta_\beta^2/G_0
+
\|R\|_2^2.
}
\tag{5}
\]

C08's present positive lower only forces the first term in (5).  It does not
force any positive lower bound on \(\|R\|_2^2\).

---

## 2. Sharp translated-copy model

The distinction cannot be repaired by the aggregate-center common-neighbor
theorem alone.

Take any nonnegative measure
\[
\mu:G\to\mathbf R_{\ge0}
\]
and choose distinct translations
\[
h_\beta\in G.
\]
Set
\[
\mu_\beta(x)=\mu(x-h_\beta).
\]

Give each boundary \(\beta\) a disjoint private physical center set.  Then
two outer states from different boundaries have **zero same-center
codegree**, so every same-center aggregate-codegree theorem is satisfied in
the strongest possible way.

Nevertheless
\[
\mu_\beta*\widetilde\mu_\beta
=
\mu*\widetilde\mu
\]
for every \(\beta\).  Therefore all boundary autocorrelations are identical:
\[
\rho_\beta=\rho.
\]

If there are \(N\) boundaries,
\[
E_{\rm C08}
=
N^2\|\rho\|_2^2,
\qquad
E_{\rm bdry}
=
N\|\rho\|_2^2.
\]
Thus cross-boundary coherence loses the full factor \(N\), despite zero
same-center overlap.

On the Fourier side,
\[
|\widehat{\mu_\beta}(\gamma)|
=
|\widehat\mu(\gamma)|,
\]
so the boundary phases disappear after taking absolute squares.  This is
exactly why a same-center HBL theorem cannot by itself control the
autocorrelation coherence.

---

## 3. Consequence for the latest aggregate-center theorem

The C01 theorem
`c01-two-independent-walk-states-aggregate-center-codegree.md`
remains correct and valuable.

What this checkpoint proves is a scope restriction:

> bounded common-center multiplicity for two independent outer/walk states
> does not imply spectral almost-orthogonality of the boundary autocorrelations.

The latter forgets absolute walk-label translations and center identity.

Therefore the aggregate-center theorem must be used inside a higher-order
physical object that still retains an absolute center-sensitive or
path-sensitive coordinate.  It cannot be inserted after the reduction to
\[
\rho_\beta=\mu_\beta*\widetilde\mu_\beta
\]
and expected to remove the trivial mode.

---

## 4. Exact route termination for the edge-uniform autocorrelation line

The previous checkpoint proves that C07's physical
\[
p^{-1+o(1)}
\]
walk-label delocalization survives boundary coherence.

This checkpoint proves the complementary limitation:

1. the C08 positive lower is exactly the trivial relative-label frequency;
2. that frequency is forced by total common-boundary mass;
3. no uniform improvement of
   \[
   S_\gamma\le\Theta_\beta
   \]
   can include \(\gamma=1\);
4. no same-center codegree theorem removes this floor after autocorrelation.

Hence the edge-uniform autocorrelation route is now **spectrally complete**:
it has no hidden boundary-copy loss, but it also cannot by itself close the
scalar theorem.

Any successful successor must do at least one of the following:

- prove that scalar failure forces **nontrivial centered spectral energy**
  beyond the baseline (2);
- retain an additional already-physical absolute/path invariant before the
  autocorrelation forgets translations;
- use the superlinear exact-level theta/cycle carrier and a genuinely
  non-coboundary B04 return germ;
- attack the edge-concentrated small-row branch where the positive uniform
  model is unavailable.

This matches the current C08 projector no-stacking audit and explains it
without any normalization ambiguity.

No global STATUS.md or HANDOFF.md edit is made.
