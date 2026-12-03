# Integrator note — atom-space phase invariance and the true remaining norm gap

**Status: PROVED abstract operator reduction. No scalar-eighth closure is claimed.**

B09 checkpoint 12 shows that summing all phase slices is lossless, but leaves an apparent question about whether the A01 prime-color projection can be placed before the B09 monomial-unitary/Bessel decomposition. On the physical-atom space, the phase part is actually harmless in a stronger sense.

## 1. Atom-space model

After the bounded-fibre graph colouring used in B09, each physical class is a graph of a partial bijection
[
	au_j:X_j	o Y_j
]
between the two endpoint phase-coordinate systems. Let (E_j) be its physical atoms and put
[
mathcal H_j=ell^2(E_j).
]
For (ein E_j), the B09 phase kernel contributes a unit-modulus scalar (omega_j(e)). Hence on the atom space it is simply
[
(M_j f)(e)=omega_j(e)f(e),
]
so (M_j) is diagonal unitary.

The endpoint monomial operator is just the same diagonal unitary transported through the two coordinate identifications:
[
U_j=J_{Y,j}M_jJ_{X,j}^*,
]
where (J_{X,j},J_{Y,j}) are the matching identifications. The direct sum over graph colours and phase slices has the same form.

## 2. Deterministic physical refinements cost nothing

Let (q(e)) be any deterministic physical label of the atom, including any combination of:
- the original first prime (p);
- the alternate-pairing outer anchors;
- exact lift (K);
- A02 transition code;
- phase-slice labels;
- row labels and exact carry.

For a fixed value (q_0), the coordinate projection
[
(P_{q_0}f)(e)=1_{q(e)=q_0}f(e)
]
is diagonal on (mathcal H_j). Therefore
[
oxed{P_{q_0}M_j=M_jP_{q_0}.}
]
Thus the selector commutator is exactly zero on atom space. Restricting a matching to any such physical subfamily remains a matching, so no new Bessel multiplicity appears.

This closes the purely selector-level commutation issue.

## 3. The same is true for a one-anchor aggregation norm

Let
[
S:mathcal H	omathcal K
]
be any linear aggregation operator built from physical labels, for example the alternate-pairing one-anchor map that sums coefficients over the relevant prime-colour class and complementary score fibre. Since (M) is unitary on the domain,
[
oxed{|SM|_{mathcal H	omathcal K}=|S|_{mathcal H	omathcal K}.}
]
So arbitrary unit-modulus B09 phases cannot worsen a one-anchor operator norm. The p-dependent/Hilbert-valued formulation in checkpoint 11 is exactly compatible with this observation.

The same statement holds with the original row weights absorbed into the atom-space measure or coefficient vector: the row-weight multiplier is diagonal and therefore commutes with (M).

## 4. What this does *not* prove

This does not identify the positive endpoint energy produced after one has already applied Cauchy/Bessel with the signed A01 class-square. Once positivity has been taken, the one-anchor cancellation has already been discarded.

The correct order is therefore:

1. keep the original physical atom coefficients and (1/(N_gN_h)) weights;
2. place the alternate-pairing one-anchor aggregation directly on the atom coefficients;
3. allow all B09 phase factors to remain inside those coefficients (they are norm-neutral by §2–§3);
4. only then take the operator norm supplied by the A01 one-anchor inequality.

The remaining unresolved point is now a **norm/measure identification**, not a phase-operator commutator:

> Show that the original endpoint-disjoint row-normalized covariance is exactly, or with only bounded multiplicity, the output pairing of the one-anchor aggregation acting on an atom vector whose weighted (ell^2) norm is at the target scale.

The audit must keep the two normalization conventions separate:
- unnormalised root coefficients with explicit outer (n^{-4});
- (ell^2)-normalised root coefficients with that (n^{-4}) already absorbed.

No second (n^{-4}) gain is available.

## 5. Exact successor

Write the original generic covariance as
[
langle A,f,;gangle
]
or an equivalent square norm on the alternate-pairing one-anchor output, with the physical atom measure
[
dmu(e)=rac{1}{N_{g(e)}N_{h(e)}}.
]
Then compute (|f|_{L^2(mu)}) from the rank-one eight-root coefficients without replacing the row populations by crossed-row populations.

If this norm lands at the scale required by checkpoint 11, the B09 phases introduce no further loss. If it does not, the first excess factor in this weighted norm is the actual next lemma.

This supersedes treating the B09 phase/prime-selector commutator itself as the main obstacle.
