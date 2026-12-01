# Moving genuine nonic shapes have no geometric Galois evaluation subcover

Work geometrically on the complex smooth pure score-one surface
\[
 S:\ X^3+Y^3+Z^3=T^3,\qquad D=S\cap\{T=0\}.
\]
Let \(B\) be a moving irreducible shape component whose generic
member is a one-place genus-one degree-nine curve of genuine pole
pattern \((6,8,9)\) in \((s,z,t)\), with one fixed prescribed
boundary flex \(F\). Consider the evaluation of its universal
curve, normalized in the curve direction, to \(S\).

The contact coefficient is nonconstant on \(B\). The geometric
function-field extension for evaluation has degree at least three
and contains **no nontrivial Galois intermediate field** over
\(\mathbb C(S)\). For degree exactly three the geometric
permutation monodromy is therefore \(S_3\). For a component
preserved by the cubic score action these conclusions about
degree and Galois subcovers also hold for the descended projected
cover over the plane, with the contact coefficient interpreted
upstairs on \(B\).

This is an unconditional structural restriction on the projected
covers in the
[thin-cover benchmark](sheared-chart-anisotropic-count-and-thin-cover-threshold.md).
It does not imply generic symmetric monodromy in degrees above
three, or independence of actual anchored specializations.

## 1. The normalized evaluation is étale along generic affine fibres

After replacing the shape base by its normalization and shrinking
to a smooth open, normalize the generic image curve and spread
out. This gives a smooth proper genus-one curve family with its
marked pole, and an actual map to \(S\); the generic normalization
only changes the presentation, not the function field of
evaluation. The map is dominant, since infinitely many distinct
integral curves cannot lie in one proper closed subset of \(S\).

