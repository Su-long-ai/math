# C02 checkpoint — a near-quadratic rooted book has an extra n^{-1} physical voltage-collision saving

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED rooted-book one-edge voltage fibre and relative-voltage Young saving. Scalar eighth remains OPEN at final insertion into the global critical-line lower.

The latest integrator bridge shows that near-saturation of the edge-uniform
physical \(n^4\) line produces a synchronized rooted B04 book with one fixed
physical center chord
\[
c=(x,y)
\]
and
\[
K\ge n^{2-\varepsilon-o(1)}
\]
distinct physical leaf chords \(d_i\), with exact crossed levels and original
row provenance retained.

For one oriented center-to-leaf B04 edge define its genuine level-weighted
voltage contribution
\[
\boxed{
\zeta(c,d)
=
\bigl(G(c)-G(d)\bigr)\frac{q}{j-q},
}
\tag{1}
\]
where
\[
j=x-y,\qquad
d=(z,w),\qquad
q=z-w,
\]
and
\[
G(a,b)=P_\kappa(a)-P_\kappa(b)
\]
for the depressed cubic
\[
P_\kappa(T)=T^3+\kappa T.
\]

Then for every prescribed live value \(\zeta_0\),
\[
\boxed{
\#\{d\in A^2:\zeta(c,d)=\zeta_0\}
\le 4n.
}
\tag{2}
\]

After restoring fixed-level neighbor-record provenance, the corresponding
leaf-record fibre is
\[
\boxed{nM^{o(1)}.}
\tag{3}
\]

Consequently a \(K\)-leaf critical book realizes
\[
\boxed{
|\operatorname{supp}\zeta|
\ge
K/(nM^{o(1)})
\ge
n^{1-\varepsilon-o(1)}.
}
\tag{4}
\]

More importantly, on any dyadic leaf-weight block the voltage collision
energy gains a full factor
\[
\boxed{
n/K
\le
n^{-1+\varepsilon+o(1)}
}
\tag{5}
\]
over the completely coherent scale.

Since the relative two-leaf return voltage is exactly
\[
\zeta_j-\zeta_i
\]
(up to the fixed nonzero cubic scalar \(9a^2\)), Young's inequality transfers
the same strict saving to the entire physical relative-voltage fourth
collision.  This is an already-existing B04 additive spectral coordinate;
no new projector is introduced.

---

## 1. Fixed source and fixed voltage give a quartic target-gap equation

Fix the source chord \(c=(x,y)\) and write
\[
j=x-y\ne0,
\qquad
g=G(c).
\]

Fix the first target root \(z\in A\) and put
\[
w=z-q.
\]

For the depressed cubic,
\[
G(d)
=
P_\kappa(z)-P_\kappa(z-q)
=
q\left(3z^2-3zq+q^2+\kappa\right).
\tag{6}
\]

The equation
\[
\zeta(c,d)=\zeta_0
\]
is
\[
\bigl(g-G(d)\bigr)q
=
\zeta_0(j-q).
\tag{7}
\]

Substituting (6) gives
\[
\boxed{
-q^4
+3zq^3
-(3z^2+\kappa)q^2
+(g+\zeta_0)q
-\zeta_0 j
=
0.
}
\tag{8}
\]

This is a genuine quartic in \(q\) with leading coefficient \(-1\),
independent of every source parameter and of \(\zeta_0\).

Therefore for every fixed \(z\),
\[
\#\{q:\zeta(c,(z,z-q))=\zeta_0\}\le4.
\]

Summing over the \(n\) physical choices of \(z\) proves (2).

The live restrictions
\[
q\ne0,\qquad q\ne j,
\]
endpoint-disjointness, p-unit denominators and root-set membership only
delete solutions.

---

## 2. Restore original record provenance

A physical leaf chord \(d\) in the synchronized book comes from an original
fixed-\(t\) covariance neighbor record.

C02's selected-chord / fixed-crossed-edge provenance theorem gives only
\[
M^{o(1)}
\]
original neighbor records above one fixed selected leaf chord once the
center record, exact hard level and physical role are retained.

Thus (2) becomes
\[
\boxed{
\#\{\text{decorated book leaves with }\zeta=\zeta_0\}
\le
4nM^{o(1)}.
}
\tag{9}
\]

This is uniform across all target rows and crossed exact levels.

---

## 3. Weighted voltage \(L^2\) collision in one dyadic book

Let the leaf amplitudes be nonnegative weights \(w_i\), and assume one
dyadic leaf block
\[
w_i\le \beta
\]
(the critical \(G,H\) block has comparable original reciprocal-row
amplitudes, so this is the natural setting).

Define
\[
\mu(v)
=
\sum_{i:\zeta_i=v}w_i,
\qquad
P_{\rm book}
=
\sum_iw_i.
\]

By (9),
\[
\boxed{
\max_v\mu(v)
\le
4nM^{o(1)}\beta.
}
\tag{10}
\]

