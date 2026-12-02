# B04 checkpoint 10 — exact Q-level no-identity proof for both common-selector six-cycles

**Status: exact all-branch lift of the mainline alternating C6 pair.** The mainline has a modular noncommutator witness on two genuine alternating six-cycles in the same exact selector cell. This checkpoint lifts each individual cycle from the reduced quadratic conic to its exact rational cubic correspondence and proves that neither cycle has an identity component over Q.

This is a stronger exactness result, but it does not repair the known packing limitations: the two cycles share 13 physical roots, four edges and five graph vertices; each has one repeated A05 h-color; and both contain low switch-height edges.

## 1. Common exact selector cell

Use
\[
P(X)=X^3+X,\qquad p=20231,\qquad t=40462=2p.
\]
For all twelve native records (D,C,A,B),
\[
P(A)-P(B)-P(C)+P(D)=40462,
\]
\[
(g_0,h_0)=
\left(\gcd(A+D,B+C),
\gcd(A^2-AD+D^2+1,B^2-BC+C^2+1)\right)
=(1,2).
\]
Thus \(T=t/(g_0h_0)=20231=p\). Every primitive entry is a p-unit, the common borrow is eta=0, and the exact lift shift is
\[
(p\eta,K-\eta)=(0,2),\qquad K=t/p=2.
\]

The two cycles and their modular noncommutator data are recorded in the mainline integrator note notes/integrator-b04-alternating-even-commutator.md. This B04 checkpoint adds the exact characteristic-zero analysis, not another modular witness.

## 2. Exact rational cubic correspondence

