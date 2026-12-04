# Adversarial verifier — absolute-voltage finite centre fibre is local; selecting the voltage can cost the full field-size menu

**Audited main:** `6cb831d71f162b4f603a11399581bf0c711c95cc`,
`notes/integrator-absolute-voltage-plus-derivative-center-fibre.md`.

**Status:** the algebraic finite-fibre theorem survives. This note records the exact aggregation guardrail: a relative derivative colour can carry large positive mass while being uniformly spread over all absolute voltage values. Therefore the new absolute coordinate (z_1) is not a free global selector unless it is retained before projection or a weighted energy theorem proves concentration.

## 1. Local theorem that survives

For fixed target chords (d_1,d_2), the main theorem proves that
[
z_1=zeta(c,d_1),
qquad
B=zeta(c,d_2)-zeta(c,d_1)
]
determine the source chord residue up to (O_P(1)), except for one explicit exceptional pair ((z_*,B_*)) when the target gaps differ.

On a globally root-injective carrier this gives (O_P(1)) physical source chords, hence (M^{o(1)}) centre records after restoring the companion pair.

No objection is found in that local algebra.

## 2. Relative derivative alone forgets one full absolute coordinate

Fix one derivative label (B).

Let
[
m_B(z)
]
be the nonnegative physical centre mass with
[
zeta(c,d_1)=z,
qquad
zeta(c,d_2)-zeta(c,d_1)=B.
]

The relative projection remembers only
[
M_B=sum_zm_B(z).
]

The finite-fibre theorem says each fixed pair ((z,B)) has bounded physical fibre; it does **not** imply that (M_B) is concentrated on a short set of (z)'s.

## 3. Sharp flat model

Take (Q) legal absolute voltage values and one physical state in each cell, all with equal positive weight (ho):
[
m_B(z)=ho
qquad(zin Z, |Z|=Q).
]

Then
[
M_B=Qho,
]
while every fixed ((z,B)) fibre has multiplicity exactly (1).

Choosing the most popular absolute voltage retains only
[
oxed{
rac1Q
}
]
of the relative-derivative mass.

At a root-scale prime,
[
Qasymp qasymp n,
]
so this is exactly a full missing power.

Thus
[
oxed{
	ext{bounded }(z_1,B)	ext{ fibre}

otRightarrow
	ext{lossless refinement of a }B	ext{-heavy family by }z_1.
}
]

## 4. The correct weighted quantity is the voltage collision energy

The information available after retaining the absolute coordinate is
[
E_B^{m volt}
=
sum_zm_B(z)^2.
]

By Cauchy,
[
E_B^{m volt}ge rac{M_B^2}{|Z_B|},
]
and the flat model attains this lower bound.

Therefore a global gain from the new finite-fibre theorem requires an independent lower/inverse for
[
E_B^{m volt}
]
or a pre-existing Hilbert placement in which (z) remains an orthogonal physical coordinate.

Merely knowing (M_B) is large gives at most the field-size Cauchy floor.

## 5. Legal uses of the new theorem

The finite-centre result can be inserted without loss in any of these situations:

1. **pre-projection state:** (z_1) was never summed out, so the argument works cellwise and direct-sums in (z_1);
2. **square-function lower:** the original positive source already supplies a lower for (sum_zm_B(z)^2);
3. **short voltage support:** a characteristic-zero or arithmetic theorem gives (|Z_B|=M^{o(1)});
4. **broad-voltage inverse:** flat/broad (z_1)-support itself forces a paid carrier or a genuine voltage Fourier gain before positivity.

## 6. Exceptional pair remains separate

The single algebraic exceptional label pair
[
(z_*,B_*)
]
is not addressed by the flat model and remains the explicit source curve isolated by main.

The present guardrail concerns only aggregation of the generic bounded-fibre cells.

## 7. Verdict

**SURVIVES**
[
(d_1,d_2,z_1,B)Longrightarrow M^{o(1)}	ext{ physical centres}
]
off the explicit exceptional pair.

**NOT IMPLIED**
[
	ext{large mass at fixed }B
Longrightarrow
	ext{large mass at one }(z_1,B)
]
with subpower loss.

The remaining supplier aggregation must retain the absolute voltage before relative projection, control its collision energy, or exploit broad voltage support spectrally/arithmeticly.
