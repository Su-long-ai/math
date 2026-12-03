# Integrator correction — CP85 carries an additional n^{-2} in the harmonic term

**Status: PROVED normalization repair. This repairs the displayed statement of C03 checkpoint 85 and validates the scaling used in checkpoints 89/91.**

C03 checkpoint 85 defines
[
lambda_q=rac1{n^2N_{g(q)}},
qquad
mu_C=sum_{qin C}lambda_q,
qquad
H_C=sum_{g	ext{ active in }C}rac1{N_g},
]
and
[
I_{C,D}(c)
=
sum_{substack{qin C, rin D\
(A(r)-A(q))(B(r)-B(q))=c}}
lambda_qlambda_r.
]

The checkpoint's displayed equations (5), (9), (10) state the weaker bound
[
I_{C,D}(c)
ll
rac{M^{o(1)}}{n^2}
+
min(mu_C H_D,mu_D H_C).
	ag{1}
]
That display is not the normalization actually proved by its preceding argument.

## 1. What CP81 gives for one source and one target row

Fix a physical source record (qin C), one target original row (h), target score plane (D), and nonzero product label (c).

CP81's absolute translated-hyperbola fibre leaves (M^{o(1)}) target records in the fixed ((h,D))-cell.

Each target record has weight
[
lambda_r=rac1{n^2N_h}.
]

Therefore, exactly as CP85 equation (7) records,
[
oxed{
sum_{substack{rin D, g(r)=h\
(A(r)-A(q))(B(r)-B(q))=c}}
lambda_r
ll
rac{M^{o(1)}}{n^2N_h}.
}
	ag{2}
]

There is no source-independent exceptional term in (2).

## 2. Sum target rows

Summing (2) over rows active in (D),
[
oxed{
sum_{substack{rin D\
(A(r)-A(q))(B(r)-B(q))=c}}
lambda_r
ll
rac{M^{o(1)}}{n^2}H_D.
}
	ag{3}
]

This is CP85 equation (8).

## 3. Sum source records with their actual weights

Now multiply (3) by (lambda_q) and sum (qin C):
[
egin{aligned}
I_{C,D}(c)
&ll
sum_{qin C}
lambda_q
rac{M^{o(1)}}{n^2}H_D\
&=
oxed{
rac{M^{o(1)}}{n^2}mu_C H_D.
}
end{aligned}
	ag{4}
]

Reversing source and target gives
[
oxed{
I_{C,D}(c)
ll
rac{M^{o(1)}}{n^2}mu_D H_C.
}
	ag{5}
]

Hence the correct symmetric statement is
[
oxed{
I_{C,D}(c)
ll
rac{M^{o(1)}}{n^2}
min(mu_C H_D,mu_D H_C).
}
	ag{6}
]

The standalone (M^{o(1)}/n^2) term in the old displayed formula is unnecessary; more importantly, the harmonic terms in the old display omitted the same (n^{-2}) factor already present in the proof.

## 4. Correct energy consequence

Since product-label cells partition a subset of the complete pair mass,
[
sum_c I_{C,D}(c)lemu_Cmu_D.
	ag{7}
]

Therefore
[
sum_{c
e0}I_{C,D}(c)^2
le
(max_c I_{C,D}(c))sum_cI_{C,D}(c),
]
so (6) gives
[
oxed{
sum_{c
e0}I_{C,D}(c)^2
ll
rac{M^{o(1)}}{n^2}
mu_Cmu_D
min(mu_C H_D,mu_D H_C).
}
	ag{8}
]

This is stronger than the old displayed CP85 energy bound.

## 5. CP89 light-plane summation is therefore correctly scaled

If (H_Cle L), use the symmetric half of (6):
[
I_{C,C+	au}(c)
ll
rac{M^{o(1)}}{n^2}
mu_{C+	au}H_C
le
rac{M^{o(1)}L}{n^2}mu_{C+	au}.
	ag{9}
]

If (H_{C+	au}le L), use the other half:
[
I_{C,C+	au}(c)
ll
rac{M^{o(1)}L}{n^2}mu_C.
	ag{10}
]

Thus summing all light-involved (C)'s at fixed ((	au,c)) costs no number-of-planes factor:
[
N_{	au,c}^{m light}
ll
rac{M^{o(1)}L}{n^2}
sum_Cmu_C.
	ag{11}
]

The total fixed-level conditional mass is (M^{o(1)}) in the repository normalization, so the subpower factor is absorbed:
[
oxed{
N_{	au,c}^{m light}
ll
rac{M^{o(1)}L}{n^2}.
}
	ag{12}
]

Together with total pair mass (M^{o(1)}), this yields
[
oxed{
sum_{	au,c}
|N_{	au,c}^{m light}|^2
ll
rac{M^{o(1)}L}{n^2}.
}
	ag{13}
]

Hence the scaling used by CP89 is valid after correcting CP85's displayed formula.

## 6. Consequence

For every fixed (delta>0), a scalar native nonprincipal variance
[
mathcal Q_{m np}ge n^{-2+delta-o(1)}
]
cannot be supported on plane pairs with one harmonic endpoint
[
H_Cle n^{delta/2}.
]

Therefore a fixed-power failure forces
[
H_p(t)ge n^{delta/2-o(1)}
]
on the same exact level, as claimed in CP89/91.

This repairs the normalization without introducing any new theorem: it is the direct multiplication of CP81's uniform fixed-source target mass by the already-defined source mass (mu_C).