For one native record (D,C,A,B), set
\[
\alpha=\frac{A-B}{C-D},\qquad L=\frac{B-D}{C-D},
\]
\[
A_1=2\alpha L+\alpha^2-1,\qquad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1,
\]
\[
W=3D,\qquad \Delta=3(C-D).
\]
Expanding the exact score identity gives
\[
\boxed{
A_2\Delta^3+3A_1W\Delta^2+
3(\alpha-1)(W^2+3)\Delta=27t.
}
\tag{1}
\]
This is a genuine rational (3,3) correspondence in (W,W'=W+Delta). The reduced quadratic switch conic is obtained modulo p after dividing by the physical Delta, which is a p-unit. Over Q, t is nonzero, so the additional branch at infinity must be retained.

The three leading multipliers on edge i are the roots of
\[
\boxed{
f_i(\mu)=(\mu-1)
\frac{A_{2,i}\mu^2+(-2A_{2,i}+3A_{1,i})\mu+
A_{2,i}-3A_{1,i}+3(\alpha_i-1)}
{A_{2,i}}.
}
\tag{2}
\]
For every one of the twelve edges, A2 is nonzero, the quadratic discriminant is nonzero, and Q_i(1)=3(alpha_i-1) is nonzero. Thus each f_i has three simple roots, exactly one of which is 1.

## 3. Degree-27 product polynomials and exact all-branch test

Both physical cycles traverse native edges in the orientation pattern
\[
B,F,B,F,B,F.
\]
If mu_i is the native leading multiplier, the cycle multiplier is
\[
M=\frac{\mu_2\mu_4\mu_6}{\mu_1\mu_3\mu_5}.
\]
Let
\[
\mathcal P_{\rm odd}(z)=
\prod_{f_1(\mu_1)=0,\ f_3(\mu_3)=0,\ f_5(\mu_5)=0}
(z-\mu_1\mu_3\mu_5),
\]
\[
\mathcal P_{\rm even}(z)=
\prod_{f_2(\mu_2)=0,\ f_4(\mu_4)=0,\ f_6(\mu_6)=0}
(z-\mu_2\mu_4\mu_6).
\]
Each polynomial has degree 27. Exact rational resultants and interpolation give, for each of the two six-cycles,
\[
\boxed{\gcd_Q(\mathcal P_{\rm odd},\mathcal P_{\rm even})=z-1.}
\tag{3}
\]
Moreover,
\[
\mathcal P_{\rm odd}(1)=\mathcal P_{\rm even}(1)=0,\qquad
\mathcal P'_{\rm odd}(1)\mathcal P'_{\rm even}(1)\ne0.
\tag{4}
\]
Because each edge polynomial f_i has simple roots, (4) says that exactly one triple on each side has product 1. The explicit triple (1,1,1) is such a triple, so it is the only one. Therefore the only one of the 729 leading-branch tuples with M=1 is
\[
\boxed{(\mu_1,\ldots,\mu_6)=(1,1,1,1,1,1).}
\]

The gcd test is exact over Q, not a modular resultant. The standard-library regression computes each degree-27 product polynomial by evaluating its exact resultant at 0,1,...,27, interpolating over Q, and running the exact polynomial Euclidean algorithm. Thus the claim is independently reproducible without SymPy or another symbolic package.

## 4. The unique M=1 branch is nonidentity

For the extra mu=1 branch, equation (1) gives
\[
W'=W+\frac{\delta_i}{W^2}+O(W^{-3}),
\qquad
\delta_i=\frac{9t}{\alpha_i-1}.
\]
The inverse native correspondence has coefficient -delta_i. Hence for the alternating six-cycle the first possible nontrivial coefficient of the composite is
\[
\Delta_{-2}=-\delta_1+\delta_2-\delta_3+
\delta_4-\delta_5+\delta_6.
\]
Exact substitution gives
\[
\boxed{\Delta_{-2}(\mathcal C_F)=
-\frac{1087596649827}{67184}\ne0,}
\]
\[
\boxed{\Delta_{-2}(\mathcal C_G)=
-\frac{5450024497563}{478192}\ne0.}
\]
So even the only possible unit-multiplier branch is nonidentity. Combining (3)-(4) with this coefficient proves that neither exact six-cycle composite has an identity component over Q.

As an independent finite-point check, the physical-branch return derivatives are
\[
\mathcal C_F':
\frac{26704053241585448109826312153}
{121036313046543002083069347988}\ne1,
\]
\[
\mathcal C_G':
\frac{518836341303429336884069713483}
{2000113939520361601626520662916}\ne1.
\]

## 5. Exact intersection bound

Each of the six exact edge correspondences has bidegree (3,3). On (P1)^6, the six equations have multidegrees
\[
3(h_1+h_2),\ 3(h_2+h_3),\ldots,3(h_6+h_1).
\]
The coefficient of h1 h2 h3 h4 h5 h6 in their product is
\[
3^6\cdot \#\{\text{perfect matchings of C6}\}
=2\cdot3^6=1458.
\]
Since the composite has no identity component, its fixed-cycle locus is zero-dimensional; hence the exact projective cycle system has at most 1458 geometric closed root cycles, counted with multiplicity.

## 6. Exact scope and remaining obstruction

The two six-cycles are individually physically simple (18 distinct roots), share the same exact (p,t,T,eta), have alternating exact levels, and have turn gcd 2. However:
- the two cycles share 13 physical roots, four native edges and five graph vertices;
- each cycle has exactly one repeated A05 h-color;
- neither is a high-high cycle family;
- this is a pair of finite examples, not a positive-proportion or aggregate 1/N_g-weighted saving.

The result is therefore an exact all-branch no-identity theorem for these two concrete cycles, not a proof of the scalar eighth or closure of B04.

## 7. Durable regression and successor

Regression:
- auxiliary/B04/experiments/b04_exact_cubic_six_cycle_no_identity.py

Mainline comparison:
- notes/integrator-b04-alternating-even-commutator.md
- experiments/integrator_b04_alternating_even_commutator_checks.js

Next target: keep the exact cubic lift and degree-27 product-polynomial criterion, but search for a six-cycle with full A05 h-rainbow and lower cross-cycle overlap; then test whether the exact exceptional locus (a nontrivial common product, or vanishing alternating Delta_-2) is arithmetically thin on a growing common-selector cell. Do not infer a saving from these two finite examples.
