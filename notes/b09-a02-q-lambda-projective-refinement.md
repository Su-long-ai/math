# B09/A02 transverse q refinement — the true B09-lambda projective action and the q^2 threshold obstruction

**Branch:** `research/b09-a02-q-lambda-projective-20261204`  
**Status:** PROVED exact bridge from the transverse score-alignment q-torus to the newly integrated one-chord B09 invariant, together with a sharp proof-order/no-go audit for the projectively constant sector. The unrestricted scalar eighth remains **OPEN**.

This note corrects the coordinate identification in
`notes/b09-a02-transverse-q-nondegenerate-torus.md`.

The q-torus there acts on the factorization
[
d(c)=j(c),C_kappa(c),
qquad
j(c)=x-y,
qquad
C_kappa(c)=x^2+xy+y^2+kappa.
]
The long-necklace full natural tag, however, is
[
Xi(c)=(J,widetilde Q,d)
=
(x-y, x^2-y^2, P_kappa(x)-P_kappa(y)).
]
Thus the q-torus cofactor (C_kappa) is **not** the natural quadratic coordinate
(widetilde Q=x^2-y^2).

The useful corrected bridge is instead to the B09 one-chord invariant from
`notes/c4-l2-b09-lambda-mu-crossratio.md`:
[
Lambda(c):=rac{C_kappa(c)}{j(c)}.
]
On a q-marked parallel pair, the vertical score equality acts on (Lambda) by an exact inverse square. This produces a genuine q-projective transition phase, but it also reveals a two-torsion gauge and shows that q-root injectivity alone cannot pay the projectively constant sector at the small-excess scale.

---

## 1. Setup: one q-marked parallel bundle

Take two canonical parallel full-label chains
[
mathcal C=(c_0,ldots,c_m),
qquad
mathcal C'=(c'_0,ldots,c'_m)
]
from one fixed cubic increment word. Write
[
d_r=d(c_r),
qquad
d'_r=d(c'_r)=d_r+Delta.
]
Use the transverse q supplier and the nondegenerate refinement, so for one root-scale prime
[
qasymp n
]
we have
[
qmid Delta,
qquad
q
mid d_rd'_r,
qquad
q
mid D_r
]
at every relevant position.

