# Nonpure cubic Picard rank and the four-pencil boundary

**Supporting result, not the scalar eighth moment.** This extends the small-degree
fibre classification in the independently checked
[four-pencil argument](https://github.com/Su-long-ai/math/blob/bc5871100b060ea73aff8570fdbd65ff78937dbc/notes/support-astra63-four-pencils-sixth-excess.md).
It concerns **one already supplied real polynomial per actual four-score**.
It neither supplies those polynomials nor closes the scalar moment.

## 1. The rank-one statement away from paid actual levels

Let \(g(u)=u^3+\kappa u\), with \(\kappa\ne0\) a fixed integer, and let
\[
 S_K:\quad y^3+z^3+w^3+\kappa t^2(y+z+w)=Kt^3
 \ \subset \mathbf P^3.
\]
There is a finite set \(E_\kappa\subset\mathbb Z\) such that, for every
integer \(K\notin E_\kappa\cup g(\mathbb Z)\), the surface is smooth and
\[
 \operatorname{Pic}(S_{K,\overline{\mathbb Q}})
 ^{\operatorname{Gal}(\overline{\mathbb Q}/\mathbb Q)}
   =\mathbb Z H,\qquad H=\mathcal O_{S_K}(1).
 \tag{1}
\]
In particular a rationally defined geometrically integral curve has degree
a multiple of three, and one of degree three is a plane section.

Here is the arithmetic check for using the *specialized*, not only generic,
line action in
[Lyczak, Integral points on symmetric affine cubic surfaces](https://link.springer.com/article/10.1007/s00229-023-01498-z),
Propositions 5.6 and 5.11 and Remark 5.14. In that paper put
\(a=\kappa,b=0,n=K\). Outside its displayed exceptional denominator, the field
of definition of the 27 lines is the compositum of the splitting fields of
\[
 F_1(U)=U^3+\kappa U-K,\qquad
 F_2(U)=U^3-12\kappa U^2+36\kappa^2U+27K^2+4\kappa^3.
\]
The first is irreducible exactly when \(K\notin g(\mathbb Z)\): a rational
root of this monic integer cubic is integral. The second can be reducible for
only finitely many \(K\). A rational root is integral, and shifting it by
\(4\kappa\) gives the affine curve
\[
 V^3-12\kappa^2V+20\kappa^3=-27K^2.
\]
Its cubic in \(V\) has discriminant \(-3888\kappa^6\ne0\), so it is a
genus-one curve with only finitely many integer points by Siegel's theorem
(also the paper's §6.2).

The discriminants are \(-\bigl(4\kappa^3+27K^2\bigr)\) and
\(-243(4\kappa^3+27K^2)(4\kappa^3+3K^2)\), hence both are negative outside a
finite set. Their ratio is \(81((3K)^2+12\kappa^3)\). If it is a rational
square, the integer \((3K)^2+12\kappa^3\) is an integer square, so a
factorization of the fixed nonzero integer \(12\kappa^3\) gives only finitely
many possibilities. Thus both splitting fields have group \(S_3\), their
quadratic subfields differ, and the intersection of the splitting fields
is trivial: any nontrivial common quotient of these two \(S_3\) groups is
\(C_2\) or \(S_3\), in either case giving the same quadratic subfield.
There are also only finitely many singular \(K\), since there are no
singularities at \(t=0\), and the affine gradient forces
\(3y^2=3z^2=3w^2=-\kappa\). These exclusions define \(E_\kappa\).

The cited Remark 5.14 gives orbit type \([3,3,3,18]\) when the line field
has group \(S_3\times S_3\): specialization embeds the action into the
generic line action, the group orders agree, and the generic orbit type is
computed there by subgroup enumeration and one Magma specialization.
Each of the three size-three orbits is a hyperplane section as a divisor
(for example \(y+z=0\)), and has class \(H\). The total of all 27 geometric
line classes is \(9H\): in the blowup basis \(B,E_1,\ldots,E_6\) sum
\(E_i\), \(B-E_i-E_j\) and \(2B-\sum_{j\ne i}E_j\). The size-eighteen
orbit therefore has sum \(6H\). The lines generate the rational Picard
space, and averaging over the finite line action leaves only the span of
\(H\). Finally \(H\) is primitive in the free integral Picard lattice
since it intersects a geometric line in 1. This proves (1). A curve of
class \(H\) is the cut of a plane, by the hypersurface restriction
sequence for \(\mathcal O_{\mathbf P^3}(1)\). The same reasoning shows
the first remaining class, degree six, is a quadric section (use
\(\mathcal O_{\mathbf P^3}(2)\)).

## 2. Actual counting of omitted levels and singular plane curves

For \(f(x)=ax^3+bx^2+cx+e\), use the integral root coordinate \(u=3ax+b\),
the fixed integer \(\kappa=9ac-3b^2\), and the identity
\(g(u)=27a^2f(x)+(9abc-2b^3-27a^2e)\).
By reflection when needed take all sufficiently large raw roots to the
same positive monotone tail for \(g\). The original score equalities are
unchanged by this fixed affine transformation of values. The bounded
discarded head costs \(O_f(T^{7/8})\) by orthogonality and Hölder.

Write \(n\) for the size of the actual raw set, \(r_H\) for the number of
four-root words of true total \(H\), and \(L=M^{o(1)}\) for fixed-power
divisor losses. A ternary level always has at most \(Ln\) actual words,
by fixing one root and applying the binary sum divisor bound. For a fixed
exceptional \(K\in E_\kappa\), there are at most \(n\) choices of the head
root, and \(r_H\le Ln^2\), so the weighted cost is \(Ln^4\). For
\(K=g(D)\), monicity makes \(D\) integral and its actual size is \(O_f(M)\).
For each fixed true \(H\), the condition is
\(g(x)+g(D)=H\). The identity
\[
   g(x)+g(D)=(x+D)(x^2-xD+D^2+\kappa)
\]
gives at most \(L\) choices of the pair when \(H\ne0\), by first fixing
a divisor \(x+D\) and then solving a quadratic. Thus the total weighted
cost is at most \(\sum_H r_H Ln=Ln^5\). A single zero four-score,
if allowed in a signed variant, has weight at most \(Ln^4\) whenever
its binary bounds are already established. The four-pencil application
uses all positive transformed roots, so it does not require that signed
variant. These are deletions in the physical integer ledger, not
density assertions about a family of finite-field surfaces.

A rational irreducible singular plane cubic with two or more infinity
places has the original divisor / uniform Thue bound: normalize from its
rational singularity using binary cubic forms of height \(M^{O(1)}\)
once there are more than nine actual points. The chart denominator
divides a nonzero polynomial-height resultant. Its irreducible factor
case is uniform cubic Thue; its reducible case fixes a rational linear
factor to a divisor and then intersects the resulting affine line with
a nonparallel factor. See §2 of the four-pencil note for the height
and resultant details.

For a singular plane cubic with one infinity place, its rational plane
meets the infinity curve \(y^3+z^3+w^3=0\) on a line with one point of
multiplicity three. The point is a rational flex; the Fermat Hessian
is proportional to \(yzw\), so, up to permutation, the point is
\([1:-1:0]\) and the plane is \(y+z=h t\). At actual positive roots
\(h>0\); this plane differs from the tangent plane to \(S_K\) at the
flex, \(y+z=0\), so the section is smooth at infinity. In the affine
section, write \(q\) for the \(w\)-coordinate of its singular point
and \(v=y-h/2\). Singularity forces \(v=0\), \(3q^2+\kappa=0\)
and \(K=2g(h/2)+g(q)\). The residual equation is then
\[
   3h v^2+(w-q)^2(w+2q)=0.
\]
It has no point with \(w\) on the positive tail above a fixed
\(\kappa\)-dependent bound. This shorter one-place argument is due to
the endpoint line's independent audit. Thus after the paid
exceptions, every rich true ternary component is either a smooth
plane cubic or has degree at least six.

## 3. Transfer and independent scope check

The four generic pencil classification uses only the cubic leading
term and independence of elliptic directions, so it applies to
\(g=x^3+\kappa x\) unchanged. In the product-of-elliptic-bases branch
the sums of the two \(g\)-values per direction are constant and paid
by the actual binary sum bound; the lower degree term cannot cancel
an otherwise solitary order-three pole. In the coincident-line
branch the resulting affine row is a constraint in the **raw** root
coordinates, for which the four-pencil note's §1 already proves the
general-cubic bound.

Keep two different projections in the remaining branch. A generic
degree-preserving birational space-curve projection is only used to
identify the plane cubics and their genera. The coefficient-chart
count uses the original two raw coordinates and injectivity on the
true marks from the monotone omitted root. In the generic projection,
the absolute factors lie in one Galois orbit over the anchor function
field. The polynomial-complexity specialization convention retains
their product at a common place; the presence of one smooth actual
cubic outside the exceptions means the discriminant of its generic
predecessor is nonzero, hence all generic conjugates are smooth
cubics. Distinct generic factors may coincide after specialization;
the coverage implication needs no injectivity of this specialization.
For the genuinely high-degree branches the actual affine estimate is
[Binyamini--Cluckers--Novikov, Theorem 2, equation (27)](https://arxiv.org/html/2302.04209v2#Thmtheorem2),
which directly bounds integer points on an integral space curve of
degree \(d\) by \(O(d^2M^{1/d}\log^{O(1)} M)\).

As a result the **conditional true-score surface avoidance** in the
four-pencil proof has the same threshold \(\delta_0>C_0/12\) for every
fixed integral cubic when \(M\le n^{C_0}\). Indeed only the second
crossing is needed after obtaining \(r\le n^{o(1)}M^{1/6}\) for the
remaining rich ternary multiplicity. Its actual integer levels have
\(Nrs\gtrsim T/(n^{o(1)}R)\), \(Nr\ll n^3\),
\(Q\ll n^{o(1)}T/R^2\), \(R\gtrsim T/(n^{o(1)}n^4)\), hence
\[
 \frac{Ns^3}{Q^2}\gtrsim \frac{TR}{n^{o(1)}r n^6}
   \gtrsim \frac{T^2}{n^{o(1)}r n^{10}}
   \gtrsim n^{2\delta_0-C_0/6-o(1)} .
\]
Errors remain polynomial in the supplied surface degrees and can be
absorbed by choosing their fixed growth exponent small enough.
For critical \(M=n^{2+o(1)}\) the threshold is \(1/6\).
The integer abundance on genuine degree-six quadric sections, and the
supply of true-score surfaces from arbitrary physical excess, are
separate open steps. No finite computation is used for this transfer;
the cited line action is a published specialization result.
