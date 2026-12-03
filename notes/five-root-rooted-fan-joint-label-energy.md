# Rooted cross-row fans have subpower genuine \((\zeta,\nu)\) joint-label fibres

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proved physical fibre and weighted collision theorem for the rooted row fan produced by the broad-\(\tau\) padded residual.  Scalar eighth remains OPEN at the final insertion / arithmetic fan contradiction.

The broad-\(\tau\) padded-composite residual was reduced in
\`five-root-padded-broad-tau-rooted-row-fan.md\` to the following alternative:

* either cross-row Hilbert synthesis is already at target scale;
* or one actual C01 conditional state is incident to
  \(K=n^{1+\sigma-o(1)}\) or more distinct opposite original rows.

The existing critical-rooted theorem gives an \(M^{o(1)}\) fibre for the
genuine joint label
\[
                         (\zeta,\nu)
\]
when one **physical source chord** is fixed.  A priori our fan leaf is an
entire two-chord conditional state, so one still had to pay the possible
completion multiplicity of the second target chord.

The current fixed-\(\delta\) full-frequency degree theorem pays exactly
that completion.  One joint label has only subpower many complete fan
leaves.

## 1. The rooted fan state contains a literal source chord

The corrected C01 shared-frequency conditional input is
\[
 e=((x,y),(x',y')),
 \qquad
 P(x)-P(y)=P(x')-P(y')=g
\]
on the retained physical support.

Fix the rooted input state \(e_*\) supplied by the cross-\(\delta\) Schur
inverse.  In particular the ordered physical chord
\[
                         c=(x,y)                            \tag{1}
\]
is fixed exactly.

Every output conditional state has the form
\[
 d_{\rm state}=((u,v),(u',v')),
 \qquad
 P(u)-P(v)=P(u')-P(v')=h.                                  \tag{2}
\]

Choose once and for all the first output chord role
\[
                         d=(u,v).                           \tag{3}
\]

All endpoint-disjoint, exact-carry, A02/B03, B09 and padded-\(\tau\)
restrictions may be retained; they only delete leaves.

## 2. One genuine rooted joint label fixes only \(O(1)\) target chords

For the fixed source chord \(c\), retain the actual B04 level-weighted
voltage
\[
                         \zeta
\]
and the actual B09 quotient phase
\[
                         \nu.
\]

The current C01 rooted fibre theorem, already used in
\`integrator-critical-rooted-joint-label-energy.md\`, states
\[
 \boxed{
 c,\ \zeta,\ \nu\ \text{fixed}
 \Longrightarrow
 \le 32
 \text{ geometric target chords}.
 }                                                           \tag{4}
\]

Thus one joint label value
\[
                         \lambda=(\zeta,\nu)                \tag{5}
\]
allows at most 32 possibilities for the selected target chord \(d=(u,v)\),
up to the standing \(M^{o(1)}\) physical lift/provenance factor.

No target row has been fixed in (4).

## 3. A target chord fixes the crossed row colour

Once \(d=(u,v)\) is known, its original score row is
\[
                         h=P(u)-P(v).                       \tag{6}
\]

The rooted input row \(g\) is already fixed.  Therefore the crossed row
difference
\[
                         \delta=g-h                          \tag{7}
\]
is fixed by the target chord itself.

The latest C01/C03 cross-\(\delta\) theorem used in
\`integrator-cross-delta-rooted-fan-inverse.md\` gives, after the true
full-frequency orthogonality,
\[
 \boxed{
 \deg^+_{E_\delta}(e_*)\le108.
 }                                                           \tag{8}
\]

This is the current corrected fixed-colour physical relation.  It is not
the retracted old \(24^2\) independent-chord argument.

Hence for each of the at most 32 target chords in (4), there are at most
108 complete output conditional states in the rooted fan.

Therefore
\[
 \boxed{
 \#\{
 d_{\rm state}:
 (\zeta,\nu)(c,d)=\lambda
 \}
 \le
 3456\,M^{o(1)}.
 }                                                           \tag{9}
\]

This bound is uniform over the opposite original row.

## 4. The rooted fan is automatically joint-label rainbow

Let the rooted fan have leaf set \(\mathcal F\), \(|\mathcal F|=K\).
Equation (9) gives
\[
 \boxed{
 \#\{(\zeta,\nu)\text{ values on }\mathcal F\}
 \ge K\,M^{-o(1)}.
 }                                                           \tag{10}
\]

In particular, on a superlinear fan
\[
                         K\ge n^{1+\sigma-o(1)},
\]
the same fixed physical source state sees
\[
 \boxed{
 n^{1+\sigma-o(1)}
 }                                                           \tag{11}
\]
distinct genuine joint voltage/quotient labels.

Thus a cross-row synthesis failure cannot be label-flat in the actual
non-coboundary spectrum.

This is stronger than mere row diversity: both the additive B04 voltage and
the multiplicative B09 quotient phase remain typed on the same physical
edge.

## 5. Weighted label measure

Allow arbitrary nonnegative fan-leaf weights
\[
                         0\le w_i\le\beta.
\]
Define the joint-label measure on
\[
                         G=\mathbf F_p\times\mathbf F_p^\times
\]
by
\[
 \mu(z,q)=\sum_{i:(\zeta_i,\nu_i)=(z,q)}w_i,
 \qquad
 P_{\rm fan}=\|\mu\|_1=\sum_iw_i.                           \tag{12}
\]

By (9),
\[
 \boxed{
 \|\mu\|_\infty
 \le
 M^{o(1)}\beta.
 }                                                           \tag{13}
\]

Hence
\[
 \boxed{
 \|\mu\|_2^2
 \le
 M^{o(1)}\beta P_{\rm fan}.
 }                                                           \tag{14}
\]

This accepts the original reciprocal-row weights after dyadic localization,
as well as arbitrary bounded deterministic physical thinning.

## 6. Relative joint-label energy

For two fan leaves \(i,j\), their genuine relative label is
\[
 (\Delta\zeta,\Delta\nu)
 =
 (\zeta_j-\zeta_i,\ \nu_j\nu_i^{-1}).                       \tag{15}
\]

Let
\[
                         \rho=\mu*\widetilde\mu,
 \qquad
 \widetilde\mu(z,q)=\mu(-z,q^{-1}).
\]

Young's inequality gives
\[
 \|\rho\|_2
 \le
 \|\mu\|_1\|\mu\|_2.
\]
Therefore
\[
 \boxed{
 \sum_{\lambda\in G}\rho(\lambda)^2
 \le
 M^{o(1)}\beta P_{\rm fan}^3.
 }                                                           \tag{16}
\]

On one dyadic fan-leaf weight block,
\[
                         P_{\rm fan}\asymp K\beta,
\]
so
\[
 \boxed{
 \sum_\lambda\rho(\lambda)^2
 \le
 M^{o(1)}K^{-1}P_{\rm fan}^4.
 }                                                           \tag{17}
\]

For
\[
                         K\ge n^{1+\sigma-o(1)},
\]
this yields
\[
 \boxed{
 \sum_\lambda\rho(\lambda)^2
 \le
 n^{-1-\sigma+o(1)}P_{\rm fan}^4.
 }                                                           \tag{18}
\]

At a near-critical \(K=n^{2-o(1)}\) rooted fan, this becomes the full
first-prime-scale
\[
                         n^{-2+o(1)}
\]
joint-label collision saving.

## 7. Fourier form uses existing physical frequencies

Finite-group Plancherel rewrites (16) as the fourth moment of
\[
 \sum_i
 w_i\,e_p(\xi\zeta_i)\chi(\nu_i)
\]
over the already-existing B04 additive frequency \(\xi\) and B09
multiplicative character \(\chi\).

No new projector is inserted.

This is important for the padded route: the new dispersion is not a formal
extra factor obtained by Fourier transforming the row colour \(\delta\).
The row colour remains a physical support index; the actual non-coboundary
joint label carries the collision saving.

## 8. What this does not yet prove

Equation (18) is a rooted-fan collision theorem.  It does not by itself
prove that the original broad-\(\tau\) padded operator places its lower
bound in exactly this relative-label fourth moment with no normalization
loss.

That insertion must retain

* the original \(1/(N_gN_h)\) row factors;
* the same exact carry / padded composite provenance;
* the physical broad-\(\tau\) support;
* and the one genuine \((\xi,\chi)\) state.

So no scalar closure is claimed here.

## 9. Updated rooted-fan successor

The generic padded route is now narrowed further.

A power-large cross-row synthesis produces a rooted fan which is
simultaneously

1. superlinear in distinct opposite original rows;
2. broad in exact pair-score shifts \(\tau\) on the hard source;
3. near-rainbow in the genuine joint physical label
   \((\zeta,\nu)\);
4. collision-sparse in the relative joint label by (17).

The next theorem should insert (17) into the same row-normalized broad-\(\tau\)
operator lower.  If this is normalization-sharp, the rooted fan cannot be
the missing synthesis extremizer.

If insertion loses one full copy factor, that factor is now the exact
remaining obstruction and should be recorded explicitly rather than
returning to another prime or short-menu search.
