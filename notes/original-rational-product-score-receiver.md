# All bounded-degree rational curves in the actual product-gap/score plane are thin

Fix a nonzero true signed level t, write f(X)=X^3+κX and
j=x−y, k=u−v, g=f(x)−f(y), g−t=f(u)−f(v), Z=jk. All four roots belong to the same original A, |A|=n, their heights and all fixed coefficients are polynomial in M. Work with j,k,g,g−t nonzero. The number of genuine chords for a given nonzero binary score is L=M^{o(1)}: the raw gap divides the score and there are at most two midpoint choices for each gap. Constants in L may depend on a fixed degree bound.

**Theorem.** At each such t, the number of genuine ordered four-root rows with (Z,g) on any one plane curve of bounded degree whose geometric irreducible components all have genus-zero normalization is at most **L n**. The curve may change with t; the coefficients need not be bounded in advance. The result holds on an arbitrary single such component as well. No one-place hypothesis, parabolic exception, shared slope, or claim about the genus of an unprojected surface is used.

This extends [the solo quadratic norm receiver](https://github.com/Su-long-ai/math/blob/ea37b272a528f7918ddf6677f65900202d1dccb9/notes/original-two-slope-norm-receiver.md) in **scope**, not always in exponent: that subfamily has the stronger L count in its nondegenerate norm case. In particular every quadratic equation in (jk,g) is now paid, including one with a g·jk term. Such an equation has total degree up to four in the older three coordinates (j,k,g); the earlier theorem for all quadrics in those three variables did not already give this.

## 1. The recovering gcd costs only a divisor of the actual level

Put A1=g/j and A2=(g−t)/k, the actual integral chord cofactors. Then
```
gcd(Z,g)=|j| d,      d=gcd(k,A1) divides |t|,
gcd(Z,g−t)=|k| e,    e=gcd(j,A2) divides |t|.
```
Indeed d divides g and k, hence g−t, and likewise at the other end. This keeps the true level, not a common denominator fitted to each row. For a fixed projected point there are at most L rows even without the gcd identity: its nonzero score and the complementary score read both chords at divisor cost.

## 2. Bounded-height, base-point-free rational parametrization

We first prove the count for a curve supplied with a primitive projective parametrization
```
[Z:g:1]=[P(m,s):Q(m,s):R(m,s)],        gcd(m,s)=1,
```
by integer binary forms of the same positive bounded degree, height M^{O(1)}, with no common projective zero. Physical points under consideration lift to rational parameters. Nonconstant birational charts suffice, and their singular image points can be paid separately at L per point. Vertical or horizontal lines with Z or g constant are harmless: a fixed Z≠0 gives divisor-many gaps, then at most n choices of a first endpoint and a bounded number of lower lifts; a fixed g is already paid.

Here is why supplying a chart or a height bound in advance is **unnecessary** for the theorem. A degree-b geometric component with at most O_b(1) distinct actual image points costs O_b(L). Otherwise Bézout gives uniqueness up to scaling of its degree-b homogeneous equation from more than b² actual image points: the evaluation matrix at polynomial-height integer triples (Z,g,1) has one-dimensional kernel. Its minors give an integral equation of height M^{O_b(1)}, even if the original parent had real or huge coefficients. There are O_b(1) singular points; take three distinct actual smooth rational points. The normalization of a geometric genus-zero curve over Q with a smooth rational point is P¹ over Q. There is a unique normalization map from P¹ sending 0,1,∞ to those three specified points, because automorphisms of P¹ act simply transitively on ordered triples of distinct points. Its degree-b triple of binary forms is unique projectively: pullback of a general line has degree b.

For clarity, its coefficients can also be taken of polynomial height **uniformly**, not merely chosen rationally for each curve. In projective coefficient space impose: (i) the coefficient identities F(P,Q,R)=0 for the recovered degree-b equation; (ii) the three projective marked point equalities. On the open subset of triples without basepoints these are the graph conditions for a nonconstant morphism: a degree-b triple representing a constant map would have a common binary factor. The map has image this irreducible degree-b curve, hence degree one to it by the pullback of a general line. Thus the desired coefficient point is isolated even in the projective solution set of (i)-(ii), since this open subset contains just that one point. All ambient dimensions/degrees are bounded solely in b, and the equations have log height O_b(log M). The arithmetic Bézout inequality for proper-dimensional components ([D’Andrea–Krick–Sombra, Cor. 2.61 following Thm. 2.58](https://www.maia.ub.edu/~sombra/publications/MixedHeightsAndNss/MixedHeightsAndNss.pdf)) gives log height O_b(log M) for this isolated point. One can successively cut the components through the point by generic bounded-integer combinations of the given equations (homogenize to equal degree with a linear form nonzero there); degrees and the number of components are bounded, and a positive-dimensional component through an isolated common zero cannot lie in all equations. Apply the height inequality at every proper cut, discarding extraneous components. This only uses the one-factor projective-space specialization of that paper; it is not a theorem there about cubic moments. Clearing common denominators of the *single projective coefficient point* now gives the announced small-height integer triple. Every smooth rational image point has a rational preimage because normalization is an isomorphism there.

## 3. Projective arithmetic separates the first gap on the true rows

Let H be a primitive polynomial gcd of P,Q over Q, so P=H P0, Q=H Q0 with integral binary forms and coprime polynomial parts P0,Q0; scalar contents can remain in P0,Q0. All have polynomial height (fixed-degree factor bounds, e.g. dehomogenization and the elementary coefficient/Mahler bound). There are nonzero integers N0,N1 of polynomial height so that for every primitive (m,s):
* w=gcd(P0(m,s),Q0(m,s)) divides N0;
* gcd(P(m,s),Q(m,s),R(m,s)) divides N1.

For the first assertion use a binary homogeneous resultant: the Sylvester identities express the resultant times powers of **each** variable in the ideal of the two coprime forms. Since the parameter pair is primitive, its evaluated gcd divides that resultant. Constant forms are treated directly. For the second take two bounded integral linear combinations of the three forms without common projective zero. For example use R and P+aQ where a from a bounded list avoids the at most deg(R) bad values at its roots; if Q vanishes at such a root then P does not. Use their homogeneous resultant. This explicitly includes the place at infinity. All bounds depend only on the curve and the level, not on the row or the chosen parameter.

At every integral affine image R(m,s)≠0 divides both P(m,s),Q(m,s). Hence the **signed** label r=R(m,s) divides N1. Section 1 now gives
```
|j| = |H(m,s)| w / (|r| d).
```
There are only L possible pairs (r,λ) with j=λ H(m,s), since d|t, w|N0, |r||N1 and signs cost at most two. There is no assumption that the set of integer parameters is small; only the actual labels needed for this readout are divisor-priced.

## 4. Freeze the true head only once

For fixed (r,λ), on the affine parameter curve R(m,s)=r impose the true head equation
```
Q(m,s)=r G_x(λ H(m,s)),    G_x(J)=J³−3xJ²+(3x²+κ)J.
```
The first equation is a genuine bounded-degree curve: R is a nonzero homogeneous form of positive degree and r≠0. For each fixed x, each of its irreducible components not contained in the second equation contributes O_b(1) isolated parameter points by Bézout. Each gives j,g and the remaining nonzero score g−t, hence at most L genuine rows. For the containment exception discard components on which H vanishes identically (j≠0). On any other component, j=λH is a nonzero element of its function field, and G_X(j)−Q/r as a polynomial in a free head X is quadratic with nonzero leading coefficient 3j. At most two constant values of x can make it an identity. For each such exceptional x the actual upper chord has at most n choices of its mate and L possible opposite chords. This charges O_b(Ln) for each label pair, **not n² for exceptional heads**. Summing divisor-many labels and boundedly many components proves the theorem.

## 5. Explicit mixed-term parabola and the boundary of the result

When a conic contains (0,0),(0,t) and has a nonzero g² coefficient, write it as
```
A Z²+B Zg+C g(g−t)+D Z=0.
```
With [m:s]=[g:Z], projection from the origin reads it as [Z:g:1]=[s L:m L:Q2], L=Ct m−D s, Q2=Cm²+B m s+A s². This is a basepoint-free conic chart if the conic is irreducible (L and Q2 share no projective zero). The repeated-root case B²=4AC is allowed: R is still a nonconstant binary *form*. In this chart gcd(s,m)=1, so the only gap labels besides the denominator are the divisor d|t and a sign. No indefinite-field or parabolic norm estimate is needed for the L n conclusion. Reducible conics meet the line case componentwise. The same rational-chart proof permits any number of geometric points at infinity, illustrated by [the three-pole exact cubic and conic regression](https://github.com/Su-long-ai/math/blob/dbbef2a90ab09f2fafa2b0f00aa766d60c6b5758/experiments/original-rational-product-score-receiver.py): 23,752 private signed rows, 71,232 smooth conic lifts, 23,728 parabolic lifts, and 6,098 rows with genuine d>1 passed. The many individually fitted test conics are **not** a cheap menu theorem.

As a positive count, a fixed or subpower list of such curves **per true t** contributes at most L n times the number of opposite rows on that level. Summed over all nonzero levels with one shore on the respective list, the ordered eight-root mass is at most L n^5 since the total number of opposite four-root rows is at most n^4. Thus the varying t costs nothing further here. This does **not** assert existence of curve cover or control of a positive-genus (Z,g) image, a two-dimensional image of a general two-boundary surface, or a label chosen after seeing the opposite row. The unrestricted scalar bound remains open.