The nowhere-vanishing logarithmic two-form on \(S\) exists since
\(K_S+D=0\). Contract its pullback with a local lift of a nonzero
parameter tangent, and restrict to a smooth genus-one fibre.
The resulting one-form is independent of the lift: a change by
a vertical tangent wedges to zero with the tangent of that
one-dimensional fibre. This is the log contraction of the
[one-place incidence argument](one-place-elliptic-triple-incidence.md).
Outside the mark it is holomorphic immediately. At the mark,
in the chart \(t\ne0\), use smooth target coordinates
\[
                       x=T/t,\qquad y=z/t
\]
with \(D:x=0\). The map on the normalization has \(y\) of order
one, so \(y\) is a parameter there, and as a relative analytic
germ we have
\[
                     x=\lambda(b)y^9+O(y^{10}),\qquad
                     \lambda(b)\ne0.
\]
The log form is \(h(x,y)\,dx\wedge dy/x\) with \(h\) a unit.
Lifting the parameter tangent at fixed \(y\) shows that the
contraction extends holomorphically to the mark and has value
\(h(0,0)\lambda'(b)\,dy/\lambda(b)\) there.

For a general \(b\) the contraction is not identically zero on
the fibre: otherwise the dominant evaluation would have rank
at most one generically in characteristic zero. A nonzero
holomorphic differential on a genus-one curve has no zero.
Thus \(\lambda'(b)\ne0\), and at **every affine evaluation
point of a general fibre** the differential of the surface
evaluation is invertible. This includes all its normalization
points over affine singularities of the image. Over the
complex numbers local analyticity makes these sheets genuine
local isomorphisms to the target.

In particular no fixed affine point is on all generic chart
images. If there were one, its inverse image would have a
component dominating the shape curve, contrary to the
zero-dimensional local fibre at each general actual
normalization point above it. The same argument excludes every
fixed finite set from a generic chart. Finally \(\lambda\)
nonconstant also gives degree at least two directly: for two
general distinct \(\lambda\)'s the two smooth boundary germs
intersect exactly to order nine, whereas the full intersection
is \((3H)^2=27\). There are affine intersections and each of the
two actual sheets at any such point is a local isomorphism.
They give two distinct generic sheets nearby.

## 2. Every nonboundary branch divisor must admit an unramified sheet

Let \(C\subset S\) be any fixed irreducible curve other than
\(D\), of hyperplane degree \(d_C>0\). It intersects a general
actual chart in \(3d_C\) points with multiplicity. At the only
boundary point of the chart, take each analytic branch of \(C\).
If its \(x,y\) orders are \(i,j\), the order of
\(x-\lambda(b)y^9+O(y^{10})\) is at most \(i\):
generically it is \(\min(i,9j)\), since at equality the
nonconstant \(\lambda\) avoids the finitely many matching
leading ratios. If \(y\) is identically zero on a branch the
order is exactly \(i\). Thus the entire contribution at
\(F\) is at most \(C\cdot D=d_C\). A general chart therefore
meets \(C\) affinely, and avoids any fixed finite exceptional
set on \(C\) by §1.

Suppose the normalized evaluation function field has a
nontrivial Galois intermediate extension. Form the corresponding
finite normalization \(V\to S\). A normal model of the
universal evaluation factors through \(V\): local integral
elements of the intermediate field pull back to ordinary
regular functions on the normal source. If \(C\ne D\) is a
true branch divisor of \(V\to S\), choose a generic smooth
affine intersection point of \(C\) with a general chart,
avoiding the finite exceptional loci on that divisor.
The local analytic isomorphism in §1 supplies a local section
of \(V\to S\) through one point above it, hence an unramified
sheet. In a Galois cover all extensions of the branch
valuation have the same ramification index, greater than one.
In characteristic zero, near a general smooth point of the
branch divisor a ramification index \(e>1\) gives the
transverse analytic normal form \(z\mapsto z^e\) up to units;
there is no analytic local section. This is a contradiction.

Thus every hypothetical nontrivial Galois subextension
branches, in codimension one, only along \(D\). Notice that
this argument does not forbid a non-Galois branch
permutation with a fixed point. That distinction is necessary.

## 3. The Fermat-boundary complement is simply connected

Blow down six disjoint lines of the smooth cubic surface to
\(\mathbb P^2\). The boundary \(D\) meets each line transversely
once, so its image \(D_0\) is a smooth plane cubic through
the six smooth blowup centers. The complement
\(\mathbb P^2\setminus D_0\) has cyclic fundamental group of
order three. For one proof take a homogeneous cubic equation
\(f\) of \(D_0\). Its gradient has an isolated zero at the
origin by smoothness of \(D_0\). The affine fibre \(f^{-1}(1)\)
is simply connected by
[Milnor's bouquet theorem, §6, Theorem 6.5](https://djvu.online/file/kCFrJq27uCPRi):
for a homogeneous polynomial it identifies by positive radial
scaling with a page of the local sphere fibration, here a
bouquet of two-spheres. This affine fibre is a connected
degree-three cover of \(\mathbb P^2\setminus D_0\), with the
three choices of cube root under scaling. A meridian of
\(D_0\) permutes these three choices cyclically, so generates
the fundamental group.

The inclusion of the open complement of the exceptional
curves into \(S\setminus D\) is surjective on fundamental
groups: loops in a smooth complex surface can be perturbed
off finitely many smooth complex curves. That smaller open
is exactly \(\mathbb P^2\setminus D_0\). At any one blowup
center take transverse local coordinates \((u,v)\) with
\(D_0:u=0\). The \(w=v/u\) chart of the blowup contains the
disk \(w=0\) through \(u=0\), and that added center of the
disk is on the exceptional line, not the strict transform
of \(D_0\). Its punctured meridian thus bounds a disk in
\(S\setminus D\). The single generator dies, proving
\(\pi_1(S\setminus D)=1\).

The hypothetical finite cover from §2 is now impossible:
on \(S\setminus D\) away from at most finitely many further
points it is finite unramified, hence a topological covering.
Deleting finitely many points of a smooth complex surface
does not change its fundamental group, by perturbing loops
and their filling disks in real dimension four.
The covering is connected because the normalized cover is
irreducible and we removed proper algebraic subsets. So there
is no nontrivial Galois cover of the indicated kind.
In particular degree two is impossible, and a transitive
degree-three monodromy group cannot be cyclic.

## 4. Descending the restriction and the actual remaining gap

Write \(K_1=\mathbb C(S)\), \(K_0=\mathbb C(\mathbb P^2)\),
\(F_1\) for the normalized universal evaluation field, and
\(F_0=F_1^{\mu_3}\) on a cubic-invariant component. The target
cubic cover \(K_1/K_0\) is Galois; its action is nontrivial
and faithful on \(K_1\), and \([F_1:F_0]=3\). Thus
\(F_1=F_0K_1\) and \(F_0\cap K_1=K_0\). In particular the
projected cover degree is unchanged. A nontrivial Galois
intermediate field of \(F_0/K_0\) remains nontrivial Galois
after this disjoint base change, contradicting §3 upstairs.

The geometric transitive permutation group has no nontrivial
Galois intermediate extension exactly when its point stabilizer
normally generates the whole group. This does not give a
bounded fixed-point-prime-field fraction adequate for the
moment problem on its own. For example affine Frobenius
groups of unbounded degree have normally generating point
stabilizers but derangement fractions tending to zero.
Even for the genuine \(S_3\) case the independent-anchor
larger-sieve comparison still requires a separate proof of
specialization and a sufficient partner exponent.
