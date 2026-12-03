# C4 / ℓ=2: local triangle raw-moment labels and the broad-transition residual

**Branch:** `research/c4-l2-positive-closure-20261204`  
**Status:** PROVED (M^{o(1)}) operator norm for one fixed local ((H,Q)) transition label. Consequently any role-separated Cayley triangle kernel supported on at most (n) such labels already satisfies the required square-root (M^{o(1)}n) bound.

Continue from
`c4-l2-role-separated-cayley-triangle-operator.md`.

The proper (012) transition uses three genuine ordered chord states
[
e=01,qquad f=02,qquad g=12
]
with six distinct root roles and exact integer score transport
[
d_f=d_e+d_g.
	ag{1}
]

This note attaches a true two-dimensional raw moment label to that transition.
The cubic coordinate is then forced by (1).  Fixing the two lower coordinates
makes the transition graph divisor-thin in **both** directions.

Thus the square-root Kummer operator can only fail on a branch that is broad
in these actual lower moments.

---

## 1. Local transition moments

For an oriented chord state (r), write
[
J_r=y_r-x_r,
qquad
Q_r=y_r^2-x_r^2,
qquad
C_r=y_r^3-x_r^3.
]
Then
[
d_r=C_r+kappa J_r.
	ag{2}
]

For a proper score-additive transition (1), define
[
oxed{
H=J_f-J_e-J_g,
qquad
K=Q_f-Q_e-Q_g.
}
	ag{3}
]

Using (1)--(2),
[
0=d_f-d_e-d_g
=
(C_f-C_e-C_g)+kappa H,
]
hence
[
oxed{
C_f-C_e-C_g=-kappa H.
}
	ag{4}
]

So the six actual roots in one transition satisfy one fixed signed
degree-(1,2,3) moment vector
[
(H,K,-kappa H).
	ag{5}
]

No auxiliary moment is introduced.

---

## 2. Fixed global transition label has (M^{o(1)}n^3) triples

Fix ((H,K)).

The six role-separated roots solve the degree-three Vinogradov system
[
sum_{i=1}^3 X_i-sum_{i=4}^6X_i=H,
]
[
sum_{i=1}^3 X_i^2-sum_{i=4}^6X_i^2=K,
]
[
sum_{i=1}^3 X_i^3-sum_{i=4}^6X_i^3=-kappa H.
	ag{6}
]

The number of solutions in arbitrary subsets of (A) is bounded by the
corresponding Fourier coefficient of the degree-three sixth moment.  The
critical Vinogradov mean-value estimate gives
[
oxed{
N_{m tr}(H,K)ll M^{o(1)}n^3.
}
	ag{7}
]

Root-role restrictions, the nonzero score condition and six-distinctness only
decrease this count.

---

## 3. Fixed source edge and fixed label have divisor-thin completion

Now fix the complete source edge state
[
e=(x_e,y_e)
]
and one label ((H,K)).

Equations (3)--(4) for the four remaining roots of (f,g) become
[
J_f-J_g=J_e+H,
]
[
Q_f-Q_g=Q_e+K,
]
[
C_f-C_g=C_e-kappa H.
	ag{8}
]

Thus ((f,g)), viewed as one ordered four-root record, has fixed ordinary,
quadratic and cubic defects.

On the six-distinct role-separated branch, the standard four-root resultant
identity gives only
[
M^{o(1)}
	ag{9}
]
ordered completions.  Explicitly, after setting
[
h=J_e+H,qquad q=Q_e+K,qquad c=C_e-kappa H,
]
the nonzero product
[
h^4+3q^2-4hc
]
is (12) times the four cross-root differences; divisor enumeration fixes
their pattern and the lower moments fix the common translation, exactly as
in the existing four-root raw-fibre proofs.

Therefore
[
oxed{
deg_{m out}(e;H,K)le M^{o(1)}.
}
	ag{10}
]

The same argument with the target state (f) fixed gives
[
oxed{
deg_{m in}(f;H,K)le M^{o(1)}.
}
	ag{11}
]

All fixed role subsets are allowed.

---

## 4. Label-resolved Kummer operator has (M^{o(1)}) norm

Let
[
K_{chi;H,K}^{012}
]
be the role-separated Kummer kernel from the preceding checkpoint, retaining
only transition triples with local label ((H,K)).

Each matrix entry is a sum of at most (M^{o(1)}) unit complex phases.
More importantly, by (10)--(11), the absolute row sums and column sums are
both (M^{o(1)}).

Schur's test therefore gives
[
oxed{
|K_{chi;H,K}^{012}|_{2	o2}
le M^{o(1)}.
}
	ag{12}
]

This estimate does not use character cancellation at all.

---

## 5. Any (n)-sized local moment menu already closes the Ceva operator

For a set of labels
[
mathcal Lsubsetmathbb Z^2,
]
put
[
K_{chi;mathcal L}^{012}
=
sum_{(H,K)inmathcal L}
K_{chi;H,K}^{012}.
]
By (12),
[
oxed{
|K_{chi;mathcal L}^{012}|
le M^{o(1)}|mathcal L|.
}
	ag{13}
]

Hence if
[
|mathcal L|le M^{o(1)}n,
	ag{14}
]
then
[
|K_{chi;mathcal L}^{012}|
le M^{o(1)}n,
]
which is exactly the square-root input required by the role-separated
triangle-trace closure.

Therefore every genuine tangent-Ceva family whose (012) transitions are
supported on an (M^{o(1)}n)-sized exact ((H,K)) menu is already fifth-scale.
The same holds for either of the other two triangle positions.

---

## 6. The exact residual

After this deletion, any counterexample to the square-root triangle theorem
must be broad in the local two-dimensional moment label:
[
oxed{
|operatorname{supp}(H,K)|
>
M^{-o(1)}n
}
	ag{15}
]
for every triangle position carrying a positive share of the operator mass.

This broadness is different from the previously proved broad Hamiltonian
joint curl:

- the Hamiltonian curl is the **difference of two face labels**;
- ((H,K)) here is one **single six-root transition label**.

Both are real and can now be retained simultaneously.

The highest-value nonprincipal P0 is therefore:

> obtain cancellation between many label-resolved sparse operators
> (K_{chi;H,K}), rather than bounding one fixed label;
> equivalently, exploit the two-dimensional distribution of true transition
> moments together with the Kummer cross-ratio.

A proof that simply sums the norms in (12) loses exactly the broad-label
factor isolated here.

**Main scalar theorem remains OPEN.**
