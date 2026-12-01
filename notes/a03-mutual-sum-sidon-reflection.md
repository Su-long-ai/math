# A03 — mutual sum-Sidon geometry for score rows and the unique pure-cubic reflection exception

Status: **PROVED.**

Main proves mutual translation rigidity for the derivative-potential row
curves D_G and hence constant fibres for prescribed differences.

The row-factorized A01/A03 tensor also naturally involves SWAPPED SUMS

z(e)+swap(z(e')).

This note classifies the corresponding geometry

D_G intersect (c-D_H).

There is only one positive-dimensional exception:

- the depressed cubic parameter is kappa=0;
- c=0;
- H^2=-G^2.

For each G there are at most two such H.  Away from this bounded partner
relation, every prescribed swapped sum has absolute constant row-pair
multiplicity.

Thus the true row family is mutually Sidon for both differences and swapped
sums, modulo one explicit pure-cube quarter-turn symmetry.

## 1. The row potential curve

Use main's normalized depressed coordinates

F(Z)=Z^3+kappa Z

and the coordinatewise square image

D_G:
H_G(U,V)=0,

where

H_G(U,V)
=
[H_0(U)-H_0(V)]^2
-2G^2[H_0(U)+H_0(V)]
+G^4,

H_0(U)=U(U+kappa)^2.

The curve D_G is irreducible of degree six for G!=0 and is invariant under
coordinate swap.

We ask when

D_G = c-D_H,                                      (1)

with c=(c_1,c_2).

## 2. The centre is forced by the degree-five terms

Put

m=c/2.

In centered variables, equality (1) says

H_G(m_1+U,m_2+V)
=
H_H(m_1-U,m_2-V).                                 (2)

The normalized degree-six leading forms agree, so there is no nontrivial
scalar multiplier.

For H_G(m_1+U,m_2+V), the degree-five coefficients are

U^5:       4 kappa + 6m_1,
U^3 V^2: -4 kappa - 6m_2,
U^2 V^3: -4 kappa - 6m_1,
V^5:       4 kappa + 6m_2.

Reflection (U,V)->(-U,-V) changes the sign of every degree-five coefficient.
Therefore (2) forces

m_1=m_2=-2kappa/3.                                (3)

Hence

boxed:
c_1=c_2=-4kappa/3.                                (4)

No other reflection centre is possible.

## 3. Centered cubic and the row-parameter condition

At

m=-2kappa/3,

write

A(U)=H_0(U+m).

A direct expansion gives

A(U)
=
U^3-(kappa^2/3)U-2kappa^3/27
=
U^3+alpha U+beta,                                 (5)

with

beta=-2kappa^3/27.

Also

A(-U)=-A(U)+2beta.                                (6)

Thus the left side of (2) is

[A(U)-A(V)]^2
-2G^2[A(U)+A(V)]
+G^4,                                             (7)

while the reflected H-row is

[A(U)-A(V)]^2
+2H^2[A(U)+A(V)]
-8beta H^2
+H^4.                                             (8)

Comparing the nonconstant coefficient of A(U)+A(V) gives

boxed:
H^2=-G^2.                                         (9)

Then H^4=G^4, so comparison of constants gives

beta H^2=0.

Since H!=0,

beta=0,

hence

boxed:
kappa=0.                                          (10)

Combining (4), (9), (10), the only possible common-component case is

boxed:
kappa=0,
c=0,
H^2=-G^2.                                         (11)

Conversely, when (11) holds, H_0(U)=U^3 and direct substitution gives

H_H(-U,-V)=H_G(U,V),

so the exception is genuine.

## 4. Constant swapped-sum fibres away from the exception

Take selected sparse physical chord subsets in rows G,H and prescribe

c=(c_1,c_2).

A pair with

z(e)+swap(z(e'))=c

corresponds, using swap invariance of D_H, to an image point in

D_G intersect (c-D_H).

If (11) does not hold, the two irreducible degree-six curves have no common
component.  Bezout gives at most 36 image intersections.

Each potential image point has at most four chord preimages on one row.
Therefore

boxed:
#{(e,e'):
 e in R_G, e' in R_H,
 z(e)+swap(z(e'))=c}
<=576                                               (12)

outside the exceptional relation (11).

The bound remains valid after every physical sparse deletion.

## 5. The exceptional partner graph has bounded degree

If kappa!=0, there are no exceptional row pairs.

If kappa=0, one row G can have exceptional partners only among solutions of

H^2=-G^2.

There are at most two such H in F_p.

Hence the exceptional row-pair graph has degree at most two.

Any global quadratic row sum over only these exceptional pairs can therefore
be bounded by the diagonal row energies using

2|a_G a_H| <= |a_G|^2+|a_H|^2.

So the positive-dimensional exception cannot by itself create a many-row
loss.

## 6. Fourier consequence: swapped mutual-Sidon

Let

L_G(r,s)
=
sum_{e in R_G} c_e e_p(r z_1(e)+s z_2(e)),
|c_e|<=1.

For nonexceptional row pairs, (12) gives

sum_c s_{G,H}(c)^2
<<
N_GN_H,

where s_{G,H}(c) counts the swapped sums.

Parseval therefore yields

boxed:
sum_{r,s}
|L_G(r,s)|^2 |L_H(s,r)|^2
<<
p^2 N_GN_H.                                       (13)

The bounded exceptional partner relation may be separated and paid by the
single-row energies.

Thus the true score-row family is mutually Sidon in BOTH geometries needed
by the row tensor:

- ordinary derivative-potential differences (main);
- swapped derivative-potential sums (this note).

## 7. What this gains after checkpoint 27

Checkpoint 27 constructs an abstract anti-diagonal translation model in
which sparse mutual-difference-Sidon rows have perfectly coherent swapped
Fourier tensors.

The present theorem shows that the COMPLETE genuine row curves cannot realize
that translation/reflection mechanism except for the bounded pure-cube
quarter-turn relation (11).

However arbitrary tiny physical subsets of distinct row curves can still
imitate pieces of one another.  Therefore (13) is an important geometric
input but is not yet a full family large sieve.

The remaining gain must exploit simultaneously:

- the quarter-power row cap from checkpoint 26;
- both mutual Sidon geometries;
- and the fact that any exact exceptional reflection has bounded row degree.

## 8. Next

Use the two-sided mutual-Sidon package to bound the Gram matrix of the
normalized swapped tensors after deleting the bounded exceptional row graph.

If the normalized off-diagonal Gram can still saturate at natural scale,
construct an explicit sparse-subset obstruction ON DISTINCT genuine row
curves.  That is the correct test before attempting any further abstract
family large sieve.
