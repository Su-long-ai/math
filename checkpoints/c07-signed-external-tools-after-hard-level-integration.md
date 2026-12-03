# C07 checkpoint 03 — newest signed trace-function tools do not improve the hard-level frontier; exact fixed-λ and support obstructions

**Status: AUDITED / exact non-import results.**  
Issue: #28. Branch: `research/c07-external-theorems`.

This checkpoint updates C07 after the 2026-12-03 integration batch:

- C01 now pays every exact level with
  [
  A_t:=sum_g C_g(t)/N_gle n^{5/3+o(1)}
  ]
  by a direct one-character fourth trace;
- every surviving hard level has (A_tge n^{5/3-o(1)}), hence a polynomial-arm common-boundary short theta;
- C01 proves the length-three B04 path voltage is nonconstant on every generic fixed-boundary code component;
- C02 proves reciprocal-row weighted polynomial diversity of genuine nonzero B04 triangle voltages;
- C08 proves the joint target fibre of genuine weighted voltage and the **actual single B09 character quotient holonomy** is (M^{o(1)}), uniformly in equal and unequal source gaps.

Thus the remaining scalar problem is no longer local rational-function geometry. It is proof order: retain the one physical character before positivity / scalarization on the common-boundary carrier.

I checked the strongest nearby external character-sum tools against this corrected frontier. None currently gives a black-box improvement. The reasons are exact and different.

---

## 1. Yao's 2026 Möbius composition theorem has a fixed reciprocal coefficient

Yao Zhi, arXiv:2611.26661, Section 3, studies
[
h_{a,z}(x)=acirc f(zcirc x).
]
In the additive case a fixed nonaffine Möbius map is normalized to
[
oxed{
h_{a,z}(x)=a+rac{lambda}{x+z},
qquad lambda
e0 	ext{fixed}.
}
	ag{1}
]

This fixed (lambda) is not cosmetic.  It is the projective invariant that
drives the regular composition-energy bound: for two maps with pole
difference (t
e0), the reciprocal coefficient of the relative
composition is
[
-lambda^2/t^2,
]
which determines (t) up to at most two possibilities.

The exact fixed-edge C07 normal form is instead
[
f_{a,b,r}(u)
=
a+rac{H(1-ru)}{C-bu}.
]
For (b
e0), write it uniquely as
[
oxed{
f_{a,b,r}(u)
=
A+rac{Lambda}{u+z},
}
	ag{2}
]
where
[
oxed{
A=a+rac{Hr}{b},qquad
z=-rac Cb,qquad
Lambda=rac{H(rC-b)}{b^2}.
}
	ag{3}
]

The coefficient (Lambda) varies with the physical prefix.

### 1.1 Exact double-translation invariant

Represent
[
xmapsto A+rac{Lambda}{x+z}
]
by the matrix normalized to lower-left entry (1):
[
M(A,z,Lambda)
=
egin{pmatrix}
A&A z+Lambda\
1&z
end{pmatrix}.
]
Then
[
oxed{det M=-Lambda.}
	ag{4}
]

Left and right additive translations are represented by unipotent matrices
of determinant (1), and they preserve the lower-left normalization.
Hence
[
oxed{
Lambda
	ext{ is invariant under the left/right translation orbit used in Yao's
additive composition family.}
}
	ag{5}
]

Under one fixed affine rescaling of source and target, every (Lambda)
is multiplied by the same nonzero constant.  Therefore ratios
(Lambda_1/Lambda_2) are invariant.

Consequently, a physical prefix family carrying two distinct nonzero
(Lambda)-values cannot be a single Yao fixed-(f) family after any fixed
additive/affine coordinate normalization.

This is independent of checkpoint 02's moving-pole obstruction: even after
the pole is allowed to move by translations, the reciprocal coefficient
still obstructs the composition-energy import.

Partitioning by exact (Lambda) is not free; the current hard inverse may
have polynomial (Lambda)-support and there is no external square-function
theorem in arXiv:2611.26661 that sums those fixed-(Lambda) composition
families without reintroducing the same replication problem.

---

## 2. Fouvry--Shparlinski--Xi 2026 has excellent exponents but the wrong physical coordinate support

Fouvry--Shparlinski--Xi, arXiv:2610.01524, study
[
sum_{asim A}sum_{bsim B}sum_{csim C}
alpha(a,b)eta(c)chi(f(a)+bc)
	ag{6}
]
with arbitrary bounded weights.

For general (eta) and (deg f=2,3), their balanced corollary is
nontrivial once
[
A,B,C>p^{1/6+arepsilon}.
]
They also note bounded-degree rational-function extensions with a smaller
saving.

At the critical scalar scale (p=n^{2+o(1)}), a genuine
(p^{1/2+o(1)}) coordinate range would be far above this threshold.

But the theorem variables are **integer intervals**
[
asim A,quad bsim B,quad csim C,
]
with in particular the short-product restriction (BCll p).
Arbitrary weights may delete points *inside one such box*, but they do not
remove the need to place the physical variables in one controlled interval
box.

