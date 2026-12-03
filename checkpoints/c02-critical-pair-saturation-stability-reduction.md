# C02 checkpoint — critical pair saturation forces near-quadratic fixed-level record blocks

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED stability reduction at the new edge-uniform critical line. Scalar eighth remains OPEN.

The C04/C08 matching-cover theorem has removed the former first-prime
\(p^{-1}\) loss.  On one dyadic live block the surviving comparison is now
\[
\boxed{
\rho\,S_{G,H}\,GH\ll n^{4+o(1)},
}
\tag{1}
\]
where \(N_g\asymp G\), \(N_h\asymp H\),
\(S_{G,H}\) is the true reciprocal-row endpoint-disjoint pair mass, and
\[
\rho=\frac{S_{G,H}}{A_GA_H}.
\]

This checkpoint identifies the exact stability content of near-equality in
(1).

Let

- \(R_G\) be the number of physical exact-\(t\) records in the \(G\)-block;
- \(R_H\) the corresponding \(H\)-block count;
- \(N_{G,H}\) the number of ordered endpoint-disjoint physical record pairs
  between the two blocks.

Then, up to absolute dyadic constants,
\[
A_G\asymp \frac{R_G}{G},\qquad
A_H\asymp \frac{R_H}{H},
\tag{2}
\]
\[
S_{G,H}\asymp \frac{N_{G,H}}{GH},
\tag{3}
\]
and therefore
\[
\boxed{
\rho\,S_{G,H}\,GH
\asymp
\frac{N_{G,H}^2}{R_GR_H}.
}
\tag{4}
\]

Since \(N_{G,H}\le R_GR_H\),
\[
\frac{N_{G,H}^2}{R_GR_H}
\le R_GR_H.
\tag{5}
\]

For one fixed nonzero exact level \(t\), the binary cubic-difference theorem
gives
\[
\boxed{
R_G,\ R_H\le M^{o(1)}n^2.
}
\tag{6}
\]
Indeed a first ordered physical chord has at most \(M^{o(1)}\) partner
chords at the prescribed translated exact score.

Consequently, if a sequence of live blocks satisfies the near-critical
lower condition
\[
\boxed{
\rho\,S_{G,H}\,GH
\ge n^{4-\varepsilon}
}
\tag{7}
\]
for any fixed \(\varepsilon>0\), then necessarily
\[
\boxed{
R_G,\ R_H
\ge n^{2-\varepsilon-o(1)}.
}
\tag{8}
\]

Moreover the endpoint-disjoint pair density satisfies
\[
d_{G,H}
:=
\frac{N_{G,H}}{R_GR_H}.
\]
By (4),
\[
d_{G,H}^2R_GR_H
\ge n^{4-\varepsilon},
\]
while \(R_GR_H\le n^{4+o(1)}\), so
\[
\boxed{
d_{G,H}\ge n^{-\varepsilon/2-o(1)}.
}
\tag{9}
\]

Thus a near-extremizer for the new critical line must simultaneously have:

1. two fixed-\(t\) physical record blocks of near-quadratic size;
2. a subpower-dense endpoint-disjoint bipartite graph between them.

This is already much more rigid than the original weighted inequality.

---

## 1. Near-quadratic record count forces near-quadratic chord support

For the \(G\)-block form the bipartite exact-translation graph whose vertices
are physical ordered chords in rows \(N_g\asymp G\), and whose edges are the
records
\[
(c,c'):\quad \omega(c)-\omega(c')=t.
\]

For a fixed chord \(c\), the target exact score \(\omega(c')\) is prescribed.
The binary cubic-difference divisor theorem gives
\[
\deg(c)\le M^{o(1)}
\tag{10}
\]
on both sides.

Therefore a record family of size \(R_G\) uses at least
\[
M^{-o(1)}R_G
\tag{11}
\]
distinct physical chords on each projection.

Under (8),
\[
\boxed{
|\pi_1\mathcal R_G(t)|,\ |\pi_2\mathcal R_G(t)|
\ge n^{2-\varepsilon-o(1)},
}
\tag{12}
\]
and likewise for the \(H\)-block.

Since the universe of ordered physical chords has size at most \(n^2\),
near-critical scalar saturation forces the exact nonzero translation by
\(t\) to act on an exponent-near-full subset of the physical chord universe.

---

## 2. Active-row consequence

Every chord in the \(G\)-block lies in a score row of size \(\asymp G\).
Hence (12) also forces
\[
\boxed{
\#\{g:N_g\asymp G,\ C_g(t)>0\}
\ge
\frac{n^{2-\varepsilon-o(1)}}{G}.
}
\tag{13}
\]
The analogous \(H\)-bound holds.

This is compatible with the existing exact-level \(L^1\)-\(L^\infty\)
localization but is stronger in the near-critical edge-uniform regime:
not only the normalized mass \(A_t\), but the actual physical chord
projections must be near-quadratic.

---

## 3. What this does not yet prove

A strict estimate
\[
R_G\le n^{2-\delta}
\]
for every fixed nonzero \(t\) is not currently available in the repository,
and existing fixed-level parametric families warn against proving such a
statement by a naive low-degree-parameter or affine-line argument.

Likewise (9) is only subpower density when \(\varepsilon=o(1)\); it does not
say that almost every pair is endpoint-disjoint.

So the correct next target is a **stability/inverse theorem**, not a crude
cardinality contradiction.

---

## 4. Exact successor

The new P0-A problem can be stated without the two-port operator:

> Let \(\mathcal R_G(t)\) be a dyadic family of four-root records at one
> fixed nonzero cubic level, with
> \[
> |\mathcal R_G(t)|\ge n^{2-o(1)}
> \]
> and bounded translation degree \(M^{o(1)}\) on both chord projections.
> Classify the structure forced on the chord set
> \[
> \{c:\exists c',\ \omega(c)-\omega(c')=t\}.
> \]

A useful conclusion would be any fixed-power alternative:
- concentration on an already-paid affine/commensurate/resonant carrier;
- a root-heavy / petal-disjoint family feeding the C08 theta machinery;
- or a genuine signed phase/lift spread that yields cancellation before
  absolute values.

Another bounded local fibre theorem cannot improve (1); one needs a
structural theorem about an exponent-near-full translated chord set.

No global STATUS.md or HANDOFF.md edit is made.
