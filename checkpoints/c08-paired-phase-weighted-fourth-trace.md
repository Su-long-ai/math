# C08 checkpoint 08 — paired B09 phases give a target-scale weighted fourth trace on the generic chord graph

**Status: PROVED local four-root operator theorem. Eight-root/global composition is not yet claimed.**

This checkpoint completes the sparse physical (C_4) analysis suggested by
checkpoints 06--07.

On the fully generic B09 four-root transition graph, average **both**
multiplicative phase characters:
[
lambda(c,d),qquad mu(c,d).
]

Then the character-averaged weighted Schatten fourth moment is
[
oxed{
rac1{(p-1)^2}
sum_{chi,psi}
|A_{chi,psi}|_{S_4}^4
ll
n^{-2+o(1)}.
}
	ag{1}
]

The proof has exactly two branches:

1. distinct normalized source rows (R_1
e R_2): paired phase
   cross-ratio codegree is at most (24);
2. equal normalized source rows (R_1=R_2): the first character is
   identically gauge-flat, but the second phase cuts targets by one
   nonzero bounded-degree curve, while the fixed-(R) source bucket itself
   has only (n^{-1+o(1)}) physical mass.

This is the missing gain that a single B09 phase cannot supply.

The theorem is deliberately stated on one generic four-root transition
operator.  The next audit is whether the actual eight-root B09 tensor and
the main row-to-cofactor transfer compose into this operator without
duplicating endpoint weights.

---

## 1. Setup

Work with
[
P_kappa(X)=X^3+kappa X
]
and a good first prime
[
pequiv11pmod{12}.
]

Let
[
mathcal Csubset A^2
]
be the directed physical chord set after deleting the already-separated
degenerate B09 sectors.

For
[
c=(x,y)
]
put
[
j(c)=x-y,
qquad
R(c)=rac{P(x)-P(y)}{(x-y)^2}.
]

For one generic ordered source-target chord pair
[
(c,d),
]
let
[
lambda(c,d),mu(c,d)inmathbf F_p^	imes
]
be the two B09 cofactor phases.

Let nonnegative vertex weights satisfy
[
0le b_cleeta,
qquad
sum_c b_c=mathfrak mle1.
	ag{2}
]
For the actual normalized root-pair weights,
[
b_{(x,y)}=|w_x|^2|w_y|^2,
]
we have
[
oxed{etale n^{-2}.}
	ag{3}
]

Allow an arbitrary unit edge multiplier
[
|kappa(c,d)|le1.
]
Define
[
A_{chi,psi}(c,d)
=
1_E(c,d),
sqrt{b_cb_d},
kappa(c,d),
chi(lambda(c,d))
psi(mu(c,d)).
	ag{4}
]

The theorem is uniform in the physical mask (E): deleting edges only
helps the counting bounds below.

---

## 2. Character orthogonality reduces (S_4^4) to paired cross-ratio rectangles

Expand
[
operatorname{Tr}(AA^ast AA^ast).
]
After averaging independently over
[
chi,psiinwidehat{mathbf F_p^	imes},
]
a rectangle
[
(c_1,c_2;d_1,d_2)
]
survives only if
[
oxed{
lambda(c_1,d_1)lambda(c_2,d_2)
=
lambda(c_1,d_2)lambda(c_2,d_1)
}
	ag{5}
]
and
[
oxed{
mu(c_1,d_1)mu(c_2,d_2)
=
mu(c_1,d_2)mu(c_2,d_1).
}
	ag{6}
]

The arbitrary edge multiplier contributes only a unit factor, so the
absolute contribution of a surviving rectangle is at most
[
b_{c_1}b_{c_2}b_{d_1}b_{d_2}.
	ag{7}
]

Thus it remains to bound the weighted surviving rectangle mass.

---

# Part I. Distinct normalized source rows: constant paired codegree

## 3. First phase ratio gives one exact conic

Write the fixed source chords in midpoint-gap form
[
c_i=
left(m_i+rac{j_i}{2},m_i-rac{j_i}{2}ight),
qquad
R_i=R(c_i).
]

Write a target as
[
d=
left(n+rac k2,n-rac k2ight),
]
and set
[
T_d=k^2+4kappa+12n^2.
]

Checkpoint 07 gives
[
lambda(c_i,d)
=
rac{T_d-4R_ik}{4R_ij_i}.
	ag{8}
]

Fix a first phase ratio
[
L=
rac{lambda(c_1,d)}{lambda(c_2,d)}.
]

Then
[
igl(R_2j_2-LR_1j_1igr)T_d
=
4R_1R_2(j_2-Lj_1)k.
	ag{9}
]

Assume
[
R_1
e R_2.
]
If the coefficient on the left vanished, (9) would force (k=0), because
then
[
j_2-Lj_1
=
j_2left(1-rac{R_2}{R_1}ight)
e0.
]
That is outside the live chord chart.

Hence every live solution lies on
[
oxed{
12n^2+k^2-Ck+4kappa=0
}
	ag{10}
]
for one fixed scalar
[
C=
rac{
4R_1R_2(j_2-Lj_1)
}{
R_2j_2-LR_1j_1
}.
	ag{11}
]

