# A03 — constant-Sidon derivative-potential geometry on one first-prime score row

This note proves a new finite-field structural theorem for the actual
first-prime conditional rows.

Let p be a sufficiently large retained first prime, p not dividing 6a, and
let

P(x)=a x^3+b x^2+c x+d,

phi(x)=3a x^2+2b x.

Fix a nonzero score residue g in F_p^*.  The first-prime root cleanup makes
the actual selected root residues injective, but the theorem below is proved
on the full ambient score curve over F_p and therefore automatically applies
to every selected sparse row.

## 1. Depressed cubic / square normalization

Put

Z=3a x+b.

After multiplying P by a nonzero coefficient and discarding an additive
constant, the affine change x -> Z converts the cubic score to

F(Z)=Z^3+kappa Z                                             (1)

for a fixed kappa in F_p.

At the same time

3a phi(x)=Z^2-b^2.                                           (2)

Thus, up to invertible affine changes in the score and feature coordinates,
one score row is

C_G:
F(X)-F(Y)=G,                                                 (3)

with G!=0, and its derivative-potential image is the coordinatewise square
map

pi(X,Y)=(U,V)=(X^2,Y^2).                                    (4)

Write D_G for the Zariski closure of pi(C_G).

## 2. The score row is irreducible

The cubic

X^3-Y^3+kappa(X-Y)-G                                        (5)

is irreducible over the algebraic closure when G!=0.

Indeed a reducible plane cubic has a line component.  A vertical line cannot
divide (5).  For a nonvertical line X=mY+c, vanishing of the cubic and
quadratic coefficients forces

m^3=1,
c=0.

The remaining expression is

kappa(m-1)Y-G,

which cannot vanish identically because G!=0.  Hence no line component
exists.

Therefore C_G is irreducible, and so is its finite image D_G.

## 3. Explicit degree-six equation for the derivative-potential image

From

G=X(X^2+kappa)-Y(Y^2+kappa),

set

H_0(U)=U(U+kappa)^2.                                        (6)

Squaring once and eliminating XY, then squaring the remaining cross term,
gives

boxed:
H_G(U,V)
=
[H_0(U)-H_0(V)]^2
-2G^2[H_0(U)+H_0(V)]
+G^4
=
0.                                                          (7)

The polynomial has degree six.

For a generic point of D_G, exactly one of the four sign choices
(+/-X,+/-Y) lies on C_G with score G: the simultaneous sign reversal has
score -G, while either one-coordinate sign reversal can also solve score G
only on a proper finite sublocus.

Hence pi:C_G->D_G is generically one-to-one.  Pulling back a generic line in
the (U,V)-plane gives a degree-two function on the cubic C_G and therefore
six intersections.  Thus

deg D_G=6.

Consequently H_G is, up to a nonzero scalar, the irreducible defining
polynomial of D_G.

Notice also that H_G is symmetric in U,V.  This reflects the exact identity

D_G=D_{-G}=swap(D_G).                                       (8)

## 4. D_G has no nonzero translation symmetry

Suppose

D_G=D_G+d                                                    (9)

for d!=0.

Because deg D_G=6<p, irreducibility implies that its defining polynomial
satisfies H_G(Z+d)=lambda H_G(Z).  Iterating p times gives lambda^p=1; in
characteristic p this forces lambda=1.

Choose linear coordinates with d=(1,0).  A polynomial of degree less than p
invariant under U->U+1 is independent of U.  Thus an irreducible invariant
plane curve must be a line parallel to d.

But D_G is not a line: a line equation in (U,V), pulled back by
(U,V)=(X^2,Y^2), would give a polynomial of degree at most two vanishing on
the irreducible cubic C_G, impossible.

Therefore (9) cannot occur.

By Bezout, for every nonzero d in F_p^2,

boxed:
# [D_G intersect (D_G+d)] <= 36                             (10)

over the algebraic closure, counted without multiplicity only making the
bound smaller.

Each image point has at most four preimages under coordinatewise squaring.
Hence there is an absolute constant C_P such that

boxed:
# {((x,y),(x',y')):
    P(x)-P(y)=P(x')-P(y')=g,
    (phi(x')-phi(x),phi(y')-phi(y))=d}
<= C_P                                                       (11)

for every d!=0.

For d=0, the quadratic feature map has at most two preimages in each
coordinate, so the same-row zero-difference multiplicity is O_P(N_g) rather
than N_g^2.

Thus the derivative-potential point set of one nonzero score row is a
constant-Sidon set in F_p^2.

## 5. Constant fibre for the row-normalized four-root (A,B) code

Let R_g be the actual selected first-chord row

R_g={(x,y):P(x)-P(y)=g mod p},

with N_g=|R_g|.

