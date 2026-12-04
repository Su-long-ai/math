# Adversarial verifier — native one-chord (lambda)-collision has direct (O(1)) transition degree at fixed exact increment

**Status:** proved a direct C4 payment for every side-(lambda) collision in the native B09 cross-ratio. This avoids any ambiguity about importing the five-root derivative-boundary source/target orientation.

The invariant in
`c4-l2-b09-lambda-mu-crossratio.md`
is genuinely the same one-chord invariant as in the derivative-boundary supplier:
[
lambda(c)=rac{Q_kappa(c)}{j(c)}.
]
But on the bank-first globally root-injective C4 carrier one can pay a collision even more directly.

---

## 1. Fixed source chord and exact transition increment

Let
[
c=(x,y)
]
be a clean chord state modulo the native good prime (p>3).

Write
[
j_c=x-y,
qquad
s_c=x+y,
]
[
Q_c=rac{j_c^2+3s_c^2}{4}+kappa,
]
and
[
S_c=d(c)=j_cQ_c.
]

Assume
[
j_cQ_c
e0pmod p.
]
Then
[
lambda_c:=rac{Q_c}{j_c}
e0.
	ag{1}
]

Fix an exact integer transition increment
[
D
]
and let
[
d=(z,w)
]
be a target chord with
[
d(d)-d(c)=D.
	ag{2}
]

Modulo (p), its score is therefore the known value
[
S_d=S_c+ar D.
	ag{3}
]

---

## 2. Equality of the native lambda invariant fixes the target gap square

Suppose
[
oxed{lambda(d)=lambda(c)=lambda_c.}
	ag{4}
]

For the target chord,
[
S_d=j_dQ_d
=
j_d^2lambda_c.
]

Hence
[
oxed{
j_d^2
=
rac{S_d}{lambda_c}.
}
	ag{5}
]

There are at most two target gap residues
[
j_dinmathbf F_p.
]

No assumption
[
pmid D
]
is needed.

---

## 3. The target center square is then fixed

For every chosen (j_d),
[
Q_d=lambda_cj_d.
]

Using
[
Q_d
=
rac{j_d^2+3s_d^2}{4}+kappa,
]
we obtain
[
oxed{
s_d^2
=
rac{
4(lambda_cj_d-kappa)-j_d^2
}{3}.
}
	ag{6}
]

Thus there are at most two target center residues (s_d) for each gap.

Since
[
z=rac{s_d+j_d}{2},
qquad
w=rac{s_d-j_d}{2},
]
we conclude
[
oxed{
	ext{fixed }(c,D)
+
lambda(d)=lambda(c)
Longrightarrow
le4
	ext{ target chord residues modulo }p.
}
	ag{7}
]

On the globally (p)-root-injective working set, every root residue has at most one physical lift, so
[
oxed{
deg_{lambda	ext{-coll}}(c;D)=O(1).
}
	ag{8}
]

All denominator/root-repeat aliases only reduce the clean count or belong to the already separated bad charts.

---

## 4. Application to the four sides of a B09 ladder cell

For chord states
[
a,b,a',b'
]
the four differences in the native cross-ratio are
[
lambda(b)-lambda(a),
quad
lambda(b')-lambda(a'),
quad
lambda(a')-lambda(a),
quad
lambda(b')-lambda(b).
]

Their exact transition defects are, respectively,
[
D,quad D,quad Delta,quad Delta
]
up to the fixed orientation.

Thus every side collision is of the form treated in (8).

So on a fixed pair of exact defects ((D,Delta)), each collision side has bounded physical degree once one endpoint chord is fixed.

This conclusion applies equally to the native vertical sides and the companion horizontal sides. The horizontal defect need not be divisible by the native prime.

---

## 5. Collision lanes are target-scale on the fixed-(D) C4 graph

Use the opposite-transition parametrization
[
(E_{02},E_{13})
Longrightarrow
M^{o(1)}
	ext{ full C4 completions}.
]

At fixed original increment (D), let
[
N_D=|mathscr E_D|
le M^{o(1)}R_D.
]

If a (lambda)-collision occurs inside one of the two vertex transitions, then by (8) the number of collision transitions is at most the number of possible source chord states times (O(1)), hence at most
[
O(n^2)
]
on the root-injective carrier.

Pairing with an arbitrary opposite transition gives
[
M^{o(1)}n^2N_D
]
C4 candidates.

On every nontrivial hard short dyad
[
R_Dasymp Uge n,
]
this is
[
M^{o(1)}n^2U
le
M^{o(1)}nU^2,
]
the short-(C_4) target.

For a cross-side collision, fixing one transition fixes one endpoint chord; (8) gives only (O(1)) choices for the corresponding chord of the opposite transition, and its fixed-(D) partner has only (M^{o(1)}) exact-score lifts. This is no worse.

Therefore every one of the four side-(lambda) collision lanes is target-scale before any B09 character estimate is used.

---

## 6. Verifier consequence

The native B09 principal residual may legitimately assume
[
oxed{
lambda(a),lambda(b),lambda(a'),lambda(b')
	ext{ are pairwise distinct across the four cross-ratio sides}.
}
]

This payment is internal to the C4 carrier and does not rely on:

- re-paired Kummer (lambda);
- a post-hoc prime;
- a five-root common-curve orientation;
- modular-to-integer exactification.

**LIVE**

Only the lambda-generic projective-cross-ratio versus symmetric-(mu) correspondence remains on the B09 principal lane.
