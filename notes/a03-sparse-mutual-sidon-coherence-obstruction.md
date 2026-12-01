# A03 — sparse rows plus mutual-Sidon do not imply the missing row-family large sieve

Status: **PROVED abstract obstruction.**

Checkpoint 26 reduces the genuine residual to physical score rows of size

N_g <= p^(1/4-delta/8+o(1)).

Main simultaneously proves that the derivative-potential point sets of every
pair of nonzero score rows form a uniformly mutual-Sidon family.

It is tempting to combine these two facts and hope that the normalized
row-factorized Fourier tensors become almost orthogonal.

This note shows that this implication is false in complete generality.

There is an explicit finite-field model with arbitrarily small row size in
which

- every pair of rows has optimal mutual-Sidon energy;
- all row sizes are equal to H;
- nevertheless the row tensor
  L_g(r,s)L_g(s,r)/H
  is EXACTLY THE SAME for every row.

Thus the normalized row Gram matrix can have rank one and maximal coherence.
The real successor must use the actual cubic score-row equation / branch
divisor or the row-distinct cycle geometry, not only row size plus
mutual-Sidon potential geometry.

## 1. A Sidon base set

Let p be an odd prime and choose any set X subset F_p of size H.  Put

S = {(x,x^2): x in X} subset F_p^2.

For a difference d=(a,b), let

r_S(d)
=
#{(z,z') in S^2: z'-z=d}.

If a!=0, then

y-x=a,
y^2-x^2=a(x+y)=b

determine x+y=b/a and hence x,y uniquely.

If a=0, the only possible difference is d=(0,0), with exactly H diagonal
representations.

Therefore

sum_d r_S(d)^2
=
H^2 + H(H-1)
<
2H^2.                                             (1)

So S is an optimal-energy Sidon model.

## 2. Anti-diagonal translates preserve every pairwise energy bound

For u in F_p define

S_u = S + (u,-u).

For two row parameters u,v,

r_{S_u,S_v}(d)
=
r_S(d-(v-u,-(v-u))).

Hence

boxed:
sum_d r_{S_u,S_v}(d)^2 < 2H^2                 (2)

for EVERY pair u,v.

This is exactly the scale of main's mutual-Sidon theorem:

E(S_u,S_v) << |S_u||S_v|.

The statement remains true for any chosen family of row parameters and for
H as small as desired; in particular one may take

H <= p^(1/4-epsilon).

## 3. The swapped Fourier tensor is completely coherent

Define the additive Fourier transform

L_u(r,s)
=
sum_{(A,B) in S_u} e_p(rA+sB).

Translation gives

L_u(r,s)
=
e_p((r-s)u)L_0(r,s).                              (3)

After swapping the dual coordinates,

L_u(s,r)
=
e_p((s-r)u)L_0(s,r).                              (4)

Multiplying (3)-(4), the row phase cancels EXACTLY:

boxed:
L_u(r,s)L_u(s,r)
=
L_0(r,s)L_0(s,r)
for every u,r,s.                                  (5)

Therefore the normalized row tensor

V_u(r,s)
=
L_u(r,s)L_u(s,r)/H

is independent of u.

For R chosen rows and arbitrary common phase alpha_u=1,

sum_u V_u
=
R V_0,

so

boxed:
||sum_u V_u||_2^2
=
R^2 ||V_0||_2^2.                                  (6)

The row Gram matrix is rank one.

No estimate of the form

||sum_u alpha_u V_u||_2^2
<=
R^(1-o(1)) sum_u ||V_u||_2^2

can follow from pairwise mutual-Sidon plus a sparse row-size cap.

## 4. The obstruction survives removal of the trivial dual frequency

Equation (5) holds pointwise on the whole dual plane.

Removing (r,s)=(0,0), restricting to r,s nonzero, or restricting to one or
many dual hyperbolas rs=kappa does not restore row separation: every
surviving V_u is still the same function.

The base transform is not supported only at zero, since a nonempty proper
subset S of F_p^2 has nonzero Fourier mass away from zero by Parseval.

Thus this is relevant to the actual A01/A03 dual-hyperbola tensor shape,
not merely to a discarded zero frequency.

## 5. What the model does and does not refute

This is NOT claimed to be an actual cubic score-row counterexample.

It refutes only the proposed inference

sparse physical row support
+
pairwise mutual-Sidon potential energy
=>
row-family large sieve.

The actual cubic rows have extra information absent here:

1. each row is cut out by P(x)-P(y)=g;
2. checkpoint 24 gives distinct moving branch divisors;
3. checkpoint 25 identifies the induced/monomial sheet structure;
4. A01's bad-cell extraction gives long endpoint-disjoint cycles with
   globally distinct g,h,A,B colors.

At least one of those genuinely row-dependent inputs must be used.

## 6. Consequence after checkpoint 26

Checkpoint 26 remains valuable: it reduces the true problem to
quarter-power physical row supports.

But main's mutual-Sidon theorem cannot by itself exploit that reduction to
supply the missing factor n.

The highest-value internal successors are therefore:

- use the actual branch movement of C_g:P(x)-P(y)=g to rule out the
  anti-diagonal-translate coherence represented by (5); or
- use A01's row-distinct long cycles to build an eliminant whose
  nonvanishing depends on distinct row parameters.

Any argument whose only inputs are N_g and the pairwise difference energy of
the potential images is now ruled out.