For a chord i=(x,y), put

z_i=(phi(x),phi(y)) in F_p^2.                                (12)

A conditional four-root record in row g is an ordered pair (i,k) of row
chords.  Its A03 two-potential residue is

(A,B)
=
(phi(x_i)+phi(y_k),
 phi(y_i)+phi(x_k))

=
z_i+S z_k,                                                   (13)

where S swaps the two coordinates.

Let m_g(c) count row records with residue code c=(A,B).
Then

sum_c m_g(c)^2
=
sum_d r_g(d) r_g(-S d),                                     (14)

where

r_g(d)=# {(i,i'): z_i-z_i'=d}.

By (11),

r_g(d)<=C_P for d!=0,

while r_g(0)=O_P(N_g).  Since sum_d r_g(d)=N_g^2,

boxed:
sum_c m_g(c)^2 <<_P N_g^2.                                  (15)

In fact the same argument plus the no-central-symmetry consequence of (7)
gives a bounded pointwise representation fibre away from a finite
degenerate set, but the energy form (15) is the robust statement needed
below.

## 6. Exact row-normalized positive L2 scale

The first-prime conditional walk gives each ordered row record positive base
weight

1/(n^2 N_g).                                                 (16)

Let mu_g(c) be the resulting positive mass after grouping by the A03 residue
code c=(A,B).  Deleting diagonal or otherwise inadmissible records can only
decrease the following energy.  From (15),

boxed:
sum_c mu_g(c)^2
<<_P
1/n^4.                                                       (17)

This is independent of the row population N_g.

Summing while RETAINING the score-row coordinate gives

boxed:
sum_{g,c} mu_g(c)^2
<<_P
R_p/n^4
<=
p/n^4.                                                       (18)

At the genuine fixed-ratio scale p=n^(2-o(1)), this is

n^(-2+o(1)),

exactly the strong row-flatness scale previously obtained by A01 through the
joint determinant code (g,Omega,D_sec), but now directly in the A03
quadratic-potential coordinates that generate

W_square=-Delta A Delta B.

## 7. Row-pair nonzero centered-residue bound

Let mu_g and mu_h be two row-normalized positive measures on F_p^2 in the
(A,B) coordinates.  For w!=0 define

