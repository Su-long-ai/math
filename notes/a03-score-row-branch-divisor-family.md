# A03 — score-row cubic correspondences have distinct branch divisors

Status: PROVED algebraic input for the trace-family route.

Let

P(X)=aX^3+bX^2+cX+d

over a field of characteristic different from 2 and 3, with a!=0.

For every nonzero row parameter g define the affine score-row curve

C_g:
P(x)-P(y)=g.                                      (1)

Then:

1. C_g is geometrically irreducible for every g!=0;
2. the projection pi_g:C_g -> A^1_x has degree three;
3. its branch divisor is the pullback of the two critical values of P,
   translated by g;
4. two distinct row parameters g!=h have distinct branch divisors.

Hence the family of row correspondences is genuinely geometrically
non-isomorphic over the common x-line.

This verifies the main algebraic distinctness hypothesis required before
trying a large sieve for the complete score-row trace kernels.

## 1. Geometric irreducibility of every nonzero row

The plane curve (1) has total degree three.

If it were reducible over the algebraic closure, it would have a linear
factor.  Hence there would be an affine line

y=lambda x+mu

contained in C_g, giving the polynomial identity

P(x)-P(lambda x+mu)=g.                            (2)

Comparison of leading terms gives

lambda^3=1.                                       (3)

### Case lambda=1

The x^2 coefficient in

P(x)-P(x+mu)

is -3a mu.

Since char !=3 and a!=0, constancy forces mu=0. Then (2) gives g=0, a
contradiction.

### Case lambda!=1

The affine map

L(x)=lambda x+mu

has order three.  Indeed lambda^3=1, lambda!=1 and

1+lambda+lambda^2=0,

so L^3(x)=x.

Equation (2) says

P(x)-P(Lx)=g.

Apply it at x,Lx,L^2x and sum:

P(x)-P(L^3x)=3g.

The left side is zero, while char !=3. Hence g=0, again a contradiction.

Therefore no linear factor exists and

boxed:
C_g is geometrically irreducible for g!=0.        (4)

## 2. Branch divisor of the x-projection

Let c_1,c_2 be the two roots of P'(Y) in the algebraic closure, counted
with multiplicity, and put

v_i=P(c_i)

for the critical values.

For fixed x, the y-fibre is

P(y)=P(x)-g.                                      (5)

The projection pi_g ramifies exactly when (5) has a repeated y-root, i.e.

P'(y)=0

for one of y=c_i. Thus the branch values in the x-line satisfy

P(x)-g=v_i,

or

boxed:
P(x)=g+v_i, i=1,2.                                (6)

Equivalently, up to a nonzero scalar, the discriminant in y of the defining
cubic is

Disc_y(P(y)-P(x)+g)
=
C_P
[P(x)-g-v_1]
[P(x)-g-v_2].                                     (7)

When the two critical points coalesce, the two factors in (7) coalesce with
the correct multiplicity.

The degree of pi_g is exactly three because (5) is a cubic in y and C_g is
irreducible.

## 3. Distinct rows have distinct branch divisors

Suppose C_g and C_h had the same branch divisor over the x-line.

Then the unordered critical target pairs would agree:

{g+v_1,g+v_2}
=
{h+v_1,h+v_2}.                                    (8)

If v_1=v_2, (8) immediately gives g=h.

Assume v_1!=v_2.

If the two entries match without swapping, again g=h.

If they swap, then

g+v_1=h+v_2,
g+v_2=h+v_1.

Subtracting gives

2(v_1-v_2)=0,

impossible in characteristic different from two.

Therefore

boxed:
g!=h
implies
Branch(pi_g) != Branch(pi_h).                     (9)

In particular the covers C_g -> A^1_x and C_h -> A^1_x are not
geometrically isomorphic over the x-line.

## 4. Bounded complexity is uniform in g

All curves C_g have degree three.

The projection degree is three and the branch divisor has degree at most
six in x.  The coefficients depend linearly on g.

Therefore every usual l-adic object obtained from this fixed-degree cover by
a fixed quadratic/cubic additive phase has conductor bounded solely in terms
of P and the fixed phase degrees, uniformly in g and p away from the finite
bad characteristic set.

This is the algebraic reason the score-row family is a plausible
bounded-conductor trace family.

No analytic trace-function large sieve is claimed in this note.

## 5. Endpoint-potential phase

A01/A09 use

phi(u)=3au^2+2bu

and complete row kernels of the shape

K_g(x)
=
sum_{y:P(x)-P(y)=g}
psi(
-r phi(x)-s phi(y)
)

or their gamma-twisted versions.

The x-phase is common to every g.  The y-phase is a fixed-degree
Artin--Schreier twist on the same degree-three cover C_g.

Thus the geometric source of row dependence remains the cover pi_g, whose
branch divisor is distinct by (9).

At simple branch points the full finite pushforward retains nontrivial local
monodromy, so two full row pushforwards cannot be geometrically isomorphic
if their branch divisors differ.

This supplies the non-isomorphism check that was missing from the A09
external trace-family target.

## 6. What this does NOT solve

The physical row transform is not a complete unweighted trace:

L_g
=
sum_{(x,y) in A^2, P(x)-P(y)=g}
physical_weight(x,y) * phase(x,y).

The coefficient vector is supported on the same arbitrary physical root
set A and couples x and y.

Therefore a useful external theorem must genuinely allow:

- arbitrary common physical coefficients;
- the bilinear correspondence form, or an equivalent sheaf pushforward;
- critical support size |A|~sqrt(p);
- the reciprocal row normalization 1/N_g.

The present theorem verifies only the bounded-complexity and
pairwise-geometric-distinctness side.

## 7. Next target

Feed (4), (7), and (9) into A09's trace-function audit.

The theorem search can now reject any result whose only missing hypothesis is
geometric non-isomorphism: that hypothesis is available.

The remaining decisive analytic question is whether the known bilinear
large-sieve theorems for generous trace-function families tolerate the
common arbitrary physical coefficient vector at the critical p^(1/2)
support and the 1/N_g row normalization.
