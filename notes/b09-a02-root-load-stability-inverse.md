# B09/A02 — stability and dyadic inverse for the weighted companion-root load

**Branch:** `research/b09-a02-moving-denominator-scalar-source-20261204-v2`  
**Status:** PROVED analytic inverse for the new rooted (L^{3/2}) obstruction. No scalar-eighth closure is claimed.

The weighted pair-state refinement reduces the old free-root factor (n) to
[
R_{3/2}(t)^2,
qquad
R_{3/2}(t):=sum_a L_a(t)^{3/2},
]
where
[
L_a(t)=sum_{substack{R\ain V(R)}}rac1{N_{g(R)}}.
]

This note records the exact equality/stability structure of
[
R_{3/2}^2
le
left(sum_aL_aight)
left(sum_aL_a^2ight).
]
It converts a surviving large-(R_{3/2}) branch into a concrete nearly
single-scale rooted carrier, which is the correct input for the existing
shared-root / harmonic-row / theta machinery.

---

## 1. Abstract three-moment identity

Let
[
L_age0,
qquad
S_1:=sum_aL_a,
qquad
S_2:=sum_aL_a^2,
qquad
S_{3/2}:=sum_aL_a^{3/2}.
	ag{1}
]

Assume (S_1>0).  Put the probability measure
[
mu(a):=rac{L_a}{S_1}
	ag{2}
]
on the positive-load roots and define
[
X(a):=sqrt{L_a}.
	ag{3}
]

Then
[
mathbb E_mu X
=
rac{S_{3/2}}{S_1},
qquad
mathbb E_mu X^2
=
rac{S_2}{S_1}.
	ag{4}
]

Define the Cauchy efficiency
[
oxed{
ho
:=
rac{S_{3/2}^2}{S_1S_2}
in(0,1].
}
	ag{5}
]

Let
[
m:=mathbb E_mu X=rac{S_{3/2}}{S_1}.
	ag{6}
]
Then (4)--(5) give the exact variance formula
[
oxed{
operatorname{Var}_mu(X)
=
m^2left(ho^{-1}-1ight).
}
	ag{7}
]

Thus the loss in the Cauchy inequality is *exactly* the coefficient of
variation of the square-root rooted load under the reciprocal-mass measure.

---

## 2. Near equality forces one rooted-load scale

For any (eta>0), Chebyshev applied to (7) gives
[
oxed{
muleft(
left|rac{sqrt{L_a}}m-1ight|geeta
ight)
le
rac{ho^{-1}-1}{eta^2}.
}
	ag{8}
]

In particular, if
[
hoge1-arepsilon,
]
then
[
ho^{-1}-1
le
rac{arepsilon}{1-arepsilon},
]
so all but
[
O(arepsilon/eta^2)
]
of the reciprocal root mass lies on roots satisfying
[
(1-eta)^2m^2
le
L_a
le
(1+eta)^2m^2.
	ag{9}
]

The natural rooted-load scale is therefore
[
oxed{
lambda_*:=m^2
=
left(rac{S_{3/2}}{S_1}ight)^2.
}
	ag{10}
]

This is a stability theorem, not merely a dyadic pigeonhole.

---

## 3. A constant-efficiency branch already gives a broad single-scale carrier

One does not need (ho	o1).

Fix
[
0<ho_0le1
]
and assume
[
hogeho_0.
	ag{11}
]

Paley--Zygmund for the nonnegative variable (X), with any
(0<	heta<1), gives
[
mu(Xge	heta m)
ge
(1-	heta)^2
rac{m^2}{mathbb E_mu X^2}
=
(1-	heta)^2ho
ge
(1-	heta)^2ho_0.
	ag{12}
]

Markov applied to (X^2) gives, for every (C>0),
[
mu(X>Cm)
le
rac{mathbb E_mu X^2}{C^2m^2}
=
rac1{ho C^2}
le
rac1{ho_0C^2}.
	ag{13}
]

Choose, for example,
[
	heta=rac12,
qquad
C=4ho_0^{-1}.
]
Then the set
[
mathcal R_*=
left{
a:
rac14lambda_*
le
L_a
le
16ho_0^{-2}lambda_*
ight}
	ag{14}
]
carries a positive (ho_0)-dependent fraction of the reciprocal root
mass:
[
oxed{
sum_{ainmathcal R_*}L_a
ge
c(ho_0)S_1.
}
	ag{15}
]

Thus any branch on which the Cauchy efficiency is bounded below by a fixed
constant has a genuine bounded-width rooted-load dyad carrying a fixed
fraction of the mass.

---

## 4. Size of the extracted root set

On the carrier (14),
[
L_aasymp_{ho_0}lambda_*.
]
Using (15),
[
|mathcal R_*|lambda_*
asymp_{ho_0}
S_1.
]
Therefore
[
oxed{
|mathcal R_*|
asymp_{ho_0}
rac{S_1}{lambda_*}
=
rac{S_1^3}{S_{3/2}^2}.
}
	ag{16}
]

Likewise its rooted square mass is
[
sum_{ainmathcal R_*}L_a^2
asymp_{ho_0}
|mathcal R_*|lambda_*^2
asymp_{ho_0}
rac{S_{3/2}^2}{S_1}.
	ag{17}
]

When (hoasymp1), equation (5) says
[
S_2
asymp
rac{S_{3/2}^2}{S_1},
]
so (17) captures a constant fraction of the whole rooted (L^2) mass as
well.

This is exactly the uniform-load model:
if (K) roots all have load (lambda), then
[
S_1=Klambda,quad
S_2=Klambda^2,quad
S_{3/2}=Klambda^{3/2},quad
ho=1,
]
and (16) returns (K) exactly.