Q_{g,h}(w)
=
sum_{c,c'}
mu_g(c) mu_h(c')
1_{-(A'-A)(B'-B)=w}.                                        (19)

The nonzero hyperbola Cayley graph on F_p^2 has degree p-1 and every
nontrivial eigenvalue is a Kloosterman sum of magnitude at most 2 sqrt(p).
Therefore

Q_{g,h}(w)
=
(p-1)/p^2 ||mu_g||_1 ||mu_h||_1
+
O(sqrt(p) ||mu_g||_2 ||mu_h||_2).                           (20)

Using

||mu_g||_1 <= N_g/n^2,
||mu_g||_2 << 1/n^2,

gives

boxed:
Q_{g,h}(w)
<<
N_g N_h/(p n^4)
+
sqrt(p)/n^4.                                                 (21)

At p=n^(2-o(1)),

Q_{g,h}(w)
<<
N_g N_h/n^(6-o(1))
+
n^(-3+o(1)).                                                 (22)

The same estimate holds after restricting either row to any admissible
subfamily, including one exact scalar translation t, because the positive
measure only decreases pointwise before regrouping.

## 8. What this solves and what it does not

Equation (17) proves that the n-sized modular feature bucket from the crude
A02 one-coordinate lemma is not intrinsic once the true score-row
normalization is retained.  Within one row, the full two-coordinate A03 code
is already at the optimal n^(-4) positive energy scale.

Equation (21) gives genuine square-root Kloosterman dispersion between any
two fixed score rows.

However a fixed exact scalar translation t may occupy many score rows.
Summing (21) over all active row pairs introduces precisely the row-count
quantity R_p(t) from A01's row-normalized translation criterion.

Thus the new theorem removes the within-row geometry from the assigned-prime
problem.  The only remaining source of a possible Kloosterman loss is
cross-row population.

This is a useful sharpening of the live blocker:

- within each row: constant-Sidon derivative geometry, solved;
- between two fixed rows: square-root nonzero-W dispersion, solved;
- across all rows supporting one exact translation: still open.

The residual is therefore equivalent to controlling how the exact
translation t distributes across first-prime score rows, or exploiting
signed cancellation between those rows before Cauchy.


## 9. No central symmetry and a constant (g,A,B) record fibre

The previous energy argument did not need pointwise bounded representation,
but the explicit degree-six equation gives it.

Suppose for some c=(c_1,c_2) one had

D_G = c-D_G.                                                  (23)

Then H_G is invariant under the central reflection about m=c/2.

A central symmetry centre of a degree-six polynomial is forced by the
degree-five homogeneous terms.  Write

m=(m_1,m_2)

and expand H_G(U+m_1,V+m_2).  The degree-five coefficients are

U^5:       4 kappa+6m_1,
U^3 V^2: -4 kappa-6m_2,
U^2 V^3: -4 kappa-6m_1,
V^5:       4 kappa+6m_2.

Hence the only possible centre is

m_1=m_2=-2 kappa/3.                                          (24)

Translate to this centre.  The cubic

H_0(U)=U(U+kappa)^2

becomes

H_0(U-2kappa/3)
=
U^3+alpha U+beta

for constants alpha,beta.  In these centred coordinates the first square
term in (7) is even under (U,V)->(-U,-V), but the G-dependent term contributes
the odd part

-2 G^2(U^3+V^3)
+
(2/3)G^2 kappa^2(U+V).                                      (25)

Because G!=0 and p>3, this odd polynomial is nonzero.  Therefore (23) is
impossible.

Since D_G is also invariant under coordinate swap, for every c the curves

D_G
and
c-swap(D_G)=c-D_G

have no common component.  Bezout gives at most 36 image intersections.
Allowing the bounded coordinate-square preimages, there is an absolute
constant C'_P such that

boxed:
# {conditional row records (i,k):
   z_i+swap(z_k)=c}
<= C'_P                                                       (26)

for every nonzero first-prime score row g and every residue code
c=(A,B).

Thus the fixed (g,A,B) record-residue fibre is absolutely bounded.

## 10. Translation-restricted row L2 improves linearly with C_g(t)

Let C_g(t) be the number of conditional row records having one fixed exact
nonzero scalar translation t.

Group only those records by their A03 residue code c=(A,B), and let

m_{g,t}(c)

be the corresponding unweighted multiplicity.  From (26),

max_c m_{g,t}(c) <= C'_P,

while

sum_c m_{g,t}(c)=C_g(t).

Therefore

boxed:
sum_c m_{g,t}(c)^2
<<_P C_g(t).                                                  (27)

After inserting the true row-normalized positive atom weight
1/(n^2N_g), the translation-restricted measure mu_{g,t} satisfies

boxed:
||mu_{g,t}||_2^2
<<_P
C_g(t)/(n^4 N_g^2).                                         (28)

This is strictly stronger than the translation-blind n^(-4) row bound when
C_g(t)<<N_g^2.

Combining with the standard pointwise row translation bound

C_g(t)<=D N_g,

one also has

||mu_{g,t}||_2^2
<<
D/(n^4 N_g).                                                 (29)

## 11. Refined row-pair hyperbola error at one exact translation

For two active rows g,h at the same exact t, restrict the positive measures
in (19) to mu_{g,t}, mu_{h,t}.  Kloosterman spectral expansion gives

Q_{g,h,t}(w)
=
(p-1)/p^2 M_{g,t}M_{h,t}
+
O(
 sqrt(p)
 sqrt(C_g(t)C_h(t))
 /(n^4 N_gN_h)
),                                                            (30)

where

M_{g,t}=C_g(t)/(n^2N_g).

Thus the nontrivial error is sensitive to the actual row translation
populations, not merely to the number of occupied rows.

Summing over g,h yields the exact positive-error quantity

boxed:
sqrt(p)/n^4
[
 sum_g sqrt(C_g(t))/N_g
]^2.                                                          (31)

Using Cauchy,

[
 sum_g sqrt(C_g(t))/N_g
]^2
<=
[
 sum_g C_g(t)/N_g
]
[
 sum_{g:C_g(t)>0} 1/N_g
].                                                            (32)

The first factor is exactly n^2 times the row-normalized positive mass
W_p(t).  Therefore

boxed:
total nontrivial W-residue error at (p,t)
<<
sqrt(p)/n^2
W_p(t)
H_p(t),                                                       (33)

where

H_p(t)
=
sum_{g:C_g(t)>0}1/N_g.                                      (34)

At p=n^(2-o(1)),

error
<<
n^(-1+o(1)) W_p(t) H_p(t).                                  (35)

This replaces A01's raw active-row count R_p(t) by the strictly smaller
harmonic row count H_p(t).

It does not yet close the band: rows with small N_g can still make
H_p(t) large.  But the exact remaining positive obstruction is now sharper
than (RC).

A sufficient weighted successor is

H_p(t) << M^eta                                               (36)

on the high branch, or more generally an averaged bound strong enough that

sum_{p,t} W_p(t)H_p(t)

wins one further power of n after prime averaging.

Thus A03 has reduced the unsigned assigned-prime centered-residue error to a
harmonic row-population statistic.