Therefore
\[
\begin{aligned}
\|\mu\|_2^2
&=
\sum_v\mu(v)^2\\
&\le
(\max_v\mu(v))
\sum_v\mu(v)\\
&\le
\boxed{
4nM^{o(1)}\beta P_{\rm book}.
}
\end{aligned}
\tag{11}
\]

If the dyadic weights are comparable and there are \(K\) leaves,
\[
P_{\rm book}\asymp K\beta,
\]
so
\[
\boxed{
\|\mu\|_2^2
\le
M^{o(1)}
\frac nK
P_{\rm book}^2.
}
\tag{12}
\]

For the critical book
\[
K\ge n^{2-\varepsilon-o(1)},
\]
this gives
\[
\boxed{
\|\mu\|_2^2
\le
n^{-1+\varepsilon+o(1)}
P_{\rm book}^2.
}
\tag{13}
\]

This is a strict physical collision saving beyond mere support diversity.

---

## 4. Relative-voltage collision by Young

The two-leaf return measure in the existing additive voltage coordinate is
the autocorrelation
\[
\rho
=
\mu*\widetilde\mu,
\qquad
\widetilde\mu(v)=\mu(-v).
\]

Thus
\[
\rho(\Delta)
=
\sum_v
\mu(v)\mu(v-\Delta)
\]
is the total weighted mass of ordered leaf pairs with relative voltage
\[
\zeta_j-\zeta_i=\Delta.
\]

Young gives
\[
\boxed{
\|\rho\|_2
\le
\|\mu\|_1\|\mu\|_2
=
P_{\rm book}\|\mu\|_2.
}
\tag{14}
\]

Squaring and using (11),
\[
\boxed{
\sum_\Delta \rho(\Delta)^2
\le
4nM^{o(1)}
\beta P_{\rm book}^3.
}
\tag{15}
\]

On a comparable-weight \(K\)-leaf block,
\[
\boxed{
\sum_\Delta\rho(\Delta)^2
\le
M^{o(1)}
\frac nK
P_{\rm book}^4.
}
\tag{16}
\]

Hence on the critical book,
\[
\boxed{
\sum_\Delta\rho(\Delta)^2
\le
n^{-1+\varepsilon+o(1)}
P_{\rm book}^4.
}
\tag{17}
\]

No Sidon extraction is needed.

---

## 5. This is exactly the legal \(m=2\) physical spectrum

C01/C08 prove for all-unity B04 returns
\[
c_2(F)=9a^2\,\mathfrak v(F),
\]
where \(\mathfrak v\) is the genuine multilevel B04 voltage.

For two rooted book leaves,
\[
c_2(F_i^{-1}F_j)
=
9a^2(\zeta_j-\zeta_i).
\tag{18}
\]

The scalar
\[
9a^2
\]
is fixed and invertible on the live prime pool.

Therefore (15)--(17) are collision estimates in the **already-retained
physical additive voltage coordinate**.  Equivalently, additive Fourier in
\(\Delta\) is exactly the existing physical voltage frequency after the
invertible reindexing
\[
\xi\mapsto9a^2\xi.
\]

No new Fourier projector or normalization factor is introduced.

---

## 6. Why this is stronger than the return-Sidon thinning on the critical book

The return-Sidon route can thin a polynomial family so that all nonzero
relative return colours are distinct.

For the critical rooted book, the present estimate instead retains the
entire dyadic leaf mass and proves
\[
n^{-1+\varepsilon}
\]
relative-voltage collision saving directly.

Thus the large \(K\sim n^2\) book does not need to be reduced to a small
Sidon subset in the \(m=2\) physical coordinate.

The full-series correspondence colour remains useful for the
voltage-equal/higher-return subbranch.

---

## 7. Exact remaining split

The critical J-rich rooted book now has a normalization-safe dichotomy.

### Voltage-dispersed branch

If the scalar/path trace retains the existing physical voltage frequency,
(17) gives a strict
\[
n^{-1+\varepsilon+o(1)}
\]
collision saving on the whole critical book.

### Voltage-equal / higher-return branch

Any surviving coherence not seen by (17) must lie inside the
same-voltage fibres and therefore has
\[
c_2(F_i)=c_2(F_j).
\]

On that branch, C01's low-order return classification says the next possible
active orders are
\[
m=5,\quad m=8,\quad \text{or }m\ge9,
\]
while C03's full-series colour remains subpower-degree.

Thus the genuinely new operator-placement problem begins only after the
strict \(m=2\) collision saving has been spent.

---

## 8. Successor

Insert (17) into the exact critical-line book lower produced by C08 /
the integrator bridge, with the original dyadic leaf amplitudes.

The desired comparison is now quantitative:

> show that the critical \(n^4\)-saturation lower forces relative-voltage
> collision larger than
> \[
> n^{-1+\varepsilon+o(1)}P_{\rm book}^4,
> \]
> unless a power fraction of the book mass lies in a common voltage fibre.

In the latter case, pass immediately to the \(m=5/8/\ge9\) higher-return
branch; do not reopen fixed-voltage fibre counting.

No global STATUS.md or HANDOFF.md edit is made.