Put
[
N(k)=rac{Ck-k^2-4kappa}{12}.
	ag{12}
]

---

## 4. The second phase ratio becomes a low-degree equation on the conic

On (10), the switched phase for source (c_i) can be written
[
oxed{
mu(c_i,d)
=
2rac{O_i(k)+A_i(k)n}{H_i(k)+Q(k)n},
}
	ag{13}
]
where
[
egin{aligned}
O_i(k)
={}&
4k^3+(-C+2j_i)k^2\
&+
(-2Cj_i+8kappa+8R_ij_i-2j_i^2)k\
&-8kappa j_i+4R_ij_i^2-4j_i^3,
end{aligned}
	ag{14}
]
[
A_i(k)=24m_i(k-j_i),
	ag{15}
]
[
H_i(k)
=
3Ck^2
-16kappa m_i
-12R_ij_i^2
-8R_ij_im_i
-16j_i^2m_i,
	ag{16}
]
and the (n)-coefficient in the crossed row denominator is common:
[
Q(k)=2(Ck+8kappa+8k^2).
	ag{17}
]

Fix the second phase ratio
[
M=
rac{mu(c_1,d)}{mu(c_2,d)}.
]

After cross multiplication and reduction modulo
[
n^2-N(k)=0,
]
the equation is
[
oxed{
U(k)n+V(k)=0,
}
	ag{18}
]
with
[
deg U,deg Vle5.
]

Every solution therefore obeys
[
oxed{
F(k):=V(k)^2-U(k)^2N(k)=0.
}
	ag{19}
]

The point is that (F) is never the zero polynomial for two distinct
sources in the active prime pool.

---

## 5. If (M
e1), the gap polynomial has exact degree 12

Direct reduction gives
[
operatorname{lc}U
=
-64(M-1),
qquad
deg U=5.
	ag{20}
]
Since
[
N(k)=-rac1{12}k^2+O(k),
]
the degree-12 term of (F) comes only from
[
-U(k)^2N(k).
]
After clearing the fixed denominator (3), its leading coefficient is
[
oxed{
1024(M-1)^2
e0.
}
	ag{21}
]

Thus
[
deg F=12.
]

There are at most 12 target gaps (k), and then (10) gives at most two
midpoints (n) for each gap.

Hence
[
oxed{
#{d:
(lambda_1/lambda_2,mu_1/mu_2)=(L,M)
}
le24
}
	ag{22}
]
when (M
e1).

---

## 6. If (M=1), the degree drops but remains nonzero

For (M=1),
[
deg Ule4,
qquad
operatorname{lc}U=32(j_1-j_2),
	ag{23}
]
while
[
deg Vle5,
qquad
operatorname{lc}V=-32(m_1-m_2).
	ag{24}
]

The degree-10 leading coefficient of (F), after clearing the harmless
constant denominator, is a nonzero scalar multiple of
[
oxed{
12(m_1-m_2)^2+(j_1-j_2)^2.
}
	ag{25}
]

Because
[
pequiv11pmod{12},
]
the number
[
-12
]
is a quadratic nonresidue: it differs from (-3) by the square (4), and
(-3) is a nonresidue when (pequiv2pmod3).

Therefore (25) can vanish only when
[
m_1=m_2,qquad j_1=j_2,
]
i.e. when the two directed source chords are identical.

For distinct sources,
[
F
otequiv0.
]
The same bound
[
#dle24
]
therefore holds uniformly for (M=1) as well (the actual polynomial degree
is at most 10).

This proves the distinct-(R) paired codegree theorem.

---

# Part II. Equal normalized source rows: one curve, but small physical buckets

## 7. First phase holonomy is identically flat when (R_1=R_2)

Checkpoint 07 proves that if
[
R_1=R_2=R,
]
then
[
rac{lambda(c_1,d)}{lambda(c_2,d)}
=
rac{j_2}{j_1}
]
for every generic target (d).

So (5) is automatic on every rectangle with these two sources.

Only the second phase can reduce the target fibre.

---

## 8. A fixed second-phase ratio is a nonzero degree-six curve

Before imposing any first-phase conic, write the switched phase as
[
mu_i=rac{Omega_i^	imes}{ho_i}.
]

For a prescribed ratio
[
M=mu_1/mu_2,
]
targets satisfy
[
oxed{
G_M(n,k)
=
Omega_1^	imesho_2
-
MOmega_2^	imesho_1
=
0.
}
	ag{26}
]

This polynomial has total degree at most six.

Its degree-six homogeneous part is
[
oxed{
-rac1{32}
k(M-1)(k-2n)(k+2n)^4.
}
	ag{27}
]
Thus it is nonzero for (M
e1).

For (M=1), the degree-six part cancels, but the degree-five homogeneous
part is
[
oxed{
rac14
n(k+2n)^3
igl(
k(m_1-m_2)+n(j_2-j_1)
igr).
}
	ag{28}
]

