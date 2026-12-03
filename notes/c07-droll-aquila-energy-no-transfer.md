# C07 integrator audit — Droll/Aquila exceptional-set energy does not transfer to the scalar-fibre HBL gap

**Status: NO-TRANSFER certificate for the current residual. Reusable abstract Hölder lemma identified; no new power saving for the scalar eighth.**

Fresh sources audited:
- Andrew D. Droll, *Goldbach's conjecture holds for all but O(X^0.129) even numbers up to X*, Theorem 1.2 / Theorem 9.2 and Proposition 5.1.
- Wren Aquila, *Additive energy and the exceptional set in Goldbach's problem*, Proposition 3 and Section 4.

The headline hereditary-energy statements are genuine, but their source of coercivity is Goldbach-specific and is absent from the current projected-fibre / cross-boundary residual.

## 1. The reusable abstract lemma

Aquila's final step is an abstract Fourier/Hölder fact.

Suppose (Dsubsetmathbb Z) and there is a function (Vin L^{4/3}(mathbb T)) such that for every (kin D),
[
|widehat V(k)|ge c>0
]
with a coherent sign/phase. Then with
[
S_D(alpha)=sum_{kin D}e(kalpha),
]
[
c|D|
le
left|int Voverline{S_D}ight|
le
|V|_{4/3}|S_D|_4.
]
Since
[
|S_D|_4^4=E(D),
]
one gets
[
oxed{
|D|^4le c^{-4}|V|_{4/3}^4 E(D).
}
	ag{1}
]

This abstract inequality is transferable.

## 2. Where Aquila gets the nonzero Fourier coefficients

Aquila's Proposition 3 does **not** produce (1) from additive combinatorics alone.

For an arithmetic progression of Goldbach exceptions (a+qk), the paper constructs a reflected prime/model correlation (V) with
[
widehat V(k)
=
(1-|k|/T)_+
rac{(f*g)(a+qk)}{X}.
	ag{2}
]

The hypothesis that every (a+qk), (kin D), has **no prime-pair representation in the prescribed range** gives the decisive pointwise gap: on those (k),
[
widehat V(k)
]
is real, has one sign, and has absolute size bounded below by an absolute constant after normalization.

The GRH short-progression mean-square theorem is then used only to upper-bound
[
|V|_{4/3}.
]

Thus the logic is
[
oxed{
	ext{representation vanishes}
Rightarrow
	ext{pointwise Fourier coefficient gap}
Rightarrow
	ext{Hölder}
Rightarrow
	ext{large additive energy}.
}
	ag{3}
]

The first arrow is the essential Goldbach-specific input.

## 3. Droll uses the same kind of coercive gap

Droll's hereditary-energy transfer is more elaborate, but the corresponding structural hypothesis is explicit.

Proposition 5.1(2) assumes a finite branch family satisfying a pointwise target gap of the form
[
sum_ieta_ioperatorname{Re}(W_Z^{(i)}*f_Z^{(i)})(n)
le
-c_0 Z
qquad
orall ninmathcal T_{m qtr}(Z).
	ag{4}
]

Low-arc and thin-piece estimates then convert this **already pointwise negative gap** into the hereditary energy lower
[
E_k(A)ge |A|^{2k}X^{-eta}.
	ag{5}
]

The hard analytic work is the prime-specific decomposition which establishes the gap and controls its Fourier pieces. The energy theorem is a transfer from that gap, not a free inverse theorem for arbitrary bad sets.

## 4. Mapping to the current scalar residual

Our current bad object is not a set on which a representation function vanishes.

The edge-uniform residual is:
- a weighted cross-boundary additive--multiplicative parallelogram / fourth-trace excess;
- with original reciprocal-row weights;
- after the generic shared-center sector has already been reduced to (M^{o(1)}K_t^4);
- leaving the Jacobian critical locus and all-distinct-center physical rectangles.

A bad label/fibre means **too much collision/coherence**, not zero convolution.

To use (1) here one would need to construct a (V) such that on every bad relative label / boundary state,
[
|widehat V|ge c
	ag{6}
]
with a coherent phase, while also proving a small (L^{4/3}) norm.

But producing (6) from the scalar-fibre data is exactly a signed cross-boundary separation theorem of the type currently missing. Assuming it would simply repackage the target.

Therefore the direct transfer is circular.

## 5. Exponent check

Even ignoring the missing pointwise gap, the headline Droll exponent is not at the scale of the current first-prime loss.

At our critical scale
[
Xasymp Masymp n^2,
]
Droll's hereditary factor is
[
X^{-29/225+o(1)}
=
n^{-58/225+o(1)}
approx
n^{-0.258+o(1)}.
	ag{7}
]

The current boundary-coherence loss is one first-prime factor
[
p^{-1+o(1)}
=
n^{-2+o(1)}.
	ag{8}
]

Moreover (5) is a **lower bound on additive energy**, whereas the scalar closure needs an upper/control mechanism for the physical weighted rectangle energy. A lower energy bound can only be used as an inverse-structure trigger; C01/C04/C08 already provide stronger physical rectangle/theta triggers tailored to the actual labels.

Aquila's Proposition 3 gives, schematically,
[
E(D)gg rac{|D|^4}{sqrt H,operatorname{polylog}X}.
	ag{9}
]
At the natural ambient label length (H) of polynomial size, this likewise does not supply the missing (n^{-2}) upper saving.

## 6. What is reusable

Two pieces remain conceptually useful:

1. **Gap-to-energy Hölder template.** If a future physical signed invariant gives a pointwise nonzero Fourier coefficient on the all-distinct-center rectangle set, (1) immediately converts it to an energy statement.
2. **Progression/stride robustness.** Aquila shows how a coercive Fourier gap can survive restriction to a progression when one has a suitable mean-square theorem. This may become relevant only after a genuine scalar-fibre signed gap has been proved independently.

Neither creates that gap.

## 7. Verdict

**Acceptance B: NO DIRECT TRANSFER.**

The first indispensable missing hypothesis is:
[
oxed{
	ext{a pointwise sign/size gap for a convolution/Fourier coefficient on every bad target.}
}
]

For Goldbach exceptions this comes from the absence of prime-pair representations plus the prime major-arc/model decomposition.

For our projected-fibre residual no analogous vanishing statement is available. Replacing it by the known collision excess is insufficient and makes the argument circular.

Therefore C07 should not spend further time adapting the Droll/Aquila energy theorems as a closure mechanism.

Return priority to:
1. the C01 Jacobian critical-locus classification;
2. weighted HBL/S4 insertion already proved on the generic shared-center sector;
3. C04/C08 all-distinct-center physical rectangle/theta route.

No generic literature survey is needed.
