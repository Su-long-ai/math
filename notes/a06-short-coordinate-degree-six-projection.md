# A06 — short-coordinate projection gain on the weight-16 degree-six curve

This note is branch-local to Issue #7.  It concerns only the common generic
curve obstruction left by the canonical weight-16 profile
[
(m_0,m_1,m_2)=(5,5,3).
]

The previous generic curve exit charged such a curve by (n^{b/6+o(1)})
after the local long-coordinate shear.  That is not always sharp: retaining
the genuinely shortest coefficient coordinate gives a second independent
rectangular saving.

## 1. Setup

Let (C) be one absolutely irreducible subsidiary true curve in a fine
root bin.  In the remaining hard case its coefficient projection is
birational of degree six and the root map has degree two:
[
deg C_k=6,qquad [mathbb Q(C):mathbb Q(C_k)]=1,qquad
[mathbb Q(C):mathbb Q(x)]=2.
]
The high-real argument has already removed coefficient-projection degree
two, and the root-degree-one case is the previously paid rational/
parametric branch.

Let
[
s=k_{min}
]
be the shortest coefficient coordinate, of interval length
(n^{u+o(1)}).  Write
[
r=[mathbb Q(C):mathbb Q(s)]
]
when (s) is nonconstant.  Thus (r) is the degree of the pole divisor
of (s).

The local curve-counting shear from
`dominant-long-shear-and-short-face-quotients.md` supplies, in every
hard cell where the old (b/6) charge was used, a bounded integral
linear combination (t) of the other coefficient coordinates whose
actual interval has length (n^{b+o(1)}).

## 2. Preserve s and choose a birational second coordinate

Choose the bounded integral combination (t) generically inside the
available two-coordinate pencil.

There are only (O(1)) bad rational slopes.

* For every two distinct embeddings of (mathbb Q(C)) over
  (mathbb Q(s)), equality of one candidate (t) excludes one linear
  slope.  Since the three coefficient coordinates generate the
  coefficient function field, no pair of distinct embeddings can agree
  on both remaining coordinates.
* A further finite set of slopes makes the projective projection center
  meet the degree-six coefficient curve.

Hence a bounded integral choice exists for which
[
mathbb Q(C)=mathbb Q(s,t)
]
and the induced plane image is birational of projective degree six.

Let (F(S,T)inmathbb Z[S,T]) be a primitive irreducible affine
equation of this image after the ordinary integer translations of the
actual rectangle.

Because the plane map is birational and (t) is chosen with the generic
hyperplane pole divisor, one has
[
deg_S F=6.
]
Because ([mathbb Q(C):mathbb Q(s)]=r),
[
deg_T F=r.
]
Equivalently, the polynomial contains a nonzero (S^6) coefficient and
a nonzero (T^r) coefficient.  This statement is about affine degrees,
so it is unaffected by translating either coordinate.

## 3. Rectangular determinant bound

Apply the unequal-box plane-curve determinant estimate to
[
|S|ll n^u,qquad |T|ll n^b.
]
Its weighted monomial height satisfies
[
Dge max(6u,rb).
]
Therefore
[
oxed{
 #C(mathbb Z)_{m box}
 ll n^{,ub/max(6u,rb)+eta}
 le n^{,min(b/6,u/r)+eta}.
}
	ag{1}
]

No coefficient-height hypothesis beyond the polynomial-height condition
already present in the subsidiary-curve construction is needed.  No
primitivity of a face gcd is used.

If (s) is constant, the curve lies in one shortest-coordinate slice
and belongs to the already available short-face curve analysis instead.

## 4. Consequences for the hyperelliptic residual

For the weight-16 obstruction the normalization has genus (1) or (2)
and (x) has degree two.  Thus (1) gives an immediate improvement over
the old (b/6) whenever
[
rb>6u.
]

In particular:
[
rge4quadLongrightarrowquad
#C(mathbb Z)_{m box}
ll n^{min(b/6,u/4)+o(1)}.
]
At the representative hard point
[
(u,b,v)=(0.41,0.77,0.82)
]
this replaces (b/6=0.12833ldots) by
[
u/4=0.1025,
]
which is already below the (1/9) benchmark known to terminate the
sampled finite staircase.

More generally (u/r<1/9) whenever
[
u<r/9.
]
Thus all degree-six hard curves with short-coordinate map degree six are
strictly better than (1/9) throughout the unbalanced simplex; degree
five works up to (u<5/9), and degree four up to (u<4/9).

## 5. New exact residual

The generic degree-six curve obstruction is therefore not an arbitrary
elliptic/genus-two sextic.  Any cell on which the new rectangular charge
does not terminate must additionally have a very low-degree shortest
coordinate map:
[
oxed{rle3}
]
(or lie at a high-(u) endpoint where the exact staircase must be
checked against the weaker (u/4) or (u/5) charge).

This is a genuine geometric restriction.  For genus two, the unique
hyperelliptic (g^1_2) implies that an (r=2) shortest coordinate is a
Möbius function of the actual root coordinate (x).  The (r=3) case
gives a degree-three map alongside the degree-two root map.  Those are
the next cases to attack; broadening back to arbitrary degree-six plane
curves loses the new information.
