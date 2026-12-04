# Adversarial verifier — D-free two-curved-layer C4 code survives, but its native-B09 lambda bridge must remain a finite physical refinement

**Audited main:** `c5e2755fe6fdc4f8715c5b27234c2620a033ba1b`.

**Status:** the D-free three-label fibre theorem
[
(t,ell,ell^+)Longrightarrow M^{o(1)}
]
full hollow (C_4) states is valid. The Section 8 statement that one curved transition defect together with the ordinary defect determines the **native** B09 (lambda)-ratio up to inversion is too strong and reintroduces a representation mismatch already falsified by the verifier.

## 1. Two different lambda ratios live on the same four roots

For an original fixed-(D) transition
[
(a_0,a_1)longrightarrow(x_0,x_1),
]
the native B09 ratio is
[
Lambda_{m nat}
=
rac{lambda(x_0,x_1)}
     {lambda(a_0,a_1)}.
]

The curved labels in the block-offset/re-paired layer are attached to
[
(a_0,x_0),qquad(a_1,x_1),
]
so the Kummer calculation directly sees
[
Lambda_{m rep}
=
rac{lambda(a_1,x_1)}
     {lambda(a_0,x_0)}.
]

They have the same exact transition increment (D), but are distinct rational functions of the four roots.

## 2. Existing genuine hollow-C4 counterexample

The verifier checkpoint
`adversarial-verifier-c4-curved-vs-native-lambda-mismatch.md`
uses a genuine twelve-root pure-cube hollow (C_4) at
[
p=113,qquad 113mid D.
]

On its four native fixed-(D) transitions:
[
egin{array}{c|c|c}
ij&Lambda_{m nat}&Lambda_{m rep}\
hline
02&56&77\
13&4&83\
03&30&85\
12&85&36
end{array}
qquad(mod113).
]

None of the native values equals the corresponding re-paired value or its inverse.

So
[
oxed{
(D,	ext{curved Kummer defect})

otLongrightarrow
Lambda_{m nat}in{Lambda_{m rep},Lambda_{m rep}^{-1}}.
}
]

## 3. The D-free finite-fibre theorem itself is unaffected

The proof of
[
(t,ell),quad ell
e0
]
recovering the source re-paired chord pair with (M^{o(1)}) multiplicity uses only the all-subset curved-chord theorem.

Likewise
[
(t,ell^+),quad ell^+
e0
]
recovers the target re-paired pair.

Combining the two recovered layers checks the common increment (D) and then the opposite-pair completion recovers the full hollow C4.

No native B09 lambda identity is used in this argument.

Therefore
[
oxed{
(t,ell,ell^+),quad ellell^+
e0
Longrightarrow
M^{o(1)}
	ext{ full physical hollow C4 states}
}
]
survives exactly as stated.

## 4. Strong correct replacement for Section 8

Once ((t,ell,ell^+)) is fixed, there are only (M^{o(1)}) full physical C4 states.

Every native B09 quantity is a deterministic rational function of one such physical state.

Hence
[
oxed{
(t,ell,ell^+)
Longrightarrow
M^{o(1)}
	ext{ possible native B09 }lambda	ext{-ratios, }mu	ext{-values and holonomies}.
}
]

This is enough for any later deterministic refinement: one may split the three-label cell into (M^{o(1)}) native-B09 subcells with no polynomial cost.

What is unavailable is the sharper algebraic assertion that a curved defect alone reads the native ratio up to inversion.

## 5. Consequence for the modular principal escape

The proposed successor remains viable in the corrected form:

- the superwide physical family is encoded by three exact integer labels ((t,ell,ell^+)) with subpower fibre;
- after an (M^{o(1)}) refinement, the actual native B09 projective data are fixed as well;
- one may then test whether a dimension-two modular principal correspondence can occupy too many three-label cells.

This is a **finite physical refinement**, not a curved-to-native lambda identity.

## 6. Verdict

**SURVIVES**
- D-free two-curved-layer code;
- zero-layer payment in the stated high range;
- three-label support reduction.

**WITHDRAW**
- “curved defect + ordinary defect directly determines native B09 lambda ratio up to inversion.”

Use the already-proved subpower physical refinement instead.
