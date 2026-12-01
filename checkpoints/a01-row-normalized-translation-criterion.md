# A01 checkpoint — row-normalized translation criterion

**CLAIM — PROVED reduction; row theorem OPEN.**

For one good first prime, let (N_g) be the number of true pair records
whose exact pair score lies in residue row (g).  Injectivity of
(P(A_p)mod p) gives (N_gle n).

If (C_g(t)) counts row-(g) pair-of-pair records with exact nonzero
translation (t), and
[
R_p(t)=#{g:C_g(t)>0},
]
then the exact conditional-walk normalization gives
[
W_p(t)
=
rac1{n^2}sum_grac{C_g(t)}{N_g}
le
rac{D R_p(t)}{n^2},
]
where (D=M^{o(1)}) is the binary score multiplicity.  Consequently
[
|V_p|_2^2
le
rac D{n^2}max_tR_p(t).
]

Therefore the row theorem
[
R_p(t)ll M^eta n
]
would imply, after averaging the genuine first-prime tests,
[
|{|F|gelambda n}|
ll_{lambda,P,eta}M^eta n^{-3}
]
for every fixed (lambda>0), hence the target (M^eta n^5) contribution
for every fixed-ratio dyadic band.

This is weaker than the generic fixed-level target (c_tll M^eta n):
a bounded number of active rows can still contain many records.

A tempting refinement that conditions first on both score residue and
exact gap is **not valid at the needed scale**: its zero-frequency
subtraction can accumulate over (n^2) nonempty cells and consume the
entire fixed-ratio signal.

**EXPERIMENT.** `experiments/a01_row_translation_scan.py` performs exact
finite scans for several growing model families.  It is only a
counterexample search; no finite output is used as a theorem.

**NEXT.** Prove or refute the active-row theorem using the already
available nonzero determinant, exact determinant norm, and nearly
injective gap-pair structure.  If the unweighted row count fails, replace
it by the weighted row quantity that appears in the exact conditional
normalization rather than falling back to raw (c_t).