For two distinct directed source chords, the last linear form is not
identically zero.  Hence
[
G_M
otequiv0
]
for every prescribed (M).

The change
[
(n,k)longleftrightarrow(z,w)
]
is invertible linear for (p>2).  Therefore (G_M) remains a nonzero
bounded-degree polynomial in the physical target endpoints.

By Schwartz--Zippel on
[
A	imes A,
]
[
oxed{
#{din A^2:mu_1(d)/mu_2(d)=M}
ll n
}
	ag{29}
]
(up to the standard (M^{o(1)}) residue-lift factor).

This is sharp enough to allow the ambient linear fibres found in
checkpoint 07.

---

## 9. Fixed-(R) source mass is (n^{-1+o(1)})

For the actual root-pair weights
[
b_{(x,y)}=|w_x|^2|w_y|^2,
qquad
|w_x|^2le n^{-1},
]
checkpoint 07 proves
[
oxed{
B_R:=
sum_{c:R(c)=R}b_c
le n^{-1+o(1)}.
}
	ag{30}
]

Also
[
sum_R B_R=mathfrak mle1.
	ag{31}
]

Therefore
[
oxed{
sum_R B_R^2
le
n^{-1+o(1)}mathfrak m.
}
	ag{32}
]

For a fixed equal-(R) source pair and one target (d_1), the surviving
second-phase ratio fixes the (M) in (29).  Hence the total target weight
of all possible (d_2) is at most
[
ll neta
le
n^{-1+o(1)}.
	ag{33}
]

Thus the complete equal-(R), distinct-source contribution to the averaged
fourth trace is
[
ll
n^{-1+o(1)}
left(sum_RB_R^2ight)
mathfrak m
le
oxed{
n^{-2+o(1)}mathfrak m^2.
}
	ag{34}
]

---

# Part III. Weighted fourth trace

## 10. Source diagonal

If
[
c_1=c_2,
]
both character constraints are automatic.  Its total contribution is
[
sum_c b_c^2left(sum_d b_dight)^2
le
etamathfrak m^3
le
oxed{
n^{-2}mathfrak m^3.
}
	ag{35}
]

---

## 11. Distinct sources with (R_1
e R_2)

Fix
[
c_1,c_2,d_1.
]
Equations (5)--(6) prescribe the ratios (L,M).  By (22), there are at
most 24 possible (d_2).

Hence
[
sum_{d_2	ext{ surviving}}b_{d_2}
le24eta.
]
Summing the remaining three vertices gives
[
oxed{
	ext{distinct-}R	ext{ contribution}
le
24etamathfrak m^3
ll
n^{-2}mathfrak m^3.
}
	ag{36}
]

---

## 12. Conclusion

Combining (34)--(36),
[
oxed{
rac1{(p-1)^2}
sum_{chi,psi}
|A_{chi,psi}|_{S_4}^4
ll
n^{-2+o(1)}.
}
	ag{37}
]

No positivity, completeness of the physical graph, or full-field target
support is used.  Arbitrary unit edge multipliers are allowed.

The only arithmetic inputs are:

- the two exact B09 phase formulas;
- the active prime condition (pequiv11pmod{12});
- the root atom cap (|w_x|^2le n^{-1});
- sparse physical endpoints (A	imes A).

---

## 13. Regression

The symbolic + finite-field regression is
[
	exttt{experiments/c08_paired_phase_c4_codegree.py}
]
(commit `a5403c4bf33ddec95a61edab37b773a5319d58e6`).

It checks:

- the reduced second-phase equation has the stated degrees and leading
  coefficients;
- the raw equal-(R) second-ratio polynomial has the degree-six and
  degree-five homogeneous parts (27)--(28);
- exhaustive (p=11) generic six-endpoint data satisfy the constant
  distinct-(R) codegree bound.

---

# 14. What this does **not** yet prove

Equation (37) is a theorem for one generic four-root paired-phase chord
operator.

The scalar residual is an eight-root covariance tensor with:

- two opposite B09 transitions;
- alternate A01 pairing / first-prime projection;
- the original (1/(N_gN_h)) row factors;
- exact lifts and A02 code labels;
- the row-to-cofactor Mellin transfer from main
  `9c6b6a24a3ed0a01a1971033382647035964d579`.

Before declaring closure, C08 must verify that the actual tensor operator
can be factored/composed so that (37) is applied **before** any endpoint
coefficient is duplicated, and that the two signs' character normalizations
do not cost a factor of (p).

This is now a concrete operator-composition audit, not a missing local
arithmetic estimate.

## 15. Immediate successor

Write the exact eight-root B09 tensor after the main
row-to-cofactor Mellin transfer and identify its two four-root factors.

Then verify one of:

1. the tensor is a contraction/direct integral of operators covered by
   (37), preserving the original (1/(N_gN_h)); or
2. one remaining coupling label prevents factorization, in which case
   isolate that label and measure its exact replication norm.

Do not reopen phase-fibre or (C_4) geometry unless this composition audit
finds a concrete mismatch.