---

## 5. Physical translation on the hard exact level

For the fixed-level record family in the B09/A02 two-port problem,
[
L_a=L_a(t),
]
and every retained record has only (O(1)) physical root roles.  Hence
[
S_1
=
sum_aL_a(t)
asymp
A_t.
	ag{18}
]
On the fully four-distinct convention with all four root roles counted once,
one has the exact identity
[
S_1=4A_t.
	ag{19}
]

Also
[
S_2=B_t,
qquad
S_{3/2}=R_{3/2}(t).
	ag{20}
]

Therefore
[
oxed{
ho_t
=
rac{R_{3/2}(t)^2}
{left(sum_aL_a(t)ight)B_t}
asymp
rac{R_{3/2}(t)^2}{A_tB_t}.
}
	ag{21}
]

The weighted pair-state theorem can be written
[
mathbb E_chi|M_chi|_{HS}^2
ll
M^{o(1)}
J_t^2
ho_t
left(sum_aL_a(t)ight)B_t.
	ag{22}
]

Thus a polynomially small (ho_t) is itself a polynomial operator gain.
Only the branch
[
ho_tge n^{-o(1)}
	ag{23}
]
needs an inverse analysis.

After a subpower dyadic loss, (12)--(16) then provide a physical root set
[
mathcal R_*
]
with
[
sum_{ainmathcal R_*}L_a(t)
ge
n^{-o(1)}A_t,
	ag{24}
]
all loads in one subpower-width dyad
[
L_a(t)asymp n^{o(1)}lambda_*,
	ag{25}
]
and
[
oxed{
|mathcal R_*|
=
n^{o(1)}
rac{A_t^3}{R_{3/2}(t)^2}.
}
	ag{26}
]

No record is reweighted in this extraction.

---

## 6. Combine with the surviving pair-state obstruction

The preceding weighted pair-state note shows that failure to improve the
old (nJ_t^4) endpoint by a fixed power forces
[
R_{3/2}(t)^2
ge
n^{1-o(1)}J_t^2.
	ag{27}
]

On the subpower-Cauchy-loss branch (23), the extracted root carrier therefore
has
[
|mathcal R_*|
le
n^{o(1)}
rac{A_t^3}{nJ_t^2}.
	ag{28}
]

Each root in (mathcal R_*) has reciprocal record load
[
oxed{
L_a(t)
=
n^{o(1)}
left(rac{R_{3/2}(t)}{A_t}ight)^2.
}
	ag{29}
]

So the surviving free-companion obstruction is no longer an arbitrary set of
(n) roots.  It is a root family with simultaneously:

1. one exact scalar level (t);
2. nearly uniform reciprocal-row load;
3. a polynomial share of the original rooted mass;
4. the same B09/A02 role, boundary and one-character provenance.

That is the correct deterministic carrier for the next arithmetic inverse.

---

## 7. Interface with the existing harmonic/shared-root machinery

The quantity
[
B_t=sum_aL_a(t)^2
]
is exactly the same-level shared-root square used in C03 checkpoint 43.
The extracted set (24)--(25) retains a constant/subpower fraction of that
square whenever (ho_t) is bounded below by a constant, and at least a
controlled fraction on any dyadic (ho_t)-branch.

Therefore the next step may be performed **inside the existing physical
root graph**:

- retain only records incident to (mathcal R_*);
- keep their original (1/N_g) weights;
- use the already-selected exact level (t);
- feed the uniform rooted load into the harmonic-row inverse / same-level
  endpoint-disjoint graph / polynomial-arm theta.

No new Fourier projector, denominator menu, or target-selected prime is
introduced.

The useful distinction is now:

### Diffuse rooted-load branch
[
ho_tle n^{-eta}.
]
The weighted pair-state upper gains (n^{-eta}) immediately.

### Stable rooted-load branch
[
ho_tge n^{-o(1)}.
]
A subpower-width root-load carrier (24)--(29) exists and must be analyzed
arithmetically.

---

## 8. What this does not prove

This note does **not** assert that a uniform rooted-load carrier is already a
contradiction.

A regular row-incidence model can have many roots with comparable reciprocal
load.  The extra cubic/B09/A02 structure still has to be used.

Nor does (26) by itself force a long theta: the existing harmonic-row theorem
also uses the distinct-row and shared-root-light conditions selected on the
same hard level.

The point is that the new pair-state obstruction now enters that machinery in
a canonical single-scale form rather than as an unweighted free-root count.

---

## 9. Exact successor

On the stable branch, work on the extracted root set (mathcal R_*) and
prove one of:

1. a fixed-power deficit for endpoint-disjoint pair-state neighbors incident
   to roots of common load (lambda_*);
2. a transfer from the uniform rooted load to a power-large harmonic-row
   load on the same records, then invoke the already-integrated theta;
3. a growing physical example realizing the uniform-load scale together with
   the exact B09 one-character holonomy, which would certify that the
   pair-state tensor flattening is sharp.

This is the first remaining step after the moving-denominator phase itself
has been fully typed.

---

## 10. Verdict

**PROVED**
[
operatorname{Var}_mu(sqrt{L})
=
left(rac{S_{3/2}}{S_1}ight)^2
(ho^{-1}-1).
]

**PROVED**
A non-negligible Cauchy efficiency extracts a single rooted-load scale carrying
a non-negligible fraction of the reciprocal mass.

**CURRENT B09/A02 RESIDUAL**
The only weighted companion-root branch not already improved is a
same-exact-level, nearly uniform rooted-load carrier with the original row
weights and literal one-character provenance intact.
