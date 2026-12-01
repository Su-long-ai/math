# Integrator no-go: first-prime carry phases telescope on physical root cycles

Status: **PROVED obstruction.**

This records a simple but important reason not to attack the final zero mode
by composing only the first-prime score-carry phase around a closed physical
root cycle.

Fix one genuine first prime (p).  After the injective-score cleanup, write
the exact integer score of an oriented physical chord (e=(x,y)) as
[
P(x)-P(y)=g_e+p,k_e,
]
where (g_ein{0,dots,p-1}) is the selected score-row residue and
(k_einmathbb Z) is its exact carry.

For any oriented physical root cycle
[
x_0	o x_1	ocdots	o x_m=x_0,
]
the exact score differences telescope:
[
sum_{i=0}^{m-1}igl(P(x_{i+1})-P(x_i)igr)=0.
]
Therefore
[
oxed{
sum_i k_i=-rac1psum_i g_i.
}
]
The right-hand side is an integer because the exact score sum is zero.

Hence a phase depending only on the first-prime carries,
for example (e_p(asum_i k_i)), is completely determined by the row
residues already present on the cycle.  There is no independent random or
oscillatory degree of freedom created by closing the root cycle.

Consequences:

1. bounded active-row cycles from A01/A05 are still valuable algebraic
   objects, but **carry phase alone cannot be their source of cancellation**;
2. a high-trace argument that only multiplies single-chord carry phases will
   telescope and cannot remove the physical zero mode;
3. the viable extra phase must retain a genuinely non-cocyclic physical
   observable, such as A05's derivative/square-sum Jacobi variable
   (DeltaTau), A01's cofactor chirp, or an equivalent mixed-resultant
   coordinate.

This is a no-go statement, not a bound on the scalar eighth moment.