Put
[
j_r=j(c_r),quad C_r=C_kappa(c_r),
qquad
j'_r=j(c'_r),quad C'_r=C_kappa(c'_r).
]
Then
[
j'_rC'_requiv j_rC_r
otequiv0pmod q.
]
Hence
[
oxed{
	au_r:=rac{j'_r}{j_r}
=
rac{C_r}{C'_r}
inmathbf F_q^	imes.
}
	ag{1}
]

This is the genuine q-torus coordinate.

---

## 2. Exact action on the B09 one-chord invariant

Define
[
Lambda(c)=rac{C_kappa(c)}{j(c)}
]
on the nonzero-gap chart.

From (1),
[
rac{Lambda(c'_r)}{Lambda(c_r)}
=
rac{C'_r/j'_r}{C_r/j_r}
=
rac{C'_r}{C_r}rac{j_r}{j'_r}
=
	au_r^{-2}.
]
Thus
[
oxed{
Lambda(c'_r)
=
	au_r^{-2}Lambda(c_r)
pmod q.
}
	ag{2}
]

This is the exact bridge between the transverse q mark and the same physical one-chord invariant which appears in the B09 lambda--mu factorization on main.

It does **not** say that the B09 holonomy itself is principal modulo q.

---

## 3. The natural quadratic coordinate does not scale linearly

Let
[
s=x+y,
qquad
J=j=x-y,
qquad
widetilde Q=x^2-y^2=Js.
]
For odd (q
e3),
[
C_kappa(c)=rac{J^2+3s^2}{4}+kappa.
]

Under the q-torus relation
[
J'=	au J,
qquad
C'=	au^{-1}C,
]
one obtains
[
3s'^2
=
3	au^{-1}s^2
+
(	au^{-1}-	au^2)J^2
+
4kappa(	au^{-1}-1).
]
Multiplying by (J'^2=	au^2J^2),
[
oxed{
(widetilde Q')^2
=
	au,widetilde Q^2
+
rac{	au-	au^4}{3}J^4
+
rac{4kappa}{3}(	au-	au^2)J^2
pmod q.
}
	ag{3}
]

Therefore there is no lawful replacement
[
(J,widetilde Q)mapsto(	au J,	au^{-1}widetilde Q)
]
for the full natural state.

This explicitly closes the tempting but false full-label scaling shortcut.

---

## 4. The correct constant sector is constant (	au^2), not constant (	au)

Equation (2) shows that the B09 one-chord invariant only sees
[
sigma_r:=	au_r^{-2}.
]
Hence the q-projectively constant sector is
[
oxed{
sigma_0=cdots=sigma_m,
}
	ag{4}
]
equivalently
[
	au_0^2=cdots=	au_m^2.
]

This is strictly larger than
[
	au_0=cdots=	au_m.
]
Sign flips
[
	au_{r+1}=-	au_r
]
are invisible to (Lambda).

Thus the previous constant/varying-(	au) split must be refined to:

1. **projectively constant:** (	au_r^2) is constant;
2. **projectively varying:** some (	au_{r+1}^2
e	au_r^2).

The residual sign is a genuine two-torsion gauge.

---

## 5. Exact q-projective transition phase

On adjacent positions define
[
Z_r(mathcal C)
:=
rac{Lambda(c_{r+1})}{Lambda(c_r)}.
]
Then by (2),
[
rac{Z_r(mathcal C')}{Z_r(mathcal C)}
=
rac{sigma_{r+1}}{sigma_r}
=
left(rac{	au_r}{	au_{r+1}}ight)^2.
]
Put
[
oxed{
Omega_r
:=
rac{Lambda(c'_{r+1})Lambda(c_r)}
{Lambda(c_{r+1})Lambda(c'_r)}
=
left(rac{	au_r}{	au_{r+1}}ight)^2.
}
	ag{5}
]

Thus on the projectively varying sector,
[
oxed{
Omega_r
e1
}
	ag{6}
]
for at least one position.

For every multiplicative character
[
psiinwidehat{mathbf F_q^	imes},
]
[
oxed{
psi(Omega_r)
=
psi^2(	au_r/	au_{r+1}).
}
	ag{7}
]

This is a genuine q-character phase on the actual physical ladder. It is not a second copy of the B09 p-character; it comes from vertical score alignment and the physical one-chord B09 invariant.

Odd characters of the raw gap ratio (	au_r/	au_{r+1}) can still detect the sign gauge which (7) loses.

---

## 6. Lambda cross-ratio on one q-marked ladder cell

For one cell write
[
A=Lambda(c_r),quad B=Lambda(c_{r+1}),
qquad
A'=sigma_r A,quad B'=sigma_{r+1}B.
]
Whenever the four relevant lambda differences are nonzero, the lambda-side projective factor in the main B09 factorization is
[
mathfrak C_Lambda
=
rac{(B-A)(B'-A')}
{(A'-A)(B'-B)}.
]
Hence
[
oxed{
mathfrak C_Lambda
=
rac{(B-A)(sigma_{r+1}B-sigma_rA)}
{(sigma_r-1)(sigma_{r+1}-1)AB}
pmod q.
}
	ag{8}
]

In the projectively constant sector
[
sigma_r=sigma_{r+1}=sigma,
]
this becomes
[
oxed{
mathfrak C_Lambda
=
rac{sigma}{(sigma-1)^2}
rac{(B-A)^2}{AB}.
}
	ag{9}
]

Equation (9) is an exact q-side parametrization of the decomposable lambda part.

But there is no q-side identity equating (9) to the switched-kernel (mu) cross-ratio: that equality is exactly the B09 principal selector, and the present q mark does not provide it.

So (9) does not exactify the p-principal B09 relation.

---

## 7. Even granting q-root injectivity, the constant sector still has the wrong threshold

This is the key no-go.

Temporarily grant a stronger hypothesis than the direct q supplier currently gives: suppose all roots of the canonical chains lie in one globally q-root-injective support.

Fix:

- one source chain (mathcal C);
- one q;
- one value
  [
  sigmainmathbf F_q^	imes.
  ]

At position (0), the target chord (c'_0) satisfies
[
d(c'_0)equiv d(c_0)
otequiv0pmod q
]
and
[
rac{Lambda(c'_0)}{Lambda(c_0)}=sigma.
]
Since on a fixed nonzero score residue (S),
[
Lambda(c)=rac{S}{j(c)^2},
]
the prescribed (sigma) fixes
[
j(c'_0)^2.
]
There are at most two target gap residues. For each gap the score fixes (C_kappa(c'_0)), hence fixes the target center square and gives at most two target chord residues.

Global q-root injectivity therefore gives only
[
O(1)
]
physical possibilities for (c'_0).

Once (c'_0) is fixed, its exact integer score (d'_0) is fixed. The canonical full-label selection theorem says that one exact initial score supports only
[
M^{o(1)}
]
selected chains.

Therefore
[
oxed{
	ext{fixed source chain + fixed }(q,sigma)
Longrightarrow
M^{o(1)}
	ext{ projectively constant target chains.}
}
	ag{10}
]

Summing over the (q-1) possible (sigma),
[
oxed{
E_{q,mathrm{proj.const}}
ll
Kq,M^{o(1)}.
}
	ag{11}
]

By contrast, the direct q supplier gives, for each retained q,
[
oxed{
E_{q,mathrm{marked}}
gg
rac{K^2}{q}M^{-o(1)}.
}
	ag{12}
]

Thus (11) is negligible relative to (12) only if
[
Kqll K^2/q,
]
i.e.
[
oxed{
Kgg q^2M^{o(1)}.
}
	ag{13}
]

At the root scale
[
qasymp n,
]
this requires
[
Kgg n^2M^{o(1)}.
]

The actual top-word regime is only
[
Kge n^{1+eta}
]
for arbitrarily small fixed (eta>0).

Hence:

[
oxed{
	ext{q-root injectivity by itself cannot pay the projectively constant sector.}
}
	ag{14}
]

This remains true even under a stronger q-clean localization than has currently been proved for the already-selected A2 canonical chains.

The missing factor is exactly one further q-scale cancellation/measurement.

---

## 8. Why the new common-cell scalar exactification theorem does not apply here

Main now has
`notes/five-root-common-cell-scalar-exactification.md`.

That theorem requires all four target roots to lie in one actual residue cell modulo a modulus (m), with
[
m^2gg M.
]

The q-torus relation supplies neither condition:

1. it gives equality of **chord scores** modulo q, not one common root cell modulo q;
2. at the root scale (qasymp n), (Masymp n^2), the bare modulus (m=q) is only critical:
   [
   q^2asymp M,
   ]
   not power-separated above it;
3. no q(^2)-root cell is produced.

Therefore the new scalar exactification terminal cannot be invoked on the q-torus sector.

---

## 9. Relation to the p-B09 lambda--mu decomposition

On the native p-root-injective B09 carrier, main now writes principal holonomy as
[
mathfrak C_{Lambda,p}
=
mathfrak C_{mu,p}.
]

The q refinement supplies, on the **same physical ladder**,

- score alignment (qmidDelta);
- the exact projective action (2);
- the nontrivial transition phase (5) on the projectively varying sector.

It does **not** supply
[
mathfrak C_{Lambda,q}
=
mathfrak C_{mu,q}.
]

Therefore a legal two-prime successor must retain:

1. the literal p-B09 (mu)-dependent principal/rank-one structure;
2. the q-projective (Lambda) transition phase (Omega_r);

inside one common physical coefficient before a positive square or transpose turns one of them into a vertex gauge.

Naively multiplying two character savings is still unjustified.

---

## 10. Corrected exceptional-branch split

For a superlinear p-modular B09 rank-one family
[
mathscr S,
qquad
|mathscr S|=Kge n^{1+eta},
]
the transverse q supplier gives (K^{2-o(1)}) marked pairs after summing q.

The correct next split is now:

### A. q-projectively constant pairs

[
	au_r^2
	ext{ is constant over the full bounded chain word.}
]

They preserve the chain's B09-(Lambda) projective shape up to one scalar. Even with hypothetical q-root injectivity, the elementary bounded-fibre argument only gives the threshold
[
Kgg q^2.
]
A new arithmetic input is required: exact-score lift control, a second independent q-measurement, or a characteristic-zero carrier.

### B. q-projectively varying pairs

For some r,
[
Omega_r
e1.
]
They carry a genuine nonprincipal q-projective transition label
[
Omega_r
=
rac{Lambda(c'_{r+1})Lambda(c_r)}
{Lambda(c_{r+1})Lambda(c'_r)}.
]
This is the cleanest lawful second-prime phase currently available on the p-rank-one exceptional branch.

The high-value successor is a **mixed p-B09-mu / q-projective-Lambda two-port contraction** on the same original weighted closed carrier.

---

## 11. Guardrails

Do not use any of the following shortcuts:

- identify the q cofactor (C_kappa=x^2+xy+y^2+kappa) with the full-label quadratic coordinate (x^2-y^2);
- treat constant (	au) as the correct B09-projective constant sector; only (	au^2) is visible to (Lambda);
- infer B09-principal holonomy modulo q from q-score alignment;
- exactify the p-rank-one relation merely from (pqasymp M);
- invoke common-cell scalar exactification without an actual common root cell;
- multiply p- and q-character savings after a transpose/gauge collapse.

**Main scalar theorem remains OPEN.**
