# A04: exclusive coefficient primes give a divisor-or-prime-progression dichotomy

Status: **PROVED (exact local-to-global reduction).**

This strengthens the valuation-tournament lemma for the unequal-cube-free
branch.

Write
[
X_i=T_i-S=arepsilon_i c_i p_i r_i^3,qquad
D_{ij}=T_i-T_j=X_i-X_j,
]
with (c_i) cube-free and (p_iasymp n^2).  Let
(ellmid c_0c_1c_2), and put (e_i=v_ell(c_i)in{0,1,2}).

## 1. Shared coefficient primes divide a fixed outer difference

If (ellmid c_i) and (ellmid c_j), then (ellmid X_i,X_j), hence
[
oxed{ellmid D_{ij}.}
	ag{1}
]
No information about the quotient cores is needed.

## 2. An exclusive coefficient prime either divides an outer difference or avoids both other cores

Suppose (ell) divides exactly one coefficient, say (c_i), so
[
e_i>0,qquad e_j=e_k=0.
]
If (ell
mid D_{ij}D_{ik}), then
[
v_ell(D_{ij})=v_ell(D_{ik})=0.
]
For the two unequal-coefficient pairs, the valuation formula gives
[
0=min(e_i+3v_ell(r_i),3v_ell(r_j)),
]
[
0=min(e_i+3v_ell(r_i),3v_ell(r_k)).
]
Since (e_i>0), both minima force
[
v_ell(r_j)=v_ell(r_k)=0.
]
Therefore
[
oxed{
ellmid c_i,quad
ell
mid c_jc_kD_{ij}D_{ik}
quadLongrightarrowquad
ell
mid r_jr_k.
}
	ag{2}
]

Combining (1) and (2), every prime dividing (c_0c_1c_2) has one of two
destinations:

- **outer-difference destination:** it divides at least one fixed
  (D_{01},D_{02},D_{12});
- **exclusive-core destination:** it divides exactly one (c_i), divides
  neither adjacent outer difference, and is coprime to the other two
  quotient cores.

## 3. Global product split

Partition the prime support of (c_0c_1c_2) into six classes:
- three classes for shared primes assigned to one of the three (D_{ij});
- three classes for exclusive primes assigned either to one of the two
  adjacent (D)'s or to the corresponding exclusive-core class.

Let (Lambda_{ij}) be the product of all coefficient primes assigned to
(D_{ij}), and let (Lambda_i^{m core}) be the product of exclusive
primes assigned to row (i)'s core class.  These products are squarefree
and satisfy
[
Lambda_{ij}mid D_{ij},
qquad
gcd(Lambda_i^{m core},r_jr_kc_jc_k)=1
quad({i,j,k}={0,1,2}).
	ag{3}
]

Since there are only six classes, at least one of their products is at least
[
operatorname{rad}(c_0c_1c_2)^{1/6}.
	ag{4}
]
Thus every unequal-coefficient pattern has the following dichotomy.

### Branch A: a large fixed outer divisor

If some (Lambda_{ij}ge n^eta), then a fixed outer score difference
(T_i-T_j) has a divisor at least (n^eta).  This is the branch to
compare with the existing cubic congruence-lane / fixed-defect curve cuts.

### Branch B: a large exclusive prime modulus

If some (Lambda_i^{m core}ge n^eta), then modulo this modulus
[
D_{ij}equiv-arepsilon_jc_jp_jr_j^3,qquad
D_{ik}equiv-arepsilon_kc_kp_kr_k^3.
]
All factors except (p_j,p_k) are invertible modulo
(Lambda_i^{m core}).  Hence both other first primes are constrained
to explicit residue classes:
[
p_jequiv
-D_{ij}(arepsilon_jc_jr_j^3)^{-1}
pmod{Lambda_i^{m core}},
]
[
p_kequiv
-D_{ik}(arepsilon_kc_kr_k^3)^{-1}
pmod{Lambda_i^{m core}}.
	ag{5}
]
This is a prime-progression / character-sieve interface, not a generic
prime-cube estimate.

If neither branch has a power-size product, then
[
operatorname{rad}(c_0c_1c_2)le n^{6eta}.
	ag{6}
]
The coefficient pattern is then supported on a small radical and should be
handled as a separate low-radical subcase.

## 4. Scope and next step

This dichotomy is exact and does not assume equidistribution of primes.
It does not yet count the outer triples or the prime progressions.  The
next step is to attach Branch A to the existing outer-pair congruence-lane
bound, Branch B to a prime large-sieve / Brun--Titchmarsh estimate while
retaining the shared row parameter, and isolate the low-radical remainder.

The equal-coefficient (pm1)-slope branch is not covered; it remains the
separate shifted/reflected prime-cube problem.