Our hard-level roots/chords occupy an arbitrary subset of an integer range
of height (Masymp p).  Covering a worst-case support by
(p^{1/2+o(1)})-length boxes costs (p^{1/2-o(1)}=n^{1-o(1)}) boxes in one
coordinate alone.  That loss is larger than the saving currently needed.

More importantly, the physical one-character quotient
[
	heta(q,r)=lambda(q,r)/mu(q,r)
]
is a bounded-degree rational function of **two chord states**, not presently
of the separated form
[
f(a)+bc
]
with a row-weight tensor (alpha(a,b)eta(c)).

Therefore the attractive (p^{1/6+arepsilon}) threshold is not a
legitimate plug-in to the current hard theta.

---

## 3. Fouvry--Shparlinski--Xi quadrilinear and determinant theorems have the same structured-range issue

The 2026 revision of arXiv:2404.09295 treats
[
chi(akell+bmn)
]
with weights coupling ((ell,m)) and ((k,n)), and obtains power savings
for very short **interval ranges**.

Fouvry--Shparlinski, arXiv:2210.15761, obtains power saving for
[
chi(ad-bc)
]
with matrix entries in the interval ([1,N]), as short as
(Nge p^{1/8+arepsilon}).

These are genuinely close algebraically to the canonical symplectic carry
[
K=U_0V_1-U_1V_0.
]
But they do not allow four arbitrary physical coordinate sets spread across
the full residue field at no cost.

Also, (K) is a **replication label**, whereas the signed scalar kernel is
the one physical B09 quotient character.  No identity currently turns that
character into (chi(K)).  Thus even a determinant character bound would
hit the wrong spectral variable unless another exact bridge is proved.

---

## 4. General bilinear trace-function results do not type-check the physical two-chord kernel

Two relevant papers are:

- Ping Xi, arXiv:2211.14702: bilinear trace functions over arbitrary subsets;
- Fouvry--Kowalski--Michel--Sawin, arXiv:2511.09459 (2026 revision).

Xi's arbitrary-set theorem acts on
[
sum_{minmathcal M}sum_{ninmathcal N}
alpha_meta_n K(mn)
	ag{7}
]
for bountiful rank-(ge2) sheaves (and specified Kloosterman-type
exceptions).  It essentially reaches, rather than beats in complete
generality, the Pólya--Vinogradov barrier.

The current one-character Kummer phase is rank one and, more importantly,
our kernel is not a one-dimensional product kernel (K(mn)): each source
and target is a physical chord state with two root coordinates plus exact
row/level decorations.

The newer Fouvry--Kowalski--Michel--Sawin paper does contain a Section 9.11
explaining how its **method** can handle rank-one trace functions
[
chi(f(x))psi(g(x))
]
when the associated moment-diagonal varieties are sufficiently small.
But its turnkey Type-I/II theorems are again for monomial kernels
[
K(m^b n^c)
]
with interval variables.

For rank one the paper explicitly says that a concrete application reduces
to classifying when derived rational functions become constant and leaves
that application-specific analysis to the reader.

That application-specific algebra is exactly what C01/C03/C08 have now
already performed for the physical quotient holonomy:

- rooted one-character closing fibre (O(nM^{o(1)}));
- hard-level (S_4) threshold (A_t=n^{5/3});
- joint genuine weighted-voltage + one-character target fibre
  (M^{o(1)}).

So invoking the general trace-function machinery would not remove the
remaining **proof-order / physical-mask** problem; it would first require
rebuilding the same moment-diagonal geometry in a less faithful
parameterization.

---

## 5. External theorem decision after the latest integration

The following external routes are now **rejected as direct plug-ins**:

1. positive Möbius incidence on the fixed-edge book;
2. Yao fixed-(lambda) Möbius composition energy;
3. Yao polynomial spectral family;
4. short-interval trilinear/quadrilinear character sums;
5. interval determinant character sums;
6. general monomial trace-function bilinear forms.

This does **not** say these tools are weak.  In every case the numerical
exponent is ample.  The failure is that they first compress away exactly
the physical labels or proof order that the scalar argument must retain.

The strongest available single-character fourth-trace input for the actual
hard carrier is now internal, not external.

---

## 6. Highest-value C07 successor

C07 should therefore stop searching for another character-sum black box on
the already-closed local holonomy geometry.

Return to the other external-theorem lane in Issue #28:

[
oxed{
K=det(L_0,L_1)
}
]
for the canonical lift vectors.

The next search should target **positive determinant / symplectic energy**
for arbitrary planar sets with weights:
[
sum_K r_+(K)r_-(-K),
]
or pinned-area / alternating-form energy estimates that survive arbitrary
support and can be combined with the exact row weights.

Unlike the character-sum tools above, such a theorem would act on the
actual endpoint-replication label before the single character is inserted,
so it could reduce the global proof-order burden rather than duplicate an
already-proved local fibre theorem.

No global STATUS.md or HANDOFF.md edit is made.
